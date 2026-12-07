try{
if(!String.prototype.replaceAll)String.prototype.replaceAll=function(a,b){if(a instanceof RegExp)return this.replace(a,b);var s=String(this),p=String(a);if(!p)return s;var o='',i=0,j;while((j=s.indexOf(p,i))>=0){o+=s.slice(i,j)+(typeof b==='function'?b(p,j,s):String(b));i=j+p.length}return o+s.slice(i)};if(!Promise.any)Promise.any=function(it){return new Promise(function(res,rej){var c=0,n=0;Array.from(it).forEach(function(p){n++;Promise.resolve(p).then(res,function(){if(++c===n)rej(new Error('All promises were rejected'))})});if(!n)rej(new Error('All promises were rejected'))})};if(window.Element&&!Element.prototype.replaceChildren)Element.prototype.replaceChildren=function(){while(this.firstChild)this.removeChild(this.firstChild);for(var i=0;i<arguments.length;i++)this.append(arguments[i])};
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

import{u as a}from"./catalog-rwCpDvZT.js";var l=a("sparkles",[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",key:"1s2grr"}],["path",{d:"M20 2v4",key:"1rf3ol"}],["path",{d:"M22 4h-4",key:"gwowj6"}],["circle",{cx:"4",cy:"20",r:"2",key:"6kqj1y"}]]);export{l as t};
