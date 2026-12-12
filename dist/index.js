"use strict";var z=function(u,r){return function(){try{return r||u((r={exports:{}}).exports,r),r.exports}catch(v){throw (r=0, v)}};};var E=z(function(_,D){
function K(u,r,v,q,x,o,c,g,f,a,t,P){var n,e,i,m,j,k,y,s,O,R;for(n=v.data,e=c.data,i=a.data,m=v.accessors[0],j=c.accessors[0],k=a.accessors[1],y=x,s=f,O=P,R=0;R<u;R++)k(i,O,r*m(n,y)+o*j(e,s)),y+=q,s+=g,O+=t;return a}D.exports=K
});var B=z(function($,G){
var A=require('@stdlib/array-base-arraylike2object/dist'),F=require('@stdlib/blas-ext-base-gwax/dist').ndarray,L=E(),M=5;function Q(u,r,v,q,x,o,c,g,f,a,t,P){var n,e,i,m,j,k,y,s;if(u<=0)return a;if(r===0)return F(u,o,c,g,f,a,t,P);if(o===0)return F(u,r,v,q,x,a,t,P);if(m=A(v),j=A(c),k=A(a),m.accessorProtocol||j.accessorProtocol||k.accessorProtocol)return L(u,r,m,q,x,o,j,g,f,k,t,P),a;if(n=x,e=f,i=P,q===1&&g===1&&t===1){if(y=u%M,y>0)for(s=0;s<y;s++)a[i]=r*v[n]+o*c[e],n+=q,e+=g,i+=t;if(u<M)return a;for(s=y;s<u;s+=M)a[i]=r*v[n]+o*c[e],a[i+1]=r*v[n+1]+o*c[e+1],a[i+2]=r*v[n+2]+o*c[e+2],a[i+3]=r*v[n+3]+o*c[e+3],a[i+4]=r*v[n+4]+o*c[e+4],n+=M,e+=M,i+=M;return a}for(s=0;s<u;s++)a[i]=r*v[n]+o*c[e],n+=q,e+=g,i+=t;return a}G.exports=Q
});var I=z(function(b,H){
var C=require('@stdlib/strided-base-stride2offset/dist'),S=B();function T(u,r,v,q,x,o,c,g,f){return S(u,r,v,q,C(u,q),x,o,c,C(u,c),g,f,C(u,f))}H.exports=T
});var U=require('@stdlib/utils-define-nonenumerable-read-only-property/dist'),J=I(),V=B();U(J,"ndarray",V);module.exports=J;
/** @license Apache-2.0 */
//# sourceMappingURL=index.js.map
