var PlayroomScene=(()=>{var qT=Object.create;var Lu=Object.defineProperty;var WT=Object.getOwnPropertyDescriptor;var YT=Object.getOwnPropertyNames;var ZT=Object.getPrototypeOf,JT=Object.prototype.hasOwnProperty;var ji=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports),KT=(e,t)=>{for(var n in t)Lu(e,n,{get:t[n],enumerable:!0})},gv=(e,t,n,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of YT(t))!JT.call(e,s)&&s!==n&&Lu(e,s,{get:()=>t[s],enumerable:!(i=WT(t,s))||i.enumerable});return e};var Yr=(e,t,n)=>(n=e!=null?qT(ZT(e)):{},gv(t||!e||!e.__esModule?Lu(n,"default",{value:e,enumerable:!0}):n,e)),QT=e=>gv(Lu({},"__esModule",{value:!0}),e);var Av=ji(ze=>{"use strict";function Lp(e,t){var n=e.length;e.push(t);t:for(;0<n;){var i=n-1>>>1,s=e[i];if(0<Iu(s,t))e[i]=t,e[n]=s,n=i;else break t}}function $i(e){return e.length===0?null:e[0]}function Pu(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;t:for(var i=0,s=e.length,a=s>>>1;i<a;){var r=2*(i+1)-1,o=e[r],l=r+1,c=e[l];if(0>Iu(o,n))l<s&&0>Iu(c,o)?(e[i]=c,e[l]=n,i=l):(e[i]=o,e[r]=n,i=r);else if(l<s&&0>Iu(c,n))e[i]=c,e[l]=n,i=l;else break t}}return t}function Iu(e,t){var n=e.sortIndex-t.sortIndex;return n!==0?n:e.id-t.id}ze.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(_v=performance,ze.unstable_now=function(){return _v.now()}):(Dp=Date,vv=Dp.now(),ze.unstable_now=function(){return Dp.now()-vv});var _v,Dp,vv,As=[],Qs=[],jT=1,Si=null,En=3,Ip=!1,Ol=!1,Pl=!1,Op=!1,Sv=typeof setTimeout=="function"?setTimeout:null,Mv=typeof clearTimeout=="function"?clearTimeout:null,yv=typeof setImmediate<"u"?setImmediate:null;function Ou(e){for(var t=$i(Qs);t!==null;){if(t.callback===null)Pu(Qs);else if(t.startTime<=e)Pu(Qs),t.sortIndex=t.expirationTime,Lp(As,t);else break;t=$i(Qs)}}function Pp(e){if(Pl=!1,Ou(e),!Ol)if($i(As)!==null)Ol=!0,Jr||(Jr=!0,Zr());else{var t=$i(Qs);t!==null&&zp(Pp,t.startTime-e)}}var Jr=!1,zl=-1,bv=5,Tv=-1;function Ev(){return Op?!0:!(ze.unstable_now()-Tv<bv)}function Np(){if(Op=!1,Jr){var e=ze.unstable_now();Tv=e;var t=!0;try{t:{Ol=!1,Pl&&(Pl=!1,Mv(zl),zl=-1),Ip=!0;var n=En;try{e:{for(Ou(e),Si=$i(As);Si!==null&&!(Si.expirationTime>e&&Ev());){var i=Si.callback;if(typeof i=="function"){Si.callback=null,En=Si.priorityLevel;var s=i(Si.expirationTime<=e);if(e=ze.unstable_now(),typeof s=="function"){Si.callback=s,Ou(e),t=!0;break e}Si===$i(As)&&Pu(As),Ou(e)}else Pu(As);Si=$i(As)}if(Si!==null)t=!0;else{var a=$i(Qs);a!==null&&zp(Pp,a.startTime-e),t=!1}}break t}finally{Si=null,En=n,Ip=!1}t=void 0}}finally{t?Zr():Jr=!1}}}var Zr;typeof yv=="function"?Zr=function(){yv(Np)}:typeof MessageChannel<"u"?(Up=new MessageChannel,xv=Up.port2,Up.port1.onmessage=Np,Zr=function(){xv.postMessage(null)}):Zr=function(){Sv(Np,0)};var Up,xv;function zp(e,t){zl=Sv(function(){e(ze.unstable_now())},t)}ze.unstable_IdlePriority=5;ze.unstable_ImmediatePriority=1;ze.unstable_LowPriority=4;ze.unstable_NormalPriority=3;ze.unstable_Profiling=null;ze.unstable_UserBlockingPriority=2;ze.unstable_cancelCallback=function(e){e.callback=null};ze.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):bv=0<e?Math.floor(1e3/e):5};ze.unstable_getCurrentPriorityLevel=function(){return En};ze.unstable_next=function(e){switch(En){case 1:case 2:case 3:var t=3;break;default:t=En}var n=En;En=t;try{return e()}finally{En=n}};ze.unstable_requestPaint=function(){Op=!0};ze.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=En;En=e;try{return t()}finally{En=n}};ze.unstable_scheduleCallback=function(e,t,n){var i=ze.unstable_now();switch(typeof n=="object"&&n!==null?(n=n.delay,n=typeof n=="number"&&0<n?i+n:i):n=i,e){case 1:var s=-1;break;case 2:s=250;break;case 5:s=1073741823;break;case 4:s=1e4;break;default:s=5e3}return s=n+s,e={id:jT++,callback:t,priorityLevel:e,startTime:n,expirationTime:s,sortIndex:-1},n>i?(e.sortIndex=n,Lp(Qs,e),$i(As)===null&&e===$i(Qs)&&(Pl?(Mv(zl),zl=-1):Pl=!0,zp(Pp,n-i))):(e.sortIndex=s,Lp(As,e),Ol||Ip||(Ol=!0,Jr||(Jr=!0,Zr()))),e};ze.unstable_shouldYield=Ev;ze.unstable_wrapCallback=function(e){var t=En;return function(){var n=En;En=t;try{return e.apply(this,arguments)}finally{En=n}}}});var Cv=ji((WU,wv)=>{"use strict";wv.exports=Av()});var Hv=ji(Kt=>{"use strict";var Vp=Symbol.for("react.transitional.element"),$T=Symbol.for("react.portal"),tE=Symbol.for("react.fragment"),eE=Symbol.for("react.strict_mode"),nE=Symbol.for("react.profiler"),iE=Symbol.for("react.consumer"),sE=Symbol.for("react.context"),aE=Symbol.for("react.forward_ref"),rE=Symbol.for("react.suspense"),oE=Symbol.for("react.memo"),Lv=Symbol.for("react.lazy"),lE=Symbol.for("react.activity"),cE=Symbol.for("react.view_transition"),Rv=Symbol.iterator;function uE(e){return e===null||typeof e!="object"?null:(e=Rv&&e[Rv]||e["@@iterator"],typeof e=="function"?e:null)}var Iv={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Ov=Object.assign,Pv={};function Qr(e,t,n){this.props=e,this.context=t,this.refs=Pv,this.updater=n||Iv}Qr.prototype.isReactComponent={};Qr.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};Qr.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function zv(){}zv.prototype=Qr.prototype;function Hp(e,t,n){this.props=e,this.context=t,this.refs=Pv,this.updater=n||Iv}var Gp=Hp.prototype=new zv;Gp.constructor=Hp;Ov(Gp,Qr.prototype);Gp.isPureReactComponent=!0;var Dv=Array.isArray;function Fp(){}var Ne={H:null,A:null,T:null,S:null},Bv=Object.prototype.hasOwnProperty;function kp(e,t,n){var i=n.ref;return{$$typeof:Vp,type:e,key:t,ref:i!==void 0?i:null,props:n}}function hE(e,t){return kp(e.type,t,e.props)}function Xp(e){return typeof e=="object"&&e!==null&&e.$$typeof===Vp}function fE(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var Nv=/\/+/g;function Bp(e,t){return typeof e=="object"&&e!==null&&e.key!=null?fE(""+e.key):t.toString(36)}function dE(e){switch(e.status){case"fulfilled":return e.value;case"rejected":throw e.reason;default:switch(typeof e.status=="string"?e.then(Fp,Fp):(e.status="pending",e.then(function(t){e.status==="pending"&&(e.status="fulfilled",e.value=t)},function(t){e.status==="pending"&&(e.status="rejected",e.reason=t)})),e.status){case"fulfilled":return e.value;case"rejected":throw e.reason}}throw e}function Kr(e,t,n,i,s){var a=typeof e;(a==="undefined"||a==="boolean")&&(e=null);var r=!1;if(e===null)r=!0;else switch(a){case"bigint":case"string":case"number":r=!0;break;case"object":switch(e.$$typeof){case Vp:case $T:r=!0;break;case Lv:return r=e._init,Kr(r(e._payload),t,n,i,s)}}if(r)return s=s(e),r=i===""?"."+Bp(e,0):i,Dv(s)?(n="",r!=null&&(n=r.replace(Nv,"$&/")+"/"),Kr(s,t,n,"",function(c){return c})):s!=null&&(Xp(s)&&(s=hE(s,n+(s.key==null||e&&e.key===s.key?"":(""+s.key).replace(Nv,"$&/")+"/")+r)),t.push(s)),1;r=0;var o=i===""?".":i+":";if(Dv(e))for(var l=0;l<e.length;l++)i=e[l],a=o+Bp(i,l),r+=Kr(i,t,n,a,s);else if(l=uE(e),typeof l=="function")for(e=l.call(e),l=0;!(i=e.next()).done;)i=i.value,a=o+Bp(i,l++),r+=Kr(i,t,n,a,s);else if(a==="object"){if(typeof e.then=="function")return Kr(dE(e),t,n,i,s);throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.")}return r}function zu(e,t,n){if(e==null)return e;var i=[],s=0;return Kr(e,i,"","",function(a){return t.call(n,a,s++)}),i}function pE(e){if(e._status===-1){var t=e._result,n=t();n.then(function(i){(e._status===0||e._status===-1)&&(e._status=1,e._result=i,n.status===void 0&&(n.status="fulfilled",n.value=i))},function(i){(e._status===0||e._status===-1)&&(e._status=2,e._result=i,n.status===void 0&&(n.status="rejected",n.reason=i))}),e._status===-1&&(e._status=0,e._result=n)}if(e._status===1)return e._result.default;throw e._result}var Uv=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function Fv(e){var t=Ne.T,n={};n.types=t!==null?t.types:null,Ne.T=n;try{var i=e(),s=Ne.S;s!==null&&s(n,i),typeof i=="object"&&i!==null&&typeof i.then=="function"&&i.then(Fp,Uv)}catch(a){Uv(a)}finally{t!==null&&n.types!==null&&(t.types=n.types),Ne.T=t}}function Vv(e){var t=Ne.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else Fv(Vv.bind(null,e))}var mE={map:zu,forEach:function(e,t,n){zu(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return zu(e,function(){t++}),t},toArray:function(e){return zu(e,function(t){return t})||[]},only:function(e){if(!Xp(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};Kt.Activity=lE;Kt.Children=mE;Kt.Component=Qr;Kt.Fragment=tE;Kt.Profiler=nE;Kt.PureComponent=Hp;Kt.StrictMode=eE;Kt.Suspense=rE;Kt.ViewTransition=cE;Kt.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Ne;Kt.__COMPILER_RUNTIME={__proto__:null,c:function(e){return Ne.H.useMemoCache(e)}};Kt.addTransitionType=Vv;Kt.cache=function(e){return function(){return e.apply(null,arguments)}};Kt.cacheSignal=function(){return null};Kt.cloneElement=function(e,t,n){if(e==null)throw Error("The argument must be a React element, but you passed "+e+".");var i=Ov({},e.props),s=e.key;if(t!=null)for(a in t.key!==void 0&&(s=""+t.key),t)!Bv.call(t,a)||a==="key"||a==="__self"||a==="__source"||a==="ref"&&t.ref===void 0||(i[a]=t[a]);var a=arguments.length-2;if(a===1)i.children=n;else if(1<a){for(var r=Array(a),o=0;o<a;o++)r[o]=arguments[o+2];i.children=r}return kp(e.type,s,i)};Kt.createContext=function(e){return e={$$typeof:sE,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:iE,_context:e},e};Kt.createElement=function(e,t,n){var i,s={},a=null;if(t!=null)for(i in t.key!==void 0&&(a=""+t.key),t)Bv.call(t,i)&&i!=="key"&&i!=="__self"&&i!=="__source"&&(s[i]=t[i]);var r=arguments.length-2;if(r===1)s.children=n;else if(1<r){for(var o=Array(r),l=0;l<r;l++)o[l]=arguments[l+2];s.children=o}if(e&&e.defaultProps)for(i in r=e.defaultProps,r)s[i]===void 0&&(s[i]=r[i]);return kp(e,a,s)};Kt.createRef=function(){return{current:null}};Kt.forwardRef=function(e){return{$$typeof:aE,render:e}};Kt.isValidElement=Xp;Kt.lazy=function(e){return{$$typeof:Lv,_payload:{_status:-1,_result:e},_init:pE}};Kt.memo=function(e,t){return{$$typeof:oE,type:e,compare:t===void 0?null:t}};Kt.startTransition=Fv;Kt.unstable_useCacheRefresh=function(){return Ne.H.useCacheRefresh()};Kt.use=function(e){return Ne.H.use(e)};Kt.useActionState=function(e,t,n){return Ne.H.useActionState(e,t,n)};Kt.useCallback=function(e,t){return Ne.H.useCallback(e,t)};Kt.useContext=function(e){return Ne.H.useContext(e)};Kt.useDebugValue=function(){};Kt.useDeferredValue=function(e,t){return Ne.H.useDeferredValue(e,t)};Kt.useEffect=function(e,t){return Ne.H.useEffect(e,t)};Kt.useEffectEvent=function(e){return Ne.H.useEffectEvent(e)};Kt.useId=function(){return Ne.H.useId()};Kt.useImperativeHandle=function(e,t,n){return Ne.H.useImperativeHandle(e,t,n)};Kt.useInsertionEffect=function(e,t){return Ne.H.useInsertionEffect(e,t)};Kt.useLayoutEffect=function(e,t){return Ne.H.useLayoutEffect(e,t)};Kt.useMemo=function(e,t){return Ne.H.useMemo(e,t)};Kt.useOptimistic=function(e,t){return Ne.H.useOptimistic(e,t)};Kt.useReducer=function(e,t,n){return Ne.H.useReducer(e,t,n)};Kt.useRef=function(e){return Ne.H.useRef(e)};Kt.useState=function(e){return Ne.H.useState(e)};Kt.useSyncExternalStore=function(e,t,n){return Ne.H.useSyncExternalStore(e,t,n)};Kt.useTransition=function(){return Ne.H.useTransition()};Kt.version="19.3.1"});var Bu=ji((ZU,Gv)=>{"use strict";Gv.exports=Hv()});var qv=ji(An=>{"use strict";var gE=Bu();function Xv(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function js(){}var Ln={d:{f:js,r:function(){throw Error(Xv(522))},D:js,C:js,L:js,m:js,X:js,S:js,M:js},p:0,findDOMNode:null},_E=Symbol.for("react.portal"),vE=Symbol.for("react.recoverable"),kv=Symbol.for("react.optimistic_key");function yE(e,t,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:_E,key:i==null?null:i===kv?kv:""+i,children:e,containerInfo:t,implementation:n}}var Bl=gE.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function Fu(e,t){if(e==="font")return"";if(typeof t=="string")return t==="use-credentials"?t:""}An.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Ln;An.browser=function(e){return{$$typeof:vE,_reason:e}};An.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(Xv(299));return yE(e,t,null,n)};An.flushSync=function(e){var t=Bl.T,n=Ln.p;try{if(Bl.T=null,Ln.p=2,e)return e()}finally{Bl.T=t,Ln.p=n,Ln.d.f()}};An.preconnect=function(e,t){typeof e=="string"&&(t?(t=t.crossOrigin,t=typeof t=="string"?t==="use-credentials"?t:"":void 0):t=null,Ln.d.C(e,t))};An.prefetchDNS=function(e){typeof e=="string"&&Ln.d.D(e)};An.preinit=function(e,t){if(typeof e=="string"&&t&&typeof t.as=="string"){var n=t.as,i=Fu(n,t.crossOrigin),s=typeof t.integrity=="string"?t.integrity:void 0,a=typeof t.fetchPriority=="string"?t.fetchPriority:void 0;n==="style"?Ln.d.S(e,typeof t.precedence=="string"?t.precedence:void 0,{crossOrigin:i,integrity:s,fetchPriority:a}):n==="script"&&Ln.d.X(e,{crossOrigin:i,integrity:s,fetchPriority:a,nonce:typeof t.nonce=="string"?t.nonce:void 0})}};An.preinitModule=function(e,t){if(typeof e=="string")if(typeof t=="object"&&t!==null){if(t.as==null||t.as==="script"){var n=Fu(t.as,t.crossOrigin);Ln.d.M(e,{crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}}else t==null&&Ln.d.M(e)};An.preload=function(e,t){if(typeof e=="string"&&typeof t=="object"&&t!==null&&typeof t.as=="string"){var n=t.as,i=Fu(n,t.crossOrigin);Ln.d.L(e,n,{crossOrigin:i,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,type:typeof t.type=="string"?t.type:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy=="string"?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet=="string"?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes=="string"?t.imageSizes:void 0,media:typeof t.media=="string"?t.media:void 0})}};An.preloadModule=function(e,t){if(typeof e=="string")if(t){var n=Fu(t.as,t.crossOrigin);Ln.d.m(e,{as:typeof t.as=="string"&&t.as!=="script"?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}else Ln.d.m(e)};An.requestFormReset=function(e){Ln.d.r(e)};An.unstable_batchedUpdates=function(e,t){return e(t)};An.useFormState=function(e,t,n){return Bl.H.useFormState(e,t,n)};An.useFormStatus=function(){return Bl.H.useHostTransitionStatus()};An.version="19.3.1"});var Zv=ji((KU,Yv)=>{"use strict";function Wv(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Wv)}catch(e){console.error(e)}}Wv(),Yv.exports=qv()});var I1=ji(Sf=>{"use strict";var sn=Cv(),Lx=Bu(),xE=Zv();function K(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Ix(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Ec(e){for(var t=e,n=t;n&&!n.alternate;)t=n,(t.flags&4098)!==0&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function Ox(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function Px(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function Jv(e){if(Ec(e)!==e)throw Error(K(188))}function SE(e){var t=e.alternate;if(!t){if(t=Ec(e),t===null)throw Error(K(188));return t!==e?null:e}for(var n=e,i=t;;){var s=n.return;if(s===null)break;var a=s.alternate;if(a===null){if(i=s.return,i!==null){n=i;continue}break}if(s.child===a.child){for(a=s.child;a;){if(a===n)return Jv(s),e;if(a===i)return Jv(s),t;a=a.sibling}throw Error(K(188))}if(n.return!==i.return)n=s,i=a;else{for(var r=!1,o=s.child;o;){if(o===n){r=!0,n=s,i=a;break}if(o===i){r=!0,i=s,n=a;break}o=o.sibling}if(!r){for(o=a.child;o;){if(o===n){r=!0,n=a,i=s;break}if(o===i){r=!0,i=a,n=s;break}o=o.sibling}if(!r)throw Error(K(189))}}if(n.alternate!==i)throw Error(K(190))}if(n.tag!==3)throw Error(K(188));return n.stateNode.current===n?e:t}function zx(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=zx(e),t!==null)return t;e=e.sibling}return null}function Zn(e,t,n,i,s,a){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,i,s,a)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&Zn(e.child,t,n,i,s,a))return!0;e=e.sibling}return!1}function pr(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function Kv(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return t}function Bx(e){var t=[null,null],n=pr(e);return n===null||Fx(t,e,n.child,{foundSelf:!1}),t}function Fx(e,t,n,i){for(;n!==null;){if(n===t)i.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(i.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&Fx(e,t,n.child,i))return!0;n=n.sibling}return!1}function nn(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(K(559))}}var so=null,Mm=null;function ME(e,t,n){return e===n?!0:e===t?(so=e,!0):!1}function bE(e,t,n){return e===n?(Mm=e,!1):e===t?(Mm!==null&&(so=e),!0):!1}function Qv(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function bm(e,t,n){for(var i=0,s=e;s;s=n(s))i++;s=0;for(var a=t;a;a=n(a))s++;for(;0<i-s;)e=n(e),i--;for(;0<s-i;)t=n(t),s--;for(;i--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var De=Object.assign,TE=Symbol.for("react.element"),Vu=Symbol.for("react.transitional.element"),ql=Symbol.for("react.portal"),ao=Symbol.for("react.fragment"),Vx=Symbol.for("react.strict_mode"),Tm=Symbol.for("react.profiler"),Hx=Symbol.for("react.consumer"),as=Symbol.for("react.context"),L0=Symbol.for("react.forward_ref"),Em=Symbol.for("react.suspense"),Am=Symbol.for("react.suspense_list"),I0=Symbol.for("react.memo"),na=Symbol.for("react.lazy");Symbol.for("react.scope");var wm=Symbol.for("react.activity"),EE=Symbol.for("react.legacy_hidden");Symbol.for("react.tracing_marker");var AE=Symbol.for("react.memo_cache_sentinel"),Cm=Symbol.for("react.view_transition"),wE=Symbol.for("react.recoverable"),jv=Symbol.iterator;function Fl(e){return e===null||typeof e!="object"?null:(e=jv&&e[jv]||e["@@iterator"],typeof e=="function"?e:null)}var CE=Symbol.for("react.client.reference");function Rm(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===CE?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case ao:return"Fragment";case Tm:return"Profiler";case Vx:return"StrictMode";case Em:return"Suspense";case Am:return"SuspenseList";case wm:return"Activity";case Cm:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case ql:return"Portal";case as:return e.displayName||"Context";case Hx:return(e._context.displayName||"Context")+".Consumer";case L0:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case I0:return t=e.displayName||null,t!==null?t:Rm(e.type)||"Memo";case na:t=e._payload,e=e._init;try{return Rm(e(t))}catch{}}return null}var Wl=Array.isArray,Yt=Lx.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ve=xE.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,er={pending:!1,data:null,method:null,action:null},Dm=[],ro=-1;function fs(e){return{current:e}}function yn(e){0>ro||(e.current=Dm[ro],Dm[ro]=null,ro--)}function Ie(e,t){ro++,Dm[ro]=e.current,e.current=t}var cs=fs(null),cc=fs(null),ha=fs(null),Ah=fs(null);function wh(e,t){switch(Ie(ha,t),Ie(cc,e),Ie(cs,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?fx(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=fx(t),e=c1(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}yn(cs),Ie(cs,e)}function wo(){yn(cs),yn(cc),yn(ha)}function Nm(e){var t=e.memoizedState;t!==null&&(zo._currentValue=t.memoizedState,Ie(Ah,e)),t=cs.current;var n=c1(t,e.type);t!==n&&(Ie(cc,e),Ie(cs,n))}function Ch(e){cc.current===e&&(yn(cs),yn(cc)),Ah.current===e&&(yn(Ah),zo._currentValue=er)}var qp,$v;function ta(e){if(qp===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);qp=t&&t[1]||"",$v=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+qp+e+$v}var Wp=!1;function Yp(e,t){if(!e||Wp)return"";Wp=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var i={DetermineComponentFrameRoot:function(){try{if(t){var f=function(){throw Error()};if(Object.defineProperty(f.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(f,[])}catch(g){var h=g}Reflect.construct(e,[],f)}else{try{f.call()}catch(g){h=g}f=!1;try{var p=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),f=!0,new e}finally{f&&(p!==void 0?Object.defineProperty(e.prototype,"props",p):delete e.prototype.props)}}}else{try{throw Error()}catch(g){h=g}(f=e())&&typeof f.catch=="function"&&f.catch(function(){})}}catch(g){if(g&&h&&typeof g.stack=="string")return[g.stack,h.stack]}return[null,null]}};i.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var s=Object.getOwnPropertyDescriptor(i.DetermineComponentFrameRoot,"name");s&&s.configurable&&Object.defineProperty(i.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var a=i.DetermineComponentFrameRoot(),r=a[0],o=a[1];if(r&&o){var l=r.split(`
`),c=o.split(`
`);for(s=i=0;i<l.length&&!l[i].includes("DetermineComponentFrameRoot");)i++;for(;s<c.length&&!c[s].includes("DetermineComponentFrameRoot");)s++;if(i===l.length||s===c.length)for(i=l.length-1,s=c.length-1;1<=i&&0<=s&&l[i]!==c[s];)s--;for(;1<=i&&0<=s;i--,s--)if(l[i]!==c[s]){if(i!==1||s!==1)do if(i--,s--,0>s||l[i]!==c[s]){var u=`
`+l[i].replace(" at new "," at ");return e.displayName&&u.includes("<anonymous>")&&(u=u.replace("<anonymous>",e.displayName)),u}while(1<=i&&0<=s);break}}}finally{Wp=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:"")?ta(n):""}function RE(e,t){switch(e.tag){case 26:case 27:case 5:return ta(e.type);case 16:return ta("Lazy");case 13:return e.child!==t&&t!==null?ta("Suspense Fallback"):ta("Suspense");case 19:return ta("SuspenseList");case 0:case 15:return Yp(e.type,!1);case 11:return Yp(e.type.render,!1);case 1:return Yp(e.type,!0);case 31:return ta("Activity");case 30:return ta("ViewTransition");default:return""}}function ty(e){try{var t="",n=null;do t+=RE(e,n),n=e,e=e.return;while(e);return t}catch(i){return`
Error generating stack: `+i.message+`
`+i.stack}}var Um=Object.prototype.hasOwnProperty,O0=sn.unstable_scheduleCallback,Zp=sn.unstable_cancelCallback,DE=sn.unstable_shouldYield,NE=sn.unstable_requestPaint,si=sn.unstable_now,UE=sn.unstable_getCurrentPriorityLevel,Gx=sn.unstable_ImmediatePriority,kx=sn.unstable_UserBlockingPriority,Rh=sn.unstable_NormalPriority,LE=sn.unstable_LowPriority,Xx=sn.unstable_IdlePriority,IE=sn.log,OE=sn.unstable_setDisableYieldValue,Ac=null,ai=null;function aa(e){if(typeof IE=="function"&&OE(e),ai&&typeof ai.setStrictMode=="function")try{ai.setStrictMode(Ac,e)}catch{}}var ri=Math.clz32?Math.clz32:BE,PE=Math.log,zE=Math.LN2;function BE(e){return e>>>=0,e===0?32:31-(PE(e)/zE|0)|0}var Hu=256,Gu=262144,ku=4194304;function Ka(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function ef(e,t,n){var i=e.pendingLanes;if(i===0)return 0;var s=0,a=e.suspendedLanes,r=e.pingedLanes;e=e.warmLanes;var o=i&134217727;return o!==0?(i=o&~a,i!==0?s=Ka(i):(r&=o,r!==0?s=Ka(r):n||(n=o&~e,n!==0&&(s=Ka(n))))):(o=i&~a,o!==0?s=Ka(o):r!==0?s=Ka(r):n||(n=i&~e,n!==0&&(s=Ka(n)))),s===0?0:t!==0&&t!==s&&(t&a)===0&&(a=s&-s,n=t&-t,a>=n||a===32&&(n&4194048)!==0)?t:s}function wc(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function qx(e,t){(t&8)!==0&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var i=31-ri(n),s=1<<i;t|=e[i],n&=~s}return t}function FE(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Wx(){var e=ku;return ku<<=1,(ku&62914560)===0&&(ku=4194304),e}function Jp(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function Cc(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function VE(e,t,n,i,s,a){var r=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var o=e.entanglements,l=e.expirationTimes,c=e.hiddenUpdates;for(n=r&~n;0<n;){var u=31-ri(n),f=1<<u;o[u]=0,l[u]=-1;var h=c[u];if(h!==null)for(c[u]=null,u=0;u<h.length;u++){var p=h[u];p!==null&&(p.lane&=-536870913)}n&=~f}i!==0&&Yx(e,i,0),a!==0&&s===0&&e.tag!==0&&(e.suspendedLanes|=a&~(r&~t))}function Yx(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var i=31-ri(t);e.entangledLanes|=t,e.entanglements[i]=e.entanglements[i]|1073741824|n&261930}function Zx(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var i=31-ri(n),s=1<<i;s&t|e[i]&t&&(e[i]|=t),n&=~s}}function Jx(e,t){var n=t&-t;return n=(n&42)!==0?1:P0(n),(n&(e.suspendedLanes|t))!==0?0:n}function P0(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function z0(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function Kx(){var e=ve.p;return e!==0?e:(e=window.event,e===void 0?32:N1(e.type))}function ey(e,t){var n=ve.p;try{return ve.p=e,t()}finally{ve.p=n}}var Fs=Math.random().toString(36).slice(2),_n="__reactFiber$"+Fs,Jn="__reactProps$"+Fs,Vo="__reactContainer$"+Fs,ny="__reactEvents$"+Fs,HE="__reactListeners$"+Fs,GE="__reactHandles$"+Fs,iy="__reactResources$"+Fs,Rc="__reactMarker$"+Fs,Dh="__reactLoad$"+Fs;function nf(e){delete e[_n],delete e[Jn],delete e[HE],delete e[GE]}function $a(e){var t;if(t=e[_n])return t;for(var n=e.parentNode;n;){if(t=n[Vo]||n[_n]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=xx(e);e!==null;){if(n=e[_n])return n;e=xx(e)}return t}e=n,n=e.parentNode}return null}function Ho(e){if(e=e[_n]||e[Vo]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Yl(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(K(33))}function _o(e){var t=e[iy];return t||(t=e[iy]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function fn(e){e[Rc]=!0}function Qx(e){e[Dh]=void 0}var jx=new Set,$x={};function mr(e,t){Co(e,t),Co(e+"Capture",t)}function Co(e,t){for($x[e]=t,e=0;e<t.length;e++)jx.add(t[e])}var kE=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),sy={},ay={};function XE(e){return Um.call(ay,e)?!0:Um.call(sy,e)?!1:kE.test(e)?ay[e]=!0:(sy[e]=!0,!1)}var pe=!1;function ry(){var e=pe;return pe=!1,e}function oh(e,t,n){if(XE(t))if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var i=t.toLowerCase().slice(0,5);if(i!=="data-"&&i!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,n)}}function Xu(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,n)}}function ws(e,t,n,i){if(i===null)e.removeAttribute(n);else{switch(typeof i){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttributeNS(t,n,i)}}function ti(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function tS(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function qE(e,t,n){var i=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof i<"u"&&typeof i.get=="function"&&typeof i.set=="function"){var s=i.get,a=i.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return s.call(this)},set:function(r){n=""+r,a.call(this,r)}}),Object.defineProperty(e,t,{enumerable:i.enumerable}),{getValue:function(){return n},setValue:function(r){n=""+r},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Lm(e){if(!e._valueTracker){var t=tS(e)?"checked":"value";e._valueTracker=qE(e,t,""+e[t])}}function eS(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),i="";return e&&(i=tS(e)?e.checked?"true":"false":e.value),e=i,e!==n?(t.setValue(e),!0):!1}var WE=/[\n"\\]/g;function Ai(e){return e.replace(WE,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function Im(e,t,n,i,s,a,r,o){e.name="",r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"?e.type=r:e.removeAttribute("type"),t!=null?r==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+ti(t)):e.value!==""+ti(t)&&(e.value=""+ti(t)):r!=="submit"&&r!=="reset"||e.removeAttribute("value"),t!=null?r==="number"&&e.value==t?Kp(e,ti(e.value)):Kp(e,ti(t)):n!=null?Kp(e,ti(n)):i!=null&&e.removeAttribute("value"),s==null&&a!=null&&(e.defaultChecked=!!a),s!=null&&(e.checked=s&&typeof s!="function"&&typeof s!="symbol"),o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"?e.name=""+ti(o):e.removeAttribute("name")}function nS(e,t,n,i,s,a,r,o){if(a!=null&&typeof a!="function"&&typeof a!="symbol"&&typeof a!="boolean"&&(e.type=a),t!=null||n!=null){if(!(a!=="submit"&&a!=="reset"||t!=null)){Lm(e);return}n=n!=null?""+ti(n):"",t=t!=null?""+ti(t):n,o||t===e.value||(e.value=t),e.defaultValue=t}i=i??s,i=typeof i!="function"&&typeof i!="symbol"&&!!i,e.checked=o?e.checked:!!i,e.defaultChecked=!!i,r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"&&(e.name=r),Lm(e)}function Kp(e,t){e.defaultValue!==""+t&&(e.defaultValue=""+t)}function vo(e,t,n,i){if(e=e.options,t){t={};for(var s=0;s<n.length;s++)t["$"+n[s]]=!0;for(n=0;n<e.length;n++)s=t.hasOwnProperty("$"+e[n].value),e[n].selected!==s&&(e[n].selected=s),s&&i&&(e[n].defaultSelected=!0)}else{for(n=""+ti(n),t=null,s=0;s<e.length;s++){if(e[s].value===n){e[s].selected=!0,i&&(e[s].defaultSelected=!0);return}t!==null||e[s].disabled||(t=e[s])}t!==null&&(t.selected=!0)}}function iS(e,t,n){if(t!=null&&(t=""+ti(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n!=null?""+ti(n):""}function sS(e,t,n,i){if(t==null){if(i!=null){if(n!=null)throw Error(K(92));if(Wl(i)){if(1<i.length)throw Error(K(93));i=i[0]}n=i}n==null&&(n=""),t=n}n=ti(t),e.defaultValue=n,i=e.textContent,i===n&&i!==""&&i!==null&&(e.value=i),Lm(e)}function Ro(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var YE=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function oy(e,t,n){var i=t.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?i?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":i?e.setProperty(t,n):typeof n!="number"||n===0||YE.has(t)?t==="float"?e.cssFloat=n:e[t]=(""+n).trim():e[t]=n+"px"}function aS(e,t,n){if(t!=null&&typeof t!="object")throw Error(K(62));if(e=e.style,n!=null){for(var i in n)!n.hasOwnProperty(i)||t!=null&&t.hasOwnProperty(i)||(i.indexOf("--")===0?e.setProperty(i,""):i==="float"?e.cssFloat="":e[i]="",pe=!0);for(var s in t)i=t[s],t.hasOwnProperty(s)&&n[s]!==i&&(oy(e,s,i),pe=!0)}else for(var a in t)t.hasOwnProperty(a)&&oy(e,a,t[a])}function B0(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var ZE=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),JE=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function lh(e){return JE.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function rs(){}var Om=null;function F0(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var oo=null,yo=null;function ly(e){var t=Ho(e);if(t&&(e=t.stateNode)){var n=e[Jn]||null;t:switch(e=t.stateNode,t.type){case"input":if(Im(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+Ai(""+t)+'"][type="radio"]'),t=0;t<n.length;t++){var i=n[t];if(i!==e&&i.form===e.form){var s=i[Jn]||null;if(!s)throw Error(K(90));Im(i,s.value,s.defaultValue,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name)}}for(t=0;t<n.length;t++)i=n[t],i.form===e.form&&eS(i)}break t;case"textarea":iS(e,n.value,n.defaultValue);break t;case"select":t=n.value,t!=null&&vo(e,!!n.multiple,t,!1)}}}var Qp=!1;function rS(e,t,n){if(Qp)return e(t,n);Qp=!0;try{var i=e(t);return i}finally{if(Qp=!1,(oo!==null||yo!==null)&&(_f(),oo&&(t=oo,e=yo,yo=oo=null,ly(t),e)))for(t=0;t<e.length;t++)ly(e[t])}}function uc(e,t){var n=e.stateNode;if(n===null)return null;var i=n[Jn]||null;if(i===null)return null;n=i[t];t:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(e=e.type,i=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!i;break t;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(K(231,t,typeof n));return n}var Ls=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Pm=!1;if(Ls)try{jr={},Object.defineProperty(jr,"passive",{get:function(){Pm=!0}}),window.addEventListener("test",jr,jr),window.removeEventListener("test",jr,jr)}catch{Pm=!1}var jr,ra=null,V0=null,ch=null;function oS(){if(ch)return ch;var e,t=V0,n=t.length,i,s="value"in ra?ra.value:ra.textContent,a=s.length;for(e=0;e<n&&t[e]===s[e];e++);var r=n-e;for(i=1;i<=r&&t[n-i]===s[a-i];i++);return ch=s.slice(e,1<i?1-i:void 0)}function uh(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function qu(){return!0}function cy(){return!1}function zn(e){function t(n,i,s,a,r){this._reactName=n,this._targetInst=s,this.type=i,this.nativeEvent=a,this.target=r,this.currentTarget=null;for(var o in e)e.hasOwnProperty(o)&&(n=e[o],this[o]=n?n(a):a[o]);return this.isDefaultPrevented=(a.defaultPrevented!=null?a.defaultPrevented:a.returnValue===!1)?qu:cy,this.isPropagationStopped=cy,this}return De(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=qu)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=qu)},persist:function(){},isPersistent:qu}),t}var Aa={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},sf=zn(Aa),Dc=De({},Aa,{view:0,detail:0}),KE=zn(Dc),jp,$p,Vl,af=De({},Dc,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:H0,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Vl&&(Vl&&e.type==="mousemove"?(jp=e.screenX-Vl.screenX,$p=e.screenY-Vl.screenY):$p=jp=0,Vl=e),jp)},movementY:function(e){return"movementY"in e?e.movementY:$p}}),uy=zn(af),QE=De({},af,{dataTransfer:0}),jE=zn(QE),$E=De({},Dc,{relatedTarget:0}),tm=zn($E),tA=De({},Aa,{animationName:0,elapsedTime:0,pseudoElement:0}),eA=zn(tA),nA=De({},Aa,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),iA=zn(nA),sA=De({},Aa,{data:0}),hy=zn(sA),aA={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},rA={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},oA={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function lA(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=oA[e])?!!t[e]:!1}function H0(){return lA}var cA=De({},Dc,{key:function(e){if(e.key){var t=aA[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=uh(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?rA[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:H0,charCode:function(e){return e.type==="keypress"?uh(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?uh(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),uA=zn(cA),hA=De({},af,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),fy=zn(hA),fA=De({},Aa,{submitter:0}),dA=zn(fA),pA=De({},Dc,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:H0}),mA=zn(pA),gA=De({},Aa,{propertyName:0,elapsedTime:0,pseudoElement:0}),_A=zn(gA),vA=De({},af,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),yA=zn(vA),xA=De({},Aa,{newState:0,oldState:0,source:0}),SA=zn(xA),MA=[9,13,27,32],G0=Ls&&"CompositionEvent"in window,Kl=null;Ls&&"documentMode"in document&&(Kl=document.documentMode);var bA=Ls&&"TextEvent"in window&&!Kl,lS=Ls&&(!G0||Kl&&8<Kl&&11>=Kl),dy=" ",py=!1;function cS(e,t){switch(e){case"keyup":return MA.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function uS(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var lo=!1;function TA(e,t){switch(e){case"compositionend":return uS(t);case"keypress":return t.which!==32?null:(py=!0,dy);case"textInput":return e=t.data,e===dy&&py?null:e;default:return null}}function EA(e,t){if(lo)return e==="compositionend"||!G0&&cS(e,t)?(e=oS(),ch=V0=ra=null,lo=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return lS&&t.locale!=="ko"?null:t.data;default:return null}}var AA={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function my(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!AA[e.type]:t==="textarea"}function hS(e,t,n,i){oo?yo?yo.push(i):yo=[i]:oo=i,t=jh(t,"onChange"),0<t.length&&(n=new sf("onChange","change",null,n,i),e.push({event:n,listeners:t}))}var Ql=null,hc=null;function wA(e){r1(e,0)}function rf(e){var t=Yl(e);if(eS(t))return e}function gy(e,t){if(e==="change")return t}var fS=!1;Ls&&(Ls?(Yu="oninput"in document,Yu||(em=document.createElement("div"),em.setAttribute("oninput","return;"),Yu=typeof em.oninput=="function"),Wu=Yu):Wu=!1,fS=Wu&&(!document.documentMode||9<document.documentMode));var Wu,Yu,em;function _y(){Ql&&(Ql.detachEvent("onpropertychange",dS),hc=Ql=null)}function dS(e){if(e.propertyName==="value"&&rf(hc)){var t=[];hS(t,hc,e,F0(e)),rS(wA,t)}}function CA(e,t,n){e==="focusin"?(_y(),Ql=t,hc=n,Ql.attachEvent("onpropertychange",dS)):e==="focusout"&&_y()}function RA(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return rf(hc)}function DA(e,t){if(e==="click")return rf(t)}function NA(e,t){if(e==="input"||e==="change")return rf(t)}function UA(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var li=typeof Object.is=="function"?Object.is:UA;function fc(e,t){if(li(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),i=Object.keys(t);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var s=n[i];if(!Um.call(t,s)||!li(e[s],t[s]))return!1}return!0}function zm(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function vy(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function yy(e,t){var n=vy(e);e=0;for(var i;n;){if(n.nodeType===3){if(i=e+n.textContent.length,e<=t&&i>=t)return{node:n,offset:t-e};e=i}t:{for(;n;){if(n.nextSibling){n=n.nextSibling;break t}n=n.parentNode}n=void 0}n=vy(n)}}function pS(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?pS(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function mS(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=zm(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=zm(e.document)}return t}function k0(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var LA=Ls&&"documentMode"in document&&11>=document.documentMode,co=null,Bm=null,jl=null,Fm=!1;function xy(e,t,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Fm||co==null||co!==zm(i)||(i=co,"selectionStart"in i&&k0(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),jl&&fc(jl,i)||(jl=i,i=jh(Bm,"onSelect"),0<i.length&&(t=new sf("onSelect","select",null,t,n),e.push({event:t,listeners:i}),t.target=co)))}function Za(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var uo={animationend:Za("Animation","AnimationEnd"),animationiteration:Za("Animation","AnimationIteration"),animationstart:Za("Animation","AnimationStart"),transitionrun:Za("Transition","TransitionRun"),transitionstart:Za("Transition","TransitionStart"),transitioncancel:Za("Transition","TransitionCancel"),transitionend:Za("Transition","TransitionEnd")},nm={},gS={};Ls&&(gS=document.createElement("div").style,"AnimationEvent"in window||(delete uo.animationend.animation,delete uo.animationiteration.animation,delete uo.animationstart.animation),"TransitionEvent"in window||delete uo.transitionend.transition);function gr(e){if(nm[e])return nm[e];if(!uo[e])return e;var t=uo[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in gS)return nm[e]=t[n];return e}var _S=gr("animationend"),vS=gr("animationiteration"),yS=gr("animationstart"),IA=gr("transitionrun"),OA=gr("transitionstart"),PA=gr("transitioncancel"),xS=gr("transitionend"),SS=new Map,Vm="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Vm.push("scrollEnd");function Hi(e,t){SS.set(e,t),mr(t,[e])}var zA=0;function Is(e,t){if(e.name!=null&&e.name!=="auto")return e.name;if(t.autoName!==null)return t.autoName;e=Vi.identifierPrefix;var n=zA++;return e="_"+e+"t_"+n.toString(32)+"_",t.autoName=e}function Sy(e){if(e==null||typeof e=="string")return e;var t=null,n=Ao;if(n!==null)for(var i=0;i<n.length;i++){var s=e[n[i]];if(s!=null){if(s==="none")return"none";t=t==null?s:t+(" "+s)}}return t??e.default}function Vs(e,t){return e=Sy(e),t=Sy(t),t==null?e==="auto"?null:e:t==="auto"?null:t}var Nh=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},bi=[],ho=0,X0=0;function of(){for(var e=ho,t=X0=ho=0;t<e;){var n=bi[t];bi[t++]=null;var i=bi[t];bi[t++]=null;var s=bi[t];bi[t++]=null;var a=bi[t];if(bi[t++]=null,i!==null&&s!==null){var r=i.pending;r===null?s.next=s:(s.next=r.next,r.next=s),i.pending=s}a!==0&&MS(n,s,a)}}function lf(e,t,n,i){bi[ho++]=e,bi[ho++]=t,bi[ho++]=n,bi[ho++]=i,X0|=i,e.lanes|=i,e=e.alternate,e!==null&&(e.lanes|=i)}function q0(e,t,n,i){return lf(e,t,n,i),Uh(e)}function _r(e,t){return lf(e,null,null,t),Uh(e)}function MS(e,t,n){e.lanes|=n;var i=e.alternate;i!==null&&(i.lanes|=n);for(var s=!1,a=e.return;a!==null;)a.childLanes|=n,i=a.alternate,i!==null&&(i.childLanes|=n),a.tag===22&&(e=a.stateNode,e===null||e._visibility&1||(s=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,s&&t!==null&&(s=31-ri(n),e=a.hiddenUpdates,i=e[s],i===null?e[s]=[t]:i.push(t),t.lane=n|536870912),a):null}function Uh(e){if(50<lc)throw lc=0,xh=null,Error(K(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var fo={};function BA(e,t,n,i){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Wn(e,t,n,i){return new BA(e,t,n,i)}function W0(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Ns(e,t){var n=e.alternate;return n===null?(n=Wn(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&1206910976,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function bS(e,t){e.flags&=1206910978;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function hh(e,t,n,i,s,a){var r=0;if(i=e,typeof i=="function")W0(i)&&(r=1);else if(typeof i=="string")r=uC(e,n,cs.current)?26:e==="html"||e==="head"||e==="body"?27:5;else t:switch(i){case wm:return e=Wn(31,n,t,s),e.elementType=wm,e.lanes=a,e;case ao:return nr(n.children,s,a,t);case Vx:r=8,s|=24;break;case Tm:return e=Wn(12,n,t,s|2),e.elementType=Tm,e.lanes=a,e;case Em:return e=Wn(13,n,t,s),e.elementType=Em,e.lanes=a,e;case Am:return e=Wn(19,n,t,s),e.elementType=Am,e.lanes=a,e;case EE:case Cm:return e=s|32,e=Wn(30,n,t,e),e.elementType=Cm,e.lanes=a,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof i=="object"&&i!==null)switch(i.$$typeof){case as:r=10;break t;case Hx:r=9;break t;case L0:r=11;break t;case I0:r=14;break t;case na:r=16,i=null;break t}r=29,n=Error(K(130,e===null?"null":typeof e,"")),i=null}return t=Wn(r,n,t,s),t.elementType=e,t.type=i,t.lanes=a,t}function nr(e,t,n,i){return e=Wn(7,e,i,t),e.lanes=n,e}function im(e,t,n){return e=Wn(6,e,null,t),e.lanes=n,e}function TS(e){var t=Wn(18,null,null,0);return t.stateNode=e,t}function sm(e,t,n){return t=Wn(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var My=new WeakMap;function wi(e,t){if(typeof e=="object"&&e!==null){var n=My.get(e);return n!==void 0?n:(t={value:e,source:t,stack:ty(t)},My.set(e,t),t)}return{value:e,source:t,stack:ty(t)}}var po=[],mo=0,Lh=null,dc=0,Ti=[],Ei=0,Sa=null,os=1,ls="";function Rs(e,t){po[mo++]=dc,po[mo++]=Lh,Lh=e,dc=t}function ES(e,t,n){Ti[Ei++]=os,Ti[Ei++]=ls,Ti[Ei++]=Sa,Sa=e;var i=os;e=ls;var s=32-ri(i)-1;i&=~(1<<s),n+=1;var a=32-ri(t)+s;if(30<a){var r=s-s%5;a=(i&(1<<r)-1).toString(32),i>>=r,s-=r,os=1<<32-ri(t)+s|n<<s|i,ls=a+e}else os=1<<a|n<<s|i,ls=e}function cf(e){e.return!==null&&(Rs(e,1),ES(e,1,0))}function Y0(e){for(;e===Lh;)Lh=po[--mo],po[mo]=null,dc=po[--mo],po[mo]=null;for(;e===Sa;)Sa=Ti[--Ei],Ti[Ei]=null,ls=Ti[--Ei],Ti[Ei]=null,os=Ti[--Ei],Ti[Ei]=null}function AS(e,t){Ti[Ei++]=os,Ti[Ei++]=ls,Ti[Ei++]=Sa,os=t.id,ls=t.overflow,Sa=e}var dn=null,Le=null,ie=!1,fa=null,Ci=!1,Hm=Error(K(519));function Ma(e){var t=Error(K(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw pc(wi(t,e)),Hm}function by(e){var t=e.stateNode,n=e.type,i=e.memoizedProps;switch(t[_n]=e,t[Jn]=i,n){case"dialog":oe("cancel",t),oe("close",t);break;case"iframe":case"object":case"embed":oe("load",t);break;case"video":case"audio":for(n=0;n<vc.length;n++)oe(vc[n],t);break;case"source":oe("error",t);break;case"img":case"image":case"link":oe("error",t),oe("load",t);break;case"details":oe("toggle",t);break;case"input":oe("invalid",t),nS(t,i.value,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name,!0);break;case"select":oe("invalid",t);break;case"textarea":oe("invalid",t),sS(t,i.value,i.defaultValue,i.children)}n=i.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||t.textContent===""+n||i.suppressHydrationWarning===!0||l1(t.textContent,n)?(i.popover!=null&&(oe("beforetoggle",t),oe("toggle",t)),i.onScroll!=null&&oe("scroll",t),i.onScrollEnd!=null&&oe("scrollend",t),i.onClick!=null&&(t.onclick=rs),t=!0):t=!1,t||Ma(e,!0)}function Ih(e){for(dn=e.return;dn;)switch(dn.tag){case 5:case 31:case 13:Ci=!1;return;case 27:case 3:Ci=!0;return;default:dn=dn.return}}function $r(e){if(e!==dn)return!1;if(!ie)return Ih(e),ie=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=!(n!=="form"&&n!=="button")||E0(e.type,e.memoizedProps)),n=!n),n&&Le&&Ma(e),Ih(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(K(317));Le=yx(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(K(317));Le=yx(e)}else t===27?(t=Le,wa(e.type)?(e=R0,R0=null,Le=e):Le=t):Le=dn?Ri(e.stateNode.nextSibling):null;return!0}function rr(){Le=dn=null,ie=!1}function am(){var e=fa;return e!==null&&(Xn===null?Xn=e:Xn.push.apply(Xn,e),fa=null),e}function pc(e){fa===null?fa=[e]:fa.push(e)}var Gm=fs(null),vr=null,Ds=null;function oa(e,t,n){Ie(Gm,t._currentValue),t._currentValue=n}function Us(e){e._currentValue=Gm.current,yn(Gm)}function fh(e,t,n){for(;e!==null;){var i=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,i!==null&&(i.childLanes|=t)):i!==null&&(i.childLanes&t)!==t&&(i.childLanes|=t),e===n)break;e=e.return}}function km(e,t,n,i){var s=e.child;for(s!==null&&(s.return=e);s!==null;){var a=s.dependencies;if(a!==null){var r=s.child;a=a.firstContext;t:for(;a!==null;){var o=a;a=s;for(var l=0;l<t.length;l++)if(o.context===t[l]){a.lanes|=n,o=a.alternate,o!==null&&(o.lanes|=n),fh(a.return,n,e),i||(r=null);break t}a=o.next}}else if(s.tag===18){if(r=s.return,r===null)throw Error(K(341));r.lanes|=n,a=r.alternate,a!==null&&(a.lanes|=n),fh(r,n,e),r=null}else s.tag===13&&s.memoizedState!==null&&s.memoizedState.dehydrated===null?(s.lanes|=n,r=s.alternate,r!==null&&(r.lanes|=n),fh(s.return,n,e),r=s.child,r=r!==null?r.sibling:null):r=s.child;if(r!==null)r.return=s;else for(r=s;r!==null;){if(r===e){r=null;break}if(s=r.sibling,s!==null){s.return=r.return,r=s;break}r=r.return}s=r}}function or(e,t,n,i){e=null;for(var s=t,a=!1;s!==null;){if(!a){if((s.flags&524288)!==0)a=!0;else if((s.flags&262144)!==0)break}if(s.tag===10){var r=s.alternate;if(r===null)throw Error(K(387));if(r=r.memoizedProps,r!==null){var o=s.type;li(s.pendingProps.value,r.value)||(e!==null?e.push(o):e=[o])}}else if(s===Ah.current){if(r=s.alternate,r===null)throw Error(K(387));r.memoizedState.memoizedState!==s.memoizedState.memoizedState&&(e!==null?e.push(zo):e=[zo])}s=s.return}return e!==null&&km(t,e,n,i),t.flags|=262144,e!==null}function Oh(e){for(e=e.firstContext;e!==null;){if(!li(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function lr(e){vr=e,Ds=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function vn(e){return wS(vr,e)}function Zu(e,t){return vr===null&&lr(e),wS(e,t)}function wS(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},Ds===null){if(e===null)throw Error(K(308));Ds=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else Ds=Ds.next=t;return n}var FA=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(n,i){e.push(i)}};this.abort=function(){t.aborted=!0,e.forEach(function(n){return n()})}},VA=sn.unstable_scheduleCallback,HA=sn.unstable_NormalPriority,Qe={$$typeof:as,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Z0(){return{controller:new FA,data:new Map,refCount:0}}function Nc(e){e.refCount--,e.refCount===0&&VA(HA,function(){e.controller.abort()})}function Ty(e,t){if((e.pendingLanes&4194048)!==0){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var i=t[e];n.indexOf(i)===-1&&n.push(i)}}}var Zl=null;function GA(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var $l=null,Xm=0,cr=0,xo=null;function kA(e,t){if($l===null){var n=$l=[];Xm=0,cr=Mg(),xo={status:"pending",value:void 0,then:function(i){n.push(i)}}}return Xm++,t.then(Ey,Ey),t}function Ey(){if(--Xm===0&&(Zl=null,$l!==null)){xo!==null&&(xo.status="fulfilled");var e=$l;$l=null,cr=0,xo=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function XA(e,t){var n=[],i={status:"pending",value:null,reason:null,then:function(s){n.push(s)}};return e.then(function(){i.status="fulfilled",i.value=t;for(var s=0;s<n.length;s++)(0,n[s])(t)},function(s){for(i.status="rejected",i.reason=s,s=0;s<n.length;s++)(0,n[s])(void 0)}),i}var Ay=Yt.S;Yt.S=function(e,t){if(qM=si(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&kA(e,t),Zl!==null)for(var n=Io;n!==null;)Ty(n,Zl),n=n.next;if(n=e.types,n!==null){for(var i=Io;i!==null;)Ty(i,n),i=i.next;if(cr!==0){i=Zl,i===null&&(i=Zl=[]);for(var s=0;s<n.length;s++){var a=n[s];i.indexOf(a)===-1&&i.push(a)}}}Ay!==null&&Ay(e,t)};var ir=fs(null);function J0(){var e=ir.current;return e!==null?e:Re.pooledCache}function dh(e,t){t===null?Ie(ir,ir.current):Ie(ir,t.pool)}function CS(){var e=J0();return e===null?null:{parent:Qe._currentValue,pool:e}}var Go=Error(K(460)),K0=Error(K(474)),uf=Error(K(542)),Ph={then:function(){}};function wy(e){return e=e.status,e==="fulfilled"||e==="rejected"}function RS(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(rs,rs),t=n),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,Ry(e),e===void 0&&!("reason"in t)?Error(K(600)):e;default:if(typeof t.status=="string")t.then(rs,rs);else{if(e=Re,e!==null&&100<e.shellSuspendCounter)throw Error(K(482));e=t,e.status="pending",e.then(function(i){if(t.status==="pending"){var s=t;s.status="fulfilled",s.value=i}},function(i){if(t.status==="pending"){var s=t;s.status="rejected",s.reason=i}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,Ry(e),e}throw sr=t,Go}}function Qa(e){try{var t=e._init;return t(e._payload)}catch(n){throw n!==null&&typeof n=="object"&&typeof n.then=="function"?(sr=n,Go):n}}var sr=null;function Cy(){if(sr===null)throw Error(K(459));var e=sr;return sr=null,e}function Ry(e){if(e===Go||e===uf)throw Error(K(483))}var So=null,mc=0;function Ju(e){var t=mc;return mc+=1,So===null&&(So=[]),RS(So,e,t)}function $s(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function Ku(e,t){throw t.$$typeof===TE?Error(K(525)):(e=Object.prototype.toString.call(t),Error(K(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function DS(e){function t(d,_){if(e){var v=d.deletions;v===null?(d.deletions=[_],d.flags|=16):v.push(_)}}function n(d,_){if(!e)return null;for(;_!==null;)t(d,_),_=_.sibling;return null}function i(d){for(var _=new Map;d!==null;)d.key===null?_.set(d.index,d):_.set(d.key,d),d=d.sibling;return _}function s(d,_){return d=Ns(d,_),d.index=0,d.sibling=null,d}function a(d,_,v){return d.index=v,e?(v=d.alternate,v!==null?(v=v.index,v<_?(d.flags|=2,_):v):(d.flags|=134217730,_)):(d.flags|=1048576,_)}function r(d){return e&&d.alternate===null&&(d.flags|=134217730),d}function o(d,_,v,x){return _===null||_.tag!==6?(_=im(v,d.mode,x),_.return=d,_):(_=s(_,v),_.return=d,_)}function l(d,_,v,x){var E=v.type;return E===ao?(d=u(d,_,v.props.children,x,v.key),$s(d,v),d):_!==null&&(_.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===na&&Qa(E)===_.type)?(_=s(_,v.props),$s(_,v),_.return=d,_):(_=hh(v.type,v.key,v.props,null,d.mode,x),$s(_,v),_.return=d,_)}function c(d,_,v,x){return _===null||_.tag!==4||_.stateNode.containerInfo!==v.containerInfo||_.stateNode.implementation!==v.implementation?(_=sm(v,d.mode,x),_.return=d,_):(_=s(_,v.children||[]),_.return=d,_)}function u(d,_,v,x,E){return _===null||_.tag!==7?(_=nr(v,d.mode,x,E),_.return=d,_):(_=s(_,v),_.return=d,_)}function f(d,_,v){if(typeof _=="string"&&_!==""||typeof _=="number"||typeof _=="bigint")return _=im(""+_,d.mode,v),_.return=d,_;if(typeof _=="object"&&_!==null){switch(_.$$typeof){case Vu:return v=hh(_.type,_.key,_.props,null,d.mode,v),$s(v,_),v.return=d,v;case ql:return _=sm(_,d.mode,v),_.return=d,_;case na:return _=Qa(_),f(d,_,v)}if(Wl(_)||Fl(_))return _=nr(_,d.mode,v,null),_.return=d,_;if(typeof _.then=="function")return f(d,Ju(_),v);if(_.$$typeof===as)return f(d,Zu(d,_),v);Ku(d,_)}return null}function h(d,_,v,x){var E=_!==null?_.key:null;if(typeof v=="string"&&v!==""||typeof v=="number"||typeof v=="bigint")return E!==null?null:o(d,_,""+v,x);if(typeof v=="object"&&v!==null){switch(v.$$typeof){case Vu:return v.key===E?l(d,_,v,x):null;case ql:return v.key===E?c(d,_,v,x):null;case na:return v=Qa(v),h(d,_,v,x)}if(Wl(v)||Fl(v))return E!==null?null:u(d,_,v,x,null);if(typeof v.then=="function")return h(d,_,Ju(v),x);if(v.$$typeof===as)return h(d,_,Zu(d,v),x);Ku(d,v)}return null}function p(d,_,v,x,E){if(typeof x=="string"&&x!==""||typeof x=="number"||typeof x=="bigint")return d=d.get(v)||null,o(_,d,""+x,E);if(typeof x=="object"&&x!==null){switch(x.$$typeof){case Vu:return d=d.get(x.key===null?v:x.key)||null,l(_,d,x,E);case ql:return d=d.get(x.key===null?v:x.key)||null,c(_,d,x,E);case na:return x=Qa(x),p(d,_,v,x,E)}if(Wl(x)||Fl(x))return d=d.get(v)||null,u(_,d,x,E,null);if(typeof x.then=="function")return p(d,_,v,Ju(x),E);if(x.$$typeof===as)return p(d,_,v,Zu(_,x),E);Ku(_,x)}return null}function g(d,_,v,x){for(var E=null,R=null,C=_,U=_=0,b=null;C!==null&&U<v.length;U++){C.index>U?(b=C,C=null):b=C.sibling;var M=h(d,C,v[U],x);if(M===null){C===null&&(C=b);break}e&&C&&M.alternate===null&&t(d,C),_=a(M,_,U),R===null?E=M:R.sibling=M,R=M,C=b}if(U===v.length)return n(d,C),ie&&Rs(d,U),E;if(C===null){for(;U<v.length;U++)C=f(d,v[U],x),C!==null&&(_=a(C,_,U),R===null?E=C:R.sibling=C,R=C);return ie&&Rs(d,U),E}for(C=i(C);U<v.length;U++)b=p(C,d,U,v[U],x),b!==null&&(e&&(M=b.alternate,M!==null&&C.delete(M.key===null?U:M.key)),_=a(b,_,U),R===null?E=b:R.sibling=b,R=b);return e&&C.forEach(function(D){return t(d,D)}),ie&&Rs(d,U),E}function S(d,_,v,x){if(v==null)throw Error(K(151));for(var E=null,R=null,C=_,U=_=0,b=null,M=v.next();C!==null&&!M.done;U++,M=v.next()){C.index>U?(b=C,C=null):b=C.sibling;var D=h(d,C,M.value,x);if(D===null){C===null&&(C=b);break}e&&C&&D.alternate===null&&t(d,C),_=a(D,_,U),R===null?E=D:R.sibling=D,R=D,C=b}if(M.done)return n(d,C),ie&&Rs(d,U),E;if(C===null){for(;!M.done;U++,M=v.next())M=f(d,M.value,x),M!==null&&(_=a(M,_,U),R===null?E=M:R.sibling=M,R=M);return ie&&Rs(d,U),E}for(C=i(C);!M.done;U++,M=v.next())M=p(C,d,U,M.value,x),M!==null&&(e&&(b=M.alternate,b!==null&&C.delete(b.key===null?U:b.key)),_=a(M,_,U),R===null?E=M:R.sibling=M,R=M);return e&&C.forEach(function(B){return t(d,B)}),ie&&Rs(d,U),E}function m(d,_,v,x){if(typeof v=="object"&&v!==null&&v.type===ao&&v.key===null&&v.props.ref===void 0&&(v=v.props.children),typeof v=="object"&&v!==null){switch(v.$$typeof){case Vu:t:{for(var E=v.key;_!==null;){if(_.key===E){if(E=v.type,E===ao){if(_.tag===7){n(d,_.sibling),x=s(_,v.props.children),$s(x,v),x.return=d,d=x;break t}}else if(_.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===na&&Qa(E)===_.type){n(d,_.sibling),x=s(_,v.props),$s(x,v),x.return=d,d=x;break t}n(d,_);break}else t(d,_);_=_.sibling}v.type===ao?(x=nr(v.props.children,d.mode,x,v.key),$s(x,v),x.return=d,d=x):(x=hh(v.type,v.key,v.props,null,d.mode,x),$s(x,v),x.return=d,d=x)}return r(d);case ql:t:{for(E=v.key;_!==null;){if(_.key===E)if(_.tag===4&&_.stateNode.containerInfo===v.containerInfo&&_.stateNode.implementation===v.implementation){n(d,_.sibling),x=s(_,v.children||[]),x.return=d,d=x;break t}else{n(d,_);break}else t(d,_);_=_.sibling}x=sm(v,d.mode,x),x.return=d,d=x}return r(d);case na:return v=Qa(v),m(d,_,v,x)}if(Wl(v))return g(d,_,v,x);if(Fl(v)){if(E=Fl(v),typeof E!="function")throw Error(K(150));return v=E.call(v),S(d,_,v,x)}if(typeof v.then=="function")return m(d,_,Ju(v),x);if(v.$$typeof===as)return m(d,_,Zu(d,v),x);Ku(d,v)}return typeof v=="string"&&v!==""||typeof v=="number"||typeof v=="bigint"?(v=""+v,_!==null&&_.tag===6?(n(d,_.sibling),x=s(_,v),x.return=d,d=x):(n(d,_),x=im(v,d.mode,x),x.return=d,d=x),r(d)):n(d,_)}return function(d,_,v,x){try{mc=0;var E=m(d,_,v,x);return So=null,E}catch(C){if(C===Go||C===uf)throw C;var R=Wn(29,C,null,d.mode);return R.lanes=x,R.return=d,R}finally{}}}var ur=DS(!0),NS=DS(!1),ia=!1;function Q0(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function qm(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function da(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function pa(e,t,n){var i=e.updateQueue;if(i===null)return null;if(i=i.shared,(_e&2)!==0){var s=i.pending;return s===null?t.next=t:(t.next=s.next,s.next=t),i.pending=t,t=Uh(e),MS(e,null,n),t}return lf(e,i,t,n),Uh(e)}function tc(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194048)!==0)){var i=t.lanes;i&=e.pendingLanes,n|=i,t.lanes=n,Zx(e,n)}}function rm(e,t){var n=e.updateQueue,i=e.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var s=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var r={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?s=a=r:a=a.next=r,n=n.next}while(n!==null);a===null?s=a=t:a=a.next=t}else s=a=t;n={baseState:i.baseState,firstBaseUpdate:s,lastBaseUpdate:a,shared:i.shared,callbacks:i.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var Wm=!1;function ec(){if(Wm){var e=xo;if(e!==null)throw e}}function nc(e,t,n,i){Wm=!1;var s=e.updateQueue;ia=!1;var a=s.firstBaseUpdate,r=s.lastBaseUpdate,o=s.shared.pending;if(o!==null){s.shared.pending=null;var l=o,c=l.next;l.next=null,r===null?a=c:r.next=c,r=l;var u=e.alternate;u!==null&&(u=u.updateQueue,o=u.lastBaseUpdate,o!==r&&(o===null?u.firstBaseUpdate=c:o.next=c,u.lastBaseUpdate=l))}if(a!==null){var f=s.baseState;r=0,u=c=l=null,o=a;do{var h=o.lane&-536870913,p=h!==o.lane;if(p?(ce&h)===h:(i&h)===h){h!==0&&h===cr&&(Wm=!0),u!==null&&(u=u.next={lane:0,tag:o.tag,payload:o.payload,callback:null,next:null});t:{var g=e,S=o;h=t;var m=n;switch(S.tag){case 1:if(g=S.payload,typeof g=="function"){f=g.call(m,f,h);break t}f=g;break t;case 3:g.flags=g.flags&-65537|128;case 0:if(g=S.payload,h=typeof g=="function"?g.call(m,f,h):g,h==null)break t;f=De({},f,h);break t;case 2:ia=!0}}h=o.callback,h!==null&&(e.flags|=64,p&&(e.flags|=8192),p=s.callbacks,p===null?s.callbacks=[h]:p.push(h))}else p={lane:h,tag:o.tag,payload:o.payload,callback:o.callback,next:null},u===null?(c=u=p,l=f):u=u.next=p,r|=h;if(o=o.next,o===null){if(o=s.shared.pending,o===null)break;p=o,o=p.next,p.next=null,s.lastBaseUpdate=p,s.shared.pending=null}}while(!0);u===null&&(l=f),s.baseState=l,s.firstBaseUpdate=c,s.lastBaseUpdate=u,a===null&&(s.shared.lanes=0),Ea|=r,e.lanes=r,e.memoizedState=f}}function US(e,t){if(typeof e!="function")throw Error(K(191,e));e.call(t)}function LS(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)US(n[e],t)}var ba=fs(null),zh=fs(0);function Dy(e,t){e=Bs,Ie(zh,e),Ie(ba,t),Bs=e|t.baseLanes}function Ym(){Ie(zh,Bs),Ie(ba,ba.current)}function j0(){Bs=zh.current,yn(ba),yn(zh)}var Mn=fs(null),wn=null;function ma(e){var t=e.alternate;Ie(xn,xn.current&1),Ie(Mn,e),wn===null&&(t===null||ba.current!==null||t.memoizedState!==null)&&(wn=e)}function Zm(e){Ie(xn,xn.current),Ie(Mn,e),wn===null&&(wn=e)}function IS(e){e.tag===22?(Ie(xn,xn.current),Ie(Mn,e),wn===null&&(wn=e)):ga()}function ga(){Ie(xn,xn.current),Ie(Mn,Mn.current)}function ei(e){yn(Mn),wn===e&&(wn=null),yn(xn)}var xn=fs(0);function gc(e,t){Ie(Mn,Mn.current),Ie(xn,t)}function $0(e){yn(xn),yn(Mn),wn===e&&(wn=null)}function Bh(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||C0(n)||Ag(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!=="independent"){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Os=0,jt=null,Ae=null,Ke=null,Fh=!1,Mo=!1,hr=!1,Vh=0,_c=0,bo=null,qA=0;function Ge(){throw Error(K(321))}function tg(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!li(e[n],t[n]))return!1;return!0}function eg(e,t,n,i,s,a){return Os=a,jt=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,Yt.H=e===null||e.memoizedState===null?hM:fM,hr=!1,a=n(i,s),hr=!1,Mo&&(a=PS(t,n,i,s)),OS(e),a}function OS(e){Yt.H=Hh;var t=Ae!==null&&Ae.next!==null;if(Os=0,Ke=Ae=jt=null,Fh=!1,_c=0,bo=null,t)throw Error(K(300));e===null||je||(e=e.dependencies,e!==null&&Oh(e)&&(je=!0))}function PS(e,t,n,i){jt=e;var s=0;do{if(Mo&&(bo=null),_c=0,Mo=!1,25<=s)throw Error(K(301));if(s+=1,Ke=Ae=null,e.updateQueue!=null){var a=e.updateQueue;a.lastEffect=null,a.events=null,a.stores=null,a.memoCache!=null&&(a.memoCache.index=0)}Yt.H=$A,a=t(n,i)}while(Mo);return a}function WA(){var e=Yt.H,t=e.useState()[0];return t=typeof t.then=="function"?Uc(t):t,e=e.useState()[0],(Ae!==null?Ae.memoizedState:null)!==e&&(jt.flags|=1024),t}function ng(){var e=Vh!==0;return Vh=0,e}function ig(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function sg(e){if(Fh){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}Fh=!1}Os=0,Ke=Ae=jt=null,Mo=!1,_c=Vh=0,bo=null}function Pn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Ke===null?jt.memoizedState=Ke=e:Ke=Ke.next=e,Ke}function Xe(){if(Ae===null){var e=jt.alternate;e=e!==null?e.memoizedState:null}else e=Ae.next;var t=Ke===null?jt.memoizedState:Ke.next;if(t!==null)Ke=t,Ae=e;else{if(e===null)throw jt.alternate===null?Error(K(467)):Error(K(310));Ae=e,e={memoizedState:Ae.memoizedState,baseState:Ae.baseState,baseQueue:Ae.baseQueue,queue:Ae.queue,next:null},Ke===null?jt.memoizedState=Ke=e:Ke=Ke.next=e}return Ke}function hf(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Uc(e){var t=_c;return _c+=1,bo===null&&(bo=[]),e=RS(bo,e,t),t=jt,(Ke===null?t.memoizedState:Ke.next)===null&&(t=t.alternate,Yt.H=t===null||t.memoizedState===null?hM:fM),e}function ff(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Uc(e);if(e.$$typeof===wE)return;if(e.$$typeof===as)return vn(e)}throw Error(K(438,String(e)))}function ag(e){var t=null,n=jt.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var i=jt.alternate;i!==null&&(i=i.updateQueue,i!==null&&(i=i.memoCache,i!=null&&(t={data:i.data.map(function(s){return s.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),n===null&&(n=hf(),jt.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),i=0;i<e;i++)n[i]=AE;return t.index++,n}function Ps(e,t){return typeof t=="function"?t(e):t}function ph(e){var t=Xe();return rg(t,Ae,e)}function rg(e,t,n){var i=e.queue;if(i===null)throw Error(K(311));i.lastRenderedReducer=n;var s=e.baseQueue,a=i.pending;if(a!==null){if(s!==null){var r=s.next;s.next=a.next,a.next=r}t.baseQueue=s=a,i.pending=null}if(a=e.baseState,s===null)e.memoizedState=a;else{t=s.next;var o=r=null,l=null,c=t,u=!1;do{var f=c.lane&-536870913;if(f!==c.lane?(ce&f)===f:(Os&f)===f){var h=c.revertLane;if(h===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),f===cr&&(u=!0);else if((Os&h)===h){c=c.next,h===cr&&(u=!0);continue}else f={lane:0,revertLane:c.revertLane,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},l===null?(o=l=f,r=a):l=l.next=f,jt.lanes|=h,Ea|=h;f=c.action,hr&&n(a,f),a=c.hasEagerState?c.eagerState:n(a,f)}else h={lane:f,revertLane:c.revertLane,gesture:c.gesture,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},l===null?(o=l=h,r=a):l=l.next=h,jt.lanes|=f,Ea|=f;c=c.next}while(c!==null&&c!==t);if(l===null?r=a:l.next=o,!li(a,e.memoizedState)&&(je=!0,u&&(n=xo,n!==null)))throw n;e.memoizedState=a,e.baseState=r,e.baseQueue=l,i.lastRenderedState=a}return s===null&&(i.lanes=0),[e.memoizedState,i.dispatch]}function om(e){var t=Xe(),n=t.queue;if(n===null)throw Error(K(311));n.lastRenderedReducer=e;var i=n.dispatch,s=n.pending,a=t.memoizedState;if(s!==null){n.pending=null;var r=s=s.next;do a=e(a,r.action),r=r.next;while(r!==s);li(a,t.memoizedState)||(je=!0),t.memoizedState=a,t.baseQueue===null&&(t.baseState=a),n.lastRenderedState=a}return[a,i]}function zS(e,t,n){var i=jt,s=Xe(),a=ie;if(a){if(n===void 0)throw Error(K(407));n=n()}else n=t();var r=!li((Ae||s).memoizedState,n);if(r&&(s.memoizedState=n,je=!0),s=s.queue,og(VS.bind(null,i,s,e),[e]),e=s.getSnapshot!==t||r||Ke!==null&&(Ke.memoizedState.tag&1)!==0,Do(e?9:8,{destroy:void 0},FS.bind(null,i,s,n,t),null),e){if(i.flags|=2048,Re===null)throw Error(K(349));a||(Os&127)!==0||BS(i,t,n)}return n}function BS(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=jt.updateQueue,t===null?(t=hf(),jt.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function FS(e,t,n,i){t.value=n,t.getSnapshot=i,HS(t)&&GS(e)}function VS(e,t,n){return n(function(){HS(t)&&GS(e)})}function HS(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!li(e,n)}catch{return!0}}function GS(e){var t=_r(e,2);t!==null&&Yn(t,e,2)}function Jm(e){var t=Pn();if(typeof e=="function"){var n=e;if(e=n(),hr){aa(!0);try{n()}finally{aa(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ps,lastRenderedState:e},t}function kS(e,t,n,i){return e.baseState=n,rg(e,Ae,typeof i=="function"?i:Ps)}function YA(e,t,n,i,s){if(pf(e))throw Error(K(485));if(e=t.action,e!==null){var a={payload:s,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(r){a.listeners.push(r)}};Yt.T!==null?n(!0):a.isTransition=!1,i(a),n=t.pending,n===null?(a.next=t.pending=a,XS(t,a)):(a.next=n.next,t.pending=n.next=a)}}function XS(e,t){var n=t.action,i=t.payload,s=e.state;if(t.isTransition){var a=Yt.T,r={};r.types=a!==null?a.types:null,Yt.T=r;try{var o=n(s,i),l=Yt.S;l!==null&&l(r,o),Ny(e,t,o)}catch(c){Km(e,t,c)}finally{a!==null&&r.types!==null&&(a.types=r.types),Yt.T=a}}else try{a=n(s,i),Ny(e,t,a)}catch(c){Km(e,t,c)}}function Ny(e,t,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(i){Uy(e,t,i)},function(i){return Km(e,t,i)}):Uy(e,t,n)}function Uy(e,t,n){t.status="fulfilled",t.value=n,qS(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,XS(e,n)))}function Km(e,t,n){var i=e.pending;if(e.pending=null,i!==null){i=i.next;do t.status="rejected",t.reason=n,qS(t),t=t.next;while(t!==i)}e.action=null}function qS(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function WS(e,t){return t}function Ly(e,t){if(ie){var n=Re.formState;if(n!==null){t:{var i=jt;if(ie){if(Le){e:{for(var s=Le,a=Ci;s.nodeType!==8;){if(!a){s=null;break e}if(s=Ri(s.nextSibling),s===null){s=null;break e}}a=s.data,s=a==="F!"||a==="F"?s:null}if(s){Le=Ri(s.nextSibling),i=s.data==="F!";break t}}Ma(i)}i=!1}i&&(t=n[0])}}return n=Pn(),n.memoizedState=n.baseState=t,i={pending:null,lanes:0,dispatch:null,lastRenderedReducer:WS,lastRenderedState:t},n.queue=i,n=lM.bind(null,jt,i),i.dispatch=n,i=Jm(!1),a=hg.bind(null,jt,!1,i.queue),i=Pn(),s={state:t,dispatch:null,action:e,pending:null},i.queue=s,n=YA.bind(null,jt,s,a,n),s.dispatch=n,i.memoizedState=e,[t,n,!1]}function Iy(e){var t=Xe();return YS(t,Ae,e)}function YS(e,t,n){if(t=rg(e,t,WS)[0],e=ph(Ps)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var i=Uc(t)}catch(r){throw r===Go?uf:r}else i=t;t=Xe();var s=t.queue,a=s.dispatch;return n!==t.memoizedState&&(jt.flags|=2048,Do(9,{destroy:void 0},ZA.bind(null,s,n),null)),[i,a,e]}function ZA(e,t){e.action=t}function Oy(e){var t=Xe(),n=Ae;if(n!==null)return YS(t,n,e);Xe(),t=t.memoizedState,n=Xe();var i=n.queue.dispatch;return n.memoizedState=e,[t,i,!1]}function Do(e,t,n,i){return e={tag:e,create:n,deps:i,inst:t,next:null},t=jt.updateQueue,t===null&&(t=hf(),jt.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(i=n.next,n.next=e,e.next=i,t.lastEffect=e),e}function ZS(){return Xe().memoizedState}function mh(e,t,n,i){var s=Pn();jt.flags|=e,s.memoizedState=Do(1|t,{destroy:void 0},n,i===void 0?null:i)}function df(e,t,n,i){var s=Xe();i=i===void 0?null:i;var a=s.memoizedState.inst;Ae!==null&&i!==null&&tg(i,Ae.memoizedState.deps)?s.memoizedState=Do(t,a,n,i):(jt.flags|=e,s.memoizedState=Do(1|t,a,n,i))}function Py(e,t){mh(8390656,8,e,t)}function og(e,t){df(2048,8,e,t)}function JA(e){jt.flags|=4;var t=jt.updateQueue;if(t===null)t=hf(),jt.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function JS(e){var t=Xe().memoizedState;return JA({ref:t,nextImpl:e}),function(){if((_e&2)!==0)throw Error(K(440));return t.impl.apply(void 0,arguments)}}function KS(e,t){return df(4,2,e,t)}function QS(e,t){return df(4,4,e,t)}function jS(e,t){if(typeof t=="function"){e=e();var n=t(e);return function(){typeof n=="function"?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function $S(e,t,n){n=n!=null?n.concat([e]):null,df(4,4,jS.bind(null,t,e),n)}function lg(){}function tM(e,t){var n=Xe();t=t===void 0?null:t;var i=n.memoizedState;return t!==null&&tg(t,i[1])?i[0]:(n.memoizedState=[e,t],e)}function eM(e,t){var n=Xe();t=t===void 0?null:t;var i=n.memoizedState;if(t!==null&&tg(t,i[1]))return i[0];if(i=e(),hr){aa(!0);try{e()}finally{aa(!1)}}return n.memoizedState=[i,t],i}function cg(e,t,n){return n===void 0||(Os&1073741824)!==0&&(ce&261930)===0?e.memoizedState=t:(e.memoizedState=n,e=YM(),jt.lanes|=e,Ea|=e,n)}function nM(e,t,n,i){return li(n,t)?n:ba.current!==null?(e=cg(e,n,i),li(e,t)||(je=!0),e):(Os&106)===0||(Os&1073741824)!==0&&(ce&261930)===0?(je=!0,e.memoizedState=n):(e=YM(),jt.lanes|=e,Ea|=e,t)}function iM(e,t,n,i,s){var a=ve.p;ve.p=a!==0&&8>a?a:8;var r=Yt.T,o={};o.types=r!==null?r.types:null,Yt.T=o,hg(e,!1,t,n);try{var l=s(),c=Yt.S;if(c!==null&&c(o,l),l!==null&&typeof l=="object"&&typeof l.then=="function"){var u=XA(l,i);ic(e,t,u,oi(e))}else ic(e,t,i,oi(e))}catch(f){ic(e,t,{then:function(){},status:"rejected",reason:f},oi())}finally{ve.p=a,r!==null&&o.types!==null&&(r.types=o.types),Yt.T=r}}function KA(){}function Qm(e,t,n,i){if(e.tag!==5)throw Error(K(476));var s=sM(e).queue;iM(e,s,t,er,n===null?KA:function(){return aM(e),n(i)})}function sM(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:er,baseState:er,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ps,lastRenderedState:er},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ps,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function aM(e){var t=sM(e);t.next===null&&(t=e.alternate.memoizedState),ic(e,t.next.queue,{},oi())}function ug(){return vn(zo)}function rM(){return Xe().memoizedState}function oM(){return Xe().memoizedState}function QA(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=oi();e=da(n);var i=pa(t,e,n);i!==null&&(Yn(i,t,n),tc(i,t,n)),t={cache:Z0()},e.payload=t;return}t=t.return}}function jA(e,t,n){var i=oi();n={lane:i,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},pf(e)?cM(t,n):(n=q0(e,t,n,i),n!==null&&(Yn(n,e,i),uM(n,t,i)))}function lM(e,t,n){var i=oi();ic(e,t,n,i)}function ic(e,t,n,i){var s={lane:i,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(pf(e))cM(t,s);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var r=t.lastRenderedState,o=a(r,n);if(s.hasEagerState=!0,s.eagerState=o,li(o,r))return lf(e,t,s,0),Re===null&&of(),!1}catch{}finally{}if(n=q0(e,t,s,i),n!==null)return Yn(n,e,i),uM(n,t,i),!0}return!1}function hg(e,t,n,i){if(i={lane:2,revertLane:Mg(),gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null},pf(e)){if(t)throw Error(K(479))}else t=q0(e,n,i,2),t!==null&&Yn(t,e,2)}function pf(e){var t=e.alternate;return e===jt||t!==null&&t===jt}function cM(e,t){Mo=Fh=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function uM(e,t,n){if((n&4194048)!==0){var i=t.lanes;i&=e.pendingLanes,n|=i,t.lanes=n,Zx(e,n)}}var Hh={readContext:vn,use:ff,useCallback:Ge,useContext:Ge,useEffect:Ge,useImperativeHandle:Ge,useLayoutEffect:Ge,useInsertionEffect:Ge,useMemo:Ge,useReducer:Ge,useRef:Ge,useState:Ge,useDebugValue:Ge,useDeferredValue:Ge,useTransition:Ge,useSyncExternalStore:Ge,useId:Ge,useHostTransitionStatus:Ge,useFormState:Ge,useActionState:Ge,useOptimistic:Ge,useMemoCache:Ge,useCacheRefresh:Ge,useEffectEvent:Ge},hM={readContext:vn,use:ff,useCallback:function(e,t){return Pn().memoizedState=[e,t===void 0?null:t],e},useContext:vn,useEffect:Py,useImperativeHandle:function(e,t,n){n=n!=null?n.concat([e]):null,mh(4194308,4,jS.bind(null,t,e),n)},useLayoutEffect:function(e,t){return mh(4194308,4,e,t)},useInsertionEffect:function(e,t){mh(4,2,e,t)},useMemo:function(e,t){var n=Pn();t=t===void 0?null:t;var i=e();if(hr){aa(!0);try{e()}finally{aa(!1)}}return n.memoizedState=[i,t],i},useReducer:function(e,t,n){var i=Pn();if(n!==void 0){var s=n(t);if(hr){aa(!0);try{n(t)}finally{aa(!1)}}}else s=t;return i.memoizedState=i.baseState=s,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:s},i.queue=e,e=e.dispatch=jA.bind(null,jt,e),[i.memoizedState,e]},useRef:function(e){var t=Pn();return e={current:e},t.memoizedState=e},useState:function(e){e=Jm(e);var t=e.queue,n=lM.bind(null,jt,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:lg,useDeferredValue:function(e,t){var n=Pn();return cg(n,e,t)},useTransition:function(){var e=Jm(!1);return e=iM.bind(null,jt,e.queue,!0,!1),Pn().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var i=jt,s=Pn();if(ie){if(n===void 0)throw Error(K(407));n=n()}else{if(n=t(),Re===null)throw Error(K(349));(ce&127)!==0||BS(i,t,n)}s.memoizedState=n;var a={value:n,getSnapshot:t};return s.queue=a,Py(VS.bind(null,i,a,e),[e]),i.flags|=2048,Do(9,{destroy:void 0},FS.bind(null,i,a,n,t),null),n},useId:function(){var e=Pn(),t=Re.identifierPrefix;if(ie){var n=ls,i=os;n=(i&~(1<<32-ri(i)-1)).toString(32)+n,t="_"+t+"R_"+n,n=Vh++,0<n&&(t+="H"+n.toString(32)),t+="_"}else n=qA++,t="_"+t+"r_"+n.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:ug,useFormState:Ly,useActionState:Ly,useOptimistic:function(e){var t=Pn();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=hg.bind(null,jt,!0,n),n.dispatch=t,[e,t]},useMemoCache:ag,useCacheRefresh:function(){return Pn().memoizedState=QA.bind(null,jt)},useEffectEvent:function(e){var t=Pn(),n={impl:e};return t.memoizedState=n,function(){if((_e&2)!==0)throw Error(K(440));return n.impl.apply(void 0,arguments)}}},fM={readContext:vn,use:ff,useCallback:tM,useContext:vn,useEffect:og,useImperativeHandle:$S,useInsertionEffect:KS,useLayoutEffect:QS,useMemo:eM,useReducer:ph,useRef:ZS,useState:function(){return ph(Ps)},useDebugValue:lg,useDeferredValue:function(e,t){var n=Xe();return nM(n,Ae.memoizedState,e,t)},useTransition:function(){var e=ph(Ps)[0],t=Xe().memoizedState;return[typeof e=="boolean"?e:Uc(e),t]},useSyncExternalStore:zS,useId:rM,useHostTransitionStatus:ug,useFormState:Iy,useActionState:Iy,useOptimistic:function(e,t){var n=Xe();return kS(n,Ae,e,t)},useMemoCache:ag,useCacheRefresh:oM,useEffectEvent:JS},$A={readContext:vn,use:ff,useCallback:tM,useContext:vn,useEffect:og,useImperativeHandle:$S,useInsertionEffect:KS,useLayoutEffect:QS,useMemo:eM,useReducer:om,useRef:ZS,useState:function(){return om(Ps)},useDebugValue:lg,useDeferredValue:function(e,t){var n=Xe();return Ae===null?cg(n,e,t):nM(n,Ae.memoizedState,e,t)},useTransition:function(){var e=om(Ps)[0],t=Xe().memoizedState;return[typeof e=="boolean"?e:Uc(e),t]},useSyncExternalStore:zS,useId:rM,useHostTransitionStatus:ug,useFormState:Oy,useActionState:Oy,useOptimistic:function(e,t){var n=Xe();return Ae!==null?kS(n,Ae,e,t):(n.baseState=e,[e,n.queue.dispatch])},useMemoCache:ag,useCacheRefresh:oM,useEffectEvent:JS};function lm(e,t,n,i){t=e.memoizedState,n=n(i,t),n=n==null?t:De({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var jm={enqueueSetState:function(e,t,n){e=e._reactInternals;var i=oi(),s=da(i);s.payload=t,n!=null&&(s.callback=n),t=pa(e,s,i),t!==null&&(Yn(t,e,i),tc(t,e,i))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var i=oi(),s=da(i);s.tag=1,s.payload=t,n!=null&&(s.callback=n),t=pa(e,s,i),t!==null&&(Yn(t,e,i),tc(t,e,i))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=oi(),i=da(n);i.tag=2,t!=null&&(i.callback=t),t=pa(e,i,n),t!==null&&(Yn(t,e,n),tc(t,e,n))}};function zy(e,t,n,i,s,a,r){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(i,a,r):t.prototype&&t.prototype.isPureReactComponent?!fc(n,i)||!fc(s,a):!0}function By(e,t,n,i){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,i),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,i),t.state!==e&&jm.enqueueReplaceState(t,t.state,null)}function fr(e,t){var n=t;if("ref"in t){n={};for(var i in t)i!=="ref"&&(n[i]=t[i])}if(e=e.defaultProps){n===t&&(n=De({},n));for(var s in e)n[s]===void 0&&(n[s]=e[s])}return n}function dM(e){Nh(e)}function pM(e){console.error(e)}function mM(e){Nh(e)}function Gh(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(i){setTimeout(function(){throw i})}}function Fy(e,t,n){try{var i=e.onCaughtError;i(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(s){setTimeout(function(){throw s})}}function $m(e,t,n){return n=da(n),n.tag=3,n.payload={element:null},n.callback=function(){Gh(e,t)},n}function gM(e){return e=da(e),e.tag=3,e}function _M(e,t,n,i){var s=n.type.getDerivedStateFromError;if(typeof s=="function"){var a=i.value;e.payload=function(){return s(a)},e.callback=function(){Fy(t,n,i)}}var r=n.stateNode;r!==null&&typeof r.componentDidCatch=="function"&&(e.callback=function(){Fy(t,n,i),typeof s!="function"&&(_a===null?_a=new Set([this]):_a.add(this));var o=i.stack;this.componentDidCatch(i.value,{componentStack:o!==null?o:""})})}function tw(e,t,n,i,s){if(n.flags|=32768,i!==null&&typeof i=="object"&&typeof i.then=="function"){if(t=n.alternate,t!==null&&or(t,n,s,!0),n=Mn.current,n!==null){switch(n.tag){case 31:case 13:case 19:return wn===null?Kh():n.alternate===null&&ke===0&&(ke=3),n.flags&=-257,n.flags|=65536,n.lanes=s,i===Ph?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([i]):t.add(i),mm(e,i,s)),!1;case 22:return n.flags|=65536,i===Ph?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([i])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([i]):n.add(i)),mm(e,i,s)),!1}throw Error(K(435,n.tag))}return mm(e,i,s),Kh(),!1}if(ie)return t=Mn.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=s,i!==Hm&&(e=Error(K(422),{cause:i}),pc(wi(e,n)))):(i!==Hm&&(t=Error(K(423),{cause:i}),pc(wi(t,n))),e=e.current.alternate,e.flags|=65536,s&=-s,e.lanes|=s,i=wi(i,n),s=$m(e.stateNode,i,s),rm(e,s),ke!==4&&(ke=2)),!1;var a=Error(K(520),{cause:i});if(a=wi(a,n),oc===null?oc=[a]:oc.push(a),ke!==4&&(ke=2),t===null)return!0;i=wi(i,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=s&-s,n.lanes|=e,e=$m(n.stateNode,i,e),rm(n,e),!1;case 1:if(t=n.type,a=n.stateNode,(n.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||a!==null&&typeof a.componentDidCatch=="function"&&(_a===null||!_a.has(a))))return n.flags|=65536,s&=-s,n.lanes|=s,s=gM(s),_M(s,e,n,i),rm(n,s),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var fg=Error(K(461)),je=!1;function en(e,t,n,i){t.child=e===null?NS(t,null,n,i):ur(t,e.child,n,i)}function Vy(e,t,n,i,s){n=n.render;var a=t.ref;if("ref"in i){var r={};for(var o in i)o!=="ref"&&(r[o]=i[o])}else r=i;return lr(t),i=eg(e,t,n,r,a,s),o=ng(),e!==null&&!je?(ig(e,t,s),zs(e,t,s)):(ie&&o&&cf(t),t.flags|=1,en(e,t,i,s),t.child)}function Hy(e,t,n,i,s){if(e===null){var a=n.type;return typeof a=="function"&&!W0(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,vM(e,t,a,i,s)):(e=hh(n.type,null,i,t,t.mode,s),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!pg(e,s)){var r=a.memoizedProps;if(n=n.compare,n=n!==null?n:fc,n(r,i)&&e.ref===t.ref)return zs(e,t,s)}return t.flags|=1,e=Ns(a,i),e.ref=t.ref,e.return=t,t.child=e}function vM(e,t,n,i,s){if(e!==null){var a=e.memoizedProps;if(fc(a,i)&&e.ref===t.ref)if(je=!1,t.pendingProps=i=a,pg(e,s))(e.flags&131072)!==0&&(je=!0);else return t.lanes=e.lanes,zs(e,t,s)}return t0(e,t,n,i,s)}function yM(e,t,n,i){var s=i.children,a=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),i.mode==="hidden"){if((t.flags&128)!==0){if(a=a!==null?a.baseLanes|n:n,e!==null){for(i=t.child=e.child,s=0;i!==null;)s=s|i.lanes|i.childLanes,i=i.sibling;i=s&~a}else i=0,t.child=null;return Gy(e,t,a,n,i)}if((n&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&dh(t,a!==null?a.cachePool:null),a!==null?Dy(t,a):Ym(),IS(t);else return i=t.lanes=536870912,Gy(e,t,a!==null?a.baseLanes|n:n,n,i)}else a!==null?(dh(t,a.cachePool),Dy(t,a),ga(),t.memoizedState=null):(e!==null&&dh(t,null),Ym(),ga());return en(e,t,s,n),t.child}function sc(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function Gy(e,t,n,i,s){var a=J0();return a=a===null?null:{parent:Qe._currentValue,pool:a},t.memoizedState={baseLanes:n,cachePool:a},e!==null&&dh(t,null),Ym(),IS(t),e!==null&&or(e,t,i,!0),t.childLanes=s,null}function gh(e,t){return t=mf({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function ky(e,t,n){return ur(t,e.child,null,n),e=gh(t,t.pendingProps),e.flags|=2,ei(t),t.memoizedState=null,e}function ew(e,t,n){var i=t.pendingProps,s=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(ie){if(i.mode==="hidden")return e=gh(t,i),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},sc(null,e);if(Zm(t),(e=Le)?(e=y1(e,Ci),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Sa!==null?{id:os,overflow:ls}:null,retryLane:536870912,hydrationErrors:null},n=TS(e),n.return=t,t.child=n,dn=t,Le=null)):e=null,e===null)throw Ma(t);return t.lanes=536870912,null}return gh(t,i)}var a=e.memoizedState;if(a!==null){var r=a.dehydrated;if(Zm(t),s)if(t.flags&256)t.flags&=-257,t=ky(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(K(558));else if(je||or(e,t,n,!1),s=(n&e.childLanes)!==0,je||s){if(ba.current===null){if(i=Re,i!==null&&(r=Jx(i,n),r!==0&&r!==a.retryLane))throw a.retryLane=r,_r(e,r),Yn(i,e,r),fg;Kh()}t=ky(e,t,n)}else e=a.treeContext,Le=Ri(r.nextSibling),dn=t,ie=!0,fa=null,Ci=!1,e!==null&&AS(t,e),t=gh(t,i),t.flags|=134221824;return t}return e=Ns(e.child,{mode:i.mode,children:i.children}),e.ref=t.ref,t.child=e,e.return=t,e}function eo(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(K(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function t0(e,t,n,i,s){return lr(t),n=eg(e,t,n,i,void 0,s),i=ng(),e!==null&&!je?(ig(e,t,s),zs(e,t,s)):(ie&&i&&cf(t),t.flags|=1,en(e,t,n,s),t.child)}function Xy(e,t,n,i,s,a){return lr(t),t.updateQueue=null,n=PS(t,i,n,s),OS(e),i=ng(),e!==null&&!je?(ig(e,t,a),zs(e,t,a)):(ie&&i&&cf(t),t.flags|=1,en(e,t,n,a),t.child)}function qy(e,t,n,i,s){if(lr(t),t.stateNode===null){var a=fo,r=n.contextType;typeof r=="object"&&r!==null&&(a=vn(r)),a=new n(i,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=jm,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=i,a.state=t.memoizedState,a.refs={},Q0(t),r=n.contextType,a.context=typeof r=="object"&&r!==null?vn(r):fo,a.state=t.memoizedState,r=n.getDerivedStateFromProps,typeof r=="function"&&(lm(t,n,r,i),a.state=t.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof a.getSnapshotBeforeUpdate=="function"||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(r=a.state,typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount(),r!==a.state&&jm.enqueueReplaceState(a,a.state,null),nc(t,i,a,s),ec(),a.state=t.memoizedState),typeof a.componentDidMount=="function"&&(t.flags|=4194308),i=!0}else if(e===null){a=t.stateNode;var o=t.memoizedProps,l=fr(n,o);a.props=l;var c=a.context,u=n.contextType;r=fo,typeof u=="object"&&u!==null&&(r=vn(u));var f=n.getDerivedStateFromProps;u=typeof f=="function"||typeof a.getSnapshotBeforeUpdate=="function",o=t.pendingProps!==o,u||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o||c!==r)&&By(t,a,i,r),ia=!1;var h=t.memoizedState;a.state=h,nc(t,i,a,s),ec(),c=t.memoizedState,o||h!==c||ia?(typeof f=="function"&&(lm(t,n,f,i),c=t.memoizedState),(l=ia||zy(t,n,l,i,h,c,r))?(u||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount=="function"&&(t.flags|=4194308)):(typeof a.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=i,t.memoizedState=c),a.props=i,a.state=c,a.context=r,i=l):(typeof a.componentDidMount=="function"&&(t.flags|=4194308),i=!1)}else{a=t.stateNode,qm(e,t),r=t.memoizedProps,u=fr(n,r),a.props=u,f=t.pendingProps,h=a.context,c=n.contextType,l=fo,typeof c=="object"&&c!==null&&(l=vn(c)),o=n.getDerivedStateFromProps,(c=typeof o=="function"||typeof a.getSnapshotBeforeUpdate=="function")||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(r!==f||h!==l)&&By(t,a,i,l),ia=!1,h=t.memoizedState,a.state=h,nc(t,i,a,s),ec();var p=t.memoizedState;r!==f||h!==p||ia||e!==null&&e.dependencies!==null&&Oh(e.dependencies)?(typeof o=="function"&&(lm(t,n,o,i),p=t.memoizedState),(u=ia||zy(t,n,u,i,h,p,l)||e!==null&&e.dependencies!==null&&Oh(e.dependencies))?(c||typeof a.UNSAFE_componentWillUpdate!="function"&&typeof a.componentWillUpdate!="function"||(typeof a.componentWillUpdate=="function"&&a.componentWillUpdate(i,p,l),typeof a.UNSAFE_componentWillUpdate=="function"&&a.UNSAFE_componentWillUpdate(i,p,l)),typeof a.componentDidUpdate=="function"&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof a.componentDidUpdate!="function"||r===e.memoizedProps&&h===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||r===e.memoizedProps&&h===e.memoizedState||(t.flags|=1024),t.memoizedProps=i,t.memoizedState=p),a.props=i,a.state=p,a.context=l,i=u):(typeof a.componentDidUpdate!="function"||r===e.memoizedProps&&h===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||r===e.memoizedProps&&h===e.memoizedState||(t.flags|=1024),i=!1)}return a=i,eo(e,t),i=(t.flags&128)!==0,a||i?(a=t.stateNode,n=i&&typeof n.getDerivedStateFromError!="function"?null:a.render(),t.flags|=1,e!==null&&i?(t.child=ur(t,e.child,null,s),t.child=ur(t,null,n,s)):en(e,t,n,s),t.memoizedState=a.state,e=t.child):e=zs(e,t,s),e}function Wy(e,t,n,i){return rr(),t.flags|=256,en(e,t,n,i),t.child}var e0={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function n0(e){return{baseLanes:e,cachePool:CS()}}function i0(e,t,n){return e=e!==null?e.childLanes&~n:0,t&&(e|=ii),e}function xM(e,t,n){var i=t.pendingProps,s=!1,a=(t.flags&128)!==0,r;if((r=a)||(r=e!==null&&e.memoizedState===null?!1:(xn.current&2)!==0),r&&(s=!0,t.flags&=-129),r=(t.flags&32)!==0,t.flags&=-33,e===null){if(ie){if(s?ma(t):ga(),(e=Le)?(e=y1(e,Ci),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Sa!==null?{id:os,overflow:ls}:null,retryLane:536870912,hydrationErrors:null},n=TS(e),n.return=t,t.child=n,dn=t,Le=null)):e=null,e===null)throw Ma(t);return Ag(e)?t.lanes=32:t.lanes=536870912,null}return a=i.children,i=i.fallback,s?(ga(),s=t.mode,a=mf({mode:"hidden",children:a},s),i=nr(i,s,n,null),a.return=t,i.return=t,a.sibling=i,t.child=a,i=t.child,i.memoizedState=n0(n),i.childLanes=i0(e,r,n),t.memoizedState=e0,sc(null,i)):(ma(t),dg(t,a))}var o=e.memoizedState;if(o!==null){var l=o.dehydrated;if(l!==null)return nw(e,t,a,r,i,l,o,n)}return s?(ga(),s=i.fallback,a=t.mode,o=e.child,l=o.sibling,i=Ns(o,{mode:"hidden",children:i.children}),i.subtreeFlags=o.subtreeFlags&1206910976,l!==null?s=Ns(l,s):(s=nr(s,a,n,null),s.flags|=2),s.return=t,i.return=t,i.sibling=s,t.child=i,sc(null,i),i=t.child,s=e.child.memoizedState,s===null?s=n0(n):(a=s.cachePool,a!==null?(o=Qe._currentValue,a=a.parent!==o?{parent:o,pool:o}:a):a=CS(),s={baseLanes:s.baseLanes|n,cachePool:a}),i.memoizedState=s,i.childLanes=i0(e,r,n),t.memoizedState=e0,sc(e.child,i)):(ma(t),n=e.child,e=n.sibling,n=Ns(n,{mode:"visible",children:i.children}),n.return=t,n.sibling=null,e!==null&&(r=t.deletions,r===null?(t.deletions=[e],t.flags|=16):r.push(e)),t.child=n,t.memoizedState=null,n)}function dg(e,t){return t=mf({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function mf(e,t){return e=Wn(22,e,null,t),e.lanes=0,e}function Qu(e,t,n){return ur(t,e.child,null,n),e=dg(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function nw(e,t,n,i,s,a,r,o){if(n)return t.flags&256?(ma(t),t.flags&=-257,Qu(e,t,o)):t.memoizedState!==null?(ga(),t.child=e.child,t.flags|=128,null):(ga(),a=s.fallback,r=t.mode,s=mf({mode:"visible",children:s.children},r),a=nr(a,r,o,null),a.flags|=2,s.return=t,a.return=t,s.sibling=a,t.child=s,ur(t,e.child,null,o),s=t.child,s.memoizedState=n0(o),s.childLanes=i0(e,i,o),t.memoizedState=e0,sc(null,s));if(ma(t),Ag(a)){if(i=a.nextSibling&&a.nextSibling.dataset,i)var l=i.dgst;return i=l,i!==""&&(s=Error(K(419)),s.stack="",s.digest=i,pc({value:s,source:null,stack:null})),Qu(e,t,o)}if(je||or(e,t,o,!1),i=(o&e.childLanes)!==0,je||i){if(ba.current!==null)return Qu(e,t,o);if(i=Re,i!==null&&(s=Jx(i,o),s!==0&&s!==r.retryLane))throw r.retryLane=s,_r(e,s),Yn(i,e,s),fg;return C0(a)||Kh(),Qu(e,t,o)}return C0(a)?(t.flags|=192,t.child=e.child,null):(e=r.treeContext,Le=Ri(a.nextSibling),dn=t,ie=!0,fa=null,Ci=!1,e!==null&&AS(t,e),t=dg(t,s.children),t.flags|=134221824,t)}function Yy(e,t,n){e.lanes|=t;var i=e.alternate;i!==null&&(i.lanes|=t),fh(e.return,t,n)}function Zy(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&Bh(n)===null&&(t=e),e=e.sibling}return t}function ju(e,t,n,i,s,a){var r=e.memoizedState;r===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:s,treeForkCount:a}:(r.isBackwards=t,r.rendering=null,r.renderingStartTime=0,r.last=i,r.tail=n,r.tailMode=s,r.treeForkCount=a)}function cm(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function s0(e,t,n){var i=t.pendingProps,s=i.revealOrder,a=i.tail;i=i.children;var r=xn.current;if(t.flags&128)return gc(t,r),null;var o=(r&2)!==0;if(o?(r=r&1|2,t.flags|=128):r&=1,gc(t,r),s==="backwards"&&e!==null?(cm(e),en(e,t,i,n),cm(e)):en(e,t,i,n),i=ie?dc:0,!o&&e!==null&&(e.flags&128)!==0)t:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Yy(e,n,t);else if(e.tag===19)Yy(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break t;for(;e.sibling===null;){if(e.return===null||e.return===t)break t;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(s){case"backwards":n=Zy(t.child),n===null?(s=t.child,t.child=null):(s=n.sibling,n.sibling=null,cm(t)),ju(t,!0,s,null,a,i);break;case"unstable_legacy-backwards":for(n=null,s=t.child,t.child=null;s!==null;){if(e=s.alternate,e!==null&&Bh(e)===null){t.child=s;break}e=s.sibling,s.sibling=n,n=s,s=e}ju(t,!0,n,null,a,i);break;case"together":ju(t,!1,null,null,void 0,i);break;case"independent":t.memoizedState=null;break;default:n=Zy(t.child),n===null?(s=t.child,t.child=null):(s=n.sibling,n.sibling=null),ju(t,!1,s,n,a,i)}return t.child}function Jy(e,t,n){var i=t.pendingProps;return oa(t,t.type,i.value),en(e,t,i.children,n),t.child}function zs(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),Ea|=t.lanes,(n&t.childLanes)===0)if(e!==null){if(or(e,t,n,!1),(n&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(K(153));if(t.child!==null){for(e=t.child,n=Ns(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Ns(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function pg(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&Oh(e)))}function iw(e,t,n){switch(t.tag){case 3:wh(t,t.stateNode.containerInfo),oa(t,Qe,e.memoizedState.cache),rr();break;case 27:case 5:Nm(t);break;case 4:wh(t,t.stateNode.containerInfo);break;case 10:oa(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,Zm(t),null;break;case 13:var i=t.memoizedState;if(i!==null){if(i.dehydrated!==null)return ma(t),t.flags|=128,null;i=or(e,t,n,!1);var s=t.child.childLanes;return i||(n&s)!==0?xM(e,t,n):(ma(t),e=zs(e,t,n),e!==null?e.sibling:null)}ma(t);break;case 19:if(t.flags&128)return s0(e,t,n);if(s=(e.flags&128)!==0,i=(n&t.childLanes)!==0,i||(or(e,t,n,!1),i=(n&t.childLanes)!==0),s){if(i)return s0(e,t,n);t.flags|=128}if(s=t.memoizedState,s!==null&&(s.rendering=null,s.tail=null,s.lastEffect=null),gc(t,xn.current),i)break;return null;case 22:return t.lanes=0,yM(e,t,n,t.pendingProps);case 24:oa(t,Qe,e.memoizedState.cache)}return zs(e,t,n)}function SM(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps)je=!0;else{if(!pg(e,n)&&(t.flags&128)===0)return je=!1,iw(e,t,n);je=(e.flags&131072)!==0}else je=!1,ie&&(t.flags&1048576)!==0&&ES(t,dc,t.index);switch(t.lanes=0,t.tag){case 16:t:{var i=t.pendingProps;if(e=Qa(t.elementType),t.type=e,typeof e=="function")W0(e)?(i=fr(e,i),t.tag=1,t=qy(null,t,e,i,n)):(t.tag=0,t=t0(null,t,e,i,n));else{if(e!=null){var s=e.$$typeof;if(s===L0){t.tag=11,t=Vy(null,t,e,i,n);break t}else if(s===I0){t.tag=14,t=Hy(null,t,e,i,n);break t}else if(s===as){t.tag=10,t.type=e,t=Jy(null,t,n);break t}}throw t=Rm(e)||e,Error(K(306,t,""))}}return t;case 0:return t0(e,t,t.type,t.pendingProps,n);case 1:return i=t.type,s=fr(i,t.pendingProps),qy(e,t,i,s,n);case 3:t:{if(wh(t,t.stateNode.containerInfo),e===null)throw Error(K(387));i=t.pendingProps;var a=t.memoizedState;s=a.element,qm(e,t),nc(t,i,null,n);var r=t.memoizedState;if(i=r.cache,oa(t,Qe,i),i!==a.cache&&km(t,[Qe],n,!0),ec(),i=r.element,a.isDehydrated)if(a={element:i,isDehydrated:!1,cache:r.cache},t.updateQueue.baseState=a,t.memoizedState=a,t.flags&256){t=Wy(e,t,i,n);break t}else if(i!==s){s=wi(Error(K(424)),t),pc(s),t=Wy(e,t,i,n);break t}else{switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(Le=Ri(e.firstChild),dn=t,ie=!0,fa=null,Ci=!0,n=NS(t,null,i,n),t.child=n;n;)n.flags=n.flags&-3|134221824,n=n.sibling}else{if(rr(),i===s){t=zs(e,t,n);break t}en(e,t,i,n)}t=t.child}return t;case 26:return eo(e,t),e===null?(n=Mx(t.type,null,t.pendingProps,null))?t.memoizedState=n:ie||(t.stateNode=u1(t.type,t.pendingProps,ha.current,t)):t.memoizedState=Mx(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Nm(t),e===null&&ie&&(i=t.stateNode=x1(t.type,t.pendingProps,ha.current),dn=t,Ci=!0,s=Le,wa(t.type)?(R0=s,Le=Ri(i.firstChild)):Le=s),en(e,t,t.pendingProps.children,n),eo(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&ie&&((s=i=Le)&&(i=Jw(i,t.type,t.pendingProps,Ci),i!==null?(t.stateNode=i,dn=t,Le=Ri(i.firstChild),Ci=!1,s=!0):s=!1),s||Ma(t)),Nm(t),s=t.type,a=t.pendingProps,r=e!==null?e.memoizedProps:null,i=a.children,E0(s,a)?i=null:r!==null&&E0(s,r)&&(t.flags|=32),t.memoizedState!==null&&(s=eg(e,t,WA,null,null,n),zo._currentValue=s),eo(e,t),en(e,t,i,n),t.child;case 6:return e===null&&ie&&((e=n=Le)&&(n=Kw(n,t.pendingProps,Ci),n!==null?(t.stateNode=n,dn=t,Le=null,e=!0):e=!1),e||Ma(t)),null;case 13:return xM(e,t,n);case 4:return wh(t,t.stateNode.containerInfo),i=t.pendingProps,e===null?t.child=ur(t,null,i,n):en(e,t,i,n),t.child;case 11:return Vy(e,t,t.type,t.pendingProps,n);case 7:return i=t.pendingProps,eo(e,t),en(e,t,i,n),t.child;case 8:return en(e,t,t.pendingProps.children,n),t.child;case 12:return en(e,t,t.pendingProps.children,n),t.child;case 10:return Jy(e,t,n);case 9:return s=t.type._context,i=t.pendingProps.children,lr(t),s=vn(s),i=i(s),t.flags|=1,en(e,t,i,n),t.child;case 14:return Hy(e,t,t.type,t.pendingProps,n);case 15:return vM(e,t,t.type,t.pendingProps,n);case 19:return s0(e,t,n);case 31:return ew(e,t,n);case 22:return yM(e,t,n,t.pendingProps);case 24:return lr(t),i=vn(Qe),e===null?(s=J0(),s===null&&(s=Re,a=Z0(),s.pooledCache=a,a.refCount++,a!==null&&(s.pooledCacheLanes|=n),s=a),t.memoizedState={parent:i,cache:s},Q0(t),oa(t,Qe,s)):((e.lanes&n)!==0&&(qm(e,t),nc(t,null,null,n),ec()),s=e.memoizedState,a=t.memoizedState,s.parent!==i?(s={parent:i,cache:i},t.memoizedState=s,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=s),oa(t,Qe,i)):(i=a.cache,oa(t,Qe,i),i!==s.cache&&km(t,[Qe],n,!0))),en(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),i=t.pendingProps,i.name!=null&&i.name!=="auto"?t.flags|=e===null?18882560:18874368:ie&&cf(t),e!==null&&e.memoizedProps.name!==i.name?t.flags|=4194816:eo(e,t),en(e,t,i.children,n),t.child;case 29:throw t.pendingProps}throw Error(K(156,t.tag))}function Cs(e){e.flags|=4}function um(e,t,n,i,s){var a;if((a=(e.mode&32)!==0)&&(a=n===null?Ex(t,i):Ex(t,i)&&(i.src!==n.src||i.srcSet!==n.srcSet)),a){if(e.flags|=16777216,(s&335544128)===s)if(e.stateNode.complete)e.flags|=8192;else if(KM())e.flags|=8192;else throw sr=Ph,K0}else e.flags&=-16777217}function Ky(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!T1(t))if(KM())e.flags|=8192;else throw sr=Ph,K0}function $u(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?Wx():536870912,e.lanes|=t,No|=t)}function Hl(e,t){if(!ie)switch(e.tailMode){case"visible":break;case"collapsed":for(var n=e.tail,i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:i.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function Ue(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,i=0;if(t)for(var s=e.child;s!==null;)n|=s.lanes|s.childLanes,i|=s.subtreeFlags&1206910976,i|=s.flags&1206910976,s.return=e,s=s.sibling;else for(s=e.child;s!==null;)n|=s.lanes|s.childLanes,i|=s.subtreeFlags,i|=s.flags,s.return=e,s=s.sibling;return e.subtreeFlags|=i,e.childLanes=n,t}function sw(e,t,n){var i=t.pendingProps;switch(Y0(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ue(t),null;case 1:return Ue(t),null;case 3:return n=t.stateNode,i=null,e!==null&&(i=e.memoizedState.cache),t.memoizedState.cache!==i&&(t.flags|=2048),Us(Qe),wo(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&($r(t)?Cs(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,am())),Ue(t),null;case 26:var s=t.type,a=t.memoizedState;return e===null?(Cs(t),a!==null?(Ue(t),Ky(t,a)):(Ue(t),um(t,s,null,i,n))):a?a!==e.memoizedState?(Cs(t),Ue(t),Ky(t,a)):(Ue(t),t.flags&=-16777217):(e=e.memoizedProps,e!==i&&Cs(t),Ue(t),um(t,s,e,i,n)),null;case 27:if(Ch(t),n=ha.current,s=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==i&&Cs(t);else{if(!i){if(t.stateNode===null)throw Error(K(166));return Ue(t),t.subtreeFlags&=-33554433,null}e=cs.current,$r(t)?by(t,e):(e=x1(s,i,n),t.stateNode=e,Cs(t))}return Ue(t),t.subtreeFlags&=-33554433,null;case 5:if(Ch(t),s=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==i&&Cs(t);else{if(!i){if(t.stateNode===null)throw Error(K(166));return Ue(t),t.subtreeFlags&=-33554433,null}if(a=cs.current,$r(t))by(t,a);else{var r=xc(ha.current);switch(a){case 1:a=r.createElementNS("http://www.w3.org/2000/svg",s);break;case 2:a=r.createElementNS("http://www.w3.org/1998/Math/MathML",s);break;default:switch(s){case"svg":a=r.createElementNS("http://www.w3.org/2000/svg",s);break;case"math":a=r.createElementNS("http://www.w3.org/1998/Math/MathML",s);break;case"script":a=r.createElement("div"),a.innerHTML="<script><\/script>",a=a.removeChild(a.firstChild);break;case"select":a=typeof i.is=="string"?r.createElement("select",{is:i.is}):r.createElement("select"),i.multiple?a.multiple=!0:i.size&&(a.size=i.size);break;default:a=typeof i.is=="string"?r.createElement(s,{is:i.is}):r.createElement(s)}}a[_n]=t,a[Jn]=i;t:for(r=t.child;r!==null;){if(r.tag===5||r.tag===6)a.appendChild(r.stateNode);else if(r.tag!==4&&r.tag!==27&&r.child!==null){r.child.return=r,r=r.child;continue}if(r===t)break t;for(;r.sibling===null;){if(r.return===null||r.return===t)break t;r=r.return}r.sibling.return=r.return,r=r.sibling}t.stateNode=a;t:switch(Sn(a,s,i),s){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break t;case"img":i=!0;break t;default:i=!1}i&&Cs(t)}}return Ue(t),t.subtreeFlags&=-33554433,um(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==i&&Cs(t);else{if(typeof i!="string"&&t.stateNode===null)throw Error(K(166));if(e=ha.current,$r(t)){if(e=t.stateNode,n=t.memoizedProps,i=null,s=dn,s!==null)switch(s.tag){case 27:case 5:i=s.memoizedProps}e[_n]=t,e=!!(e.nodeValue===n||i!==null&&i.suppressHydrationWarning===!0||l1(e.nodeValue,n)),e||Ma(t,!0)}else e=xc(e).createTextNode(i),e[_n]=t,t.stateNode=e}return Ue(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(i=$r(t),n!==null){if(e===null){if(!i)throw Error(K(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(K(557));e[_n]=t}else rr(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Ue(t),e=!1}else n=am(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(ei(t),t):(ei(t),null);if((t.flags&128)!==0)throw Error(K(558))}return Ue(t),null;case 13:if(i=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(s=$r(t),i!==null&&i.dehydrated!==null){if(e===null){if(!s)throw Error(K(318));if(s=t.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(K(317));s[_n]=t}else rr(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Ue(t),s=!1}else s=am(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=s),s=!0;if(!s)return t.flags&256?(ei(t),t):(ei(t),null)}return ei(t),(t.flags&128)!==0?(t.lanes=n,t):(n=i!==null,e=e!==null&&e.memoizedState!==null,n&&(i=t.child,s=null,i.alternate!==null&&i.alternate.memoizedState!==null&&i.alternate.memoizedState.cachePool!==null&&(s=i.alternate.memoizedState.cachePool.pool),a=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(a=i.memoizedState.cachePool.pool),a!==s&&(i.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),$u(t,t.updateQueue),Ue(t),null);case 4:return wo(),e===null&&bg(t.stateNode.containerInfo),t.flags|=67108864,Ue(t),null;case 10:return Us(t.type),Ue(t),null;case 19:if($0(t),i=t.memoizedState,i===null)return Ue(t),null;if(s=(t.flags&128)!==0,a=i.rendering,a===null)if(s)Hl(i,!1);else{if(ke!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(a=Bh(e),a!==null){for(t.flags|=128,Hl(i,!1),e=a.updateQueue,t.updateQueue=e,$u(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)bS(n,e),n=n.sibling;return gc(t,xn.current&1|2),ie&&Rs(t,i.treeForkCount),t.child}e=e.sibling}i.tail!==null&&si()>Zh&&(t.flags|=128,s=!0,Hl(i,!1),t.lanes=4194304)}else{if(!s)if(e=Bh(a),e!==null){if(t.flags|=128,s=!0,e=e.updateQueue,t.updateQueue=e,$u(t,e),Hl(i,!0),i.tail===null&&i.tailMode!=="collapsed"&&i.tailMode!=="visible"&&!a.alternate&&!ie)return Ue(t),null}else 2*si()-i.renderingStartTime>Zh&&n!==536870912&&(t.flags|=128,s=!0,Hl(i,!1),t.lanes=4194304);i.isBackwards?(a.sibling=t.child,t.child=a):(e=i.last,e!==null?e.sibling=a:t.child=a,i.last=a)}if(i.tail!==null){e=i.tail;t:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break t}n=n.sibling}n=!0}return i.rendering=e,i.tail=e.sibling,i.renderingStartTime=si(),e.sibling=null,a=xn.current,a=s?a&1|2:a&1,i.tailMode==="visible"||i.tailMode==="collapsed"||!n||ie?gc(t,a):(n=a,Ie(Mn,t),Ie(xn,n),wn===null&&(wn=t)),ie&&Rs(t,i.treeForkCount),e}return Ue(t),null;case 22:case 23:return ei(t),j0(),i=t.memoizedState!==null,e!==null?e.memoizedState!==null!==i&&(t.flags|=8192):i&&(t.flags|=8192),i?(n&536870912)!==0&&(t.flags&128)===0&&(Ue(t),t.subtreeFlags&6&&(t.flags|=8192)):Ue(t),n=t.updateQueue,n!==null&&$u(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),i=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(i=t.memoizedState.cachePool.pool),i!==n&&(t.flags|=2048),e!==null&&yn(ir),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),Us(Qe),Ue(t),null;case 25:return null;case 30:return t.flags|=33554432,Ue(t),null}throw Error(K(156,t.tag))}function aw(e,t){switch(Y0(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Us(Qe),wo(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Ch(t),null;case 31:if(t.memoizedState!==null){if(ei(t),t.alternate===null)throw Error(K(340));rr()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(ei(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(K(340));rr()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return $0(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return wo(),null;case 10:return Us(t.type),null;case 22:case 23:return ei(t),j0(),e!==null&&yn(ir),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return Us(Qe),null;case 25:return null;default:return null}}function MM(e,t){switch(Y0(t),t.tag){case 3:Us(Qe),wo();break;case 26:case 27:case 5:Ch(t);break;case 4:wo();break;case 31:t.memoizedState!==null&&ei(t);break;case 13:ei(t);break;case 19:$0(t);break;case 10:Us(t.type);break;case 22:case 23:ei(t),j0(),e!==null&&yn(ir);break;case 24:Us(Qe)}}function Lc(e,t){try{var n=t.updateQueue,i=n!==null?n.lastEffect:null;if(i!==null){var s=i.next;n=s;do{if((n.tag&e)===e){i=void 0;var a=n.create,r=n.inst;i=a(),r.destroy=i}n=n.next}while(n!==s)}}catch(o){Te(t,t.return,o)}}function Ta(e,t,n){try{var i=t.updateQueue,s=i!==null?i.lastEffect:null;if(s!==null){var a=s.next;i=a;do{if((i.tag&e)===e){var r=i.inst,o=r.destroy;if(o!==void 0){r.destroy=void 0,s=t;var l=n,c=o;try{c()}catch(u){Te(s,l,u)}}}i=i.next}while(i!==a)}}catch(u){Te(t,t.return,u)}}function bM(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{LS(t,n)}catch(i){Te(e,e.return,i)}}}function TM(e,t,n){n.props=fr(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(i){Te(e,t,i)}}function is(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var i=e.stateNode;break;case 30:var s=e.stateNode,a=Is(e.memoizedProps,s);(s.ref===null||s.ref.name!==a)&&(s.ref=p1(a)),i=s.ref;break;case 7:if(e.stateNode===null){var r=new ci(e);Zn(e.child,!1,Yw,r,void 0,void 0),e.stateNode=r}i=e.stateNode;break;default:i=e.stateNode}typeof n=="function"?e.refCleanup=n(i):n.current=i}}catch(o){Te(e,t,o)}}function gn(e,t){var n=e.ref,i=e.refCleanup;if(n!==null)if(typeof i=="function")try{i()}catch(s){Te(e,t,s)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(s){Te(e,t,s)}else n.current=null}function kh(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)v1(e.stateNode,t[n])}function Qy(e){for(var t=e.return;t!==null&&(gg(t)&&v1(e.stateNode,t.stateNode),!mg(t));)t=t.return}function ac(e){for(var t=e.return;t!==null&&(gg(t)&&Zw(e.stateNode,t.stateNode),!mg(t));)t=t.return}function mg(e){return e.tag===5||e.tag===3||e.tag===27}function gg(e){return e&&e.tag===7&&e.stateNode!==null}function a0(e){var t=e.type,n=e.memoizedProps,i=e.stateNode;try{t:switch(t){case"button":case"input":case"select":case"textarea":n.autoFocus&&i.focus();break t;case"img":n.src?i.src=n.src:n.srcSet&&(i.srcset=n.srcSet)}}catch(s){Te(e,e.return,s)}}function hm(e,t,n){try{var i=e.stateNode;Rw(i,e.type,n,t),i[Jn]=t}catch(s){Te(e,e.return,s)}}function EM(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&wa(e.type)||e.tag===4}function fm(e){t:for(;;){for(;e.sibling===null;){if(e.return===null||EM(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&wa(e.type)||e.flags&2||e.child===null||e.tag===4)continue t;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function r0(e,t,n,i){var s=e.tag;if(s===5||s===6)s=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(s,t):(t=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,t.appendChild(s),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=rs)),kh(e,i),pe=!0;else if(s!==4&&(s===27&&(kh(e,i),i=null,wa(e.type)&&(n=e.stateNode,t=null)),e=e.child,e!==null))for(r0(e,t,n,i),e=e.sibling;e!==null;)r0(e,t,n,i),e=e.sibling}function Xh(e,t,n,i){var s=e.tag;if(s===5||s===6)s=e.stateNode,t?n.insertBefore(s,t):n.appendChild(s),kh(e,i),pe=!0;else if(s!==4&&(s===27&&(kh(e,i),i=null,wa(e.type)&&(n=e.stateNode)),e=e.child,e!==null))for(Xh(e,t,n,i),e=e.sibling;e!==null;)Xh(e,t,n,i),e=e.sibling}function AM(e){var t=e.stateNode,n=e.memoizedProps;try{for(var i=e.type,s=t.attributes;s.length;)t.removeAttributeNode(s[0]);Sn(t,i,n),t[_n]=e,t[Jn]=n}catch(a){Te(e,e.return,a)}}var qh=!1,ni=null;function jy(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(qh=!0)}var ss=null;function $y(){var e=ss;return ss=null,e}var qn=0;function ko(e,t,n,i,s){return qn=0,wM(e.child,t,n,i,s)}function wM(e,t,n,i,s){for(var a=!1;e!==null;){if(e.tag===5){var r=e.stateNode;if(i!==null){var o=A0(r);i.push(o),o.view&&(a=!0)}else a||A0(r).view&&(a=!0);qh=!0,h1(r,qn===0?t:t+"_"+qn,n),qn++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&s||wM(e.child,t,n,i,s)&&(a=!0));e=e.sibling}return a}function hs(e,t){for(;e!==null;)e.tag===5?f1(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&t||hs(e.child,t)),e=e.sibling}function _h(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(_h(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name==="auto")throw Error(K(544));var n=t.name;t=Vs(t.default,t.share),t!=="none"&&(ko(e,n,t,null,!1)||hs(e.child,!1))}e=e.sibling}}function o0(e,t){if(e.tag===30){var n=e.stateNode,i=e.memoizedProps,s=Is(i,n),a=Vs(i.default,n.paired?i.share:i.enter);a!=="none"?ko(e,s,a,null,!1)?(_h(e),n.paired||t||Uo(e,i.onEnter)):hs(e.child,!1):_h(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)o0(e,t),e=e.sibling;else _h(e)}function l0(e){if(ni!==null&&ni.size!==0){var t=ni;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var n=e.memoizedProps,i=n.name;if(i!=null&&i!=="auto"){var s=t.get(i);if(s!==void 0){var a=Vs(n.default,n.share);if(a!=="none"&&(ko(e,i,a,null,!1)?(a=e.stateNode,s.paired=a,a.paired=s,Uo(e,n.onShare)):hs(e.child,!1)),t.delete(i),t.size===0)break}}}l0(e)}e=e.sibling}}}function c0(e){if(e.tag===30){var t=e.memoizedProps,n=Is(t,e.stateNode),i=ni!==null?ni.get(n):void 0,s=Vs(t.default,i!==void 0?t.share:t.exit);s!=="none"&&(ko(e,n,s,null,!1)?i!==void 0?(s=e.stateNode,i.paired=s,s.paired=i,ni.delete(n),Uo(e,t.onShare)):Uo(e,t.onExit):hs(e.child,!1)),ni!==null&&l0(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)c0(e),e=e.sibling;else ni!==null&&l0(e)}function CM(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=Is(t,e.stateNode);t=Vs(t.default,t.update),e.flags&=-5,t!=="none"&&ko(e,n,t,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&CM(e);e=e.sibling}}function u0(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var t=e.stateNode;t.paired!==null&&(t.paired=null,hs(e.child,!1))}u0(e)}e=e.sibling}}function vh(e){if(e.tag===30)e.stateNode.paired=null,hs(e.child,!1),u0(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)vh(e),e=e.sibling;else u0(e)}function RM(e){for(e=e.child;e!==null;)e.tag===30?hs(e.child,!1):(e.subtreeFlags&33554432)!==0&&RM(e),e=e.sibling}function _g(e,t,n,i,s,a,r){for(var o=!1;t!==null;){if(t.tag===5){var l=t.stateNode;if(a!==null&&qn<a.length){var c=a[qn],u=A0(l);(c.view||u.view)&&(o=!0);var f;if(f=(e.flags&4)===0)if(u.clip)f=!0;else{f=c.rect;var h=u.rect;f=f.y!==h.y||f.x!==h.x||f.height!==h.height||f.width!==h.width}f&&(e.flags|=4),u.abs?u=!c.abs:(c=c.rect,u=u.rect,u=c.height!==u.height||c.width!==u.width),u&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&h1(l,qn===0?n:n+"_"+qn,s),o&&(e.flags&4)!==0||(ss===null&&(ss=[]),ss.push(l,qn===0?i:i+"_"+qn,t.memoizedProps)),qn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&r?e.flags|=t.flags&32:_g(e,t.child,n,i,s,a,r)&&(o=!0));t=t.sibling}return o}function DM(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,i=e.stateNode,s=Is(n,i),a=Vs(n.default,n.update);if(t){i=i.clones;var r=i===null?null:i.map(Ow)}else r=e.memoizedState,e.memoizedState=null;i=e;var o=e.child;qn=0,s=_g(i,o,s,s,a,r,!1),(e.flags&4)!==0&&s&&(t||Uo(e,n.onUpdate))}else(e.subtreeFlags&33554432)!==0&&DM(e,t);e=e.sibling}}var un=!1,ye=!1,ts=!1,dm=!1,tx=typeof WeakSet=="function"?WeakSet:Set,hn=null,es=!1,Jl=!1,Wh=!1,h0=!1;function rw(e,t,n){if(e=e.containerInfo,b0=Bo,e=mS(e),k0(e)){if("selectionStart"in e)var i={start:e.selectionStart,end:e.selectionEnd};else t:{i=(i=e.ownerDocument)&&i.defaultView||window;var s=i.getSelection&&i.getSelection();if(s&&s.rangeCount!==0){i=s.anchorNode;var a=s.anchorOffset,r=s.focusNode;s=s.focusOffset;try{i.nodeType,r.nodeType}catch{i=null;break t}var o=0,l=-1,c=-1,u=0,f=0,h=e,p=null;e:for(;;){for(var g;h!==i||a!==0&&h.nodeType!==3||(l=o+a),h!==r||s!==0&&h.nodeType!==3||(c=o+s),h.nodeType===3&&(o+=h.nodeValue.length),(g=h.firstChild)!==null;)p=h,h=g;for(;;){if(h===e)break e;if(p===i&&++u===a&&(l=o),p===r&&++f===s&&(c=o),(g=h.nextSibling)!==null)break;h=p,p=h.parentNode}h=g}i=l===-1||c===-1?null:{start:l,end:c}}else i=null}i=i||{start:0,end:0}}else i=null;for(T0={focusedElem:e,selectionRange:i},Bo=!1,n=(n&335544064)===n,hn=t,t=n?9270:1024;hn!==null;){if(e=hn,n&&(i=e.deletions,i!==null))for(a=0;a<i.length;a++)n&&c0(i[a]);if(e.alternate===null&&(e.flags&2)!==0)n&&jy(e),th(n);else{if(e.tag===22){if(i=e.alternate,e.memoizedState!==null){i!==null&&i.memoizedState===null&&n&&c0(i),th(n);continue}else if(i!==null&&i.memoizedState!==null){n&&jy(e),th(n);continue}}i=e.child,(e.subtreeFlags&t)!==0&&i!==null?(i.return=e,hn=i):(n&&CM(e),th(n))}}ni=null}function th(e){for(;hn!==null;){var t=hn,n=e,i=t.alternate,s=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if((s&1024)!==0&&i!==null){n=void 0,s=i.memoizedProps,i=i.memoizedState;var a=t.stateNode;try{var r=fr(t.type,s);n=a.getSnapshotBeforeUpdate(r,i),a.__reactInternalSnapshotBeforeUpdate=n}catch(o){Te(t,t.return,o)}}break;case 3:if((s&1024)!==0){if(i=t.stateNode.containerInfo,n=i.nodeType,n===9)w0(i);else if(n===1)switch(i.nodeName){case"HEAD":case"HTML":case"BODY":w0(i);break;default:i.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&i!==null&&(n=Is(i.memoizedProps,i.stateNode),s=t.memoizedProps,s=Vs(s.default,s.update),s!=="none"&&ko(i,n,s,i.memoizedState=[],!0));break;default:if((s&1024)!==0)throw Error(K(163))}if(i=t.sibling,i!==null){i.return=t.return,hn=i;break}hn=t.return}}function NM(e,t,n){var i=n.flags;switch(n.tag){case 0:case 11:case 15:ns(e,n),i&4&&Lc(5,n);break;case 1:if(ns(e,n),i&4)if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(r){Te(n,n.return,r)}else{var s=fr(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(s,t,e.__reactInternalSnapshotBeforeUpdate)}catch(r){Te(n,n.return,r)}}i&64&&bM(n),i&512&&is(n,n.return);break;case 3:if(ns(e,n),i&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{LS(e,t)}catch(r){Te(n,n.return,r)}}break;case 27:t===null&&i&4&&AM(n);case 26:case 5:ns(e,n),t===null&&i&4&&a0(n),i&512&&is(n,n.return);break;case 12:ns(e,n);break;case 31:ns(e,n),i&4&&OM(e,n);break;case 13:ns(e,n),i&4&&PM(e,n),i&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=vw.bind(null,n),Qw(e,n))));break;case 22:if(i=n.memoizedState!==null||un,!i){var a=t!==null&&t.memoizedState!==null||ye;t=un,s=ye,un=i,(ye=a)&&!s?(i=2,(n.subtreeFlags&8772)!==0&&(i|=1),zi(e,n,i)):ns(e,n),un=t,ye=s}break;case 30:ns(e,n),i&512&&is(n,n.return);break;case 7:i&512&&is(n,n.return);default:ns(e,n)}}function f0(e,t){for(e=e.child;e!==null;)UM(e,t),e=e.sibling}function UM(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var i=n.style;typeof i.setProperty=="function"?i.setProperty("display","none","important"):i.display="none"}else{var s=e.stateNode,a=e.memoizedProps.style,r=a!=null&&a.hasOwnProperty("display")?a.display:null;s.style.display=r==null||typeof r=="boolean"?"":(""+r).trim()}}catch(l){Te(e,e.return,l)}d0(e,t);break;case 6:try{e.stateNode.nodeValue=t?"":e.memoizedProps,pe=!0}catch(l){Te(e,e.return,l)}break;case 18:try{var o=e.stateNode;t?gx(o,!0):gx(e.stateNode,!1)}catch(l){Te(e,e.return,l)}break;case 22:case 23:e.memoizedState===null&&f0(e,t);break;default:f0(e,t)}}function d0(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){t:{var n=e,i=t;switch(n.tag){case 4:UM(n,i);break t;case 22:n.memoizedState===null&&d0(n,i);break t;default:d0(n,i)}}e=e.sibling}}function LM(e){var t=e.alternate;t!==null&&(e.alternate=null,LM(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&nf(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Be=null,kn=!1;function Pi(e,t,n){for(n=n.child;n!==null;)IM(e,t,n),n=n.sibling}function IM(e,t,n){if(ai&&typeof ai.onCommitFiberUnmount=="function")try{ai.onCommitFiberUnmount(Ac,n)}catch{}switch(n.tag){case 26:ye||gn(n,t),Pi(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!ye&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:ye||gn(n,t),ac(n);var i=Be,s=kn;wa(n.type)&&(Be=n.stateNode,kn=!1),Pi(e,t,n),S1(n.stateNode,n.type,n.memoizedProps),Be=i,kn=s;break;case 5:ye||gn(n,t),ac(n);case 6:if(n.tag===6&&ac(n),i=Be,s=kn,Be=null,Pi(e,t,n),Be=i,kn=s,Be!==null)if(kn)try{(Be.nodeType===9?Be.body:Be.nodeName==="HTML"?Be.ownerDocument.body:Be).removeChild(n.stateNode),pe=!0}catch(a){Te(n,t,a)}else try{Be.removeChild(n.stateNode),pe=!0}catch(a){Te(n,t,a)}break;case 18:Be!==null&&(kn?(e=Be,mx(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,n.stateNode),Fo(e)):mx(Be,n.stateNode));break;case 4:i=Be,s=kn,Be=n.stateNode.containerInfo,kn=!0,Pi(e,t,n),Be=i,kn=s;break;case 0:case 11:case 14:case 15:Ta(2,n,t),ye||Ta(4,n,t),Pi(e,t,n);break;case 1:ye||(gn(n,t),i=n.stateNode,typeof i.componentWillUnmount=="function"&&TM(n,t,i)),Pi(e,t,n);break;case 21:Pi(e,t,n);break;case 22:ye=(i=ye)||n.memoizedState!==null,Pi(e,t,n),ye=i;break;case 30:gn(n,t),Pi(e,t,n);break;case 7:ye||gn(n,t),Pi(e,t,n);break;default:Pi(e,t,n)}}function OM(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Fo(e)}catch(n){Te(t,t.return,n)}}}function PM(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Fo(e)}catch(n){Te(t,t.return,n)}}function ow(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new tx),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new tx),t;default:throw Error(K(435,e.tag))}}function eh(e,t){var n=ow(e);t.forEach(function(i){if(!n.has(i)){n.add(i);var s=yw.bind(null,e,i);i.then(s,s)}})}function In(e,t,n){var i=t.deletions;if(i!==null)for(var s=0;s<i.length;s++){var a=i[s],r=e,o=t,l=o;t:for(;l!==null;){switch(l.tag){case 27:if(wa(l.type)){Be=l.stateNode,kn=!1;break t}break;case 5:Be=l.stateNode,kn=!1;break t;case 3:case 4:Be=l.stateNode.containerInfo,kn=!0;break t}l=l.return}if(Be===null)throw Error(K(160));IM(r,o,a),Be=null,kn=!1,r=a.alternate,r!==null&&(r.return=null),a.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)zM(t,e,n),t=t.sibling}var Bi=null;function zM(e,t,n){var i=e.alternate,s=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(s&4&&(i=e.updateQueue,i=i!==null?i.events:null,i!==null))for(var a=0;a<i.length;a++){var r=i[a];r.ref.impl=r.nextImpl}In(t,e,n),On(e),s&4&&(Ta(3,e,e.return),Lc(3,e),Ta(5,e,e.return));break;case 1:In(t,e,n),On(e),s&512&&(ye||i===null||gn(i,i.return)),s&64&&un&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t))));break;case 26:if(a=Bi,In(t,e,n),On(e),s&512&&(ye||i===null||gn(i,i.return)),s&4)if(s=i!==null?i.memoizedState:null,n=e.memoizedState,i===null)if(n===null)if(e.stateNode===null)if(un)e.stateNode=u1(e.type,e.memoizedProps,t.containerInfo,e);else{t:{t=e.type,n=e.memoizedProps,s=a.ownerDocument||a;e:switch(t){case"title":i=s.getElementsByTagName("title")[0],(!i||i[Rc]||i[_n]||i.namespaceURI==="http://www.w3.org/2000/svg"||i.hasAttribute("itemprop"))&&(i=s.createElement(t),s.head.insertBefore(i,s.querySelector("head > title"))),Sn(i,t,n),i[_n]=e,fn(i),t=i;break t;case"link":if(a=Tx("link","href",s).get(t+(n.href||""))){for(r=0;r<a.length;r++)if(i=a[r],i.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&i.getAttribute("rel")===(n.rel==null?null:n.rel)&&i.getAttribute("title")===(n.title==null?null:n.title)&&i.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){a.splice(r,1);break e}}i=s.createElement(t),Sn(i,t,n),s.head.appendChild(i);break;case"meta":if(a=Tx("meta","content",s).get(t+(n.content||""))){for(r=0;r<a.length;r++)if(i=a[r],i.getAttribute("content")===(n.content==null?null:""+n.content)&&i.getAttribute("name")===(n.name==null?null:n.name)&&i.getAttribute("property")===(n.property==null?null:n.property)&&i.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&i.getAttribute("charset")===(n.charSet==null?null:n.charSet)){a.splice(r,1);break e}}i=s.createElement(t),Sn(i,t,n),s.head.appendChild(i);break;default:throw Error(K(468,t))}i[_n]=e,fn(i),t=i}e.stateNode=t}else un||D0(a,e.type,e.stateNode);else e.stateNode=bx(a,n,e.memoizedProps);else s!==n?(s===null?(t=i.stateNode,t===null||ye||t.parentNode.removeChild(t)):s.count--,n===null?un||D0(a,e.type,e.stateNode):bx(a,n,e.memoizedProps)):n===null&&e.stateNode!==null&&hm(e,e.memoizedProps,i.memoizedProps);break;case 27:In(t,e,n),On(e),s&512&&(ye||i===null||gn(i,i.return)),i!==null&&s&4&&hm(e,e.memoizedProps,i.memoizedProps);break;case 5:if(a=ts,ts=!1,In(t,e,n),ts=a,On(e),s&512&&(ye||i===null||gn(i,i.return)),e.flags&32){t=e.stateNode;try{Ro(t,""),pe=!0}catch(u){Te(e,e.return,u)}}s&4&&e.stateNode!=null&&(t=e.memoizedProps,hm(e,t,i!==null?i.memoizedProps:t)),s&1024&&(dm=!0);break;case 6:if(In(t,e,n),On(e),s&4){if(e.stateNode===null)throw Error(K(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,pe=!0}catch(u){Te(e,e.return,u)}}break;case 3:if(pe=!1,Mh=null,a=Bi,Bi=Sc(t.containerInfo),In(t,e,n),Bi=a,On(e),s&4&&i!==null&&i.memoizedState.isDehydrated)try{Fo(t.containerInfo)}catch(u){Te(e,e.return,u)}dm&&(dm=!1,BM(e)),pe=!1;break;case 4:s=ts,ts=un,i=ry(),a=Bi,Bi=Sc(e.stateNode.containerInfo),In(t,e,n),On(e),Bi=a,pe&&Jl&&(Wh=!0),pe=i,ts=s;break;case 12:In(t,e,n),On(e);break;case 31:In(t,e,n),On(e),s&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,eh(e,t)));break;case 13:In(t,e,n),On(e),e.child.flags&8192&&e.memoizedState!==null!=(i!==null&&i.memoizedState!==null)&&(gf=si()),s&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,eh(e,t)));break;case 22:a=e.memoizedState!==null,r=i!==null&&i.memoizedState!==null;var o=un,l=ye,c=ts;un=o||a,ts=c||a,ye=l||r,In(t,e,n),ye=l,ts=c,un=o,On(e),s&8192&&(t=e.stateNode,t._visibility=a?t._visibility&-2:t._visibility|1,!a||i===null||r||un||ye||(t=r||ye,n=un,i=ye,un=a||un,ye=t,ea(e,2),un=n,ye=i),!a&&ts||f0(e,a)),s&4&&(t=e.updateQueue,t!==null&&(n=t.retryQueue,n!==null&&(t.retryQueue=null,eh(e,n))));break;case 19:In(t,e,n),On(e),s&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,eh(e,t)));break;case 30:s&512&&(ye||i===null||gn(i,i.return)),s=ry(),a=Jl,r=(n&335544064)===n,o=e.memoizedProps,Jl=r&&Vs(o.default,o.update)!=="none",In(t,e,n),On(e),r&&i!==null&&pe&&(e.flags|=4),Jl=a,pe=s;break;case 21:break;case 7:s&512&&(ye||i===null||gn(i,i.return)),i&&i.stateNode!==null&&(i.stateNode._fragmentFiber=e);default:In(t,e,n),On(e)}}function On(e){var t=e.flags;if(t&2){try{for(var n,i=e.return;i!==null;){if(EM(i)){n=i;break}i=i.return}i=null;for(var s=e.return;s!==null;){if(gg(s)){var a=s.stateNode;i===null?i=[a]:i.push(a)}if(mg(s))break;s=s.return}var r=i;if(n==null)throw Error(K(160));switch(n.tag){case 27:var o=n.stateNode,l=fm(e);Xh(e,l,o,r);break;case 5:var c=n.stateNode;n.flags&32&&(Ro(c,""),n.flags&=-33);var u=fm(e);Xh(e,u,c,r);break;case 3:case 4:var f=n.stateNode.containerInfo,h=fm(e);r0(e,h,f,r);break;default:throw Error(K(161))}}catch(p){Te(e,e.return,p)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function BM(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;BM(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,Bo=!0,t.reset(),Bo=!1),e=e.sibling}}function to(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)FM(t,e),t=t.sibling;else DM(t,!1)}function FM(e,t){var n=e.alternate;if(n===null)o0(e,!1);else switch(e.tag){case 3:if(h0=es=!1,$y(),to(t,e),!es&&!Wh){if(e=ss,e!==null)for(var i=0;i<e.length;i+=3){n=e[i];var s=e[i+1];f1(n,e[i+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+s+")"})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),h0=!0}ss=null;break;case 5:to(t,e);break;case 4:i=es,es=!1,to(t,e),es&&(Wh=!0),es=i;break;case 22:e.memoizedState===null&&(n.memoizedState!==null?o0(e,!1):to(t,e));break;case 30:i=es,s=$y(),es=!1,to(t,e),es&&(e.flags|=4);var a=e.memoizedProps,r=e.stateNode;t=Is(a,r),r=Is(n.memoizedProps,r);var o=Vs(a.default,a.update);o==="none"?t=!1:(a=n.memoizedState,n.memoizedState=null,n=e.child,qn=0,t=_g(e,n,t,r,o,a,!0),qn!==(a===null?0:a.length)&&(e.flags|=32)),(e.flags&4)!==0&&t?(Uo(e,e.memoizedProps.onUpdate),ss=s):s!==null&&(s.push.apply(s,ss),ss=s),es=(e.flags&32)!==0?!0:i;break;default:to(t,e)}}function ns(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)NM(e,t.alternate,t),t=t.sibling}function ea(e,t){for(e=e.child;e!==null;){var n=e,i=t;switch(n.tag){case 0:case 11:case 14:case 15:Ta(4,n,n.return),ea(n,i);break;case 1:gn(n,n.return);var s=n.stateNode;typeof s.componentWillUnmount=="function"&&TM(n,n.return,s),ea(n,i);break;case 27:(i&2)!==0&&S1(n.stateNode,n.type,n.memoizedProps);case 5:gn(n,n.return),n.tag!==5&&n.tag!==27||ac(n),ea(n,i);break;case 6:ac(n);break;case 26:gn(n,n.return),s=n.stateNode,n.memoizedState!==null||s===null||ye||s.parentNode.removeChild(s),ea(n,i);break;case 22:n.memoizedState===null&&ea(n,i);break;case 30:gn(n,n.return),ea(n,i);break;case 7:gn(n,n.return);default:ea(n,i)}e=e.sibling}}function zi(e,t,n){for(n=(t.subtreeFlags&8772)!==0?n:n&-2,t=t.child;t!==null;){var i=t.alternate,s=e,a=t,r=a.flags,o=(n&1)!==0;switch(a.tag){case 0:case 11:case 15:zi(s,a,n),Lc(4,a);break;case 1:if(zi(s,a,n),i=a,s=i.stateNode,typeof s.componentDidMount=="function")try{s.componentDidMount()}catch(u){Te(i,i.return,u)}if(i=a,s=i.updateQueue,s!==null){var l=i.stateNode;try{var c=s.shared.hiddenCallbacks;if(c!==null)for(s.shared.hiddenCallbacks=null,s=0;s<c.length;s++)US(c[s],l)}catch(u){Te(i,i.return,u)}}o&&r&64&&bM(a),is(a,a.return);break;case 27:(n&2)!==0&&AM(a);case 5:a.tag!==5&&a.tag!==27||Qy(a),zi(s,a,n),o&&i===null&&r&4&&a0(a),is(a,a.return);break;case 6:Qy(a);break;case 26:l=a.stateNode,a.memoizedState!==null||l===null||un||D0(Sc(l.ownerDocument),a.type,l),zi(s,a,n),o&&i===null&&r&4&&a0(a),is(a,a.return);break;case 12:zi(s,a,n);break;case 31:zi(s,a,n),o&&r&4&&OM(s,a);break;case 13:zi(s,a,n),o&&r&4&&PM(s,a);break;case 22:a.memoizedState===null&&zi(s,a,n),is(a,a.return);break;case 30:zi(s,a,n),is(a,a.return);break;case 7:is(a,a.return);default:zi(s,a,n)}t=t.sibling}}function vg(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&Nc(n))}function yg(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Nc(e))}function Mi(e,t,n,i){var s=(n&335544064)===n;if(t.subtreeFlags&(s?10262:10256))for(t=t.child;t!==null;)VM(e,t,n,i),t=t.sibling;else s&&RM(t)}function VM(e,t,n,i){var s=(n&335544064)===n;s&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&vh(t);var a=t.flags;switch(t.tag){case 0:case 11:case 15:Mi(e,t,n,i),a&2048&&Lc(9,t);break;case 1:Mi(e,t,n,i);break;case 3:Mi(e,t,n,i),s&&h0&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),a&2048&&(a=null,t.alternate!==null&&(a=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==a&&(t.refCount++,a!=null&&Nc(a)));break;case 12:if(a&2048){Mi(e,t,n,i),a=t.stateNode;try{var r=t.memoizedProps,o=r.id,l=r.onPostCommit;typeof l=="function"&&l(o,t.alternate===null?"mount":"update",a.passiveEffectDuration,-0)}catch(c){Te(t,t.return,c)}}else Mi(e,t,n,i);break;case 31:Mi(e,t,n,i);break;case 13:Mi(e,t,n,i);break;case 23:break;case 22:r=t.stateNode,o=t.alternate,t.memoizedState!==null?(s&&o!==null&&o.memoizedState===null&&vh(o),r._visibility&2?Mi(e,t,n,i):rc(e,t)):(s&&o!==null&&o.memoizedState!==null&&vh(t),r._visibility&2?Mi(e,t,n,i):(r._visibility|=2,no(e,t,n,i,(t.subtreeFlags&10256)!==0||!1))),a&2048&&vg(o,t);break;case 24:Mi(e,t,n,i),a&2048&&yg(t.alternate,t);break;case 30:s&&(a=t.alternate,a!==null&&(hs(a.child,!0),hs(t.child,!0))),Mi(e,t,n,i);break;default:Mi(e,t,n,i)}}function no(e,t,n,i,s){for(s=s&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var a=e,r=t,o=n,l=i,c=r.flags;switch(r.tag){case 0:case 11:case 15:no(a,r,o,l,s),Lc(8,r);break;case 23:break;case 22:var u=r.stateNode;r.memoizedState!==null?u._visibility&2?no(a,r,o,l,s):rc(a,r):(u._visibility|=2,no(a,r,o,l,s)),s&&c&2048&&vg(r.alternate,r);break;case 24:no(a,r,o,l,s),s&&c&2048&&yg(r.alternate,r);break;default:no(a,r,o,l,s)}t=t.sibling}}function rc(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,i=t,s=i.flags;switch(i.tag){case 22:rc(n,i),s&2048&&vg(i.alternate,i);break;case 24:rc(n,i),s&2048&&yg(i.alternate,i);break;default:rc(n,i)}t=t.sibling}}var ja=8192;function Ja(e,t,n){if(e.subtreeFlags&ja)for(e=e.child;e!==null;)HM(e,t,n),e=e.sibling}function HM(e,t,n){switch(e.tag){case 26:Ja(e,t,n),e.flags&ja&&(e.memoizedState!==null?hC(n,Bi,e.memoizedState,e.memoizedProps):(e=e.stateNode,(t&335544128)===t&&Ax(n,e)));break;case 5:Ja(e,t,n),e.flags&ja&&(e=e.stateNode,(t&335544128)===t&&Ax(n,e));break;case 3:case 4:var i=Bi;Bi=Sc(e.stateNode.containerInfo),Ja(e,t,n),Bi=i;break;case 22:e.memoizedState===null&&(i=e.alternate,i!==null&&i.memoizedState!==null?(i=ja,ja=16777216,Ja(e,t,n),ja=i):Ja(e,t,n));break;case 30:if((e.flags&ja)!==0&&(i=e.memoizedProps.name,i!=null&&i!=="auto")){var s=e.stateNode;s.paired=null,ni===null&&(ni=new Map),ni.set(i,s)}Ja(e,t,n);break;default:Ja(e,t,n)}}function GM(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Gl(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var i=t[n];hn=i,XM(i,e)}GM(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)kM(e),e=e.sibling}function kM(e){switch(e.tag){case 0:case 11:case 15:Gl(e),e.flags&2048&&Ta(9,e,e.return);break;case 3:Gl(e);break;case 12:Gl(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,yh(e)):Gl(e);break;default:Gl(e)}}function yh(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var i=t[n];hn=i,XM(i,e)}GM(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:Ta(8,t,t.return),yh(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,yh(t));break;default:yh(t)}e=e.sibling}}function XM(e,t){for(;hn!==null;){var n=hn;switch(n.tag){case 0:case 11:case 15:Ta(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var i=n.memoizedState.cachePool.pool;i!=null&&i.refCount++}break;case 24:Nc(n.memoizedState.cache)}if(i=n.child,i!==null)i.return=n,hn=i;else t:for(n=e;hn!==null;){i=hn;var s=i.sibling,a=i.return;if(LM(i),i===n){hn=null;break t}if(s!==null){s.return=a,hn=s;break t}hn=a}}}var lw={getCacheForType:function(e){var t=vn(Qe),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return vn(Qe).controller.signal}},cw=typeof WeakMap=="function"?WeakMap:Map,_e=0,Re=null,le=null,ce=0,Me=0,$n=null,la=!1,Xo=!1,xg=!1,Bs=0,ke=0,Ea=0,ar=0,Yh=0,ii=0,No=0,oc=null,Xn=null,p0=!1,gf=0,qM=0,Zh=1/0,Jh=null,_a=null,Fe=0,Vi=null,dr=null,us=0,m0=0,g0=null,WM=null,To=null,Eo=null,Ao=null,lc=0,xh=null;function oi(){return(_e&2)!==0&&ce!==0?ce&-ce:Yt.T!==null?Mg():Kx()}function YM(){if(ii===0)if((ce&536870912)===0||ie){var e=Gu;Gu<<=1,(Gu&3932160)===0&&(Gu=262144),ii=e}else ii=536870912;return e=Mn.current,e!==null&&(e.flags|=32),ii}function Uo(e,t){if(t!=null){var n=e.stateNode,i=n.ref;i===null&&(i=n.ref=p1(Is(e.memoizedProps,n))),Eo===null&&(Eo=[]),Eo.push(t.bind(null,i))}}function Yn(e,t,n){(e===Re&&(Me===2||Me===9)||e.cancelPendingCommit!==null)&&(Lo(e,0),ca(e,ce,ii,!1)),Cc(e,n),((_e&2)===0||e!==Re)&&(e===Re&&((_e&2)===0&&(ar|=n),ke===4&&ca(e,ce,ii,!1)),ds(e))}function ZM(e,t,n){if((_e&6)!==0)throw Error(K(327));var i=!n&&(t&127)===0&&(t&e.expiredLanes)===0||wc(e,t),s=i?fw(e,t):pm(e,t,!0),a=i;do{if(s===0){Xo&&!i&&ca(e,t,0,!1);break}else{if(n=e.current.alternate,a&&!uw(n)){s=pm(e,t,!1),a=!1;continue}if(s===2){if(a=t,e.errorRecoveryDisabledLanes&a)var r=0;else r=e.pendingLanes&-536870913,r=r!==0?r:r&536870912?536870912:0;if(r!==0){t=r;t:{var o=e;s=oc;var l=o.current.memoizedState.isDehydrated;if(l&&(Lo(o,r).flags|=256),r=pm(o,r,!1),r!==2&&r!==6){if(xg&&!l){o.errorRecoveryDisabledLanes|=a,ar|=a,s=4;break t}a=Xn,Xn=s,a!==null&&(Xn===null?Xn=a:Xn.push.apply(Xn,a))}s=r}if(a=!1,s!==2)continue}}if(s===1){Lo(e,0),ca(e,t,0,!0);break}t:{switch(i=e,a=s,a){case 0:case 1:throw Error(K(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:ca(i,t,ii,!la);break t;case 2:Xn=null;break;case 3:case 5:break;default:throw Error(K(329))}if((t&62914560)===t&&(s=gf+300-si(),10<s)){if(ca(i,t,ii,!la),ef(i,0,!0)!==0)break t;us=t,i.timeoutHandle=Tg(ex.bind(null,i,n,Xn,Jh,p0,t,ii,ar,No,la,a,"Throttled",-0,0),s);break t}ex(i,n,Xn,Jh,p0,t,ii,ar,No,la,a,null,-0,0)}}break}while(!0);ds(e)}function ex(e,t,n,i,s,a,r,o,l,c,u,f,h,p){e.timeoutHandle=-1;var g=t.subtreeFlags,S=(a&335544064)===a;if(f=null,(S||g&8192||(g&16785408)===16785408)&&(f={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:rs},ni=null,HM(t,a,f),S&&(g=f,S=e.containerInfo,S=(S.nodeType===9?S:S.ownerDocument).__reactViewTransition,S!=null&&(g.count++,g.waitingForViewTransition=!0,g=Mc.bind(g),S.finished.then(g,g))),g=(a&62914560)===a?gf-si():(a&4194048)===a?qM-si():0,g=fC(f,g),g!==null)){us=a,e.cancelPendingCommit=g(ix.bind(null,e,t,a,n,i,s,r,o,l,c,u,f,null,h,p)),ca(e,a,r,!c);return}ix(e,t,a,n,i,s,r,o,l,c,u,f)}function uw(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var i=0;i<n.length;i++){var s=n[i],a=s.getSnapshot;s=s.value;try{if(!li(a(),s))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function ca(e,t,n,i){t=qx(e,t),t&=~Yh,t&=~ar,e.suspendedLanes|=t,e.pingedLanes&=~t,i&&(e.warmLanes|=t),i=e.expirationTimes;for(var s=t;0<s;){var a=31-ri(s),r=1<<a;i[a]=-1,s&=~r}n!==0&&Yx(e,n,t)}function _f(){return(_e&6)===0?(Ic(0,!1),!1):!0}function Sg(){if(le!==null){if(Me===0)var e=le.return;else e=le,Ds=vr=null,sg(e),So=null,mc=0,e=le;for(;e!==null;)MM(e.alternate,e),e=e.return;le=null}}function Lo(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,Uw(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),us=0,Sg(),Re=e,le=n=Ns(e.current,null),ce=t,Me=0,$n=null,la=!1,Xo=wc(e,t),xg=!1,No=ii=Yh=ar=Ea=ke=0,Xn=oc=null,p0=!1,Bs=qx(e,t),of(),n}function JM(e,t){jt=null,Yt.H=Hh,t===Go||t===uf?(t=Cy(),Me=3):t===K0?(t=Cy(),Me=4):Me=t===fg?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,$n=t,le===null&&(ke=1,Gh(e,wi(t,e.current)))}function KM(){var e=Mn.current;return e===null?!0:(ce&4194048)===ce?wn===null:(ce&62914560)===ce||(ce&536870912)!==0?e===wn:!1}function QM(){var e=Yt.H;return Yt.H=Hh,e===null?Hh:e}function jM(){var e=Yt.A;return Yt.A=lw,e}function Kh(){ke=4,la||(ce&4194048)!==ce&&Mn.current!==null||(Xo=!0),(Ea&134217727)===0&&(ar&134217727)===0||Re===null||ca(Re,ce,ii,!1)}function pm(e,t,n){var i=_e;_e|=2;var s=QM(),a=jM();(Re!==e||ce!==t)&&(Jh=null,Lo(e,t)),t=!1;var r=ke;t:do try{if(Me!==0&&le!==null){var o=le,l=$n;switch(Me){case 8:Sg(),r=6;break t;case 3:case 2:case 9:case 6:Mn.current===null&&(t=!0);var c=Me;if(Me=0,$n=null,go(e,o,l,c),n&&Xo){r=0;break t}break;default:c=Me,Me=0,$n=null,go(e,o,l,c)}}hw(),r=ke;break}catch(u){JM(e,u)}while(!0);return t&&e.shellSuspendCounter++,Ds=vr=null,_e=i,Yt.H=s,Yt.A=a,le===null&&(Re=null,ce=0,of()),r}function hw(){for(;le!==null;)$M(le)}function fw(e,t){var n=_e;_e|=2;var i=QM(),s=jM();Re!==e||ce!==t?(Jh=null,Zh=si()+500,Lo(e,t)):Xo=wc(e,t);t:do try{if(Me!==0&&le!==null){t=le;var a=$n;e:switch(Me){case 1:Me=0,$n=null,go(e,t,a,1);break;case 2:case 9:if(wy(a)){Me=0,$n=null,nx(t);break}t=function(){Me!==2&&Me!==9||Re!==e||(Me=7),ds(e)},a.then(t,t);break t;case 3:Me=7;break t;case 4:Me=5;break t;case 7:wy(a)?(Me=0,$n=null,nx(t)):(Me=0,$n=null,go(e,t,a,7));break;case 5:var r=null;switch(le.tag){case 26:r=le.memoizedState;case 5:case 27:var o=le;if(r?T1(r):o.stateNode.complete){Me=0,$n=null;var l=o.sibling;if(l!==null)le=l;else{var c=o.return;c!==null?(le=c,vf(c)):le=null}break e}}Me=0,$n=null,go(e,t,a,5);break;case 6:Me=0,$n=null,go(e,t,a,6);break;case 8:Sg(),ke=6;break t;default:throw Error(K(462))}}dw();break}catch(u){JM(e,u)}while(!0);return Ds=vr=null,Yt.H=i,Yt.A=s,_e=n,le!==null?0:(Re=null,ce=0,of(),ke)}function dw(){for(;le!==null&&!DE();)$M(le)}function $M(e){var t=SM(e.alternate,e,Bs);e.memoizedProps=e.pendingProps,t===null?vf(e):le=t}function nx(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=Xy(n,t,t.pendingProps,t.type,void 0,ce);break;case 11:t=Xy(n,t,t.pendingProps,t.type.render,t.ref,ce);break;case 5:sg(t);var i=t;i===dn&&(ie?(Ih(i),i.tag===5&&i.stateNode!=null&&(Le=i.stateNode)):(Ih(i),ie=!0));default:MM(n,t),t=le=bS(t,Bs),t=SM(n,t,Bs)}e.memoizedProps=e.pendingProps,t===null?vf(e):le=t}function go(e,t,n,i){Ds=vr=null,sg(t),So=null,mc=0;var s=t.return;try{if(tw(e,s,t,n,ce)){ke=1,Gh(e,wi(n,e.current)),le=null;return}}catch(a){if(s!==null)throw le=s,a;ke=1,Gh(e,wi(n,e.current)),le=null;return}t.flags&32768?(ie||i===1?e=!0:Xo||(ce&536870912)!==0?e=!1:(la=e=!0,(i===2||i===9||i===3||i===6)&&(i=Mn.current,i!==null&&i.tag===13&&(i.flags|=16384))),t1(t,e)):vf(t)}function vf(e){var t=e;do{if((t.flags&32768)!==0){t1(t,la);return}e=t.return;var n=sw(t.alternate,t,Bs);if(n!==null){le=n;return}if(t=t.sibling,t!==null){le=t;return}le=t=e}while(t!==null);ke===0&&(ke=5)}function t1(e,t){do{var n=aw(e.alternate,e);if(n!==null){n.flags&=32767,le=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){le=e;return}le=e=n}while(e!==null);ke=6,le=null}function ix(e,t,n,i,s,a,r,o,l,c,u,f){e.cancelPendingCommit=null;do yf();while(Fe!==0);if((_e&6)!==0)throw Error(K(327));if(t!==null){if(t===e.current)throw Error(K(177));e===Re&&(le=Re=null,ce=0),dr=t,Vi=e,us=n,g0=s,WM=i,pw(e,t,n,r,o,l,f)}}function pw(e,t,n,i,s,a,r){var o=t.lanes|t.childLanes;if(m0=o,o|=X0,VE(e,n,o,i,s,a),Eo=null,(n&335544064)===n?(Ao=GA(e),i=10262):(Ao=null,i=10256),(t.subtreeFlags&i)!==0||(t.flags&i)!==0?(e.callbackNode=null,e.callbackPriority=0,xw(Rh,function(){return x0(),null})):(e.callbackNode=null,e.callbackPriority=0),qh=!1,i=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||i){i=Yt.T,Yt.T=null,s=ve.p,ve.p=2,a=_e,_e|=4;try{rw(e,t,n)}finally{_e=a,ve.p=s,Yt.T=i}}Fe=1,qh?To=Bw(r,e.containerInfo,Ao,_0,v0,gw,y0,x0,mw,null,null):(_0(),v0(),y0())}function mw(e){if(Fe!==0){var t=Vi.onRecoverableError;t(e,{componentStack:null})}}function gw(){Fe===3&&(Fe=0,FM(dr,Vi),Fe=4)}function _0(){if(Fe===1){Fe=0;var e=Vi,t=dr,n=us,i=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||i){i=Yt.T,Yt.T=null;var s=ve.p;ve.p=2;var a=_e;_e|=4;try{Jl=Wh=!1,zM(t,e,n),n=T0;var r=mS(e.containerInfo),o=n.focusedElem,l=n.selectionRange;if(r!==o&&o&&o.ownerDocument&&pS(o.ownerDocument.documentElement,o)){if(l!==null&&k0(o)){var c=l.start,u=l.end;if(u===void 0&&(u=c),"selectionStart"in o)o.selectionStart=c,o.selectionEnd=Math.min(u,o.value.length);else{var f=o.ownerDocument||document,h=f&&f.defaultView||window;if(h.getSelection){var p=h.getSelection(),g=o.textContent.length,S=Math.min(l.start,g),m=l.end===void 0?S:Math.min(l.end,g);!p.extend&&S>m&&(r=m,m=S,S=r);var d=yy(o,S),_=yy(o,m);if(d&&_&&(p.rangeCount!==1||p.anchorNode!==d.node||p.anchorOffset!==d.offset||p.focusNode!==_.node||p.focusOffset!==_.offset)){var v=f.createRange();v.setStart(d.node,d.offset),p.removeAllRanges(),S>m?(p.addRange(v),p.extend(_.node,_.offset)):(v.setEnd(_.node,_.offset),p.addRange(v))}}}}for(f=[],p=o;p=p.parentNode;)p.nodeType===1&&f.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<f.length;o++){var x=f[o];x.element.scrollLeft=x.left,x.element.scrollTop=x.top}}Bo=!!b0,T0=b0=null}finally{_e=a,ve.p=s,Yt.T=i}}e.current=t,Fe=2}}function v0(){if(Fe===2){Fe=0;var e=Vi,t=dr,n=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||n){n=Yt.T,Yt.T=null;var i=ve.p;ve.p=2;var s=_e;_e|=4;try{NM(e,t.alternate,t)}finally{_e=s,ve.p=i,Yt.T=n}}Fe=3}}function y0(){if(Fe===4||Fe===3){Fe=0;var e=To;To=null,NE();var t=Vi,n=dr,i=us,s=WM,a=(i&335544064)===i?10262:10256;if((n.subtreeFlags&a)!==0||(n.flags&a)!==0?Fe=5:(Fe=0,dr=Vi=null,e1(t,t.pendingLanes)),a=t.pendingLanes,a===0&&(_a=null),z0(i),n=n.stateNode,ai&&typeof ai.onCommitFiberRoot=="function")try{ai.onCommitFiberRoot(Ac,n,void 0,(n.current.flags&128)===128)}catch{}if(s!==null){n=Yt.T,a=ve.p,ve.p=2,Yt.T=null;try{for(var r=t.onRecoverableError,o=0;o<s.length;o++){var l=s[o];r(l.value,{componentStack:l.stack})}}finally{Yt.T=n,ve.p=a}}if(s=Eo,r=Ao,Ao=null,s!==null&&(Eo=null,r===null&&(r=[]),e!==null))for(l=0;l<s.length;l++)n=(0,s[l])(r),n!==void 0&&e.finished.finally(n);(us&3)!==0&&yf(),ds(t),a=t.pendingLanes,(i&261930)!==0&&(a&42)!==0?t===xh?lc++:(lc=0,xh=t):(lc=0,xh=null),Ic(0,!1)}}function e1(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,Nc(t)))}function yf(){return To!==null&&(To.skipTransition(),To=null),_0(),v0(),y0(),x0()}function x0(){if(Fe!==5)return!1;var e=Vi,t=m0;m0=0;var n=z0(us),i=Yt.T,s=ve.p;try{ve.p=32>n?32:n,Yt.T=null,n=g0,g0=null;var a=Vi,r=us;if(Fe=0,dr=Vi=null,us=0,(_e&6)!==0)throw Error(K(331));var o=_e;if(_e|=4,kM(a.current),VM(a,a.current,r,n),_e=o,Ic(0,!1),ai&&typeof ai.onPostCommitFiberRoot=="function")try{ai.onPostCommitFiberRoot(Ac,a)}catch{}return!0}finally{ve.p=s,Yt.T=i,e1(e,t)}}function sx(e,t,n){t=wi(n,t),t=$m(e.stateNode,t,2),e=pa(e,t,2),e!==null&&(Cc(e,2),ds(e))}function Te(e,t,n){if(e.tag===3)sx(e,e,n);else for(;t!==null;){if(t.tag===3){sx(t,e,n);break}else if(t.tag===1){var i=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(_a===null||!_a.has(i))){e=wi(n,e),n=gM(2),i=pa(t,n,2),i!==null&&(_M(n,i,t,e),Cc(i,2),ds(i));break}}t=t.return}}function mm(e,t,n){var i=e.pingCache;if(i===null){i=e.pingCache=new cw;var s=new Set;i.set(t,s)}else s=i.get(t),s===void 0&&(s=new Set,i.set(t,s));s.has(n)||(xg=!0,s.add(n),e=_w.bind(null,e,t,n),t.then(e,e))}function _w(e,t,n){var i=e.pingCache;i!==null&&i.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,Re===e&&(ce&n)===n&&((ke===4||ke===3&&(ce&62914560)===ce&&300>si()-gf)&&(_e&2)===0?Lo(e,0):Yh|=n,No===ce&&(No=0)),ds(e)}function n1(e,t){t===0&&(t=Wx()),e=_r(e,t),e!==null&&(Cc(e,t),ds(e))}function vw(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),n1(e,n)}function yw(e,t){var n=0;switch(e.tag){case 31:case 13:var i=e.stateNode,s=e.memoizedState;s!==null&&(n=s.retryLane);break;case 19:i=e.stateNode;break;case 22:i=e.stateNode._retryCache;break;default:throw Error(K(314))}i!==null&&i.delete(t),n1(e,n)}function xw(e,t){return O0(e,t)}var Io=null,io=null,S0=!1,Qh=!1,gm=!1,ua=0;function ds(e){e!==io&&e.next===null&&(io===null?Io=io=e:io=io.next=e),Qh=!0,S0||(S0=!0,Mw())}function Ic(e,t){if(!gm&&Qh){gm=!0;do for(var n=!1,i=Io;i!==null;){if(!t)if(e!==0){var s=i.pendingLanes;if(s===0)var a=0;else{var r=i.suspendedLanes,o=i.pingedLanes;a=(1<<31-ri(42|e)+1)-1,a&=s&~(r&~o),a=a&201326741?a&201326741|1:a?a|2:0}a!==0&&(n=!0,ax(i,a))}else a=ce,a=ef(i,i===Re?a:0,i.cancelPendingCommit!==null||i.timeoutHandle!==-1),(a&3)===0||wc(i,a)||(n=!0,ax(i,a));i=i.next}while(n);gm=!1}}function Sw(){i1()}function i1(){Qh=S0=!1;var e=0;ua!==0&&Nw()&&(e=ua);for(var t=si(),n=null,i=Io;i!==null;){var s=i.next,a=s1(i,t);a===0?(i.next=null,n===null?Io=s:n.next=s,s===null&&(io=n)):(n=i,(e!==0||(a&3)!==0)&&(Qh=!0)),i=s}Fe!==0&&Fe!==5||Ic(e,!1),ua!==0&&(ua=0)}function s1(e,t){for(var n=e.suspendedLanes,i=e.pingedLanes,s=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var r=31-ri(a),o=1<<r,l=s[r];l===-1?((o&n)===0||(o&i)!==0)&&(s[r]=FE(o,t)):l<=t&&(e.expiredLanes|=o),a&=~o}if(t=Re,n=ce,n=ef(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),i=e.callbackNode,n===0||e===t&&(Me===2||Me===9)||e.cancelPendingCommit!==null)return i!==null&&i!==null&&Zp(i),e.callbackNode=null,e.callbackPriority=0;if((n&3)===0||wc(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(i!==null&&Zp(i),z0(n)){case 2:case 8:n=kx;break;case 32:n=Rh;break;case 268435456:n=Xx;break;default:n=Rh}return i=a1.bind(null,e),n=O0(n,i),e.callbackPriority=t,e.callbackNode=n,t}return i!==null&&i!==null&&Zp(i),e.callbackPriority=2,e.callbackNode=null,2}function a1(e,t){if(Fe!==0&&Fe!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(yf()&&e.callbackNode!==n)return null;var i=ce;return i=ef(e,e===Re?i:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),i===0?null:(ZM(e,i,t),s1(e,si()),e.callbackNode!=null&&e.callbackNode===n?a1.bind(null,e):null)}function ax(e,t){if(yf())return null;ZM(e,t,!0)}function Mw(){Lw(function(){(_e&6)!==0?O0(Gx,Sw):i1()})}function Mg(){if(ua===0){var e=cr;e===0&&(e=Hu,Hu<<=1,(Hu&261888)===0&&(Hu=256)),ua=e}return ua}function rx(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:lh(e)}function bw(e,t,n,i,s){if(t==="submit"&&n&&n.stateNode===s){var a=rx((s[Jn]||null).action),r=i.submitter;r&&(t=(t=r[Jn]||null)?rx(t.formAction):r.getAttribute("formAction"),t!==null&&(a=t,r=null));var o=new sf("action","action",null,i,s);e.push({event:o,listeners:[{instance:null,listener:function(){if(i.defaultPrevented){if(ua!==0){var l=new FormData(s,r);Qm(n,{pending:!0,data:l,method:s.method,action:a},null,l)}}else typeof a=="function"&&(o.preventDefault(),l=new FormData(s,r),Qm(n,{pending:!0,data:l,method:s.method,action:a},a,l))},currentTarget:s}]})}}for(nh=0;nh<Vm.length;nh++)ih=Vm[nh],ox=ih.toLowerCase(),lx=ih[0].toUpperCase()+ih.slice(1),Hi(ox,"on"+lx);var ih,ox,lx,nh;Hi(_S,"onAnimationEnd");Hi(vS,"onAnimationIteration");Hi(yS,"onAnimationStart");Hi("dblclick","onDoubleClick");Hi("focusin","onFocus");Hi("focusout","onBlur");Hi(IA,"onTransitionRun");Hi(OA,"onTransitionStart");Hi(PA,"onTransitionCancel");Hi(xS,"onTransitionEnd");Co("onMouseEnter",["mouseout","mouseover"]);Co("onMouseLeave",["mouseout","mouseover"]);Co("onPointerEnter",["pointerout","pointerover"]);Co("onPointerLeave",["pointerout","pointerover"]);mr("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));mr("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));mr("onBeforeInput",["compositionend","keypress","textInput","paste"]);mr("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));mr("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));mr("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var vc="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Tw=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(vc));function r1(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var i=e[n],s=i.event;i=i.listeners;t:{var a=void 0;if(t)for(var r=i.length-1;0<=r;r--){var o=i[r],l=o.instance,c=o.currentTarget;if(o=o.listener,l!==a&&s.isPropagationStopped())break t;a=o,s.currentTarget=c;try{a(s)}catch(u){Nh(u)}s.currentTarget=null,a=l}else for(r=0;r<i.length;r++){if(o=i[r],l=o.instance,c=o.currentTarget,o=o.listener,l!==a&&s.isPropagationStopped())break t;a=o,s.currentTarget=c;try{a(s)}catch(u){Nh(u)}s.currentTarget=null,a=l}}}}function oe(e,t){var n=t[ny];n===void 0&&(n=t[ny]=new Set);var i=e+"__bubble";n.has(i)||(o1(t,e,2,!1),n.add(i))}function _m(e,t,n){var i=0;t&&(i|=4),o1(n,e,i,t)}var sh="_reactListening"+Math.random().toString(36).slice(2);function bg(e){if(!e[sh]){e[sh]=!0,jx.forEach(function(n){n!=="selectionchange"&&(Tw.has(n)||_m(n,!1,e),_m(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[sh]||(t[sh]=!0,_m("selectionchange",!1,t))}}function o1(e,t,n,i){switch(N1(t)){case 2:var s=gC;break;case 8:s=_C;break;default:s=Dg}n=s.bind(null,t,n,e),s=void 0,!Pm||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(s=!0),i?s!==void 0?e.addEventListener(t,n,{capture:!0,passive:s}):e.addEventListener(t,n,!0):s!==void 0?e.addEventListener(t,n,{passive:s}):e.addEventListener(t,n,!1)}function vm(e,t,n,i,s){var a=i;if((t&1)===0&&(t&2)===0&&i!==null)t:for(;;){if(i===null)return;var r=i.tag;if(r===3||r===4){var o=i.stateNode.containerInfo;if(o===s)break;if(r===4)for(r=i.return;r!==null;){var l=r.tag;if((l===3||l===4)&&r.stateNode.containerInfo===s)return;r=r.return}for(;o!==null;){if(r=$a(o),r===null)return;if(l=r.tag,l===5||l===6||l===26||l===27){i=a=r;continue t}o=o.parentNode}}i=i.return}rS(function(){var c=a,u=F0(n),f=[];t:{var h=SS.get(e);if(h!==void 0){var p=sf,g=e;switch(e){case"keypress":if(uh(n)===0)break t;case"keydown":case"keyup":p=uA;break;case"focusin":g="focus",p=tm;break;case"focusout":g="blur",p=tm;break;case"beforeblur":case"afterblur":p=tm;break;case"click":if(n.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=uy;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=jE;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=mA;break;case _S:case vS:case yS:p=eA;break;case xS:p=_A;break;case"scroll":case"scrollend":p=KE;break;case"wheel":p=yA;break;case"copy":case"cut":case"paste":p=iA;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=fy;break;case"submit":p=dA;break;case"toggle":case"beforetoggle":p=SA}var S=(t&4)!==0,m=!S&&(e==="scroll"||e==="scrollend"),d=S?h!==null?h+"Capture":null:h;S=[];for(var _=c,v;_!==null;){var x=_;if(v=x.stateNode,x=x.tag,x!==5&&x!==26&&x!==27||v===null||d===null||(x=uc(_,d),x!=null&&S.push(yc(_,x,v))),m)break;_=_.return}0<S.length&&(h=new p(h,g,null,n,u),f.push({event:h,listeners:S}))}}if((t&7)===0){t:{if(p=e==="mouseover"||e==="pointerover",h=e==="mouseout"||e==="pointerout",p&&n!==Om&&(g=n.relatedTarget||n.fromElement)&&($a(g)||g[Vo]))break t;(h||p)&&(g=u.window===u?u:(p=u.ownerDocument)?p.defaultView||p.parentWindow:window,h?(p=n.relatedTarget||n.toElement,h=c,p=p?$a(p):null,p!==null&&(m=Ec(p),S=p.tag,p!==m||S!==5&&S!==27&&S!==6)&&(p=null)):(h=null,p=c),h!==p&&(S=uy,x="onMouseLeave",d="onMouseEnter",_="mouse",(e==="pointerout"||e==="pointerover")&&(S=fy,x="onPointerLeave",d="onPointerEnter",_="pointer"),m=h==null?g:Yl(h),v=p==null?g:Yl(p),g=new S(x,_+"leave",h,n,u),g.target=m,g.relatedTarget=v,x=null,$a(u)===c&&(S=new S(d,_+"enter",p,n,u),S.target=v,S.relatedTarget=m,x=S),m=x,S=h&&p?bm(h,p,Ew):null,h!==null&&cx(f,g,h,S,!1),p!==null&&m!==null&&cx(f,m,p,S,!0)))}t:{if(h=c?Yl(c):window,p=h.nodeName&&h.nodeName.toLowerCase(),p==="select"||p==="input"&&h.type==="file")var E=gy;else if(my(h))if(fS)E=NA;else{E=RA;var R=CA}else p=h.nodeName,!p||p.toLowerCase()!=="input"||h.type!=="checkbox"&&h.type!=="radio"?c&&B0(c.elementType)&&(E=gy):E=DA;if(E&&(E=E(e,c))){hS(f,E,n,u);break t}R&&R(e,h,c)}switch(R=c?Yl(c):window,e){case"focusin":(my(R)||R.contentEditable==="true")&&(co=R,Bm=c,jl=null);break;case"focusout":jl=Bm=co=null;break;case"mousedown":Fm=!0;break;case"contextmenu":case"mouseup":case"dragend":Fm=!1,xy(f,n,u);break;case"selectionchange":if(LA)break;case"keydown":case"keyup":xy(f,n,u)}var C;if(G0)t:{switch(e){case"compositionstart":var U="onCompositionStart";break t;case"compositionend":U="onCompositionEnd";break t;case"compositionupdate":U="onCompositionUpdate";break t}U=void 0}else lo?cS(e,n)&&(U="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(U="onCompositionStart");U&&(lS&&n.locale!=="ko"&&(lo||U!=="onCompositionStart"?U==="onCompositionEnd"&&lo&&(C=oS()):(ra=u,V0="value"in ra?ra.value:ra.textContent,lo=!0)),R=jh(c,U),0<R.length&&(U=new hy(U,e,null,n,u),f.push({event:U,listeners:R}),C?U.data=C:(C=uS(n),C!==null&&(U.data=C)))),(C=bA?TA(e,n):EA(e,n))&&(U=jh(c,"onBeforeInput"),0<U.length&&(R=new hy("onBeforeInput","beforeinput",null,n,u),f.push({event:R,listeners:U}),R.data=C)),bw(f,e,c,n,u)}r1(f,t)})}function yc(e,t,n){return{instance:e,listener:t,currentTarget:n}}function jh(e,t){for(var n=t+"Capture",i=[];e!==null;){var s=e,a=s.stateNode;if(s=s.tag,s!==5&&s!==26&&s!==27||a===null||(s=uc(e,n),s!=null&&i.unshift(yc(e,s,a)),s=uc(e,t),s!=null&&i.push(yc(e,s,a))),e.tag===3)return i;e=e.return}return[]}function Ew(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function cx(e,t,n,i,s){for(var a=t._reactName,r=[];n!==null&&n!==i;){var o=n,l=o.alternate,c=o.stateNode;if(o=o.tag,l!==null&&l===i)break;o!==5&&o!==26&&o!==27||c===null||(l=c,s?(c=uc(n,a),c!=null&&r.unshift(yc(n,c,l))):s||(c=uc(n,a),c!=null&&r.push(yc(n,c,l)))),n=n.return}r.length!==0&&e.push({event:t,listeners:r})}var Aw=/\r\n?/g,ww=/\u0000|\uFFFD/g;function ux(e){return(typeof e=="string"?e:""+e).replace(Aw,`
`).replace(ww,"")}function l1(e,t){return t=ux(t),ux(e)===t}function be(e,t,n,i,s,a){switch(n){case"children":if(typeof i=="string")t==="body"||t==="textarea"&&i===""||Ro(e,i);else if(typeof i=="number"||typeof i=="bigint")t!=="body"&&Ro(e,""+i);else return;break;case"className":Xu(e,"class",i);break;case"tabIndex":Xu(e,"tabindex",i);break;case"dir":case"role":case"viewBox":case"width":case"height":Xu(e,n,i);break;case"style":aS(e,i,a);return;case"data":if(t!=="object"){Xu(e,"data",i);break}case"src":case"href":if(i===""&&(t!=="a"||n!=="href")){e.removeAttribute(n);break}if(i==null||typeof i=="function"||typeof i=="symbol"||typeof i=="boolean"){e.removeAttribute(n);break}i=lh(i),e.setAttribute(n,i);break;case"action":case"formAction":if(typeof i=="function"){e.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof a=="function"&&(n==="formAction"?(t!=="input"&&be(e,t,"name",s.name,s,null),be(e,t,"formEncType",s.formEncType,s,null),be(e,t,"formMethod",s.formMethod,s,null),be(e,t,"formTarget",s.formTarget,s,null)):(be(e,t,"encType",s.encType,s,null),be(e,t,"method",s.method,s,null),be(e,t,"target",s.target,s,null)));if(i==null||typeof i=="symbol"||typeof i=="boolean"){e.removeAttribute(n);break}i=lh(i),e.setAttribute(n,i);break;case"onClick":i!=null&&(e.onclick=rs);return;case"onScroll":i!=null&&oe("scroll",e);return;case"onScrollEnd":i!=null&&oe("scrollend",e);return;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(K(61));if(n=i.__html,n!=null){if(s.children!=null)throw Error(K(60));a?.__html!==n&&(e.innerHTML=n)}}break;case"multiple":e.multiple=i&&typeof i!="function"&&typeof i!="symbol";break;case"muted":e.muted=i&&typeof i!="function"&&typeof i!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(i==null||typeof i=="function"||typeof i=="boolean"||typeof i=="symbol"){e.removeAttribute("xlink:href");break}n=lh(i),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":i!=null&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,i):e.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":i&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,""):e.removeAttribute(n);break;case"capture":case"download":i===!0?e.setAttribute(n,""):i!==!1&&i!=null&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,i):e.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":i!=null&&typeof i!="function"&&typeof i!="symbol"&&!isNaN(i)&&1<=i?e.setAttribute(n,i):e.removeAttribute(n);break;case"rowSpan":case"start":i==null||typeof i=="function"||typeof i=="symbol"||isNaN(i)?e.removeAttribute(n):e.setAttribute(n,i);break;case"popover":oe("beforetoggle",e),oe("toggle",e),oh(e,"popover",i);break;case"xlinkActuate":ws(e,"http://www.w3.org/1999/xlink","xlink:actuate",i);break;case"xlinkArcrole":ws(e,"http://www.w3.org/1999/xlink","xlink:arcrole",i);break;case"xlinkRole":ws(e,"http://www.w3.org/1999/xlink","xlink:role",i);break;case"xlinkShow":ws(e,"http://www.w3.org/1999/xlink","xlink:show",i);break;case"xlinkTitle":ws(e,"http://www.w3.org/1999/xlink","xlink:title",i);break;case"xlinkType":ws(e,"http://www.w3.org/1999/xlink","xlink:type",i);break;case"xmlBase":ws(e,"http://www.w3.org/XML/1998/namespace","xml:base",i);break;case"xmlLang":ws(e,"http://www.w3.org/XML/1998/namespace","xml:lang",i);break;case"xmlSpace":ws(e,"http://www.w3.org/XML/1998/namespace","xml:space",i);break;case"is":oh(e,"is",i);break;case"innerText":case"textContent":return;default:if(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")n=ZE.get(n)||n,oh(e,n,i);else return}pe=!0}function M0(e,t,n,i,s,a){switch(n){case"style":aS(e,i,a);return;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(K(61));if(n=i.__html,n!=null){if(s.children!=null)throw Error(K(60));a?.__html!==n&&(e.innerHTML=n)}}break;case"children":if(typeof i=="string")Ro(e,i);else if(typeof i=="number"||typeof i=="bigint")Ro(e,""+i);else return;break;case"onScroll":i!=null&&oe("scroll",e);return;case"onScrollEnd":i!=null&&oe("scrollend",e);return;case"onClick":i!=null&&(e.onclick=rs);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!$x.hasOwnProperty(n))t:{if(n[0]==="o"&&n[1]==="n"&&(s=n.endsWith("Capture"),a=n.slice(2,s?n.length-7:void 0),t=e[Jn]||null,t=t!=null?t[n]:null,typeof t=="function"&&e.removeEventListener(a,t,s),typeof i=="function")){typeof t!="function"&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(a,i,s);break t}pe=!0,n in e?e[n]=i:i===!0?e.setAttribute(n,""):oh(e,n,i)}return}pe=!0}function Sn(e,t,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":oe("error",e),oe("load",e);var i=!1,s=!1,a;for(a in n)if(n.hasOwnProperty(a)){var r=n[a];if(r!=null)switch(a){case"src":i=!0;break;case"srcSet":s=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(K(137,t));default:be(e,t,a,r,n,null)}}s&&be(e,t,"srcSet",n.srcSet,n,null),i&&be(e,t,"src",n.src,n,null);return;case"input":oe("invalid",e);var o=a=r=s=null,l=null,c=null;for(i in n)if(n.hasOwnProperty(i)){var u=n[i];if(u!=null)switch(i){case"name":s=u;break;case"type":r=u;break;case"checked":l=u;break;case"defaultChecked":c=u;break;case"value":a=u;break;case"defaultValue":o=u;break;case"children":case"dangerouslySetInnerHTML":if(u!=null)throw Error(K(137,t));break;default:be(e,t,i,u,n,null)}}nS(e,a,o,l,c,r,s,!1);return;case"select":oe("invalid",e),i=r=a=null;for(s in n)if(n.hasOwnProperty(s)&&(o=n[s],o!=null))switch(s){case"value":a=o;break;case"defaultValue":r=o;break;case"multiple":i=o;default:be(e,t,s,o,n,null)}t=a,n=r,e.multiple=!!i,t!=null?vo(e,!!i,t,!1):n!=null&&vo(e,!!i,n,!0);return;case"textarea":oe("invalid",e),a=s=i=null;for(r in n)if(n.hasOwnProperty(r)&&(o=n[r],o!=null))switch(r){case"value":i=o;break;case"defaultValue":s=o;break;case"children":a=o;break;case"dangerouslySetInnerHTML":if(o!=null)throw Error(K(91));break;default:be(e,t,r,o,n,null)}sS(e,i,s,a);return;case"option":for(l in n)if(n.hasOwnProperty(l)&&(i=n[l],i!=null))switch(l){case"selected":e.selected=i&&typeof i!="function"&&typeof i!="symbol";break;default:be(e,t,l,i,n,null)}return;case"dialog":oe("beforetoggle",e),oe("toggle",e),oe("cancel",e),oe("close",e);break;case"iframe":case"object":oe("load",e);break;case"video":case"audio":for(i=0;i<vc.length;i++)oe(vc[i],e);break;case"image":oe("error",e),oe("load",e);break;case"details":oe("toggle",e);break;case"embed":case"source":case"link":oe("error",e),oe("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(c in n)if(n.hasOwnProperty(c)&&(i=n[c],i!=null))switch(c){case"children":case"dangerouslySetInnerHTML":throw Error(K(137,t));default:be(e,t,c,i,n,null)}return;default:if(B0(t)){for(u in n)n.hasOwnProperty(u)&&(i=n[u],i!==void 0&&M0(e,t,u,i,n,void 0));return}}for(o in n)n.hasOwnProperty(o)&&(i=n[o],i!=null&&be(e,t,o,i,n,null))}var Cw={};function Rw(e,t,n,i){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var s=null,a=null,r=null,o=null,l=null,c=null,u=null;for(p in n){var f=n[p];if(n.hasOwnProperty(p)&&f!=null)switch(p){case"checked":break;case"value":break;case"defaultValue":l=f;default:i.hasOwnProperty(p)||be(e,t,p,null,i,f)}}for(var h in i){var p=i[h];if(f=n[h],i.hasOwnProperty(h)&&(p!=null||f!=null))switch(h){case"type":p!==f&&(pe=!0),a=p;break;case"name":p!==f&&(pe=!0),s=p;break;case"checked":p!==f&&(pe=!0),c=p;break;case"defaultChecked":p!==f&&(pe=!0),u=p;break;case"value":p!==f&&(pe=!0),r=p;break;case"defaultValue":p!==f&&(pe=!0),o=p;break;case"children":case"dangerouslySetInnerHTML":if(p!=null)throw Error(K(137,t));break;default:p!==f&&be(e,t,h,p,i,f)}}Im(e,r,o,l,c,u,a,s);return;case"select":p=r=o=h=null;for(a in n)if(l=n[a],n.hasOwnProperty(a)&&l!=null)switch(a){case"value":break;case"multiple":p=l;default:i.hasOwnProperty(a)||be(e,t,a,null,i,l)}for(s in i)if(a=i[s],l=n[s],i.hasOwnProperty(s)&&(a!=null||l!=null))switch(s){case"value":a!==l&&(pe=!0),h=a;break;case"defaultValue":a!==l&&(pe=!0),o=a;break;case"multiple":a!==l&&(pe=!0),r=a;default:a!==l&&be(e,t,s,a,i,l)}t=o,n=r,i=p,h!=null?vo(e,!!n,h,!1):!!i!=!!n&&(t!=null?vo(e,!!n,t,!0):vo(e,!!n,n?[]:"",!1));return;case"textarea":p=h=null;for(o in n)if(s=n[o],n.hasOwnProperty(o)&&s!=null&&!i.hasOwnProperty(o))switch(o){case"value":break;case"children":break;default:be(e,t,o,null,i,s)}for(r in i)if(s=i[r],a=n[r],i.hasOwnProperty(r)&&(s!=null||a!=null))switch(r){case"value":s!==a&&(pe=!0),h=s;break;case"defaultValue":s!==a&&(pe=!0),p=s;break;case"children":break;case"dangerouslySetInnerHTML":if(s!=null)throw Error(K(91));break;default:s!==a&&be(e,t,r,s,i,a)}iS(e,h,p);return;case"option":for(var g in n)if(h=n[g],n.hasOwnProperty(g)&&h!=null&&!i.hasOwnProperty(g))switch(g){case"selected":e.selected=!1;break;default:be(e,t,g,null,i,h)}for(l in i)if(h=i[l],p=n[l],i.hasOwnProperty(l)&&h!==p&&(h!=null||p!=null))switch(l){case"selected":h!==p&&(pe=!0),e.selected=h&&typeof h!="function"&&typeof h!="symbol";break;default:be(e,t,l,h,i,p)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var S in n)h=n[S],n.hasOwnProperty(S)&&h!=null&&!i.hasOwnProperty(S)&&be(e,t,S,null,i,h);for(c in i)if(h=i[c],p=n[c],i.hasOwnProperty(c)&&h!==p&&(h!=null||p!=null))switch(c){case"children":case"dangerouslySetInnerHTML":if(h!=null)throw Error(K(137,t));break;default:be(e,t,c,h,i,p)}return;default:if(B0(t)){for(var m in n)h=n[m],n.hasOwnProperty(m)&&h!==void 0&&!i.hasOwnProperty(m)&&M0(e,t,m,void 0,i,h);for(u in i)h=i[u],p=n[u],!i.hasOwnProperty(u)||h===p||h===void 0&&p===void 0||M0(e,t,u,h,i,p);return}}for(var d in n)h=n[d],n.hasOwnProperty(d)&&h!=null&&!i.hasOwnProperty(d)&&be(e,t,d,null,i,h);for(f in i)h=i[f],p=n[f],!i.hasOwnProperty(f)||h===p||h==null&&p==null||be(e,t,f,h,i,p)}function hx(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function Dw(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,n=performance.getEntriesByType("resource"),i=0;i<n.length;i++){var s=n[i],a=s.transferSize,r=s.initiatorType,o=s.duration;if(a&&o&&hx(r)){for(r=0,o=s.responseEnd,i+=1;i<n.length;i++){var l=n[i],c=l.startTime;if(c>o)break;var u=l.transferSize,f=l.initiatorType;u&&hx(f)&&(l=l.responseEnd,r+=u*(l<o?1:(o-c)/(l-c)))}if(--i,t+=8*(a+r)/(s.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var b0=null,T0=null;function xc(e){return e.nodeType===9?e:e.ownerDocument}function fx(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function c1(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function u1(e,t,n,i){return n=xc(n).createElement(e),n[_n]=i,n[Jn]=t,Sn(n,e,t),fn(n),n}function E0(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var ym=null;function Nw(){var e=window.event;return e&&e.type==="popstate"?e===ym?!1:(ym=e,!0):(ym=null,!1)}var Tg=typeof setTimeout=="function"?setTimeout:void 0,Uw=typeof clearTimeout=="function"?clearTimeout:void 0,dx=typeof Promise=="function"?Promise:void 0,px=typeof requestAnimationFrame=="function"?requestAnimationFrame:Tg,Lw=typeof queueMicrotask=="function"?queueMicrotask:typeof dx<"u"?function(e){return dx.resolve(null).then(e).catch(Iw)}:Tg;function Iw(e){setTimeout(function(){throw e})}function wa(e){return e==="head"}function mx(e,t){var n=t,i=0;do{var s=n.nextSibling;if(e.removeChild(n),s&&s.nodeType===8)if(n=s.data,n==="/$"||n==="/&"){if(i===0){e.removeChild(s),Fo(t);return}i--}else if(n==="$"||n==="$?"||n==="$~"||n==="$!"||n==="&")i++;else if(n==="html")Sm(e.ownerDocument.documentElement);else if(n==="head"){n=e.ownerDocument.head,Sm(n);for(var a=n.firstChild;a;){var r=a.nextSibling,o=a.nodeName;a[Rc]||o==="SCRIPT"||o==="STYLE"||o==="LINK"&&a.rel.toLowerCase()==="stylesheet"||n.removeChild(a),a=r}}else n==="body"&&Sm(e.ownerDocument.body);n=s}while(n);Fo(t)}function gx(e,t){var n=e;e=0;do{var i=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display="none"):(n.style.display=n._stashedDisplay||"",n.getAttribute("style")===""&&n.removeAttribute("style")):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=""):n.nodeValue=n._stashedText||""),i&&i.nodeType===8)if(n=i.data,n==="/$"){if(e===0)break;e--}else n!=="$"&&n!=="$?"&&n!=="$~"&&n!=="$!"||e++;n=i}while(n)}function h1(e,t,n){if(t=CSS.escape(t)!==t?"r-"+btoa(t).replace(/=/g,""):t,e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),n=getComputedStyle(e),n.display==="inline"){if(t=e.getClientRects(),t.length===1)var i=1;else for(var s=i=0;s<t.length;s++){var a=t[s];0<a.width&&0<a.height&&i++}i===1&&(e=e.style,e.display=t.length===1?"inline-block":"block",e.marginTop="-"+n.paddingTop,e.marginBottom="-"+n.paddingBottom)}}function f1(e,t){e=e.style,t=t.style;var n=t!=null?t.hasOwnProperty("viewTransitionName")?t.viewTransitionName:t.hasOwnProperty("view-transition-name")?t["view-transition-name"]:null:null;e.viewTransitionName=n==null||typeof n=="boolean"?"":(""+n).trim(),n=t!=null?t.hasOwnProperty("viewTransitionClass")?t.viewTransitionClass:t.hasOwnProperty("view-transition-class")?t["view-transition-class"]:null:null,e.viewTransitionClass=n==null||typeof n=="boolean"?"":(""+n).trim(),e.display==="inline-block"&&(t==null?e.display=e.margin="":(n=t.display,e.display=n==null||typeof n=="boolean"?"":n,n=t.margin,n!=null?e.margin=n:(n=t.hasOwnProperty("marginTop")?t.marginTop:t["margin-top"],e.marginTop=n==null||typeof n=="boolean"?"":n,t=t.hasOwnProperty("marginBottom")?t.marginBottom:t["margin-bottom"],e.marginBottom=t==null||typeof t=="boolean"?"":t)))}function d1(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position==="absolute"||t.position==="fixed",clip:t.clipPath!=="none"||t.overflow!=="visible"||t.filter!=="none"||t.mask!=="none"||t.mask!=="none"||t.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function A0(e){var t=e.getBoundingClientRect(),n=getComputedStyle(e);return d1(t,n,e)}function Ow(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var n=getComputedStyle(e);return d1(t,n,e)}function Pw(e){return e.documentElement.clientHeight}function zw(e){this.addEventListener("load",e),this.addEventListener("error",e)}function Bw(e,t,n,i,s,a,r,o,l){var c=t.nodeType===9?t:t.ownerDocument;try{var u=c.startViewTransition({update:function(){var h=c.defaultView,p=h.navigation&&h.navigation.transition,g=c.fonts.status;i();var S=[];if(g==="loaded"&&(Pw(c),c.fonts.status==="loading"&&S.push(c.fonts.ready)),g=S.length,e!==null)for(var m=e.suspenseyImages,d=0,_=0;_<m.length;_++){var v=m[_];if(!v.complete){var x=v.getBoundingClientRect();if(0<x.bottom&&0<x.right&&x.top<h.innerHeight&&x.left<h.innerWidth){if(d+=E1(v),d>bh){S.length=g;break}v=new Promise(zw.bind(v)),S.push(v)}}}if(0<S.length)return h=Promise.race([Promise.all(S),new Promise(function(E){return setTimeout(E,500)})]).then(s,s),(p?Promise.allSettled([p.finished,h]):h).then(a,a);if(s(),p)return p.finished.then(a,a);a()},types:n});c.__reactViewTransition=u;var f=[];return u.ready.then(function(){for(var h=c.documentElement.getAnimations({subtree:!0}),p=0;p<h.length;p++){var g=h[p],S=g.effect,m=S.pseudoElement;if(m!=null&&m.startsWith("::view-transition")){f.push(g),g=S.getKeyframes();for(var d=m=void 0,_=!0,v=0;v<g.length;v++){var x=g[v],E=x.width;if(m===void 0)m=E;else if(m!==E){_=!1;break}if(E=x.height,d===void 0)d=E;else if(d!==E){_=!1;break}delete x.width,delete x.height,x.transform==="none"&&delete x.transform}_&&m!==void 0&&d!==void 0&&(S.setKeyframes(g),_=getComputedStyle(S.target,S.pseudoElement),_.width!==m||_.height!==d)&&(_=g[0],_.width=m,_.height=d,_=g[g.length-1],_.width=m,_.height=d,S.setKeyframes(g))}}r()},function(h){c.__reactViewTransition===u&&(c.__reactViewTransition=null);try{if(typeof h=="object"&&h!==null)switch(h.name){case"InvalidStateError":(h.message==="View transition was skipped because document visibility state is hidden."||h.message==="Skipping view transition because document visibility state has become hidden."||h.message==="Skipping view transition because viewport size changed."||h.message==="Transition was aborted because of invalid state")&&(h=null)}h!==null&&l(h)}finally{i(),s(),r()}}),u.finished.finally(function(){for(var h=0;h<f.length;h++)f[h].cancel();c.__reactViewTransition===u&&(c.__reactViewTransition=null),o()}),u}catch{return i(),s(),r(),null}}function tr(e,t){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+t+")"}tr.prototype.animate=function(e,t){return t=typeof t=="number"?{duration:t}:De({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)};tr.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),i=[],s=0;s<n.length;s++){var a=n[s].effect;a!==null&&a.target===e&&a.pseudoElement===t&&i.push(n[s])}return i};tr.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function p1(e){return{name:e,group:new tr("group",e),imagePair:new tr("image-pair",e),old:new tr("old",e),new:new tr("new",e)}}function ci(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}ci.prototype.addEventListener=function(e,t,n){var i=null,s=null;if(!(n!=null&&typeof n!="boolean"&&(i=n.signal||null,i!==null&&i.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var a=this._eventListeners;if(m1(a,e,t,n)===-1){var r=this,o=t;n!=null&&typeof n!="boolean"&&n.once===!0&&(o=function(l){r.removeEventListener(e,t,n),typeof t=="function"?t.call(this,l):t.handleEvent(l)}),i!==null&&(s=r.removeEventListener.bind(r,e,t,n),i.addEventListener("abort",s,{once:!0}),s=i.removeEventListener.bind(i,"abort",s)),i=Oo(n),a.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:o,cleanup:s}),Zn(this._fragmentFiber.child,!1,Fw,e,o,i)}this._eventListeners=a}};function Fw(e,t,n,i){return nn(e).addEventListener(t,n,i),!1}ci.prototype.removeEventListener=function(e,t,n){var i=this._eventListeners;if(i!==null&&(t=m1(i,e,t,n),t!==-1)){var s=i[t];n=s.attachedListener;var a=s.cleanup;s=Oo(s.optionsOrUseCapture),Zn(this._fragmentFiber.child,!1,Vw,e,n,s),i.splice(t,1),a!==null&&a()}};function Vw(e,t,n,i){return nn(e).removeEventListener(t,n,i),!1}function Oo(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function _x(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function m1(e,t,n,i){if(e.length===0)return-1;i=_x(i);for(var s=0;s<e.length;s++){var a=e[s];if(a.type===t&&a.listener===n&&_x(a.optionsOrUseCapture)===i)return s}return-1}ci.prototype.dispatchEvent=function(e){var t=pr(this._fragmentFiber);if(t===null)return!0;t=nn(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var i=t.nodeType===9?t.createComment(""):document.createTextNode("");if(n)for(var s=0;s<n.length;s++){var a=n[s];i.addEventListener(a.type,a.attachedListener,Oo(a.optionsOrUseCapture))}if(t.appendChild(i),e=i.dispatchEvent(e),n)for(s=0;s<n.length;s++)a=n[s],i.removeEventListener(a.type,a.attachedListener,Oo(a.optionsOrUseCapture));return t.removeChild(i),e}return t.dispatchEvent(e)};ci.prototype.focus=function(e){Zn(this._fragmentFiber.child,!0,g1,e,void 0,void 0)};function g1(e,t){return e.tag===6?!1:(e=nn(e),jw(e,t))}ci.prototype.focusLast=function(e){var t=[];Zn(this._fragmentFiber.child,!0,Eg,t,void 0,void 0);for(var n=t.length-1;0<=n&&!g1(t[n],e);n--);};function Eg(e,t){return t.push(e),!1}ci.prototype.blur=function(){var e=pr(this._fragmentFiber);e!==null&&(e=nn(e),e=xc(e).activeElement,e!==null&&Zn(this._fragmentFiber.child,!1,Hw,e,void 0,void 0))};function Hw(e,t){return e.tag===6?!1:(e=nn(e),e===t||e.contains(t)?(t.blur(),!0):!1)}ci.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),Zn(this._fragmentFiber.child,!1,Gw,e,void 0,void 0)};function Gw(e,t){return e.tag===6||(e=nn(e),t.observe(e)),!1}ci.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),Zn(this._fragmentFiber.child,!1,kw,e,void 0,void 0);for(var n=t=0;n<Fi.length;n++){var i=Fi[n];i.fragmentInstance===this&&i.observer===e?e.unobserve(i.instance):Fi[t++]=i}Fi.length=t}};function kw(e,t){return e.tag===6||(e=nn(e),t.unobserve(e)),!1}var Fi=[],xm=!1;function Xw(e,t,n){Fi.push({fragmentInstance:e,observer:t,instance:n}),xm||(xm=!0,$w(function(){xm=!1;var i=Fi;Fi=[];for(var s=0;s<i.length;s++){var a=i[s];a.observer.unobserve(a.instance)}}))}ci.prototype.getClientRects=function(){var e=[];return Zn(this._fragmentFiber.child,!1,qw,e,void 0,void 0),e};function qw(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=nn(e),t.push.apply(t,e.getClientRects());return!1}ci.prototype.getRootNode=function(e){var t=pr(this._fragmentFiber);return t===null?this:nn(t).getRootNode(e)};ci.prototype.compareDocumentPosition=function(e){var t=pr(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];Zn(this._fragmentFiber.child,!1,Eg,n,void 0,void 0);var i=nn(t);if(n.length===0){if(n=i,Kv(this._fragmentFiber)){t:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break t}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var s=i=n.compareDocumentPosition(e);return n===e?s=Node.DOCUMENT_POSITION_CONTAINS:i&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=Bx(t)[1],n===null?s=Node.DOCUMENT_POSITION_PRECEDING:(e=nn(n).compareDocumentPosition(e),s=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),s|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=nn(n[0]),s=nn(n[n.length-1]);var a=Kv(this._fragmentFiber)?t.parentElement:i;if(a==null)return Node.DOCUMENT_POSITION_DISCONNECTED;i=a.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,a=a.compareDocumentPosition(s)&Node.DOCUMENT_POSITION_CONTAINED_BY;var r=t.compareDocumentPosition(e),o=s.compareDocumentPosition(e),l=r&Node.DOCUMENT_POSITION_CONTAINED_BY||o&Node.DOCUMENT_POSITION_CONTAINED_BY;return o=i&&a&&r&Node.DOCUMENT_POSITION_FOLLOWING&&o&Node.DOCUMENT_POSITION_PRECEDING,t=i&&t===e||a&&s===e||l||o?Node.DOCUMENT_POSITION_CONTAINED_BY:!i&&t===e||!a&&s===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:r,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Ww(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Ww(e,t,n,i,s){var a=$a(s);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!a)t:{for(;a!==null;){if(a.tag===7&&(a===t||a.alternate===t)){n=!0;break t}a=a.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(a===null)return a=s.ownerDocument,s===a||s===a.documentElement||s===a.body;t:{for(a=t,t=pr(t);a!==null;){if(!(a.tag!==5&&a.tag!==3&&a.tag!==27||a!==t&&a.alternate!==t)){a=!0;break t}a=a.return}a=!1}return a}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!a)&&!(t=a===n)&&(t=bm(n,a,Qv),t===null?t=!1:(Zn(t,!0,ME,a,n),a=so,so=null,t=a!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!a)&&!(t=a===i)&&(t=bm(i,a,Qv),t===null?t=!1:(Zn(t,!0,bE,a,i),a=so,Mm=so=null,t=a!==null)),t):!1}function vx(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}ci.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(K(566));var t=[];Zn(this._fragmentFiber.child,!1,Eg,t,void 0,void 0);var n=e!==!1;if(t.length===0){var i=Bx(this._fragmentFiber);if(i=n?i[1]||i[0]||pr(this._fragmentFiber):i[0]||i[1],i===null)return;if(i.tag===6){e=nn(i),vx(e,n);return}if(i=nn(i),i.nodeType!==9){if(i.nodeType===11){n="host"in i?i.host:null,n!==null&&n.scrollIntoView(e);return}i.scrollIntoView(e)}}for(i=n?t.length-1:0;i!==(n?-1:t.length);){var s=t[i];s.tag===6?(s=nn(s),vx(s,n)):nn(s).scrollIntoView(e),i+=n?-1:1}};function Yw(e,t){return e=nn(e),_1(e,t),!1}function _1(e,t){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(t)}function v1(e,t){var n=t._eventListeners;if(n!==null)for(var i=0;i<n.length;i++){var s=n[i];e.addEventListener(s.type,s.attachedListener,Oo(s.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(a){for(var r=0,o=0;o<Fi.length;o++){var l=Fi[o];(l.fragmentInstance!==t||l.observer!==a||l.instance!==e)&&(Fi[r++]=l)}Fi.length=r,a.observe(e)}),_1(e,t))}function Zw(e,t){var n=t._eventListeners;if(n!==null)for(var i=0;i<n.length;i++){var s=n[i];e.removeEventListener(s.type,s.attachedListener,Oo(s.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(a){typeof a.rootMargin=="string"?Xw(t,a,e):a.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function w0(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":w0(n),nf(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}e.removeChild(n)}}function Jw(e,t,n,i){for(;e.nodeType===1;){var s=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!i&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(i){if(!e[Rc])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(a=e.getAttribute("rel"),a==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(a!==s.rel||e.getAttribute("href")!==(s.href==null||s.href===""?null:s.href)||e.getAttribute("crossorigin")!==(s.crossOrigin==null?null:s.crossOrigin)||e.getAttribute("title")!==(s.title==null?null:s.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(a=e.getAttribute("src"),(a!==(s.src==null?null:s.src)||e.getAttribute("type")!==(s.type==null?null:s.type)||e.getAttribute("crossorigin")!==(s.crossOrigin==null?null:s.crossOrigin))&&a&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var a=s.name==null?null:""+s.name;if(s.type==="hidden"&&e.getAttribute("name")===a)return e}else return e;if(e=Ri(e.nextSibling),e===null)break}return null}function Kw(e,t,n){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=Ri(e.nextSibling),e===null))return null;return e}function y1(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=Ri(e.nextSibling),e===null))return null;return e}function C0(e){return e.data==="$?"||e.data==="$~"}function Ag(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function Qw(e,t){var n=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||n.readyState!=="loading")t();else{var i=function(){t(),n.removeEventListener("DOMContentLoaded",i)};n.addEventListener("DOMContentLoaded",i),e._reactRetry=i}}function Ri(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var R0=null;function yx(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"||n==="/&"){if(t===0)return Ri(e.nextSibling);t--}else n!=="$"&&n!=="$!"&&n!=="$?"&&n!=="$~"&&n!=="&"||t++}e=e.nextSibling}return null}function xx(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"){if(t===0)return e;t--}else n!=="/$"&&n!=="/&"||t++}e=e.previousSibling}return null}function jw(e,t){function n(){i=!0}if(e.ownerDocument.activeElement===e)return!0;var i=!1;try{e.ownerDocument.addEventListener("focus",n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener("focus",n,!0)}return i}function $w(e){px(function(){px(function(t){return e(t)})})}function x1(e,t,n){switch(t=xc(n),e){case"html":if(e=t.documentElement,!e)throw Error(K(452));return e;case"head":if(e=t.head,!e)throw Error(K(453));return e;case"body":if(e=t.body,!e)throw Error(K(454));return e;default:throw Error(K(451))}}function S1(e,t,n){for(var i in n){var s=n[i];n.hasOwnProperty(i)&&s!=null&&be(e,t,i,null,Cw,s)}n.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===rs&&(e.onclick=null),nf(e)}function Sm(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);nf(e)}var Di=new Map,Sx=new Set;function Sc(e){if(typeof e.getRootNode=="function"){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var Hs=ve.d;ve.d={f:tC,r:eC,D:nC,C:iC,L:sC,m:aC,X:oC,S:rC,M:lC};function tC(){var e=Hs.f(),t=_f();return e||t}function eC(e){var t=Ho(e);t!==null&&t.tag===5&&t.type==="form"?aM(t):Hs.r(e)}var qo=typeof document>"u"?null:document;function M1(e,t,n){var i=qo;if(i&&typeof t=="string"&&t){var s=Ai(t);s='link[rel="'+e+'"][href="'+s+'"]',typeof n=="string"&&(s+='[crossorigin="'+n+'"]'),Sx.has(s)||(Sx.add(s),e={rel:e,crossOrigin:n,href:t},i.querySelector(s)===null&&(t=i.createElement("link"),Sn(t,"link",e),fn(t),i.head.appendChild(t)))}}function nC(e){Hs.D(e),M1("dns-prefetch",e,null)}function iC(e,t){Hs.C(e,t),M1("preconnect",e,t)}function sC(e,t,n){Hs.L(e,t,n);var i=qo;if(i&&e&&t){var s='link[rel="preload"][as="'+Ai(t)+'"]';t==="image"&&n&&n.imageSrcSet?(s+='[imagesrcset="'+Ai(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(s+='[imagesizes="'+Ai(n.imageSizes)+'"]')):s+='[href="'+Ai(e)+'"]';var a=s;switch(t){case"style":a=Po(e);break;case"script":a=Wo(e)}if(!(Di.has(a)||(e=De({rel:"preload",href:t==="image"&&n&&n.imageSrcSet?void 0:e,as:t},n),Di.set(a,e),i.querySelector(s)!==null||t==="style"&&i.querySelector(Oc(a))||t==="script"&&i.querySelector(Pc(a))))){var r=i.createElement("link");Sn(r,"link",e),t==="style"&&(r[Dh]=!0,r.onload=r.onerror=function(){Qx(r)}),fn(r),i.head.appendChild(r)}}}function aC(e,t){Hs.m(e,t);var n=qo;if(n&&e){var i=t&&typeof t.as=="string"?t.as:"script",s='link[rel="modulepreload"][as="'+Ai(i)+'"][href="'+Ai(e)+'"]',a=s;switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":a=Wo(e)}if(!Di.has(a)&&(e=De({rel:"modulepreload",href:e},t),Di.set(a,e),n.querySelector(s)===null)){switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(Pc(a)))return}i=n.createElement("link"),Sn(i,"link",e),fn(i),n.head.appendChild(i)}}}function rC(e,t,n){Hs.S(e,t,n);var i=qo;if(i&&e){var s=_o(i).hoistableStyles,a=Po(e);t=t||"default";var r=s.get(a);if(!r){var o={loading:0,preload:null};if(r=i.querySelector(Oc(a)))o.loading=5;else{e=De({rel:"stylesheet",href:e,"data-precedence":t},n),(n=Di.get(a))&&wg(e,n);var l=r=i.createElement("link");fn(l),Sn(l,"link",e),l._p=new Promise(function(c,u){l.onload=c,l.onerror=u}),l.addEventListener("load",function(){o.loading|=1}),l.addEventListener("error",function(){o.loading|=2}),o.loading|=4,Sh(r,t,i)}r={type:"stylesheet",instance:r,count:1,state:o},s.set(a,r)}}}function oC(e,t){Hs.X(e,t);var n=qo;if(n&&e){var i=_o(n).hoistableScripts,s=Wo(e),a=i.get(s);a||(a=n.querySelector(Pc(s)),a||(e=De({src:e,async:!0},t),(t=Di.get(s))&&Cg(e,t),a=n.createElement("script"),fn(a),Sn(a,"link",e),n.head.appendChild(a)),a={type:"script",instance:a,count:1,state:null},i.set(s,a))}}function lC(e,t){Hs.M(e,t);var n=qo;if(n&&e){var i=_o(n).hoistableScripts,s=Wo(e),a=i.get(s);a||(a=n.querySelector(Pc(s)),a||(e=De({src:e,async:!0,type:"module"},t),(t=Di.get(s))&&Cg(e,t),a=n.createElement("script"),fn(a),Sn(a,"link",e),n.head.appendChild(a)),a={type:"script",instance:a,count:1,state:null},i.set(s,a))}}function Mx(e,t,n,i){var s=(s=ha.current)?Sc(s):null;if(!s)throw Error(K(446));switch(e){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(n=Po(n.href),t=_o(s).hoistableStyles,i=t.get(n),i||(i={type:"style",instance:null,count:0,state:null},t.set(n,i)),i):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){e=Po(n.href);var a=_o(s).hoistableStyles,r=a.get(e);if(r||(s=s.ownerDocument||s,r={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},a.set(e,r),(a=s.querySelector(Oc(e)))?a._p||(r.instance=a,r.state.loading=5):(a=Di.get(e),a||(a={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},Di.set(e,a)),cC(s,e,a,r.state))),t&&i===null)throw Error(K(528,""));return r}if(t&&i!==null)throw Error(K(529,""));return null;case"script":return t=n.async,n=n.src,typeof n=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(n=Wo(n),t=_o(s).hoistableScripts,i=t.get(n),i||(i={type:"script",instance:null,count:0,state:null},t.set(n,i)),i):{type:"void",instance:null,count:0,state:null};default:throw Error(K(444,e))}}function Po(e){return'href="'+Ai(e)+'"'}function Oc(e){return'link[rel="stylesheet"]['+e+"]"}function b1(e){return De({},e,{"data-precedence":e.precedence,precedence:null})}function cC(e,t,n,i){if(t=e.querySelector('link[rel="preload"][as="style"]['+t+"]")){if(t[Dh]!==!0){i.loading=1;return}}else t=e.createElement("link"),t[Dh]=!0,t.onload=t.onerror=Qx.bind(null,t),Sn(t,"link",n),fn(t),e.head.appendChild(t);i.preload=t,t.addEventListener("load",function(){return i.loading|=1}),t.addEventListener("error",function(){return i.loading|=2})}function Wo(e){return'[src="'+Ai(e)+'"]'}function Pc(e){return"script[async]"+e}function bx(e,t,n){if(t.count++,t.instance===null)switch(t.type){case"style":var i=e.querySelector('style[data-href~="'+Ai(n.href)+'"]');if(i)return t.instance=i,fn(i),i;var s=De({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return i=(e.ownerDocument||e).createElement("style"),fn(i),Sn(i,"style",s),Sh(i,n.precedence,e),t.instance=i;case"stylesheet":s=Po(n.href);var a=e.querySelector(Oc(s));if(a)return t.state.loading|=4,t.instance=a,fn(a),a;i=b1(n),(s=Di.get(s))&&wg(i,s),a=(e.ownerDocument||e).createElement("link"),fn(a);var r=a;return r._p=new Promise(function(o,l){r.onload=o,r.onerror=l}),Sn(a,"link",i),t.state.loading|=4,Sh(a,n.precedence,e),t.instance=a;case"script":return a=Wo(n.src),(s=e.querySelector(Pc(a)))?(t.instance=s,fn(s),s):(i=n,(s=Di.get(a))&&(i=De({},n),Cg(i,s)),e=e.ownerDocument||e,s=e.createElement("script"),fn(s),Sn(s,"link",i),e.head.appendChild(s),t.instance=s);case"void":return null;default:throw Error(K(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(i=t.instance,t.state.loading|=4,Sh(i,n.precedence,e));return t.instance}function Sh(e,t,n){for(var i=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),s=i.length?i[i.length-1]:null,a=s,r=0;r<i.length;r++){var o=i[r];if(o.dataset.precedence===t)a=o;else if(a!==s)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function wg(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function Cg(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var Mh=null;function Tx(e,t,n){if(Mh===null){var i=new Map,s=Mh=new Map;s.set(n,i)}else s=Mh,i=s.get(n),i||(i=new Map,s.set(n,i));if(i.has(e))return i;for(i.set(e,null),n=n.getElementsByTagName(e),s=0;s<n.length;s++){var a=n[s];if(!(a[Rc]||a[_n]||e==="link"&&a.getAttribute("rel")==="stylesheet")&&a.namespaceURI!=="http://www.w3.org/2000/svg"){var r=a.getAttribute(t)||"";r=e+r;var o=i.get(r);o?o.push(a):i.set(r,[a])}}return i}function D0(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t==="title"?e.querySelector("head > title"):null)}function uC(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;switch(t.rel){case"stylesheet":return e=t.disabled,typeof t.precedence=="string"&&e==null;default:return!0}case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function Ex(e,t){return e==="img"&&t.src!=null&&t.src!==""&&t.onLoad==null&&t.loading!=="lazy"}function T1(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function E1(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function Ax(e,t){typeof t.decode=="function"&&(e.imgCount++,t.complete||(e.imgBytes+=E1(t),e.suspenseyImages.push(t)),e=dC.bind(e),t.decode().then(e,e))}function hC(e,t,n,i){if(n.type==="stylesheet"&&(typeof i.media!="string"||matchMedia(i.media).matches!==!1)&&(n.state.loading&4)===0){if(n.instance===null){var s=Po(i.href),a=t.querySelector(Oc(s));if(a){t=a._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=Mc.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=a,fn(a);return}a=t.ownerDocument||t,i=b1(i),(s=Di.get(s))&&wg(i,s),a=a.createElement("link"),fn(a);var r=a;r._p=new Promise(function(o,l){r.onload=o,r.onerror=l}),Sn(a,"link",i),n.instance=a}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&(n.state.loading&3)===0&&(e.count++,n=Mc.bind(e),t.addEventListener("load",n),t.addEventListener("error",n))}}var bh=0;function fC(e,t){return e.stylesheets&&e.count===0&&Th(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var i=setTimeout(function(){if(e.stylesheets&&Th(e,e.stylesheets),e.unsuspend){var a=e.unsuspend;e.unsuspend=null,a()}},6e4+t);0<e.imgBytes&&bh===0&&(bh=62500*Dw());var s=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Th(e,e.stylesheets),e.unsuspend)){var a=e.unsuspend;e.unsuspend=null,a()}},(e.imgBytes>bh?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(i),clearTimeout(s)}}:null}function A1(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)Th(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function Mc(){this.count--,A1(this)}function dC(){this.imgCount--,A1(this)}var $h=null;function Th(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,$h=new Map,t.forEach(pC,e),$h=null,Mc.call(e))}function pC(e,t){if(!(t.state.loading&4)){var n=$h.get(e);if(n)var i=n.get(null);else{n=new Map,$h.set(e,n);for(var s=e.querySelectorAll("link[data-precedence],style[data-precedence]"),a=0;a<s.length;a++){var r=s[a];(r.nodeName==="LINK"||r.getAttribute("media")!=="not all")&&(n.set(r.dataset.precedence,r),i=r)}i&&n.set(null,i)}s=t.instance,r=s.getAttribute("data-precedence"),a=n.get(r)||i,a===i&&n.set(null,s),n.set(r,s),this.count++,i=Mc.bind(this),s.addEventListener("load",i),s.addEventListener("error",i),a?a.parentNode.insertBefore(s,a.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(s,e.firstChild)),t.state.loading|=4}}var zo={$$typeof:as,Provider:null,Consumer:null,_currentValue:er,_currentValue2:er,_threadCount:0};function mC(e,t,n,i,s,a,r,o,l){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Jp(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Jp(0),this.hiddenUpdates=Jp(null),this.identifierPrefix=i,this.onUncaughtError=s,this.onCaughtError=a,this.onRecoverableError=r,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=l,this.transitionTypes=null,this.incompleteTransitions=new Map}function w1(e,t,n,i,s,a,r,o,l,c,u,f){return e=new mC(e,t,n,r,l,c,u,f,o),t=1,a===!0&&(t|=24),a=Wn(3,null,null,t),e.current=a,a.stateNode=e,t=Z0(),t.refCount++,e.pooledCache=t,t.refCount++,a.memoizedState={element:i,isDehydrated:n,cache:t},Q0(a),e}function C1(e){return e?(e=fo,e):fo}function R1(e,t,n,i,s,a){s=C1(s),i.context===null?i.context=s:i.pendingContext=s,i=da(t),i.payload={element:n},a=a===void 0?null:a,a!==null&&(i.callback=a),n=pa(e,i,t),n!==null&&(Yn(n,e,t),tc(n,e,t))}function wx(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function Rg(e,t){wx(e,t),(e=e.alternate)&&wx(e,t)}function D1(e){if(e.tag===13||e.tag===31){var t=_r(e,67108864);t!==null&&Yn(t,e,67108864),Rg(e,67108864)}}function Cx(e){if(e.tag===13||e.tag===31){var t=oi();t=P0(t);var n=_r(e,t);n!==null&&Yn(n,e,t),Rg(e,t)}}var Bo=!0;function gC(e,t,n,i){var s=Yt.T;Yt.T=null;var a=ve.p;try{ve.p=2,Dg(e,t,n,i)}finally{ve.p=a,Yt.T=s}}function _C(e,t,n,i){var s=Yt.T;Yt.T=null;var a=ve.p;try{ve.p=8,Dg(e,t,n,i)}finally{ve.p=a,Yt.T=s}}function Dg(e,t,n,i){if(Bo){var s=N0(i);if(s===null)vm(e,t,i,tf,n),Rx(e,i);else if(yC(s,e,t,n,i))i.stopPropagation();else if(Rx(e,i),t&4&&-1<vC.indexOf(e)){for(;s!==null;){var a=Ho(s);if(a!==null)switch(a.tag){case 3:if(a=a.stateNode,a.current.memoizedState.isDehydrated){var r=Ka(a.pendingLanes);if(r!==0){var o=a;for(o.pendingLanes|=2,o.entangledLanes|=2;r;){var l=1<<31-ri(r);o.entanglements[1]|=l,r&=~l}ds(a),(_e&6)===0&&(Zh=si()+500,Ic(0,!1))}}break;case 31:case 13:o=_r(a,2),o!==null&&Yn(o,a,2),_f(),Rg(a,2)}if(a=N0(i),a===null&&vm(e,t,i,tf,n),a===s)break;s=a}s!==null&&i.stopPropagation()}else vm(e,t,i,null,n)}}function N0(e){return e=F0(e),Ng(e)}var tf=null;function Ng(e){if(tf=null,e=$a(e),e!==null){var t=Ec(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=Ox(t),e!==null)return e;e=null}else if(n===31){if(e=Px(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return tf=e,null}function N1(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(UE()){case Gx:return 2;case kx:return 8;case Rh:case LE:return 32;case Xx:return 268435456;default:return 32}default:return 32}}var U0=!1,va=null,ya=null,xa=null,bc=new Map,Tc=new Map,sa=[],vC="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Rx(e,t){switch(e){case"focusin":case"focusout":va=null;break;case"dragenter":case"dragleave":ya=null;break;case"mouseover":case"mouseout":xa=null;break;case"pointerover":case"pointerout":bc.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Tc.delete(t.pointerId)}}function kl(e,t,n,i,s,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:i,nativeEvent:a,targetContainers:[s]},t!==null&&(t=Ho(t),t!==null&&D1(t)),e):(e.eventSystemFlags|=i,t=e.targetContainers,s!==null&&t.indexOf(s)===-1&&t.push(s),e)}function yC(e,t,n,i,s){switch(t){case"focusin":return va=kl(va,e,t,n,i,s),!0;case"dragenter":return ya=kl(ya,e,t,n,i,s),!0;case"mouseover":return xa=kl(xa,e,t,n,i,s),!0;case"pointerover":var a=s.pointerId;return bc.set(a,kl(bc.get(a)||null,e,t,n,i,s)),!0;case"gotpointercapture":return a=s.pointerId,Tc.set(a,kl(Tc.get(a)||null,e,t,n,i,s)),!0}return!1}function U1(e){var t=$a(e.target);if(t!==null){var n=Ec(t);if(n!==null){if(t=n.tag,t===13){if(t=Ox(n),t!==null){e.blockedOn=t,ey(e.priority,function(){Cx(n)});return}}else if(t===31){if(t=Px(n),t!==null){e.blockedOn=t,ey(e.priority,function(){Cx(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Eh(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=N0(e.nativeEvent);if(n===null){n=e.nativeEvent;var i=new n.constructor(n.type,n);Om=i,n.target.dispatchEvent(i),Om=null}else return t=Ho(n),t!==null&&D1(t),e.blockedOn=n,!1;t.shift()}return!0}function Dx(e,t,n){Eh(e)&&n.delete(t)}function xC(){U0=!1,va!==null&&Eh(va)&&(va=null),ya!==null&&Eh(ya)&&(ya=null),xa!==null&&Eh(xa)&&(xa=null),bc.forEach(Dx),Tc.forEach(Dx)}function ah(e,t){e.blockedOn===t&&(e.blockedOn=null,U0||(U0=!0,sn.unstable_scheduleCallback(sn.unstable_NormalPriority,xC)))}var rh=null;function Nx(e){rh!==e&&(rh=e,sn.unstable_scheduleCallback(sn.unstable_NormalPriority,function(){rh===e&&(rh=null);for(var t=0;t<e.length;t+=3){var n=e[t],i=e[t+1],s=e[t+2];if(typeof i!="function"){if(Ng(i||n)===null)continue;break}var a=Ho(n);a!==null&&(e.splice(t,3),t-=3,Qm(a,{pending:!0,data:s,method:n.method,action:i},i,s))}}))}function Fo(e){function t(l){return ah(l,e)}va!==null&&ah(va,e),ya!==null&&ah(ya,e),xa!==null&&ah(xa,e),bc.forEach(t),Tc.forEach(t);for(var n=0;n<sa.length;n++){var i=sa[n];i.blockedOn===e&&(i.blockedOn=null)}for(;0<sa.length&&(n=sa[0],n.blockedOn===null);)U1(n),n.blockedOn===null&&sa.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(i=0;i<n.length;i+=3){var s=n[i],a=n[i+1],r=s[Jn]||null;if(typeof a=="function")r||Nx(n);else if(r){var o=null;if(a&&a.hasAttribute("formAction")){if(s=a,r=a[Jn]||null)o=r.formAction;else if(Ng(s)!==null)continue}else o=r.action;typeof o=="function"?n[i+1]=o:(n.splice(i,3),i-=3),Nx(n)}}}function L1(){function e(a){a.canIntercept&&a.info==="react-transition"&&a.intercept({handler:function(){return new Promise(function(r){return s=r})},focusReset:"manual",scroll:"manual"})}function t(){s!==null&&(s(),s=null),i||setTimeout(n,20)}function n(){if(!i&&!navigation.transition){var a=navigation.currentEntry;a&&a.url!=null&&navigation.navigate(a.url,{state:a.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var i=!1,s=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(n,100),function(){i=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),s!==null&&(s(),s=null)}}}function Ug(e){this._internalRoot=e}xf.prototype.render=Ug.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(K(409));var n=t.current,i=oi();R1(n,i,e,t,null,null)};xf.prototype.unmount=Ug.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;R1(e.current,2,null,e,null,null),_f(),t[Vo]=null}};function xf(e){this._internalRoot=e}xf.prototype.unstable_scheduleHydration=function(e){if(e){var t=Kx();e={blockedOn:null,target:e,priority:t};for(var n=0;n<sa.length&&t!==0&&t<sa[n].priority;n++);sa.splice(n,0,e),n===0&&U1(e)}};var Ux=Lx.version;if(Ux!=="19.3.1")throw Error(K(527,Ux,"19.3.1"));ve.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(K(188)):(e=Object.keys(e).join(","),Error(K(268,e)));return e=SE(t),e=e!==null?zx(e):null,e=e===null?null:e.stateNode,e};var SC={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Yt,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(Xl=__REACT_DEVTOOLS_GLOBAL_HOOK__,!Xl.isDisabled&&Xl.supportsFiber))try{Ac=Xl.inject(SC),ai=Xl}catch{}var Xl;Sf.createRoot=function(e,t){if(!Ix(e))throw Error(K(299));var n=!1,i="",s=dM,a=pM,r=mM;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(i=t.identifierPrefix),t.onUncaughtError!==void 0&&(s=t.onUncaughtError),t.onCaughtError!==void 0&&(a=t.onCaughtError),t.onRecoverableError!==void 0&&(r=t.onRecoverableError)),t=w1(e,1,!1,null,null,n,i,null,s,a,r,L1),e[Vo]=t.current,bg(e),new Ug(t)};Sf.hydrateRoot=function(e,t,n){if(!Ix(e))throw Error(K(299));var i=!1,s="",a=dM,r=pM,o=mM,l=null;return n!=null&&(n.unstable_strictMode===!0&&(i=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onUncaughtError!==void 0&&(a=n.onUncaughtError),n.onCaughtError!==void 0&&(r=n.onCaughtError),n.onRecoverableError!==void 0&&(o=n.onRecoverableError),n.formState!==void 0&&(l=n.formState)),t=w1(e,1,!0,t,n??null,i,s,l,a,r,o,L1),t.context=C1(null),n=t.current,i=oi(),i=P0(i),s=da(i),s.callback=null,pa(n,s,i),n=i,t.current.lanes=n,Cc(t,n),ds(t),e[Vo]=t.current,bg(e),new xf(t)};Sf.version="19.3.1"});var z1=ji((jU,P1)=>{"use strict";function O1(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(O1)}catch(e){console.error(e)}}O1(),P1.exports=I1()});var TT=ji(xp=>{"use strict";var gU=Symbol.for("react.transitional.element"),_U=Symbol.for("react.fragment");function bT(e,t,n){var i=null;if(n!==void 0&&(i=""+n),t.key!==void 0&&(i=""+t.key),"key"in t){n={};for(var s in t)s!=="key"&&(n[s]=t[s])}else n=t;return t=n.ref,{$$typeof:gU,type:e,key:i,ref:t!==void 0?t:null,props:n}}xp.Fragment=_U;xp.jsx=bT;xp.jsxs=bT});var Tu=ji((vP,ET)=>{"use strict";ET.exports=TT()});var kU={};KT(kU,{mount:()=>GU});var GT=Yr(z1());var Br=Yr(Bu());var cb=0,y_=1,ub=2;var du=1,hb=2,Tl=3,Zs=0,Hn=1,gi=2,vs=0,Tr=1,x_=2,S_=3,M_=4,fb=5,Oa=100,db=101,pb=102,mb=103,gb=104,_b=200,vb=201,yb=202,xb=203,Xf=204,qf=205,Sb=206,Mb=207,bb=208,Tb=209,Eb=210,Ab=211,wb=212,Cb=213,Rb=214,yd=0,xd=1,Sd=2,Er=3,Md=4,bd=5,Td=6,Ed=7,b_=0,Db=1,Nb=2,Yi=0,T_=1,E_=2,A_=3,w_=4,C_=5,R_=6,pu=7;var D_=300,Xa=301,Ur=302,Ad=303,wd=304,mu=306,gs=1e3,Li=1001,Wf=1002,mn=1003,Ub=1004;var gu=1005;var an=1006,Cd=1007;var ys=1008;var jn=1009,N_=1010,U_=1011,El=1012,Rd=1013,Zi=1014,Ji=1015,xs=1016,Dd=1017,Nd=1018,Al=1020,L_=35902,I_=35899,O_=1021,P_=1022,Ii=1023,_s=1026,qa=1027,z_=1028,Ud=1029,Lr=1030,Ld=1031;var Id=1033,_u=33776,vu=33777,yu=33778,xu=33779,Od=35840,Pd=35841,zd=35842,Bd=35843,Fd=36196,Vd=37492,Hd=37496,Gd=37488,kd=37489,Xd=37490,qd=37491,Wd=37808,Yd=37809,Zd=37810,Jd=37811,Kd=37812,Qd=37813,jd=37814,$d=37815,tp=37816,ep=37817,np=37818,ip=37819,sp=37820,ap=37821,rp=36492,op=36494,lp=36495,cp=36283,up=36284,hp=36285,fp=36286;var qc=2300,Yf=2301,kf=2302,r_=2400,o_=2401,l_=2402;var Lb=3200;var B_=0,Ib=1,Ks="",bn="srgb",Ar="srgb-linear",Wc="linear",xe="srgb";var br=7680;var c_=519,Ob=512,Pb=513,zb=514,dp=515,Bb=516,Fb=517,pp=518,Vb=519,u_=35044;var F_="300 es",qi=2e3,Yc=2001;function V_(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function MC(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Zc(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function Hb(){let e=Zc("canvas");return e.style.display="block",e}var B1={},rl=null;function H_(...e){let t="THREE."+e.shift();rl?rl("log",t,...e):console.log(t,...e)}function Zt(...e){let t="THREE."+e.shift();rl?rl("warn",t,...e):console.warn(t,...e)}function qt(...e){let t="THREE."+e.shift();rl?rl("error",t,...e):console.error(t,...e)}function ol(...e){let t=e.join(" ");t in B1||(B1[t]=!0,Zt(...e))}function Gb(e,t,n){return new Promise(function(i,s){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:i()}}setTimeout(a,n)})}var Js=class{addEventListener(t,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(n)===-1&&i[t].push(n)}hasEventListener(t,n){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(n)!==-1}removeEventListener(t,n){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let a=s.indexOf(n);a!==-1&&s.splice(a,1)}}dispatchEvent(t){let n=this._listeners;if(n===void 0)return;let i=n[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,t);t.target=null}}},Cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Lg=Math.PI/180,Zf=180/Math.PI;function wl(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Cn[e&255]+Cn[e>>8&255]+Cn[e>>16&255]+Cn[e>>24&255]+"-"+Cn[t&255]+Cn[t>>8&255]+"-"+Cn[t>>16&15|64]+Cn[t>>24&255]+"-"+Cn[n&63|128]+Cn[n>>8&255]+"-"+Cn[n>>16&255]+Cn[n>>24&255]+Cn[i&255]+Cn[i>>8&255]+Cn[i>>16&255]+Cn[i>>24&255]).toLowerCase()}function ae(e,t,n){return Math.max(t,Math.min(n,e))}function bC(e,t){return(e%t+t)%t}function Ig(e,t,n){return(1-n)*e+n*t}function zc(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw new Error("Invalid component type.")}}function Kn(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw new Error("Invalid component type.")}}var pt=class e{constructor(t=0,n=0){e.prototype.isVector2=!0,this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let n=this.x,i=this.y,s=t.elements;return this.x=s[0]*n+s[3]*i+s[6],this.y=s[1]*n+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=ae(this.x,t.x,n.x),this.y=ae(this.y,t.y,n.y),this}clampScalar(t,n){return this.x=ae(this.x,t,n),this.y=ae(this.y,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ae(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(ae(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y;return n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){let i=Math.cos(n),s=Math.sin(n),a=this.x-t.x,r=this.y-t.y;return this.x=a*i-r*s+t.x,this.y=a*s+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Qn=class{constructor(t=0,n=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=n,this._z=i,this._w=s}static slerpFlat(t,n,i,s,a,r,o){let l=i[s+0],c=i[s+1],u=i[s+2],f=i[s+3],h=a[r+0],p=a[r+1],g=a[r+2],S=a[r+3];if(o<=0){t[n+0]=l,t[n+1]=c,t[n+2]=u,t[n+3]=f;return}if(o>=1){t[n+0]=h,t[n+1]=p,t[n+2]=g,t[n+3]=S;return}if(f!==S||l!==h||c!==p||u!==g){let m=l*h+c*p+u*g+f*S;m<0&&(h=-h,p=-p,g=-g,S=-S,m=-m);let d=1-o;if(m<.9995){let _=Math.acos(m),v=Math.sin(_);d=Math.sin(d*_)/v,o=Math.sin(o*_)/v,l=l*d+h*o,c=c*d+p*o,u=u*d+g*o,f=f*d+S*o}else{l=l*d+h*o,c=c*d+p*o,u=u*d+g*o,f=f*d+S*o;let _=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=_,c*=_,u*=_,f*=_}}t[n]=l,t[n+1]=c,t[n+2]=u,t[n+3]=f}static multiplyQuaternionsFlat(t,n,i,s,a,r){let o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],f=a[r],h=a[r+1],p=a[r+2],g=a[r+3];return t[n]=o*g+u*f+l*p-c*h,t[n+1]=l*g+u*h+c*f-o*p,t[n+2]=c*g+u*p+o*h-l*f,t[n+3]=u*g-o*f-l*h-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,n,i,s){return this._x=t,this._y=n,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,n=!0){let i=t._x,s=t._y,a=t._z,r=t._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),f=o(a/2),h=l(i/2),p=l(s/2),g=l(a/2);switch(r){case"XYZ":this._x=h*u*f+c*p*g,this._y=c*p*f-h*u*g,this._z=c*u*g+h*p*f,this._w=c*u*f-h*p*g;break;case"YXZ":this._x=h*u*f+c*p*g,this._y=c*p*f-h*u*g,this._z=c*u*g-h*p*f,this._w=c*u*f+h*p*g;break;case"ZXY":this._x=h*u*f-c*p*g,this._y=c*p*f+h*u*g,this._z=c*u*g+h*p*f,this._w=c*u*f-h*p*g;break;case"ZYX":this._x=h*u*f-c*p*g,this._y=c*p*f+h*u*g,this._z=c*u*g-h*p*f,this._w=c*u*f+h*p*g;break;case"YZX":this._x=h*u*f+c*p*g,this._y=c*p*f+h*u*g,this._z=c*u*g-h*p*f,this._w=c*u*f-h*p*g;break;case"XZY":this._x=h*u*f-c*p*g,this._y=c*p*f-h*u*g,this._z=c*u*g+h*p*f,this._w=c*u*f+h*p*g;break;default:Zt("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,n){let i=n/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let n=t.elements,i=n[0],s=n[4],a=n[8],r=n[1],o=n[5],l=n[9],c=n[2],u=n[6],f=n[10],h=i+o+f;if(h>0){let p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(u-l)*p,this._y=(a-c)*p,this._z=(r-s)*p}else if(i>o&&i>f){let p=2*Math.sqrt(1+i-o-f);this._w=(u-l)/p,this._x=.25*p,this._y=(s+r)/p,this._z=(a+c)/p}else if(o>f){let p=2*Math.sqrt(1+o-i-f);this._w=(a-c)/p,this._x=(s+r)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+f-i-o);this._w=(r-s)/p,this._x=(a+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,n){let i=t.dot(n)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*n.z-t.z*n.y,this._y=t.z*n.x-t.x*n.z,this._z=t.x*n.y-t.y*n.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ae(this.dot(t),-1,1)))}rotateTowards(t,n){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,n/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,n){let i=t._x,s=t._y,a=t._z,r=t._w,o=n._x,l=n._y,c=n._z,u=n._w;return this._x=i*u+r*o+s*c-a*l,this._y=s*u+r*l+a*o-i*c,this._z=a*u+r*c+i*l-s*o,this._w=r*u-i*o-s*l-a*c,this._onChangeCallback(),this}slerp(t,n){if(n<=0)return this;if(n>=1)return this.copy(t);let i=t._x,s=t._y,a=t._z,r=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,a=-a,r=-r,o=-o);let l=1-n;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,n=Math.sin(n*c)/u,this._x=this._x*l+i*n,this._y=this._y*l+s*n,this._z=this._z*l+a*n,this._w=this._w*l+r*n,this._onChangeCallback()}else this._x=this._x*l+i*n,this._y=this._y*l+s*n,this._z=this._z*l+a*n,this._w=this._w*l+r*n,this.normalize();return this}slerpQuaternions(t,n,i){return this.copy(t).slerp(n,i)}random(){let t=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),a*Math.sin(n),a*Math.cos(n))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,n=0){return this._x=t[n],this._y=t[n+1],this._z=t[n+2],this._w=t[n+3],this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._w,t}fromBufferAttribute(t,n){return this._x=t.getX(n),this._y=t.getY(n),this._z=t.getZ(n),this._w=t.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class e{constructor(t=0,n=0,i=0){e.prototype.isVector3=!0,this.x=t,this.y=n,this.z=i}set(t,n,i){return i===void 0&&(i=this.z),this.x=t,this.y=n,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(F1.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(F1.setFromAxisAngle(t,n))}applyMatrix3(t){let n=this.x,i=this.y,s=this.z,a=t.elements;return this.x=a[0]*n+a[3]*i+a[6]*s,this.y=a[1]*n+a[4]*i+a[7]*s,this.z=a[2]*n+a[5]*i+a[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let n=this.x,i=this.y,s=this.z,a=t.elements,r=1/(a[3]*n+a[7]*i+a[11]*s+a[15]);return this.x=(a[0]*n+a[4]*i+a[8]*s+a[12])*r,this.y=(a[1]*n+a[5]*i+a[9]*s+a[13])*r,this.z=(a[2]*n+a[6]*i+a[10]*s+a[14])*r,this}applyQuaternion(t){let n=this.x,i=this.y,s=this.z,a=t.x,r=t.y,o=t.z,l=t.w,c=2*(r*s-o*i),u=2*(o*n-a*s),f=2*(a*i-r*n);return this.x=n+l*c+r*f-o*u,this.y=i+l*u+o*c-a*f,this.z=s+l*f+a*u-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let n=this.x,i=this.y,s=this.z,a=t.elements;return this.x=a[0]*n+a[4]*i+a[8]*s,this.y=a[1]*n+a[5]*i+a[9]*s,this.z=a[2]*n+a[6]*i+a[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=ae(this.x,t.x,n.x),this.y=ae(this.y,t.y,n.y),this.z=ae(this.z,t.z,n.z),this}clampScalar(t,n){return this.x=ae(this.x,t,n),this.y=ae(this.y,t,n),this.z=ae(this.z,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ae(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){let i=t.x,s=t.y,a=t.z,r=n.x,o=n.y,l=n.z;return this.x=s*l-a*o,this.y=a*r-i*l,this.z=i*o-s*r,this}projectOnVector(t){let n=t.lengthSq();if(n===0)return this.set(0,0,0);let i=t.dot(this)/n;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Og.copy(this).projectOnVector(t),this.sub(Og)}reflect(t){return this.sub(Og.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(ae(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return n*n+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,i){let s=Math.sin(n)*t;return this.x=s*Math.sin(i),this.y=Math.cos(n)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,i){return this.x=t*Math.sin(n),this.y=i,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){let n=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=i,this.z=s,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,n*4)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,n*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(t),this.y=n,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Og=new N,F1=new Qn,$t=class e{constructor(t,n,i,s,a,r,o,l,c){e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,i,s,a,r,o,l,c)}set(t,n,i,s,a,r,o,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=n,u[4]=a,u[5]=l,u[6]=i,u[7]=r,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(t,n,i){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,s=n.elements,a=this.elements,r=i[0],o=i[3],l=i[6],c=i[1],u=i[4],f=i[7],h=i[2],p=i[5],g=i[8],S=s[0],m=s[3],d=s[6],_=s[1],v=s[4],x=s[7],E=s[2],R=s[5],C=s[8];return a[0]=r*S+o*_+l*E,a[3]=r*m+o*v+l*R,a[6]=r*d+o*x+l*C,a[1]=c*S+u*_+f*E,a[4]=c*m+u*v+f*R,a[7]=c*d+u*x+f*C,a[2]=h*S+p*_+g*E,a[5]=h*m+p*v+g*R,a[8]=h*d+p*x+g*C,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return n*r*u-n*o*c-i*a*u+i*o*l+s*a*c-s*r*l}invert(){let t=this.elements,n=t[0],i=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],u=t[8],f=u*r-o*c,h=o*l-u*a,p=c*a-r*l,g=n*f+i*h+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/g;return t[0]=f*S,t[1]=(s*c-u*i)*S,t[2]=(o*i-s*r)*S,t[3]=h*S,t[4]=(u*n-s*l)*S,t[5]=(s*a-o*n)*S,t[6]=p*S,t[7]=(i*l-c*n)*S,t[8]=(r*n-i*a)*S,this}transpose(){let t,n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,i,s,a,r,o){let l=Math.cos(a),c=Math.sin(a);return this.set(i*l,i*c,-i*(l*r+c*o)+r+t,-s*c,s*l,-s*(-c*r+l*o)+o+n,0,0,1),this}scale(t,n){return this.premultiply(Pg.makeScale(t,n)),this}rotate(t){return this.premultiply(Pg.makeRotation(-t)),this}translate(t,n){return this.premultiply(Pg.makeTranslation(t,n)),this}makeTranslation(t,n){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,n,0,0,1),this}makeRotation(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){let n=this.elements,i=t.elements;for(let s=0;s<9;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<9;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Pg=new $t,V1=new $t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),H1=new $t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function TC(){let e={enabled:!0,workingColorSpace:Ar,spaces:{},convert:function(s,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===xe&&(s.r=Ys(s.r),s.g=Ys(s.g),s.b=Ys(s.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===xe&&(s.r=al(s.r),s.g=al(s.g),s.b=al(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ks?Wc:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,r){return s.copy(this.spaces[a].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,a){return ol("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),e.workingToColorSpace(s,a)},toWorkingColorSpace:function(s,a){return ol("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),e.colorSpaceToWorking(s,a)}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return e.define({[Ar]:{primaries:t,whitePoint:i,transfer:Wc,toXYZ:V1,fromXYZ:H1,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:bn},outputColorSpaceConfig:{drawingBufferColorSpace:bn}},[bn]:{primaries:t,whitePoint:i,transfer:xe,toXYZ:V1,fromXYZ:H1,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:bn}}}),e}var fe=TC();function Ys(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function al(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var Yo,Jf=class{static getDataURL(t,n="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Yo===void 0&&(Yo=Zc("canvas")),Yo.width=t.width,Yo.height=t.height;let s=Yo.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Yo}return i.toDataURL(n)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let n=Zc("canvas");n.width=t.width,n.height=t.height;let i=n.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=Ys(a[r]/255)*255;return i.putImageData(s,0,0),n}else if(t.data){let n=t.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(Ys(n[i]/255)*255):n[i]=Ys(n[i]);return{data:n,width:t.width,height:t.height}}else return Zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},EC=0,ll=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:EC++}),this.uuid=wl(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?t.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?t.set(n.displayHeight,n.displayWidth,0):n!==null?t.set(n.width,n.height,n.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(zg(s[r].image)):a.push(zg(s[r]))}else a=zg(s);i.url=a}return n||(t.images[this.uuid]=i),i}};function zg(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?Jf.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(Zt("Texture: Unable to serialize Texture."),{})}var AC=0,Bg=new N,Bn=class e extends Js{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,i=Li,s=Li,a=an,r=ys,o=Ii,l=jn,c=e.DEFAULT_ANISOTROPY,u=Ks){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:AC++}),this.uuid=wl(),this.name="",this.source=new ll(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $t,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Bg).x}get height(){return this.source.getSize(Bg).y}get depth(){return this.source.getSize(Bg).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let n in t){let i=t[n];if(i===void 0){Zt(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){Zt(`Texture.setValues(): property '${n}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==D_)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case gs:t.x=t.x-Math.floor(t.x);break;case Li:t.x=t.x<0?0:1;break;case Wf:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case gs:t.y=t.y-Math.floor(t.y);break;case Li:t.y=t.y<0?0:1;break;case Wf:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Bn.DEFAULT_IMAGE=null;Bn.DEFAULT_MAPPING=D_;Bn.DEFAULT_ANISOTROPY=1;var He=class e{constructor(t=0,n=0,i=0,s=1){e.prototype.isVector4=!0,this.x=t,this.y=n,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,n,i,s){return this.x=t,this.y=n,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this.w=t.w+n.w,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this.w+=t.w*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this.w=t.w-n.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let n=this.x,i=this.y,s=this.z,a=this.w,r=t.elements;return this.x=r[0]*n+r[4]*i+r[8]*s+r[12]*a,this.y=r[1]*n+r[5]*i+r[9]*s+r[13]*a,this.z=r[2]*n+r[6]*i+r[10]*s+r[14]*a,this.w=r[3]*n+r[7]*i+r[11]*s+r[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let n=Math.sqrt(1-t.w*t.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let n,i,s,a,l=t.elements,c=l[0],u=l[4],f=l[8],h=l[1],p=l[5],g=l[9],S=l[2],m=l[6],d=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-S)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+S)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let v=(c+1)/2,x=(p+1)/2,E=(d+1)/2,R=(u+h)/4,C=(f+S)/4,U=(g+m)/4;return v>x&&v>E?v<.01?(i=0,s=.707106781,a=.707106781):(i=Math.sqrt(v),s=R/i,a=C/i):x>E?x<.01?(i=.707106781,s=0,a=.707106781):(s=Math.sqrt(x),i=R/s,a=U/s):E<.01?(i=.707106781,s=.707106781,a=0):(a=Math.sqrt(E),i=C/a,s=U/a),this.set(i,s,a,n),this}let _=Math.sqrt((m-g)*(m-g)+(f-S)*(f-S)+(h-u)*(h-u));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(f-S)/_,this.z=(h-u)/_,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,n){return this.x=ae(this.x,t.x,n.x),this.y=ae(this.y,t.y,n.y),this.z=ae(this.z,t.z,n.z),this.w=ae(this.w,t.w,n.w),this}clampScalar(t,n){return this.x=ae(this.x,t,n),this.y=ae(this.y,t,n),this.z=ae(this.z,t,n),this.w=ae(this.w,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ae(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this.w+=(t.w-this.w)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this.w=t.w+(n.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this.w=t[n+3],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t[n+3]=this.w,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this.w=t.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Kf=class extends Js{constructor(t=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:an,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=n,this.depth=i.depth,this.scissor=new He(0,0,t,n),this.scissorTest=!1,this.viewport=new He(0,0,t,n);let s={width:t,height:n,depth:i.depth},a=new Bn(s);this.textures=[];let r=i.count;for(let o=0;o<r;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let n={minFilter:an,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(n.mapping=t.mapping),t.wrapS!==void 0&&(n.wrapS=t.wrapS),t.wrapT!==void 0&&(n.wrapT=t.wrapT),t.wrapR!==void 0&&(n.wrapR=t.wrapR),t.magFilter!==void 0&&(n.magFilter=t.magFilter),t.minFilter!==void 0&&(n.minFilter=t.minFilter),t.format!==void 0&&(n.format=t.format),t.type!==void 0&&(n.type=t.type),t.anisotropy!==void 0&&(n.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(n.colorSpace=t.colorSpace),t.flipY!==void 0&&(n.flipY=t.flipY),t.generateMipmaps!==void 0&&(n.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(n.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,n,i=1){if(this.width!==t||this.height!==n||this.depth!==i){this.width=t,this.height=n,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=t,this.textures[s].image.height=n,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,n),this.scissor.set(0,0,t,n)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++){this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;let s=Object.assign({},t.textures[n].image);this.textures[n].source=new ll(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},fi=class extends Kf{constructor(t=1,n=1,i={}){super(t,n,i),this.isWebGLRenderTarget=!0}},Jc=class extends Bn{constructor(t=null,n=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=mn,this.minFilter=mn,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Qf=class extends Bn{constructor(t=null,n=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=mn,this.minFilter=mn,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Pa=class{constructor(t=new N(1/0,1/0,1/0),n=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=n}set(t,n){return this.min.copy(t),this.max.copy(n),this}setFromArray(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n+=3)this.expandByPoint(Gi.fromArray(t,n));return this}setFromBufferAttribute(t){this.makeEmpty();for(let n=0,i=t.count;n<i;n++)this.expandByPoint(Gi.fromBufferAttribute(t,n));return this}setFromPoints(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n++)this.expandByPoint(t[n]);return this}setFromCenterAndSize(t,n){let i=Gi.copy(n).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,n=!1){return this.makeEmpty(),this.expandByObject(t,n)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,n=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let a=i.getAttribute("position");if(n===!0&&a!==void 0&&t.isInstancedMesh!==!0)for(let r=0,o=a.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,Gi):Gi.fromBufferAttribute(a,r),Gi.applyMatrix4(t.matrixWorld),this.expandByPoint(Gi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Mf.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Mf.copy(i.boundingBox)),Mf.applyMatrix4(t.matrixWorld),this.union(Mf)}let s=t.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],n);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,n){return n.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Gi),Gi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let n,i;return t.normal.x>0?(n=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(n=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(n+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(n+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(n+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(n+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),n<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Bc),bf.subVectors(this.max,Bc),Zo.subVectors(t.a,Bc),Jo.subVectors(t.b,Bc),Ko.subVectors(t.c,Bc),Ca.subVectors(Jo,Zo),Ra.subVectors(Ko,Jo),yr.subVectors(Zo,Ko);let n=[0,-Ca.z,Ca.y,0,-Ra.z,Ra.y,0,-yr.z,yr.y,Ca.z,0,-Ca.x,Ra.z,0,-Ra.x,yr.z,0,-yr.x,-Ca.y,Ca.x,0,-Ra.y,Ra.x,0,-yr.y,yr.x,0];return!Fg(n,Zo,Jo,Ko,bf)||(n=[1,0,0,0,1,0,0,0,1],!Fg(n,Zo,Jo,Ko,bf))?!1:(Tf.crossVectors(Ca,Ra),n=[Tf.x,Tf.y,Tf.z],Fg(n,Zo,Jo,Ko,bf))}clampPoint(t,n){return n.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Gi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Gi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Gs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Gs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Gs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Gs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Gs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Gs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Gs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Gs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Gs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Gs=[new N,new N,new N,new N,new N,new N,new N,new N],Gi=new N,Mf=new Pa,Zo=new N,Jo=new N,Ko=new N,Ca=new N,Ra=new N,yr=new N,Bc=new N,bf=new N,Tf=new N,xr=new N;function Fg(e,t,n,i,s){for(let a=0,r=e.length-3;a<=r;a+=3){xr.fromArray(e,a);let o=s.x*Math.abs(xr.x)+s.y*Math.abs(xr.y)+s.z*Math.abs(xr.z),l=t.dot(xr),c=n.dot(xr),u=i.dot(xr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var wC=new Pa,Fc=new N,Vg=new N,cl=class{constructor(t=new N,n=-1){this.isSphere=!0,this.center=t,this.radius=n}set(t,n){return this.center.copy(t),this.radius=n,this}setFromPoints(t,n){let i=this.center;n!==void 0?i.copy(n):wC.setFromPoints(t).getCenter(i);let s=0;for(let a=0,r=t.length;a<r;a++)s=Math.max(s,i.distanceToSquared(t[a]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let n=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=n*n}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,n){let i=this.center.distanceToSquared(t);return n.copy(t),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Fc.subVectors(t,this.center);let n=Fc.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),s=(i-this.radius)*.5;this.center.addScaledVector(Fc,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Vg.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Fc.copy(t.center).add(Vg)),this.expandByPoint(Fc.copy(t.center).sub(Vg))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ks=new N,Hg=new N,Ef=new N,Da=new N,Gg=new N,Af=new N,kg=new N,Kc=class{constructor(t=new N,n=new N(0,0,-1)){this.origin=t,this.direction=n}set(t,n){return this.origin.copy(t),this.direction.copy(n),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,n){return n.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ks)),this}closestPointToPoint(t,n){n.subVectors(t,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let n=ks.subVectors(t,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(t):(ks.copy(this.origin).addScaledVector(this.direction,n),ks.distanceToSquared(t))}distanceSqToSegment(t,n,i,s){Hg.copy(t).add(n).multiplyScalar(.5),Ef.copy(n).sub(t).normalize(),Da.copy(this.origin).sub(Hg);let a=t.distanceTo(n)*.5,r=-this.direction.dot(Ef),o=Da.dot(this.direction),l=-Da.dot(Ef),c=Da.lengthSq(),u=Math.abs(1-r*r),f,h,p,g;if(u>0)if(f=r*l-o,h=r*o-l,g=a*u,f>=0)if(h>=-g)if(h<=g){let S=1/u;f*=S,h*=S,p=f*(f+r*h+2*o)+h*(r*f+h+2*l)+c}else h=a,f=Math.max(0,-(r*h+o)),p=-f*f+h*(h+2*l)+c;else h=-a,f=Math.max(0,-(r*h+o)),p=-f*f+h*(h+2*l)+c;else h<=-g?(f=Math.max(0,-(-r*a+o)),h=f>0?-a:Math.min(Math.max(-a,-l),a),p=-f*f+h*(h+2*l)+c):h<=g?(f=0,h=Math.min(Math.max(-a,-l),a),p=h*(h+2*l)+c):(f=Math.max(0,-(r*a+o)),h=f>0?a:Math.min(Math.max(-a,-l),a),p=-f*f+h*(h+2*l)+c);else h=r>0?-a:a,f=Math.max(0,-(r*h+o)),p=-f*f+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Hg).addScaledVector(Ef,h),p}intersectSphere(t,n){ks.subVectors(t.center,this.origin);let i=ks.dot(this.direction),s=ks.dot(ks)-i*i,a=t.radius*t.radius;if(s>a)return null;let r=Math.sqrt(a-s),o=i-r,l=i+r;return l<0?null:o<0?this.at(l,n):this.at(o,n)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let n=t.normal.dot(this.direction);if(n===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/n;return i>=0?i:null}intersectPlane(t,n){let i=this.distanceToPlane(t);return i===null?null:this.at(i,n)}intersectsPlane(t){let n=t.distanceToPoint(this.origin);return n===0||t.normal.dot(this.direction)*n<0}intersectBox(t,n){let i,s,a,r,o,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(i=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(i=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),u>=0?(a=(t.min.y-h.y)*u,r=(t.max.y-h.y)*u):(a=(t.max.y-h.y)*u,r=(t.min.y-h.y)*u),i>r||a>s||((a>i||isNaN(i))&&(i=a),(r<s||isNaN(s))&&(s=r),f>=0?(o=(t.min.z-h.z)*f,l=(t.max.z-h.z)*f):(o=(t.max.z-h.z)*f,l=(t.min.z-h.z)*f),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,n)}intersectsBox(t){return this.intersectBox(t,ks)!==null}intersectTriangle(t,n,i,s,a){Gg.subVectors(n,t),Af.subVectors(i,t),kg.crossVectors(Gg,Af);let r=this.direction.dot(kg),o;if(r>0){if(s)return null;o=1}else if(r<0)o=-1,r=-r;else return null;Da.subVectors(this.origin,t);let l=o*this.direction.dot(Af.crossVectors(Da,Af));if(l<0)return null;let c=o*this.direction.dot(Gg.cross(Da));if(c<0||l+c>r)return null;let u=-o*Da.dot(kg);return u<0?null:this.at(u/r,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Oe=class e{constructor(t,n,i,s,a,r,o,l,c,u,f,h,p,g,S,m){e.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,i,s,a,r,o,l,c,u,f,h,p,g,S,m)}set(t,n,i,s,a,r,o,l,c,u,f,h,p,g,S,m){let d=this.elements;return d[0]=t,d[4]=n,d[8]=i,d[12]=s,d[1]=a,d[5]=r,d[9]=o,d[13]=l,d[2]=c,d[6]=u,d[10]=f,d[14]=h,d[3]=p,d[7]=g,d[11]=S,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(t){let n=this.elements,i=t.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(t){let n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,i){return this.determinant()===0?(t.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,n,i){return this.set(t.x,n.x,i.x,0,t.y,n.y,i.y,0,t.z,n.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinant()===0)return this.identity();let n=this.elements,i=t.elements,s=1/Qo.setFromMatrixColumn(t,0).length(),a=1/Qo.setFromMatrixColumn(t,1).length(),r=1/Qo.setFromMatrixColumn(t,2).length();return n[0]=i[0]*s,n[1]=i[1]*s,n[2]=i[2]*s,n[3]=0,n[4]=i[4]*a,n[5]=i[5]*a,n[6]=i[6]*a,n[7]=0,n[8]=i[8]*r,n[9]=i[9]*r,n[10]=i[10]*r,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){let n=this.elements,i=t.x,s=t.y,a=t.z,r=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(a),f=Math.sin(a);if(t.order==="XYZ"){let h=r*u,p=r*f,g=o*u,S=o*f;n[0]=l*u,n[4]=-l*f,n[8]=c,n[1]=p+g*c,n[5]=h-S*c,n[9]=-o*l,n[2]=S-h*c,n[6]=g+p*c,n[10]=r*l}else if(t.order==="YXZ"){let h=l*u,p=l*f,g=c*u,S=c*f;n[0]=h+S*o,n[4]=g*o-p,n[8]=r*c,n[1]=r*f,n[5]=r*u,n[9]=-o,n[2]=p*o-g,n[6]=S+h*o,n[10]=r*l}else if(t.order==="ZXY"){let h=l*u,p=l*f,g=c*u,S=c*f;n[0]=h-S*o,n[4]=-r*f,n[8]=g+p*o,n[1]=p+g*o,n[5]=r*u,n[9]=S-h*o,n[2]=-r*c,n[6]=o,n[10]=r*l}else if(t.order==="ZYX"){let h=r*u,p=r*f,g=o*u,S=o*f;n[0]=l*u,n[4]=g*c-p,n[8]=h*c+S,n[1]=l*f,n[5]=S*c+h,n[9]=p*c-g,n[2]=-c,n[6]=o*l,n[10]=r*l}else if(t.order==="YZX"){let h=r*l,p=r*c,g=o*l,S=o*c;n[0]=l*u,n[4]=S-h*f,n[8]=g*f+p,n[1]=f,n[5]=r*u,n[9]=-o*u,n[2]=-c*u,n[6]=p*f+g,n[10]=h-S*f}else if(t.order==="XZY"){let h=r*l,p=r*c,g=o*l,S=o*c;n[0]=l*u,n[4]=-f,n[8]=c*u,n[1]=h*f+S,n[5]=r*u,n[9]=p*f-g,n[2]=g*f-p,n[6]=o*u,n[10]=S*f+h}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose(CC,t,RC)}lookAt(t,n,i){let s=this.elements;return ui.subVectors(t,n),ui.lengthSq()===0&&(ui.z=1),ui.normalize(),Na.crossVectors(i,ui),Na.lengthSq()===0&&(Math.abs(i.z)===1?ui.x+=1e-4:ui.z+=1e-4,ui.normalize(),Na.crossVectors(i,ui)),Na.normalize(),wf.crossVectors(ui,Na),s[0]=Na.x,s[4]=wf.x,s[8]=ui.x,s[1]=Na.y,s[5]=wf.y,s[9]=ui.y,s[2]=Na.z,s[6]=wf.z,s[10]=ui.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,s=n.elements,a=this.elements,r=i[0],o=i[4],l=i[8],c=i[12],u=i[1],f=i[5],h=i[9],p=i[13],g=i[2],S=i[6],m=i[10],d=i[14],_=i[3],v=i[7],x=i[11],E=i[15],R=s[0],C=s[4],U=s[8],b=s[12],M=s[1],D=s[5],B=s[9],z=s[13],q=s[2],W=s[6],k=s[10],H=s[14],Q=s[3],gt=s[7],lt=s[11],mt=s[15];return a[0]=r*R+o*M+l*q+c*Q,a[4]=r*C+o*D+l*W+c*gt,a[8]=r*U+o*B+l*k+c*lt,a[12]=r*b+o*z+l*H+c*mt,a[1]=u*R+f*M+h*q+p*Q,a[5]=u*C+f*D+h*W+p*gt,a[9]=u*U+f*B+h*k+p*lt,a[13]=u*b+f*z+h*H+p*mt,a[2]=g*R+S*M+m*q+d*Q,a[6]=g*C+S*D+m*W+d*gt,a[10]=g*U+S*B+m*k+d*lt,a[14]=g*b+S*z+m*H+d*mt,a[3]=_*R+v*M+x*q+E*Q,a[7]=_*C+v*D+x*W+E*gt,a[11]=_*U+v*B+x*k+E*lt,a[15]=_*b+v*z+x*H+E*mt,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[4],s=t[8],a=t[12],r=t[1],o=t[5],l=t[9],c=t[13],u=t[2],f=t[6],h=t[10],p=t[14],g=t[3],S=t[7],m=t[11],d=t[15],_=l*p-c*h,v=o*p-c*f,x=o*h-l*f,E=r*p-c*u,R=r*h-l*u,C=r*f-o*u;return n*(S*_-m*v+d*x)-i*(g*_-m*E+d*R)+s*(g*v-S*E+d*C)-a*(g*x-S*R+m*C)}transpose(){let t=this.elements,n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=n,s[14]=i),this}invert(){let t=this.elements,n=t[0],i=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],u=t[8],f=t[9],h=t[10],p=t[11],g=t[12],S=t[13],m=t[14],d=t[15],_=f*m*c-S*h*c+S*l*p-o*m*p-f*l*d+o*h*d,v=g*h*c-u*m*c-g*l*p+r*m*p+u*l*d-r*h*d,x=u*S*c-g*f*c+g*o*p-r*S*p-u*o*d+r*f*d,E=g*f*l-u*S*l-g*o*h+r*S*h+u*o*m-r*f*m,R=n*_+i*v+s*x+a*E;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/R;return t[0]=_*C,t[1]=(S*h*a-f*m*a-S*s*p+i*m*p+f*s*d-i*h*d)*C,t[2]=(o*m*a-S*l*a+S*s*c-i*m*c-o*s*d+i*l*d)*C,t[3]=(f*l*a-o*h*a-f*s*c+i*h*c+o*s*p-i*l*p)*C,t[4]=v*C,t[5]=(u*m*a-g*h*a+g*s*p-n*m*p-u*s*d+n*h*d)*C,t[6]=(g*l*a-r*m*a-g*s*c+n*m*c+r*s*d-n*l*d)*C,t[7]=(r*h*a-u*l*a+u*s*c-n*h*c-r*s*p+n*l*p)*C,t[8]=x*C,t[9]=(g*f*a-u*S*a-g*i*p+n*S*p+u*i*d-n*f*d)*C,t[10]=(r*S*a-g*o*a+g*i*c-n*S*c-r*i*d+n*o*d)*C,t[11]=(u*o*a-r*f*a-u*i*c+n*f*c+r*i*p-n*o*p)*C,t[12]=E*C,t[13]=(u*S*s-g*f*s+g*i*h-n*S*h-u*i*m+n*f*m)*C,t[14]=(g*o*s-r*S*s-g*i*l+n*S*l+r*i*m-n*o*m)*C,t[15]=(r*f*s-u*o*s+u*i*l-n*f*l-r*i*h+n*o*h)*C,this}scale(t){let n=this.elements,i=t.x,s=t.y,a=t.z;return n[0]*=i,n[4]*=s,n[8]*=a,n[1]*=i,n[5]*=s,n[9]*=a,n[2]*=i,n[6]*=s,n[10]*=a,n[3]*=i,n[7]*=s,n[11]*=a,this}getMaxScaleOnAxis(){let t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,i,s))}makeTranslation(t,n,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(t){let n=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){let i=Math.cos(n),s=Math.sin(n),a=1-i,r=t.x,o=t.y,l=t.z,c=a*r,u=a*o;return this.set(c*r+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*r,0,c*l-s*o,u*l+s*r,a*l*l+i,0,0,0,0,1),this}makeScale(t,n,i){return this.set(t,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,n,i,s,a,r){return this.set(1,i,a,0,t,1,r,0,n,s,1,0,0,0,0,1),this}compose(t,n,i){let s=this.elements,a=n._x,r=n._y,o=n._z,l=n._w,c=a+a,u=r+r,f=o+o,h=a*c,p=a*u,g=a*f,S=r*u,m=r*f,d=o*f,_=l*c,v=l*u,x=l*f,E=i.x,R=i.y,C=i.z;return s[0]=(1-(S+d))*E,s[1]=(p+x)*E,s[2]=(g-v)*E,s[3]=0,s[4]=(p-x)*R,s[5]=(1-(h+d))*R,s[6]=(m+_)*R,s[7]=0,s[8]=(g+v)*C,s[9]=(m-_)*C,s[10]=(1-(h+S))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,n,i){let s=this.elements;if(t.x=s[12],t.y=s[13],t.z=s[14],this.determinant()===0)return i.set(1,1,1),n.identity(),this;let a=Qo.set(s[0],s[1],s[2]).length(),r=Qo.set(s[4],s[5],s[6]).length(),o=Qo.set(s[8],s[9],s[10]).length();this.determinant()<0&&(a=-a),ki.copy(this);let c=1/a,u=1/r,f=1/o;return ki.elements[0]*=c,ki.elements[1]*=c,ki.elements[2]*=c,ki.elements[4]*=u,ki.elements[5]*=u,ki.elements[6]*=u,ki.elements[8]*=f,ki.elements[9]*=f,ki.elements[10]*=f,n.setFromRotationMatrix(ki),i.x=a,i.y=r,i.z=o,this}makePerspective(t,n,i,s,a,r,o=qi,l=!1){let c=this.elements,u=2*a/(n-t),f=2*a/(i-s),h=(n+t)/(n-t),p=(i+s)/(i-s),g,S;if(l)g=a/(r-a),S=r*a/(r-a);else if(o===qi)g=-(r+a)/(r-a),S=-2*r*a/(r-a);else if(o===Yc)g=-r/(r-a),S=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,n,i,s,a,r,o=qi,l=!1){let c=this.elements,u=2/(n-t),f=2/(i-s),h=-(n+t)/(n-t),p=-(i+s)/(i-s),g,S;if(l)g=1/(r-a),S=r/(r-a);else if(o===qi)g=-2/(r-a),S=-(r+a)/(r-a);else if(o===Yc)g=-1/(r-a),S=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let n=this.elements,i=t.elements;for(let s=0;s<16;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<16;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t[n+9]=i[9],t[n+10]=i[10],t[n+11]=i[11],t[n+12]=i[12],t[n+13]=i[13],t[n+14]=i[14],t[n+15]=i[15],t}},Qo=new N,ki=new Oe,CC=new N(0,0,0),RC=new N(1,1,1),Na=new N,wf=new N,ui=new N,G1=new Oe,k1=new Qn,Wi=class e{constructor(t=0,n=0,i=0,s=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,i,s=this._order){return this._x=t,this._y=n,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,i=!0){let s=t.elements,a=s[0],r=s[4],o=s[8],l=s[1],c=s[5],u=s[9],f=s[2],h=s[6],p=s[10];switch(n){case"XYZ":this._y=Math.asin(ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ae(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,a),this._z=0);break;case"ZXY":this._x=Math.asin(ae(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-ae(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(ae(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,a)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ae(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-u,p),this._y=0);break;default:Zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,n,i){return G1.makeRotationFromQuaternion(t),this.setFromRotationMatrix(G1,n,i)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return k1.setFromEuler(this),this.setFromQuaternion(k1,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Wi.DEFAULT_ORDER="XYZ";var ul=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},DC=0,X1=new N,jo=new Qn,Xs=new Oe,Cf=new N,Vc=new N,NC=new N,UC=new Qn,q1=new N(1,0,0),W1=new N(0,1,0),Y1=new N(0,0,1),Z1={type:"added"},LC={type:"removed"},$o={type:"childadded",child:null},Xg={type:"childremoved",child:null},Fn=class e extends Js{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:DC++}),this.uuid=wl(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new N,n=new Wi,i=new Qn,s=new N(1,1,1);function a(){i.setFromEuler(n,!1)}function r(){n.setFromQuaternion(i,void 0,!1)}n._onChange(a),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Oe},normalMatrix:{value:new $t}}),this.matrix=new Oe,this.matrixWorld=new Oe,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ul,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return jo.setFromAxisAngle(t,n),this.quaternion.multiply(jo),this}rotateOnWorldAxis(t,n){return jo.setFromAxisAngle(t,n),this.quaternion.premultiply(jo),this}rotateX(t){return this.rotateOnAxis(q1,t)}rotateY(t){return this.rotateOnAxis(W1,t)}rotateZ(t){return this.rotateOnAxis(Y1,t)}translateOnAxis(t,n){return X1.copy(t).applyQuaternion(this.quaternion),this.position.add(X1.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis(q1,t)}translateY(t){return this.translateOnAxis(W1,t)}translateZ(t){return this.translateOnAxis(Y1,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Xs.copy(this.matrixWorld).invert())}lookAt(t,n,i){t.isVector3?Cf.copy(t):Cf.set(t,n,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Vc.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xs.lookAt(Vc,Cf,this.up):Xs.lookAt(Cf,Vc,this.up),this.quaternion.setFromRotationMatrix(Xs),s&&(Xs.extractRotation(s.matrixWorld),jo.setFromRotationMatrix(Xs),this.quaternion.premultiply(jo.invert()))}add(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return t===this?(qt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Z1),$o.child=t,this.dispatchEvent($o),$o.child=null):qt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(t);return n!==-1&&(t.parent=null,this.children.splice(n,1),t.dispatchEvent(LC),Xg.child=t,this.dispatchEvent(Xg),Xg.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Xs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Xs.multiply(t.parent.matrixWorld)),t.applyMatrix4(Xs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Z1),$o.child=t,this.dispatchEvent($o),$o.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let i=0,s=this.children.length;i<s;i++){let r=this.children[i].getObjectByProperty(t,n);if(r!==void 0)return r}}getObjectsByProperty(t,n,i=[]){this[t]===n&&i.push(this);let s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(t,n,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vc,t,NC),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vc,UC,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(t){t(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverseVisible(t)}traverseAncestors(t){let n=this.parent;n!==null&&(t(n),n.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].updateMatrixWorld(t)}updateWorldMatrix(t,n){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){let s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].updateWorldMatrix(!1,!0)}}toJSON(t){let n=t===void 0||typeof t=="string",i={};n&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];a(t.shapes,f)}else a(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(t.materials,this.material[l]));s.material=o}else s.material=a(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(a(t.animations,l))}}if(n){let o=r(t.geometries),l=r(t.materials),c=r(t.textures),u=r(t.images),f=r(t.shapes),h=r(t.skeletons),p=r(t.animations),g=r(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),h.length>0&&(i.skeletons=h),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function r(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Fn.DEFAULT_UP=new N(0,1,0);Fn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Fn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Xi=new N,qs=new N,qg=new N,Ws=new N,tl=new N,el=new N,J1=new N,Wg=new N,Yg=new N,Zg=new N,Jg=new He,Kg=new He,Qg=new He,Ia=class e{constructor(t=new N,n=new N,i=new N){this.a=t,this.b=n,this.c=i}static getNormal(t,n,i,s){s.subVectors(i,n),Xi.subVectors(t,n),s.cross(Xi);let a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(t,n,i,s,a){Xi.subVectors(s,n),qs.subVectors(i,n),qg.subVectors(t,n);let r=Xi.dot(Xi),o=Xi.dot(qs),l=Xi.dot(qg),c=qs.dot(qs),u=qs.dot(qg),f=r*c-o*o;if(f===0)return a.set(0,0,0),null;let h=1/f,p=(c*l-o*u)*h,g=(r*u-o*l)*h;return a.set(1-p-g,g,p)}static containsPoint(t,n,i,s){return this.getBarycoord(t,n,i,s,Ws)===null?!1:Ws.x>=0&&Ws.y>=0&&Ws.x+Ws.y<=1}static getInterpolation(t,n,i,s,a,r,o,l){return this.getBarycoord(t,n,i,s,Ws)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,Ws.x),l.addScaledVector(r,Ws.y),l.addScaledVector(o,Ws.z),l)}static getInterpolatedAttribute(t,n,i,s,a,r){return Jg.setScalar(0),Kg.setScalar(0),Qg.setScalar(0),Jg.fromBufferAttribute(t,n),Kg.fromBufferAttribute(t,i),Qg.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(Jg,a.x),r.addScaledVector(Kg,a.y),r.addScaledVector(Qg,a.z),r}static isFrontFacing(t,n,i,s){return Xi.subVectors(i,n),qs.subVectors(t,n),Xi.cross(qs).dot(s)<0}set(t,n,i){return this.a.copy(t),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(t,n,i,s){return this.a.copy(t[n]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,n,i,s){return this.a.fromBufferAttribute(t,n),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Xi.subVectors(this.c,this.b),qs.subVectors(this.a,this.b),Xi.cross(qs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,i,s,a){return e.getInterpolation(t,this.a,this.b,this.c,n,i,s,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,n){let i=this.a,s=this.b,a=this.c,r,o;tl.subVectors(s,i),el.subVectors(a,i),Wg.subVectors(t,i);let l=tl.dot(Wg),c=el.dot(Wg);if(l<=0&&c<=0)return n.copy(i);Yg.subVectors(t,s);let u=tl.dot(Yg),f=el.dot(Yg);if(u>=0&&f<=u)return n.copy(s);let h=l*f-u*c;if(h<=0&&l>=0&&u<=0)return r=l/(l-u),n.copy(i).addScaledVector(tl,r);Zg.subVectors(t,a);let p=tl.dot(Zg),g=el.dot(Zg);if(g>=0&&p<=g)return n.copy(a);let S=p*c-l*g;if(S<=0&&c>=0&&g<=0)return o=c/(c-g),n.copy(i).addScaledVector(el,o);let m=u*g-p*f;if(m<=0&&f-u>=0&&p-g>=0)return J1.subVectors(a,s),o=(f-u)/(f-u+(p-g)),n.copy(s).addScaledVector(J1,o);let d=1/(m+S+h);return r=S*d,o=h*d,n.copy(i).addScaledVector(tl,r).addScaledVector(el,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},kb={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ua={h:0,s:0,l:0},Rf={h:0,s:0,l:0};function jg(e,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var te=class{constructor(t,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,n,i)}set(t,n,i){if(n===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,n,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,n=bn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,fe.colorSpaceToWorking(this,n),this}setRGB(t,n,i,s=fe.workingColorSpace){return this.r=t,this.g=n,this.b=i,fe.colorSpaceToWorking(this,s),this}setHSL(t,n,i,s=fe.workingColorSpace){if(t=bC(t,1),n=ae(n,0,1),i=ae(i,0,1),n===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+n):i+n-i*n,r=2*i-a;this.r=jg(r,a,t+1/3),this.g=jg(r,a,t),this.b=jg(r,a,t-1/3)}return fe.colorSpaceToWorking(this,s),this}setStyle(t,n=bn){function i(a){a!==void 0&&parseFloat(a)<1&&Zt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let a,r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,n);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,n);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,n);break;default:Zt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,n);if(r===6)return this.setHex(parseInt(a,16),n);Zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,n);return this}setColorName(t,n=bn){let i=kb[t.toLowerCase()];return i!==void 0?this.setHex(i,n):Zt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ys(t.r),this.g=Ys(t.g),this.b=Ys(t.b),this}copyLinearToSRGB(t){return this.r=al(t.r),this.g=al(t.g),this.b=al(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=bn){return fe.workingToColorSpace(Rn.copy(this),t),Math.round(ae(Rn.r*255,0,255))*65536+Math.round(ae(Rn.g*255,0,255))*256+Math.round(ae(Rn.b*255,0,255))}getHexString(t=bn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,n=fe.workingColorSpace){fe.workingToColorSpace(Rn.copy(this),n);let i=Rn.r,s=Rn.g,a=Rn.b,r=Math.max(i,s,a),o=Math.min(i,s,a),l,c,u=(o+r)/2;if(o===r)l=0,c=0;else{let f=r-o;switch(c=u<=.5?f/(r+o):f/(2-r-o),r){case i:l=(s-a)/f+(s<a?6:0);break;case s:l=(a-i)/f+2;break;case a:l=(i-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,n=fe.workingColorSpace){return fe.workingToColorSpace(Rn.copy(this),n),t.r=Rn.r,t.g=Rn.g,t.b=Rn.b,t}getStyle(t=bn){fe.workingToColorSpace(Rn.copy(this),t);let n=Rn.r,i=Rn.g,s=Rn.b;return t!==bn?`color(${t} ${n.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,n,i){return this.getHSL(Ua),this.setHSL(Ua.h+t,Ua.s+n,Ua.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,n){return this.r=t.r+n.r,this.g=t.g+n.g,this.b=t.b+n.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,n){return this.r+=(t.r-this.r)*n,this.g+=(t.g-this.g)*n,this.b+=(t.b-this.b)*n,this}lerpColors(t,n,i){return this.r=t.r+(n.r-t.r)*i,this.g=t.g+(n.g-t.g)*i,this.b=t.b+(n.b-t.b)*i,this}lerpHSL(t,n){this.getHSL(Ua),t.getHSL(Rf);let i=Ig(Ua.h,Rf.h,n),s=Ig(Ua.s,Rf.s,n),a=Ig(Ua.l,Rf.l,n);return this.setHSL(i,s,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let n=this.r,i=this.g,s=this.b,a=t.elements;return this.r=a[0]*n+a[3]*i+a[6]*s,this.g=a[1]*n+a[4]*i+a[7]*s,this.b=a[2]*n+a[5]*i+a[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,n=0){return this.r=t[n],this.g=t[n+1],this.b=t[n+2],this}toArray(t=[],n=0){return t[n]=this.r,t[n+1]=this.g,t[n+2]=this.b,t}fromBufferAttribute(t,n){return this.r=t.getX(n),this.g=t.getY(n),this.b=t.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Rn=new te;te.NAMES=kb;var IC=0,za=class extends Js{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:IC++}),this.uuid=wl(),this.name="",this.type="Material",this.blending=Tr,this.side=Zs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xf,this.blendDst=qf,this.blendEquation=Oa,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new te(0,0,0),this.blendAlpha=0,this.depthFunc=Er,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=c_,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=br,this.stencilZFail=br,this.stencilZPass=br,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let n in t){let i=t[n];if(i===void 0){Zt(`Material: parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){Zt(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";n&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Tr&&(i.blending=this.blending),this.side!==Zs&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Xf&&(i.blendSrc=this.blendSrc),this.blendDst!==qf&&(i.blendDst=this.blendDst),this.blendEquation!==Oa&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Er&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==c_&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==br&&(i.stencilFail=this.stencilFail),this.stencilZFail!==br&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==br&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.allowOverride===!1&&(i.allowOverride=!1),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(a){let r=[];for(let o in a){let l=a[o];delete l.metadata,r.push(l)}return r}if(n){let a=s(t.textures),r=s(t.images);a.length>0&&(i.textures=a),r.length>0&&(i.images=r)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let n=t.clippingPlanes,i=null;if(n!==null){let s=n.length;i=new Array(s);for(let a=0;a!==s;++a)i[a]=n[a].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ba=class extends za{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wi,this.combine=b_,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var $e=new N,Df=new pt,OC=0,Tn=class{constructor(t,n,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:OC++}),this.name="",this.array=t,this.itemSize=n,this.count=t!==void 0?t.length/n:0,this.normalized=i,this.usage=u_,this.updateRanges=[],this.gpuType=Ji,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,n,i){t*=this.itemSize,i*=n.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[t+s]=n.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)Df.fromBufferAttribute(this,n),Df.applyMatrix3(t),this.setXY(n,Df.x,Df.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)$e.fromBufferAttribute(this,n),$e.applyMatrix3(t),this.setXYZ(n,$e.x,$e.y,$e.z);return this}applyMatrix4(t){for(let n=0,i=this.count;n<i;n++)$e.fromBufferAttribute(this,n),$e.applyMatrix4(t),this.setXYZ(n,$e.x,$e.y,$e.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)$e.fromBufferAttribute(this,n),$e.applyNormalMatrix(t),this.setXYZ(n,$e.x,$e.y,$e.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)$e.fromBufferAttribute(this,n),$e.transformDirection(t),this.setXYZ(n,$e.x,$e.y,$e.z);return this}set(t,n=0){return this.array.set(t,n),this}getComponent(t,n){let i=this.array[t*this.itemSize+n];return this.normalized&&(i=zc(i,this.array)),i}setComponent(t,n,i){return this.normalized&&(i=Kn(i,this.array)),this.array[t*this.itemSize+n]=i,this}getX(t){let n=this.array[t*this.itemSize];return this.normalized&&(n=zc(n,this.array)),n}setX(t,n){return this.normalized&&(n=Kn(n,this.array)),this.array[t*this.itemSize]=n,this}getY(t){let n=this.array[t*this.itemSize+1];return this.normalized&&(n=zc(n,this.array)),n}setY(t,n){return this.normalized&&(n=Kn(n,this.array)),this.array[t*this.itemSize+1]=n,this}getZ(t){let n=this.array[t*this.itemSize+2];return this.normalized&&(n=zc(n,this.array)),n}setZ(t,n){return this.normalized&&(n=Kn(n,this.array)),this.array[t*this.itemSize+2]=n,this}getW(t){let n=this.array[t*this.itemSize+3];return this.normalized&&(n=zc(n,this.array)),n}setW(t,n){return this.normalized&&(n=Kn(n,this.array)),this.array[t*this.itemSize+3]=n,this}setXY(t,n,i){return t*=this.itemSize,this.normalized&&(n=Kn(n,this.array),i=Kn(i,this.array)),this.array[t+0]=n,this.array[t+1]=i,this}setXYZ(t,n,i,s){return t*=this.itemSize,this.normalized&&(n=Kn(n,this.array),i=Kn(i,this.array),s=Kn(s,this.array)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,n,i,s,a){return t*=this.itemSize,this.normalized&&(n=Kn(n,this.array),i=Kn(i,this.array),s=Kn(s,this.array),a=Kn(a,this.array)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==u_&&(t.usage=this.usage),t}};var Qc=class extends Tn{constructor(t,n,i){super(new Uint16Array(t),n,i)}};var jc=class extends Tn{constructor(t,n,i){super(new Uint32Array(t),n,i)}};var tn=class extends Tn{constructor(t,n,i){super(new Float32Array(t),n,i)}},PC=0,Ni=new Oe,$g=new Fn,nl=new N,hi=new Pa,Hc=new Pa,pn=new N,Vn=class e extends Js{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:PC++}),this.uuid=wl(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(V_(t)?jc:Qc)(t,1):this.index=t,this}setIndirect(t,n=0){return this.indirect=t,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,n){return this.attributes[t]=n,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,n,i=0){this.groups.push({start:t,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,n){this.drawRange.start=t,this.drawRange.count=n}applyMatrix4(t){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(t),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let a=new $t().getNormalMatrix(t);i.applyNormalMatrix(a),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ni.makeRotationFromQuaternion(t),this.applyMatrix4(Ni),this}rotateX(t){return Ni.makeRotationX(t),this.applyMatrix4(Ni),this}rotateY(t){return Ni.makeRotationY(t),this.applyMatrix4(Ni),this}rotateZ(t){return Ni.makeRotationZ(t),this.applyMatrix4(Ni),this}translate(t,n,i){return Ni.makeTranslation(t,n,i),this.applyMatrix4(Ni),this}scale(t,n,i){return Ni.makeScale(t,n,i),this.applyMatrix4(Ni),this}lookAt(t){return $g.lookAt(t),$g.updateMatrix(),this.applyMatrix4($g.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(nl).negate(),this.translate(nl.x,nl.y,nl.z),this}setFromPoints(t){let n=this.getAttribute("position");if(n===void 0){let i=[];for(let s=0,a=t.length;s<a;s++){let r=t[s];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new tn(i,3))}else{let i=Math.min(t.length,n.count);for(let s=0;s<i;s++){let a=t[s];n.setXYZ(s,a.x,a.y,a.z||0)}t.length>n.count&&Zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pa);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){qt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),n)for(let i=0,s=n.length;i<s;i++){let a=n[i];hi.setFromBufferAttribute(a),this.morphTargetsRelative?(pn.addVectors(this.boundingBox.min,hi.min),this.boundingBox.expandByPoint(pn),pn.addVectors(this.boundingBox.max,hi.max),this.boundingBox.expandByPoint(pn)):(this.boundingBox.expandByPoint(hi.min),this.boundingBox.expandByPoint(hi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&qt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new cl);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){qt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let i=this.boundingSphere.center;if(hi.setFromBufferAttribute(t),n)for(let a=0,r=n.length;a<r;a++){let o=n[a];Hc.setFromBufferAttribute(o),this.morphTargetsRelative?(pn.addVectors(hi.min,Hc.min),hi.expandByPoint(pn),pn.addVectors(hi.max,Hc.max),hi.expandByPoint(pn)):(hi.expandByPoint(Hc.min),hi.expandByPoint(Hc.max))}hi.getCenter(i);let s=0;for(let a=0,r=t.count;a<r;a++)pn.fromBufferAttribute(t,a),s=Math.max(s,i.distanceToSquared(pn));if(n)for(let a=0,r=n.length;a<r;a++){let o=n[a],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)pn.fromBufferAttribute(o,c),l&&(nl.fromBufferAttribute(t,c),pn.add(nl)),s=Math.max(s,i.distanceToSquared(pn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&qt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,n=this.attributes;if(t===null||n.position===void 0||n.normal===void 0||n.uv===void 0){qt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=n.position,s=n.normal,a=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Tn(new Float32Array(4*i.count),4));let r=this.getAttribute("tangent"),o=[],l=[];for(let U=0;U<i.count;U++)o[U]=new N,l[U]=new N;let c=new N,u=new N,f=new N,h=new pt,p=new pt,g=new pt,S=new N,m=new N;function d(U,b,M){c.fromBufferAttribute(i,U),u.fromBufferAttribute(i,b),f.fromBufferAttribute(i,M),h.fromBufferAttribute(a,U),p.fromBufferAttribute(a,b),g.fromBufferAttribute(a,M),u.sub(c),f.sub(c),p.sub(h),g.sub(h);let D=1/(p.x*g.y-g.x*p.y);isFinite(D)&&(S.copy(u).multiplyScalar(g.y).addScaledVector(f,-p.y).multiplyScalar(D),m.copy(f).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(D),o[U].add(S),o[b].add(S),o[M].add(S),l[U].add(m),l[b].add(m),l[M].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let U=0,b=_.length;U<b;++U){let M=_[U],D=M.start,B=M.count;for(let z=D,q=D+B;z<q;z+=3)d(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let v=new N,x=new N,E=new N,R=new N;function C(U){E.fromBufferAttribute(s,U),R.copy(E);let b=o[U];v.copy(b),v.sub(E.multiplyScalar(E.dot(b))).normalize(),x.crossVectors(R,b);let D=x.dot(l[U])<0?-1:1;r.setXYZW(U,v.x,v.y,v.z,D)}for(let U=0,b=_.length;U<b;++U){let M=_[U],D=M.start,B=M.count;for(let z=D,q=D+B;z<q;z+=3)C(t.getX(z+0)),C(t.getX(z+1)),C(t.getX(z+2))}}computeVertexNormals(){let t=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Tn(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let h=0,p=i.count;h<p;h++)i.setXYZ(h,0,0,0);let s=new N,a=new N,r=new N,o=new N,l=new N,c=new N,u=new N,f=new N;if(t)for(let h=0,p=t.count;h<p;h+=3){let g=t.getX(h+0),S=t.getX(h+1),m=t.getX(h+2);s.fromBufferAttribute(n,g),a.fromBufferAttribute(n,S),r.fromBufferAttribute(n,m),u.subVectors(r,a),f.subVectors(s,a),u.cross(f),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,S),c.fromBufferAttribute(i,m),o.add(u),l.add(u),c.add(u),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(S,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,p=n.count;h<p;h+=3)s.fromBufferAttribute(n,h+0),a.fromBufferAttribute(n,h+1),r.fromBufferAttribute(n,h+2),u.subVectors(r,a),f.subVectors(s,a),u.cross(f),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let n=0,i=t.count;n<i;n++)pn.fromBufferAttribute(t,n),pn.normalize(),t.setXYZ(n,pn.x,pn.y,pn.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,f=o.normalized,h=new c.constructor(l.length*u),p=0,g=0;for(let S=0,m=l.length;S<m;S++){o.isInterleavedBufferAttribute?p=l[S]*o.data.stride+o.offset:p=l[S]*u;for(let d=0;d<u;d++)h[g++]=c[p++]}return new Tn(h,u,f)}if(this.index===null)return Zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new e,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);n.setAttribute(o,c)}let a=this.morphAttributes;for(let o in a){let l=[],c=a[o];for(let u=0,f=c.length;u<f;u++){let h=c[u],p=t(h,i);l.push(p)}n.morphAttributes[o]=l}n.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,l=r.length;o<l;o++){let c=r[o];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let n=this.index;n!==null&&(t.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},a=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){let p=c[f];u.push(p.toJSON(t.data))}u.length>0&&(s[l]=u,a=!0)}a&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(n))}let a=t.morphAttributes;for(let c in a){let u=[],f=a[c];for(let h=0,p=f.length;h<p;h++)u.push(f[h].clone(n));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let r=t.groups;for(let c=0,u=r.length;c<u;c++){let f=r[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},K1=new Oe,Sr=new Kc,Nf=new cl,Q1=new N,Uf=new N,Lf=new N,If=new N,t_=new N,Of=new N,j1=new N,Pf=new N,qe=class extends Fn{constructor(t=new Vn,n=new Ba){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){let o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(t,n){let i=this.geometry,s=i.attributes.position,a=i.morphAttributes.position,r=i.morphTargetsRelative;n.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(a&&o){Of.set(0,0,0);for(let l=0,c=a.length;l<c;l++){let u=o[l],f=a[l];u!==0&&(t_.fromBufferAttribute(f,t),r?Of.addScaledVector(t_,u):Of.addScaledVector(t_.sub(n),u))}n.add(Of)}return n}raycast(t,n){let i=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Nf.copy(i.boundingSphere),Nf.applyMatrix4(a),Sr.copy(t.ray).recast(t.near),!(Nf.containsPoint(Sr.origin)===!1&&(Sr.intersectSphere(Nf,Q1)===null||Sr.origin.distanceToSquared(Q1)>(t.far-t.near)**2))&&(K1.copy(a).invert(),Sr.copy(t.ray).applyMatrix4(K1),!(i.boundingBox!==null&&Sr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,n,Sr)))}_computeIntersections(t,n,i){let s,a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,u=a.attributes.uv1,f=a.attributes.normal,h=a.groups,p=a.drawRange;if(o!==null)if(Array.isArray(r))for(let g=0,S=h.length;g<S;g++){let m=h[g],d=r[m.materialIndex],_=Math.max(m.start,p.start),v=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let x=_,E=v;x<E;x+=3){let R=o.getX(x),C=o.getX(x+1),U=o.getX(x+2);s=zf(this,d,t,i,c,u,f,R,C,U),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,n.push(s))}}else{let g=Math.max(0,p.start),S=Math.min(o.count,p.start+p.count);for(let m=g,d=S;m<d;m+=3){let _=o.getX(m),v=o.getX(m+1),x=o.getX(m+2);s=zf(this,r,t,i,c,u,f,_,v,x),s&&(s.faceIndex=Math.floor(m/3),n.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,S=h.length;g<S;g++){let m=h[g],d=r[m.materialIndex],_=Math.max(m.start,p.start),v=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let x=_,E=v;x<E;x+=3){let R=x,C=x+1,U=x+2;s=zf(this,d,t,i,c,u,f,R,C,U),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,n.push(s))}}else{let g=Math.max(0,p.start),S=Math.min(l.count,p.start+p.count);for(let m=g,d=S;m<d;m+=3){let _=m,v=m+1,x=m+2;s=zf(this,r,t,i,c,u,f,_,v,x),s&&(s.faceIndex=Math.floor(m/3),n.push(s))}}}};function zC(e,t,n,i,s,a,r,o){let l;if(t.side===Hn?l=i.intersectTriangle(r,a,s,!0,o):l=i.intersectTriangle(s,a,r,t.side===Zs,o),l===null)return null;Pf.copy(o),Pf.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(Pf);return c<n.near||c>n.far?null:{distance:c,point:Pf.clone(),object:e}}function zf(e,t,n,i,s,a,r,o,l,c){e.getVertexPosition(o,Uf),e.getVertexPosition(l,Lf),e.getVertexPosition(c,If);let u=zC(e,t,n,i,Uf,Lf,If,j1);if(u){let f=new N;Ia.getBarycoord(j1,Uf,Lf,If,f),s&&(u.uv=Ia.getInterpolatedAttribute(s,o,l,c,f,new pt)),a&&(u.uv1=Ia.getInterpolatedAttribute(a,o,l,c,f,new pt)),r&&(u.normal=Ia.getInterpolatedAttribute(r,o,l,c,f,new N),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new N,materialIndex:0};Ia.getNormal(Uf,Lf,If,h.normal),u.face=h,u.barycoord=f}return u}var hl=class e extends Vn{constructor(t=1,n=1,i=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:n,depth:i,widthSegments:s,heightSegments:a,depthSegments:r};let o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);let l=[],c=[],u=[],f=[],h=0,p=0;g("z","y","x",-1,-1,i,n,t,r,a,0),g("z","y","x",1,-1,i,n,-t,r,a,1),g("x","z","y",1,1,t,i,n,s,r,2),g("x","z","y",1,-1,t,i,-n,s,r,3),g("x","y","z",1,-1,t,n,i,s,a,4),g("x","y","z",-1,-1,t,n,-i,s,a,5),this.setIndex(l),this.setAttribute("position",new tn(c,3)),this.setAttribute("normal",new tn(u,3)),this.setAttribute("uv",new tn(f,2));function g(S,m,d,_,v,x,E,R,C,U,b){let M=x/C,D=E/U,B=x/2,z=E/2,q=R/2,W=C+1,k=U+1,H=0,Q=0,gt=new N;for(let lt=0;lt<k;lt++){let mt=lt*D-z;for(let Ot=0;Ot<W;Ot++){let Xt=Ot*M-B;gt[S]=Xt*_,gt[m]=mt*v,gt[d]=q,c.push(gt.x,gt.y,gt.z),gt[S]=0,gt[m]=0,gt[d]=R>0?1:-1,u.push(gt.x,gt.y,gt.z),f.push(Ot/C),f.push(1-lt/U),H+=1}}for(let lt=0;lt<U;lt++)for(let mt=0;mt<C;mt++){let Ot=h+mt+W*lt,Xt=h+mt+W*(lt+1),me=h+(mt+1)+W*(lt+1),de=h+(mt+1)+W*lt;l.push(Ot,Xt,de),l.push(Xt,me,de),Q+=6}o.addGroup(p,Q,b),p+=Q,h+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ir(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(Zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null):t[n][i]=s.clone():Array.isArray(s)?t[n][i]=s.slice():t[n][i]=s}}return t}function Nn(e){let t={};for(let n=0;n<e.length;n++){let i=Ir(e[n]);for(let s in i)t[s]=i[s]}return t}function BC(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function G_(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:fe.workingColorSpace}var Xb={clone:Ir,merge:Nn},FC=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,VC=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,di=class extends za{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=FC,this.fragmentShader=VC,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ir(t.uniforms),this.uniformsGroups=BC(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let n=super.toJSON(t);n.glslVersion=this.glslVersion,n.uniforms={};for(let s in this.uniforms){let r=this.uniforms[s].value;r&&r.isTexture?n.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?n.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?n.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?n.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?n.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?n.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?n.uniforms[s]={type:"m4",value:r.toArray()}:n.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}},$c=class extends Fn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Oe,this.projectionMatrix=new Oe,this.projectionMatrixInverse=new Oe,this.coordinateSystem=qi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,n){return super.copy(t,n),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,n){super.updateWorldMatrix(t,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},La=new N,$1=new pt,tb=new pt,Dn=class extends $c{constructor(t=50,n=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let n=.5*this.getFilmHeight()/t;this.fov=Zf*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Lg*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Zf*2*Math.atan(Math.tan(Lg*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,n,i){La.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(La.x,La.y).multiplyScalar(-t/La.z),La.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(La.x,La.y).multiplyScalar(-t/La.z)}getViewSize(t,n){return this.getViewBounds(t,$1,tb),n.subVectors(tb,$1)}setViewOffset(t,n,i,s,a,r){this.aspect=t/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,n=t*Math.tan(Lg*.5*this.fov)/this.zoom,i=2*n,s=this.aspect*i,a=-.5*s,r=this.view;if(this.view!==null&&this.view.enabled){let l=r.fullWidth,c=r.fullHeight;a+=r.offsetX*s/l,n-=r.offsetY*i/c,s*=r.width/l,i*=r.height/c}let o=this.filmOffset;o!==0&&(a+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,n,n-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}},il=-90,sl=1,jf=class extends Fn{constructor(t,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Dn(il,sl,t,n);s.layers=this.layers,this.add(s);let a=new Dn(il,sl,t,n);a.layers=this.layers,this.add(a);let r=new Dn(il,sl,t,n);r.layers=this.layers,this.add(r);let o=new Dn(il,sl,t,n);o.layers=this.layers,this.add(o);let l=new Dn(il,sl,t,n);l.layers=this.layers,this.add(l);let c=new Dn(il,sl,t,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,n=this.children.concat(),[i,s,a,r,o,l]=n;for(let c of n)this.remove(c);if(t===qi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Yc)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of n)this.add(c),c.updateMatrixWorld()}update(t,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[a,r,o,l,c,u]=this.children,f=t.getRenderTarget(),h=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let S=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(n,a),t.setRenderTarget(i,1,s),t.render(n,r),t.setRenderTarget(i,2,s),t.render(n,o),t.setRenderTarget(i,3,s),t.render(n,l),t.setRenderTarget(i,4,s),t.render(n,c),i.texture.generateMipmaps=S,t.setRenderTarget(i,5,s),t.render(n,u),t.setRenderTarget(f,h,p),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},tu=class extends Bn{constructor(t=[],n=Xa,i,s,a,r,o,l,c,u){super(t,n,i,s,a,r,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},eu=class extends fi{constructor(t=1,n={}){super(t,t,n),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new tu(s),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new hl(5,5,5),a=new di({name:"CubemapFromEquirect",uniforms:Ir(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Hn,blending:vs});a.uniforms.tEquirect.value=n;let r=new qe(s,a),o=n.minFilter;return n.minFilter===ys&&(n.minFilter=an),new jf(1,10,this).update(t,r),n.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,n=!0,i=!0,s=!0){let a=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(n,i,s);t.setRenderTarget(a)}},ps=class extends Fn{constructor(){super(),this.isGroup=!0,this.type="Group"}},HC={type:"move"},fl=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ps,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ps,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ps,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let n=this._hand;if(n)for(let i of t.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,n,i){let s=null,a=null,r=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&n.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(let S of t.hand.values()){let m=n.getJointPose(S,i),d=this._getHandJoint(c,S);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),p=.02,g=.005;c.inputState.pinching&&h>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(a=n.getPose(t.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=n.getPose(t.targetRaySpace,i),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(HC)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,n){if(t.joints[n.jointName]===void 0){let i=new ps;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[n.jointName]=i,t.add(i)}return t.joints[n.jointName]}};var dl=class extends Fn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wi,this.environmentIntensity=1,this.environmentRotation=new Wi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,n){return super.copy(t,n),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let n=super.toJSON(t);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}};var pl=class extends Bn{constructor(t=null,n=1,i=1,s,a,r,o,l,c=mn,u=mn,f,h){super(null,r,o,l,c,u,s,a,f,h),this.isDataTexture=!0,this.image={data:t,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var e_=new N,GC=new N,kC=new $t,Ui=class{constructor(t=new N(1,0,0),n=0){this.isPlane=!0,this.normal=t,this.constant=n}set(t,n){return this.normal.copy(t),this.constant=n,this}setComponents(t,n,i,s){return this.normal.set(t,n,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,n){return this.normal.copy(t),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(t,n,i){let s=e_.subVectors(i,n).cross(GC.subVectors(t,n)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,n){return n.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,n){let i=t.delta(e_),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?n.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/s;return a<0||a>1?null:n.copy(t.start).addScaledVector(i,a)}intersectsLine(t){let n=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return n<0&&i>0||i<0&&n>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,n){let i=n||kC.getNormalMatrix(t),s=this.coplanarPoint(e_).applyMatrix4(t),a=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Mr=new cl,XC=new pt(.5,.5),Bf=new N,ml=class{constructor(t=new Ui,n=new Ui,i=new Ui,s=new Ui,a=new Ui,r=new Ui){this.planes=[t,n,i,s,a,r]}set(t,n,i,s,a,r){let o=this.planes;return o[0].copy(t),o[1].copy(n),o[2].copy(i),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(t){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,n=qi,i=!1){let s=this.planes,a=t.elements,r=a[0],o=a[1],l=a[2],c=a[3],u=a[4],f=a[5],h=a[6],p=a[7],g=a[8],S=a[9],m=a[10],d=a[11],_=a[12],v=a[13],x=a[14],E=a[15];if(s[0].setComponents(c-r,p-u,d-g,E-_).normalize(),s[1].setComponents(c+r,p+u,d+g,E+_).normalize(),s[2].setComponents(c+o,p+f,d+S,E+v).normalize(),s[3].setComponents(c-o,p-f,d-S,E-v).normalize(),i)s[4].setComponents(l,h,m,x).normalize(),s[5].setComponents(c-l,p-h,d-m,E-x).normalize();else if(s[4].setComponents(c-l,p-h,d-m,E-x).normalize(),n===qi)s[5].setComponents(c+l,p+h,d+m,E+x).normalize();else if(n===Yc)s[5].setComponents(l,h,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Mr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let n=t.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Mr.copy(n.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Mr)}intersectsSprite(t){Mr.center.set(0,0,0);let n=XC.distanceTo(t.center);return Mr.radius=.7071067811865476+n,Mr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Mr)}intersectsSphere(t){let n=this.planes,i=t.center,s=-t.radius;for(let a=0;a<6;a++)if(n[a].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let n=this.planes;for(let i=0;i<6;i++){let s=n[i];if(Bf.x=s.normal.x>0?t.max.x:t.min.x,Bf.y=s.normal.y>0?t.max.y:t.min.y,Bf.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Bf)<0)return!1}return!0}containsPoint(t){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var wr=class extends Bn{constructor(t,n,i,s,a,r,o,l,c){super(t,n,i,s,a,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Fa=class extends Bn{constructor(t,n,i=Zi,s,a,r,o=mn,l=mn,c,u=_s,f=1){if(u!==_s&&u!==qa)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:n,depth:f};super(h,s,a,r,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ll(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let n=super.toJSON(t);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}},$f=class extends Fa{constructor(t,n=Zi,i=Xa,s,a,r=mn,o=mn,l,c=_s){let u={width:t,height:t,depth:1},f=[u,u,u,u,u,u];super(t,t,n,i,s,a,r,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},nu=class extends Bn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var pi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Zt("Curve: .getPoint() not implemented.")}getPointAt(t,n){let i=this.getUtoTmapping(t);return this.getPoint(i,n)}getPoints(t=5){let n=[];for(let i=0;i<=t;i++)n.push(this.getPoint(i/t));return n}getSpacedPoints(t=5){let n=[];for(let i=0;i<=t;i++)n.push(this.getPointAt(i/t));return n}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let n=[],i,s=this.getPoint(0),a=0;n.push(0);for(let r=1;r<=t;r++)i=this.getPoint(r/t),a+=i.distanceTo(s),n.push(a),s=i;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,n=null){let i=this.getLengths(),s=0,a=i.length,r;n?r=n:r=t*i[a-1];let o=0,l=a-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-r,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===r)return s/(a-1);let u=i[s],h=i[s+1]-u,p=(r-u)/h;return(s+p)/(a-1)}getTangent(t,n){let s=t-1e-4,a=t+1e-4;s<0&&(s=0),a>1&&(a=1);let r=this.getPoint(s),o=this.getPoint(a),l=n||(r.isVector2?new pt:new N);return l.copy(o).sub(r).normalize(),l}getTangentAt(t,n){let i=this.getUtoTmapping(t);return this.getTangent(i,n)}computeFrenetFrames(t,n=!1){let i=new N,s=[],a=[],r=[],o=new N,l=new Oe;for(let p=0;p<=t;p++){let g=p/t;s[p]=this.getTangentAt(g,new N)}a[0]=new N,r[0]=new N;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),h<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),a[0].crossVectors(s[0],o),r[0].crossVectors(s[0],a[0]);for(let p=1;p<=t;p++){if(a[p]=a[p-1].clone(),r[p]=r[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(ae(s[p-1].dot(s[p]),-1,1));a[p].applyMatrix4(l.makeRotationAxis(o,g))}r[p].crossVectors(s[p],a[p])}if(n===!0){let p=Math.acos(ae(a[0].dot(a[t]),-1,1));p/=t,s[0].dot(o.crossVectors(a[0],a[t]))>0&&(p=-p);for(let g=1;g<=t;g++)a[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),r[g].crossVectors(s[g],a[g])}return{tangents:s,normals:a,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},gl=class extends pi{constructor(t=0,n=0,i=1,s=1,a=0,r=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=n,this.xRadius=i,this.yRadius=s,this.aStartAngle=a,this.aEndAngle=r,this.aClockwise=o,this.aRotation=l}getPoint(t,n=new pt){let i=n,s=Math.PI*2,a=this.aEndAngle-this.aStartAngle,r=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=s;for(;a>s;)a-=s;a<Number.EPSILON&&(r?a=0:a=s),this.aClockwise===!0&&!r&&(a===s?a=-s:a=a-s);let o=this.aStartAngle+t*a,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=l-this.aX,p=c-this.aY;l=h*u-p*f+this.aX,c=h*f+p*u+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},td=class extends gl{constructor(t,n,i,s,a,r){super(t,n,i,i,s,a,r),this.isArcCurve=!0,this.type="ArcCurve"}};function k_(){let e=0,t=0,n=0,i=0;function s(a,r,o,l){e=a,t=o,n=-3*a+3*r-2*o-l,i=2*a-2*r+o+l}return{initCatmullRom:function(a,r,o,l,c){s(r,o,c*(o-a),c*(l-r))},initNonuniformCatmullRom:function(a,r,o,l,c,u,f){let h=(r-a)/c-(o-a)/(c+u)+(o-r)/u,p=(o-r)/u-(l-r)/(u+f)+(l-o)/f;h*=u,p*=u,s(r,o,h,p)},calc:function(a){let r=a*a,o=r*a;return e+t*a+n*r+i*o}}}var Ff=new N,n_=new k_,i_=new k_,s_=new k_,_l=class extends pi{constructor(t=[],n=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=n,this.curveType=i,this.tension=s}getPoint(t,n=new N){let i=n,s=this.points,a=s.length,r=(a-(this.closed?0:1))*t,o=Math.floor(r),l=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/a)+1)*a:l===0&&o===a-1&&(o=a-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%a]:(Ff.subVectors(s[0],s[1]).add(s[0]),c=Ff);let f=s[o%a],h=s[(o+1)%a];if(this.closed||o+2<a?u=s[(o+2)%a]:(Ff.subVectors(s[a-1],s[a-2]).add(s[a-1]),u=Ff),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(f),p),S=Math.pow(f.distanceToSquared(h),p),m=Math.pow(h.distanceToSquared(u),p);S<1e-4&&(S=1),g<1e-4&&(g=S),m<1e-4&&(m=S),n_.initNonuniformCatmullRom(c.x,f.x,h.x,u.x,g,S,m),i_.initNonuniformCatmullRom(c.y,f.y,h.y,u.y,g,S,m),s_.initNonuniformCatmullRom(c.z,f.z,h.z,u.z,g,S,m)}else this.curveType==="catmullrom"&&(n_.initCatmullRom(c.x,f.x,h.x,u.x,this.tension),i_.initCatmullRom(c.y,f.y,h.y,u.y,this.tension),s_.initCatmullRom(c.z,f.z,h.z,u.z,this.tension));return i.set(n_.calc(l),i_.calc(l),s_.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let s=t.points[n];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let n=0,i=this.points.length;n<i;n++){let s=this.points[n];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let s=t.points[n];this.points.push(new N().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function eb(e,t,n,i,s){let a=(i-t)*.5,r=(s-n)*.5,o=e*e,l=e*o;return(2*n-2*i+a+r)*l+(-3*n+3*i-2*a-r)*o+a*e+n}function qC(e,t){let n=1-e;return n*n*t}function WC(e,t){return 2*(1-e)*e*t}function YC(e,t){return e*e*t}function kc(e,t,n,i){return qC(e,t)+WC(e,n)+YC(e,i)}function ZC(e,t){let n=1-e;return n*n*n*t}function JC(e,t){let n=1-e;return 3*n*n*e*t}function KC(e,t){return 3*(1-e)*e*e*t}function QC(e,t){return e*e*e*t}function Xc(e,t,n,i,s){return ZC(e,t)+JC(e,n)+KC(e,i)+QC(e,s)}var iu=class extends pi{constructor(t=new pt,n=new pt,i=new pt,s=new pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=n,this.v2=i,this.v3=s}getPoint(t,n=new pt){let i=n,s=this.v0,a=this.v1,r=this.v2,o=this.v3;return i.set(Xc(t,s.x,a.x,r.x,o.x),Xc(t,s.y,a.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ed=class extends pi{constructor(t=new N,n=new N,i=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=n,this.v2=i,this.v3=s}getPoint(t,n=new N){let i=n,s=this.v0,a=this.v1,r=this.v2,o=this.v3;return i.set(Xc(t,s.x,a.x,r.x,o.x),Xc(t,s.y,a.y,r.y,o.y),Xc(t,s.z,a.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},su=class extends pi{constructor(t=new pt,n=new pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=n}getPoint(t,n=new pt){let i=n;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,n){return this.getPoint(t,n)}getTangent(t,n=new pt){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,n){return this.getTangent(t,n)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},nd=class extends pi{constructor(t=new N,n=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=n}getPoint(t,n=new N){let i=n;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,n){return this.getPoint(t,n)}getTangent(t,n=new N){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,n){return this.getTangent(t,n)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},au=class extends pi{constructor(t=new pt,n=new pt,i=new pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=n,this.v2=i}getPoint(t,n=new pt){let i=n,s=this.v0,a=this.v1,r=this.v2;return i.set(kc(t,s.x,a.x,r.x),kc(t,s.y,a.y,r.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},id=class extends pi{constructor(t=new N,n=new N,i=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=n,this.v2=i}getPoint(t,n=new N){let i=n,s=this.v0,a=this.v1,r=this.v2;return i.set(kc(t,s.x,a.x,r.x),kc(t,s.y,a.y,r.y),kc(t,s.z,a.z,r.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ru=class extends pi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,n=new pt){let i=n,s=this.points,a=(s.length-1)*t,r=Math.floor(a),o=a-r,l=s[r===0?r:r-1],c=s[r],u=s[r>s.length-2?s.length-1:r+1],f=s[r>s.length-3?s.length-1:r+2];return i.set(eb(o,l.x,c.x,u.x,f.x),eb(o,l.y,c.y,u.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let s=t.points[n];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let n=0,i=this.points.length;n<i;n++){let s=this.points[n];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let s=t.points[n];this.points.push(new pt().fromArray(s))}return this}},h_=Object.freeze({__proto__:null,ArcCurve:td,CatmullRomCurve3:_l,CubicBezierCurve:iu,CubicBezierCurve3:ed,EllipseCurve:gl,LineCurve:su,LineCurve3:nd,QuadraticBezierCurve:au,QuadraticBezierCurve3:id,SplineCurve:ru}),sd=class extends pi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),n=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(n)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new h_[i](n,t))}return this}getPoint(t,n){let i=t*this.getLength(),s=this.getCurveLengths(),a=0;for(;a<s.length;){if(s[a]>=i){let r=s[a]-i,o=this.curves[a],l=o.getLength(),c=l===0?0:1-r/l;return o.getPointAt(c,n)}a++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],n=0;for(let i=0,s=this.curves.length;i<s;i++)n+=this.curves[i].getLength(),t.push(n);return this.cacheLengths=t,t}getSpacedPoints(t=40){let n=[];for(let i=0;i<=t;i++)n.push(this.getPoint(i/t));return this.autoClose&&n.push(n[0]),n}getPoints(t=12){let n=[],i;for(let s=0,a=this.curves;s<a.length;s++){let r=a[s],o=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,l=r.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(n.push(u),i=u)}}return this.autoClose&&n.length>1&&!n[n.length-1].equals(n[0])&&n.push(n[0]),n}copy(t){super.copy(t),this.curves=[];for(let n=0,i=t.curves.length;n<i;n++){let s=t.curves[n];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let n=0,i=this.curves.length;n<i;n++){let s=this.curves[n];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let n=0,i=t.curves.length;n<i;n++){let s=t.curves[n];this.curves.push(new h_[s.type]().fromJSON(s))}return this}},Cr=class extends sd{constructor(t){super(),this.type="Path",this.currentPoint=new pt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let n=1,i=t.length;n<i;n++)this.lineTo(t[n].x,t[n].y);return this}moveTo(t,n){return this.currentPoint.set(t,n),this}lineTo(t,n){let i=new su(this.currentPoint.clone(),new pt(t,n));return this.curves.push(i),this.currentPoint.set(t,n),this}quadraticCurveTo(t,n,i,s){let a=new au(this.currentPoint.clone(),new pt(t,n),new pt(i,s));return this.curves.push(a),this.currentPoint.set(i,s),this}bezierCurveTo(t,n,i,s,a,r){let o=new iu(this.currentPoint.clone(),new pt(t,n),new pt(i,s),new pt(a,r));return this.curves.push(o),this.currentPoint.set(a,r),this}splineThru(t){let n=[this.currentPoint.clone()].concat(t),i=new ru(n);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,n,i,s,a,r){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,n+l,i,s,a,r),this}absarc(t,n,i,s,a,r){return this.absellipse(t,n,i,i,s,a,r),this}ellipse(t,n,i,s,a,r,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,n+u,i,s,a,r,o,l),this}absellipse(t,n,i,s,a,r,o,l){let c=new gl(t,n,i,s,a,r,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Va=class extends Cr{constructor(t){super(t),this.uuid=wl(),this.type="Shape",this.holes=[]}getPointsHoles(t){let n=[];for(let i=0,s=this.holes.length;i<s;i++)n[i]=this.holes[i].getPoints(t);return n}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let n=0,i=t.holes.length;n<i;n++){let s=t.holes[n];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let n=0,i=this.holes.length;n<i;n++){let s=this.holes[n];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let n=0,i=t.holes.length;n<i;n++){let s=t.holes[n];this.holes.push(new Cr().fromJSON(s))}return this}};function jC(e,t,n=2){let i=t&&t.length,s=i?t[0]*n:e.length,a=qb(e,0,s,n,!0),r=[];if(!a||a.next===a.prev)return r;let o,l,c;if(i&&(a=iR(e,t,a,n)),e.length>80*n){o=e[0],l=e[1];let u=o,f=l;for(let h=n;h<s;h+=n){let p=e[h],g=e[h+1];p<o&&(o=p),g<l&&(l=g),p>u&&(u=p),g>f&&(f=g)}c=Math.max(u-o,f-l),c=c!==0?32767/c:0}return ou(a,r,n,o,l,c,0),r}function qb(e,t,n,i,s){let a;if(s===pR(e,t,n,i)>0)for(let r=t;r<n;r+=i)a=nb(r/i|0,e[r],e[r+1],a);else for(let r=n-i;r>=t;r-=i)a=nb(r/i|0,e[r],e[r+1],a);return a&&vl(a,a.next)&&(cu(a),a=a.next),a}function Rr(e,t){if(!e)return e;t||(t=e);let n=e,i;do if(i=!1,!n.steiner&&(vl(n,n.next)||Ve(n.prev,n,n.next)===0)){if(cu(n),n=t=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==t);return t}function ou(e,t,n,i,s,a,r){if(!e)return;!r&&a&&lR(e,i,s,a);let o=e;for(;e.prev!==e.next;){let l=e.prev,c=e.next;if(a?tR(e,i,s,a):$C(e)){t.push(l.i,e.i,c.i),cu(e),e=c.next,o=c.next;continue}if(e=c,e===o){r?r===1?(e=eR(Rr(e),t),ou(e,t,n,i,s,a,2)):r===2&&nR(e,t,n,i,s,a):ou(Rr(e),t,n,i,s,a,1);break}}}function $C(e){let t=e.prev,n=e,i=e.next;if(Ve(t,n,i)>=0)return!1;let s=t.x,a=n.x,r=i.x,o=t.y,l=n.y,c=i.y,u=Math.min(s,a,r),f=Math.min(o,l,c),h=Math.max(s,a,r),p=Math.max(o,l,c),g=i.next;for(;g!==t;){if(g.x>=u&&g.x<=h&&g.y>=f&&g.y<=p&&Gc(s,o,a,l,r,c,g.x,g.y)&&Ve(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function tR(e,t,n,i){let s=e.prev,a=e,r=e.next;if(Ve(s,a,r)>=0)return!1;let o=s.x,l=a.x,c=r.x,u=s.y,f=a.y,h=r.y,p=Math.min(o,l,c),g=Math.min(u,f,h),S=Math.max(o,l,c),m=Math.max(u,f,h),d=f_(p,g,t,n,i),_=f_(S,m,t,n,i),v=e.prevZ,x=e.nextZ;for(;v&&v.z>=d&&x&&x.z<=_;){if(v.x>=p&&v.x<=S&&v.y>=g&&v.y<=m&&v!==s&&v!==r&&Gc(o,u,l,f,c,h,v.x,v.y)&&Ve(v.prev,v,v.next)>=0||(v=v.prevZ,x.x>=p&&x.x<=S&&x.y>=g&&x.y<=m&&x!==s&&x!==r&&Gc(o,u,l,f,c,h,x.x,x.y)&&Ve(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;v&&v.z>=d;){if(v.x>=p&&v.x<=S&&v.y>=g&&v.y<=m&&v!==s&&v!==r&&Gc(o,u,l,f,c,h,v.x,v.y)&&Ve(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;x&&x.z<=_;){if(x.x>=p&&x.x<=S&&x.y>=g&&x.y<=m&&x!==s&&x!==r&&Gc(o,u,l,f,c,h,x.x,x.y)&&Ve(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function eR(e,t){let n=e;do{let i=n.prev,s=n.next.next;!vl(i,s)&&Yb(i,n,n.next,s)&&lu(i,s)&&lu(s,i)&&(t.push(i.i,n.i,s.i),cu(n),cu(n.next),n=e=s),n=n.next}while(n!==e);return Rr(n)}function nR(e,t,n,i,s,a){let r=e;do{let o=r.next.next;for(;o!==r.prev;){if(r.i!==o.i&&hR(r,o)){let l=Zb(r,o);r=Rr(r,r.next),l=Rr(l,l.next),ou(r,t,n,i,s,a,0),ou(l,t,n,i,s,a,0);return}o=o.next}r=r.next}while(r!==e)}function iR(e,t,n,i){let s=[];for(let a=0,r=t.length;a<r;a++){let o=t[a]*i,l=a<r-1?t[a+1]*i:e.length,c=qb(e,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(uR(c))}s.sort(sR);for(let a=0;a<s.length;a++)n=aR(s[a],n);return n}function sR(e,t){let n=e.x-t.x;if(n===0&&(n=e.y-t.y,n===0)){let i=(e.next.y-e.y)/(e.next.x-e.x),s=(t.next.y-t.y)/(t.next.x-t.x);n=i-s}return n}function aR(e,t){let n=rR(e,t);if(!n)return t;let i=Zb(n,e);return Rr(i,i.next),Rr(n,n.next)}function rR(e,t){let n=t,i=e.x,s=e.y,a=-1/0,r;if(vl(e,n))return n;do{if(vl(e,n.next))return n.next;if(s<=n.y&&s>=n.next.y&&n.next.y!==n.y){let f=n.x+(s-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(f<=i&&f>a&&(a=f,r=n.x<n.next.x?n:n.next,f===i))return r}n=n.next}while(n!==t);if(!r)return null;let o=r,l=r.x,c=r.y,u=1/0;n=r;do{if(i>=n.x&&n.x>=l&&i!==n.x&&Wb(s<c?i:a,s,l,c,s<c?a:i,s,n.x,n.y)){let f=Math.abs(s-n.y)/(i-n.x);lu(n,e)&&(f<u||f===u&&(n.x>r.x||n.x===r.x&&oR(r,n)))&&(r=n,u=f)}n=n.next}while(n!==o);return r}function oR(e,t){return Ve(e.prev,e,t.prev)<0&&Ve(t.next,e,e.next)<0}function lR(e,t,n,i){let s=e;do s.z===0&&(s.z=f_(s.x,s.y,t,n,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==e);s.prevZ.nextZ=null,s.prevZ=null,cR(s)}function cR(e){let t,n=1;do{let i=e,s;e=null;let a=null;for(t=0;i;){t++;let r=i,o=0;for(let c=0;c<n&&(o++,r=r.nextZ,!!r);c++);let l=n;for(;o>0||l>0&&r;)o!==0&&(l===0||!r||i.z<=r.z)?(s=i,i=i.nextZ,o--):(s=r,r=r.nextZ,l--),a?a.nextZ=s:e=s,s.prevZ=a,a=s;i=r}a.nextZ=null,n*=2}while(t>1);return e}function f_(e,t,n,i,s){return e=(e-n)*s|0,t=(t-i)*s|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function uR(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function Wb(e,t,n,i,s,a,r,o){return(s-r)*(t-o)>=(e-r)*(a-o)&&(e-r)*(i-o)>=(n-r)*(t-o)&&(n-r)*(a-o)>=(s-r)*(i-o)}function Gc(e,t,n,i,s,a,r,o){return!(e===r&&t===o)&&Wb(e,t,n,i,s,a,r,o)}function hR(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!fR(e,t)&&(lu(e,t)&&lu(t,e)&&dR(e,t)&&(Ve(e.prev,e,t.prev)||Ve(e,t.prev,t))||vl(e,t)&&Ve(e.prev,e,e.next)>0&&Ve(t.prev,t,t.next)>0)}function Ve(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function vl(e,t){return e.x===t.x&&e.y===t.y}function Yb(e,t,n,i){let s=Hf(Ve(e,t,n)),a=Hf(Ve(e,t,i)),r=Hf(Ve(n,i,e)),o=Hf(Ve(n,i,t));return!!(s!==a&&r!==o||s===0&&Vf(e,n,t)||a===0&&Vf(e,i,t)||r===0&&Vf(n,e,i)||o===0&&Vf(n,t,i))}function Vf(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Hf(e){return e>0?1:e<0?-1:0}function fR(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&Yb(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function lu(e,t){return Ve(e.prev,e,e.next)<0?Ve(e,t,e.next)>=0&&Ve(e,e.prev,t)>=0:Ve(e,t,e.prev)<0||Ve(e,e.next,t)<0}function dR(e,t){let n=e,i=!1,s=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&s<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(i=!i),n=n.next;while(n!==e);return i}function Zb(e,t){let n=d_(e.i,e.x,e.y),i=d_(t.i,t.x,t.y),s=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=s,s.prev=n,i.next=n,n.prev=i,a.next=i,i.prev=a,i}function nb(e,t,n,i){let s=d_(e,t,n);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function cu(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function d_(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function pR(e,t,n,i){let s=0;for(let a=t,r=n-i;a<n;a+=i)s+=(e[r]-e[a])*(e[a+1]+e[r+1]),r=a;return s}var p_=class{static triangulate(t,n,i=2){return jC(t,n,i)}},ms=class e{static area(t){let n=t.length,i=0;for(let s=n-1,a=0;a<n;s=a++)i+=t[s].x*t[a].y-t[a].x*t[s].y;return i*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(t,n){let i=[],s=[],a=[];ib(t),sb(i,t);let r=t.length;n.forEach(ib);for(let l=0;l<n.length;l++)s.push(r),r+=n[l].length,sb(i,n[l]);let o=p_.triangulate(i,s);for(let l=0;l<o.length;l+=3)a.push(o.slice(l,l+3));return a}};function ib(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function sb(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var yl=class e extends Vn{constructor(t=new Va([new pt(.5,.5),new pt(-.5,.5),new pt(-.5,-.5),new pt(.5,-.5)]),n={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:n},t=Array.isArray(t)?t:[t];let i=this,s=[],a=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];r(c)}this.setAttribute("position",new tn(s,3)),this.setAttribute("uv",new tn(a,2)),this.computeVertexNormals();function r(o){let l=[],c=n.curveSegments!==void 0?n.curveSegments:12,u=n.steps!==void 0?n.steps:1,f=n.depth!==void 0?n.depth:1,h=n.bevelEnabled!==void 0?n.bevelEnabled:!0,p=n.bevelThickness!==void 0?n.bevelThickness:.2,g=n.bevelSize!==void 0?n.bevelSize:p-.1,S=n.bevelOffset!==void 0?n.bevelOffset:0,m=n.bevelSegments!==void 0?n.bevelSegments:3,d=n.extrudePath,_=n.UVGenerator!==void 0?n.UVGenerator:mR,v,x=!1,E,R,C,U;if(d){v=d.getSpacedPoints(u),x=!0,h=!1;let tt=d.isCatmullRomCurve3?d.closed:!1;E=d.computeFrenetFrames(u,tt),R=new N,C=new N,U=new N}h||(m=0,p=0,g=0,S=0);let b=o.extractPoints(c),M=b.shape,D=b.holes;if(!ms.isClockWise(M)){M=M.reverse();for(let tt=0,it=D.length;tt<it;tt++){let nt=D[tt];ms.isClockWise(nt)&&(D[tt]=nt.reverse())}}function z(tt){let nt=10000000000000001e-36,yt=tt[0];for(let w=1;w<=tt.length;w++){let zt=w%tt.length,vt=tt[zt],Pt=vt.x-yt.x,ct=vt.y-yt.y,A=Pt*Pt+ct*ct,y=Math.max(Math.abs(vt.x),Math.abs(vt.y),Math.abs(yt.x),Math.abs(yt.y)),I=nt*y*y;if(A<=I){tt.splice(zt,1),w--;continue}yt=vt}}z(M),D.forEach(z);let q=D.length,W=M;for(let tt=0;tt<q;tt++){let it=D[tt];M=M.concat(it)}function k(tt,it,nt){return it||qt("ExtrudeGeometry: vec does not exist"),tt.clone().addScaledVector(it,nt)}let H=M.length;function Q(tt,it,nt){let yt,w,zt,vt=tt.x-it.x,Pt=tt.y-it.y,ct=nt.x-tt.x,A=nt.y-tt.y,y=vt*vt+Pt*Pt,I=vt*A-Pt*ct;if(Math.abs(I)>Number.EPSILON){let X=Math.sqrt(y),j=Math.sqrt(ct*ct+A*A),Y=it.x-Pt/X,Dt=it.y+vt/X,ht=nt.x-A/j,Ct=nt.y+ct/j,Bt=((ht-Y)*A-(Ct-Dt)*ct)/(vt*A-Pt*ct);yt=Y+vt*Bt-tt.x,w=Dt+Pt*Bt-tt.y;let st=yt*yt+w*w;if(st<=2)return new pt(yt,w);zt=Math.sqrt(st/2)}else{let X=!1;vt>Number.EPSILON?ct>Number.EPSILON&&(X=!0):vt<-Number.EPSILON?ct<-Number.EPSILON&&(X=!0):Math.sign(Pt)===Math.sign(A)&&(X=!0),X?(yt=-Pt,w=vt,zt=Math.sqrt(y)):(yt=vt,w=Pt,zt=Math.sqrt(y/2))}return new pt(yt/zt,w/zt)}let gt=[];for(let tt=0,it=W.length,nt=it-1,yt=tt+1;tt<it;tt++,nt++,yt++)nt===it&&(nt=0),yt===it&&(yt=0),gt[tt]=Q(W[tt],W[nt],W[yt]);let lt=[],mt,Ot=gt.concat();for(let tt=0,it=q;tt<it;tt++){let nt=D[tt];mt=[];for(let yt=0,w=nt.length,zt=w-1,vt=yt+1;yt<w;yt++,zt++,vt++)zt===w&&(zt=0),vt===w&&(vt=0),mt[yt]=Q(nt[yt],nt[zt],nt[vt]);lt.push(mt),Ot=Ot.concat(mt)}let Xt;if(m===0)Xt=ms.triangulateShape(W,D);else{let tt=[],it=[];for(let nt=0;nt<m;nt++){let yt=nt/m,w=p*Math.cos(yt*Math.PI/2),zt=g*Math.sin(yt*Math.PI/2)+S;for(let vt=0,Pt=W.length;vt<Pt;vt++){let ct=k(W[vt],gt[vt],zt);Ht(ct.x,ct.y,-w),yt===0&&tt.push(ct)}for(let vt=0,Pt=q;vt<Pt;vt++){let ct=D[vt];mt=lt[vt];let A=[];for(let y=0,I=ct.length;y<I;y++){let X=k(ct[y],mt[y],zt);Ht(X.x,X.y,-w),yt===0&&A.push(X)}yt===0&&it.push(A)}}Xt=ms.triangulateShape(tt,it)}let me=Xt.length,de=g+S;for(let tt=0;tt<H;tt++){let it=h?k(M[tt],Ot[tt],de):M[tt];x?(C.copy(E.normals[0]).multiplyScalar(it.x),R.copy(E.binormals[0]).multiplyScalar(it.y),U.copy(v[0]).add(C).add(R),Ht(U.x,U.y,U.z)):Ht(it.x,it.y,0)}for(let tt=1;tt<=u;tt++)for(let it=0;it<H;it++){let nt=h?k(M[it],Ot[it],de):M[it];x?(C.copy(E.normals[tt]).multiplyScalar(nt.x),R.copy(E.binormals[tt]).multiplyScalar(nt.y),U.copy(v[tt]).add(C).add(R),Ht(U.x,U.y,U.z)):Ht(nt.x,nt.y,f/u*tt)}for(let tt=m-1;tt>=0;tt--){let it=tt/m,nt=p*Math.cos(it*Math.PI/2),yt=g*Math.sin(it*Math.PI/2)+S;for(let w=0,zt=W.length;w<zt;w++){let vt=k(W[w],gt[w],yt);Ht(vt.x,vt.y,f+nt)}for(let w=0,zt=D.length;w<zt;w++){let vt=D[w];mt=lt[w];for(let Pt=0,ct=vt.length;Pt<ct;Pt++){let A=k(vt[Pt],mt[Pt],yt);x?Ht(A.x,A.y+v[u-1].y,v[u-1].x+nt):Ht(A.x,A.y,f+nt)}}}Z(),et();function Z(){let tt=s.length/3;if(h){let it=0,nt=H*it;for(let yt=0;yt<me;yt++){let w=Xt[yt];At(w[2]+nt,w[1]+nt,w[0]+nt)}it=u+m*2,nt=H*it;for(let yt=0;yt<me;yt++){let w=Xt[yt];At(w[0]+nt,w[1]+nt,w[2]+nt)}}else{for(let it=0;it<me;it++){let nt=Xt[it];At(nt[2],nt[1],nt[0])}for(let it=0;it<me;it++){let nt=Xt[it];At(nt[0]+H*u,nt[1]+H*u,nt[2]+H*u)}}i.addGroup(tt,s.length/3-tt,0)}function et(){let tt=s.length/3,it=0;Et(W,it),it+=W.length;for(let nt=0,yt=D.length;nt<yt;nt++){let w=D[nt];Et(w,it),it+=w.length}i.addGroup(tt,s.length/3-tt,1)}function Et(tt,it){let nt=tt.length;for(;--nt>=0;){let yt=nt,w=nt-1;w<0&&(w=tt.length-1);for(let zt=0,vt=u+m*2;zt<vt;zt++){let Pt=H*zt,ct=H*(zt+1),A=it+yt+Pt,y=it+w+Pt,I=it+w+ct,X=it+yt+ct;ne(A,y,I,X)}}}function Ht(tt,it,nt){l.push(tt),l.push(it),l.push(nt)}function At(tt,it,nt){re(tt),re(it),re(nt);let yt=s.length/3,w=_.generateTopUV(i,s,yt-3,yt-2,yt-1);Jt(w[0]),Jt(w[1]),Jt(w[2])}function ne(tt,it,nt,yt){re(tt),re(it),re(yt),re(it),re(nt),re(yt);let w=s.length/3,zt=_.generateSideWallUV(i,s,w-6,w-3,w-2,w-1);Jt(zt[0]),Jt(zt[1]),Jt(zt[3]),Jt(zt[1]),Jt(zt[2]),Jt(zt[3])}function re(tt){s.push(l[tt*3+0]),s.push(l[tt*3+1]),s.push(l[tt*3+2])}function Jt(tt){a.push(tt.x),a.push(tt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),n=this.parameters.shapes,i=this.parameters.options;return gR(n,i,t)}static fromJSON(t,n){let i=[];for(let a=0,r=t.shapes.length;a<r;a++){let o=n[t.shapes[a]];i.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new h_[s.type]().fromJSON(s)),new e(i,t.options)}},mR={generateTopUV:function(e,t,n,i,s){let a=t[n*3],r=t[n*3+1],o=t[i*3],l=t[i*3+1],c=t[s*3],u=t[s*3+1];return[new pt(a,r),new pt(o,l),new pt(c,u)]},generateSideWallUV:function(e,t,n,i,s,a){let r=t[n*3],o=t[n*3+1],l=t[n*3+2],c=t[i*3],u=t[i*3+1],f=t[i*3+2],h=t[s*3],p=t[s*3+1],g=t[s*3+2],S=t[a*3],m=t[a*3+1],d=t[a*3+2];return Math.abs(o-u)<Math.abs(r-c)?[new pt(r,1-l),new pt(c,1-f),new pt(h,1-g),new pt(S,1-d)]:[new pt(o,1-l),new pt(u,1-f),new pt(p,1-g),new pt(m,1-d)]}};function gR(e,t,n){if(n.shapes=[],Array.isArray(e))for(let i=0,s=e.length;i<s;i++){let a=e[i];n.shapes.push(a.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var Ha=class e extends Vn{constructor(t=1,n=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:n,widthSegments:i,heightSegments:s};let a=t/2,r=n/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,f=t/o,h=n/l,p=[],g=[],S=[],m=[];for(let d=0;d<u;d++){let _=d*h-r;for(let v=0;v<c;v++){let x=v*f-a;g.push(x,-_,0),S.push(0,0,1),m.push(v/o),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let _=0;_<o;_++){let v=_+c*d,x=_+c*(d+1),E=_+1+c*(d+1),R=_+1+c*d;p.push(v,x,R),p.push(x,E,R)}this.setIndex(p),this.setAttribute("position",new tn(g,3)),this.setAttribute("normal",new tn(S,3)),this.setAttribute("uv",new tn(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}};var uu=class e extends Vn{constructor(t=new Va([new pt(0,.5),new pt(-.5,-.5),new pt(.5,-.5)]),n=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:n};let i=[],s=[],a=[],r=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let u=0;u<t.length;u++)c(t[u]),this.addGroup(o,l,u),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new tn(s,3)),this.setAttribute("normal",new tn(a,3)),this.setAttribute("uv",new tn(r,2));function c(u){let f=s.length/3,h=u.extractPoints(n),p=h.shape,g=h.holes;ms.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,d=g.length;m<d;m++){let _=g[m];ms.isClockWise(_)===!0&&(g[m]=_.reverse())}let S=ms.triangulateShape(p,g);for(let m=0,d=g.length;m<d;m++){let _=g[m];p=p.concat(_)}for(let m=0,d=p.length;m<d;m++){let _=p[m];s.push(_.x,_.y,0),a.push(0,0,1),r.push(_.x,_.y)}for(let m=0,d=S.length;m<d;m++){let _=S[m],v=_[0]+f,x=_[1]+f,E=_[2]+f;i.push(v,x,E),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),n=this.parameters.shapes;return _R(n,t)}static fromJSON(t,n){let i=[];for(let s=0,a=t.shapes.length;s<a;s++){let r=n[t.shapes[s]];i.push(r)}return new e(i,t.curveSegments)}};function _R(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,i=e.length;n<i;n++){let s=e[n];t.shapes.push(s.uuid)}else t.shapes.push(e.uuid);return t}var xl=class e extends Vn{constructor(t=1,n=.4,i=12,s=48,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:n,radialSegments:i,tubularSegments:s,arc:a},i=Math.floor(i),s=Math.floor(s);let r=[],o=[],l=[],c=[],u=new N,f=new N,h=new N;for(let p=0;p<=i;p++)for(let g=0;g<=s;g++){let S=g/s*a,m=p/i*Math.PI*2;f.x=(t+n*Math.cos(m))*Math.cos(S),f.y=(t+n*Math.cos(m))*Math.sin(S),f.z=n*Math.sin(m),o.push(f.x,f.y,f.z),u.x=t*Math.cos(S),u.y=t*Math.sin(S),h.subVectors(f,u).normalize(),l.push(h.x,h.y,h.z),c.push(g/s),c.push(p/i)}for(let p=1;p<=i;p++)for(let g=1;g<=s;g++){let S=(s+1)*p+g-1,m=(s+1)*(p-1)+g-1,d=(s+1)*(p-1)+g,_=(s+1)*p+g;r.push(S,m,_),r.push(m,d,_)}this.setIndex(r),this.setAttribute("position",new tn(o,3)),this.setAttribute("normal",new tn(l,3)),this.setAttribute("uv",new tn(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var ad=class extends di{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Sl=class extends za{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=B_,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Dr=class extends Sl{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new pt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ae(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(n){this.ior=(1+.4*n)/(1-.4*n)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new te(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new te(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new te(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var rd=class extends za{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Lb,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},od=class extends za{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Gf(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}var Nr=class{constructor(t,n,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let n=this.parameterPositions,i=this._cachedIndex,s=n[i],a=n[i-1];t:{e:{let r;n:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<a)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(a=s,s=n[++i],t<s)break e}r=n.length;break n}if(!(t>=a)){let o=n[1];t<o&&(i=2,a=o);for(let l=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=a,a=n[--i-1],t>=a)break e}r=i,i=0;break n}break t}for(;i<r;){let o=i+r>>>1;t<n[o]?r=o:i=o+1}if(s=n[i],a=n[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,s)}return this.interpolate_(i,a,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let n=this.resultBuffer,i=this.sampleValues,s=this.valueSize,a=t*s;for(let r=0;r!==s;++r)n[r]=i[a+r];return n}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ld=class extends Nr{constructor(t,n,i,s){super(t,n,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:r_,endingEnd:r_}}intervalChanged_(t,n,i){let s=this.parameterPositions,a=t-2,r=t+1,o=s[a],l=s[r];if(o===void 0)switch(this.getSettings_().endingStart){case o_:a=t,o=2*n-i;break;case l_:a=s.length-2,o=n+s[a]-s[a+1];break;default:a=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case o_:r=t,l=2*i-n;break;case l_:r=1,l=i+s[1]-s[0];break;default:r=t-1,l=n}let c=(i-n)*.5,u=this.valueSize;this._weightPrev=c/(n-o),this._weightNext=c/(l-i),this._offsetPrev=a*u,this._offsetNext=r*u}interpolate_(t,n,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,p=this._weightNext,g=(i-n)/(s-n),S=g*g,m=S*g,d=-h*m+2*h*S-h*g,_=(1+h)*m+(-1.5-2*h)*S+(-.5+h)*g+1,v=(-1-p)*m+(1.5+p)*S+.5*g,x=p*m-p*S;for(let E=0;E!==o;++E)a[E]=d*r[u+E]+_*r[c+E]+v*r[l+E]+x*r[f+E];return a}},cd=class extends Nr{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t,n,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(i-n)/(s-n),f=1-u;for(let h=0;h!==o;++h)a[h]=r[c+h]*f+r[l+h]*u;return a}},ud=class extends Nr{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},mi=class{constructor(t,n,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Gf(n,this.TimeBufferType),this.values=Gf(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let n=t.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(t);else{i={name:t.name,times:Gf(t.times,Array),values:Gf(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new ud(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new cd(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ld(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let n;switch(t){case qc:n=this.InterpolantFactoryMethodDiscrete;break;case Yf:n=this.InterpolantFactoryMethodLinear;break;case kf:n=this.InterpolantFactoryMethodSmooth;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Zt("KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return qc;case this.InterpolantFactoryMethodLinear:return Yf;case this.InterpolantFactoryMethodSmooth:return kf}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]+=t}return this}scale(t){if(t!==1){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]*=t}return this}trim(t,n){let i=this.times,s=i.length,a=0,r=s-1;for(;a!==s&&i[a]<t;)++a;for(;r!==-1&&i[r]>n;)--r;if(++r,a!==0||r!==s){a>=r&&(r=Math.max(r,1),a=r-1);let o=this.getValueSize();this.times=i.slice(a,r),this.values=this.values.slice(a*o,r*o)}return this}validate(){let t=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(qt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,a=i.length;a===0&&(qt("KeyframeTrack: Track is empty.",this),t=!1);let r=null;for(let o=0;o!==a;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){qt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(r!==null&&r>l){qt("KeyframeTrack: Out of order keys.",this,o,l,r),t=!1;break}r=l}if(s!==void 0&&MC(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){qt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===kf,a=t.length-1,r=1;for(let o=1;o<a;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*i,h=f-i,p=f+i;for(let g=0;g!==i;++g){let S=n[f+g];if(S!==n[h+g]||S!==n[p+g]){l=!0;break}}}if(l){if(o!==r){t[r]=t[o];let f=o*i,h=r*i;for(let p=0;p!==i;++p)n[h+p]=n[f+p]}++r}}if(a>0){t[r]=t[a];for(let o=a*i,l=r*i,c=0;c!==i;++c)n[l+c]=n[o+c];++r}return r!==t.length?(this.times=t.slice(0,r),this.values=n.slice(0,r*i)):(this.times=t,this.values=n),this}clone(){let t=this.times.slice(),n=this.values.slice(),i=this.constructor,s=new i(this.name,t,n);return s.createInterpolant=this.createInterpolant,s}};mi.prototype.ValueTypeName="";mi.prototype.TimeBufferType=Float32Array;mi.prototype.ValueBufferType=Float32Array;mi.prototype.DefaultInterpolation=Yf;var Ga=class extends mi{constructor(t,n,i){super(t,n,i)}};Ga.prototype.ValueTypeName="bool";Ga.prototype.ValueBufferType=Array;Ga.prototype.DefaultInterpolation=qc;Ga.prototype.InterpolantFactoryMethodLinear=void 0;Ga.prototype.InterpolantFactoryMethodSmooth=void 0;var hd=class extends mi{constructor(t,n,i,s){super(t,n,i,s)}};hd.prototype.ValueTypeName="color";var fd=class extends mi{constructor(t,n,i,s){super(t,n,i,s)}};fd.prototype.ValueTypeName="number";var dd=class extends Nr{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t,n,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=(i-n)/(s-n),c=t*o;for(let u=c+o;c!==u;c+=4)Qn.slerpFlat(a,0,r,c-o,r,c,l);return a}},hu=class extends mi{constructor(t,n,i,s){super(t,n,i,s)}InterpolantFactoryMethodLinear(t){return new dd(this.times,this.values,this.getValueSize(),t)}};hu.prototype.ValueTypeName="quaternion";hu.prototype.InterpolantFactoryMethodSmooth=void 0;var ka=class extends mi{constructor(t,n,i){super(t,n,i)}};ka.prototype.ValueTypeName="string";ka.prototype.ValueBufferType=Array;ka.prototype.DefaultInterpolation=qc;ka.prototype.InterpolantFactoryMethodLinear=void 0;ka.prototype.InterpolantFactoryMethodSmooth=void 0;var pd=class extends mi{constructor(t,n,i,s){super(t,n,i,s)}};pd.prototype.ValueTypeName="vector";var md=class{constructor(t,n,i){let s=this,a=!1,r=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=n,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,a===!1&&s.onStart!==void 0&&s.onStart(u,r,o),a=!0},this.itemEnd=function(u){r++,s.onProgress!==void 0&&s.onProgress(u,r,o),r===o&&(a=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=c.length;f<h;f+=2){let p=c[f],g=c[f+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Jb=new md,gd=class{constructor(t){this.manager=t!==void 0?t:Jb,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,n){let i=this;return new Promise(function(s,a){i.load(t,s,n,a)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};gd.DEFAULT_MATERIAL_NAME="__DEFAULT";var _d=class extends Fn{constructor(t,n=1){super(),this.isLight=!0,this.type="Light",this.color=new te(t),this.intensity=n}dispose(){this.dispatchEvent({type:"dispose"})}copy(t,n){return super.copy(t,n),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let n=super.toJSON(t);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,n}};var a_=new Oe,ab=new N,rb=new N,m_=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pt(512,512),this.mapType=jn,this.map=null,this.mapPass=null,this.matrix=new Oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ml,this._frameExtents=new pt(1,1),this._viewportCount=1,this._viewports=[new He(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let n=this.camera,i=this.matrix;ab.setFromMatrixPosition(t.matrixWorld),n.position.copy(ab),rb.setFromMatrixPosition(t.target.matrixWorld),n.lookAt(rb),n.updateMatrixWorld(),a_.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(a_,n.coordinateSystem,n.reversedDepth),n.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(a_)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Ml=class extends $c{constructor(t=-1,n=1,i=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=n,this.top=i,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,n,i,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,a=i-t,r=i+t,o=s+n,l=s-n;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}},g_=class extends m_{constructor(){super(new Ml(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},bl=class extends _d{constructor(t,n){super(t,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Fn.DEFAULT_UP),this.updateMatrix(),this.target=new Fn,this.shadow=new g_}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let n=super.toJSON(t);return n.object.shadow=this.shadow.toJSON(),n.object.target=this.target.uuid,n}};var vd=class extends Dn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var X_="\\[\\]\\.:\\/",vR=new RegExp("["+X_+"]","g"),q_="[^"+X_+"]",yR="[^"+X_.replace("\\.","")+"]",xR=/((?:WC+[\/:])*)/.source.replace("WC",q_),SR=/(WCOD+)?/.source.replace("WCOD",yR),MR=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",q_),bR=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",q_),TR=new RegExp("^"+xR+SR+MR+bR+"$"),ER=["material","materials","bones","map"],__=class{constructor(t,n,i){let s=i||Pe.parseTrackName(n);this._targetGroup=t,this._bindings=t.subscribe_(n,s)}getValue(t,n){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,n)}setValue(t,n){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,a=i.length;s!==a;++s)i[s].setValue(t,n)}bind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].bind()}unbind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].unbind()}},Pe=class e{constructor(t,n,i){this.path=n,this.parsedPath=i||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,i){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,i):new e(t,n,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(vR,"")}static parseTrackName(t){let n=TR.exec(t);if(n===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let a=i.nodeName.substring(s+1);ER.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,n){if(n===void 0||n===""||n==="."||n===-1||n===t.name||n===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(n);if(i!==void 0)return i}if(t.children){let i=function(a){for(let r=0;r<a.length;r++){let o=a[r];if(o.name===n||o.uuid===n)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,n){t[n]=this.targetObject[this.propertyName]}_getValue_array(t,n){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)t[n++]=i[s]}_getValue_arrayElement(t,n){t[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,n){this.resolvedProperty.toArray(t,n)}_setValue_direct(t,n){this.targetObject[this.propertyName]=t[n]}_setValue_direct_setNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,n){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=t[n++]}_setValue_array_setNeedsUpdate(t,n){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=t[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,n){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=t[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,n){this.resolvedProperty[this.propertyIndex]=t[n]}_setValue_arrayElement_setNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,n){this.resolvedProperty.fromArray(t,n)}_setValue_fromArray_setNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,n){this.bind(),this.getValue(t,n)}_setValue_unbound(t,n){this.bind(),this.setValue(t,n)}bind(){let t=this.node,n=this.parsedPath,i=n.objectName,s=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Zt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=n.objectIndex;switch(i){case"materials":if(!t.material){qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){qt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){qt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){qt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){qt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){qt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let r=t[s];if(r===void 0){let c=n.nodeName;qt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=a}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pe.Composite=__;Pe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pe.prototype.GetterByBindingType=[Pe.prototype._getValue_direct,Pe.prototype._getValue_array,Pe.prototype._getValue_arrayElement,Pe.prototype._getValue_toArray];Pe.prototype.SetterByBindingTypeAndVersioning=[[Pe.prototype._setValue_direct,Pe.prototype._setValue_direct_setNeedsUpdate,Pe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_array,Pe.prototype._setValue_array_setNeedsUpdate,Pe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_arrayElement,Pe.prototype._setValue_arrayElement_setNeedsUpdate,Pe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_fromArray,Pe.prototype._setValue_fromArray_setNeedsUpdate,Pe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var $U=new Float32Array(1);var ob=new Oe,fu=class{constructor(t,n,i=0,s=1/0){this.ray=new Kc(t,n),this.near=i,this.far=s,this.camera=null,this.layers=new ul,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,n){this.ray.set(t,n)}setFromCamera(t,n){n.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(n.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(n).sub(this.ray.origin).normalize(),this.camera=n):n.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(n.near+n.far)/(n.near-n.far)).unproject(n),this.ray.direction.set(0,0,-1).transformDirection(n.matrixWorld),this.camera=n):qt("Raycaster: Unsupported camera type: "+n.type)}setFromXRController(t){return ob.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ob),this}intersectObject(t,n=!0,i=[]){return v_(t,this,i,n),i.sort(lb),i}intersectObjects(t,n=!0,i=[]){for(let s=0,a=t.length;s<a;s++)v_(t[s],this,i,n);return i.sort(lb),i}};function lb(e,t){return e.distance-t.distance}function v_(e,t,n,i){let s=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(s=!1),s===!0&&i===!0){let a=e.children;for(let r=0,o=a.length;r<o;r++)v_(a[r],t,n,!0)}}function W_(e,t,n,i){let s=AR(i);switch(n){case O_:return e*t;case z_:return e*t/s.components*s.byteLength;case Ud:return e*t/s.components*s.byteLength;case Lr:return e*t*2/s.components*s.byteLength;case Ld:return e*t*2/s.components*s.byteLength;case P_:return e*t*3/s.components*s.byteLength;case Ii:return e*t*4/s.components*s.byteLength;case Id:return e*t*4/s.components*s.byteLength;case _u:case vu:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case yu:case xu:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Pd:case Bd:return Math.max(e,16)*Math.max(t,8)/4;case Od:case zd:return Math.max(e,8)*Math.max(t,8)/2;case Fd:case Vd:case Gd:case kd:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Hd:case Xd:case qd:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Wd:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Yd:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Zd:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Jd:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Kd:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Qd:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case jd:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case $d:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case tp:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case ep:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case np:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case ip:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case sp:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case ap:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case rp:case op:case lp:return Math.ceil(e/4)*Math.ceil(t/4)*16;case cp:case up:return Math.ceil(e/4)*Math.ceil(t/4)*8;case hp:case fp:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function AR(e){switch(e){case jn:case N_:return{byteLength:1,components:1};case El:case U_:case xs:return{byteLength:2,components:1};case Dd:case Nd:return{byteLength:2,components:4};case Zi:case Rd:case Ji:return{byteLength:4,components:1};case L_:case I_:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"182"}}));typeof window<"u"&&(window.__THREE__?Zt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="182");function vT(){let e=null,t=!1,n=null,i=null;function s(a,r){n(a,r),i=e.requestAnimationFrame(s)}return{start:function(){t!==!0&&n!==null&&(i=e.requestAnimationFrame(s),t=!0)},stop:function(){e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(a){n=a},setContext:function(a){e=a}}}function CR(e){let t=new WeakMap;function n(o,l){let c=o.array,u=o.usage,f=c.byteLength,h=e.createBuffer();e.bindBuffer(l,h),e.bufferData(l,c,u),o.onUploadCallback();let p;if(c instanceof Float32Array)p=e.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=e.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=e.HALF_FLOAT:p=e.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=e.SHORT;else if(c instanceof Uint32Array)p=e.UNSIGNED_INT;else if(c instanceof Int32Array)p=e.INT;else if(c instanceof Int8Array)p=e.BYTE;else if(c instanceof Uint8Array)p=e.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function i(o,l,c){let u=l.array,f=l.updateRanges;if(e.bindBuffer(c,o),f.length===0)e.bufferSubData(c,0,u);else{f.sort((p,g)=>p.start-g.start);let h=0;for(let p=1;p<f.length;p++){let g=f[h],S=f[p];S.start<=g.start+g.count+1?g.count=Math.max(g.count,S.start+S.count-g.start):(++h,f[h]=S)}f.length=h+1;for(let p=0,g=f.length;p<g;p++){let S=f[p];e.bufferSubData(c,S.start*u.BYTES_PER_ELEMENT,u,S.start,S.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(e.deleteBuffer(l.buffer),t.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,n(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:a,update:r}}var RR=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,DR=`#ifdef USE_ALPHAHASH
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
#endif`,NR=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,UR=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,LR=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,IR=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,OR=`#ifdef USE_AOMAP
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
#endif`,PR=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,zR=`#ifdef USE_BATCHING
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
#endif`,BR=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,FR=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,VR=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,HR=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,GR=`#ifdef USE_IRIDESCENCE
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
#endif`,kR=`#ifdef USE_BUMPMAP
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
#endif`,XR=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,qR=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,WR=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,YR=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ZR=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,JR=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,KR=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,QR=`#if defined( USE_COLOR_ALPHA )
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
#endif`,jR=`#define PI 3.141592653589793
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
} // validated`,$R=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,t3=`vec3 transformedNormal = objectNormal;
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
#endif`,e3=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,n3=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,i3=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,s3=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,a3="gl_FragColor = linearToOutputTexel( gl_FragColor );",r3=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,o3=`#ifdef USE_ENVMAP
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
#endif`,l3=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,c3=`#ifdef USE_ENVMAP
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
#endif`,u3=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,h3=`#ifdef USE_ENVMAP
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
#endif`,f3=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,d3=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,p3=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,m3=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,g3=`#ifdef USE_GRADIENTMAP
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
}`,_3=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,v3=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,y3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,x3=`uniform bool receiveShadow;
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
#endif`,S3=`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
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
#endif`,M3=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,b3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,T3=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,E3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,A3=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,w3=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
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
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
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
		return v;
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
	vec3 f0 = material.specularColorBlended;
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( vec3( 1.0 ) - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,C3=`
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
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#endif`,R3=`#if defined( RE_IndirectDiffuse )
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
#endif`,D3=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,N3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,U3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,L3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,I3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,O3=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,P3=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,z3=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,B3=`#if defined( USE_POINTS_UV )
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
#endif`,F3=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,V3=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,H3=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,G3=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,k3=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,X3=`#ifdef USE_MORPHTARGETS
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
#endif`,q3=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,W3=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Y3=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Z3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,J3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,K3=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Q3=`#ifdef USE_NORMALMAP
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
#endif`,j3=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$3=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,t2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,e2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,n2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,i2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,s2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,a2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,r2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,o2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,l2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,c2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,u2=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * 6.28318530718;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * 6.28318530718;
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 0, 5, phi ).x + bitangent * vogelDiskSample( 0, 5, phi ).y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 1, 5, phi ).x + bitangent * vogelDiskSample( 1, 5, phi ).y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 2, 5, phi ).x + bitangent * vogelDiskSample( 2, 5, phi ).y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 3, 5, phi ).x + bitangent * vogelDiskSample( 3, 5, phi ).y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 4, 5, phi ).x + bitangent * vogelDiskSample( 4, 5, phi ).y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadow = step( depth, dp );
			#else
				shadow = step( dp, depth );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,h2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,f2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,d2=`float getShadowMask() {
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,p2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,m2=`#ifdef USE_SKINNING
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
#endif`,g2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_2=`#ifdef USE_SKINNING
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
#endif`,v2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,y2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,x2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,S2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,M2=`#ifdef USE_TRANSMISSION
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
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,b2=`#ifdef USE_TRANSMISSION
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
#endif`,T2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,E2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,A2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,w2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,C2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,R2=`uniform sampler2D t2D;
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
}`,D2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,N2=`#ifdef ENVMAP_TYPE_CUBE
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
}`,U2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,L2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,I2=`#include <common>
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
}`,O2=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,P2=`#define DISTANCE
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
}`,z2=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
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
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,B2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,F2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,V2=`uniform float scale;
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
}`,H2=`uniform vec3 diffuse;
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
}`,G2=`#include <common>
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
}`,k2=`uniform vec3 diffuse;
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
}`,X2=`#define LAMBERT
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
}`,q2=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,W2=`#define MATCAP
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
}`,Y2=`#define MATCAP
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
}`,Z2=`#define NORMAL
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
}`,J2=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,K2=`#define PHONG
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
}`,Q2=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
}`,j2=`#define STANDARD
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
}`,$2=`#define STANDARD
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,tD=`#define TOON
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
}`,eD=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,nD=`uniform float size;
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
}`,iD=`uniform vec3 diffuse;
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
}`,sD=`#include <common>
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
}`,aD=`uniform vec3 color;
uniform float opacity;
#include <common>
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
}`,rD=`uniform float rotation;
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
}`,oD=`uniform vec3 diffuse;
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
}`,ee={alphahash_fragment:RR,alphahash_pars_fragment:DR,alphamap_fragment:NR,alphamap_pars_fragment:UR,alphatest_fragment:LR,alphatest_pars_fragment:IR,aomap_fragment:OR,aomap_pars_fragment:PR,batching_pars_vertex:zR,batching_vertex:BR,begin_vertex:FR,beginnormal_vertex:VR,bsdfs:HR,iridescence_fragment:GR,bumpmap_pars_fragment:kR,clipping_planes_fragment:XR,clipping_planes_pars_fragment:qR,clipping_planes_pars_vertex:WR,clipping_planes_vertex:YR,color_fragment:ZR,color_pars_fragment:JR,color_pars_vertex:KR,color_vertex:QR,common:jR,cube_uv_reflection_fragment:$R,defaultnormal_vertex:t3,displacementmap_pars_vertex:e3,displacementmap_vertex:n3,emissivemap_fragment:i3,emissivemap_pars_fragment:s3,colorspace_fragment:a3,colorspace_pars_fragment:r3,envmap_fragment:o3,envmap_common_pars_fragment:l3,envmap_pars_fragment:c3,envmap_pars_vertex:u3,envmap_physical_pars_fragment:S3,envmap_vertex:h3,fog_vertex:f3,fog_pars_vertex:d3,fog_fragment:p3,fog_pars_fragment:m3,gradientmap_pars_fragment:g3,lightmap_pars_fragment:_3,lights_lambert_fragment:v3,lights_lambert_pars_fragment:y3,lights_pars_begin:x3,lights_toon_fragment:M3,lights_toon_pars_fragment:b3,lights_phong_fragment:T3,lights_phong_pars_fragment:E3,lights_physical_fragment:A3,lights_physical_pars_fragment:w3,lights_fragment_begin:C3,lights_fragment_maps:R3,lights_fragment_end:D3,logdepthbuf_fragment:N3,logdepthbuf_pars_fragment:U3,logdepthbuf_pars_vertex:L3,logdepthbuf_vertex:I3,map_fragment:O3,map_pars_fragment:P3,map_particle_fragment:z3,map_particle_pars_fragment:B3,metalnessmap_fragment:F3,metalnessmap_pars_fragment:V3,morphinstance_vertex:H3,morphcolor_vertex:G3,morphnormal_vertex:k3,morphtarget_pars_vertex:X3,morphtarget_vertex:q3,normal_fragment_begin:W3,normal_fragment_maps:Y3,normal_pars_fragment:Z3,normal_pars_vertex:J3,normal_vertex:K3,normalmap_pars_fragment:Q3,clearcoat_normal_fragment_begin:j3,clearcoat_normal_fragment_maps:$3,clearcoat_pars_fragment:t2,iridescence_pars_fragment:e2,opaque_fragment:n2,packing:i2,premultiplied_alpha_fragment:s2,project_vertex:a2,dithering_fragment:r2,dithering_pars_fragment:o2,roughnessmap_fragment:l2,roughnessmap_pars_fragment:c2,shadowmap_pars_fragment:u2,shadowmap_pars_vertex:h2,shadowmap_vertex:f2,shadowmask_pars_fragment:d2,skinbase_vertex:p2,skinning_pars_vertex:m2,skinning_vertex:g2,skinnormal_vertex:_2,specularmap_fragment:v2,specularmap_pars_fragment:y2,tonemapping_fragment:x2,tonemapping_pars_fragment:S2,transmission_fragment:M2,transmission_pars_fragment:b2,uv_pars_fragment:T2,uv_pars_vertex:E2,uv_vertex:A2,worldpos_vertex:w2,background_vert:C2,background_frag:R2,backgroundCube_vert:D2,backgroundCube_frag:N2,cube_vert:U2,cube_frag:L2,depth_vert:I2,depth_frag:O2,distance_vert:P2,distance_frag:z2,equirect_vert:B2,equirect_frag:F2,linedashed_vert:V2,linedashed_frag:H2,meshbasic_vert:G2,meshbasic_frag:k2,meshlambert_vert:X2,meshlambert_frag:q2,meshmatcap_vert:W2,meshmatcap_frag:Y2,meshnormal_vert:Z2,meshnormal_frag:J2,meshphong_vert:K2,meshphong_frag:Q2,meshphysical_vert:j2,meshphysical_frag:$2,meshtoon_vert:tD,meshtoon_frag:eD,points_vert:nD,points_frag:iD,shadow_vert:sD,shadow_frag:aD,sprite_vert:rD,sprite_frag:oD},Mt={common:{diffuse:{value:new te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $t}},envmap:{envMap:{value:null},envMapRotation:{value:new $t},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $t},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0},uvTransform:{value:new $t}},sprite:{diffuse:{value:new te(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}}},Ms={basic:{uniforms:Nn([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.fog]),vertexShader:ee.meshbasic_vert,fragmentShader:ee.meshbasic_frag},lambert:{uniforms:Nn([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new te(0)}}]),vertexShader:ee.meshlambert_vert,fragmentShader:ee.meshlambert_frag},phong:{uniforms:Nn([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new te(0)},specular:{value:new te(1118481)},shininess:{value:30}}]),vertexShader:ee.meshphong_vert,fragmentShader:ee.meshphong_frag},standard:{uniforms:Nn([Mt.common,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.roughnessmap,Mt.metalnessmap,Mt.fog,Mt.lights,{emissive:{value:new te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag},toon:{uniforms:Nn([Mt.common,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.gradientmap,Mt.fog,Mt.lights,{emissive:{value:new te(0)}}]),vertexShader:ee.meshtoon_vert,fragmentShader:ee.meshtoon_frag},matcap:{uniforms:Nn([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,{matcap:{value:null}}]),vertexShader:ee.meshmatcap_vert,fragmentShader:ee.meshmatcap_frag},points:{uniforms:Nn([Mt.points,Mt.fog]),vertexShader:ee.points_vert,fragmentShader:ee.points_frag},dashed:{uniforms:Nn([Mt.common,Mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ee.linedashed_vert,fragmentShader:ee.linedashed_frag},depth:{uniforms:Nn([Mt.common,Mt.displacementmap]),vertexShader:ee.depth_vert,fragmentShader:ee.depth_frag},normal:{uniforms:Nn([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,{opacity:{value:1}}]),vertexShader:ee.meshnormal_vert,fragmentShader:ee.meshnormal_frag},sprite:{uniforms:Nn([Mt.sprite,Mt.fog]),vertexShader:ee.sprite_vert,fragmentShader:ee.sprite_frag},background:{uniforms:{uvTransform:{value:new $t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ee.background_vert,fragmentShader:ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $t}},vertexShader:ee.backgroundCube_vert,fragmentShader:ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ee.cube_vert,fragmentShader:ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ee.equirect_vert,fragmentShader:ee.equirect_frag},distance:{uniforms:Nn([Mt.common,Mt.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ee.distance_vert,fragmentShader:ee.distance_frag},shadow:{uniforms:Nn([Mt.lights,Mt.fog,{color:{value:new te(0)},opacity:{value:1}}]),vertexShader:ee.shadow_vert,fragmentShader:ee.shadow_frag}};Ms.physical={uniforms:Nn([Ms.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $t},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $t},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $t},sheen:{value:0},sheenColor:{value:new te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $t},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $t},attenuationDistance:{value:0},attenuationColor:{value:new te(0)},specularColor:{value:new te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $t},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $t}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag};var mp={r:0,b:0,g:0},Or=new Wi,lD=new Oe;function cD(e,t,n,i,s,a,r){let o=new te(0),l=a===!0?0:1,c,u,f=null,h=0,p=null;function g(v){let x=v.isScene===!0?v.background:null;return x&&x.isTexture&&(x=(v.backgroundBlurriness>0?n:t).get(x)),x}function S(v){let x=!1,E=g(v);E===null?d(o,l):E&&E.isColor&&(d(E,1),x=!0);let R=e.xr.getEnvironmentBlendMode();R==="additive"?i.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,r),(e.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function m(v,x){let E=g(x);E&&(E.isCubeTexture||E.mapping===mu)?(u===void 0&&(u=new qe(new hl(1,1,1),new di({name:"BackgroundCubeMaterial",uniforms:Ir(Ms.backgroundCube.uniforms),vertexShader:Ms.backgroundCube.vertexShader,fragmentShader:Ms.backgroundCube.fragmentShader,side:Hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(R,C,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Or.copy(x.backgroundRotation),Or.x*=-1,Or.y*=-1,Or.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Or.y*=-1,Or.z*=-1),u.material.uniforms.envMap.value=E,u.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(lD.makeRotationFromEuler(Or)),u.material.toneMapped=fe.getTransfer(E.colorSpace)!==xe,(f!==E||h!==E.version||p!==e.toneMapping)&&(u.material.needsUpdate=!0,f=E,h=E.version,p=e.toneMapping),u.layers.enableAll(),v.unshift(u,u.geometry,u.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new qe(new Ha(2,2),new di({name:"BackgroundMaterial",uniforms:Ir(Ms.background.uniforms),vertexShader:Ms.background.vertexShader,fragmentShader:Ms.background.fragmentShader,side:Zs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=fe.getTransfer(E.colorSpace)!==xe,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(f!==E||h!==E.version||p!==e.toneMapping)&&(c.material.needsUpdate=!0,f=E,h=E.version,p=e.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function d(v,x){v.getRGB(mp,G_(e)),i.buffers.color.setClear(mp.r,mp.g,mp.b,x,r)}function _(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,x=1){o.set(v),l=x,d(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,d(o,l)},render:S,addToRenderList:m,dispose:_}}function uD(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=h(null),a=s,r=!1;function o(M,D,B,z,q){let W=!1,k=f(z,B,D);a!==k&&(a=k,c(a.object)),W=p(M,z,B,q),W&&g(M,z,B,q),q!==null&&t.update(q,e.ELEMENT_ARRAY_BUFFER),(W||r)&&(r=!1,x(M,D,B,z),q!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function l(){return e.createVertexArray()}function c(M){return e.bindVertexArray(M)}function u(M){return e.deleteVertexArray(M)}function f(M,D,B){let z=B.wireframe===!0,q=i[M.id];q===void 0&&(q={},i[M.id]=q);let W=q[D.id];W===void 0&&(W={},q[D.id]=W);let k=W[z];return k===void 0&&(k=h(l()),W[z]=k),k}function h(M){let D=[],B=[],z=[];for(let q=0;q<n;q++)D[q]=0,B[q]=0,z[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:B,attributeDivisors:z,object:M,attributes:{},index:null}}function p(M,D,B,z){let q=a.attributes,W=D.attributes,k=0,H=B.getAttributes();for(let Q in H)if(H[Q].location>=0){let lt=q[Q],mt=W[Q];if(mt===void 0&&(Q==="instanceMatrix"&&M.instanceMatrix&&(mt=M.instanceMatrix),Q==="instanceColor"&&M.instanceColor&&(mt=M.instanceColor)),lt===void 0||lt.attribute!==mt||mt&&lt.data!==mt.data)return!0;k++}return a.attributesNum!==k||a.index!==z}function g(M,D,B,z){let q={},W=D.attributes,k=0,H=B.getAttributes();for(let Q in H)if(H[Q].location>=0){let lt=W[Q];lt===void 0&&(Q==="instanceMatrix"&&M.instanceMatrix&&(lt=M.instanceMatrix),Q==="instanceColor"&&M.instanceColor&&(lt=M.instanceColor));let mt={};mt.attribute=lt,lt&&lt.data&&(mt.data=lt.data),q[Q]=mt,k++}a.attributes=q,a.attributesNum=k,a.index=z}function S(){let M=a.newAttributes;for(let D=0,B=M.length;D<B;D++)M[D]=0}function m(M){d(M,0)}function d(M,D){let B=a.newAttributes,z=a.enabledAttributes,q=a.attributeDivisors;B[M]=1,z[M]===0&&(e.enableVertexAttribArray(M),z[M]=1),q[M]!==D&&(e.vertexAttribDivisor(M,D),q[M]=D)}function _(){let M=a.newAttributes,D=a.enabledAttributes;for(let B=0,z=D.length;B<z;B++)D[B]!==M[B]&&(e.disableVertexAttribArray(B),D[B]=0)}function v(M,D,B,z,q,W,k){k===!0?e.vertexAttribIPointer(M,D,B,q,W):e.vertexAttribPointer(M,D,B,z,q,W)}function x(M,D,B,z){S();let q=z.attributes,W=B.getAttributes(),k=D.defaultAttributeValues;for(let H in W){let Q=W[H];if(Q.location>=0){let gt=q[H];if(gt===void 0&&(H==="instanceMatrix"&&M.instanceMatrix&&(gt=M.instanceMatrix),H==="instanceColor"&&M.instanceColor&&(gt=M.instanceColor)),gt!==void 0){let lt=gt.normalized,mt=gt.itemSize,Ot=t.get(gt);if(Ot===void 0)continue;let Xt=Ot.buffer,me=Ot.type,de=Ot.bytesPerElement,Z=me===e.INT||me===e.UNSIGNED_INT||gt.gpuType===Rd;if(gt.isInterleavedBufferAttribute){let et=gt.data,Et=et.stride,Ht=gt.offset;if(et.isInstancedInterleavedBuffer){for(let At=0;At<Q.locationSize;At++)d(Q.location+At,et.meshPerAttribute);M.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let At=0;At<Q.locationSize;At++)m(Q.location+At);e.bindBuffer(e.ARRAY_BUFFER,Xt);for(let At=0;At<Q.locationSize;At++)v(Q.location+At,mt/Q.locationSize,me,lt,Et*de,(Ht+mt/Q.locationSize*At)*de,Z)}else{if(gt.isInstancedBufferAttribute){for(let et=0;et<Q.locationSize;et++)d(Q.location+et,gt.meshPerAttribute);M.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let et=0;et<Q.locationSize;et++)m(Q.location+et);e.bindBuffer(e.ARRAY_BUFFER,Xt);for(let et=0;et<Q.locationSize;et++)v(Q.location+et,mt/Q.locationSize,me,lt,mt*de,mt/Q.locationSize*et*de,Z)}}else if(k!==void 0){let lt=k[H];if(lt!==void 0)switch(lt.length){case 2:e.vertexAttrib2fv(Q.location,lt);break;case 3:e.vertexAttrib3fv(Q.location,lt);break;case 4:e.vertexAttrib4fv(Q.location,lt);break;default:e.vertexAttrib1fv(Q.location,lt)}}}}_()}function E(){U();for(let M in i){let D=i[M];for(let B in D){let z=D[B];for(let q in z)u(z[q].object),delete z[q];delete D[B]}delete i[M]}}function R(M){if(i[M.id]===void 0)return;let D=i[M.id];for(let B in D){let z=D[B];for(let q in z)u(z[q].object),delete z[q];delete D[B]}delete i[M.id]}function C(M){for(let D in i){let B=i[D];if(B[M.id]===void 0)continue;let z=B[M.id];for(let q in z)u(z[q].object),delete z[q];delete B[M.id]}}function U(){b(),r=!0,a!==s&&(a=s,c(a.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:U,resetDefaultState:b,dispose:E,releaseStatesOfGeometry:R,releaseStatesOfProgram:C,initAttributes:S,enableAttribute:m,disableUnusedAttributes:_}}function hD(e,t,n){let i;function s(c){i=c}function a(c,u){e.drawArrays(i,c,u),n.update(u,i,1)}function r(c,u,f){f!==0&&(e.drawArraysInstanced(i,c,u,f),n.update(u,i,f))}function o(c,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,f);let p=0;for(let g=0;g<f;g++)p+=u[g];n.update(p,i,1)}function l(c,u,f,h){if(f===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)r(c[g],u[g],h[g]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,u,0,h,0,f);let g=0;for(let S=0;S<f;S++)g+=u[S]*h[S];n.update(g,i,1)}}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function fD(e,t,n,i){let s;function a(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(C){return!(C!==Ii&&i.convert(C)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){let U=C===xs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==jn&&i.convert(C)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Ji&&!U)}function l(C){if(C==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp",u=l(c);u!==c&&(Zt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=n.logarithmicDepthBuffer===!0,h=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),g=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=e.getParameter(e.MAX_TEXTURE_SIZE),m=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),d=e.getParameter(e.MAX_VERTEX_ATTRIBS),_=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),v=e.getParameter(e.MAX_VARYING_VECTORS),x=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),E=e.getParameter(e.MAX_SAMPLES),R=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:g,maxTextureSize:S,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:_,maxVaryings:v,maxFragmentUniforms:x,maxSamples:E,samples:R}}function dD(e){let t=this,n=null,i=0,s=!1,a=!1,r=new Ui,o=new $t,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let p=f.length!==0||h||i!==0||s;return s=h,i=f.length,p},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(f,h){n=u(f,h,0)},this.setState=function(f,h,p){let g=f.clippingPlanes,S=f.clipIntersection,m=f.clipShadows,d=e.get(f);if(!s||g===null||g.length===0||a&&!m)a?u(null):c();else{let _=a?0:i,v=_*4,x=d.clippingState||null;l.value=x,x=u(g,h,v,p);for(let E=0;E!==v;++E)x[E]=n[E];d.clippingState=x,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(f,h,p,g){let S=f!==null?f.length:0,m=null;if(S!==0){if(m=l.value,g!==!0||m===null){let d=p+S*4,_=h.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<d)&&(m=new Float32Array(d));for(let v=0,x=p;v!==S;++v,x+=4)r.copy(f[v]).applyMatrix4(_,o),r.normal.toArray(m,x),m[x+3]=r.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,m}}function pD(e){let t=new WeakMap;function n(r,o){return o===Ad?r.mapping=Xa:o===wd&&(r.mapping=Ur),r}function i(r){if(r&&r.isTexture){let o=r.mapping;if(o===Ad||o===wd)if(t.has(r)){let l=t.get(r).texture;return n(l,r.mapping)}else{let l=r.image;if(l&&l.height>0){let c=new eu(l.height);return c.fromEquirectangularTexture(e,r),t.set(r,c),r.addEventListener("dispose",s),n(c.texture,r.mapping)}else return null}}return r}function s(r){let o=r.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function a(){t=new WeakMap}return{get:i,dispose:a}}var Wa=4,Kb=[.125,.215,.35,.446,.526,.582],zr=20,mD=256,Su=new Ml,Qb=new te,Y_=null,Z_=0,J_=0,K_=!1,gD=new N,Dl=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,n=0,i=.1,s=100,a={}){let{size:r=256,position:o=gD}=a;Y_=this._renderer.getRenderTarget(),Z_=this._renderer.getActiveCubeFace(),J_=this._renderer.getActiveMipmapLevel(),K_=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,o),n>0&&this._blur(l,0,0,n),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=tT(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$b(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(Y_,Z_,J_),this._renderer.xr.enabled=K_,t.scissorTest=!1,Cl(t,0,0,t.width,t.height)}_fromTexture(t,n){t.mapping===Xa||t.mapping===Ur?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Y_=this._renderer.getRenderTarget(),Z_=this._renderer.getActiveCubeFace(),J_=this._renderer.getActiveMipmapLevel(),K_=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=n||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:an,minFilter:an,generateMipmaps:!1,type:xs,format:Ii,colorSpace:Ar,depthBuffer:!1},s=jb(t,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=jb(t,n,i);let{_lodMax:a}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=_D(a)),this._blurMaterial=yD(a,t,n),this._ggxMaterial=vD(a,t,n)}return s}_compileMaterial(t){let n=new qe(new Vn,t);this._renderer.compile(n,Su)}_sceneToCubeUV(t,n,i,s,a){let l=new Dn(90,1,n,i),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,h=f.autoClear,p=f.toneMapping;f.getClearColor(Qb),f.toneMapping=Yi,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new qe(new hl,new Ba({name:"PMREM.Background",side:Hn,depthWrite:!1,depthTest:!1})));let S=this._backgroundBox,m=S.material,d=!1,_=t.background;_?_.isColor&&(m.color.copy(_),t.background=null,d=!0):(m.color.copy(Qb),d=!0);for(let v=0;v<6;v++){let x=v%3;x===0?(l.up.set(0,c[v],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x+u[v],a.y,a.z)):x===1?(l.up.set(0,0,c[v]),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y+u[v],a.z)):(l.up.set(0,c[v],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y,a.z+u[v]));let E=this._cubeSize;Cl(s,x*E,v>2?E:0,E,E),f.setRenderTarget(s),d&&f.render(S,l),f.render(t,l)}f.toneMapping=p,f.autoClear=h,t.background=_}_textureToCubeUV(t,n){let i=this._renderer,s=t.mapping===Xa||t.mapping===Ur;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=tT()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=$b());let a=s?this._cubemapMaterial:this._equirectMaterial,r=this._lodMeshes[0];r.material=a;let o=a.uniforms;o.envMap.value=t;let l=this._cubeSize;Cl(n,0,0,3*l,2*l),i.setRenderTarget(n),i.render(r,Su)}_applyPMREM(t){let n=this._renderer,i=n.autoClear;n.autoClear=!1;let s=this._lodMeshes.length;for(let a=1;a<s;a++)this._applyGGXFilter(t,a-1,a);n.autoClear=i}_applyGGXFilter(t,n,i){let s=this._renderer,a=this._pingPongRenderTarget,r=this._ggxMaterial,o=this._lodMeshes[i];o.material=r;let l=r.uniforms,c=i/(this._lodMeshes.length-1),u=n/(this._lodMeshes.length-1),f=Math.sqrt(c*c-u*u),h=0+c*1.25,p=f*h,{_lodMax:g}=this,S=this._sizeLods[i],m=3*S*(i>g-Wa?i-g+Wa:0),d=4*(this._cubeSize-S);l.envMap.value=t.texture,l.roughness.value=p,l.mipInt.value=g-n,Cl(a,m,d,3*S,2*S),s.setRenderTarget(a),s.render(o,Su),l.envMap.value=a.texture,l.roughness.value=0,l.mipInt.value=g-i,Cl(t,m,d,3*S,2*S),s.setRenderTarget(t),s.render(o,Su)}_blur(t,n,i,s,a){let r=this._pingPongRenderTarget;this._halfBlur(t,r,n,i,s,"latitudinal",a),this._halfBlur(r,t,i,i,s,"longitudinal",a)}_halfBlur(t,n,i,s,a,r,o){let l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&qt("blur direction must be either latitudinal or longitudinal!");let u=3,f=this._lodMeshes[s];f.material=c;let h=c.uniforms,p=this._sizeLods[i]-1,g=isFinite(a)?Math.PI/(2*p):2*Math.PI/(2*zr-1),S=a/g,m=isFinite(a)?1+Math.floor(u*S):zr;m>zr&&Zt(`sigmaRadians, ${a}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${zr}`);let d=[],_=0;for(let C=0;C<zr;++C){let U=C/S,b=Math.exp(-U*U/2);d.push(b),C===0?_+=b:C<m&&(_+=2*b)}for(let C=0;C<d.length;C++)d[C]=d[C]/_;h.envMap.value=t.texture,h.samples.value=m,h.weights.value=d,h.latitudinal.value=r==="latitudinal",o&&(h.poleAxis.value=o);let{_lodMax:v}=this;h.dTheta.value=g,h.mipInt.value=v-i;let x=this._sizeLods[s],E=3*x*(s>v-Wa?s-v+Wa:0),R=4*(this._cubeSize-x);Cl(n,E,R,3*x,2*x),l.setRenderTarget(n),l.render(f,Su)}};function _D(e){let t=[],n=[],i=[],s=e,a=e-Wa+1+Kb.length;for(let r=0;r<a;r++){let o=Math.pow(2,s);t.push(o);let l=1/o;r>e-Wa?l=Kb[r-e+Wa-1]:r===0&&(l=0),n.push(l);let c=1/(o-2),u=-c,f=1+c,h=[u,u,f,u,f,f,u,u,f,f,u,f],p=6,g=6,S=3,m=2,d=1,_=new Float32Array(S*g*p),v=new Float32Array(m*g*p),x=new Float32Array(d*g*p);for(let R=0;R<p;R++){let C=R%3*2/3-1,U=R>2?0:-1,b=[C,U,0,C+2/3,U,0,C+2/3,U+1,0,C,U,0,C+2/3,U+1,0,C,U+1,0];_.set(b,S*g*R),v.set(h,m*g*R);let M=[R,R,R,R,R,R];x.set(M,d*g*R)}let E=new Vn;E.setAttribute("position",new Tn(_,S)),E.setAttribute("uv",new Tn(v,m)),E.setAttribute("faceIndex",new Tn(x,d)),i.push(new qe(E,null)),s>Wa&&s--}return{lodMeshes:i,sizeLods:t,sigmas:n}}function jb(e,t,n){let i=new fi(e,t,n);return i.texture.mapping=mu,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Cl(e,t,n,i,s){e.viewport.set(t,n,i,s),e.scissor.set(t,n,i,s)}function vD(e,t,n){return new di({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:mD,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:vp(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 3.2: Transform view direction to hemisphere configuration
				vec3 Vh = normalize(vec3(alpha * V.x, alpha * V.y, V.z));

				// Section 4.1: Orthonormal basis
				float lensq = Vh.x * Vh.x + Vh.y * Vh.y;
				vec3 T1 = lensq > 0.0 ? vec3(-Vh.y, Vh.x, 0.0) / sqrt(lensq) : vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(Vh, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + Vh.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * Vh;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:vs,depthTest:!1,depthWrite:!1})}function yD(e,t,n){let i=new Float32Array(zr),s=new N(0,1,0);return new di({name:"SphericalGaussianBlur",defines:{n:zr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:vp(),fragmentShader:`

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
		`,blending:vs,depthTest:!1,depthWrite:!1})}function $b(){return new di({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:vp(),fragmentShader:`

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
		`,blending:vs,depthTest:!1,depthWrite:!1})}function tT(){return new di({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:vp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:vs,depthTest:!1,depthWrite:!1})}function vp(){return`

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
	`}function xD(e){let t=new WeakMap,n=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===Ad||l===wd,u=l===Xa||l===Ur;if(c||u){let f=t.get(o),h=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==h)return n===null&&(n=new Dl(e)),f=c?n.fromEquirectangular(o,f):n.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),f.texture;if(f!==void 0)return f.texture;{let p=o.image;return c&&p&&p.height>0||u&&p&&s(p)?(n===null&&(n=new Dl(e)),f=c?n.fromEquirectangular(o):n.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),o.addEventListener("dispose",a),f.texture):null}}}return o}function s(o){let l=0,c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function a(o){let l=o.target;l.removeEventListener("dispose",a);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function r(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:r}}function SD(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s=e.getExtension(i);return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);return s===null&&ol("WebGLRenderer: "+i+" extension not supported."),s}}}function MD(e,t,n,i){let s={},a=new WeakMap;function r(f){let h=f.target;h.index!==null&&t.remove(h.index);for(let g in h.attributes)t.remove(h.attributes[g]);h.removeEventListener("dispose",r),delete s[h.id];let p=a.get(h);p&&(t.remove(p),a.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,n.memory.geometries--}function o(f,h){return s[h.id]===!0||(h.addEventListener("dispose",r),s[h.id]=!0,n.memory.geometries++),h}function l(f){let h=f.attributes;for(let p in h)t.update(h[p],e.ARRAY_BUFFER)}function c(f){let h=[],p=f.index,g=f.attributes.position,S=0;if(p!==null){let _=p.array;S=p.version;for(let v=0,x=_.length;v<x;v+=3){let E=_[v+0],R=_[v+1],C=_[v+2];h.push(E,R,R,C,C,E)}}else if(g!==void 0){let _=g.array;S=g.version;for(let v=0,x=_.length/3-1;v<x;v+=3){let E=v+0,R=v+1,C=v+2;h.push(E,R,R,C,C,E)}}else return;let m=new(V_(h)?jc:Qc)(h,1);m.version=S;let d=a.get(f);d&&t.remove(d),a.set(f,m)}function u(f){let h=a.get(f);if(h){let p=f.index;p!==null&&h.version<p.version&&c(f)}else c(f);return a.get(f)}return{get:o,update:l,getWireframeAttribute:u}}function bD(e,t,n){let i;function s(h){i=h}let a,r;function o(h){a=h.type,r=h.bytesPerElement}function l(h,p){e.drawElements(i,p,a,h*r),n.update(p,i,1)}function c(h,p,g){g!==0&&(e.drawElementsInstanced(i,p,a,h*r,g),n.update(p,i,g))}function u(h,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,a,h,0,g);let m=0;for(let d=0;d<g;d++)m+=p[d];n.update(m,i,1)}function f(h,p,g,S){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<h.length;d++)c(h[d]/r,p[d],S[d]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,a,h,0,S,0,g);let d=0;for(let _=0;_<g;_++)d+=p[_]*S[_];n.update(d,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function TD(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,r,o){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=o*(a/3);break;case e.LINES:n.lines+=o*(a/2);break;case e.LINE_STRIP:n.lines+=o*(a-1);break;case e.LINE_LOOP:n.lines+=o*a;break;case e.POINTS:n.points+=o*a;break;default:qt("WebGLInfo: Unknown draw mode:",r);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function ED(e,t,n){let i=new WeakMap,s=new He;function a(r,o,l){let c=r.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,h=i.get(o);if(h===void 0||h.count!==f){let b=function(){C.dispose(),i.delete(o),o.removeEventListener("dispose",b)};h!==void 0&&h.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],v=0;p===!0&&(v=1),g===!0&&(v=2),S===!0&&(v=3);let x=o.attributes.position.count*v,E=1;x>t.maxTextureSize&&(E=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let R=new Float32Array(x*E*4*f),C=new Jc(R,x,E,f);C.type=Ji,C.needsUpdate=!0;let U=v*4;for(let M=0;M<f;M++){let D=m[M],B=d[M],z=_[M],q=x*E*4*M;for(let W=0;W<D.count;W++){let k=W*U;p===!0&&(s.fromBufferAttribute(D,W),R[q+k+0]=s.x,R[q+k+1]=s.y,R[q+k+2]=s.z,R[q+k+3]=0),g===!0&&(s.fromBufferAttribute(B,W),R[q+k+4]=s.x,R[q+k+5]=s.y,R[q+k+6]=s.z,R[q+k+7]=0),S===!0&&(s.fromBufferAttribute(z,W),R[q+k+8]=s.x,R[q+k+9]=s.y,R[q+k+10]=s.z,R[q+k+11]=z.itemSize===4?s.w:1)}}h={count:f,texture:C,size:new pt(x,E)},i.set(o,h),o.addEventListener("dispose",b)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",r.morphTexture,n);else{let p=0;for(let S=0;S<c.length;S++)p+=c[S];let g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(e,"morphTargetBaseInfluence",g),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",h.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",h.size)}return{update:a}}function AD(e,t,n,i){let s=new WeakMap;function a(l){let c=i.render.frame,u=l.geometry,f=t.get(l,u);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(n.update(l.instanceMatrix,e.ARRAY_BUFFER),l.instanceColor!==null&&n.update(l.instanceColor,e.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let h=l.skeleton;s.get(h)!==c&&(h.update(),s.set(h,c))}return f}function r(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),n.remove(c.instanceMatrix),c.instanceColor!==null&&n.remove(c.instanceColor)}return{update:a,dispose:r}}var wD={[T_]:"LINEAR_TONE_MAPPING",[E_]:"REINHARD_TONE_MAPPING",[A_]:"CINEON_TONE_MAPPING",[w_]:"ACES_FILMIC_TONE_MAPPING",[R_]:"AGX_TONE_MAPPING",[pu]:"NEUTRAL_TONE_MAPPING",[C_]:"CUSTOM_TONE_MAPPING"};function CD(e,t,n,i,s){let a=new fi(t,n,{type:e,depthBuffer:i,stencilBuffer:s}),r=new fi(t,n,{type:xs,depthBuffer:!1,stencilBuffer:!1}),o=new Vn;o.setAttribute("position",new tn([-1,3,0,-1,-1,0,3,-1,0],3)),o.setAttribute("uv",new tn([0,2,0,0,2,0],2));let l=new ad({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),c=new qe(o,l),u=new Ml(-1,1,1,-1,0,1),f=null,h=null,p=!1,g,S=null,m=[],d=!1;this.setSize=function(_,v){a.setSize(_,v),r.setSize(_,v);for(let x=0;x<m.length;x++){let E=m[x];E.setSize&&E.setSize(_,v)}},this.setEffects=function(_){m=_,d=m.length>0&&m[0].isRenderPass===!0;let v=a.width,x=a.height;for(let E=0;E<m.length;E++){let R=m[E];R.setSize&&R.setSize(v,x)}},this.begin=function(_,v){if(p||_.toneMapping===Yi&&m.length===0)return!1;if(S=v,v!==null){let x=v.width,E=v.height;(a.width!==x||a.height!==E)&&this.setSize(x,E)}return d===!1&&_.setRenderTarget(a),g=_.toneMapping,_.toneMapping=Yi,!0},this.hasRenderPass=function(){return d},this.end=function(_,v){_.toneMapping=g,p=!0;let x=a,E=r;for(let R=0;R<m.length;R++){let C=m[R];if(C.enabled!==!1&&(C.render(_,E,x,v),C.needsSwap!==!1)){let U=x;x=E,E=U}}if(f!==_.outputColorSpace||h!==_.toneMapping){f=_.outputColorSpace,h=_.toneMapping,l.defines={},fe.getTransfer(f)===xe&&(l.defines.SRGB_TRANSFER="");let R=wD[h];R&&(l.defines[R]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=x.texture,_.setRenderTarget(S),_.render(c,u),S=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),r.dispose(),o.dispose(),l.dispose()}}var yT=new Bn,$_=new Fa(1,1),xT=new Jc,ST=new Qf,MT=new tu,eT=[],nT=[],iT=new Float32Array(16),sT=new Float32Array(9),aT=new Float32Array(4);function Nl(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,a=eT[s];if(a===void 0&&(a=new Float32Array(s),eT[s]=a),t!==0){i.toArray(a,0);for(let r=1,o=0;r!==t;++r)o+=n,e[r].toArray(a,o)}return a}function rn(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function on(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function yp(e,t){let n=nT[t];n===void 0&&(n=new Int32Array(t),nT[t]=n);for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function RD(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function DD(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(rn(n,t))return;e.uniform2fv(this.addr,t),on(n,t)}}function ND(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(rn(n,t))return;e.uniform3fv(this.addr,t),on(n,t)}}function UD(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(rn(n,t))return;e.uniform4fv(this.addr,t),on(n,t)}}function LD(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(rn(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),on(n,t)}else{if(rn(n,i))return;aT.set(i),e.uniformMatrix2fv(this.addr,!1,aT),on(n,i)}}function ID(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(rn(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),on(n,t)}else{if(rn(n,i))return;sT.set(i),e.uniformMatrix3fv(this.addr,!1,sT),on(n,i)}}function OD(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(rn(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),on(n,t)}else{if(rn(n,i))return;iT.set(i),e.uniformMatrix4fv(this.addr,!1,iT),on(n,i)}}function PD(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function zD(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(rn(n,t))return;e.uniform2iv(this.addr,t),on(n,t)}}function BD(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(rn(n,t))return;e.uniform3iv(this.addr,t),on(n,t)}}function FD(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(rn(n,t))return;e.uniform4iv(this.addr,t),on(n,t)}}function VD(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function HD(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(rn(n,t))return;e.uniform2uiv(this.addr,t),on(n,t)}}function GD(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(rn(n,t))return;e.uniform3uiv(this.addr,t),on(n,t)}}function kD(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(rn(n,t))return;e.uniform4uiv(this.addr,t),on(n,t)}}function XD(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s);let a;this.type===e.SAMPLER_2D_SHADOW?($_.compareFunction=n.isReversedDepthBuffer()?pp:dp,a=$_):a=yT,n.setTexture2D(t||a,s)}function qD(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture3D(t||ST,s)}function WD(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTextureCube(t||MT,s)}function YD(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture2DArray(t||xT,s)}function ZD(e){switch(e){case 5126:return RD;case 35664:return DD;case 35665:return ND;case 35666:return UD;case 35674:return LD;case 35675:return ID;case 35676:return OD;case 5124:case 35670:return PD;case 35667:case 35671:return zD;case 35668:case 35672:return BD;case 35669:case 35673:return FD;case 5125:return VD;case 36294:return HD;case 36295:return GD;case 36296:return kD;case 35678:case 36198:case 36298:case 36306:case 35682:return XD;case 35679:case 36299:case 36307:return qD;case 35680:case 36300:case 36308:case 36293:return WD;case 36289:case 36303:case 36311:case 36292:return YD}}function JD(e,t){e.uniform1fv(this.addr,t)}function KD(e,t){let n=Nl(t,this.size,2);e.uniform2fv(this.addr,n)}function QD(e,t){let n=Nl(t,this.size,3);e.uniform3fv(this.addr,n)}function jD(e,t){let n=Nl(t,this.size,4);e.uniform4fv(this.addr,n)}function $D(e,t){let n=Nl(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function tN(e,t){let n=Nl(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function eN(e,t){let n=Nl(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function nN(e,t){e.uniform1iv(this.addr,t)}function iN(e,t){e.uniform2iv(this.addr,t)}function sN(e,t){e.uniform3iv(this.addr,t)}function aN(e,t){e.uniform4iv(this.addr,t)}function rN(e,t){e.uniform1uiv(this.addr,t)}function oN(e,t){e.uniform2uiv(this.addr,t)}function lN(e,t){e.uniform3uiv(this.addr,t)}function cN(e,t){e.uniform4uiv(this.addr,t)}function uN(e,t,n){let i=this.cache,s=t.length,a=yp(n,s);rn(i,a)||(e.uniform1iv(this.addr,a),on(i,a));let r;this.type===e.SAMPLER_2D_SHADOW?r=$_:r=yT;for(let o=0;o!==s;++o)n.setTexture2D(t[o]||r,a[o])}function hN(e,t,n){let i=this.cache,s=t.length,a=yp(n,s);rn(i,a)||(e.uniform1iv(this.addr,a),on(i,a));for(let r=0;r!==s;++r)n.setTexture3D(t[r]||ST,a[r])}function fN(e,t,n){let i=this.cache,s=t.length,a=yp(n,s);rn(i,a)||(e.uniform1iv(this.addr,a),on(i,a));for(let r=0;r!==s;++r)n.setTextureCube(t[r]||MT,a[r])}function dN(e,t,n){let i=this.cache,s=t.length,a=yp(n,s);rn(i,a)||(e.uniform1iv(this.addr,a),on(i,a));for(let r=0;r!==s;++r)n.setTexture2DArray(t[r]||xT,a[r])}function pN(e){switch(e){case 5126:return JD;case 35664:return KD;case 35665:return QD;case 35666:return jD;case 35674:return $D;case 35675:return tN;case 35676:return eN;case 5124:case 35670:return nN;case 35667:case 35671:return iN;case 35668:case 35672:return sN;case 35669:case 35673:return aN;case 5125:return rN;case 36294:return oN;case 36295:return lN;case 36296:return cN;case 35678:case 36198:case 36298:case 36306:case 35682:return uN;case 35679:case 36299:case 36307:return hN;case 35680:case 36300:case 36308:case 36293:return fN;case 36289:case 36303:case 36311:case 36292:return dN}}var tv=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.setValue=ZD(n.type)}},ev=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=pN(n.type)}},nv=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,i){let s=this.seq;for(let a=0,r=s.length;a!==r;++a){let o=s[a];o.setValue(t,n[o.id],i)}}},Q_=/(\w+)(\])?(\[|\.)?/g;function rT(e,t){e.seq.push(t),e.map[t.id]=t}function mN(e,t,n){let i=e.name,s=i.length;for(Q_.lastIndex=0;;){let a=Q_.exec(i),r=Q_.lastIndex,o=a[1],l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===s){rT(n,c===void 0?new tv(o,e,t):new ev(o,e,t));break}else{let f=n.map[o];f===void 0&&(f=new nv(o),rT(n,f)),n=f}}}var Rl=class{constructor(t,n){this.seq=[],this.map={};let i=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let o=t.getActiveUniform(n,r),l=t.getUniformLocation(n,o.name);mN(o,l,this)}let s=[],a=[];for(let r of this.seq)r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(r):a.push(r);s.length>0&&(this.seq=s.concat(a))}setValue(t,n,i,s){let a=this.map[n];a!==void 0&&a.setValue(t,i,s)}setOptional(t,n,i){let s=n[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,n,i,s){for(let a=0,r=n.length;a!==r;++a){let o=n[a],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,n){let i=[];for(let s=0,a=t.length;s!==a;++s){let r=t[s];r.id in n&&i.push(r)}return i}};function oT(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var gN=37297,_N=0;function vN(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let r=s;r<a;r++){let o=r+1;i.push(`${o===t?">":" "} ${o}: ${n[r]}`)}return i.join(`
`)}var lT=new $t;function yN(e){fe._getMatrix(lT,fe.workingColorSpace,e);let t=`mat3( ${lT.elements.map(n=>n.toFixed(4))} )`;switch(fe.getTransfer(e)){case Wc:return[t,"LinearTransferOETF"];case xe:return[t,"sRGBTransferOETF"];default:return Zt("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function cT(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),a=(e.getShaderInfoLog(t)||"").trim();if(i&&a==="")return"";let r=/ERROR: 0:(\d+)/.exec(a);if(r){let o=parseInt(r[1]);return n.toUpperCase()+`

`+a+`

`+vN(e.getShaderSource(t),o)}else return a}function xN(e,t){let n=yN(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}var SN={[T_]:"Linear",[E_]:"Reinhard",[A_]:"Cineon",[w_]:"ACESFilmic",[R_]:"AgX",[pu]:"Neutral",[C_]:"Custom"};function MN(e,t){let n=SN[t];return n===void 0?(Zt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var gp=new N;function bN(){fe.getLuminanceCoefficients(gp);let e=gp.x.toFixed(4),t=gp.y.toFixed(4),n=gp.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function TN(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(bu).join(`
`)}function EN(e){let t=[];for(let n in e){let i=e[n];i!==!1&&t.push("#define "+n+" "+i)}return t.join(`
`)}function AN(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let a=e.getActiveAttrib(t,s),r=a.name,o=1;a.type===e.FLOAT_MAT2&&(o=2),a.type===e.FLOAT_MAT3&&(o=3),a.type===e.FLOAT_MAT4&&(o=4),n[r]={type:a.type,location:e.getAttribLocation(t,r),locationSize:o}}return n}function bu(e){return e!==""}function uT(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function hT(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var wN=/^[ \t]*#include +<([\w\d./]+)>/gm;function iv(e){return e.replace(wN,RN)}var CN=new Map;function RN(e,t){let n=ee[t];if(n===void 0){let i=CN.get(t);if(i!==void 0)n=ee[i],Zt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return iv(n)}var DN=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fT(e){return e.replace(DN,NN)}function NN(e,t,n,i){let s="";for(let a=parseInt(t);a<parseInt(n);a++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function dT(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var UN={[du]:"SHADOWMAP_TYPE_PCF",[Tl]:"SHADOWMAP_TYPE_VSM"};function LN(e){return UN[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var IN={[Xa]:"ENVMAP_TYPE_CUBE",[Ur]:"ENVMAP_TYPE_CUBE",[mu]:"ENVMAP_TYPE_CUBE_UV"};function ON(e){return e.envMap===!1?"ENVMAP_TYPE_CUBE":IN[e.envMapMode]||"ENVMAP_TYPE_CUBE"}var PN={[Ur]:"ENVMAP_MODE_REFRACTION"};function zN(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":PN[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var BN={[b_]:"ENVMAP_BLENDING_MULTIPLY",[Db]:"ENVMAP_BLENDING_MIX",[Nb]:"ENVMAP_BLENDING_ADD"};function FN(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":BN[e.combine]||"ENVMAP_BLENDING_NONE"}function VN(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function HN(e,t,n,i){let s=e.getContext(),a=n.defines,r=n.vertexShader,o=n.fragmentShader,l=LN(n),c=ON(n),u=zN(n),f=FN(n),h=VN(n),p=TN(n),g=EN(a),S=s.createProgram(),m,d,_=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(m=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(bu).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(bu).join(`
`),d.length>0&&(d+=`
`)):(m=[dT(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(bu).join(`
`),d=[dT(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+u:"",n.envMap?"#define "+f:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Yi?"#define TONE_MAPPING":"",n.toneMapping!==Yi?ee.tonemapping_pars_fragment:"",n.toneMapping!==Yi?MN("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",ee.colorspace_pars_fragment,xN("linearToOutputTexel",n.outputColorSpace),bN(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(bu).join(`
`)),r=iv(r),r=uT(r,n),r=hT(r,n),o=iv(o),o=uT(o,n),o=hT(o,n),r=fT(r),o=fT(o),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",n.glslVersion===F_?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===F_?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let v=_+m+r,x=_+d+o,E=oT(s,s.VERTEX_SHADER,v),R=oT(s,s.FRAGMENT_SHADER,x);s.attachShader(S,E),s.attachShader(S,R),n.index0AttributeName!==void 0?s.bindAttribLocation(S,0,n.index0AttributeName):n.morphTargets===!0&&s.bindAttribLocation(S,0,"position"),s.linkProgram(S);function C(D){if(e.debug.checkShaderErrors){let B=s.getProgramInfoLog(S)||"",z=s.getShaderInfoLog(E)||"",q=s.getShaderInfoLog(R)||"",W=B.trim(),k=z.trim(),H=q.trim(),Q=!0,gt=!0;if(s.getProgramParameter(S,s.LINK_STATUS)===!1)if(Q=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(s,S,E,R);else{let lt=cT(s,E,"vertex"),mt=cT(s,R,"fragment");qt("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(S,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+W+`
`+lt+`
`+mt)}else W!==""?Zt("WebGLProgram: Program Info Log:",W):(k===""||H==="")&&(gt=!1);gt&&(D.diagnostics={runnable:Q,programLog:W,vertexShader:{log:k,prefix:m},fragmentShader:{log:H,prefix:d}})}s.deleteShader(E),s.deleteShader(R),U=new Rl(s,S),b=AN(s,S)}let U;this.getUniforms=function(){return U===void 0&&C(this),U};let b;this.getAttributes=function(){return b===void 0&&C(this),b};let M=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(S,gN)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(S),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=_N++,this.cacheKey=t,this.usedTimes=1,this.program=S,this.vertexShader=E,this.fragmentShader=R,this}var GN=0,sv=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let n=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(n),a=this._getShaderStage(i),r=this._getShaderCacheForMaterial(t);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(a)===!1&&(r.add(a),a.usedTimes++),this}remove(t){let n=this.materialCache.get(t);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let n=this.materialCache,i=n.get(t);return i===void 0&&(i=new Set,n.set(t,i)),i}_getShaderStage(t){let n=this.shaderCache,i=n.get(t);return i===void 0&&(i=new av(t),n.set(t,i)),i}},av=class{constructor(t){this.id=GN++,this.code=t,this.usedTimes=0}};function kN(e,t,n,i,s,a,r){let o=new ul,l=new sv,c=new Set,u=[],f=new Map,h=s.logarithmicDepthBuffer,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function S(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,M,D,B,z){let q=B.fog,W=z.geometry,k=b.isMeshStandardMaterial?B.environment:null,H=(b.isMeshStandardMaterial?n:t).get(b.envMap||k),Q=H&&H.mapping===mu?H.image.height:null,gt=g[b.type];b.precision!==null&&(p=s.getMaxPrecision(b.precision),p!==b.precision&&Zt("WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));let lt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,mt=lt!==void 0?lt.length:0,Ot=0;W.morphAttributes.position!==void 0&&(Ot=1),W.morphAttributes.normal!==void 0&&(Ot=2),W.morphAttributes.color!==void 0&&(Ot=3);let Xt,me,de,Z;if(gt){let ue=Ms[gt];Xt=ue.vertexShader,me=ue.fragmentShader}else Xt=b.vertexShader,me=b.fragmentShader,l.update(b),de=l.getVertexShaderID(b),Z=l.getFragmentShaderID(b);let et=e.getRenderTarget(),Et=e.state.buffers.depth.getReversed(),Ht=z.isInstancedMesh===!0,At=z.isBatchedMesh===!0,ne=!!b.map,re=!!b.matcap,Jt=!!H,tt=!!b.aoMap,it=!!b.lightMap,nt=!!b.bumpMap,yt=!!b.normalMap,w=!!b.displacementMap,zt=!!b.emissiveMap,vt=!!b.metalnessMap,Pt=!!b.roughnessMap,ct=b.anisotropy>0,A=b.clearcoat>0,y=b.dispersion>0,I=b.iridescence>0,X=b.sheen>0,j=b.transmission>0,Y=ct&&!!b.anisotropyMap,Dt=A&&!!b.clearcoatMap,ht=A&&!!b.clearcoatNormalMap,Ct=A&&!!b.clearcoatRoughnessMap,Bt=I&&!!b.iridescenceMap,st=I&&!!b.iridescenceThicknessMap,J=X&&!!b.sheenColorMap,Rt=X&&!!b.sheenRoughnessMap,Ut=!!b.specularMap,dt=!!b.specularColorMap,Qt=!!b.specularIntensityMap,L=j&&!!b.transmissionMap,ot=j&&!!b.thicknessMap,at=!!b.gradientMap,St=!!b.alphaMap,rt=b.alphaTest>0,$=!!b.alphaHash,ut=!!b.extensions,Wt=Yi;b.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(Wt=e.toneMapping);let Se={shaderID:gt,shaderType:b.type,shaderName:b.name,vertexShader:Xt,fragmentShader:me,defines:b.defines,customVertexShaderID:de,customFragmentShaderID:Z,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:At,batchingColor:At&&z._colorsTexture!==null,instancing:Ht,instancingColor:Ht&&z.instanceColor!==null,instancingMorph:Ht&&z.morphTexture!==null,outputColorSpace:et===null?e.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:Ar,alphaToCoverage:!!b.alphaToCoverage,map:ne,matcap:re,envMap:Jt,envMapMode:Jt&&H.mapping,envMapCubeUVHeight:Q,aoMap:tt,lightMap:it,bumpMap:nt,normalMap:yt,displacementMap:w,emissiveMap:zt,normalMapObjectSpace:yt&&b.normalMapType===Ib,normalMapTangentSpace:yt&&b.normalMapType===B_,metalnessMap:vt,roughnessMap:Pt,anisotropy:ct,anisotropyMap:Y,clearcoat:A,clearcoatMap:Dt,clearcoatNormalMap:ht,clearcoatRoughnessMap:Ct,dispersion:y,iridescence:I,iridescenceMap:Bt,iridescenceThicknessMap:st,sheen:X,sheenColorMap:J,sheenRoughnessMap:Rt,specularMap:Ut,specularColorMap:dt,specularIntensityMap:Qt,transmission:j,transmissionMap:L,thicknessMap:ot,gradientMap:at,opaque:b.transparent===!1&&b.blending===Tr&&b.alphaToCoverage===!1,alphaMap:St,alphaTest:rt,alphaHash:$,combine:b.combine,mapUv:ne&&S(b.map.channel),aoMapUv:tt&&S(b.aoMap.channel),lightMapUv:it&&S(b.lightMap.channel),bumpMapUv:nt&&S(b.bumpMap.channel),normalMapUv:yt&&S(b.normalMap.channel),displacementMapUv:w&&S(b.displacementMap.channel),emissiveMapUv:zt&&S(b.emissiveMap.channel),metalnessMapUv:vt&&S(b.metalnessMap.channel),roughnessMapUv:Pt&&S(b.roughnessMap.channel),anisotropyMapUv:Y&&S(b.anisotropyMap.channel),clearcoatMapUv:Dt&&S(b.clearcoatMap.channel),clearcoatNormalMapUv:ht&&S(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ct&&S(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Bt&&S(b.iridescenceMap.channel),iridescenceThicknessMapUv:st&&S(b.iridescenceThicknessMap.channel),sheenColorMapUv:J&&S(b.sheenColorMap.channel),sheenRoughnessMapUv:Rt&&S(b.sheenRoughnessMap.channel),specularMapUv:Ut&&S(b.specularMap.channel),specularColorMapUv:dt&&S(b.specularColorMap.channel),specularIntensityMapUv:Qt&&S(b.specularIntensityMap.channel),transmissionMapUv:L&&S(b.transmissionMap.channel),thicknessMapUv:ot&&S(b.thicknessMap.channel),alphaMapUv:St&&S(b.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(yt||ct),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!W.attributes.uv&&(ne||St),fog:!!q,useFog:b.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Et,skinning:z.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:mt,morphTextureStride:Ot,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:e.shadowMap.enabled&&D.length>0,shadowMapType:e.shadowMap.type,toneMapping:Wt,decodeVideoTexture:ne&&b.map.isVideoTexture===!0&&fe.getTransfer(b.map.colorSpace)===xe,decodeVideoTextureEmissive:zt&&b.emissiveMap.isVideoTexture===!0&&fe.getTransfer(b.emissiveMap.colorSpace)===xe,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===gi,flipSided:b.side===Hn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:ut&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ut&&b.extensions.multiDraw===!0||At)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Se.vertexUv1s=c.has(1),Se.vertexUv2s=c.has(2),Se.vertexUv3s=c.has(3),c.clear(),Se}function d(b){let M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(let D in b.defines)M.push(D),M.push(b.defines[D]);return b.isRawShaderMaterial===!1&&(_(M,b),v(M,b),M.push(e.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function _(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function v(b,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),b.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),b.push(o.mask)}function x(b){let M=g[b.type],D;if(M){let B=Ms[M];D=Xb.clone(B.uniforms)}else D=b.uniforms;return D}function E(b,M){let D=f.get(M);return D!==void 0?++D.usedTimes:(D=new HN(e,M,b,a),u.push(D),f.set(M,D)),D}function R(b){if(--b.usedTimes===0){let M=u.indexOf(b);u[M]=u[u.length-1],u.pop(),f.delete(b.cacheKey),b.destroy()}}function C(b){l.remove(b)}function U(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:x,acquireProgram:E,releaseProgram:R,releaseShaderCache:C,programs:u,dispose:U}}function XN(){let e=new WeakMap;function t(r){return e.has(r)}function n(r){let o=e.get(r);return o===void 0&&(o={},e.set(r,o)),o}function i(r){e.delete(r)}function s(r,o,l){e.get(r)[o]=l}function a(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:a}}function qN(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.z!==t.z?e.z-t.z:e.id-t.id}function pT(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function mT(){let e=[],t=0,n=[],i=[],s=[];function a(){t=0,n.length=0,i.length=0,s.length=0}function r(f,h,p,g,S,m){let d=e[t];return d===void 0?(d={id:f.id,object:f,geometry:h,material:p,groupOrder:g,renderOrder:f.renderOrder,z:S,group:m},e[t]=d):(d.id=f.id,d.object=f,d.geometry=h,d.material=p,d.groupOrder=g,d.renderOrder=f.renderOrder,d.z=S,d.group=m),t++,d}function o(f,h,p,g,S,m){let d=r(f,h,p,g,S,m);p.transmission>0?i.push(d):p.transparent===!0?s.push(d):n.push(d)}function l(f,h,p,g,S,m){let d=r(f,h,p,g,S,m);p.transmission>0?i.unshift(d):p.transparent===!0?s.unshift(d):n.unshift(d)}function c(f,h){n.length>1&&n.sort(f||qN),i.length>1&&i.sort(h||pT),s.length>1&&s.sort(h||pT)}function u(){for(let f=t,h=e.length;f<h;f++){let p=e[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:n,transmissive:i,transparent:s,init:a,push:o,unshift:l,finish:u,sort:c}}function WN(){let e=new WeakMap;function t(i,s){let a=e.get(i),r;return a===void 0?(r=new mT,e.set(i,[r])):s>=a.length?(r=new mT,a.push(r)):r=a[s],r}function n(){e=new WeakMap}return{get:t,dispose:n}}function YN(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={direction:new N,color:new te};break;case"SpotLight":n={position:new N,direction:new N,color:new te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new N,color:new te,distance:0,decay:0};break;case"HemisphereLight":n={direction:new N,skyColor:new te,groundColor:new te};break;case"RectAreaLight":n={color:new te,position:new N,halfWidth:new N,halfHeight:new N};break}return e[t.id]=n,n}}}function ZN(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}var JN=0;function KN(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function QN(e){let t=new YN,n=ZN(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new N);let s=new N,a=new Oe,r=new Oe;function o(c){let u=0,f=0,h=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let p=0,g=0,S=0,m=0,d=0,_=0,v=0,x=0,E=0,R=0,C=0;c.sort(KN);for(let b=0,M=c.length;b<M;b++){let D=c[b],B=D.color,z=D.intensity,q=D.distance,W=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Lr?W=D.shadow.map.texture:W=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)u+=B.r*z,f+=B.g*z,h+=B.b*z;else if(D.isLightProbe){for(let k=0;k<9;k++)i.probe[k].addScaledVector(D.sh.coefficients[k],z);C++}else if(D.isDirectionalLight){let k=t.get(D);if(k.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let H=D.shadow,Q=n.get(D);Q.shadowIntensity=H.intensity,Q.shadowBias=H.bias,Q.shadowNormalBias=H.normalBias,Q.shadowRadius=H.radius,Q.shadowMapSize=H.mapSize,i.directionalShadow[p]=Q,i.directionalShadowMap[p]=W,i.directionalShadowMatrix[p]=D.shadow.matrix,_++}i.directional[p]=k,p++}else if(D.isSpotLight){let k=t.get(D);k.position.setFromMatrixPosition(D.matrixWorld),k.color.copy(B).multiplyScalar(z),k.distance=q,k.coneCos=Math.cos(D.angle),k.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),k.decay=D.decay,i.spot[S]=k;let H=D.shadow;if(D.map&&(i.spotLightMap[E]=D.map,E++,H.updateMatrices(D),D.castShadow&&R++),i.spotLightMatrix[S]=H.matrix,D.castShadow){let Q=n.get(D);Q.shadowIntensity=H.intensity,Q.shadowBias=H.bias,Q.shadowNormalBias=H.normalBias,Q.shadowRadius=H.radius,Q.shadowMapSize=H.mapSize,i.spotShadow[S]=Q,i.spotShadowMap[S]=W,x++}S++}else if(D.isRectAreaLight){let k=t.get(D);k.color.copy(B).multiplyScalar(z),k.halfWidth.set(D.width*.5,0,0),k.halfHeight.set(0,D.height*.5,0),i.rectArea[m]=k,m++}else if(D.isPointLight){let k=t.get(D);if(k.color.copy(D.color).multiplyScalar(D.intensity),k.distance=D.distance,k.decay=D.decay,D.castShadow){let H=D.shadow,Q=n.get(D);Q.shadowIntensity=H.intensity,Q.shadowBias=H.bias,Q.shadowNormalBias=H.normalBias,Q.shadowRadius=H.radius,Q.shadowMapSize=H.mapSize,Q.shadowCameraNear=H.camera.near,Q.shadowCameraFar=H.camera.far,i.pointShadow[g]=Q,i.pointShadowMap[g]=W,i.pointShadowMatrix[g]=D.shadow.matrix,v++}i.point[g]=k,g++}else if(D.isHemisphereLight){let k=t.get(D);k.skyColor.copy(D.color).multiplyScalar(z),k.groundColor.copy(D.groundColor).multiplyScalar(z),i.hemi[d]=k,d++}}m>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Mt.LTC_FLOAT_1,i.rectAreaLTC2=Mt.LTC_FLOAT_2):(i.rectAreaLTC1=Mt.LTC_HALF_1,i.rectAreaLTC2=Mt.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=h;let U=i.hash;(U.directionalLength!==p||U.pointLength!==g||U.spotLength!==S||U.rectAreaLength!==m||U.hemiLength!==d||U.numDirectionalShadows!==_||U.numPointShadows!==v||U.numSpotShadows!==x||U.numSpotMaps!==E||U.numLightProbes!==C)&&(i.directional.length=p,i.spot.length=S,i.rectArea.length=m,i.point.length=g,i.hemi.length=d,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=x+E-R,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=C,U.directionalLength=p,U.pointLength=g,U.spotLength=S,U.rectAreaLength=m,U.hemiLength=d,U.numDirectionalShadows=_,U.numPointShadows=v,U.numSpotShadows=x,U.numSpotMaps=E,U.numLightProbes=C,i.version=JN++)}function l(c,u){let f=0,h=0,p=0,g=0,S=0,m=u.matrixWorldInverse;for(let d=0,_=c.length;d<_;d++){let v=c[d];if(v.isDirectionalLight){let x=i.directional[f];x.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),f++}else if(v.isSpotLight){let x=i.spot[p];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),p++}else if(v.isRectAreaLight){let x=i.rectArea[g];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),r.identity(),a.copy(v.matrixWorld),a.premultiply(m),r.extractRotation(a),x.halfWidth.set(v.width*.5,0,0),x.halfHeight.set(0,v.height*.5,0),x.halfWidth.applyMatrix4(r),x.halfHeight.applyMatrix4(r),g++}else if(v.isPointLight){let x=i.point[h];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),h++}else if(v.isHemisphereLight){let x=i.hemi[S];x.direction.setFromMatrixPosition(v.matrixWorld),x.direction.transformDirection(m),S++}}}return{setup:o,setupView:l,state:i}}function gT(e){let t=new QN(e),n=[],i=[];function s(u){c.camera=u,n.length=0,i.length=0}function a(u){n.push(u)}function r(u){i.push(u)}function o(){t.setup(n)}function l(u){t.setupView(n,u)}let c={lightsArray:n,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:a,pushShadow:r}}function jN(e){let t=new WeakMap;function n(s,a=0){let r=t.get(s),o;return r===void 0?(o=new gT(e),t.set(s,[o])):a>=r.length?(o=new gT(e),r.push(o)):o=r[a],o}function i(){t=new WeakMap}return{get:n,dispose:i}}var $N=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,tU=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,eU=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],nU=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],_T=new Oe,Mu=new N,j_=new N;function iU(e,t,n){let i=new ml,s=new pt,a=new pt,r=new He,o=new rd,l=new od,c={},u=n.maxTextureSize,f={[Zs]:Hn,[Hn]:Zs,[gi]:gi},h=new di({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:$N,fragmentShader:tU}),p=h.clone();p.defines.HORIZONTAL_PASS=1;let g=new Vn;g.setAttribute("position",new Tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new qe(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=du;let d=this.type;this.render=function(R,C,U){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;R.type===hb&&(Zt("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),R.type=du);let b=e.getRenderTarget(),M=e.getActiveCubeFace(),D=e.getActiveMipmapLevel(),B=e.state;B.setBlending(vs),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let z=d!==this.type;z&&C.traverse(function(q){q.material&&(Array.isArray(q.material)?q.material.forEach(W=>W.needsUpdate=!0):q.material.needsUpdate=!0)});for(let q=0,W=R.length;q<W;q++){let k=R[q],H=k.shadow;if(H===void 0){Zt("WebGLShadowMap:",k,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let Q=H.getFrameExtents();if(s.multiply(Q),a.copy(H.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(a.x=Math.floor(u/Q.x),s.x=a.x*Q.x,H.mapSize.x=a.x),s.y>u&&(a.y=Math.floor(u/Q.y),s.y=a.y*Q.y,H.mapSize.y=a.y)),H.map===null||z===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Tl){if(k.isPointLight){Zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new fi(s.x,s.y,{format:Lr,type:xs,minFilter:an,magFilter:an,generateMipmaps:!1}),H.map.texture.name=k.name+".shadowMap",H.map.depthTexture=new Fa(s.x,s.y,Ji),H.map.depthTexture.name=k.name+".shadowMapDepth",H.map.depthTexture.format=_s,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=mn,H.map.depthTexture.magFilter=mn}else{k.isPointLight?(H.map=new eu(s.x),H.map.depthTexture=new $f(s.x,Zi)):(H.map=new fi(s.x,s.y),H.map.depthTexture=new Fa(s.x,s.y,Zi)),H.map.depthTexture.name=k.name+".shadowMap",H.map.depthTexture.format=_s;let lt=e.state.buffers.depth.getReversed();this.type===du?(H.map.depthTexture.compareFunction=lt?pp:dp,H.map.depthTexture.minFilter=an,H.map.depthTexture.magFilter=an):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=mn,H.map.depthTexture.magFilter=mn)}H.camera.updateProjectionMatrix()}let gt=H.map.isWebGLCubeRenderTarget?6:1;for(let lt=0;lt<gt;lt++){if(H.map.isWebGLCubeRenderTarget)e.setRenderTarget(H.map,lt),e.clear();else{lt===0&&(e.setRenderTarget(H.map),e.clear());let mt=H.getViewport(lt);r.set(a.x*mt.x,a.y*mt.y,a.x*mt.z,a.y*mt.w),B.viewport(r)}if(k.isPointLight){let mt=H.camera,Ot=H.matrix,Xt=k.distance||mt.far;Xt!==mt.far&&(mt.far=Xt,mt.updateProjectionMatrix()),Mu.setFromMatrixPosition(k.matrixWorld),mt.position.copy(Mu),j_.copy(mt.position),j_.add(eU[lt]),mt.up.copy(nU[lt]),mt.lookAt(j_),mt.updateMatrixWorld(),Ot.makeTranslation(-Mu.x,-Mu.y,-Mu.z),_T.multiplyMatrices(mt.projectionMatrix,mt.matrixWorldInverse),H._frustum.setFromProjectionMatrix(_T,mt.coordinateSystem,mt.reversedDepth)}else H.updateMatrices(k);i=H.getFrustum(),x(C,U,H.camera,k,this.type)}H.isPointLightShadow!==!0&&this.type===Tl&&_(H,U),H.needsUpdate=!1}d=this.type,m.needsUpdate=!1,e.setRenderTarget(b,M,D)};function _(R,C){let U=t.update(S);h.defines.VSM_SAMPLES!==R.blurSamples&&(h.defines.VSM_SAMPLES=R.blurSamples,p.defines.VSM_SAMPLES=R.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new fi(s.x,s.y,{format:Lr,type:xs})),h.uniforms.shadow_pass.value=R.map.depthTexture,h.uniforms.resolution.value=R.mapSize,h.uniforms.radius.value=R.radius,e.setRenderTarget(R.mapPass),e.clear(),e.renderBufferDirect(C,null,U,h,S,null),p.uniforms.shadow_pass.value=R.mapPass.texture,p.uniforms.resolution.value=R.mapSize,p.uniforms.radius.value=R.radius,e.setRenderTarget(R.map),e.clear(),e.renderBufferDirect(C,null,U,p,S,null)}function v(R,C,U,b){let M=null,D=U.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(D!==void 0)M=D;else if(M=U.isPointLight===!0?l:o,e.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let B=M.uuid,z=C.uuid,q=c[B];q===void 0&&(q={},c[B]=q);let W=q[z];W===void 0&&(W=M.clone(),q[z]=W,C.addEventListener("dispose",E)),M=W}if(M.visible=C.visible,M.wireframe=C.wireframe,b===Tl?M.side=C.shadowSide!==null?C.shadowSide:C.side:M.side=C.shadowSide!==null?C.shadowSide:f[C.side],M.alphaMap=C.alphaMap,M.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,M.map=C.map,M.clipShadows=C.clipShadows,M.clippingPlanes=C.clippingPlanes,M.clipIntersection=C.clipIntersection,M.displacementMap=C.displacementMap,M.displacementScale=C.displacementScale,M.displacementBias=C.displacementBias,M.wireframeLinewidth=C.wireframeLinewidth,M.linewidth=C.linewidth,U.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let B=e.properties.get(M);B.light=U}return M}function x(R,C,U,b,M){if(R.visible===!1)return;if(R.layers.test(C.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&M===Tl)&&(!R.frustumCulled||i.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,R.matrixWorld);let z=t.update(R),q=R.material;if(Array.isArray(q)){let W=z.groups;for(let k=0,H=W.length;k<H;k++){let Q=W[k],gt=q[Q.materialIndex];if(gt&&gt.visible){let lt=v(R,gt,b,M);R.onBeforeShadow(e,R,C,U,z,lt,Q),e.renderBufferDirect(U,null,z,lt,R,Q),R.onAfterShadow(e,R,C,U,z,lt,Q)}}}else if(q.visible){let W=v(R,q,b,M);R.onBeforeShadow(e,R,C,U,z,W,null),e.renderBufferDirect(U,null,z,W,R,null),R.onAfterShadow(e,R,C,U,z,W,null)}}let B=R.children;for(let z=0,q=B.length;z<q;z++)x(B[z],C,U,b,M)}function E(R){R.target.removeEventListener("dispose",E);for(let U in c){let b=c[U],M=R.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}var sU={[yd]:xd,[Sd]:Td,[Md]:Ed,[Er]:bd,[xd]:yd,[Td]:Sd,[Ed]:Md,[bd]:Er};function aU(e,t){function n(){let L=!1,ot=new He,at=null,St=new He(0,0,0,0);return{setMask:function(rt){at!==rt&&!L&&(e.colorMask(rt,rt,rt,rt),at=rt)},setLocked:function(rt){L=rt},setClear:function(rt,$,ut,Wt,Se){Se===!0&&(rt*=Wt,$*=Wt,ut*=Wt),ot.set(rt,$,ut,Wt),St.equals(ot)===!1&&(e.clearColor(rt,$,ut,Wt),St.copy(ot))},reset:function(){L=!1,at=null,St.set(-1,0,0,0)}}}function i(){let L=!1,ot=!1,at=null,St=null,rt=null;return{setReversed:function($){if(ot!==$){let ut=t.get("EXT_clip_control");$?ut.clipControlEXT(ut.LOWER_LEFT_EXT,ut.ZERO_TO_ONE_EXT):ut.clipControlEXT(ut.LOWER_LEFT_EXT,ut.NEGATIVE_ONE_TO_ONE_EXT),ot=$;let Wt=rt;rt=null,this.setClear(Wt)}},getReversed:function(){return ot},setTest:function($){$?et(e.DEPTH_TEST):Et(e.DEPTH_TEST)},setMask:function($){at!==$&&!L&&(e.depthMask($),at=$)},setFunc:function($){if(ot&&($=sU[$]),St!==$){switch($){case yd:e.depthFunc(e.NEVER);break;case xd:e.depthFunc(e.ALWAYS);break;case Sd:e.depthFunc(e.LESS);break;case Er:e.depthFunc(e.LEQUAL);break;case Md:e.depthFunc(e.EQUAL);break;case bd:e.depthFunc(e.GEQUAL);break;case Td:e.depthFunc(e.GREATER);break;case Ed:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}St=$}},setLocked:function($){L=$},setClear:function($){rt!==$&&(ot&&($=1-$),e.clearDepth($),rt=$)},reset:function(){L=!1,at=null,St=null,rt=null,ot=!1}}}function s(){let L=!1,ot=null,at=null,St=null,rt=null,$=null,ut=null,Wt=null,Se=null;return{setTest:function(ue){L||(ue?et(e.STENCIL_TEST):Et(e.STENCIL_TEST))},setMask:function(ue){ot!==ue&&!L&&(e.stencilMask(ue),ot=ue)},setFunc:function(ue,Un,_i){(at!==ue||St!==Un||rt!==_i)&&(e.stencilFunc(ue,Un,_i),at=ue,St=Un,rt=_i)},setOp:function(ue,Un,_i){($!==ue||ut!==Un||Wt!==_i)&&(e.stencilOp(ue,Un,_i),$=ue,ut=Un,Wt=_i)},setLocked:function(ue){L=ue},setClear:function(ue){Se!==ue&&(e.clearStencil(ue),Se=ue)},reset:function(){L=!1,ot=null,at=null,St=null,rt=null,$=null,ut=null,Wt=null,Se=null}}}let a=new n,r=new i,o=new s,l=new WeakMap,c=new WeakMap,u={},f={},h=new WeakMap,p=[],g=null,S=!1,m=null,d=null,_=null,v=null,x=null,E=null,R=null,C=new te(0,0,0),U=0,b=!1,M=null,D=null,B=null,z=null,q=null,W=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,H=0,Q=e.getParameter(e.VERSION);Q.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(Q)[1]),k=H>=1):Q.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),k=H>=2);let gt=null,lt={},mt=e.getParameter(e.SCISSOR_BOX),Ot=e.getParameter(e.VIEWPORT),Xt=new He().fromArray(mt),me=new He().fromArray(Ot);function de(L,ot,at,St){let rt=new Uint8Array(4),$=e.createTexture();e.bindTexture(L,$),e.texParameteri(L,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(L,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let ut=0;ut<at;ut++)L===e.TEXTURE_3D||L===e.TEXTURE_2D_ARRAY?e.texImage3D(ot,0,e.RGBA,1,1,St,0,e.RGBA,e.UNSIGNED_BYTE,rt):e.texImage2D(ot+ut,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,rt);return $}let Z={};Z[e.TEXTURE_2D]=de(e.TEXTURE_2D,e.TEXTURE_2D,1),Z[e.TEXTURE_CUBE_MAP]=de(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[e.TEXTURE_2D_ARRAY]=de(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Z[e.TEXTURE_3D]=de(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),et(e.DEPTH_TEST),r.setFunc(Er),nt(!1),yt(y_),et(e.CULL_FACE),tt(vs);function et(L){u[L]!==!0&&(e.enable(L),u[L]=!0)}function Et(L){u[L]!==!1&&(e.disable(L),u[L]=!1)}function Ht(L,ot){return f[L]!==ot?(e.bindFramebuffer(L,ot),f[L]=ot,L===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=ot),L===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=ot),!0):!1}function At(L,ot){let at=p,St=!1;if(L){at=h.get(ot),at===void 0&&(at=[],h.set(ot,at));let rt=L.textures;if(at.length!==rt.length||at[0]!==e.COLOR_ATTACHMENT0){for(let $=0,ut=rt.length;$<ut;$++)at[$]=e.COLOR_ATTACHMENT0+$;at.length=rt.length,St=!0}}else at[0]!==e.BACK&&(at[0]=e.BACK,St=!0);St&&e.drawBuffers(at)}function ne(L){return g!==L?(e.useProgram(L),g=L,!0):!1}let re={[Oa]:e.FUNC_ADD,[db]:e.FUNC_SUBTRACT,[pb]:e.FUNC_REVERSE_SUBTRACT};re[mb]=e.MIN,re[gb]=e.MAX;let Jt={[_b]:e.ZERO,[vb]:e.ONE,[yb]:e.SRC_COLOR,[Xf]:e.SRC_ALPHA,[Eb]:e.SRC_ALPHA_SATURATE,[bb]:e.DST_COLOR,[Sb]:e.DST_ALPHA,[xb]:e.ONE_MINUS_SRC_COLOR,[qf]:e.ONE_MINUS_SRC_ALPHA,[Tb]:e.ONE_MINUS_DST_COLOR,[Mb]:e.ONE_MINUS_DST_ALPHA,[Ab]:e.CONSTANT_COLOR,[wb]:e.ONE_MINUS_CONSTANT_COLOR,[Cb]:e.CONSTANT_ALPHA,[Rb]:e.ONE_MINUS_CONSTANT_ALPHA};function tt(L,ot,at,St,rt,$,ut,Wt,Se,ue){if(L===vs){S===!0&&(Et(e.BLEND),S=!1);return}if(S===!1&&(et(e.BLEND),S=!0),L!==fb){if(L!==m||ue!==b){if((d!==Oa||x!==Oa)&&(e.blendEquation(e.FUNC_ADD),d=Oa,x=Oa),ue)switch(L){case Tr:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case x_:e.blendFunc(e.ONE,e.ONE);break;case S_:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case M_:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:qt("WebGLState: Invalid blending: ",L);break}else switch(L){case Tr:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case x_:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case S_:qt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case M_:qt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:qt("WebGLState: Invalid blending: ",L);break}_=null,v=null,E=null,R=null,C.set(0,0,0),U=0,m=L,b=ue}return}rt=rt||ot,$=$||at,ut=ut||St,(ot!==d||rt!==x)&&(e.blendEquationSeparate(re[ot],re[rt]),d=ot,x=rt),(at!==_||St!==v||$!==E||ut!==R)&&(e.blendFuncSeparate(Jt[at],Jt[St],Jt[$],Jt[ut]),_=at,v=St,E=$,R=ut),(Wt.equals(C)===!1||Se!==U)&&(e.blendColor(Wt.r,Wt.g,Wt.b,Se),C.copy(Wt),U=Se),m=L,b=!1}function it(L,ot){L.side===gi?Et(e.CULL_FACE):et(e.CULL_FACE);let at=L.side===Hn;ot&&(at=!at),nt(at),L.blending===Tr&&L.transparent===!1?tt(vs):tt(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),r.setFunc(L.depthFunc),r.setTest(L.depthTest),r.setMask(L.depthWrite),a.setMask(L.colorWrite);let St=L.stencilWrite;o.setTest(St),St&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),zt(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?et(e.SAMPLE_ALPHA_TO_COVERAGE):Et(e.SAMPLE_ALPHA_TO_COVERAGE)}function nt(L){M!==L&&(L?e.frontFace(e.CW):e.frontFace(e.CCW),M=L)}function yt(L){L!==cb?(et(e.CULL_FACE),L!==D&&(L===y_?e.cullFace(e.BACK):L===ub?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):Et(e.CULL_FACE),D=L}function w(L){L!==B&&(k&&e.lineWidth(L),B=L)}function zt(L,ot,at){L?(et(e.POLYGON_OFFSET_FILL),(z!==ot||q!==at)&&(e.polygonOffset(ot,at),z=ot,q=at)):Et(e.POLYGON_OFFSET_FILL)}function vt(L){L?et(e.SCISSOR_TEST):Et(e.SCISSOR_TEST)}function Pt(L){L===void 0&&(L=e.TEXTURE0+W-1),gt!==L&&(e.activeTexture(L),gt=L)}function ct(L,ot,at){at===void 0&&(gt===null?at=e.TEXTURE0+W-1:at=gt);let St=lt[at];St===void 0&&(St={type:void 0,texture:void 0},lt[at]=St),(St.type!==L||St.texture!==ot)&&(gt!==at&&(e.activeTexture(at),gt=at),e.bindTexture(L,ot||Z[L]),St.type=L,St.texture=ot)}function A(){let L=lt[gt];L!==void 0&&L.type!==void 0&&(e.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function y(){try{e.compressedTexImage2D(...arguments)}catch(L){qt("WebGLState:",L)}}function I(){try{e.compressedTexImage3D(...arguments)}catch(L){qt("WebGLState:",L)}}function X(){try{e.texSubImage2D(...arguments)}catch(L){qt("WebGLState:",L)}}function j(){try{e.texSubImage3D(...arguments)}catch(L){qt("WebGLState:",L)}}function Y(){try{e.compressedTexSubImage2D(...arguments)}catch(L){qt("WebGLState:",L)}}function Dt(){try{e.compressedTexSubImage3D(...arguments)}catch(L){qt("WebGLState:",L)}}function ht(){try{e.texStorage2D(...arguments)}catch(L){qt("WebGLState:",L)}}function Ct(){try{e.texStorage3D(...arguments)}catch(L){qt("WebGLState:",L)}}function Bt(){try{e.texImage2D(...arguments)}catch(L){qt("WebGLState:",L)}}function st(){try{e.texImage3D(...arguments)}catch(L){qt("WebGLState:",L)}}function J(L){Xt.equals(L)===!1&&(e.scissor(L.x,L.y,L.z,L.w),Xt.copy(L))}function Rt(L){me.equals(L)===!1&&(e.viewport(L.x,L.y,L.z,L.w),me.copy(L))}function Ut(L,ot){let at=c.get(ot);at===void 0&&(at=new WeakMap,c.set(ot,at));let St=at.get(L);St===void 0&&(St=e.getUniformBlockIndex(ot,L.name),at.set(L,St))}function dt(L,ot){let St=c.get(ot).get(L);l.get(ot)!==St&&(e.uniformBlockBinding(ot,St,L.__bindingPointIndex),l.set(ot,St))}function Qt(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),u={},gt=null,lt={},f={},h=new WeakMap,p=[],g=null,S=!1,m=null,d=null,_=null,v=null,x=null,E=null,R=null,C=new te(0,0,0),U=0,b=!1,M=null,D=null,B=null,z=null,q=null,Xt.set(0,0,e.canvas.width,e.canvas.height),me.set(0,0,e.canvas.width,e.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:et,disable:Et,bindFramebuffer:Ht,drawBuffers:At,useProgram:ne,setBlending:tt,setMaterial:it,setFlipSided:nt,setCullFace:yt,setLineWidth:w,setPolygonOffset:zt,setScissorTest:vt,activeTexture:Pt,bindTexture:ct,unbindTexture:A,compressedTexImage2D:y,compressedTexImage3D:I,texImage2D:Bt,texImage3D:st,updateUBOMapping:Ut,uniformBlockBinding:dt,texStorage2D:ht,texStorage3D:Ct,texSubImage2D:X,texSubImage3D:j,compressedTexSubImage2D:Y,compressedTexSubImage3D:Dt,scissor:J,viewport:Rt,reset:Qt}}function rU(e,t,n,i,s,a,r){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new pt,u=new WeakMap,f,h=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,y){return p?new OffscreenCanvas(A,y):Zc("canvas")}function S(A,y,I){let X=1,j=ct(A);if((j.width>I||j.height>I)&&(X=I/Math.max(j.width,j.height)),X<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let Y=Math.floor(X*j.width),Dt=Math.floor(X*j.height);f===void 0&&(f=g(Y,Dt));let ht=y?g(Y,Dt):f;return ht.width=Y,ht.height=Dt,ht.getContext("2d").drawImage(A,0,0,Y,Dt),Zt("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+Y+"x"+Dt+")."),ht}else return"data"in A&&Zt("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),A;return A}function m(A){return A.generateMipmaps}function d(A){e.generateMipmap(A)}function _(A){return A.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?e.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function v(A,y,I,X,j=!1){if(A!==null){if(e[A]!==void 0)return e[A];Zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let Y=y;if(y===e.RED&&(I===e.FLOAT&&(Y=e.R32F),I===e.HALF_FLOAT&&(Y=e.R16F),I===e.UNSIGNED_BYTE&&(Y=e.R8)),y===e.RED_INTEGER&&(I===e.UNSIGNED_BYTE&&(Y=e.R8UI),I===e.UNSIGNED_SHORT&&(Y=e.R16UI),I===e.UNSIGNED_INT&&(Y=e.R32UI),I===e.BYTE&&(Y=e.R8I),I===e.SHORT&&(Y=e.R16I),I===e.INT&&(Y=e.R32I)),y===e.RG&&(I===e.FLOAT&&(Y=e.RG32F),I===e.HALF_FLOAT&&(Y=e.RG16F),I===e.UNSIGNED_BYTE&&(Y=e.RG8)),y===e.RG_INTEGER&&(I===e.UNSIGNED_BYTE&&(Y=e.RG8UI),I===e.UNSIGNED_SHORT&&(Y=e.RG16UI),I===e.UNSIGNED_INT&&(Y=e.RG32UI),I===e.BYTE&&(Y=e.RG8I),I===e.SHORT&&(Y=e.RG16I),I===e.INT&&(Y=e.RG32I)),y===e.RGB_INTEGER&&(I===e.UNSIGNED_BYTE&&(Y=e.RGB8UI),I===e.UNSIGNED_SHORT&&(Y=e.RGB16UI),I===e.UNSIGNED_INT&&(Y=e.RGB32UI),I===e.BYTE&&(Y=e.RGB8I),I===e.SHORT&&(Y=e.RGB16I),I===e.INT&&(Y=e.RGB32I)),y===e.RGBA_INTEGER&&(I===e.UNSIGNED_BYTE&&(Y=e.RGBA8UI),I===e.UNSIGNED_SHORT&&(Y=e.RGBA16UI),I===e.UNSIGNED_INT&&(Y=e.RGBA32UI),I===e.BYTE&&(Y=e.RGBA8I),I===e.SHORT&&(Y=e.RGBA16I),I===e.INT&&(Y=e.RGBA32I)),y===e.RGB&&(I===e.UNSIGNED_INT_5_9_9_9_REV&&(Y=e.RGB9_E5),I===e.UNSIGNED_INT_10F_11F_11F_REV&&(Y=e.R11F_G11F_B10F)),y===e.RGBA){let Dt=j?Wc:fe.getTransfer(X);I===e.FLOAT&&(Y=e.RGBA32F),I===e.HALF_FLOAT&&(Y=e.RGBA16F),I===e.UNSIGNED_BYTE&&(Y=Dt===xe?e.SRGB8_ALPHA8:e.RGBA8),I===e.UNSIGNED_SHORT_4_4_4_4&&(Y=e.RGBA4),I===e.UNSIGNED_SHORT_5_5_5_1&&(Y=e.RGB5_A1)}return(Y===e.R16F||Y===e.R32F||Y===e.RG16F||Y===e.RG32F||Y===e.RGBA16F||Y===e.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function x(A,y){let I;return A?y===null||y===Zi||y===Al?I=e.DEPTH24_STENCIL8:y===Ji?I=e.DEPTH32F_STENCIL8:y===El&&(I=e.DEPTH24_STENCIL8,Zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Zi||y===Al?I=e.DEPTH_COMPONENT24:y===Ji?I=e.DEPTH_COMPONENT32F:y===El&&(I=e.DEPTH_COMPONENT16),I}function E(A,y){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==mn&&A.minFilter!==an?Math.log2(Math.max(y.width,y.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?y.mipmaps.length:1}function R(A){let y=A.target;y.removeEventListener("dispose",R),U(y),y.isVideoTexture&&u.delete(y)}function C(A){let y=A.target;y.removeEventListener("dispose",C),M(y)}function U(A){let y=i.get(A);if(y.__webglInit===void 0)return;let I=A.source,X=h.get(I);if(X){let j=X[y.__cacheKey];j.usedTimes--,j.usedTimes===0&&b(A),Object.keys(X).length===0&&h.delete(I)}i.remove(A)}function b(A){let y=i.get(A);e.deleteTexture(y.__webglTexture);let I=A.source,X=h.get(I);delete X[y.__cacheKey],r.memory.textures--}function M(A){let y=i.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),i.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(y.__webglFramebuffer[X]))for(let j=0;j<y.__webglFramebuffer[X].length;j++)e.deleteFramebuffer(y.__webglFramebuffer[X][j]);else e.deleteFramebuffer(y.__webglFramebuffer[X]);y.__webglDepthbuffer&&e.deleteRenderbuffer(y.__webglDepthbuffer[X])}else{if(Array.isArray(y.__webglFramebuffer))for(let X=0;X<y.__webglFramebuffer.length;X++)e.deleteFramebuffer(y.__webglFramebuffer[X]);else e.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&e.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&e.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let X=0;X<y.__webglColorRenderbuffer.length;X++)y.__webglColorRenderbuffer[X]&&e.deleteRenderbuffer(y.__webglColorRenderbuffer[X]);y.__webglDepthRenderbuffer&&e.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let I=A.textures;for(let X=0,j=I.length;X<j;X++){let Y=i.get(I[X]);Y.__webglTexture&&(e.deleteTexture(Y.__webglTexture),r.memory.textures--),i.remove(I[X])}i.remove(A)}let D=0;function B(){D=0}function z(){let A=D;return A>=s.maxTextures&&Zt("WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),D+=1,A}function q(A){let y=[];return y.push(A.wrapS),y.push(A.wrapT),y.push(A.wrapR||0),y.push(A.magFilter),y.push(A.minFilter),y.push(A.anisotropy),y.push(A.internalFormat),y.push(A.format),y.push(A.type),y.push(A.generateMipmaps),y.push(A.premultiplyAlpha),y.push(A.flipY),y.push(A.unpackAlignment),y.push(A.colorSpace),y.join()}function W(A,y){let I=i.get(A);if(A.isVideoTexture&&vt(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&I.__version!==A.version){let X=A.image;if(X===null)Zt("WebGLRenderer: Texture marked for update but no image data found.");else if(X.complete===!1)Zt("WebGLRenderer: Texture marked for update but image is incomplete");else{Z(I,A,y);return}}else A.isExternalTexture&&(I.__webglTexture=A.sourceTexture?A.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,I.__webglTexture,e.TEXTURE0+y)}function k(A,y){let I=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&I.__version!==A.version){Z(I,A,y);return}else A.isExternalTexture&&(I.__webglTexture=A.sourceTexture?A.sourceTexture:null);n.bindTexture(e.TEXTURE_2D_ARRAY,I.__webglTexture,e.TEXTURE0+y)}function H(A,y){let I=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&I.__version!==A.version){Z(I,A,y);return}n.bindTexture(e.TEXTURE_3D,I.__webglTexture,e.TEXTURE0+y)}function Q(A,y){let I=i.get(A);if(A.isCubeDepthTexture!==!0&&A.version>0&&I.__version!==A.version){et(I,A,y);return}n.bindTexture(e.TEXTURE_CUBE_MAP,I.__webglTexture,e.TEXTURE0+y)}let gt={[gs]:e.REPEAT,[Li]:e.CLAMP_TO_EDGE,[Wf]:e.MIRRORED_REPEAT},lt={[mn]:e.NEAREST,[Ub]:e.NEAREST_MIPMAP_NEAREST,[gu]:e.NEAREST_MIPMAP_LINEAR,[an]:e.LINEAR,[Cd]:e.LINEAR_MIPMAP_NEAREST,[ys]:e.LINEAR_MIPMAP_LINEAR},mt={[Ob]:e.NEVER,[Vb]:e.ALWAYS,[Pb]:e.LESS,[dp]:e.LEQUAL,[zb]:e.EQUAL,[pp]:e.GEQUAL,[Bb]:e.GREATER,[Fb]:e.NOTEQUAL};function Ot(A,y){if(y.type===Ji&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===an||y.magFilter===Cd||y.magFilter===gu||y.magFilter===ys||y.minFilter===an||y.minFilter===Cd||y.minFilter===gu||y.minFilter===ys)&&Zt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(A,e.TEXTURE_WRAP_S,gt[y.wrapS]),e.texParameteri(A,e.TEXTURE_WRAP_T,gt[y.wrapT]),(A===e.TEXTURE_3D||A===e.TEXTURE_2D_ARRAY)&&e.texParameteri(A,e.TEXTURE_WRAP_R,gt[y.wrapR]),e.texParameteri(A,e.TEXTURE_MAG_FILTER,lt[y.magFilter]),e.texParameteri(A,e.TEXTURE_MIN_FILTER,lt[y.minFilter]),y.compareFunction&&(e.texParameteri(A,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(A,e.TEXTURE_COMPARE_FUNC,mt[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===mn||y.minFilter!==gu&&y.minFilter!==ys||y.type===Ji&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){let I=t.get("EXT_texture_filter_anisotropic");e.texParameterf(A,I.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function Xt(A,y){let I=!1;A.__webglInit===void 0&&(A.__webglInit=!0,y.addEventListener("dispose",R));let X=y.source,j=h.get(X);j===void 0&&(j={},h.set(X,j));let Y=q(y);if(Y!==A.__cacheKey){j[Y]===void 0&&(j[Y]={texture:e.createTexture(),usedTimes:0},r.memory.textures++,I=!0),j[Y].usedTimes++;let Dt=j[A.__cacheKey];Dt!==void 0&&(j[A.__cacheKey].usedTimes--,Dt.usedTimes===0&&b(y)),A.__cacheKey=Y,A.__webglTexture=j[Y].texture}return I}function me(A,y,I){return Math.floor(Math.floor(A/I)/y)}function de(A,y,I,X){let Y=A.updateRanges;if(Y.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,y.width,y.height,I,X,y.data);else{Y.sort((st,J)=>st.start-J.start);let Dt=0;for(let st=1;st<Y.length;st++){let J=Y[Dt],Rt=Y[st],Ut=J.start+J.count,dt=me(Rt.start,y.width,4),Qt=me(J.start,y.width,4);Rt.start<=Ut+1&&dt===Qt&&me(Rt.start+Rt.count-1,y.width,4)===dt?J.count=Math.max(J.count,Rt.start+Rt.count-J.start):(++Dt,Y[Dt]=Rt)}Y.length=Dt+1;let ht=e.getParameter(e.UNPACK_ROW_LENGTH),Ct=e.getParameter(e.UNPACK_SKIP_PIXELS),Bt=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,y.width);for(let st=0,J=Y.length;st<J;st++){let Rt=Y[st],Ut=Math.floor(Rt.start/4),dt=Math.ceil(Rt.count/4),Qt=Ut%y.width,L=Math.floor(Ut/y.width),ot=dt,at=1;e.pixelStorei(e.UNPACK_SKIP_PIXELS,Qt),e.pixelStorei(e.UNPACK_SKIP_ROWS,L),n.texSubImage2D(e.TEXTURE_2D,0,Qt,L,ot,at,I,X,y.data)}A.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,ht),e.pixelStorei(e.UNPACK_SKIP_PIXELS,Ct),e.pixelStorei(e.UNPACK_SKIP_ROWS,Bt)}}function Z(A,y,I){let X=e.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(X=e.TEXTURE_2D_ARRAY),y.isData3DTexture&&(X=e.TEXTURE_3D);let j=Xt(A,y),Y=y.source;n.bindTexture(X,A.__webglTexture,e.TEXTURE0+I);let Dt=i.get(Y);if(Y.version!==Dt.__version||j===!0){n.activeTexture(e.TEXTURE0+I);let ht=fe.getPrimaries(fe.workingColorSpace),Ct=y.colorSpace===Ks?null:fe.getPrimaries(y.colorSpace),Bt=y.colorSpace===Ks||ht===Ct?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,y.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Bt);let st=S(y.image,!1,s.maxTextureSize);st=Pt(y,st);let J=a.convert(y.format,y.colorSpace),Rt=a.convert(y.type),Ut=v(y.internalFormat,J,Rt,y.colorSpace,y.isVideoTexture);Ot(X,y);let dt,Qt=y.mipmaps,L=y.isVideoTexture!==!0,ot=Dt.__version===void 0||j===!0,at=Y.dataReady,St=E(y,st);if(y.isDepthTexture)Ut=x(y.format===qa,y.type),ot&&(L?n.texStorage2D(e.TEXTURE_2D,1,Ut,st.width,st.height):n.texImage2D(e.TEXTURE_2D,0,Ut,st.width,st.height,0,J,Rt,null));else if(y.isDataTexture)if(Qt.length>0){L&&ot&&n.texStorage2D(e.TEXTURE_2D,St,Ut,Qt[0].width,Qt[0].height);for(let rt=0,$=Qt.length;rt<$;rt++)dt=Qt[rt],L?at&&n.texSubImage2D(e.TEXTURE_2D,rt,0,0,dt.width,dt.height,J,Rt,dt.data):n.texImage2D(e.TEXTURE_2D,rt,Ut,dt.width,dt.height,0,J,Rt,dt.data);y.generateMipmaps=!1}else L?(ot&&n.texStorage2D(e.TEXTURE_2D,St,Ut,st.width,st.height),at&&de(y,st,J,Rt)):n.texImage2D(e.TEXTURE_2D,0,Ut,st.width,st.height,0,J,Rt,st.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){L&&ot&&n.texStorage3D(e.TEXTURE_2D_ARRAY,St,Ut,Qt[0].width,Qt[0].height,st.depth);for(let rt=0,$=Qt.length;rt<$;rt++)if(dt=Qt[rt],y.format!==Ii)if(J!==null)if(L){if(at)if(y.layerUpdates.size>0){let ut=W_(dt.width,dt.height,y.format,y.type);for(let Wt of y.layerUpdates){let Se=dt.data.subarray(Wt*ut/dt.data.BYTES_PER_ELEMENT,(Wt+1)*ut/dt.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,rt,0,0,Wt,dt.width,dt.height,1,J,Se)}y.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,rt,0,0,0,dt.width,dt.height,st.depth,J,dt.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,rt,Ut,dt.width,dt.height,st.depth,0,dt.data,0,0);else Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else L?at&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,rt,0,0,0,dt.width,dt.height,st.depth,J,Rt,dt.data):n.texImage3D(e.TEXTURE_2D_ARRAY,rt,Ut,dt.width,dt.height,st.depth,0,J,Rt,dt.data)}else{L&&ot&&n.texStorage2D(e.TEXTURE_2D,St,Ut,Qt[0].width,Qt[0].height);for(let rt=0,$=Qt.length;rt<$;rt++)dt=Qt[rt],y.format!==Ii?J!==null?L?at&&n.compressedTexSubImage2D(e.TEXTURE_2D,rt,0,0,dt.width,dt.height,J,dt.data):n.compressedTexImage2D(e.TEXTURE_2D,rt,Ut,dt.width,dt.height,0,dt.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):L?at&&n.texSubImage2D(e.TEXTURE_2D,rt,0,0,dt.width,dt.height,J,Rt,dt.data):n.texImage2D(e.TEXTURE_2D,rt,Ut,dt.width,dt.height,0,J,Rt,dt.data)}else if(y.isDataArrayTexture)if(L){if(ot&&n.texStorage3D(e.TEXTURE_2D_ARRAY,St,Ut,st.width,st.height,st.depth),at)if(y.layerUpdates.size>0){let rt=W_(st.width,st.height,y.format,y.type);for(let $ of y.layerUpdates){let ut=st.data.subarray($*rt/st.data.BYTES_PER_ELEMENT,($+1)*rt/st.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,$,st.width,st.height,1,J,Rt,ut)}y.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,J,Rt,st.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,Ut,st.width,st.height,st.depth,0,J,Rt,st.data);else if(y.isData3DTexture)L?(ot&&n.texStorage3D(e.TEXTURE_3D,St,Ut,st.width,st.height,st.depth),at&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,J,Rt,st.data)):n.texImage3D(e.TEXTURE_3D,0,Ut,st.width,st.height,st.depth,0,J,Rt,st.data);else if(y.isFramebufferTexture){if(ot)if(L)n.texStorage2D(e.TEXTURE_2D,St,Ut,st.width,st.height);else{let rt=st.width,$=st.height;for(let ut=0;ut<St;ut++)n.texImage2D(e.TEXTURE_2D,ut,Ut,rt,$,0,J,Rt,null),rt>>=1,$>>=1}}else if(Qt.length>0){if(L&&ot){let rt=ct(Qt[0]);n.texStorage2D(e.TEXTURE_2D,St,Ut,rt.width,rt.height)}for(let rt=0,$=Qt.length;rt<$;rt++)dt=Qt[rt],L?at&&n.texSubImage2D(e.TEXTURE_2D,rt,0,0,J,Rt,dt):n.texImage2D(e.TEXTURE_2D,rt,Ut,J,Rt,dt);y.generateMipmaps=!1}else if(L){if(ot){let rt=ct(st);n.texStorage2D(e.TEXTURE_2D,St,Ut,rt.width,rt.height)}at&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,J,Rt,st)}else n.texImage2D(e.TEXTURE_2D,0,Ut,J,Rt,st);m(y)&&d(X),Dt.__version=Y.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function et(A,y,I){if(y.image.length!==6)return;let X=Xt(A,y),j=y.source;n.bindTexture(e.TEXTURE_CUBE_MAP,A.__webglTexture,e.TEXTURE0+I);let Y=i.get(j);if(j.version!==Y.__version||X===!0){n.activeTexture(e.TEXTURE0+I);let Dt=fe.getPrimaries(fe.workingColorSpace),ht=y.colorSpace===Ks?null:fe.getPrimaries(y.colorSpace),Ct=y.colorSpace===Ks||Dt===ht?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,y.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct);let Bt=y.isCompressedTexture||y.image[0].isCompressedTexture,st=y.image[0]&&y.image[0].isDataTexture,J=[];for(let $=0;$<6;$++)!Bt&&!st?J[$]=S(y.image[$],!0,s.maxCubemapSize):J[$]=st?y.image[$].image:y.image[$],J[$]=Pt(y,J[$]);let Rt=J[0],Ut=a.convert(y.format,y.colorSpace),dt=a.convert(y.type),Qt=v(y.internalFormat,Ut,dt,y.colorSpace),L=y.isVideoTexture!==!0,ot=Y.__version===void 0||X===!0,at=j.dataReady,St=E(y,Rt);Ot(e.TEXTURE_CUBE_MAP,y);let rt;if(Bt){L&&ot&&n.texStorage2D(e.TEXTURE_CUBE_MAP,St,Qt,Rt.width,Rt.height);for(let $=0;$<6;$++){rt=J[$].mipmaps;for(let ut=0;ut<rt.length;ut++){let Wt=rt[ut];y.format!==Ii?Ut!==null?L?at&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,ut,0,0,Wt.width,Wt.height,Ut,Wt.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,ut,Qt,Wt.width,Wt.height,0,Wt.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):L?at&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,ut,0,0,Wt.width,Wt.height,Ut,dt,Wt.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,ut,Qt,Wt.width,Wt.height,0,Ut,dt,Wt.data)}}}else{if(rt=y.mipmaps,L&&ot){rt.length>0&&St++;let $=ct(J[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,St,Qt,$.width,$.height)}for(let $=0;$<6;$++)if(st){L?at&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,J[$].width,J[$].height,Ut,dt,J[$].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Qt,J[$].width,J[$].height,0,Ut,dt,J[$].data);for(let ut=0;ut<rt.length;ut++){let Se=rt[ut].image[$].image;L?at&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,ut+1,0,0,Se.width,Se.height,Ut,dt,Se.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,ut+1,Qt,Se.width,Se.height,0,Ut,dt,Se.data)}}else{L?at&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,Ut,dt,J[$]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Qt,Ut,dt,J[$]);for(let ut=0;ut<rt.length;ut++){let Wt=rt[ut];L?at&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,ut+1,0,0,Ut,dt,Wt.image[$]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,ut+1,Qt,Ut,dt,Wt.image[$])}}}m(y)&&d(e.TEXTURE_CUBE_MAP),Y.__version=j.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function Et(A,y,I,X,j,Y){let Dt=a.convert(I.format,I.colorSpace),ht=a.convert(I.type),Ct=v(I.internalFormat,Dt,ht,I.colorSpace),Bt=i.get(y),st=i.get(I);if(st.__renderTarget=y,!Bt.__hasExternalTextures){let J=Math.max(1,y.width>>Y),Rt=Math.max(1,y.height>>Y);j===e.TEXTURE_3D||j===e.TEXTURE_2D_ARRAY?n.texImage3D(j,Y,Ct,J,Rt,y.depth,0,Dt,ht,null):n.texImage2D(j,Y,Ct,J,Rt,0,Dt,ht,null)}n.bindFramebuffer(e.FRAMEBUFFER,A),zt(y)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,X,j,st.__webglTexture,0,w(y)):(j===e.TEXTURE_2D||j>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,X,j,st.__webglTexture,Y),n.bindFramebuffer(e.FRAMEBUFFER,null)}function Ht(A,y,I){if(e.bindRenderbuffer(e.RENDERBUFFER,A),y.depthBuffer){let X=y.depthTexture,j=X&&X.isDepthTexture?X.type:null,Y=x(y.stencilBuffer,j),Dt=y.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;zt(y)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,w(y),Y,y.width,y.height):I?e.renderbufferStorageMultisample(e.RENDERBUFFER,w(y),Y,y.width,y.height):e.renderbufferStorage(e.RENDERBUFFER,Y,y.width,y.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,Dt,e.RENDERBUFFER,A)}else{let X=y.textures;for(let j=0;j<X.length;j++){let Y=X[j],Dt=a.convert(Y.format,Y.colorSpace),ht=a.convert(Y.type),Ct=v(Y.internalFormat,Dt,ht,Y.colorSpace);zt(y)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,w(y),Ct,y.width,y.height):I?e.renderbufferStorageMultisample(e.RENDERBUFFER,w(y),Ct,y.width,y.height):e.renderbufferStorage(e.RENDERBUFFER,Ct,y.width,y.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function At(A,y,I){let X=y.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,A),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let j=i.get(y.depthTexture);if(j.__renderTarget=y,(!j.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),X){if(j.__webglInit===void 0&&(j.__webglInit=!0,y.depthTexture.addEventListener("dispose",R)),j.__webglTexture===void 0){j.__webglTexture=e.createTexture(),n.bindTexture(e.TEXTURE_CUBE_MAP,j.__webglTexture),Ot(e.TEXTURE_CUBE_MAP,y.depthTexture);let Bt=a.convert(y.depthTexture.format),st=a.convert(y.depthTexture.type),J;y.depthTexture.format===_s?J=e.DEPTH_COMPONENT24:y.depthTexture.format===qa&&(J=e.DEPTH24_STENCIL8);for(let Rt=0;Rt<6;Rt++)e.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,J,y.width,y.height,0,Bt,st,null)}}else W(y.depthTexture,0);let Y=j.__webglTexture,Dt=w(y),ht=X?e.TEXTURE_CUBE_MAP_POSITIVE_X+I:e.TEXTURE_2D,Ct=y.depthTexture.format===qa?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(y.depthTexture.format===_s)zt(y)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Ct,ht,Y,0,Dt):e.framebufferTexture2D(e.FRAMEBUFFER,Ct,ht,Y,0);else if(y.depthTexture.format===qa)zt(y)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Ct,ht,Y,0,Dt):e.framebufferTexture2D(e.FRAMEBUFFER,Ct,ht,Y,0);else throw new Error("Unknown depthTexture format")}function ne(A){let y=i.get(A),I=A.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==A.depthTexture){let X=A.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),X){let j=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,X.removeEventListener("dispose",j)};X.addEventListener("dispose",j),y.__depthDisposeCallback=j}y.__boundDepthTexture=X}if(A.depthTexture&&!y.__autoAllocateDepthBuffer)if(I)for(let X=0;X<6;X++)At(y.__webglFramebuffer[X],A,X);else{let X=A.texture.mipmaps;X&&X.length>0?At(y.__webglFramebuffer[0],A,0):At(y.__webglFramebuffer,A,0)}else if(I){y.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(n.bindFramebuffer(e.FRAMEBUFFER,y.__webglFramebuffer[X]),y.__webglDepthbuffer[X]===void 0)y.__webglDepthbuffer[X]=e.createRenderbuffer(),Ht(y.__webglDepthbuffer[X],A,!1);else{let j=A.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Y=y.__webglDepthbuffer[X];e.bindRenderbuffer(e.RENDERBUFFER,Y),e.framebufferRenderbuffer(e.FRAMEBUFFER,j,e.RENDERBUFFER,Y)}}else{let X=A.texture.mipmaps;if(X&&X.length>0?n.bindFramebuffer(e.FRAMEBUFFER,y.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=e.createRenderbuffer(),Ht(y.__webglDepthbuffer,A,!1);else{let j=A.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Y=y.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,Y),e.framebufferRenderbuffer(e.FRAMEBUFFER,j,e.RENDERBUFFER,Y)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function re(A,y,I){let X=i.get(A);y!==void 0&&Et(X.__webglFramebuffer,A,A.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),I!==void 0&&ne(A)}function Jt(A){let y=A.texture,I=i.get(A),X=i.get(y);A.addEventListener("dispose",C);let j=A.textures,Y=A.isWebGLCubeRenderTarget===!0,Dt=j.length>1;if(Dt||(X.__webglTexture===void 0&&(X.__webglTexture=e.createTexture()),X.__version=y.version,r.memory.textures++),Y){I.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(y.mipmaps&&y.mipmaps.length>0){I.__webglFramebuffer[ht]=[];for(let Ct=0;Ct<y.mipmaps.length;Ct++)I.__webglFramebuffer[ht][Ct]=e.createFramebuffer()}else I.__webglFramebuffer[ht]=e.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){I.__webglFramebuffer=[];for(let ht=0;ht<y.mipmaps.length;ht++)I.__webglFramebuffer[ht]=e.createFramebuffer()}else I.__webglFramebuffer=e.createFramebuffer();if(Dt)for(let ht=0,Ct=j.length;ht<Ct;ht++){let Bt=i.get(j[ht]);Bt.__webglTexture===void 0&&(Bt.__webglTexture=e.createTexture(),r.memory.textures++)}if(A.samples>0&&zt(A)===!1){I.__webglMultisampledFramebuffer=e.createFramebuffer(),I.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,I.__webglMultisampledFramebuffer);for(let ht=0;ht<j.length;ht++){let Ct=j[ht];I.__webglColorRenderbuffer[ht]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,I.__webglColorRenderbuffer[ht]);let Bt=a.convert(Ct.format,Ct.colorSpace),st=a.convert(Ct.type),J=v(Ct.internalFormat,Bt,st,Ct.colorSpace,A.isXRRenderTarget===!0),Rt=w(A);e.renderbufferStorageMultisample(e.RENDERBUFFER,Rt,J,A.width,A.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ht,e.RENDERBUFFER,I.__webglColorRenderbuffer[ht])}e.bindRenderbuffer(e.RENDERBUFFER,null),A.depthBuffer&&(I.__webglDepthRenderbuffer=e.createRenderbuffer(),Ht(I.__webglDepthRenderbuffer,A,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(Y){n.bindTexture(e.TEXTURE_CUBE_MAP,X.__webglTexture),Ot(e.TEXTURE_CUBE_MAP,y);for(let ht=0;ht<6;ht++)if(y.mipmaps&&y.mipmaps.length>0)for(let Ct=0;Ct<y.mipmaps.length;Ct++)Et(I.__webglFramebuffer[ht][Ct],A,y,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ct);else Et(I.__webglFramebuffer[ht],A,y,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);m(y)&&d(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(Dt){for(let ht=0,Ct=j.length;ht<Ct;ht++){let Bt=j[ht],st=i.get(Bt),J=e.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(J=A.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(J,st.__webglTexture),Ot(J,Bt),Et(I.__webglFramebuffer,A,Bt,e.COLOR_ATTACHMENT0+ht,J,0),m(Bt)&&d(J)}n.unbindTexture()}else{let ht=e.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ht=A.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(ht,X.__webglTexture),Ot(ht,y),y.mipmaps&&y.mipmaps.length>0)for(let Ct=0;Ct<y.mipmaps.length;Ct++)Et(I.__webglFramebuffer[Ct],A,y,e.COLOR_ATTACHMENT0,ht,Ct);else Et(I.__webglFramebuffer,A,y,e.COLOR_ATTACHMENT0,ht,0);m(y)&&d(ht),n.unbindTexture()}A.depthBuffer&&ne(A)}function tt(A){let y=A.textures;for(let I=0,X=y.length;I<X;I++){let j=y[I];if(m(j)){let Y=_(A),Dt=i.get(j).__webglTexture;n.bindTexture(Y,Dt),d(Y),n.unbindTexture()}}}let it=[],nt=[];function yt(A){if(A.samples>0){if(zt(A)===!1){let y=A.textures,I=A.width,X=A.height,j=e.COLOR_BUFFER_BIT,Y=A.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Dt=i.get(A),ht=y.length>1;if(ht)for(let Bt=0;Bt<y.length;Bt++)n.bindFramebuffer(e.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Bt,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,Dt.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Bt,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer);let Ct=A.texture.mipmaps;Ct&&Ct.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let Bt=0;Bt<y.length;Bt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(j|=e.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(j|=e.STENCIL_BUFFER_BIT)),ht){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,Dt.__webglColorRenderbuffer[Bt]);let st=i.get(y[Bt]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,st,0)}e.blitFramebuffer(0,0,I,X,0,0,I,X,j,e.NEAREST),l===!0&&(it.length=0,nt.length=0,it.push(e.COLOR_ATTACHMENT0+Bt),A.depthBuffer&&A.resolveDepthBuffer===!1&&(it.push(Y),nt.push(Y),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,nt)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,it))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),ht)for(let Bt=0;Bt<y.length;Bt++){n.bindFramebuffer(e.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Bt,e.RENDERBUFFER,Dt.__webglColorRenderbuffer[Bt]);let st=i.get(y[Bt]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,Dt.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Bt,e.TEXTURE_2D,st,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){let y=A.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[y])}}}function w(A){return Math.min(s.maxSamples,A.samples)}function zt(A){let y=i.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function vt(A){let y=r.render.frame;u.get(A)!==y&&(u.set(A,y),A.update())}function Pt(A,y){let I=A.colorSpace,X=A.format,j=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||I!==Ar&&I!==Ks&&(fe.getTransfer(I)===xe?(X!==Ii||j!==jn)&&Zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):qt("WebGLTextures: Unsupported texture color space:",I)),y}function ct(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=B,this.setTexture2D=W,this.setTexture2DArray=k,this.setTexture3D=H,this.setTextureCube=Q,this.rebindTextures=re,this.setupRenderTarget=Jt,this.updateRenderTargetMipmap=tt,this.updateMultisampleRenderTarget=yt,this.setupDepthRenderbuffer=ne,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=zt,this.isReversedDepthBuffer=function(){return n.buffers.depth.getReversed()}}function oU(e,t){function n(i,s=Ks){let a,r=fe.getTransfer(s);if(i===jn)return e.UNSIGNED_BYTE;if(i===Dd)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Nd)return e.UNSIGNED_SHORT_5_5_5_1;if(i===L_)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===I_)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===N_)return e.BYTE;if(i===U_)return e.SHORT;if(i===El)return e.UNSIGNED_SHORT;if(i===Rd)return e.INT;if(i===Zi)return e.UNSIGNED_INT;if(i===Ji)return e.FLOAT;if(i===xs)return e.HALF_FLOAT;if(i===O_)return e.ALPHA;if(i===P_)return e.RGB;if(i===Ii)return e.RGBA;if(i===_s)return e.DEPTH_COMPONENT;if(i===qa)return e.DEPTH_STENCIL;if(i===z_)return e.RED;if(i===Ud)return e.RED_INTEGER;if(i===Lr)return e.RG;if(i===Ld)return e.RG_INTEGER;if(i===Id)return e.RGBA_INTEGER;if(i===_u||i===vu||i===yu||i===xu)if(r===xe)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===_u)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===vu)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===yu)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===xu)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===_u)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===vu)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===yu)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===xu)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Od||i===Pd||i===zd||i===Bd)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===Od)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Pd)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===zd)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Bd)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Fd||i===Vd||i===Hd||i===Gd||i===kd||i===Xd||i===qd)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(i===Fd||i===Vd)return r===xe?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===Hd)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===Gd)return a.COMPRESSED_R11_EAC;if(i===kd)return a.COMPRESSED_SIGNED_R11_EAC;if(i===Xd)return a.COMPRESSED_RG11_EAC;if(i===qd)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Wd||i===Yd||i===Zd||i===Jd||i===Kd||i===Qd||i===jd||i===$d||i===tp||i===ep||i===np||i===ip||i===sp||i===ap)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(i===Wd)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Yd)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Zd)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Jd)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Kd)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Qd)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===jd)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===$d)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===tp)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ep)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===np)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ip)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===sp)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ap)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===rp||i===op||i===lp)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(i===rp)return r===xe?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===op)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===lp)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===cp||i===up||i===hp||i===fp)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(i===cp)return a.COMPRESSED_RED_RGTC1_EXT;if(i===up)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===hp)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===fp)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Al?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:n}}var lU=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,cU=`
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

}`,rv=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n){if(this.texture===null){let i=new nu(t.texture);(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let n=t.cameras[0].viewport,i=new di({vertexShader:lU,fragmentShader:cU,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new qe(new Ha(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ov=class extends Js{constructor(t,n){super();let i=this,s=null,a=1,r=null,o="local-floor",l=1,c=null,u=null,f=null,h=null,p=null,g=null,S=typeof XRWebGLBinding<"u",m=new rv,d={},_=n.getContextAttributes(),v=null,x=null,E=[],R=[],C=new pt,U=null,b=new Dn;b.viewport=new He;let M=new Dn;M.viewport=new He;let D=[b,M],B=new vd,z=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let et=E[Z];return et===void 0&&(et=new fl,E[Z]=et),et.getTargetRaySpace()},this.getControllerGrip=function(Z){let et=E[Z];return et===void 0&&(et=new fl,E[Z]=et),et.getGripSpace()},this.getHand=function(Z){let et=E[Z];return et===void 0&&(et=new fl,E[Z]=et),et.getHandSpace()};function W(Z){let et=R.indexOf(Z.inputSource);if(et===-1)return;let Et=E[et];Et!==void 0&&(Et.update(Z.inputSource,Z.frame,c||r),Et.dispatchEvent({type:Z.type,data:Z.inputSource}))}function k(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",H);for(let Z=0;Z<E.length;Z++){let et=R[Z];et!==null&&(R[Z]=null,E[Z].disconnect(et))}z=null,q=null,m.reset();for(let Z in d)delete d[Z];t.setRenderTarget(v),p=null,h=null,f=null,s=null,x=null,de.stop(),i.isPresenting=!1,t.setPixelRatio(U),t.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){a=Z,i.isPresenting===!0&&Zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,i.isPresenting===!0&&Zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return f===null&&S&&(f=new XRWebGLBinding(s,n)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(v=t.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",k),s.addEventListener("inputsourceschange",H),_.xrCompatible!==!0&&await n.makeXRCompatible(),U=t.getPixelRatio(),t.getSize(C),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let Et=null,Ht=null,At=null;_.depth&&(At=_.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,Et=_.stencil?qa:_s,Ht=_.stencil?Al:Zi);let ne={colorFormat:n.RGBA8,depthFormat:At,scaleFactor:a};f=this.getBinding(),h=f.createProjectionLayer(ne),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),x=new fi(h.textureWidth,h.textureHeight,{format:Ii,type:jn,depthTexture:new Fa(h.textureWidth,h.textureHeight,Ht,void 0,void 0,void 0,void 0,void 0,void 0,Et),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{let Et={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(s,n,Et),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new fi(p.framebufferWidth,p.framebufferHeight,{format:Ii,type:jn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(o),de.setContext(s),de.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function H(Z){for(let et=0;et<Z.removed.length;et++){let Et=Z.removed[et],Ht=R.indexOf(Et);Ht>=0&&(R[Ht]=null,E[Ht].disconnect(Et))}for(let et=0;et<Z.added.length;et++){let Et=Z.added[et],Ht=R.indexOf(Et);if(Ht===-1){for(let ne=0;ne<E.length;ne++)if(ne>=R.length){R.push(Et),Ht=ne;break}else if(R[ne]===null){R[ne]=Et,Ht=ne;break}if(Ht===-1)break}let At=E[Ht];At&&At.connect(Et)}}let Q=new N,gt=new N;function lt(Z,et,Et){Q.setFromMatrixPosition(et.matrixWorld),gt.setFromMatrixPosition(Et.matrixWorld);let Ht=Q.distanceTo(gt),At=et.projectionMatrix.elements,ne=Et.projectionMatrix.elements,re=At[14]/(At[10]-1),Jt=At[14]/(At[10]+1),tt=(At[9]+1)/At[5],it=(At[9]-1)/At[5],nt=(At[8]-1)/At[0],yt=(ne[8]+1)/ne[0],w=re*nt,zt=re*yt,vt=Ht/(-nt+yt),Pt=vt*-nt;if(et.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(Pt),Z.translateZ(vt),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),At[10]===-1)Z.projectionMatrix.copy(et.projectionMatrix),Z.projectionMatrixInverse.copy(et.projectionMatrixInverse);else{let ct=re+vt,A=Jt+vt,y=w-Pt,I=zt+(Ht-Pt),X=tt*Jt/A*ct,j=it*Jt/A*ct;Z.projectionMatrix.makePerspective(y,I,X,j,ct,A),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function mt(Z,et){et===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(et.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let et=Z.near,Et=Z.far;m.texture!==null&&(m.depthNear>0&&(et=m.depthNear),m.depthFar>0&&(Et=m.depthFar)),B.near=M.near=b.near=et,B.far=M.far=b.far=Et,(z!==B.near||q!==B.far)&&(s.updateRenderState({depthNear:B.near,depthFar:B.far}),z=B.near,q=B.far),B.layers.mask=Z.layers.mask|6,b.layers.mask=B.layers.mask&3,M.layers.mask=B.layers.mask&5;let Ht=Z.parent,At=B.cameras;mt(B,Ht);for(let ne=0;ne<At.length;ne++)mt(At[ne],Ht);At.length===2?lt(B,b,M):B.projectionMatrix.copy(b.projectionMatrix),Ot(Z,B,Ht)};function Ot(Z,et,Et){Et===null?Z.matrix.copy(et.matrixWorld):(Z.matrix.copy(Et.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(et.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(et.projectionMatrix),Z.projectionMatrixInverse.copy(et.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Zf*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(h===null&&p===null))return l},this.setFoveation=function(Z){l=Z,h!==null&&(h.fixedFoveation=Z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(B)},this.getCameraTexture=function(Z){return d[Z]};let Xt=null;function me(Z,et){if(u=et.getViewerPose(c||r),g=et,u!==null){let Et=u.views;p!==null&&(t.setRenderTargetFramebuffer(x,p.framebuffer),t.setRenderTarget(x));let Ht=!1;Et.length!==B.cameras.length&&(B.cameras.length=0,Ht=!0);for(let Jt=0;Jt<Et.length;Jt++){let tt=Et[Jt],it=null;if(p!==null)it=p.getViewport(tt);else{let yt=f.getViewSubImage(h,tt);it=yt.viewport,Jt===0&&(t.setRenderTargetTextures(x,yt.colorTexture,yt.depthStencilTexture),t.setRenderTarget(x))}let nt=D[Jt];nt===void 0&&(nt=new Dn,nt.layers.enable(Jt),nt.viewport=new He,D[Jt]=nt),nt.matrix.fromArray(tt.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(tt.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(it.x,it.y,it.width,it.height),Jt===0&&(B.matrix.copy(nt.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),Ht===!0&&B.cameras.push(nt)}let At=s.enabledFeatures;if(At&&At.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){f=i.getBinding();let Jt=f.getDepthInformation(Et[0]);Jt&&Jt.isValid&&Jt.texture&&m.init(Jt,s.renderState)}if(At&&At.includes("camera-access")&&S){t.state.unbindTexture(),f=i.getBinding();for(let Jt=0;Jt<Et.length;Jt++){let tt=Et[Jt].camera;if(tt){let it=d[tt];it||(it=new nu,d[tt]=it);let nt=f.getCameraImage(tt);it.sourceTexture=nt}}}}for(let Et=0;Et<E.length;Et++){let Ht=R[Et],At=E[Et];Ht!==null&&At!==void 0&&At.update(Ht,et,c||r)}Xt&&Xt(Z,et),et.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:et}),g=null}let de=new vT;de.setAnimationLoop(me),this.setAnimationLoop=function(Z){Xt=Z},this.dispose=function(){}}},Pr=new Wi,uU=new Oe;function hU(e,t){function n(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function i(m,d){d.color.getRGB(m.fogColor.value,G_(e)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,_,v,x){d.isMeshBasicMaterial||d.isMeshLambertMaterial?a(m,d):d.isMeshToonMaterial?(a(m,d),f(m,d)):d.isMeshPhongMaterial?(a(m,d),u(m,d)):d.isMeshStandardMaterial?(a(m,d),h(m,d),d.isMeshPhysicalMaterial&&p(m,d,x)):d.isMeshMatcapMaterial?(a(m,d),g(m,d)):d.isMeshDepthMaterial?a(m,d):d.isMeshDistanceMaterial?(a(m,d),S(m,d)):d.isMeshNormalMaterial?a(m,d):d.isLineBasicMaterial?(r(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?l(m,d,_,v):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function a(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,n(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,n(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,n(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Hn&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,n(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Hn&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,n(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,n(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,n(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let _=t.get(d),v=_.envMap,x=_.envMapRotation;v&&(m.envMap.value=v,Pr.copy(x),Pr.x*=-1,Pr.y*=-1,Pr.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Pr.y*=-1,Pr.z*=-1),m.envMapRotation.value.setFromMatrix4(uU.makeRotationFromEuler(Pr)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,n(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,n(d.aoMap,m.aoMapTransform))}function r(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,n(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,_,v){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*_,m.scale.value=v*.5,d.map&&(m.map.value=d.map,n(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,n(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,n(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,n(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function u(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function f(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function h(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,n(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,n(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,_){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,n(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,n(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,n(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,n(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,n(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Hn&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,n(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,n(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,n(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,n(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,n(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,n(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,n(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function S(m,d){let _=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function fU(e,t,n,i){let s={},a={},r=[],o=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,v){let x=v.program;i.uniformBlockBinding(_,x)}function c(_,v){let x=s[_.id];x===void 0&&(g(_),x=u(_),s[_.id]=x,_.addEventListener("dispose",m));let E=v.program;i.updateUBOMapping(_,E);let R=t.render.frame;a[_.id]!==R&&(h(_),a[_.id]=R)}function u(_){let v=f();_.__bindingPointIndex=v;let x=e.createBuffer(),E=_.__size,R=_.usage;return e.bindBuffer(e.UNIFORM_BUFFER,x),e.bufferData(e.UNIFORM_BUFFER,E,R),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,v,x),x}function f(){for(let _=0;_<o;_++)if(r.indexOf(_)===-1)return r.push(_),_;return qt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(_){let v=s[_.id],x=_.uniforms,E=_.__cache;e.bindBuffer(e.UNIFORM_BUFFER,v);for(let R=0,C=x.length;R<C;R++){let U=Array.isArray(x[R])?x[R]:[x[R]];for(let b=0,M=U.length;b<M;b++){let D=U[b];if(p(D,R,b,E)===!0){let B=D.__offset,z=Array.isArray(D.value)?D.value:[D.value],q=0;for(let W=0;W<z.length;W++){let k=z[W],H=S(k);typeof k=="number"||typeof k=="boolean"?(D.__data[0]=k,e.bufferSubData(e.UNIFORM_BUFFER,B+q,D.__data)):k.isMatrix3?(D.__data[0]=k.elements[0],D.__data[1]=k.elements[1],D.__data[2]=k.elements[2],D.__data[3]=0,D.__data[4]=k.elements[3],D.__data[5]=k.elements[4],D.__data[6]=k.elements[5],D.__data[7]=0,D.__data[8]=k.elements[6],D.__data[9]=k.elements[7],D.__data[10]=k.elements[8],D.__data[11]=0):(k.toArray(D.__data,q),q+=H.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,B,D.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function p(_,v,x,E){let R=_.value,C=v+"_"+x;if(E[C]===void 0)return typeof R=="number"||typeof R=="boolean"?E[C]=R:E[C]=R.clone(),!0;{let U=E[C];if(typeof R=="number"||typeof R=="boolean"){if(U!==R)return E[C]=R,!0}else if(U.equals(R)===!1)return U.copy(R),!0}return!1}function g(_){let v=_.uniforms,x=0,E=16;for(let C=0,U=v.length;C<U;C++){let b=Array.isArray(v[C])?v[C]:[v[C]];for(let M=0,D=b.length;M<D;M++){let B=b[M],z=Array.isArray(B.value)?B.value:[B.value];for(let q=0,W=z.length;q<W;q++){let k=z[q],H=S(k),Q=x%E,gt=Q%H.boundary,lt=Q+gt;x+=gt,lt!==0&&E-lt<H.storage&&(x+=E-lt),B.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=x,x+=H.storage}}}let R=x%E;return R>0&&(x+=E-R),_.__size=x,_.__cache={},this}function S(_){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=48,v.storage=48):_.isMatrix4?(v.boundary=64,v.storage=64):_.isTexture?Zt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):Zt("WebGLRenderer: Unsupported uniform value type.",_),v}function m(_){let v=_.target;v.removeEventListener("dispose",m);let x=r.indexOf(v.__bindingPointIndex);r.splice(x,1),e.deleteBuffer(s[v.id]),delete s[v.id],delete a[v.id]}function d(){for(let _ in s)e.deleteBuffer(s[_]);r=[],s={},a={}}return{bind:l,update:c,dispose:d}}var dU=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ss=null;function pU(){return Ss===null&&(Ss=new pl(dU,16,16,Lr,xs),Ss.name="DFG_LUT",Ss.minFilter=an,Ss.magFilter=an,Ss.wrapS=Li,Ss.wrapT=Li,Ss.generateMipmaps=!1,Ss.needsUpdate=!0),Ss}var _p=class{constructor(t={}){let{canvas:n=Hb(),context:i=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:p=jn}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=r;let S=p,m=new Set([Id,Ld,Ud]),d=new Set([jn,Zi,El,Al,Dd,Nd]),_=new Uint32Array(4),v=new Int32Array(4),x=null,E=null,R=[],C=[],U=null;this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Yi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,M=!1;this._outputColorSpace=bn;let D=0,B=0,z=null,q=-1,W=null,k=new He,H=new He,Q=null,gt=new te(0),lt=0,mt=n.width,Ot=n.height,Xt=1,me=null,de=null,Z=new He(0,0,mt,Ot),et=new He(0,0,mt,Ot),Et=!1,Ht=new ml,At=!1,ne=!1,re=new Oe,Jt=new N,tt=new He,it={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},nt=!1;function yt(){return z===null?Xt:1}let w=i;function zt(T,O){return n.getContext(T,O)}try{let T={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${"182"}`),n.addEventListener("webglcontextlost",Wt,!1),n.addEventListener("webglcontextrestored",Se,!1),n.addEventListener("webglcontextcreationerror",ue,!1),w===null){let O="webgl2";if(w=zt(O,T),w===null)throw zt(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw qt("WebGLRenderer: "+T.message),T}let vt,Pt,ct,A,y,I,X,j,Y,Dt,ht,Ct,Bt,st,J,Rt,Ut,dt,Qt,L,ot,at,St,rt;function $(){vt=new SD(w),vt.init(),at=new oU(w,vt),Pt=new fD(w,vt,t,at),ct=new aU(w,vt),Pt.reversedDepthBuffer&&h&&ct.buffers.depth.setReversed(!0),A=new TD(w),y=new XN,I=new rU(w,vt,ct,y,Pt,at,A),X=new pD(b),j=new xD(b),Y=new CR(w),St=new uD(w,Y),Dt=new MD(w,Y,A,St),ht=new AD(w,Dt,Y,A),Qt=new ED(w,Pt,I),Rt=new dD(y),Ct=new kN(b,X,j,vt,Pt,St,Rt),Bt=new hU(b,y),st=new WN,J=new jN(vt),dt=new cD(b,X,j,ct,ht,g,l),Ut=new iU(b,ht,Pt),rt=new fU(w,A,Pt,ct),L=new hD(w,vt,A),ot=new bD(w,vt,A),A.programs=Ct.programs,b.capabilities=Pt,b.extensions=vt,b.properties=y,b.renderLists=st,b.shadowMap=Ut,b.state=ct,b.info=A}$(),S!==jn&&(U=new CD(S,n.width,n.height,s,a));let ut=new ov(b,w);this.xr=ut,this.getContext=function(){return w},this.getContextAttributes=function(){return w.getContextAttributes()},this.forceContextLoss=function(){let T=vt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=vt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return Xt},this.setPixelRatio=function(T){T!==void 0&&(Xt=T,this.setSize(mt,Ot,!1))},this.getSize=function(T){return T.set(mt,Ot)},this.setSize=function(T,O,G=!0){if(ut.isPresenting){Zt("WebGLRenderer: Can't change size while VR device is presenting.");return}mt=T,Ot=O,n.width=Math.floor(T*Xt),n.height=Math.floor(O*Xt),G===!0&&(n.style.width=T+"px",n.style.height=O+"px"),U!==null&&U.setSize(n.width,n.height),this.setViewport(0,0,T,O)},this.getDrawingBufferSize=function(T){return T.set(mt*Xt,Ot*Xt).floor()},this.setDrawingBufferSize=function(T,O,G){mt=T,Ot=O,Xt=G,n.width=Math.floor(T*G),n.height=Math.floor(O*G),this.setViewport(0,0,T,O)},this.setEffects=function(T){if(S===jn){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let O=0;O<T.length;O++)if(T[O].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}U.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(k)},this.getViewport=function(T){return T.copy(Z)},this.setViewport=function(T,O,G,F){T.isVector4?Z.set(T.x,T.y,T.z,T.w):Z.set(T,O,G,F),ct.viewport(k.copy(Z).multiplyScalar(Xt).round())},this.getScissor=function(T){return T.copy(et)},this.setScissor=function(T,O,G,F){T.isVector4?et.set(T.x,T.y,T.z,T.w):et.set(T,O,G,F),ct.scissor(H.copy(et).multiplyScalar(Xt).round())},this.getScissorTest=function(){return Et},this.setScissorTest=function(T){ct.setScissorTest(Et=T)},this.setOpaqueSort=function(T){me=T},this.setTransparentSort=function(T){de=T},this.getClearColor=function(T){return T.copy(dt.getClearColor())},this.setClearColor=function(){dt.setClearColor(...arguments)},this.getClearAlpha=function(){return dt.getClearAlpha()},this.setClearAlpha=function(){dt.setClearAlpha(...arguments)},this.clear=function(T=!0,O=!0,G=!0){let F=0;if(T){let P=!1;if(z!==null){let _t=z.texture.format;P=m.has(_t)}if(P){let _t=z.texture.type,bt=d.has(_t),xt=dt.getClearColor(),Nt=dt.getClearAlpha(),It=xt.r,Gt=xt.g,Ft=xt.b;bt?(_[0]=It,_[1]=Gt,_[2]=Ft,_[3]=Nt,w.clearBufferuiv(w.COLOR,0,_)):(v[0]=It,v[1]=Gt,v[2]=Ft,v[3]=Nt,w.clearBufferiv(w.COLOR,0,v))}else F|=w.COLOR_BUFFER_BIT}O&&(F|=w.DEPTH_BUFFER_BIT),G&&(F|=w.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),w.clear(F)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",Wt,!1),n.removeEventListener("webglcontextrestored",Se,!1),n.removeEventListener("webglcontextcreationerror",ue,!1),dt.dispose(),st.dispose(),J.dispose(),y.dispose(),X.dispose(),j.dispose(),ht.dispose(),St.dispose(),rt.dispose(),Ct.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",Ll),ut.removeEventListener("sessionend",Il),Ts.stop()};function Wt(T){T.preventDefault(),H_("WebGLRenderer: Context Lost."),M=!0}function Se(){H_("WebGLRenderer: Context Restored."),M=!1;let T=A.autoReset,O=Ut.enabled,G=Ut.autoUpdate,F=Ut.needsUpdate,P=Ut.type;$(),A.autoReset=T,Ut.enabled=O,Ut.autoUpdate=G,Ut.needsUpdate=F,Ut.type=P}function ue(T){qt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Un(T){let O=T.target;O.removeEventListener("dispose",Un),_i(O)}function _i(T){Ul(T),y.remove(T)}function Ul(T){let O=y.get(T).programs;O!==void 0&&(O.forEach(function(G){Ct.releaseProgram(G)}),T.isShaderMaterial&&Ct.releaseShaderCache(T))}this.renderBufferDirect=function(T,O,G,F,P,_t){O===null&&(O=it);let bt=P.isMesh&&P.matrixWorld.determinant()<0,xt=Du(T,O,G,F,P);ct.setMaterial(F,bt);let Nt=G.index,It=1;if(F.wireframe===!0){if(Nt=Dt.getWireframeAttribute(G),Nt===void 0)return;It=2}let Gt=G.drawRange,Ft=G.attributes.position,V=Gt.start*It,ft=(Gt.start+Gt.count)*It;_t!==null&&(V=Math.max(V,_t.start*It),ft=Math.min(ft,(_t.start+_t.count)*It)),Nt!==null?(V=Math.max(V,0),ft=Math.min(ft,Nt.count)):Ft!=null&&(V=Math.max(V,0),ft=Math.min(ft,Ft.count));let Lt=ft-V;if(Lt<0||Lt===1/0)return;St.setup(P,F,xt,G,Nt);let wt,Vt=L;if(Nt!==null&&(wt=Y.get(Nt),Vt=ot,Vt.setIndex(wt)),P.isMesh)F.wireframe===!0?(ct.setLineWidth(F.wireframeLinewidth*yt()),Vt.setMode(w.LINES)):Vt.setMode(w.TRIANGLES);else if(P.isLine){let Tt=F.linewidth;Tt===void 0&&(Tt=1),ct.setLineWidth(Tt*yt()),P.isLineSegments?Vt.setMode(w.LINES):P.isLineLoop?Vt.setMode(w.LINE_LOOP):Vt.setMode(w.LINE_STRIP)}else P.isPoints?Vt.setMode(w.POINTS):P.isSprite&&Vt.setMode(w.TRIANGLES);if(P.isBatchedMesh)if(P._multiDrawInstances!==null)ol("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Vt.renderMultiDrawInstances(P._multiDrawStarts,P._multiDrawCounts,P._multiDrawCount,P._multiDrawInstances);else if(vt.get("WEBGL_multi_draw"))Vt.renderMultiDraw(P._multiDrawStarts,P._multiDrawCounts,P._multiDrawCount);else{let Tt=P._multiDrawStarts,se=P._multiDrawCounts,kt=P._multiDrawCount,we=Nt?Y.get(Nt).bytesPerElement:1,Ye=y.get(F).currentProgram.getUniforms();for(let Ze=0;Ze<kt;Ze++)Ye.setValue(w,"_gl_DrawID",Ze),Vt.render(Tt[Ze]/we,se[Ze])}else if(P.isInstancedMesh)Vt.renderInstances(V,Lt,P.count);else if(G.isInstancedBufferGeometry){let Tt=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,se=Math.min(G.instanceCount,Tt);Vt.renderInstances(V,Lt,se)}else Vt.render(V,Lt)};function vi(T,O,G){T.transparent===!0&&T.side===gi&&T.forceSinglePass===!1?(T.side=Hn,T.needsUpdate=!0,kr(T,O,G),T.side=Zs,T.needsUpdate=!0,kr(T,O,G),T.side=gi):kr(T,O,G)}this.compile=function(T,O,G=null){G===null&&(G=T),E=J.get(G),E.init(O),C.push(E),G.traverseVisible(function(P){P.isLight&&P.layers.test(O.layers)&&(E.pushLight(P),P.castShadow&&E.pushShadow(P))}),T!==G&&T.traverseVisible(function(P){P.isLight&&P.layers.test(O.layers)&&(E.pushLight(P),P.castShadow&&E.pushShadow(P))}),E.setupLights();let F=new Set;return T.traverse(function(P){if(!(P.isMesh||P.isPoints||P.isLine||P.isSprite))return;let _t=P.material;if(_t)if(Array.isArray(_t))for(let bt=0;bt<_t.length;bt++){let xt=_t[bt];vi(xt,G,P),F.add(xt)}else vi(_t,G,P),F.add(_t)}),E=C.pop(),F},this.compileAsync=function(T,O,G=null){let F=this.compile(T,O,G);return new Promise(P=>{function _t(){if(F.forEach(function(bt){y.get(bt).currentProgram.isReady()&&F.delete(bt)}),F.size===0){P(T);return}setTimeout(_t,10)}vt.get("KHR_parallel_shader_compile")!==null?_t():setTimeout(_t,10)})};let Fr=null;function Cu(T){Fr&&Fr(T)}function Ll(){Ts.stop()}function Il(){Ts.start()}let Ts=new vT;Ts.setAnimationLoop(Cu),typeof self<"u"&&Ts.setContext(self),this.setAnimationLoop=function(T){Fr=T,ut.setAnimationLoop(T),T===null?Ts.stop():Ts.start()},ut.addEventListener("sessionstart",Ll),ut.addEventListener("sessionend",Il),this.render=function(T,O){if(O!==void 0&&O.isCamera!==!0){qt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;let G=ut.enabled===!0&&ut.isPresenting===!0,F=U!==null&&(z===null||G)&&U.begin(b,z);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(U===null||U.isCompositing()===!1)&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(O),O=ut.getCamera()),T.isScene===!0&&T.onBeforeRender(b,T,O,z),E=J.get(T,C.length),E.init(O),C.push(E),re.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),Ht.setFromProjectionMatrix(re,qi,O.reversedDepth),ne=this.localClippingEnabled,At=Rt.init(this.clippingPlanes,ne),x=st.get(T,R.length),x.init(),R.push(x),ut.enabled===!0&&ut.isPresenting===!0){let bt=b.xr.getDepthSensingMesh();bt!==null&&Vr(bt,O,-1/0,b.sortObjects)}Vr(T,O,0,b.sortObjects),x.finish(),b.sortObjects===!0&&x.sort(me,de),nt=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,nt&&dt.addToRenderList(x,T),this.info.render.frame++,At===!0&&Rt.beginShadows();let P=E.state.shadowsArray;if(Ut.render(P,T,O),At===!0&&Rt.endShadows(),this.info.autoReset===!0&&this.info.reset(),(F&&U.hasRenderPass())===!1){let bt=x.opaque,xt=x.transmissive;if(E.setupLights(),O.isArrayCamera){let Nt=O.cameras;if(xt.length>0)for(let It=0,Gt=Nt.length;It<Gt;It++){let Ft=Nt[It];Hr(bt,xt,T,Ft)}nt&&dt.render(T);for(let It=0,Gt=Nt.length;It<Gt;It++){let Ft=Nt[It];Es(x,T,Ft,Ft.viewport)}}else xt.length>0&&Hr(bt,xt,T,O),nt&&dt.render(T),Es(x,T,O)}z!==null&&B===0&&(I.updateMultisampleRenderTarget(z),I.updateRenderTargetMipmap(z)),F&&U.end(b),T.isScene===!0&&T.onAfterRender(b,T,O),St.resetDefaultState(),q=-1,W=null,C.pop(),C.length>0?(E=C[C.length-1],At===!0&&Rt.setGlobalState(b.clippingPlanes,E.state.camera)):E=null,R.pop(),R.length>0?x=R[R.length-1]:x=null};function Vr(T,O,G,F){if(T.visible===!1)return;if(T.layers.test(O.layers)){if(T.isGroup)G=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(O);else if(T.isLight)E.pushLight(T),T.castShadow&&E.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||Ht.intersectsSprite(T)){F&&tt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(re);let bt=ht.update(T),xt=T.material;xt.visible&&x.push(T,bt,xt,G,tt.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||Ht.intersectsObject(T))){let bt=ht.update(T),xt=T.material;if(F&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),tt.copy(T.boundingSphere.center)):(bt.boundingSphere===null&&bt.computeBoundingSphere(),tt.copy(bt.boundingSphere.center)),tt.applyMatrix4(T.matrixWorld).applyMatrix4(re)),Array.isArray(xt)){let Nt=bt.groups;for(let It=0,Gt=Nt.length;It<Gt;It++){let Ft=Nt[It],V=xt[Ft.materialIndex];V&&V.visible&&x.push(T,bt,V,G,tt.z,Ft)}}else xt.visible&&x.push(T,bt,xt,G,tt.z,null)}}let _t=T.children;for(let bt=0,xt=_t.length;bt<xt;bt++)Vr(_t[bt],O,G,F)}function Es(T,O,G,F){let{opaque:P,transmissive:_t,transparent:bt}=T;E.setupLightsView(G),At===!0&&Rt.setGlobalState(b.clippingPlanes,G),F&&ct.viewport(k.copy(F)),P.length>0&&Gr(P,O,G),_t.length>0&&Gr(_t,O,G),bt.length>0&&Gr(bt,O,G),ct.buffers.depth.setTest(!0),ct.buffers.depth.setMask(!0),ct.buffers.color.setMask(!0),ct.setPolygonOffset(!1)}function Hr(T,O,G,F){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[F.id]===void 0){let V=vt.has("EXT_color_buffer_half_float")||vt.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[F.id]=new fi(1,1,{generateMipmaps:!0,type:V?xs:jn,minFilter:ys,samples:Pt.samples,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:fe.workingColorSpace})}let _t=E.state.transmissionRenderTarget[F.id],bt=F.viewport||k;_t.setSize(bt.z*b.transmissionResolutionScale,bt.w*b.transmissionResolutionScale);let xt=b.getRenderTarget(),Nt=b.getActiveCubeFace(),It=b.getActiveMipmapLevel();b.setRenderTarget(_t),b.getClearColor(gt),lt=b.getClearAlpha(),lt<1&&b.setClearColor(16777215,.5),b.clear(),nt&&dt.render(G);let Gt=b.toneMapping;b.toneMapping=Yi;let Ft=F.viewport;if(F.viewport!==void 0&&(F.viewport=void 0),E.setupLightsView(F),At===!0&&Rt.setGlobalState(b.clippingPlanes,F),Gr(T,G,F),I.updateMultisampleRenderTarget(_t),I.updateRenderTargetMipmap(_t),vt.has("WEBGL_multisampled_render_to_texture")===!1){let V=!1;for(let ft=0,Lt=O.length;ft<Lt;ft++){let wt=O[ft],{object:Vt,geometry:Tt,material:se,group:kt}=wt;if(se.side===gi&&Vt.layers.test(F.layers)){let we=se.side;se.side=Hn,se.needsUpdate=!0,Ki(Vt,G,F,Tt,se,kt),se.side=we,se.needsUpdate=!0,V=!0}}V===!0&&(I.updateMultisampleRenderTarget(_t),I.updateRenderTargetMipmap(_t))}b.setRenderTarget(xt,Nt,It),b.setClearColor(gt,lt),Ft!==void 0&&(F.viewport=Ft),b.toneMapping=Gt}function Gr(T,O,G){let F=O.isScene===!0?O.overrideMaterial:null;for(let P=0,_t=T.length;P<_t;P++){let bt=T[P],{object:xt,geometry:Nt,group:It}=bt,Gt=bt.material;Gt.allowOverride===!0&&F!==null&&(Gt=F),xt.layers.test(G.layers)&&Ki(xt,O,G,Nt,Gt,It)}}function Ki(T,O,G,F,P,_t){T.onBeforeRender(b,O,G,F,P,_t),T.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),P.onBeforeRender(b,O,G,F,T,_t),P.transparent===!0&&P.side===gi&&P.forceSinglePass===!1?(P.side=Hn,P.needsUpdate=!0,b.renderBufferDirect(G,O,F,P,T,_t),P.side=Zs,P.needsUpdate=!0,b.renderBufferDirect(G,O,F,P,T,_t),P.side=gi):b.renderBufferDirect(G,O,F,P,T,_t),T.onAfterRender(b,O,G,F,P,_t)}function kr(T,O,G){O.isScene!==!0&&(O=it);let F=y.get(T),P=E.state.lights,_t=E.state.shadowsArray,bt=P.state.version,xt=Ct.getParameters(T,P.state,_t,O,G),Nt=Ct.getProgramCacheKey(xt),It=F.programs;F.environment=T.isMeshStandardMaterial?O.environment:null,F.fog=O.fog,F.envMap=(T.isMeshStandardMaterial?j:X).get(T.envMap||F.environment),F.envMapRotation=F.environment!==null&&T.envMap===null?O.environmentRotation:T.envMapRotation,It===void 0&&(T.addEventListener("dispose",Un),It=new Map,F.programs=It);let Gt=It.get(Nt);if(Gt!==void 0){if(F.currentProgram===Gt&&F.lightsStateVersion===bt)return Xr(T,xt),Gt}else xt.uniforms=Ct.getUniforms(T),T.onBeforeCompile(xt,b),Gt=Ct.acquireProgram(xt,Nt),It.set(Nt,Gt),F.uniforms=xt.uniforms;let Ft=F.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ft.clippingPlanes=Rt.uniform),Xr(T,xt),F.needsLights=Nu(T),F.lightsStateVersion=bt,F.needsLights&&(Ft.ambientLightColor.value=P.state.ambient,Ft.lightProbe.value=P.state.probe,Ft.directionalLights.value=P.state.directional,Ft.directionalLightShadows.value=P.state.directionalShadow,Ft.spotLights.value=P.state.spot,Ft.spotLightShadows.value=P.state.spotShadow,Ft.rectAreaLights.value=P.state.rectArea,Ft.ltc_1.value=P.state.rectAreaLTC1,Ft.ltc_2.value=P.state.rectAreaLTC2,Ft.pointLights.value=P.state.point,Ft.pointLightShadows.value=P.state.pointShadow,Ft.hemisphereLights.value=P.state.hemi,Ft.directionalShadowMap.value=P.state.directionalShadowMap,Ft.directionalShadowMatrix.value=P.state.directionalShadowMatrix,Ft.spotShadowMap.value=P.state.spotShadowMap,Ft.spotLightMatrix.value=P.state.spotLightMatrix,Ft.spotLightMap.value=P.state.spotLightMap,Ft.pointShadowMap.value=P.state.pointShadowMap,Ft.pointShadowMatrix.value=P.state.pointShadowMatrix),F.currentProgram=Gt,F.uniformsList=null,Gt}function Ru(T){if(T.uniformsList===null){let O=T.currentProgram.getUniforms();T.uniformsList=Rl.seqWithValue(O.seq,T.uniforms)}return T.uniformsList}function Xr(T,O){let G=y.get(T);G.outputColorSpace=O.outputColorSpace,G.batching=O.batching,G.batchingColor=O.batchingColor,G.instancing=O.instancing,G.instancingColor=O.instancingColor,G.instancingMorph=O.instancingMorph,G.skinning=O.skinning,G.morphTargets=O.morphTargets,G.morphNormals=O.morphNormals,G.morphColors=O.morphColors,G.morphTargetsCount=O.morphTargetsCount,G.numClippingPlanes=O.numClippingPlanes,G.numIntersection=O.numClipIntersection,G.vertexAlphas=O.vertexAlphas,G.vertexTangents=O.vertexTangents,G.toneMapping=O.toneMapping}function Du(T,O,G,F,P){O.isScene!==!0&&(O=it),I.resetTextureUnits();let _t=O.fog,bt=F.isMeshStandardMaterial?O.environment:null,xt=z===null?b.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:Ar,Nt=(F.isMeshStandardMaterial?j:X).get(F.envMap||bt),It=F.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Gt=!!G.attributes.tangent&&(!!F.normalMap||F.anisotropy>0),Ft=!!G.morphAttributes.position,V=!!G.morphAttributes.normal,ft=!!G.morphAttributes.color,Lt=Yi;F.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(Lt=b.toneMapping);let wt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Vt=wt!==void 0?wt.length:0,Tt=y.get(F),se=E.state.lights;if(At===!0&&(ne===!0||T!==W)){let cn=T===W&&F.id===q;Rt.setState(F,T,cn)}let kt=!1;F.version===Tt.__version?(Tt.needsLights&&Tt.lightsStateVersion!==se.state.version||Tt.outputColorSpace!==xt||P.isBatchedMesh&&Tt.batching===!1||!P.isBatchedMesh&&Tt.batching===!0||P.isBatchedMesh&&Tt.batchingColor===!0&&P.colorTexture===null||P.isBatchedMesh&&Tt.batchingColor===!1&&P.colorTexture!==null||P.isInstancedMesh&&Tt.instancing===!1||!P.isInstancedMesh&&Tt.instancing===!0||P.isSkinnedMesh&&Tt.skinning===!1||!P.isSkinnedMesh&&Tt.skinning===!0||P.isInstancedMesh&&Tt.instancingColor===!0&&P.instanceColor===null||P.isInstancedMesh&&Tt.instancingColor===!1&&P.instanceColor!==null||P.isInstancedMesh&&Tt.instancingMorph===!0&&P.morphTexture===null||P.isInstancedMesh&&Tt.instancingMorph===!1&&P.morphTexture!==null||Tt.envMap!==Nt||F.fog===!0&&Tt.fog!==_t||Tt.numClippingPlanes!==void 0&&(Tt.numClippingPlanes!==Rt.numPlanes||Tt.numIntersection!==Rt.numIntersection)||Tt.vertexAlphas!==It||Tt.vertexTangents!==Gt||Tt.morphTargets!==Ft||Tt.morphNormals!==V||Tt.morphColors!==ft||Tt.toneMapping!==Lt||Tt.morphTargetsCount!==Vt)&&(kt=!0):(kt=!0,Tt.__version=F.version);let we=Tt.currentProgram;kt===!0&&(we=kr(F,O,P));let Ye=!1,Ze=!1,Oi=!1,ge=we.getUniforms(),ln=Tt.uniforms;if(ct.useProgram(we.program)&&(Ye=!0,Ze=!0,Oi=!0),F.id!==q&&(q=F.id,Ze=!0),Ye||W!==T){ct.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),ge.setValue(w,"projectionMatrix",T.projectionMatrix),ge.setValue(w,"viewMatrix",T.matrixWorldInverse);let Ce=ge.map.cameraPosition;Ce!==void 0&&Ce.setValue(w,Jt.setFromMatrixPosition(T.matrixWorld)),Pt.logarithmicDepthBuffer&&ge.setValue(w,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(F.isMeshPhongMaterial||F.isMeshToonMaterial||F.isMeshLambertMaterial||F.isMeshBasicMaterial||F.isMeshStandardMaterial||F.isShaderMaterial)&&ge.setValue(w,"isOrthographic",T.isOrthographicCamera===!0),W!==T&&(W=T,Ze=!0,Oi=!0)}if(Tt.needsLights&&(se.state.directionalShadowMap.length>0&&ge.setValue(w,"directionalShadowMap",se.state.directionalShadowMap,I),se.state.spotShadowMap.length>0&&ge.setValue(w,"spotShadowMap",se.state.spotShadowMap,I),se.state.pointShadowMap.length>0&&ge.setValue(w,"pointShadowMap",se.state.pointShadowMap,I)),P.isSkinnedMesh){ge.setOptional(w,P,"bindMatrix"),ge.setOptional(w,P,"bindMatrixInverse");let cn=P.skeleton;cn&&(cn.boneTexture===null&&cn.computeBoneTexture(),ge.setValue(w,"boneTexture",cn.boneTexture,I))}P.isBatchedMesh&&(ge.setOptional(w,P,"batchingTexture"),ge.setValue(w,"batchingTexture",P._matricesTexture,I),ge.setOptional(w,P,"batchingIdTexture"),ge.setValue(w,"batchingIdTexture",P._indirectTexture,I),ge.setOptional(w,P,"batchingColorTexture"),P._colorsTexture!==null&&ge.setValue(w,"batchingColorTexture",P._colorsTexture,I));let Je=G.morphAttributes;if((Je.position!==void 0||Je.normal!==void 0||Je.color!==void 0)&&Qt.update(P,G,we),(Ze||Tt.receiveShadow!==P.receiveShadow)&&(Tt.receiveShadow=P.receiveShadow,ge.setValue(w,"receiveShadow",P.receiveShadow)),F.isMeshGouraudMaterial&&F.envMap!==null&&(ln.envMap.value=Nt,ln.flipEnvMap.value=Nt.isCubeTexture&&Nt.isRenderTargetTexture===!1?-1:1),F.isMeshStandardMaterial&&F.envMap===null&&O.environment!==null&&(ln.envMapIntensity.value=O.environmentIntensity),ln.dfgLUT!==void 0&&(ln.dfgLUT.value=pU()),Ze&&(ge.setValue(w,"toneMappingExposure",b.toneMappingExposure),Tt.needsLights&&Tp(ln,Oi),_t&&F.fog===!0&&Bt.refreshFogUniforms(ln,_t),Bt.refreshMaterialUniforms(ln,F,Xt,Ot,E.state.transmissionRenderTarget[T.id]),Rl.upload(w,Ru(Tt),ln,I)),F.isShaderMaterial&&F.uniformsNeedUpdate===!0&&(Rl.upload(w,Ru(Tt),ln,I),F.uniformsNeedUpdate=!1),F.isSpriteMaterial&&ge.setValue(w,"center",P.center),ge.setValue(w,"modelViewMatrix",P.modelViewMatrix),ge.setValue(w,"normalMatrix",P.normalMatrix),ge.setValue(w,"modelMatrix",P.matrixWorld),F.isShaderMaterial||F.isRawShaderMaterial){let cn=F.uniformsGroups;for(let Ce=0,yi=cn.length;Ce<yi;Ce++){let he=cn[Ce];rt.update(he,we),rt.bind(he,we)}}return we}function Tp(T,O){T.ambientLightColor.needsUpdate=O,T.lightProbe.needsUpdate=O,T.directionalLights.needsUpdate=O,T.directionalLightShadows.needsUpdate=O,T.pointLights.needsUpdate=O,T.pointLightShadows.needsUpdate=O,T.spotLights.needsUpdate=O,T.spotLightShadows.needsUpdate=O,T.rectAreaLights.needsUpdate=O,T.hemisphereLights.needsUpdate=O}function Nu(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(T,O,G){let F=y.get(T);F.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,F.__autoAllocateDepthBuffer===!1&&(F.__useRenderToTexture=!1),y.get(T.texture).__webglTexture=O,y.get(T.depthTexture).__webglTexture=F.__autoAllocateDepthBuffer?void 0:G,F.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,O){let G=y.get(T);G.__webglFramebuffer=O,G.__useDefaultFramebuffer=O===void 0};let Qi=w.createFramebuffer();this.setRenderTarget=function(T,O=0,G=0){z=T,D=O,B=G;let F=null,P=!1,_t=!1;if(T){let xt=y.get(T);if(xt.__useDefaultFramebuffer!==void 0){ct.bindFramebuffer(w.FRAMEBUFFER,xt.__webglFramebuffer),k.copy(T.viewport),H.copy(T.scissor),Q=T.scissorTest,ct.viewport(k),ct.scissor(H),ct.setScissorTest(Q),q=-1;return}else if(xt.__webglFramebuffer===void 0)I.setupRenderTarget(T);else if(xt.__hasExternalTextures)I.rebindTextures(T,y.get(T.texture).__webglTexture,y.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Gt=T.depthTexture;if(xt.__boundDepthTexture!==Gt){if(Gt!==null&&y.has(Gt)&&(T.width!==Gt.image.width||T.height!==Gt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(T)}}let Nt=T.texture;(Nt.isData3DTexture||Nt.isDataArrayTexture||Nt.isCompressedArrayTexture)&&(_t=!0);let It=y.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(It[O])?F=It[O][G]:F=It[O],P=!0):T.samples>0&&I.useMultisampledRTT(T)===!1?F=y.get(T).__webglMultisampledFramebuffer:Array.isArray(It)?F=It[G]:F=It,k.copy(T.viewport),H.copy(T.scissor),Q=T.scissorTest}else k.copy(Z).multiplyScalar(Xt).floor(),H.copy(et).multiplyScalar(Xt).floor(),Q=Et;if(G!==0&&(F=Qi),ct.bindFramebuffer(w.FRAMEBUFFER,F)&&ct.drawBuffers(T,F),ct.viewport(k),ct.scissor(H),ct.setScissorTest(Q),P){let xt=y.get(T.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_CUBE_MAP_POSITIVE_X+O,xt.__webglTexture,G)}else if(_t){let xt=O;for(let Nt=0;Nt<T.textures.length;Nt++){let It=y.get(T.textures[Nt]);w.framebufferTextureLayer(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0+Nt,It.__webglTexture,G,xt)}}else if(T!==null&&G!==0){let xt=y.get(T.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,xt.__webglTexture,G)}q=-1},this.readRenderTargetPixels=function(T,O,G,F,P,_t,bt,xt=0){if(!(T&&T.isWebGLRenderTarget)){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=y.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&bt!==void 0&&(Nt=Nt[bt]),Nt){ct.bindFramebuffer(w.FRAMEBUFFER,Nt);try{let It=T.textures[xt],Gt=It.format,Ft=It.type;if(!Pt.textureFormatReadable(Gt)){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Pt.textureTypeReadable(Ft)){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=T.width-F&&G>=0&&G<=T.height-P&&(T.textures.length>1&&w.readBuffer(w.COLOR_ATTACHMENT0+xt),w.readPixels(O,G,F,P,at.convert(Gt),at.convert(Ft),_t))}finally{let It=z!==null?y.get(z).__webglFramebuffer:null;ct.bindFramebuffer(w.FRAMEBUFFER,It)}}},this.readRenderTargetPixelsAsync=async function(T,O,G,F,P,_t,bt,xt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Nt=y.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&bt!==void 0&&(Nt=Nt[bt]),Nt)if(O>=0&&O<=T.width-F&&G>=0&&G<=T.height-P){ct.bindFramebuffer(w.FRAMEBUFFER,Nt);let It=T.textures[xt],Gt=It.format,Ft=It.type;if(!Pt.textureFormatReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Pt.textureTypeReadable(Ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let V=w.createBuffer();w.bindBuffer(w.PIXEL_PACK_BUFFER,V),w.bufferData(w.PIXEL_PACK_BUFFER,_t.byteLength,w.STREAM_READ),T.textures.length>1&&w.readBuffer(w.COLOR_ATTACHMENT0+xt),w.readPixels(O,G,F,P,at.convert(Gt),at.convert(Ft),0);let ft=z!==null?y.get(z).__webglFramebuffer:null;ct.bindFramebuffer(w.FRAMEBUFFER,ft);let Lt=w.fenceSync(w.SYNC_GPU_COMMANDS_COMPLETE,0);return w.flush(),await Gb(w,Lt,4),w.bindBuffer(w.PIXEL_PACK_BUFFER,V),w.getBufferSubData(w.PIXEL_PACK_BUFFER,0,_t),w.deleteBuffer(V),w.deleteSync(Lt),_t}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,O=null,G=0){let F=Math.pow(2,-G),P=Math.floor(T.image.width*F),_t=Math.floor(T.image.height*F),bt=O!==null?O.x:0,xt=O!==null?O.y:0;I.setTexture2D(T,0),w.copyTexSubImage2D(w.TEXTURE_2D,G,0,0,bt,xt,P,_t),ct.unbindTexture()};let qr=w.createFramebuffer(),Uu=w.createFramebuffer();this.copyTextureToTexture=function(T,O,G=null,F=null,P=0,_t=null){_t===null&&(P!==0?(ol("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),_t=P,P=0):_t=0);let bt,xt,Nt,It,Gt,Ft,V,ft,Lt,wt=T.isCompressedTexture?T.mipmaps[_t]:T.image;if(G!==null)bt=G.max.x-G.min.x,xt=G.max.y-G.min.y,Nt=G.isBox3?G.max.z-G.min.z:1,It=G.min.x,Gt=G.min.y,Ft=G.isBox3?G.min.z:0;else{let Je=Math.pow(2,-P);bt=Math.floor(wt.width*Je),xt=Math.floor(wt.height*Je),T.isDataArrayTexture?Nt=wt.depth:T.isData3DTexture?Nt=Math.floor(wt.depth*Je):Nt=1,It=0,Gt=0,Ft=0}F!==null?(V=F.x,ft=F.y,Lt=F.z):(V=0,ft=0,Lt=0);let Vt=at.convert(O.format),Tt=at.convert(O.type),se;O.isData3DTexture?(I.setTexture3D(O,0),se=w.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(I.setTexture2DArray(O,0),se=w.TEXTURE_2D_ARRAY):(I.setTexture2D(O,0),se=w.TEXTURE_2D),w.pixelStorei(w.UNPACK_FLIP_Y_WEBGL,O.flipY),w.pixelStorei(w.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),w.pixelStorei(w.UNPACK_ALIGNMENT,O.unpackAlignment);let kt=w.getParameter(w.UNPACK_ROW_LENGTH),we=w.getParameter(w.UNPACK_IMAGE_HEIGHT),Ye=w.getParameter(w.UNPACK_SKIP_PIXELS),Ze=w.getParameter(w.UNPACK_SKIP_ROWS),Oi=w.getParameter(w.UNPACK_SKIP_IMAGES);w.pixelStorei(w.UNPACK_ROW_LENGTH,wt.width),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,wt.height),w.pixelStorei(w.UNPACK_SKIP_PIXELS,It),w.pixelStorei(w.UNPACK_SKIP_ROWS,Gt),w.pixelStorei(w.UNPACK_SKIP_IMAGES,Ft);let ge=T.isDataArrayTexture||T.isData3DTexture,ln=O.isDataArrayTexture||O.isData3DTexture;if(T.isDepthTexture){let Je=y.get(T),cn=y.get(O),Ce=y.get(Je.__renderTarget),yi=y.get(cn.__renderTarget);ct.bindFramebuffer(w.READ_FRAMEBUFFER,Ce.__webglFramebuffer),ct.bindFramebuffer(w.DRAW_FRAMEBUFFER,yi.__webglFramebuffer);for(let he=0;he<Nt;he++)ge&&(w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,y.get(T).__webglTexture,P,Ft+he),w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,y.get(O).__webglTexture,_t,Lt+he)),w.blitFramebuffer(It,Gt,bt,xt,V,ft,bt,xt,w.DEPTH_BUFFER_BIT,w.NEAREST);ct.bindFramebuffer(w.READ_FRAMEBUFFER,null),ct.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else if(P!==0||T.isRenderTargetTexture||y.has(T)){let Je=y.get(T),cn=y.get(O);ct.bindFramebuffer(w.READ_FRAMEBUFFER,qr),ct.bindFramebuffer(w.DRAW_FRAMEBUFFER,Uu);for(let Ce=0;Ce<Nt;Ce++)ge?w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,Je.__webglTexture,P,Ft+Ce):w.framebufferTexture2D(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,Je.__webglTexture,P),ln?w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,cn.__webglTexture,_t,Lt+Ce):w.framebufferTexture2D(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,cn.__webglTexture,_t),P!==0?w.blitFramebuffer(It,Gt,bt,xt,V,ft,bt,xt,w.COLOR_BUFFER_BIT,w.NEAREST):ln?w.copyTexSubImage3D(se,_t,V,ft,Lt+Ce,It,Gt,bt,xt):w.copyTexSubImage2D(se,_t,V,ft,It,Gt,bt,xt);ct.bindFramebuffer(w.READ_FRAMEBUFFER,null),ct.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else ln?T.isDataTexture||T.isData3DTexture?w.texSubImage3D(se,_t,V,ft,Lt,bt,xt,Nt,Vt,Tt,wt.data):O.isCompressedArrayTexture?w.compressedTexSubImage3D(se,_t,V,ft,Lt,bt,xt,Nt,Vt,wt.data):w.texSubImage3D(se,_t,V,ft,Lt,bt,xt,Nt,Vt,Tt,wt):T.isDataTexture?w.texSubImage2D(w.TEXTURE_2D,_t,V,ft,bt,xt,Vt,Tt,wt.data):T.isCompressedTexture?w.compressedTexSubImage2D(w.TEXTURE_2D,_t,V,ft,wt.width,wt.height,Vt,wt.data):w.texSubImage2D(w.TEXTURE_2D,_t,V,ft,bt,xt,Vt,Tt,wt);w.pixelStorei(w.UNPACK_ROW_LENGTH,kt),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,we),w.pixelStorei(w.UNPACK_SKIP_PIXELS,Ye),w.pixelStorei(w.UNPACK_SKIP_ROWS,Ze),w.pixelStorei(w.UNPACK_SKIP_IMAGES,Oi),_t===0&&O.generateMipmaps&&w.generateMipmap(se),ct.unbindTexture()},this.initRenderTarget=function(T){y.get(T).__webglFramebuffer===void 0&&I.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?I.setTextureCube(T,0):T.isData3DTexture?I.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?I.setTexture2DArray(T,0):I.setTexture2D(T,0),ct.unbindTexture()},this.resetState=function(){D=0,B=0,z=null,ct.reset(),St.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let n=this.getContext();n.drawingBufferColorSpace=fe._getDrawingBufferColorSpace(t),n.unpackColorSpace=fe._getUnpackColorSpace()}};var HT=Yr(Tu()),AT={portrait:[1.6,2.25],landscape:[2.25,1.6]},vU={left:.27,center:.5,right:.73},wu=.018,Gn=.007,We=4,wT=1/.05,yU=1/960,xU=2,bs=72,CT=24,lv=.36,OT=.095,SU=.0135,Sp=.036,Au=.15,RT=1024,DT={glossy:{roughness:.42,metalness:0,clearcoat:1,clearcoatRoughness:.06,foil:0,anisotropy:0},matte:{roughness:.85,metalness:0,clearcoat:0,clearcoatRoughness:.6,foil:0,anisotropy:0},holographic:{roughness:.3,metalness:0,clearcoat:1,clearcoatRoughness:.04,foil:1,anisotropy:0},metallic:{roughness:.36,metalness:.75,clearcoat:.5,clearcoatRoughness:.18,foil:0,anisotropy:.7}},Mp=[0,.07,.93,1],MU=[-.95,-.28,.28,.95],bU=9,TU=`
varying vec2 vFoilUv;
varying vec3 vFoilX;
varying vec3 vFoilY;
`,EU=`
vFoilUv = uv;
vFoilX = normalize((modelViewMatrix * vec4(1.0, 0.0, 0.0, 0.0)).xyz);
vFoilY = normalize((modelViewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz);
`,AU=`
uniform float foilStrength;
uniform float foilAspect;
uniform vec3 foilKey;
uniform vec3 foilFill;
uniform vec3 foilTop;
varying vec2 vFoilUv;
varying vec3 vFoilX;
varying vec3 vFoilY;

float foilHash(vec2 p) {
  p = fract(p * vec2(234.34, 435.345));
  p += dot(p, p + 34.23);
  return fract(p.x * p.y);
}

float foilBump(float t, float center, float width) {
  float x = (t - center) / width;
  return max(0.0, 1.0 - x * x);
}

vec3 foilSpectrum(float t) {
  return vec3(
    foilBump(t, 0.82, 0.32) + 0.4 * foilBump(t, 0.02, 0.12),
    foilBump(t, 0.5, 0.26),
    foilBump(t, 0.18, 0.24)
  );
}

vec3 foilGrating(float u, float spacing) {
  vec3 color = vec3(0.0);
  for (int m = 1; m <= 2; m++) {
    float order = float(m);
    float t = (spacing * abs(u) / order - 0.38) / 0.32;
    color += foilSpectrum(t) / order;
  }
  return color;
}

vec3 foilShard(vec2 p) {
  vec2 base = floor(p);
  float best = 9.0;
  float edge = 9.0;
  vec2 id = base;
  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      vec2 cell = base + vec2(float(i), float(j));
      vec2 site = cell + vec2(foilHash(cell), foilHash(cell + 7.31)) * 0.9 + 0.05;
      float d = length(site - p);
      if (d < best) {
        edge = best;
        best = d;
        id = cell;
      } else if (d < edge) {
        edge = d;
      }
    }
  }
  return vec3(foilHash(id + 3.17), foilHash(id + 11.73), edge - best);
}
`,wU=`
if (foilStrength > 0.0) {
  vec3 foilView = normalize(vViewPosition);
  vec3 foilNormal = normalize(normal);
  vec2 foilP = vec2(vFoilUv.x, vFoilUv.y * foilAspect);
  vec3 shard = foilShard(foilP * 26.0);
  vec2 ray = foilP - vec2(-1.6, 2.6 * foilAspect);
  float angle = atan(ray.y, ray.x) + (shard.x - 0.5) * 0.16;
  vec3 grating = normalize(vFoilX * cos(angle) + vFoilY * sin(angle));
  float spacing = 1.7 * (0.95 + shard.y * 0.1);
  vec3 rainbow = foilGrating(dot(foilKey + foilView, grating), spacing);
  rainbow += 0.6 * foilGrating(dot(foilTop + foilView, grating), spacing);
  rainbow *= 0.8 + 0.2 * smoothstep(0.0, 0.04, shard.z);
  rainbow = max(rainbow - 0.35 * min(rainbow.r, min(rainbow.g, rainbow.b)), 0.0);
  vec2 grid = foilP * 64.0;
  vec2 cell = floor(grid);
  vec2 jitter = vec2(foilHash(cell + 1.7), foilHash(cell + 9.2));
  float flake = smoothstep(0.32, 0.06, length(fract(grid) - jitter * 0.6 - 0.2)) * step(0.45, foilHash(cell + 4.4));
  vec3 facet = normalize(foilNormal + (vFoilX * (jitter.x - 0.5) + vFoilY * (jitter.y - 0.5)) * 0.8);
  float glint = pow(max(dot(reflect(-foilKey, facet), foilView), 0.0), 28.0);
  glint += 0.7 * pow(max(dot(reflect(-foilTop, facet), foilView), 0.0), 28.0);
  float fine = 1.0 - smoothstep(0.35, 0.9, max(fwidth(grid.x), fwidth(grid.y)));
  vec3 sparkle = flake * glint * fine * (vec3(0.7) + foilGrating(dot(foilKey + foilView, grating) + jitter.x * 0.4, spacing));
  float ink = dot(diffuseColor.rgb, vec3(0.2126, 0.7152, 0.0722));
  float foil = foilStrength * (0.08 + 0.92 * smoothstep(0.04, 0.7, ink));
  float facing = clamp(dot(foilNormal, foilView), 0.0, 1.0);
  float tint = clamp(dot(rainbow, vec3(0.4)), 0.0, 1.0);
  outgoingLight = outgoingLight * (1.0 - foil * (0.3 + 0.32 * tint)) + (rainbow * 0.62 * (0.4 + 0.6 * facing) + sparkle * 1.6) * foil;
}
`,NT={silver:{color:"#d9dce2",roughness:.16},gold:{color:"#e4b965",roughness:.2},graphite:{color:"#4d4f55",roughness:.28}},Ya=(e,t,n)=>Math.min(n,Math.max(t,e)),Eu=(e,t,n)=>e+(t-e)*n,cv=(e,t)=>{try{let n=document.createElement("canvas").getContext("2d");if(!n)return t;n.fillStyle="#000000",n.fillStyle=e;let i=n.fillStyle;if(i.startsWith("#")){let a=parseInt(i.slice(1),16);return[(a>>16&255)/255,(a>>8&255)/255,(a&255)/255]}let s=i.match(/[\d.]+/g);return!s||s.length<3?t:[Number(s[0])/255,Number(s[1])/255,Number(s[2])/255]}catch{return t}},CU=e=>.2126*e[0]+.7152*e[1]+.0722*e[2],bp=(e,t=1)=>`rgba(${Math.round(e[0]*255)}, ${Math.round(e[1]*255)}, ${Math.round(e[2]*255)}, ${t})`,PT=e=>{let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}},dv=(e,t,n,i,s,a)=>{let r=Math.max(0,Math.min(a,i/2,s/2)),o=r*.4477;e.moveTo(t+r,n),e.lineTo(t+i-r,n),e.bezierCurveTo(t+i-o,n,t+i,n+o,t+i,n+r),e.lineTo(t+i,n+s-r),e.bezierCurveTo(t+i,n+s-o,t+i-o,n+s,t+i-r,n+s),e.lineTo(t+r,n+s),e.bezierCurveTo(t+o,n+s,t,n+s-o,t,n+s-r),e.lineTo(t,n+r),e.bezierCurveTo(t,n+o,t+o,n,t+r,n)},uv=(e,t)=>{if(!t)return Promise.resolve(null);let n=e.get(t);if(n)return n;let i=new Promise(s=>{let a=new Image;a.crossOrigin="anonymous",a.decoding="async",a.onload=()=>s(a),a.onerror=()=>s(null),a.src=t});return e.set(t,i),i},UT=(e,t,n)=>{let[i,s]=AT[e]||AT.portrait,a=n?s*n:i,r=Eu(.03,Math.min(a,s)*.2,Ya(t,0,1)),o={width:.34,height:.07,y:s/2-.13},l=s/2+(n?.035:-.055);return{width:a,height:s,radius:r,slot:o,ringY:l,hangY:l+OT}},RU=e=>{let{width:t,height:n,radius:i,slot:s}=e,a=new Va;dv(a,-t/2+Gn,-n/2+Gn,t-Gn*2,n-Gn*2,Math.max(i-Gn,.005));let r=new Cr;dv(r,-s.width/2-Gn,s.y-s.height/2-Gn,s.width+Gn*2,s.height+Gn*2,s.height/2+Gn),a.holes.push(r);let o=new yl(a,{depth:wu,bevelEnabled:!0,bevelThickness:Gn,bevelSize:Gn,bevelSegments:5,curveSegments:24});o.translate(0,0,-wu/2);let l=new uu(a,24),c=l.getAttribute("position"),u=l.getAttribute("uv");for(let f=0;f<c.count;f++)u.setXY(f,(c.getX(f)+t/2)/t,(c.getY(f)+n/2)/n);return u.needsUpdate=!0,{body:o,face:l}},LT=e=>{let t=new Va,n=e*1.16;dv(t,-n/2+.014,-Au/2+.014,n-.028,Au-.028,.024);let i=new yl(t,{depth:.02,bevelEnabled:!0,bevelThickness:.014,bevelSize:.014,bevelSegments:6,curveSegments:10});return i.translate(0,0,-.01),i},DU=e=>{let t=Mp.length,n=new Vn;n.setAttribute("position",new Tn(new Float32Array(e*t*3),3)),n.setAttribute("normal",new Tn(new Float32Array(e*t*3),3)),n.setAttribute("uv",new Tn(new Float32Array(e*t*2),2));let i=[];for(let s=0;s<e-1;s++)for(let a=0;a<t-1;a++){let r=s*t+a;i.push(r,r+t,r+1,r+1,r+t,r+t+1)}return n.setIndex(i),n},NU=e=>{let t=new dl;t.background=new te(.035,.035,.04);let n=new Ha(1,1),i=[],s=(o,l,c,u=0)=>{let f=new Ba({color:new te(o,o,o),side:gi});i.push(f);let h=new qe(n,f);h.position.set(...l),h.scale.set(c[0],c[1],1),h.lookAt(0,0,0),h.rotateZ(u),t.add(h)};s(2.6,[0,4.5,8],[9,4]),s(6,[-5.5,.5,7],[.9,14]),s(4,[5,-.5,8],[.6,14]),s(3.5,[0,-1,9],[24,.35],Math.PI/3),s(2.5,[1,2.5,9],[24,.2],Math.PI/3),s(1.4,[0,6,-6],[12,4]),s(.5,[0,-7,1],[16,6]),s(.9,[8,0,-2],[4,10]);let a=new Dl(e),r=a.fromScene(t,.035);return a.dispose(),n.dispose(),i.forEach(o=>o.dispose()),r},hv=(e,t)=>{let n=new wr(e);return n.colorSpace=bn,n.anisotropy=t,n},UU=()=>{let t=document.createElement("canvas");t.width=128,t.height=128;let n=t.getContext("2d");if(!n)return new wr(t);let i=PT(7),s=Float32Array.from({length:16384},()=>i()),a=(l,c)=>{let u=0;for(let f=-1;f<=1;f++)for(let h=-1;h<=1;h++)u+=s[(c+f+128)%128*128+(l+h+128)%128];return u/9*1.6},r=n.createImageData(128,128);for(let l=0;l<128;l++)for(let c=0;c<128;c++){let u=a((c-1+128)%128,l)-a((c+1)%128,l),f=a(c,(l-1+128)%128)-a(c,(l+1)%128),h=Math.hypot(u,f,1),p=(l*128+c)*4;r.data[p]=(u/h*.5+.5)*255,r.data[p+1]=(f/h*.5+.5)*255,r.data[p+2]=(1/h*.5+.5)*255,r.data[p+3]=255}n.putImageData(r,0,0);let o=new wr(t);return o.wrapS=gs,o.wrapT=gs,o.repeat.set(5,7),o},LU=()=>{let n=PT(19),i=Float32Array.from({length:16384},()=>n()),s=l=>Math.sqrt(Math.max(0,1-4*l*l)),a=(l,c)=>{let u=(l%128+128)%128,f=(c%128+128)%128,h=u/128*8,p=f/128*8,g=Math.floor(h),S=Math.floor(p),m=h-g-.5,d=p-S-.5,_=(g+S)%2===0,v=s(m)*(.55+.45*Math.cos(d*Math.PI*(_?1:.6))),x=s(d)*(.55+.45*Math.cos(m*Math.PI*(_?.6:1)));return(_?Math.max(v,x*.7):Math.max(x,v*.7))+i[f*128+u]*.08},r=new Uint8Array(16384*4);for(let l=0;l<128;l++)for(let c=0;c<128;c++){let u=(a(c-1,l)-a(c+1,l))*1.6,f=(a(c,l-1)-a(c,l+1))*1.6,h=Math.hypot(u,f,1),p=(l*128+c)*4;r[p]=(u/h*.5+.5)*255,r[p+1]=(f/h*.5+.5)*255,r[p+2]=(1/h*.5+.5)*255,r[p+3]=255}let o=new pl(r,128,128);return o.wrapS=gs,o.wrapT=gs,o.magFilter=an,o.minFilter=ys,o.generateMipmaps=!0,o.needsUpdate=!0,o},IU=(e,t,n,i,s)=>{let a=(s==="contain"?Math.min:Math.max)(n/t.width,i/t.height),r=t.width*a,o=t.height*a;e.drawImage(t,(n-r)/2,(i-o)/2,r,o)},IT=(e,t,n,i)=>{let s=e.getContext("2d");s&&(s.clearRect(0,0,e.width,e.height),n&&(s.fillStyle=bp(n),s.fillRect(0,0,e.width,e.height)),t&&IU(s,t,e.width,e.height,i))},OU=(e,t,n,i)=>{let a=t?Math.max(64,Math.round(t.width/t.height*192)):384;e.width=192,e.height=a;let r=e.getContext("2d");if(!r)return a/192;if(r.fillStyle=bp(n),t&&i){let l=r.createLinearGradient(0,0,192,0);l.addColorStop(0,i[0]),l.addColorStop(1,i[1]),r.fillStyle=l}if(r.fillRect(0,0,192,a),t)return r.save(),r.translate(192,0),r.rotate(Math.PI/2),r.drawImage(t,0,0,a,192),r.restore(),a/192;let o=CU(n)>.5?[0,0,0]:[1,1,1];r.fillStyle=bp(o,.05);for(let l=0;l<a;l+=4)r.fillRect(0,l,192,1);r.fillStyle=bp(o,.2);for(let l=0;l<a;l+=14)r.fillRect(192*.075,l,2,8),r.fillRect(192*.925-2,l,2,8);return a/192},PU=()=>{let e=()=>Array.from({length:We+1},()=>new N);return{nodes:e(),previous:e(),velocities:e(),lengths:new Float64Array(We),impulses:new Float64Array(We),rest:1,anchor:new N,body:{position:new N,previous:new N,velocity:new N,quaternion:new Qn,previousQuaternion:new Qn,angular:new N,mass:1,inverseInertia:new N(1,1,1),hang:new N},grab:null,turn:0,twist:0,twistRaw:0,calm:0}},Ee={a:new N,b:new N,c:new N,d:new N,e:new N,f:new N,g:new N,pin:new N,q:new Qn,r:new Qn},pv=(e,t,n)=>(Ee.r.copy(e.quaternion).invert(),n.copy(t).applyQuaternion(Ee.r),n.set(n.x*e.inverseInertia.x,n.y*e.inverseInertia.y,n.z*e.inverseInertia.z),n.applyQuaternion(e.quaternion)),zT=(e,t)=>{let{x:n,y:i,z:s,w:a}=e;e.x+=.5*(t.x*a+t.y*s-t.z*i),e.y+=.5*(t.y*a+t.z*n-t.x*s),e.z+=.5*(t.z*a+t.x*i-t.y*n),e.w+=.5*(-t.x*n-t.y*i-t.z*s),e.normalize()},BT=(e,t,n)=>{let i=Ee.c.crossVectors(t,n);return 1/e.mass+i.dot(pv(e,i,Ee.d))},FT=(e,t,n)=>{e.position.addScaledVector(n,1/e.mass),zT(e.quaternion,pv(e,Ee.e.crossVectors(t,n),Ee.f))},zU=(e,t,n,i)=>{let{nodes:s,body:a}=e,r=s[t],o=t===0?0:wT,l=t===We-1,c=Ee.g,u=s[t+1];l&&(c.copy(a.hang).applyQuaternion(a.quaternion),u=Ee.b.copy(a.position).add(c));let f=Ee.a.subVectors(u,r),h=f.length(),p=h-e.rest;if(p<=0||h<1e-9)return;let g=f.divideScalar(h),S=l?BT(a,c,g):wT,m=(h-e.lengths[t])/n,_=(i.hold*Math.tanh(i.stiffness*p/i.hold)+i.spring*p+i.bandDamping*Math.max(0,m))*n*n-e.impulses[t];if(_<=0)return;let v=Math.min(p/(o+S),_);e.impulses[t]+=v,o&&r.addScaledVector(g,v*o),l?FT(a,c,g.multiplyScalar(-v)):u.addScaledVector(g,-v*S)},BU=(e,t,n)=>{let i=Ee.g.copy(t.local).applyQuaternion(e.quaternion),s=Ee.a.copy(n).sub(e.position).sub(i),a=s.length();if(a<1e-9)return;let r=s.divideScalar(a),o=a/BT(e,i,r);FT(e,i,r.multiplyScalar(o))},fv=(e,t,n)=>{let{nodes:i,previous:s,velocities:a,body:r,anchor:o}=e;i[0].copy(o);for(let c=1;c<=We;c++)i[c].copy(i[c-1]),i[c].x+=n?e.rest*.2:0,i[c].y-=e.rest*(n?.83:1);r.quaternion.identity(),n&&r.quaternion.setFromAxisAngle(new N(0,0,1),.12),r.hang.set(0,t.hangY,0);let l=Ee.a.copy(r.hang).applyQuaternion(r.quaternion);r.position.copy(i[We]).sub(l),r.previous.copy(r.position),r.previousQuaternion.copy(r.quaternion),r.velocity.set(0,0,0),r.angular.set(0,0,0);for(let c=0;c<=We;c++)s[c].copy(i[c]),a[c].set(0,0,0);e.lengths.fill(e.rest),e.turn=0,e.twist=0,e.twistRaw=0,e.calm=0},FU=(e,t,n)=>{e.rest=n/We;let{width:i,height:s}=t,a=e.body,r=wu+Gn*2;a.mass=1,a.inverseInertia.set(12/(s*s+r*r),12/(i*i+r*r),12/(i*i+s*s)),a.hang.set(0,t.hangY,0)},VU=(e,t,n,i)=>{let s=Math.max(1,Math.ceil(t/yU-1e-6)),a=t/s,{nodes:r,previous:o,velocities:l,body:c}=e,u=n.breeze*(Math.sin(i*.53)*.7+Math.sin(i*1.31+1.7)*.3)*3,f=n.breeze*Math.sin(i*.37+.6)*2,h=e.grab,p=Ee.pin,g=Math.exp(-n.nodeDrag*a),S=Math.exp(-n.linearDrag*a),m=Math.exp(-n.angularDrag*a);for(let _=0;_<s;_++){for(let M=1;M<We;M++){let D=l[M];D.y-=n.gravity*a,D.x+=u*a,D.z+=f*a,o[M].copy(r[M]),r[M].addScaledVector(D,a)}c.previous.copy(c.position),c.previousQuaternion.copy(c.quaternion);let v=c.quaternion;if(h){let M=Ee.q.copy(h.rotation).multiply(Ee.r.copy(v).invert());M.w<0&&M.set(-M.x,-M.y,-M.z,-M.w);let D=Ee.a.set(M.x,M.y,M.z).multiplyScalar(2*n.grip);D.addScaledVector(c.angular,-n.gripDamping),c.angular.addScaledVector(pv(c,D,Ee.b),a)}let x=Ee.a.set(0,1,0).applyQuaternion(v),E=Ee.b.set(-x.x*x.z,-x.y*x.z,1-x.z*x.z);if(E.lengthSq()>.001){let M=Ee.d.set(0,0,1).applyQuaternion(v),D=Math.atan2(Ee.e.crossVectors(E,M).dot(x),E.dot(M)),B=D-e.twistRaw;B>Math.PI?B-=Math.PI*2:B<-Math.PI&&(B+=Math.PI*2),e.twist+=B,e.twistRaw=D}if(!h){let M=c.angular.dot(x);c.angular.addScaledVector(x,(n.twist*(e.turn-e.twist)-n.twistDamping*M)*a)}c.velocity.y-=n.gravity*a,c.velocity.x+=u*.35*a,c.velocity.z+=f*.35*a,c.position.addScaledVector(c.velocity,a),zT(c.quaternion,Ee.f.copy(c.angular).multiplyScalar(a)),e.impulses.fill(0),h&&p.lerpVectors(h.from,h.target,(_+1)/s);for(let M=0;M<xU;M++){for(let D=0;D<We;D++)zU(e,D,a,n);h&&BU(c,h,p)}for(let M=1;M<We;M++){let D=l[M].subVectors(r[M],o[M]).divideScalar(a).multiplyScalar(g);D.multiplyScalar(1/(1+n.nodeAir*D.length()*a))}c.velocity.subVectors(c.position,c.previous).divideScalar(a);let R=Ee.q.copy(c.previousQuaternion).invert().premultiply(c.quaternion);c.angular.set(R.x,R.y,R.z).multiplyScalar(2/a*(R.w<0?-1:1));let C=Ee.a.set(0,0,1).applyQuaternion(c.quaternion),U=c.velocity.dot(C),b=Ee.b.copy(c.velocity).addScaledVector(C,-U);b.multiplyScalar(1/(1+n.air*b.length()*a)),c.velocity.copy(b).addScaledVector(C,U/(1+n.broadside*Math.abs(U)*a)).multiplyScalar(S),c.angular.multiplyScalar(m/(1+n.spinAir*c.angular.length()*a)),c.velocity.lengthSq()>3600&&c.velocity.setLength(60),c.angular.lengthSq()>1600&&c.angular.setLength(40),r[We].copy(c.hang).applyQuaternion(c.quaternion).add(c.position);for(let M=0;M<We;M++)e.lengths[M]=r[M].distanceTo(r[M+1])}h&&h.from.copy(h.target);let d=c.velocity.lengthSq()+c.angular.lengthSq()*.3;for(let _=1;_<We;_++)d+=l[_].lengthSq()*.05;e.calm=d<2e-4?e.calm+t:0},HU=({frontImage:e,backImage:t,cutoutAspect:n,imageFit:i="cover",cardColor:s="#ffffff",orientation:a="portrait",finish:r="glossy",cornerRadius:o=.3,size:l=.6,anchor:c="center",anchorElement:u,strapLength:f=.5,strapImage:h,strapPrintColors:p,strapColor:g="#111111",strapWidth:S=.65,metal:m="silver",gravity:d=1,damping:_=.5,elasticity:v=.5,breeze:x=.5,interactive:E=!0,intro:R=!0,className:C="",style:U})=>{let b=(0,Br.useRef)(null),M=(0,Br.useRef)(null),D=(0,Br.useRef)(null);return M.current={frontImage:e,backImage:t,imageFit:i==="contain"?"contain":"cover",cardColor:s,orientation:a==="landscape"?"landscape":"portrait",finish:r,cornerRadius:o,size:l,anchor:c,strapLength:f,strapImage:h,strapPrintColors:p,strapColor:g,strapWidth:S,metal:m,gravity:d,damping:_,elasticity:v,breeze:x,interactive:E,intro:R},(0,Br.useEffect)(()=>{D.current?.()}),(0,Br.useEffect)(()=>{let B=b.current;if(!B)return;let z=n>0,q;try{q=new _p({antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{return}q.setClearColor(0,0),q.outputColorSpace=bn,q.toneMapping=pu,q.toneMappingExposure=1;let W=q.domElement;W.className="lanyard-canvas",W.setAttribute("aria-hidden","true"),B.appendChild(W);let k=u?document.createElement("div"):W,H=u?document.createElement("div"):null,Q=u?B:W;u&&(k.className="lanyard-hit",H.className="lanyard-band-hit",B.append(H,k));let gt=Math.min(8,q.capabilities.getMaxAnisotropy()),lt=new dl,mt=NU(q);lt.environment=mt.texture;let Ot=new Dn(CT,1,.1,200),Xt=new bl(16777215,1.6);Xt.position.set(-2.5,4,6);let me=new bl(16777215,.35);me.position.set(3,-1,4),lt.add(Xt,me);let de=new Map,Z={front:null,back:null,strap:null},et=document.createElement("canvas"),Et=document.createElement("canvas"),Ht=document.createElement("canvas"),At=hv(et,gt),ne=hv(Et,gt),re=hv(Ht,gt);re.wrapS=Li,re.wrapT=gs;let Jt=z?null:UU(),tt=LU(),it={foilStrength:{value:0},foilAspect:{value:1.4},foilKey:{value:new N},foilFill:{value:new N},foilTop:{value:new N}},nt=V=>{Object.assign(V.uniforms,it),V.vertexShader=V.vertexShader.replace("#include <common>",`#include <common>
${TU}`).replace("#include <project_vertex>",`#include <project_vertex>
${EU}`),V.fragmentShader=V.fragmentShader.replace("#include <common>",`#include <common>
${AU}`).replace("#include <opaque_fragment>",`${wU}
#include <opaque_fragment>`)},yt=V=>{if(z)return new Ba({map:V,transparent:!0,alphaTest:.035,toneMapped:!1});let ft=new Dr({map:V,normalMap:Jt,normalScale:new pt(.06,.06)});return ft.onBeforeCompile=nt,ft},w=yt(At),zt=yt(ne),vt=new Dr,Pt=new Sl({metalness:1}),ct=new Dr({map:re,normalMap:tt,normalScale:new pt(.7,.7),roughness:.68,sheen:1,sheenRoughness:.42,sheenColor:new te(.32,.32,.34),side:gi}),A=new ps,y=new qe(void 0,vt);y.visible=!z;let I=new qe(void 0,w),X=new qe(void 0,zt),j=new qe(new xl(OT,SU,18,72),Pt);j.rotation.y=Math.PI/2-.7,A.add(y,I,X,j),lt.add(A);let Y=z?[I,X]:[y,I,X],Dt=DU(bs),ht=new qe(Dt,ct);ht.frustumCulled=!1,lt.add(ht);let Ct=new ps,Bt=new qe(LT(lv),Pt);Bt.position.y=Sp+Au/2-.004;let st=new qe(new xl(Sp,.0105,14,40),Pt);Ct.add(Bt,st),lt.add(Ct);let J=PU(),Rt=[],Ut=new N,dt=new N,Qt=new _l(Rt,!1,"centripetal"),L={width:1,height:1},ot=UT("portrait",.3),at={},St=lv,rt=0,$=2,ut=0,Wt=performance.now(),Se=0,ue=!0,Un=!0,_i=!1,Ul=!1,vi=null,Fr=0,Cu=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches??!1,Ll=()=>{let V=M.current,ft=z?null:cv(V.cardColor,[1,1,1]),Lt=z?Math.round(RT*n):RT,wt=Math.round(Lt*ot.height/ot.width);(et.width!==Lt||et.height!==wt)&&(et.width=Lt,et.height=wt,Et.width=Lt,Et.height=wt,At.dispose(),ne.dispose()),IT(et,Z.front,ft,V.imageFit),IT(Et,Z.back||Z.front,ft,V.imageFit),At.needsUpdate=!0,ne.needsUpdate=!0,Qi()},Il=()=>{let V=M.current;$=OU(Ht,Z.strap,cv(V.strapColor,[.07,.07,.07]),V.strapPrintColors),tt.repeat.set(2,2*$),re.dispose(),re.needsUpdate=!0,Qi()},Ts=()=>{let V=M.current,ft=u?.getBoundingClientRect(),Lt=ft?Math.min(372,L.height*.56):L.height,wt=ft?Math.min(268,L.width*.7):L.width,Vt=wt/Lt,Tt=ot.height/Ya(V.size,.15,.9),se=ot.width/.72;Tt*Vt<se&&(Tt=se/Vt);let kt=Tt*Vt;if(Ot.aspect=Vt,Ot.position.set(0,0,Tt/2/Math.tan(CT*Math.PI/360)),Ot.lookAt(0,0,0),ft){let ge=u.closest("button"),ln=ge?ge.getBoundingClientRect().bottom+4:ft.bottom;rt=Math.max(0,ln-ft.bottom)*Tt/Lt,W.style.clipPath=`polygon(0 0, ${ft.left}px 0, ${ft.left}px ${ft.bottom}px,
          ${ft.right}px ${ft.bottom}px, ${ft.right}px 0, 100% 0, 100% 100%, 0 100%)`,Ot.setViewOffset(wt,Lt,wt/2-ft.left-ft.width/2,-ft.bottom,L.width,L.height)}Ot.updateProjectionMatrix(),Ot.updateMatrixWorld(),it.foilKey.value.set(-2.5,4,6).normalize().transformDirection(Ot.matrixWorldInverse),it.foilFill.value.set(3,-1,4).normalize().transformDirection(Ot.matrixWorldInverse),it.foilTop.value.set(.5,4.5,8).normalize().transformDirection(Ot.matrixWorldInverse);let we=((vU[V.anchor]??.5)-.5)*kt,Ye=Tt/2+(ft?0:.2),Oi=Tt/2-Tt*Eu(.12,.42,Ya(V.strapLength,0,1))+(ot.hangY-ot.height/2);J.anchor.set(we,Ye,0),FU(J,ot,Ye-Oi),J.nodes[0].copy(J.anchor),J.previous[0].copy(J.anchor)},Vr=()=>{let V=M.current,ft=`${V.orientation}|${V.cornerRadius}`;if(ft!==at.layoutKey){ot=UT(V.orientation,V.cornerRadius,n);let{body:kt,face:we}=z?{face:new Ha(ot.width,ot.height)}:RU(ot);kt&&(y.geometry.dispose(),y.geometry=kt),I.geometry.dispose(),X.geometry.dispose(),I.geometry=we,X.geometry=we.clone(),I.position.z=wu/2+Gn+6e-4,X.rotation.y=Math.PI,X.position.z=-(wu/2+Gn+6e-4),j.position.set(0,ot.ringY,0),at.framingKey=""}let Lt=`${ft}|${V.size}|${V.anchor}|${V.strapLength}|${L.width}|${L.height}`;Lt!==at.framingKey&&(Ts(),_i?ft!==at.layoutKey&&fv(J,ot,!1):(fv(J,ot,V.intro&&!Cu),_i=!0));let wt=`${V.frontImage}|${V.backImage}|${V.strapImage}`;if(wt!==at.imageKey){let kt=++Fr;Promise.all([uv(de,V.frontImage),uv(de,V.backImage),uv(de,V.strapImage)]).then(([we,Ye,Ze])=>{!Un||kt!==Fr||(Z.front=we,Z.back=Ye,Z.strap=Ze,Ll(),Il())})}let Vt=`${ft}|${V.cardColor}|${V.imageFit}`;Vt!==at.faceKey&&Ll();let Tt=[V.strapColor,...V.strapPrintColors??[]].join("|");if(Tt!==at.strapPaintKey&&Il(),!z){let kt=DT[V.finish]||DT.glossy,we=cv(V.cardColor,[1,1,1]);[w,zt].forEach(Ye=>{Ye.roughness=kt.roughness,Ye.metalness=kt.metalness,Ye.clearcoat=kt.clearcoat,Ye.clearcoatRoughness=kt.clearcoatRoughness,Ye.anisotropy=kt.anisotropy}),it.foilStrength.value=kt.foil,it.foilAspect.value=ot.height/ot.width,vt.color.setRGB(we[0]*.92,we[1]*.92,we[2]*.92,bn),vt.roughness=Math.min(kt.roughness,.35),vt.metalness=kt.metalness,vt.clearcoat=1,vt.clearcoatRoughness=.08}let se=NT[V.metal]||NT.silver;Pt.color.set(se.color),Pt.roughness=se.roughness,St=lv*Ya(V.strapWidth,.4,2),St!==at.strapScale&&(Bt.geometry.dispose(),Bt.geometry=LT(St)),W.style.touchAction=V.interactive?"pan-y":"auto",at={layoutKey:ft,framingKey:Lt,imageKey:wt,faceKey:Vt,strapPaintKey:Tt,strapScale:St},Qi()},Es=Array.from({length:bs},()=>new N),Hr=Array.from({length:bs},()=>new N),Gr=MU.map(V=>[Math.cos(V),Math.sin(V)]),Ki={tangent:new N,toCamera:new N,basis:new Oe,up:new N,across:new N,facing:new N,end:new N},kr=()=>{let V=J.nodes[We],ft=Sp+Au+.05,Lt=We-1;for(;Lt>0&&J.nodes[Lt].distanceTo(V)<ft*1.1;)Lt--;let wt=Ki.up.subVectors(J.nodes[Lt],V);wt.lengthSq()<1e-8&&wt.set(0,1,0).applyQuaternion(J.body.quaternion),wt.normalize(),Ut.copy(V).addScaledVector(wt,ft),dt.copy(V).addScaledVector(wt,Sp+Au*.35),Rt.length=0;for(let he=0;he<=Lt;he++)Rt.push(J.nodes[he]);Rt.push(Ut,dt),Qt.updateArcLengths();for(let he=0;he<bs;he++)Qt.getPointAt(he/(bs-1),Es[he]);let Vt=Qt.getLength(),Tt=1-Ut.distanceTo(dt)/Math.max(Vt,.001),se=Dt.getAttribute("position"),kt=Dt.getAttribute("normal"),we=Dt.getAttribute("uv"),Ye=Mp.length,Ze=J.rest*We,Oi=St*$,ge=Ze/Oi;if(u&&Z.strap){let he=Math.max(.001,Ze-rt),xi=Math.max(1,Oi/he);re.repeat.set(xi,xi),re.offset.set((1-xi)/2,1-he*xi/Oi)}let ln=St/Math.pow(Math.max(1,Vt/Math.max(Ze,.001)),.35),{tangent:Je,toCamera:cn,across:Ce,facing:yi}=Ki;for(let he=0;he<bs;he++){Je.subVectors(Es[Math.min(bs-1,he+1)],Es[Math.max(0,he-1)]),Je.lengthSq()<1e-12&&Je.set(0,-1,0),Je.normalize(),cn.subVectors(Ot.position,Es[he]).normalize();let xi=Hr[he].crossVectors(cn,Je);xi.lengthSq()<1e-10&&xi.copy(he>0?Hr[he-1]:Ee.a.set(1,0,0)),xi.normalize(),he>0&&xi.dot(Hr[he-1])<0&&xi.negate();let mv=-J.twist*Math.pow(Math.min(1,he/(bs-1)/Tt),1.3);yi.crossVectors(Je,xi),Ce.copy(xi).multiplyScalar(Math.cos(mv)).addScaledVector(yi,Math.sin(mv)),yi.crossVectors(Je,Ce);let Ep=Es[he],XT=(1-he/(bs-1))*ge;for(let Wr=0;Wr<Ye;Wr++){let Ap=he*Ye+Wr,wp=(Mp[Wr]-.5)*ln,[Cp,Rp]=Gr[Wr];se.setXYZ(Ap,Ep.x+Ce.x*wp,Ep.y+Ce.y*wp,Ep.z+Ce.z*wp),kt.setXYZ(Ap,yi.x*Cp+Ce.x*Rp,yi.y*Cp+Ce.y*Rp,yi.z*Cp+Ce.z*Rp),we.setXY(Ap,Mp[Wr],XT)}}Ki.end.copy(Ce),se.needsUpdate=!0,kt.needsUpdate=!0,we.needsUpdate=!0,Ce.copy(Ki.end).addScaledVector(wt,-Ki.end.dot(wt)).normalize(),yi.crossVectors(Ce,wt).normalize(),Ki.basis.makeBasis(Ce,wt,yi),Ct.quaternion.setFromRotationMatrix(Ki.basis),Ct.position.copy(V)},Ru=Array.from({length:4},()=>new N),Xr=new N,Du=()=>{if(A.position.copy(J.body.position),A.quaternion.copy(J.body.quaternion),kr(),q.render(lt,Ot),u){let V=Ru.map((wt,Vt)=>(wt.set((Vt===0||Vt===3?-.5:.5)*ot.width,(Vt<2?.5:-.5)*ot.height,0),A.localToWorld(wt).project(Ot),`${(wt.x+1)*50}% ${(1-wt.y)*50}%`));k.style.clipPath=`polygon(${V.join(",")})`;let ft=[],Lt=[];for(let wt=0;wt<=6;wt++){Xr.copy(Es[Math.round(wt*(bs-1)/6)]).project(Ot);let Vt=(Xr.x+1)*L.width/2,Tt=(1-Xr.y)*L.height/2;ft.push(`${Vt-10}px ${Tt}px`),Lt.unshift(`${Vt+10}px ${Tt}px`)}H.style.clipPath=`polygon(${ft.concat(Lt).join(",")})`}},Tp=()=>{let V=M.current,ft=40*Ya(V.gravity,0,3),Lt=Math.max(ft,20),wt=Ya(V.elasticity,0,1),Vt=Ya(V.damping,0,1);return{gravity:ft,hold:Lt*Eu(2.2,5.5,wt),stiffness:Lt*10*We,spring:Lt*Eu(.1,.4,wt)*We,bandDamping:Lt*Eu(.3,.08,wt)*We,linearDrag:.25*Math.pow(16,Vt),angularDrag:.5*Math.pow(12,Vt),air:.15,broadside:.5,spinAir:.03,nodeDrag:2,nodeAir:.2,twist:30,twistDamping:3,grip:40,gripDamping:6,breeze:Cu?0:Ya(V.breeze,0,1)}},Nu=V=>{if(ut=0,!Un)return;let ft=Math.min(1/30,Math.max(1/240,(V-Wt)/1e3));Wt=V,Se+=ft;let Lt=Tp();VU(J,ft,Lt,Se);let wt=J.body;Number.isFinite(wt.position.x+wt.position.y+wt.position.z+wt.quaternion.w)||(J.grab=null,fv(J,ot,!1)),Du();let Vt=J.calm>1.2&&!J.grab&&Lt.breeze===0;ue&&!Vt&&(ut=requestAnimationFrame(Nu))},Qi=()=>{ut||!ue||!Un||(J.calm=0,Wt=performance.now(),ut=requestAnimationFrame(Nu))},qr=new fu,Uu=new pt,T=V=>{let ft=W.getBoundingClientRect();Uu.set((V.clientX-ft.left)/ft.width*2-1,-((V.clientY-ft.top)/ft.height)*2+1),qr.setFromCamera(Uu,Ot)},O=()=>(A.updateMatrixWorld(),qr.intersectObjects(Y,!1)[0]||null),G=V=>{k.style.cursor!==V&&(k.style.cursor=V)},F=V=>{let ft=J.body,Lt=Ee.a.set(0,1,0).applyQuaternion(ft.quaternion),wt=J.turn>0?-1:1;if(J.turn===0){let Vt=Ee.c.subVectors(V,Ot.position).normalize();wt=Ee.b.subVectors(V,ft.position).cross(Vt).dot(Lt)<0?-1:1}J.turn=J.turn===0?Math.PI*wt:0,ft.angular.addScaledVector(Lt,bU*wt)},P=V=>{if(!M.current.interactive||V.button!==0||!V.isPrimary||J.grab)return;T(V);let ft=V.target===H,Lt=ft?J.nodes[We]:O()?.point;if(!Lt)return;let wt=new Ui(new N(0,0,1),-Lt.z),Vt=qr.ray.intersectPlane(wt,new N);if(!Vt)return;let Tt=ft?H:k;J.grab={pointerId:V.pointerId,surface:Tt,local:Lt.clone().sub(J.body.position).applyQuaternion(J.body.quaternion.clone().invert()),rotation:J.body.quaternion.clone(),plane:wt,offset:Lt.clone().sub(Vt),from:Lt.clone(),target:Lt.clone()},vi=ft?null:{x:V.clientX,y:V.clientY,time:performance.now(),point:Lt.clone()},Tt.setPointerCapture(V.pointerId),G("grabbing"),V.preventDefault(),Qi()},_t=V=>{if(!(!M.current.interactive||J.grab&&J.grab.pointerId!==V.pointerId)){if(T(V),J.grab){vi&&Math.hypot(V.clientX-vi.x,V.clientY-vi.y)>6&&(vi=null),qr.ray.intersectPlane(J.grab.plane,J.grab.target)&&J.grab.target.add(J.grab.offset),Qi();return}V.pointerType!=="touch"&&(Ul=!!O(),G(Ul?"grab":""))}},bt=V=>{if(!J.grab||J.grab.pointerId!==V.pointerId)return;let{surface:ft}=J.grab;J.grab=null,vi&&V.type==="pointerup"&&performance.now()-vi.time<450&&F(vi.point),vi=null,ft.hasPointerCapture(V.pointerId)&&ft.releasePointerCapture(V.pointerId),G(Ul&&V.pointerType!=="touch"?"grab":""),Qi()},xt=V=>{!M.current.interactive||V.touches.length!==1||(T(V.touches[0]),(V.target===H||O())&&V.preventDefault())};Q.addEventListener("pointerdown",P),Q.addEventListener("pointermove",_t),Q.addEventListener("pointerup",bt),Q.addEventListener("pointercancel",bt),Q.addEventListener("lostpointercapture",bt),Q.addEventListener("touchstart",xt,{passive:!1});let Nt=()=>{L.width=Math.max(1,B.clientWidth),L.height=Math.max(1,B.clientHeight),q.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),q.setSize(L.width,L.height,!1),Vr(),Du()},It=new ResizeObserver(Nt);It.observe(B);let Gt=new IntersectionObserver(([V])=>{ue=V.isIntersecting,ue&&Qi()});Gt.observe(B);let Ft=()=>{document.hidden||Qi()};return document.addEventListener("visibilitychange",Ft),D.current=Vr,Nt(),()=>{Un=!1,cancelAnimationFrame(ut),D.current=null,It.disconnect(),Gt.disconnect(),document.removeEventListener("visibilitychange",Ft),Q.removeEventListener("pointerdown",P),Q.removeEventListener("pointermove",_t),Q.removeEventListener("pointerup",bt),Q.removeEventListener("pointercancel",bt),Q.removeEventListener("lostpointercapture",bt),Q.removeEventListener("touchstart",xt),[y,I,X,j,Bt,st,ht].forEach(V=>V.geometry?.dispose()),[w,zt,vt,Pt,ct].forEach(V=>V.dispose()),[At,ne,re,Jt,tt].forEach(V=>V?.dispose()),mt.dispose(),q.dispose(),q.forceContextLoss(),k!==W&&k.remove(),H?.remove(),W.parentNode&&W.parentNode.removeChild(W)}},[u,n]),(0,HT.jsx)("div",{ref:b,className:`lanyard ${C}`.trim(),style:U})},VT=HU;var kT=Yr(Tu());function GU(e){let t=(0,GT.createRoot)(e);return{render(n){t.render((0,kT.jsx)(VT,{...n}))},unmount(){t.unmount()}}}return QT(kU);})();
/*! Bundled license information:

scheduler/cjs/scheduler.production.js:
  (**
   * @license React
   * scheduler.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react/cjs/react.production.js:
  (**
   * @license React
   * react.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom.production.js:
  (**
   * @license React
   * react-dom.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom-client.production.js:
  (**
   * @license React
   * react-dom-client.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react/cjs/react-jsx-runtime.production.js:
  (**
   * @license React
   * react-jsx-runtime.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
