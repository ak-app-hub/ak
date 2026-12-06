try{
if(!Object.hasOwn)Object.hasOwn=function(o,k){return Object.prototype.hasOwnProperty.call(o,k)};
if(!Array.prototype.at)Array.prototype.at=function(n){n=Math.trunc(n)||0;if(n<0)n+=this.length;return this[n]};
if(!String.prototype.at)String.prototype.at=function(n){n=Math.trunc(n)||0;if(n<0)n+=this.length;return n>=0&&n<this.length?this.charAt(n):undefined};
if(!Array.prototype.findLast)Array.prototype.findLast=function(f,t){for(var i=this.length-1;i>=0;i--){if(f.call(t,this[i],i,this))return this[i]}return undefined};
if(!Array.prototype.findLastIndex)Array.prototype.findLastIndex=function(f,t){for(var i=this.length-1;i>=0;i--){if(f.call(t,this[i],i,this))return i}return -1};
if(!window.structuredClone)window.structuredClone=function(o){return o===undefined?o:JSON.parse(JSON.stringify(o))};
if(window.AbortSignal&&!AbortSignal.timeout)AbortSignal.timeout=function(ms){var c=new AbortController();setTimeout(function(){c.abort()},ms);return c.signal};
if(window.crypto&&!crypto.randomUUID)crypto.randomUUID=function(){return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g,function(c){var r=Math.random()*16|0;return (c=='x'?r:(r&3|8)).toString(16)})};
if(!Promise.withResolvers)Promise.withResolvers=function(){var a,b;var p=new Promise(function(x,y){a=x;b=y});return {promise:p,resolve:a,reject:b}};
}catch(e){}

var c=Object.create,y=Object.defineProperty,b=Object.getOwnPropertyDescriptor,i=Object.getOwnPropertyNames,O=Object.getPrototypeOf,n=Object.prototype.hasOwnProperty,u=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t),e=null),t.exports),j=(e,t,a,p)=>{if(t&&typeof t=="object"||typeof t=="function")for(var s=i(t),r=0,l=s.length,o;r<l;r++)o=s[r],!n.call(e,o)&&o!==a&&y(e,o,{get:(f=>t[f]).bind(null,o),enumerable:!(p=b(t,o))||p.enumerable});return e},m=(e,t,a)=>(a=e==null?{}:c(O(e)),j(t||!e||!e.__esModule||!n.call(e,"default")?y(a,"default",{value:e,enumerable:!0}):a,e)),v=u((e=>{var t=Symbol.for("react.transitional.element"),a=Symbol.for("react.fragment");function p(s,r,l){var o=null;if(l!==void 0&&(o=""+l),r.key!==void 0&&(o=""+r.key),"key"in r)for(var f in l={},r)f!=="key"&&(l[f]=r[f]);else l=r;return r=l.ref,{$$typeof:t,type:s,key:o,ref:r===void 0?null:r,props:l}}e.Fragment=a,e.jsx=p,e.jsxs=p})),g=u(((e,t)=>{t.exports=v()}));export{u as n,m as r,g as t};
