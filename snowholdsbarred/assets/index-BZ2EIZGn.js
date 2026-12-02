var e=Object.defineProperty,t=(t,n)=>{let r=Object.setPrototypeOf({},null);for(var i in t)e(r,i,{get:t[i],enumerable:!0});return n&1||e(r,Symbol.toStringTag,{value:`Module`}),n&2?r:Object.preventExtensions(r)};(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var n=1e3,r=1001,i=1002,a=1003,o=1004,s=1005,c=1006,l=1007,u=1008,d=1009,f=1010,p=1011,m=1012,h=1013,g=1014,_=1015,v=1016,y=1017,b=1018,x=1020,S=35902,C=35899,w=1021,T=1022,E=1023,D=1026,O=1027,k=1028,A=1029,j=1030,M=1031,N=1033,P=33776,F=33777,I=33778,L=33779,R=35840,ee=35841,te=35842,ne=35843,z=36196,B=37492,V=37496,H=37488,re=37489,ie=37490,ae=37491,oe=37808,se=37809,ce=37810,le=37811,ue=37812,de=37813,fe=37814,pe=37815,me=37816,he=37817,ge=37818,_e=37819,ve=37820,ye=37821,be=36492,xe=36494,Se=36495,Ce=36283,we=36284,Te=36285,Ee=36286,U=2300,De=2301,Oe=2302,ke=2303,W=2400,Ae=2401,je=2402,Me=3200,Ne=`srgb`,Pe=`srgb-linear`,Fe=`linear`,Ie=`srgb`,Le=7680,Re=35044,ze=35048,Be=2e3;function Ve(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function He(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Ue(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function We(){let e=Ue(`canvas`);return e.style.display=`block`,e}var Ge={};function Ke(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function qe(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function Je(...e){e=qe(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function Ye(...e){e=qe(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Xe(...e){let t=e.join(` `);t in Ge||(Ge[t]=!0,Je(...e))}function Ze(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var Qe={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},$e=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},et=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),tt=1234567,nt=Math.PI/180,rt=180/Math.PI;function it(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(et[e&255]+et[e>>8&255]+et[e>>16&255]+et[e>>24&255]+`-`+et[t&255]+et[t>>8&255]+`-`+et[t>>16&15|64]+et[t>>24&255]+`-`+et[n&63|128]+et[n>>8&255]+`-`+et[n>>16&255]+et[n>>24&255]+et[r&255]+et[r>>8&255]+et[r>>16&255]+et[r>>24&255]).toLowerCase()}function at(e,t,n){return Math.max(t,Math.min(n,e))}function ot(e,t){return(e%t+t)%t}function st(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)}function ct(e,t,n){return e===t?0:(n-e)/(t-e)}function lt(e,t,n){return(1-n)*e+n*t}function ut(e,t,n,r){return lt(e,t,1-Math.exp(-n*r))}function dt(e,t=1){return t-Math.abs(ot(e,t*2)-t)}function ft(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function pt(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function mt(e,t){return e+Math.floor(Math.random()*(t-e+1))}function ht(e,t){return e+Math.random()*(t-e)}function gt(e){return e*(.5-Math.random())}function _t(e){e!==void 0&&(tt=e);let t=tt+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function vt(e){return e*nt}function yt(e){return e*rt}function bt(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function xt(e){return 2**Math.ceil(Math.log(e)/Math.LN2)}function St(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function Ct(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:Je(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}}function wt(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Tt(e,t){if(t.constructor===Float32Array)return e;let n=wt(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function Et(e,t){if(t.constructor===Float32Array)return e;let n=wt(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var Dt={DEG2RAD:nt,RAD2DEG:rt,generateUUID:it,clamp:at,euclideanModulo:ot,mapLinear:st,inverseLerp:ct,lerp:lt,damp:ut,pingpong:dt,smoothstep:ft,smootherstep:pt,randInt:mt,randFloat:ht,randFloatSpread:gt,seededRandom:_t,degToRad:vt,radToDeg:yt,isPowerOfTwo:bt,ceilPowerOfTwo:xt,floorPowerOfTwo:St,setQuaternionFromProperEuler:Ct,normalize:Et,denormalize:Tt},G=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ot=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:Je(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(at(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},K=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(At.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(At.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return kt.copy(this).projectOnVector(e),this.sub(kt)}reflect(e){return this.sub(kt.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},kt=new K,At=new Ot,jt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Xe(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Mt.makeScale(e,t)),this}rotate(e){return Xe(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Mt.makeRotation(-e)),this}translate(e,t){return Xe(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Mt.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Mt=new jt,Nt=new jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Pt=new jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ft(){let e={enabled:!0,workingColorSpace:Pe,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Lt(e.r),e.g=Lt(e.g),e.b=Lt(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Rt(e.r),e.g=Rt(e.g),e.b=Rt(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Fe:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[Pe]:{primaries:t,whitePoint:r,transfer:Fe,toXYZ:Nt,fromXYZ:Pt,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Ne},outputColorSpaceConfig:{drawingBufferColorSpace:Ne}},[Ne]:{primaries:t,whitePoint:r,transfer:Ie,toXYZ:Nt,fromXYZ:Pt,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Ne}}}),e}var It=Ft();function Lt(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Rt(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var zt,Bt=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{zt===void 0&&(zt=Ue(`canvas`)),zt.width=e.width,zt.height=e.height;let t=zt.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=zt}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Ue(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Lt(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Lt(t[e]/255)*255):t[e]=Lt(t[e]);return{data:t,width:e.width,height:e.height}}return Je(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Vt=0,Ht=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Vt++}),this.uuid=it(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Ut(r[t].image)):e.push(Ut(r[t]))}else e=Ut(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Ut(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Bt.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(Je(`Texture: Unable to serialize Texture.`),{})}var Wt=0,Gt=new K,Kt=class e extends $e{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,i=r,a=r,o=c,s=u,l=E,f=d,p=e.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wt++}),this.uuid=it(),this.name=``,this.source=new Ht(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=o,this.minFilter=s,this.anisotropy=p,this.format=l,this.internalFormat=null,this.type=f,this.offset=new G(0,0),this.repeat=new G(1,1),this.center=new G(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Gt).x}get height(){return this.source.getSize(Gt).y}get depth(){return this.source.getSize(Gt).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Je(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?Je(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case n:e.x-=Math.floor(e.x);break;case r:e.x=e.x<0?0:1;break;case i:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case n:e.y-=Math.floor(e.y);break;case r:e.y=e.y<0?0:1;break;case i:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Kt.DEFAULT_IMAGE=null,Kt.DEFAULT_MAPPING=300,Kt.DEFAULT_ANISOTROPY=1;var qt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this.w=at(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this.w=at(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Jt=class extends $e{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:c,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new qt(0,0,e,t),this.scissorTest=!1,this.viewport=new qt(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new Kt({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:c,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Ht(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},Yt=class extends Jt{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Xt=class extends Kt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=a,this.minFilter=a,this.wrapR=r,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Zt=class extends Kt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=a,this.minFilter=a,this.wrapR=r,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Qt=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/$t.setFromMatrixColumn(e,0).length(),i=1/$t.setFromMatrixColumn(e,1).length(),a=1/$t.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(tn,e,nn)}lookAt(e,t,n){let r=this.elements;return on.subVectors(e,t),on.lengthSq()===0&&(on.z=1),on.normalize(),rn.crossVectors(n,on),rn.lengthSq()===0&&(Math.abs(n.z)===1?on.x+=1e-4:on.z+=1e-4,on.normalize(),rn.crossVectors(n,on)),rn.normalize(),an.crossVectors(on,rn),r[0]=rn.x,r[4]=an.x,r[8]=on.x,r[1]=rn.y,r[5]=an.y,r[9]=on.y,r[2]=rn.z,r[6]=an.z,r[10]=on.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],F=r[11],I=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*F,i[12]=a*w+o*O+s*M+c*I,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*F,i[13]=l*w+u*O+d*M+f*I,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*F,i[14]=p*w+m*O+h*M+g*I,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*F,i[15]=_*w+v*O+y*M+b*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=$t.set(r[0],r[1],r[2]).length(),o=$t.set(r[4],r[5],r[6]).length(),s=$t.set(r[8],r[9],r[10]).length();i<0&&(a=-a),en.copy(this);let c=1/a,l=1/o,u=1/s;return en.elements[0]*=c,en.elements[1]*=c,en.elements[2]*=c,en.elements[4]*=l,en.elements[5]*=l,en.elements[6]*=l,en.elements[8]*=u,en.elements[9]*=u,en.elements[10]*=u,t.setFromRotationMatrix(en),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=Be,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Be,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},$t=new K,en=new Qt,tn=new K(0,0,0),nn=new K(1,1,1),rn=new K,an=new K,on=new K,sn=new Qt,cn=new Ot,ln=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(at(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-at(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(at(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-at(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(at(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-at(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:Je(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return sn.makeRotationFromQuaternion(e),this.setFromRotationMatrix(sn,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return cn.setFromEuler(this),this.setFromQuaternion(cn,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ln.DEFAULT_ORDER=`XYZ`;var un=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},dn=0,fn=new K,pn=new Ot,mn=new Qt,hn=new K,gn=new K,_n=new K,vn=new Ot,yn=new K(1,0,0),bn=new K(0,1,0),xn=new K(0,0,1),Sn={type:`added`},Cn={type:`removed`},wn={type:`childadded`,child:null},Tn={type:`childremoved`,child:null},En=class e extends $e{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:dn++}),this.uuid=it(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new K,n=new ln,r=new Ot,i=new K(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Qt},normalMatrix:{value:new jt}}),this.matrix=new Qt,this.matrixWorld=new Qt,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new un,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return pn.setFromAxisAngle(e,t),this.quaternion.multiply(pn),this}rotateOnWorldAxis(e,t){return pn.setFromAxisAngle(e,t),this.quaternion.premultiply(pn),this}rotateX(e){return this.rotateOnAxis(yn,e)}rotateY(e){return this.rotateOnAxis(bn,e)}rotateZ(e){return this.rotateOnAxis(xn,e)}translateOnAxis(e,t){return fn.copy(e).applyQuaternion(this.quaternion),this.position.add(fn.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(yn,e)}translateY(e){return this.translateOnAxis(bn,e)}translateZ(e){return this.translateOnAxis(xn,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(mn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?hn.copy(e):hn.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),gn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mn.lookAt(gn,hn,this.up):mn.lookAt(hn,gn,this.up),this.quaternion.setFromRotationMatrix(mn),r&&(mn.extractRotation(r.matrixWorld),pn.setFromRotationMatrix(mn),this.quaternion.premultiply(pn.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(Ye(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Sn),wn.child=e,this.dispatchEvent(wn),wn.child=null):Ye(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Cn),Tn.child=e,this.dispatchEvent(Tn),Tn.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),mn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),mn.multiply(e.parent.matrixWorld)),e.applyMatrix4(mn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Sn),wn.child=e,this.dispatchEvent(wn),wn.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gn,e,_n),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gn,vn,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};En.DEFAULT_UP=new K(0,1,0),En.DEFAULT_MATRIX_AUTO_UPDATE=!0,En.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var q=class extends En{constructor(){super(),this.isGroup=!0,this.type=`Group`}},Dn={type:`move`},On=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new q,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new q,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new q,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Dn)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new q;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},kn={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},An={h:0,s:0,l:0},jn={h:0,s:0,l:0};function Mn(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var J=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ne){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,It.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=It.workingColorSpace){return this.r=e,this.g=t,this.b=n,It.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=It.workingColorSpace){if(e=ot(e,1),t=at(t,0,1),n=at(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Mn(i,r,e+1/3),this.g=Mn(i,r,e),this.b=Mn(i,r,e-1/3)}return It.colorSpaceToWorking(this,r),this}setStyle(e,t=Ne){function n(t){t!==void 0&&parseFloat(t)<1&&Je(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:Je(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);Je(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ne){let n=kn[e.toLowerCase()];return n===void 0?Je(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Lt(e.r),this.g=Lt(e.g),this.b=Lt(e.b),this}copyLinearToSRGB(e){return this.r=Rt(e.r),this.g=Rt(e.g),this.b=Rt(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ne){return It.workingToColorSpace(Nn.copy(this),e),Math.round(at(Nn.r*255,0,255))*65536+Math.round(at(Nn.g*255,0,255))*256+Math.round(at(Nn.b*255,0,255))}getHexString(e=Ne){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=It.workingColorSpace){It.workingToColorSpace(Nn.copy(this),t);let n=Nn.r,r=Nn.g,i=Nn.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=It.workingColorSpace){return It.workingToColorSpace(Nn.copy(this),t),e.r=Nn.r,e.g=Nn.g,e.b=Nn.b,e}getStyle(e=Ne){It.workingToColorSpace(Nn.copy(this),e);let t=Nn.r,n=Nn.g,r=Nn.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(An),this.setHSL(An.h+e,An.s+t,An.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(An),e.getHSL(jn);let n=lt(An.h,jn.h,t),r=lt(An.s,jn.s,t),i=lt(An.l,jn.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Nn=new J;J.NAMES=kn;var Pn=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new J(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Fn=class extends En{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ln,this.environmentIntensity=1,this.environmentRotation=new ln,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},In=new K,Ln=new K,Rn=new K,zn=new K,Bn=new K,Vn=new K,Hn=new K,Un=new K,Wn=new K,Gn=new K,Kn=new qt,qn=new qt,Jn=new qt,Yn=class e{constructor(e=new K,t=new K,n=new K){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),In.subVectors(e,t),r.cross(In);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){In.subVectors(r,t),Ln.subVectors(n,t),Rn.subVectors(e,t);let a=In.dot(In),o=In.dot(Ln),s=In.dot(Rn),c=Ln.dot(Ln),l=Ln.dot(Rn),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,zn)!==null&&zn.x>=0&&zn.y>=0&&zn.x+zn.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,zn)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,zn.x),s.addScaledVector(a,zn.y),s.addScaledVector(o,zn.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Kn.setScalar(0),qn.setScalar(0),Jn.setScalar(0),Kn.fromBufferAttribute(e,t),qn.fromBufferAttribute(e,n),Jn.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Kn,i.x),a.addScaledVector(qn,i.y),a.addScaledVector(Jn,i.z),a}static isFrontFacing(e,t,n,r){return In.subVectors(n,t),Ln.subVectors(e,t),In.cross(Ln).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return In.subVectors(this.c,this.b),Ln.subVectors(this.a,this.b),In.cross(Ln).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Bn.subVectors(r,n),Vn.subVectors(i,n),Un.subVectors(e,n);let s=Bn.dot(Un),c=Vn.dot(Un);if(s<=0&&c<=0)return t.copy(n);Wn.subVectors(e,r);let l=Bn.dot(Wn),u=Vn.dot(Wn);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Bn,a);Gn.subVectors(e,i);let f=Bn.dot(Gn),p=Vn.dot(Gn);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Vn,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Hn.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Hn,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Bn,a).addScaledVector(Vn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Xn=class{constructor(e=new K(1/0,1/0,1/0),t=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Qn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Qn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Qn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,Qn):Qn.fromBufferAttribute(r,t),Qn.applyMatrix4(e.matrixWorld),this.expandByPoint(Qn);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),$n.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),$n.copy(e.boundingBox)),$n.applyMatrix4(e.matrixWorld),this.union($n)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Qn),Qn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(or),sr.subVectors(this.max,or),er.subVectors(e.a,or),tr.subVectors(e.b,or),nr.subVectors(e.c,or),rr.subVectors(tr,er),ir.subVectors(nr,tr),ar.subVectors(er,nr);let t=[0,-rr.z,rr.y,0,-ir.z,ir.y,0,-ar.z,ar.y,rr.z,0,-rr.x,ir.z,0,-ir.x,ar.z,0,-ar.x,-rr.y,rr.x,0,-ir.y,ir.x,0,-ar.y,ar.x,0];return!ur(t,er,tr,nr,sr)||(t=[1,0,0,0,1,0,0,0,1],!ur(t,er,tr,nr,sr))?!1:(cr.crossVectors(rr,ir),t=[cr.x,cr.y,cr.z],ur(t,er,tr,nr,sr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Qn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Qn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Zn)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Zn=[new K,new K,new K,new K,new K,new K,new K,new K],Qn=new K,$n=new Xn,er=new K,tr=new K,nr=new K,rr=new K,ir=new K,ar=new K,or=new K,sr=new K,cr=new K,lr=new K;function ur(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){lr.fromArray(e,a);let o=i.x*Math.abs(lr.x)+i.y*Math.abs(lr.y)+i.z*Math.abs(lr.z),s=t.dot(lr),c=n.dot(lr),l=r.dot(lr);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var dr=new K,fr=new G,pr=0,mr=class extends $e{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:pr++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Re,this.updateRanges=[],this.gpuType=_,this.version=0,this._normalizationScale=e===void 0?void 0:wt(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)fr.fromBufferAttribute(this,t),fr.applyMatrix3(e),this.setXY(t,fr.x,fr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)dr.fromBufferAttribute(this,t),dr.applyMatrix3(e),this.setXYZ(t,dr.x,dr.y,dr.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)dr.fromBufferAttribute(this,t),dr.applyMatrix4(e),this.setXYZ(t,dr.x,dr.y,dr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)dr.fromBufferAttribute(this,t),dr.applyNormalMatrix(e),this.setXYZ(t,dr.x,dr.y,dr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)dr.fromBufferAttribute(this,t),dr.transformDirection(e),this.setXYZ(t,dr.x,dr.y,dr.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?Tt(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Et(e,this.array):Math.round(e*t)}},hr=class extends mr{constructor(e,t,n){super(new Uint16Array(e),t,n)}},gr=class extends mr{constructor(e,t,n){super(new Uint32Array(e),t,n)}},_r=class extends mr{constructor(e,t,n){super(new Float32Array(e),t,n)}},vr=new Xn,yr=new K,br=new K,xr=class{constructor(e=new K,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?vr.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;yr.subVectors(e,this.center);let t=yr.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(yr,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(br.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(yr.copy(e.center).add(br)),this.expandByPoint(yr.copy(e.center).sub(br))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Sr=0,Cr=new Qt,wr=new En,Tr=new K,Er=new Xn,Dr=new Xn,Or=new K,kr=class e extends $e{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Sr++}),this.uuid=it(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(Ve(e)?gr:hr)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new jt().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Cr.makeRotationFromQuaternion(e),this.applyMatrix4(Cr),this}rotateX(e){return Cr.makeRotationX(e),this.applyMatrix4(Cr),this}rotateY(e){return Cr.makeRotationY(e),this.applyMatrix4(Cr),this}rotateZ(e){return Cr.makeRotationZ(e),this.applyMatrix4(Cr),this}translate(e,t,n){return Cr.makeTranslation(e,t,n),this.applyMatrix4(Cr),this}scale(e,t,n){return Cr.makeScale(e,t,n),this.applyMatrix4(Cr),this}lookAt(e){return wr.lookAt(e),wr.updateMatrix(),this.applyMatrix4(wr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Tr).negate(),this.translate(Tr.x,Tr.y,Tr.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new _r(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&Je(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)Ye(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Er.setFromBufferAttribute(n),this.morphTargetsRelative?(Or.addVectors(this.boundingBox.min,Er.min),this.boundingBox.expandByPoint(Or),Or.addVectors(this.boundingBox.max,Er.max),this.boundingBox.expandByPoint(Or)):(this.boundingBox.expandByPoint(Er.min),this.boundingBox.expandByPoint(Er.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ye(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)Ye(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new K,1/0);else if(e){let n=this.boundingSphere.center;if(Er.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Dr.setFromBufferAttribute(n),this.morphTargetsRelative?(Or.addVectors(Er.min,Dr.min),Er.expandByPoint(Or),Or.addVectors(Er.max,Dr.max),Er.expandByPoint(Or)):(Er.expandByPoint(Dr.min),Er.expandByPoint(Dr.max))}Er.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)Or.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(Or));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)Or.fromBufferAttribute(a,t),o&&(Tr.fromBufferAttribute(e,t),Or.add(Tr)),r=Math.max(r,n.distanceToSquared(Or))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Ye(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ye(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new mr(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new K,s[e]=new K;let l=new K,u=new K,d=new K,f=new G,p=new G,m=new G,h=new K,g=new K;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new K,b=new K,x=new K,S=new K;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new mr(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new K,i=new K,a=new K,o=new K,s=new K,c=new K,l=new K,u=new K;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Or.fromBufferAttribute(e,t),Or.normalize(),e.setXYZ(t,Or.x,Or.y,Or.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new mr(a,r,i)}if(this.index===null)return Je(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Ar=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=Re,this.updateRanges=[],this.version=0,this.uuid=it()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=jr(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=jr(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function jr(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=it()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var Mr=new K,Nr=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:wt(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Mr.fromBufferAttribute(this,t),Mr.applyMatrix4(e),this.setXYZ(t,Mr.x,Mr.y,Mr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Mr.fromBufferAttribute(this,t),Mr.applyNormalMatrix(e),this.setXYZ(t,Mr.x,Mr.y,Mr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Mr.fromBufferAttribute(this,t),Mr.transformDirection(e),this.setXYZ(t,Mr.x,Mr.y,Mr.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){Ke(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new mr(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ke(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?Tt(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Et(e,this.data.array):Math.round(e*t)}},Pr=new K,Fr=new K,Ir=new jt,Lr=class{constructor(e=new K(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Pr.subVectors(n,t).cross(Fr.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Pr),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ir.getNormalMatrix(e),r=this.coplanarPoint(Pr).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Rr=0,zr=class extends $e{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rr++}),this.uuid=it(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new J(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Le,this.stencilZFail=Le,this.stencilZPass=Le,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Je(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?Je(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new J().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new Lr().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new G().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new G().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Br=class extends zr{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new J(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Vr,Hr=new K,Ur=new K,Wr=new K,Gr=new G,Kr=new G,qr=new Qt,Jr=new K,Yr=new K,Xr=new K,Zr=new G,Qr=new G,$r=new G,ei=class extends En{constructor(e=new Br){if(super(),this.isSprite=!0,this.type=`Sprite`,Vr===void 0){Vr=new kr;let e=new Ar(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);Vr.setIndex([0,1,2,0,2,3]),Vr.setAttribute(`position`,new Nr(e,3,0,!1)),Vr.setAttribute(`uv`,new Nr(e,2,3,!1))}this.geometry=Vr,this.material=e,this.center=new G(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Ye(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),Ur.setFromMatrixScale(this.matrixWorld),qr.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Wr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ur.multiplyScalar(-Wr.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;ti(Jr.set(-.5,-.5,0),Wr,a,Ur,r,i),ti(Yr.set(.5,-.5,0),Wr,a,Ur,r,i),ti(Xr.set(.5,.5,0),Wr,a,Ur,r,i),Zr.set(0,0),Qr.set(1,0),$r.set(1,1);let o=e.ray.intersectTriangle(Jr,Yr,Xr,!1,Hr);if(o===null&&(ti(Yr.set(-.5,.5,0),Wr,a,Ur,r,i),Qr.set(0,1),o=e.ray.intersectTriangle(Jr,Xr,Yr,!1,Hr),o===null))return;let s=e.ray.origin.distanceTo(Hr);s<e.near||s>e.far||t.push({distance:s,point:Hr.clone(),uv:Yn.getInterpolation(Hr,Jr,Yr,Xr,Zr,Qr,$r,new G),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function ti(e,t,n,r,i,a){Gr.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?Kr.copy(Gr):(Kr.x=a*Gr.x-i*Gr.y,Kr.y=i*Gr.x+a*Gr.y),e.copy(t),e.x+=Kr.x,e.y+=Kr.y,e.applyMatrix4(qr)}var ni=new K,ri=new K,ii=new K,ai=new K,oi=class{constructor(e=new K,t=new K(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ni)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ni.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ni.copy(this.origin).addScaledVector(this.direction,t),ni.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ri.copy(e).add(t).multiplyScalar(.5),ii.copy(t).sub(e).normalize(),ai.copy(this.origin).sub(ri);let i=e.distanceTo(t)*.5,a=-this.direction.dot(ii),o=ai.dot(this.direction),s=-ai.dot(ii),c=ai.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(ri).addScaledVector(ii,d),f}intersectSphere(e,t){if(e.radius<0)return null;ni.subVectors(e.center,this.origin);let n=ni.dot(this.direction),r=ni.dot(ni)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ni)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,F=C/w,I=1/w,L=T-P*D,R=E-F*D,ee=O-P*A,te=k-F*A,ne=j-P*N,z=M-F*N,B=ne*te-z*ee,V=L*z-R*ne,H=ee*R-te*L;if(r){if(B<0||V<0||H<0)return null}else if((B<0||V<0||H<0)&&(B>0||V>0||H>0))return null;let re=B+V+H;if(re===0)return null;let ie=I*(B*D+V*A+H*N);return(re>0?ie<0:ie>0)?null:this.at(ie/re,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},si=class extends zr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new J(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ln,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ci=new Qt,li=new oi,ui=new xr,di=new K,fi=new K,pi=new K,mi=new K,hi=new K,gi=new K,_i=new K,vi=new K,Y=class extends En{constructor(e=new kr,t=new si){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){gi.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(hi.fromBufferAttribute(s,e),a?gi.addScaledVector(hi,r):gi.addScaledVector(hi.sub(t),r))}t.add(gi)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ui.copy(n.boundingSphere),ui.applyMatrix4(i),li.copy(e.ray).recast(e.near),ui.containsPoint(li.origin)===!1&&(li.intersectSphere(ui,di)===null||li.origin.distanceToSquared(di)>(e.far-e.near)**2)||(ci.copy(i).invert(),li.copy(e.ray).applyMatrix4(ci),(n.boundingBox===null||li.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,li)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=bi(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=bi(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=bi(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=bi(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function yi(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;vi.copy(s),vi.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(vi);return l<n.near||l>n.far?null:{distance:l,point:vi.clone(),object:e}}function bi(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,fi),e.getVertexPosition(c,pi),e.getVertexPosition(l,mi);let u=yi(e,t,n,r,fi,pi,mi,_i);if(u){let e=new K;Yn.getBarycoord(_i,fi,pi,mi,e),i&&(u.uv=Yn.getInterpolatedAttribute(i,s,c,l,e,new G)),a&&(u.uv1=Yn.getInterpolatedAttribute(a,s,c,l,e,new G)),o&&(u.normal=Yn.getInterpolatedAttribute(o,s,c,l,e,new K),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new K,materialIndex:0};Yn.getNormal(fi,pi,mi,t.normal),u.face=t,u.barycoord=e}return u}var xi=class extends Kt{constructor(e=null,t=1,n=1,r,i,o,s,c,l=a,u=a,d,f){super(null,o,s,c,l,u,r,i,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Si=class extends mr{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ci=new Qt,wi=new Qt,Ti=[],Ei=new Xn,Di=new Qt,Oi=new Y,ki=new xr,Ai=class extends Y{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Si(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,Di)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Xn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ci),Ei.copy(e.boundingBox).applyMatrix4(Ci),this.boundingBox.union(Ei)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new xr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ci),ki.copy(e.boundingSphere).applyMatrix4(Ci),this.boundingSphere.union(ki)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Oi.geometry=this.geometry,Oi.material=this.material,Oi.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ki.copy(this.boundingSphere),ki.applyMatrix4(n),e.ray.intersectsSphere(ki)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,Ci),wi.multiplyMatrices(n,Ci),Oi.matrixWorld=wi,Oi.raycast(e,Ti);for(let e=0,n=Ti.length;e<n;e++){let n=Ti[e];n.instanceId=i,n.object=this,t.push(n)}Ti.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Si(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new xi(new Float32Array(r*this.count),r,this.count,k,_));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ji=new xr,Mi=new G(.5,.5),Ni=new K,Pi=class{constructor(e=new Lr,t=new Lr,n=new Lr,r=new Lr,i=new Lr,a=new Lr){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Be,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ji.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ji.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ji)}intersectsSprite(e){return ji.center.set(0,0,0),ji.radius=.7071067811865476+Mi.distanceTo(e.center),ji.applyMatrix4(e.matrixWorld),this.intersectsSphere(ji)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Ni.x=r.normal.x>0?e.max.x:e.min.x,Ni.y=r.normal.y>0?e.max.y:e.min.y,Ni.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ni)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Fi=new Qt,Ii=class e{constructor(){this.coordinateSystem=Be,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];Fi.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new Pi),n[e].setFromProjectionMatrix(Fi,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Pi),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},Li=class extends zr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new J(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ri=new K,zi=new K,Bi=new Qt,Vi=new oi,Hi=new xr,Ui=new K,Wi=new K,Gi=class extends En{constructor(e=new kr,t=new Li){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)Ri.fromBufferAttribute(t,e-1),zi.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=Ri.distanceTo(zi);e.setAttribute(`lineDistance`,new _r(n,1))}else Je(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Hi.copy(n.boundingSphere),Hi.applyMatrix4(r),Hi.radius+=i,e.ray.intersectsSphere(Hi)===!1)return;Bi.copy(r).invert(),Vi.copy(e.ray).applyMatrix4(Bi);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=Ki(this,e,Vi,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=Ki(this,e,Vi,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=Ki(this,e,Vi,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=Ki(this,e,Vi,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Ki(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(Ri.fromBufferAttribute(s,i),zi.fromBufferAttribute(s,a),n.distanceSqToSegment(Ri,zi,Ui,Wi)>r)return;Ui.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(Ui);if(!(c<t.near||c>t.far))return{distance:c,point:Wi.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var qi=class extends Gi{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type=`LineLoop`}},Ji=class extends zr{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new J(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Yi=new Qt,Xi=new oi,Zi=new xr,Qi=new K,$i=class extends En{constructor(e=new kr,t=new Ji){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Zi.copy(n.boundingSphere),Zi.applyMatrix4(r),Zi.radius+=i,e.ray.intersectsSphere(Zi)===!1)return;Yi.copy(r).invert(),Xi.copy(e.ray).applyMatrix4(Yi);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);Qi.fromBufferAttribute(l,n),ea(Qi,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)Qi.fromBufferAttribute(l,a),ea(Qi,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function ea(e,t,n,r,i,a,o){let s=Xi.distanceSqToPoint(e);if(s<n){let n=new K;Xi.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ta=class extends Kt{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},na=class extends Kt{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ra=class extends Kt{constructor(e,t,n=g,r,i,o,s=a,c=a,l,u=D,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,i,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ht(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ia=class extends ra{constructor(e,t=g,n=301,r,i,o=a,s=a,c,l=D){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,i,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},aa=class extends Kt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},X=class e extends kr{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new _r(c,3)),this.setAttribute(`normal`,new _r(l,3)),this.setAttribute(`uv`,new _r(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new K;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},oa=class e extends kr{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new K,g=new K;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=.5/r:_===p&&(C=-.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new _r(o,3)),this.setAttribute(`normal`,new _r(s,3)),this.setAttribute(`uv`,new _r(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},sa=class e extends kr{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new K,l=new G;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new _r(a,3)),this.setAttribute(`normal`,new _r(o,3)),this.setAttribute(`uv`,new _r(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Z=class e extends kr{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new _r(u,3)),this.setAttribute(`normal`,new _r(d,3)),this.setAttribute(`uv`,new _r(f,2));function _(){let a=new K,_=new K,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new G,m=new K,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ca=class e extends Z{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},la=class e extends kr{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new _r(i,3)),this.setAttribute(`normal`,new _r(i.slice(),3)),this.setAttribute(`uv`,new _r(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new K,r=new K,i=new K;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new K;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new K;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new K,t=new K,n=new K,r=new K,o=new G,s=new G,c=new G;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},ua=class e extends la{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,i=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r];super(i,[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type=`DodecahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},da=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Je(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new G:new K);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new K,r=[],i=[],a=[],o=new K,s=new Qt;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new K)}i[0]=new K,a[0]=new K;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(at(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(at(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},fa=class extends da{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new G){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},pa=class extends fa{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function ma(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var ha=new K,ga=new K,_a=new ma,va=new ma,ya=new ma,ba=class extends da{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new K){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1);let c,l;this.closed||o>0?c=r[(o-1)%i]:(ga.subVectors(r[0],r[1]).add(r[0]),c=ga);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(ha.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=ha),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),_a.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),va.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),ya.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(_a.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),va.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),ya.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(_a.calc(s),va.calc(s),ya.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new K().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function xa(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function Sa(e,t){let n=1-e;return n*n*t}function Ca(e,t){return 2*(1-e)*e*t}function wa(e,t){return e*e*t}function Ta(e,t,n,r){return Sa(e,t)+Ca(e,n)+wa(e,r)}function Ea(e,t){let n=1-e;return n*n*n*t}function Da(e,t){let n=1-e;return 3*n*n*e*t}function Oa(e,t){return 3*(1-e)*e*e*t}function ka(e,t){return e*e*e*t}function Aa(e,t,n,r,i){return Ea(e,t)+Da(e,n)+Oa(e,r)+ka(e,i)}var ja=class extends da{constructor(e=new G,t=new G,n=new G,r=new G){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new G){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(Aa(e,r.x,i.x,a.x,o.x),Aa(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ma=class extends da{constructor(e=new K,t=new K,n=new K,r=new K){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new K){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(Aa(e,r.x,i.x,a.x,o.x),Aa(e,r.y,i.y,a.y,o.y),Aa(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Na=class extends da{constructor(e=new G,t=new G){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new G){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new G){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Pa=class extends da{constructor(e=new K,t=new K){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new K){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new K){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fa=class extends da{constructor(e=new G,t=new G,n=new G){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new G){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(Ta(e,r.x,i.x,a.x),Ta(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ia=class extends da{constructor(e=new K,t=new K,n=new K){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new K){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(Ta(e,r.x,i.x,a.x),Ta(e,r.y,i.y,a.y),Ta(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},La=class extends da{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new G){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(xa(o,s.x,c.x,l.x,u.x),xa(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new G().fromArray(n))}return this}},Ra=Object.freeze({__proto__:null,ArcCurve:pa,CatmullRomCurve3:ba,CubicBezierCurve:ja,CubicBezierCurve3:Ma,EllipseCurve:fa,LineCurve:Na,LineCurve3:Pa,QuadraticBezierCurve:Fa,QuadraticBezierCurve3:Ia,SplineCurve:La}),za=class extends da{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new Ra[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new Ra[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},Ba=class extends za{constructor(e){super(),this.type=`Path`,this.currentPoint=new G,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Na(this.currentPoint.clone(),new G(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new Fa(this.currentPoint.clone(),new G(e,t),new G(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new ja(this.currentPoint.clone(),new G(e,t),new G(n,r),new G(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new La([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new fa(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Va=class extends Ba{constructor(e){super(e),this.uuid=it(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new Ba().fromJSON(n))}return this}};function Ha(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=Ua(e,0,i,n,!0),o=[];if(!a||a.next===a.prev)return o;let s,c,l;if(r&&(a=Xa(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return Ga(a,o,n,s,c,l,0),o}function Ua(e,t,n,r,i){let a;if(i===xo(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=vo(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=vo(i/r|0,e[i],e[i+1],a);return a&&lo(a,a.next)&&(yo(a),a=a.next),a}function Wa(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(lo(n,n.next)||co(n.prev,n,n.next)===0)){if(yo(n),n=t=n.prev,n===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function Ga(e,t,n,r,i,a,o){if(!e)return;!o&&a&&to(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?qa(e,r,i,a):Ka(e))t.push(c.i,e.i,l.i),yo(e),e=l.next,s=l.next;else if(e=l,e===s){o?o===1?(e=Ja(Wa(e),t),Ga(e,t,n,r,i,a,2)):o===2&&Ya(e,t,n,r,i,a):Ga(Wa(e),t,n,r,i,a,1);break}}}function Ka(e){let t=e.prev,n=e,r=e.next;if(co(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&oo(i,s,a,c,o,l,m.x,m.y)&&co(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function qa(e,t,n,r){let i=e.prev,a=e,o=e.next;if(co(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=ro(p,m,t,n,r),v=ro(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&oo(s,u,c,d,l,f,y.x,y.y)&&co(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&oo(s,u,c,d,l,f,b.x,b.y)&&co(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&oo(s,u,c,d,l,f,y.x,y.y)&&co(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&oo(s,u,c,d,l,f,b.x,b.y)&&co(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Ja(e,t){let n=e;do{let r=n.prev,i=n.next.next;!lo(r,i)&&uo(r,n,n.next,i)&&ho(r,i)&&ho(i,r)&&(t.push(r.i,n.i,i.i),yo(n),yo(n.next),n=e=i),n=n.next}while(n!==e);return Wa(n)}function Ya(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&so(o,e)){let s=_o(o,e);o=Wa(o,o.next),s=Wa(s,s.next),Ga(o,t,n,r,i,a,0),Ga(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function Xa(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=Ua(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(io(o))}i.sort(Za);for(let e=0;e<i.length;e++)n=Qa(i[e],n);return n}function Za(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y,n===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x))),n}function Qa(e,t){let n=$a(e,t);if(!n)return t;let r=_o(n,e);return Wa(r,r.next),Wa(n,n.next)}function $a(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(lo(e,n))return n;do{if(lo(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&ao(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);ho(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&eo(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function eo(e,t){return co(e.prev,e,t.prev)<0&&co(t.next,e,e.next)<0}function to(e,t,n,r){let i=e;do i.z===0&&(i.z=ro(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,no(i)}function no(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ,o);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function ro(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function io(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function ao(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function oo(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&ao(e,t,n,r,i,a,o,s)}function so(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!mo(e,t)&&(ho(e,t)&&ho(t,e)&&go(e,t)&&(co(e.prev,e,t.prev)||co(e,t.prev,t))||lo(e,t)&&co(e.prev,e,e.next)>0&&co(t.prev,t,t.next)>0)}function co(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function lo(e,t){return e.x===t.x&&e.y===t.y}function uo(e,t,n,r){let i=po(co(e,t,n)),a=po(co(e,t,r)),o=po(co(n,r,e)),s=po(co(n,r,t));return!!(i!==a&&o!==s||i===0&&fo(e,n,t)||a===0&&fo(e,r,t)||o===0&&fo(n,e,r)||s===0&&fo(n,t,r))}function fo(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function po(e){return e>0?1:e<0?-1:0}function mo(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&uo(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function ho(e,t){return co(e.prev,e,e.next)<0?co(e,t,e.next)>=0&&co(e,e.prev,t)>=0:co(e,t,e.prev)<0||co(e,e.next,t)<0}function go(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function _o(e,t){let n=bo(e.i,e.x,e.y),r=bo(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function vo(e,t,n,r){let i=bo(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function yo(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function bo(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function xo(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var So=class{static triangulate(e,t,n=2){return Ha(e,t,n)}},Co=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];wo(e),To(n,e);let a=e.length;t.forEach(wo);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,To(n,t[e]);let o=So.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function wo(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function To(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var Eo=class e extends kr{constructor(e=new Va([new G(.5,.5),new G(-.5,.5),new G(-.5,-.5),new G(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new _r(r,3)),this.setAttribute(`uv`,new _r(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?Do:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new K,b=new K,x=new K}l||(p=0,u=0,d=0,f=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;if(!Co.isClockWise(C)){C=C.reverse();for(let e=0,t=w.length;e<t;e++){let t=w[e];Co.isClockWise(t)&&(w[e]=t.reverse())}}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||Ye(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new G(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new G(r/a,i/a)}let j=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(D[e],D[n],D[r]);let M=[],N,P=j.concat();for(let e=0,t=E;e<t;e++){let t=w[e];N=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),N[e]=A(t[e],t[r],t[i]);M.push(N),P=P.concat(N)}let F;if(p===0)F=Co.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],j[t],a);ne(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];N=M[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],N[e],a);ne(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}F=Co.triangulateShape(e,t)}let I=F.length,L=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],P[e],L):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),ne(x.x,x.y,x.z)):ne(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],P[t],L):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),ne(x.x,x.y,x.z)):ne(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],j[e],r);ne(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];N=M[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],N[e],r);_?ne(i.x,i.y+g[s-1].y,g[s-1].x+n):ne(i.x,i.y,c+n)}}}R(),ee();function R(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<I;e++){let n=F[e];z(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<I;e++){let n=F[e];z(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<I;e++){let t=F[e];z(t[2],t[1],t[0])}for(let e=0;e<I;e++){let t=F[e];z(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)}function ee(){let e=r.length/3,t=0;te(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];te(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}function te(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);B(t+r+n,t+i+n,t+i+a,t+r+a)}}}function ne(e,t,n){a.push(e),a.push(t),a.push(n)}function z(e,t,i){V(e),V(t),V(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);H(o[0]),H(o[1]),H(o[2])}function B(e,t,i,a){V(e),V(t),V(a),V(t),V(i),V(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);H(s[0]),H(s[1]),H(s[3]),H(s[1]),H(s[2]),H(s[3])}function V(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function H(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return Oo(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Ra[i.type]().fromJSON(i)),new e(r,t.options)}},Do={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new G(a,o),new G(s,c),new G(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new G(o,1-c),new G(l,1-d),new G(f,1-m),new G(h,1-_)]:[new G(s,1-c),new G(u,1-d),new G(p,1-m),new G(g,1-_)]}};function Oo(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var ko=class e extends la{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Ao=class e extends kr{constructor(e=[new G(0,-.5),new G(.5,0),new G(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=at(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new K,d=new G,f=new K,p=new K,m=new K,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new _r(a,3)),this.setAttribute(`uv`,new _r(o,2)),this.setAttribute(`normal`,new _r(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},jo=class e extends la{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Mo=class e extends kr{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new _r(p,3)),this.setAttribute(`normal`,new _r(m,3)),this.setAttribute(`uv`,new _r(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},No=class e extends kr{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new K,p=new G;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new _r(s,3)),this.setAttribute(`normal`,new _r(c,3)),this.setAttribute(`uv`,new _r(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Po=class e extends kr{constructor(e=new Va([new G(0,.5),new G(-.5,-.5),new G(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new _r(r,3)),this.setAttribute(`normal`,new _r(i,3)),this.setAttribute(`uv`,new _r(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;Co.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];Co.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=Co.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return Fo(this.parameters.shapes,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}};function Fo(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}var Io=class e extends kr{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new K,d=new K,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new _r(p,3)),this.setAttribute(`normal`,new _r(m,3)),this.setAttribute(`uv`,new _r(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Lo=class e extends la{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type=`TetrahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Ro=class e extends kr{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new K,f=new K,p=new K;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new _r(c,3)),this.setAttribute(`normal`,new _r(l,3)),this.setAttribute(`uv`,new _r(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function zo(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(Vo(i))i.isRenderTargetTexture?(Je(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(Vo(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function Bo(e){let t={};for(let n=0;n<e.length;n++){let r=zo(e[n]);for(let e in r)t[e]=r[e]}return t}function Vo(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Ho(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Uo(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:It.workingColorSpace}var Wo={clone:zo,merge:Bo},Go=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ko=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,qo=class extends zr{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Go,this.fragmentShader=Ko,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=zo(e.uniforms),this.uniformsGroups=Ho(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new J().setHex(r.value);break;case`v2`:this.uniforms[n].value=new G().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new K().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new qt().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new jt().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new Qt().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Jo=class extends qo{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Yo=class extends zr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new J(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new J(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new G(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ln,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Xo=class extends zr{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new J(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new J(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new G(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ln,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Zo=class extends zr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Me,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Qo=class extends zr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function $o(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function es(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var ts=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},ns=class extends ts{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:W,endingEnd:W}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ae:i=e,o=2*t-n;break;case je:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Ae:a=e,s=2*n-t;break;case je:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},rs=class extends ts{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},is=class extends ts{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},as=class extends ts{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=cs(n,t,g,y,r);i[p]=os(x,o,_,b,m)}return i}};function os(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function ss(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function cs(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=os(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=ss(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var ls=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=$o(t,this.TimeBufferType),this.values=$o(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:$o(e.times,Array),values:$o(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),es(e.settings)&&(n.settings={inTangents:$o(e.settings.inTangents,Array),outTangents:$o(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new is(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new rs(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ns(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new as(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case U:t=this.InterpolantFactoryMethodDiscrete;break;case De:t=this.InterpolantFactoryMethodLinear;break;case Oe:t=this.InterpolantFactoryMethodSmooth;break;case ke:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return Je(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return U;case this.InterpolantFactoryMethodLinear:return De;case this.InterpolantFactoryMethodSmooth:return Oe;case this.InterpolantFactoryMethodBezier:return ke}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;es(this.settings)&&(us(this.settings.inTangents,e),us(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;es(this.settings)&&(ds(this.settings.inTangents,e),ds(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ye(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(Ye(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){Ye(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){Ye(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&He(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){Ye(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Oe,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,es(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function us(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function ds(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}ls.prototype.ValueTypeName=``,ls.prototype.TimeBufferType=Float32Array,ls.prototype.ValueBufferType=Float32Array,ls.prototype.DefaultInterpolation=De;var fs=class extends ls{constructor(e,t,n){super(e,t,n)}};fs.prototype.ValueTypeName=`bool`,fs.prototype.ValueBufferType=Array,fs.prototype.DefaultInterpolation=U,fs.prototype.InterpolantFactoryMethodLinear=void 0,fs.prototype.InterpolantFactoryMethodSmooth=void 0;var ps=class extends ls{constructor(e,t,n,r){super(e,t,n,r)}};ps.prototype.ValueTypeName=`color`;var ms=class extends ls{constructor(e,t,n,r){super(e,t,n,r)}};ms.prototype.ValueTypeName=`number`;var hs=class extends ts{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)Ot.slerpFlat(i,0,a,c-o,a,c,s);return i}},gs=class extends ls{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new hs(this.times,this.values,this.getValueSize(),e)}};gs.prototype.ValueTypeName=`quaternion`,gs.prototype.InterpolantFactoryMethodSmooth=void 0;var _s=class extends ls{constructor(e,t,n){super(e,t,n)}};_s.prototype.ValueTypeName=`string`,_s.prototype.ValueBufferType=Array,_s.prototype.DefaultInterpolation=U,_s.prototype.InterpolantFactoryMethodLinear=void 0,_s.prototype.InterpolantFactoryMethodSmooth=void 0;var vs=class extends ls{constructor(e,t,n,r){super(e,t,n,r)}};vs.prototype.ValueTypeName=`vector`;var ys=class extends En{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new J(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},bs=class extends ys{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(En.DEFAULT_UP),this.updateMatrix(),this.groundColor=new J(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},xs=new Qt,Ss=new K,Cs=new K,ws=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new G(512,512),this.mapType=d,this.map=null,this.mapPass=null,this.matrix=new Qt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Pi,this._frameExtents=new G(1,1),this._viewportCount=1,this._viewports=[new qt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Ss.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ss),Cs.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Cs),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){xs.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(xs,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(xs)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ts=new K,Es=new Ot,Ds=new K,Os=class extends En{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new Qt,this.projectionMatrix=new Qt,this.projectionMatrixInverse=new Qt,this.coordinateSystem=Be,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ts,Es,Ds),Ds.x===1&&Ds.y===1&&Ds.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ts,Es,Ds.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Ts,Es,Ds),Ds.x===1&&Ds.y===1&&Ds.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ts,Es,Ds.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ks=new K,As=new G,js=new G,Ms=class extends Os{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=rt*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(nt*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return rt*2*Math.atan(Math.tan(nt*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ks.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ks.x,ks.y).multiplyScalar(-e/ks.z),ks.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ks.x,ks.y).multiplyScalar(-e/ks.z)}getViewSize(e,t){return this.getViewBounds(e,As,js),t.subVectors(js,As)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(nt*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ns=class extends ws{constructor(){super(new Ms(90,1,.5,500)),this.isPointLightShadow=!0}},Ps=class extends ys{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new Ns}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Fs=class extends Os{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Is=class extends ws{constructor(){super(new Fs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ls=class extends ys{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(En.DEFAULT_UP),this.updateMatrix(),this.target=new En,this.shadow=new Is}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Rs=-90,zs=1,Bs=class extends En{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Ms(Rs,zs,e,t);r.layers=this.layers,this.add(r);let i=new Ms(Rs,zs,e,t);i.layers=this.layers,this.add(i);let a=new Ms(Rs,zs,e,t);a.layers=this.layers,this.add(a);let o=new Ms(Rs,zs,e,t);o.layers=this.layers,this.add(o);let s=new Ms(Rs,zs,e,t);s.layers=this.layers,this.add(s);let c=new Ms(Rs,zs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Vs=class extends Ms{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Hs=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Us.bind(this),e.addEventListener(`visibilitychange`,this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener(`visibilitychange`,this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e===void 0?performance.now():e)-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Us(){this._document.hidden===!1&&this.reset()}var Ws=`\\[\\]\\.:\\/`,Gs=RegExp(`[\\[\\]\\.:\\/]`,`g`),Ks=`[^\\[\\]\\.:\\/]`,qs=`[^`+Ws.replace(`\\.`,``)+`]`,Js=`((?:WC+[\\/:])*)`.replace(`WC`,Ks),Ys=`(WCOD+)?`.replace(`WCOD`,qs),Xs=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Ks),Zs=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Ks),Qs=RegExp(`^`+Js+Ys+Xs+Zs+`$`),$s=[`material`,`materials`,`bones`,`map`],ec=class{constructor(e,t,n){let r=n||tc.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},tc=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Gs,``)}static parseTrackName(e){let t=Qs.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);$s.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Je(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){Ye(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){Ye(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){Ye(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){Ye(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){Ye(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){Ye(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){Ye(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){Ye(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){Ye(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){Ye(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};tc.Composite=ec,tc.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},tc.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},tc.prototype.GetterByBindingType=[tc.prototype._getValue_direct,tc.prototype._getValue_array,tc.prototype._getValue_arrayElement,tc.prototype._getValue_toArray],tc.prototype.SetterByBindingTypeAndVersioning=[[tc.prototype._setValue_direct,tc.prototype._setValue_direct_setNeedsUpdate,tc.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[tc.prototype._setValue_array,tc.prototype._setValue_array_setNeedsUpdate,tc.prototype._setValue_array_setMatrixWorldNeedsUpdate],[tc.prototype._setValue_arrayElement,tc.prototype._setValue_arrayElement_setNeedsUpdate,tc.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[tc.prototype._setValue_fromArray,tc.prototype._setValue_fromArray_setNeedsUpdate,tc.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var nc=new Qt,rc=class{constructor(e,t,n=0,r=1/0){this.ray=new oi(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new un,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ye(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return nc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(nc),this}intersectObject(e,t=!0,n=[]){return ac(e,this,n,t),n.sort(ic),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)ac(e[r],this,n,t);return n.sort(ic),n}};function ic(e,t){return e.distance-t.distance}function ac(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)ac(r[e],t,n,!0)}}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});function oc(e,t,n,r){let i=sc(r);switch(n){case w:return e*t;case k:case A:return e*t/i.components*i.byteLength;case j:case M:return e*t*2/i.components*i.byteLength;case T:return e*t*3/i.components*i.byteLength;case E:case N:return e*t*4/i.components*i.byteLength;case P:case F:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case I:case L:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ee:case ne:return Math.max(e,16)*Math.max(t,8)/4;case R:case te:return Math.max(e,8)*Math.max(t,8)/2;case z:case B:case H:case re:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case V:case ie:case ae:case oe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case se:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case ce:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case le:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ue:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case de:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case fe:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case pe:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case me:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case he:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case ge:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case _e:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case ve:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case ye:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case be:case xe:case Se:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Ce:case we:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Te:case Ee:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function sc(e){switch(e){case d:case f:return{byteLength:1,components:1};case m:case p:case v:return{byteLength:2,components:1};case y:case b:return{byteLength:2,components:4};case g:case h:case _:return{byteLength:4,components:1};case S:case C:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?Je(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function cc(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function lc(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var uc={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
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
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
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
}`,lights_fragment_begin:`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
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
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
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
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
void main() {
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
#include <envmap_physical_pars_fragment>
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
#include <envmap_physical_pars_fragment>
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},Q={common:{diffuse:{value:new J(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new G(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new J(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new J(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new J(0xffffff)},opacity:{value:1},center:{value:new G(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},dc={basic:{uniforms:Bo([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.fog]),vertexShader:uc.meshbasic_vert,fragmentShader:uc.meshbasic_frag},lambert:{uniforms:Bo([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,Q.lights,{emissive:{value:new J(0)},envMapIntensity:{value:1}}]),vertexShader:uc.meshlambert_vert,fragmentShader:uc.meshlambert_frag},phong:{uniforms:Bo([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,Q.lights,{emissive:{value:new J(0)},specular:{value:new J(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:uc.meshphong_vert,fragmentShader:uc.meshphong_frag},standard:{uniforms:Bo([Q.common,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.roughnessmap,Q.metalnessmap,Q.fog,Q.lights,{emissive:{value:new J(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:uc.meshphysical_vert,fragmentShader:uc.meshphysical_frag},toon:{uniforms:Bo([Q.common,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.gradientmap,Q.fog,Q.lights,{emissive:{value:new J(0)}}]),vertexShader:uc.meshtoon_vert,fragmentShader:uc.meshtoon_frag},matcap:{uniforms:Bo([Q.common,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,{matcap:{value:null}}]),vertexShader:uc.meshmatcap_vert,fragmentShader:uc.meshmatcap_frag},points:{uniforms:Bo([Q.points,Q.fog]),vertexShader:uc.points_vert,fragmentShader:uc.points_frag},dashed:{uniforms:Bo([Q.common,Q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:uc.linedashed_vert,fragmentShader:uc.linedashed_frag},depth:{uniforms:Bo([Q.common,Q.displacementmap]),vertexShader:uc.depth_vert,fragmentShader:uc.depth_frag},normal:{uniforms:Bo([Q.common,Q.bumpmap,Q.normalmap,Q.displacementmap,{opacity:{value:1}}]),vertexShader:uc.meshnormal_vert,fragmentShader:uc.meshnormal_frag},sprite:{uniforms:Bo([Q.sprite,Q.fog]),vertexShader:uc.sprite_vert,fragmentShader:uc.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:uc.background_vert,fragmentShader:uc.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:uc.backgroundCube_vert,fragmentShader:uc.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:uc.cube_vert,fragmentShader:uc.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:uc.equirect_vert,fragmentShader:uc.equirect_frag},distance:{uniforms:Bo([Q.common,Q.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:uc.distance_vert,fragmentShader:uc.distance_frag},shadow:{uniforms:Bo([Q.lights,Q.fog,{color:{value:new J(0)},opacity:{value:1}}]),vertexShader:uc.shadow_vert,fragmentShader:uc.shadow_frag}};dc.physical={uniforms:Bo([dc.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new G(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new jt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new J(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new G},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new J(0)},specularColor:{value:new J(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new G},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:uc.meshphysical_vert,fragmentShader:uc.meshphysical_frag};var fc={r:0,b:0,g:0},pc=new Qt,mc=new jt;mc.set(-1,0,0,0,1,0,0,0,1);function hc(e,t,n,r,i,a){let o=new J(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new Y(new X(1,1,1),new qo({name:`BackgroundCubeMaterial`,uniforms:zo(dc.backgroundCube.uniforms),vertexShader:dc.backgroundCube.vertexShader,fragmentShader:dc.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(pc.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(mc),l.material.toneMapped=It.getTransfer(i.colorSpace)!==Ie,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new Y(new Mo(2,2),new qo({name:`BackgroundMaterial`,uniforms:zo(dc.background.uniforms),vertexShader:dc.background.vertexShader,fragmentShader:dc.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=It.getTransfer(i.colorSpace)!==Ie,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(fc,Uo(e)),n.buffers.color.setClear(fc.r,fc.g,fc.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function gc(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function _c(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function vc(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(Je(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&Je(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&Je(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function yc(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Lr,s=new jt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var bc=class extends Yt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ta(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new X(5,5,5),i=new qo({name:`CubemapFromEquirect`,uniforms:zo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new Y(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=c),new Bs(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},xc=256,Sc=3,Cc=20,wc=256,Tc=16,Ec=3,Dc=new K,Oc=new J,kc=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Bs(1,10,null),this._boxMesh=new Y(new X(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Dc}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(Oc));let h=new Bs(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ic(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(xc,St(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?xc:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Ac(e,!1,!1),n=Math.log2(e)-Sc;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ac(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ic()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Fc()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Mc(),this._integrationMaterial=Nc());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/Tc);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-Ec)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(wc*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Pc());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function Ac(e,t,n){return new bc(e,{minFilter:u,generateMipmaps:t,type:v,colorSpace:Pe,depthBuffer:n})}function jc(e,t,n){return new qo({name:e,uniforms:t,vertexShader:uc.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Mc(){return jc(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${wc}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Nc(){return jc(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Tc}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Pc(){return jc(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Cc}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Fc(){return jc(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Ic(){return jc(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Lc(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new bc(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new kc(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new kc(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function Rc(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Xe(`WebGLRenderer: `+e+` extension not supported.`),t}}}function zc(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?gr:hr)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function Bc(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function Vc(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:Ye(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Hc(e,t,n){let r=new WeakMap,i=new qt;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new Xt(h,p,m,u);g.type=_,g.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new G(p,m)},r.set(o,d);function y(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function Uc(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var Wc={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Gc(e,t,n,r,i,a){let o=new Yt(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new kr;u.setAttribute(`position`,new _r([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new _r([0,2,0,0,2,0],2));let d=new Jo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Y(u,d),p=new Fs(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,y=null,b=[],S=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<b.length;n++){let r=b[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){b=e,S=b.length>0&&b[0].isRenderPass===!0;let t=o.width,n=o.height;b.length>0&&s===null&&(s=new Yt(t,n,{type:v,depthBuffer:!1,stencilBuffer:!1}),c=new Yt(t,n,{type:v,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&b.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new ra(t,n),a===!0&&(l.format=O,l.type=x)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<b.length;e++){let i=b[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&b.length===0)return!1;if(y=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<b.length;i++){let a=b[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},It.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=Wc[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(y),e.render(f,p),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var Kc=new Kt,qc=new ra(1,1),Jc=new ia(1),Yc=new Xt,Xc=new Zt,Zc=new ta,Qc=[],$c=[],el=new Float32Array(16),tl=new Float32Array(9),nl=new Float32Array(4);function rl(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Qc[i];if(a===void 0&&(a=new Float32Array(i),Qc[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function il(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function al(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function ol(e,t){let n=$c[t];n===void 0&&(n=new Int32Array(t),$c[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function sl(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function cl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(il(n,t))return;e.uniform2fv(this.addr,t),al(n,t)}}function ll(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(il(n,t))return;e.uniform3fv(this.addr,t),al(n,t)}}function ul(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(il(n,t))return;e.uniform4fv(this.addr,t),al(n,t)}}function dl(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(il(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),al(n,t)}else{if(il(n,r))return;nl.set(r),e.uniformMatrix2fv(this.addr,!1,nl),al(n,r)}}function fl(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(il(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),al(n,t)}else{if(il(n,r))return;tl.set(r),e.uniformMatrix3fv(this.addr,!1,tl),al(n,r)}}function pl(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(il(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),al(n,t)}else{if(il(n,r))return;el.set(r),e.uniformMatrix4fv(this.addr,!1,el),al(n,r)}}function ml(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function hl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(il(n,t))return;e.uniform2iv(this.addr,t),al(n,t)}}function gl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(il(n,t))return;e.uniform3iv(this.addr,t),al(n,t)}}function _l(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(il(n,t))return;e.uniform4iv(this.addr,t),al(n,t)}}function vl(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function yl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(il(n,t))return;e.uniform2uiv(this.addr,t),al(n,t)}}function bl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(il(n,t))return;e.uniform3uiv(this.addr,t),al(n,t)}}function xl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(il(n,t))return;e.uniform4uiv(this.addr,t),al(n,t)}}function Sl(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Cl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?Sl(qc):Kc,n.setTexture2D(t||a,i)}function wl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Xc,i)}function Tl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?Sl(Jc):Zc,n.setTextureCube(t||a,i)}function El(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Yc,i)}function Dl(e){switch(e){case 5126:return sl;case 35664:return cl;case 35665:return ll;case 35666:return ul;case 35674:return dl;case 35675:return fl;case 35676:return pl;case 5124:case 35670:return ml;case 35667:case 35671:return hl;case 35668:case 35672:return gl;case 35669:case 35673:return _l;case 5125:return vl;case 36294:return yl;case 36295:return bl;case 36296:return xl;case 35678:case 36198:case 36298:case 36306:case 35682:return Cl;case 35679:case 36299:case 36307:return wl;case 35680:case 36300:case 36308:case 36293:return Tl;case 36289:case 36303:case 36311:case 36292:return El}}function Ol(e,t){e.uniform1fv(this.addr,t)}function kl(e,t){let n=rl(t,this.size,2);e.uniform2fv(this.addr,n)}function Al(e,t){let n=rl(t,this.size,3);e.uniform3fv(this.addr,n)}function jl(e,t){let n=rl(t,this.size,4);e.uniform4fv(this.addr,n)}function Ml(e,t){let n=rl(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Nl(e,t){let n=rl(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Pl(e,t){let n=rl(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Fl(e,t){e.uniform1iv(this.addr,t)}function Il(e,t){e.uniform2iv(this.addr,t)}function Ll(e,t){e.uniform3iv(this.addr,t)}function Rl(e,t){e.uniform4iv(this.addr,t)}function zl(e,t){e.uniform1uiv(this.addr,t)}function Bl(e,t){e.uniform2uiv(this.addr,t)}function Vl(e,t){e.uniform3uiv(this.addr,t)}function Hl(e,t){e.uniform4uiv(this.addr,t)}function Ul(e,t,n){let r=this.cache,i=t.length,a=ol(n,i);il(r,a)||(e.uniform1iv(this.addr,a),al(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?Sl(qc):Kc;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Wl(e,t,n){let r=this.cache,i=t.length,a=ol(n,i);il(r,a)||(e.uniform1iv(this.addr,a),al(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Xc,a[e])}function Gl(e,t,n){let r=this.cache,i=t.length,a=ol(n,i);il(r,a)||(e.uniform1iv(this.addr,a),al(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?Sl(Jc):Zc;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function Kl(e,t,n){let r=this.cache,i=t.length,a=ol(n,i);il(r,a)||(e.uniform1iv(this.addr,a),al(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Yc,a[e])}function ql(e){switch(e){case 5126:return Ol;case 35664:return kl;case 35665:return Al;case 35666:return jl;case 35674:return Ml;case 35675:return Nl;case 35676:return Pl;case 5124:case 35670:return Fl;case 35667:case 35671:return Il;case 35668:case 35672:return Ll;case 35669:case 35673:return Rl;case 5125:return zl;case 36294:return Bl;case 36295:return Vl;case 36296:return Hl;case 35678:case 36198:case 36298:case 36306:case 35682:return Ul;case 35679:case 36299:case 36307:return Wl;case 35680:case 36300:case 36308:case 36293:return Gl;case 36289:case 36303:case 36311:case 36292:return Kl}}var Jl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Dl(t.type)}},Yl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ql(t.type)}},Xl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Zl=/(\w+)(\])?(\[|\.)?/g;function Ql(e,t){e.seq.push(t),e.map[t.id]=t}function $l(e,t,n){let r=e.name,i=r.length;for(Zl.lastIndex=0;;){let a=Zl.exec(r),o=Zl.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Ql(n,l===void 0?new Jl(s,e,t):new Yl(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Xl(s),Ql(n,e)),n=e}}}var eu=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);$l(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function tu(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var nu=37297,ru=0;function iu(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var au=new jt;function ou(e){It._getMatrix(au,It.workingColorSpace,e);let t=`mat3( ${au.elements.map(e=>e.toFixed(4))} )`;switch(It.getTransfer(e)){case Fe:return[t,`LinearTransferOETF`];case Ie:return[t,`sRGBTransferOETF`];default:return Je(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function su(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+iu(e.getShaderSource(t),r)}return i}function cu(e,t){let n=ou(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var lu={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function uu(e,t){let n=lu[t];return n===void 0?(Je(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var du=new K;function fu(){return It.getLuminanceCoefficients(du),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${du.x.toFixed(4)}, ${du.y.toFixed(4)}, ${du.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function pu(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(gu).join(`
`)}function mu(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function hu(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function gu(e){return e!==``}function _u(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function vu(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var yu=/^[ \t]*#include +<([\w\d./]+)>/gm;function bu(e){return e.replace(yu,xu)}function xu(e,t){let n=uc[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return bu(n)}var Su=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cu(e){return e.replace(Su,wu)}function wu(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function Tu(e){let t=`precision ${e.precision} float;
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
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var Eu={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function Du(e){return Eu[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var Ou={302:`ENVMAP_MODE_REFRACTION`};function ku(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:Ou[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var Au={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function ju(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:Au[e.combine]||`ENVMAP_BLENDING_NONE`}function Mu(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=Du(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=ku(n),d=ju(n),f=pu(n),p=mu(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(gu).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(gu).join(`
`),g.length>0&&(g+=`
`)):(h=[Tu(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(gu).join(`
`),g=[Tu(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:uc.tonemapping_pars_fragment,n.toneMapping===0?``:uu(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,uc.colorspace_pars_fragment,cu(`linearToOutputTexel`,n.outputColorSpace),fu(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(gu).join(`
`)),o=bu(o),o=_u(o,n),o=vu(o,n),s=bu(s),s=_u(s,n),s=vu(s,n),o=Cu(o),s=Cu(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=tu(i,i.VERTEX_SHADER,v),x=tu(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=su(i,b,`vertex`),n=su(i,x,`fragment`);Ye(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):Je(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new eu(i,m),w=hu(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,nu)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=ru++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var Nu=0,Pu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Fu(e),t.set(e,n)),n}},Fu=class{constructor(e){this.id=Nu++,this.code=e,this.usedTimes=0}};function Iu(e){return e===1030||e===37490||e===36285}function Lu(e,t,n,r,i,a){let o=new un,s=new Pu,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&Je(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=dc[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,N=m.isBatchedMesh===!0,P=!!i.map,F=!!i.matcap,I=!!b,L=I&&b.isPMREMTexture===!0,R=!!i.aoMap,ee=!!i.lightMap,te=!!i.bumpMap&&i.wireframe===!1,ne=!!i.normalMap,z=!!i.displacementMap,B=!!i.emissiveMap,V=!!i.metalnessMap,H=!!i.roughnessMap,re=i.anisotropy>0,ie=i.clearcoat>0,ae=i.diffuseRoughness>0,oe=i.dispersion>0,se=i.retroreflectivity>0,ce=i.iridescence>0,le=i.sheen>0,ue=i.transmission>0,de=re&&!!i.anisotropyMap,fe=ie&&!!i.clearcoatMap,pe=ie&&!!i.clearcoatNormalMap,me=ie&&!!i.clearcoatRoughnessMap,he=ae&&!!i.diffuseRoughnessMap,ge=ce&&!!i.iridescenceMap,_e=ce&&!!i.iridescenceThicknessMap,ve=le&&!!i.sheenColorMap,ye=le&&!!i.sheenRoughnessMap,be=!!i.specularMap,xe=!!i.specularColorMap,Se=!!i.specularIntensityMap,Ce=ue&&!!i.transmissionMap,we=ue&&!!i.thicknessMap,Te=!!i.gradientMap,Ee=!!i.alphaMap,U=i.alphaTest>0,De=!!i.alphaHash,Oe=!!i.extensions,ke=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(ke=e.toneMapping);let W=L?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Ae={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:N,batchingColor:N&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:It.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:P,matcap:F,envMap:I,envMapMode:I&&b.mapping,envMapPMREM:L,envMapMaxLod:L?W.length-1:null,envMapSize:L?W[0].width:null,aoMap:R,lightMap:ee,bumpMap:te,normalMap:ne,displacementMap:z,emissiveMap:B,normalMapObjectSpace:ne&&i.normalMapType===1,normalMapTangentSpace:ne&&i.normalMapType===0,packedNormalMap:ne&&i.normalMapType===0&&Iu(i.normalMap.format),metalnessMap:V,roughnessMap:H,anisotropy:re,anisotropyMap:de,clearcoat:ie,clearcoatMap:fe,clearcoatNormalMap:pe,clearcoatRoughnessMap:me,diffuseRoughness:ae,diffuseRoughnessMap:he,dispersion:oe,retroreflection:se,iridescence:ce,iridescenceMap:ge,iridescenceThicknessMap:_e,sheen:le,sheenColorMap:ve,sheenRoughnessMap:ye,specularMap:be,specularColorMap:xe,specularIntensityMap:Se,transmission:ue,transmissionMap:Ce,thicknessMap:we,gradientMap:Te,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Ee,alphaTest:U,alphaHash:De,combine:i.combine,mapUv:P&&p(i.map.channel),aoMapUv:R&&p(i.aoMap.channel),lightMapUv:ee&&p(i.lightMap.channel),bumpMapUv:te&&p(i.bumpMap.channel),normalMapUv:ne&&p(i.normalMap.channel),displacementMapUv:z&&p(i.displacementMap.channel),emissiveMapUv:B&&p(i.emissiveMap.channel),metalnessMapUv:V&&p(i.metalnessMap.channel),roughnessMapUv:H&&p(i.roughnessMap.channel),anisotropyMapUv:de&&p(i.anisotropyMap.channel),clearcoatMapUv:fe&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:pe&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:me&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:he&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:ge&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:ye&&p(i.sheenRoughnessMap.channel),specularMapUv:be&&p(i.specularMap.channel),specularColorMapUv:xe&&p(i.specularColorMap.channel),specularIntensityMapUv:Se&&p(i.specularIntensityMap.channel),transmissionMapUv:Ce&&p(i.transmissionMap.channel),thicknessMapUv:we&&p(i.thicknessMap.channel),alphaMapUv:Ee&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(ne||re),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(P||Ee),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&ne===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:ke,decodeVideoTexture:P&&i.map.isVideoTexture===!0&&It.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:B&&i.emissiveMap.isVideoTexture===!0&&It.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Oe&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Oe&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Ae.vertexUv1s=c.has(1),Ae.vertexUv2s=c.has(2),Ae.vertexUv3s=c.has(3),c.clear(),Ae}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=dc[t];n=Wo.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new Mu(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function Ru(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function zu(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Bu(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Vu(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||zu),r.length>1&&r.sort(t||Bu),i.length>1&&i.sort(t||Bu)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function Hu(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Vu,e.set(t,[i])):n>=r.length?(i=new Vu,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function Uu(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new K,color:new J};break;case`SpotLight`:n={position:new K,direction:new K,color:new J,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new K,color:new J,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new K,skyColor:new J,groundColor:new J};break;case`RectAreaLight`:n={color:new J,position:new K,halfWidth:new K,halfHeight:new K}}return e[t.id]=n,n}}}function Wu(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new G};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new G,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var Gu=0;function Ku(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function qu(e){let t=new Uu,n=Wu(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new K);let i=new K,a=new Qt,o=new Qt;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(Ku);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Q.LTC_FLOAT_1,r.rectAreaLTC2=Q.LTC_FLOAT_2):(r.rectAreaLTC1=Q.LTC_HALF_1,r.rectAreaLTC2=Q.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=Gu++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function Ju(e){let t=new qu(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function Yu(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Ju(e),t.set(n,[a])):r>=i.length?(a=new Ju(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var Xu=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Zu=`uniform sampler2D shadow_pass;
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
}`,Qu=[new K(1,0,0),new K(-1,0,0),new K(0,1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1)],$u=[new K(0,-1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1),new K(0,-1,0),new K(0,-1,0)],ed=new Qt,td=new K,nd=new K;function rd(e,t,n){let r=new Pi,i=new G,o=new G,s=new qt,l=new Zo,u=new Qo,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},m=new qo({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new G},radius:{value:4}},vertexShader:Xu,fragmentShader:Zu}),h=m.clone();h.defines.HORIZONTAL_PASS=1;let y=new kr;y.setAttribute(`position`,new mr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Y(y,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(Je(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let h=S!==this.type;h&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){Je(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;i.copy(p.mapSize);let y=p.getFrameExtents();i.multiply(y),o.copy(p.mapSize),(i.x>f||i.y>f)&&(i.x>f&&(o.x=Math.floor(f/y.x),i.x=o.x*y.x,p.mapSize.x=o.x),i.y>f&&(o.y=Math.floor(f/y.y),i.y=o.y*y.y,p.mapSize.y=o.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||h===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){Je(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new Yt(i.x,i.y,{format:j,type:v,minFilter:c,magFilter:c,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new ra(i.x,i.y,_),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=D,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=a,p.map.depthTexture.magFilter=a}else d.isPointLight?(p.map=new bc(i.x),p.map.depthTexture=new ia(i.x,g)):(p.map=new Yt(i.x,i.y),p.map.depthTexture=new ra(i.x,i.y,g)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=D,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=c,p.map.depthTexture.magFilter=c):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=a,p.map.depthTexture.magFilter=a);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==i.x||p.map.height!==i.y)&&p.map.setSize(i.x,i.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let i=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),td.setFromMatrixPosition(d.matrixWorld),e.position.copy(td),nd.copy(e.position),nd.add(Qu[t]),e.up.copy($u[t]),e.lookAt(nd),e.updateMatrixWorld(),n.makeTranslation(-td.x,-td.y,-td.z),ed.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(ed,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);s.set(o.x*n.x,o.y*n.y,o.x*n.z,o.y*n.w),m.viewport(s)}r=p.getFrustum(t),T(n,l,i,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let a=t.update(b);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,h.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,h.needsUpdate=!0),n.mapPass===null?n.mapPass=new Yt(i.x,i.y,{format:j,type:v}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,m,b,null),h.uniforms.shadow_pass.value=n.mapPass.texture,h.uniforms.resolution.value.set(n.map.width,n.map.height),h.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,h,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],i,a,o,s,c)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function id(e,t){function n(){let t=!1,n=new qt,r=null,i=new qt(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?V(e.DEPTH_TEST):H(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Qe[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?V(e.STENCIL_TEST):H(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new J(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,M=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,P=0,F=e.getParameter(e.VERSION);F.indexOf(`WebGL`)===-1?F.indexOf(`OpenGL ES`)!==-1&&(P=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),N=P>=2):(P=parseFloat(/^WebGL (\d)/.exec(F)[1]),N=P>=1);let I=null,L={},R=e.getParameter(e.SCISSOR_BOX),ee=e.getParameter(e.VIEWPORT),te=new qt().fromArray(R),ne=new qt().fromArray(ee);function z(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let B={};B[e.TEXTURE_2D]=z(e.TEXTURE_2D,e.TEXTURE_2D,1),B[e.TEXTURE_CUBE_MAP]=z(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),B[e.TEXTURE_2D_ARRAY]=z(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),B[e.TEXTURE_3D]=z(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),V(e.DEPTH_TEST),o.setFunc(3),ue(!1),de(1),V(e.CULL_FACE),ce(0);function V(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function H(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function re(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function ie(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function ae(t){return h!==t&&(e.useProgram(t),h=t,!0)}let oe={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};oe[103]=e.MIN,oe[104]=e.MAX;let se={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ce(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(H(e.BLEND),g=!1);else if(g===!1&&(V(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Ye(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:Ye(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:Ye(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:Ye(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(oe[n],oe[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(se[r],se[i],se[o],se[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function le(t,n){t.side===2?H(e.CULL_FACE):V(e.CULL_FACE);let r=t.side===1;n&&(r=!r),ue(r),t.blending===1&&t.transparent===!1?ce(0):ce(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),pe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?V(e.SAMPLE_ALPHA_TO_COVERAGE):H(e.SAMPLE_ALPHA_TO_COVERAGE)}function ue(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function de(t){t===0?H(e.CULL_FACE):(V(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function fe(t){t!==k&&(N&&e.lineWidth(t),k=t)}function pe(t,n,r){t?(V(e.POLYGON_OFFSET_FILL),(A!==n||j!==r)&&(A=n,j=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):H(e.POLYGON_OFFSET_FILL)}function me(t){t?V(e.SCISSOR_TEST):H(e.SCISSOR_TEST)}function he(t){t===void 0&&(t=e.TEXTURE0+M-1),I!==t&&(e.activeTexture(t),I=t)}function ge(t,n,r){r===void 0&&(r=I===null?e.TEXTURE0+M-1:I);let i=L[r];i===void 0&&(i={type:void 0,texture:void 0},L[r]=i),(i.type!==t||i.texture!==n)&&(I!==r&&(e.activeTexture(r),I=r),e.bindTexture(t,n||B[t]),i.type=t,i.texture=n)}function _e(){let t=L[I];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function ve(){try{e.compressedTexImage2D(...arguments)}catch(e){Ye(`WebGLState:`,e)}}function ye(){try{e.compressedTexImage3D(...arguments)}catch(e){Ye(`WebGLState:`,e)}}function be(){try{e.texSubImage2D(...arguments)}catch(e){Ye(`WebGLState:`,e)}}function xe(){try{e.texSubImage3D(...arguments)}catch(e){Ye(`WebGLState:`,e)}}function Se(){try{e.compressedTexSubImage2D(...arguments)}catch(e){Ye(`WebGLState:`,e)}}function Ce(){try{e.compressedTexSubImage3D(...arguments)}catch(e){Ye(`WebGLState:`,e)}}function we(){try{e.texStorage2D(...arguments)}catch(e){Ye(`WebGLState:`,e)}}function Te(){try{e.texStorage3D(...arguments)}catch(e){Ye(`WebGLState:`,e)}}function Ee(){try{e.texImage2D(...arguments)}catch(e){Ye(`WebGLState:`,e)}}function U(){try{e.texImage3D(...arguments)}catch(e){Ye(`WebGLState:`,e)}}function De(t){return d[t]===void 0?e.getParameter(t):d[t]}function Oe(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function ke(t){te.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),te.copy(t))}function W(t){ne.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ne.copy(t))}function Ae(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function je(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function Me(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},I=null,L={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new J(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,te.set(0,0,e.canvas.width,e.canvas.height),ne.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:V,disable:H,bindFramebuffer:re,drawBuffers:ie,useProgram:ae,setBlending:ce,setMaterial:le,setFlipSided:ue,setCullFace:de,setLineWidth:fe,setPolygonOffset:pe,setScissorTest:me,activeTexture:he,bindTexture:ge,unbindTexture:_e,compressedTexImage2D:ve,compressedTexImage3D:ye,texImage2D:Ee,texImage3D:U,pixelStorei:Oe,getParameter:De,updateUBOMapping:Ae,uniformBlockBinding:je,texStorage2D:we,texStorage3D:Te,texSubImage2D:be,texSubImage3D:xe,compressedTexSubImage2D:Se,compressedTexSubImage3D:Ce,scissor:ke,viewport:W,reset:Me}}function ad(e,t,d,f,p,m,h){let g=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new G,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function E(e,t){return T?new OffscreenCanvas(e,t):Ue(`canvas`)}function D(e,t,n){let r=1,i=Ce(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=E(n,a));let o=t?E(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),Je(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&Je(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function k(e){return e.generateMipmaps}function A(t){e.generateMipmap(t)}function j(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function M(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];Je(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||Je(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?Fe:It.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function N(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,Je(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function P(e,t){return k(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function F(e){let t=new WeakRef(e);f.get(e).__ref=t,C.add(t),w.register(e,t,t)}function I(e){let t=f.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function L(e){ee(e.target)}function R(e){te(e.target)}function ee(e){e.removeEventListener(`dispose`,L),I(e),ne(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function te(e){e.removeEventListener(`dispose`,R),I(e),B(e)}function ne(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=S.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&z(e),Object.keys(r).length===0&&S.delete(n)}f.remove(e)}function z(t){let n=f.get(t);e.deleteTexture(n.__webglTexture);let r=t.source,i=S.get(r);delete i[n.__cacheKey],h.memory.textures--}function B(t){let n=f.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let r=t.depthTexture;if(r&&r.renderTarget===t&&ee(r),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let i=t.textures;for(let t=0,n=i.length;t<n;t++){let n=f.get(i[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),h.memory.textures--),f.remove(i[t])}f.remove(t)}let V=0;function H(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function re(t,n){let r=f.get(t);if(t.isVideoTexture&&xe(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&r.__version!==t.version){let e=t.image;if(e===null)Je(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)Je(`WebGLRenderer: Texture marked for update but image is incomplete`);else{fe(r,t,n);return}}else t.isExternalTexture&&(r.__webglTexture=t.sourceTexture?t.sourceTexture:null);d.bindTexture(e.TEXTURE_2D,r.__webglTexture,e.TEXTURE0+n)}function ie(t,n){let r=f.get(t);t.version>0&&r.__version!==t.version?pe(r,t,n):d.bindTexture(e.TEXTURE_CUBE_MAP,r.__webglTexture,e.TEXTURE0+n)}let ae={[n]:e.REPEAT,[r]:e.CLAMP_TO_EDGE,[i]:e.MIRRORED_REPEAT},oe={[a]:e.NEAREST,[o]:e.NEAREST_MIPMAP_NEAREST,[s]:e.NEAREST_MIPMAP_LINEAR,[c]:e.LINEAR,[l]:e.LINEAR_MIPMAP_NEAREST,[u]:e.LINEAR_MIPMAP_LINEAR},se={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ce(n,r){if(r.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(r.magFilter===1006||r.magFilter===1007||r.magFilter===1005||r.magFilter===1008||r.minFilter===1006||r.minFilter===1007||r.minFilter===1005||r.minFilter===1008)&&Je(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,ae[r.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ae[r.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ae[r.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,oe[r.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,oe[r.minFilter]),r.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,se[r.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(r.magFilter===1003||r.minFilter!==1005&&r.minFilter!==1008||r.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(r.anisotropy>1||f.get(r).__currentAnisotropy){let i=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(r.anisotropy,p.getMaxAnisotropy())),f.get(r).__currentAnisotropy=r.anisotropy}}}function le(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,L),F(n));let i=n.source,a=S.get(i);a===void 0&&(a={},S.set(i,a));let o=H(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},h.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&z(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function ue(e,t,n){return Math.floor(Math.floor(e/n)/t)}function de(t,n,r,i){let a=t.updateRanges;if(a.length===0)d.texSubImage2D(e.TEXTURE_2D,0,0,0,n.width,n.height,r,i,n.data);else{a.sort((e,t)=>e.start-t.start);let o=0;for(let e=1;e<a.length;e++){let t=a[o],r=a[e],i=t.start+t.count,s=ue(r.start,n.width,4),c=ue(t.start,n.width,4);r.start<=i+1&&s===c&&ue(r.start+r.count-1,n.width,4)===s?t.count=Math.max(t.count,r.start+r.count-t.start):(++o,a[o]=r)}a.length=o+1;let s=d.getParameter(e.UNPACK_ROW_LENGTH),c=d.getParameter(e.UNPACK_SKIP_PIXELS),l=d.getParameter(e.UNPACK_SKIP_ROWS);d.pixelStorei(e.UNPACK_ROW_LENGTH,n.width);for(let t=0,o=a.length;t<o;t++){let o=a[t],s=Math.floor(o.start/4),c=Math.ceil(o.count/4),l=s%n.width,u=Math.floor(s/n.width),f=c;d.pixelStorei(e.UNPACK_SKIP_PIXELS,l),d.pixelStorei(e.UNPACK_SKIP_ROWS,u),d.texSubImage2D(e.TEXTURE_2D,0,l,u,f,1,r,i,n.data)}t.clearUpdateRanges(),d.pixelStorei(e.UNPACK_ROW_LENGTH,s),d.pixelStorei(e.UNPACK_SKIP_PIXELS,c),d.pixelStorei(e.UNPACK_SKIP_ROWS,l)}}function fe(t,n,r){let i=e.TEXTURE_2D;(n.isDataArrayTexture||n.isCompressedArrayTexture)&&(i=e.TEXTURE_2D_ARRAY),n.isData3DTexture&&(i=e.TEXTURE_3D);let a=le(t,n),o=n.source;d.bindTexture(i,t.__webglTexture,e.TEXTURE0+r);let s=f.get(o);if(o.version!==s.__version||a===!0){if(d.activeTexture(e.TEXTURE0+r),!(typeof ImageBitmap<`u`&&n.image instanceof ImageBitmap)){let t=It.getPrimaries(It.workingColorSpace),r=n.colorSpace===``?null:It.getPrimaries(n.colorSpace),i=n.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;d.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),d.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),d.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}d.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment);let t=D(n.image,!1,p.maxTextureSize);t=Se(n,t);let c=m.convert(n.format,n.colorSpace),l=m.convert(n.type),u=M(n.internalFormat,c,l,n.normalized,n.colorSpace,n.isVideoTexture);ce(i,n);let f,h=n.mipmaps,g=n.isVideoTexture!==!0,_=s.__version===void 0||a===!0,v=o.dataReady,y=P(n,t);if(n.isDepthTexture)u=N(n.format===O,n.type),_&&(g?d.texStorage2D(e.TEXTURE_2D,1,u,t.width,t.height):d.texImage2D(e.TEXTURE_2D,0,u,t.width,t.height,0,c,l,null));else if(n.isDataTexture){if(h.length>0){g&&_&&d.texStorage2D(e.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let t=0,n=h.length;t<n;t++)f=h[t],g?v&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,f.width,f.height,c,l,f.data):d.texImage2D(e.TEXTURE_2D,t,u,f.width,f.height,0,c,l,f.data);n.generateMipmaps=!1}else g?(_&&d.texStorage2D(e.TEXTURE_2D,y,u,t.width,t.height),v&&de(n,t,c,l)):d.texImage2D(e.TEXTURE_2D,0,u,t.width,t.height,0,c,l,t.data)}else if(n.isCompressedTexture){if(n.isCompressedArrayTexture){g&&_&&d.texStorage3D(e.TEXTURE_2D_ARRAY,y,u,h[0].width,h[0].height,t.depth);for(let r=0,i=h.length;r<i;r++)if(f=h[r],n.format!==1023){if(c!==null){if(g){if(v){if(n.layerUpdates.size>0){let t=oc(f.width,f.height,n.format,n.type);for(let i of n.layerUpdates){let n=f.data.subarray(i*t/f.data.BYTES_PER_ELEMENT,(i+1)*t/f.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,r,0,0,i,f.width,f.height,1,c,n)}}else d.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,r,0,0,0,f.width,f.height,t.depth,c,f.data)}}else d.compressedTexImage3D(e.TEXTURE_2D_ARRAY,r,u,f.width,f.height,t.depth,0,f.data,0,0)}else Je(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else g?v&&d.texSubImage3D(e.TEXTURE_2D_ARRAY,r,0,0,0,f.width,f.height,t.depth,c,l,f.data):d.texImage3D(e.TEXTURE_2D_ARRAY,r,u,f.width,f.height,t.depth,0,c,l,f.data);n.layerUpdates.size>0&&n.clearLayerUpdates()}else{g&&_&&d.texStorage2D(e.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let t=0,r=h.length;t<r;t++)f=h[t],n.format===1023?g?v&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,f.width,f.height,c,l,f.data):d.texImage2D(e.TEXTURE_2D,t,u,f.width,f.height,0,c,l,f.data):c===null?Je(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?v&&d.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,f.width,f.height,c,f.data):d.compressedTexImage2D(e.TEXTURE_2D,t,u,f.width,f.height,0,f.data)}}else if(n.isDataArrayTexture){if(g){if(_&&d.texStorage3D(e.TEXTURE_2D_ARRAY,y,u,t.width,t.height,t.depth),v){if(n.layerUpdates.size>0){let r=oc(t.width,t.height,n.format,n.type);for(let i of n.layerUpdates){let n=t.data.subarray(i*r/t.data.BYTES_PER_ELEMENT,(i+1)*r/t.data.BYTES_PER_ELEMENT);d.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,t.width,t.height,1,c,l,n)}n.clearLayerUpdates()}else d.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,c,l,t.data)}}else d.texImage3D(e.TEXTURE_2D_ARRAY,0,u,t.width,t.height,t.depth,0,c,l,t.data)}else if(n.isData3DTexture)g?(_&&d.texStorage3D(e.TEXTURE_3D,y,u,t.width,t.height,t.depth),v&&d.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,c,l,t.data)):d.texImage3D(e.TEXTURE_3D,0,u,t.width,t.height,t.depth,0,c,l,t.data);else if(n.isFramebufferTexture){if(_){if(g)d.texStorage2D(e.TEXTURE_2D,y,u,t.width,t.height);else{let n=t.width,r=t.height;for(let t=0;t<y;t++)d.texImage2D(e.TEXTURE_2D,t,u,n,r,0,c,l,null),n>>=1,r>>=1}}}else if(n.isHTMLTexture){if(`texElementImage2D`in e){let r=e.canvas;if(r.hasAttribute(`layoutsubtree`)||r.setAttribute(`layoutsubtree`,`true`),t.parentNode!==r){r.appendChild(t),b.add(n),r.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},r.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&_){let t=Ce(h[0]);d.texStorage2D(e.TEXTURE_2D,y,u,t.width,t.height)}for(let t=0,n=h.length;t<n;t++)f=h[t],g?v&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,c,l,f):d.texImage2D(e.TEXTURE_2D,t,u,c,l,f);n.generateMipmaps=!1}else if(g){if(_){let n=Ce(t);d.texStorage2D(e.TEXTURE_2D,y,u,n.width,n.height)}v&&d.texSubImage2D(e.TEXTURE_2D,0,0,0,c,l,t)}else d.texImage2D(e.TEXTURE_2D,0,u,c,l,t);k(n)&&n.mipmapsAutoUpdate===!0&&A(i),s.__version=o.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function pe(t,n,r){if(n.image.length!==6)return;let i=le(t,n),a=n.source;d.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+r);let o=f.get(a);if(a.version!==o.__version||i===!0){d.activeTexture(e.TEXTURE0+r);let t=It.getPrimaries(It.workingColorSpace),s=n.colorSpace===``?null:It.getPrimaries(n.colorSpace),c=n.colorSpace===``||t===s?e.NONE:e.BROWSER_DEFAULT_WEBGL;d.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),d.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),d.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment),d.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,c);let l=n.isCompressedTexture||n.image[0].isCompressedTexture,u=n.image[0]&&n.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!l&&!u?f[e]=D(n.image[e],!0,p.maxCubemapSize):f[e]=u?n.image[e].image:n.image[e],f[e]=Se(n,f[e]);let h=f[0],g=m.convert(n.format,n.colorSpace),_=m.convert(n.type),v=M(n.internalFormat,g,_,n.normalized,n.colorSpace),y=n.isVideoTexture!==!0,b=o.__version===void 0||i===!0,x=a.dataReady,S=P(n,h);ce(e.TEXTURE_CUBE_MAP,n);let C;if(n.isDepthTexture){if(v=N(n.format===O,n.type),b){if(y)d.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(l){y&&b&&d.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=f[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];n.format===1023?y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?Je(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&d.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):d.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=n.mipmaps,y&&b){C.length>0&&S++;let t=Ce(f[0]);d.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(u){y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,f[t].width,f[t].height,g,_,f[t].data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,f[t].width,f[t].height,0,g,_,f[t].data);for(let n=0;n<C.length;n++){let r=C[n].image[t].image;y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,r.width,r.height,g,_,r.data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,v,r.width,r.height,0,g,_,r.data)}}else{y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,f[t]):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,f[t]);for(let n=0;n<C.length;n++){let r=C[n];y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,g,_,r.image[t]):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,v,g,_,r.image[t])}}}k(n)&&n.mipmapsAutoUpdate===!0&&A(e.TEXTURE_CUBE_MAP),o.__version=a.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function me(t,n,r,i,a,o){let s=m.convert(r.format,r.colorSpace),c=m.convert(r.type),l=M(r.internalFormat,s,c,r.normalized,r.colorSpace),u=f.get(n),p=f.get(r);if(p.__renderTarget=n,!u.__hasExternalTextures){let t=Math.max(1,n.width>>o),r=Math.max(1,n.height>>o);a===e.TEXTURE_3D||a===e.TEXTURE_2D_ARRAY?d.texImage3D(a,o,l,t,r,n.depth,0,s,c,null):d.texImage2D(a,o,l,t,r,0,s,c,null)}d.bindFramebuffer(e.FRAMEBUFFER,t),be(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,i,a,p.__webglTexture,0,ye(n)):(a===e.TEXTURE_2D||a>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&a<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,i,a,p.__webglTexture,o),d.bindFramebuffer(e.FRAMEBUFFER,null)}function he(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=N(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;be(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ye(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ye(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=m.convert(a.format,a.colorSpace),s=m.convert(a.type),c=M(a.internalFormat,o,s,a.normalized,a.colorSpace);be(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ye(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ye(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ge(t,n,r){let i=n.isWebGLCubeRenderTarget===!0;if(d.bindFramebuffer(e.FRAMEBUFFER,t),!(n.depthTexture&&n.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let a=f.get(n.depthTexture);a.__renderTarget=n;let o=i?n.depthTexture.image[0]:n.depthTexture.image;a.__webglTexture&&o.width===n.width&&o.height===n.height||(o.width=n.width,o.height=n.height,n.depthTexture.needsUpdate=!0),i?ie(n.depthTexture,0):re(n.depthTexture,0);let s=a.__webglTexture,c=ye(n),l=i?e.TEXTURE_CUBE_MAP_POSITIVE_X+r:e.TEXTURE_2D,u=n.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(n.depthTexture.format===1026)be(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,u,l,s,0,c):e.framebufferTexture2D(e.FRAMEBUFFER,u,l,s,0);else if(n.depthTexture.format===1027)be(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,u,l,s,0,c):e.framebufferTexture2D(e.FRAMEBUFFER,u,l,s,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function _e(t){let n=f.get(t),r=t.isWebGLCubeRenderTarget===!0;if(n.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(n.__depthDisposeCallback&&n.__depthDisposeCallback(),e){let t=()=>{delete n.__boundDepthTexture,delete n.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),n.__depthDisposeCallback=t}n.__boundDepthTexture=e}if(t.depthTexture&&!n.__autoAllocateDepthBuffer){if(r)for(let e=0;e<6;e++)ge(n.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ge(n.__webglFramebuffer[0],t,0):ge(n.__webglFramebuffer,t,0)}else if(r){n.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[r]),n.__webglDepthbuffer[r]===void 0)n.__webglDepthbuffer[r]=e.createRenderbuffer(),he(n.__webglDepthbuffer[r],t,!1);else{let i=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=n.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,i,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[0]):d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer),n.__webglDepthbuffer===void 0)n.__webglDepthbuffer=e.createRenderbuffer(),he(n.__webglDepthbuffer,t,!1);else{let r=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,i=n.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,i),e.framebufferRenderbuffer(e.FRAMEBUFFER,r,e.RENDERBUFFER,i)}d.bindFramebuffer(e.FRAMEBUFFER,null)}let ve=[];function ye(e){return Math.min(p.maxSamples,e.samples)}function be(e){let n=f.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function xe(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}function Se(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(It.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&Je(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):Ye(`WebGLTextures: Unsupported texture color space:`,n)),t}function Ce(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=V;return e>=p.maxTextures&&Je(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+p.maxTextures),V+=1,e},this.resetTextureUnits=function(){V=0},this.getTextureUnits=function(){return V},this.setTextureUnits=function(e){V=e},this.setTexture2D=re,this.setTexture2DArray=function(t,n){let r=f.get(t);t.isRenderTargetTexture===!1&&t.version>0&&r.__version!==t.version?fe(r,t,n):(t.isExternalTexture&&(r.__webglTexture=t.sourceTexture?t.sourceTexture:null),d.bindTexture(e.TEXTURE_2D_ARRAY,r.__webglTexture,e.TEXTURE0+n))},this.setTexture3D=function(t,n){let r=f.get(t);t.isRenderTargetTexture===!1&&t.version>0&&r.__version!==t.version?fe(r,t,n):d.bindTexture(e.TEXTURE_3D,r.__webglTexture,e.TEXTURE0+n)},this.setTextureCube=ie,this.rebindTextures=function(t,n,r){let i=f.get(t);n!==void 0&&me(i.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),r!==void 0&&_e(t)},this.setupRenderTarget=function(t){let n=t.texture,r=f.get(t),i=f.get(n);t.addEventListener(`dispose`,R),F(t);let a=t.textures,o=t.isWebGLCubeRenderTarget===!0,s=a.length>1;if(s||(i.__webglTexture===void 0&&(i.__webglTexture=e.createTexture()),i.__version=n.version,h.memory.textures++),o){r.__webglFramebuffer=[];for(let t=0;t<6;t++)if(n.mipmaps.length>0){r.__webglFramebuffer[t]=[];for(let i=0;i<n.mipmaps.length;i++)r.__webglFramebuffer[t][i]=e.createFramebuffer()}else r.__webglFramebuffer[t]=e.createFramebuffer()}else{if(n.mipmaps.length>0){r.__webglFramebuffer=[];for(let t=0;t<n.mipmaps.length;t++)r.__webglFramebuffer[t]=e.createFramebuffer()}else r.__webglFramebuffer=e.createFramebuffer();if(s)for(let t=0,n=a.length;t<n;t++){let n=f.get(a[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),h.memory.textures++)}if(t.samples>0&&be(t)===!1){r.__webglMultisampledFramebuffer=e.createFramebuffer(),r.__webglColorRenderbuffer=[],d.bindFramebuffer(e.FRAMEBUFFER,r.__webglMultisampledFramebuffer);for(let n=0;n<a.length;n++){let i=a[n];r.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,r.__webglColorRenderbuffer[n]);let o=m.convert(i.format,i.colorSpace),s=m.convert(i.type),c=M(i.internalFormat,o,s,i.normalized,i.colorSpace,t.isXRRenderTarget===!0),l=ye(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,r.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(r.__webglDepthRenderbuffer=e.createRenderbuffer(),he(r.__webglDepthRenderbuffer,t,!0)),d.bindFramebuffer(e.FRAMEBUFFER,null)}}if(o){d.bindTexture(e.TEXTURE_CUBE_MAP,i.__webglTexture),ce(e.TEXTURE_CUBE_MAP,n);for(let i=0;i<6;i++)if(n.mipmaps.length>0)for(let a=0;a<n.mipmaps.length;a++)me(r.__webglFramebuffer[i][a],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,a);else me(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,0);k(n)?A(e.TEXTURE_CUBE_MAP):n.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,n.mipmaps.length-1),d.unbindTexture()}else if(s){for(let n=0,i=a.length;n<i;n++){let i=a[n],o=f.get(i),s=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(s=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),d.bindTexture(s,o.__webglTexture),ce(s,i),me(r.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0+n,s,0),k(i)&&A(s)}d.unbindTexture()}else{let a=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(a=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),d.bindTexture(a,i.__webglTexture),ce(a,n),n.mipmaps.length>0)for(let i=0;i<n.mipmaps.length;i++)me(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,a,i);else me(r.__webglFramebuffer,t,n,e.COLOR_ATTACHMENT0,a,0);k(n)?A(a):n.mipmaps.length>0&&e.texParameteri(a,e.TEXTURE_MAX_LEVEL,n.mipmaps.length-1),d.unbindTexture()}t.depthBuffer&&_e(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(k(r)&&r.mipmapsAutoUpdate===!0){let t=j(e),n=f.get(r).__webglTexture;d.bindTexture(t,n),A(t),d.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(be(t)===!1){let n=t.textures,r=t.width,i=t.height,a=e.COLOR_BUFFER_BIT,o=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,s=f.get(t),c=n.length>1;if(c)for(let t=0;t<n.length;t++)d.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),d.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);d.bindFramebuffer(e.READ_FRAMEBUFFER,s.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglFramebuffer[0]):d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglFramebuffer);for(let l=0;l<n.length;l++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(a|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(a|=e.STENCIL_BUFFER_BIT)),c){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,s.__webglColorRenderbuffer[l]);let t=f.get(n[l]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,r,i,0,0,r,i,a,e.NEAREST),_===!0&&(ve.length=0,ve.push(e.COLOR_ATTACHMENT0+l),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&ve.push(o),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ve))}if(d.bindFramebuffer(e.READ_FRAMEBUFFER,null),d.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),c)for(let t=0;t<n.length;t++){d.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,s.__webglColorRenderbuffer[t]);let r=f.get(n[t]).__webglTexture;d.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,r,0)}d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&_){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=_e,this.setupFrameBufferTexture=me,this.useMultisampledRTT=be,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?te(t):ee(t))}C.clear(),b.clear()}}function od(e,t){function n(n,r=``){let i,a=It.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var sd=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,cd=`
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

}`,ld=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new aa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new qo({vertexShader:sd,fragmentShader:cd,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Y(new Mo(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ud=class extends $e{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,f=null,p=null,m=null,h=typeof XRWebGLBinding<`u`,_=new ld,v={},y=t.getContextAttributes(),b=null,S=null,C=[],w=[],T=new G,k=null,A=null,j=new Ms;j.viewport=new qt;let M=new Ms;M.viewport=new qt;let N=[j,M],P=new Vs,F=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new On,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new On,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new On,C[e]=t),t.getHandSpace()};function L(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function R(){r.removeEventListener(`select`,L),r.removeEventListener(`selectstart`,L),r.removeEventListener(`selectend`,L),r.removeEventListener(`squeeze`,L),r.removeEventListener(`squeezestart`,L),r.removeEventListener(`squeezeend`,L),r.removeEventListener(`end`,R),r.removeEventListener(`inputsourceschange`,ee);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}F=null,I=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(b),p=null,f=null,u=null,r=null,S=null,V.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(T.width,T.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&Je(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&Je(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return u===null&&h&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(b=e.getRenderTarget(),r.addEventListener(`select`,L),r.addEventListener(`selectstart`,L),r.addEventListener(`selectend`,L),r.addEventListener(`squeeze`,L),r.addEventListener(`squeezestart`,L),r.addEventListener(`squeezeend`,L),r.addEventListener(`end`,R),r.addEventListener(`inputsourceschange`,ee),y.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(T),h&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?O:D,a=y.stencil?x:g);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),f=u.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new Yt(f.textureWidth,f.textureHeight,{format:E,type:d,depthTexture:new ra(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new Yt(p.framebufferWidth,p.framebufferHeight,{format:E,type:d,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),V.setContext(r),V.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function ee(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function te(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),P.near=M.near=j.near=t,P.far=M.far=j.far=n,(F!==P.near||I!==P.far)&&(r.updateRenderState({depthNear:P.near,depthFar:P.far}),F=P.near,I=P.far),P.layers.mask=e.layers.mask|6,j.layers.mask=P.layers.mask&-5,M.layers.mask=P.layers.mask&-3;let i=e.parent,a=P.cameras;te(P,i);for(let e=0;e<a.length;e++)te(a[e],i);P.projectionMatrix.copy(j.projectionMatrix),P.projectionMatrixInverse.copy(j.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),ne(e,P,i)};function ne(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=rt*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(P)},this.getCameraTexture=function(e){return v[e]};let z=null;function B(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==P.cameras.length&&(P.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=u.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=N[n];o===void 0&&(o=new Ms,o.layers.enable(n),o.viewport=new qt,N[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(P.matrix.copy(o.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),i===!0&&P.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&h){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&h){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new aa,v[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}z&&z(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}let V=new cc;V.setAnimationLoop(B),this.setAnimationLoop=function(e){z=e},this.dispose=function(){}}},dd=new Qt,fd=new jt;fd.set(-1,0,0,0,1,0,0,0,1);function pd(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,Uo(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(dd.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(fd),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function md(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?Je(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):Je(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var hd=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),gd=null;function _d(){return gd===null&&(gd=new xi(hd,16,16,j,v),gd.name=`DFG_LUT`,gd.minFilter=c,gd.magFilter=c,gd.wrapS=r,gd.wrapT=r,gd.generateMipmaps=!1,gd.needsUpdate=!0),gd}var vd=class{constructor(e={}){let{canvas:t=We(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1,outputBufferType:h=d}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);_=n.getContextAttributes().alpha}else _=a;let S=h,C=new Set([N,M,A]),w=new Set([d,g,m,x,y,b]),T=new Uint32Array(4),E=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[]},O=null,k=null,j=[],P=[],F=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,L=!1,R=null,ee=null,te=null,ne=null;this._outputColorSpace=Ne;let z=0,B=0,V=null,H=-1,re=null,ie=new qt,ae=new qt,oe=null,se=new J(0),ce=0,le=t.width,ue=t.height,de=1,fe=null,pe=null,me=new qt(0,0,le,ue),he=new qt(0,0,le,ue),ge=!1,_e=new Pi,ve=new Ii,ye=!1,be=!1,xe=new Qt,Se=new K,Ce=new qt,we={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Te=!1;function Ee(){return V===null?de:1}let U=n;function De(e,n){return t.getContext(e,n)}let Oe,ke,W,Ae,je,Me,Pe,Fe,Ie,Le,Re,ze,Ve,He,Ue,Ge,qe,Xe,Qe,$e,et,tt,nt;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:f};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,at,!1),t.addEventListener(`webglcontextrestored`,ot,!1),t.addEventListener(`webglcontextcreationerror`,st,!1),U===null){let t=`webgl2`;if(U=De(t,e),U===null)throw De(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}rt()}catch(e){throw t.removeEventListener(`webglcontextlost`,at,!1),t.removeEventListener(`webglcontextrestored`,ot,!1),t.removeEventListener(`webglcontextcreationerror`,st,!1),Ye(`WebGLRenderer: `+e.message),e}function rt(){Oe=new Rc(U),Oe.init(),et=new od(U,Oe),ke=new vc(U,Oe,e,et),W=new id(U,Oe),ke.reversedDepthBuffer&&p&&W.buffers.depth.setReversed(!0),ee=U.createFramebuffer(),te=U.createFramebuffer(),ne=U.createFramebuffer(),Ae=new Vc(U),je=new Ru,Me=new ad(U,Oe,W,je,ke,et,Ae),Pe=new Lc(I),Fe=new lc(U),tt=new gc(U,Fe),Ie=new zc(U,Fe,Ae,tt),Le=new Uc(U,Ie,Fe,tt,Ae),Xe=new Hc(U,ke,Me),Ue=new yc(je),Re=new Lu(I,Pe,Oe,ke,tt,Ue),ze=new pd(I,je),Ve=new Hu,He=new Yu(Oe),qe=new hc(I,Pe,W,Le,_,s),Ge=new rd(I,Le,ke),nt=new md(U,Ae,ke,W),Qe=new _c(U,Oe,Ae),$e=new Bc(U,Oe,Ae),Ae.programs=Re.programs,I.capabilities=ke,I.extensions=Oe,I.properties=je,I.renderLists=Ve,I.shadowMap=Ge,I.state=W,I.info=Ae}S!==1009&&(F=new Gc(S,t.width,t.height,o,r,i));let it=new ud(I,U);this.xr=it,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let e=Oe.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Oe.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return de},this.setPixelRatio=function(e){e!==void 0&&(de=e,this.setSize(le,ue,!1))},this.getSize=function(e){return e.set(le,ue)},this.setSize=function(e,n,r=!0){it.isPresenting?Je(`WebGLRenderer: Can't change size while VR device is presenting.`):(le=e,ue=n,t.width=Math.floor(e*de),t.height=Math.floor(n*de),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(le*de,ue*de).floor()},this.setDrawingBufferSize=function(e,n,r){le=e,ue=n,de=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(S===1009)Ye(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){Je(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}F.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ie)},this.getViewport=function(e){return e.copy(me)},this.setViewport=function(e,t,n,r){e.isVector4?me.set(e.x,e.y,e.z,e.w):me.set(e,t,n,r),W.viewport(ie.copy(me).multiplyScalar(Ee()).round())},this.getScissor=function(e){return e.copy(he)},this.setScissor=function(e,t,n,r){e.isVector4?he.set(e.x,e.y,e.z,e.w):he.set(e,t,n,r),W.scissor(ae.copy(he).multiplyScalar(Ee()).round())},this.getScissorTest=function(){return ge},this.setScissorTest=function(e){W.setScissorTest(ge=e)},this.setOpaqueSort=function(e){fe=e},this.setTransparentSort=function(e){pe=e},this.getClearColor=function(e){return e.copy(qe.getClearColor())},this.setClearColor=function(){qe.setClearColor(...arguments)},this.getClearAlpha=function(){return qe.getClearAlpha()},this.setClearAlpha=function(){qe.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(V!==null){let t=V.texture.format;e=C.has(t)}if(e){let e=V.texture.type,t=w.has(e),n=qe.getClearColor(),r=qe.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,U.clearBufferuiv(U.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,U.clearBufferiv(U.COLOR,0,E))}else r|=U.COLOR_BUFFER_BIT}t&&(r|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&U.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),R=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,at,!1),t.removeEventListener(`webglcontextrestored`,ot,!1),t.removeEventListener(`webglcontextcreationerror`,st,!1),qe.dispose(),Ve.dispose(),He.dispose(),Me.dispose(),je.dispose(),Pe.dispose(),Le.dispose(),Ie.dispose(),tt.dispose(),nt.dispose(),Re.dispose(),it.dispose(),it.removeEventListener(`sessionstart`,mt),it.removeEventListener(`sessionend`,ht),gt.stop()};function at(e){e.preventDefault(),Ke(`WebGLRenderer: Context Lost.`),L=!0}function ot(){Ke(`WebGLRenderer: Context Restored.`),L=!1;let e=Ae.autoReset,t=Ge.enabled,n=Ge.autoUpdate,r=Ge.needsUpdate,i=Ge.type;rt(),Ae.autoReset=e,Ge.enabled=t,Ge.autoUpdate=n,Ge.needsUpdate=r,Ge.type=i}function st(e){Ye(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function ct(e){let t=e.target;t.removeEventListener(`dispose`,ct),lt(t)}function lt(e){ut(e),je.remove(e)}function ut(e){let t=je.get(e).programs;t!==void 0&&(t.forEach(function(e){Re.releaseProgram(e)}),e.isShaderMaterial&&Re.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=we);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Dt(e,t,n,r,i);W.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Ie.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;tt.setup(i,r,s,n,c);let h,g=Qe;if(c!==null&&(h=Fe.get(c),g=$e,g.setIndex(h)),i.isMesh)r.wireframe===!0?(W.setLineWidth(r.wireframeLinewidth*Ee()),g.setMode(U.LINES)):g.setMode(U.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),W.setLineWidth(e*Ee()),i.isLineSegments?g.setMode(U.LINES):i.isLineLoop?g.setMode(U.LINE_LOOP):g.setMode(U.LINE_STRIP)}else i.isPoints?g.setMode(U.POINTS):i.isSprite&&g.setMode(U.TRIANGLES);if(i.isBatchedMesh){if(Oe.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Fe.get(c).bytesPerElement:1,o=je.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(U,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function dt(e,t,n,r){R!==null&&e.isNodeMaterial&&R.setObject(r,e),ye===!0&&Ue.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Ct(e,t,r),e.side=0,e.needsUpdate=!0,Ct(e,t,r),e.side=2):Ct(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),R!==null&&R.renderStart(e,t,n),k=He.get(n),k.init(t),P.push(k),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),k.setupLights(),R!==null&&R.updateLights(k.state.lightsArray),be=this.localClippingEnabled,ye=Ue.init(this.clippingPlanes,be),ye===!0&&Ue.setGlobalState(this.clippingPlanes,t),R!==null&&Ge.render(k.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];dt(o,n,t,e),r.add(o)}else dt(i,n,t,e),r.add(i)}}),k=P.pop(),R!==null&&R.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=je.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Oe.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let ft=null;function pt(e){ft&&ft(e)}function mt(){gt.stop()}function ht(){gt.start()}let gt=new cc;gt.setAnimationLoop(pt),typeof self<`u`&&gt.setContext(self),this.setAnimationLoop=function(e){ft=e,it.setAnimationLoop(e),e===null?gt.stop():gt.start()},it.addEventListener(`sessionstart`,mt),it.addEventListener(`sessionend`,ht),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){Ye(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(L===!0)return;R!==null&&R.renderStart(e,t);let n=it.enabled===!0&&it.isPresenting===!0,r=F!==null&&(V===null||n)&&F.begin(I,V);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(it.cameraAutoUpdate===!0&&it.updateCamera(t),t=it.getCamera()),e.isScene===!0&&e.onBeforeRender(I,e,t,V),k=He.get(e,P.length),k.init(t),k.state.textureUnits=Me.getTextureUnits(),P.push(k),xe.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?ve.setFromArrayCamera(t):_e.setFromProjectionMatrix(xe,Be,t.reversedDepth),be=this.localClippingEnabled,ye=Ue.init(this.clippingPlanes,be),O=Ve.get(e,j.length),O.init(),j.push(O),this.info.render.frame++,it.enabled===!0&&it.isPresenting===!0){let e=I.xr.getDepthSensingMesh();e!==null&&_t(e,t,-1/0,I.sortObjects)}_t(e,t,0,I.sortObjects),O.finish(),R!==null&&R.updateLights(k.state.lightsArray),I.sortObjects===!0&&O.sort(fe,pe),Te=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,Te&&qe.addToRenderList(O,e),this.info.autoReset===!0&&this.info.reset(),ye===!0&&Ue.beginShadows();let i=k.state.shadowsArray;if(Ge.render(i,e,t),ye===!0&&Ue.endShadows(),(r&&F.hasRenderPass())===!1){let n=O.opaque,r=O.transmissive;if(k.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)yt(n,r,e,i[t]);Te&&qe.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];vt(O,e,n,n.viewport)}}else r.length>0&&yt(n,r,e,t),Te&&qe.render(e),vt(O,e,t)}V!==null&&B===0&&(Me.updateMultisampleRenderTarget(V),Me.updateRenderTargetMipmap(V)),r&&F.end(I),e.isScene===!0&&e.onAfterRender(I,e,t),tt.resetDefaultState(),H=-1,re=null,P.pop(),P.length>0?(k=P[P.length-1],Me.setTextureUnits(k.state.textureUnits),ye===!0&&Ue.setGlobalState(I.clippingPlanes,k.state.camera)):k=null,j.pop(),O=j.length>0?j[j.length-1]:null,R!==null&&R.renderEnd()};function _t(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)k.pushLight(e),e.castShadow&&k.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?ve:_e;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&Ce.setFromMatrixPosition(e.matrixWorld).applyMatrix4(xe);let i=Le.update(e),a=e.material;a.visible&&O.push(e,i,a,n,Ce.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?ve:_e;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Le.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Ce.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Ce.copy(e.boundingSphere.center)),Ce.applyMatrix4(e.matrixWorld).applyMatrix4(xe)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&O.push(e,i,c,n,Ce.z,s,t)}}else a.visible&&O.push(e,i,a,n,Ce.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)_t(i[e],t,n,r)}function vt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;k.setupLightsView(n),ye===!0&&Ue.setGlobalState(I.clippingPlanes,n),r&&W.viewport(ie.copy(r)),i.length>0&&bt(i,t,n),a.length>0&&bt(a,t,n),o.length>0&&bt(o,t,n),W.buffers.depth.setTest(!0),W.buffers.depth.setMask(!0),W.buffers.color.setMask(!0),W.setPolygonOffset(!1)}function yt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(k.state.transmissionRenderTarget[r.id]===void 0){let e=Oe.has(`EXT_color_buffer_half_float`)||Oe.has(`EXT_color_buffer_float`);k.state.transmissionRenderTarget[r.id]=new Yt(1,1,{generateMipmaps:!0,type:e?v:d,minFilter:u,samples:Math.max(4,ke.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:It.workingColorSpace})}let a=k.state.transmissionRenderTarget[r.id],o=r.viewport||ie;a.setSize(o.z*I.transmissionResolutionScale,o.w*I.transmissionResolutionScale);let s=I.getRenderTarget(),c=I.getActiveCubeFace(),l=I.getActiveMipmapLevel();I.setRenderTarget(a),I.getClearColor(se),ce=I.getClearAlpha(),ce<1&&I.setClearColor(0xffffff,.5),I.clear(),Te&&qe.render(n);let f=I.toneMapping;I.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),k.setupLightsView(r),ye===!0&&Ue.setGlobalState(I.clippingPlanes,r),bt(e,n,r),Me.updateMultisampleRenderTarget(a),Me.updateRenderTargetMipmap(a),Oe.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,xt(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(Me.updateMultisampleRenderTarget(a),Me.updateRenderTargetMipmap(a))}I.setRenderTarget(s,c,l),I.setClearColor(se,ce),p!==void 0&&(r.viewport=p),I.toneMapping=f}function bt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&xt(o,t,n,s,l,c)}}function xt(e,t,n,r,i,a){R!==null&&i.isNodeMaterial&&R.setObject(e,i),e.onBeforeRender(I,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(I,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,I.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,I.renderBufferDirect(n,t,r,i,e,a),i.side=2):I.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(I,t,n,r,i,a)}function St(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Ct(e,t,n){t.isScene!==!0&&(t=we);let r=je.get(e),i=k.state.lights,a=k.state.shadowsArray,o=i.state.version,s=Re.getParameters(e,i.state,a,t,n,k.state.lightProbeGridArray),c=Re.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Pe.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,ct),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Et(e,s),d}else s.uniforms=Re.getUniforms(e),R!==null&&e.isNodeMaterial&&R.build(e,n,s),e.onBeforeCompile(s,I),d=Re.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Ue.uniform),Et(e,s),r.needsLights=Ot(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=St(k.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function wt(e,t,n,r,i){let a=je.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Ct(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function Tt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=eu.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Et(e,t){let n=je.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Dt(e,t,n,r,i){t.isScene!==!0&&(t=we),Me.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=V===null?I.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:It.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Pe.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(h=I.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=je.get(r),y=k.state.lights;if(ye===!0&&(be===!0||e!==re)){let t=e===re&&r.id===H;Ue.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Ue.numPlanes||v.numIntersection!==Ue.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===St(k.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?wt(r,t,i,s,h):Ct(r,t,i),R&&r.isNodeMaterial&&R.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),O=v.uniforms;if(W.useProgram(S.program)&&(C=!0,w=!0,T=!0),r.id!==H&&(H=r.id,w=!0),C||re!==e){W.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(U,`projectionMatrix`,e.projectionMatrix),E.setValue(U,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(U,Se.setFromMatrixPosition(e.matrixWorld)),ke.logarithmicDepthBuffer&&E.setValue(U,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(U,`isOrthographic`,e.isOrthographicCamera===!0),re!==e&&(re=e,w=!0,T=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(U,`sunShadowMap`,y.state.sunShadowMap,Me),y.state.directionalShadowMap.length>0&&E.setValue(U,`directionalShadowMap`,y.state.directionalShadowMap,Me),y.state.spotShadowMap.length>0&&E.setValue(U,`spotShadowMap`,y.state.spotShadowMap,Me),y.state.pointShadowMap.length>0&&E.setValue(U,`pointShadowMap`,y.state.pointShadowMap,Me)),i.isSkinnedMesh){E.setOptional(U,i,`bindMatrix`),E.setOptional(U,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(U,`boneTexture`,e.boneTexture,Me))}i.isBatchedMesh&&(E.setOptional(U,i,`batchingTexture`),E.setValue(U,`batchingTexture`,i._matricesTexture,Me),E.setOptional(U,i,`batchingIdTexture`),E.setValue(U,`batchingIdTexture`,i._indirectTexture,Me),E.setOptional(U,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(U,`batchingColorTexture`,i._colorsTexture,Me));let A=n.morphAttributes;if((A.position!==void 0||A.normal!==void 0||A.color!==void 0)&&Xe.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(U,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=_d()),w){if(E.setValue(U,`toneMappingExposure`,I.toneMappingExposure),v.needsLights&&G(O,T),a&&r.fog===!0&&ze.refreshFogUniforms(O,a),ze.refreshMaterialUniforms(O,r,de,ue,k.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=D,t=0;for(let n of k.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution}eu.upload(U,Tt(v),O,Me)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(eu.upload(U,Tt(v),O,Me),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(U,`center`,i.center),E.setValue(U,`modelViewMatrix`,i.modelViewMatrix),E.setValue(U,`normalMatrix`,i.normalMatrix),E.setValue(U,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];nt.update(n,S),nt.bind(n,S)}}return S}function G(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function Ot(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(e,t,n){let r=je.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),je.get(e.texture).__webglTexture=t,je.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=je.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){V=e,z=t,B=n;let r=null,i=!1,a=!1;if(e){let o=je.get(e);if(o.__useDefaultFramebuffer!==void 0){W.bindFramebuffer(U.FRAMEBUFFER,o.__webglFramebuffer),ie.copy(e.viewport),ae.copy(e.scissor),oe=e.scissorTest,W.viewport(ie),W.scissor(ae),W.setScissorTest(oe),H=-1;return}if(o.__webglFramebuffer===void 0)Me.setupRenderTarget(e);else if(o.__hasExternalTextures)Me.rebindTextures(e,je.get(e.texture).__webglTexture,je.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&je.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);Me.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=je.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&Me.useMultisampledRTT(e)===!1?je.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ie.copy(e.viewport),ae.copy(e.scissor),oe=e.scissorTest}else ie.copy(me).multiplyScalar(de).floor(),ae.copy(he).multiplyScalar(de).floor(),oe=ge;if(n!==0&&(r=ee),W.bindFramebuffer(U.FRAMEBUFFER,r)&&W.drawBuffers(e,r),W.viewport(ie),W.scissor(ae),W.setScissorTest(oe),i){let r=je.get(e.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=je.get(e.textures[t]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=je.get(e.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,t.__webglTexture,n)}H=-1};function kt(e){let t=je.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=ke.textureFormatReadable(e.format),t.__typeReadable=ke.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){Ye(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=je.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){W.bindFramebuffer(U.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+s);let u=kt(o);if(u.__formatReadable===!1){Ye(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){Ye(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&U.readPixels(t,n,r,i,et.convert(c),et.convert(l),a)}finally{let e=V===null?null:je.get(V).__webglFramebuffer;W.bindFramebuffer(U.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=je.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){W.bindFramebuffer(U.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+s);let d=kt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,f),U.bufferData(U.PIXEL_PACK_BUFFER,a.byteLength,U.STREAM_READ),U.readPixels(t,n,r,i,et.convert(l),et.convert(u),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);let p=V===null?null:je.get(V).__webglFramebuffer;W.bindFramebuffer(U.FRAMEBUFFER,p);let m=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Ze(U,m,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,f),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,a),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(f),U.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Me.setTexture2D(e,0),U.copyTexSubImage2D(U.TEXTURE_2D,n,0,0,o,s,i,a),W.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=et.convert(t.format),_=et.convert(t.type),v;t.isData3DTexture?(Me.setTexture3D(t,0),v=U.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Me.setTexture2DArray(t,0),v=U.TEXTURE_2D_ARRAY):(Me.setTexture2D(t,0),v=U.TEXTURE_2D),W.activeTexture(U.TEXTURE0),W.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,t.flipY),W.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),W.pixelStorei(U.UNPACK_ALIGNMENT,t.unpackAlignment);let y=W.getParameter(U.UNPACK_ROW_LENGTH),b=W.getParameter(U.UNPACK_IMAGE_HEIGHT),x=W.getParameter(U.UNPACK_SKIP_PIXELS),S=W.getParameter(U.UNPACK_SKIP_ROWS),C=W.getParameter(U.UNPACK_SKIP_IMAGES);W.pixelStorei(U.UNPACK_ROW_LENGTH,h.width),W.pixelStorei(U.UNPACK_IMAGE_HEIGHT,h.height),W.pixelStorei(U.UNPACK_SKIP_PIXELS,l),W.pixelStorei(U.UNPACK_SKIP_ROWS,u),W.pixelStorei(U.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=je.get(e),r=je.get(t),h=je.get(n.__renderTarget),g=je.get(r.__renderTarget);W.bindFramebuffer(U.READ_FRAMEBUFFER,h.__webglFramebuffer),W.bindFramebuffer(U.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,je.get(e).__webglTexture,i,d+n),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,je.get(t).__webglTexture,a,m+n)),U.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,U.DEPTH_BUFFER_BIT,U.NEAREST);W.bindFramebuffer(U.READ_FRAMEBUFFER,null),W.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||je.has(e)){let n=je.get(e),r=je.get(t);W.bindFramebuffer(U.READ_FRAMEBUFFER,te),W.bindFramebuffer(U.DRAW_FRAMEBUFFER,ne);for(let e=0;e<c;e++)w?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,n.__webglTexture,i),T?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,r.__webglTexture,a),i===0?T?U.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):U.copyTexSubImage2D(v,a,f,p,l,u,o,s):U.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,U.COLOR_BUFFER_BIT,U.NEAREST);W.bindFramebuffer(U.READ_FRAMEBUFFER,null),W.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?U.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?U.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):U.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):U.texSubImage2D(U.TEXTURE_2D,a,f,p,o,s,g,_,h);W.pixelStorei(U.UNPACK_ROW_LENGTH,y),W.pixelStorei(U.UNPACK_IMAGE_HEIGHT,b),W.pixelStorei(U.UNPACK_SKIP_PIXELS,x),W.pixelStorei(U.UNPACK_SKIP_ROWS,S),W.pixelStorei(U.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&U.generateMipmap(v),W.unbindTexture()},this.initRenderTarget=function(e){je.get(e).__webglFramebuffer===void 0&&Me.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Me.setTextureCube(e,0):e.isData3DTexture?Me.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Me.setTexture2DArray(e,0):Me.setTexture2D(e,0),W.unbindTexture()},this.resetState=function(){z=0,B=0,V=null,W.reset(),tt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Be}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=It._getDrawingBufferColorSpace(e),t.unpackColorSpace=It._getUnpackColorSpace()}},$=(e=0,t=1)=>e+Math.random()*(t-e),yd=e=>e[Math.floor(Math.random()*e.length)];function bd(e){let t=[...e];for(let e=t.length-1;e>0;e--){let n=Math.floor(Math.random()*(e+1));[t[e],t[n]]=[t[n],t[e]]}return t}var xd=(e,t,n)=>Math.min(n,Math.max(t,e));function Sd(e){return 1+2.70158*(e-1)**3+1.70158*(e-1)**2}var Cd=e=>1-(1-e)**3;function wd(e){let t=new Set,n=e=>{e&&!t.has(e)&&(t.add(e),e.dispose())};e.traverse(e=>{n(e.geometry);let t=Array.isArray(e.material)?e.material:e.material?[e.material]:[];for(let e of t){for(let t of Object.values(e))t?.isTexture&&n(t);n(e)}})}function Td(){let e=new Set,t=t=>(e.add(t),t);return t.disposeAll=()=>{for(let t of e)t.dispose?.();e.clear()},t}var Ed=e=>({x:$(-e,e),y:$(-e,e),z:$(-e,e)});function Dd(e){let t=0xa8cdee,n=new J(t),r=new Pn(t,18,70);e.background=n,e.fog=r;let i=new q;e.add(i),i.add(new bs(0xe4f3ff,9083824,1.6));let a=new Ls(0xfff1dc,2.6);a.position.set(6,12,8),a.castShadow=!0,a.shadow.mapSize.set(2048,2048),Object.assign(a.shadow.camera,{left:-12,right:12,top:12,bottom:-12,near:1,far:40}),a.shadow.bias=-5e-4,i.add(a);let o=new Y(new Mo(200,200),new Yo({color:0xf2f7ff,roughness:1}));o.rotation.x=-Math.PI/2,o.receiveShadow=!0,i.add(o);let s=new Z(.15,.2,1,8),c=new ca(1,1.6,10),l=new Yo({color:7029286,roughness:1}),u=new Yo({color:2055738,roughness:.9}),d=new Yo({color:0xffffff,roughness:1});for(let e=0;e<45;e++){let e=new q,t=new Y(s,l);t.position.y=.5,e.add(t);for(let t=0;t<3;t++){let n=1.3-t*.3,r=new Y(c,u);r.scale.set(n,1,n),r.position.y=1.4+t*.9,r.castShadow=!0,e.add(r)}let n=new Y(c,d);n.scale.set(.35,.4,.35),n.position.y=3.55,e.add(n);let r=Math.random()<.5?-1:1;e.position.set(r*$(3,30),0,$(-8,-40)),e.scale.setScalar($(.9,1.8)),i.add(e)}let f=1400,p={x:25,yTop:14,zNear:8,zFar:-30},m=new Float32Array(f*3),h=new Float32Array(f);for(let e=0;e<f;e++)m[e*3]=$(-p.x,p.x),m[e*3+1]=$(0,p.yTop),m[e*3+2]=$(p.zFar,p.zNear),h[e]=$(0,Math.PI*2);let g=new kr;g.setAttribute(`position`,new mr(m,3));let _=new $i(g,new Ji({color:0xffffff,size:.07,transparent:!0,opacity:.9}));i.add(_);let v=0;return{setVisible(t){i.visible=t,e.background=t?n:new J(0),e.fog=t?r:null},update(e){if(i.visible){v+=e;for(let t=0;t<f;t++){let n=t*3+1;m[n]-=e*1.1,m[t*3]+=Math.sin(v+h[t])*e*.3,m[n]<0&&(m[n]=p.yTop)}g.attributes.position.needsUpdate=!0}}}}function Od(){let e=e=>document.getElementById(e),t=e(`hud`),n=e(`hud-score`),r=e(`hud-goal`),i=e(`hud-timer-label`),a=e(`hud-timer`),o=e(`hud-lives`),s=e(`card`),c=e(`card-kicker`),l=e(`card-title`),u=e(`card-body`),d=e(`card-action`),f=e(`popups`);return d.addEventListener(`pointerdown`,e=>e.stopPropagation()),{showHud(e){t.hidden=!e},setScore(e){n.textContent=e.toLocaleString()},setGoal(e){r.textContent=e,r.parentElement.style.visibility=e?``:`hidden`},setTimer(e){if(a.parentElement.style.visibility=e===null?`hidden`:``,i&&(i.textContent=`Time`),e===null){a.textContent=``,a.classList.remove(`urgent`);return}let t=Math.max(0,e);a.textContent=t.toFixed(1),a.classList.toggle(`urgent`,t>0&&t<5)},setCounter(e,t,{urgent:n=!1}={}){let r=t!=null&&t!==``;a.parentElement.style.visibility=r?``:`hidden`,i&&e!=null&&(i.textContent=e),a.textContent=r?t:``,a.classList.toggle(`urgent`,r&&n)},setLives(e){o.textContent=`🎁`.repeat(Math.max(0,e)),o.setAttribute(`aria-label`,`${e} ${e===1?`life`:`lives`} remaining`)},showCard({kicker:e=``,title:t=``,body:n=``,tone:r=``,action:i=null,titleScreen:a=!1}){c.textContent=e,l.textContent=t,u.textContent=n,d.hidden=!i,d.textContent=i?.label??``,d.onclick=i?e=>{e.stopPropagation(),i.run()}:null,s.dataset.tone=r,s.classList.toggle(`title-screen`,a),s.hidden=!1,s.classList.remove(`pop`),s.offsetWidth,s.classList.add(`pop`)},hideCard(){s.hidden=!0},popup(e,t,n,r=`good`){let i=document.createElement(`div`);i.className=`popup ${r}`,i.textContent=n,i.style.left=`${e}px`,i.style.top=`${t}px`,i.style.setProperty(`--rot`,`${Math.random()*30-15}deg`),i.addEventListener(`animationend`,()=>i.remove()),f.append(i)}}}var kd=.5;function Ad(){let e=null,t=null,n=null,r=null,i=null,a={master:1,music:1,sfx:1};function o(){if(!e)return;let i=(t,n)=>t.gain.setTargetAtTime(n,e.currentTime,.02);i(n,a.master**2),i(r,a.music**2),i(t,kd*a.sfx**2)}function s(){if(!e){let a=window.AudioContext||window.webkitAudioContext;if(!a)return;e=new a,n=e.createGain(),n.connect(e.destination),t=e.createGain(),t.connect(n),r=e.createGain(),r.connect(n),o(),i=e.createBuffer(1,e.sampleRate*.5,e.sampleRate);let s=i.getChannelData(0);for(let e=0;e<s.length;e++)s[e]=Math.random()*2-1}e.state===`suspended`&&e.resume()}function c({type:n=`sine`,from:r,to:i=r,dur:a,vol:o=.3,delay:s=0}){if(!e)return;let c=e.currentTime+s,l=e.createOscillator(),u=e.createGain();l.type=n,l.frequency.setValueAtTime(r,c),l.frequency.exponentialRampToValueAtTime(i,c+a),u.gain.setValueAtTime(o,c),u.gain.exponentialRampToValueAtTime(.001,c+a),l.connect(u).connect(t),l.start(c),l.stop(c+a+.02)}function l({dur:n=.12,vol:r=.5,freq:a=2e3,delay:o=0,type:s=`lowpass`,q:c=1}){if(!e)return;let l=e.currentTime+o,u=e.createBufferSource();u.buffer=i;let d=e.createBiquadFilter();d.type=s,d.frequency.value=a,d.Q.value=c;let f=e.createGain();f.gain.setValueAtTime(r,l),f.gain.exponentialRampToValueAtTime(.001,l+n),u.connect(d).connect(f).connect(t),u.start(l),u.stop(l+n+.02)}return{unlock:s,get context(){return e},get musicBus(){return r},setVolumes(e){Object.assign(a,e),o()},tone:c,burst:l,shot(){l({dur:.09,vol:.55,freq:2600}),c({type:`square`,from:190,to:55,dur:.08,vol:.12})},clear(){[523,659,784,1047].forEach((e,t)=>c({type:`triangle`,from:e,dur:.2,vol:.25,delay:t*.09}))},fail(){[392,370,349].forEach((e,t)=>c({type:`sawtooth`,from:e,dur:.3,vol:.12,delay:t*.32})),c({type:`sawtooth`,from:330,to:300,dur:.9,vol:.12,delay:.96})}}}var jd={easy:{label:`Easy`,start:0},normal:{label:`Normal`,start:0},hard:{label:`Hard`,start:.6}},Md=`normal`;function Nd(e,t){return(jd[e]??jd.normal).start+t}function Pd(e,t,n,r){let i=t+(n-t)*e;return r===void 0?i:n>=t?Math.min(i,r):Math.max(i,r)}var Fd=.48,Id=1.9,Ld=.85,Rd=.85,zd=.2,Bd=.6,Vd=.5;function Hd(e){let t=document.createElement(`section`);t.id=`stage-recap`,t.hidden=!0,t.setAttribute(`aria-label`,`Stage results`),t.innerHTML=`
    <div class="recap-content">
      <div class="recap-tally">
        <div class="recap-stage"></div>
        <h2 class="recap-title"></h2>
        <div class="recap-result"></div>
        <dl class="recap-scores">
          <div class="recap-row recap-earned"><dt>Points earned</dt><dd></dd></div>
          <div class="recap-row recap-penalty"><dt>Points penalized</dt><dd></dd></div>
          <div class="recap-row recap-bonus"><dt>Time Remaining</dt><dd></dd></div>
          <div class="recap-row recap-net"><dt>Total</dt><dd></dd></div>
        </dl>
        <div class="recap-lives"></div>
        <div class="recap-difficulty">&#8593; DIFFICULTY UP!</div>
      </div>
      <div class="recap-prompt"></div>
    </div>`,document.body.append(t);let n=e=>t.querySelector(e),r=n(`.recap-content`),i=n(`.recap-difficulty`),a=n(`.recap-lives`),o=[...t.querySelectorAll(`.recap-row`)],[s,c,l,u]=o,d=[],f=[],p=[],m=-1,h=!1,g=!1,_=3,v=!1,y=null,b=null,x=null,S=null,C=[];function w(e,n=!1){let r=Math.min(1,Math.max(0,e)),i=r*r*(3-2*r);t.style.transform=`translateX(${(n?i:i-1)*110}%)`}return{show({title:v,stage:y,passed:b,lives:x=3,earned:S,penalized:C,bonus:T,timed:E=T>0,showBonus:D=E,labels:O={}}){_=x,a.style.visibility=`hidden`,n(`.recap-prompt`).style.visibility=`hidden`,s.querySelector(`dt`).textContent=O.earned??`Points earned`,c.querySelector(`dt`).textContent=O.penalized??`Points penalized`,l.querySelector(`dt`).textContent=O.bonus??`Time Remaining`;let k=O.penalized!==null,A=!!D;c.hidden=!k,l.hidden=!A;let j=[[s,S],k&&[c,-C],A&&[l,T],[u,S-C+T]].filter(Boolean);d=j.map(([e])=>e),f=j.map(([,e])=>e),p=f.map((e,t)=>zd+t*Bd),c.classList.toggle(`has-penalty`,C>0),h=b,g=!1,i.style.visibility=`hidden`,m=-1,n(`.recap-stage`).textContent=`Stage ${y} results`,n(`.recap-title`).textContent=v,n(`.recap-result`).textContent=b?`SUCCESS`:`FAILURE`,t.dataset.result=b?`success`:`failure`,o.forEach(e=>{e.dataset.phase=`waiting`,e.querySelector(`dd`).textContent=`—`}),r.style.opacity=`0`,t.hidden=!1,document.body.classList.add(`recap-open`),w(0),e.burst({dur:.3,vol:.12,freq:800})},wipe:w,showLives(){r.style.opacity=`1`,a.style.visibility=`visible`,a.replaceChildren(),v=!1,C=[];let e=_+ +!h;a.setAttribute(`aria-label`,`${e} ${e===1?`life`:`lives`} remaining`);for(let t=0;t<e;t++){let e=document.createElement(`span`);e.className=`recap-life`,e.setAttribute(`aria-hidden`,`true`);let t=document.createElement(`span`);t.className=`recap-present`,t.textContent=`🎁`,e.append(t),a.append(e),y=t}if(h)return;let t=y.parentElement,n=e=>{let n=document.createElement(`span`);return n.className=e,n.style.opacity=`0`,t.append(n),n};b=n(`recap-life-aim`),x=n(`recap-life-flash`),S=n(`recap-life-ring`),C=Array.from({length:10},(e,t)=>{let r=n(`recap-life-fragment`);r.style.background=[`#e3263b`,`#ffc93c`,`#ffffff`][t%3];let i=t/10*Math.PI*2;return{el:r,x:Math.cos(i),y:Math.sin(i),spin:(t%2?1:-1)*(150+t*25)}})},animateLives(t){let n=Math.min(1,t/.2);if(a.style.opacity=String(n),a.style.transform=`scale(${.85+.15*n})`,h){let n=Rd;if(t>=n){let r=Math.min(1,(t-n)/.3);i.style.visibility=`visible`,i.style.opacity=String(Math.min(1,r*3)),i.style.transform=`scale(${.7+.3*r+Math.sin(r*Math.PI)*.22}) rotate(-3deg)`,g||(g=!0,[784,988,1175].forEach((t,n)=>{e.tone({type:`triangle`,from:t,dur:.12,vol:.12,delay:n*.06})}))}return}let r=Math.min(1,Math.max(0,(t-.3)/.3));b.style.opacity=t<Ld?String(r):`0`,b.style.transform=`translate(-50%, -50%) scale(${1.6-.6*r})`;let o=t-Ld;o<0||(v||(v=!0,y.style.visibility=`hidden`,a.setAttribute(`aria-label`,`${_} ${_===1?`life`:`lives`} remaining`),e.shot(),e.burst({dur:.18,vol:.2,freq:700})),x.style.opacity=String(Math.max(0,1-o/.16)),x.style.transform=`translate(-50%, -50%) scale(${.6+o*5})`,S.style.opacity=String(Math.max(0,1-o/.35)),S.style.transform=`translate(-50%, -50%) scale(${.5+o*4})`,C.forEach(({el:e,x:t,y:n,spin:r})=>{e.style.opacity=String(Math.max(0,1-o/.65)),e.style.transform=`translate(-50%, -50%) translate(${t*o*2.4}em, ${n*o*2.4+o*o*2}em) rotate(${r*o}deg)`}))},setPrompt(e){let t=n(`.recap-prompt`);t.textContent=e,t.style.visibility=e?`visible`:`hidden`},skipTally(e){return p.map((e,t)=>e+(f[t]===0?0:Vd)).find(t=>t>e)??e},skipLives(e){return h&&e<Rd?Rd:Id},tally(t){r.style.opacity=String(Math.min(1,t/.16));let n=!1,i=!0;d.forEach((e,r)=>{let a=p[r],o=t>=a,s=f[r]===0?0:Vd,c=t>=a+s?1:s===0?0:Math.max(0,(t-a)/s);if(c<1&&(i=!1),e.dataset.phase=o?c<1?`counting`:`done`:`waiting`,!o)return;let l=Math.round(Math.abs(f[r])*c),u=f[r]<0?`−`:f[r]>0?`+`:``;e.querySelector(`dd`).textContent=`${u}${l.toLocaleString()}`,c<1&&f[r]!==0&&(n=!0)});let a=Math.floor(t*24);return n&&a!==m&&e.tone({type:`triangle`,from:660+t*120,dur:.035,vol:.07}),m=a,i},hide(){t.hidden=!0,document.body.classList.remove(`recap-open`)}}}var Ud=2.4,Wd=2.4,Gd=3,Kd=3,qd={position:[0,1.7,7],lookAt:[0,1.1,-1]};function Jd({scene:e,camera:t,renderer:n,world:r,post:i,hud:a,sfx:o,minigames:s,difficulty:c}){let l=`title`,u=0,d=[],f=null,p=null,m=!1,h=null,g={freezeTimer:!1},_=0,v=0,y=Gd,b=0,x=0,S=0,C=null,w=`intro`,T=Hd(o),E=null,D=null,O=0,k={x:window.innerWidth/2,y:window.innerHeight/2},A=e=>{l=e,u=0},j=!1;function M(){a.showHud(!1),a.showCard({title:`SNOW HOLDS BARRED`,titleScreen:!0,body:j?``:`Loading…`,action:j?{label:`Start`,run:I}:null}),A(`title`)}let N=!1;async function P(){N=!0;let a=()=>{},o=Nd(c,0);for(let c of s)try{r.setVisible(c.outdoors!==!1),i.setBloom(c.bloom??null);let s=new q;e.add(s),c.create({scene:e,renderer:n,root:s,camera:t,sfx:new Proxy({},{get:()=>a}),difficulty:o,params:c.tuning(o),debug:{freezeTimer:!1},setGoal:a,setCounter:a,award:a,penalize:a}).warmup?.(),c.bloom&&n.setRenderTarget(i.renderTarget);let l=n.compileAsync(e,t);n.setRenderTarget(null),await l,e.remove(s)}catch(e){console.warn(`Shader warm-up failed for ${c.id}`,e)}r.setVisible(!0),i.setBloom(null),t.position.set(...qd.position),t.lookAt(...qd.lookAt),N=!1,j=!0,l===`title`&&M()}function F(){return d.length||(d=bd(s),d.length>1&&d[d.length-1]===f&&([d[0],d[d.length-1]]=[d[d.length-1],d[0]])),d.pop()}function I(){T.hide(),d=[],f=null,p=null,m=!1,h=null,_=0,v=0,y=Gd,b=0,a.setScore(b),a.setLives(y),a.showHud(!0),L()}function L(){R(),x=0,S=0,f=p??F(),p=null;let s=f,l=h??Nd(c,v),u=s.tuning(l);r.setVisible(s.outdoors!==!1),i.setBloom(s.bloom??null),D=new q,e.add(D),O=u.duration,a.setGoal(``),a.setTimer(O),E=s.create({scene:e,renderer:n,root:D,camera:t,sfx:o,difficulty:l,params:u,debug:g,setGoal:a.setGoal,setCounter:(...e)=>a.setCounter?.(...e),award:te,penalize:ne}),a.showCard({kicker:`Stage ${_+1}`,title:s.title}),A(`intro`)}function R(){E?.dispose?.(),E=null,D&&=(e.remove(D),wd(D),null),r.setVisible(!0),i.setBloom(null),t.position.set(...qd.position),t.lookAt(...qd.lookAt)}function ee(e){if(!e?.isVector3)return k;let n=e.clone().project(t);return{x:(n.x+1)/2*window.innerWidth,y:(1-n.y)/2*window.innerHeight}}function te(e,t,n){x+=e,b+=e;let{x:r,y:i}=ee(n);a.popup(r,i,t??`+${e}`,`good`)}function ne(e,t,n){S+=e,b-=e;let{x:r,y:i}=ee(n);a.popup(r,i,t??`-${e}`,`bad`)}function z(e=E.result().passed){let t=0,n=O===null&&typeof E.bonus==`function`;E.onEnd?.(e),e?(v+=1,t=O===null?n?Math.max(0,Math.round(E.bonus())):0:Math.round(Math.max(0,O)*10)*Kd,b+=t,o.clear(),a.showCard({kicker:``,title:`CLEAR!`,tone:`good`})):(--y,o.fail(),a.showCard({kicker:``,title:`FAILED`})),y>0&&!m&&(p=F()),C={title:f.title,stage:_+1,passed:e,lives:y,earned:x,penalized:S,bonus:t,timed:O!==null,showBonus:O!==null||n,labels:f.recap},A(`outro`)}function B(){R(),a.showHud(!1),a.showCard({kicker:m?`Stage complete`:`Game over`,title:`${b.toLocaleString()} PTS`,body:`Final score · ${_} ${_===1?`minigame`:`minigames`} played`,action:{label:`Main menu`,run:()=>{l===`final`&&M()}}}),A(`final`)}function V(){T.setPrompt(``),a.setScore(b),a.setLives(y),_+=1,y<=0||m?B():(L(),a.showHud(!0)),w=l,A(`wipe-out`)}M();let H={prewarm:P,get warming(){return N},update(e){if(u+=e,E?.update(e,l===`play`),l===`intro`&&u>Ud)a.hideCard(),A(`play`);else if(l===`play`)O!==null&&!g.freezeTimer&&(O-=e,a.setTimer(O)),(E.isComplete()||E.isFailed?.()||O!==null&&O<=0)&&z();else if(l===`outro`&&u>Wd)T.show(C),A(`wipe-in`);else if(l===`wipe-in`)T.wipe(u/Fd),u>=.48&&(a.hideCard(),a.showHud(!1),R(),A(`recap`),T.tally(0));else if(l===`recap`)T.tally(u)&&(T.showLives(),T.animateLives(0),A(`lives`));else if(l===`lives`){T.animateLives(u);let e=u>=Id;T.setPrompt(e?`Click to continue`:``)}else l===`wipe-out`&&(T.wipe(u/Fd,!0),u>=.48&&(T.hide(),A(w)))},jumpTo(e,{difficulty:t}={}){j&&(T.hide(),R(),d=[],f=null,p=e,m=!0,h=Number.isFinite(t)?t:null,_=0,v=0,y=Gd,b=0,a.setScore(b),a.setLives(y),a.showHud(!0),L())},setDebugOptions(e={}){for(let[t,n]of Object.entries(e))n!==void 0&&(g[t]=n)},debugWin(){l===`play`&&z(!0)},debugLose(){l===`play`&&z(!1)},shoot(e,t,n){o.unlock(),l===`title`&&j?I():l===`wipe-in`||l===`wipe-out`?(u=Fd,H.update(0)):l===`recap`?(u=T.skipTally(u),H.update(0)):l===`lives`?u>=1.9?V():(u=T.skipLives(u),H.update(0)):l===`play`&&(k={x:t,y:n},f.shotSound!==!1&&o.shot(),E.shoot(e))}};return H}var Yd={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`},Xd=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},Zd=new Fs(-1,1,1,-1,0,1),Qd=new class extends kr{constructor(){super(),this.setAttribute(`position`,new _r([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new _r([0,2,0,0,2,0],2))}},$d=class{constructor(e){this._mesh=new Y(Qd,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Zd)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},ef=class extends Xd{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof qo?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Wo.clone(e.uniforms),this.material=new qo({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new $d(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},tf=class extends Xd{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,0xffffffff),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,0xffffffff),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},nf=class extends Xd{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},rf=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new G);this._width=n.width,this._height=n.height,t=new Yt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:v}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ef(Yd),this.copyPass.material.blending=0,this.timer=new Hs}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,0xffffffff),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,0xffffffff)}this.swapBuffers()}tf!==void 0&&(r instanceof tf?n=!0:r instanceof nf&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new G);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},af=class extends Xd{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new J}render(e,t,n){let r=e.autoClear;e.autoClear=!1;let i,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},of={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new J(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`},sf=class e extends Xd{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new G(256,256):new G(e.x,e.y),this.clearColor=new J(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Yt(i,a,{type:v,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new Yt(i,a,{type:v,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new Yt(i,a,{type:v,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=of;this.highPassUniforms=Wo.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new qo({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new G(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new K(1,1,1),new K(1,1,1),new K(1,1,1),new K(1,1,1),new K(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Wo.clone(Yd.uniforms),this.blendMaterial=new qo({uniforms:this.copyUniforms,vertexShader:Yd.vertexShader,fragmentShader:Yd.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new J,this._oldClearAlpha=1,this._basic=new si,this._fsQuad=new $d(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new G(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(r),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new qo({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new G(.5,.5)},direction:{value:new G(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new qo({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};sf.BlurDirectionX=new G(1,0),sf.BlurDirectionY=new G(0,1);var cf={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`},lf=class extends Xd{constructor(){super(),this.isOutputPass=!0,this.uniforms=Wo.clone(cf.uniforms),this.material=new Jo({name:cf.name,uniforms:this.uniforms,vertexShader:cf.vertexShader,fragmentShader:cf.fragmentShader}),this._fsQuad=new $d(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},It.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};function uf(e,t,n){let r=new rf(e);r.addPass(new af(t,n));let i=new sf(new G(256,256),.8,.5,.85);r.addPass(i),r.addPass(new lf);let a=!1;return{renderTarget:r.renderTarget1,setSize(t,n){r.setPixelRatio(e.getPixelRatio()),r.setSize(t,n)},setBloom(t){a=!!t,t?(i.strength=t.strength??.8,i.radius=t.radius??.5,i.threshold=t.threshold??.85,i.highPassUniforms.smoothWidth.value=t.smoothWidth??.01,e.toneMapping=4,e.toneMappingExposure=t.exposure??1):(e.toneMapping=0,e.toneMappingExposure=1)},render(){a?r.render():e.render(t,n)}}}function df({tracks:e,defaultTrack:t,url:n,loopFrames:r,sourceRate:i,volume:a=.35}){let o=e??{default:{url:n,loopFrames:r,sourceRate:i}},s=t&&t in o?t:Object.keys(o)[0],c=null,l=null,u=null,d=null,f=0,p=new Map;function m(e,t){let n=e.getChannelData(0),r=e.numberOfChannels>1?e.getChannelData(1):n,i=0;for(;i<n.length&&Math.abs(n[i])<.001&&Math.abs(r[i])<.001;)i++;let a=i/e.sampleRate;return{start:a,end:Math.min(e.duration,a+t.loopFrames/t.sourceRate)}}function h(){if(u){try{u.stop(),u.disconnect()}catch{}u=null,d=null}}async function g(){let e=o[s];if(!c||!l||!e||u&&d===s)return;h();let t=++f,n=s;p.has(n)||p.set(n,fetch(e.url).then(e=>e.arrayBuffer()).then(e=>c.decodeAudioData(e)));let r;try{r=await p.get(n)}catch(e){p.delete(n),console.warn(`Music failed to load`,e);return}if(t!==f||s!==n||u&&d===n)return;let{start:i,end:a}=m(r,e);u=c.createBufferSource(),u.buffer=r,u.loop=!0,u.loopStart=i,u.loopEnd=a,u.connect(l),u.start(0,i),d=n}return{async start(e,t){e&&t&&(c=e,l||(l=e.createGain(),l.gain.value=a,l.connect(t)),u&&d===s||await g())},async setTrack(e){e in o&&e!==s&&(s=e,c&&l&&await g())},get track(){return s}}}function ff({id:e,title:t,onOpen:n,onClose:r}){let i=document.createElement(`div`);i.className=`menu-backdrop`,i.hidden=!0;let a=document.createElement(`div`);a.className=`menu-panel`,a.id=e,a.setAttribute(`role`,`dialog`),a.setAttribute(`aria-label`,t);let o=document.createElement(`h2`);o.textContent=t;let s=document.createElement(`div`);s.className=`menu-body`;let c=document.createElement(`button`);c.className=`menu-button`,c.textContent=`Done`,a.append(o,s,c),i.append(a),document.body.append(i),i.addEventListener(`pointerdown`,e=>{e.stopPropagation(),e.target===i&&u()}),c.addEventListener(`click`,()=>u());function l(){i.hidden&&(i.hidden=!1,document.body.classList.add(`menu-open`),n?.(),(s.querySelector(`input, button`)??c).focus())}function u(){i.hidden||(i.hidden=!0,document.querySelector(`.menu-backdrop:not([hidden])`)||document.body.classList.remove(`menu-open`),r?.())}return{body:s,open:l,close:u,toggle:()=>i.hidden?l():u(),get isOpen(){return!i.hidden}}}var pf=`snowHoldsBarred.settings.v1`,mf=[[`master`,`Master volume`],[`music`,`Music volume`],[`sfx`,`Sound effects volume`]],hf={master:100,music:100,sfx:100};function gf(e=[]){try{let t=JSON.parse(localStorage.getItem(pf))??{},n={};for(let[e]of mf){let r=Number(t[e]);Number.isFinite(r)&&(n[e]=Math.min(100,Math.max(0,Math.round(r))))}return typeof t.musicTrack==`string`&&e.includes(t.musicTrack)&&(n.musicTrack=t.musicTrack),n}catch{return{}}}function _f(e){try{localStorage.setItem(pf,JSON.stringify(e))}catch{}}var vf=`
  <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">
    <g fill="currentColor">
      <circle cx="12" cy="12" r="7"/>
      ${[0,45,90,135].map(e=>`<rect x="10" y="1.5" width="4" height="21" rx="1" transform="rotate(${e} 12 12)"/>`).join(``)}
    </g>
    <circle cx="12" cy="12" r="3" fill="#1b0f2e"/>
  </svg>`;function yf({startMuted:e,musicTracks:t=[],defaultMusicTrack:n,onChange:r,onPreviewMusic:i,onOpen:a}){let o=t.map(([e])=>e),s=n??o[0]??null,c={...hf,...s?{musicTrack:s}:{},...gf(o)},l={...c};e&&(l.master=0);let u=ff({id:`settings`,title:`Settings`,onOpen:a});if(e){let e=document.createElement(`p`);e.className=`menu-note`,e.textContent=`Started muted (?mute in the address). Raise the master volume to hear the game.`,u.body.append(e)}let d=()=>r({master:l.master/100,music:l.music/100,sfx:l.sfx/100,musicTrack:l.musicTrack});for(let[e,t]of mf){let n=document.createElement(`div`);n.className=`menu-row`;let r=`volume-${e}`;n.innerHTML=`<label for="${r}">${t}</label><input type="range" id="${r}" min="0" max="100" step="1"><output for="${r}"></output>`;let i=n.querySelector(`input`),a=n.querySelector(`output`);i.value=l[e],a.textContent=`${l[e]}%`,i.addEventListener(`input`,()=>{l[e]=Number(i.value),c[e]=l[e],a.textContent=`${l[e]}%`,d(),_f(c)}),u.body.append(n)}if(t.length>0){let e=document.createElement(`div`);e.className=`menu-row menu-choice`;let n=document.createElement(`span`);n.className=`menu-label`,n.id=`setting-music-theme`,n.textContent=`Music theme`;let r=document.createElement(`div`);r.className=`menu-segmented`,r.setAttribute(`role`,`group`),r.setAttribute(`aria-labelledby`,`setting-music-theme`);let a=t.map(([e,t])=>{let n=document.createElement(`button`);return n.type=`button`,n.textContent=t,n.dataset.track=e,n.setAttribute(`aria-pressed`,String(l.musicTrack===e)),n.addEventListener(`click`,()=>{if(l.musicTrack!==e){l.musicTrack=e,c.musicTrack=e;for(let t of a)t.setAttribute(`aria-pressed`,String(t.dataset.track===e));d(),_f(c)}i?.()}),r.append(n),n});e.append(n,r),u.body.append(e)}let f=document.createElement(`button`);return f.id=`settings-button`,f.setAttribute(`aria-label`,`Settings`),f.title=`Settings`,f.innerHTML=vf,f.addEventListener(`pointerdown`,e=>e.stopPropagation()),f.addEventListener(`click`,()=>u.toggle()),document.body.append(f),d(),u}var bf=0,xf=30,Sf=[[`freezeTimer`,`Disable timer`,`The clock stays on screen but never counts down.`]],Cf=`snowHoldsBarred.debug.v1`;function wf(){try{let e=JSON.parse(localStorage.getItem(Cf))??{};return Object.fromEntries(Sf.map(([t])=>[t,e[t]===!0]))}catch{return Object.fromEntries(Sf.map(([e])=>[e,!1]))}}function Tf(e){try{let t=JSON.parse(localStorage.getItem(Cf))??{};localStorage.setItem(Cf,JSON.stringify({...t,...e}))}catch{}}function Ef({enabled:e,minigames:t,rotation:n,onPick:r,onOpen:i,onOptions:a}){if(!e)return{isOpen:!1,open(){},close(){},toggle(){}};let o=ff({id:`debug`,title:`Debug`,onOpen:i}),s=0,c=document.createElement(`div`);c.className=`menu-row debug-difficulty`,c.innerHTML=`<label for="debug-difficulty">Difficulty</label>
    <input type="range" id="debug-difficulty" min="${bf}" max="${xf}" step="1">
    <input type="number" id="debug-difficulty-value" min="0" step="1" aria-label="Difficulty value">`;let l=c.querySelector(`input[type="range"]`),u=c.querySelector(`input[type="number"]`),d=()=>{l.value=Math.min(Math.max(s,bf),xf),u.value=s};l.addEventListener(`input`,()=>{s=Number(l.value),u.value=s}),u.addEventListener(`input`,()=>{let e=Number(u.value);u.value===``||!Number.isFinite(e)||e<0||(s=e,l.value=Math.min(Math.max(e,bf),xf))}),u.addEventListener(`change`,d),u.addEventListener(`keydown`,e=>{e.key===`Enter`&&u.blur()}),d();let f=wf();a?.({...f});let p=Sf.map(([e,t,n])=>{let r=document.createElement(`div`);r.className=`menu-toggle`,r.innerHTML=`<label for="debug-${e}">${t}</label>
      <input type="checkbox" id="debug-${e}" aria-describedby="debug-${e}-note">
      <p class="menu-note" id="debug-${e}-note">${n}</p>`;let i=r.querySelector(`input`);return i.checked=f[e],i.addEventListener(`change`,()=>{f[e]=i.checked,Tf(f),a?.({[e]:i.checked})}),r}),m=[],h={};for(let e of t)for(let t of e.debugControls??[]){let e=t.min??0,n=t.max??100,r=t.step??1,i=t.defaultValue??e;h[t.key]=i;let o=document.createElement(`div`);o.className=`menu-row debug-difficulty`,o.innerHTML=`<label for="debug-ctrl-${t.key}">${t.label}</label>
        <input type="range" id="debug-ctrl-${t.key}" min="${e}" max="${n}" step="${r}">
        <input type="number" id="debug-ctrl-${t.key}-value" min="${e}" max="${n}" step="${r}" aria-label="${t.label}">`;let s=o.querySelector(`input[type="range"]`),c=o.querySelector(`input[type="number"]`),l=()=>{s.value=Math.min(Math.max(i,e),n),c.value=i};s.addEventListener(`input`,()=>{i=Number(s.value),c.value=i,a?.({[t.key]:i})}),c.addEventListener(`input`,()=>{let r=Number(c.value);c.value!==``&&Number.isFinite(r)&&(i=Math.min(Math.max(r,e),n),s.value=i,a?.({[t.key]:i}))}),c.addEventListener(`change`,l),c.addEventListener(`keydown`,e=>{e.key===`Enter`&&c.blur()}),l(),m.push(o)}Object.keys(h).length&&a?.(h);let g=t.filter(e=>!e.debugMap),_=t.filter(e=>e.debugMap),v=document.createElement(`h3`);v.textContent=`Level select`;let y=document.createElement(`div`);y.className=`menu-list`;for(let e of g){let t=document.createElement(`button`);t.innerHTML=`<span>${e.title}</span><small>${e.id}${n.includes(e)?``:` · out of rotation`}</small>`,t.addEventListener(`click`,()=>{o.close(),r(e,{difficulty:s})}),y.append(t)}let b=[];if(_.length){let e=document.createElement(`h3`);e.textContent=`Debug maps`,e.style.marginTop=`18px`;let t=document.createElement(`div`);t.className=`menu-list`;for(let e of _){let n=document.createElement(`button`);n.innerHTML=`<span>${e.title}</span><small>${e.id}</small>`,n.addEventListener(`click`,()=>{o.close(),r(e,{difficulty:s})}),t.append(n)}b.push(e,t)}let x=document.createElement(`p`);return x.className=`menu-note`,x.textContent=`Press D to open or close this menu. Press W to clear or A to fail the current minigame.`,o.body.append(...p,...m,v,c,y,...b,x),o}var Df=new URL(`sleigh-bell-ballistics-CEm_UVaF.mp3`,import.meta.url).href,Of=new URL(`workshop-rampage-Drr2feLf.mp3`,import.meta.url).href,kf=class extends Fn{constructor(){super(),this.name=`RoomEnvironment`,this.position.y=-3.5;let e=new X;e.deleteAttribute(`uv`);let t=new Yo({side:1}),n=new Yo,r=new Ps(0xffffff,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let i=new Y(e,t);i.position.set(-.757,13.219,.717),i.scale.set(31.713,28.305,28.591),this.add(i);let a=new Ai(e,n,6),o=new En;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let s=new Y(e,Af(50));s.position.set(-16.116,14.37,8.208),s.scale.set(.1,2.428,2.739),this.add(s);let c=new Y(e,Af(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let l=new Y(e,Af(17));l.position.set(14.904,12.198,-1.832),l.scale.set(.15,4.265,6.331),this.add(l);let u=new Y(e,Af(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new Y(e,Af(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new Y(e,Af(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Af(e){return new Xo({color:0,emissive:0xffffff,emissiveIntensity:e})}function jf(e,{floorY:t=0,gravity:n=18}={}){let r=[],i=typeof t==`function`?t:()=>t;return{add(t,{vel:i={x:0,y:0,z:0},spin:a={x:0,y:0,z:0},life:o=3,gravity:s=n,drag:c=0,bounce:l=.3,floor:u=!0,shrinkAt:d=.5,onDone:f}={}){return t.parent||e.add(t),r.push({obj:t,vel:new K(i.x,i.y,i.z),spin:new K(a.x,a.y,a.z),life:o,g:s,drag:c,bounce:l,floor:u,shrinkAt:d,onDone:f,baseScale:t.scale.clone()}),t},update(e){for(let t=r.length-1;t>=0;t--){let n=r[t],a=n.obj;n.drag&&n.vel.multiplyScalar(Math.max(0,1-n.drag*e)),n.vel.y-=n.g*e,a.position.addScaledVector(n.vel,e),a.rotation.x+=n.spin.x*e,a.rotation.y+=n.spin.y*e,a.rotation.z+=n.spin.z*e;let o=n.floor?i(a.position.x,a.position.z):-1/0;a.position.y<o&&(a.position.y=o,n.vel.y<0&&(n.vel.y=-n.vel.y*n.bounce),n.vel.x*=.6,n.vel.z*=.6,n.spin.multiplyScalar(.5)),n.life-=e,n.life<n.shrinkAt&&a.scale.copy(n.baseScale).multiplyScalar(Math.max(0,n.life/n.shrinkAt)),n.life<=0&&(a.parent?.remove(a),r.splice(t,1),n.onDone?.(a))}}}}function Mf(e,t,r,{wrap:i=!1,repeat:a}={}){let o=document.createElement(`canvas`);o.width=e,o.height=t,r(o.getContext(`2d`),e,t);let s=new na(o);return s.colorSpace=Ne,s.anisotropy=4,(i||a)&&(s.wrapS=s.wrapT=n),a&&s.repeat.set(...a),s}function Nf({track:e,width:t,height:n,center:r,glass:i}){let a=new q;a.position.copy(r);let o=(t-.045)/2,s=(n-.045)/2,l=e(new Mo(o,s)),u=e(new Yo({color:0xb6d5ff,transparent:!0,opacity:.3,roughness:.12,side:2,depthWrite:!1})),d=e(new Li({color:0xb6c8da,vertexColors:!0,transparent:!0,opacity:.4,depthWrite:!1})),f=e(new Yo({color:0xb6d5ff,emissive:3692410,emissiveIntensity:.25,transparent:!0,opacity:.65,roughness:.1,metalness:.25,side:2,depthWrite:!1})),p=[];for(let r of[-1,1])for(let c of[-1,1]){let u=[];for(let e=0;e<18;e++){let t=e/18*Math.PI*2,n=e%2?$(.48,.61):$(.72,.86);u.push(new G(Math.cos(t)*o/2*n,Math.sin(t)*s/2*n))}let f=new Va;f.moveTo(-o/2,-s/2),f.lineTo(o/2,-s/2),f.lineTo(o/2,s/2),f.lineTo(-o/2,s/2),f.closePath(),f.holes.push(new Ba([...u].reverse()));let m=e(new Po(f)),h=e(new kr().setFromPoints(u.map(e=>new K(e.x,e.y,.003)))),g=u.flatMap(()=>{let e=$(.3,1);return[e,e,e]});h.setAttribute(`color`,new _r(g,3));let _=new qi(h,d);_.raycast=()=>{};let v=u.map((t,n)=>{let r=u[(n+1)%u.length],i=new K((t.x+r.x)/3,(t.y+r.y)/3,0),a=new kr;return a.setAttribute(`position`,new _r([-i.x,-i.y,0,t.x-i.x,t.y-i.y,0,r.x-i.x,r.y-i.y,0],3)),a.computeVertexNormals(),{geometry:e(a),centroid:i}}),y=new Y(l,i);y.position.set(r*(t+.045)/4,c*(n+.045)/4,0);let b={mesh:y,brokenGeo:m,edges:_,shards:v,broken:!1,snowCarry:0};y.userData={kind:`window-pane`,pane:b},a.add(y),p.push(b)}let m=new Uint8Array(1024);for(let e=0;e<16;e++)for(let t=0;t<16;t++){let n=Math.hypot((t+.5)/8-1,(e+.5)/8-1),r=Math.max(0,Math.min(1,(1-n)/.4));m.set([255,255,255,Math.round(r*255)],(e*16+t)*4)}let h=e(new xi(m,16,16));h.magFilter=c,h.minFilter=c,h.needsUpdate=!0;let g=e(new Ji({color:0xe0edff,size:.045,map:h,transparent:!0,opacity:.65,depthWrite:!1})),_=Array.from({length:96},()=>({age:0,life:0,position:new K,velocity:new K,phase:$(0,Math.PI*2)})),v=e(new kr),y=new _r(new Float32Array(_.length*3),3);y.setUsage(ze),v.setAttribute(`position`,y),v.setDrawRange(0,0);let b=new $i(v,g);b.frustumCulled=!1,b.raycast=()=>{},a.add(b);let x=0;return{group:a,panes:p,update(e,t){for(let t of p)if(t.broken)for(t.snowCarry+=e*5;t.snowCarry>=1;){--t.snowCarry;let e=_[x++%_.length];e.age=0,e.life=$(3,4),e.position.copy(t.mesh.position).add(new K($(-o*.14,o*.14),$(-s*.14,s*.14),.03)),e.velocity.set($(-.12,.2),$(-.6,-.35),$(.45,.9))}let n=0;for(let i of _)i.age>=i.life||(i.age+=e,i.velocity.y-=e*.08,i.position.addScaledVector(i.velocity,e),i.position.x+=Math.sin(t*1.5+i.phase)*e*.08,i.position.y+r.y<.03||i.age>=i.life?i.life=0:y.setXYZ(n++,i.position.x,i.position.y,i.position.z));y.needsUpdate=!0,v.setDrawRange(0,n)},breakPane(e,{root:t,fx:n}){if(e.broken)return!1;e.broken=!0,e.mesh.geometry=e.brokenGeo,e.mesh.material=u,e.mesh.add(e.edges),e.mesh.updateWorldMatrix(!0,!1);for(let[r,{geometry:i,centroid:a}]of e.shards.entries()){let o=r%6==0,s=new Y(i,f);o&&s.scale.setScalar(.4),s.position.copy(t.worldToLocal(e.mesh.localToWorld(a.clone()))),s.quaternion.copy(e.mesh.getWorldQuaternion(new Ot)),n.add(s,{vel:{x:a.x*6+$(-.6,.6),y:o?$(.1,.6):$(.4,2),z:o?$(.3,.7):$(-4.5,-2)},spin:Ed(12),gravity:9,drag:.5,bounce:.12,life:$(1.5,2.4)})}return!0},warmup(){let t=new Y(p[0].brokenGeo,u),n=new Y(p[0].shards[0].geometry,f),r=new qi(p[0].edges.geometry,d),i=new $i(e(new kr().setFromPoints([new K])),g);i.raycast=()=>{};for(let e of[t,n,r,i])e.position.set(0,-20,0),a.add(e)}}}var Pf=-4,Ff=-6,If=6,Lf=4,Rf=1,zf={x0:-4.1,x1:-2.5,y0:1.05,y1:2.75},Bf=3.3;function Vf({track:e,bulbMats:t}){let n=new q,r=Hf(e),i=t=>e(new Yo({roughness:.85,...t})),a=(t,n,r={})=>e(new si({color:new J(t).multiplyScalar(n),...r})),o={transparent:!0,blending:2,depthWrite:!1},s={wallpaper:i({map:r.wallpaper}),wainscot:i({map:r.wainscot,roughness:.6}),trim:i({color:0xe9dfca,roughness:.5}),floor:i({map:r.floor,roughness:.55}),ceiling:i({color:3878695}),beam:i({color:3810326}),mantel:i({color:4860440,roughness:.5}),firebox:i({color:2365199,roughness:1,side:1}),stone:i({color:7038048,roughness:.9}),bark:i({color:3875860,roughness:1}),velvet:i({color:2903870,roughness:.9}),velvetLight:i({color:3695953,roughness:.9}),curtain:i({color:2049075,roughness:.9}),brass:i({color:0xc9a24a,metalness:.8,roughness:.35}),shade:i({color:0xf3e2c0,emissive:0xffcf8a,emissiveIntensity:.8,side:2}),pine:i({color:1988145,flatShading:!0}),red:i({color:0xc8102e,roughness:.6}),green:i({color:2062917,roughness:.6}),white:i({color:0xf4f1ea,roughness:.8}),wax:i({color:0xf1e6cf,roughness:.6}),rug:i({map:r.rug}),plaid:i({map:r.plaid}),cookie:i({color:0xc58a4a}),milk:i({color:0xf8f8f2,roughness:.3}),glass:i({color:0x9fb8ff,transparent:!0,opacity:.12,roughness:.05}),night:e(new si({map:r.night})),flameOuter:a(0xff6a1a,3,o),flameInner:a(0xffc457,4,o),ember:a(0xff5a10,1.6),bulb:a(0xfff1d6,5),candleFlame:a(0xffd27a,5)},c=(t,r,i,{rot:a,cast:o=!0,receive:s=!0,parent:c=n}={})=>{let l=new Y(e(t),r);return l.position.set(...i),a&&l.rotation.set(...a),l.castShadow=o,l.receiveShadow=s,c.add(l),l},l=(e,t,n,r,i,a)=>c(new X(e,t,n),r,i,a),u={cast:!1,receive:!1},d=(e,t,n,r,i)=>{let a=new Mo(e,t),o=a.attributes.uv,s=a.attributes.position;for(let a=0;a<o.count;a++)o.setXY(a,(s.getX(a)+e/2+n)/i,(s.getY(a)+t/2+r)/i);return a},f=(e,t,n,r,i,a)=>c(d(t-e,r-n,e,n,a),i,[(e+t)/2,(n+r)/2,Pf],{cast:!1});f(Ff,If,0,Rf,s.wainscot,1),f(Ff,zf.x0,Rf,Lf,s.wallpaper,1.5),f(zf.x1,If,Rf,Lf,s.wallpaper,1.5),f(zf.x0,zf.x1,Rf,zf.y0,s.wallpaper,1.5),f(zf.x0,zf.x1,zf.y1,Lf,s.wallpaper,1.5),l(12,.06,.05,s.trim,[0,Rf,-3.975]),l(12,.14,.04,s.trim,[0,.07,-3.98]),l(12,.12,.08,s.trim,[0,3.94,-3.96]);for(let e of[-1,1]){let t=e<0?Ff:If,n=[0,-e*(Math.PI/2),0];c(d(12,Rf,0,0,1),s.wainscot,[t,Rf/2,2],{rot:n,cast:!1}),c(d(12,3,0,Rf,1.5),s.wallpaper,[t,2.5,2],{rot:n,cast:!1}),l(.05,.06,12,s.trim,[t-e*.025,Rf,2]),l(.04,.14,12,s.trim,[t-e*.02,.07,2]),l(.08,.12,12,s.trim,[t-e*.04,3.94,2])}c(new Mo(12,12),s.floor,[0,0,2],{rot:[-Math.PI/2,0,0],cast:!1}),c(new Mo(12,12),s.ceiling,[0,Lf,2],{rot:[Math.PI/2,0,0],cast:!1});for(let e of[-2.6,.6,3.8])l(12,.22,.28,s.beam,[0,3.89,e],{cast:!1});let p=(zf.x0+zf.x1)/2,m=(zf.y0+zf.y1)/2,h=zf.x1-zf.x0,g=zf.y1-zf.y0;l(.1,g+.2,.3,s.trim,[zf.x0-.05,m,Pf]),l(.1,g+.2,.3,s.trim,[zf.x1+.05,m,Pf]),l(h+.2,.1,.3,s.trim,[p,zf.y1+.05,Pf]),l(h+.36,.07,.36,s.trim,[p,zf.y0-.035,-3.94]),l(.045,g,.05,s.trim,[p,m,-4.02]),l(h,.045,.05,s.trim,[p,m,-4.02]);let _=Nf({track:e,width:h,height:g,center:new K(p,m,-4.05),glass:s.glass});n.add(_.group),c(new Mo(10,7),s.night,[p-.5,2.2,-7.5],u);let v=new Float32Array(660);for(let e=0;e<220;e++)v[e*3]=$(-7,-.5),v[e*3+1]=$(0,4.2),v[e*3+2]=$(-7.2,-4.3);let y=e(new kr);y.setAttribute(`position`,new mr(v,3)),n.add(new $i(y,e(new Ji({color:0xcfe0ff,size:.035}))));let b=zf.y1+.3;c(new Z(.025,.025,h+1.7,8),s.brass,[p,b,-3.8],{rot:[0,0,Math.PI/2]});let x=new Io(.05,10,8);c(x,s.brass,[p-h/2-.85,b,-3.8]),c(x,s.brass,[p+h/2+.85,b,-3.8]);let S=new Z(.075,.09,b-.2,10);for(let e of[-1,1])for(let t=0;t<5;t++){let n=e<0?zf.x0-.12-t*.12:zf.x1+.12+t*.12;c(S,s.curtain,[n,(b+.2)/2,-3.83+t%2*.04])}let C=.5,w=-3.75,T=(t,n,a,o)=>{let s=e(r.brick.clone());return s.repeat.set(t/.8,n/.8),s.needsUpdate=!0,l(t,n,a,i({map:s}),o,{cast:!1})};T(.45,1.5,C,[2.3249999999999997,.75,w]),T(.45,1.5,C,[4.2749999999999995,.75,w]),T(1.5,.5,C,[Bf,1.25,w]),c(new X(1.5,.98,C),s.firebox,[Bf,.51,w],{cast:!1}),l(2.8,.08,.75,s.stone,[Bf,.04,-3.2]);let E={cast:!1};l(2.9,.12,.66,s.mantel,[Bf,1.56,-3.69],E),l(2.55,.08,.56,s.mantel,[Bf,1.47,-3.7199999999999998],E);let D=new Z(.075,.085,.95,10);c(D,s.bark,[Bf,.1,-3.8],{rot:[0,0,Math.PI/2]}),c(D,s.bark,[3.3499999999999996,.1,-3.63],{rot:[0,.15,Math.PI/2]}),c(D,s.bark,[3.25,.24,-3.72],{rot:[0,-.2,Math.PI/2]}),c(new Mo(1.1,.4),s.ember,[Bf,.035,w],{rot:[-Math.PI/2,0,0],...u});let O=[],k=new ca(1,1,10,1,!0);for(let e=0;e<7;e++){let t=e%2==1,n=c(k,t?s.flameInner:s.flameOuter,[2.94+e*.12,.3,w+(t?.12:.04)],u);n.userData.base={sx:t?.07:.11,sy:t?.32:.46,phase:$(0,10),x:n.position.x},O.push(n)}let A=e(new Ps(0xff8a3d,14,14,1.6));A.position.set(Bf,.6,-3.15),A.castShadow=!0,A.shadow.mapSize.set(1024,1024),A.shadow.bias=-.003,A.shadow.camera.near=.1,n.add(A),[-.8,0,.8].forEach((e,t)=>{let r=new q;r.position.set(Bf+e,1.5,-3.36),r.rotation.z=$(-.06,.06),n.add(r);let i=t===1?s.green:s.red;c(new Z(.115,.115,.13,14),s.white,[0,-.06,0],{parent:r,cast:!1}),c(new Z(.095,.1,.42,12),i,[0,-.33,0],{parent:r,cast:!1}),c(new oa(.1,.12,4,10),i,[.07,-.56,0],{rot:[0,0,Math.PI/2],parent:r,cast:!1})});let j=new Io(.075,8,6),M=new Io(.025,6,4);for(let e=0;e<=22;e++){let n=1.9+2.8/22*e,r=.07*Math.abs(Math.sin(e/22*Math.PI*3));c(j,s.pine,[n,1.52-r,-3.37],{cast:!1}),e%2&&c(M,yd(t),[n,1.47-r,-3.31],u)}let N=[];for(let e of[-1.15,1.15]){c(new Z(.04,.04,.28,12),s.wax,[Bf+e,1.76,-3.7],E);let t=c(new Io(1,8,6),s.candleFlame,[Bf+e,1.95,-3.7],u);t.scale.set(.022,.045,.022),N.push(t)}let P=2.55;c(new Ro(.4,.13,8,26),s.pine,[Bf,P,-3.9],E);let F=new Io(.035,8,6);for(let e=0;e<14;e++){let n=e/14*Math.PI*2+$(-.15,.15),r=.4+$(-.06,.06),i=e%2?s.red:yd(t);c(e%2?F:M,i,[Bf+Math.cos(n)*r,P+Math.sin(n)*r,-3.76],u)}let I=new Ro(.08,.025,6,14);c(I,s.red,[3.21,2.15,-3.75],{rot:[0,0,.6],cast:!1}),c(I,s.red,[3.3899999999999997,2.15,-3.75],{rot:[0,0,-.6],cast:!1}),c(new Io(.04,8,6),s.red,[Bf,2.15,-3.73],E),l(.05,.22,.01,s.red,[3.25,2.03,-3.75],{rot:[0,0,.25],cast:!1}),l(.05,.22,.01,s.red,[3.3499999999999996,2.03,-3.75],{rot:[0,0,-.25],cast:!1}),c(new Z(.15,.13,.02,20),s.white,[4.1,.09,-3.15]);for(let e=0;e<3;e++)c(new Z(.05,.05,.015,14),s.cookie,[4.07+e*.03,.105+e*.016,-3.15+(e-1)*.02]);c(new Z(.04,.035,.15,14),s.milk,[4.35,.155,-3.18]);let L=new q;L.position.set(-3.4,0,-1.3),L.rotation.y=.65,n.add(L);let R=(e,t,n,r,i,a)=>l(e,t,n,r,i,{parent:L,rot:a});R(1,.36,.9,s.velvet,[0,.24,0]),R(.8,.14,.72,s.velvetLight,[0,.49,.06]),R(1,.95,.22,s.velvet,[0,.82,-.34]),R(.17,.32,.86,s.velvet,[-.47,.58,.02]),R(.17,.32,.86,s.velvet,[.47,.58,.02]),R(.72,.6,.03,s.plaid,[.06,.92,-.215],[-.06,0,.1]);for(let[e,t]of[[-.42,-.38],[.42,-.38],[-.42,.38],[.42,.38]])c(new Z(.03,.025,.07,8),s.mantel,[e,.035,t],{parent:L});let ee=-4.7,te=-3.1;c(new Z(.18,.2,.04,20),s.brass,[ee,.02,te]),c(new Z(.02,.02,1.55,8),s.brass,[ee,.8,te]),c(new Z(.2,.32,.36,24,1,!0),s.shade,[ee,1.62,te],{cast:!1}),c(new Io(.06,10,8),s.bulb,[ee,1.56,te],u);let ne=e(new Ps(0xffc68a,4,9,1.5));ne.position.set(ee,1.5,te),n.add(ne);let z=new Io(.035,8,6);for(let e=-5.8;e<5.9;e+=.28){let n=3.76-.16*Math.abs(Math.sin((e-Ff)/1.5*Math.PI));c(z,yd(t),[e,n,-3.9],u)}c(new sa(2.4,48),s.rug,[0,.006,-1.5],{rot:[-Math.PI/2,0,0],cast:!1}),c(new Z(.95,1,.03,32),s.white,[0,.02,-2],{cast:!1}),c(new Ro(.98,.03,6,40),s.red,[0,.03,-2],{rot:[Math.PI/2,0,0],cast:!1}),n.add(new bs(6969984,2759184,.6));let B=e(new Ls(8363263,.35));return B.position.set(-5,4,-8),n.add(B),{group:n,breakPane:_.breakPane,warmup:_.warmup,update(e,t){_.update(e,t);let n=.8+.1*Math.sin(t*11.3)+.06*Math.sin(t*23.1+1.7)+.05*Math.sin(t*37.7+.4)+$(-.04,.04);A.intensity=14*n,A.position.x=Bf+Math.sin(t*7.3)*.05,O.forEach((e,n)=>{let r=e.userData.base,i=.75+.25*Math.sin(t*(9+n*1.3)+r.phase)+.1*Math.sin(t*23+n);e.scale.set(r.sx*(.9+.15*Math.sin(t*13+n)),r.sy*i,r.sx),e.position.y=.13+r.sy*i/2,e.position.x=r.x+Math.sin(t*6+r.phase)*.02}),N.forEach((e,n)=>{e.scale.y=.045*(.85+.15*Math.sin(t*17+n*2))});for(let n=0;n<220;n++){let r=n*3+1;v[r]-=e*.7,v[n*3]+=Math.sin(t+n)*e*.15,v[r]<0&&(v[r]=4.2)}y.attributes.position.needsUpdate=!0}}}function Hf(e){let t=(t,n,r,i)=>e(Mf(t,n,r,i));return{wallpaper:t(256,256,(e,t,n)=>{e.fillStyle=`#6b1a24`,e.fillRect(0,0,t,n),e.fillStyle=`#5a141d`,e.fillRect(0,0,t*.18,n),e.fillRect(t*.5,0,t*.18,n),e.fillStyle=`rgba(212,162,76,0.55)`,e.fillRect(t*.18,0,2,n),e.fillRect(t*.68,0,2,n),e.fillStyle=`#c9974a`;let r=(t,n,r)=>{e.beginPath(),e.moveTo(t,n-r),e.lineTo(t+r*.6,n),e.lineTo(t,n+r),e.lineTo(t-r*.6,n),e.closePath(),e.fill()};r(t*.34,n*.25,9),r(t*.84,n*.75,9)},{wrap:!0}),wainscot:t(256,256,(e,t,n)=>{e.fillStyle=`#3d2416`,e.fillRect(0,0,t,n),e.fillStyle=`#4b2d1b`,e.fillRect(24,34,t-48,n-68),e.strokeStyle=`#2a170d`,e.lineWidth=6,e.strokeRect(24,34,t-48,n-68),e.strokeStyle=`rgba(255,220,170,0.12)`,e.lineWidth=2,e.strokeRect(30,40,t-60,n-80)},{wrap:!0}),floor:t(512,512,(e,t,n)=>{let r=n/12;for(let n=0;n<12;n++){let i=-$(0,200);for(;i<t;){let t=$(160,300);e.fillStyle=`hsl(24, ${$(38,50)}%, ${$(22,31)}%)`,e.fillRect(i,n*r,t,r),e.strokeStyle=`rgba(0,0,0,0.12)`,e.lineWidth=1;for(let a=0;a<3;a++){let a=n*r+$(4,r-4);e.beginPath(),e.moveTo(i,a),e.lineTo(i+t,a+$(-3,3)),e.stroke()}e.fillStyle=`#1c0f08`,e.fillRect(i,n*r,2,r),i+=t}e.fillStyle=`#1c0f08`,e.fillRect(0,n*r,t,2)}},{repeat:[4,4]}),brick:t(256,256,(e,t,n)=>{e.fillStyle=`#4e3f37`,e.fillRect(0,0,t,n);let r=n/8,i=t/4;for(let t=0;t<8;t++)for(let n=-1;n<5;n++){let a=n*i+t%2*(i/2);e.fillStyle=`hsl(${$(6,18)}, ${$(40,55)}%, ${$(26,36)}%)`,e.fillRect(a+3,t*r+3,i-6,r-6)}},{wrap:!0}),rug:t(512,512,(e,t,n)=>{let r=t/2,i=n/2,a=(t,n)=>{e.fillStyle=n,e.beginPath(),e.arc(r,i,t,0,Math.PI*2),e.fill()};a(256,`#d4a24c`),a(244,`#7a1622`),a(200,`#d4a24c`),a(194,`#1f4d35`),a(150,`#7a1622`),a(60,`#d4a24c`),a(52,`#1f4d35`),e.fillStyle=`#d4a24c`;for(let t=0;t<24;t++){let n=t/24*Math.PI*2;e.beginPath(),e.arc(r+Math.cos(n)*222,i+Math.sin(n)*222,7,0,Math.PI*2),e.fill()}}),plaid:t(128,128,(e,t,n)=>{e.fillStyle=`#9e1b2a`,e.fillRect(0,0,t,n),e.fillStyle=`rgba(20,70,45,0.75)`,e.fillRect(0,40,t,30),e.fillRect(40,0,30,n),e.fillStyle=`rgba(240,200,90,0.8)`,e.fillRect(0,100,t,3),e.fillRect(100,0,3,n)},{repeat:[2,2]}),night:t(512,384,(e,t,n)=>{let r=e.createLinearGradient(0,0,0,n);r.addColorStop(0,`#060b22`),r.addColorStop(.65,`#1b2d5a`),e.fillStyle=r,e.fillRect(0,0,t,n);for(let r=0;r<120;r++)e.fillStyle=`rgba(255,255,255,${$(.3,.9)})`,e.fillRect($(0,t),$(0,n*.6),$(1,2.5),$(1,2.5));e.fillStyle=`rgba(255,250,225,0.15)`,e.beginPath(),e.arc(t*.3,n*.25,40,0,Math.PI*2),e.fill(),e.fillStyle=`#fbf6df`,e.beginPath(),e.arc(t*.3,n*.25,22,0,Math.PI*2),e.fill(),e.fillStyle=`#9fb0d6`,e.beginPath(),e.moveTo(0,n*.7),e.quadraticCurveTo(t*.3,n*.6,t*.6,n*.68),e.quadraticCurveTo(t*.85,n*.74,t,n*.66),e.lineTo(t,n),e.lineTo(0,n),e.fill(),e.fillStyle=`#0d1630`;for(let r=0;r<14;r++){let r=$(0,t),i=n*$(.68,.74),a=$(14,28);e.beginPath(),e.moveTo(r,i-a*2.2),e.lineTo(r+a*.7,i),e.lineTo(r-a*.7,i),e.fill()}e.fillStyle=`#2a2236`,e.fillRect(t*.55,n*.58,60,40),e.beginPath(),e.moveTo(t*.55-8,n*.58),e.lineTo(t*.55+30,n*.58-26),e.lineTo(t*.55+68,n*.58),e.fill(),e.fillStyle=`#ffd27a`,e.fillRect(t*.55+10,n*.58+12,12,10),e.fillRect(t*.55+38,n*.58+12,12,10)})}}function Uf(e){return e(Mf(64,64,(e,t,n)=>{let r=e.createRadialGradient(t/2,n/2,0,t/2,n/2,t/2);r.addColorStop(0,`rgba(255,255,255,1)`),r.addColorStop(.45,`rgba(255,255,255,0.65)`),r.addColorStop(1,`rgba(255,255,255,0)`),e.fillStyle=r,e.fillRect(0,0,t,n)}))}function Wf(e,t,{max:n=160}={}){let r=Uf(t),i=[];for(let a=0;a<n;a++){let n=new ei(t(new Br({map:r,transparent:!0,depthWrite:!1})));n.visible=!1,e.add(n),i.push({sprite:n,vel:new K,age:0,life:1,size0:1,size1:1,drag:0,gravity:0,alpha:1})}let a=0;return{texture:r,emit(e,{vel:t,size:r=.5,grow:o=2,life:s=.8,color:c=0xf4f8ff,opacity:l=.9,drag:u=2,gravity:d=0}={}){let f=i[a++%n];f.sprite.visible=!0,f.sprite.position.copy(e),f.vel.set(t?.x??0,t?.y??0,t?.z??0),Object.assign(f,{age:0,life:s,size0:r,size1:r*o,drag:u,gravity:d,alpha:l}),f.sprite.material.color.set(c),f.sprite.material.rotation=$(0,Math.PI*2),f.sprite.scale.setScalar(r),f.sprite.material.opacity=l},update(e){for(let t of i){if(!t.sprite.visible)continue;if(t.age+=e,t.age>=t.life){t.sprite.visible=!1;continue}t.vel.multiplyScalar(Math.max(0,1-t.drag*e)),t.vel.y-=t.gravity*e,t.sprite.position.addScaledVector(t.vel,e);let n=t.age/t.life;t.sprite.scale.setScalar(t.size0+(t.size1-t.size0)*n),t.sprite.material.opacity=t.alpha*(1-n)**1.5}}}}function Gf({position:e,radius:t,giftReach:n,decorations:r,gifts:i,onDecoration:a,onGift:o}){let s=r.filter(n=>n.alive&&n.body.getWorldPosition(new K).distanceTo(e)<=t),c=i.filter(r=>{let i=new K(0,r.size[1]/2,0).applyMatrix4(r.group.matrixWorld);return r.alive&&i.distanceTo(e)<=t+n}),l=0;for(let e of s)e.alive&&a(e,l++>=2);for(let e of c)e.alive&&o(e)}function Kf(e){let t=e(new Yo({map:e(Mf(128,128,(e,t,n)=>{e.fillStyle=`#8d9946`,e.fillRect(0,0,t,n),e.strokeStyle=`#424b24`,e.lineWidth=2,e.beginPath();for(let r=0;r<=t;r+=t/8)e.moveTo(r,0),e.lineTo(r,n);for(let r=n/5;r<n;r+=n/5)e.moveTo(0,r),e.lineTo(t,r);e.stroke()})),emissive:6647852,emissiveIntensity:.2,roughness:.75})),n=e(new Yo({color:0xc4c7bd,metalness:.55,roughness:.35})),r=[];for(let e=0;e<=18;e++){let t=e/18*Math.PI;r.push(new G(.105*Math.sin(t)*(1+.12*Math.cos(t)),-.1365*Math.cos(t)))}let i=e(new Ao(r,20)),a=e(new Z(.027,.035,.035,8)),o=e(new X(.018,.14,.02)),s=e(new Ro(.026,.006,6,16));return()=>{let e=new Y(i,t),r=new q;r.position.y=.145,r.add(new Y(a,n));let c=new Y(o,n);c.position.set(.06,-.04,.02),c.rotation.z=.4;let l=new Y(s,n);return l.position.set(-.045,.02,.02),r.add(c,l),e.traverse(e=>{e.isMesh&&(e.castShadow=!0)}),{body:e,topper:r,shardMat:t,color:0xffbd54}}}function qf(e,t){let n=Uf(t),r=Array.from({length:72},()=>{let r=new ei(t(new Br({map:n,color:6645355,depthWrite:!1,transparent:!0})));return r.visible=!1,e.add(r),{sprite:r,age:1,size:1,vel:new K}}),i=0;return{emit(e){for(let t=0;t<24;t++){let t=r[i++%r.length];t.age=0,t.size=$(1.2,1.65),t.sprite.position.copy(e).add(new K($(-.65,.65),$(-.45,.5),$(.35,.65))),t.vel.set($(-.45,.45),$(.25,.6),.1),t.sprite.scale.setScalar(t.size),t.sprite.material.opacity=.8,t.sprite.material.rotation=$(0,Math.PI*2),t.sprite.visible=!0}},update(e){for(let t of r)t.sprite.visible&&(t.age+=e,t.age>=1?t.sprite.visible=!1:(t.sprite.position.addScaledVector(t.vel,e),t.sprite.scale.setScalar(t.size*(1+t.age*.9)),t.sprite.material.opacity=.8*Math.min(1,(1-t.age)/.45)))},warmup(){let e=r[0];e.sprite.position.set(0,-20,0),e.sprite.visible=!0}}}var Jf=[{r:1.45,h:1.2},{r:1.2,h:1.05},{r:.95,h:.95},{r:.72,h:.8},{r:.45,h:.65}],Yf=.58,Xf=.55,Zf=3,Qf=[0xd7263d,2777051,0xc9ced8,9322421],$f=[`#ff9cc8`,`#8fd0ff`,`#ffe066`,`#8ef0b5`],ep=.12,tp=4;function np({track:e,position:t,bulbMats:n,envMap:r,params:i,camera:a}){let o=new q;o.position.copy(t);let s=t=>e(new Yo(t)),c={needles:s({color:3115599,roughness:.85,flatShading:!0}),bucket:s({color:0xb3202f,roughness:.5}),gold:s({color:0xe0b24a,metalness:.9,roughness:.3,envMap:r,envMapIntensity:.4}),bark:s({color:5913122,roughness:1}),star:s({color:0xffd76a,emissive:0xffc93c,emissiveIntensity:3,metalness:.3,roughness:.4}),tinsel:s({color:0xb9bdc8,metalness:.9,roughness:.35,envMap:r,envMapIntensity:.25}),pumpkin:s({map:e(Mf(256,128,cp)),emissiveMap:e(Mf(256,128,lp)),emissive:0xffb040,emissiveIntensity:2.5,roughness:.6}),pumpkinFlesh:s({color:0xe8731c,roughness:.6}),stem:s({color:5991210,roughness:.9})},l=new Map(Qf.map(e=>[e,s({color:e,metalness:.45,roughness:.2,envMap:r,envMapIntensity:.35})])),u=$f.map(t=>{let n=e(Mf(128,128,(e,n,r)=>up(e,n,r,t)));return{color:new J(t),mat:s({map:n,emissiveMap:n,emissive:0xffffff,emissiveIntensity:.35,roughness:.5}),shell:s({color:t,emissive:t,emissiveIntensity:.3,roughness:.5})}}),d={ball:e(new Io(1,20,14)),cap:e(new Z(1,1,1,10)),band:e(new Ro(1,.07,6,28)),bulb:e(new Io(.032,8,6)),pumpkin:e(ip()),stem:e(new Z(.012,.02,.06,6)),leaf:e(new Io(1,6,4)),egg:e(ap()),bow:e(new Ro(.025,.008,5,12))},f=(e,t,n=!0)=>{let r=new Y(e,t);return r.castShadow=n,r.receiveShadow=!0,r},p=f(e(new Z(.38,.3,.4,24)),c.bucket);p.position.y=.2;let m=f(e(new Ro(.38,.03,6,24)),c.gold);m.rotation.x=Math.PI/2,m.position.y=.4;let h=f(e(new Z(.09,.11,.3,10)),c.bark);h.position.y=.5,o.add(p,m,h);let g=[],_=new q;_.position.y=Xf,o.add(_),Jf.forEach(({r:t,h:r},i)=>{let a=new q;i>0&&(a.position.y=Yf),_.add(a);let o=f(e(rp(t,r,i)),c.needles);o.position.y=r/2,a.add(o);let s=f(e(new Ro(t*.68+.05,.016,5,56)),c.tinsel,!1);s.position.y=r*.32,s.rotation.set(Math.PI/2+$(-.1,.1),0,$(-.08,.08)),a.add(s);let l=Math.round(t*9);for(let e=0;e<l;e++){let e=$(.08,.8)*r,i=$(0,Math.PI*2),o=t*(1-e/r)*1.08+.01,s=f(d.bulb,yd(n),!1);s.position.set(Math.sin(i)*o,e,Math.cos(i)*o),a.add(s)}g.push({group:a,r:t,h:r,cone:o}),_=a});let v=g[g.length-1],y=e(new Eo(op(.2,.085,5),{depth:.05,bevelEnabled:!0,bevelThickness:.02,bevelSize:.015,bevelSegments:1}));y.center();let b=f(y,c.star,!1);b.position.y=v.h+.14,v.group.add(b);let x=[];g.forEach((e,t)=>{let n=t<g.length-1?.37999999999999995:e.h*.45,r=i.slotsPerTier[t];for(let t=0;t<r;t++){let i=(t%2?n-.025:.055)+$(-.015,.015),a=-1.1+t/(r-1)*2.2+$(-.025,.025),o=e.r*(1-i/e.h)*1.06+.11,s=new K(Math.sin(a)*o,i,Math.cos(a)*o);x.push({tierGroup:e.group,pos:s,phi:a})}});let S=Kf(e),C=bd(x).map((e,t)=>k(t<i.initialTargets?t%2?`egg`:`pumpkin`:t<i.initialTargets+Zf?`grenade`:`ornament`,e)),w=Array.from({length:i.targetCap-i.initialTargets},(e,t)=>{let n=k((t+i.initialTargets)%2?`egg`:`pumpkin`,x[0]);return n.alive=!1,n.pivot.removeFromParent(),C.push(n),n}),T=[],E=[];function D(e){E.push(e.slot);let t=O();for(E.push(t);E.length>8;)E.shift();return t}function O(){o.updateWorldMatrix(!0,!0),a.updateWorldMatrix(!0,!1);let e=e=>{let t=e.tierGroup.localToWorld(e.pos.clone()).applyMatrix4(a.matrixWorldInverse),n=-t.z,r=6.6/n;return{point:new G(t.x*r,t.y*r),radius:.18*r,depth:n}},t=C.filter(e=>e.alive).concat(T.map(e=>e.item)).map(t=>e(t.slot)),n=E.map(t=>e(t).point),r=()=>{let e=yd(g),t=$(.045,e===g[g.length-1]?e.h*.42:.37999999999999995),n=$(-1.1,1.1),r=e.r*(1-t/e.h)*1.06+.14;return{tierGroup:e.group,pos:new K(Math.sin(n)*r,t,Math.cos(n)*r),phi:n}},i,s,c=-1/0,l;for(let a=0;a<100&&!l;a++){let a=r(),o=e(a),u=Math.min(...n.map(e=>o.point.distanceTo(e)));u<.7?u>c&&([s,c]=[a,u]):(i??=a,Math.min(...t.map(e=>o.point.distanceTo(e.point)-o.radius-e.radius))>=.04&&(l=a))}l??=i??s;let u=e(l),d=t.filter(e=>u.point.distanceTo(e.point)<u.radius+e.radius+.04);if(d.length){let e=Math.min(u.depth,...d.map(e=>e.depth-.38)),t=l.tierGroup.localToWorld(l.pos.clone()).applyMatrix4(a.matrixWorldInverse);return t.multiplyScalar(e/u.depth).applyMatrix4(a.matrixWorld),{...l,pos:l.tierGroup.worldToLocal(t)}}return l}function k(e,{tierGroup:t,pos:n,phi:r}){let i=new q;i.position.set(n.x,n.y+ep,n.z);let a=new q;a.position.y=-.12,a.rotation.y=r,i.add(a);let o=new q;a.add(o);let s,p,m;if(e===`ornament`){m=yd(Qf),p=l.get(m);let e=$(.1,.13);if(s=f(d.ball,p),s.scale.setScalar(e),Math.random()<.45){let t=f(d.band,yd([c.gold,c.tinsel]),!1);t.scale.setScalar(e),t.rotation.x=Math.PI/2,a.add(t)}let t=f(d.cap,c.gold);t.scale.set(e*.32,.04,e*.32),o.add(t),o.position.y=+e+.012}else if(e===`pumpkin`){m=0xff8a1a,p=c.pumpkinFlesh;let e=$(.13,.15);s=f(d.pumpkin,c.pumpkin),s.scale.set(e,e*.82,e),o.add(f(d.stem,c.stem));let t=f(d.leaf,c.stem,!1);t.scale.set(.035,.008,.02),t.position.set(.03,-.015,0),t.rotation.z=-.4,o.add(t),o.position.y=e*.82+.02}else if(e===`grenade`){let e=S();s=e.body,p=e.shardMat,m=e.color,o.position.copy(e.topper.position),o.add(...e.topper.children.slice())}else{let e=yd(u);m=e.color,p=e.shell;let t=$(.1,.11);s=f(d.egg,e.mat),s.scale.setScalar(t),s.rotation.y=$(0,Math.PI*2);let n=f(d.bow,c.gold,!1);o.add(n),o.position.y=t*1.3+.02}a.add(s);let h={kind:e,target:e===`pumpkin`||e===`egg`,pivot:i,body:s,topper:o,shardMat:p,color:m,alive:!0,slot:{tierGroup:t,pos:n,phi:r},dropTime:null};return Object.assign(h,{ax:0,az:0,vx:0,vz:0}),i.traverse(e=>{e.userData.kind=`decoration`,e.userData.item=h}),t.add(i),h}o.traverse(e=>{e.userData.kind||(e.userData.kind=`foliage`)});let A=0,j=0,M=0,N=0,P=0,F=0,I=0,L=!1,R=0,ee=c.needles.color.clone(),te=new J(8030778),ne=Math.random()<.5?-1:1,z=!1,B=0,V=0;return{group:o,decorations:C,replenish(e){let t=w.shift();t&&(t.slot=D(e),t.pivot.position.copy(t.slot.pos),t.pivot.position.y+=ep,t.body.parent.rotation.y=t.slot.phi,T.push({item:t,delay:i.refillDelay}))},get wiltAmount(){return Cd(R)},wilt(){L=!0},get danceAmount(){return B},celebrate(){z=!0},impulse(e,t){t*=i.swayScale,j+=e*t,N-=t*.25,P=Math.max(P,Math.min(1.2,P+t*.35))},blast(e,t){I=.45,t*=i.swayScale,j+=e*t,N-=t*.35,P=Math.min(3.2,P+2.6);for(let t of C)t.alive&&(t.vz+=$(-7,7)-e*3,t.vx+=$(-7,7))},update(e,n=!1){if(F+=e,n)for(let t=T.length-1;t>=0;t--){let n=T[t];if(n.delay-=e,n.delay>0)continue;let{item:r}=n;r.dropTime=0,r.alive=!0,r.dropHeight=4.6-(Xf+g.findIndex(e=>e.group===r.slot.tierGroup)*Yf+r.slot.pos.y),r.pivot.position.y+=r.dropHeight,r.pivot.position.z+=.6,r.slot.tierGroup.add(r.pivot),T.splice(t,1)}let r=0;if(z){B=Math.min(1,B+e*2.5),V+=e;let t=V*1.6*Math.PI*2,n=Math.sin(t)*.32*B;j+=(n-A)*60*e,r=Math.abs(Math.sin(t))*B}I*=Math.exp(-1.2*e);let a=i.maxBend+I;j+=(-38*A-i.bendDamping*j)*e,A=xd(A+j*e,-a,a),N+=(-38*M-i.bendDamping*N)*e,M=xd(M+N*e,-a,a),P*=Math.exp(-(P>1.2?2.5:4)*e),L&&(R=Math.min(1,R+e/1.6));let s=Cd(R),l=g.length;g.forEach((e,t)=>{if(e.group.rotation.z=A/l+Math.sin(F*43+t*1.9)*P*.025+ne*s*.11,e.group.rotation.x=M/l+Math.sin(F*37+t*2.3)*P*.02+s*.03,z){let t=1+.06*r-.03*B;e.cone.scale.set(1+.03*(1-r)*B,t,1+.03*(1-r)*B),e.cone.position.y=e.h/2*t}else if(s>0){let t=1-.14*s;e.cone.scale.set(1-.06*s,t,1-.06*s),e.cone.position.y=e.h/2*t}}),s>0&&(c.needles.color.copy(ee).lerp(te,.7*s),c.star.emissiveIntensity=3-2.4*s);for(let t of C)if(t.alive){if(t.dropTime!==null){t.dropTime=Math.min(i.dropDuration,t.dropTime+e);let n=t.dropTime/i.dropDuration,r=1-n*n;t.pivot.position.y=t.slot.pos.y+ep+t.dropHeight*r,t.pivot.position.z=t.slot.pos.z+.6*r,n>=1&&(t.dropTime=null,t.vx+=1.5)}t.vz+=(-90*(t.az+j*.12)-tp*t.vz)*e,t.az+=t.vz*e,t.vx+=(-90*(t.ax-N*.12)-tp*t.vx)*e,t.ax+=t.vx*e,t.pivot.rotation.set(t.ax,0,t.az)}o.position.y=t.y+r*.06,z&&(c.star.emissiveIntensity=3+3*B+1.5*r),b.rotation.y=z?b.rotation.y+e*7*B:Math.sin(F*1.2)*.25*(1-s),b.rotation.z=ne*s*.8,b.position.y=v.h+.14-s*.06}}}function rp(e,t,n){let r=new ca(e,t,18,4),i=r.attributes.position,a=new K;for(let e=0;e<i.count;e++){a.fromBufferAttribute(i,e);let r=Math.atan2(a.x,a.z),o=a.y/t,s=1+.07*Math.sin(r*5+o*6+n)+.04*Math.sin(r*9-o*9+n*2);i.setXYZ(e,a.x*s,a.y,a.z*s)}return r.computeVertexNormals(),r}function ip(){let e=new Io(1,32,16),t=e.attributes.position,n=new K;for(let e=0;e<t.count;e++){n.fromBufferAttribute(t,e);let r=1+.07*Math.cos(Math.atan2(n.x,n.z)*8);t.setXYZ(e,n.x*r,n.y,n.z*r)}return e.computeVertexNormals(),e}function ap(){let e=[];for(let t=0;t<=18;t++){let n=t/18*Math.PI;e.push(new G(Math.sin(n)*(1+.12*Math.cos(n)),-Math.cos(n)*1.3))}return new Ao(e,20)}function op(e,t,n){let r=new Va;for(let i=0;i<n*2;i++){let a=i%2?t:e,o=i/(n*2)*Math.PI*2+Math.PI/2,s=Math.cos(o)*a,c=Math.sin(o)*a;i===0?r.moveTo(s,c):r.lineTo(s,c)}return r.closePath(),r}function sp(e,t,n){let r=t*.25,i=n*.5,a=(t,n,r)=>{e.beginPath(),e.moveTo(t,n-r),e.lineTo(t+r,n+r*.7),e.lineTo(t-r,n+r*.7),e.closePath(),e.fill()};a(r-15,i-14,9),a(r+15,i-14,9),a(r,i-1,5),e.beginPath(),e.moveTo(r-26,i+10),[r-17,r-8,r+1,r+10,r+19].forEach((t,n)=>e.lineTo(t,i+(n%2?10:18))),e.lineTo(r+26,i+10),e.quadraticCurveTo(r,i+40,r-26,i+10),e.fill()}function cp(e,t,n){e.fillStyle=`#e8731c`,e.fillRect(0,0,t,n),e.strokeStyle=`rgba(120,40,0,0.35)`,e.lineWidth=4;for(let r=0;r<8;r++){let i=(r+.5)/8*t;e.beginPath(),e.moveTo(i,0),e.lineTo(i,n),e.stroke()}e.fillStyle=`#3a1500`,sp(e,t,n)}function lp(e,t,n){e.fillStyle=`#000000`,e.fillRect(0,0,t,n),e.fillStyle=`#ffffff`,sp(e,t,n)}function up(e,t,n,r){e.fillStyle=r,e.fillRect(0,0,t,n),e.strokeStyle=`#ffffff`,e.lineWidth=5,e.beginPath();for(let r=0;r<=t;r+=16)e.lineTo(r,n*.45+(r%32?9:-9));e.stroke(),e.fillStyle=`rgba(255,255,255,0.9)`;for(let r=8;r<t;r+=21)e.beginPath(),e.arc(r,n*.25,4,0,Math.PI*2),e.fill(),e.beginPath(),e.arc(r+10,n*.68,4,0,Math.PI*2),e.fill();e.fillStyle=`rgba(0,0,0,0.12)`,e.fillRect(0,n*.82,t,6)}var dp=[[-1.15,.55,[.55,.38,.45]],[-.55,.95,[.4,.3,.4]],[.15,1.05,[.62,.26,.4]],[.85,.75,[.38,.5,.38]],[1.35,.15,[.5,.34,.5]],[-1.5,-.2,[.42,.45,.42]]],fp=[0xd7263d,0xf2b134,2781147,2071893,0xffffff];function pp({track:e,treePos:t}){let n=gp(e),r=e(new Ro(.06,.018,6,14)),i=e(new Io(.03,8,6));return dp.map(([e,r,i],o)=>{let s=a(n[o%n.length],i);return s.group.position.set(t.x+e,0,t.z+r),s});function a({paper:t,ribbon:n},[a,o,s]){let c=new q,l=new q,u=new q;c.add(l,u);let d=(t,n,r,i,a,o)=>{let s=new Y(e(n),r);return s.position.set(i,a,o),s.castShadow=!0,s.receiveShadow=!0,t.add(s),s},f=o-.06;d(l,new X(a,f,s),t,0,f/2,0),d(l,new X(a+.012,f,.07),n,0,f/2,0),d(l,new X(.07,f,s+.012),n,0,f/2,0),u.position.y=f,d(u,new X(a+.03,.07,s+.03),t,0,.035,0),d(u,new X(a+.042,.075,.07),n,0,.035,0),d(u,new X(.07,.075,s+.042),n,0,.035,0),d(u,r,n,-.06,.1,0).rotation.z=.6,d(u,r,n,.06,.1,0).rotation.z=-.6,d(u,i,n,0,.085,0),c.rotation.y=$(-.5,.5);let p={group:c,lid:u,paper:t,size:[a,f,s],alive:!0};return c.traverse(e=>{e.userData.kind=`gift`,e.userData.gift=p}),p}}function mp(e,{root:t,fx:n,track:r,confetti:i}){e.alive=!1;let{group:a,lid:o,paper:s}=e,[c,l,u]=e.size;a.updateMatrixWorld();let d=new K(0,l/2,0).applyMatrix4(a.matrixWorld);t.attach(o),n.add(o,{vel:{x:$(-1.5,1.5),y:$(7,9.5),z:$(.5,2)},spin:{x:$(-6,6),y:$(-10,10),z:$(-6,6)},life:1/0,bounce:.35});let f=.025,p=[[[c,l,f],[0,l/2,u/2],[0,0,1]],[[c,l,f],[0,l/2,-u/2],[0,0,-1]],[[f,l,u],[c/2,l/2,0],[1,0,0]],[[f,l,u],[-c/2,l/2,0],[-1,0,0]]];for(let[e,t,i]of p){let o=new Y(r(new X(...e)),s);o.position.set(...t).applyMatrix4(a.matrixWorld),o.quaternion.copy(a.quaternion),o.castShadow=!0;let c=new K(...i).applyQuaternion(a.quaternion).multiplyScalar($(2.5,4.5));n.add(o,{vel:{x:c.x,y:$(2.5,4),z:c.z},spin:Ed(9),life:1/0,bounce:.3})}let m=new Y(r(new X(c,f,u)),s);m.position.set(a.position.x,f/2,a.position.z),m.quaternion.copy(a.quaternion),m.receiveShadow=!0,t.add(m),t.remove(a);for(let e=0;e<40;e++){let t=new Y(i.geo,i.mats[e%i.mats.length]);t.position.copy(d);let r=new K().randomDirection().multiplyScalar($(1.5,4));n.add(t,{vel:{x:r.x,y:Math.abs(r.y)+3,z:r.z},spin:Ed(14),gravity:3.5,drag:1.8,life:$(3,5),bounce:0,shrinkAt:.6})}return d}function hp(e){return{geo:e(new Mo(.045,.07)),mats:fp.map(t=>e(new Yo({color:t,roughness:.5,side:2})))}}function gp(e){let t=t=>e(new Yo({map:e(Mf(128,128,t)),roughness:.6})),n=t=>e(new Yo({color:t,metalness:.3,roughness:.4})),r=(e,t,n,r,i,a)=>{e.fillStyle=r;for(let r=a/2;r<n;r+=a)for(let n=r/a%2*(a/2)+a/4;n<t;n+=a)e.beginPath(),e.arc(n,r,i,0,Math.PI*2),e.fill()};return[{paper:t((e,t,n)=>{e.fillStyle=`#c8102e`,e.fillRect(0,0,t,n),e.strokeStyle=`#ffffff`,e.lineWidth=9;for(let r=-t;r<t*2;r+=30)e.beginPath(),e.moveTo(r,0),e.lineTo(r+n,n),e.stroke()}),ribbon:n(0xf2c14e)},{paper:t((e,t,n)=>{e.fillStyle=`#1f7a45`,e.fillRect(0,0,t,n),r(e,t,n,`#f2c14e`,5,26)}),ribbon:n(0xc8102e)},{paper:t((e,t,n)=>{e.fillStyle=`#1d3a7a`,e.fillRect(0,0,t,n),e.strokeStyle=`#e8eefc`,e.lineWidth=2;for(let r=16;r<n;r+=32)for(let n=16+r/32%2*16;n<t;n+=32)for(let t=0;t<3;t++){let i=t/3*Math.PI;e.beginPath(),e.moveTo(n-Math.cos(i)*7,r-Math.sin(i)*7),e.lineTo(n+Math.cos(i)*7,r+Math.sin(i)*7),e.stroke()}}),ribbon:n(0xe8e8f0)},{paper:t((e,t,n)=>{e.fillStyle=`#f4efe4`,e.fillRect(0,0,t,n),r(e,t,n,`#c8102e`,7,32)}),ribbon:n(2071893)},{paper:t((e,t,n)=>{e.fillStyle=`#d9a63a`,e.fillRect(0,0,t,n),e.fillStyle=`rgba(120,20,30,0.35)`;for(let r=0;r<t;r+=32)e.fillRect(r,0,14,n),e.fillRect(0,r,t,14)}),ribbon:n(0xc8102e)}]}var _p=.25;function vp({root:e,camera:t,track:n}){let r=[0,1,2].map(()=>{let t=n(new Ps(0xffffff,0,7,2));return t.userData={peak:0,t:_p},e.add(t),t}),i=0,a=n(new No(.85,1,40)),o=n(new Io(1,16,12)),s=[],c=(e,t)=>new si({color:new J(e).multiplyScalar(t),transparent:!0,blending:2,depthWrite:!1,side:2});return{flash(e,t,n=30){let a=r[i++%r.length];a.position.copy(e),a.color.set(t),a.userData.peak=n,a.userData.t=0},ring(n,r,i=.9){let o=new Y(a,c(r,3));o.position.copy(n),o.quaternion.copy(t.quaternion),e.add(o),s.push({kind:`ring`,mesh:o,t:0,dur:.35,size:i})},core(t,n,r=.3){let i=new Y(o,c(n,4));i.position.copy(t),e.add(i),s.push({kind:`core`,mesh:i,t:0,dur:.15,size:r})},sparkles(t,n,r=40,i=4){let a=new Float32Array(r*3),o=[];for(let e=0;e<r;e++)a.set([t.x,t.y,t.z],e*3),o.push(new K().randomDirection().multiplyScalar($(.3,1)*i));let c=new kr;c.setAttribute(`position`,new mr(a,3));let l=new $i(c,new Ji({color:new J(n).multiplyScalar(4),size:.05,transparent:!0,blending:2,depthWrite:!1}));e.add(l),s.push({kind:`sparks`,mesh:l,vel:o,t:0,dur:.8})},update(t){for(let e of r){let n=e.userData;n.t+=t,e.intensity=n.t<_p?n.peak*(1-n.t/_p)**2:0}for(let n=s.length-1;n>=0;n--){let r=s[n];r.t+=t;let i=Math.min(1,r.t/r.dur),{mesh:a}=r;if(r.kind===`ring`)a.scale.setScalar(r.size*(.15+.85*(1-(1-i)**3))),a.material.opacity=1-i;else if(r.kind===`core`)a.scale.setScalar(r.size*(1-i));else if(r.kind===`sparks`){let e=a.geometry.attributes.position.array;r.vel.forEach((n,r)=>{n.multiplyScalar(Math.max(0,1-3*t)),n.y-=3*t,e[r*3]+=n.x*t,e[r*3+1]+=n.y*t,e[r*3+2]+=n.z*t}),a.geometry.attributes.position.needsUpdate=!0,a.material.opacity=1-i}i>=1&&(e.remove(a),a.material.dispose(),r.kind===`sparks`&&a.geometry.dispose(),s.splice(n,1))}}}}function yp({tone:e,burst:t}){return{windowShatter(){t({dur:.14,vol:.65,freq:6500}),e({type:`triangle`,from:260,to:75,dur:.16,vol:.22}),t({dur:.45,vol:.24,freq:1e4,delay:.025});for(let t=0;t<8;t++)e({type:`sine`,from:2400+Math.random()*4e3,to:1800,dur:.08+Math.random()*.12,vol:.05,delay:.04+t*.035})},grenade(){t({dur:.3,vol:.7,freq:700}),e({type:`sine`,from:150,to:35,dur:.35,vol:.6}),t({dur:.7,vol:.22,freq:1700,delay:.04});for(let t=0;t<4;t++)e({type:`triangle`,from:1700+t*320,to:600,dur:.1,vol:.06,delay:.05+t*.04})},shatter(){t({dur:.3,vol:.5,freq:9e3}),e({type:`triangle`,from:170,to:45,dur:.25,vol:.35});for(let t=0;t<6;t++){let n=2200+Math.random()*3500;e({type:`sine`,from:n,to:n*.8,dur:.12+Math.random()*.2,vol:.05,delay:.02+t*.03})}},eggCrack(){t({dur:.05,vol:.55,freq:3800,type:`bandpass`,q:2}),e({type:`sine`,from:950,to:640,dur:.12,vol:.28}),e({type:`triangle`,from:470,to:360,dur:.2,vol:.14,delay:.005}),t({dur:.3,vol:.14,freq:1800,type:`bandpass`,q:8,delay:.02});for(let e=0;e<3;e++)t({dur:.02,vol:.12,freq:6e3+Math.random()*3e3,type:`bandpass`,q:3,delay:.06+e*.04})},splat(){t({dur:.25,vol:.6,freq:700}),e({type:`sine`,from:260,to:60,dur:.22,vol:.45}),e({type:`triangle`,from:90,to:50,dur:.3,vol:.3,delay:.03})},pop(){t({dur:.3,vol:.6,freq:1100}),e({type:`sine`,from:130,to:40,dur:.3,vol:.45}),t({dur:.45,vol:.15,freq:6e3,delay:.05})},rustle(){t({dur:.35,vol:.2,freq:3200})},crackle(){t({dur:.02+Math.random()*.04,vol:.04+Math.random()*.07,freq:2500+Math.random()*5e3})}}}var bp=t({default:()=>Dp}),xp=new K(0,0,-2),Sp=new K(0,1.6,4.6),Cp=new K(0,1.75,-2),wp=[0xff3b3b,3932010,3902463,0xffc93c,0xfff1d6],Tp=.75,Ep=.25,Dp={id:`christmas-tree`,order:10,title:`PURIFICATION`,recap:{earned:`Purification`,penalized:`Besmirching`},outdoors:!1,bloom:{strength:.65,radius:.5,threshold:.9},tuning(e=0){return e=Math.max(0,e),{duration:20,pointsPerTarget:100,ornamentPenalty:100,slotsPerTier:[Math.round(Pd(e,6,6.3,10)),Math.round(Pd(e,5,5.3,9)),Math.round(Pd(e,4,4.2,7)),Math.round(Pd(e,3,3.1,4)),Math.round(Pd(e,2,2.1,3))],initialTargets:Math.round(Pd(e,8,8.4,14)),targetCap:Math.round(Pd(e,8,9.8,36)),swayScale:Pd(e,1,1.065,1.9),maxBend:Pd(e,.5,.518,.75),bendDamping:Pd(e,2.6,2.575,2.2),refillDelay:Pd(e,.22,.21,.1),dropDuration:Pd(e,.6,.582,.38)}},create(e){return Op(e)}};function Op({scene:e,renderer:t,root:n,camera:r,sfx:i,params:a,setGoal:o,award:s,penalize:c}){let l=yp(i),u=Td();e.background=new J(328456),r.position.copy(Sp),r.lookAt(Cp);let d=new kc(t),f=new kf,p=u(d.fromScene(f,.04).texture);f.dispose?.(),d.dispose();let m=wp.map(e=>new J(e)),h=m.map(e=>u(new si({color:e.clone().multiplyScalar(3)}))),g=Vf({track:u,bulbMats:h}),_=np({track:u,position:xp,bulbMats:h,envMap:p,params:a,camera:r}),v=pp({track:u,treePos:xp});n.add(g.group,_.group,...v.map(e=>e.group));let y=u(new Ps(0xffc27a,7,7,1.6));y.position.set(xp.x,1.9,xp.z+2.2),n.add(y);let b=jf(n,{floorY:.012}),x=vp({root:n,camera:r,track:u}),S=qf(n,u),C=hp(u),w=u(new Lo(.04)),T=u(new Lo(.03)),E=u(new Yo({color:2849349,roughness:.9})),D=u(new Io(1,6,4)),O=u(new Yo({color:0xf3e6c4,roughness:.6})),k=new J(0xffc04a),A=a.targetCap,j=0,M=0,N=0,P=()=>o(`${j} / ${A}`);P();let F=e=>{let t=e.x-xp.x;return Math.abs(t)<.1?Math.random()<.5?-1:1:Math.sign(t)};function I(e,{caught:t=!1,quiet:r=!1,scored:i=!0}={}){e.alive=!1;let o=e.kind===`grenade`,u=e.body.getWorldPosition(new K);n.attach(e.topper),b.add(e.topper,{vel:{x:$(-2,2),y:$(5,7),z:$(.5,2)},spin:Ed(15),life:1/0,bounce:.45}),e.pivot.parent.remove(e.pivot);let d=(e,t,n,r,i)=>{for(let a=0;a<n;a++){let n=new Y(e,t);n.position.copy(u).add(new K($(-.05,.05),$(-.05,.05),$(-.05,.05))),n.scale.multiplyScalar(r*$(.6,1.4)),n.castShadow=!0;let a=new K().randomDirection().multiplyScalar($(.4,1)*i);b.add(n,{vel:{x:a.x,y:a.y+2,z:a.z+1.2},spin:Ed(20),life:1/0,bounce:.25})}};d(w,e.shardMat,o?32:e.kind===`pumpkin`?20:16,o?1.25:1,o?8.5:6),e.kind===`pumpkin`&&(d(D,O,10,.018,4),x.sparkles(u,k,40,3)),(o||!t)&&x.flash(u,e.color,o?75:30),(o||!t)&&x.ring(u,e.color,o?1.8:.9);let f=o?u.clone().add(new K(0,0,.85)):u;x.core(f,e.color,o?.85:.3),x.sparkles(u,e.color,o?110:50,o?9:5),o?(_.blast(F(u),6.5),N=Math.max(N,.32),S.emit(u),R(u)):(_.impulse(F(u),t?.6:2.2),N=Math.max(N,.06)),o?l.grenade():r||(e.kind===`pumpkin`?l.splat():e.kind===`egg`?l.eggCrack():l.shatter());let p=t?u:void 0;e.target?(j+=1,_.replenish(e),P(),i&&s(a.pointsPerTarget,void 0,p)):e.kind===`ornament`&&i&&c(a.ornamentPenalty,void 0,p),o&&L(u,i)}function L(e,t){Gf({position:e,radius:Tp,giftReach:Ep,decorations:_.decorations,gifts:v,onDecoration:(e,n)=>I(e,{caught:!0,quiet:n,scored:t}),onGift:e=>ee(e,!0)})}function R(e){for(let t=0;t<40;t++){let t=new Y(T,E);t.position.copy(e);let n=new K().randomDirection().multiplyScalar($(1.5,5));b.add(t,{vel:{x:n.x,y:n.y+1.5,z:Math.abs(n.z)+.5},spin:Ed(14),life:$(1.5,2.5),gravity:6,drag:1})}}function ee(e,t=!1){let r=mp(e,{root:n,fx:b,track:u,confetti:C});t||x.flash(r,0xffd9a0,20),x.sparkles(r,0xffd76a,30,3),_.impulse(F(r),t?.3:.8),N=Math.max(N,.04),l.pop()}function te(e){_.impulse(F(e),1);for(let t=0;t<6;t++){let t=new Y(T,E);t.position.copy(e),b.add(t,{vel:{x:$(-1.5,1.5),y:$(.5,2),z:$(0,1.5)},spin:Ed(10),life:$(1.5,2.5),gravity:6,drag:1})}l.rustle()}let ne=e=>{for(let t=e;t;t=t.parent)if(t.userData.kind)return t.userData;return null};return{update(e,t){M+=e,g.update(e,M),_.update(e,t),b.update(e),x.update(e),S.update(e);let n=_.wiltAmount,i=_.danceAmount,a=1-.75*n;if(h.forEach((e,t)=>{let n=2.2+1.3*Math.sin(M*(1.7+t*.37)+t*2.1),r=4+3*Math.sin(M*9-t*1.3);e.color.copy(m[t]).multiplyScalar((n*(1-i)+r*i)*a)}),y.intensity=7*(1-.6*n)+9*i*(.8+.2*Math.sin(M*10)),n>0&&n<.98&&Math.random()<e*30){let e=new Y(T,E);e.position.set(xp.x+$(-1.2,1.2),$(.8,3.2),xp.z+$(.2,1.2)),b.add(e,{vel:{x:$(-.5,.5),y:$(-.5,.5),z:$(0,.5)},spin:Ed(6),life:$(1.5,2.5),gravity:3,drag:1.5})}N*=Math.exp(-10*e),r.position.set(Sp.x+$(-1,1)*N,Sp.y+$(-1,1)*N,Sp.z),r.lookAt(Cp),Math.random()<e*4&&l.crackle()},shoot(e){let t=[_.group,g.group,...v.filter(e=>e.alive).map(e=>e.group)],[r]=e.intersectObjects(t,!0);if(!r)return;let i=ne(r.object);i?.kind===`decoration`&&i.item.alive?I(i.item):i?.kind===`gift`&&i.gift.alive?ee(i.gift):i?.kind===`window-pane`?g.breakPane(i.pane,{root:n,fx:b})&&l.windowShatter():i?.kind===`foliage`&&te(r.point)},onEnd(e){e?_.celebrate():_.wilt()},warmup(){let e=new K(0,-20,0);x.ring(e,0xffffff),x.core(e,0xffffff),x.sparkles(e,0xffffff,4,1),S.warmup(),g.warmup();for(let t of[...C.mats,O,E]){let r=new Y(w,t);r.position.copy(e),n.add(r)}},isComplete:()=>j>=A,result:()=>({passed:j>=A}),dispose(){u.disposeAll()}}}var kp=[`mash`,`corn`,`greenBeans`,`peas`,`stuffing`,`carrots`,`macAndCheese`,`cornMuffin`,`dinnerRoll`];function Ap(e){let t=t=>e(new Yo({roughness:.65,...t})),n=e(Mf(128,128,(e,t,n)=>{e.fillStyle=`#f4f0e4`,e.fillRect(0,0,t,n);for(let[n,r,i,a]of[[28,10,`rgba(218, 152, 68, 0.42)`,22],[66,12,`rgba(202, 132, 48, 0.48)`,26],[104,10,`rgba(218, 152, 68, 0.38)`,20]])e.strokeStyle=i,e.lineWidth=a,e.lineCap=`round`,e.beginPath(),e.moveTo(-10,n),e.bezierCurveTo(t*.33,n-r,t*.66,n+r,t+10,n),e.stroke();let r=e.createLinearGradient(0,0,t,n);r.addColorStop(0,`rgba(255, 252, 244, 0.25)`),r.addColorStop(.5,`rgba(196, 126, 44, 0.22)`),r.addColorStop(1,`rgba(255, 252, 244, 0.25)`),e.fillStyle=r,e.fillRect(0,0,t,n)})),r={plate:t({color:0xebe4d8,roughness:.42}),plateWall:t({color:0xebe4d8,roughness:.42,side:2}),plateRim:t({color:0xc82032,roughness:.4}),crust:t({color:0xd49a52,roughness:.8}),crustDark:t({color:0xb67a36,roughness:.82}),pumpkin:t({color:0xe86414,roughness:.48}),cherry:t({color:0xbf0e2b,roughness:.28}),pecan:t({color:9061656,roughness:.38}),pecanNut:t({color:5645835,roughness:.55}),lemon:t({color:15913e3,roughness:.32}),meringue:t({color:0xf4f0e4,roughness:.58}),meringueTop:t({map:n,roughness:.5}),mash:t({color:0xefe6cf,roughness:.88}),gravy:t({color:5516308,roughness:.22}),corn:t({color:0xe8be36,roughness:.48}),cornDark:t({color:0xd8a928,roughness:.5}),greenBeans:t({color:4165427,roughness:.52}),peas:t({color:3909176,roughness:.44}),stuffingLight:t({color:0xad7f47,roughness:.88}),stuffingDark:t({color:9002543,roughness:.9}),stuffingHerb:t({color:4551472,roughness:.8}),carrot:t({color:0xe86f1c,roughness:.45}),macSauce:t({color:0xe2cc8c,roughness:.42}),macNoodle:t({color:0xd9bf78,roughness:.46}),muffinBase:t({color:0xc7923c,roughness:.82}),muffinTop:t({color:0xdca74c,roughness:.78}),rollTop:t({color:0xc27e3a,roughness:.42}),rollSide:t({color:0xd9a15d,roughness:.68}),quicheFill:t({color:0xeee8cf,roughness:.52}),quicheCrust:t({color:0xd9a962,roughness:.78}),quicheSpinach:t({color:2516520,roughness:.72}),quicheSpinachBright:t({color:3900722,roughness:.7}),quicheCheese:t({color:0xd9bc72,roughness:.48}),cream:t({color:0xf5f1e8,roughness:.55}),hit:e(new si({visible:!1}))},i=.295,a=.14,o=[.25,.32,.39,.47,.56,.64,.71,.78].map(t=>{let n=new Va;n.moveTo(0,-.14),n.lineTo(-Math.sin(t)*i,-.14+Math.cos(t)*i),n.absarc(0,-.14,i,Math.PI/2+t,Math.PI/2-t,!0),n.closePath();let r=e(new Eo(n,{depth:.052,bevelEnabled:!0,bevelThickness:.005,bevelSize:.005,bevelSegments:2}));return r.rotateX(-Math.PI/2),{halfAngle:t,geo:r}});function s(e=0){if(e<=0)return o[4];let t=.56+$(-e*.58,e*.42),n=o[0],r=Math.abs(t-n.halfAngle);for(let e of o){let i=Math.abs(t-e.halfAngle);i<r&&(n=e,r=i)}return n}let c={plateBase:e(new Z(.245,.17,.032,28)),plateRimWall:e(new Z(.252,.236,.032,28,1,!0)),plateInner:e(new Z(.215,.205,.008,28)),plateRimRing:e(new Ro(.244,.012,8,32)),plateHit:e(new Z(.275,.275,.12,20)),sphere:e(new Io(1,14,10)),cyl:e(new Z(1,1,1,12)),muffinCup:e(new Z(.044,.033,.036,14)),box:e(new X(1,1,1)),cone:e(new ca(1,1,12)),torus:e(new Ro(1,.38,10,20)),elbow:e(new Ro(.014,.0055,6,10,Math.PI*1.15))};function l(e,t,n,r,i,a){let o=new Y(t,n);return o.scale.set(...r),o.position.set(...i),a&&o.rotation.set(...a),o.castShadow=!0,o.receiveShadow=!0,e.add(o),o}function u(e=1){let t=new q;return l(t,c.torus,r.cream,[.062*e,.062*e,.055*e],[0,.022*e,0],[Math.PI/2,0,0]),l(t,c.sphere,r.cream,[.068*e,.036*e,.068*e],[0,.025*e,0]),l(t,c.torus,r.cream,[.044*e,.044*e,.045*e],[0,.055*e,0],[Math.PI/2,0,0]),l(t,c.sphere,r.cream,[.048*e,.032*e,.048*e],[0,.058*e,0]),l(t,c.cone,r.cream,[.036*e,.062*e,.036*e],[.004*e,.095*e,0],[0,0,-.18]),l(t,c.sphere,r.cream,[.014*e,.014*e,.014*e],[.012*e,.123*e,0]),t}function d(e=1){let t=new q;l(t,c.sphere,r.cream,[.052*e,.02*e,.052*e],[0,.008*e,0]);for(let n=0;n<4;n++){let i=n/4*Math.PI*2+$(-.3,.3),a=$(.032,.052)*e;l(t,c.sphere,r.cream,[.022*e,.014*e,.022*e],[Math.cos(i)*a,.006*e,Math.sin(i)*a])}return t}function f(e,t,n){let r=.287,i=2*t*r,o=Math.max(3,Math.round(i/.044));for(let i=0;i<=o;i++){let s=-t+i/o*(t*2),u=Math.sin(s)*r,d=a-Math.cos(s)*r;l(e,c.sphere,n,[.03,.035,.029],[u,.044,d])}}function p(e,t){let n=new q,i=new q,{halfAngle:o,geo:s}=t,u=e===3,d=new Y(s,e===0?r.pumpkin:e===1?r.cherry:e===2?r.pecan:r.lemon);d.position.set(0,.012,0),u&&d.scale.set(1,.54,1),d.castShadow=!0,d.receiveShadow=!0,i.add(d);let p=new Y(s,r.crustDark);if(p.position.set(0,.005,-.005),p.scale.set(1.03,.3,1.03),i.add(p),f(i,o,r.crust),e===1){let e=.26699999999999996,t=Math.tan(o);for(let n of[-.1,-.042,.016,.068]){let o=a-n,s=Math.sqrt(Math.max(0,e*e-o*o)),u=Math.min(o*t,s)-.014;u>.018&&l(i,c.box,r.crust,[u*2,.011,.017],[0,.067,n])}for(let n of[-.145,-.087,-.029,.029,.087,.145]){let o=Math.abs(n);if(o>=.24699999999999997)continue;let s=a-o/t-.014,u=a-Math.sqrt(Math.max(0,e*e-o*o))+.014,d=s-u;d>.032&&l(i,c.box,r.crust,[.017,.012,d],[n,.068,(u+s)/2])}}else if(e===2)for(let[e,t]of[[.09,.45],[.16,.3],[.228,.22]]){let n=o-.026/e;if(n<0)continue;let s=Math.floor(n/t);for(let n=-s;n<=s;n++){let o=n*t;l(i,c.sphere,r.pecanNut,[.025,.014,.017],[Math.sin(o)*e,.067,a-Math.cos(o)*e],[0,$(0,3),0])}}else if(u){let e=new Y(s,r.meringue);e.position.set(0,.038,0),e.scale.set(.99,.45,.99),e.castShadow=!0,e.receiveShadow=!0,i.add(e);let t=new Y(s,r.meringueTop);t.position.set(0,.062,0),t.scale.set(.97,.12,.97),t.castShadow=!0,t.receiveShadow=!0,i.add(t)}return i.position.set(0,.006,.012),n.add(i),n.rotation.y=$(0,Math.PI*2),n}function m(e){let t=new q,n=new q,{halfAngle:o,geo:s}=e,u=new Y(s,r.quicheFill);u.position.set(0,.012,0),u.castShadow=!0,u.receiveShadow=!0,n.add(u);let d=new Y(s,r.quicheCrust);d.position.set(0,.005,-.005),d.scale.set(1.03,.3,1.03),n.add(d),f(n,o,r.quicheCrust);let p=[[.085,.42,0],[.145,.27,.13],[.205,.21,.05],[.245,.18,.09]],m=0;for(let[e,t,i]of p){let s=o-.022/e;if(!(s<0))for(let o=-s+i*.5;o<=s;o+=t){let t=Math.max(-s,Math.min(s,o+$(-.04,.04))),i=m++%3==0?r.quicheSpinachBright:r.quicheSpinach;l(n,c.box,i,[$(.016,.026),.009,$(.011,.02)],[Math.sin(t)*e,.065,a-Math.cos(t)*e],[0,$(0,Math.PI),0])}}for(let[e,t]of[[.11,-.06],[.18,-.14],[.19,.16],[.22,.02]])Math.abs(t)<o-.03/e&&l(n,c.sphere,r.quicheCheese,[.02,.005,.016],[Math.sin(t)*e,.066,a-Math.cos(t)*e],[0,$(0,3),0]);for(let e of[-1,1])for(let t of[.35,.68]){let s=e*Math.sin(o)*i*t,u=a-Math.cos(o)*i*t;l(n,c.box,r.quicheSpinach,[.012,.012,.016],[s,.036,u],[0,e*o,0])}return n.position.set(0,.006,.012),t.add(n),t.rotation.y=$(0,Math.PI*2),t}function h(e,t=null){let n=new q;if(e===`mash`){if(l(n,c.sphere,r.mash,[.088,.038,.082],[0,.02,0]),l(n,c.sphere,r.mash,[.056,.026,.052],[.03,.032,-.016]),l(n,c.sphere,r.mash,[.05,.024,.048],[-.028,.029,.02]),t===`gravy`)l(n,c.sphere,r.gravy,[.058,.014,.054],[.002,.051,-.002]),l(n,c.sphere,r.gravy,[.022,.012,.034],[.044,.035,.022],[.35,.4,0]),l(n,c.sphere,r.gravy,[.02,.011,.03],[-.038,.033,-.02],[-.3,.2,0]);else if(t===`corn`)for(let e=0;e<16;e++){let t=e/16*Math.PI*2+$(-.2,.2),i=e<3?$(0,.016):$(.02,.054),a=.054-i*.28;l(n,c.sphere,e%3==0?r.cornDark:r.corn,[.012,.009,.012],[Math.cos(t)*i,a,Math.sin(t)*i])}}else if(e===`corn`){l(n,c.sphere,r.cornDark,[.074,.022,.068],[0,.014,0]);for(let e=0;e<22;e++){let t=e/22*Math.PI*2+e*.47,i=e<4?$(0,.018):e%3*.022+.018;l(n,c.sphere,e%2==0?r.corn:r.cornDark,[.013,.01,.013],[Math.cos(t)*i,.02+e%2*.011,Math.sin(t)*i])}}else if(e===`greenBeans`)for(let e=0;e<13;e++){let t=(e-6)*.0115,i=.011+e%3*.009;l(n,c.cyl,r.greenBeans,[.01,$(.115,.145),.01],[$(-.016,.016),i,t],[0,$(-.38,.38),Math.PI/2+$(-.12,.12)])}else if(e===`peas`){l(n,c.sphere,r.peas,[.064,.018,.06],[0,.011,0]);for(let e=0;e<24;e++){let t=+(e>=16),i=t?e-16:e,a=i/(t?8:16)*Math.PI*2+t*.4,o=t?$(.008,.034):i%2==0?.056:.036;l(n,c.sphere,r.peas,[.015,.015,.015],[Math.cos(a)*o,.014+t*.016,Math.sin(a)*o])}}else if(e===`stuffing`){l(n,c.sphere,r.stuffingDark,[.066,.022,.062],[0,.014,0]);for(let e=0;e<16;e++){let t=e/16*Math.PI*2+$(-.2,.2),i=e<4?$(0,.022):$(.028,.062),a=e<4?$(.028,.04):$(.014,.028),o=e%3==0?r.stuffingDark:r.stuffingLight;l(n,c.box,o,[$(.028,.042),$(.02,.028),$(.028,.042)],[Math.cos(t)*i,a,Math.sin(t)*i],[$(0,1.5),$(0,3),$(0,1.5)])}for(let e=0;e<7;e++){let t=e/7*Math.PI*2;l(n,c.box,r.stuffingHerb,[.014,.009,.014],[Math.cos(t)*.034,.04,Math.sin(t)*.034],[0,t,0])}}else if(e===`carrots`)for(let e=0;e<12;e++){let t=e/12*Math.PI*2+$(-.22,.22),i=e<3?$(0,.022):$(.032,.062),a=e<3?.14:$(-.35,.35);l(n,c.cyl,r.carrot,[.026,.011,.026],[Math.cos(t)*i,.011+e%3*.009,Math.sin(t)*i],[a,$(0,3),a*.6])}else if(e===`macAndCheese`){l(n,c.sphere,r.macSauce,[.078,.026,.072],[0,.016,0]);for(let e=0;e<20;e++){let t=e/20*Math.PI*2+$(-.2,.2),i=e<6?$(.006,.03):$(.032,.064),a=e<6?$(.03,.042):$(.018,.03);l(n,c.elbow,e%2==0?r.macNoodle:r.macSauce,[1.2,1.2,1.2],[Math.cos(t)*i,a,Math.sin(t)*i],[$(-.8,.8),$(0,6),$(-.8,.8)])}}else e===`cornMuffin`?(l(n,c.muffinCup,r.muffinBase,[1.28,1.05,1.28],[0,.02,0]),l(n,c.sphere,r.muffinTop,[.064,.03,.064],[0,.039,0]),l(n,c.sphere,r.muffinTop,[.036,.016,.036],[.006,.053,-.005])):e===`dinnerRoll`&&(l(n,c.sphere,r.rollSide,[.07,.034,.058],[0,.022,0]),l(n,c.sphere,r.rollTop,[.064,.026,.052],[0,.033,0]));return n}function g({allItems:e=!1}={}){let t=new q,n=.012,r,i=null;if(e)r=[...kp],i=`gravy`;else{let e=yd([4,5,5,6]),t=bd(kp);if(r=t.slice(0,e),r.includes(`mash`)){let e=Math.random();if(e<.38)i=`gravy`;else if(e<.68){i=`corn`;let e=r.indexOf(`corn`);if(e!==-1){let n=t.find(e=>!r.includes(e));n?r[e]=n:r.splice(e,1)}}}r=bd(r)}let a=r.length,o=$(0,Math.PI*2),s=!e&&a>=4,c=s?a-1:a;return r.forEach((r,a)=>{let l=h(r,r===`mash`?i:null);if(s&&a===0)l.position.set($(-.022,.022),n,$(-.022,.022));else{let t=s?a-1:a,r=o+t/c*Math.PI*2+$(-.22,.22),i=e?.095:c===3?$(.088,.106):$(.094,.114);l.position.set(Math.cos(r)*i,n,Math.sin(r)*i)}l.rotation.y=$(0,Math.PI*2),t.add(l)}),t}function _(e=`tri-brown-arc`){let t=new q,n=new q,r=.012,i=[`dinnerRoll`,`cornMuffin`,`stuffing`],a=[[-.1,-.095],[0,-.122],[.1,-.095]];if(e===`tri-random`){let e=bd(kp),t=e[0],i=e[1],o=yd([null,`gravy`,`corn`]);for(let[e,s]of a){let a=Math.random()<.65?t:i,c=h(a,a===`mash`?o:null);c.scale.setScalar($(.84,.95)),c.position.set(e+$(-.008,.008),r,s+$(-.008,.008)),c.rotation.y=$(0,Math.PI*2),n.add(c)}let s=e[2],c=Math.random()<.6?s:e[3];for(let[e,t,i,a]of[[-.052,-.032,s,.96],[.052,-.032,c,.96],[0,.032,s,.9],[0,.098,c,.68]]){let s=h(i,i===`mash`?o:null);s.scale.setScalar(a*$(.94,1.05)),s.position.set(e+$(-.01,.01),r,t+$(-.008,.008)),s.rotation.y=$(0,Math.PI*2),n.add(s)}}else{let t=yd(i);for(let[e,o]of a){let a=h(Math.random()<.78?t:yd(i));a.scale.setScalar($(.84,.96)),a.position.set(e+$(-.008,.008),r,o+$(-.008,.008)),a.rotation.y=$(0,Math.PI*2),n.add(a)}let o,s,c=null;if(e===`tri-color-match`){let e=yd([`carrots`,`mash-plain`,`stuffing`,`mash-gravy`]);e===`carrots`?o=s=`carrots`:e===`mash-plain`?(o=s=`mash`,c=null):e===`mash-gravy`?(o=s=`mash`,c=`gravy`):o=s=`stuffing`}else{let e=bd([`peas`,`greenBeans`,`corn`,`macAndCheese`]);o=e[0],s=Math.random()<.65?o:e[1]}for(let[e,t,i,a]of[[-.052,-.032,o,.96],[.052,-.032,s,.96],[0,.032,o,.9],[0,.098,s,.68]]){let o=h(i,i===`mash`?c:null);o.scale.setScalar(a*$(.94,1.05)),o.position.set(e+$(-.01,.01),r,t+$(-.008,.008)),o.rotation.y=$(0,Math.PI*2),n.add(o)}}return n.position.set(0,0,.01),t.add(n),t.rotation.y=$(0,Math.PI*2),t}function v(e){if(!e)return yd([`random`,`random`,`tri-random`,`tri-brown-arc`,`tri-color-match`,`quiche`]);let t=[[`random`,e.random??0],[`tri-random`,e.triRandom??0],[`tri-brown-arc`,e.triBrownArc??0],[`tri-color-match`,e.triColorMatch??0],[`quiche`,e.quiche??0]],n=t.reduce((e,[,t])=>e+Math.max(0,t),0)||1,r=Math.random()*n;for(let[e,n]of t)if(r-=Math.max(0,n),r<=0)return e;return`random`}function y(e,t,n={}){let i=new q;l(i,c.plateBase,r.plate,[1,1,1],[0,0,0]),l(i,c.plateRimWall,r.plateWall,[1,1,1],[0,.02,0]),l(i,c.plateInner,r.plate,[1,1,1],[0,.008,0]),l(i,c.plateRimRing,r.plateRim,[1,1,1],[0,.036,0],[Math.PI/2,0,0]);let a=t??Math.floor($(0,4)),o=s(n.sliceWidthVariance??0),d=null;e||(d=n.allItems?`random`:n.dinnerTier?n.dinnerTier:n.quiche?`quiche`:n.triangular?`tri-brown-arc`:v(n.dinnerWeights));let f=d===`quiche`,h=e?p(a,o):f?m(o):d===`random`?g(n):_(d);i.add(h);let y=u(1.15);y.position.set(0,e||f?.074:.068,0),y.scale.setScalar(1),y.visible=!1,i.add(y);let b=new Y(c.plateHit,r.hit);return b.position.set(0,.055,0),i.add(b),{group:i,food:h,dollop:y,hitMesh:b,isPie:e,isQuiche:f,dinnerTier:d,variant:a}}return{makePlate:y,makeDollop:u,makeSplat:d,creamMat:r.cream,sphereGeo:c.sphere}}var jp=t({default:()=>Rp}),Mp=new K(0,1.35,3.15),Np=new K(0,1.25,0),Pp=5,Fp=.68,Ip=[2.04,1.26,.48],Lp=1.22,Rp={id:`dollop-plates`,order:950,inRotation:!1,debugMap:!0,title:`DOLLOP PLATES`,recap:{earned:`Inspection`,penalized:null},outdoors:!1,bloom:{strength:.35,radius:.4,threshold:1.4},shotSound:!1,tuning(){return{duration:null}},create({scene:e,root:t,camera:n,difficulty:r=0}){let i=Td();e.background=new J(2627860),n.position.copy(Mp),n.lookAt(Np);let a=Ap(i),o=Math.min(.55,Math.max(0,r)*.05);t.add(i(new bs(0xfff0d8,6044712,1)));let s=i(new Ls(0xfff4e4,1.25));s.position.set(1.2,2.8,3.8),t.add(s);let c=i(new Ls(0xdce8ff,.35));c.position.set(-2.5,1.5,2.2),t.add(c);let l=i(new Yo({color:3875606,roughness:.85})),u=new Y(i(new Mo(5.6,3.4)),l);u.position.set(0,1.25,-.35),t.add(u);let d=(e,n)=>{let r=i(Mf(1024,64,(t,n,r)=>{t.clearRect(0,0,n,r),t.fillStyle=`#efe5d2`,t.font=`bold 28px sans-serif`,t.textAlign=`center`,t.textBaseline=`middle`,t.fillText(e,n/2,r/2)})),a=i(new si({map:r,transparent:!0})),o=new Y(i(new Mo(3.2,.2)),a);o.position.set(0,n,-.18),t.add(o)};d(`PIES (PUMPKIN / CHERRY / PECAN / LEMON MERINGUE) + QUICHE`,Ip[0]+.34),d(`TIER 1: RANDOM DINNER PLATES`,Ip[1]+.34),d(`TIERS 2–4: RANDOM TRIANGLE / BROWN-ARC / COLOR-MATCHED`,Ip[2]+.34);let f=new q;t.add(f);let p=[];function m(){for(;f.children.length;)f.remove(f.children[0]);p=[],[[{isPie:!0,variant:0},{isPie:!0,variant:1},{isPie:!0,variant:2},{isPie:!0,variant:3},{isPie:!1,opts:{dinnerTier:`quiche`}}],Array.from({length:Pp},()=>({isPie:!1,opts:{dinnerTier:`random`}})),[{isPie:!1,opts:{dinnerTier:`tri-random`}},{isPie:!1,opts:{dinnerTier:`tri-brown-arc`}},{isPie:!1,opts:{dinnerTier:`tri-brown-arc`}},{isPie:!1,opts:{dinnerTier:`tri-color-match`}},{isPie:!1,opts:{dinnerTier:`tri-color-match`}}]].forEach((e,t)=>{e.forEach((e,n)=>{let r=(n-2)*Fp,i=Ip[t],s=a.makePlate(e.isPie,e.variant,{...e.opts,sliceWidthVariance:o});s.group.position.set(r,i,0),s.group.rotation.x=Lp,s.group.userData={plate:s},f.add(s.group),p.push(s)})})}m();function h(e){for(let t=e;t;t=t.parent)if(t.userData?.plate)return t.userData.plate;return null}return{update(){n.position.copy(Mp),n.lookAt(Np)},shoot(e){let t=e.intersectObjects(f.children,!0),n=t[0]?h(t[0].object):null;n?(n.dollop.visible=!n.dollop.visible,n.dollop.scale.setScalar(1)):m()},isComplete:()=>!1,result:()=>({passed:!0}),dispose(){i.disposeAll()}}}};function zp({track:e,width:t,height:n,center:r,glass:i}){let a=new q;a.position.copy(r);let o=(t-.045)/2,s=(n-.045)/2,l=e(new Mo(o,s)),u=e(new Yo({color:0xb6d5ff,transparent:!0,opacity:.3,roughness:.12,side:2,depthWrite:!1})),d=e(new Li({color:0xb6c8da,vertexColors:!0,transparent:!0,opacity:.4,depthWrite:!1})),f=e(new Yo({color:0xb6d5ff,emissive:3692410,emissiveIntensity:.25,transparent:!0,opacity:.65,roughness:.1,metalness:.25,side:2,depthWrite:!1})),p=[];for(let r of[-1,1])for(let c of[-1,1]){let u=[];for(let e=0;e<18;e++){let t=e/18*Math.PI*2,n=e%2?$(.48,.61):$(.72,.86);u.push(new G(Math.cos(t)*o/2*n,Math.sin(t)*s/2*n))}let f=new Va;f.moveTo(-o/2,-s/2),f.lineTo(o/2,-s/2),f.lineTo(o/2,s/2),f.lineTo(-o/2,s/2),f.closePath(),f.holes.push(new Ba([...u].reverse()));let m=e(new Po(f)),h=e(new kr().setFromPoints(u.map(e=>new K(e.x,e.y,.003)))),g=u.flatMap(()=>{let e=$(.3,1);return[e,e,e]});h.setAttribute(`color`,new _r(g,3));let _=new qi(h,d);_.raycast=()=>{};let v=u.map((t,n)=>{let r=u[(n+1)%u.length],i=new K((t.x+r.x)/3,(t.y+r.y)/3,0),a=new kr;return a.setAttribute(`position`,new _r([-i.x,-i.y,0,t.x-i.x,t.y-i.y,0,r.x-i.x,r.y-i.y,0],3)),a.computeVertexNormals(),{geometry:e(a),centroid:i}}),y=new Y(l,i);y.position.set(r*(t+.045)/4,c*(n+.045)/4,0);let b={mesh:y,brokenGeo:m,edges:_,shards:v,broken:!1,snowCarry:0};y.userData={kind:`window-pane`,pane:b},a.add(y),p.push(b)}let m=new Uint8Array(1024);for(let e=0;e<16;e++)for(let t=0;t<16;t++){let n=Math.hypot((t+.5)/8-1,(e+.5)/8-1),r=Math.max(0,Math.min(1,(1-n)/.4));m.set([255,255,255,Math.round(r*255)],(e*16+t)*4)}let h=e(new xi(m,16,16));h.magFilter=c,h.minFilter=c,h.needsUpdate=!0;let g=e(new Ji({color:0xe0edff,size:.045,map:h,transparent:!0,opacity:.65,depthWrite:!1})),_=Array.from({length:96},()=>({age:0,life:0,position:new K,velocity:new K,phase:$(0,Math.PI*2)})),v=e(new kr),y=new _r(new Float32Array(_.length*3),3);y.setUsage(ze),v.setAttribute(`position`,y),v.setDrawRange(0,0);let b=new $i(v,g);b.frustumCulled=!1,b.raycast=()=>{},a.add(b);let x=0;return{group:a,panes:p,update(e,t){for(let t of p)if(t.broken)for(t.snowCarry+=e*5;t.snowCarry>=1;){--t.snowCarry;let e=_[x++%_.length];e.age=0,e.life=$(3,4),e.position.copy(t.mesh.position).add(new K($(-o*.14,o*.14),$(-s*.14,s*.14),.03)),e.velocity.set($(-.12,.2),$(-.6,-.35),$(.45,.9))}let n=0;for(let i of _)i.age>=i.life||(i.age+=e,i.velocity.y-=e*.08,i.position.addScaledVector(i.velocity,e),i.position.x+=Math.sin(t*1.5+i.phase)*e*.08,i.position.y+r.y<.03||i.age>=i.life?i.life=0:y.setXYZ(n++,i.position.x,i.position.y,i.position.z));y.needsUpdate=!0,v.setDrawRange(0,n)},breakPane(e,{root:t,fx:n}){if(e.broken)return!1;e.broken=!0,e.mesh.geometry=e.brokenGeo,e.mesh.material=u,e.mesh.add(e.edges),e.mesh.updateWorldMatrix(!0,!1);for(let[r,{geometry:i,centroid:a}]of e.shards.entries()){let o=r%6==0,s=new Y(i,f);o&&s.scale.setScalar(.4),s.position.copy(t.worldToLocal(e.mesh.localToWorld(a.clone()))),s.quaternion.copy(e.mesh.getWorldQuaternion(new Ot)),n.add(s,{vel:{x:a.x*6+$(-.6,.6),y:o?$(.1,.6):$(.4,2),z:o?$(.3,.7):$(-4.5,-2)},spin:Ed(12),gravity:9,drag:.5,bounce:.12,life:$(1.5,2.4)})}return!0},warmup(){let t=new Y(p[0].brokenGeo,u),n=new Y(p[0].shards[0].geometry,f),r=new qi(p[0].edges.geometry,d),i=new $i(e(new kr().setFromPoints([new K])),g);i.raycast=()=>{};for(let e of[t,n,r,i])e.position.set(0,-20,0),a.add(e)}}}var Bp={left:-7.5,right:7.5,back:-13.5,front:6,height:5.2},Vp=[{floor:0,elfZ:-1.9,beltZ:-2.6,xs:[-3,-1,1,3]},{floor:.55,elfZ:-5.5,beltZ:-6.2,xs:[-3.6,-1.2,1.2,3.6]},{floor:1.1,elfZ:-9.1,beltZ:-9.8,xs:[-4.2,-1.4,1.4,4.2]}],Hp=[-4.6,-8.1],Up=.82,Wp=.42,Gp=.7;function Kp(e,t){let n=Vp[t>Hp[0]?0:t>Hp[1]?1:2];return Math.abs(t-n.beltZ)<Wp&&Math.abs(e)<Bp.right?n.floor+Up+.02:n.floor}function qp({track:e,scene:t}){let r=new q;t.background=new J(723474);let i=t=>e(new Yo({roughness:.8,...t})),a=(t,n=1,r={})=>e(new si({color:new J(t).multiplyScalar(n),...r})),o=(t,n,r,i)=>e(Mf(t,n,r,i)),s=(t,n,i,{rot:a,scale:o,cast:s=!0,receive:c=!0,parent:l=r}={})=>{let u=new Y(e(t),n);return u.position.set(...i),a&&u.rotation.set(...a),o&&u.scale.set(...o),u.castShadow=s,u.receiveShadow=c,l.add(u),u},c=(e,t,n,r,i,a)=>s(new X(e,t,n),r,i,a),l={cast:!1,receive:!1},u=(e,t,n)=>o(256,256,(n,r,i)=>{let a=i/t;for(let i=0;i<t;i++){let t=-$(0,120);for(;t<r;){let r=$(110,220);n.fillStyle=`hsl(${e[0]}, ${$(e[1]-6,e[1]+6)}%, ${$(e[2]-4,e[2]+4)}%)`,n.fillRect(t,i*a,r,a),n.fillStyle=`rgba(0,0,0,0.35)`,n.fillRect(t,i*a,2,a),t+=r}n.fillStyle=`rgba(0,0,0,0.45)`,n.fillRect(0,i*a,r,2)}},{repeat:n}),d=u([28,45,30],8,[6,8]),f=(()=>{let e=u([26,40,34],8,[1,1]);return e.rotation=Math.PI/2,e})();f.repeat.set(3,10);let p=o(128,32,(e,t,n)=>{e.fillStyle=`#2a2a2e`,e.fillRect(0,0,t,n),e.fillStyle=`#3a3a40`;for(let r=0;r<t;r+=16)e.fillRect(r,0,6,n)},{repeat:[20,1]}),m=o(64,64,(e,t,n)=>{e.fillStyle=`#ffffff`,e.fillRect(0,0,t,n),e.strokeStyle=`#d7263d`,e.lineWidth=14;for(let r=-t;r<t*2;r+=32)e.beginPath(),e.moveTo(r,0),e.lineTo(r+n,n),e.stroke()},{repeat:[1,8]}),h=o(256,256,(e,t,n)=>{let r=e.createLinearGradient(0,0,0,n);r.addColorStop(0,`#070c24`),r.addColorStop(1,`#22386b`),e.fillStyle=r,e.fillRect(0,0,t,n);for(let r=0;r<60;r++)e.fillStyle=`rgba(255,255,255,${$(.3,.9)})`,e.fillRect($(0,t),$(0,n*.6),2,2);e.fillStyle=`#c9d6f2`,e.beginPath(),e.moveTo(0,n*.8),e.quadraticCurveTo(t*.5,n*.66,t,n*.78),e.lineTo(t,n),e.lineTo(0,n),e.fill(),e.fillStyle=`#0d1630`;for(let r=0;r<7;r++){let r=$(0,t),i=n*$(.74,.8);e.beginPath(),e.moveTo(r,i-34),e.lineTo(r+12,i),e.lineTo(r-12,i),e.fill()}}),g=o(128,128,(e,t,n)=>{e.fillStyle=`rgba(255,255,255,0.9)`;for(let r=0;r<40;r++)e.beginPath(),e.arc($(0,t),$(0,n),$(1,2.5),0,Math.PI*2),e.fill()},{repeat:[1,1]}),_={floor:i({map:d,roughness:.6}),wall:i({map:f}),wainscot:i({color:9182244}),trim:i({color:2059066}),gold:i({color:0xe0b24a,metalness:.7,roughness:.35}),beam:i({color:3810326}),ceiling:i({color:2825492}),platform:i({map:d,roughness:.6}),platformFace:i({color:0xb3202f}),frame:i({color:0xb3202f,metalness:.3,roughness:.5}),belt:i({map:p,roughness:.7}),rail:i({color:0xf2c14e,metalness:.4,roughness:.4}),tunnel:e(new si({color:328707})),cane:i({map:m,roughness:.4}),shelf:i({color:5913120}),windowFrame:i({color:0xe9dfca}),glass:i({color:0x9fb8ff,transparent:!0,opacity:.12,roughness:.05}),night:e(new si({map:h})),snow:e(new si({map:g,transparent:!0,depthWrite:!1})),clockFace:i({color:0xf6efd9,roughness:.6}),black:i({color:1710618}),lanternGlass:a(0xffc46a,3),chain:i({color:3355443,metalness:.8,roughness:.4})},v=[0xd7263d,2781147,0xf2c14e,2071893,0x9b59b6,0xff8a1a].map(e=>i({color:e,roughness:.6})),y=e(new X(1,1,1)),b=e(new Io(1,14,10)),x=e(new Ro(.04,.012,5,10)),S=[0xff3b3b,3932010,3902463,0xffc93c].map(e=>a(e,3)),{left:C,right:w,back:T,front:E,height:D}=Bp,O=w-C;s(new Mo(O,E-T),_.floor,[0,0,(E+T)/2],{rot:[-Math.PI/2,0,0],cast:!1}),s(new Mo(O,E-T),_.ceiling,[0,D,(E+T)/2],{rot:[Math.PI/2,0,0],cast:!1}),s(new Mo(O,D),_.wall,[0,D/2,T],{cast:!1});for(let e of[-1,1])s(new Mo(E-T,D),_.wall,[e*w,D/2,(E+T)/2],{rot:[0,-e*(Math.PI/2),0],cast:!1}),c(.05,1,E-T,_.wainscot,[e*(w-.025),.5,(E+T)/2],{cast:!1}),c(.07,.08,E-T,_.trim,[e*(w-.035),1.02,(E+T)/2],{cast:!1});c(O,1,.05,_.wainscot,[0,1.6,T+.025],{cast:!1}),c(O,.08,.07,_.trim,[0,2.12,T+.035],{cast:!1});for(let e of[-1,-4.6,-8.1,-11.6])c(O,.3,.3,_.beam,[0,D-.15,e],{cast:!1});[[Hp[0],Hp[1],Vp[1].floor],[Hp[1],T,Vp[2].floor]].forEach(([e,t,n])=>{c(O,n,e-t,_.platform,[0,n/2,(e+t)/2],{cast:!1}),c(O,Math.min(n,.5),.04,_.platformFace,[0,n-Math.min(n,.5)/2,e+.02],{cast:!1}),c(O,.05,.06,_.gold,[0,n+.005,e+.02],{cast:!1})});let k=[];for(let e of Vp){let t=e.floor;c(O,.14,.9,_.frame,[0,t+Up-.1,e.beltZ]),s(new X(O,.04,.78),_.belt,[0,t+Up,e.beltZ],{cast:!1});for(let n of[-.47,.47])c(O,.05,.04,_.rail,[0,t+Up+.06,e.beltZ+n]);for(let n=C+1;n<w;n+=2.2)for(let r of[-.36,.36])c(.08,.6699999999999999,.08,_.frame,[n,t+.33499999999999996,e.beltZ+r]);for(let n of[-1,1]){let r=t+Up+.35,i=n*(w-.55);c(.5,.9,1.2,_.tunnel,[n*(w-.25),r,e.beltZ],l);for(let t of[-.5,.5])c(.12,.1,1.4,_.trim,[i,r+t,e.beltZ],{cast:!1});for(let t of[-.65,.65])c(.12,.9,.1,_.trim,[i,r,e.beltZ+t],{cast:!1})}for(let t=0;t<9;t++)A(e,C+.6+O/9*t+$(-.3,.3))}function A(e,t){let n=M();return n.rotation.y=$(-.4,.4),n.userData.upright=n.quaternion.clone(),n.userData.riding=!0,j(n,e),n.position.x=t,r.add(n),k.push(n),n}function j(e,t){Object.assign(e.userData,{line:t,beltZ:t.beltZ,baseY:t.floor+Up+.02}),e.position.y=e.userData.baseY,e.position.z=t.beltZ+$(-.15,.15)}function M(){let e=new q,t=Math.random(),n=yd(v),r=yd(v.filter(e=>e!==n)),i=(t,n,r,i)=>{let a=new Y(t,n);a.position.set(...r),i&&a.scale.set(...i),a.castShadow=!0,e.add(a)};if(t<.55){let e=$(.28,.42),t=$(.2,.34),a=$(.24,.36);i(y,n,[0,t/2,0],[e,t,a]),i(y,r,[0,t/2,0],[e+.01,t+.01,.05]),i(y,r,[0,t/2,0],[.05,t+.01,a+.01]),i(x,r,[-.04,t+.03,0],[1,1,1]),i(x,r,[.04,t+.03,0],[1,1,1])}else if(t<.75)i(b,n,[0,.13,0],[.13,.13,.13]);else if(t<.9){for(let e=0;e<2;e++)i(y,yd(v),[e*.2-.1,.09,0],[.18,.18,.18]);i(y,yd(v),[0,.27,0],[.18,.18,.18])}else{let e=v[5];i(b,e,[0,.13,0],[.12,.13,.11]),i(b,e,[0,.3,0],[.09,.09,.09]),i(b,e,[-.07,.38,0],[.035,.035,.035]),i(b,e,[.07,.38,0],[.035,.035,.035])}return e}let N=[];for(let t of[-4.6,4.6]){let n=3.7;s(new Mo(2,1.8),_.night,[t,n,T+.02],l);let i=s(new Mo(2,1.8),_.snow,[t,n,T+.03],l);i.userData.isSnow=!0;let a=zp({track:e,width:2,height:1.8,center:new K(t,n,T+.04),glass:_.glass});r.add(a.group),N.push(a);for(let[e,r,i,a]of[[2.2,.1,0,.95],[2.2,.1,0,-.95],[.1,2,-1.05,0],[.1,2,1.05,0],[.06,1.8,0,0],[2,.06,0,0]])c(e,r,.1,_.windowFrame,[t+i,n+a,T+.06],{cast:!1})}g.wrapS=g.wrapT=n;let P=new q;P.position.set(0,3.75,T+.05),r.add(P),s(new Z(.8,.8,.08,40),_.clockFace,[0,0,.04],{rot:[Math.PI/2,0,0],parent:P,cast:!1}),s(new Ro(.8,.07,8,40),_.gold,[0,0,.08],{parent:P,cast:!1});for(let e=0;e<12;e++){let t=e/12*Math.PI*2;s(new X(.04,e%3?.08:.16,.02),_.black,[Math.sin(t)*.66,Math.cos(t)*.66,.1],{rot:[0,0,-t],parent:P,cast:!1})}let F=(e,t)=>{let n=new q;return n.position.z=.12,P.add(n),s(new X(t,e,.02),_.black,[0,e/2-.05,0],{parent:n,cast:!1}),n},I=F(.42,.06),L=F(.6,.04);for(let e of[-3.6,-7.3,-11])for(let t of[-1,1])s(new Z(.18,.18,D,16),_.cane,[t*(w-.25),D/2,e]);for(let e of[-1,1])for(let t of[2.5,3.2,3.9]){c(.4,.06,5.6,_.shelf,[e*(w-.22),t,-7.3],{cast:!1});for(let n=-9.8;n<-4.8;n+=$(.4,.7)){let i=M();i.position.set(e*(w-.25),t+.03,n),i.rotation.y=$(0,Math.PI*2),i.scale.setScalar($(.7,1)),r.add(i)}}let R=e(new Po(new Va([new G(-.16,0),new G(.16,0),new G(0,-.32)]))),ee=[v[0],v[3],v[2]].map(t=>{let n=t.clone();return n.side=2,e(n)});for(let e of[-3,-6.8,-10.4]){let t=0;for(let n=C+.4;n<w-.3;n+=.45){let r=.5*(1-(n/w)**2);s(R,ee[t++%ee.length],[n,4.6-r,e],l)}}let te=e(new Io(.05,8,6));for(let e=C+.2;e<w;e+=.35){let t=D-.45-.15*Math.abs(Math.sin(e/1.5*Math.PI));s(te,yd(S),[e,t,T+.08],l)}let ne=[];for(let[e,t]of[[-3.5,-3.8],[3.5,-3.8],[0,-7.2],[-4,-10.6],[4,-10.6]]){let n=4.1;s(new Z(.01,.01,D-n-.25,4),_.chain,[e,(D+n+.25)/2,t],l),s(new X(.34,.04,.34),_.black,[e,4.34,t],l),s(new X(.34,.04,.34),_.black,[e,3.8599999999999994,t],l);let r=s(new X(.26,.44,.26),_.lanternGlass,[e,n,t],l);ne.push(r)}for(let[t,n]of[[-3.5,-3.8],[3.5,-3.8],[0,-9.5]]){let i=e(new Ps(0xffb868,5,11,1.4));i.position.set(t,3.9,n),r.add(i)}for(let e of[-1,1])for(let t=0;t<7;t++){let n=M();n.position.set(e*$(5.2,6.6),t<4?0:.32,$(-1.2,.4)),n.rotation.y=$(0,Math.PI*2),n.scale.setScalar($(1.2,1.8)),r.add(n)}r.add(new bs(0xffe2b8,3810840,.75));let z=e(new Ls(0xffe2bc,1.5));z.position.set(3,9,6),z.target.position.set(0,.5,-6),z.castShadow=!0,z.shadow.mapSize.set(2048,2048),Object.assign(z.shadow.camera,{left:-12,right:12,top:12,bottom:-12,near:1,far:40}),z.shadow.bias=-8e-4,r.add(z,z.target);let B=new K(0,1,0),V=new Xn,H=3.2,re=w-.5,ie=T+.4;function ae(e,t,n){return n.set(Math.min(re,Math.max(-re,e.x0+e.vx*t)),e.y0+e.vy*t-.5*H*t*t,Math.max(e.zStop,e.z0+e.vz*t))}function oe(e,t){let n=new K(t.x,0,t.z);n.lengthSq()<1e-6&&n.set(0,0,-1),n.normalize().applyAxisAngle(B,$(-.5,.5));let r=new K().crossVectors(B,n).normalize();n.multiplyScalar(2.4*$(.45,1.3));let i=e.quaternion.clone();e.quaternion.setFromAxisAngle(r,Math.PI/2).multiply(i),e.updateMatrixWorld(!0),V.setFromObject(e);let a=e.getWorldPosition(new K).y-V.min.y;e.quaternion.copy(i),e.updateMatrixWorld(!0);let o={t:0,axis:r,q0:i,x0:e.position.x,y0:e.position.y,z0:e.position.z,vy:2.8*$(.85,1.15),vx:n.x,vz:n.z,zStop:ie,turn:Math.PI/2+Math.PI*2*(Math.random()<.5?1:-1)},s=new K,c=0,l=o.z0;for(;c<5;){c+=.01,ae(o,c,s);let e=Kp(s.x,s.z)+a;if(o.vy-H*c>0||s.y>e)l=s.z;else if(e-s.y>.1&&o.zStop<l)o.zStop=l;else break}o.flight=c,o.y1=Kp(s.x,s.z)+a,e.userData.knock=o,e.userData.riding=!1}let se=new K;function ce(e){let t=e.userData.line,n=Vp.find(t=>Math.abs(e.position.z-t.beltZ)<Wp);e.userData.riding=!!n,e.userData.line=n??null,n&&Object.assign(e.userData,{beltZ:n.beltZ,baseY:n.floor+Up+.02}),t&&t!==n&&A(t,C+.3)}function le(e,t){let n=e.userData.knock;if(n){n.t=Math.min(n.flight,n.t+t);let r=n.t/n.flight,i=1-(1-r)**2;e.quaternion.setFromAxisAngle(n.axis,n.turn*i).multiply(n.q0),e.position.copy(ae(n,n.t,se)),r>=1&&(e.position.y=n.y1,e.userData.knock=null,ce(e))}else e.userData.riding&&(e.position.x+=Gp*t,e.position.x>w-.3&&(e.position.x=C+.3,e.quaternion.copy(e.userData.upright),j(e,e.userData.line)))}return{group:r,riders:k,knock:oe,windowPanes:N.flatMap(e=>e.panes.map(e=>e.mesh)),breakPane(e,t){return N.find(t=>t.panes.includes(e)).breakPane(e,t)},warmup(){N.forEach(e=>e.warmup())},update(e,t){N.forEach(n=>n.update(e,t)),p.offset.x-=Gp*e*p.repeat.x/O;for(let t=0;t<k.length;t++)le(k[t],e);g.offset.y+=e*.12,g.offset.x=Math.sin(t*.5)*.05,L.rotation.z=-t*.6,I.rotation.z=-t*.05,ne.forEach((e,n)=>e.scale.setScalar(1+.03*Math.sin(t*9+n*2)))}}}var Jp=0xf2c29b,Yp=new J(0xff5a4a);function Xp(e){let t=t=>e(new Yo({roughness:.75,...t})),n=e(Mf(32,64,(e,t,n)=>{for(let r=0;r<n;r+=16)e.fillStyle=`#ffffff`,e.fillRect(0,r,t,8),e.fillStyle=`#d7263d`,e.fillRect(0,r+8,t,8)},{repeat:[2,2]})),r={green:t({color:2067013}),red:t({color:0xc8202e}),white:t({color:0xf6f2ea,roughness:.95}),belt:t({color:1710618}),gold:t({color:0xe0b24a,metalness:.7,roughness:.35}),stripes:t({map:n}),shoe:t({color:5909782}),cheek:t({color:0xff8f8f,roughness:.6}),wood:t({color:9067051}),steel:t({color:0x9aa0a8,metalness:.8,roughness:.3}),black:e(new si({color:1118481})),shine:e(new si({color:0xffffff})),teeth:e(new si({color:0xb8b09e}))},i=new Va;i.moveTo(-1,.3),i.quadraticCurveTo(-.95,.6,-.72,.35),i.quadraticCurveTo(0,.1,.72,.35),i.quadraticCurveTo(.95,.6,1,.3),i.lineTo(.95,-.35),i.quadraticCurveTo(0,-.7,-.95,-.35),i.closePath();let a={sphere:e(new Io(1,20,14)),cyl:e(new Z(1,1,1,14)),cone:e(new ca(1,1,14)),box:e(new X(1,1,1)),circle:e(new sa(1,24)),plane:e(new Mo(1,1)),torus:e(new Ro(1,.3,8,20)),tunic:e(new Z(.17,.27,.5,16)),smile:e(new Po(i))};function o(e,t,n,r,i,a){let o=new Y(t,n);return o.scale.set(...r),o.position.set(...i),a&&o.rotation.set(...a),o.castShadow=!0,o.receiveShadow=!0,e.add(o),o}function s(t=0){let n=t%3==2?r.red:r.green,i=n===r.red?r.green:r.red,s=e(new Yo({color:Jp,roughness:.7})),c=new q,l=new q;c.add(l);let u=[],d=[];for(let e of[-1,1]){let t=new q;t.position.set(e*.08,.24,0),l.add(t),o(t,a.cyl,r.stripes,[.055,.24,.055],[0,-.12,0]);let n=new q;n.position.set(0,-.205,.04),t.add(n),o(n,a.sphere,r.shoe,[.07,.05,.13],[0,0,0]),o(n,a.sphere,r.shoe,[.03,.03,.03],[0,.04,.13]),u.push(n),d.push(t)}o(l,a.tunic,n,[1,1,1],[0,.48,0]),o(l,a.cyl,r.belt,[.24,.05,.24],[0,.4,0]),o(l,a.box,r.gold,[.08,.06,.02],[0,.4,.24]),o(l,a.torus,r.white,[.17,.17,.17],[0,.73,0],[Math.PI/2,0,0]);let f=e=>{let t=new q;return t.position.set(e*.2,.66,0),l.add(t),o(t,a.cyl,n,[.045,.3,.045],[0,-.15,0]),o(t,a.torus,r.white,[.05,.05,.05],[0,-.29,0],[Math.PI/2,0,0]),o(t,a.sphere,s,[.055,.055,.055],[0,-.33,0]),t},p=f(-1),m=f(1),h=new q;h.position.set(0,-.33,0),m.add(h),o(h,a.cyl,r.wood,[.015,.22,.015],[0,0,.09],[Math.PI/2,0,0]),o(h,a.box,r.steel,[.1,.05,.05],[0,0,.2]);let g=new q;g.position.set(0,.98,0),l.add(g),o(g,a.sphere,s,[.24,.23,.23],[0,0,0]);let _=new q;g.add(_);for(let e of[-1,1])o(g,a.cone,s,[.055,.2,.04],[e*.25,.04,-.01],[0,0,-e*1.2]),o(_,a.sphere,r.black,[.03,.04,.02],[e*.08,.05,.215]),o(_,a.sphere,r.shine,[.01,.012,.01],[e*.08+.01,.065,.232]),o(g,a.sphere,r.cheek,[.05,.035,.02],[e*.12,-.05,.195]);o(g,a.sphere,s,[.04,.035,.035],[0,-.005,.235]);let v=o(g,a.box,r.black,[.07,.015,.01],[-.085,.115,.215]),y=o(g,a.box,r.black,[.07,.015,.01],[.085,.115,.215]),b=o(g,a.circle,r.black,[.075,.055,1],[0,-.1,.214],[.43,0,0]),x=o(g,a.plane,r.black,[.1,.018,1],[0,-.1,.214],[.43,0,0]),S=o(g,a.smile,r.black,[.075,.065,1],[0,-.095,.225],[.43,0,0]);o(S,a.smile,r.teeth,[.88,.65,1],[0,0,.002]);for(let e of[-.6,-.2,.2,.6])o(S,a.plane,r.black,[.025,.5,1],[e,-.06,.004]);o(S,a.plane,r.black,[1.68,.025,1],[0,-.06,.005]),S.traverse(e=>e.castShadow=!1),b.castShadow=x.castShadow=!1,S.visible=!1;let C=new q;return C.position.set(0,.17,0),g.add(C),o(C,a.torus,r.white,[.2,.2,.25],[0,0,0],[Math.PI/2,0,0]),o(C,a.cone,i,[.2,.5,.2],[.05,.25,0],[0,0,-.3]),o(C,a.sphere,r.white,[.06,.06,.06],[.2,.47,0]),{root:c,body:l,head:g,armL:p,armR:m,hammer:h,hat:C,shoes:u,legs:d,stepPhase:$(0,10),lastX:null,shuffle:0,browL:v,browR:y,mouthOpen:b,mouthClosed:x,mouthSmile:S,eyes:_,skin:s,phase:$(0,10),clock:$(0,10),facing:Math.PI,flinch:0,jolt:0,joltClock:0,joltX:0,joltZ:0}}return{make:s}}function Zp(e,t,n,{desperation:r=0}={}){e.clock+=n;let i=e.clock+e.phase,a=t===`work`?Math.PI:0,o=Math.abs(a-e.facing);e.facing+=(a-e.facing)*Math.min(1,n*12),e.root.rotation.y=e.facing;let s=o>.3?.07:0,c=0,l=0,u=!1,d=1,f=0,p=0;if(e.armL.rotation.set(0,0,0),e.armR.rotation.set(0,0,0),e.head.rotation.set(0,0,0),t===`work`)e.armR.rotation.x=-(1+.6*Math.max(0,Math.sin(i*12))),e.armL.rotation.x=-1,e.armL.rotation.z=.15,e.head.rotation.x=.25+.04*Math.sin(i*12);else if(t===`hungry`||t===`panic`){let n=t===`panic`?1:r,a=10+20*n,o=.35+.5*n;e.armR.rotation.z=2.5+o*Math.sin(i*a),e.armL.rotation.z=-(2.5+o*Math.sin(i*a+Math.PI)),e.head.rotation.z=.12*Math.sin(i*a*.5),s=Math.max(s,Math.abs(Math.sin(i*a*.5))*(.03+.12*n)),l=n>.5?(n-.5)*.06:0,u=!0,d=1+.4*n,f=.4+.25*n,p=n*.7}else t===`munch`?(u=Math.sin(i*30)>0,e.armL.rotation.x=e.armR.rotation.x=-.5,e.armL.rotation.z=-.3,e.armR.rotation.z=.3,e.head.rotation.x=.08*Math.sin(i*30),f=-.2):t===`dance`&&(s=Math.abs(Math.sin(i*7))*.22,c=Math.sin(i*3.5)*.25,e.armR.rotation.z=2.3+.4*Math.sin(i*7),e.armL.rotation.z=-(2.3+.4*Math.sin(i*7+Math.PI)),e.head.rotation.z=.15*Math.sin(i*3.5),f=0);e.flinch>0&&(e.flinch=Math.max(0,e.flinch-n*3),e.head.rotation.z+=Math.sin(e.clock*40)*.25*e.flinch);let m=0,h=0;if(e.jolt>0){e.jolt=Math.max(0,e.jolt-n*2.5),e.joltClock+=n;let t=.16*e.jolt*Math.cos(e.joltClock*28);m=e.joltZ*t,h=-e.joltX*t}let g=e.root.position.x,_=e.lastX===null||n<=0?0:Math.abs(g-e.lastX)/n;e.lastX=g;let v=Math.min(1,Math.sqrt(_/1.2));e.shuffle+=(v-e.shuffle)*Math.min(1,n*8);let y=e.shuffle;e.stepPhase+=n*(7+13*y),e.legs.forEach((t,n)=>{let r=n===0?-1:1,i=y*Math.max(0,Math.sin(e.stepPhase+n*Math.PI));t.rotation.set(-.35*i,0,r*.45*i),e.shoes[n].rotation.set(-.5*i,0,0)}),h+=.07*y*Math.sin(e.stepPhase),s+=.025*y*Math.abs(Math.sin(e.stepPhase)),e.body.rotation.set(m,0,h),e.body.position.set(c+(l?$(-l,l):0),s,0);let b=t===`dance`;e.mouthOpen.visible=u,e.mouthClosed.visible=!u&&!b,e.mouthSmile.visible=b,e.mouthOpen.scale.set(.075*d,.055*d,1),e.browL.rotation.z=f,e.browR.rotation.z=-f,e.skin.color.setHex(Jp).lerp(Yp,p)}function Qp({tone:e,burst:t}){return{windowShatter(){e({type:`triangle`,from:680,to:430,dur:.045,vol:.24}),e({type:`sine`,from:220,to:160,dur:.055,vol:.16}),t({dur:.035,vol:.24,freq:1900,type:`bandpass`,q:.8}),t({dur:.065,vol:.28,freq:3200,type:`highpass`,q:.7,delay:.012}),t({dur:.17,vol:.1,freq:5e3,type:`bandpass`,q:1.5,delay:.04}),[2650,3420,4200,3150,5100].forEach((t,n)=>{let r=t*(.97+Math.random()*.06);e({type:`sine`,from:r,to:r*.94,dur:.045+Math.random()*.035,vol:.032,delay:.04+n*.018})})},whoosh(){t({dur:.18,vol:.18,freq:1400,type:`bandpass`,q:1.2})},hungry(){e({type:`square`,from:620,to:900,dur:.1,vol:.06}),e({type:`square`,from:900,to:700,dur:.12,vol:.06,delay:.12})},munch(){for(let e=0;e<6;e++)t({dur:.05,vol:.28,freq:2400+Math.random()*1500,type:`bandpass`,q:1.5,delay:e*.1});e({type:`sine`,from:500,to:800,dur:.15,vol:.12,delay:.62})},bonk(){e({type:`sine`,from:300,to:700,dur:.15,vol:.25}),t({dur:.04,vol:.2,freq:3e3})},clatter(){e({type:`triangle`,from:520,to:260,dur:.08,vol:.18}),t({dur:.06,vol:.18,freq:1800,type:`bandpass`,q:3}),t({dur:.05,vol:.14,freq:1200,type:`bandpass`,q:3,delay:.3})},crumble(){t({dur:.08,vol:.15,freq:4e3})},pop(){t({dur:.35,vol:.65,freq:1600}),e({type:`sine`,from:140,to:40,dur:.35,vol:.45}),e({type:`triangle`,from:1400,to:300,dur:.4,vol:.12,delay:.03})},land(){t({dur:.15,vol:.35,freq:600}),e({type:`sine`,from:200,to:90,dur:.12,vol:.25})}}}var $p=t({default:()=>mm}),em=new K(0,2.3,5),tm=new K(0,1.2,-6),nm=[.25,.5],rm=3,im=3,am=16,om=1.8,sm=.15,cm=3,lm=.15,um=.24,dm=.26,fm=.3,pm=.2,mm={id:`hungry-elves`,order:30,title:`SUSTENANCE`,recap:{earned:`Sustaining`,penalized:`Starving`},outdoors:!1,bloom:{strength:.55,radius:.5,threshold:.92},shotSound:!1,tuning(e=0){return{duration:25,quota:Math.round(Pd(e,6,6.6,13)),patience:Pd(e,6,5.74,2.8),swayRange:Pd(e,.08,.122,.65),swaySpeed:Pd(e,.9,1.05,2.8),pointsPerFeed:100,explosionPenalty:50}},create(e){return hm(e)}};function hm({scene:e,root:t,camera:n,sfx:r,params:i,setGoal:a,award:o,penalize:s}){let c=Td(),l=Qp(r),u=qp({track:c,scene:e});t.add(u.group),n.position.copy(em),n.lookAt(tm);let d=jf(t,{floorY:(e,t)=>Kp(e,t)}),f=Wf(t,c,{max:160}),p=vp({root:t,camera:n,track:c}),m=Xp(c),h=e=>c(new Yo({roughness:.7,...e})),g={cookie:c(new Z(.09,.09,.024,20)),icing:c(new Z(.076,.076,.008,20)),sprinkle:c(new X(.024,.007,.008)),crumb:c(new Lo(.022)),confetti:c(new Mo(.06,.09))},_={cookie:h({color:0xe6c08a}),icings:[0xffffff,0xffb3d1,0xb3dcff].map(e=>h({color:e,roughness:.4})),sprinkles:[0xd7263d,2071893,2781147,0xf2c14e].map(e=>h({color:e})),confetti:[0xd7263d,2071893,0xf2c14e,0xffffff].map(e=>h({color:e,side:2}))},v=[];Vp.forEach((e,t)=>e.xs.forEach((n,r)=>v.push({home:new K(n,e.floor,e.elfZ),variant:t*4+r,center:r===1||r===2})));function y(e,r=!1){let i=m.make(e.variant+Math.floor($(0,3)));i.root.position.copy(e.home),i.root.visible=e.center||n.aspect>=1,r&&(i.root.position.y+=4.5),t.add(i.root),Object.assign(e,{elf:i,mode:r?`drop`:`work`,t:0,vy:0})}v.forEach(e=>y(e));let b=0,x=0,S=0,C=.5,w=-1,T=null,E=[],D=()=>a(`${b} / ${i.quota}`);D();function O(e,{count:t,mats:n,geo:r,speed:i=4,up:a=3,life:o=[1.5,2.5]}){for(let s=0;s<t;s++){let t=new Y(r,yd(n));t.position.copy(e),t.castShadow=!0;let s=new K().randomDirection().multiplyScalar($(.3,1)*i);d.add(t,{vel:{x:s.x,y:s.y+a,z:s.z},spin:Ed(14),life:$(...o),bounce:.25,shrinkAt:.5})}}function k(e){let n=e.elf,r=n.root.position.clone().add(new K(0,.65,0));for(let e of[n.hat,...n.shoes,n.hammer])t.attach(e),d.add(e,{vel:{x:$(-3,3),y:$(4,8),z:$(-1,3)},spin:Ed(14),life:4,bounce:.35});t.remove(n.root);for(let e=0;e<14;e++)f.emit(r.clone().add(new K($(-.3,.3),$(-.3,.4),$(-.3,.3))),{vel:new K().randomDirection().multiplyScalar($(.5,2)),size:$(.4,.7),grow:2.5,life:$(.6,1.1),color:yd([0x9a9590,0xc9c4bc,7301734]),drag:2,gravity:-.6});O(r,{count:30,mats:_.confetti,geo:g.confetti,speed:5,up:3,life:[2,3.5]}),p.flash(r,0xffa040,25),p.ring(r,0xffd27a,1.3),p.core(r,0xffe2a0,.45),p.sparkles(r,0xffd27a,40,4),l.pop(),S=Math.max(S,.05),Object.assign(e,{elf:null,mode:`gone`,t:0})}function A(){let e=new q,t=new Y(g.cookie,_.cookie),n=new Y(g.icing,yd(_.icings));n.position.y=.014,e.add(t,n);for(let t=0;t<6;t++){let t=new Y(g.sprinkle,yd(_.sprinkles)),n=$(0,Math.PI*2),r=$(0,.06);t.position.set(Math.cos(n)*r,.02,Math.sin(n)*r),t.rotation.y=$(0,Math.PI),e.add(t)}return e.traverse(e=>e.castShadow=!0),e}function j(e){let r=new K().setFromMatrixColumn(n.matrixWorld,1),i=n.position.clone().addScaledVector(r,-.2).addScaledVector(e.direction,.5),a=A();a.position.copy(i),a.rotation.set($(0,6),$(0,6),0),t.add(a),E.push({obj:a,vel:e.direction.clone().multiplyScalar(am),spin:Ed(10),life:0,prev:i.clone(),bonkCooldown:0}),l.whoosh()}function M(e){E.splice(E.indexOf(e),1),t.remove(e.obj)}function N(e,t){M(e),O(t,{count:6,mats:[_.cookie],geo:g.crumb,speed:1.5,up:1.5,life:[1,1.8]}),l.crumble()}let P=new K,F=new K;function I(e,t,n){F.subVectors(t,e);let r=F.lengthSq()||1e-9,i=xd(P.subVectors(n,e).dot(F)/r,0,1);return P.copy(e).addScaledVector(F,i),P.distanceTo(n)}function L(e,t){let n=e.elf.mouthOpen.getWorldPosition(new K);M(t),Object.assign(e,{mode:`munch`,t:0}),b+=1,D(),o(i.pointsPerFeed,void 0,n),l.munch(),O(n,{count:10,mats:[_.cookie],geo:g.crumb,speed:1.2,up:1.2,life:[1,1.8]}),p.sparkles(n,0xffe08a,24,2)}let R=new K(0,1,0);function ee(e,t,n,r,i){let a=new K(e.vel.x,0,e.vel.z).normalize().applyAxisAngle(R,-r.root.rotation.y);Object.assign(r,{jolt:1,joltClock:0,joltX:a.x,joltZ:a.z}),i&&(r.flinch=1);let o=e.obj.position.clone().sub(t).normalize();e.obj.position.copy(t).addScaledVector(o,n+.01),e.vel.reflect(o).multiplyScalar(.4),e.vel.y=Math.max(e.vel.y,1),e.bonkCooldown=.15,l.bonk()}let te=new K,ne=new K,z=new K;function B(e){let t=e.prev,n=e.obj.position;for(let r of v){let i=r.elf;if(i&&i.root.visible&&r.mode!==`drop`){if(r.mode===`hungry`&&(i.mouthOpen.getWorldPosition(ne),I(t,n,ne)<um))return L(r,e),!0;if(!(e.bonkCooldown>0)){if(i.head.getWorldPosition(te),I(t,n,te)<dm)return ee(e,te,dm,i,!0),!1;if(z.copy(i.root.position).add(i.body.position).setY(i.root.position.y+i.body.position.y+.45),I(t,n,z)<fm)return ee(e,z,fm,i,!1),!1}}}return!1}let V=new K;function H(e){for(let t of u.riders)if(V.copy(t.position),V.y+=.13,I(e.prev,e.obj.position,V)<pm)return u.knock(t,e.vel),l.clatter(),N(e,e.obj.position.clone()),!0;return!1}let re=new rc,ie=new K;function ae(e){ie.subVectors(e.obj.position,e.prev);let n=ie.length();if(n===0)return!1;re.set(e.prev,ie.divideScalar(n)),re.far=n;let r=re.intersectObjects(u.windowPanes,!1)[0];return r?(u.breakPane(r.object.userData.pane,{root:t,fx:d})&&l.windowShatter(),N(e,r.point),!0):!1}function oe(e){for(let t of[...E]){if(t.prev.copy(t.obj.position),t.vel.multiplyScalar(Math.max(0,1-sm*e)),t.vel.y-=om*e,t.obj.position.addScaledVector(t.vel,e),t.obj.rotation.x+=t.spin.x*e,t.obj.rotation.y+=t.spin.y*e,t.obj.rotation.z+=t.spin.z*e,t.life+=e,t.bonkCooldown-=e,B(t)||H(t)||ae(t))continue;let n=t.obj.position;(n.y<Kp(n.x,n.z)||n.z<Bp.back||Math.abs(n.x)>Bp.right||t.life>cm)&&N(t,n.clone().setY(Math.max(n.y,Kp(n.x,n.z)+.02)))}}function se(e,t){let r=n.aspect<1;for(let e of v)e.elf&&(e.elf.root.visible=!r||e.center),r&&!e.center&&e.mode===`hungry`&&Object.assign(e,{mode:`work`,t:0});if(t&&!T){let t=v.filter(e=>e.mode===`hungry`).length;if(t<rm&&(C-=e),C<=0&&t<rm){let e=v.filter(e=>e.mode===`work`&&e.elf.facing>3&&(!r||e.center));e.length&&(Object.assign(yd(e),{mode:`hungry`,t:0}),l.hungry()),C=$(...nm)}}for(let n of v){if(r&&!n.center)continue;if(n.t+=e,n.mode===`gone`){t&&!T&&n.t>im&&y(n,!0);continue}let a=n.elf;if(T||(a.root.position.x=n.home.x+Math.sin(x*i.swaySpeed+a.phase)*i.swayRange),n.mode===`drop`){if(n.vy-=20*e,a.root.position.y+=n.vy*e,a.root.position.y<=n.home.y){a.root.position.y=n.home.y,Object.assign(n,{mode:T===`win`?`dance`:`work`,t:0});for(let e=0;e<8;e++)f.emit(n.home.clone().add(new K($(-.3,.3),.1,$(-.3,.3))),{vel:{x:$(-1.5,1.5),y:$(.3,1),z:$(-1.5,1.5)},size:.3,grow:2,life:.6,color:0xd8cbb8});l.land()}Zp(a,`work`,e)}else if(n.mode===`hungry`&&t&&n.t>=i.patience){let e=a.head.getWorldPosition(new K);k(n),s(i.explosionPenalty,void 0,e)}else n.mode===`panic`&&n.t>=n.explodeAt?k(n):(n.mode===`munch`&&n.t>.8&&Object.assign(n,{mode:`work`,t:0}),Zp(a,n.mode,e,{desperation:n.mode===`hungry`?Math.min(1,n.t/i.patience):0}))}}return{update(e,t){x+=e,u.update(e,x),se(e,t),oe(e),d.update(e),f.update(e),p.update(e),S*=Math.exp(-10*e),n.position.set(em.x+$(-1,1)*S,em.y+$(-1,1)*S,em.z),n.lookAt(tm)},shoot(e){x-w<lm||(w=x,j(e.ray))},onEnd(e){T=e?`win`:`lose`;let t=v.filter(e=>e.elf?.root.visible&&e.mode!==`drop`);e?t.forEach(e=>Object.assign(e,{mode:`dance`,t:0})):bd(t).forEach((e,t)=>Object.assign(e,{mode:`panic`,t:0,explodeAt:.8+t*.13}))},warmup(){u.warmup();let e=new K(0,-20,0),n=m.make();Zp(n,`dance`,0),n.root.position.copy(e),t.add(n.root);let r=A();r.position.copy(e),t.add(r);for(let n of[_.cookie,..._.confetti]){let r=new Y(g.crumb,n);r.position.copy(e),t.add(r)}f.emit(e),p.ring(e,0xffffff),p.core(e,0xffffff),p.sparkles(e,0xffffff,4,1)},isComplete:()=>b>=i.quota,result:()=>({passed:b>=i.quota}),dispose(){c.disposeAll()}}}function gm(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new kr;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=_m(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=_m(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function _m(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new mr(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}var vm=18,ym=.25,bm=.15,xm=.38,Sm=3.2,Cm=.5,wm=.45;function Tm(e,t,n){let r=0,i=1;for(let a of[`x`,`y`,`z`]){let o=t[a]-e[a];if(Math.abs(o)<1e-9){if(e[a]<n.min[a]||e[a]>n.max[a])return null}else{let t=(n.min[a]-e[a])/o,s=(n.max[a]-e[a])/o;if(r=Math.max(r,Math.min(t,s)),i=Math.min(i,Math.max(t,s)),r>i)return null}}return r}function Em(e){let t=[],n=[],r=new Qt,i=new K,a=new K;function o(e,t){e.position.set(0,0,0),e.rotation.set(0,0,0),e.scale.set(1,1,1),e.updateMatrixWorld(!0);let n=new Xn().setFromObject(e);return n.isEmpty()?t.clone():n.expandByScalar(wm)}function s(r,i,a,s=null,c=null){let l=c??[i],u=l.map(e=>{let t=e.clone(!0);return t.name=`${r}-debris`,t.visible=!1,t});i.updateWorldMatrix(!0,!1);let d={kind:r,object:i,box:a,block:s,pieces:l,ghosts:u,hit:!1,previous:i.matrixWorld.clone(),current:i.matrixWorld.clone(),debris:[]};return d.debris=u.map((t,r)=>{let i=c?o(t,a):a.clone();e.add(t);let s={prop:d,index:r,ghost:t,box:i,active:!1,vel:new K,spin:new K,life:0,baseScale:new K(1,1,1),previous:new Qt,current:new Qt};return n.push(s),s}),t.push(d),d}function c(){for(let e of t)e.object.updateWorldMatrix(!0,!1),e.previous.copy(e.object.matrixWorld)}function l(e,o){let s=null,c=1/0;for(let n of t){if(n.hit||(n.object.updateWorldMatrix(!0,!1),n.current.copy(n.object.matrixWorld),i.setFromMatrixPosition(n.previous).distanceTo(a.setFromMatrixPosition(n.current))>40))continue;i.copy(e).applyMatrix4(r.copy(n.previous).invert()),a.copy(o).applyMatrix4(r.copy(n.current).invert());let t=Tm(i,a,n.box);t!==null&&t<c&&(s={kind:n.kind,target:n,debris:null,t},c=t)}for(let t of n){if(!t.active||t.ghost.scale.x<.05)continue;t.ghost.updateWorldMatrix(!0,!1),t.current.copy(t.ghost.matrixWorld),i.copy(e).applyMatrix4(r.copy(t.previous).invert()),a.copy(o).applyMatrix4(r.copy(t.current).invert());let n=Tm(i,a,t.box);n!==null&&n<c&&(s={kind:t.prop.kind,target:t.prop,debris:t,t:n},c=n)}return s&&(s.point=e.clone().lerp(o,s.t)),s}function u(t,n){let i=n.clone().setY(0).normalize();if(t.debris){let e=t.debris,n=e.prop.kind===`car`;e.ghost.scale.copy(e.baseScale),e.ghost.visible=!0,e.active=!0,e.life=Sm,e.vel.set(e.vel.x*.25+i.x*19,Math.max(e.vel.y*.3,0)+(n?12:11),e.vel.z*.25+i.z*19),e.spin.copy(Ed(n?8:13)),e.ghost.updateWorldMatrix(!0,!1),e.previous.copy(e.ghost.matrixWorld),e.current.copy(e.ghost.matrixWorld);return}let a=t.target;a.hit=!0,e.updateWorldMatrix(!0,!1);let o=r.copy(e.matrixWorld).invert().clone();a.pieces.forEach((e,t)=>{e.updateWorldMatrix(!0,!1);let n=a.debris[t],s=n.ghost;r.copy(o).multiply(e.matrixWorld).decompose(s.position,s.quaternion,s.scale),s.visible=!0,n.active=!0,n.life=Sm,n.baseScale.copy(s.scale);let c=a.kind===`snowman`?(t-1)*7:0;n.vel.set(i.x*(19+t*3)+i.z*c,a.kind===`car`?12:9+t*4,i.z*(19+t*3)-i.x*c),n.spin.copy(Ed(a.kind===`car`?6:11)),s.updateWorldMatrix(!0,!1),n.previous.copy(s.matrixWorld),n.current.copy(s.matrixWorld)}),a.object.visible=!1}function d(e){for(let n of t)n.block===e&&(n.hit=!1,n.object.visible=!0)}function f(e,t){for(let r of n){if(!r.active)continue;let n=r.ghost;n.updateWorldMatrix(!0,!1),r.previous.copy(n.matrixWorld),n.position.z+=t,r.vel.multiplyScalar(Math.max(0,1-bm*e)),r.vel.y-=vm*e,n.position.addScaledVector(r.vel,e),n.rotation.x+=r.spin.x*e,n.rotation.y+=r.spin.y*e,n.rotation.z+=r.spin.z*e,n.position.y<ym&&(n.position.y=ym,r.vel.y<0&&(r.vel.y=-r.vel.y*xm),r.vel.x*=.6,r.vel.z*=.6,r.spin.multiplyScalar(.5)),r.life-=e,r.life<Cm&&n.scale.copy(r.baseScale).multiplyScalar(Math.max(0,r.life/Cm)),r.life<=0&&(r.active=!1,n.visible=!1),n.updateWorldMatrix(!0,!1),r.current.copy(n.matrixWorld)}}function p(){for(let e of t)for(let t of e.ghosts)t.visible=!0}return{registerProp:s,beginFrame:c,findHit:l,hit:u,resetBlock:d,update:f,warmup:p,props:t}}var Dm=[0xff4545,4784006,0xffce55,7387903],Om=.12,km=2,Am=new J(6911880),jm=new J(0xc9d6e8),Mm=.45,Nm=Math.PI/6,Pm=Math.PI*2,Fm=(e,t)=>e-t*Math.round(e/t),Im=(e,t,n,r)=>Math.hypot(Fm(e-n,256),Fm(t-r,169));function Lm(e){let t=Math.sin(e*127.1+311.7)*43758.5453;return(t-Math.floor(t))*2-1}function Rm(e){let t=e>>>0,n=()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296};return n.range=(e,t)=>e+(t-e)*n(),n.pick=e=>e[Math.floor(n()*e.length)],n}var zm={u:98,v:70,plaza:11,ring:14.5};function Bm(){let e=[],t=(t,n,r,i=0,a=169)=>{let o=[];for(let e=i;e<a;e+=2)o.push([t(e),(e%169+169)%169]);e.push({pts:o,closed:i===0&&a===169,half:n,kind:r})},n=(t,n,r)=>{let i=[];for(let e=0;e<256;e+=2)i.push([e,t(e)]);e.push({pts:i,closed:!0,half:n,kind:r})};t(e=>34+4.5*Math.sin(Pm*e/169)+2*Math.sin(2*Pm*e/169+1),3.1,`avenue`),t(e=>zm.u+4.5*Math.sin(Pm*(e-zm.v)/169),3,`avenue`,zm.v+zm.ring,zm.v+169-zm.ring+.5),t(e=>162+4.5*Math.sin(Pm*e/169+2.1),3.1,`avenue`),t(e=>226+4.5*Math.sin(2*Pm*e/169+.7),3,`avenue`),n(e=>28+5*Math.sin(Pm*e/256+.5)+2*Math.sin(3*Pm*e/256),2.9,`street`),n(e=>112+6*Math.sin(2*Pm*e/256+1.7),2.9,`street`);{let t=[];for(let e=0;e<40;e++)t.push([zm.u+Math.sin(Pm*e/40)*zm.ring,zm.v+Math.cos(Pm*e/40)*zm.ring]);e.push({pts:t,closed:!0,half:3,kind:`ring`})}let r=(t,n)=>{let r=e[t],i=Math.round(n/2)%r.pts.length,a=r.pts[i],o=r.pts[(i+1)%r.pts.length],s=Fm(o[0]-a[0],256),c=Fm(o[1]-a[1],169),l=Math.hypot(s,c);return{p:a,t:[s/l,c/l]}},i=(t,n,i,a,o)=>{let{p:s,t:c}=r(t,n),l=[-c[1]*i,c[0]*i],u=[];for(let e=0;e<=a+.01;e+=2){let t=e/a,n=o*t*t;u.push([s[0]+l[0]*e+c[0]*n,s[1]+l[1]*e+c[1]*n])}let d=u[u.length-1];e.push({pts:u,closed:!1,half:2.5,kind:`cul`,bulb:{u:d[0],v:d[1],r:7}})};return[66,130,194,258].forEach((e,t)=>{let n=t%2?1.5:-1.5;i(4,e+2,1,25,n),i(5,e-2,-1,22,-n),i(5,e+2,1,25,-n),i(4,e-2,-1,22,n)}),e}function Vm(e){let t=Array.from({length:704},()=>[]),n=(e,n,r,i)=>{let a=Math.floor((e%256+256)%256/8),o=Math.floor((n%169+169)%169/8);t[o%22*32+a%32].push({u:e,v:n,half:r,road:i})};return e.forEach((t,r)=>{let i=t.pts.length;for(let e=0;e<i;e++){let a=t.pts[e];if(n(a[0],a[1],t.half,r),t.closed||e<i-1){let o=t.pts[(e+1)%i];n(a[0]+Fm(o[0]-a[0],256)/2,a[1]+Fm(o[1]-a[1],169)/2,t.half,r)}}t.bulb&&n(t.bulb.u,t.bulb.v,t.bulb.r,e.length+r)}),{clearance(e,n,r=24,i=-1){let a=Math.floor(e/8),o=Math.floor(n/8),s=Math.ceil(r/8),c=1/0,l=-1;for(let r=-s;r<=s;r++)for(let u=-s;u<=s;u++){let s=((a+u)%32+32)%32,d=((o+r)%22+22)%22;for(let r of t[d*32+s]){if(r.road===i)continue;let t=Im(e,n,r.u,r.v)-r.half;t<c&&(c=t,l=r.road)}}return{distance:c,road:l}}}}function Hm(e,t,n,r){let i=new Map,a=new Qt,o=new Ot,s=new ln,c=new K,l=new K(1,1,1);return{add(e,t,u=[0,0,0],d=[0,0,0],f=null){if(e.index){let t=e;e=t.toNonIndexed(),t.dispose()}a.compose(c.set(...u),o.setFromEuler(s.set(...d)),l),f&&a.premultiply(f),e.applyMatrix4(a);let p=t.userData?.paint??t.userData?.glow;if(p){let i=e.attributes.position.count,a=new Float32Array(i*3);for(let e=0;e<i;e++)a.set([p.r,p.g,p.b],e*3);e.setAttribute(`color`,new mr(a,3)),t=t.userData.paint?n:r}i.has(t)||i.set(t,[]),i.get(t).push(e)},finish(){for(let[n,r]of i){let i=t(gm(r));for(let e of r)e.dispose();e.add(new Y(i,n))}},collect(){let e=new Map;for(let[t,n]of i){let r=[],i=[];for(let e of n){let t=e.attributes.position.array,n=e.attributes.color.array;for(let e=0;e<t.length;e++)r.push(t[e]),i.push(n[e]);e.dispose()}e.set(t,{pos:r,col:i})}return i.clear(),e}}}function Um(e,t){let n=6.5,r=1e-4,i=e.map(()=>new Map),a=(e,t)=>(i[e].has(t)||i[e].set(t,{pos:[],col:[]}),i[e].get(t)),o=(e,t,n)=>e.map((e,r)=>e+(t[r]-e)*n),s=(e,t,n)=>{let r=[],i=[];for(let a=0;a<3;a++){let s=e[a],c=e[(a+1)%3],l=s[t]-n,u=c[t]-n;if((l<=0?r:i).push(s),l<0&&u>0||l>0&&u<0){let e=o(s,c,l/(l-u));r.push(e),i.push(e)}}let a=e=>{let t=[];for(let n=1;n+1<e.length;n++)t.push([e[0],e[n],e[n+1]]);return t};return[...a(r),...a(i)]};return e.forEach((e,i)=>{for(let[o,{pos:c,col:l}]of e)for(let e=0;e<c.length;e+=9){let u=[[0,1,2].map(t=>[c[e+t*3],c[e+t*3+1],c[e+t*3+2],l[e+t*3],l[e+t*3+1],l[e+t*3+2]])],d=u[0].map(e=>e[0]),f=u[0].map(e=>e[2]),p=Math.min(...d),m=Math.max(...d),h=Math.min(...f),g=Math.max(...f);if(p>=-32.0001&&m<=32.0001&&h>=-6.5001&&g<=6.5001){let e=a(i,o);for(let t of u[0])e.pos.push(t[0],t[1],t[2]),e.col.push(t[3],t[4],t[5])}else{for(let e=Math.ceil((p-32)/64)*64+32;e<m-r;e+=64)e>p+r&&(u=u.flatMap(t=>s(t,0,e)));for(let e=Math.ceil((h-n)/13)*13+n;e<g-r;e+=13)e>h+r&&(u=u.flatMap(t=>s(t,2,e)));for(let e of u){let n=(e[0][0]+e[1][0]+e[2][0])/3,r=(e[0][2]+e[1][2]+e[2][2])/3,s=Math.round(n/64),c=Math.round(r/13),l=a(t(i,s,c),o);for(let t of e)l.pos.push(t[0]-s*64,t[1],t[2]-c*13),l.col.push(t[3],t[4],t[5])}}}}),i}function Wm(){let e=[];return{quad(t,n,r,i,a){e.push(t[0],a,t[1],n[0],a,n[1],r[0],a,r[1],t[0],a,t[1],r[0],a,r[1],i[0],a,i[1])},tri(t,n,r,i){e.push(t[0],i,t[1],n[0],i,n[1],r[0],i,r[1])},disc(t,n,r,i,a=20){for(let o=0;o<a;o++){let s=Pm*o/a,c=Pm*(o+1)/a;e.push(t,i,n,t+Math.sin(c)*r,i,n+Math.cos(c)*r,t+Math.sin(s)*r,i,n+Math.cos(s)*r)}},ring(e,t,n,r,i,a=24){for(let o=0;o<a;o++){let s=Pm*o/a,c=Pm*(o+1)/a,l=(n,r)=>[e+Math.sin(n)*r,t+Math.cos(n)*r];this.quad(l(s,n),l(s,r),l(c,r),l(c,n),i)}},geometry(){if(!e.length)return null;let t=new kr;t.setAttribute(`position`,new _r(e,3));let n=t.attributes.position.array;for(let e=0;e<n.length;e+=9)if((n[e+5]-n[e+2])*(n[e+6]-n[e])-(n[e+3]-n[e])*(n[e+8]-n[e+2])<0)for(let t=0;t<3;t++)[n[e+3+t],n[e+6+t]]=[n[e+6+t],n[e+3+t]];return t.setAttribute(`normal`,new _r(new Float32Array(n.length).map((e,t)=>+(t%3==1)),3)),t.setAttribute(`uv`,new _r(new Float32Array(n.length/3*2),2)),t}}}function Gm(e,t,n,r,i=!0){let a=r.color;e.add(new X(1.9,.75,4.2),a,[0,.72,0],[0,0,0],n),e.add(new X(1.7,.65,2.2),t.glass,[0,1.42,-.25],[0,0,0],n),e.add(new X(1.76,.14,2.05),t.snow,[0,1.8,-.25],[0,0,0],n);for(let r of[-.92,.92])for(let i of[-1.3,1.3])e.add(new Z(.38,.38,.3,8),t.tyre,[r,.38,i],[0,0,Math.PI/2],n);if(r.tree){for(let r=0;r<3;r++)e.add(new ca(.55-r*.1,1.1,6),t.pine,[0,2.15,-1.1+r*.75],[Math.PI/2,0,0],n);e.add(new X(1.8,.06,.12),t.red,[0,2.2,-.2],[0,0,0],n)}if(r.plow&&(e.add(new X(3,.9,.2),t.yellow,[0,.6,2.55],[0,.35,0],n),e.add(new X(2.6,.5,.5),t.snow,[.2,.4,2.95],[0,.35,0],n),i&&e.add(new X(.4,.3,.4),t.amberGlow,[0,2,-.25],[0,0,0],n)),r.taxi&&e.add(new X(.7,.25,.35),t.yellow,[0,1.98,-.25],[0,0,0],n),i)for(let r of[-.65,.65])e.add(new X(.42,.22,.1),t.headlight,[r,.8,2.12],[0,0,0],n),e.add(new X(.4,.2,.1),t.tailGlow,[r,.85,-2.12],[0,0,0],n)}function Km(e,t,n){let r=new q;r.name=`neighborhood`,r.rotation.y=Nm,e.add(r);let i=e=>t(new Yo({color:e,roughness:.9,flatShading:!0})),a=e=>t(new si({color:e})),o=t(new Yo({vertexColors:!0,roughness:.9,flatShading:!0})),s=t(new si({vertexColors:!0})),c=e=>({userData:{paint:new J(e)}}),l=(e,t,n)=>({userData:{glow:new J(e,t,n)}}),u={snow:c(0xddeaff),road:c(2571608),drive:c(5595770),bank:c(0xeef4ff),paving:c(0xb9c5d6),ice:c(0x9fd0f2),wood:c(6376002),trim:c(0xf1dfc8),brick:c(9588811),pine:c(1331780),pineLight:c(2059090),red:c(0xc43146),green:c(2591845),gold:c(0xe2b24a),yellow:c(0xf0c23a),orange:c(0xef7a24),black:c(1908519),tyre:c(1447709),glass:c(2240583),lamp:c(2896192),garageDoor:c(0xd8dde6),dash:c(0xe3c45a),white:c(0xf6f8ff),walls:[6388889,9330021,7113600,0xaa8867,8022682,0xb3a07a,6261404,0x9a5a4a,0xc9b9a0,7307098].map(c),roofs:[7022128,3099194,4864562,3818070,8014378].map(c),doors:[0xc43146,2591845,3104688,7027238,0xe2b24a].map(c),cars:[0xc43146,3104688,2591845,0xe8e4da,8010378,3882826,0xd97a2a].map(c),hole:l(.04,.035,.07),window:t(new si({color:0xffffff,side:2})),lampGlow:l(3,2.2,1),headlight:l(3.2,3,2.4),tailGlow:l(3,.25,.2),amberGlow:l(3.2,1.6,.2),star:l(2.2,1.6,.25),bulb:a(0xffffff),smoke:i(0xffffff),fire:a(0xffffff)},d=t(new ko(1,1)),f=t(new ko(1,0)),p=t(new ca(1,1,5)),m=new En,h=new J,g=Rm(20261130),_=Em(e,t);function v(e,n,r,i=null){let a=new q;a.name=`car`,n.decompose(a.position,a.quaternion,a.scale),e.add(a);let c=Hm(a,t,o,s);return Gm(c,u,null,r,i===null),c.finish(),_.registerProp(`car`,a,new Xn(new K(-1.55,0,-2.5),new K(1.55,3.1,3.2)),i),a}function y(e,t,n,r,i,a,o,s,c=0){let l=new Qt().makeRotationY(c).setPosition(a,o,s);l.scale(new K(r,i,1)),l.premultiply(t),e.windowPanes.push({matrix:l,owner:n})}let b=[];for(let e=0;e<52;e++){let n=e%13,i=Math.floor(e/13),a=new q;a.name=`flyover-row`,a.position.set(-44+i*64,0,4-n*13),r.add(a),b.push({group:a,column:i,r:n,home:a.position.clone(),build:Hm(a,t,o,s),houses:[],bulbs:[],windowPanes:[],strips:new Map})}let x=(e,t)=>{let n=Math.floor((e%256+256)%256/64),r=Math.floor((t%169+169)%169/13);return b[n*13+r]},S=(e,t,n)=>{let r=e.column*64+32,i=e.r*13+6.5;return[Fm(t-r,256),-Fm(n-i,169)]},C=(e,t)=>Math.atan2(e,-t),w=(e,t,n,r)=>{let[i,a]=S(e,t,n);return new Qt().makeRotationY(r).setPosition(i,0,a)},T=(e,t)=>(e.strips.has(t)||e.strips.set(t,Wm()),e.strips.get(t)),E=(e,t,n,r,i)=>{let a=x((t[0]+n[0]+r[0])/3,(t[1]+n[1]+r[1])/3),[o,s,c]=[t,n,r].map(([e,t])=>S(a,e,t));T(a,e).tri(o,s,c,i)},D=(e,t,n,r,i,a=24)=>{for(let o=0;o<a;o++){let s=Pm*o/a,c=Pm*(o+1)/a,l=Math.max(1,Math.ceil(r/4));for(let a=0;a<l;a++){let o=r*a/l,u=r*(a+1)/l,d=(e,r)=>[t+Math.sin(e)*r,n+Math.cos(e)*r];a===0?E(e,[t,n],d(s,u),d(c,u),i):(E(e,d(s,o),d(s,u),d(c,u),i),E(e,d(s,o),d(c,u),d(c,o),i))}}},O=(e,t,n,r,i,a,o=24)=>{for(let s=0;s<o;s++){let c=Pm*s/o,l=Pm*(s+1)/o,u=(e,r)=>[t+Math.sin(e)*r,n+Math.cos(e)*r];E(e,u(c,r),u(c,i),u(l,i),a),E(e,u(c,r),u(l,i),u(l,r),a)}};for(let e of b)e.build.add(new X(64,.3,13),u.snow,[0,-.15,0]);let k=Bm(),A=Vm(k),j=(e,t)=>{let n=(e[0][0]+e[1][0]+e[2][0]+e[3][0])/4,r=(e[0][1]+e[1][1]+e[2][1]+e[3][1])/4;return[...e,[n,r]].every(([e,n])=>A.clearance(e,n,12,t).distance>=.12)};k.forEach((e,t)=>{let n=e.pts,r=n.length,i=n.map((t,i)=>{let a=n[e.closed?(i-1+r)%r:Math.max(0,i-1)],o=n[e.closed?(i+1)%r:Math.min(r-1,i+1)],s=Fm(o[0]-a[0],256),c=Fm(o[1]-a[1],169),l=Math.hypot(s,c)||1;return[-c/l,s/l]}),a=e.closed?r:r-1,o=e.kind===`cul`?.028:.03+t*.002;for(let s=0;s<a;s++){let a=n[s],c=n[(s+1)%r],l=[a[0]+Fm(c[0]-a[0],256),a[1]+Fm(c[1]-a[1],169)],d=i[s],f=i[(s+1)%r],p=[(a[0]+l[0])/2,(a[1]+l[1])/2],m=x(p[0],p[1]),h=(e,t,n)=>S(m,e[0]+t[0]*n,e[1]+t[1]*n);T(m,u.road).quad(h(a,d,-e.half),h(a,d,e.half),h(l,f,e.half),h(l,f,-e.half),o);for(let n of[-1,1]){let r=n*e.half,i=n*(e.half+.9);for(let e=0;e<4;e++){let n=e/4,o=(e+1)/4,s=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n],c=s(a,l,n),p=s(a,l,o),h=s(d,f,n),g=s(d,f,o),_=[[c[0]+h[0]*r,c[1]+h[1]*r],[c[0]+h[0]*i,c[1]+h[1]*i],[p[0]+g[0]*i,p[1]+g[1]*i],[p[0]+g[0]*r,p[1]+g[1]*r]];j(_,t)&&T(m,u.bank).quad(..._.map(([e,t])=>S(m,e,t)),.09)}}e.kind!==`cul`&&s%3==0&&A.clearance(p[0],p[1],14,t).distance>1.5&&T(m,u.dash).quad(h(a,d,-.12),h(a,d,.12),h(l,f,.12),h(l,f,-.12),o+.01)}if(e.bulb){let{u:n,v:r,r:i}=e.bulb;D(u.road,n,r,i,.029,48);for(let e=0;e<48;e++){let a=Pm*e/48,o=Pm*(e+1)/48,s=(e,t)=>[n+Math.sin(e)*t,r+Math.cos(e)*t],c=[s(a,i),s(a,i+.9),s(o,i+.9),s(o,i)];j(c,k.length+t)&&(E(u.bank,c[0],c[1],c[2],.09),E(u.bank,c[0],c[2],c[3],.09))}D(u.bank,n,r,2.6,.1,14),P(x(n,r),n,r,1.1)}});let M=[],N=(e,t,n)=>M.every(r=>Im(e,t,r.u,r.v)>=n+r.r);function P(e,t,n,r=1){let i=w(e,t,n,g()*Pm);e.build.add(new Z(.15*r,.2*r,+r,5),u.wood,[0,.5*r,0],[0,0,0],i);let a=r>2?5:3;for(let t=0;t<a;t++){let n=(1.3+t*.75)*r,o=(1.35-.95/a*t)*r;e.build.add(new ca(o,1.7*r,7),t%2?u.pineLight:u.pine,[0,n,0],[0,0,0],i),e.build.add(new ca(o*.78,1.3*r,7),u.snow,[0,n+.3*r,0],[0,0,0],i)}}k.forEach(e=>{e.kind!==`cul`&&e.pts.forEach((t,n)=>{if(n%14!=7)return;let r=e.pts[(n+1)%e.pts.length],i=Fm(r[0]-t[0],256),a=Fm(r[1]-t[1],169),o=Math.hypot(i,a),s=n%28==7?1:-1,c=t[0]-a/o*(e.half+1.3)*s,l=t[1]+i/o*(e.half+1.3)*s;if(A.clearance(c,l).distance<.8)return;let d=x(c,l),f=w(d,c,l,C(a*s,-i*s));d.build.add(new Z(.09,.12,4.2,6),u.lamp,[0,2.1,0],[0,0,0],f),d.build.add(new X(.16,.12,1.1),u.lamp,[0,4.15,.45],[0,0,0],f),d.build.add(new X(.45,.22,.45),u.lampGlow,[0,4,.95],[0,0,0],f),M.push({u:c,v:l,r:.6})})});let F={u:zm.u,v:zm.v,r:zm.plaza+.5};M.push(F);{let e=x(F.u,F.v);D(u.paving,F.u,F.v,zm.plaza,.03,40),O(u.bank,F.u,F.v,zm.plaza,zm.ring-3,.08,40);let t=F.u+5.4,n=F.v+5.4,r=x(t,n);D(u.ice,t,n,2.3,.06,18),O(u.bank,t,n,2.3,2.8,.1,18);let i=w(e,F.u,F.v,.3);e.build.add(new Z(.5,.7,2.5,7),u.wood,[0,1.25,0],[0,0,0],i);for(let t=0;t<6;t++){let n=2.2+t*2.1,r=5.2-t*.8;e.build.add(new ca(r,3.6,9),t%2?u.pineLight:u.pine,[0,n,0],[0,0,0],i),e.build.add(new ca(r*.7,2.4,9),u.snow,[0,n+.7,0],[0,0,0],i);for(let a=0;a<9;a++){let o=a/9*Pm+t*.7,s=r*.82,c=new K(Math.sin(o)*s,n-.9,Math.cos(o)*s).applyMatrix4(i);e.bulbs.push([c.x,c.y,c.z,.32])}}e.build.add(new jo(.9,0),u.star,[0,15.4,0],[0,0,0],i);for(let t=0;t<3;t++){let n=t/3*Pm+2.4;e.build.add(new X(2.2,.15,.6),u.wood,[Math.sin(n)*8.6,.55,Math.cos(n)*8.6],[0,n,0],i),e.build.add(new X(2.2,.5,.1),u.wood,[Math.sin(n)*8.95,.85,Math.cos(n)*8.95],[0,n,0],i)}I(r,w(r,t,n,.6),.8,[.6,0,.3])}function I(e,n,r,i=[0,0,0]){let a=new q;a.name=`snowman`,e.group.add(a),new Qt().makeTranslation(...i).premultiply(n).decompose(a.position,a.quaternion,a.scale),a.scale.multiplyScalar(r);let c=[.75,.55,.4].map((e,n)=>{let r=new q;r.name=`snowman-ball`,r.position.y=[.7,1.75,2.55][n],a.add(r);let i=Hm(r,t,o,s);return i.add(new ko(e,1),u.white),n===1&&i.add(new X(.9,.14,.14),u.red,[0,.43,0]),n===2&&(i.add(new Z(.28,.3,.45,8),u.black,[0,.5,0]),i.add(new Z(.45,.45,.05,10),u.black,[0,.3,0]),i.add(new ca(.08,.5,6),u.orange,[0,0,.55],[Math.PI/2,0,0])),i.finish(),r});_.registerProp(`snowman`,a,new Xn(new K(-.85,0,-.85),new K(.85,3.3,.85)),e.group,c)}let L=[`front`,`side`,`side`,`front`,`bungalow`,`aframe`,`tall`],R=[],ee=(e=!1)=>{let t=e?g.pick([`front`,`aframe`,`side`]):g.pick(L),n=!e&&t!==`aframe`&&g()<.25,r=e?g.range(6.2,7):t===`bungalow`?g.range(9,10):t===`aframe`?g.range(6.2,7):t===`tall`?g.range(6.8,7.6):g.range(7.2,8.6),i=e?g.range(6,6.6):t===`aframe`?g.range(6.8,7.6):g.range(6,7.2),a=g()<.5?-1:1,o=n?r/2+4.6:r/2;return{style:t,garage:n,garageSide:a,w:r,d:i,half:o,yard:n?g.range(4.6,5.4):g.range(2.8,4.2),radius:Math.hypot(o,i/2)*.8}};k.forEach(e=>{if(!e.bulb)return;let{u:t,v:n,r}=e.bulb,i=e.pts[Math.max(0,e.pts.length-6)],a=Math.atan2(Fm(i[0]-t,256),Fm(i[1]-n,169));for(let e=0;e<6;e++){let i=a+Math.PI*(.42+e*.232),o=ee(),s=r+o.yard+o.d/2;R.push({...o,u:t+Math.sin(i)*s,v:n+Math.cos(i)*s,face:[-Math.sin(i),-Math.cos(i)],priority:0})}}),k.forEach((e,t)=>{let n=e.pts.length;for(let r of[-1,1]){let i=e.kind===`cul`?-8:g.range(0,10),a=0,o=ee(),s=g.range(2.5,4);for(let c=0;c<(e.closed?n:n-1)&&!(e.kind===`cul`&&c>n-5);c++){let l=e.pts[c],u=e.pts[(c+1)%n],d=Fm(u[0]-l[0],256),f=Fm(u[1]-l[1],169),p=Math.hypot(d,f);if(i+=p,i<a+o.half+s)continue;let m=-f/p*r,h=d/p*r,_=e.half+o.yard+o.d/2;R.push({...o,u:l[0]+m*_,v:l[1]+h*_,face:[-m,-h],priority:e.kind===`cul`?1:2,road:t}),a=o.half,o=ee(),s=g.range(2.5,4),i=0}}}),k.forEach((e,t)=>{let n=e.pts.length;for(let r of[-1,1])for(let i=e.kind===`cul`?4:0;i<(e.closed?n:n-5);i+=2){let a=e.pts[i],o=e.pts[(i+1)%n],s=Fm(o[0]-a[0],256),c=Fm(o[1]-a[1],169),l=Math.hypot(s,c),u=-c/l*r,d=s/l*r,f=ee(!0),p=e.half+f.yard+f.d/2;R.push({...f,u:a[0]+u*p,v:a[1]+d*p,face:[-u,-d],priority:3,road:t})}}),R.sort((e,t)=>e.priority-t.priority);let te=[];for(let e of R)e.u=(e.u%256+256)%256,e.v=(e.v%169+169)%169,A.clearance(e.u,e.v).distance<Math.min(e.radius*.9,e.d/2+2.4)+.6||N(e.u,e.v,e.radius+.2)&&(M.push({u:e.u,v:e.v,r:e.radius}),te.push(e));let ne=[],z=(e,t)=>[e.column*64+32+t.x,e.r*13+6.5-t.z];te.forEach((e,t)=>{let r=x(e.u,e.v),i=C(e.face[0],e.face[1]),a=w(r,e.u,e.v,i),{style:o,w:s,d:c}=e,l=t*13+7,d=n.houseHeightVariation,f=Math.max(2.2,(o===`bungalow`?3.7:o===`aframe`?2.4:o===`tall`?5.6:4.4)+Lm(l)*d*(o===`aframe`?.45:1)),p=o===`side`||o===`bungalow`||o===`tall`,m=(p?c:s)/2+.25,h=o===`aframe`?4.4:o===`bungalow`?1.6:o===`tall`?2.4:2.1,_=f+h,b=1.05+Lm(l+563)*n.chimneyHeightVariation,T=m*(o===`aframe`?.3:.38),E=Lm(l+91)>0?1:-1,D=p?new K(E*s*.24,0,-T):new K(E*T,0,-c*.16),O=f+h*(1-T/m),k=_+b,j=D.x,M=D.z,N=D.clone().applyMatrix4(a),[P,F]=S(r,e.u,e.v),L={x:P,z:F,h:f,roofY:_,mouthY:k,chimneyX:N.x,chimneyZ:N.z,angle:i,w:s,d:c,smoky:!1,smokeFaint:0,smokyLightsOff:!1,delivered:!1,burning:!1,fireAge:0,row:null};r.houses.push(L);let R=g.pick(u.walls),ee=g.pick(u.roofs),te=g.pick(u.doors),B=(e,t,n,i=[0,0,0])=>r.build.add(e,t,n,i,a),V=(e,t,n,r,i,a,o,s)=>B(new X(e,t,n),r,[i,a,o],s);V(s,f,c,R,0,f/2,0);let H=new Va;H.moveTo(-m+.25,0),H.lineTo(m-.25,0),H.lineTo(0,h-.15),H.closePath();let re=p?s:c,ie=new Eo(H,{depth:re,bevelEnabled:!1}),ae=Math.hypot(m,h),oe=Math.atan2(h,m);if(p){B(ie,R,[-s/2,f,0],[0,Math.PI/2,0]);for(let e of[-1,1]){let t=e*m/2,n=f+h/2;V(s+.8,.12,ae+.35,ee,0,n+.03,t+e*.02,[e*oe,0,0]),V(s+.7,.3,ae+.25,u.snow,0,n+.2*Math.cos(oe),t+e*.2*Math.sin(oe),[e*oe,0,0])}}else{B(ie,R,[0,f,-c/2]);for(let e of[-1,1]){let t=e*m/2,n=f+h/2;V(ae+.35,.12,c+.8,ee,t+e*.02,n+.03,0,[0,0,-e*oe]),V(ae+.25,.3,c+.7,u.snow,t+e*.2*Math.sin(oe),n+.2*Math.cos(oe),0,[0,0,-e*oe])}}let se=c/2,ce=f>4.8?[1.7,f-1.15]:[1.7],le=o===`bungalow`?-s*.18:0,ue=o===`aframe`?[-1.8,1.8]:o===`bungalow`?[s*.1,s*.32,-s*.38]:[-s*.3,s*.3];for(let e of ce)for(let t of e>3?[-s*.27,0,s*.27].slice(o===`tall`?0:1,3):ue){V(1.5,1.3,.12,u.trim,t,e,se-.04),V(1.25,1.08,.02,u.hole,t,e,se+.025);for(let n of[-1,1])y(r,a,L,.585,1.08,t+n*.3325,e,se+.09);V(.08,1.1,.15,u.wood,t,e,se+.1)}o===`aframe`&&(V(1.6,1.4,.02,u.hole,0,f+1.4,se+.025),y(r,a,L,1.6,1.4,0,f+1.4,se+.09)),V(1.15,2.15,.18,te,le,1.08,se),V(1.8,.25,.9,u.snow,le,.13,se+.4),B(new Ro(.36,.11,5,12),u.pine,[le,1.62,se+.12]);for(let e of[-1,1])for(let t of ce)V(.02,1.05,1.25,u.hole,e*(s/2+.025),t,-c*.18),y(r,a,L,1.25,1.05,e*(s/2+.09),t,-c*.18,e*Math.PI/2);let de=(e,t,n)=>{let r=new K(e,t,n).applyMatrix4(a);return[r.x,r.y,r.z,.09,L]},fe=(e,t,n)=>r.bulbs.push(p?de(e,n,t):de(t,n,e)),pe=re/2+.4,me=(ae+.35)/2,he=(e,t,n)=>fe(e,n*(m/2+.02-.06*Math.sin(oe)+t*Math.cos(oe)),f+h/2+.03-.06*Math.cos(oe)-t*Math.sin(oe)-.065),ge=Math.ceil(pe*2*1.7),_e=Math.ceil(me*2*1.7);for(let e of[-1,1]){for(let t=0;t<=ge;t++)he(-pe+2*pe*t/ge,me+.025,e);for(let t of[-1,1])for(let n=0;n<=_e;n++)he(e*(pe+.025),-me+2*me*n/_e,t)}let ve=Lm(l+17)>.82,ye=Math.round(s*1.7);for(let e=0;e<=ye;e++){let t=-s/2+s*e/ye;if(ve)for(let e of[.5,1.2,2.4,3.3])e<f-.4&&r.bulbs.push(de(t,e,se+.1))}let be=k-(O-.35);for(let e of[-1,1])V(.28,be,2.2,u.brick,j+e*1.06,k-be/2,M),V(1.85,be,.28,u.brick,j,k-be/2,M+e*.96),V(.4,.2,2.6,u.snow,j+e*1.08,k,M),V(1.85,.2,.4,u.snow,j,k,M+e*1.08);V(1.85,.06,1.65,u.hole,j,k-.35,M);let xe=(e,t,n,i)=>{let o=i=>[-t,t].every(t=>{let[o,s]=z(r,new K(e+t,0,n+i).applyMatrix4(a));return A.clearance((o%256+256)%256,(s%169+169)%169).distance>=.05});for(;i>.5&&!o(i);)i-=.2;return i};if(e.garage){let t=e.garageSide*(s/2+2.3),n=xe(t,1.7,se,e.yard-.1);V(4.6,3,6,R,t,1.5,se-3),V(4.9,.3,6.3,u.snow,t,3.12,se-3),V(3.4,2.3,.1,u.garageDoor,t,1.15,se+.02),V(3.4,.05,n,u.drive,t,.04,se+n/2);for(let e of[-1.7,1.7])ne.push(z(r,new K(t+e,0,se+n).applyMatrix4(a)));g()<.35&&n>=4.5&&v(r.group,new Qt().makeTranslation(t,0,se+n/2).premultiply(a),{color:g.pick(u.cars)},r.group)}else{let t=se+.85,n=xe(le,.65,t,Math.max(.5,se+e.yard-.35-t));V(1.3,.04,n,u.paving,le,.035,t+n/2);for(let e of[-.65,.65])ne.push(z(r,new K(le+e,0,t+n).applyMatrix4(a)))}let Se=(e.garage?-e.garageSide:g()<.5?-1:1)*s*.3,Ce=se+Math.min(2.6,e.yard*.55),we=Math.floor(g()*7);if(we===0)I(r,a,1,[Se,0,Ce]);else if(we===1)I(r,a,2.1,[Se,0,Ce-.4]);else if(we===2)for(let e of[0,1]){let t=Se+e*1.6-.8;V(1.2,.5,.45,u.wood,t,1,Ce,[0,.4,0]);for(let e of[-.45,.45])V(.1,.8,.1,u.wood,t+e,.4,Ce,[0,.4,0]);V(.35,.35,.3,u.wood,t+.65,1.45,Ce+.25,[0,.4,0]),V(.12,.12,.12,u.red,t+.85,1.42,Ce+.35),V(.5,.06,.06,u.trim,t+.6,1.75,Ce+.25,[0,.4,.5])}else if(we===3)for(let e=0;e<4;e++){let t=.5+e*.12;V(t,t,t,g.pick([u.red,u.green,u.gold,te]),Se+e%2*.7-.35,t/2+(e>1?.6:0),Ce+e%3*.3,[0,e,0])}else if(we===4)for(let e of[-1.4,1.4]){V(.22,2.4,.22,u.red,Se+e,1.2,Ce);for(let t=0;t<6;t++)V(.25,.14,.25,u.snow,Se+e,.3+t*.38,Ce);V(.22,.22,.7,u.red,Se+e,2.4,Ce+.3)}else if(we===5){V(1.8,.12,.8,u.red,Se,.35,Ce,[0,.5,0]);for(let e of[-.5,.2])V(.55,.5,.55,g.pick([u.green,u.gold]),Se+e,.66,Ce,[0,.5+e,0])}else{let t=se+xe(0,s/2,se,e.yard*.75);for(let e=0;e<7;e++)V(.12,.8,.14,u.trim,-s/2+e*s/6,.4,t);V(s,.1,.14,u.trim,0,.58,t)}});for(let e=0;e<2600;e++){let e=g()*256,t=g()*169;if(A.clearance(e,t).distance<2.4||!N(e,t,1.6))continue;let n=g.range(.8,1.6);M.push({u:e,v:t,r:1.2*n}),P(x(e,t),e,t,n)}let B=(e,t,n)=>{let r=b[e],i=((r.column+t)%4+4)%4,a=((r.r-n)%13+13)%13;return i*13+a};for(let e of b)for(let[t,n]of e.strips){let r=n.geometry();r&&e.build.add(r,t)}let V=Um(b.map(e=>e.build.collect()),B),H=b.map(()=>[]),re=b.map(()=>[]);b.forEach((e,t)=>{for(let[n,r,i,a,o]of e.bulbs){let e=Math.round(n/64),s=Math.round(i/13);H[B(t,e,s)].push([n-e*64,r,i-s*13,a,o])}for(let n of e.windowPanes){let e=n.matrix.elements[12],r=n.matrix.elements[14],i=Math.round(e/64),a=Math.round(r/13);n.matrix.elements[12]-=i*64,n.matrix.elements[14]-=a*13,re[B(t,i,a)].push(n)}});let ie=[],ae=t(new Mo(1,1));b.forEach((e,n)=>{for(let[r,{pos:i,col:a}]of V[n]){if(!i.length)continue;let n=t(new kr);n.setAttribute(`position`,new _r(i,3)),n.setAttribute(`color`,new _r(a,3)),n.computeVertexNormals(),e.group.add(new Y(n,r))}let{group:r,houses:i}=e,a=re[n],o=t(new Ai(ae,u.window,Math.max(1,a.length)));o.name=`house-windows`,a.length||o.setMatrixAt(0,new Qt().makeScale(0,0,0)),a.forEach((e,t)=>o.setMatrixAt(t,e.matrix));let s=new Int8Array(a.length).fill(-1);r.add(o);let c=H[n],l=t(new Ai(f,u.bulb,Math.max(1,c.length)));l.name=`christmas-lights`,c.length||c.push([0,-5,0,0]);let g=c.map(e=>e[4]??null),_=new Int8Array(c.length);c.forEach(([e,t,n,r,i],a)=>{m.position.set(e,t,n),m.rotation.set(0,0,0),m.scale.setScalar(r),m.updateMatrix(),l.setMatrixAt(a,m.matrix),_[a]=!i||i.smoky&&!i.smokyLightsOff?1:0,l.setColorAt(a,h.set(Dm[a%4]).multiplyScalar(_[a]?km:Om))}),r.add(l);let v=Math.max(1,i.length),y=t(new Ai(d,u.smoke,v*6)),b=t(new Ai(p,u.fire,v*9));y.name=`chimney-smoke`,b.name=`house-fire`,y.instanceMatrix.setUsage(ze),b.instanceMatrix.setUsage(ze),y.frustumCulled=b.frustumCulled=!1,r.add(y,b);for(let e=0;e<v*9;e++)b.setColorAt(e,h.set(e%2?0xffce36:0xff4518).multiplyScalar(2.2));for(let e=0;e<v*6;e++)y.setColorAt(e,Am);m.scale.setScalar(0),m.updateMatrix();for(let e=0;e<v*6;e++)y.setMatrixAt(e,m.matrix);for(let e=0;e<v*9;e++)b.setMatrixAt(e,m.matrix);let x={group:r,houses:i,lights:l,bulbOwners:g,lightStates:_,windows:o,panes:a,windowStates:s,smoke:y,fire:b,serial:e.r,column:e.column,home:e.home};for(let e of i)e.row=x;ie.push(x)});let oe=k.filter(e=>e.closed).map(e=>{let t=[0];for(let n=0;n<e.pts.length;n++){let r=e.pts[n],i=e.pts[(n+1)%e.pts.length];t.push(t[n]+Im(r[0],r[1],i[0],i[1]))}return{road:e,lengths:t,total:t[t.length-1]}}),se=[{color:u.cars[0],tree:!0},{color:u.cars[1]},{color:u.yellow,taxi:!0},{color:u.orange,plow:!0},{color:u.cars[2],tree:!0},{color:u.cars[3]},{color:u.cars[4]},{color:u.cars[5],tree:!0},{color:u.cars[6]},{color:u.cars[1],tree:!0},{color:u.cars[0]},{color:u.cars[3],tree:!0}].map((e,t)=>{let n=v(r,new Qt,e),i=oe[t%oe.length];return{group:n,loop:i,s:g()*i.total,dir:t%2?1:-1,speed:e.plow?4.5:g.range(6,9.5)}}),ce=e=>ie[e*13].group.position.x-ie[e*13].home.x,le=e=>ie[e].group.position.z-ie[e].home.z;function ue(e){for(let t of se){let{loop:n}=t;t.s=((t.s+t.dir*t.speed*e)%n.total+n.total)%n.total;let r=0;for(;n.lengths[r+1]<t.s;)r++;let i=n.road.pts,a=i[r],o=i[(r+1)%i.length],s=Fm(o[0]-a[0],256),c=Fm(o[1]-a[1],169),l=Math.hypot(s,c),u=(t.s-n.lengths[r])/l,d=s/l*t.dir,f=c/l*t.dir,p=a[0]+s*u+f*1.6,m=a[1]+c*u-d*1.6;p=(p%256+256)%256,m=(m%169+169)%169;let h=Math.floor(p/64),g=Math.floor(m/13);t.group.position.set(-76+p+ce(h),.02,10.5-m+le(g)),t.group.rotation.y=C(d,f)}}ue(0);let de=new K;function fe(e,t,n,r=null){for(let i of ie){r&&i.group.updateWorldMatrix(!0,!1),i.houses.forEach((n,a)=>{n.burning&&(n.fireAge+=t),h.lerpColors(Am,jm,n.smokeFaint);let o=1-Mm*n.smokeFaint;for(let t=0;t<6;t++){let s=(e*.46+t/6+a*.2)%1,c=n.smoky&&!n.burning?(.45+s*1.15)*Math.min(1,(1-s)*6)*o:0;if(i.smoke.setColorAt(a*6+t,h),m.position.set(n.chimneyX+s*1.9,n.mouthY+.45+s*5,n.chimneyZ+s*.65),r&&c>0){let e=de.copy(m.position).applyMatrix4(i.group.matrixWorld).distanceTo(r),t=Dt.smoothstep(e,9,20);c*=Dt.lerp(1,t,Dt.smoothstep(s,.12,.4))}m.scale.set(c,c*.8,c),m.rotation.set(s*2,t,0),m.updateMatrix(),i.smoke.setMatrixAt(a*6+t,m.matrix)}let s=Math.cos(n.angle),c=Math.sin(n.angle);for(let t=0;t<9;t++){let r=n.burning?(3.5+2*Math.sin(e*14+t*7))*Math.min(1,n.fireAge*9):0,o=(t%3-1)*n.w*.32,l=(Math.floor(t/3)-1)*n.d*.3;m.position.set(n.x+o*s+l*c,n.h+r*.48,n.z-o*c+l*s),m.scale.set(1.25+r*.12,r,1.25+r*.12),m.rotation.set(.15*Math.sin(e*11+t),t,.16*Math.cos(e*9+t)),m.updateMatrix(),i.fire.setMatrixAt(a*9+t,m.matrix)}}),i.smoke.instanceMatrix.needsUpdate=!0,i.smoke.instanceColor.needsUpdate=!0,i.fire.instanceMatrix.needsUpdate=!0;let a=!1;i.panes.forEach((e,t)=>{let n=+!!e.owner.smoky;i.windowStates[t]!==n&&(i.windowStates[t]=n,h.setRGB(...n?[2.8,1.65,.55]:[.04,.035,.07]),i.windows.setColorAt(t,h),a=!0)}),a&&(i.windows.instanceColor.needsUpdate=!0);let o=!1,s=Math.floor(e*3)%Dm.length;for(let t=0;t<i.lights.count;t++){if(n)h.setHSL((e*.7+t*.045+i.serial*.1)%1,.9,.6).multiplyScalar(2.5),i.lightStates[t]=-1;else{let e=i.bulbOwners[t],n=e?.smoky&&!e.smokyLightsOff,r=e?.delivered&&n,a=!e||n||e.delivered,o=r?2+s:+!!a;if(i.lightStates[t]===o)continue;i.lightStates[t]=o;let c=r?s:0;h.set(Dm[(t+c)%Dm.length]).multiplyScalar(a?km:Om)}i.lights.setColorAt(t,h),o=!0}o&&(i.lights.instanceColor.needsUpdate=!0)}}return fe(0,0,!1),{group:r,rows:ie,updateEffects:fe,updateTraffic:ue,impacts:_,houseCount:te.length,walkwayClearances:()=>ne.map(([e,t])=>A.clearance((e%256+256)%256,(t%169+169)%169).distance)}}function qm({tone:e,burst:t}){return{toss(){t({dur:.14,vol:.17,freq:2200}),e({type:`sine`,from:380,to:650,dur:.12,vol:.1})},boom(){t({dur:.05,vol:.3,freq:3500,type:`highpass`}),e({type:`sine`,from:150,to:38,dur:.45,vol:.6}),e({type:`triangle`,from:85,to:30,dur:.35,vol:.3}),t({dur:.5,vol:.5,freq:520}),t({dur:.7,vol:.18,freq:180,delay:.08}),e({type:`sine`,from:1300,to:700,dur:.45,vol:.045,delay:.1})},delivered(){e({type:`triangle`,from:880,to:1320,dur:.17,vol:.22}),e({type:`sine`,from:1760,dur:.25,vol:.12,delay:.08})},carHit(){t({dur:.2,vol:.4,freq:650}),e({type:`triangle`,from:180,to:45,dur:.22,vol:.3}),e({type:`square`,from:480,to:230,dur:.13,vol:.06,delay:.03})},snowHit(){t({dur:.22,vol:.32,freq:1600}),e({type:`sine`,from:190,to:65,dur:.15,vol:.2})},bounce(){e({type:`triangle`,from:180,to:85,dur:.12,vol:.16})},ignite(){t({dur:.35,vol:.45,freq:650}),e({type:`sawtooth`,from:95,to:38,dur:.23,vol:.15})}}}var Jm=t({AIM_HEIGHT:()=>7,CATCH_ABOVE:()=>1,CATCH_BELOW:()=>Zm,CHIMNEY_HALF_HITBOX:()=>Xm,GIFT_ORIGINS:()=>Qm,GIFT_SPEED:()=>55,default:()=>nh}),Ym=18,Xm=1.8,Zm=.7,Qm=[new K(-1.2,-.85,-2.45),new K(1.2,-.85,-2.45)],$m=1.75,eh=90,th=2.4,nh={id:`santa-flyover`,title:`DISTRIBUTION`,recap:{earned:`Delivery`,penalized:`Incending`},order:40,outdoors:!1,shotSound:!1,bloom:{strength:.55,radius:.4,threshold:.95,smoothWidth:1.2},tuning(e=0){let t=Math.max(0,e);return{duration:20,speed:Pd(t,10,11.4,42),quota:Math.round(Pd(t,8,9,40)),houseHeightVariation:Pd(t,.4,.5,1.9),chimneyHeightVariation:Pd(t,.2,.25,.85),smokeFaintness:Pd(t,0,.09,.9),smokyLightsOffChance:Pd(t,0,.04,.9)}},create({scene:e,root:t,camera:n,sfx:r,params:i,setGoal:a,award:o,penalize:s}){let c=i.speed,l=Td(),u=qm(r),d=e.background,f=e.fog;e.background=new J(529193),e.fog=new Pn(529193,48,101),n.position.set(0,21,9),n.lookAt(0,3,-19),t.add(new bs(0xaccfff,3490151,2.1));let p=l(new Ls(0xa8c9ff,2.3));p.position.set(-30,50,-20),t.add(p);let m=e=>l(new si({color:e})),h=e=>l(new Yo({color:e,roughness:.65,flatShading:!0})),g=l(new X(1,1,1)),_=l(new ko(1,1)),v={red:h(0xb91d36),gold:h(0xe8b64e),white:h(0xf7e8d0),green:h(1677413),blue:h(3631315),wood:h(5779752),sparkle:m(new J(3,2.2,.5)),greenGlow:m(new J(.2,2,.7))},y=(e,n,r,i,a=t)=>{let o=new Y(e,n);return o.position.set(...r),o.scale.set(...i),a.add(o),o},b=y(_,m(0xe6efff),[-32,7,-113],[2.5,2.5,2.5]);b.material.fog=!1;let x=new Float32Array(540);for(let e=0;e<180;e++)x.set([$(-110,110),$(8,50),$(-110,-80)],e*3);let S=l(new kr);S.setAttribute(`position`,new mr(x,3)),t.add(new $i(S,l(new Ji({color:0xc8dfff,size:.16,fog:!1}))));let C=new Uint8Array(1024);for(let e=0;e<16;e++)for(let t=0;t<16;t++){let n=(e*16+t)*4;C.set([255,255,255,Math.round(xd(1-Math.hypot(t-7.5,e-7.5)/7.5,0,1)*255)],n)}let w=l(new xi(C,16,16));w.needsUpdate=!0;let T=new Float32Array(840);for(let e=0;e<280;e++)T.set([$(-35,35),$(0,27),$(-80,12)],e*3);let E=l(new kr);E.setAttribute(`position`,new mr(T,3));let D=new $i(E,l(new Ji({color:0xd5e6ff,size:.11,map:w,transparent:!0,opacity:.7,depthWrite:!1})));D.frustumCulled=!1,t.add(D);let O=Km(t,l,i),k=new K(-Math.sin(Nm),0,Math.cos(Nm)),A=O.rows.length;function j(e,t){e.serial=t,e.houses.forEach((e,n)=>{e.smoky=(t+n*2)%5==2||(t+n*2)%5==4;let r=Math.sin((t*4+n)*91.7+12.3)*43758.5453;e.smokeFaint=(i.smokeFaintness??0)*(r-Math.floor(r));let a=Math.sin((t*4+n)*47.3+81.9)*17321.5823;e.smokyLightsOff=e.smoky&&a-Math.floor(a)<(i.smokyLightsOffChance??0),e.delivered=!1,e.burning=!1,e.fireAge=0}),O.impacts.resetBlock(e.group)}O.rows.forEach((e,t)=>j(e,t));let M=new q;M.name=`sleigh`,t.add(M);let N=new q;N.name=`sleigh-body`,M.add(N);let P=e=>.5-.5*Math.cos(Math.PI*xd(e,0,1)),F=e=>{let t=Math.abs(e);return t<=.36||t>=1.78?-.73:t<.62?-.73-.3*P((t-.36)/.26):t<=1.52?-1.03:-1.03+.3*P((t-1.52)/.26)},I=e=>{let t=[-e];for(let[e,n]of[[-1.78,-1.52],[-.62,-.36],[.36,.62],[1.52,1.78]])for(let r=0;r<=10;r++)t.push(e+(n-e)*(r/10));return t.push(e),t},L=I(2.025).map(e=>[e,F(e)]),R=new Va;L.forEach(([e,t],n)=>n?R.lineTo(e,t):R.moveTo(e,t));for(let e=L.length-1;e>=0;e--){let[t,n]=L[e],r=L[Math.max(0,e-1)],i=L[Math.min(L.length-1,e+1)],a=i[0]-r[0],o=i[1]-r[1],s=Math.hypot(a,o)||1,c=e===0||e===L.length-1?t:t+o/s*.085,l=e===0||e===L.length-1?n-.085:n-a/s*.085;R.lineTo(c,l)}R.closePath(),y(l(new Eo(R,{depth:.32,bevelEnabled:!1})),v.gold,[0,0,-2.1-.16],[1,1,1],N);let ee=new Va;I(1.95).forEach((e,t)=>t?ee.lineTo(e,F(e)-.05):ee.moveTo(e,F(e)-.05)),ee.lineTo(1.95,-1.55),ee.lineTo(-1.95,-1.55),ee.closePath(),y(l(new Eo(ee,{depth:.25,bevelEnabled:!1})),v.red,[0,0,-2.225],[1,1,1],N),y(g,v.wood,[0,-1.36,-1.9],[3.5,.42,.15],N);for(let e of[-1,1]){let t=y(l(new Ro(.48,.065,5,18,Math.PI*1.4)),v.gold,[e*2.02,-.92,-2.15],[1,1,1],M);t.rotation.z=e<0?-.5:.5}function te(e,t,n=1){let r=new q;e.add(r),y(g,t,[0,0,0],[.62*n,.58*n,.62*n],r),y(g,v.gold,[0,0,0],[.1*n,.6*n,.65*n],r),y(g,v.gold,[0,0,0],[.65*n,.6*n,.1*n],r);for(let e of[-1,1]){let t=y(_,v.gold,[e*.12*n,.35*n,0],[.16*n,.09*n,.1*n],r);t.rotation.z=e*.4}return r}let ne=te(M,v.green,.7);ne.position.set(-1.2,-1.17,-1.6),ne.rotation.y=.3;let z=te(M,v.blue,.65);z.position.set(1.35,-1.15,-1.55);let B=h(2830138),V=$m,H=l(new Ao([[0,-.2],[.13,-.19],[.2,-.1],[.24,.02],[.24,.22],[.2,.32],[.17,V*.74],[.2,V*.84],[.29,V*.95],[.34,V],[.3,V]].map(([e,t])=>new G(e,t)),14)),re=l(new sa(.3,14)),ie=m(460301);ie.side=2;let ae=[[.12,.245],[V*.55,.18],[V*.87,.23]].map(([e,t])=>[e,l(new Ro(t,.04,5,16))]),oe=l(new Z(.032,.038,1,8)),se=l(new Z(.145,.115,1,8)),ce=l(new si({color:new J(3.2,2.08,.72)})),le=new K(0,1,0),ue=Qm.map((e,t)=>{let n=t?1:-1,r=new q;r.name=`present-cannon`,r.position.copy(e),M.add(r),y(g,v.wood,[e.x,-1.21,-2.42],[.45,.18,.4],N);let i=new q;r.add(i);let a=y(H,B,[0,0,0],[1,1,1],i);a.rotation.x=-Math.PI/2,y(re,ie,[0,0,-1.69],[1,1,1],i);for(let[e,t]of ae)y(t,v.gold,[0,0,-e],[1,1,1],i);y(_,v.gold,[0,0,.24],[.08,.08,.08],i);let o=new K(0,.14,.14),s=new K(-n*.16,.23,.68),c=new q;c.name=`cannon-handle`,r.add(c);let l=s.clone().sub(o);y(oe,B,o.clone().addScaledVector(l,.5).toArray(),[1,l.length(),1],c).quaternion.setFromUnitVectors(le,l.clone().normalize()),y(_,B,o.toArray(),[.065,.055,.065],c),y(_,v.gold,s.clone().addScaledVector(l.clone().normalize(),-.095).toArray(),[.058,.058,.058],c);let u=y(_,v.gold,s.toArray(),[.095,.095,.095],c);u.name=`cannon-knob`;let d=new q;d.name=`santa-hand`,M.add(d),y(_,v.red,[n*.025,-.055,.065],[.165,.125,.175],d),y(_,v.red,[-n*.085,-.015,.02],[.068,.055,.075],d),y(_,v.white,[0,-.035,.21],[.175,.14,.115],d);let f=y(se,v.red,[0,-.035,.6],[1,1,1],d);f.rotation.x=Math.PI/2;let p=new K(n*1.4,-1.75,-.65),m=y(_,ce,[0,0,-2],[0,0,0],i);m.name=`muzzle-flash`,m.visible=!1;let h=new Ps(0xffc27a,0,14,2);return h.position.set(0,0,-2.05),i.add(h),{index:t,origin:e,group:r,barrel:i,handle:c,handleTip:s,knob:u,hand:d,sleeve:f,shoulder:p,flash:m,light:h,recoil:0,flashAge:1/0,side:n}}),de=l(new Ai(_,h(0xffffff),32));de.name=`cannon-smoke`,de.frustumCulled=!1,de.instanceMatrix.setUsage(ze),t.add(de);let fe=[new J(9081506),new J(6976130)];for(let e=0;e<32;e++)de.setColorAt(e,fe[e%2]);let pe=Array.from({length:32},()=>({pos:new K,vel:new K,age:1,life:1,size:0})),me=0,he={emit(e,{vel:t=new K,size:n=.2,life:r=.5}={}){let i=pe[me++%32];i.pos.copy(e),i.vel.copy(t),i.age=0,i.life=r,i.size=n},update(e){pe.forEach((t,n)=>{t.age+=e;let r=t.age/t.life;t.vel.multiplyScalar(Math.max(0,1-1.5*e)),t.pos.addScaledVector(t.vel,e);let i=r<1?t.size*(1+2.2*Math.min(1,r*3))*Math.min(1,(1-r)*3):0;ge.position.copy(t.pos),ge.rotation.set(n,t.age*2,n*.7),ge.scale.setScalar(i),ge.updateMatrix(),de.setMatrixAt(n,ge.matrix)}),de.instanceMatrix.needsUpdate=!0}},ge=new En;he.update(0);let _e=new G(0,0),ve=new rc,ye=new K(0,0,-1),be=new Ot,xe=new Ot,Se=new K,Ce=new K,we=e=>_e.set(e.clientX/window.innerWidth*2-1,-(e.clientY/window.innerHeight)*2+1);typeof window<`u`&&(window.addEventListener(`pointermove`,we),window.addEventListener(`pointerdown`,we));function Te(e,t){return(!e.intersectPlane(Xe,t)||t.distanceTo(e.origin)>eh)&&e.at(eh,t),t}function Ee(e,t,r,i){Se.copy(e.origin).applyQuaternion(n.quaternion).add(n.position),Ce.subVectors(t,Se).applyQuaternion(be.copy(n.quaternion).invert()).normalize(),xe.setFromUnitVectors(ye,Ce),i===void 0?e.group.quaternion.copy(xe):e.group.quaternion.slerp(xe,1-Math.exp(-i*r))}let U=0,De=new K,Oe=new Qt;function ke(){for(let e of ue){let t=e.recoil*e.recoil*.06;e.handle.position.z=t,De.copy(e.handleTip),De.z+=t,De.applyQuaternion(e.group.quaternion).add(e.group.position),e.hand.position.copy(De),Oe.lookAt(e.shoulder,De,le),e.hand.quaternion.setFromRotationMatrix(Oe);let n=Math.max(.2,De.distanceTo(e.shoulder)-.2);e.sleeve.scale.set(1,n,1),e.sleeve.position.set(0,-.035,.2+n/2)}}ke();function W(e,t){ve.setFromCamera(_e,n),Te(ve.ray,Ze);for(let n of ue)Ee(n,Ze,e,t)}let Ae=Array.from({length:Ym},(e,n)=>{let r=te(t,[v.red,v.green,v.blue][n%3]);return r.visible=!1,r.name=`flying-present`,{group:r,previous:new K,velocity:new K,age:0,live:!1}}),je=l(new Ai(_,v.sparkle,96));je.frustumCulled=!1,je.instanceMatrix.setUsage(ze),t.add(je);let Me=Array.from({length:96},()=>({pos:new K,vel:new K,life:0,size:.1})),Ne=new En,Pe=0;function Fe(e,t,n=!1){for(let r=0;r<t;r++){let t=Me[Pe++%Me.length];t.pos.copy(e),t.vel.set($(-3,3),$(3,n?9:6),$(-3,3)),t.life=$(.5,.9),t.size=n?$(.12,.3):.1}}let Ie=O.rows.flatMap(e=>e.houses.map(t=>{let n=y(l(new Ro(1.3,.09,5,20)),v.greenGlow,[t.chimneyX,t.mouthY+.17,t.chimneyZ],[1,1,1],e.group);return n.rotation.x=-Math.PI/2,n.visible=!1,n.name=`delivery-marker`,{h:t,ring:n}})),Le=0,Re=0,Be=0,Ve=!1,He=!1,Ue=0,We=()=>a(`${Be} / ${i.quota}`);We();let Ge=e=>e.row.group.localToWorld(new K(e.chimneyX,e.mouthY,e.chimneyZ));function Ke(e,t=!0){e.burning||(e.burning=!0,e.fireAge=0,Fe(Ge(e),10,!0),t&&u.ignite())}function qe(e,t){Me.forEach((n,r)=>{n.life=Math.max(0,n.life-e),n.vel.y-=e*12,n.pos.addScaledVector(n.vel,e),n.pos.z+=t,Ne.position.copy(n.pos),Ne.rotation.set(Le*3,r,Le),Ne.scale.setScalar(n.life>0?n.size*Math.min(1,n.life*5):0),Ne.updateMatrix(),je.setMatrixAt(r,Ne.matrix)}),je.instanceMatrix.needsUpdate=!0}let Je=new K,Ye=new K,Xe=new Lr(new K(0,1,0),-7),Ze=new K,Qe=[-1.8,-.7,-1.8],$e=[Xm,1,Xm];function et(e,t,n,r,i){let a=0,o=i;for(let i=0;i<3;i++){let s=e.getComponent(i),c=t.getComponent(i);if(Math.abs(c)<1e-9){if(s<n[i]||s>r[i])return null;continue}let l=(n[i]-s)/c,u=(r[i]-s)/c;if(a=Math.max(a,Math.min(l,u)),o=Math.min(o,Math.max(l,u)),a>o)return null}return a}let tt=new K,nt=new K;function rt(e,t){if(e.velocity.y>=0)return null;O.group.worldToLocal(Je.copy(e.previous)),O.group.worldToLocal(Ye.copy(e.group.position));let n=null,r=1/0;for(let e of O.rows)if(!e.wrapped)for(let i of e.houses){if(i.delivered||i.burning)continue;let a=i.chimneyX+e.group.position.x,o=i.chimneyZ+e.group.position.z;if(Math.abs(Ye.x-a)>30||Math.abs(Ye.z-o)>30)continue;tt.set(Je.x-(a-k.x*t),Je.y-i.mouthY,Je.z-(o-k.z*t)),nt.set(Ye.x-a,Ye.y-i.mouthY,Ye.z-o).sub(tt);let s=et(tt,nt,Qe,$e,1);s!==null&&s<r&&(n=i,r=s)}return n?{house:n,t:r}:null}return{update(e,t){O.impacts.beginFrame(),Le+=e,Re=Math.max(0,Re-e);let r=t?c*e:0;for(let t=0;t<T.length;t+=3)T[t+1]-=e*2.2,T[t+2]+=r,T[t+1]<0&&(T[t+1]+=27),T[t+2]>12&&(T[t+2]-=92);if(E.attributes.position.needsUpdate=!0,t)for(let e of O.rows)e.wrapped=!1,e.group.position.addScaledVector(k,r),e.group.position.z>21&&(e.group.position.z-=169,e.wrapped=!0,j(e,A++)),e.group.position.x<-76&&(e.group.position.x+=256,e.wrapped=!0,j(e,A++));if(O.updateTraffic(e),Ve&&(Ue+=e,!He)){let e=O.rows.flatMap(e=>e.houses).sort((e,t)=>Ge(t).z-Ge(e).z),t=Math.ceil(e.length/20);e.forEach((n,r)=>{Ue>r*1.6/(e.length-1)&&Ke(n,r%t===0)})}for(let n of Ae){if(!n.live)continue;n.previous.copy(n.group.position),n.age+=e,n.group.position.addScaledVector(n.velocity,e),n.group.rotation.set(n.age*3,n.age*4,n.age*.8),n.group.scale.setScalar(Math.min(1,.45+n.age*25));let i=t&&!Ve?rt(n,r):null,a=t&&!Ve?O.impacts.findHit(n.previous,n.group.position):null;if(a&&(!i||a.t<i.t))n.live=!1,n.group.visible=!1,O.impacts.hit(a,n.velocity),a.kind===`car`?u.carHit():u.snowHit();else if(i){let e=i.house;n.live=!1,n.group.visible=!1;let t=Ge(e);t.y+=1,e.smoky?(Ke(e),s(150,void 0,t)):(e.delivered=!0,Be++,o(100,void 0,t),We(),u.delivered(),Fe(Ge(e),12))}else(n.age>=th||n.group.position.y<=0)&&(n.live=!1,n.group.visible=!1,t&&!Ve&&n.group.position.y<=0&&u.bounce())}for(let{h:e,ring:t}of Ie)t.visible=e.delivered&&!e.burning;O.updateEffects(Le,e,Ve&&He,n.position),O.impacts.update(e,r),qe(e,r),M.position.copy(n.position),M.quaternion.copy(n.quaternion);let i=Math.max(...ue.map(e=>e.recoil));M.translateY(Math.sin(Le*5)*.012+i*.06),M.translateZ(i*.08),z.position.y=-1.15-Math.sin(Math.min(1,Re/.18)*Math.PI)*.25,Ve||W(e,18);for(let t of ue){t.recoil=Math.max(0,t.recoil-e*6),t.barrel.position.z=t.recoil*t.recoil*.45,t.flashAge+=e;let n=t.flashAge/.09;t.flash.visible=n<1,t.flash.scale.set(.29,.29,.5).multiplyScalar(n<1?Math.sin(Math.PI*Math.min(1,n*1.6+.2))*1.3:0),t.light.intensity=t.flashAge<.16?30*(1-t.flashAge/.16):0}ke(),he.update(e)},shoot(e){if(Ve||Re>0)return;let t=Ae.find(e=>!e.live);if(!t)return;Re=.18;let r=ue[U];U=(U+1)%ue.length,t.group.position.copy(r.origin).applyQuaternion(n.quaternion).add(n.position),Te(e.ray,Ze),t.velocity.subVectors(Ze,t.group.position).normalize().multiplyScalar(55),t.age=0,t.live=!0,t.group.visible=!0,t.group.scale.setScalar(.45),t.group.rotation.set(0,0,0),Ee(r,Ze);let i=Ze.clone().project(n);_e.set(i.x,i.y),r.recoil=1,r.flashAge=0,ke();let a=t.velocity.clone().normalize(),o=t.group.position.clone().addScaledVector(a,1.95);for(let e=0;e<6;e++){let e=a.clone().multiplyScalar($(2,6)).add(new K(r.side*$(0,1.5),$(-3,-1),4+c*$(.6,.9)));he.emit(o,{vel:e,size:$(.07,.13),life:$(.25,.4)})}u.boom()},isComplete(){return Be>=i.quota},result(){return{passed:Be>=i.quota}},onEnd(e){Ve=!0,He=e,Ue=0},warmup(){O.impacts.warmup();for(let e of Ae)e.group.visible=!0;for(let{ring:e}of Ie)e.visible=!0;Ke(O.rows[0].houses[0],!1),O.updateEffects(.2,.2,!0);for(let e of ue)e.flash.visible=!0,e.flash.scale.setScalar(.3);he.emit(ue[0].group.getWorldPosition(new K),{size:.2,life:.3}),Fe(Ge(O.rows[0].houses[0]),12),qe(.01,0)},nextCannonIndex(){return U},dispose(){typeof window<`u`&&(window.removeEventListener(`pointermove`,we),window.removeEventListener(`pointerdown`,we)),e.background=d,e.fog=f,l.disposeAll()}}}},rh=5,ih=45,ah=.4,oh=5.7;function sh(e){let t=Dt.clamp((e+24)/24,0,1);return t*t*(3-2*t)}function ch(e){return Dt.lerp(oh,2.6,sh(e))}var lh=e=>{let t=.4,n=t*e;return n>30?e:Math.log1p(Math.exp(n))/t};function uh(e,t){let n=-t,r=ah*(lh(n-rh)-lh(n-ih)),i=.05*Math.max(0,Math.abs(e)-ch(t)+.2)**2,a=sh(t)*Math.min(4,.16*e*e),o=.12*Math.sin(e*.9)*Math.sin(t*.7);return r+i+a+o}var dh=new K(0,1,0);function fh({track:e,scene:t}){let n=new q,r=t=>e(new Yo({roughness:.9,...t})),i=t=>e(new si({color:t})),a={snow:r({color:0xffffff,roughness:.95}),snowLumpy:r({color:0xf4f8ff,roughness:.95,flatShading:!0}),pine:r({color:2383933,flatShading:!0}),bark:r({color:5913122}),wood:r({color:8015660}),darkWood:r({color:4072980}),rock:r({color:7304320,flatShading:!0}),stone:r({color:9078144,flatShading:!0}),mountain:r({color:8228784,flatShading:!0}),red:r({color:0xc8102e,roughness:.6}),coal:r({color:1710618}),carrot:r({color:0xff7a1a}),window:r({color:0xffd27a,emissive:0xffc060,emissiveIntensity:1.6}),gold:r({color:0xe0b24a,metalness:.7,roughness:.35,emissive:6965776})},o=[0xff3b3b,3932010,3902463,0xffc93c].map(i),s=(t,r,i,{rot:a,scale:o,cast:s=!0,receive:c=!0,parent:l=n}={})=>{let u=new Y(e(t),r);return u.position.set(...i),a&&u.rotation.set(...a),o&&u.scale.set(...o),u.castShadow=s,u.receiveShadow=c,l.add(u),u},c=(e,t,n=0)=>[e,uh(e,t)+n,t],l=e(Mf(4,256,(e,t,n)=>{let r=e.createLinearGradient(0,0,0,n);r.addColorStop(0,`#2c5aa6`),r.addColorStop(.38,`#8db6e6`),r.addColorStop(.5,`#f3d6b8`),r.addColorStop(1,`#f3d6b8`),e.fillStyle=r,e.fillRect(0,0,t,n)}));s(new Io(400,32,16),e(new si({map:l,side:1,fog:!1,depthWrite:!1})),[0,0,0],{cast:!1,receive:!1}),t.background=new J(0xf3d6b8),t.fog=new Pn(0xe3e2ea,60,260);let u=new K(-.55,.55,.62).normalize();s(new sa(12,32),e(new si({color:0xfff3d6,fog:!1})),u.clone().multiplyScalar(-350).setY(60).toArray(),{cast:!1,receive:!1}).lookAt(0,0,0),n.add(new bs(0xd6e6ff,0x9aa7bd,1.3));let d=e(new Ls(0xffe2c2,2.6));d.target.position.set(0,6,-20),d.position.copy(d.target.position).addScaledVector(u,60),d.castShadow=!0,d.shadow.mapSize.set(2048,2048),Object.assign(d.shadow.camera,{left:-36,right:36,top:36,bottom:-36,near:1,far:150}),d.shadow.bias=-5e-4,d.shadow.normalBias=.03,n.add(d,d.target);let f=new Mo(70,150,70,150);f.rotateX(-Math.PI/2),f.translate(0,0,-45);let p=f.attributes.position,m=new Float32Array(p.count*3);for(let e=0;e<p.count;e++){let t=p.getX(e),n=p.getZ(e);p.setY(e,uh(t,n));let r=.93+.07*Math.sin(t*1.7+n*.9)*Math.sin(n*1.3);m.set([r*.95,r*.97,r],e*3)}f.setAttribute(`color`,new mr(m,3)),f.computeVertexNormals(),s(f,r({color:0xffffff,vertexColors:!0,roughness:.95}),[0,0,0],{cast:!1});for(let e=0;e<9;e++){let t=$(35,65),n=$(40,75),r=-170+e*42+$(-10,10),i=$(-150,-200);s(new ca(t,n,7),a.mountain,[r,8+n/2,i],{cast:!1,receive:!1}),s(new ca(t*.38,n*.38,7),a.snowLumpy,[r,8+n*.81+.5,i],{cast:!1,receive:!1})}let h=new K(8.5,0,-53),g=[],_=(e,t,n)=>{Math.hypot(e-h.x,t-h.z)<6.5||g.push({x:e,z:t,s:n})};for(let e=-32;e<72;e+=1.7)for(let t of[-1,1]){let n=$(1.2,2.3),r=e<10?3.5:0;Math.random()<.9&&_(t*(ch(-e)+1.6+n*.6+$(0,2.5)+r),-e+$(-.7,.7),n),Math.random()<.8&&_(t*$(12,26),-e+$(-.8,.8),$(1.4,2.6))}for(let e=0;e<40;e++)_($(-24,24),-$(56,75),$(1.4,2.5));let v=[1.3,1,.7],y=e(new ca(1,1.8,8)),b=new Ai(e(new Z(.18,.25,1.2,6)),a.bark,g.length),x=new Ai(y,a.pine,g.length*3),S=new Ai(y,a.snowLumpy,g.length*3),C=new Qt,w=new Ot,T=new K,E=new K;g.forEach((e,t)=>{let n=uh(e.x,e.z)-.2;w.setFromAxisAngle(dh,$(0,Math.PI*2)),b.setMatrixAt(t,C.compose(T.set(e.x,n+.6*e.s,e.z),w,E.setScalar(e.s))),v.forEach((r,i)=>{let a=n+(1.5+i*.95)*e.s;x.setMatrixAt(t*3+i,C.compose(T.set(e.x,a,e.z),w,E.set(r*e.s,e.s,r*e.s))),S.setMatrixAt(t*3+i,C.compose(T.set(e.x,a+.42*e.s,e.z),w,E.set(r*.58*e.s,.5*e.s,r*.58*e.s)))})});for(let e of[b,x,S])e.castShadow=!0,e.receiveShadow=!0,e.frustumCulled=!1,n.add(e);let D=[];for(let e of[-1,1]){let t=[];for(let n=-3;n<=44;n+=2.5)t.push(new K(e*ch(-n),0,-n));t.forEach(e=>e.y=uh(e.x,e.z)),D.push(t)}let O=D.flat(),k=new Ai(e(new Z(.07,.08,1,6)),a.wood,O.length),A=new Ai(e(new Io(1,8,6)),a.snowLumpy,O.length);O.forEach((e,t)=>{k.setMatrixAt(t,C.compose(T.set(e.x,e.y+.5,e.z),w.identity(),E.set(1,1.1,1))),A.setMatrixAt(t,C.compose(T.set(e.x,e.y+1.06,e.z),w.identity(),E.set(.11,.06,.11)))});let j=[];for(let e of D)for(let t=0;t<e.length-1;t++)for(let n of[.45,.85])j.push([e[t].clone().setY(e[t].y+n),e[t+1].clone().setY(e[t+1].y+n)]);let M=new Ai(e(new Z(.035,.035,1,5)),a.wood,j.length),N=new K;j.forEach(([e,t],n)=>{N.subVectors(t,e);let r=N.length();w.setFromUnitVectors(dh,N.normalize()),M.setMatrixAt(n,C.compose(T.addVectors(e,t).multiplyScalar(.5),w,E.set(1,r,1)))});for(let e of[k,A,M])e.castShadow=!0,e.receiveShadow=!0,e.frustumCulled=!1,n.add(e);for(let e=0;e<16;e++){let t=(e%2?1:-1)*$(6.5,13),n=-$(0,48),r=$(.4,1.1),i=s(new ua(r,0),a.rock,c(t,n,r*.3),{rot:[$(0,3),$(0,3),$(0,3)]});s(new Io(r*.85,7,5),a.snowLumpy,[i.position.x,i.position.y+r*.55,n],{scale:[1,.35,1]})}let P=new q;P.position.set(h.x,uh(h.x,h.z),h.z),P.rotation.y=-.35,n.add(P);let F=r({map:e(Mf(128,128,(e,t,n)=>{for(let n=0;n<8;n++)e.fillStyle=n%2?`#6e4426`:`#7d5030`,e.fillRect(0,n*16,t,16),e.fillStyle=`#3a2210`,e.fillRect(0,n*16+14,t,2)},{repeat:[2,3]}))}),I=(e,t,n,r={})=>s(e,t,n,{...r,parent:P});I(new X(5,2.8,4),F,[0,1.4,0]),I(new Eo(new Va([new G(-2.5,0),new G(2.5,0),new G(0,1.6)]),{depth:4,bevelEnabled:!1}),F,[0,2.8,-2]);for(let e of[-1,1])I(new X(3.2,.18,4.8),a.darkWood,[e*1.32,3.62,0],{rot:[0,0,-e*.57]}),I(new X(3.25,.22,4.85),a.snow,[e*1.38,3.78,0],{rot:[0,0,-e*.57]});I(new X(.9,1.7,.1),a.darkWood,[0,.85,2.02]),I(new Ro(.22,.07,6,16),a.pine,[0,1.35,2.1],{cast:!1}),I(new Io(.06,6,5),a.red,[0,1.13,2.16],{cast:!1});for(let e of[-1.6,1.6])I(new X(.9,.7,.08),a.window,[e,1.5,2.02],{cast:!1}),I(new X(.06,.7,.1),a.darkWood,[e,1.5,2.05],{cast:!1}),I(new X(.9,.06,.1),a.darkWood,[e,1.5,2.05],{cast:!1});I(new X(.6,1.6,.6),a.stone,[1.5,4,-.8]),I(new X(.66,.15,.66),a.snow,[1.5,4.85,-.8]);let L=new Io(.06,6,5);for(let e=0;e<=16;e++){let t=-2.5+e/16*5,n=.08*Math.abs(Math.sin(e/16*Math.PI*4));I(L,o[e%o.length],[t,2.75-n,2.1],{cast:!1,receive:!1})}P.updateMatrixWorld(!0);let R=new K(1.5,5,-.8).applyMatrix4(P.matrixWorld),ee=-3.6,te=uh(-3.6,ee)-.1;s(new Z(.08,.09,2.2,8),a.wood,[-3.6,te+1.1,ee]);let ne=new Eo(new Va([new G(0,-.17),new G(.9,-.17),new G(1.15,0),new G(.9,.17),new G(0,.17)]),{depth:.05,bevelEnabled:!1});s(ne,a.wood,[-3.6,te+1.85,ee],{rot:[0,.4,0]}),s(ne,a.wood,[-3.6,te+1.45,-3.5500000000000003],{rot:[0,Math.PI-.3,0]}),s(new Io(.12,8,6),a.snowLumpy,[-3.6,te+2.22,ee],{scale:[1,.5,1]}),s(new Io(1,12,8),a.snowLumpy,c(3.9,-2.2,-.15),{scale:[1.1,.55,.9]});let z=new q;z.position.set(...c(3.4,-1.4,.45)),z.rotation.set(-1,-.5,0),n.add(z),s(new X(.5,.05,1.1),a.red,[0,.12,0],{parent:z});for(let e of[-.22,.22])s(new X(.04,.04,1.2),a.darkWood,[e,0,0],{parent:z}),s(new Ro(.12,.02,5,10,Math.PI),a.darkWood,[e,.12,-.6],{rot:[0,Math.PI/2,0],parent:z});let B=new q;B.position.set(-5,uh(-5,-7.5),-7.5),B.rotation.y=.5,n.add(B),s(new Io(.55,14,10),a.snow,[0,.5,0],{parent:B}),s(new Io(.4,14,10),a.snow,[0,1.2,0],{parent:B}),s(new Io(.3,14,10),a.snow,[0,1.78,0],{parent:B}),s(new ca(.06,.3,8),a.carrot,[0,1.76,.4],{rot:[Math.PI/2,0,0],parent:B}),s(new Ro(.27,.08,6,16),a.red,[0,1.52,0],{rot:[Math.PI/2,0,0],parent:B});for(let e of[-.1,.1])s(new Io(.04,6,5),a.coal,[e,1.86,.26],{parent:B});let V=new q;V.position.set(6.4,uh(6.4,-4),-4),n.add(V),s(new Z(.12,.15,.5,6),a.bark,[0,.25,0],{parent:V}),[1,.78,.55].forEach((e,t)=>{s(new ca(e,1.1,9),a.pine,[0,.8+t*.6,0],{parent:V});for(let n=0;n<7;n++){let r=n/7*Math.PI*2+t,i=e*.62;s(L,o[(n+t)%o.length],[Math.sin(r)*i,.6+t*.6,Math.cos(r)*i],{parent:V,cast:!1,receive:!1})}}),s(new jo(.16,0),a.gold,[0,2.35,0],{parent:V});let H=new Float32Array(2100);for(let e=0;e<700;e++)H.set([$(-25,25),$(0,28),$(-60,10)],e*3);let re=e(new kr);return re.setAttribute(`position`,new mr(H,3)),n.add(new $i(re,e(new Ji({map:Uf(e),color:0xffffff,size:.14,transparent:!0,depthWrite:!1})))),{group:n,chimneyTop:R,update(e,t){for(let n=0;n<700;n++){let r=n*3+1;H[r]-=e*1.2,H[n*3]+=Math.sin(t*.8+n)*e*.4,H[r]<0&&(H[r]=28)}re.attributes.position.needsUpdate=!0}}}function ph(e){let t=t=>e(new Yo({roughness:.7,...t})),n=e(Mf(64,64,(e,t,n)=>{e.fillStyle=`#ffffff`,e.fillRect(0,0,t,n),e.strokeStyle=`#d7263d`,e.lineWidth=12;for(let r=-t;r<t*2;r+=32)e.beginPath(),e.moveTo(r,0),e.lineTo(r+n,n),e.stroke()},{repeat:[1,3]})),r={ski:t({color:0xd7263d,roughness:.4}),pole:t({color:3816004,metalness:.6,roughness:.4}),grip:t({color:1118481}),wood:t({color:7029798,roughness:.9}),cane:t({map:n,roughness:.4}),paper:t({color:2781147,roughness:.6}),ribbon:t({color:0xf2c14e,roughness:.4}),boot:t({color:5911840,roughness:.8}),sole:t({color:1842204})},i={box:e(new X(1,1,1)),cyl:e(new Z(1,1,1,8)),hook:e(new Ro(1,.33,6,12,Math.PI))},a=(e,t,n,r=[0,0,0],a=[0,0,0])=>{let o=new Y(i[e],t);return o.scale.set(...n),o.position.set(...r),o.rotation.set(...a),o.castShadow=!0,o},o=(...e)=>{let t=new q;return t.add(...e),t};return[()=>o(a(`box`,r.ski,[.12,1.7,.04]),a(`box`,r.ski,[.12,.25,.04],[0,.93,.07],[-.6,0,0])),()=>o(a(`cyl`,r.pole,[.018,1.25,.018]),a(`cyl`,r.grip,[.03,.18,.03],[0,.58,0]),a(`cyl`,r.grip,[.08,.01,.08],[0,-.52,0])),()=>o(a(`cyl`,r.wood,[.045,1.2,.045]),a(`cyl`,r.wood,[.022,.45,.022],[.12,.25,0],[0,0,-.75]),a(`cyl`,r.wood,[.02,.35,.02],[-.1,-.15,0],[0,0,.85])),()=>o(a(`cyl`,r.cane,[.045,.85,.045]),a(`hook`,r.cane,[.14,.14,.14],[.14,.42,0])),()=>o(a(`box`,r.paper,[.4,.4,.4]),a(`box`,r.ribbon,[.42,.42,.07]),a(`box`,r.ribbon,[.07,.42,.42])),()=>o(a(`box`,r.boot,[.17,.45,.2],[0,.1,0]),a(`box`,r.sole,[.18,.12,.36],[0,-.16,.08]))]}function mh({tone:e,burst:t}){return{poof(){t({dur:.18,vol:.45,freq:1400}),e({type:`sine`,from:180,to:70,dur:.15,vol:.3})},bigPoof(){t({dur:.5,vol:.7,freq:900}),e({type:`sine`,from:120,to:35,dur:.45,vol:.5}),t({dur:.35,vol:.2,freq:5e3,delay:.04})},thump(){t({dur:.12,vol:.3,freq:500})},rumble(e=.3){t({dur:.24,vol:e,freq:160})},splat(){t({dur:.25,vol:.6,freq:700}),e({type:`sine`,from:260,to:60,dur:.22,vol:.45}),e({type:`triangle`,from:90,to:50,dur:.3,vol:.3,delay:.03})}}}function hh(e){return e.hits+e.children.reduce((e,t)=>e+hh(t),0)}function gh(e,t=[]){t.push(e);for(let n of e.children)gh(n,t);return t}function _h({totalHits:e,maxBalls:t,splitChance:n},r,i=Math.random){let a=r.length-1;for(let o=0;;o++){let s=o>=20,c=1,l=0,u=e=>{let r={tier:e,hits:0,children:[]};if(e>=a)return r;let o=t-c,d=e>=1&&(i()<n||s&&!l);if(o>=1&&d){let t=o>=2&&i()<.35?3:2;c+=t-1,l++;let n=Math.min(a,e+t-1);for(let e=0;e<t;e++)r.children.push(u(n))}else(e<2||!s&&i()<.6)&&r.children.push(u(e+1));return r},d=u(0),f=gh(d);if((l||t<2)&&f.length<=e)return vh(f,e,r),d}}function vh(e,t,n){let r=e.map(e=>n[e.tier]**2),i=r.reduce((e,t)=>e+t,0),a=t-e.length,o=r.map(e=>a*e/i);e.forEach((e,t)=>e.hits=1+Math.floor(o[t]));let s=t-e.reduce((e,t)=>e+t.hits,0),c=e.map((e,t)=>t).sort((e,t)=>o[t]%1-o[e]%1);for(let t=0;s>0;t=(t+1)%e.length,s--)e[c[t]].hits++}var yh=t({default:()=>zh}),bh=new K(0,1.7,3),xh=new K(0,4.5,-30),Sh={x:0,z:-47,v:2},Ch=[{r:2.2,color:0xffffff,roughness:.95,metalness:0},{r:1.85,color:0xf8faff,roughness:.94,metalness:0},{r:1.5,color:0xf1f5fb,roughness:.92,metalness:0},{r:1.2,color:0xecf1f9,roughness:.91,metalness:0},{r:.95,color:0xe6edf7,roughness:.9,metalness:0}],wh=.003,Th=.18,Eh=.45,Dh=.14,Oh=128,kh=4,Ah=10,jh=16,Mh=.9,Nh=2.4,Ph=3.6,Fh=3.4,Ih=bh.z,Lh=15,Rh=.8,zh={id:`snowball-hill`,order:20,title:`POWDER`,recap:{earned:`Powdering`,penalized:null,bonus:`Safety`},outdoors:!1,tuning(e=0){e=Math.max(0,e);let t=Math.round(e<=5?Pd(e,22,23.6):Pd(e-5,30,31.2,42)),n=Pd(e,.25,.4,2);return{duration:null,totalHits:t,maxBalls:Math.round(Pd(e,3,3.2,5)),splitChance:Pd(e,.55,.58,.8),shoveMin:1.5*n,shoveMax:2.6*n,maxShove:Pd(e,3,3.8,11),pointsPerHit:25,pointsPerLayer:50,pointsPerClear:100,pointsPerMeter:6.5}},create(e){return Bh(e)}};function Bh({scene:e,root:t,camera:n,sfx:r,params:i,setCounter:a,award:o}){let s=mh(r),c=Td(),l=fh({track:c,scene:e});t.add(l.group),n.position.copy(bh),n.lookAt(xh);let u=jf(t,{floorY:(e,t)=>uh(e,t)+.05}),d=Wf(t,c,{max:128}),f=ph(c),p=c(Vh()),m=Ch.map(({color:e,roughness:t,metalness:n})=>c(new Yo({color:e,roughness:t,metalness:n,vertexColors:!0}))),h=c(new ko(1,0)),g=c(new Yo({color:0xf6f9ff,roughness:.95,flatShading:!0})),_=Array.from({length:Oh},()=>new Y(h,g)),v=[],y=0,b=0,x=0,S=0,C=!1,w=0,T=null,E=null,D=_h(i,Ch.map(e=>e.r)),O=()=>v.reduce((e,t)=>e+t.hitsLeft+t.node.children.reduce((e,t)=>e+hh(t),0),0),k=e=>Math.max(0,Ih-(e.z+e.r*.85)),A=()=>v.length?Math.min(...v.map(k)):0,j=()=>Math.round(Math.max(0,w)*10)/10,M=(e=!0)=>{let t=j();a?.(`Distance`,t.toFixed(1),{urgent:e&&t>0&&t<Lh})};function N({node:e,x:n,z:r,v:i,vx:a=0,vy:o=0,hy:s=0,junkCount:l=0}){let u=e.tier,d=new q,h=new Y(c(p.clone()),m[u]);h.castShadow=!0,h.receiveShadow=!0,d.add(h),d.quaternion.setFromEuler(new ln($(0,6),$(0,6),$(0,6)));let g=Ch[u].r,_={group:d,snow:h,items:[],node:e,tier:u,hitsLeft:e.hits,r:g,x:n,z:r,v:i,vx:a,vy:o,hy:s,squash:0,seed:$(0,10)};for(let e=0;e<l;e++){let e=yd(f)(),t=new K().randomDirection();e.quaternion.setFromUnitVectors(new K(0,1,0),t),e.rotateY($(0,Math.PI*2)),e.rotateX($(-.7,.7)),d.add(e),_.items.push({obj:e,dir:t})}return d.traverse(e=>e.userData.ball=_),P(_,g),L(_),t.add(d),v.push(_),_}function P(e,t){e.r=t;for(let{obj:n,dir:r}of e.items)n.position.copy(r).multiplyScalar(t*.85)}function F(e){P(e,Ch[e.tier].r*(1-Th*(1-e.hitsLeft/e.node.hits)))}function I(e,t){let n=Math.max(0,Mh-e.hy),r=t*n/Mh;e.vy=Math.min(Math.sqrt(32*n),Math.max(e.vy,r))}function L(e){e.group.position.set(e.x,uh(e.x,e.z)+e.r*1.03+e.hy,e.z);let t=.18*e.squash;e.snow.scale.set(e.r*(1+t),e.r*(1-t),e.r*(1+t))}let R=new K,ee=new Ot;function te(e,t,n){if(n){let n=uh(e.x,e.z-.5)-uh(e.x,e.z+.5);if(e.v=xd(e.v+(kh*n-.15)*t,.5,Ah),e.z+=e.v*t,!C&&e.hy===0&&e.vy<=0){let n=Ch[e.tier].r;P(e,Math.min(n,e.r+n*e.v*t*wh))}let r=sh(e.z);e.vx+=Math.sin(y*.7+e.seed)*.4*(1-r)*t,e.vx*=Math.exp(-(.8+8*r)*t),e.x+=e.vx*t,e.x*=Math.exp(-r*e.v*.35*t);let i=ch(e.z),a=Math.max(.05,i-.3-e.r);if(Math.abs(e.x)>a){let t=Math.sign(e.x);if(e.x=t*a,Math.abs(e.vx)>1){s.thump();let n=new K(t*(i-.3),uh(e.x,e.z)+e.r*.6,e.z);for(let e=0;e<6;e++)d.emit(n,{vel:{x:-t*$(.5,2),y:$(.5,2),z:$(-1,1)},size:.5,grow:2.5,life:.7,drag:2})}e.vx=-e.vx*.7}e.vy-=jh*t,e.hy+=e.vy*t,e.hy<0&&(e.hy=0,e.vy=e.vy<-4?-e.vy*.3:0);let o=Math.hypot(e.v,e.vx);if(R.set(e.v,0,-e.vx).normalize(),ee.setFromAxisAngle(R,o*t/e.r),e.group.quaternion.premultiply(ee),e.hy===0&&Math.random()<e.v*e.r*2.2*t){let t=uh(e.x,e.z);d.emit(new K(e.x+$(-.6,.6)*e.r,t+.2,e.z-e.r*.2),{vel:{x:$(-1.2,1.2),y:$(1,2.5),z:-e.v*.25},size:.35+e.r*.25,grow:2.2,life:$(.5,.9),drag:2,gravity:1.5})}}e.squash*=Math.exp(-8*t),L(e)}function ne(e){v.splice(v.indexOf(e),1);for(let t of[...e.items])z(e,t);t.remove(e.group)}function z(e,n){e.items.splice(e.items.indexOf(n),1);let r=n.dir.clone().applyQuaternion(e.group.quaternion);t.attach(n.obj),u.add(n.obj,{vel:{x:r.x*$(3,6),y:Math.abs(r.y)*4+$(3,6),z:r.z*$(3,6)+1},spin:Ed(12),life:1.4,bounce:.35})}function B(e,t,n,r=1){let i=Math.round(16*r);for(let a=0;a<i;a++){let i=_.pop();if(!i)break;i.position.copy(e),i.scale.setScalar($(.06,.18)*(.6+n*.4)*Math.sqrt(r));let a=new K().randomDirection().multiplyScalar($(2,6)*Math.sqrt(r)).addScaledVector(t,3.5);u.add(i,{vel:{x:a.x,y:a.y+2.5,z:a.z+1.5},spin:Ed(12),life:$(.45,.85)*Math.sqrt(r),bounce:.2,shrinkAt:.35,onDone:()=>_.push(i)})}let a=Math.round(14*r);for(let i=0;i<a;i++){let i=new K().randomDirection().multiplyScalar($(.8,3)*Math.sqrt(r)).addScaledVector(t,2);d.emit(e.clone().add(new K($(-.3,.3),$(-.3,.3),$(-.3,.3))),{vel:i,size:(.75+n*.35)*Math.sqrt(r),grow:3.2,life:$(.35,.6)*Math.sqrt(r),drag:2.2,gravity:-.2,opacity:.95,color:yd([0xe4ecf7,0xcfdbee,0xbccbe4])})}}function V(e,t){let n=e.snow.worldToLocal(t.clone()).normalize(),r=e.snow.geometry,i=r.attributes.position,a=r.attributes.color,o=new K,s=Math.cos(Eh*$(.85,1.15));for(let e=0;e<i.count;e++){o.fromBufferAttribute(i,e);let t=o.dot(n)/o.length();if(t<=s)continue;let r=(t-s)/(1-s),c=r*r*(3-2*r);o.multiplyScalar(1-Dh*c),i.setXYZ(e,o.x,o.y,o.z),a.setXYZ(e,a.getX(e)*(1-.18*c),a.getY(e)*(1-.12*c),a.getZ(e))}i.needsUpdate=!0,a.needsUpdate=!0,r.computeVertexNormals()}function H(e,t){let n=t.clone().sub(e.group.position).normalize();V(e,t),B(t,n,e.r,1),s.poof(),I(e,Nh),e.squash=1;let r=Ch[0].r/e.r,a=$(i.shoveMin,i.shoveMax)*r*(1-.9*sh(e.z));e.vx=xd(e.vx+(Math.random()<.5?-1:1)*a,-i.maxShove,i.maxShove),b=Math.max(b,.035),e.items.length&&Math.random()<.3&&z(e,yd(e.items)),w=A(),--e.hitsLeft,e.hitsLeft>0?(F(e),o(i.pointsPerHit)):re(e),v.length?(w=A(),M(!0)):M(!1)}function re(e){B(e.group.position.clone(),new K(0,1,0),e.r,2.2),s.bigPoof(),b=Math.max(b,.07);for(let t of[...e.items])z(e,t);let{children:t}=e.node;if(!t.length){ne(e),o(i.pointsPerHit+i.pointsPerClear);return}if(o(i.pointsPerHit+i.pointsPerLayer),t.length>1){let n=t.length===2?[-1,1]:[-1,0,1];t.forEach((t,r)=>{let i=n[r];I(N({node:t,x:e.x+i*Ch[t.tier].r*1.1,z:e.z,v:e.v,vx:i*$(2.5,4)+$(-.4,.4),vy:e.vy,hy:e.hy}),Fh)}),ne(e);return}let[n]=t,r=n.tier;e.node=n,e.tier=r,e.hitsLeft=n.hits;for(let t of[`position`,`normal`,`color`])e.snow.geometry.attributes[t].copy(p.attributes[t]),e.snow.geometry.attributes[t].needsUpdate=!0;e.snow.material=m[r],P(e,Ch[r].r),I(e,Ph)}function ie(e){C=!0,w=0,M(!1),e.v=Math.max(e.v,7),e.vy=0,e.hy=0;let t=new K(bh.x,0,bh.z+2);t.y=uh(t.x,t.z)+.28,T={elapsed:0,position:n.position.clone(),rotation:n.quaternion.clone(),landing:t,skyRotation:new Ot().setFromEuler(new ln(Math.PI/2-.08,0,.08))},B(n.position.clone(),new K(0,.5,1).normalize(),e.r,1.5),s.splat(),s.bigPoof(),E=document.createElement(`div`),Object.assign(E.style,{position:`fixed`,inset:`0`,pointerEvents:`none`,background:`radial-gradient(circle at 12% 85%, #fff 0 14%, transparent 15%),radial-gradient(circle at 88% 12%, #fff 0 11%, transparent 12%),radial-gradient(circle at 80% 92%, #fff 0 9%, transparent 10%),radial-gradient(ellipse at 50% 50%, transparent 55%, rgba(240,246,255,0.6) 85%, #fff 100%)`}),document.getElementById(`game`).after(E)}return N({...Sh,node:D,junkCount:4}),w=A(),M(!1),{hitsLeft:O,distance:j,bonus:()=>C?0:Math.round(j()*i.pointsPerMeter),update(e,t){y+=e,l.update(e,y),u.update(e),d.update(e);let r=t||C;for(let t of[...v])te(t,e,r);if(t&&!C){let e=v.find(e=>e.z+e.r*.85>Ih);e?ie(e):v.length&&(w=A(),M(!0))}if(S-=e,S<=0&&(S=.35,d.emit(l.chimneyTop,{vel:{x:.3,y:.8,z:0},size:.7,grow:3.5,life:4,color:0xd3d7de,opacity:.6,drag:.2,gravity:-.05})),x-=e,r&&v.length&&x<=0){x=.2;let e=Math.max(...v.map(e=>xd(1-(Ih-e.z)/55,0,1)*(e.r/Ch[0].r)));s.rumble(.08+.35*e),T||(b=Math.max(b,e*.05))}if(T){T.elapsed+=e;let t=Math.min(1,T.elapsed/Rh);n.position.lerpVectors(T.position,T.landing,t*t),n.position.y+=Math.sin(Math.PI*t)*.15,n.quaternion.slerpQuaternions(T.rotation,T.skyRotation,1-(1-t)**3),E.style.opacity=String(1-t*.65)}else b*=Math.exp(-8*e),n.position.set(bh.x+$(-1,1)*b,bh.y+$(-1,1)*b,bh.z),n.lookAt(xh)},shoot(e){if(C)return;let[t]=e.intersectObjects(v.map(e=>e.group),!0),n=t?.object.userData.ball;n&&v.includes(n)&&H(n,t.point)},warmup(){let e=new K(0,-30,0);d.emit(e);let n=new Y(h,g);n.position.copy(e),t.add(n);for(let n of f){let r=n();r.position.copy(e),t.add(r)}for(let n of m){let r=new Y(p,n);r.position.copy(e),t.add(r)}},isComplete:()=>!C&&v.length===0,isFailed:()=>C,result:()=>({passed:!C&&v.length===0}),onEnd(e){!e&&!T&&v.length?ie(v.reduce((e,t)=>t.z>e.z?t:e)):(e&&v.length&&(w=A()),M(!1))},dispose(){E?.remove(),c.disposeAll()}}}function Vh(){let e=new Io(1,36,24),t=e.attributes.position,n=new Float32Array(t.count*3),r=new K;for(let e=0;e<t.count;e++){r.fromBufferAttribute(t,e);let i=.06*Math.sin(3.1*r.x+1.3)*Math.sin(2.7*r.y+.4)*Math.sin(3.3*r.z+2.1)+.025*Math.sin(7.3*r.x)*Math.sin(6.1*r.y+1)*Math.sin(6.7*r.z);r.multiplyScalar(1+i),t.setXYZ(e,r.x,r.y,r.z);let a=.9+.1*Math.sin(5*r.x+2*r.z)*Math.sin(4*r.y);n.set([a*.95,a*.97,a],e*3)}return e.setAttribute(`color`,new mr(n,3)),e.computeVertexNormals(),e}function Hh({tone:e,burst:t}){return{bonk(){e({type:`sine`,from:220,to:880,dur:.22,vol:.35}),e({type:`triangle`,from:660,to:330,dur:.15,vol:.15,delay:.05})},thud(){t({dur:.18,vol:.35,freq:450})},ouch(){e({type:`sawtooth`,from:700,to:180,dur:.35,vol:.16})}}}var Uh=t({default:()=>Zh}),Wh=[`BONK!`,`SPLAT!`,`KER-FLUMP!`,`POW!`,`FWOOMP!`,`SMOOSH!`],Gh=[`OW!`,`HEY!`,`MY HAT!`,`RUDE!`,`HR WILL HEAR OF THIS`],Kh=-2.6,qh=.35,Jh=.3,Yh=18,Xh=[...[-3.6,-1.8,0,1.8,3.6].map(e=>({x:e,z:0,scale:1})),...[-2.7,-.9,.9,2.7].map(e=>({x:e,z:-3,scale:.9}))],Zh={id:`snowman-smash`,inRotation:!1,order:900,title:`SNOWMAN SMASH`,tuning(e){return{duration:20,quota:Math.round(Pd(e,6,12,20)),upTime:Pd(e,1.9,1,.55),spawnEvery:Pd(e,.85,.45,.25),maxUp:Math.round(Pd(e,3,5,7)),elfChance:Pd(e,.12,.3,.4),hitPoints:100,elfPenalty:150}},create(e){return Qh(e)}};function Qh({root:e,camera:t,sfx:n,params:r,setGoal:i,award:a,penalize:o}){let s=Hh(n);t.position.set(0,1.7,7),t.lookAt(0,1.1,-1);let c={sphere:new Io(1,24,16),cone:new ca(1,1,12),cyl:new Z(1,1,1,16),torus:new Ro(1,.35,8,20)},l={snow:new Yo({color:0xffffff,roughness:.95}),bank:new Yo({color:0xcfe0f5,roughness:1}),coal:new Yo({color:1710618,roughness:.6}),carrot:new Yo({color:0xff7a1a,roughness:.7}),hat:new Yo({color:2236970,roughness:.5}),scarf:new Yo({color:0xe3263b,roughness:.8}),twig:new Yo({color:5913120,roughness:1}),elf:new Yo({color:2071893,roughness:.8}),skin:new Yo({color:0xf2c29b,roughness:.8}),elfHat:new Yo({color:0xe3263b,roughness:.8}),belt:new Yo({color:2824720,roughness:.6})},u=(e,t,{pos:n=[0,0,0],scale:r=[1,1,1],rot:i=[0,0,0]}={})=>{let a=new Y(c[e],l[t]);return a.position.set(...n),a.scale.set(...r),a.rotation.set(...i),a.castShadow=!0,a},d=new q;for(let[e,t]of[[.8,5.4],[-2.2,4.4]])for(let[n,r,i]of[[0,t,.95],[-t*.55,t*.45,.8],[t*.5,t*.5,.85]]){let t=u(`sphere`,`bank`,{pos:[n,0,e],scale:[r,i,.9]});t.receiveShadow=!0,d.add(t)}e.add(d);function f(){let e=new q;e.add(u(`sphere`,`snow`,{pos:[0,.55,0],scale:[.55,.55,.55]})),e.add(u(`sphere`,`snow`,{pos:[0,1.25,0],scale:[.4,.4,.4]})),e.add(u(`sphere`,`coal`,{pos:[0,1.3,.39],scale:[.05,.05,.05]})),e.add(u(`sphere`,`coal`,{pos:[0,1.12,.38],scale:[.05,.05,.05]})),e.add(u(`cyl`,`twig`,{pos:[-.6,1.35,0],scale:[.03,.6,.03],rot:[0,0,1]})),e.add(u(`cyl`,`twig`,{pos:[.6,1.35,0],scale:[.03,.6,.03],rot:[0,0,-1]})),e.add(u(`torus`,`scarf`,{pos:[0,1.58,0],scale:[.27,.27,.3],rot:[Math.PI/2,0,0]}));let t=new q;return t.position.y=1.85,t.add(u(`sphere`,`snow`,{scale:[.3,.3,.3]})),t.add(u(`sphere`,`coal`,{pos:[-.1,.07,.26],scale:[.04,.04,.04]})),t.add(u(`sphere`,`coal`,{pos:[.1,.07,.26],scale:[.04,.04,.04]})),t.add(u(`cone`,`carrot`,{pos:[0,-.02,.42],scale:[.06,.3,.06],rot:[Math.PI/2,0,0]})),Math.random()<.6&&(t.add(u(`cyl`,`hat`,{pos:[0,.24,0],scale:[.3,.03,.3]})),t.add(u(`cyl`,`hat`,{pos:[0,.42,0],scale:[.2,.35,.2]}))),e.add(t),{group:e,head:t,upY:0,kind:`snowman`}}function p(){let e=new q;e.add(u(`cyl`,`elf`,{pos:[0,.75,0],scale:[.3,.9,.3]})),e.add(u(`cyl`,`belt`,{pos:[0,.75,0],scale:[.31,.08,.31]})),e.add(u(`sphere`,`skin`,{pos:[0,1.45,0],scale:[.26,.26,.26]})),e.add(u(`cone`,`skin`,{pos:[-.27,1.5,0],scale:[.06,.2,.06],rot:[0,0,1.2]})),e.add(u(`cone`,`skin`,{pos:[.27,1.5,0],scale:[.06,.2,.06],rot:[0,0,-1.2]})),e.add(u(`sphere`,`coal`,{pos:[-.08,1.5,.23],scale:[.035,.035,.035]})),e.add(u(`sphere`,`coal`,{pos:[.08,1.5,.23],scale:[.035,.035,.035]}));let t=new q;return t.position.y=1.65,t.add(u(`cone`,`elfHat`,{pos:[0,.25,0],scale:[.24,.55,.24],rot:[0,0,-.25]})),t.add(u(`sphere`,`snow`,{pos:[.13,.52,0],scale:[.07,.07,.07]})),e.add(t),{group:e,head:t,upY:.25,kind:`elf`}}let m=[],h=[],g=new Set,_=.4,v=0,y=()=>i(`${v} / ${r.quota}`);y();function b(){let t=Xh.filter(e=>!g.has(e));if(!t.length)return;let n=yd(t);g.add(n);let i=Math.random()<r.elfChance?p():f();i.slot=n,i.state=`rising`,i.p=0,i.timer=0,i.wobble=$(0,Math.PI*2),i.group.position.set(n.x,Kh,n.z),i.group.scale.setScalar(n.scale),i.group.rotation.y=$(-.3,.3),i.group.traverse(e=>e.userData.target=i),e.add(i.group),m.push(i)}function x(t){e.remove(t.group),g.delete(t.slot),m.splice(m.indexOf(t),1)}function S(t,n,r,i=3,a=0){e.attach(t),h.push({obj:t,vel:n,spin:r,life:i,shrink:a})}function C(t,n=10,r=.09){for(let i=0;i<n;i++){let n=u(`sphere`,`snow`,{pos:[t.x,t.y,t.z],scale:[r,r,r]});n.castShadow=!1,e.add(n),h.push({obj:n,vel:new K($(-3,3),$(1,5),$(-1,3)),spin:new K,life:$(.4,.8),shrink:2.5})}}let w=e=>e.state===`up`||e.state===`rising`&&e.p>.4;function T(e,t){v+=1,y(),a(r.hitPoints,yd(Wh)),s.bonk(),C(t),S(e.head,new K($(-3,3),$(6,9),$(.5,2.5)),new K($(-12,12),$(-12,12),$(-12,12))),e.state=`squash`,e.timer=0}function E(e){o(r.elfPenalty,yd(Gh)),s.ouch(),S(e.head,new K($(-1,1),7,1),new K(0,0,$(8,14))),e.state=`ouch`,e.timer=0}return{update(t,n){if(n){_-=t;let e=m.filter(e=>e.state===`rising`||e.state===`up`).length;_<=0&&e<r.maxUp&&(b(),_=r.spawnEvery*$(.7,1.3))}for(let e of[...m]){let i=e.group;if(e.timer+=t,e.wobble+=t*6,e.state===`rising`)e.p=Math.min(1,e.p+t/qh),i.position.y=Kh+(e.upY-Kh)*Sd(e.p),e.p>=1&&(e.state=`up`,e.timer=0);else if(e.state===`up`)i.rotation.z=Math.sin(e.wobble)*.06,(!n||e.timer>r.upTime)&&(e.state=`sinking`);else if(e.state===`sinking`)e.p=Math.max(0,e.p-t/Jh),i.position.y=Kh+(e.upY-Kh)*Cd(e.p),e.p<=0&&x(e);else if(e.state===`squash`){let n=Cd(Math.min(1,e.timer/.25));i.scale.set(e.slot.scale*(1+.35*n),e.slot.scale*(1-.7*n),e.slot.scale*(1+.35*n)),e.timer>.5&&(i.position.y-=t*4),i.position.y<Kh&&x(e)}else e.state===`ouch`&&(i.rotation.z=Math.sin(e.timer*50)*.15*Math.max(0,1-e.timer*2),e.timer>.4&&(i.position.y-=t*6),i.position.y<Kh&&x(e))}for(let n of[...h])n.vel.y-=Yh*t,n.obj.position.addScaledVector(n.vel,t),n.obj.rotation.x+=n.spin.x*t,n.obj.rotation.y+=n.spin.y*t,n.obj.rotation.z+=n.spin.z*t,n.shrink&&n.obj.scale.multiplyScalar(Math.max(0,1-n.shrink*t)),n.life-=t,(n.life<=0||n.obj.position.y<-3)&&(e.remove(n.obj),h.splice(h.indexOf(n),1))},shoot(e){let t=m.filter(w).map(e=>e.group),[n]=e.intersectObjects([...t,d],!0);if(!n)return;let r=n.object.userData.target;r?r.kind===`snowman`?T(r,n.point):E(r):(s.thud(),C(n.point,6,.07))},isComplete:()=>v>=r.quota,result:()=>({passed:v>=r.quota}),dispose(){Object.values(c).forEach(e=>e.dispose()),Object.values(l).forEach(e=>e.dispose())}}}function $h({track:e,width:t,height:n,center:r,glass:i}){let a=new q;a.position.copy(r);let o=(t-.045)/2,s=(n-.045)/2,l=e(new Mo(o,s)),u=e(new Yo({color:0xb6d5ff,transparent:!0,opacity:.3,roughness:.12,side:2,depthWrite:!1})),d=e(new Li({color:0xb6c8da,vertexColors:!0,transparent:!0,opacity:.4,depthWrite:!1})),f=e(new Yo({color:0xb6d5ff,emissive:3692410,emissiveIntensity:.25,transparent:!0,opacity:.65,roughness:.1,metalness:.25,side:2,depthWrite:!1})),p=[];for(let r of[-1,1])for(let c of[-1,1]){let u=[];for(let e=0;e<18;e++){let t=e/18*Math.PI*2,n=e%2?$(.48,.61):$(.72,.86);u.push(new G(Math.cos(t)*o/2*n,Math.sin(t)*s/2*n))}let f=new Va;f.moveTo(-o/2,-s/2),f.lineTo(o/2,-s/2),f.lineTo(o/2,s/2),f.lineTo(-o/2,s/2),f.closePath(),f.holes.push(new Ba([...u].reverse()));let m=e(new Po(f)),h=e(new kr().setFromPoints(u.map(e=>new K(e.x,e.y,.003)))),g=u.flatMap(()=>{let e=$(.3,1);return[e,e,e]});h.setAttribute(`color`,new _r(g,3));let _=new qi(h,d);_.raycast=()=>{};let v=u.map((t,n)=>{let r=u[(n+1)%u.length],i=new K((t.x+r.x)/3,(t.y+r.y)/3,0),a=new kr;return a.setAttribute(`position`,new _r([-i.x,-i.y,0,t.x-i.x,t.y-i.y,0,r.x-i.x,r.y-i.y,0],3)),a.computeVertexNormals(),{geometry:e(a),centroid:i}}),y=new Y(l,i);y.position.set(r*(t+.045)/4,c*(n+.045)/4,0);let b={mesh:y,brokenGeo:m,edges:_,shards:v,broken:!1,snowCarry:0};y.userData={kind:`window-pane`,pane:b},a.add(y),p.push(b)}let m=new Uint8Array(1024);for(let e=0;e<16;e++)for(let t=0;t<16;t++){let n=Math.hypot((t+.5)/8-1,(e+.5)/8-1),r=Math.max(0,Math.min(1,(1-n)/.4));m.set([255,255,255,Math.round(r*255)],(e*16+t)*4)}let h=e(new xi(m,16,16));h.magFilter=c,h.minFilter=c,h.needsUpdate=!0;let g=e(new Ji({color:0xe0edff,size:.045,map:h,transparent:!0,opacity:.72,depthWrite:!1})),_=Array.from({length:96},()=>({age:0,life:0,position:new K,velocity:new K,phase:$(0,Math.PI*2)})),v=e(new kr),y=new _r(new Float32Array(_.length*3),3);y.setUsage(ze),v.setAttribute(`position`,y),v.setDrawRange(0,0);let b=new $i(v,g);b.frustumCulled=!1,b.raycast=()=>{},a.add(b);let x=0;return{group:a,panes:p,snowTexture:h,update(e,t){for(let t of p)if(t.broken)for(t.snowCarry+=e*5;t.snowCarry>=1;){--t.snowCarry;let e=_[x++%_.length];e.age=0,e.life=$(3,4),e.position.copy(t.mesh.position).add(new K($(-o*.14,o*.14),$(-s*.14,s*.14),.03)),e.velocity.set($(-.12,.2),$(-.6,-.35),$(.45,.9))}let n=0;for(let i of _)i.age>=i.life||(i.age+=e,i.velocity.y-=e*.08,i.position.addScaledVector(i.velocity,e),i.position.x+=Math.sin(t*1.5+i.phase)*e*.08,i.position.y+r.y<.03||i.age>=i.life?i.life=0:y.setXYZ(n++,i.position.x,i.position.y,i.position.z));y.needsUpdate=!0,v.setDrawRange(0,n)},breakPane(e,{root:t,fx:n}){if(e.broken)return!1;e.broken=!0,e.mesh.geometry=e.brokenGeo,e.mesh.material=u,e.mesh.add(e.edges),e.mesh.updateWorldMatrix(!0,!1);for(let[r,{geometry:i,centroid:a}]of e.shards.entries()){let o=r%6==0,s=new Y(i,f);o&&s.scale.setScalar(.4),s.position.copy(t.worldToLocal(e.mesh.localToWorld(a.clone()))),s.quaternion.copy(e.mesh.getWorldQuaternion(new Ot)),n.add(s,{vel:{x:a.x*6+$(-.6,.6),y:o?$(.1,.6):$(.4,2),z:o?$(.3,.7):$(-4.5,-2)},spin:Ed(12),gravity:9,drag:.5,bounce:.12,life:$(1.5,2.4)})}return!0},warmup(){let t=new Y(p[0].brokenGeo,u),n=new Y(p[0].shards[0].geometry,f),r=new qi(p[0].edges.geometry,d),i=new $i(e(new kr().setFromPoints([new K])),g);i.raycast=()=>{};for(let e of[t,n,r,i])e.position.set(0,-20,0),a.add(e)}}}var eg={back:-2.85,front:6.8,left:-3.15,right:3.15,height:3.45,counterY:.68,counterZ:1.38,exitZ:-1.15,exitHalfW:.68,exitTop:2.4},tg=[0xff3b3b,3932010,3902463,0xffc93c,0xfff1d6];function ng({track:e}){let t=new q,n=rg(e),r=t=>e(new Yo({roughness:.82,...t})),i=(t,n,r={})=>e(new si({color:new J(t).multiplyScalar(n),...r})),a=tg.map(e=>new J(e)),o=a.map(t=>e(new si({color:t.clone().multiplyScalar(2.6)}))),s={wallpaper:r({map:n.wallpaper}),wainscot:r({map:n.wainscot,roughness:.58}),trim:r({color:0xebe0cc,roughness:.48}),floor:r({map:n.floor,roughness:.52}),ceiling:r({color:4535337}),beam:r({color:3809812}),woodDark:r({color:4925975,roughness:.48}),woodWarm:r({color:7028e3,roughness:.52}),runner:r({map:n.runner,roughness:.88}),cloth:r({color:0xd9cebe,roughness:.94}),pine:r({color:1989684,flatShading:!0}),red:r({color:0xc81d32,roughness:.6}),gold:r({color:0xd8ad45,metalness:.72,roughness:.34}),iron:r({color:2761760,metalness:.65,roughness:.45}),wax:r({color:0xf5ebd5,roughness:.6}),curtain:r({color:9378344,roughness:.9}),hallWall:r({color:2956823,roughness:.9}),sideHallWall:r({color:3547929,roughness:.9}),rug:r({map:n.rug}),night:e(new si({map:n.night})),flame:i(0xffcf6a,4.2),flameOuter:i(0xff7d22,2.4,{transparent:!0,blending:2,depthWrite:!1}),wreathRibbon:r({color:0xd61e30,roughness:.55}),china:r({color:0xebe6dc,roughness:.3}),glass:r({color:0x9fb8ff,transparent:!0,opacity:.16,roughness:.06})},c=(n,r,i,{rot:a,cast:o=!0,receive:s=!0,parent:c=t,splat:l=!1}={})=>{let u=new Y(e(n),r);return u.position.set(...i),a&&u.rotation.set(...a),u.castShadow=o,u.receiveShadow=s,l&&(u.userData.kind=`room`),c.add(u),u},l=(e,t,n,r,i,a)=>c(new X(e,t,n),r,i,a),u=(e,t,n,r,i)=>{let a=new Mo(e,t),o=a.attributes.uv,s=a.attributes.position;for(let a=0;a<o.count;a++)o.setXY(a,(s.getX(a)+e/2+n)/i,(s.getY(a)+t/2+r)/i);return a},d=1.02,{back:f,front:p,left:m,right:h,height:g,exitZ:_,exitHalfW:v,exitTop:y}=eg,b=_-v,x=_+v,S=1.1,C=2.55,w=-2.14,T=1.85,E=.96,D=1.32,O=w-E/2,k=-1.6600000000000001,A=(e,t,n,r,i,a)=>c(u(t-e,r-n,e,n,a),i,[(e+t)/2,(n+r)/2,f],{cast:!1,splat:!0});A(m,-1.1,0,d,s.wainscot,1),A(S,h,0,d,s.wainscot,1),A(m,O,d,g,s.wallpaper,1.4),A(k,-1.1,d,g,s.wallpaper,1.4),A(O,k,d,1.19,s.wallpaper,1.4),A(O,k,2.5100000000000002,g,s.wallpaper,1.4),A(S,h,d,g,s.wallpaper,1.4),A(-1.1,S,C,g,s.wallpaper,1.4),l(.14,C,.18,s.trim,[-1.1,C/2,f+.04],{splat:!0}),l(.14,C,.18,s.trim,[S,C/2,f+.04],{splat:!0}),l(2.4800000000000004,.16,.2,s.trim,[0,2.63,f+.05],{splat:!0});let j=2.6,M=f-.05;l(3.4000000000000004,g,.1,s.hallWall,[0,g/2,M-j],{cast:!1}),l(.1,g,j,s.hallWall,[-1.1-.55,g/2,M-j/2],{cast:!1}),l(.1,g,j,s.hallWall,[1.6500000000000001,g/2,M-j/2],{cast:!1}),c(new Mo(3.4000000000000004,j),s.floor,[0,.002,M-j/2],{rot:[-Math.PI/2,0,0],cast:!1});for(let[e,t]of[[m+.08,-1.1-.07],[1.1700000000000002,h-.08]]){let n=t-e,r=(e+t)/2;l(n,.06,.05,s.trim,[r,d,f+.025]),l(n,.12,.04,s.trim,[r,.06,f+.02])}l(h-m,.12,.08,s.trim,[0,g-.06,f+.04]);let N=p-f,P=(p+f)/2,F=e(new ua(.105,0)),I=e(new Io(.025,8,6)),L=e(new Io(.022,6,5));for(let e of[-1,1]){let n=e<0?m:h,r=[0,-e*(Math.PI/2),0],i=(e,t,i,a,o,s)=>c(u(t-e,a-i,e,i,s),o,[n,(i+a)/2,(e+t)/2],{rot:r,cast:!1,splat:!0});i(f,b,0,d,s.wainscot,1),i(x,p,0,d,s.wainscot,1),i(f,b,d,g,s.wallpaper,1.4),i(x,p,d,g,s.wallpaper,1.4),i(b,x,y,g,s.wallpaper,1.4);for(let[t,r]of[[f+.06,b-.06],[x+.06,p]]){let i=r-t,a=(t+r)/2;l(.05,.06,i,s.trim,[n-e*.025,d,a]),l(.04,.12,i,s.trim,[n-e*.02,.06,a])}let a=f+.08,S=p-a;l(.08,.12,S,s.trim,[n-e*.04,g-.06,a+S/2]),l(.18,y,.12,s.trim,[n-e*.03,y/2,b],{splat:!0}),l(.18,y,.12,s.trim,[n-e*.03,y/2,x],{splat:!0}),l(.2,.15,v*2+.24,s.trim,[n-e*.04,y+.075,_],{splat:!0});for(let r=0;r<=10;r++){let i=r/10,a=b-.06+i*(v*2+.12),c=y+.12-Math.sin(i*Math.PI)*.08,l=new Y(F,s.pine);if(l.position.set(n-e*.12,c,a),l.scale.set(.75,.85,1.05),l.rotation.set($(0,3),$(0,3),$(0,3)),t.add(l),r%2==1){let i=new Y(I,o[(r+(e>0?2:0))%o.length]);i.position.set(n-e*.18,c-.05,a),t.add(i)}}let C=v*2+.7,w=n+e*.06,T=w+e*1;l(.1,g,C,s.sideHallWall,[w+e*2,g/2,_],{cast:!1}),l(2,g,.1,s.sideHallWall,[T,g/2,_-C/2],{cast:!1}),l(2,g,.1,s.sideHallWall,[T,g/2,_+C/2],{cast:!1}),c(new Mo(2,C),s.floor,[T,.002,_],{rot:[-Math.PI/2,0,0],cast:!1}),c(new Mo(2,C),s.ceiling,[T,y+.25,_],{rot:[Math.PI/2,0,0],cast:!1})}c(new Mo(h-m,N),s.floor,[0,0,P],{rot:[-Math.PI/2,0,0],cast:!1,splat:!0}),c(new Mo(3.5,2.5),s.rug,[0,.008,-.85],{rot:[-Math.PI/2,0,0],cast:!1}),c(new Mo(h-m,N),s.ceiling,[0,g,P],{rot:[Math.PI/2,0,0],cast:!1});for(let e of[-2,-.4,1.2])l(h-m,.18,.22,s.beam,[0,g-.09,e],{cast:!1});for(let e=0;e<=24;e++){let n=e/24,r=-1.1-.12+n*2.4400000000000004,i=2.6799999999999997-Math.sin(n*Math.PI)*.13,a=f+.15,c=new Y(F,s.pine);if(c.position.set(r,i,a),c.scale.set(1.15,.85,.8),c.rotation.set($(0,3),$(0,3),$(0,3)),t.add(c),e%2==1){let n=new Y(I,o[e%o.length]);n.position.set(r,i-.055,a+.07),t.add(n)}if(e%5==2){let e=new Y(L,s.red);e.position.set(r+.03,i+.02,a+.08),t.add(e)}}l(.24,.12,.06,s.wreathRibbon,[0,2.7199999999999998,f+.22]),l(.07,.24,.04,s.wreathRibbon,[-.06,2.5799999999999996,f+.21],{rot:[0,0,.22]}),l(.07,.24,.04,s.wreathRibbon,[.06,2.5799999999999996,f+.21],{rot:[0,0,-.22]}),l(1.12,.09,.2,s.trim,[w,2.5300000000000002,f-.01]),l(1.18,.1,.24,s.trim,[w,1.17,f+.02]),l(.09,1.28,.18,s.trim,[-2.6500000000000004,T,f-.01]),l(.09,1.28,.18,s.trim,[-1.6300000000000001,T,f-.01]),l(E,.045,.045,s.trim,[w,T,f-.01]),l(.045,D,.04,s.trim,[w,T,f-.012]);let R=$h({track:e,width:E,height:D,center:new K(w,T,f-.045),glass:s.glass});t.add(R.group);let ee=c(new Mo(2.3,3.2),s.night,[-3.05,1.9000000000000001,f-2.45],{cast:!1,receive:!1});ee.raycast=()=>{};let te=new Float32Array(420);for(let e=0;e<140;e++)te[e*3]=$(-3.85,-1.8),te[e*3+1]=$(.4,3.3),te[e*3+2]=$(f-2.25,f-.25);let ne=e(new kr);ne.setAttribute(`position`,new mr(te,3));let z=new $i(ne,e(new Ji({color:0xd8e8ff,size:.055,map:R.snowTexture,transparent:!0,opacity:.85,depthWrite:!1})));z.raycast=()=>{},t.add(z),c(new Z(.018,.018,1.4,10),s.gold,[w,2.64,f+.12],{rot:[0,0,Math.PI/2]});for(let e of[-1,1])l(.22,1.58,.09,s.curtain,[w+e*.57,1.83,f+.11],{splat:!0});let B=2.14;l(1.22,.88,.5,s.woodDark,[B,.44,f+.27],{splat:!0}),l(1.3,.06,.56,s.woodWarm,[B,.9,f+.28],{splat:!0});for(let e of[-.4,-.13,.13,.4])c(new Io(.022,8,6),s.gold,[B+e,.64,f+.54]);for(let e=0;e<4;e++)c(new Z(.12,.095,.022,16),s.china,[1.8,.94+e*.024,f+.28]);let V=[],H=(n,r,i,a=1)=>{c(new Z(.05*a,.07*a,.03*a,12),s.gold,[n,r+.015*a,i]),c(new Z(.015*a,.02*a,.12*a,10),s.gold,[n,r+.08*a,i]),c(new Z(.024*a,.024*a,.16*a,10),s.wax,[n,r+.21*a,i]);let o=new q;o.position.set(n,r+.31*a,i);let l=new Y(e(new ca(.016*a,.06*a,8)),s.flame),u=new Y(e(new Io(.03*a,8,6)),s.flameOuter);o.add(l,u),t.add(o),V.push({group:o,phase:$(0,10),baseScale:a})};H(2.42,.93,f+.28,.92),H(2.58,.93,f+.32,.75);let re=new q;re.position.set(B,2,f+.06),t.add(re);for(let e=0;e<16;e++){let t=e/16*Math.PI*2,n=new Y(F,s.pine);if(n.position.set(Math.cos(t)*.29,Math.sin(t)*.29,0),n.scale.set(.85,.85,.6),n.rotation.set($(0,3),$(0,3),t),re.add(n),e%3==0){let e=new Y(L,s.red);e.position.set(Math.cos(t)*.29,Math.sin(t)*.29,.06),re.add(e)}}l(.16,.08,.05,s.wreathRibbon,[0,-.29,.07],{parent:re});let ie=eg.counterY,ae=eg.counterZ;l(5.4,ie,.74,s.woodDark,[0,ie/2,ae],{splat:!0}),l(5.6,.06,.84,s.woodWarm,[0,ie+.02,ae],{splat:!0}),c(new X(5.5,.015,.78),s.cloth,[0,ie+.055,ae],{splat:!0}),c(new X(5.5,.018,.28),s.runner,[0,ie+.062,ae],{splat:!0}),H(-1.46,ie+.07,ae-.14,.68),H(1.46,ie+.07,ae-.14,.68);let oe=new q;oe.position.set(0,g-.58,-.45),t.add(oe),c(new Z(.02,.02,.62,8),s.iron,[0,.31,0],{parent:oe,cast:!1}),c(new Ro(.55,.025,8,24),s.iron,[0,0,0],{parent:oe,rot:[Math.PI/2,0,0],cast:!1});for(let e=0;e<6;e++){let t=e/6*Math.PI*2,n=Math.cos(t)*.55,r=Math.sin(t)*.55;c(new Z(.015,.015,.55,6),s.iron,[n/2,.08,r/2],{parent:oe,rot:[0,-t,Math.PI/2-.28],cast:!1}),H(n,g-.58,-.45+r,.65)}let se=e(new bs(0xffe6c4,6044712,.84));t.add(se);let ce=e(new Ps(0xffd79e,9.2,12,1.45));ce.position.set(0,2.75,.05),ce.castShadow=!0,ce.shadow.mapSize.set(1024,1024),ce.shadow.bias=-8e-4,ce.shadow.normalBias=.025,t.add(ce);let le=e(new Ls(0xfff1dc,.78));le.position.set(.4,2.2,3.4),t.add(le);let ue=e(new Ps(8959231,2.4,6.5,1.6));ue.position.set(-1.9400000000000002,T,f+.5),t.add(ue);let de=e(new Ps(0xffb86c,4.4,6.5,1.5));return de.position.set(0,2.4,f-1.3),t.add(de),{group:t,breakPane:(e,t)=>R.breakPane(e,t),warmup:()=>R.warmup(),update(e,t,n=!1){ce.intensity=9+Math.sin(t*7.3)*.35+Math.sin(t*13.1)*.2;for(let e of V){let n=.88+.18*Math.sin(t*11+e.phase)+.08*Math.cos(t*19+e.phase*2);e.group.scale.set(1,n,1)}o.forEach((e,r)=>{let i=n?3.4+2.4*Math.sin(t*10-r*1.1):2+1*Math.sin(t*(1.8+r*.3)+r*1.9);e.color.copy(a[r]).multiplyScalar(i)});let r=ne.attributes.position;for(let n=0;n<140;n++){let i=r.getY(n)-e*(.45+n%5*.06),a=r.getX(n)+Math.sin(t*1.3+n)*e*.12;i<.4&&(i=3.3,a=$(-3.85,-1.8)),r.setXY(n,a,i)}r.needsUpdate=!0,R.update(e,t)}}}function rg(e){return{wallpaper:e(Mf(128,128,(e,t,n)=>{e.fillStyle=`#6e1d26`,e.fillRect(0,0,t,n),e.fillStyle=`#5c161f`;for(let r=0;r<t;r+=32)e.fillRect(r,0,14,n);e.fillStyle=`rgba(222, 184, 102, 0.24)`;for(let r=16;r<n;r+=32)for(let n=22;n<t;n+=32)e.beginPath(),e.moveTo(n,r-7),e.lineTo(n+5,r),e.lineTo(n,r+7),e.lineTo(n-5,r),e.closePath(),e.fill()},{repeat:[1,1]})),wainscot:e(Mf(128,128,(e,t,n)=>{e.fillStyle=`#5a351e`,e.fillRect(0,0,t,n),e.strokeStyle=`#3c2110`,e.lineWidth=4;for(let r=8;r<t;r+=64)e.strokeRect(r,12,48,n-24),e.fillStyle=`#683e23`,e.fillRect(r+4,16,40,n-32)},{repeat:[1,1]})),floor:e(Mf(256,256,(e,t,n)=>{e.fillStyle=`#6f4324`,e.fillRect(0,0,t,n);let r=n/8;for(let n=0;n<8;n++){e.fillStyle=n%2==0?`#764928`:`#663c1f`,e.fillRect(0,n*r,t,r-2),e.fillStyle=`#472813`,e.fillRect(0,(n+1)*r-2,t,2);let i=n*83%180+30;e.fillRect(i,n*r,2,r)}},{repeat:[4,4]})),runner:e(Mf(128,128,(e,t,n)=>{e.fillStyle=`#a81828`,e.fillRect(0,0,t,n),e.fillStyle=`#1b5e36`,e.fillRect(0,20,t,18),e.fillRect(0,90,t,18),e.fillStyle=`#e0b74f`,e.fillRect(0,14,t,4),e.fillRect(0,110,t,4);for(let r=0;r<t;r+=32)e.fillStyle=`rgba(224, 183, 79, 0.35)`,e.fillRect(r,0,4,n)},{repeat:[6,1]})),rug:e(Mf(256,256,(e,t,n)=>{e.fillStyle=`#7b1d24`,e.fillRect(0,0,t,n),e.strokeStyle=`#d4aa54`,e.lineWidth=10,e.strokeRect(14,14,t-28,n-28),e.strokeStyle=`#1f5434`,e.lineWidth=8,e.strokeRect(28,28,t-56,n-56),e.fillStyle=`#99282f`,e.fillRect(46,46,t-92,n-92)})),night:e(Mf(128,128,(e,t,n)=>{let r=e.createLinearGradient(0,0,0,n);r.addColorStop(0,`#0a1632`),r.addColorStop(.7,`#1b3158`),r.addColorStop(1,`#dce9f8`),e.fillStyle=r,e.fillRect(0,0,t,n),e.fillStyle=`#122638`;for(let[t,r]of[[24,28],[62,34],[102,24]])e.beginPath(),e.moveTo(t,n-18-r),e.lineTo(t-r*.45,n-18),e.lineTo(t+r*.45,n-18),e.closePath(),e.fill();e.fillStyle=`#ffffff`;for(let r=0;r<36;r++)e.beginPath(),e.arc(r*37%t,r*53%(n-22),1.4+r%2,0,Math.PI*2),e.fill()}))}}var ig=-.38,ag=.96,og=0xf2c29b,sg=new J(0xff5a4a),cg=1.2;function lg(e){let t=t=>e(new Yo({roughness:.75,...t})),n=e(Mf(32,64,(e,t,n)=>{for(let r=0;r<n;r+=16)e.fillStyle=`#ece8df`,e.fillRect(0,r,t,8),e.fillStyle=`#d7263d`,e.fillRect(0,r+8,t,8)},{repeat:[2,2]})),r={green:t({color:2067013}),red:t({color:0xc8202e}),white:t({color:0xe8e2d6,roughness:.94}),belt:t({color:1710618}),gold:t({color:0xe0b24a,metalness:.7,roughness:.35}),stripes:t({map:n}),shoe:t({color:5909782}),cheek:t({color:0xff8f8f,roughness:.6}),black:e(new si({color:1118481})),shine:e(new si({color:0xffffff})),teeth:e(new si({color:0xb8b09e}))},i=new Va;i.moveTo(-1,.3),i.quadraticCurveTo(-.95,.6,-.72,.35),i.quadraticCurveTo(0,.1,.72,.35),i.quadraticCurveTo(.95,.6,1,.3),i.lineTo(.95,-.35),i.quadraticCurveTo(0,-.7,-.95,-.35),i.closePath();let a=new Va;a.moveTo(-.9,-.4),a.quadraticCurveTo(0,.45,.9,-.4),a.lineTo(.75,-.6),a.quadraticCurveTo(0,.12,-.75,-.6),a.closePath();let o={sphere:e(new Io(1,20,14)),cyl:e(new Z(1,1,1,14)),cone:e(new ca(1,1,14)),box:e(new X(1,1,1)),circle:e(new sa(1,24)),plane:e(new Mo(1,1)),torus:e(new Ro(1,.3,8,20)),tunic:e(new Z(.17,.27,.5,16)),smile:e(new Po(i)),frown:e(new Po(a))};function s(e,t,n,r,i,a,o){let s=new Y(t,n);return s.scale.set(...r),s.position.set(...i),a&&s.rotation.set(...a),s.castShadow=!0,s.receiveShadow=!0,o&&(s.userData.guestPart=o),e.add(s),s}function c(t,n=Math.floor($(0,100))){let i=n%3==2?r.red:r.green,a=i===r.red?r.green:r.red,c=e(new Yo({color:og,roughness:.7})),l=new q,u=new q;l.add(u);let d=new q;d.scale.setScalar(cg),u.add(d);let f=[],p=[];for(let e of[-1,1]){let t=new q;t.position.set(e*.08,.24,0),d.add(t),s(t,o.cyl,r.stripes,[.055,.24,.055],[0,-.12,0]);let n=new q;n.position.set(0,-.205,.04),t.add(n),s(n,o.sphere,r.shoe,[.07,.05,.13],[0,0,0]),s(n,o.sphere,r.shoe,[.03,.03,.03],[0,.04,.13]),f.push(t),p.push(n)}s(d,o.tunic,i,[1,1,1],[0,.48,0],null,`body`),s(d,o.cyl,r.belt,[.24,.05,.24],[0,.4,0],null,`body`),s(d,o.box,r.gold,[.08,.06,.02],[0,.4,.24],null,`body`),s(d,o.torus,r.white,[.17,.17,.17],[0,.73,0],[Math.PI/2,0,0],`body`);let m=e=>{let t=new q;return t.position.set(e*.195,.66,.055),t.rotation.order=`YXZ`,d.add(t),s(t,o.sphere,i,[.052,.052,.052],[0,0,0],null,`body`),{pivot:t,sleeve:s(t,o.cyl,i,[.045,.34,.045],[0,-.17,0],null,`body`),cuff:s(t,o.torus,r.white,[.05,.05,.05],[0,-.33,0],[Math.PI/2,0,0],`body`),hand:s(t,o.sphere,c,[.054,.054,.054],[0,-.37,0],null,`body`)}},h=m(-1),g=m(1),_=h.pivot,v=g.pivot,y=new q;y.position.set(0,1.22,.36),y.rotation.x=ig,u.add(y),t&&y.add(t.group);let b=new q;b.position.set(0,.98,0),d.add(b),s(b,o.sphere,c,[.24,.23,.23],[0,0,0],null,`head`);let x=new q;b.add(x);for(let e of[-1,1])s(b,o.cone,c,[.055,.2,.04],[e*.25,.04,-.01],[0,0,-e*1.2],`head`),s(x,o.sphere,r.black,[.03,.04,.02],[e*.08,.05,.215],null,`head`),s(x,o.sphere,r.shine,[.01,.012,.01],[e*.08+.01,.065,.232]),s(b,o.sphere,r.cheek,[.05,.035,.02],[e*.12,-.05,.195],null,`head`);s(b,o.sphere,c,[.04,.035,.035],[0,-.005,.235],null,`head`);let S=s(b,o.box,r.black,[.07,.015,.01],[-.085,.115,.215]),C=s(b,o.box,r.black,[.07,.015,.01],[.085,.115,.215]),w=s(b,o.plane,r.black,[.1,.018,1],[0,-.1,.214],[.43,0,0]),T=s(b,o.circle,r.black,[.075,.055,1],[0,-.1,.214],[.43,0,0]),E=s(b,o.smile,r.black,[.075,.065,1],[0,-.095,.225],[.43,0,0]);s(E,o.smile,r.teeth,[.88,.65,1],[0,0,.002]);for(let e of[-.6,-.2,.2,.6])s(E,o.plane,r.black,[.025,.5,1],[e,-.06,.004]);s(E,o.plane,r.black,[1.68,.025,1],[0,-.06,.005]);let D=s(b,o.frown,r.black,[.075,.05,1],[0,-.1,.218],[.43,0,0]);for(let e of[w,T,E,D])e.traverse(e=>e.castShadow=!1);E.visible=T.visible=D.visible=!1;let O=new q;return O.position.set(0,.17,0),b.add(O),s(O,o.torus,r.white,[.2,.2,.25],[0,0,0],[Math.PI/2,0,0],`head`),s(O,o.cone,a,[.2,.5,.2],[.05,.25,0],[0,0,-.3],`head`),s(O,o.sphere,r.white,[.06,.06,.06],[.2,.47,0],null,`head`),{root:l,body:u,head:b,armL:_,armR:v,armLParts:h,armRParts:g,legs:f,shoes:p,platePivot:y,plate:t,browL:S,browR:C,mouthNeutral:w,mouthHappy:E,mouthAngry:T,mouthSad:D,eyes:x,skin:c,baseSkin:new J(og),clock:$(0,10),stepPhase:$(0,6),tilt:ig,tiltFrom:ig,tiltTo:ig,tiltT:1,plateX:0,plateY:.9,plateZ:.39,flinch:0,splats:[]}}return{make:c}}function ug(e,t,n,{urgency:r=0,moving:i=!1,celebrateStyle:a=`jump`,celebrateSide:o=1,tripT:s=0,leaveMood:c=`happy`}={}){e.clock+=n;let l=e.clock;e.tiltT=Math.min(1,e.tiltT+n/.17);let u=Sd(e.tiltT);e.tilt=e.tiltFrom+(e.tiltTo-e.tiltFrom)*u;let d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0,S=1.04,C=.36,w=0,T=0,E=0,D=0,O=`neutral`,k=0,A=0;if(i){e.stepPhase+=n*16.5;let t=Math.sin(e.stepPhase);e.legs.forEach((n,r)=>{let i=r===0?-1:1,a=Math.max(0,Math.sin(e.stepPhase+r*Math.PI));n.rotation.set(-.5*a+(r===0?t:-t)*.25,0,i*.22*a),e.shoes[r].rotation.set(-.45*a,0,0)}),d+=Math.abs(Math.cos(e.stepPhase))*.05,m+=t*.065}else e.legs.forEach((t,r)=>{t.rotation.x*=Math.exp(-12*n),t.rotation.z*=Math.exp(-12*n),e.shoes[r].rotation.x*=Math.exp(-12*n)});if(t===`approach`)h=.02,C=.39,S=.9;else if(t===`reveal`){if(C=.54,S=.96,h=-.02,y=.12,r>.6){let e=xd((r-.6)/.4,0,1);w=Math.sin(l*24)*.016*e,C=.54-e*.015,g=Math.sin(l*14)*.06*e}}else if(t===`happy`)O=`happy`,y=0,d=Math.max(d,Math.abs(Math.sin(l*12))*.1),f=Math.sin(l*6)*.04,g=Math.sin(l*6)*.15,S=.93+d*.15,C=.44;else if(t===`celebrate`){if(O=`happy`,y=0,a===`pump`){k=o;let e=.5+.5*Math.sin(l*11.5);d=Math.abs(Math.sin(l*5.75))*.09,f=Math.sin(l*5.75)*.04,g=-o*(.08+e*.08),x=o*.38,S=1.14,T=e*.28,C=.38,D=o*(-.06+Math.sin(l*11.5)*.08)}else if(a===`chow`){let e=.5+.5*Math.sin(l*16.5);O=e>.52?`angry`:`happy`,v=e*.085,_=-e*.05,h=.12+e*.28,g=Math.sin(l*8.25)*.07,d=Math.abs(Math.sin(l*8.25))*.035,S=.98,C=.51,E=-e*.03,T=e*.015}else{let t=Math.abs(Math.sin(l*15.5));d=t*.22,f=Math.sin(l*7.75)*.035,g=Math.sin(l*7.75)*.14,e.legs.forEach((e,n)=>{let r=n===0?-1:1;e.rotation.set(.35*t,0,r*.28*t)}),S=.98,T=Math.sin(l*31)*.065,C=.48,D=Math.sin(l*15.5)*.05}}else if(t===`angry`||t===`furious`)O=`angry`,y=-.5,b=.72,g=Math.sin(l*32)*.16,D=Math.sin(l*28)*.14,S=.95,C=.49,d=Math.max(d,Math.abs(Math.sin(l*16))*.065);else if(t===`sad`)O=`sad`,y=.45,h=.22,m=.06,S=.88,C=.4;else if(t===`trip`){let t=.13,n=.48;if(s<t){let n=s/t,r=n*n;p=r*1.42,m=Math.sin(n*Math.PI)*.22,d=Math.sin(n*Math.PI)*.14+r*.14,h=-.3*n,O=`angry`,y=.55,A=Math.sin(n*Math.PI),e.legs.forEach((t,r)=>{let i=r===0?-1:1;t.rotation.set(-.85*n,0,i*.35*n),e.shoes[r].rotation.set(-.5*n,0,0)}),S=.96+Math.sin(n*Math.PI)*.14,C=.48,D=Math.sin(n*Math.PI*2)*.28}else if(s<n){let n=(s-t)/.35,r=n<.32?Math.sin(n/.32*Math.PI)*.08:0;p=1.42-r*.5,d=.14+r,h=-.25,O=n<.55?`angry`:c===`sad`?`sad`:`neutral`,y=.4,e.legs.forEach((t,n)=>{let r=n===0?-1:1,i=Math.sin(l*24+n*Math.PI)*.22;t.rotation.set(-.65+i,0,r*.22),e.shoes[n].rotation.set(-.35,0,0)}),S=.94,C=.48}else{let t=xd((s-n)/.42000000000000004,0,1),r=1-(1-t)**3;p=1.42*(1-r),d=.14*(1-r)+Math.sin(t*Math.PI)*.08,h=-.25*(1-r),O=c===`angry`?`angry`:c===`sad`?`sad`:`happy`,y=c===`angry`?-.5:c===`sad`?.45:0,b=c===`angry`?.72:0,e.legs.forEach((t,n)=>{let i=n===0?-1:1;t.rotation.set(-.5*(1-r),0,i*.18*(1-r)),e.shoes[n].rotation.set(-.25*(1-r),0,0)}),S=.93,C=.44}}let j=1-Math.exp(-16*n);e.plateX+=(x-e.plateX)*j,e.plateY+=(S-e.plateY)*j,e.plateZ+=(C-e.plateZ)*j;let M=e.plateX+w,N=e.plateY+T,P=e.plateZ+E;e.flinch>0&&(e.flinch=Math.max(0,e.flinch-n*3.2),g+=Math.sin(l*45)*.26*e.flinch,h-=.16*e.flinch),e.body.position.set(f,d,0),e.body.rotation.set(p,0,m),e.head.position.set(0,.98+_,v),e.head.rotation.set(h,0,g);let F=(e,t)=>{let{sleeve:n,cuff:r,hand:i}=e,a=Math.max(.18,t-.03);n.scale.y=a,n.position.y=-a*.5,r.position.y=-a+.01,i.position.y=-t};if(t===`furious`){F(e.armLParts,.36),F(e.armRParts,.36);let t=Math.sin(l*22)*.28;e.armL.rotation.set(-2.6+t,0,-.45),e.armR.rotation.set(-2.6-t,0,.45)}else if(A>.25)F(e.armLParts,.36),F(e.armRParts,.36),e.armL.rotation.set(-2.1,-.3,-.65*A),e.armR.rotation.set(-2.1,.3,.65*A);else if(k!==0){let t=.195*cg,n=.66*cg,r=.055*cg,i=k<0?e.armL:e.armR,a=k<0?e.armLParts:e.armRParts,o=M-k*t,s=N-.065-n,c=Math.max(.12,P-r),u=Math.hypot(o,c),d=Math.hypot(u,s);i.rotation.set(-Math.atan2(u,-s),Math.atan2(o,c),0),F(a,xd(d/cg,.28,.56));let f=k<0?e.armR:e.armL;F(k<0?e.armRParts:e.armLParts,.35),f.rotation.set(-2.25+Math.sin(l*11.5)*.35,0,-k*.55)}else{let t=.195*cg,n=.66*cg,r=.055*cg,i=.285,a=P-.02-r,o=N-.025,s=D*i,c=(e,r,c)=>{let l=c*i+M-c*t,u=o+c*s-n,d=Math.max(.18,a),f=Math.hypot(l,d),p=Math.hypot(f,u),m=Math.atan2(f,-u),h=Math.atan2(l,d);e.rotation.set(-m,h,0),F(r,xd(p/cg,.25,.45))};c(e.armL,e.armLParts,-1),c(e.armR,e.armRParts,1)}e.platePivot.position.set(M,N,P),e.platePivot.rotation.set(e.tilt,0,D),e.browL.rotation.z=y,e.browR.rotation.z=-y,e.mouthNeutral.visible=O===`neutral`,e.mouthHappy.visible=O===`happy`,e.mouthAngry.visible=O===`angry`,e.mouthSad.visible=O===`sad`,e.skin.color.copy(e.baseSkin).lerp(sg,b)}function dg(e,t){e.tiltFrom=e.tilt,e.tiltTo=t,e.tiltT=0}function fg({root:e,camera:t,track:n}){let r=e=>n(new Yo({roughness:.42,...e})),i={body:r({map:n(Mf(256,256,(e,t,n)=>{e.fillStyle=`#f2f3f6`,e.fillRect(0,0,t,n),e.fillStyle=`#1d6bd4`,e.fillRect(0,0,t,46),e.fillRect(0,n-42,t,42),e.fillStyle=`#5ba3f5`;for(let r=0;r<=t;r+=32)e.beginPath(),e.arc(r,46,16,0,Math.PI),e.fill(),e.beginPath(),e.arc(r,n-42,16,Math.PI,Math.PI*2),e.fill();for(let r of[t*.25,t*.75])e.fillStyle=`#1856b5`,e.beginPath(),e.ellipse(r,n*.5,42,52,0,0,Math.PI*2),e.fill(),e.strokeStyle=`#7bb8ff`,e.lineWidth=4,e.stroke(),e.fillStyle=`#f7f8fa`,e.beginPath(),e.ellipse(r,n*.5+20,26,12,0,0,Math.PI*2),e.ellipse(r,n*.5+4,19,11,0,0,Math.PI*2),e.ellipse(r+2,n*.5-11,11,9,0,0,Math.PI*2),e.fill(),e.beginPath(),e.moveTo(r-7,n*.5-14),e.quadraticCurveTo(r+4,n*.5-32,r+11,n*.5-24),e.quadraticCurveTo(r+7,n*.5-14,r+7,n*.5-10),e.closePath(),e.fill()})),roughness:.34,metalness:.08}),blue:r({color:1928148,roughness:.38}),lightSilver:r({color:0xdce2ea,metalness:.5,roughness:.32}),nozzle:r({color:0xf0f2f5,roughness:.38}),cream:r({color:0xf5f1e8,roughness:.52}),skin:r({color:0xf0be97,roughness:.72}),sleeve:r({color:1863227,roughness:.85}),cuff:r({color:0xeae4d8,roughness:.92})},a=new q;e.add(a);let o=new q,s=-.39,c=-.68;o.position.set(.45,s,c),a.add(o);let l=new q;o.add(l);let u=(e,t,r,i,a=[1,1,1],o=l)=>{let s=new Y(n(e),t);return s.position.set(...r),i&&s.rotation.set(...i),s.scale.set(...a),o.add(s),s};u(new Z(.064,.064,.27,24),i.body,[0,.015,0]),u(new Ro(.063,.005,8,24),i.blue,[0,-.118,0],[Math.PI/2,0,0]),u(new Ro(.064,.006,8,24),i.lightSilver,[0,.15,0],[Math.PI/2,0,0]),u(new Z(.026,.064,.056,24),i.lightSilver,[0,.178,0]),u(new Z(.028,.03,.02,18),i.blue,[0,.212,0]);let d=new q;d.position.set(0,.222,0),l.add(d),u(new Z(.011,.019,.064,8),i.nozzle,[0,.032,0],null,[1,1,1],d),u(new Z(.013,.012,.012,6),i.nozzle,[0,.065,0],null,[1,1,1],d);let f=u(new Io(.012,10,8),i.cream,[0,.073,0],null,[1,1,1],d),p=u(new Io(.03,10,8),i.cream,[0,.095,0],null,[1,1,1],d);p.visible=!1,u(new Io(.064,12,10),i.skin,[.04,-.02,.03],null,[1.05,1.15,.95]),u(new Ro(.056,.022,8,16),i.cuff,[.08,-.09,.1],[Math.PI/2-.55,.3,0]),u(new Z(.058,.07,.24,12),i.sleeve,[.125,-.17,.195],[Math.PI/2-.55,0,-.32]);let m=new K(0,.074,0),h=new K,g=new G(0,0),_=new G(0,0),v=0,y=1,b=null,x=0,S=0,C=e=>{_.set(e.clientX/window.innerWidth*2-1,-(e.clientY/window.innerHeight)*2+1)};window.addEventListener(`pointermove`,C);function w(){return d.updateWorldMatrix(!0,!1),h.copy(m).applyMatrix4(d.matrixWorld)}function T(e){v=1,y=0;let n=e.clone().project(t);_.set(xd(n.x,-1,1),xd(n.y,-1,1))}function E(e){S+=e,a.position.copy(t.position),a.quaternion.copy(t.quaternion),g.lerp(_,Math.min(1,e*16));let n=.68*Math.tan(Dt.degToRad(t.fov*.5))*t.aspect,r=t.aspect<1.15,i=r?n*.72:xd(.35+(t.aspect-1.33)*.34,.34,.5),u=r?-.44:s;if(o.position.set(i,u,c),b===`win`)x+=e,o.position.y+=Math.abs(Math.sin(x*9))*.045,o.rotation.set(-.35+Math.sin(x*9)*.14,.25+Math.sin(x*4.5)*.25,Math.sin(x*9)*.18);else if(b===`lose`){x+=e;let t=xd(x/.7,0,1);o.position.y-=t*.14,o.rotation.set(-.45-t*.75,.2,-.35*t)}else{let e=-.46+g.y*.16,t=.18-g.x*.24,n=.24-g.x*.22;o.rotation.set(e,n,t),o.position.y+=Math.sin(S*2.6)*.006}v=Math.max(0,v-e*9.5);let m=Math.sin(v*Math.PI);if(l.position.set(0,-m*.016,-m*.02),l.rotation.x=-m*.18,d.rotation.x=-m*.35,f.scale.setScalar(1+m*.5),y<.065){y+=e;let t=xd(y/.065,0,1);p.visible=t<1,p.scale.setScalar(.55+Math.sin(t*Math.PI)*.85),p.position.y=.088+t*.035}else p.visible=!1}return{anchor:a,sprayToward:T,getNozzleWorld:w,setEndMode(e){b=e,x=0},update:E,dispose(){window.removeEventListener(`pointermove`,C)}}}function pg({tone:e,burst:t}){return{windowShatter(){t({dur:.14,vol:.65,freq:6500}),e({type:`triangle`,from:260,to:75,dur:.16,vol:.22}),t({dur:.45,vol:.24,freq:1e4,delay:.025});for(let t=0;t<8;t++)e({type:`sine`,from:2400+Math.random()*4e3,to:1800,dur:.08+Math.random()*.12,vol:.05,delay:.04+t*.035})},spray(){t({dur:.14,vol:.34,freq:3400,type:`bandpass`,q:1.1}),t({dur:.09,vol:.22,freq:6200,type:`highpass`,q:.8,delay:.01}),e({type:`sine`,from:260,to:420,dur:.06,vol:.1})},dollop(){e({type:`sine`,from:220,to:520,dur:.085,vol:.22,delay:.03}),t({dur:.06,vol:.16,freq:1200,type:`bandpass`,q:2.2,delay:.03})},faceSplat(){e({type:`triangle`,from:320,to:130,dur:.11,vol:.24}),t({dur:.1,vol:.26,freq:1400,type:`bandpass`,q:1.4})},plateTilt(){t({dur:.07,vol:.1,freq:1800,type:`bandpass`,q:1.5}),e({type:`sine`,from:380,to:560,dur:.06,vol:.06})},happy(){e({type:`triangle`,from:660,to:660,dur:.09,vol:.16}),e({type:`triangle`,from:880,to:990,dur:.16,vol:.18,delay:.07})},angry(){e({type:`sawtooth`,from:210,to:145,dur:.16,vol:.16}),e({type:`sawtooth`,from:155,to:105,dur:.24,vol:.18,delay:.12})},sad(){e({type:`triangle`,from:420,to:360,dur:.13,vol:.15}),e({type:`triangle`,from:330,to:250,dur:.22,vol:.16,delay:.12})},sputter(){for(let n of[0,.18,.34])t({dur:.09,vol:.24,freq:2600,type:`bandpass`,q:2,delay:n}),e({type:`sawtooth`,from:190,to:110,dur:.08,vol:.09,delay:n})},plateToss(){t({dur:.14,vol:.22,freq:1600,type:`bandpass`,q:1.3}),e({type:`triangle`,from:260,to:680,dur:.12,vol:.14});for(let n of[.65,.82,.98])e({type:`sine`,from:1400+Math.random()*500,to:900,dur:.06,vol:.12,delay:n}),t({dur:.05,vol:.16,freq:2800,type:`bandpass`,q:2.5,delay:n})},tripSlip(){e({type:`sine`,from:380,to:880,dur:.08,vol:.13}),t({dur:.05,vol:.08,freq:2400,type:`bandpass`,q:2})},tripThud(){e({type:`triangle`,from:150,to:48,dur:.14,vol:.28}),t({dur:.12,vol:.24,freq:340,type:`lowpass`,q:.9}),e({type:`sine`,from:1280,to:960,dur:.05,vol:.07,delay:.03})}}}var mg=t({default:()=>Eg}),hg=new K(0,1.04,2.75),gg=new K(0,1.2,-1.8),_g=.78,vg=.64,yg=.52,bg=.51,xg=.42,Sg=.96,Cg=-2.8,wg=.08,Tg=36,Eg={id:`whipped-cream`,order:50,title:`DOLLOP`,recap:{earned:`Sweetening`,penalized:`Spoiling`},outdoors:!1,bloom:{strength:.38,radius:.4,threshold:1.38},shotSound:!1,debugControls:[{key:`dollopTripChance`,label:`Dollop trip %`,min:0,max:100,step:1,defaultValue:1}],tuning(e=0){e=Math.max(0,e);let t=Pd(e,4.4,4.65,8);return{duration:20,quota:Math.round(Pd(e,8,8.8,30)),revealTime:Pd(e,1.85,1.77,.5),spawnInterval:Pd(e,.65,.61,.24),walkSpeed:t,exitSpeed:Math.max(5.4,t*1.15),sadExitSpeed:Math.max(3.8,t*.82),sliceWidthVariance:Pd(e,0,.05,.55),maxConcurrent:e>=3?4:3,dinnerWeights:{random:Pd(e,.68,.63,.14),triRandom:Pd(e,.16,.158,.14),triBrownArc:Pd(e,.08,.092,.2),triColorMatch:Pd(e,.04,.06,.26),quiche:Pd(e,.04,.06,.26)},happyPoints:100,unhappyPenalty:150}},create(e){return Dg(e)}};function Dg({scene:e,root:t,camera:n,sfx:r,params:i,debug:a,setGoal:o,award:s,penalize:c}){let l=Td(),u=pg(r);e.background=new J(1313288),n.position.copy(hg),n.lookAt(gg);let d=ng({track:l});t.add(d.group);let f=Ap(l),p=lg(l),m=fg({root:t,camera:n,track:l}),h=jf(t,{floorY:.02}),g=Wf(t,l,{max:140}),_=vp({root:t,camera:n,track:l}),v=l(new Io(.02,7,5)),y=l(new Mo(.055,.085)),b=[0xd7263d,2071893,0xf2c14e,0xffffff].map(e=>l(new Yo({color:e,roughness:.6,side:2}))),x=[],S=.58,C=0,w=0,T=0,E=0;function D(){let e;if(E>=2)e=!0;else if(T>=3)e=!1;else{let t=(C+1)*S-w,n=xd(S+(t-S)*.45,.15,.85);e=Math.random()<n}return C+=1,e?(w+=1,T+=1,E=0):(E+=1,T=0),e}let O=i.maxConcurrent,k=O===4?[-1.5,-.5,.5,1.5]:[-1,0,1],A=k[k.length-1],j=O===4?vg:_g,M=O===4?bg:yg;function N(){let e=n.aspect||16/9,t=Math.tan(Dt.degToRad(n.fov*.5));if(e>=1.15){let n=Sg+(A*j+.255+.04)/(t*e);return{spacing:j,camZ:Math.max(hg.z,n)}}let r=xd((1.15-e)/.35,0,1),i=j+(M-j)*r;return{spacing:i,camZ:xd(Sg+(A*i+.255+.03)/(t*Math.max(.38,e)),hg.z,6.2)}}let P=k.map((e,t)=>({index:t,dir:e,x:e*j,z:O===4&&Math.abs(e)<1?.36:xg,guest:null,freedAt:-10})),F=[];function I(){let{spacing:e,camZ:t}=N();for(let t of P)t.x=t.dir*e;return t}I();let L=0,R=0,ee=0,te=0,ne=-1,z=Math.floor($(0,20)),B=!0,V=null,H=0,re=()=>o(`${L} / ${i.quota}`);re();function ie(e,t){e.plate.group.userData={kind:`plate`,record:t},e.head.userData={kind:`guest-head`,record:t},e.armL.userData={kind:`guest-armL`,record:t},e.armR.userData={kind:`guest-armR`,record:t},e.body.userData={kind:`guest-body`,record:t},e.root.userData={kind:`guest-body`,record:t}}function ae(e){for(let t=e;t;t=t.parent)if(t.userData?.kind)return t.userData;return null}function oe(e,{startZ:n=Cg,forcePie:r=null}={}){let a=r===null?D():r,o=f.makePlate(a,void 0,{sliceWidthVariance:i.sliceWidthVariance,dinnerWeights:i.dinnerWeights}),s=p.make(o,z++),c=xd(e.x*.6+$(-.18,.18),-.78,.78);s.root.position.set(c,0,n),t.add(s.root);let l={slot:e,guest:s,plate:o,mode:`approach`,t:0,happy:!1,dolloped:!1,dollopT:0,exitSide:e.dir<0?-1:e.dir>0?1:Math.random()<.5?-1:1,exitStage:0,leaveMood:`happy`};return ie(s,l),e.guest=l,F.push(l),l}function se(e){e.slot&&e.slot.guest===e&&(e.slot.guest=null,e.slot.freedAt=R),t.remove(e.guest.root);let n=F.indexOf(e);n!==-1&&F.splice(n,1)}function ce(e,t=8,n=2.4){for(let r=0;r<t;r++){let t=new Y(v,f.creamMat);t.position.copy(e).add(new K($(-.04,.04),$(-.04,.04),$(-.04,.04))),t.scale.setScalar($(.55,1.25));let r=new K().randomDirection().multiplyScalar($(.4,1)*n);h.add(t,{vel:{x:r.x,y:Math.abs(r.y)+.9,z:r.z+.4},spin:Ed(10),life:$(.6,1.2),bounce:.15,shrinkAt:.4})}for(let t=0;t<4;t++)g.emit(e.clone().add(new K($(-.04,.04),$(-.04,.04),$(-.04,.04))),{vel:{x:$(-.6,.6),y:$(.2,.9),z:$(-.4,.6)},size:$(.12,.22),grow:1.5,life:$(.25,.45),color:0xfffcf5,drag:3,gravity:.4})}function le(e,t,n,r=1,i=!1){e.updateWorldMatrix(!0,!1);let a=e.getWorldScale(new K),o=(a.x+a.y+a.z)/3||1,s=f.makeSplat(r/o),c=e.worldToLocal(t.clone());if(s.position.copy(c),n){let t=e.getWorldQuaternion(new Ot).invert(),r=n.clone().applyQuaternion(t).normalize();s.quaternion.setFromUnitVectors(new K(0,1,0),r),s.position.addScaledVector(r,.008/o)}if(e.add(s),i&&(x.push(s),x.length>Tg)){let e=x.shift();e.parent?.remove(e)}}function ue(e,{dolloped:t}){let n=e.plate.group.getWorldPosition(new K);e.dolloped=t;let r=e.plate.isPie&&t||!e.plate.isPie&&!t;if(e.happy=r,t&&(e.plate.dollop.visible=!0,e.plate.dollop.scale.set(1.18,.84,1.18),e.dollopT=.001,ce(n,10,2.6),u.dollop()),r)e.plate.isPie&&t&&(L+=1,re(),s(i.happyPoints,void 0,n),u.happy(),_.sparkles(n,0xffe27a,24,2.2)),dg(e.guest,t?.55:.22),e.mode=`react-happy`,e.leaveMood=`happy`,e.t=0;else if(t){c(i.unhappyPenalty,void 0,n),u.angry(),ee=Math.max(ee,.045);for(let[t,n]of[[-.08,.04],[.07,-.06]]){let r=f.makeSplat(.85);r.position.set(t,.068,n),e.plate.group.add(r)}dg(e.guest,.72),e.mode=`react-angry`,e.leaveMood=`angry`,e.t=0}else u.sad(),dg(e.guest,-.2),e.mode=`react-sad`,e.leaveMood=`sad`,e.t=0;e.slot&&e.slot.guest===e&&(e.slot.guest=null,e.slot.freedAt=R)}function de(e){e.mode=`leave`,e.t=0,e.exitStage=0,e.leaveU=0,e.slot&&e.slot.guest===e&&(e.slot.guest=null,e.slot.freedAt=R),dg(e.guest,e.leaveMood===`sad`?-.35:.12);let t=e.guest.root.position.x,n=e.guest.root.position.z,r=e.exitSide*(eg.right-.15),o=t+(r-t)*.42,s=eg.exitZ+.05;e.leaveP0={x:t,z:n},e.leaveP1={x:o,z:s},e.leaveP2={x:r,z:eg.exitZ};let c=Math.hypot(r-t,eg.exitZ-n),l=Math.hypot(o-t,s-n)+Math.hypot(r-o,eg.exitZ-s);e.leaveArcLen=Math.max(.5,(c+l)*.5);let u=xd(a?.dollopTripChance??1,0,100),d=e.leaveMood===`sad`?i.sadExitSpeed:i.exitSpeed,f=u>=100?100:xd(d/5.4*u,0,100);e.tripped=!1,e.willTrip=Math.random()*100<f,e.willTrip&&(e.tripAtU=$(.32,.62))}function fe(e,t){if(t&&!V){let t=P.filter(e=>e.guest!==null).length,n=P.filter(e=>e.guest===null);n.length>0&&t<i.maxConcurrent&&(t===0&&!B&&(te=Math.min(te,.1)),te-=e,te<=0&&(n.sort((e,t)=>e.freedAt-t.freedAt),oe(n.length>1&&Math.random()<.3?n[1]:n[0],{startZ:B?-1.35:Cg}),B=!1,te=i.spawnInterval*$(.9,1.08)))}for(let n of[...F]){let r=n.guest;if(n.t+=e,n.dollopT>0&&n.dollopT<1){n.dollopT=Math.min(1,n.dollopT+e/.09);let t=Math.sin(n.dollopT*Math.PI)*.14;n.plate.dollop.scale.set(1+t,1-t*.8,1+t),n.dollopT>=1&&n.plate.dollop.scale.set(1,1,1)}if(n.mode===`approach`){let t=n.slot.x,a=n.slot.z,o=t-r.root.position.x,s=a-r.root.position.z,c=Math.hypot(o,s),l=i.walkSpeed*e;if(c<=l)r.root.position.set(t,0,a),r.root.rotation.y=0,V||(n.mode=`reveal`,n.t=0,dg(r,ag),u.plateTilt()),ug(r,`reveal`,e,{moving:!1});else{r.root.position.x+=o/c*l,r.root.position.z+=s/c*l;let t=Math.atan2(o,s)*.4;r.root.rotation.y+=(t-r.root.rotation.y)*Math.min(1,e*8),ug(r,`approach`,e,{moving:!0})}}else if(n.mode===`reveal`)r.root.position.x+=(n.slot.x-r.root.position.x)*Math.min(1,e*14),r.root.rotation.y*=Math.exp(-10*e),ug(r,`reveal`,e,{urgency:xd(n.t/i.revealTime,0,1),moving:!1}),t&&!V&&n.t>=i.revealTime&&ue(n,{dolloped:!1});else if(n.mode===`react-happy`)r.root.position.x+=(n.slot.x-r.root.position.x)*Math.min(1,e*14),ug(r,`happy`,e,{moving:!1}),n.t>=.24&&de(n);else if(n.mode===`react-angry`)r.root.position.x+=(n.slot.x-r.root.position.x)*Math.min(1,e*14),ug(r,`angry`,e,{moving:!1}),n.t>=.3&&de(n);else if(n.mode===`react-sad`)r.root.position.x+=(n.slot.x-r.root.position.x)*Math.min(1,e*14),ug(r,`sad`,e,{moving:!1}),n.t>=.28&&de(n);else if(n.mode===`leave`){let t=n.leaveMood===`sad`?i.sadExitSpeed:i.exitSpeed;if(n.exitStage===0&&n.leaveP0){let i=n.leaveU,a=n.leaveP0,o=n.leaveP1,s=n.leaveP2,c=2*(1-i)*(o.x-a.x)+2*i*(s.x-o.x),l=2*(1-i)*(o.z-a.z)+2*i*(s.z-o.z),d=Math.hypot(c,l)||1;if(n.willTrip&&!n.tripped&&i>=n.tripAtU){n.mode=`trip`,n.tripped=!0,n.tripT=0,n.tripThudPlayed=!1,n.tripDirX=c/d,n.tripDirZ=l/d,u.tripSlip(),ug(r,`trip`,e,{tripT:0,leaveMood:n.leaveMood});continue}n.leaveU=Math.min(1,i+t*e/d);let f=n.leaveU,p=1-f;r.root.position.x=p*p*a.x+2*p*f*o.x+f*f*s.x,r.root.position.z=p*p*a.z+2*p*f*o.z+f*f*s.z;let m=Math.atan2(c,l)-r.root.rotation.y;for(;m>Math.PI;)m-=Math.PI*2;for(;m<-Math.PI;)m+=Math.PI*2;r.root.rotation.y+=m*Math.min(1,e*10),n.leaveU>=1&&(n.exitStage=1)}else{let i=n.exitSide*(eg.right+1.15),a=eg.exitZ,o=i-r.root.position.x,s=a-r.root.position.z,c=Math.hypot(o,s);if(c<.2||Math.abs(r.root.position.x)>eg.right+1){se(n);continue}if(c>.001){r.root.position.x+=o/c*t*e,r.root.position.z+=s/c*t*e;let n=Math.atan2(o,s)-r.root.rotation.y;for(;n>Math.PI;)n-=Math.PI*2;for(;n<-Math.PI;)n+=Math.PI*2;r.root.rotation.y+=n*Math.min(1,e*10)}}ug(r,n.leaveMood,e,{moving:!0})}else if(n.mode===`trip`){if(n.tripT+=e,n.tripT<.13){let t=(1-n.tripT/.13)*3.4*e;r.root.position.x+=n.tripDirX*t,r.root.position.z+=n.tripDirZ*t}if(!n.tripThudPlayed&&n.tripT>=.12){n.tripThudPlayed=!0,u.tripThud();let e=r.root.position;for(let t=0;t<6;t++)g.emit(new K(e.x+n.tripDirX*.45+$(-.22,.22),$(.45,.65),e.z+n.tripDirZ*.45+$(-.22,.22)),{vel:{x:$(-.55,.55),y:$(.6,1.35),z:$(-.4,.4)},size:$(.22,.36),grow:1.5,life:$(.4,.65),color:0xe8dfd0,drag:3,gravity:-.2})}if(ug(r,`trip`,e,{tripT:n.tripT,leaveMood:n.leaveMood}),n.tripT>=.9){let e=r.root.position.x,t=r.root.position.z,i=n.exitSide*(eg.right-.15);n.leaveP0={x:e,z:t},n.leaveP1={x:e+(i-e)*.45,z:eg.exitZ},n.leaveP2={x:i,z:eg.exitZ},n.leaveU=0,n.mode=`leave`,n.t=0}}else n.mode===`celebrate`?(n.atCounter&&(r.root.position.x+=(n.slot.x-r.root.position.x)*Math.min(1,e*14)),r.root.rotation.y*=Math.exp(-8*e),ug(r,`celebrate`,e,{moving:!1,celebrateStyle:n.celebrateStyle,celebrateSide:n.celebrateSide})):n.mode===`furious`&&(n.atCounter&&(r.root.position.x+=(n.slot.x-r.root.position.x)*Math.min(1,e*14)),r.root.rotation.y+=(n.spinVel??11)*e,ug(r,`furious`,e,{moving:!1}))}}function pe(e){return e.face?e.face.normal.clone().transformDirection(e.object.matrixWorld).normalize():new K(0,0,1)}return{update(e,t){R+=e;let r=I();if(d.update(e,R,V===`win`),fe(e,t),h.update(e),g.update(e),_.update(e),V===`win`){if(H+=e,Math.random()<e*16){let e=new Y(y,yd(b));e.position.set($(-1.8,1.8),2.9,$(-.6,1.1)),h.add(e,{vel:{x:$(-.7,.7),y:$(-.2,.5),z:$(-.4,.4)},spin:Ed(10),life:2.5,gravity:2.4,drag:1.5})}}else V===`lose`&&(H+=e);ee*=Math.exp(-10*e),n.position.set(hg.x+$(-1,1)*ee,hg.y+$(-1,1)*ee,r),n.lookAt(gg),m.update(e)},shoot(e){if(R-ne<wg||V)return;ne=R;let n=[d.group,...F.map(e=>e.guest.root)],r=e.intersectObjects(n,!0),i=r[0],a=i?i.point.clone():e.ray.origin.clone().addScaledVector(e.ray.direction,2.2);if(m.sprayToward(a),u.spray(),!i){ce(a,3,1.2);return}let o=r.find(e=>{if(e.distance>i.distance+.18)return!1;let t=ae(e.object);return t?.kind===`plate`&&t.record?.mode===`reveal`})||i,s=ae(o.object),c=s?.kind,l=s?.record;c===`plate`&&l?l.mode===`reveal`?ue(l,{dolloped:!0}):l.mode===`approach`?(le(l.plate.group,o.point,pe(o),.85),ce(o.point,5,1.5),u.faceSplat()):(le(l.plate.group,o.point,pe(o),.75),ce(o.point,4,1.4),u.faceSplat()):l&&(c===`guest-head`||c===`guest-armL`||c===`guest-armR`||c===`guest-body`)?(le(c===`guest-head`?l.guest.head:c===`guest-armL`?l.guest.armL:c===`guest-armR`?l.guest.armR:l.guest.body,o.point,pe(o),c===`guest-head`?.95:1.05),l.guest.flinch=1,ce(o.point,6,1.8),u.faceSplat()):c===`window-pane`&&s.pane?d.breakPane(s.pane,{root:t,fx:h})&&(u.windowShatter(),ce(o.point,5,1.6)):c===`room`?(le(t,o.point,pe(o),1,!0),ce(o.point,5,1.5),u.faceSplat()):(ce(o.point,4,1.4),u.faceSplat())},onEnd(e){if(V=e?`win`:`lose`,H=0,m.setEndMode(V),e){let e=[`pump`,`chow`,`jump`];for(let t of F){t.atCounter=t.mode===`reveal`||t.mode.startsWith(`react-`),t.mode=`celebrate`,t.celebrateStyle=yd(e),t.celebrateSide=Math.random()<.5?-1:1,t.t=0;let n=t.celebrateStyle===`chow`?-.82:t.celebrateStyle===`pump`?.12:.45;dg(t.guest,n)}_.sparkles(new K(0,1.4,.6),0xffe27a,45,4)}else{u.sputter(),u.plateToss(),ee=Math.max(ee,.04);for(let e of F)e.atCounter=e.mode===`reveal`||e.mode.startsWith(`react-`),e.mode=`furious`,e.spinVel=(Math.random()<.5?-1:1)*$(.8,3)*Math.PI*2,e.t=0,e.plate?.group?.parent&&(e.plate.group.traverse(e=>{e.castShadow=!1}),t.attach(e.plate.group),h.add(e.plate.group,{vel:{x:$(-1.2,1.2),y:$(3.8,4.9),z:$(-.6,.5)},spin:Ed(10),life:4.5,bounce:.35}))}},warmup(){d.warmup();let e=new K(0,-20,0);for(let n=0;n<4;n++){let r=f.makePlate(!0,n);r.dollop.visible=!0,r.dollop.scale.setScalar(1),r.group.position.copy(e),t.add(r.group)}let n=f.makePlate(!1,0,{allItems:!0});n.dollop.visible=!0,n.group.position.copy(e),t.add(n.group);let r=f.makePlate(!1,0,{quiche:!0});r.dollop.visible=!0,r.group.position.copy(e),t.add(r.group);for(let n=0;n<4;n++){let r=p.make(null,n);ug(r,n===0?`happy`:n===1?`angry`:n===2?`sad`:`reveal`,0),r.root.position.copy(e),t.add(r.root)}let i=f.makeSplat(1);i.position.copy(e),t.add(i);for(let n of b){let r=new Y(y,n);r.position.copy(e),t.add(r)}g.emit(e),_.sparkles(e,0xffffff,4,1)},isComplete:()=>L>=i.quota,result:()=>({passed:L>=i.quota}),dispose(){m.dispose(),l.disposeAll()}}}var Og=Object.values(Object.assign({"./christmasTree/index.js":bp,"./dollopPlates/index.js":jp,"./hungryElves/index.js":$p,"./santaFlyover/index.js":Jm,"./snowballHill/index.js":yh,"./snowmanSmash/index.js":Uh,"./whippedCream/index.js":mg})).map(e=>e.default).filter(Boolean).sort((e,t)=>(e.order??100)-(t.order??100)||e.id.localeCompare(t.id)),kg=Og.filter(e=>e.inRotation!==!1),Ag=new vd({canvas:document.getElementById(`game`),antialias:!0});Ag.setPixelRatio(Math.min(window.devicePixelRatio,2)),Ag.shadowMap.enabled=!0,Ag.shadowMap.type=1;var jg=new Fn,Mg=new Ms(55,1,.1,200);Mg.position.set(0,1.7,7),Mg.lookAt(0,1.1,-1);var Ng=Dd(jg),Pg=uf(Ag,jg,Mg),Fg=Od(),Ig=new URLSearchParams(location.search),Lg=Ig.has(`debug`),Rg=`sleigh-bell-ballistics`,zg={"sleigh-bell-ballistics":{title:`Sleigh Bell Ballistics`,url:Df,loopFrames:2257920,sourceRate:44100},"workshop-rampage":{title:`Workshop Rampage`,url:Of,loopFrames:2228211,sourceRate:44100}},Bg=Ad(),Vg=df({tracks:zg,defaultTrack:Rg,volume:.35}),Hg=()=>{Bg.unlock(),Vg.start(Bg.context,Bg.musicBus)},Ug=Ig.get(`difficulty`),Wg=Ug in jd?Ug:Md,Gg=Og.filter(e=>e.id===Ig.get(`game`)),Kg=Jd({scene:jg,camera:Mg,renderer:Ag,world:Ng,post:Pg,hud:Fg,sfx:Bg,minigames:Gg.length?Gg:kg,difficulty:Wg});document.getElementById(`card-action`).addEventListener(`click`,Hg),Kg.prewarm();var qg=yf({startMuted:Ig.has(`mute`),musicTracks:Object.entries(zg).map(([e,t])=>[e,t.title]),defaultMusicTrack:Rg,onChange:({musicTrack:e,...t})=>{Bg.setVolumes(t),Vg.setTrack(e)},onPreviewMusic:Hg,onOpen:()=>Jg.close()}),Jg=Ef({enabled:Lg,minigames:Og,rotation:kg,onPick:(e,{difficulty:t})=>{Hg(),Kg.jumpTo(e,{difficulty:t})},onOptions:e=>Kg.setDebugOptions(e),onOpen:()=>qg.close()}),Yg=()=>qg.isOpen||Jg.isOpen;window.addEventListener(`keydown`,e=>{e.ctrlKey||e.metaKey||e.altKey||e.repeat||e.target.closest?.(`input[type="number"], input[type="text"]`)&&e.key!==`Escape`||((e.key===`d`||e.key===`D`)&&Jg.toggle(),(e.key===`s`||e.key===`S`)&&qg.toggle(),Lg&&!Yg()&&(e.key===`w`||e.key===`W`)&&Kg.debugWin(),Lg&&!Yg()&&(e.key===`a`||e.key===`A`)&&Kg.debugLose(),e.key===`Escape`&&(qg.close(),Jg.close()))});function Xg(){let e=window.innerWidth,t=window.innerHeight;Ag.setSize(e,t),Pg.setSize(e,t),Mg.aspect=e/t,Mg.updateProjectionMatrix()}window.addEventListener(`resize`,Xg),Xg();var Zg=document.getElementById(`crosshair`),Qg=new rc,$g=new G;window.addEventListener(`pointermove`,e=>{Zg.hidden=e.pointerType===`touch`||!!e.target.closest?.(`button`),Zg.style.transform=`translate(${e.clientX}px, ${e.clientY}px)`}),window.addEventListener(`pointerdown`,e=>{e.button!==0||Yg()||(Zg.hidden=e.pointerType===`touch`,Zg.style.transform=`translate(${e.clientX}px, ${e.clientY}px)`,Zg.classList.remove(`fire`),Zg.offsetWidth,Zg.classList.add(`fire`),$g.set(e.clientX/window.innerWidth*2-1,-(e.clientY/window.innerHeight)*2+1),Qg.setFromCamera($g,Mg),Kg.shoot(Qg,e.clientX,e.clientY),Hg())}),document.addEventListener(`visibilitychange`,()=>{let e=Bg.context;e&&(document.hidden?e.suspend():e.resume())}),window.addEventListener(`contextmenu`,e=>e.preventDefault());function e_(e){Yg()||(Ng.update(e),Kg.update(e)),Kg.warming||Pg.render()}var t_=performance.now();Ag.setAnimationLoop(e=>{let t=Math.min((e-t_)/1e3,.05);t_=e,e_(t)});