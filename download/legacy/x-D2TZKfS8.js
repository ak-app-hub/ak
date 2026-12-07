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

import{u as e}from"./catalog-rwCpDvZT.js";var a=e("search",[["path",{d:"m21 21-4.34-4.34",key:"14j7rj"}],["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}]]),r=e("x",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]);export{a as n,r as t};
