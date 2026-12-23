(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e=`attached`,t=1e3,n=1001,r=1002,i=1003,a=1004,o=1005,s=1006,c=1007,l=1008,u=1009,d=1010,f=1011,p=1012,m=1013,h=1014,g=1015,_=1016,v=1017,y=1018,b=1020,x=35902,S=35899,C=1021,w=1022,T=1023,E=1026,D=1027,O=1028,k=1029,A=1030,j=1031,M=1033,N=33776,P=33777,ee=33778,F=33779,te=35840,ne=35841,re=35842,ie=35843,ae=36196,oe=37492,se=37496,ce=37488,le=37489,ue=37490,de=37491,fe=37808,pe=37809,me=37810,he=37811,ge=37812,_e=37813,ve=37814,ye=37815,be=37816,xe=37817,Se=37818,Ce=37819,we=37820,Te=37821,Ee=36492,et=36494,tt=36495,nt=36283,rt=36284,it=36285,at=36286,ot=2300,I=2301,st=2302,ct=2303,lt=2400,L=2401,ut=2402,dt=3200,ft=`srgb`,pt=`srgb-linear`,mt=`linear`,ht=`srgb`,gt=7680,_t=35044,vt=35048,yt=2e3;function bt(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function xt(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function St(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function Ct(){let e=St(`canvas`);return e.style.display=`block`,e}var wt={};function Tt(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Et(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function R(...e){e=Et(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function z(...e){e=Et(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function en(...e){let t=e.join(` `);t in wt||(wt[t]=!0,R(...e))}function tn(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var nn={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},rn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},an=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),on=1234567,sn=Math.PI/180,cn=180/Math.PI;function ln(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(an[e&255]+an[e>>8&255]+an[e>>16&255]+an[e>>24&255]+`-`+an[t&255]+an[t>>8&255]+`-`+an[t>>16&15|64]+an[t>>24&255]+`-`+an[n&63|128]+an[n>>8&255]+`-`+an[n>>16&255]+an[n>>24&255]+an[r&255]+an[r>>8&255]+an[r>>16&255]+an[r>>24&255]).toLowerCase()}function B(e,t,n){return Math.max(t,Math.min(n,e))}function un(e,t){return(e%t+t)%t}function dn(e,t,n){return(1-n)*e+n*t}function fn(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function pn(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function mn(e,t){if(t.constructor===Float32Array)return e;let n=pn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function hn(e,t){if(t.constructor===Float32Array)return e;let n=pn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var gn={DEG2RAD:sn,RAD2DEG:cn,generateUUID:ln,clamp:B,euclideanModulo:un,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:dn,damp:function(e,t,n,r){return dn(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(un(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(on=e);let t=on+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*sn},radToDeg:function(e){return e*cn},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log(e)/Math.LN2)},floorPowerOfTwo:fn,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:R(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:hn,denormalize:mn},V=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=B(this.x,e.x,t.x),this.y=B(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=B(this.x,e,t),this.y=B(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(B(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(B(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},_n=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:R(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(B(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(yn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(yn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=B(this.x,e.x,t.x),this.y=B(this.y,e.y,t.y),this.z=B(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=B(this.x,e,t),this.y=B(this.y,e,t),this.z=B(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(B(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return vn.copy(this).projectOnVector(e),this.sub(vn)}reflect(e){return this.sub(vn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(B(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},vn=new H,yn=new _n,bn=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return en(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(xn.makeScale(e,t)),this}rotate(e){return en(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(xn.makeRotation(-e)),this}translate(e,t){return en(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(xn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},xn=new bn,Sn=new bn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Cn=new bn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),wn=function(){let e={enabled:!0,workingColorSpace:pt,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Tn(e.r),e.g=Tn(e.g),e.b=Tn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=En(e.r),e.g=En(e.g),e.b=En(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?mt:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[pt]:{primaries:t,whitePoint:r,transfer:mt,toXYZ:Sn,fromXYZ:Cn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ft},outputColorSpaceConfig:{drawingBufferColorSpace:ft}},[ft]:{primaries:t,whitePoint:r,transfer:ht,toXYZ:Sn,fromXYZ:Cn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ft}}}),e}();function Tn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function En(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var er,tr=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{er===void 0&&(er=St(`canvas`)),er.width=e.width,er.height=e.height;let t=er.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=er}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=St(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Tn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Tn(t[e]/255)*255):t[e]=Tn(t[e]);return{data:t,width:e.width,height:e.height}}return R(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},nr=0,rr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:nr++}),this.uuid=ln(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(ir(r[t].image)):e.push(ir(r[t]))}else e=ir(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function ir(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?tr.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(R(`Texture: Unable to serialize Texture.`),{})}var ar=0,or=new H,sr=class e extends rn{constructor(t=e.DEFAULT_IMAGE,r=e.DEFAULT_MAPPING,i=n,a=n,o=s,c=l,d=T,f=u,p=e.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ar++}),this.uuid=ln(),this.name=``,this.source=new rr(t),this.mipmaps=[],this.mapping=r,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=o,this.minFilter=c,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new V(0,0),this.repeat=new V(1,1),this.center=new V(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new bn,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(or).x}get height(){return this.source.getSize(or).y}get depth(){return this.source.getSize(or).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){R(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?R(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case t:e.x-=Math.floor(e.x);break;case n:e.x=e.x<0?0:1;break;case r:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case t:e.y-=Math.floor(e.y);break;case n:e.y=e.y<0?0:1;break;case r:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};sr.DEFAULT_IMAGE=null,sr.DEFAULT_MAPPING=300,sr.DEFAULT_ANISOTROPY=1;var cr=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=B(this.x,e.x,t.x),this.y=B(this.y,e.y,t.y),this.z=B(this.z,e.z,t.z),this.w=B(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=B(this.x,e,t),this.y=B(this.y,e,t),this.z=B(this.z,e,t),this.w=B(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(B(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},lr=class extends rn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:s,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new cr(0,0,e,t),this.scissorTest=!1,this.viewport=new cr(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new sr({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:s,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new rr(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},ur=class extends lr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},dr=class extends sr{constructor(e=null,t=1,r=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=i,this.minFilter=i,this.wrapR=n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},fr=class extends sr{constructor(e=null,t=1,r=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=i,this.minFilter=i,this.wrapR=n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},U=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/pr.setFromMatrixColumn(e,0).length(),i=1/pr.setFromMatrixColumn(e,1).length(),a=1/pr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(hr,e,gr)}lookAt(e,t,n){let r=this.elements;return yr.subVectors(e,t),yr.lengthSq()===0&&(yr.z=1),yr.normalize(),_r.crossVectors(n,yr),_r.lengthSq()===0&&(Math.abs(n.z)===1?yr.x+=1e-4:yr.z+=1e-4,yr.normalize(),_r.crossVectors(n,yr)),_r.normalize(),vr.crossVectors(yr,_r),r[0]=_r.x,r[4]=vr.x,r[8]=yr.x,r[1]=_r.y,r[5]=vr.y,r[9]=yr.y,r[2]=_r.z,r[6]=vr.z,r[10]=yr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],ee=r[11],F=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*ee,i[12]=a*w+o*O+s*M+c*F,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*ee,i[13]=l*w+u*O+d*M+f*F,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*ee,i[14]=p*w+m*O+h*M+g*F,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*ee,i[15]=_*w+v*O+y*M+b*F,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=pr.set(r[0],r[1],r[2]).length(),o=pr.set(r[4],r[5],r[6]).length(),s=pr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),mr.copy(this);let c=1/a,l=1/o,u=1/s;return mr.elements[0]*=c,mr.elements[1]*=c,mr.elements[2]*=c,mr.elements[4]*=l,mr.elements[5]*=l,mr.elements[6]*=l,mr.elements[8]*=u,mr.elements[9]*=u,mr.elements[10]*=u,t.setFromRotationMatrix(mr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=yt,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=yt,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},pr=new H,mr=new U,hr=new H(0,0,0),gr=new H(1,1,1),_r=new H,vr=new H,yr=new H,br=new U,xr=new _n,Sr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(B(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-B(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(B(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-B(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(B(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-B(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:R(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return br.makeRotationFromQuaternion(e),this.setFromRotationMatrix(br,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return xr.setFromEuler(this),this.setFromQuaternion(xr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Sr.DEFAULT_ORDER=`XYZ`;var Cr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},wr=0,Tr=new H,Er=new _n,ei=new U,ti=new H,ni=new H,ri=new H,ii=new _n,ai=new H(1,0,0),oi=new H(0,1,0),si=new H(0,0,1),ci={type:`added`},li={type:`removed`},ui={type:`childadded`,child:null},di={type:`childremoved`,child:null},fi=class e extends rn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wr++}),this.uuid=ln(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new H,n=new Sr,r=new _n,i=new H(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new U},normalMatrix:{value:new bn}}),this.matrix=new U,this.matrixWorld=new U,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Cr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Er.setFromAxisAngle(e,t),this.quaternion.multiply(Er),this}rotateOnWorldAxis(e,t){return Er.setFromAxisAngle(e,t),this.quaternion.premultiply(Er),this}rotateX(e){return this.rotateOnAxis(ai,e)}rotateY(e){return this.rotateOnAxis(oi,e)}rotateZ(e){return this.rotateOnAxis(si,e)}translateOnAxis(e,t){return Tr.copy(e).applyQuaternion(this.quaternion),this.position.add(Tr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ai,e)}translateY(e){return this.translateOnAxis(oi,e)}translateZ(e){return this.translateOnAxis(si,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ei.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ti.copy(e):ti.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ni.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ei.lookAt(ni,ti,this.up):ei.lookAt(ti,ni,this.up),this.quaternion.setFromRotationMatrix(ei),r&&(ei.extractRotation(r.matrixWorld),Er.setFromRotationMatrix(ei),this.quaternion.premultiply(Er.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(z(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ci),ui.child=e,this.dispatchEvent(ui),ui.child=null):z(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(li),di.child=e,this.dispatchEvent(di),di.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ei.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ei.multiply(e.parent.matrixWorld)),e.applyMatrix4(ei),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ci),ui.child=e,this.dispatchEvent(ui),ui.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ni,e,ri),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ni,ii,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};fi.DEFAULT_UP=new H(0,1,0),fi.DEFAULT_MATRIX_AUTO_UPDATE=!0,fi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var pi=class extends fi{constructor(){super(),this.isGroup=!0,this.type=`Group`}},mi={type:`move`},hi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(mi)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new pi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},gi={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},_i={h:0,s:0,l:0},vi={h:0,s:0,l:0};function yi(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var W=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ft){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,wn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=wn.workingColorSpace){return this.r=e,this.g=t,this.b=n,wn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=wn.workingColorSpace){if(e=un(e,1),t=B(t,0,1),n=B(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=yi(i,r,e+1/3),this.g=yi(i,r,e),this.b=yi(i,r,e-1/3)}return wn.colorSpaceToWorking(this,r),this}setStyle(e,t=ft){function n(t){t!==void 0&&parseFloat(t)<1&&R(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:R(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);R(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ft){let n=gi[e.toLowerCase()];return n===void 0?R(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Tn(e.r),this.g=Tn(e.g),this.b=Tn(e.b),this}copyLinearToSRGB(e){return this.r=En(e.r),this.g=En(e.g),this.b=En(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ft){return wn.workingToColorSpace(bi.copy(this),e),Math.round(B(bi.r*255,0,255))*65536+Math.round(B(bi.g*255,0,255))*256+Math.round(B(bi.b*255,0,255))}getHexString(e=ft){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=wn.workingColorSpace){wn.workingToColorSpace(bi.copy(this),t);let n=bi.r,r=bi.g,i=bi.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=wn.workingColorSpace){return wn.workingToColorSpace(bi.copy(this),t),e.r=bi.r,e.g=bi.g,e.b=bi.b,e}getStyle(e=ft){wn.workingToColorSpace(bi.copy(this),e);let t=bi.r,n=bi.g,r=bi.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(_i),this.setHSL(_i.h+e,_i.s+t,_i.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(_i),e.getHSL(vi);let n=dn(_i.h,vi.h,t),r=dn(_i.s,vi.s,t),i=dn(_i.l,vi.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},bi=new W;W.NAMES=gi;var xi=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new W(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Si=class extends fi{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Sr,this.environmentIntensity=1,this.environmentRotation=new Sr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ci=new H,wi=new H,Ti=new H,Ei=new H,ea=new H,ta=new H,na=new H,ra=new H,ia=new H,aa=new H,oa=new cr,sa=new cr,ca=new cr,la=class e{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Ci.subVectors(e,t),r.cross(Ci);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Ci.subVectors(r,t),wi.subVectors(n,t),Ti.subVectors(e,t);let a=Ci.dot(Ci),o=Ci.dot(wi),s=Ci.dot(Ti),c=wi.dot(wi),l=wi.dot(Ti),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Ei)!==null&&Ei.x>=0&&Ei.y>=0&&Ei.x+Ei.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Ei)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Ei.x),s.addScaledVector(a,Ei.y),s.addScaledVector(o,Ei.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return oa.setScalar(0),sa.setScalar(0),ca.setScalar(0),oa.fromBufferAttribute(e,t),sa.fromBufferAttribute(e,n),ca.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(oa,i.x),a.addScaledVector(sa,i.y),a.addScaledVector(ca,i.z),a}static isFrontFacing(e,t,n,r){return Ci.subVectors(n,t),wi.subVectors(e,t),Ci.cross(wi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ci.subVectors(this.c,this.b),wi.subVectors(this.a,this.b),Ci.cross(wi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;ea.subVectors(r,n),ta.subVectors(i,n),ra.subVectors(e,n);let s=ea.dot(ra),c=ta.dot(ra);if(s<=0&&c<=0)return t.copy(n);ia.subVectors(e,r);let l=ea.dot(ia),u=ta.dot(ia);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(ea,a);aa.subVectors(e,i);let f=ea.dot(aa),p=ta.dot(aa);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(ta,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return na.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(na,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(ea,a).addScaledVector(ta,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ua=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(fa.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(fa.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=fa.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,fa):fa.fromBufferAttribute(r,t),fa.applyMatrix4(e.matrixWorld),this.expandByPoint(fa);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),pa.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),pa.copy(e.boundingBox)),pa.applyMatrix4(e.matrixWorld),this.union(pa)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,fa),fa.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ba),xa.subVectors(this.max,ba),ma.subVectors(e.a,ba),ha.subVectors(e.b,ba),ga.subVectors(e.c,ba),_a.subVectors(ha,ma),va.subVectors(ga,ha),ya.subVectors(ma,ga);let t=[0,-_a.z,_a.y,0,-va.z,va.y,0,-ya.z,ya.y,_a.z,0,-_a.x,va.z,0,-va.x,ya.z,0,-ya.x,-_a.y,_a.x,0,-va.y,va.x,0,-ya.y,ya.x,0];return!wa(t,ma,ha,ga,xa)||(t=[1,0,0,0,1,0,0,0,1],!wa(t,ma,ha,ga,xa))?!1:(Sa.crossVectors(_a,va),t=[Sa.x,Sa.y,Sa.z],wa(t,ma,ha,ga,xa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,fa).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(fa).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(da[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),da[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),da[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),da[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),da[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),da[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),da[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),da[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(da)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},da=[new H,new H,new H,new H,new H,new H,new H,new H],fa=new H,pa=new ua,ma=new H,ha=new H,ga=new H,_a=new H,va=new H,ya=new H,ba=new H,xa=new H,Sa=new H,Ca=new H;function wa(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Ca.fromArray(e,a);let o=i.x*Math.abs(Ca.x)+i.y*Math.abs(Ca.y)+i.z*Math.abs(Ca.z),s=t.dot(Ca),c=n.dot(Ca),l=r.dot(Ca);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Ta=function(){let e=new ArrayBuffer(4),t=new Float32Array(e),n=new Uint32Array(e),r=new Uint32Array(512),i=new Uint32Array(512);for(let e=0;e<256;++e){let t=e-127;t<-27?(r[e]=0,r[e|256]=32768,i[e]=24,i[e|256]=24):t<-14?(r[e]=1024>>-t-14,r[e|256]=1024>>-t-14|32768,i[e]=-t-1,i[e|256]=-t-1):t<=15?(r[e]=t+15<<10,r[e|256]=t+15<<10|32768,i[e]=13,i[e|256]=13):t<128?(r[e]=31744,r[e|256]=64512,i[e]=24,i[e|256]=24):(r[e]=31744,r[e|256]=64512,i[e]=13,i[e|256]=13)}let a=new Uint32Array(2048),o=new Uint32Array(64),s=new Uint32Array(64);for(let e=1;e<1024;++e){let t=e<<13,n=0;for(;!(t&8388608);)t<<=1,n-=8388608;t&=-8388609,n+=947912704,a[e]=t|n}for(let e=1024;e<2048;++e)a[e]=939524096+(e-1024<<13);for(let e=1;e<31;++e)o[e]=e<<23;o[31]=0x47800000,o[32]=0x80000000;for(let e=33;e<63;++e)o[e]=0x80000000+(e-32<<23);o[63]=0xc7800000;for(let e=1;e<64;++e)e!==32&&(s[e]=1024);return{floatView:t,uint32View:n,baseTable:r,shiftTable:i,mantissaTable:a,exponentTable:o,offsetTable:s}}();function Ea(e){Math.abs(e)>65504&&R(`DataUtils.toHalfFloat(): Value out of range.`),e=B(e,-65504,65504),Ta.floatView[0]=e;let t=Ta.uint32View[0],n=t>>23&511;return Ta.baseTable[n]+((t&8388607)>>Ta.shiftTable[n])}function eo(e){let t=e>>10;return Ta.uint32View[0]=Ta.mantissaTable[Ta.offsetTable[t]+(e&1023)]+Ta.exponentTable[t],Ta.floatView[0]}var to=class{static toHalfFloat(e){return Ea(e)}static fromHalfFloat(e){return eo(e)}},no=new H,ro=new V,io=0,ao=class extends rn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:io++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=_t,this.updateRanges=[],this.gpuType=g,this.version=0,this._normalizationScale=e===void 0?void 0:pn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ro.fromBufferAttribute(this,t),ro.applyMatrix3(e),this.setXY(t,ro.x,ro.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)no.fromBufferAttribute(this,t),no.applyMatrix3(e),this.setXYZ(t,no.x,no.y,no.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)no.fromBufferAttribute(this,t),no.applyMatrix4(e),this.setXYZ(t,no.x,no.y,no.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)no.fromBufferAttribute(this,t),no.applyNormalMatrix(e),this.setXYZ(t,no.x,no.y,no.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)no.fromBufferAttribute(this,t),no.transformDirection(e),this.setXYZ(t,no.x,no.y,no.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?mn(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?hn(e,this.array):Math.round(e*t)}},oo=class extends ao{constructor(e,t,n){super(new Uint16Array(e),t,n)}},so=class extends ao{constructor(e,t,n){super(new Uint32Array(e),t,n)}},G=class extends ao{constructor(e,t,n){super(new Float32Array(e),t,n)}},co=new ua,lo=new H,uo=new H,fo=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?co.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;lo.subVectors(e,this.center);let t=lo.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(lo,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(uo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(lo.copy(e.center).add(uo)),this.expandByPoint(lo.copy(e.center).sub(uo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},po=0,mo=new U,ho=new fi,go=new H,_o=new ua,vo=new ua,yo=new H,bo=class e extends rn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:po++}),this.uuid=ln(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(bt(e)?so:oo)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new bn().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return mo.makeRotationFromQuaternion(e),this.applyMatrix4(mo),this}rotateX(e){return mo.makeRotationX(e),this.applyMatrix4(mo),this}rotateY(e){return mo.makeRotationY(e),this.applyMatrix4(mo),this}rotateZ(e){return mo.makeRotationZ(e),this.applyMatrix4(mo),this}translate(e,t,n){return mo.makeTranslation(e,t,n),this.applyMatrix4(mo),this}scale(e,t,n){return mo.makeScale(e,t,n),this.applyMatrix4(mo),this}lookAt(e){return ho.lookAt(e),ho.updateMatrix(),this.applyMatrix4(ho.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(go).negate(),this.translate(go.x,go.y,go.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new G(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&R(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ua);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)z(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];_o.setFromBufferAttribute(n),this.morphTargetsRelative?(yo.addVectors(this.boundingBox.min,_o.min),this.boundingBox.expandByPoint(yo),yo.addVectors(this.boundingBox.max,_o.max),this.boundingBox.expandByPoint(yo)):(this.boundingBox.expandByPoint(_o.min),this.boundingBox.expandByPoint(_o.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&z(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fo);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)z(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new H,1/0);else if(e){let n=this.boundingSphere.center;if(_o.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];vo.setFromBufferAttribute(n),this.morphTargetsRelative?(yo.addVectors(_o.min,vo.min),_o.expandByPoint(yo),yo.addVectors(_o.max,vo.max),_o.expandByPoint(yo)):(_o.expandByPoint(vo.min),_o.expandByPoint(vo.max))}_o.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)yo.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(yo));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)yo.fromBufferAttribute(a,t),o&&(go.fromBufferAttribute(e,t),yo.add(go)),r=Math.max(r,n.distanceToSquared(yo))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&z(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){z(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new ao(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new H,s[e]=new H;let l=new H,u=new H,d=new H,f=new V,p=new V,m=new V,h=new H,g=new H;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new H,b=new H,x=new H,S=new H;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new ao(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new H,i=new H,a=new H,o=new H,s=new H,c=new H,l=new H,u=new H;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)yo.fromBufferAttribute(e,t),yo.normalize(),e.setXYZ(t,yo.x,yo.y,yo.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new ao(a,r,i)}if(this.index===null)return R(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},xo=new H,So=new H,Co=new bn,wo=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=xo.subVectors(n,t).cross(So.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(xo),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Co.getNormalMatrix(e),r=this.coplanarPoint(xo).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},To=0,Eo=class extends rn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:To++}),this.uuid=ln(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new W(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gt,this.stencilZFail=gt,this.stencilZPass=gt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){R(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?R(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new W().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new wo().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new V().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new V().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},es=new H,ts=new H,ns=class extends fi{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this.type=`LOD`,Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0}copy(e){super.copy(e,!1);let t=e.levels;for(let e=0,n=t.length;e<n;e++){let n=t[e];this.addLevel(n.object.clone(),n.distance,n.hysteresis)}return this.autoUpdate=e.autoUpdate,this}addLevel(e,t=0,n=0){t=Math.abs(t);let r=this.levels,i=0;for(;i<r.length&&!(t<r[i].distance);i++);return r.splice(i,0,{distance:t,hysteresis:n,object:e}),this.add(e),this}removeLevel(e){let t=this.levels;for(let n=0;n<t.length;n++)if(t[n].distance===e){let e=t.splice(n,1);return this.remove(e[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(e){let t=this.levels;if(t.length>0){let n,r;for(n=1,r=t.length;n<r;n++){let r=t[n].distance;if(t[n].object.visible&&(r-=r*t[n].hysteresis),e<r)break}return t[n-1].object}return null}raycast(e,t){if(this.levels.length>0){es.setFromMatrixPosition(this.matrixWorld);let n=e.ray.origin.distanceTo(es);this.getObjectForDistance(n).raycast(e,t)}}update(e){let t=this.levels;if(t.length>1){es.setFromMatrixPosition(e.matrixWorld),ts.setFromMatrixPosition(this.matrixWorld);let n=es.distanceTo(ts)/e.zoom,r,i;for(t[0].object.visible=!0,r=1,i=t.length;r<i;r++){let e=t[r].distance;if(t[r].object.visible&&(e-=e*t[r].hysteresis),n>=e)t[r-1].object.visible=!1,t[r].object.visible=!0;else break}for(this._currentLevel=r-1;r<i;r++)t[r].object.visible=!1}}toJSON(e){let t=super.toJSON(e);t.object.autoUpdate=this.autoUpdate,t.object.levels=[];let n=this.levels;for(let e=0,r=n.length;e<r;e++){let r=n[e];t.object.levels.push({object:r.object.uuid,distance:r.distance,hysteresis:r.hysteresis})}return t}},rs=new H,is=new H,as=new H,os=new H,ss=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,rs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=rs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(rs.copy(this.origin).addScaledVector(this.direction,t),rs.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){is.copy(e).add(t).multiplyScalar(.5),as.copy(t).sub(e).normalize(),os.copy(this.origin).sub(is);let i=e.distanceTo(t)*.5,a=-this.direction.dot(as),o=os.dot(this.direction),s=-os.dot(as),c=os.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(is).addScaledVector(as,d),f}intersectSphere(e,t){if(e.radius<0)return null;rs.subVectors(e.center,this.origin);let n=rs.dot(this.direction),r=rs.dot(rs)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,rs)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,ee=C/w,F=1/w,te=T-P*D,ne=E-ee*D,re=O-P*A,ie=k-ee*A,ae=j-P*N,oe=M-ee*N,se=ae*ie-oe*re,ce=te*oe-ne*ae,le=re*ne-ie*te;if(r){if(se<0||ce<0||le<0)return null}else if((se<0||ce<0||le<0)&&(se>0||ce>0||le>0))return null;let ue=se+ce+le;if(ue===0)return null;let de=F*(se*D+ce*A+le*N);return(ue>0?de<0:de>0)?null:this.at(de/ue,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},cs=class extends Eo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new W(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ls=new U,us=new ss,ds=new fo,fs=new H,ps=new H,ms=new H,hs=new H,gs=new H,_s=new H,vs=new H,ys=new H,K=class extends fi{constructor(e=new bo,t=new cs){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){_s.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(gs.fromBufferAttribute(s,e),a?_s.addScaledVector(gs,r):_s.addScaledVector(gs.sub(t),r))}t.add(_s)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ds.copy(n.boundingSphere),ds.applyMatrix4(i),us.copy(e.ray).recast(e.near),ds.containsPoint(us.origin)===!1&&(us.intersectSphere(ds,fs)===null||us.origin.distanceToSquared(fs)>(e.far-e.near)**2)||(ls.copy(i).invert(),us.copy(e.ray).applyMatrix4(ls),(n.boundingBox===null||us.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,us)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=xs(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=xs(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=xs(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=xs(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function bs(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;ys.copy(s),ys.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(ys);return c<n.near||c>n.far?null:{distance:c,point:ys.clone(),object:e}}function xs(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,ps),e.getVertexPosition(c,ms),e.getVertexPosition(l,hs);let u=bs(e,t,n,r,ps,ms,hs,vs);if(u){let e=new H;la.getBarycoord(vs,ps,ms,hs,e),i&&(u.uv=la.getInterpolatedAttribute(i,s,c,l,e,new V)),a&&(u.uv1=la.getInterpolatedAttribute(a,s,c,l,e,new V)),o&&(u.normal=la.getInterpolatedAttribute(o,s,c,l,e,new H),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new H,materialIndex:0};la.getNormal(ps,ms,hs,t.normal),u.face=t,u.barycoord=e}return u}var Ss=new cr,Cs=new cr,ws=new cr,Ts=new cr,Es=new U,ec=new H,tc=new fo,nc=new U,rc=new ss,ic=class extends K{constructor(t,n){super(t,n),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=e,this.bindMatrix=new U,this.bindMatrixInverse=new U,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ua),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,ec),this.boundingBox.expandByPoint(ec)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new fo),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,ec),this.boundingSphere.expandByPoint(ec)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),tc.copy(this.boundingSphere),tc.applyMatrix4(r),e.ray.intersectsSphere(tc)!==!1&&(nc.copy(r).invert(),rc.copy(e.ray).applyMatrix4(nc),this.boundingBox===null||rc.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,rc))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new cr,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():R(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;Cs.fromBufferAttribute(r.attributes.skinIndex,e),ws.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(Ss.copy(t),t.set(0,0,0,0)):(Ss.set(t.x,t.y,t.z,1),t.set(0,0,0)),Ss.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=ws.getComponent(e);if(r!==0){let i=Cs.getComponent(e);Es.multiplyMatrices(n.bones[i].matrixWorld,n.boneInverses[i]),t.addScaledVector(Ts.copy(Ss).applyMatrix4(Es),r)}}return t.isVector4&&(t.w=Ss.w),t.applyMatrix4(this.bindMatrixInverse)}},ac=class extends fi{constructor(){super(),this.isBone=!0,this.type=`Bone`}},oc=class extends sr{constructor(e=null,t=1,n=1,r,a,o,s,c,l=i,u=i,d,f){super(null,o,s,c,l,u,r,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},sc=new U,cc=new U,lc=class e{constructor(e=[],t=[]){this.uuid=ln(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){R(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new U)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new U;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:cc;sc.multiplyMatrices(i,t[r]),sc.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new oc(t,e,e,T,g);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(R(`Skeleton: No bone found with UUID:`,r),i=new ac),this.bones.push(i),this.boneInverses.push(new U().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},uc=class extends ao{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},dc=new U,fc=new U,pc=[],mc=new ua,hc=new U,gc=new K,_c=new fo,vc=class extends K{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new uc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,hc)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ua),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,dc),mc.copy(e.boundingBox).applyMatrix4(dc),this.boundingBox.union(mc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new fo),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,dc),_c.copy(e.boundingSphere).applyMatrix4(dc),this.boundingSphere.union(_c)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(gc.geometry=this.geometry,gc.material=this.material,gc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_c.copy(this.boundingSphere),_c.applyMatrix4(n),e.ray.intersectsSphere(_c)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,dc),fc.multiplyMatrices(n,dc),gc.matrixWorld=fc,gc.raycast(e,pc);for(let e=0,n=pc.length;e<n;e++){let n=pc[e];n.instanceId=i,n.object=this,t.push(n)}pc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new uc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new oc(new Float32Array(r*this.count),r,this.count,O,g));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},yc=new fo,bc=new V(.5,.5),xc=new H,Sc=class{constructor(e=new wo,t=new wo,n=new wo,r=new wo,i=new wo,a=new wo){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=yt,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),yc.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),yc.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(yc)}intersectsSprite(e){return yc.center.set(0,0,0),yc.radius=.7071067811865476+bc.distanceTo(e.center),yc.applyMatrix4(e.matrixWorld),this.intersectsSphere(yc)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(xc.x=r.normal.x>0?e.max.x:e.min.x,xc.y=r.normal.y>0?e.max.y:e.min.y,xc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(xc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Cc=new U,wc=class e{constructor(){this.coordinateSystem=yt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];Cc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new Sc),n[e].setFromProjectionMatrix(Cc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Sc),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},Tc=class extends Eo{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new W(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ec=new H,el=new H,tl=new U,nl=new ss,rl=new fo,il=new H,al=new H,ol=class extends fi{constructor(e=new bo,t=new Tc){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)Ec.fromBufferAttribute(t,e-1),el.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=Ec.distanceTo(el);e.setAttribute(`lineDistance`,new G(n,1))}else R(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),rl.copy(n.boundingSphere),rl.applyMatrix4(r),rl.radius+=i,e.ray.intersectsSphere(rl)===!1)return;tl.copy(r).invert(),nl.copy(e.ray).applyMatrix4(tl);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=sl(this,e,nl,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=sl(this,e,nl,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=sl(this,e,nl,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=sl(this,e,nl,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function sl(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(Ec.fromBufferAttribute(s,i),el.fromBufferAttribute(s,a),n.distanceSqToSegment(Ec,el,il,al)>r)return;il.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(il);if(!(c<t.near||c>t.far))return{distance:c,point:al.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var cl=new H,ll=new H,ul=class extends ol{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)cl.fromBufferAttribute(t,e),ll.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+cl.distanceTo(ll);e.setAttribute(`lineDistance`,new G(n,1))}else R(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},dl=class extends sr{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},fl=class extends sr{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},pl=class extends sr{constructor(e,t,n=h,r,a,o,s=i,c=i,l,u=E,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new rr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ml=class extends pl{constructor(e,t=h,n=301,r,a,o=i,s=i,c,l=E){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},hl=class extends sr{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},q=class e extends bo{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new G(c,3)),this.setAttribute(`normal`,new G(l,3)),this.setAttribute(`uv`,new G(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new H;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},gl=class e extends bo{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new H,g=new H;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=.5/r:_===p&&(C=-.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new G(o,3)),this.setAttribute(`normal`,new G(s,3)),this.setAttribute(`uv`,new G(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},_l=class e extends bo{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new H,l=new V;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new G(a,3)),this.setAttribute(`normal`,new G(o,3)),this.setAttribute(`uv`,new G(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},vl=class e extends bo{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new H,_=new H,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new G(u,3)),this.setAttribute(`normal`,new G(d,3)),this.setAttribute(`uv`,new G(f,2));function _(n){let i=p,a=new V,m=new H,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},yl=class e extends vl{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},bl=class e extends bo{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new H,r=new H,i=new H;for(let a=0;a<t.length;a+=3)l(t[a+0],n),l(t[a+1],r),l(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new H;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new H;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=f(e)/2/Math.PI+.5,r=p(e)/Math.PI+.5;a.push(n,1-r)}u(),s()}(),this.setAttribute(`position`,new G(i,3)),this.setAttribute(`normal`,new G(i.slice(),3)),this.setAttribute(`uv`,new G(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(c(a[e][n+1]),c(a[e+1][n]),c(a[e][n])):(c(a[e][n+1]),c(a[e+1][n+1]),c(a[e+1][n]))}}function s(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function c(e){i.push(e.x,e.y,e.z)}function l(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function u(){let e=new H,t=new H,n=new H,r=new H,o=new V,s=new V,c=new V;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=f(r);d(o,u+0,e,p),d(s,u+2,t,p),d(c,u+4,n,p)}}function d(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function f(e){return Math.atan2(e.z,-e.x)}function p(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},xl=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){R(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new V:new H);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new H,r=[],i=[],a=[],o=new H,s=new U;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new H)}i[0]=new H,a[0]=new H;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(B(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(B(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Sl=class extends xl{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new V){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Cl=class extends Sl{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function wl(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var Tl=new H,El=new H,eu=new wl,tu=new wl,nu=new wl,ru=class extends xl{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new H){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o,c,l;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1),this.closed||o>0?c=r[(o-1)%i]:(El.subVectors(r[0],r[1]).add(r[0]),c=El);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(Tl.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=Tl),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),eu.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),tu.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),nu.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(eu.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),tu.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),nu.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(eu.calc(s),tu.calc(s),nu.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new H().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function iu(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function au(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+function(e,t){return 2*(1-e)*e*t}(e,n)+function(e,t){return e*e*t}(e,r)}function ou(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+function(e,t){return 3*(1-e)*e*e*t}(e,r)+function(e,t){return e*e*e*t}(e,i)}var su=class extends xl{constructor(e=new V,t=new V,n=new V,r=new V){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new V){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(ou(e,r.x,i.x,a.x,o.x),ou(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},cu=class extends xl{constructor(e=new H,t=new H,n=new H,r=new H){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new H){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(ou(e,r.x,i.x,a.x,o.x),ou(e,r.y,i.y,a.y,o.y),ou(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},lu=class extends xl{constructor(e=new V,t=new V){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new V){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},uu=class extends xl{constructor(e=new H,t=new H){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new H){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},du=class extends xl{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(au(e,r.x,i.x,a.x),au(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fu=class extends xl{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(au(e,r.x,i.x,a.x),au(e,r.y,i.y,a.y),au(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},pu=class extends xl{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new V){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(iu(o,s.x,c.x,l.x,u.x),iu(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new V().fromArray(n))}return this}},mu=Object.freeze({__proto__:null,ArcCurve:Cl,CatmullRomCurve3:ru,CubicBezierCurve:su,CubicBezierCurve3:cu,EllipseCurve:Sl,LineCurve:lu,LineCurve3:uu,QuadraticBezierCurve:du,QuadraticBezierCurve3:fu,SplineCurve:pu}),hu=class extends xl{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new mu[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new mu[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},gu=class extends hu{constructor(e){super(),this.type=`Path`,this.currentPoint=new V,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new lu(this.currentPoint.clone(),new V(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new du(this.currentPoint.clone(),new V(e,t),new V(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new su(this.currentPoint.clone(),new V(e,t),new V(n,r),new V(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new pu([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new Sl(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},_u=class extends gu{constructor(e){super(e),this.uuid=ln(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new gu().fromJSON(n))}return this}};function vu(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=yu(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=Eu(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return xu(a,o,n,s,c,l,0),o}function yu(e,t,n,r,i){let a;if(i===Cd(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=bd(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=bd(i/r|0,e[i],e[i+1],a);return a&&fd(a,a.next)&&(xd(a),a=a.next),a}function bu(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(fd(n,n.next)||dd(n.prev,n,n.next)===0)){if(xd(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function xu(e,t,n,r,i,a,o){if(!e)return;!o&&a&&id(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?Cu(e,r,i,a):Su(e))t.push(c.i,e.i,l.i),xd(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=wu(bu(e),t),xu(e,t,n,r,i,a,2)):o===2&&Tu(e,t,n,r,i,a):xu(bu(e),t,n,r,i,a,1);break}}}function Su(e){let t=e.prev,n=e,r=e.next;if(dd(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&ld(i,s,a,c,o,l,m.x,m.y)&&dd(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Cu(e,t,n,r){let i=e.prev,a=e,o=e.next;if(dd(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=od(p,m,t,n,r),v=od(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&ld(s,u,c,d,l,f,y.x,y.y)&&dd(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&ld(s,u,c,d,l,f,b.x,b.y)&&dd(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&ld(s,u,c,d,l,f,y.x,y.y)&&dd(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&ld(s,u,c,d,l,f,b.x,b.y)&&dd(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function wu(e,t){let n=e;do{let r=n.prev,i=n.next.next;!fd(r,i)&&pd(r,n,n.next,i)&&_d(r,i)&&_d(i,r)&&(t.push(r.i,n.i,i.i),xd(n),xd(n.next),n=e=i),n=n.next}while(n!==e);return bu(n)}function Tu(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&ud(o,e)){let s=yd(o,e);o=bu(o,o.next),s=bu(s,s.next),xu(o,t,n,r,i,a,0),xu(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function Eu(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=yu(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(sd(o))}i.sort(ed);for(let e=0;e<i.length;e++)n=td(i[e],n);return n}function ed(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function td(e,t){let n=nd(e,t);if(!n)return t;let r=yd(n,e);return bu(r,r.next),bu(n,n.next)}function nd(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(fd(e,n))return n;do{if(fd(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&cd(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);_d(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&rd(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function rd(e,t){return dd(e.prev,e,t.prev)<0&&dd(t.next,e,e.next)<0}function id(e,t,n,r){let i=e;do i.z===0&&(i.z=od(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,ad(i)}function ad(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function od(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function sd(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function cd(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function ld(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&cd(e,t,n,r,i,a,o,s)}function ud(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!gd(e,t)&&(_d(e,t)&&_d(t,e)&&vd(e,t)&&(dd(e.prev,e,t.prev)||dd(e,t.prev,t))||fd(e,t)&&dd(e.prev,e,e.next)>0&&dd(t.prev,t,t.next)>0)}function dd(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function fd(e,t){return e.x===t.x&&e.y===t.y}function pd(e,t,n,r){let i=hd(dd(e,t,n)),a=hd(dd(e,t,r)),o=hd(dd(n,r,e)),s=hd(dd(n,r,t));return!!(i!==a&&o!==s||i===0&&md(e,n,t)||a===0&&md(e,r,t)||o===0&&md(n,e,r)||s===0&&md(n,t,r))}function md(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function hd(e){return e>0?1:e<0?-1:0}function gd(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&pd(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function _d(e,t){return dd(e.prev,e,e.next)<0?dd(e,t,e.next)>=0&&dd(e,e.prev,t)>=0:dd(e,t,e.prev)<0||dd(e,e.next,t)<0}function vd(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function yd(e,t){let n=Sd(e.i,e.x,e.y),r=Sd(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function bd(e,t,n,r){let i=Sd(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function xd(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function Sd(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Cd(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var wd=class{static triangulate(e,t,n=2){return vu(e,t,n)}},Td=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];Ed(e),ef(n,e);let a=e.length;t.forEach(Ed);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,ef(n,t[e]);let o=wd.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function Ed(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function ef(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var tf=class e extends bo{constructor(e=new _u([new V(.5,.5),new V(-.5,.5),new V(-.5,-.5),new V(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new G(r,3)),this.setAttribute(`uv`,new G(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?nf:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new H,b=new H,x=new H}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;if(!Td.isClockWise(C)){C=C.reverse();for(let e=0,t=w.length;e<t;e++){let t=w[e];Td.isClockWise(t)&&(w[e]=t.reverse())}}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||z(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new V(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new V(r/a,i/a)}let j=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(D[e],D[n],D[r]);let M=[],N,P=j.concat();for(let e=0,t=E;e<t;e++){let t=w[e];N=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),N[e]=A(t[e],t[r],t[i]);M.push(N),P=P.concat(N)}let ee;if(p===0)ee=Td.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],j[t],a);re(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];N=M[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],N[e],a);re(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}ee=Td.triangulateShape(e,t)}let F=ee.length,te=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],P[e],te):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),re(x.x,x.y,x.z)):re(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],P[t],te):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),re(x.x,x.y,x.z)):re(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],j[e],r);re(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];N=M[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],N[e],r);_?re(i.x,i.y+g[s-1].y,g[s-1].x+n):re(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<F;e++){let n=ee[e];ie(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<F;e++){let n=ee[e];ie(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<F;e++){let t=ee[e];ie(t[2],t[1],t[0])}for(let e=0;e<F;e++){let t=ee[e];ie(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;ne(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];ne(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function ne(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);ae(t+r+n,t+i+n,t+i+a,t+r+a)}}}function re(e,t,n){a.push(e),a.push(t),a.push(n)}function ie(e,t,i){oe(e),oe(t),oe(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);se(o[0]),se(o[1]),se(o[2])}function ae(e,t,i,a){oe(e),oe(t),oe(a),oe(t),oe(i),oe(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);se(s[0]),se(s[1]),se(s[3]),se(s[1]),se(s[2]),se(s[3])}function oe(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function se(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return rf(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new mu[i.type]().fromJSON(i)),new e(r,t.options)}},nf={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new V(a,o),new V(s,c),new V(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new V(o,1-c),new V(l,1-d),new V(f,1-m),new V(h,1-_)]:[new V(s,1-c),new V(u,1-d),new V(p,1-m),new V(g,1-_)]}};function rf(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var af=class e extends bl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},of=class e extends bo{constructor(e=[new V(0,-.5),new V(.5,0),new V(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=B(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new H,d=new V,f=new H,p=new H,m=new H,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new G(a,3)),this.setAttribute(`uv`,new G(o,2)),this.setAttribute(`normal`,new G(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},sf=class e extends bo{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new G(p,3)),this.setAttribute(`normal`,new G(m,3)),this.setAttribute(`uv`,new G(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},cf=class e extends bo{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new H,p=new V;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new G(s,3)),this.setAttribute(`normal`,new G(c,3)),this.setAttribute(`uv`,new G(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},lf=class e extends bo{constructor(e=new _u([new V(0,.5),new V(-.5,-.5),new V(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new G(r,3)),this.setAttribute(`normal`,new G(i,3)),this.setAttribute(`uv`,new G(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;Td.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];Td.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=Td.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return uf(this.parameters.shapes,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}};function uf(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}var df=class e extends bo{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new H,d=new H,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new G(p,3)),this.setAttribute(`normal`,new G(m,3)),this.setAttribute(`uv`,new G(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},ff=class e extends bo{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new H,f=new H,p=new H;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new G(c,3)),this.setAttribute(`normal`,new G(l,3)),this.setAttribute(`uv`,new G(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},pf=class e extends bo{constructor(e=new fu(new H(-1,-1,0),new H(-1,1,0),new H(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new H,s=new H,c=new V,l=new H,u=[],d=[],f=[],p=[];(function(){for(let e=0;e<t;e++)m(e);m(i===!1?t:0),function(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}(),h()})(),this.setIndex(p),this.setAttribute(`position`,new G(u,3)),this.setAttribute(`normal`,new G(d,3)),this.setAttribute(`uv`,new G(f,2));function m(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}function h(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new mu[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function mf(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(gf(i))i.isRenderTargetTexture?(R(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(gf(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function hf(e){let t={};for(let n=0;n<e.length;n++){let r=mf(e[n]);for(let e in r)t[e]=r[e]}return t}function gf(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function _f(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function vf(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:wn.workingColorSpace}var yf={clone:mf,merge:hf},bf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Sf=class extends Eo{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bf,this.fragmentShader=xf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=mf(e.uniforms),this.uniformsGroups=_f(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new W().setHex(r.value);break;case`v2`:this.uniforms[n].value=new V().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new H().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new cr().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new bn().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new U().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Cf=class extends Sf{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},wf=class extends Eo{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new W(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new W(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new V(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Tf=class extends Eo{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type=`MeshPhongMaterial`,this.color=new W(0xffffff),this.specular=new W(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new W(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new V(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sr,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ef=class extends Eo{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new W(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new W(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new V(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sr,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ep=class extends Eo{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=dt,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},tp=class extends Eo{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function np(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function rp(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var ip=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},ap=class extends ip{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:lt,endingEnd:lt}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case L:i=e,o=2*t-n;break;case ut:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case L:a=e,s=2*n-t;break;case ut:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},op=class extends ip{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},sp=class extends ip{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},cp=class extends ip{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=dp(n,t,g,y,r);i[p]=lp(x,o,_,b,m)}return i}};function lp(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function up(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function dp(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=lp(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=up(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var fp=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=np(t,this.TimeBufferType),this.values=np(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:np(e.times,Array),values:np(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),rp(e.settings)&&(n.settings={inTangents:np(e.settings.inTangents,Array),outTangents:np(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new sp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new op(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ap(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new cp(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ot:t=this.InterpolantFactoryMethodDiscrete;break;case I:t=this.InterpolantFactoryMethodLinear;break;case st:t=this.InterpolantFactoryMethodSmooth;break;case ct:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return R(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ot;case this.InterpolantFactoryMethodLinear:return I;case this.InterpolantFactoryMethodSmooth:return st;case this.InterpolantFactoryMethodBezier:return ct}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;rp(this.settings)&&(pp(this.settings.inTangents,e),pp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;rp(this.settings)&&(mp(this.settings.inTangents,e),mp(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(z(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(z(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){z(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){z(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&xt(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){z(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===st,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,rp(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function pp(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function mp(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}fp.prototype.ValueTypeName=``,fp.prototype.TimeBufferType=Float32Array,fp.prototype.ValueBufferType=Float32Array,fp.prototype.DefaultInterpolation=I;var hp=class extends fp{constructor(e,t,n){super(e,t,n)}};hp.prototype.ValueTypeName=`bool`,hp.prototype.ValueBufferType=Array,hp.prototype.DefaultInterpolation=ot,hp.prototype.InterpolantFactoryMethodLinear=void 0,hp.prototype.InterpolantFactoryMethodSmooth=void 0;var gp=class extends fp{constructor(e,t,n,r){super(e,t,n,r)}};gp.prototype.ValueTypeName=`color`;var _p=class extends fp{constructor(e,t,n,r){super(e,t,n,r)}};_p.prototype.ValueTypeName=`number`;var vp=class extends ip{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)_n.slerpFlat(i,0,a,c-o,a,c,s);return i}},yp=class extends fp{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new vp(this.times,this.values,this.getValueSize(),e)}};yp.prototype.ValueTypeName=`quaternion`,yp.prototype.InterpolantFactoryMethodSmooth=void 0;var bp=class extends fp{constructor(e,t,n){super(e,t,n)}};bp.prototype.ValueTypeName=`string`,bp.prototype.ValueBufferType=Array,bp.prototype.DefaultInterpolation=ot,bp.prototype.InterpolantFactoryMethodLinear=void 0,bp.prototype.InterpolantFactoryMethodSmooth=void 0;var xp=class extends fp{constructor(e,t,n,r){super(e,t,n,r)}};xp.prototype.ValueTypeName=`vector`;var Sp={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(Cp(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!Cp(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function Cp(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var wp=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},Tp=class{constructor(e){this.manager=e===void 0?wp:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Tp.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var Ep={},em=class extends Error{constructor(e,t){super(e),this.response=t}},tm=class extends Tp{constructor(e){super(e),this.mimeType=``,this.responseType=``,this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=Sp.get(`file:${e}`);if(i!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(i),this.manager.itemEnd(e)},0);return}if(Ep[e]!==void 0){Ep[e].push({onLoad:t,onProgress:n,onError:r});return}Ep[e]=[],Ep[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?`include`:`same-origin`,priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,s=this.responseType;fetch(a).then(t=>{if(t.status===200||t.status===0){if(t.status===0&&R(`FileLoader: HTTP Status 0 received.`),typeof ReadableStream>`u`||t.body===void 0||t.body.getReader===void 0)return t;let n=Ep[e],r=t.body.getReader(),i=t.headers.get(`X-File-Size`)||t.headers.get(`Content-Length`),a=i?parseInt(i):0,o=a!==0,s=0,c=new ReadableStream({start(e){t();function t(){r.read().then(({done:r,value:i})=>{if(r)e.close();else{s+=i.byteLength;let r=new ProgressEvent(`progress`,{lengthComputable:o,loaded:s,total:a});for(let e=0,t=n.length;e<t;e++){let t=n[e];t.onProgress&&t.onProgress(r)}e.enqueue(i),t()}},t=>{e.error(t)})}}});return new Response(c)}throw new em(`fetch for "${t.url}" responded with ${t.status}: ${t.statusText}`,t)}).then(e=>{switch(s){case`arraybuffer`:return e.arrayBuffer();case`blob`:return e.blob();case`document`:return e.text().then(e=>new DOMParser().parseFromString(e,o));case`json`:return e.json();default:if(o===``)return e.text();{let t=/charset="?([^;"\s]*)"?/i.exec(o),n=t&&t[1]?t[1].toLowerCase():void 0,r=new TextDecoder(n);return e.arrayBuffer().then(e=>r.decode(e))}}}).then(t=>{Sp.add(`file:${e}`,t);let n=Ep[e];delete Ep[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onLoad&&r.onLoad(t)}}).catch(t=>{let n=Ep[e];if(n===void 0)throw this.manager.itemError(e),t;delete Ep[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onError&&r.onError(t)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},nm=new WeakMap,rm=class extends Tp{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=Sp.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=nm.get(a);e===void 0&&(e=[],nm.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=St(`img`);function s(){l(),t&&t(this);let n=nm.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}nm.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),Sp.remove(`image:${e}`);let n=nm.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}nm.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Sp.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},im=class extends Tp{constructor(e){super(e)}load(e,t,n,r){let i=this,a=new oc,o=new tm(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setResponseType(`arraybuffer`),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(i.withCredentials),o.load(e,function(e){let n;try{n=i.parse(e)}catch(e){r===void 0?z(e):r(e);return}i._applyTexData(a,n),t&&t(a,n)},n,r),a}createDataTexture(e){let t=new oc;return this._applyTexData(t,this.parse(e)),t}_applyTexData(e,t){t.image===void 0?t.data!==void 0&&(e.image.width=t.width,e.image.height=t.height,e.image.data=t.data):e.image=t.image,e.wrapS=t.wrapS===void 0?n:t.wrapS,e.wrapT=t.wrapT===void 0?n:t.wrapT,e.magFilter=t.magFilter===void 0?s:t.magFilter,e.minFilter=t.minFilter===void 0?s:t.minFilter,e.anisotropy=t.anisotropy===void 0?1:t.anisotropy,t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.mipmaps!==void 0&&(e.mipmaps=t.mipmaps,e.minFilter=l),t.mipmapCount===1&&(e.minFilter=s),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),e.needsUpdate=!0}},am=class extends Tp{constructor(e){super(e)}load(e,t,n,r){let i=new sr,a=new rm(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},om=class extends fi{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new W(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},sm=new U,cm=new H,lm=new H,um=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new V(512,512),this.mapType=u,this.map=null,this.mapPass=null,this.matrix=new U,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Sc,this._frameExtents=new V(1,1),this._viewportCount=1,this._viewports=[new cr(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;cm.setFromMatrixPosition(e.matrixWorld),t.position.copy(cm),lm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(lm),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){sm.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(sm,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(sm)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},dm=new H,fm=new _n,pm=new H,mm=class extends fi{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new U,this.projectionMatrix=new U,this.projectionMatrixInverse=new U,this.coordinateSystem=yt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(dm,fm,pm),pm.x===1&&pm.y===1&&pm.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(dm,fm,pm.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(dm,fm,pm),pm.x===1&&pm.y===1&&pm.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(dm,fm,pm.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},hm=new H,gm=new V,_m=new V,vm=class extends mm{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=cn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(sn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return cn*2*Math.atan(Math.tan(sn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){hm.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(hm.x,hm.y).multiplyScalar(-e/hm.z),hm.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(hm.x,hm.y).multiplyScalar(-e/hm.z)}getViewSize(e,t){return this.getViewBounds(e,gm,_m),t.subVectors(_m,gm)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(sn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ym=class extends mm{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},bm=class extends um{constructor(){super(new ym(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},xm=class extends om{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(fi.DEFAULT_UP),this.updateMatrix(),this.target=new fi,this.shadow=new bm}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Sm=class extends bo{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},Cm=-90,wm=1,Tm=class extends fi{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new vm(Cm,wm,e,t);r.layers=this.layers,this.add(r);let i=new vm(Cm,wm,e,t);i.layers=this.layers,this.add(i);let a=new vm(Cm,wm,e,t);a.layers=this.layers,this.add(a);let o=new vm(Cm,wm,e,t);o.layers=this.layers,this.add(o);let s=new vm(Cm,wm,e,t);s.layers=this.layers,this.add(s);let c=new vm(Cm,wm,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Em=class extends vm{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},eh=RegExp(`[\\[\\]\\.:\\/]`,`g`),th=`[^\\[\\]\\.:\\/]`,nh=`((?:WC+[\\/:])*)`.replace(`WC`,th),rh=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,th),ih=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,th),ah=RegExp(`^`+nh+`([^\\[\\]:\\/]+)?`+rh+ih+`$`),oh=[`material`,`materials`,`bones`,`map`],sh=class{constructor(e,t,n){let r=n||ch.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ch=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(eh,``)}static parseTrackName(e){let t=ah.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);oh.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){R(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){z(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){z(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){z(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){z(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){z(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){z(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){z(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){z(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){z(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){z(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ch.Composite=sh,ch.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},ch.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},ch.prototype.GetterByBindingType=[ch.prototype._getValue_direct,ch.prototype._getValue_array,ch.prototype._getValue_arrayElement,ch.prototype._getValue_toArray],ch.prototype.SetterByBindingTypeAndVersioning=[[ch.prototype._setValue_direct,ch.prototype._setValue_direct_setNeedsUpdate,ch.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ch.prototype._setValue_array,ch.prototype._setValue_array_setNeedsUpdate,ch.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ch.prototype._setValue_arrayElement,ch.prototype._setValue_arrayElement_setNeedsUpdate,ch.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ch.prototype._setValue_fromArray,ch.prototype._setValue_fromArray_setNeedsUpdate,ch.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var lh=new U,uh=class{constructor(e,t,n=0,r=1/0){this.ray=new ss(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Cr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):z(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return lh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(lh),this}intersectObject(e,t=!0,n=[]){return fh(e,this,n,t),n.sort(dh),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)fh(e[r],this,n,t);return n.sort(dh),n}};function dh(e,t){return e.distance-t.distance}function fh(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)fh(r[e],t,n,!0)}}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});function ph(e,t,n,r){let i=mh(r);switch(n){case C:return e*t;case O:case k:return e*t/i.components*i.byteLength;case A:case j:return e*t*2/i.components*i.byteLength;case w:return e*t*3/i.components*i.byteLength;case T:case M:return e*t*4/i.components*i.byteLength;case N:case P:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ee:case F:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ne:case ie:return Math.max(e,16)*Math.max(t,8)/4;case te:case re:return Math.max(e,8)*Math.max(t,8)/2;case ae:case oe:case ce:case le:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case se:case ue:case de:case fe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case pe:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case me:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case he:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ge:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case _e:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ve:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ye:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case be:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case xe:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Se:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Ce:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case we:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Te:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Ee:case et:case tt:return Math.ceil(e/4)*Math.ceil(t/4)*16;case nt:case rt:return Math.ceil(e/4)*Math.ceil(t/4)*8;case it:case at:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function mh(e){switch(e){case u:case d:return{byteLength:1,components:1};case p:case f:case _:return{byteLength:2,components:1};case v:case y:return{byteLength:2,components:4};case h:case m:case g:return{byteLength:4,components:1};case x:case S:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?R(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function hh(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function gh(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var _h={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},J={common:{diffuse:{value:new W(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new bn},alphaMap:{value:null},alphaMapTransform:{value:new bn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new bn}},envmap:{envMap:{value:null},envMapRotation:{value:new bn},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new bn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new bn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new bn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new bn},normalScale:{value:new V(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new bn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new bn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new bn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new bn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new W(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new W(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new bn},alphaTest:{value:0},uvTransform:{value:new bn}},sprite:{diffuse:{value:new W(0xffffff)},opacity:{value:1},center:{value:new V(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new bn},alphaMap:{value:null},alphaMapTransform:{value:new bn},alphaTest:{value:0}}},vh={basic:{uniforms:hf([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.fog]),vertexShader:_h.meshbasic_vert,fragmentShader:_h.meshbasic_frag},lambert:{uniforms:hf([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new W(0)},envMapIntensity:{value:1}}]),vertexShader:_h.meshlambert_vert,fragmentShader:_h.meshlambert_frag},phong:{uniforms:hf([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new W(0)},specular:{value:new W(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:_h.meshphong_vert,fragmentShader:_h.meshphong_frag},standard:{uniforms:hf([J.common,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.roughnessmap,J.metalnessmap,J.fog,J.lights,{emissive:{value:new W(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_h.meshphysical_vert,fragmentShader:_h.meshphysical_frag},toon:{uniforms:hf([J.common,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.gradientmap,J.fog,J.lights,{emissive:{value:new W(0)}}]),vertexShader:_h.meshtoon_vert,fragmentShader:_h.meshtoon_frag},matcap:{uniforms:hf([J.common,J.bumpmap,J.normalmap,J.displacementmap,J.fog,{matcap:{value:null}}]),vertexShader:_h.meshmatcap_vert,fragmentShader:_h.meshmatcap_frag},points:{uniforms:hf([J.points,J.fog]),vertexShader:_h.points_vert,fragmentShader:_h.points_frag},dashed:{uniforms:hf([J.common,J.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_h.linedashed_vert,fragmentShader:_h.linedashed_frag},depth:{uniforms:hf([J.common,J.displacementmap]),vertexShader:_h.depth_vert,fragmentShader:_h.depth_frag},normal:{uniforms:hf([J.common,J.bumpmap,J.normalmap,J.displacementmap,{opacity:{value:1}}]),vertexShader:_h.meshnormal_vert,fragmentShader:_h.meshnormal_frag},sprite:{uniforms:hf([J.sprite,J.fog]),vertexShader:_h.sprite_vert,fragmentShader:_h.sprite_frag},background:{uniforms:{uvTransform:{value:new bn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_h.background_vert,fragmentShader:_h.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new bn}},vertexShader:_h.backgroundCube_vert,fragmentShader:_h.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_h.cube_vert,fragmentShader:_h.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_h.equirect_vert,fragmentShader:_h.equirect_frag},distance:{uniforms:hf([J.common,J.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_h.distance_vert,fragmentShader:_h.distance_frag},shadow:{uniforms:hf([J.lights,J.fog,{color:{value:new W(0)},opacity:{value:1}}]),vertexShader:_h.shadow_vert,fragmentShader:_h.shadow_frag}};vh.physical={uniforms:hf([vh.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new bn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new bn},clearcoatNormalScale:{value:new V(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new bn},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new bn},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new bn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new bn},sheen:{value:0},sheenColor:{value:new W(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new bn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new bn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new bn},transmissionSamplerSize:{value:new V},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new bn},attenuationDistance:{value:0},attenuationColor:{value:new W(0)},specularColor:{value:new W(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new bn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new bn},anisotropyVector:{value:new V},anisotropyMap:{value:null},anisotropyMapTransform:{value:new bn}}]),vertexShader:_h.meshphysical_vert,fragmentShader:_h.meshphysical_frag};var yh={r:0,b:0,g:0},bh=new U,xh=new bn;xh.set(-1,0,0,0,1,0,0,0,1);function Sh(e,t,n,r,i,a){let o=new W(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t,r){t.getRGB(yh,vf(e)),n.buffers.color.setClear(yh.r,yh.g,yh.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,m(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,m(o,s)},render:function(t){let r=!1,i=p(t);i===null?m(o,s):i&&i.isColor&&(m(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new K(new q(1,1,1),new Sf({name:`BackgroundCubeMaterial`,uniforms:mf(vh.backgroundCube.uniforms),vertexShader:vh.backgroundCube.vertexShader,fragmentShader:vh.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(bh.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(xh),l.material.toneMapped=wn.getTransfer(i.colorSpace)!==ht,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new K(new sf(2,2),new Sf({name:`BackgroundMaterial`,uniforms:mf(vh.background.uniforms),vertexShader:vh.background.vertexShader,fragmentShader:vh.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=wn.getTransfer(i.colorSpace)!==ht,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}}}function Ch(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function wh(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function Th(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(R(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&R(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&R(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function Eh(e){let t=this,n=null,r=0,i=!1,a=!1,o=new wo,s=new bn,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var eg=class extends ur{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new dl(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new q(5,5,5),i=new Sf({name:`CubemapFromEquirect`,uniforms:mf(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new K(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=s),new Tm(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},tg=256,ng=3,rg=20,ig=256,ag=16,og=3,sg=new H,cg=new W,lg=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Tm(1,10,null),this._boxMesh=new K(new q(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=sg}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(cg));let h=new Tm(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(tg,fn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?tg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ug(e,!1,!1),n=Math.log2(e)-ng;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ug(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=gg()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=hg()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=fg(),this._integrationMaterial=pg());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/ag);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-og)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(ig*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=mg());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function ug(e,t,n){return new eg(e,{minFilter:l,generateMipmaps:t,type:_,colorSpace:pt,depthBuffer:n})}function dg(e,t,n){return new Sf({name:e,uniforms:t,vertexShader:_h.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function fg(){return dg(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ig}u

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
	`)}function pg(){return dg(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ag}},`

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
	`)}function mg(){return dg(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${rg}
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
	`)}function hg(){return dg(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function gg(){return dg(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function _g(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new eg(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new lg(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new lg(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function vg(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&en(`WebGLRenderer: `+e+` extension not supported.`),t}}}function yg(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?so:oo)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function bg(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function xg(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:z(`WebGLInfo: Unknown draw mode:`,r)}}}}function Sg(e,t,n){let r=new WeakMap,i=new cr;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),_=new dr(h,p,m,u);_.type=g,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new V(p,m)},r.set(o,d);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function Cg(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var wg={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Tg(e,t,n,r,i,a){let o=new ur(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new bo;u.setAttribute(`position`,new G([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new G([0,2,0,0,2,0],2));let d=new Cf({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new K(u,d),p=new ym(-1,1,1,-1,0,1),m=null,h=null,g=!1,v,y=null,x=[],S=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new ur(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}),c=new ur(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new pl(t,n),a===!0&&(l.format=D,l.type=b)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&x.length===0)return!1;if(y=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e,t){e.toneMapping=v,g=!0;let n=o,r=s;for(let i=0;i<x.length;i++){let a=x[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},wn.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=wg[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(y),e.render(f,p),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var Eg=new sr,e_=new pl(1,1),t_=new ml(1),n_=new dr,r_=new fr,i_=new dl,a_=[],o_=[],s_=new Float32Array(16),c_=new Float32Array(9),l_=new Float32Array(4);function u_(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=a_[i];if(a===void 0&&(a=new Float32Array(i),a_[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function d_(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function f_(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function p_(e,t){let n=o_[t];n===void 0&&(n=new Int32Array(t),o_[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function m_(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function h_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(d_(n,t))return;e.uniform2fv(this.addr,t),f_(n,t)}}function g_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(d_(n,t))return;e.uniform3fv(this.addr,t),f_(n,t)}}function __(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(d_(n,t))return;e.uniform4fv(this.addr,t),f_(n,t)}}function v_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(d_(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),f_(n,t)}else{if(d_(n,r))return;l_.set(r),e.uniformMatrix2fv(this.addr,!1,l_),f_(n,r)}}function y_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(d_(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),f_(n,t)}else{if(d_(n,r))return;c_.set(r),e.uniformMatrix3fv(this.addr,!1,c_),f_(n,r)}}function b_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(d_(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),f_(n,t)}else{if(d_(n,r))return;s_.set(r),e.uniformMatrix4fv(this.addr,!1,s_),f_(n,r)}}function x_(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function S_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(d_(n,t))return;e.uniform2iv(this.addr,t),f_(n,t)}}function C_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(d_(n,t))return;e.uniform3iv(this.addr,t),f_(n,t)}}function w_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(d_(n,t))return;e.uniform4iv(this.addr,t),f_(n,t)}}function T_(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function E_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(d_(n,t))return;e.uniform2uiv(this.addr,t),f_(n,t)}}function e1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(d_(n,t))return;e.uniform3uiv(this.addr,t),f_(n,t)}}function t1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(d_(n,t))return;e.uniform4uiv(this.addr,t),f_(n,t)}}function n1(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function r1(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?n1(e_):Eg,n.setTexture2D(t||a,i)}function i1(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||r_,i)}function a1(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?n1(t_):i_,n.setTextureCube(t||a,i)}function o1(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||n_,i)}function s1(e){switch(e){case 5126:return m_;case 35664:return h_;case 35665:return g_;case 35666:return __;case 35674:return v_;case 35675:return y_;case 35676:return b_;case 5124:case 35670:return x_;case 35667:case 35671:return S_;case 35668:case 35672:return C_;case 35669:case 35673:return w_;case 5125:return T_;case 36294:return E_;case 36295:return e1;case 36296:return t1;case 35678:case 36198:case 36298:case 36306:case 35682:return r1;case 35679:case 36299:case 36307:return i1;case 35680:case 36300:case 36308:case 36293:return a1;case 36289:case 36303:case 36311:case 36292:return o1}}function c1(e,t){e.uniform1fv(this.addr,t)}function l1(e,t){let n=u_(t,this.size,2);e.uniform2fv(this.addr,n)}function u1(e,t){let n=u_(t,this.size,3);e.uniform3fv(this.addr,n)}function d1(e,t){let n=u_(t,this.size,4);e.uniform4fv(this.addr,n)}function f1(e,t){let n=u_(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function p1(e,t){let n=u_(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function m1(e,t){let n=u_(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function h1(e,t){e.uniform1iv(this.addr,t)}function g1(e,t){e.uniform2iv(this.addr,t)}function _1(e,t){e.uniform3iv(this.addr,t)}function v1(e,t){e.uniform4iv(this.addr,t)}function y1(e,t){e.uniform1uiv(this.addr,t)}function b1(e,t){e.uniform2uiv(this.addr,t)}function x1(e,t){e.uniform3uiv(this.addr,t)}function S1(e,t){e.uniform4uiv(this.addr,t)}function C1(e,t,n){let r=this.cache,i=t.length,a=p_(n,i),o;d_(r,a)||(e.uniform1iv(this.addr,a),f_(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?n1(e_):Eg;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function w1(e,t,n){let r=this.cache,i=t.length,a=p_(n,i);d_(r,a)||(e.uniform1iv(this.addr,a),f_(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||r_,a[e])}function T1(e,t,n){let r=this.cache,i=t.length,a=p_(n,i),o;d_(r,a)||(e.uniform1iv(this.addr,a),f_(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?n1(t_):i_;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function E1(e,t,n){let r=this.cache,i=t.length,a=p_(n,i);d_(r,a)||(e.uniform1iv(this.addr,a),f_(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||n_,a[e])}function e0(e){switch(e){case 5126:return c1;case 35664:return l1;case 35665:return u1;case 35666:return d1;case 35674:return f1;case 35675:return p1;case 35676:return m1;case 5124:case 35670:return h1;case 35667:case 35671:return g1;case 35668:case 35672:return _1;case 35669:case 35673:return v1;case 5125:return y1;case 36294:return b1;case 36295:return x1;case 36296:return S1;case 35678:case 36198:case 36298:case 36306:case 35682:return C1;case 35679:case 36299:case 36307:return w1;case 35680:case 36300:case 36308:case 36293:return T1;case 36289:case 36303:case 36311:case 36292:return E1}}var t0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=s1(t.type)}},n0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=e0(t.type)}},r0=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},i0=/(\w+)(\])?(\[|\.)?/g;function a0(e,t){e.seq.push(t),e.map[t.id]=t}function o0(e,t,n){let r=e.name,i=r.length;for(i0.lastIndex=0;;){let a=i0.exec(r),o=i0.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){a0(n,l===void 0?new t0(s,e,t):new n0(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new r0(s),a0(n,e)),n=e}}}var s0=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);o0(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function c0(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var l0=37297,u0=0;function d0(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var f0=new bn;function p0(e){wn._getMatrix(f0,wn.workingColorSpace,e);let t=`mat3( ${f0.elements.map(e=>e.toFixed(4))} )`;switch(wn.getTransfer(e)){case mt:return[t,`LinearTransferOETF`];case ht:return[t,`sRGBTransferOETF`];default:return R(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function m0(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+d0(e.getShaderSource(t),r)}return i}var h0={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},g0=new H;function _0(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function v0(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function y0(e){return e!==``}function b0(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function x0(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var S0=/^[ \t]*#include +<([\w\d./]+)>/gm;function C0(e){return e.replace(S0,w0)}function w0(e,t){let n=_h[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return C0(n)}var T0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function E0(e){return e.replace(T0,ev)}function ev(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function tv(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var nv={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},rv={302:`ENVMAP_MODE_REFRACTION`},iv={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function av(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return nv[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:rv[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:iv[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(y0).join(`
`),p=_0(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(y0).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(y0).join(`
`)).length>0&&(g+=`
`)):(h=[tv(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(y0).join(`
`),g=[tv(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:_h.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=h0[t];return n===void 0?(R(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,_h.colorspace_pars_fragment,function(e,t){let n=p0(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(wn.getLuminanceCoefficients(g0),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${g0.x.toFixed(4)}, ${g0.y.toFixed(4)}, ${g0.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(y0).join(`
`)),o=C0(o),o=b0(o,n),o=x0(o,n),s=C0(s),s=b0(s,n),s=x0(s,n),o=E0(o),s=E0(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=c0(i,i.VERTEX_SHADER,v),x=c0(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=m0(i,b,`vertex`),n=m0(i,x,`fragment`);z(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):R(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new s0(i,m),w=v0(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,l0)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=u0++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var ov=0,sv=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new cv(e),t.set(e,n)),n}},cv=class{constructor(e){this.id=ov++,this.code=e,this.usedTimes=0}};function lv(e,t,n,r,i,a){let o=new Cr,s=new sv,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&R(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=vh[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,P=m.isBatchedMesh===!0,ee=!!i.map,F=!!i.matcap,te=!!x,ne=te&&x.isPMREMTexture===!0,re=!!i.aoMap,ie=!!i.lightMap,ae=!!i.bumpMap&&i.wireframe===!1,oe=!!i.normalMap,se=!!i.displacementMap,ce=!!i.emissiveMap,le=!!i.metalnessMap,ue=!!i.roughnessMap,de=i.anisotropy>0,fe=i.clearcoat>0,pe=i.diffuseRoughness>0,me=i.dispersion>0,he=i.retroreflectivity>0,ge=i.iridescence>0,_e=i.sheen>0,ve=i.transmission>0,ye=de&&!!i.anisotropyMap,be=fe&&!!i.clearcoatMap,xe=fe&&!!i.clearcoatNormalMap,Se=fe&&!!i.clearcoatRoughnessMap,Ce=pe&&!!i.diffuseRoughnessMap,we=ge&&!!i.iridescenceMap,Te=ge&&!!i.iridescenceThicknessMap,Ee=_e&&!!i.sheenColorMap,et=_e&&!!i.sheenRoughnessMap,tt=!!i.specularMap,nt=!!i.specularColorMap,rt=!!i.specularIntensityMap,it=ve&&!!i.transmissionMap,at=ve&&!!i.thicknessMap,ot=!!i.gradientMap,I=!!i.alphaMap,st=i.alphaTest>0,ct=!!i.alphaHash,lt=!!i.extensions,L=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(L=e.toneMapping);let ut=ne?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,dt={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:P,batchingColor:P&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:wn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ee,matcap:F,envMap:te,envMapMode:te&&x.mapping,envMapPMREM:ne,envMapMaxLod:ne?ut.length-1:null,envMapSize:ne?ut[0].width:null,aoMap:re,lightMap:ie,bumpMap:ae,normalMap:oe,displacementMap:se,emissiveMap:ce,normalMapObjectSpace:oe&&i.normalMapType===1,normalMapTangentSpace:oe&&i.normalMapType===0,packedNormalMap:oe&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:le,roughnessMap:ue,anisotropy:de,anisotropyMap:ye,clearcoat:fe,clearcoatMap:be,clearcoatNormalMap:xe,clearcoatRoughnessMap:Se,diffuseRoughness:pe,diffuseRoughnessMap:Ce,dispersion:me,retroreflection:he,iridescence:ge,iridescenceMap:we,iridescenceThicknessMap:Te,sheen:_e,sheenColorMap:Ee,sheenRoughnessMap:et,specularMap:tt,specularColorMap:nt,specularIntensityMap:rt,transmission:ve,transmissionMap:it,thicknessMap:at,gradientMap:ot,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:I,alphaTest:st,alphaHash:ct,combine:i.combine,mapUv:ee&&p(i.map.channel),aoMapUv:re&&p(i.aoMap.channel),lightMapUv:ie&&p(i.lightMap.channel),bumpMapUv:ae&&p(i.bumpMap.channel),normalMapUv:oe&&p(i.normalMap.channel),displacementMapUv:se&&p(i.displacementMap.channel),emissiveMapUv:ce&&p(i.emissiveMap.channel),metalnessMapUv:le&&p(i.metalnessMap.channel),roughnessMapUv:ue&&p(i.roughnessMap.channel),anisotropyMapUv:ye&&p(i.anisotropyMap.channel),clearcoatMapUv:be&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:xe&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ce&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:we&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:et&&p(i.sheenRoughnessMap.channel),specularMapUv:tt&&p(i.specularMap.channel),specularColorMapUv:nt&&p(i.specularColorMap.channel),specularIntensityMapUv:rt&&p(i.specularIntensityMap.channel),transmissionMapUv:it&&p(i.transmissionMap.channel),thicknessMapUv:at&&p(i.thicknessMap.channel),alphaMapUv:I&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(oe||de),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ee||I),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&oe===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:L,decodeVideoTexture:ee&&i.map.isVideoTexture===!0&&wn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ce&&i.emissiveMap.isVideoTexture===!0&&wn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:lt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(lt&&i.extensions.multiDraw===!0||P)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return dt.vertexUv1s=c.has(1),dt.vertexUv2s=c.has(2),dt.vertexUv3s=c.has(3),c.clear(),dt},getProgramCacheKey:function(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(m(n,t),h(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=vh[t];n=yf.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new av(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function uv(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function dv(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function fv(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function pv(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||dv),r.length>1&&r.sort(t||fv),i.length>1&&i.sort(t||fv)}}}function mv(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new pv,e.set(t,[i])):n>=r.length?(i=new pv,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function hv(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new H,color:new W};break;case`SpotLight`:n={position:new H,direction:new H,color:new W,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new H,color:new W,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new H,skyColor:new W,groundColor:new W};break;case`RectAreaLight`:n={color:new W,position:new H,halfWidth:new H,halfHeight:new H}}return e[t.id]=n,n}}}function gv(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var _v=0;function vv(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function yv(e){let t=new hv,n=gv(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new H);let i=new H,a=new U,o=new U;return{setup:function(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(vv);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=J.LTC_FLOAT_1,r.rectAreaLTC2=J.LTC_FLOAT_2):(r.rectAreaLTC1=J.LTC_HALF_1,r.rectAreaLTC2=J.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=_v++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function bv(e){let t=new yv(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function xv(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new bv(e),t.set(n,[a])):r>=i.length?(a=new bv(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var Sv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Cv=`uniform sampler2D shadow_pass;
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
}`,wv=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],Tv=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],Ev=new U,ey=new H,ty=new H;function ny(e,t,n){let r=new Sc,a=new V,o=new V,c=new cr,l=new ep,u=new tp,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},m=new Sf({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new V},radius:{value:4}},vertexShader:Sv,fragmentShader:Cv}),v=m.clone();v.defines.HORIZONTAL_PASS=1;let y=new bo;y.setAttribute(`position`,new ao(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new K(y,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(R(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){R(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),o.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(o.x=Math.floor(f/y.x),a.x=o.x*y.x,p.mapSize.x=o.x),a.y>f&&(o.y=Math.floor(f/y.y),a.y=o.y*y.y,p.mapSize.y=o.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){R(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new ur(a.x,a.y,{format:A,type:_,minFilter:s,magFilter:s,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new pl(a.x,a.y,g),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=E,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i}else d.isPointLight?(p.map=new eg(a.x),p.map.depthTexture=new ml(a.x,h)):(p.map=new ur(a.x,a.y),p.map.depthTexture=new pl(a.x,a.y,h)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=E,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=s,p.map.depthTexture.magFilter=s):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let i=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),ey.setFromMatrixPosition(d.matrixWorld),e.position.copy(ey),ty.copy(e.position),ty.add(wv[t]),e.up.copy(Tv[t]),e.lookAt(ty),e.updateMatrixWorld(),n.makeTranslation(-ey.x,-ey.y,-ey.z),Ev.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(Ev,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(o.x*n.x,o.y*n.y,o.x*n.z,o.y*n.w),m.viewport(c)}r=p.getFrustum(t),T(n,l,i,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new ur(a.x,a.y,{format:A,type:_}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,m,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],i,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function ry(e,t){let n=new function(){let t=!1,n=new cr,r=null,i=new cr(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ae(e.DEPTH_TEST):oe(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=nn[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ae(e.STENCIL_TEST):oe(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new W(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,P={},ee=e.getParameter(e.SCISSOR_BOX),F=e.getParameter(e.VIEWPORT),te=new cr().fromArray(ee),ne=new cr().fromArray(F);function re(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ie={};ie[e.TEXTURE_2D]=re(e.TEXTURE_2D,e.TEXTURE_2D,1),ie[e.TEXTURE_CUBE_MAP]=re(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ie[e.TEXTURE_2D_ARRAY]=re(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ie[e.TEXTURE_3D]=re(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ae(e.DEPTH_TEST),r.setFunc(3),ue(!1),de(1),ae(e.CULL_FACE),le(0);function ae(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function oe(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let se={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};se[103]=e.MIN,se[104]=e.MAX;let ce={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function le(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(oe(e.BLEND),p=!1);else if(p===!1&&(ae(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:z(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:z(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:z(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:z(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(se[n],se[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ce[r],ce[i],ce[o],ce[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function ue(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function de(t){t===0?oe(e.CULL_FACE):(ae(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function fe(t,n,i){t?(ae(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):oe(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ae,disable:oe,bindFramebuffer:function(t,n){return l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,t===e.DRAW_FRAMEBUFFER&&(l[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(l[e.DRAW_FRAMEBUFFER]=n),!0)},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:le,setMaterial:function(t,a){t.side===2?oe(e.CULL_FACE):ae(e.CULL_FACE);let o=t.side===1;a&&(o=!o),ue(o),t.blending===1&&t.transparent===!1?le(0):le(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),fe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ae(e.SAMPLE_ALPHA_TO_COVERAGE):oe(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ue,setCullFace:de,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:fe,setScissorTest:function(t){t?ae(e.SCISSOR_TEST):oe(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=P[r];i===void 0&&(i={type:void 0,texture:void 0},P[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||ie[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=P[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},scissor:function(t){te.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),te.copy(t))},viewport:function(t){ne.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ne.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,P={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new W(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,te.set(0,0,e.canvas.width,e.canvas.height),ne.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function iy(e,u,d,f,p,m,h){let g=u.has(`WEBGL_multisampled_render_to_texture`)?u.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new V,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function E(e,t){return T?new OffscreenCanvas(e,t):St(`canvas`)}function O(e,t,n){let r=1,i=nt(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=E(n,a));let o=t?E(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),R(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&R(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function k(e){return e.generateMipmaps}function A(t){e.generateMipmap(t)}function j(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function M(t,n,r,i,a,o=!1){if(t!==null){if(e[t]!==void 0)return e[t];R(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+t+`'`)}let s;i&&((s=u.get(`EXT_texture_norm16`))||R(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let c=n;if(n===e.RED&&(r===e.FLOAT&&(c=e.R32F),r===e.HALF_FLOAT&&(c=e.R16F),r===e.UNSIGNED_BYTE&&(c=e.R8),r===e.UNSIGNED_SHORT&&s&&(c=s.R16_EXT),r===e.SHORT&&s&&(c=s.R16_SNORM_EXT)),n===e.RED_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.R8UI),r===e.UNSIGNED_SHORT&&(c=e.R16UI),r===e.UNSIGNED_INT&&(c=e.R32UI),r===e.BYTE&&(c=e.R8I),r===e.SHORT&&(c=e.R16I),r===e.INT&&(c=e.R32I)),n===e.RG&&(r===e.FLOAT&&(c=e.RG32F),r===e.HALF_FLOAT&&(c=e.RG16F),r===e.UNSIGNED_BYTE&&(c=e.RG8),r===e.UNSIGNED_SHORT&&s&&(c=s.RG16_EXT),r===e.SHORT&&s&&(c=s.RG16_SNORM_EXT)),n===e.RG_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.RG8UI),r===e.UNSIGNED_SHORT&&(c=e.RG16UI),r===e.UNSIGNED_INT&&(c=e.RG32UI),r===e.BYTE&&(c=e.RG8I),r===e.SHORT&&(c=e.RG16I),r===e.INT&&(c=e.RG32I)),n===e.RGB_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.RGB8UI),r===e.UNSIGNED_SHORT&&(c=e.RGB16UI),r===e.UNSIGNED_INT&&(c=e.RGB32UI),r===e.BYTE&&(c=e.RGB8I),r===e.SHORT&&(c=e.RGB16I),r===e.INT&&(c=e.RGB32I)),n===e.RGBA_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.RGBA8UI),r===e.UNSIGNED_SHORT&&(c=e.RGBA16UI),r===e.UNSIGNED_INT&&(c=e.RGBA32UI),r===e.BYTE&&(c=e.RGBA8I),r===e.SHORT&&(c=e.RGBA16I),r===e.INT&&(c=e.RGBA32I)),n===e.RGB&&(r===e.UNSIGNED_SHORT&&s&&(c=s.RGB16_EXT),r===e.SHORT&&s&&(c=s.RGB16_SNORM_EXT),r===e.UNSIGNED_INT_5_9_9_9_REV&&(c=e.RGB9_E5),r===e.UNSIGNED_INT_10F_11F_11F_REV&&(c=e.R11F_G11F_B10F)),n===e.RGBA){let t=o?mt:wn.getTransfer(a);r===e.FLOAT&&(c=e.RGBA32F),r===e.HALF_FLOAT&&(c=e.RGBA16F),r===e.UNSIGNED_BYTE&&(c=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),r===e.UNSIGNED_SHORT&&s&&(c=s.RGBA16_EXT),r===e.SHORT&&s&&(c=s.RGBA16_SNORM_EXT),r===e.UNSIGNED_SHORT_4_4_4_4&&(c=e.RGBA4),r===e.UNSIGNED_SHORT_5_5_5_1&&(c=e.RGB5_A1)}return(c===e.R16F||c===e.R32F||c===e.RG16F||c===e.RG32F||c===e.RGBA16F||c===e.RGBA32F)&&u.get(`EXT_color_buffer_float`),c}function N(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,R(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function P(e,t){return k(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function ee(e){let t=new WeakRef(e);f.get(e).__ref=t,C.add(t),w.register(e,t,t)}function F(e){let t=f.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function te(e){re(e.target)}function ne(e){ie(e.target)}function re(e){e.removeEventListener(`dispose`,te),F(e),ae(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function ie(e){e.removeEventListener(`dispose`,ne),F(e),se(e)}function ae(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=S.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&oe(e),Object.keys(r).length===0&&S.delete(n)}f.remove(e)}function oe(t){let n=f.get(t);e.deleteTexture(n.__webglTexture);let r=t.source,i=S.get(r);delete i[n.__cacheKey],h.memory.textures--}function se(t){let n=f.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let r=t.depthTexture;if(r&&r.renderTarget===t&&re(r),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let i=t.textures;for(let t=0,n=i.length;t<n;t++){let n=f.get(i[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),h.memory.textures--),f.remove(i[t])}f.remove(t)}let ce=0;function le(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ue(t,n){let r=f.get(t);if(t.isVideoTexture&&function(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&r.__version!==t.version){let e=t.image;if(e===null)R(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)R(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ye(r,t,n);return}}else t.isExternalTexture&&(r.__webglTexture=t.sourceTexture?t.sourceTexture:null);d.bindTexture(e.TEXTURE_2D,r.__webglTexture,e.TEXTURE0+n)}function de(t,n){let r=f.get(t);t.version>0&&r.__version!==t.version?be(r,t,n):d.bindTexture(e.TEXTURE_CUBE_MAP,r.__webglTexture,e.TEXTURE0+n)}let fe={[t]:e.REPEAT,[n]:e.CLAMP_TO_EDGE,[r]:e.MIRRORED_REPEAT},pe={[i]:e.NEAREST,[a]:e.NEAREST_MIPMAP_NEAREST,[o]:e.NEAREST_MIPMAP_LINEAR,[s]:e.LINEAR,[c]:e.LINEAR_MIPMAP_NEAREST,[l]:e.LINEAR_MIPMAP_LINEAR},me={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function he(t,n){if(n.type===1015&&u.has(`OES_texture_float_linear`)===!1&&(n.magFilter===1006||n.magFilter===1007||n.magFilter===1005||n.magFilter===1008||n.minFilter===1006||n.minFilter===1007||n.minFilter===1005||n.minFilter===1008)&&R(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(t,e.TEXTURE_WRAP_S,fe[n.wrapS]),e.texParameteri(t,e.TEXTURE_WRAP_T,fe[n.wrapT]),(t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY)&&e.texParameteri(t,e.TEXTURE_WRAP_R,fe[n.wrapR]),e.texParameteri(t,e.TEXTURE_MAG_FILTER,pe[n.magFilter]),e.texParameteri(t,e.TEXTURE_MIN_FILTER,pe[n.minFilter]),n.compareFunction&&(e.texParameteri(t,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(t,e.TEXTURE_COMPARE_FUNC,me[n.compareFunction])),u.has(`EXT_texture_filter_anisotropic`)===!0){if(n.magFilter===1003||n.minFilter!==1005&&n.minFilter!==1008||n.type===1015&&u.has(`OES_texture_float_linear`)===!1)return;if(n.anisotropy>1||f.get(n).__currentAnisotropy){let r=u.get(`EXT_texture_filter_anisotropic`);e.texParameterf(t,r.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(n.anisotropy,p.getMaxAnisotropy())),f.get(n).__currentAnisotropy=n.anisotropy}}}function ge(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,te),ee(n));let i=n.source,a=S.get(i);a===void 0&&(a={},S.set(i,a));let o=le(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},h.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&oe(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function _e(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ve(t,n,r,i){let a=t.updateRanges;if(a.length===0)d.texSubImage2D(e.TEXTURE_2D,0,0,0,n.width,n.height,r,i,n.data);else{a.sort((e,t)=>e.start-t.start);let o=0;for(let e=1;e<a.length;e++){let t=a[o],r=a[e],i=t.start+t.count,s=_e(r.start,n.width,4),c=_e(t.start,n.width,4);r.start<=i+1&&s===c&&_e(r.start+r.count-1,n.width,4)===s?t.count=Math.max(t.count,r.start+r.count-t.start):(++o,a[o]=r)}a.length=o+1;let s=d.getParameter(e.UNPACK_ROW_LENGTH),c=d.getParameter(e.UNPACK_SKIP_PIXELS),l=d.getParameter(e.UNPACK_SKIP_ROWS);d.pixelStorei(e.UNPACK_ROW_LENGTH,n.width);for(let t=0,o=a.length;t<o;t++){let o=a[t],s=Math.floor(o.start/4),c=Math.ceil(o.count/4),l=s%n.width,u=Math.floor(s/n.width),f=c;d.pixelStorei(e.UNPACK_SKIP_PIXELS,l),d.pixelStorei(e.UNPACK_SKIP_ROWS,u),d.texSubImage2D(e.TEXTURE_2D,0,l,u,f,1,r,i,n.data)}t.clearUpdateRanges(),d.pixelStorei(e.UNPACK_ROW_LENGTH,s),d.pixelStorei(e.UNPACK_SKIP_PIXELS,c),d.pixelStorei(e.UNPACK_SKIP_ROWS,l)}}function ye(t,n,r){let i=e.TEXTURE_2D;(n.isDataArrayTexture||n.isCompressedArrayTexture)&&(i=e.TEXTURE_2D_ARRAY),n.isData3DTexture&&(i=e.TEXTURE_3D);let a=ge(t,n),o=n.source;d.bindTexture(i,t.__webglTexture,e.TEXTURE0+r);let s=f.get(o);if(o.version!==s.__version||a===!0){if(d.activeTexture(e.TEXTURE0+r),!(typeof ImageBitmap<`u`&&n.image instanceof ImageBitmap)){let t=wn.getPrimaries(wn.workingColorSpace),r=n.colorSpace===``?null:wn.getPrimaries(n.colorSpace),i=n.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;d.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),d.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),d.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}d.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment);let t=O(n.image,!1,p.maxTextureSize);t=tt(n,t);let c=m.convert(n.format,n.colorSpace),l=m.convert(n.type),u=M(n.internalFormat,c,l,n.normalized,n.colorSpace,n.isVideoTexture);he(i,n);let f,h=n.mipmaps,g=n.isVideoTexture!==!0,_=s.__version===void 0||a===!0,v=o.dataReady,y=P(n,t);if(n.isDepthTexture)u=N(n.format===D,n.type),_&&(g?d.texStorage2D(e.TEXTURE_2D,1,u,t.width,t.height):d.texImage2D(e.TEXTURE_2D,0,u,t.width,t.height,0,c,l,null));else if(n.isDataTexture){if(h.length>0){g&&_&&d.texStorage2D(e.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let t=0,n=h.length;t<n;t++)f=h[t],g?v&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,f.width,f.height,c,l,f.data):d.texImage2D(e.TEXTURE_2D,t,u,f.width,f.height,0,c,l,f.data);n.generateMipmaps=!1}else g?(_&&d.texStorage2D(e.TEXTURE_2D,y,u,t.width,t.height),v&&ve(n,t,c,l)):d.texImage2D(e.TEXTURE_2D,0,u,t.width,t.height,0,c,l,t.data)}else if(n.isCompressedTexture){if(n.isCompressedArrayTexture){g&&_&&d.texStorage3D(e.TEXTURE_2D_ARRAY,y,u,h[0].width,h[0].height,t.depth);for(let r=0,i=h.length;r<i;r++)if(f=h[r],n.format!==1023){if(c!==null){if(g){if(v){if(n.layerUpdates.size>0){let t=ph(f.width,f.height,n.format,n.type);for(let i of n.layerUpdates){let n=f.data.subarray(i*t/f.data.BYTES_PER_ELEMENT,(i+1)*t/f.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,r,0,0,i,f.width,f.height,1,c,n)}}else d.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,r,0,0,0,f.width,f.height,t.depth,c,f.data)}}else d.compressedTexImage3D(e.TEXTURE_2D_ARRAY,r,u,f.width,f.height,t.depth,0,f.data,0,0)}else R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else g?v&&d.texSubImage3D(e.TEXTURE_2D_ARRAY,r,0,0,0,f.width,f.height,t.depth,c,l,f.data):d.texImage3D(e.TEXTURE_2D_ARRAY,r,u,f.width,f.height,t.depth,0,c,l,f.data);n.layerUpdates.size>0&&n.clearLayerUpdates()}else{g&&_&&d.texStorage2D(e.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let t=0,r=h.length;t<r;t++)f=h[t],n.format===1023?g?v&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,f.width,f.height,c,l,f.data):d.texImage2D(e.TEXTURE_2D,t,u,f.width,f.height,0,c,l,f.data):c===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?v&&d.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,f.width,f.height,c,f.data):d.compressedTexImage2D(e.TEXTURE_2D,t,u,f.width,f.height,0,f.data)}}else if(n.isDataArrayTexture){if(g){if(_&&d.texStorage3D(e.TEXTURE_2D_ARRAY,y,u,t.width,t.height,t.depth),v){if(n.layerUpdates.size>0){let r=ph(t.width,t.height,n.format,n.type);for(let i of n.layerUpdates){let n=t.data.subarray(i*r/t.data.BYTES_PER_ELEMENT,(i+1)*r/t.data.BYTES_PER_ELEMENT);d.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,t.width,t.height,1,c,l,n)}n.clearLayerUpdates()}else d.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,c,l,t.data)}}else d.texImage3D(e.TEXTURE_2D_ARRAY,0,u,t.width,t.height,t.depth,0,c,l,t.data)}else if(n.isData3DTexture)g?(_&&d.texStorage3D(e.TEXTURE_3D,y,u,t.width,t.height,t.depth),v&&d.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,c,l,t.data)):d.texImage3D(e.TEXTURE_3D,0,u,t.width,t.height,t.depth,0,c,l,t.data);else if(n.isFramebufferTexture){if(_){if(g)d.texStorage2D(e.TEXTURE_2D,y,u,t.width,t.height);else{let n=t.width,r=t.height;for(let t=0;t<y;t++)d.texImage2D(e.TEXTURE_2D,t,u,n,r,0,c,l,null),n>>=1,r>>=1}}}else if(n.isHTMLTexture){if(`texElementImage2D`in e){let r=e.canvas;if(r.hasAttribute(`layoutsubtree`)||r.setAttribute(`layoutsubtree`,`true`),t.parentNode!==r){r.appendChild(t),b.add(n),r.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},r.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&_){let t=nt(h[0]);d.texStorage2D(e.TEXTURE_2D,y,u,t.width,t.height)}for(let t=0,n=h.length;t<n;t++)f=h[t],g?v&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,c,l,f):d.texImage2D(e.TEXTURE_2D,t,u,c,l,f);n.generateMipmaps=!1}else if(g){if(_){let n=nt(t);d.texStorage2D(e.TEXTURE_2D,y,u,n.width,n.height)}v&&d.texSubImage2D(e.TEXTURE_2D,0,0,0,c,l,t)}else d.texImage2D(e.TEXTURE_2D,0,u,c,l,t);k(n)&&n.mipmapsAutoUpdate===!0&&A(i),s.__version=o.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function be(t,n,r){if(n.image.length!==6)return;let i=ge(t,n),a=n.source;d.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+r);let o=f.get(a);if(a.version!==o.__version||i===!0){d.activeTexture(e.TEXTURE0+r);let t=wn.getPrimaries(wn.workingColorSpace),s=n.colorSpace===``?null:wn.getPrimaries(n.colorSpace),c=n.colorSpace===``||t===s?e.NONE:e.BROWSER_DEFAULT_WEBGL;d.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),d.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),d.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment),d.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,c);let l=n.isCompressedTexture||n.image[0].isCompressedTexture,u=n.image[0]&&n.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!l&&!u?f[e]=O(n.image[e],!0,p.maxCubemapSize):f[e]=u?n.image[e].image:n.image[e],f[e]=tt(n,f[e]);let h=f[0],g=m.convert(n.format,n.colorSpace),_=m.convert(n.type),v=M(n.internalFormat,g,_,n.normalized,n.colorSpace),y=n.isVideoTexture!==!0,b=o.__version===void 0||i===!0,x=a.dataReady,S=P(n,h),C;if(he(e.TEXTURE_CUBE_MAP,n),n.isDepthTexture){if(v=N(n.format===D,n.type),b){if(y)d.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(l){y&&b&&d.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=f[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];n.format===1023?y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&d.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):d.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=n.mipmaps,y&&b){C.length>0&&S++;let t=nt(f[0]);d.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(u){y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,f[t].width,f[t].height,g,_,f[t].data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,f[t].width,f[t].height,0,g,_,f[t].data);for(let n=0;n<C.length;n++){let r=C[n].image[t].image;y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,r.width,r.height,g,_,r.data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,v,r.width,r.height,0,g,_,r.data)}}else{y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,f[t]):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,f[t]);for(let n=0;n<C.length;n++){let r=C[n];y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,g,_,r.image[t]):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,v,g,_,r.image[t])}}}k(n)&&n.mipmapsAutoUpdate===!0&&A(e.TEXTURE_CUBE_MAP),o.__version=a.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function xe(t,n,r,i,a,o){let s=m.convert(r.format,r.colorSpace),c=m.convert(r.type),l=M(r.internalFormat,s,c,r.normalized,r.colorSpace),u=f.get(n),p=f.get(r);if(p.__renderTarget=n,!u.__hasExternalTextures){let t=Math.max(1,n.width>>o),r=Math.max(1,n.height>>o);a===e.TEXTURE_3D||a===e.TEXTURE_2D_ARRAY?d.texImage3D(a,o,l,t,r,n.depth,0,s,c,null):d.texImage2D(a,o,l,t,r,0,s,c,null)}d.bindFramebuffer(e.FRAMEBUFFER,t),et(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,i,a,p.__webglTexture,0,Ee(n)):(a===e.TEXTURE_2D||a>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&a<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,i,a,p.__webglTexture,o),d.bindFramebuffer(e.FRAMEBUFFER,null)}function Se(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=N(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;et(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ee(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ee(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=m.convert(a.format,a.colorSpace),s=m.convert(a.type),c=M(a.internalFormat,o,s,a.normalized,a.colorSpace);et(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ee(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ee(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Ce(t,n,r){let i=n.isWebGLCubeRenderTarget===!0;if(d.bindFramebuffer(e.FRAMEBUFFER,t),!(n.depthTexture&&n.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let a=f.get(n.depthTexture);a.__renderTarget=n;let o=i?n.depthTexture.image[0]:n.depthTexture.image;a.__webglTexture&&o.width===n.width&&o.height===n.height||(o.width=n.width,o.height=n.height,n.depthTexture.needsUpdate=!0),i?de(n.depthTexture,0):ue(n.depthTexture,0);let s=a.__webglTexture,c=Ee(n),l=i?e.TEXTURE_CUBE_MAP_POSITIVE_X+r:e.TEXTURE_2D,u=n.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(n.depthTexture.format===1026)et(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,u,l,s,0,c):e.framebufferTexture2D(e.FRAMEBUFFER,u,l,s,0);else if(n.depthTexture.format===1027)et(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,u,l,s,0,c):e.framebufferTexture2D(e.FRAMEBUFFER,u,l,s,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function we(t){let n=f.get(t),r=t.isWebGLCubeRenderTarget===!0;if(n.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(n.__depthDisposeCallback&&n.__depthDisposeCallback(),e){let t=()=>{delete n.__boundDepthTexture,delete n.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),n.__depthDisposeCallback=t}n.__boundDepthTexture=e}if(t.depthTexture&&!n.__autoAllocateDepthBuffer){if(r)for(let e=0;e<6;e++)Ce(n.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?Ce(n.__webglFramebuffer[0],t,0):Ce(n.__webglFramebuffer,t,0)}else if(r){n.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[r]),n.__webglDepthbuffer[r]===void 0)n.__webglDepthbuffer[r]=e.createRenderbuffer(),Se(n.__webglDepthbuffer[r],t,!1);else{let i=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=n.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,i,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[0]):d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer),n.__webglDepthbuffer===void 0)n.__webglDepthbuffer=e.createRenderbuffer(),Se(n.__webglDepthbuffer,t,!1);else{let r=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,i=n.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,i),e.framebufferRenderbuffer(e.FRAMEBUFFER,r,e.RENDERBUFFER,i)}d.bindFramebuffer(e.FRAMEBUFFER,null)}let Te=[];function Ee(e){return Math.min(p.maxSamples,e.samples)}function et(e){let t=f.get(e);return e.samples>0&&u.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function tt(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(wn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&R(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):z(`WebGLTextures: Unsupported texture color space:`,n)),t}function nt(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=ce;return e>=p.maxTextures&&R(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+p.maxTextures),ce+=1,e},this.resetTextureUnits=function(){ce=0},this.getTextureUnits=function(){return ce},this.setTextureUnits=function(e){ce=e},this.setTexture2D=ue,this.setTexture2DArray=function(t,n){let r=f.get(t);t.isRenderTargetTexture===!1&&t.version>0&&r.__version!==t.version?ye(r,t,n):(t.isExternalTexture&&(r.__webglTexture=t.sourceTexture?t.sourceTexture:null),d.bindTexture(e.TEXTURE_2D_ARRAY,r.__webglTexture,e.TEXTURE0+n))},this.setTexture3D=function(t,n){let r=f.get(t);t.isRenderTargetTexture===!1&&t.version>0&&r.__version!==t.version?ye(r,t,n):d.bindTexture(e.TEXTURE_3D,r.__webglTexture,e.TEXTURE0+n)},this.setTextureCube=de,this.rebindTextures=function(t,n,r){let i=f.get(t);n!==void 0&&xe(i.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),r!==void 0&&we(t)},this.setupRenderTarget=function(t){let n=t.texture,r=f.get(t),i=f.get(n);t.addEventListener(`dispose`,ne),ee(t);let a=t.textures,o=t.isWebGLCubeRenderTarget===!0,s=a.length>1;if(s||(i.__webglTexture===void 0&&(i.__webglTexture=e.createTexture()),i.__version=n.version,h.memory.textures++),o){r.__webglFramebuffer=[];for(let t=0;t<6;t++)if(n.mipmaps.length>0){r.__webglFramebuffer[t]=[];for(let i=0;i<n.mipmaps.length;i++)r.__webglFramebuffer[t][i]=e.createFramebuffer()}else r.__webglFramebuffer[t]=e.createFramebuffer()}else{if(n.mipmaps.length>0){r.__webglFramebuffer=[];for(let t=0;t<n.mipmaps.length;t++)r.__webglFramebuffer[t]=e.createFramebuffer()}else r.__webglFramebuffer=e.createFramebuffer();if(s)for(let t=0,n=a.length;t<n;t++){let n=f.get(a[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),h.memory.textures++)}if(t.samples>0&&et(t)===!1){r.__webglMultisampledFramebuffer=e.createFramebuffer(),r.__webglColorRenderbuffer=[],d.bindFramebuffer(e.FRAMEBUFFER,r.__webglMultisampledFramebuffer);for(let n=0;n<a.length;n++){let i=a[n];r.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,r.__webglColorRenderbuffer[n]);let o=m.convert(i.format,i.colorSpace),s=m.convert(i.type),c=M(i.internalFormat,o,s,i.normalized,i.colorSpace,t.isXRRenderTarget===!0),l=Ee(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,r.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(r.__webglDepthRenderbuffer=e.createRenderbuffer(),Se(r.__webglDepthRenderbuffer,t,!0)),d.bindFramebuffer(e.FRAMEBUFFER,null)}}if(o){d.bindTexture(e.TEXTURE_CUBE_MAP,i.__webglTexture),he(e.TEXTURE_CUBE_MAP,n);for(let i=0;i<6;i++)if(n.mipmaps.length>0)for(let a=0;a<n.mipmaps.length;a++)xe(r.__webglFramebuffer[i][a],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,a);else xe(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,0);k(n)?A(e.TEXTURE_CUBE_MAP):n.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,n.mipmaps.length-1),d.unbindTexture()}else if(s){for(let n=0,i=a.length;n<i;n++){let i=a[n],o=f.get(i),s=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(s=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),d.bindTexture(s,o.__webglTexture),he(s,i),xe(r.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0+n,s,0),k(i)&&A(s)}d.unbindTexture()}else{let a=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(a=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),d.bindTexture(a,i.__webglTexture),he(a,n),n.mipmaps.length>0)for(let i=0;i<n.mipmaps.length;i++)xe(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,a,i);else xe(r.__webglFramebuffer,t,n,e.COLOR_ATTACHMENT0,a,0);k(n)?A(a):n.mipmaps.length>0&&e.texParameteri(a,e.TEXTURE_MAX_LEVEL,n.mipmaps.length-1),d.unbindTexture()}t.depthBuffer&&we(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(k(r)&&r.mipmapsAutoUpdate===!0){let t=j(e),n=f.get(r).__webglTexture;d.bindTexture(t,n),A(t),d.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(et(t)===!1){let n=t.textures,r=t.width,i=t.height,a=e.COLOR_BUFFER_BIT,o=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,s=f.get(t),c=n.length>1;if(c)for(let t=0;t<n.length;t++)d.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),d.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);d.bindFramebuffer(e.READ_FRAMEBUFFER,s.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglFramebuffer[0]):d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglFramebuffer);for(let l=0;l<n.length;l++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(a|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(a|=e.STENCIL_BUFFER_BIT)),c){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,s.__webglColorRenderbuffer[l]);let t=f.get(n[l]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,r,i,0,0,r,i,a,e.NEAREST),_===!0&&(Te.length=0,Te.push(e.COLOR_ATTACHMENT0+l),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&Te.push(o),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Te))}if(d.bindFramebuffer(e.READ_FRAMEBUFFER,null),d.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),c)for(let t=0;t<n.length;t++){d.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,s.__webglColorRenderbuffer[t]);let r=f.get(n[t]).__webglTexture;d.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,r,0)}d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&_){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=we,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=et,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ie(t):re(t))}C.clear(),b.clear()}}function ay(e,t){return{convert:function(n,r=``){let i,a=wn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var oy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,sy=`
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

}`,cy=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new hl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Sf({vertexShader:oy,fragmentShader:sy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new K(new sf(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ly=class extends rn{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,d=null,f=null,p=null,m=null,g=typeof XRWebGLBinding<`u`,_=new cy,v={},y=t.getContextAttributes(),x=null,S=null,C=[],w=[],O=new V,k=null,A=null,j=new vm;j.viewport=new cr;let M=new vm;M.viewport=new cr;let N=[j,M],P=new Em,ee=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new hi,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new hi,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new hi,C[e]=t),t.getHandSpace()};function te(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ne(){r.removeEventListener(`select`,te),r.removeEventListener(`selectstart`,te),r.removeEventListener(`selectend`,te),r.removeEventListener(`squeeze`,te),r.removeEventListener(`squeezestart`,te),r.removeEventListener(`squeezeend`,te),r.removeEventListener(`end`,ne),r.removeEventListener(`inputsourceschange`,re);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}ee=null,F=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,se.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(O.width,O.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,te),r.addEventListener(`selectstart`,te),r.addEventListener(`selectend`,te),r.addEventListener(`squeeze`,te),r.addEventListener(`squeezestart`,te),r.addEventListener(`squeezeend`,te),r.addEventListener(`end`,ne),r.addEventListener(`inputsourceschange`,re),y.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?D:E,a=y.stencil?b:h);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new ur(f.textureWidth,f.textureHeight,{format:T,type:u,depthTexture:new pl(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new ur(p.framebufferWidth,p.framebufferHeight,{format:T,type:u,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),se.setContext(r),se.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function re(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function ie(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),P.near=M.near=j.near=t,P.far=M.far=j.far=n,(ee!==P.near||F!==P.far)&&(r.updateRenderState({depthNear:P.near,depthFar:P.far}),ee=P.near,F=P.far),P.layers.mask=e.layers.mask|6,j.layers.mask=P.layers.mask&-5,M.layers.mask=P.layers.mask&-3;let i=e.parent,a=P.cameras;ie(P,i);for(let e=0;e<a.length;e++)ie(a[e],i);P.projectionMatrix.copy(j.projectionMatrix),P.projectionMatrixInverse.copy(j.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),ae(e,P,i)};function ae(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=cn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(P)},this.getCameraTexture=function(e){return v[e]};let oe=null,se=new hh;se.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==P.cameras.length&&(P.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=N[n];o===void 0&&(o=new vm,o.layers.enable(n),o.viewport=new cr,N[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(P.matrix.copy(o.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),i===!0&&P.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new hl,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}oe&&oe(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}),this.setAnimationLoop=function(e){oe=e},this.dispose=function(){}}},uy=new U,dy=new bn;dy.set(-1,0,0,0,1,0,0,0,1);function fy(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(uy.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(dy),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,vf(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function py(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?R(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):R(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var my=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),hy=null;function gy(){return hy===null&&(hy=new oc(my,16,16,A,_),hy.name=`DFG_LUT`,hy.minFilter=s,hy.magFilter=s,hy.wrapS=n,hy.wrapT=n,hy.generateMipmaps=!1,hy.needsUpdate=!0),hy}var _y=class{constructor(e={}){let{canvas:t=Ct(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:m=!1,outputBufferType:g=u}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);x=n.getContextAttributes().alpha}else x=a;let S=g,C=new Set([M,j,k]),w=new Set([u,h,p,b,v,y]),T=new Uint32Array(4),E=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[]},O=null,A=null,N=[],P=[],ee=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let F=this,te=!1,ne=null,re=null,ie=null,ae=null;this._outputColorSpace=ft;let oe=0,se=0,ce=null,le=-1,ue=null,de=new cr,fe=new cr,pe=null,me=new W(0),he=0,ge=t.width,_e=t.height,ve=1,ye=null,be=null,xe=new cr(0,0,ge,_e),Se=new cr(0,0,ge,_e),Ce=!1,we=new Sc,Te=new wc,Ee=!1,et=!1,tt=new U,nt=new H,rt=new cr,it={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},at=!1;function ot(){return ce===null?ve:1}let I=n;function st(e,n){return t.getContext(e,n)}let ct,lt,L,ut,dt,pt,mt,ht,gt,_t,vt,bt,xt,St,wt,Et,en,nn,rn,an,on,sn,cn;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:f};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,un,!1),t.addEventListener(`webglcontextrestored`,dn,!1),t.addEventListener(`webglcontextcreationerror`,fn,!1),I===null){let t=`webgl2`;if((I=st(t,e))===null)throw st(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}ln()}catch(e){throw t.removeEventListener(`webglcontextlost`,un,!1),t.removeEventListener(`webglcontextrestored`,dn,!1),t.removeEventListener(`webglcontextcreationerror`,fn,!1),z(`WebGLRenderer: `+e.message),e}function ln(){ct=new vg(I),ct.init(),on=new ay(I,ct),lt=new Th(I,ct,e,on),L=new ry(I,ct),lt.reversedDepthBuffer&&m&&L.buffers.depth.setReversed(!0),re=I.createFramebuffer(),ie=I.createFramebuffer(),ae=I.createFramebuffer(),ut=new xg(I),dt=new uv,pt=new iy(I,ct,L,dt,lt,on,ut),mt=new _g(F),ht=new gh(I),sn=new Ch(I,ht),gt=new yg(I,ht,ut,sn),_t=new Cg(I,gt,ht,sn,ut),nn=new Sg(I,lt,pt),wt=new Eh(dt),vt=new lv(F,mt,ct,lt,sn,wt),bt=new fy(F,dt),xt=new mv,St=new xv(ct),en=new Sh(F,mt,L,_t,x,s),Et=new ny(F,_t,lt),cn=new py(I,ut,lt,L),rn=new wh(I,ct,ut),an=new bg(I,ct,ut),ut.programs=vt.programs,F.capabilities=lt,F.extensions=ct,F.properties=dt,F.renderLists=xt,F.shadowMap=Et,F.state=L,F.info=ut}S!==1009&&(ee=new Tg(S,t.width,t.height,o,r,i));let B=new ly(F,I);this.xr=B,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let e=ct.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ct.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(e){e!==void 0&&(ve=e,this.setSize(ge,_e,!1))},this.getSize=function(e){return e.set(ge,_e)},this.setSize=function(e,n,r=!0){B.isPresenting?R(`WebGLRenderer: Can't change size while VR device is presenting.`):(ge=e,_e=n,t.width=Math.floor(e*ve),t.height=Math.floor(n*ve),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ee!==null&&ee.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ge*ve,_e*ve).floor()},this.setDrawingBufferSize=function(e,n,r){ge=e,_e=n,ve=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(S===1009)z(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){R(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ee.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(de)},this.getViewport=function(e){return e.copy(xe)},this.setViewport=function(e,t,n,r){e.isVector4?xe.set(e.x,e.y,e.z,e.w):xe.set(e,t,n,r),L.viewport(de.copy(xe).multiplyScalar(ot()).round())},this.getScissor=function(e){return e.copy(Se)},this.setScissor=function(e,t,n,r){e.isVector4?Se.set(e.x,e.y,e.z,e.w):Se.set(e,t,n,r),L.scissor(fe.copy(Se).multiplyScalar(ot()).round())},this.getScissorTest=function(){return Ce},this.setScissorTest=function(e){L.setScissorTest(Ce=e)},this.setOpaqueSort=function(e){ye=e},this.setTransparentSort=function(e){be=e},this.getClearColor=function(e){return e.copy(en.getClearColor())},this.setClearColor=function(){en.setClearColor(...arguments)},this.getClearAlpha=function(){return en.getClearAlpha()},this.setClearAlpha=function(){en.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(ce!==null){let t=ce.texture.format;e=C.has(t)}if(e){let e=ce.texture.type,t=w.has(e),n=en.getClearColor(),r=en.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,I.clearBufferuiv(I.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,I.clearBufferiv(I.COLOR,0,E))}else r|=I.COLOR_BUFFER_BIT}t&&(r|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&I.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),ne=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,un,!1),t.removeEventListener(`webglcontextrestored`,dn,!1),t.removeEventListener(`webglcontextcreationerror`,fn,!1),en.dispose(),xt.dispose(),St.dispose(),pt.dispose(),dt.dispose(),mt.dispose(),_t.dispose(),gt.dispose(),sn.dispose(),cn.dispose(),vt.dispose(),B.dispose(),B.removeEventListener(`sessionstart`,gn),B.removeEventListener(`sessionend`,V),_n.stop()};function un(e){e.preventDefault(),Tt(`WebGLRenderer: Context Lost.`),te=!0}function dn(){Tt(`WebGLRenderer: Context Restored.`),te=!1;let e=ut.autoReset,t=Et.enabled,n=Et.autoUpdate,r=Et.needsUpdate,i=Et.type;ln(),ut.autoReset=e,Et.enabled=t,Et.autoUpdate=n,Et.needsUpdate=r,Et.type=i}function fn(e){z(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function pn(e){let t=e.target;t.removeEventListener(`dispose`,pn),function(e){(function(e){let t=dt.get(e).programs;t!==void 0&&(t.forEach(function(e){vt.releaseProgram(e)}),e.isShaderMaterial&&vt.releaseShaderCache(e))})(e),dt.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=it);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=nr(e,t,n,r,i);L.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=gt.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;sn.setup(i,r,s,n,c);let h,g=rn;if(c!==null&&(h=ht.get(c),(g=an).setIndex(h)),i.isMesh)r.wireframe===!0?(L.setLineWidth(r.wireframeLinewidth*ot()),g.setMode(I.LINES)):g.setMode(I.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),L.setLineWidth(e*ot()),i.isLineSegments?g.setMode(I.LINES):i.isLineLoop?g.setMode(I.LINE_LOOP):g.setMode(I.LINE_STRIP)}else i.isPoints?g.setMode(I.POINTS):i.isSprite&&g.setMode(I.TRIANGLES);if(i.isBatchedMesh){if(ct.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?ht.get(c).bytesPerElement:1,o=dt.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(I,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function mn(e,t,n,r){ne!==null&&e.isNodeMaterial&&ne.setObject(r,e),Ee===!0&&wt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Tn(e,t,r),e.side=0,e.needsUpdate=!0,Tn(e,t,r),e.side=2):Tn(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),ne!==null&&ne.renderStart(e,t,n),A=St.get(n),A.init(t),P.push(A),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(A.pushLight(e),e.castShadow&&A.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(A.pushLight(e),e.castShadow&&A.pushShadow(e))}),A.setupLights(),ne!==null&&ne.updateLights(A.state.lightsArray),et=this.localClippingEnabled,(Ee=wt.init(this.clippingPlanes,et))===!0&&wt.setGlobalState(this.clippingPlanes,t),ne!==null&&Et.render(A.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];mn(o,n,t,e),r.add(o)}else mn(i,n,t,e),r.add(i)}}),A=P.pop(),ne!==null&&ne.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=dt.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ct.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let hn=null;function gn(){_n.stop()}function V(){_n.start()}let _n=new hh;_n.setAnimationLoop(function(e){hn&&hn(e)}),typeof self<`u`&&_n.setContext(self),this.setAnimationLoop=function(e){hn=e,B.setAnimationLoop(e),e===null?_n.stop():_n.start()},B.addEventListener(`sessionstart`,gn),B.addEventListener(`sessionend`,V),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){z(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(te===!0)return;ne!==null&&ne.renderStart(e,t);let n=B.enabled===!0&&B.isPresenting===!0,r=ee!==null&&(ce===null||n)&&ee.begin(F,ce);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),B.enabled===!0&&B.isPresenting===!0&&(ee===null||ee.isCompositing()===!1)&&(B.cameraAutoUpdate===!0&&B.updateCamera(t),t=B.getCamera()),e.isScene===!0&&e.onBeforeRender(F,e,t,ce),A=St.get(e,P.length),A.init(t),A.state.textureUnits=pt.getTextureUnits(),P.push(A),tt.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Te.setFromArrayCamera(t):we.setFromProjectionMatrix(tt,yt,t.reversedDepth),et=this.localClippingEnabled,Ee=wt.init(this.clippingPlanes,et),O=xt.get(e,N.length),O.init(),N.push(O),this.info.render.frame++,B.enabled===!0&&B.isPresenting===!0){let e=F.xr.getDepthSensingMesh();e!==null&&vn(e,t,-1/0,F.sortObjects)}vn(e,t,0,F.sortObjects),O.finish(),ne!==null&&ne.updateLights(A.state.lightsArray),F.sortObjects===!0&&O.sort(ye,be),(at=B.enabled===!1||B.isPresenting===!1||B.hasDepthSensing()===!1)&&en.addToRenderList(O,e),this.info.autoReset===!0&&this.info.reset(),Ee===!0&&wt.beginShadows();let i=A.state.shadowsArray;if(Et.render(i,e,t),Ee===!0&&wt.endShadows(),(r&&ee.hasRenderPass())===!1){let n=O.opaque,r=O.transmissive;if(A.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)bn(n,r,e,i[t]);at&&en.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];yn(O,e,n,n.viewport)}}else r.length>0&&bn(n,r,e,t),at&&en.render(e),yn(O,e,t)}ce!==null&&se===0&&(pt.updateMultisampleRenderTarget(ce),pt.updateRenderTargetMipmap(ce)),r&&ee.end(F),e.isScene===!0&&e.onAfterRender(F,e,t),sn.resetDefaultState(),le=-1,ue=null,P.pop(),P.length>0?(A=P[P.length-1],pt.setTextureUnits(A.state.textureUnits),Ee===!0&&wt.setGlobalState(F.clippingPlanes,A.state.camera)):A=null,N.pop(),O=N.length>0?N[N.length-1]:null,ne!==null&&ne.renderEnd()};function vn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)A.pushLight(e),e.castShadow&&A.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Te:we;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&rt.setFromMatrixPosition(e.matrixWorld).applyMatrix4(tt);let i=_t.update(e),a=e.material;a.visible&&O.push(e,i,a,n,rt.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Te:we;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=_t.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),rt.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),rt.copy(e.boundingSphere.center)),rt.applyMatrix4(e.matrixWorld).applyMatrix4(tt)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&O.push(e,i,c,n,rt.z,s,t)}}else a.visible&&O.push(e,i,a,n,rt.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)vn(i[e],t,n,r)}function yn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;A.setupLightsView(n),Ee===!0&&wt.setGlobalState(F.clippingPlanes,n),r&&L.viewport(de.copy(r)),i.length>0&&xn(i,t,n),a.length>0&&xn(a,t,n),o.length>0&&xn(o,t,n),L.buffers.depth.setTest(!0),L.buffers.depth.setMask(!0),L.buffers.color.setMask(!0),L.setPolygonOffset(!1)}function bn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[r.id]===void 0){let e=ct.has(`EXT_color_buffer_half_float`)||ct.has(`EXT_color_buffer_float`);A.state.transmissionRenderTarget[r.id]=new ur(1,1,{generateMipmaps:!0,type:e?_:u,minFilter:l,samples:Math.max(4,lt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:wn.workingColorSpace})}let a=A.state.transmissionRenderTarget[r.id],o=r.viewport||de;a.setSize(o.z*F.transmissionResolutionScale,o.w*F.transmissionResolutionScale);let s=F.getRenderTarget(),c=F.getActiveCubeFace(),d=F.getActiveMipmapLevel();F.setRenderTarget(a),F.getClearColor(me),(he=F.getClearAlpha())<1&&F.setClearColor(0xffffff,.5),F.clear(),at&&en.render(n);let f=F.toneMapping;F.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),A.setupLightsView(r),Ee===!0&&wt.setGlobalState(F.clippingPlanes,r),xn(e,n,r),pt.updateMultisampleRenderTarget(a),pt.updateRenderTargetMipmap(a),ct.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Sn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(pt.updateMultisampleRenderTarget(a),pt.updateRenderTargetMipmap(a))}F.setRenderTarget(s,c,d),F.setClearColor(me,he),p!==void 0&&(r.viewport=p),F.toneMapping=f}function xn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Sn(o,t,n,s,l,c)}}function Sn(e,t,n,r,i,a){ne!==null&&i.isNodeMaterial&&ne.setObject(e,i),e.onBeforeRender(F,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(F,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,F.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,F.renderBufferDirect(n,t,r,i,e,a),i.side=2):F.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(F,t,n,r,i,a)}function Cn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Tn(e,t,n){t.isScene!==!0&&(t=it);let r=dt.get(e),i=A.state.lights,a=A.state.shadowsArray,o=i.state.version,s=vt.getParameters(e,i.state,a,t,n,A.state.lightProbeGridArray),c=vt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=mt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,pn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return tr(e,s),d}else s.uniforms=vt.getUniforms(e),ne!==null&&e.isNodeMaterial&&ne.build(e,n,s),e.onBeforeCompile(s,F),d=vt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=wt.uniform),tr(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Cn(A.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function En(e,t,n,r,i){let a=dt.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Tn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function er(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=s0.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function tr(e,t){let n=dt.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function nr(e,t,n,r,i){t.isScene!==!0&&(t=it),pt.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=ce===null?F.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:wn.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=mt.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(h=F.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=dt.get(r),y=A.state.lights;if(Ee===!0&&(et===!0||e!==ue)){let t=e===ue&&r.id===le;wt.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==wt.numPlanes||v.numIntersection!==wt.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===Cn(A.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?En(r,t,i,s,h):Tn(r,t,i),ne&&r.isNodeMaterial&&ne.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),O=v.uniforms;if(L.useProgram(S.program)&&(T=w=C=!0),r.id!==le&&(le=r.id,w=!0),C||ue!==e){L.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(I,`projectionMatrix`,e.projectionMatrix),E.setValue(I,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(I,nt.setFromMatrixPosition(e.matrixWorld)),lt.logarithmicDepthBuffer&&E.setValue(I,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(I,`isOrthographic`,e.isOrthographicCamera===!0),ue!==e&&(ue=e,T=w=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(I,`sunShadowMap`,y.state.sunShadowMap,pt),y.state.directionalShadowMap.length>0&&E.setValue(I,`directionalShadowMap`,y.state.directionalShadowMap,pt),y.state.spotShadowMap.length>0&&E.setValue(I,`spotShadowMap`,y.state.spotShadowMap,pt),y.state.pointShadowMap.length>0&&E.setValue(I,`pointShadowMap`,y.state.pointShadowMap,pt)),i.isSkinnedMesh){E.setOptional(I,i,`bindMatrix`),E.setOptional(I,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(I,`boneTexture`,e.boneTexture,pt))}i.isBatchedMesh&&(E.setOptional(I,i,`batchingTexture`),E.setValue(I,`batchingTexture`,i._matricesTexture,pt),E.setOptional(I,i,`batchingIdTexture`),E.setValue(I,`batchingIdTexture`,i._indirectTexture,pt),E.setOptional(I,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(I,`batchingColorTexture`,i._colorsTexture,pt));let k=n.morphAttributes;if((k.position!==void 0||k.normal!==void 0||k.color!==void 0)&&nn.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(I,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=gy()),w){if(E.setValue(I,`toneMappingExposure`,F.toneMappingExposure),v.needsLights&&rr(O,T),a&&r.fog===!0&&bt.refreshFogUniforms(O,a),bt.refreshMaterialUniforms(O,r,ve,_e,A.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=D,t=0;for(let n of A.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution}s0.upload(I,er(v),O,pt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(s0.upload(I,er(v),O,pt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(I,`center`,i.center),E.setValue(I,`modelViewMatrix`,i.modelViewMatrix),E.setValue(I,`normalMatrix`,i.normalMatrix),E.setValue(I,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];cn.update(n,S),cn.bind(n,S)}}return S}function rr(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return oe},this.getActiveMipmapLevel=function(){return se},this.getRenderTarget=function(){return ce},this.setRenderTargetTextures=function(e,t,n){let r=dt.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),dt.get(e.texture).__webglTexture=t,dt.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=dt.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){ce=e,oe=t,se=n;let r=null,i=!1,a=!1;if(e){let o=dt.get(e);if(o.__useDefaultFramebuffer!==void 0){L.bindFramebuffer(I.FRAMEBUFFER,o.__webglFramebuffer),de.copy(e.viewport),fe.copy(e.scissor),pe=e.scissorTest,L.viewport(de),L.scissor(fe),L.setScissorTest(pe),le=-1;return}if(o.__webglFramebuffer===void 0)pt.setupRenderTarget(e);else if(o.__hasExternalTextures)pt.rebindTextures(e,dt.get(e.texture).__webglTexture,dt.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&dt.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);pt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=dt.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&pt.useMultisampledRTT(e)===!1?dt.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,de.copy(e.viewport),fe.copy(e.scissor),pe=e.scissorTest}else de.copy(xe).multiplyScalar(ve).floor(),fe.copy(Se).multiplyScalar(ve).floor(),pe=Ce;if(n!==0&&(r=re),L.bindFramebuffer(I.FRAMEBUFFER,r)&&L.drawBuffers(e,r),L.viewport(de),L.scissor(fe),L.setScissorTest(pe),i){let r=dt.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=dt.get(e.textures[t]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=dt.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,t.__webglTexture,n)}le=-1};function ir(e){let t=dt.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=lt.textureFormatReadable(e.format),t.__typeReadable=lt.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=dt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){L.bindFramebuffer(I.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let u=ir(o);if(u.__formatReadable===!1){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&I.readPixels(t,n,r,i,on.convert(c),on.convert(l),a)}finally{let e=ce===null?null:dt.get(ce).__webglFramebuffer;L.bindFramebuffer(I.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=dt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){L.bindFramebuffer(I.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let d=ir(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,f),I.bufferData(I.PIXEL_PACK_BUFFER,a.byteLength,I.STREAM_READ),I.readPixels(t,n,r,i,on.convert(l),on.convert(u),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null);let p=ce===null?null:dt.get(ce).__webglFramebuffer;L.bindFramebuffer(I.FRAMEBUFFER,p);let m=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await tn(I,m,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,f),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,a),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(f),I.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;pt.setTexture2D(e,0),I.copyTexSubImage2D(I.TEXTURE_2D,n,0,0,o,s,i,a),L.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=on.convert(t.format),_=on.convert(t.type),v;t.isData3DTexture?(pt.setTexture3D(t,0),v=I.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(pt.setTexture2DArray(t,0),v=I.TEXTURE_2D_ARRAY):(pt.setTexture2D(t,0),v=I.TEXTURE_2D),L.activeTexture(I.TEXTURE0),L.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,t.flipY),L.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),L.pixelStorei(I.UNPACK_ALIGNMENT,t.unpackAlignment);let y=L.getParameter(I.UNPACK_ROW_LENGTH),b=L.getParameter(I.UNPACK_IMAGE_HEIGHT),x=L.getParameter(I.UNPACK_SKIP_PIXELS),S=L.getParameter(I.UNPACK_SKIP_ROWS),C=L.getParameter(I.UNPACK_SKIP_IMAGES);L.pixelStorei(I.UNPACK_ROW_LENGTH,h.width),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,h.height),L.pixelStorei(I.UNPACK_SKIP_PIXELS,l),L.pixelStorei(I.UNPACK_SKIP_ROWS,u),L.pixelStorei(I.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=dt.get(e),r=dt.get(t),h=dt.get(n.__renderTarget),g=dt.get(r.__renderTarget);L.bindFramebuffer(I.READ_FRAMEBUFFER,h.__webglFramebuffer),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,dt.get(e).__webglTexture,i,d+n),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,dt.get(t).__webglTexture,a,m+n)),I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.DEPTH_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||dt.has(e)){let n=dt.get(e),r=dt.get(t);L.bindFramebuffer(I.READ_FRAMEBUFFER,ie),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,ae);for(let e=0;e<c;e++)w?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,n.__webglTexture,i),T?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,r.__webglTexture,a),i===0?T?I.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):I.copyTexSubImage2D(v,a,f,p,l,u,o,s):I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.COLOR_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?I.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h);L.pixelStorei(I.UNPACK_ROW_LENGTH,y),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,b),L.pixelStorei(I.UNPACK_SKIP_PIXELS,x),L.pixelStorei(I.UNPACK_SKIP_ROWS,S),L.pixelStorei(I.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&I.generateMipmap(v),L.unbindTexture()},this.initRenderTarget=function(e){dt.get(e).__webglFramebuffer===void 0&&pt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?pt.setTextureCube(e,0):e.isData3DTexture?pt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?pt.setTexture2DArray(e,0):pt.setTexture2D(e,0),L.unbindTexture()},this.resetState=function(){oe=0,se=0,ce=null,L.reset(),sn.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return yt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=wn._getDrawingBufferColorSpace(e),t.unpackColorSpace=wn._getUnpackColorSpace()}},vy=class{layer;h;constructor(e,t){this.layer=e,this.h=t}sample(e,t){let{x0:n,z0:r,nx:i,nz:a,cell:o}=this.layer,s=(e-n)/o,c=(t-r)/o;if(s<0||c<0||s>i-1||c>a-1)return NaN;let l=Math.min(Math.floor(s),i-2),u=Math.min(Math.floor(c),a-2),d=s-l,f=c-u,p=this.h[u*i+l],m=this.h[u*i+l+1],h=this.h[(u+1)*i+l],g=this.h[(u+1)*i+l+1];return d+f<=1?p+(m-p)*d+(h-p)*f:g+(h-g)*(1-d)+(m-g)*(1-f)}};function yy(e,t,n){let r=new Uint16Array(e.byteLength/2),i=new DataView(e);for(let e=0;e<r.length;e++)r[e]=i.getUint16(e*2,!0);let a=new Float32Array(r.length);for(let e=0;e<r.length;e++)a[e]=r[e]*n+t;return a}function by(e,t,n){let r=e.near.sample(t,n);return Number.isNaN(r)?e.far.sample(t,n):r}function xy(e,t,n,r,i,a=12){let{x0:o,z0:s,nx:c,nz:l,cell:u}=e.layer,d=r+a,f=Math.max(0,Math.floor((t-d-o)/u)),p=Math.min(c-1,Math.ceil((t+d-o)/u)),m=Math.max(0,Math.floor((n-d-s)/u)),h=Math.min(l-1,Math.ceil((n+d-s)/u));for(let l=m;l<=h;l++)for(let m=f;m<=p;m++){let f=Math.hypot(o+m*u-t,s+l*u-n);if(f>d)continue;let p=f<=r?1:1-(f-r)/a;p=p*p*(3-2*p);let h=l*c+m;e.h[h]=e.h[h]*(1-p)+i*p}}function Sy(e,t,n,r=8){let{x0:i,z0:a,nx:o,nz:s,cell:c}=e.layer,l=t.map(e=>e[0]),u=t.map(e=>e[1]),d=Math.max(0,Math.floor((Math.min(...l)-r-i)/c)),f=Math.min(o-1,Math.ceil((Math.max(...l)+r-i)/c)),p=Math.max(0,Math.floor((Math.min(...u)-r-a)/c)),m=Math.min(s-1,Math.ceil((Math.max(...u)+r-a)/c)),h=(e,n)=>{let r=!1;for(let i=0,a=t.length-1;i<t.length;a=i++){let[o,s]=t[i],[c,l]=t[a];s>n!=l>n&&e<(c-o)*(n-s)/(l-s)+o&&(r=!r)}return r},g=(e,n)=>{let r=1/0;for(let i=0,a=t.length-1;i<t.length;a=i++){let[o,s]=t[i],[c,l]=t[a],u=c-o,d=l-s,f=Math.max(0,Math.min(1,((e-o)*u+(n-s)*d)/(u*u+d*d||1)));r=Math.min(r,Math.hypot(e-o-u*f,n-s-d*f))}return r};for(let t=p;t<=m;t++)for(let s=d;s<=f;s++){let l=i+s*c,u=a+t*c,d=h(l,u)?1:1-g(l,u)/r;if(d<=0)continue;d=d*d*(3-2*d);let f=t*o+s;e.h[f]=e.h[f]*(1-d)+n*d}}function Cy(e,t,n,r=8){let{x0:i,z0:a,nx:o,nz:s,cell:c}=e.layer,l=n+r,u=t.map(e=>e.x),d=t.map(e=>e.z),f=Math.max(0,Math.floor((Math.min(...u)-l-i)/c)),p=Math.min(o-1,Math.ceil((Math.max(...u)+l-i)/c)),m=Math.max(0,Math.floor((Math.min(...d)-l-a)/c)),h=Math.min(s-1,Math.ceil((Math.max(...d)+l-a)/c));for(let s=m;s<=h;s++)for(let u=f;u<=p;u++){let d=i+u*c,f=a+s*c,p=1/0,m=0;for(let e=0;e<t.length-1;e++){let n=t[e],r=t[e+1],i=r.x-n.x,a=r.z-n.z,o=Math.max(0,Math.min(1,((d-n.x)*i+(f-n.z)*a)/(i*i+a*a||1))),s=Math.hypot(d-n.x-i*o,f-n.z-a*o);s<p&&(p=s,m=n.y+(r.y-n.y)*o)}if(p>l)continue;let h=p<=n?1:1-(p-n)/r;h=h*h*(3-2*h);let g=s*o+u;e.h[g]=e.h[g]*(1-h)+m*h}}var wy={level:`high`,label:`High`,fine:!0,ratio:1.6,ratioMin:.6,pixels:4,over:1,samples:4,shadow:2560,shadowR:62,density:1,plants:1,plantsFar:2600,onePlant:!1,tile:48,hills:420,props:1,people:260,crowd:1,pack:15,riderNear:13,riderParts:32,riderShade:60,wholeShade:!0,tags:6,crisp:0,glow:5,shafts:24,blur:8,ao:!1,aniso:8},Ty={high:wy,ultra:{...wy,level:`ultra`,label:`Ultra`,ratio:2,ratioMin:.75,pixels:8.5,over:1,shadow:3072,shadowR:76,density:1.6,plants:1.35,plantsFar:4200,hills:900,props:2,people:360,pack:23,riderNear:34,riderParts:80,riderShade:90,tags:8,crisp:.35,shafts:40,blur:14,ao:!0,aniso:16},smooth:{...wy,level:`smooth`,label:`Smooth`,ratio:1.7,ratioMin:.8,pixels:1.5,samples:2,shadow:1536,shadowR:40,density:.5,plants:.45,plantsFar:1300,onePlant:!0,tile:96,hills:170,props:.55,people:110,crowd:.8,pack:11,riderNear:4,riderParts:11,riderShade:22,wholeShade:!1,tags:3,glow:4,shafts:0,blur:5,aniso:4},sharp:{...wy,level:`sharp`,label:`Sharp`,ratio:2,ratioMin:.8,pixels:3,samples:2,shadow:2048,shadowR:50,density:.65,plants:.75,plantsFar:2200,tile:96,hills:260,props:.8,people:170,pack:11,riderNear:8,riderParts:20,riderShade:35,wholeShade:!1,tags:4,shafts:16,blur:6},low:{...wy,level:`low`,label:`Low`,fine:!1,ratio:.85,ratioMin:.5,pixels:1.2,samples:0,shadow:1024,shadowR:40,density:.4,plants:.4,plantsFar:1e3,onePlant:!0,tile:96,hills:150,props:.5,people:90,crowd:.5,pack:9,riderNear:0,riderParts:8,riderShade:12,wholeShade:!1,tags:3,glow:4,shafts:0,blur:4,aniso:4}},Y={...wy,ease:1},Ey=e=>e?[`smooth`,`sharp`,`low`]:[`ultra`,`high`,`smooth`,`low`],e2={ultra:`Ultra`,high:`High`,smooth:`Smooth`,sharp:`Sharp (new phones)`,low:`Low (old devices)`},t2=/RTX|GTX (?:9[78]|1[06])|Radeon (?:\(TM\) )?RX|\bRX \d{3,4}|Arc\b.*[AB]\d{3}|Apple M\d/i,n2=/Intel|UHD|Iris|Radeon(?: \(TM\))? (?:Graphics|Vega|\d{3}M)|Mali|Adreno|SwiftShader|llvmpipe/i,r2=e=>!t2.test(e)&&n2.test(e),i2=(e,t)=>e?`smooth`:t2.test(t)?`ultra`:n2.test(t)?`smooth`:`high`,a2={ultra:`For a PC with its own graphics card. 23 rivals, the thickest jungle, soft shading and the longest views.`,high:`For most gaming PCs. 15 rivals and full detail.`,smooth:`Puts a steady 60 frames a second first. Best for phones, tablets and everyday laptops.`,sharp:`For newer phones and tablets. A finer picture and thicker jungle.`,low:`For old devices that struggle with everything else.`};function o2(e){let t=new Map,n=e=>`${e.isInstancedMesh?e.instanceColor?`c`:`i`:e.isSkinnedMesh?`s`:`m`}${+!!e.receiveShadow}`,r=(e,n)=>{let r=t.get(e);r||t.set(e,r=new Map);let i=r.get(n);if(i)return i;if(n===`m1`)return r.set(n,e),e;let a=e.userData;e.userData={};let o=e.clone();return e.userData=a,o.userData=a,o.onBeforeCompile=e.onBeforeCompile,o.customProgramCacheKey=e.customProgramCacheKey,r.set(n,o),o};e.traverse(e=>{let t=e;if(!t.isMesh)return;let i=n(t);t.material=Array.isArray(t.material)?t.material.map(e=>r(e,i)):r(t.material,i)})}var s2=class{pts;s;length;width;constructor(e){this.pts=e.points.map(e=>new H(e[0],e[1],e[2])),this.s=Float64Array.from(e.points.map(e=>e[3])),this.length=e.length,this.width=e.width}index(e){let t=this.s.length;if(e<=0)return[0,0];if(e>=this.s[t-1])return[t-2,1];let n=0,r=t-1;for(;r-n>1;){let t=n+r>>1;this.s[t]<=e?n=t:r=t}return[n,(e-this.s[n])/(this.s[n+1]-this.s[n])]}pointAt(e,t=new H){let[n,r]=this.index(e);return t.lerpVectors(this.pts[n],this.pts[n+1],r)}tangentAt(e,t=new H){let n=this.pointAt(Math.max(0,e-3)),r=this.pointAt(Math.min(this.length,e+3));return t.subVectors(r,n).normalize()}rightAt(e,t=new H){let n=this.tangentAt(e);return t.set(-n.z,0,n.x).normalize()}project(e,t=-1,n=80){let r=0,i=1/0,a=this.pts.length,o=0,s=a-1;if(t>=0){let[e]=this.index(t);o=Math.max(0,e-n),s=Math.min(a-1,e+n)}for(let t=o;t<=s;t++){let n=this.pts[t],a=(n.x-e.x)**2+(n.z-e.z)**2;a<i&&(i=a,r=t)}let c={s:this.s[r],lateral:0,dist:Math.sqrt(i)};for(let t of[r-1,r]){if(t<0||t>=a-1)continue;let n=this.pts[t],r=this.pts[t+1],i=r.x-n.x,o=r.z-n.z,s=i*i+o*o||1,l=Math.max(0,Math.min(1,((e.x-n.x)*i+(e.z-n.z)*o)/s)),u=n.x+i*l,d=n.z+o*l,f=Math.hypot(e.x-u,e.z-d);if(f<=c.dist){let r=Math.sqrt(s),a=((e.x-n.x)*-o+(e.z-n.z)*i)/r;c={s:this.s[t]+l*(this.s[t+1]-this.s[t]),lateral:a,dist:f}}}return c}},c2=class extends im{constructor(e){super(e),this.type=_}parse(e){let t=function(e,t){switch(e){case 1:throw Error(`THREE.HDRLoader: Read Error: `+(t||``));case 2:throw Error(`THREE.HDRLoader: Write Error: `+(t||``));case 3:throw Error(`THREE.HDRLoader: Bad File Format: `+(t||``));default:case 4:throw Error(`THREE.HDRLoader: Memory Error: `+(t||``))}},n=function(e,t,n){t||=1024;let r=e.pos,i=-1,a=0,o=``,s=String.fromCharCode.apply(null,new Uint16Array(e.subarray(r,r+128)));for(;0>(i=s.indexOf(`
`))&&a<t&&r<e.byteLength;)o+=s,a+=s.length,r+=128,s=String.fromCharCode.apply(null,new Uint16Array(e.subarray(r,r+128)));return-1<i&&(!1!==n&&(e.pos+=a+i+1),o+s.slice(0,i))},r=function(e){let r=/^#\?(\S+)/,i=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,a=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,o=/^\s*FORMAT=(\S+)\s*$/,s=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,c={valid:0,string:``,comments:``,programtype:`RGBE`,format:``,gamma:1,exposure:1,width:0,height:0},l,u;for((e.pos>=e.byteLength||!(l=n(e)))&&t(1,`no header found`),(u=l.match(r))||t(3,`bad initial token`),c.valid|=1,c.programtype=u[1],c.string+=l+`
`;l=n(e),!1!==l;)if(c.string+=l+`
`,l.charAt(0)===`#`)c.comments+=l+`
`;else if((u=l.match(i))&&(c.gamma=parseFloat(u[1])),(u=l.match(a))&&(c.exposure=parseFloat(u[1])),(u=l.match(o))&&(c.valid|=2,c.format=u[1]),(u=l.match(s))&&(c.valid|=4,c.height=parseInt(u[1],10),c.width=parseInt(u[2],10)),c.valid&2&&c.valid&4)break;return c.valid&2||t(3,`missing format specifier`),c.valid&4||t(3,`missing image size specifier`),c},i=function(e,n,r){let i=n;if(i<8||i>32767||e[0]!==2||e[1]!==2||e[2]&128)return new Uint8Array(e);i!==(e[2]<<8|e[3])&&t(3,`wrong scanline width`);let a=new Uint8Array(4*n*r);a.length||t(4,`unable to allocate buffer space`);let o=0,s=0,c=4*i,l=new Uint8Array(4),u=new Uint8Array(c),d=r;for(;d>0&&s<e.byteLength;){s+4>e.byteLength&&t(1),l[0]=e[s++],l[1]=e[s++],l[2]=e[s++],l[3]=e[s++],(l[0]!=2||l[1]!=2||(l[2]<<8|l[3])!=i)&&t(3,`bad rgbe scanline format`);let n=0,r;for(;n<c&&s<e.byteLength;){r=e[s++];let i=r>128;if(i&&(r-=128),(r===0||n+r>c)&&t(3,`bad scanline data`),i){let t=e[s++];for(let e=0;e<r;e++)u[n++]=t}else u.set(e.subarray(s,s+r),n),n+=r,s+=r}let f=i;for(let e=0;e<f;e++){let t=0;a[o]=u[e+t],t+=i,a[o+1]=u[e+t],t+=i,a[o+2]=u[e+t],t+=i,a[o+3]=u[e+t],o+=4}d--}return a},a=function(e,t,n,r){let i=2**(e[t+3]-128)/255;n[r+0]=e[t+0]*i,n[r+1]=e[t+1]*i,n[r+2]=e[t+2]*i,n[r+3]=1},o=function(e,t,n,r){let i=2**(e[t+3]-128)/255;n[r+0]=to.toHalfFloat(Math.min(e[t+0]*i,65504)),n[r+1]=to.toHalfFloat(Math.min(e[t+1]*i,65504)),n[r+2]=to.toHalfFloat(Math.min(e[t+2]*i,65504)),n[r+3]=to.toHalfFloat(1)},c=new Uint8Array(e);c.pos=0;let l=r(c),u=l.width,d=l.height,f=i(c.subarray(c.pos),u,d),p,m,h;switch(this.type){case g:h=f.length/4;let e=new Float32Array(h*4);for(let t=0;t<h;t++)a(f,t*4,e,t*4);p=e,m=g;break;case _:h=f.length/4;let t=new Uint16Array(h*4);for(let e=0;e<h;e++)o(f,e*4,t,e*4);p=t,m=_;break;default:throw Error(`THREE.HDRLoader: Unsupported type: `+this.type)}return{width:u,height:d,data:p,header:l.string,gamma:l.gamma,exposure:l.exposure,type:m,colorSpace:pt,minFilter:s,magFilter:s,generateMipmaps:!1,flipY:!0}}setDataType(e){return this.type=e,this}},l2=[`asphalt`,`plaster`,`tiles`,`metal`,`thatch`,`palmbark`,`bark`,`wood`,`rock`,`concrete`],u2;function d2(e,n){let r=e.width,i=Math.round(e.height/r),a=document.createElement(`canvas`);a.width=r,a.height=e.height;let o=a.getContext(`2d`,{willReadFrequently:!0});o.drawImage(e,0,0);let c=new dr(new Uint8Array(o.getImageData(0,0,r,e.height).data.buffer),r,r,i);return c.format=T,c.wrapS=c.wrapT=t,c.generateMipmaps=!0,c.minFilter=l,c.magFilter=s,c.anisotropy=Math.max(4,Y.aniso/2),n&&(c.colorSpace=ft),c.needsUpdate=!0,c}var f2=[];function p2(e){for(let t of f2){let n=Math.max(Math.abs(t.x-e.x),Math.abs(t.z-e.z))-t.r>Y.hills*Y.ease;t.fine.visible=!n,t.far.visible=n}}var m2=`float h21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
  float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h21(i), h21(i + vec2(1., 0.)), f.x), mix(h21(i + vec2(0., 1.)), h21(i + vec2(1., 1.)), f.x), f.y); }`;function h2(e=!1){let t=new wf({roughness:1,metalness:0,vertexColors:!0});return t.onBeforeCompile=t=>{t.uniforms.gMap={value:u2.ground},t.uniforms.gNor={value:u2.groundN},t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec4 aW; varying vec4 vW; varying vec3 vWp; varying vec3 vWn;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vW = aW; vWp = position; vWn = normal;`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
      precision highp sampler2DArray; uniform sampler2DArray gMap, gNor; varying vec4 vW; varying vec3 vWp; varying vec3 vWn; vec3 gN; float gR; ${m2}
      void layer(float l, float w, float sc, inout vec3 c, inout vec3 n){ if (w < .02) return; vec2 uv = vWp.xz * sc; c += texture(gMap, vec3(uv, l)).rgb * w; n += texture(gNor, vec3(uv, l)).rgb * w; }`).replace(`#include <map_fragment>`,`
      float dist = length(vViewPosition); float m1 = vn(vWp.xz * .11), m2 = vn(vWp.xz * .9 + 7.);
      vec4 w = max(vW, 0.); w += (vec4(m2, 1. - m2, m1, 1. - m1) - .5) * .7 * smoothstep(0., .25, w) * smoothstep(1., .75, w); w = clamp(w, 0., 1.);
      float rest = max(0., 1. - w.x - w.y - w.z - w.w); float sum = rest + w.x + w.y + w.z + w.w; w /= sum; rest /= sum;
      vec3 gc = vec3(0.), gn = vec3(0.);
      layer(0., rest, .36, gc, gn); layer(1., w.x, .42, gc, gn); layer(2., w.y, .30, gc, gn); layer(3., w.z, .28, gc, gn); layer(4., w.w, .30, gc, gn);
      vec3 big = vec3(0.), bn = vec3(0.); layer(0., rest, .043, big, bn); layer(1., w.x, .051, big, bn); layer(2., w.y, .037, big, bn); layer(3., w.z, .045, big, bn); layer(4., w.w, .041, big, bn);
      gc = mix(gc, mix(gc, big, .5) * 1.0, smoothstep(6., 60., dist)); gc *= .74 + .52 * vn(vWp.xz * .035 + 3.) ;
      ${e?`float cn = vn(vWp.xz * .09) * .6 + vn(vWp.xz * .21) * .4; gc *= mix(1., .45 + cn * 1.0, rest); gn.xy += (vec2(cn - vn(vWp.xz * .09 + .12), cn - vn(vWp.xz * .09 - .12)) * 1.6) * rest;`:``}
      gN = vec3(gn.xy * 2. - 1., 1.); gR = gn.z; diffuseColor.rgb *= gc;`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = clamp(gR * 1.05, .3, 1.);`).replace(`#include <normal_fragment_maps>`,`vec3 wn = normalize(vWn); normal = normalize((viewMatrix * vec4(normalize(vec3(wn.x + gN.x * 1.1, wn.y, wn.z - gN.y * 1.1)), 0.)).xyz);`)},t.customProgramCacheKey=()=>`ground${e}`,t}function g2(e,t,n,r){if(t<9||n<9)return null;let i=[],a=[];for(let e=0;e<t-1;e+=4)i.push(e);i.push(t-1);for(let e=0;e<n-1;e+=4)a.push(e);a.push(n-1);let o=[],s=[],c=[],l=i.length,u=a.length;for(let e of a)for(let n of i)o.push(e*t+n),s.push(0);for(let e=0;e<u-1;e++)for(let t=0;t<l-1;t++){let n=e*l+t,r=n+1,i=n+l,a=i+1;c.push(n,i,r,r,i,a)}let d=[];for(let e=0;e<l;e++)d.push(e);for(let e=1;e<u;e++)d.push(e*l+l-1);for(let e=l-2;e>=0;e--)d.push((u-1)*l+e);for(let e=u-2;e>0;e--)d.push(e*l);let f=o.length;for(let e of d)o.push(o[e]),s.push(r*1.5);d.forEach((e,t)=>{let n=(t+1)%d.length,r=e,i=d[n],a=f+t,o=f+n;c.push(r,i,a,i,o,a)});let p=new bo;for(let[t,n]of Object.entries(e.attributes)){let e=n.itemSize,r=new Float32Array(o.length*e);o.forEach((i,a)=>{for(let o=0;o<e;o++)r[a*e+o]=n.array[i*e+o]-(t===`position`&&o===1?s[a]:0)}),p.setAttribute(t,new ao(r,e))}return p.setIndex(c),p.computeBoundingSphere(),p}function _2(e,t){let{x0:n,z0:r,nx:i,nz:a,cell:o}=e.layer,s=t.chunk??Y.tile,c=new pi,l=(t,n)=>e.h[Math.max(0,Math.min(n,a-1))*i+Math.max(0,Math.min(t,i-1))],u={w:[0,0,0,0],tint:new W};for(let e=0;e<a-1;e+=s)for(let d=0;d<i-1;d+=s){let f=Math.min(s,i-1-d)+1,p=Math.min(s,a-1-e)+1,m=f*p,h=new Float32Array(m*3),g=new Float32Array(m*3),_=new Float32Array(m*3),v=new Float32Array(m*4);for(let i=0;i<p;i++)for(let a=0;a<f;a++){let s=d+a,c=e+i,p=n+s*o,m=r+c*o,y=i*f+a,b=l(s,c),x=(l(s+1,c)-l(s-1,c))/(2*o),S=(l(s,c+1)-l(s,c-1))/(2*o),C=Math.hypot(x,1,S);u.tint.setRGB(1,1,1),t.mix(p,b,m,Math.hypot(x,S),u),t.hole&&p>t.hole.x0&&p<t.hole.x1&&m>t.hole.z0&&m<t.hole.z1&&(b-=t.hole.drop),h.set([p,b,m],y*3),g.set([-x/C,1/C,-S/C],y*3),_.set([u.tint.r,u.tint.g,u.tint.b],y*3),v.set(u.w,y*4)}let y=new Uint16Array((f-1)*(p-1)*6),b=0;for(let e=0;e<p-1;e++)for(let t=0;t<f-1;t++){let n=e*f+t,r=n+1,i=n+f,a=i+1;y.set([n,i,r,r,i,a],b),b+=6}let x=new bo;x.setAttribute(`position`,new ao(h,3)),x.setAttribute(`normal`,new ao(g,3)),x.setAttribute(`color`,new ao(_,3)),x.setAttribute(`aW`,new ao(v,4)),x.setIndex(new ao(y,1)),x.computeBoundingSphere();let S=new K(x,t.material);S.name=`terrain`,S.receiveShadow=!0,S.matrixAutoUpdate=!1,c.add(S);let C=g2(x,f,p,o);if(C){let i=new K(C,t.material);i.name=`terrain`,i.receiveShadow=!1,i.matrixAutoUpdate=!1,i.visible=!1,c.add(i),f2.push({fine:S,far:i,x:n+(d+f/2)*o,z:r+(e+p/2)*o,r:Math.max(f,p)*o/2})}}return c}var v2=(e,t)=>{let n=e*Math.PI/180,r=t*Math.PI/180;return new H(Math.sin(n)*Math.cos(r),Math.sin(r),-Math.cos(n)*Math.cos(r))},y2={golden:{name:`Golden morning`,sun:v2(118,27),sunColour:0xffc98a,sunPower:5.4,sunU:.5999,fog:[.5,.55,.56],glow:[1.05,.66,.3],haze:42e-5,ambSky:[.5,.62,.74],ambGround:[.24,.22,.13],env:1.25,wet:.55,exposure:1.1,lift:[0,.004,.01],gain:[1.05,1,.94],sat:1.12},day:{name:`Blue sky midday`,sun:v2(205,56),sunColour:0xfff0d8,sunPower:5.2,sunU:.595,fog:[.5,.6,.74],glow:[.35,.3,.22],haze:22e-5,ambSky:[.56,.68,.9],ambGround:[.26,.26,.16],env:1.15,wet:.1,exposure:.95,lift:[0,.002,.006],gain:[1.02,1,.98],sat:1.14},sunset:{name:`Sunset`,sun:v2(268,15),sunColour:0xff9a5c,sunPower:4.8,sunU:.6055,fog:[.44,.4,.5],glow:[1,.42,.24],haze:45e-5,ambSky:[.5,.5,.7],ambGround:[.22,.17,.15],env:1.25,wet:.45,exposure:1.2,lift:[.008,.002,.014],gain:[1.05,.97,.98],sat:1.12}},b2=typeof matchMedia<`u`&&matchMedia(`(pointer: coarse)`).matches&&navigator.maxTouchPoints>0,x2=y2.golden,S2={value:0},C2=e=>`vec3(${e.map(e=>e.toFixed(5)).join(`,`)})`;function w2(e,t){let{width:n,height:r}=e.image,i=e.image.data,a=i.slice(),o=Math.round((t%1+1)%1*n);for(let e=0;e<r;e++)for(let t=0;t<n;t++){let r=(e*n+t)*4,s=(e*n+(t-o+n)%n)*4;for(let e=0;e<4;e++)i[r+e]=a[s+e]}e.needsUpdate=!0}function T2(e,t){let n=Math.atan2(x2.sun.z,x2.sun.x)/(Math.PI*2)+.5-x2.sunU;w2(u2.env,n);let r=new lg(t);e.environment=r.fromEquirectangular(u2.env).texture,r.dispose(),e.environmentIntensity=x2.env,e.fog=new xi(new W().setRGB(...x2.fog),1,2e4);let i=new Sf({side:1,depthWrite:!1,fog:!1,uniforms:{map:{value:u2.sky}},vertexShader:`varying vec3 vd; void main(){ vd = position; gl_Position = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.); gl_Position.z = gl_Position.w * .99999; }`,fragmentShader:`uniform sampler2D map; varying vec3 vd;
      void main(){ vec3 d = normalize(vd); float el = asin(clamp(d.y, -1., 1.)) / 3.14159265;
        float u = atan(d.z, d.x) / 6.2831853 + .5 - ${n.toFixed(6)}, v = 1. - (.5 - max(el, .004)) / .54;
        vec3 e = pow(textureLod(map, vec2(fract(u), v), 0.).rgb, vec3(2.2)); vec3 c = e / max(1. - e, .06);
        float s = max(dot(d, ${C2(x2.sun.toArray())}), 0.);
        vec3 air = ${C2(x2.fog)} + ${C2(x2.glow)} * (pow(s, 10.) * .75 + s * s * .22);
        c = mix(c, air, exp(-max(el, 0.) * 26.) * .92);                                   // the horizon melts into the haze
        c += ${C2(new W(x2.sunColour).toArray())} * (smoothstep(.99985, .99995, s) * 60. + pow(s, 700.) * 2.5 + pow(s, 60.) * .35);
        gl_FragColor = vec4(c, 1.); }`}),a=new K(new df(100,48,24),i);a.frustumCulled=!1,a.renderOrder=-1,e.add(a)}function E2(e){let t=new xm(x2.sunColour,x2.sunPower);t.castShadow=!0,t.shadow.mapSize.setScalar(Y.shadow);let n=t.shadow.camera,r=Y.shadowR;return n.left=-r,n.right=r,n.top=r,n.bottom=-r,n.near=10,n.far=700,t.shadow.bias=-5e-4,t.shadow.normalBias=.05,t.shadow.radius=2.2,e.add(t,t.target),{sun:t}}var e4=new _n,t4=new H;function n4(e,t){let n=Y.shadowR*2/e.shadow.mapSize.x;e4.setFromRotationMatrix(new U().lookAt(x2.sun,new H,fi.DEFAULT_UP)),t4.copy(t).applyQuaternion(e4.clone().invert()),t4.x=Math.round(t4.x/n)*n,t4.y=Math.round(t4.y/n)*n,t4.applyQuaternion(e4),e.target.position.copy(t4),e.position.copy(t4).addScaledVector(x2.sun,350),e.target.updateMatrixWorld()}var r4=2.4;function i4(e,t){let n=new wf({roughness:.9,metalness:0,map:u2.map.asphalt,normalMap:u2.nor.asphalt});return n.alphaToCoverage=!0,n.alphaTest=.5,n.polygonOffset=!0,n.polygonOffsetFactor=-3,n.polygonOffsetUnits=-3,n.onBeforeCompile=n=>{n.uniforms.gMap={value:u2.ground},n.uniforms.gNor={value:u2.groundN},n.uniforms.uT=S2,n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec3 aRoad; varying vec3 vR; varying vec3 vWn;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vR = aRoad; vWn = normal;`),n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`#include <common>
      precision highp sampler2DArray; uniform sampler2DArray gMap, gNor; uniform float uT; varying vec3 vR; varying vec3 vWn; vec3 rN; float rR; ${m2}`).replace(`#include <map_fragment>`,`
      float x = vR.x, s = vR.y, bend = vR.z, ax = abs(x), H = ${e.toFixed(2)}; float town = smoothstep(${(t-60).toFixed(1)}, ${t.toFixed(1)}, s);
      float n1 = vn(vec2(x * .8, s * .35)), n2 = vn(vec2(x * 3.1, s * 2.7)), n3 = vn(vec2(x * .22 + 9., s * .045));
      // the same stones never line up twice: two turned copies of the scan, swapped over in blotches
      vec2 ua = vec2(x, s) / 2.3, ub = mat2(.8, .6, -.6, .8) * vec2(x, s) / 2.9 + .37; float sw = smoothstep(.42, .58, vn(vec2(x, s) * .9) * .7 + vn(vec2(x, s) * 3.) * .3);
      vec3 c = mix(texture2D(map, ua).rgb, texture2D(map, ub).rgb, sw), tn = mix(texture2D(normalMap, ua).rgb, texture2D(normalMap, ub).rgb, sw);
      float lumi = dot(c, vec3(.33)); c = mix(vec3(lumi), c, .55) * 2.15; rN = vec3((tn.xy * 2. - 1.) * 1.35, 1.); rR = tn.z * .92 + .06;
      c *= .80 + .40 * vn(vec2(x * .5, s * .13)); c *= mix(vec3(1.05, 1.02, .97), vec3(.84, .86, .90), n3); float grit = h21(floor(vec2(x, s) * 90.)); c *= .93 + .14 * grit;                    // sun bleached here, darker there
      // cracks: fine crazing where the road is tired, and a few long ones across it, some sealed with a shiny line of tar
      float tired = smoothstep(.60, .74, vn(vec2(x * .30 + 31., s * .085)) * .75 + n1 * .25), near = 1. - smoothstep(.02, .07, fwidth(x));
      if (tired > .01) { vec2 q = vec2(x, s) * 2.1 + vec2(n2, vn(vec2(s, x) * 2.3)) * .7, iq = floor(q), fq = fract(q); float f1 = 9., f2 = 9.; for (int i = -1; i <= 1; i++) for (int j = -1; j <= 1; j++) { vec2 o = vec2(float(i), float(j)), hq = vec2(h21(iq + o), h21(iq + o + 17.3)); float dq = length(o + hq - fq); if (dq < f1) { f2 = f1; f1 = dq; } else f2 = min(f2, dq); } float cr = smoothstep(.055, .012, f2 - f1) * tired; c *= 1. - cr * .62; rR = mix(rR, 1., cr * .5); }
      float row = floor(s / 13.), rk = h21(vec2(row, 7.)), at = (row + .2 + rk * .6) * 13. + (vn(vec2(x * .55, row)) - .5) * 1.3 + (vn(vec2(x * 2.6, row)) - .5) * .35 + (vn(vec2(x * 11., row)) - .5) * .09, dl = abs(s - at); float seal = step(.72, rk), has = step(.38, rk);
      c *= 1. - has * (1. - seal) * smoothstep(.022, .006, dl) * .6 * (.4 + .6 * near); float tar = has * seal * smoothstep(.034, .022, dl + n2 * .012); c = mix(c, vec3(.012), tar * .7); rR = mix(rR, .28, tar); rN.xy *= 1. - tar;
      // black rubber where tuk tuks brake for the bends
      float skid = smoothstep(.55, .75, vn(vec2(floor(s / 23.) * 3.7, 2.))) * bend; float ln = min(abs(ax - 1.25 - .25 * vn(vec2(s * .08, 3.))), abs(ax - 2.7 - .2 * vn(vec2(s * .09, 8.)))); c *= 1. - skid * smoothstep(.11, .05, ln) * .45 * smoothstep(.2, .6, vn(vec2(x * 14., s * .3)));
      // rectangles of newer tar where the road was dug up
      vec2 cell = vec2(floor(x / 2.7 + .5), floor(s / 11.)); float rq = h21(cell + 3.); vec2 pq = vec2(fract(x / 2.7 + .5), fract(s / 11.));
      float patchM = step(.80, rq) * smoothstep(.04, .06, pq.x) * smoothstep(.96, .94, pq.x) * smoothstep(.1 + rq * .2, .11 + rq * .2, pq.y + n2 * .01) * smoothstep(.9, .89, pq.y + n2 * .01);
      c = mix(c, c * .62 + .004, patchM * .8);
      float track = exp(-pow((ax - 1.05) / .42, 2.)) + exp(-pow((ax - 2.75) / .42, 2.)); c *= 1. - track * .13; rR -= track * .10;
      // paint, worn away by tyres and rain
      float wear = smoothstep(.22, .62, n1 * .55 + n2 * .55); float aa = max(fwidth(x), .012);
      float edge = smoothstep(.065 + aa, .065 - aa, abs(ax - (H - .34)));
      float dash = mix(smoothstep(.0, .02, fract(s / 9.) - .02) * smoothstep(.36, .34, fract(s / 9.)), 1., step(.45, bend));
      float mid = smoothstep(.06 + aa, .06 - aa, abs(x)) * dash;
      c = mix(c, vec3(.66, .66, .62), edge * wear * .85); c = mix(c, vec3(.78, .47, .06), mid * wear * .9); rR = mix(rR, .55, max(edge, mid) * wear * .7);
      // dirt and leaves creep in from the sides
      float e = H - ax + (n1 - .5) * 1.5 + (n2 - .5) * .5; float dirt = smoothstep(.75, -.25, e);
      vec2 gu = vec2(x, s); vec3 leaf = texture(gMap, vec3(gu * .36, 0.)).rgb, clay = texture(gMap, vec3(gu * .3, 2.)).rgb, slab = texture(gMap, vec3(gu * .3, 3.)).rgb, grass = texture(gMap, vec3(gu * .42, 1.)).rgb;
      vec3 side = mix(mix(clay, leaf, smoothstep(.3, .6, n3)), grass, smoothstep(.55, .8, n1) * .8 * smoothstep(-.6, -1.6, e)); side = mix(side, slab, town);
      vec3 sn = texture(gNor, vec3(gu * .3, town > .5 ? 3. : 2.)).rgb;
      c = mix(c, side, dirt); rN = mix(rN, vec3(sn.xy * 2. - 1., 1.), dirt); rR = mix(rR, .95, dirt);
      float dust = smoothstep(1.7, .2, e) * n2 * .55 * (1. - town * .7); c = mix(c, clay * .9, dust);
      // rain left in the low spots
      float wet = smoothstep(.60 - ${x2.wet.toFixed(2)} * .16, .74, vn(vec2(x * .33 + 4., s * .11)) * .72 + n1 * .28) * ${x2.wet.toFixed(2)} * (1. - dirt * .4);
      float pool = smoothstep(.45, .7, wet); c *= 1. - wet * .52; rR = mix(rR, .34, wet); rR = mix(rR, .045, pool); rN.xy *= 1. - pool * .97;
      float fade = 1. - smoothstep(-1.1, -2.1, H - ax + (n1 - .5) * 1.7 + (n2 - .5) * .9);
      diffuseColor = vec4(c, fade);`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = clamp(rR, .04, 1.);`).replace(`#include <normal_fragment_maps>`,`vec3 wn = normalize(vWn); vec3 along = normalize(cross(wn, vec3(vTx.x, 0., vTx.y))), acr = cross(along, wn); normal = normalize((viewMatrix * vec4(normalize(wn + acr * rN.x * .8 + along * rN.y * .8), 0.)).xyz);`).replace(`varying vec3 vWn;`,`varying vec3 vWn; varying vec2 vTx;`),n.vertexShader=n.vertexShader.replace(`attribute vec3 aRoad;`,`attribute vec3 aRoad; attribute vec2 aAcross; varying vec2 vTx;`).replace(`vR = aRoad;`,`vR = aRoad; vTx = aAcross;`)},n}var a4=2,o4=e=>[-e-r4,-e-1.1,-e,-e/2,0,e/2,e,e+1.1,e+r4],s4=null,c4=[];function l4(e,t){let n=c4,r=n.length;if(!s4||t<n[0]||t>n[r-1])return null;let i=Math.max(0,Math.min(s4.length/r-1.001,e/a4)),a=Math.floor(i),o=i-a,s=0;for(;s<r-2&&t>n[s+1];)s++;let c=(t-n[s])/(n[s+1]-n[s]),l=s4[a*r+s]*(1-c)+s4[a*r+s+1]*c,u=s4[(a+1)*r+s]*(1-c)+s4[(a+1)*r+s+1]*c;return l*(1-o)+u*o}function u4(e,t,n){let r=new pi,i=e.width/2,a=a4,o=c4=o4(i),s=Math.ceil(e.length/a)+1,c=new H,l=new H;s4=new Float32Array(s*o.length);for(let u=0;u<s-1;u+=60){let d=Math.min(s-1,u+60),f=[],p=[],m=[],h=[];for(let n=u;n<=d;n++){let r=Math.min(n*a,e.length);e.pointAt(r,c),e.rightAt(r,l);let s=e.tangentAt(r-12),g=e.tangentAt(r+12),_=Math.min(1,Math.abs(Math.atan2(s.x*g.z-s.z*g.x,s.x*g.x+s.z*g.z))*2.2);o.forEach((e,a)=>{let s=c.x+l.x*e,g=c.z+l.z*e,v=Math.abs(e)-i,y=.06-.05*(e/i)**2*(v<=0),b=c.y+.05+y;if(v>0){let e=t(s,g)+.05,n=v/r4;b=Math.max(e,(c.y+.06)*(1-n)+e*n)}if(s4[n*o.length+a]=b,f.push(s,b,g),p.push(e,r,_),m.push(l.x,l.z),n<d&&a<o.length-1){let e=(n-u)*o.length+a,t=e+o.length;h.push(e,e+1,t,e+1,t+1,t)}})}let g=new bo;g.setAttribute(`position`,new G(f,3)),g.setAttribute(`aRoad`,new G(p,3)),g.setAttribute(`aAcross`,new G(m,2)),g.setAttribute(`uv`,new G(new Float32Array(f.length/3*2),2)),g.setIndex(h),g.computeVertexNormals();let _=new K(g,n);_.name=`road`,_.receiveShadow=!0,r.add(_)}return r}function d4(e,t,n=.06,r=2,i){let a=Math.ceil(e.length/r)+1,o=new Float32Array(a*2*3),s=new Float32Array(a*2*2),c=new H,l=new H;for(let i=0;i<a;i++){let a=Math.min(i*r,e.length);e.pointAt(a,c),e.rightAt(a,l);for(let e=0;e<2;e++){let r=(e===0?-.5:.5)*t,u=(i*2+e)*3;o[u]=c.x+l.x*r,o[u+1]=c.y+n,o[u+2]=c.z+l.z*r,s[(i*2+e)*2]=e*t/4,s[(i*2+e)*2+1]=a/4}}let u=[];for(let e=0;e<a-1;e++){let t=e*2,n=t+1,r=t+2,i=t+3;u.push(t,n,r,n,i,r)}let d=new bo;d.setAttribute(`position`,new ao(o,3)),d.setAttribute(`uv`,new ao(s,2)),d.setIndex(u),d.computeVertexNormals();let f=new K(d,i??new Ef({color:5592405}));return f.name=`road`,f.receiveShadow=!0,f}function f4(e,t,n,r,i){let a=new pi,o={paved:{pos:[],uv:[],idx:[]},dirt:{pos:[],uv:[],idx:[]}};for(let r of e){let e=n(r.kind);if(e<2.5)continue;let i=r.kind===`track`?o.dirt:o.paved,a=[];for(let e=0;e<r.pts.length-1;e++){let[t,n]=r.pts[e],[i,o]=r.pts[e+1],s=Math.max(1,Math.ceil(Math.hypot(i-t,o-n)/3));for(let e=0;e<s;e++)a.push([t+(i-t)*e/s,n+(o-n)*e/s])}a.push(r.pts[r.pts.length-1]);let s=0,c=i.pos.length/3;for(let n=0;n<a.length;n++){let[r,o]=a[n],[l,u]=a[Math.max(0,n-1)],[d,f]=a[Math.min(a.length-1,n+1)],p=d-l,m=f-u,h=Math.hypot(p,m)||1;p/=h,m/=h,n&&(s+=Math.hypot(r-a[n-1][0],o-a[n-1][1]));for(let n of[-.5,.5]){let a=r-m*n*e,c=o+p*n*e,l=t(a,c);i.pos.push(a,(Number.isNaN(l)?0:l)+.04,c),i.uv.push((n+.5)*e/4.6,s/4.6)}if(n){let e=c+(n-1)*2;i.idx.push(e,e+1,e+2,e+1,e+3,e+2)}}}for(let[e,t]of Object.entries(o)){if(!t.pos.length)continue;let n=new bo;n.setAttribute(`position`,new G(t.pos,3)),n.setAttribute(`uv`,new G(t.uv,2)),n.setIndex(t.idx),n.computeVertexNormals();let o=new K(n,e===`dirt`?i:r);o.name=`sideroad`,o.receiveShadow=!0,a.add(o)}return a}var p4=new Map;function m4(e,t=1){let n=e.onBeforeCompile;e.onBeforeCompile=(r,i)=>{n.call(e,r,i),r.vertexShader=r.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vWw;`).replace(`#include <project_vertex>`,`#include <project_vertex>
      { vec4 wp = vec4(transformed, 1.);
      #ifdef USE_INSTANCING
        wp = instanceMatrix * wp;
      #endif
      vWw = (modelMatrix * wp).xyz; }`),r.fragmentShader=r.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vWw; ${m2}`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
        { float g = vn(vWw.xz * 1.3 + vWw.y * 2.1) * .6 + vn(vWw.xz * 5.1 + vWw.y * 7.) * .4; diffuseColor.rgb *= 1. - ${(.3*t).toFixed(2)} * smoothstep(.35, .85, g); roughnessFactor = clamp(roughnessFactor + (g - .5) * .3, .08, 1.); }`)};let r=e.customProgramCacheKey.bind(e);return e.customProgramCacheKey=()=>`${r()}w${t}`,e}function h4(e){let t=e=>{if(!e.isMeshLambertMaterial||e.onBeforeCompile!==Eo.prototype.onBeforeCompile)return e;let t=p4.get(e);if(t)return t;let n=e,r=m4(new wf({color:n.color,map:n.map,vertexColors:n.vertexColors,side:n.side,transparent:n.transparent,alphaTest:n.alphaTest,emissive:n.emissive,flatShading:n.flatShading,roughness:.78,metalness:0,polygonOffset:n.polygonOffset,polygonOffsetFactor:n.polygonOffsetFactor}));return p4.set(e,r),r};e.traverse(e=>{let n=e;n.isMesh&&(n.material=Array.isArray(n.material)?n.material.map(t):t(n.material),n.receiveShadow=!0)})}var g4=[],_4=new fo,v4=new Sc,y4=new U,b4=class{list;reach;vanish;group=new pi;near;far;at;world=null;r;shade=[0,0];constructor(e,t,n,r,i=40,a=320){this.list=r,this.reach=i,this.vanish=a;let o=(e,t)=>{let i=new vc(e,n,Math.max(1,r.length));return i.frustumCulled=!1,i.castShadow=t,i.receiveShadow=!0,i.count=0,this.group.add(i),i};this.near=o(e,!0),this.far=t?o(t,!0):null,this.at=r.map(e=>new H().setFromMatrixPosition(e)),e.boundingSphere||e.computeBoundingSphere(),this.r=e.boundingSphere.radius+e.boundingSphere.center.length(),g4.push(this),[this.near,this.far].forEach((e,t)=>{if(!e)return;let n=0;e.onBeforeShadow=()=>{n=e.count,e.count=this.shade[t]},e.onAfterShadow=()=>{e.count=n}})}update(e){if(!this.world){this.group.updateWorldMatrix(!0,!1),this.world=this.group.matrixWorld.clone();for(let e of this.at)e.applyMatrix4(this.world)}let t=0,n=0,r=this.reach*Y.props*Y.ease,i=this.vanish*Math.min(1.5,.4+.6*Y.props),a=Y.shadowR+this.r;for(let o of[!0,!1])this.list.forEach((s,c)=>{let l=this.at[c].distanceTo(e);l>i||l<a!==o||(_4.center.copy(this.at[c]),_4.radius=this.r+6,v4.intersectsSphere(_4)&&(l<r||!this.far?this.near.setMatrixAt(t++,s):this.far.setMatrixAt(n++,s)))}),o&&(this.shade=[t,n]);this.near.count=t,this.near.visible=t>0,t&&(this.near.instanceMatrix.needsUpdate=!0),this.far&&(this.far.count=n,this.far.visible=n>0,n&&(this.far.instanceMatrix.needsUpdate=!0))}};function x4(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new bo;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=S4(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=S4(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function S4(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new ao(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}function C4(e,t=1e-4){t=Math.max(t,2**-52);let n={},r=e.getIndex(),i=e.getAttribute(`position`),a=r?r.count:i.count,o=0,s=Object.keys(e.attributes),c=[],l=new Map,u=[],d=[`getX`,`getY`,`getZ`,`getW`],f=t*.5,p=10**Math.log10(1/t),m=f*p;for(let t=0;t<a;t++){let i=r?r.getX(t):t,a=``;for(let t=0,n=s.length;t<n;t++){let n=s[t],r=e.getAttribute(n),o=r.itemSize;for(let e=0;e<o;e++)a+=`${Math.trunc(r[d[e]](i)*p+m)},`}a in n?u.push(n[a]):(c.push(i),n[a]=o,u.push(o),o++)}let h=e.clone();for(let t in e.attributes)h.setAttribute(t,w4(e.attributes[t],c,l));for(let t in e.morphAttributes)h.morphAttributes[t]=e.morphAttributes[t].map(e=>w4(e,c,l));return h.setIndex(u),h}function w4(e,t,n=new Map){let r=e.isInterleavedBufferAttribute,i=r?e.data:e,a=r?i.stride:e.itemSize,o=r?n.get(i):void 0;if(o===void 0){let s=new i.array.constructor(t.length*a);for(let e=0;e<t.length;e++)for(let n=0;n<a;n++)s[e*a+n]=i.array[t[e]*a+n];(o=r?new i.constructor(s,a,i.meshPerAttribute):new e.constructor(s,e.itemSize,e.normalized,e.meshPerAttribute)).setUsage(i.usage),r&&n.set(i,o)}let s=r?new e.constructor(o,e.itemSize,e.offset,e.normalized):o;return s.name=e.name,r||(s.gpuType=e.gpuType),s}var T4=140,E4=[],e3=e=>{let t=e;return(t.isMeshLambertMaterial||e.isMeshStandardMaterial)&&!t.map&&!t.normalMap&&!t.transparent&&!t.alphaTest&&!t.polygonOffset&&e.onBeforeCompile===Eo.prototype.onBeforeCompile&&(!t.emissive||t.emissive.getHex()===0)};function t3(e,t=420){e.updateMatrixWorld(!0);let n=e.matrixWorld.clone().invert(),r=new Map,i=[],a=new Map,o=new H;e.traverse(e=>{let s=e;if(!s.isMesh||s.isInstancedMesh||s.isSkinnedMesh||s.name||!s.visible)return;s.geometry.boundingSphere||s.geometry.computeBoundingSphere();let c=s.geometry.boundingSphere;o.copy(c.center).applyMatrix4(s.matrixWorld);let l=c.radius*s.matrixWorld.getMaxScaleOnAxis();if(l>90)return;let u=Array.isArray(s.material)?s.material:[s.material];if(!u.every(e3)||Array.isArray(s.material)&&!s.geometry.groups.length){l<14&&E4.push({o:s,p:o.clone(),d:t+l*12});return}let d=s.geometry.index?s.geometry.toNonIndexed():s.geometry,f=d.attributes.position.count,p=new Float32Array(f*3),m=d.attributes.color,h=new W,g=Array.isArray(s.material)?s.geometry.groups:[{start:0,count:f,materialIndex:0}];for(let e of g){let t=u[e.materialIndex??0];if(!t)return;for(let n=e.start;n<Math.min(f,e.start+e.count);n++)h.copy(t.color),t.vertexColors&&m&&(h.r*=m.getX(n),h.g*=m.getY(n),h.b*=m.getZ(n)),p[n*3]=h.r,p[n*3+1]=h.g,p[n*3+2]=h.b}let _=new bo;_.setAttribute(`position`,d.attributes.position.clone()),u.some(e=>e.flatShading)||!d.attributes.normal?_.computeVertexNormals():_.setAttribute(`normal`,d.attributes.normal.clone()),_.setAttribute(`color`,new ao(p,3));let v=n.clone().multiply(s.matrixWorld);if(_.applyMatrix4(v),v.determinant()<0)for(let e of Object.values(_.attributes))for(let t=0;t<e.count;t+=3)for(let n=0;n<3;n++){let r=e.array[t*3+3+n];e.array[t*3+3+n]=e.array[t*3+6+n],e.array[t*3+6+n]=r}let y=u[0],b=y.isMeshStandardMaterial,x=`${y.side}|${b?`${y.roughness.toFixed(1)}|${y.metalness.toFixed(1)}`:`l`}`;a.has(x)||a.set(x,b?new wf({vertexColors:!0,side:y.side,roughness:y.roughness,metalness:y.metalness}):new Ef({vertexColors:!0,side:y.side}));let S=`${Math.floor(o.x/T4)},${Math.floor(o.z/T4)},${x},${s.castShadow}`;(r.get(S)??r.set(S,{g:[],m:a.get(x),shadow:s.castShadow}).get(S)).g.push(_),i.push(s)});for(let e of i)e.children.length?(e.geometry=new bo,e.visible=!0):e.removeFromParent();for(let t of r.values()){let n=new K(x4(t.g),t.m);n.castShadow=t.shadow,n.receiveShadow=!0,e.add(n)}}var n3=0,r3,i3,a3=new Map;function o3(e){let t=a3.get(e);if(t)return t;let n=r3.models[e];if(!n)throw Error(`no model ${e}`);let{nv:r,ni:i,lo:a,hi:o}=n,s=n.off,c=new Uint16Array(i3,s,r*4);s+=r*8;let l=new Int8Array(i3,s,r*4);s+=r*4;let u=new Uint8Array(i3,s,r*4);s+=r*4;let d=new Uint8Array(i3,s,r*4);s+=r*4;let f=new Uint16Array(i3,s,i),p=new Float32Array(r*3),m=new Float32Array(r*2);for(let e=0;e<r;e++){for(let t=0;t<3;t++)p[e*3+t]=a[t]+c[e*4+t]/65535*(o[t]-a[t]);m[e*2]=c[e*4+3],m[e*2+1]=l[e*4+3]/127}let h=new bo;return h.setAttribute(`position`,new ao(p,3)),h.setAttribute(`normal`,new ao(l,4,!0)),h.setAttribute(`aMat`,new ao(m,2)),h.setAttribute(`skinIndex`,new ao(u,4)),h.setAttribute(`skinWeight`,new ao(d,4,!0)),h.setIndex(new ao(f,1)),h.computeBoundingSphere(),a3.set(e,h),h}function s3(e,t={}){let n=new wf({roughness:.6,metalness:0,side:t.side??0}),r=[],i=[];for(let t=0;t<12;t++){let n=e[Math.min(t,e.length-1)],a=new W(n[0]);r.push(new cr(a.r,a.g,a.b,n[1])),i.push(n[2]??0)}return n.userData.pal=r,n.onBeforeCompile=e=>{e.uniforms.uPal={value:r},e.uniforms.uMet={value:i},Object.assign(e.uniforms,t.uniforms??{},t.seen?{uSeen:t.seen}:{}),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec2 aMat; varying vec2 vMat; varying vec3 vBind; ${t.head??``}`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vMat = aMat; vBind = position; ${t.vertex??``}`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform vec4 uPal[12]; uniform float uMet[12]; varying vec2 vMat; varying vec3 vBind; float gRough; float gMetal; ${t.seen?`uniform float uSeen;`:``} ${m2} ${t.head??``}`).replace(`#include <map_fragment>`,`${t.seen?`if (uSeen > .5 && smoothstep(1.5, 3.3, vViewPosition.z) < fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))) * .99 + .005) discard;`:``} int mi = int(vMat.x + .5); vec4 pc = uPal[mi]; vec3 pcol = pc.rgb; gRough = pc.a; gMetal = uMet[mi]; ${t.fragment??``}
        float gr = vn(vBind.xz * 7. + vBind.y * 5.) * .6 + vn(vBind.xy * 23. + vBind.z * 19.) * .4; pcol *= 1. - ${(t.grime??.2).toFixed(2)} * smoothstep(.45, .9, gr); gRough = clamp(gRough + (gr - .5) * .16, .04, 1.); diffuseColor.rgb = pcol;`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = gRough;`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor = gMetal;`).replace(`#include <aomap_fragment>`,`reflectedLight.indirectDiffuse *= vMat.y; reflectedLight.indirectSpecular *= vMat.y * vMat.y; reflectedLight.directDiffuse *= mix(.55, 1., vMat.y);`)},n.customProgramCacheKey=()=>`paint${t.key??``}`,n}function c3(e,t,n=1){let r=e.attributes.position.count,i=new Float32Array(r*2);for(let e=0;e<r;e++)i[e*2]=t,i[e*2+1]=n;return e.setAttribute(`aMat`,new ao(i,2)),e.attributes.uv&&e.deleteAttribute(`uv`),e.index?e.toNonIndexed():e}function l3(e,t,n){let r=o3(e),i=r.attributes.position.count,a=r.attributes.aMat,o=r.attributes.position,s=new Uint8Array(i*4),c=new Uint8Array(i*4),l=t.map(e=>new W(e[0])),u=new W;for(let e=0;e<i;e++){let r=Math.min(a.getX(e),t.length-1);u.copy(l[r]),n?.(o.getX(e),o.getY(e),o.getZ(e),r,u),s[e*4]=Math.sqrt(u.r)*255,s[e*4+1]=Math.sqrt(u.g)*255,s[e*4+2]=Math.sqrt(u.b)*255,c[e*4]=t[r][1]*255,c[e*4+1]=(t[r][2]??0)*255,c[e*4+2]=Math.max(0,a.getY(e))*255}let d=new bo;return d.setAttribute(`position`,o),d.setAttribute(`normal`,r.attributes.normal),d.setAttribute(`aCol`,new ao(s,4,!0)),d.setAttribute(`aSurf`,new ao(c,4,!0)),d.setAttribute(`aBi`,r.attributes.skinIndex),d.setAttribute(`aBw`,r.attributes.skinWeight),d.setIndex(r.index),d.boundingSphere=r.boundingSphere,d}function u3(e){let t=new wf;return t.onBeforeCompile=t=>{Object.assign(t.uniforms,e.uniforms??{}),t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec4 aCol; attribute vec4 aSurf; varying vec3 vC; varying vec3 vS; varying vec3 vB; ${e.head??``}`).replace(`#include <beginnormal_vertex>`,`#include <beginnormal_vertex>
${e.normal??``}`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vC = aCol.rgb * aCol.rgb; vS = aSurf.rgb; vB = position; ${e.vertex??``}`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vC; varying vec3 vS; varying vec3 vB; ${m2}`).replace(`#include <map_fragment>`,`float gr = vn(vB.xz * 5. + vB.y * 4.) * .6 + vn(vB.xy * 17. + vB.z * 13.) * .4; diffuseColor.rgb = vC * (1. - ${(e.grime??.2).toFixed(2)} * smoothstep(.45, .95, gr));`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = clamp(vS.x + (gr - .5) * .14, .04, 1.);`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor = vS.y;`).replace(`#include <aomap_fragment>`,`reflectedLight.indirectDiffuse *= vS.z; reflectedLight.indirectSpecular *= vS.z * vS.z; reflectedLight.directDiffuse *= mix(.6, 1., vS.z);`)},t.customProgramCacheKey=()=>`coat${e.key}`,t}var d3=u3({key:`animal`,grime:.35}),f3=new W(0xa88376),p3=(e=0)=>l3(`elephant.${e}`,[[6971995,.92],[0xb89a8e,.8],[0xd8ceb8,.5],[1445643,.15]],(e,t,n,r,i)=>{if(r)return;let a=(n>1.95&&t>1.2?.28:Math.abs(e)>.55&&n>.6&&t>1.7?.22:0)*(.5+.5*Math.sin(e*41+t*57)*Math.sin(t*33+n*47));i.lerp(f3,a),i.multiplyScalar(t<.6?.8:1)}),m3=(e=0)=>l3(`tiger.${e}`,[[0xd07a24,.45],[0xf0e8da,.5],[1380621,.3],[0xb3aa9a,.85]],(e,t,n,r,i)=>{if(r)return;let a=t-1.2;a<.78+Math.abs(e)*.4&&Math.abs(e)<.16&&a>.6&&i.set(0xf0e8da),n>1.42&&a<1.5&&i.set(0xf0e8da),Math.sin(n*15+Math.sin(a*6+e*4)*1.6+(a<.7?a*16:0))>.55&&i.set(1511950)}),h3=(e=0xeeebe4)=>l3(`rabbit.0`,[[e,.95],[e,.95],[e,.95],[1707788,.15]]),g3=(e,t)=>l3(`dog.0`,[[e,.95],[e,.95],[e,.95],[854537,.2]],(e,n,r,i,a)=>{i||(Math.sin(e*13+1)+Math.sin(n*9+r*11)>.9&&a.set(t),(n<.08||r>.1&&Math.abs(e)<.05&&n<.55)&&a.lerp(new W(0xe8dcc4),.6))}),X={jungle:0,forest:10,residential:20,farm:30,grass:40,water:50,bare:60,parking:70,sideRoad:100,mainRoad:110,verge:120,building:130},_3={forest:X.forest,wood:X.forest,scrub:X.forest,nature_reserve:X.forest,residential:X.residential,commercial:X.residential,retail:X.residential,industrial:X.residential,religious:X.residential,construction:X.bare,farmland:X.farm,orchard:X.farm,plantation:X.farm,meadow:X.grass,grass:X.grass,grassland:X.grass,park:X.grass,garden:X.grass,pitch:X.grass,golf_course:X.grass,water:X.water,reservoir:X.water,basin:X.water,wetland:X.grass,beach:X.bare,sand:X.bare,bare_rock:X.bare,quarry:X.bare},v3={motorway:12,trunk:11,primary:10,secondary:9,tertiary:7,unclassified:5.5,residential:5,living_street:4,service:3.5,track:3,path:1.5,footway:1.5,cycleway:2,steps:1.5},y3=e=>v3[e]??0,b3=class{res=2.5;w;h;x0;z0;code;constructor(e,t){let n=e.near.layer;this.x0=n.x0,this.z0=n.z0,this.w=Math.ceil((n.nx-1)*n.cell/this.res),this.h=Math.ceil((n.nz-1)*n.cell/this.res);let r=document.createElement(`canvas`);r.width=this.w,r.height=this.h;let i=r.getContext(`2d`,{willReadFrequently:!0});i.imageSmoothingEnabled=!1;let a=e=>(e-this.x0)/this.res,o=e=>(e-this.z0)/this.res,s=e=>`rgb(${e},0,0)`;i.fillStyle=s(X.jungle),i.fillRect(0,0,this.w,this.h);let c=e.world.landuse.filter(e=>_3[e.kind]!==void 0).map(e=>({v:_3[e.kind],poly:e.poly,area:Math.abs(x3(e.poly))})).sort((e,t)=>t.area-e.area);for(let e of c)i.fillStyle=s(e.v),S3(i,e.poly,a,o);i.lineCap=`round`,i.lineJoin=`round`;let l=(e,t,n)=>{i.strokeStyle=s(n),i.lineWidth=t/this.res,i.beginPath(),e.forEach((e,t)=>t?i.lineTo(a(e.x),o(e.z)):i.moveTo(a(e.x),o(e.z))),i.stroke()},u=t.pts.map(e=>({x:e.x,z:e.z}));l(u,t.width+9,X.verge);for(let t of e.world.roads){let e=y3(t.kind);e>=3&&l(t.pts.map(([e,t])=>({x:e,z:t})),e+3,X.verge)}for(let t of e.world.roads){let e=y3(t.kind);e>0&&l(t.pts.map(([e,t])=>({x:e,z:t})),e,X.sideRoad)}l(u,t.width,X.mainRoad);for(let t of e.world.buildings)i.fillStyle=s(X.building),S3(i,t.poly,a,o);let d=i.getImageData(0,0,this.w,this.h).data;this.code=new Uint8Array(this.w*this.h);for(let e=0;e<this.code.length;e++)this.code[e]=d[e*4];this.roadDist=C3(this.code,this.w,this.h,e=>e===X.mainRoad,this.res),this.anyRoadDist=C3(this.code,this.w,this.h,e=>e===X.mainRoad||e===X.sideRoad||e===X.building,this.res)}roadDist;anyRoadDist;addTrack(e,t){for(let n=0;n<e.length-1;n++){let r=e[n],i=e[n+1],a=Math.ceil(Math.hypot(i.x-r.x,i.z-r.z)/(this.res*.5));for(let e=0;e<=a;e++){let n=r.x+(i.x-r.x)*e/a,o=r.z+(i.z-r.z)*e/a,s=Math.ceil(t/2/this.res),c=Math.floor((n-this.x0)/this.res),l=Math.floor((o-this.z0)/this.res);for(let e=-s;e<=s;e++)for(let n=-s;n<=s;n++){let r=c+n,i=l+e;r<0||i<0||r>=this.w||i>=this.h||Math.hypot(n,e)*this.res>t/2||this.code[i*this.w+r]!==X.mainRoad&&(this.code[i*this.w+r]=X.sideRoad)}}}this.anyRoadDist=C3(this.code,this.w,this.h,e=>e===X.mainRoad||e===X.sideRoad||e===X.building,this.res)}distToRoad(e,t){let n=Math.floor((e-this.x0)/this.res),r=Math.floor((t-this.z0)/this.res);return n<0||r<0||n>=this.w||r>=this.h?9999:this.roadDist[r*this.w+n]}clearance(e,t){let n=Math.floor((e-this.x0)/this.res),r=Math.floor((t-this.z0)/this.res);return n<0||r<0||n>=this.w||r>=this.h?9999:this.anyRoadDist[r*this.w+n]}at(e,t){let n=Math.floor((e-this.x0)/this.res),r=Math.floor((t-this.z0)/this.res);return n<0||r<0||n>=this.w||r>=this.h?X.jungle:this.code[r*this.w+n]}};function x3(e){let t=0;for(let n=0;n<e.length;n++){let[r,i]=e[n],[a,o]=e[(n+1)%e.length];t+=r*o-a*i}return t/2}function S3(e,t,n,r){e.beginPath(),t.forEach(([t,i],a)=>a?e.lineTo(n(t),r(i)):e.moveTo(n(t),r(i))),e.closePath(),e.fill()}function C3(e,t,n,r,i){let a=new Float32Array(t*n).fill(1e9);for(let t=0;t<a.length;t++)r(e[t])&&(a[t]=0);let o=i,s=i*Math.SQRT2;for(let e=0;e<n;e++)for(let n=0;n<t;n++){let r=e*t+n,i=a[r];n>0&&(i=Math.min(i,a[r-1]+o)),e>0&&(i=Math.min(i,a[r-t]+o),n>0&&(i=Math.min(i,a[r-t-1]+s)),n<t-1&&(i=Math.min(i,a[r-t+1]+s))),a[r]=i}for(let e=n-1;e>=0;e--)for(let r=t-1;r>=0;r--){let i=e*t+r,c=a[i];r<t-1&&(c=Math.min(c,a[i+1]+o)),e<n-1&&(c=Math.min(c,a[i+t]+o),r<t-1&&(c=Math.min(c,a[i+t+1]+s)),r>0&&(c=Math.min(c,a[i+t-1]+s))),a[i]=c}return a}function w3(e,t){let n=Math.sin(e*12.9898+t*78.233)*43758.5453;return n-Math.floor(n)}function T3(e,t){let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r,o=i*i*(3-2*i),s=a*a*(3-2*a),c=w3(n,r),l=w3(n+1,r),u=w3(n,r+1),d=w3(n+1,r+1);return(c*(1-o)+l*o)*(1-s)+(u*(1-o)+d*o)*s}var E3=(e,t)=>T3(e,t)*.55+T3(e*2.1,t*2.1)*.3+T3(e*4.3,t*4.3)*.15,e6={money:[0,0,1,1],moneyTall:[1,0,1,1],bough:[2,0,1,1],crown:[3,0,1,1],anthurium:[0,1,1,1],fern:[1,1,1,1],calathea:[2,1,1,1],flower:[3,1,1,1],palm:[0,2,1,2],banana:[1,2,.5,2],dry:[1.5,2.95,.5,1.05],tallGrass:[2,2,1,1],grass:[3,2,1,1],nettle:[2,3,1,1],weed:[3,3,1,1]},t6=77,n6=()=>(t6=t6*16807%0x7fffffff)/0x7fffffff,r6=e=>{t6=e},i6=new Map,a6=(e,t)=>`reflectedLight.indirectDiffuse += diffuseColor.rgb * mix(vec3(${x2.ambGround.join(`,`)}), vec3(${x2.ambSky.join(`,`)}), ${e}) * ${t};`,o6=e=>e.toFixed(4);function s6(e){let t=`leaf${e}`,n=i6.get(t);if(n)return n;let r=new Ef({map:u2.leaves,alphaTest:.42,side:2,vertexColors:!0});return r.alphaToCoverage=e,r.onBeforeCompile=t=>{t.uniforms.uT=S2,t.uniforms.lN={value:u2.leavesN},t.uniforms.uBark={value:u2.map.bark},t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
attribute float aBend; uniform float uT; varying float vAo; varying vec3 vWood;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
        vAo = color.r; vWood = vec3(-1.); if (color.g < 0.) { vAo = .55; vWood = vec3(color.r, -color.g, color.b); } // trunks: the colour is their tint
        #ifdef USE_INSTANCING
          vec3 ip = instanceMatrix[3].xyz; float ph = ip.x * .13 + ip.z * .17; float g = .6 + .4 * sin(uT * .45 + ip.x * .012 + ip.z * .009);
          transformed.xz += vec2(sin(uT * 1.5 + ph), cos(uT * 1.2 + ph)) * aBend * .16 * g; transformed.y += sin(uT * 3.4 + ph + position.x * 1.7 + position.z) * aBend * .055 * g;
        #endif`).replace(`#include <color_vertex>`,`#ifdef USE_INSTANCING_COLOR
          vColor = vec4(instanceColor.rgb, 1.);
        #else
          vColor = vec4(1.);
        #endif`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
uniform sampler2D lN, uBark; varying float vAo; varying vec3 vWood;`).replace(`#include <alphatest_fragment>`,`diffuseColor.a = (diffuseColor.a - .42) / max(fw, .06) + .5; if (diffuseColor.a < .5${e?` - .45`:``}) discard; diffuseColor.a = clamp(diffuseColor.a, 0., 1.); diffuseColor.rgb *= 1.28;`.replace(/^/,`bool wood = vWood.x >= 0.; float fw = fwidth(diffuseColor.a); if (wood) { diffuseColor = vec4(texture2D(uBark, vMapUv).rgb * vWood, 1.);
#ifdef USE_INSTANCING_COLOR
diffuseColor.rgb *= vColor.rgb;
#endif
} else { `)+` }`).replace(`#include <normal_fragment_begin>`,`float faceDirection = 1.; vec3 normal = normalize(vNormal); ${e?`vec3 ln = texture2D(lN, vMapUv).xyz * 2. - 1.; normal = normalize(normal + vec3(ln.xy, ln.z * .3) * .55);`:``} vec3 nonPerturbedNormal = normal;`).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
        { vec3 V = normalize(vViewPosition); vec3 L = normalize((viewMatrix * vec4(${x2.sun.toArray().map(o6).join(`,`)}, 0.)).xyz); float up = dot(normal, normalize((viewMatrix * vec4(0., 1., 0., 0.)).xyz)) * .5 + .5;
          ${a6(`up`,`vAo * 1.05`)}
          float back = wood ? 0. : pow(clamp(dot(-V, L), 0., 1.), 3.) * .85 + .12 * clamp(-dot(normal, L), 0., 1.);                       // light through the leaf
          reflectedLight.directDiffuse *= .35 + .65 * vAo;
          reflectedLight.directDiffuse += diffuseColor.rgb * vec3(1.15, 1.1, .45) * directLight.color * .30 * back * vAo; }`)},r.customProgramCacheKey=()=>t,i6.set(t,r),r}function c6(e,t=0xffffff){let n=`${e}${t}`,r=i6.get(n);if(r)return r;let i=new Ef({map:u2.map[e],color:t,normalMap:u2.nor[e],normalScale:new V(1.2,1.2)});return i.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
${a6(`.55`,`.62`)}`)},i.customProgramCacheKey=()=>n,i6.set(n,i),i}var l6=()=>({pos:[],nor:[],uv:[],col:[],bend:[],idx:[]});function u6(e){let t=new bo,n=(e,n,r)=>t.setAttribute(e,new G(n,r));return n(`position`,e.pos,3),n(`normal`,e.nor,3),n(`uv`,e.uv,2),n(`color`,e.col,3),n(`aBend`,e.bend,1),t.setIndex(e.idx),t}var d6=(e,t,n)=>{let r=.004;return[(e[0]+(r+t*(1-2*r))*e[2])/4,1-(e[1]+(1-(r+n*(1-2*r)))*e[3])/4]};function f6(e,t,n,r,i,a,o,s){let c=e.pos.length/3;for(let[c,l]of[[0,0],[1,0],[1,1],[0,1]]){let u=n.clone().addScaledVector(r,c-.5).addScaledVector(i,l-.5),d=u.clone().sub(a).normalize();d.y=d.y*.8+.25,d.normalize(),e.pos.push(u.x,u.y,u.z),e.nor.push(d.x,d.y,d.z),e.uv.push(...d6(t,c,l));let f=s(u);e.col.push(f,f,f),e.bend.push(o)}e.idx.push(c,c+1,c+2,c,c+2,c+3)}function p6(e,t,n,r,i,a,o,s,c,l,u){let d=n.clone(),f=i,p=new H(Math.sin(r),0,Math.cos(r)),m=new H(p.z,0,-p.x),h=e.pos.length/3;for(let n=0;n<=c;n++){let r=n/c,i=p.clone().multiplyScalar(Math.cos(f)).setY(Math.sin(f)),g=p.clone().multiplyScalar(-Math.sin(f)).setY(Math.cos(f));for(let n of[0,.5,1]){let i=(n-.5)*2,a=d.clone().addScaledVector(m,i*o/2).addScaledVector(g,+!!i*l*o*.5*!!i),s=g.clone().addScaledVector(m,i*.45).setY(Math.abs(g.y)+.35).normalize(),c=u*(.55+.45*Math.min(1,r*2.2));e.pos.push(a.x,a.y,a.z),e.nor.push(s.x,s.y,s.z),e.uv.push(...d6(t,n,r)),e.col.push(c,c,c),e.bend.push(r*r*2.6)}if(n<c){let t=h+n*3;e.idx.push(t,t+1,t+3,t+1,t+4,t+3,t+1,t+2,t+4,t+2,t+5,t+4)}d=d.clone().addScaledVector(i,a/c),f-=s/c*(.4+r*1.4)}}function m6(e,t,n,r=1.4){let i=[],a=[],o=[],s=[],c=0,l=new H(.01,0,1).normalize();e.forEach((u,d)=>{let f=new H(...e[Math.max(0,d-1)]),p=new H(...e[Math.min(e.length-1,d+1)]).sub(f).normalize(),m=new H().crossVectors(l,p).normalize(),h=new H().crossVectors(p,m);d&&(c+=new H(...u).distanceTo(new H(...e[d-1])));for(let e=0;e<=n;e++){let s=e/n*Math.PI*2,l=m.clone().multiplyScalar(Math.cos(s)).addScaledVector(h,Math.sin(s));i.push(u[0]+l.x*t[d],u[1]+l.y*t[d],u[2]+l.z*t[d]),a.push(l.x,l.y,l.z),o.push(e/n*Math.max(1,Math.round(t[0]*4)),c/r)}if(d)for(let e=0;e<n;e++){let t=(d-1)*(n+1)+e,r=t+n+1;s.push(t,r,t+1,t+1,r,r+1)}});let u=new bo;return u.setAttribute(`position`,new G(i,3)),u.setAttribute(`normal`,new G(a,3)),u.setAttribute(`uv`,new G(o,2)),u.setIndex(s),u}var h6=new W(1.51,1.63,1.92);function g6(e){if(!e.wood)return e.leaf;let t=e.wood,n=t.attributes.position.count,r=t.attributes.uv,i=new Float32Array(n*3),a=new W(e.tint??0xc8bca8);e.bark===`palmbark`&&a.multiply(h6);for(let e=0;e<n;e++)i.set([a.r,-Math.max(.01,a.g),a.b],e*3);let o=new bo;return o.setAttribute(`position`,t.attributes.position),o.setAttribute(`normal`,t.attributes.normal),o.setAttribute(`uv`,r),o.setAttribute(`color`,new ao(i,3)),o.setAttribute(`aBend`,new ao(new Float32Array(n),1)),o.setIndex(t.index),x4([o,e.leaf])}var _6=(e,t,n)=>new H(e,t,n);function v6(e,t){r6(t);let n=8.5+n6()*3.5,r=.6+n6()*1.6,i=e?4:11,a=[],o=[];for(let e=0;e<=i;e++){let t=e/i;a.push([r*t*t*1.4,n*t,Math.sin(t*2)*.25]),o.push(.15+.12*Math.exp(-t*9)-.035*t)}let s=_6(...a[i]),c=l6(),l=e?9:19;for(let t=0;t<l;t++){let n=t/l,r=e?.75-n*.9:1.15-n*1.75;p6(c,e6.palm,s.clone(),t*2.399+n6()*.3,r,4.3+n6()*.8,e?1.9:1.5,1.25+n6()*.5,e?2:6,.3,1.12-n*.45)}if(!e)for(let e=0;e<4;e++)p6(c,e6.dry,s.clone().setY(s.y-.15),n6()*6.28,-.9-n6()*.4,2.6,.9,.5,3,.2,.75);let u=[m6(a,o,e?4:8,1.1)];if(!e)for(let e=0;e<7;e++){let t=new df(.15,7,5),n=e*.9;t.translate(s.x+Math.cos(n)*.3,s.y-.28-e%2*.16,s.z+Math.sin(n)*.3),u.push(t)}return{wood:x4(u),leaf:u6(c),bark:`palmbark`,tint:0xf4ead8}}function y6(e,t){r6(t);let n=l6(),r=[];for(let t=0;t<(e?1:3);t++){let i=t?Math.cos(t*2.3)*.7:0,a=t?Math.sin(t*2.3)*.7:0,o=2.3-t*.55;r.push(m6([[i,-.2,a],[i,o*.6,a],[i+.05,o,a]],[.15,.12,.07],e?4:7));let s=e?6:8;for(let r=0;r<s;r++)p6(n,e6.banana,_6(i,o-.1,a),r*2.399+t,1.25-r/s*.75,2.5-t*.4+n6()*.4,.72,1.5+n6()*.5,e?2:5,.18,1.1)}return{wood:x4(r),leaf:u6(n),bark:`palmbark`,tint:0x9fb06a}}function b6(e,t,n){r6(n);let r=[],i=l6(),a=e.h-e.crownH*.55,o=_6(0,e.h-e.crownH*.15,0),s=(n6()-.5)*1.2,c=(n6()-.5)*1.2,l=[s*.6,a*.6,c*.6],u=[s,a,c];r.push(m6(t?[[0,-.5,0],u]:[[0,-.6,0],[0,.5,0],[s*.25,a*.28,c*.2],l,u,[s*1.1,a+e.crownH*.4,c]],t?[e.trunk,e.trunk*.5]:[e.trunk*1.9,e.trunk*1.15,e.trunk*.92,e.trunk*.8,e.trunk*.62,e.trunk*.25],t?4:9,2.4));let d=[];for(let n=0;n<e.limbs;n++){let i=n*2.399+n6()*.5,o=e.crownR*(.45+n6()*.4)*e.spread,l=a+e.crownH*(.15+n6()*.55),u=_6(s+Math.cos(i)*o,l,c+Math.sin(i)*o);if(d.push(u),!t){let t=n6()*.5;r.push(m6([[s*(1-t*.4),a*(1-t*.3),c*(1-t*.4)],[s+(u.x-s)*.5,(a+u.y)/2-.1,c+(u.z-c)*.5],[u.x,u.y,u.z]],[e.trunk*.42,e.trunk*.28,.04],5,2.4))}}let f=[{p:_6(s*1.1,a+e.crownH*.5,c),r:e.crownR*.56},...d.map((t,n)=>({p:t.clone(),r:e.crownR*(.36+n*7%5*.045)}))],p=f.reduce((e,t)=>e+t.r*t.r,0),m=a-e.crownH*.1,h=t?Math.max(9,Math.round(e.cards*.3)):e.cards,g=e.size*(t?1.45:.86),_=0;for(let n of f){let r=Math.max(1,Math.round(h*n.r*n.r/p));if(t&&n.r<e.crownR*.4&&_>h)break;let a=t=>{let r=t.clone().sub(n.p).divideScalar(n.r);return gn.clamp(.5+.34*r.y+.16*r.length()+.3*(t.y-m)/e.crownH,.2,1.2)},s=n.p.clone().lerp(o,.25).setY(n.p.y-n.r*.5);for(let t=0;t<r;t++){let o=_++*2.39996,c=1-(t+.5)/r*1.28,l=Math.asin(Math.max(-.4,c)),u=.7+n6()*.35,d=_6(Math.cos(o)*Math.cos(l),Math.sin(l),Math.sin(o)*Math.cos(l)),f=_6(n.p.x+d.x*n.r*u,n.p.y+d.y*n.r*.72*u,n.p.z+d.z*n.r*u),p=d.clone().add(_6((n6()-.5)*1.1,n6()*.5,(n6()-.5)*1.1)).normalize(),m=_6(0,1,0).cross(p).normalize(),h=p.clone().cross(m).normalize(),v=(n6()-.5)*1.6,y=g*(.75+n6()*.5),b=m.clone().multiplyScalar(Math.cos(v)).addScaledVector(h,Math.sin(v)),x=h.clone().multiplyScalar(Math.cos(v)).addScaledVector(m,-Math.sin(v));f6(i,e.tiles[Math.floor(n6()*e.tiles.length)],f,b.multiplyScalar(y),x.multiplyScalar(y),s,.5+f.y/e.h*.7,a)}}return{wood:x4(r),leaf:u6(i),bark:`bark`,tint:e.tint}}var x6=(e,t)=>b6({h:19+t%3*2,crownR:6.2,crownH:6.5,trunk:.42,cards:62,size:3.9,tiles:[e6.bough,e6.bough,e6.crown],limbs:7,spread:1.25,tint:0xd8d0c0},e,t),S6=(e,t)=>b6({h:9.5+t%3,crownR:3.7,crownH:6.6,trunk:.24,cards:46,size:2.7,tiles:[e6.bough,e6.crown,e6.moneyTall,e6.bough],limbs:5,spread:.9,tint:0xb0a090},e,t),C6=(e,t)=>b6({h:11,crownR:2.7,crownH:5.2,trunk:.15,cards:24,size:2.5,tiles:[e6.crown,e6.bough,e6.crown],limbs:4,spread:.9,tint:0xf2ece0},e,t),w6=(e,t)=>b6({h:5.4,crownR:2.2,crownH:4.2,trunk:.11,cards:22,size:2.1,tiles:[e6.money,e6.moneyTall],limbs:4,spread:.8,tint:0xa89a80},e,t);function T6(e,t){r6(t);let n=[],r=l6(),i=e?4:13;for(let t=0;t<i;t++){let i=t*2.4,a=.15+t%4*.16,o=8.5+n6()*4,s=1.2+n6()*2.2,c=[],l=[],u=e?2:6;for(let e=0;e<=u;e++){let t=e/u;c.push([Math.cos(i)*(a+s*t*t),o*t*(1-.12*t*t),Math.sin(i)*(a+s*t*t)]),l.push(.055*(1-t*.75))}n.push(m6(c,l,e?3:5,.8));for(let t=0;t<(e?3:4);t++){let n=.42+t*.17,c=_6(Math.cos(i)*(a+s*n*n),o*n,Math.sin(i)*(a+s*n*n)),l=n6()*6.28,u=e?2.8:1.9;f6(r,e6.crown,c,_6(Math.cos(l)*u,0,Math.sin(l)*u),_6(.2*u,u,0),_6(0,o*.5,0),n*1.6,()=>.55+n*.5)}}return{wood:x4(n),leaf:u6(r),bark:`palmbark`,tint:0xa9b060}}function E6(e,t,n,r,i=.25,a=.25){r6(r);let o=l6();for(let r=0;r<n;r++){let s=r/n*Math.PI+n6()*.5,c=t*(.8+n6()*.4),l=_6((n6()-.5)*t*a*2,0,(n6()-.5)*t*a*2),u=_6(Math.cos(s)*c,0,Math.sin(s)*c),d=_6(-Math.sin(s),0,Math.cos(s)).multiplyScalar(n6()<.5?1:-1),f=_6(0,c,0).addScaledVector(d,i*c);f6(o,e[r%e.length],l.addScaledVector(f,.5).add(_6(0,-.04*c,0)),u,f,_6(0,-t*.8,0),0,e=>.42+.7*Math.min(1,e.y/(t*.8)))}return o.bend=o.pos.filter((e,t)=>t%3==1).map(e=>Math.max(0,e)*.35/Math.max(.6,t)),{leaf:u6(o)}}function eb(e,t,n,r){r6(r);let i=l6(),a=e===`banana`?.8:e===`bamboo`?t*.15:t-n*1.25,o=_6(0,(a+t)/2,0),s=e=>.42+.7*gn.clamp((e.y-a)/(t-a),0,1);if(e===`palm`||e===`banana`){let r=e===`palm`?7:5;for(let a=0;a<r;a++)p6(i,e===`palm`?e6.palm:e6.banana,_6(0,e===`palm`?t:2,0),a*2.399,.5-a/r*.5,n,e===`palm`?2:.9,.9,1,.2,.95)}else{for(let e=0;e<3;e++){let c=e/3*Math.PI+r;f6(i,e%2?e6.crown:e6.bough,o.clone().add(_6((n6()-.5)*n*.5,(n6()-.5)*n*.2,(n6()-.5)*n*.5)),_6(Math.cos(c)*n*2.1,0,Math.sin(c)*n*2.1),_6(0,(t-a)*1.25,0),_6(0,a,0),0,s)}f6(i,e6.crown,_6(0,t-n*.45,0),_6(n*1.8,0,0),_6(0,.4*n,n*1.8),_6(0,a,0),0,s)}let c=u6(i),l=e===`palm`?t:a+n*.5;return e===`banana`||e===`bamboo`?c:g6({leaf:c,wood:m6([[0,-.5,0],[0,l,0]],[.28,.16],3)})}var tb=48,nb=class{sp;v;shadeR=Y.shadowR+36;raw=[];mats=new Float32Array;cols=new Float32Array;tiles=[];near=[];far;dots;shade;shadeN=0;constructor(e,t){this.sp=e,this.v=t}add(e,t){let n=e.elements;this.raw.push({m:new Float32Array(n),c:t,x:n[12],y:n[13],z:n[14]})}get count(){return this.raw.length||this.mats.length/16}finish(e,t){let n=new Map;for(let e of this.raw){let t=`${Math.floor(e.x/tb)},${Math.floor(e.z/tb)}`;(n.get(t)??n.set(t,[]).get(t)).push(e)}let r=this.raw.length;if(!r)return;this.mats=new Float32Array(r*16),this.cols=new Float32Array(r*3);let i=0;for(let[e,t]of n){let[n,r]=e.split(`,`).map(Number),a=i,o=1e9,s=-1e9;for(let e of t)this.mats.set(e.m,i*16),this.cols.set(e.c,i*3),i++,o=Math.min(o,e.y),s=Math.max(s,e.y);this.tiles.push({x:(n+.5)*tb,z:(r+.5)*tb,r:tb*.72+(s-o)/2+14,from:a,to:i,yMid:(o+s)/2+6})}this.raw=[];let a=0;for(let e of this.tiles){let t=0;for(let n of this.tiles)Math.hypot(n.x-e.x,n.z-e.z)<Math.max(this.sp.reach*Y.plants,this.shadeR)+tb&&(t+=n.to-n.from);a=Math.max(a,t)}let o=this.sp.full[this.v],s=(t,n,r,i)=>{let a=new vc(t,n,Math.max(1,r));return a.instanceColor=new uc(new Float32Array(Math.max(1,r)*3),3),a.instanceMatrix.setUsage(vt),a.frustumCulled=!1,a.castShadow=i,a.receiveShadow=!0,a.count=0,e.add(a),a};if(this.near.push(s(o.leaf,t,a,!1)),o.wood&&this.near.push(s(o.wood,c6(o.bark,o.tint),a,!1)),this.sp.far&&(this.far=s(this.sp.far[this.v],t,r,!1),this.far.receiveShadow=!1),this.sp.far&&this.sp.shadow){let e=this.shade=s(this.sp.far[this.v],t,a,!0);e.onBeforeShadow=()=>{e.count=this.shadeN},e.onAfterShadow=()=>{e.count=0}}this.sp.speck&&(this.dots=s(this.sp.speck[this.v],t,r,!1),this.dots.receiveShadow=!1)}update(e,t,n,r){let i=0,a=0,o=0,s=new fo,c=this.sp.reach*n;for(let l of this.tiles){let u=Math.hypot(l.x-e.x,l.z-e.z);if(s.center.set(l.x,l.yMid,l.z),s.radius=l.r,u<c){if(u>85&&!t.intersectsSphere(s))continue;let e=this.near[0].instanceMatrix.count,n=Math.min(l.to,l.from+e-i);if(n<=l.from)continue;for(let e of this.near)e.instanceMatrix.array.set(this.mats.subarray(l.from*16,n*16),i*16),e.instanceColor.array.set(this.cols.subarray(l.from*3,n*3),i*3);i+=n-l.from}else this.dots&&u>c+150*n?u<r&&t.intersectsSphere(s)&&(this.dots.instanceMatrix.array.set(this.mats.subarray(l.from*16,l.to*16),o*16),this.dots.instanceColor.array.set(this.cols.subarray(l.from*3,l.to*3),o*3),o+=l.to-l.from):this.far&&u<r&&t.intersectsSphere(s)&&(this.far.instanceMatrix.array.set(this.mats.subarray(l.from*16,l.to*16),a*16),this.far.instanceColor.array.set(this.cols.subarray(l.from*3,l.to*3),a*3),a+=l.to-l.from)}if(this.shade){let t=0,n=this.shade.instanceMatrix.count;for(let r of this.tiles)if(Math.hypot(r.x-e.x,r.z-e.z)<this.shadeR){let e=Math.min(r.to,r.from+n-t);if(e<=r.from)continue;this.shade.instanceMatrix.array.set(this.mats.subarray(r.from*16,e*16),t*16),t+=e-r.from}this.shadeN=t,this.shade.visible=t>0;let r=this.shade.instanceMatrix;r.clearUpdateRanges(),r.addUpdateRange(0,t*16),r.needsUpdate=!0}let l=(e,t)=>{e.count=t,e.visible=t>0;for(let n of[e.instanceMatrix,e.instanceColor])n.clearUpdateRanges(),n.addUpdateRange(0,t*n.itemSize),n.needsUpdate=!0};for(let e of this.near)l(e,i);this.far&&l(this.far,a),this.dots&&l(this.dots,o)}};function rb(e,t,n,r,i){let a=new pi,o=s6(i.high),s=e6,c=(e,t,n)=>({speck:[eb(...n,11),eb(...n,29)],full:[e(0,11),e(0,29)],far:[g6(e(1,11)),g6(e(1,29))],reach:t,shadow:!0}),l=(e,t,n,r,i=.25,a=!1)=>({full:[E6(e,t,n,5,i),E6(e,t,n,8,i)],reach:r,shadow:a}),u={giant:c(x6,105,[`tree`,22,6.4]),mid:c(S6,95,[`tree`,11.5,3.9]),palm:c(v6,110,[`palm`,10,4.6]),banana:c(y6,70,[`banana`,4,2.5]),rubber:c(C6,80,[`tree`,11.5,2.9]),money:c(w6,75,[`tree`,6,2.4]),bamboo:c(T6,80,[`bamboo`,10,2.6]),nettle:l([s.nettle,s.moneyTall,s.nettle],1.9,5,95,.3),fern:l([s.fern],1.35,5,60,.55),broad:l([s.anthurium,s.calathea],1.3,5,60,.45),flower:l([s.flower],1.2,4,60,.2),grass:l([s.grass],.75,3,55,.2),tallgrass:l([s.tallGrass],1.15,3,65,.2),weed:l([s.weed,s.fern],.7,3,45,.5)},d=Object.fromEntries(Object.keys(u).map(e=>[e,Y.onePlant?[new nb(u[e],0)]:[new nb(u[e],0),new nb(u[e],1)]])),f=12345,p=()=>(f=f*16807%0x7fffffff)/0x7fffffff,m=new U,h=new _n,g=new Sr,_=new H,v=new H,y=(e,t,r,i,a=.05)=>{let o=n(t,r);if(Number.isNaN(o)||o<1.2)return;h.setFromEuler(g.set((p()-.5)*a*2,p()*Math.PI*2,(p()-.5)*a*2)),m.compose(v.set(t,o-.08,r),h,_.set(i*(.92+p()*.16),i,i*(.92+p()*.16)));let s=p(),c=.78+p()*.4;d[e][p()<.5||Y.onePlant?0:1].add(m,[c*(.82+s*.42),c,c*(.95-s*.3)])},b=e.x0+e.w*e.res,x=e.z0+e.h*e.res;for(let t=e.z0;t<x;t+=5)for(let a=e.x0;a<b;a+=5){let o=a+p()*5,s=t+p()*5,c=e.at(o,s),l=e.clearance(o,s),u=e.distToRoad(o,s),d=p();if(l<3||c===X.water||c===X.building||c===X.parking||u<6.2||i.keepClear?.(o,s))continue;let f=u<55?1:u<200?.5:.2,m=u<200?1:1.35,h=u<90?r(o,s)-n(o,s):0,g=h>5?Math.max(.12,1-(h-5)/20):1,_=E3(o/60,s/60),v=null,b=0;switch(c){case X.jungle:case X.forest:b=(.5+_*.5)*f*(g<1?.75:1),v=u<11?d<.3?`money`:d<.52?`banana`:d<.7?`palm`:d<.8?`bamboo`:`mid`:d<.14?`palm`:d<.21?`bamboo`:d<.3?`money`:d<.36?`banana`:d<.66?`mid`:`giant`,g<1&&(v===`giant`||v===`mid`||v===`bamboo`)&&(v=d<.42?`palm`:g<.6?`banana`:`money`);break;case X.farm:b=.55*f,v=d<.62?`rubber`:d<.82?`palm`:`banana`;break;case X.residential:b=.2*Math.max(f,.5),v=d<.45?`palm`:d<.62?`banana`:d<.82?`mid`:`money`;break;case X.grass:b=.07,v=d<.5?`palm`:`mid`;break;case X.verge:b=u<9?.1:.42,v=d<.3?`money`:d<.5?`banana`:d<.78?`palm`:`mid`;break;default:b=0}if(v&&p()<b){let t=o,n=s;v===`rubber`&&(t=Math.round(o/7)*7,n=Math.round(s/5)*5,e.clearance(t,n)<3.5&&(v=null)),v===`giant`&&u<13&&(v=`mid`),v&&y(v,t,n,(.78+p()*.5)*m,.04)}if(u<48&&(c===X.jungle||c===X.forest||c===X.verge||c===X.farm)){let t=Math.round((u<22?5:2)*i.density+p());for(let n=0;n<t;n++){let t=o+(p()-.5)*6,n=s+(p()-.5)*6;if(e.clearance(t,n)<2||e.distToRoad(t,n)<5.5)continue;let r=p();y(r<.28?`nettle`:r<.52?`fern`:r<.72?`broad`:r<.77?`flower`:r<.9?`tallgrass`:`weed`,t,n,.7+p()*.8,.15)}}}let S=t.width/2,C=new H,w=new H;for(let n=6;n<t.length;n+=.5/i.density){t.pointAt(n,C),t.rightAt(n,w);let r=n>4300;for(let t of[-1,1]){let a=E3(n/9+t*40,t*7);if(p()>(r?.1:.25+a*1.1))continue;let o=S+.55+p()**1.5*(r?1.2:3.6),s=C.x+w.x*t*o,c=C.z+w.z*t*o;if(e.distToRoad(s,c)<.1&&e.at(s,c)!==X.mainRoad&&e.at(s,c)!==X.verge)continue;let l=e.at(s,c);if(l===X.sideRoad||l===X.building||l===X.parking||i.keepClear?.(s,c))continue;let u=p();y(u<.62?`grass`:u<.82?`tallgrass`:u<.93?`weed`:u<.97?`fern`:`flower`,s,c,.55+p()*.65,.12)}}let T=0,E=Object.values(d).flat();for(let e of E)T+=e.count,e.finish(a,o);let D=new H(1e9,0,0),O=new _n,k=new vm,A=new Sc,j=new U;return{group:a,count:T,update(e,t){if(!(!t&&D.distanceTo(e.position)<6&&O.angleTo(e.quaternion)<.1)){D.copy(e.position),O.copy(e.quaternion),k.copy(e,!1),k.fov=Math.min(120,e.fov+22),k.aspect=e.aspect*1.08,k.near=.1,k.far=6e3,k.updateProjectionMatrix(),k.position.copy(e.position),k.quaternion.copy(e.quaternion),k.updateMatrixWorld(!0),A.setFromProjectionMatrix(j.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse));for(let t of E)t.update(e.position,A,Y.plants*Y.ease,Y.plantsFar)}}}}function ib(e){let t=e>>>0;return()=>(t=t*1664525+0x3c6ef35f>>>0)/4294967296}function ab(e,t){let n=document.createElement(`canvas`);return n.width=e,n.height=t,[n,n.getContext(`2d`)]}function ob(e,n=!0,r=!0){let i=new fl(e);return n&&(i.wrapS=i.wrapT=t),i.anisotropy=Y.aniso,r&&(i.colorSpace=ft),i}function sb(e,t,n,r,i,a,o,s){let c=ib(s);e.fillStyle=r,e.fillRect(0,0,t,n);for(let r=0;r<a;r++){e.fillStyle=i[Math.floor(c()*i.length)],e.globalAlpha=.25+c()*.5;let r=o[0]+c()*(o[1]-o[0]);e.fillRect(c()*t,c()*n,r,r)}e.globalAlpha=1}var cb=new Map,lb=(e,t)=>cb.get(e)??cb.set(e,t()).get(e),ub=()=>lb(`concrete`,()=>{let[e,t]=ab(128,128);sb(t,128,128,`#a8a59c`,[`#bcb8ae`,`#8f8c84`,`#9d9a92`],1800,[1,3],9);let n=t.createLinearGradient(0,0,0,128);return n.addColorStop(0,`rgba(0,0,0,0)`),n.addColorStop(1,`rgba(60,55,45,0.25)`),t.fillStyle=n,t.fillRect(0,0,128,128),ob(e)});function db(e,t=1,n=!0){return lb(`wall-${e}-${t}-${n}`,()=>{let[r,i]=ab(128,128);sb(i,128,128,e,[`rgba(255,255,255,0.4)`,`rgba(0,0,0,0.15)`],600,[1,4],t);let a=i.createLinearGradient(0,0,0,128);return a.addColorStop(.7,`rgba(0,0,0,0)`),a.addColorStop(1,`rgba(70,60,40,0.35)`),i.fillStyle=a,i.fillRect(0,0,128,128),n&&(i.fillStyle=`#2c3a44`,i.fillRect(34,30,60,46),i.fillStyle=`rgba(160,200,220,0.35)`,i.fillRect(38,34,24,38),i.fillRect(66,34,24,38),i.fillStyle=`rgba(255,255,255,0.6)`,i.fillRect(30,78,68,4),i.fillStyle=`rgba(0,0,0,0.2)`,i.fillRect(0,0,128,6)),ob(r)})}var fb=(e=`#2f7d4f`)=>lb(`metal-${e}`,()=>{let[t,n]=ab(64,64);n.fillStyle=e,n.fillRect(0,0,64,64);for(let e=0;e<64;e+=8)n.fillStyle=`rgba(255,255,255,0.15)`,n.fillRect(e,0,2,64),n.fillStyle=`rgba(0,0,0,0.2)`,n.fillRect(e+5,0,2,64);return sb(n,64,64,`rgba(0,0,0,0)`,[`rgba(120,60,20,0.5)`],60,[1,3],2),ob(t)}),pb=()=>lb(`thatch`,()=>{let[e,t]=ab(128,128);t.fillStyle=`#8b6b3d`,t.fillRect(0,0,128,128);let n=ib(4);for(let e=0;e<900;e++){t.strokeStyle=n()<.5?`#b08a4f`:`#6e522c`,t.globalAlpha=.6,t.beginPath();let e=n()*128,r=n()*128;t.moveTo(e,r),t.lineTo(e+(n()-.5)*4,r+10+n()*10),t.stroke()}return t.globalAlpha=1,ob(e)});function mb(e,t){return lb(`sign-${e}-${JSON.stringify(t)}`,()=>{let n=t.w??512,r=t.h??128,[i,a]=ab(n,r);if(a.fillStyle=t.bg,a.fillRect(0,0,n,r),t.stripes){let e=r/(t.stripes.length+3);t.stripes.forEach((i,o)=>{a.fillStyle=i,a.fillRect(0,r-e*(t.stripes.length-o)-e*.4,n,e*.8)})}t.border&&(a.strokeStyle=t.border,a.lineWidth=8,a.strokeRect(4,4,n-8,r-8)),a.fillStyle=t.fg,a.textAlign=`center`,a.textBaseline=`middle`;let o=Math.floor(r*(t.sub?.38:.5));a.font=t.font??`900 ${o}px "Trebuchet MS", "Noto Sans Thai", "Leelawadee UI", Thonburi, sans-serif`;let s=t.stripes?r*.32:t.sub?r*.38:r/2,c=o;for(;a.measureText(e).width>n*.92&&c>10;)c-=2,a.font=`900 ${c}px "Trebuchet MS", "Noto Sans Thai", "Leelawadee UI", Thonburi, sans-serif`;return a.fillText(e,n/2,s),t.sub&&(a.font=`700 ${Math.floor(r*.2)}px "Trebuchet MS", "Noto Sans Thai", "Leelawadee UI", Thonburi, sans-serif`,a.fillText(t.sub,n/2,r*.78)),ob(i,!1)})}var hb=()=>lb(`chequer`,()=>{let[e,t]=ab(256,64);for(let e=0;e<16;e++)for(let n=0;n<4;n++)t.fillStyle=(e+n)%2?`#111`:`#fff`,t.fillRect(e*16,n*16,16,16);return ob(e,!1)});function gb(e){let t=new wf({vertexColors:!0,roughness:.9});return t.onBeforeCompile=t=>{Object.assign(t.uniforms,{tP:{value:u2.map.plaster},tN:{value:u2.nor.plaster},tM:{value:u2.map.metal}}),t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
attribute float aId; attribute vec2 uv2f; varying vec2 vF; flat varying float vId; varying vec3 vWp; varying vec3 vWn;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vF = uv2f; vId = aId; vWp = (modelMatrix * vec4(position, 1.)).xyz; vWn = normalize(mat3(modelMatrix) * normal);`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
      uniform sampler2D tP, tN, tM; varying vec2 vF; flat varying float vId; varying vec3 vWp; varying vec3 vWn; float gR; float gM; vec3 gE; vec2 gN; ${m2}
      float bx(vec2 p, vec2 c, vec2 h, float a){ vec2 d = abs(p - c) - h; return 1. - smoothstep(-a, a, max(d.x, d.y)); }
      vec3 goods(vec2 p, float id){ // shelves of mixed stock: boxes, tins and bottles in blocks of the same thing, with gaps
        float row = floor(p.y / .44), fy = fract(p.y / .44) * .44; if (fy < .035) return vec3(.60, .59, .56) * .8; float blk = floor(p.x / .52 + h21(vec2(row, id)) * 3.), r = h21(vec2(blk, row * 3.1) + id), r2 = h21(vec2(blk * 2.7, row + 5.) + id);
        float w = mix(.075, .24, r * r), cx = fract(p.x / w) - .5, bottle = step(.55, r2), hh = mix(.16, .36, r2); float top = (fy - .035) / hh; if (top > 1. || r > .93) return vec3(.10, .09, .08);
        float half_ = bottle > .5 ? mix(.42, .16, smoothstep(.55, .8, top)) : .46; if (abs(cx) > half_) return vec3(.09, .08, .07); vec3 c = .5 + .5 * cos(6.2831 * (r * 3.7 + id + vec3(0., .33, .62))); c = mix(c, vec3(.80, .74, .62), .45); float lab = step(.22, top) * step(top, .5); c = mix(c, vec3(.88, .85, .78), lab * .7); return c * c * (1. - .9 * cx * cx * (1. + bottle)); }
      vec3 room(vec2 p, vec3 d, float id, float deep, float lit){ // p: metres from the bay's bottom left corner, d: view ray in wall space
        vec3 o = vec3(p, 0.), i = 1. / d, sz = vec3(4., 3.1, deep), t = max((-o) * i, (sz - o) * i); t.z = (sz.z - o.z) * i.z; float q = min(t.x, min(t.y, t.z)); vec3 h = o + d * q; vec3 c;
        float kind = fract(id * 7.31); if (q == t.z) c = kind < .7 ? goods(h.xy + id, id) : mix(vec3(.62, .55, .44), vec3(.35, .2, .12), bx(h.xy, vec2(2., 1.5), vec2(.9, .55), .02)); else if (q == t.x) c = kind < .55 ? goods(h.zy + id, id + 2.) : vec3(.66, .62, .54) * (.8 + .2 * h.y / 3.);
        else if (d.y < 0.) { vec2 k = floor(h.xz * 2.5); c = mix(vec3(.62, .60, .55), vec3(.44, .40, .36), mod(k.x + k.y, 2.)); } else c = vec3(.72) + vec3(3.2, 3.3, 3.0) * bx(h.xz, vec2(2., deep * .45), vec2(.06, 1.), .02) * lit;
        float ao = smoothstep(0., .8, h.y) * .4 + .6; if (h.z > 1. && h.z < 1.7 && h.x > .5 && h.x < 2.6 && false) c *= .5; return c * ao * (.20 + .55 * lit) * mix(1., .55, h.z / deep); }`).replace(`#include <color_fragment>`,`vec3 N = normalize(vWn), T = normalize(cross(vec3(0., 1., 0.), N)); vec3 V = normalize(vWp - cameraPosition); vec3 d = vec3(dot(V, T), V.y, max(.04, -dot(V, N)));
        float aa = max(fwidth(vF.x) * 4., .004), lod = smoothstep(.05, .35, aa); vec2 wuv = vec2(vF.x * 4., vWp.y) / 3.; vec3 pl = texture2D(tP, wuv).rgb; pl /= .72; gN = texture2D(tN, wuv).xy * 2. - 1.; gR = .9; gM = 0.; gE = vec3(0.);
        vec3 col = vColor.rgb * mix(vec3(1.), pl, .85); vec2 cell = vec2(floor(vF.x), floor(vF.y)); vec2 p = vec2(fract(vF.x) * 4., fract(vF.y) * 3.2); float id = h21(cell + vId * 17.3), idb = fract(vId * 3.7);
        // rain streaks under ledges, grime rising from the ground, faded sun patches
        float st = vn(vec2(vF.x * 9., vF.y * .45 + vId)) * vn(vec2(vF.x * 31., vF.y * .8)); col *= 1. - .55 * smoothstep(.28, .75, st) * (.35 + .65 * smoothstep(1.2, 3.2, p.y)); col = mix(col, col * vec3(.55, .5, .42), smoothstep(.7, 0., vF.y * 3.2) * .6); col *= .92 + .16 * vn(vWp.xz * .4 + vWp.y * .5);
        ${e?`
        float pil = 1. - bx(p, vec2(2., 1.45), vec2(1.80, 1.46), aa); float type = fract(id * 5.7); float open = step(.30, type), frame;
        if (type > .30) { float dp = 3.5; vec3 rm = room(p, d, id, dp, .75 + .25 * step(.5, fract(id * 11.))); frame = type > .55 ? 1. - min(1., max(max(bx(p, vec2(1.12, 1.35), vec2(.83, 1.28), aa), bx(p, vec2(2.90, 1.35), vec2(.83, 1.28), aa)), 0.)) : 0.; float gl = type > .55 ? 1. : 0.;
          vec3 inside = rm; vec3 metal = vec3(.52, .53, .54); vec3 c2 = mix(mix(vec3(0.), vec3(.012), gl), metal, frame); col = mix(c2, col, pil); gE = inside * (1. - pil) * (1. - frame) * mix(1., .72, gl); gR = mix(mix(1., .06, gl * (1. - frame)), .9, pil); gN *= pil; if (frame > .5 && pil < .5) { gR = .35; gM = .8; } }
        else { float r = p.y * 9.; float w = sin(r * 6.2831); vec3 sh = mix(vec3(.62, .63, .62), vec3(.42, .50, .56), step(.5, fract(id * 23.))) * (.82 + .18 * w * (1. - lod)); vec3 rust = texture2D(tM, wuv * .8).rgb; sh = mix(sh, rust * vec3(.9, .6, .45), smoothstep(.45, .8, vn(p * vec2(1.3, .7) + id * 30.)) * .55); col = mix(sh, col, pil); gR = mix(.45, .9, pil); gM = mix(.5, 0., pil); gN = mix(vec2(0., cos(r * 6.2831) * .5 * (1. - lod)), gN, pil); }
        `:`
        // two windows to a bay, or one wide one; some with grilles, shutters or curtains, all set back into the wall
        float up = step(0., vF.y), wide = step(.5, idb); vec2 c0 = wide > .5 ? vec2(2., 1.75) : vec2(p.x < 2. ? 1.05 : 2.95, 1.75), hs = wide > .5 ? vec2(1.15, .72) : vec2(.52, .74); float blank = step(.86, id) + (1. - up);
        vec2 q = p + d.xy / d.z * .14; float hole = bx(p, c0, hs, aa) * (1. - min(1., blank)); float sur = bx(p, c0, hs + .11, aa) * (1. - min(1., blank)) * (1. - hole); col = mix(col, vec3(.86, .84, .80) * (.9 + .1 * pl), sur * .85);
        float led = bx(p, c0 - vec2(0., hs.y + .12), vec2(hs.x + .16, .05), aa) * (1. - min(1., blank)); col = mix(col, vec3(.72, .70, .66), led); col *= 1. - .45 * bx(p, c0 - vec2(0., hs.y + .30), vec2(hs.x + .1, .13), .1) * (1. - min(1., blank)); col = mix(col, vec3(.74, .72, .68) * pl, bx(p, vec2(2., 3.13), vec2(3., .07), aa) * up); col *= 1. - .35 * bx(p, vec2(2., 2.97), vec2(3., .09), .06) * up;
        if (hole > .01) { float gl = bx(q, c0, hs - .02, aa), rev = 1. - gl; vec2 e = (q - c0) / hs; float n = wide > .5 ? 3. : 2.; float mul = 1. - smoothstep(.035, .035 + aa, abs(fract(e.x * .5 * n + .5 * n + .5) - .5) / n * hs.x * 2.) ; float edge = 1. - bx(q, c0, hs - .07, aa); float fr = max(mul, edge) * (1. - lod * .5); vec3 frc = mix(vec3(.34, .24, .16), vec3(.78), step(.4, fract(idb * 9.)));
          float k = fract(id * 13.7); vec3 cur = mix(vec3(.62, .55, .42), .5 + .4 * cos(6.28 * (id * 5. + vec3(0., .3, .6))), .5) * (.75 + .25 * sin(q.x * 42.)); vec3 in_ = k < .45 ? cur * .16 * (step(.35, abs(e.x)) + .25) : vec3(.02, .024, .028); vec3 g = mix(vec3(.008), vec3(.75, .73, .7) * .6, rev); g = mix(g, frc * .8, fr * gl); float bars = k > .6 ? (1. - smoothstep(.010, .010 + aa, abs(fract(p.x * 7.) - .5) / 7.)) * (1. - lod) : 0.; g = mix(g, vec3(.72), bars * hole * .8);
          col = mix(col, g, hole); gE = in_ * gl * (1. - fr) * hole; gR = mix(gR, mix(.06, .6, max(max(fr, rev), bars)), hole); gM = 0.; gN *= 1. - hole; }
        `}
        diffuseColor.rgb = col;`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = gR;`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor = gM;`).replace(`#include <normal_fragment_maps>`,`normal = normalize((viewMatrix * vec4(normalize(N + T * gN.x * .7 + vec3(0., 1., 0.) * gN.y * .7), 0.)).xyz);`).replace(`#include <emissivemap_fragment>`,`totalEmissiveRadiance += gE;`)},t.customProgramCacheKey=()=>`facade${e}`,t}var _b=3.2,vb=[0xefe6d2,0xe6d2a2,0xe0bd6c,0xd9a58a,0xaac6cf,0xb4cdb0,0xf1eee6,0xdcc08c,0xd8a9a6,0xd9d2bc],yb=[2060223,0xd8312b,3116885,0xf2a71b,0xe9e9e9,8011680],bb=[[`ร้านอาหาร`,`#c8102e`,`#fff`,`THAI FOOD`],[`ร้านกาแฟ`,`#4a2c1a`,`#f5deb3`,`COFFEE`],[`ซ่อมรถ`,`#1f4fa0`,`#fff`,`MOTORBIKE REPAIR`],[`ร้านขายยา`,`#0a8a4a`,`#fff`,`PHARMACY`],[`MASSAGE`,`#7a2e8c`,`#ffe9ff`,`นวดแผนไทย`],[`เช่ารถ`,`#ff8c00`,`#111`,`BIKE RENTAL`],[`LAUNDRY`,`#2a9fd6`,`#fff`,`ซักรีด`],[`ร้านตัดผม`,`#1a1a1a`,`#ffd400`,`BARBER`],[`TATTOO`,`#111`,`#e33`,`สัก`],[`ข้าวมันไก่`,`#ffd400`,`#c00`,`CHICKEN RICE`],[`ก๋วยเตี๋ยว`,`#d62d20`,`#fff`,`NOODLES`],[`ร้านทอง`,`#b8860b`,`#fff`,`GOLD`],[`วัสดุก่อสร้าง`,`#0b5394`,`#fff`,`HARDWARE`],[`คลินิก`,`#e6f2ff`,`#0b5394`,`CLINIC`]];function xb(e){let t=e>>>0||1;return()=>(t=t*1664525+0x3c6ef35f>>>0)/4294967296}function Sb(e){let t=Cb(e),n={area:1/0,cx:0,cz:0,ux:1,uz:0,hw:0,hd:0};for(let e=0;e<t.length;e++){let[r,i]=t[e],[a,o]=t[(e+1)%t.length],s=a-r,c=o-i,l=Math.hypot(s,c);if(l<1e-6)continue;s/=l,c/=l;let u=1/0,d=-1/0,f=1/0,p=-1/0;for(let[e,n]of t){let t=e*s+n*c,r=-e*c+n*s;u=Math.min(u,t),d=Math.max(d,t),f=Math.min(f,r),p=Math.max(p,r)}let m=(d-u)*(p-f);if(m<n.area){let e=(u+d)/2,t=(f+p)/2;n={area:m,cx:e*s-t*c,cz:e*c+t*s,ux:s,uz:c,hw:(d-u)/2,hd:(p-f)/2}}}return n}function Cb(e){let t=[...e].sort((e,t)=>e[0]-t[0]||e[1]-t[1]),n=(e,t,n)=>(t[0]-e[0])*(n[1]-e[1])-(t[1]-e[1])*(n[0]-e[0]),r=[],i=[];for(let e of t){for(;r.length>=2&&n(r[r.length-2],r[r.length-1],e)<=0;)r.pop();r.push(e)}for(let e of t.reverse()){for(;i.length>=2&&n(i[i.length-2],i[i.length-1],e)<=0;)i.pop();i.push(e)}return r.slice(0,-1).concat(i.slice(0,-1))}function wb(e){let t=0;for(let n=0;n<e.length;n++){let[r,i]=e[n],[a,o]=e[(n+1)%e.length];t+=r*o-a*i}return t/2}var Tb=0,Eb=()=>({pos:[],uv:[],col:[],idx:[],id:[]});function e8(e,t,n,r,i,a,o){let s=e.pos.length/3;for(let a of[t,n,r,i])e.pos.push(a.x,a.y,a.z),e.col.push(o.r,o.g,o.b),e.id.push(Tb);e.uv.push(...a),e.idx.push(s,s+2,s+1,s,s+3,s+2)}function t8(e,t,n,r,i,a){let o=e.pos.length/3;for(let i of[t,n,r])e.pos.push(i.x,i.y,i.z),e.col.push(a.r,a.g,a.b),e.id.push(Tb);e.uv.push(...i),e.idx.push(o,o+2,o+1)}function n8(e,t){let n=new bo;n.setAttribute(`position`,new G(e.pos,3)),n.setAttribute(`uv`,new G(e.uv,2)),n.setAttribute(`color`,new G(e.col,3)),e.id.length*3===e.pos.length&&(n.setAttribute(`aId`,new G(e.id,1)),n.setAttribute(`uv2f`,n.attributes.uv)),n.setIndex(e.idx),n.computeVertexNormals();let r=new K(n,t);return r.castShadow=!0,r.receiveShadow=!0,r}function r8(e,t,n,r){let i=new pi,a=Eb(),o=Eb(),s=Eb(),c=Eb(),l=Eb(),u=Eb(),d=Eb(),f=(e,t,n,r,i)=>{let a=(i,a,o)=>e.clone().addScaledVector(t,i).addScaledVector(n,a).addScaledVector(r,o),o=[0,0,1,0,1,1,0,1];e8(d,a(-1,-1,1),a(1,-1,1),a(1,1,1),a(-1,1,1),o,i),e8(d,a(1,-1,-1),a(-1,-1,-1),a(-1,1,-1),a(1,1,-1),o,i),e8(d,a(-1,1,1),a(1,1,1),a(1,1,-1),a(-1,1,-1),o,i),e8(d,a(1,-1,1),a(1,-1,-1),a(1,1,-1),a(1,1,1),o,i),e8(d,a(-1,-1,-1),a(-1,-1,1),a(-1,1,1),a(-1,1,-1),o,i)},p=[],m=[],h=[],g=new W,_=(e,t,n)=>new H(e,t,n),v=0;for(let[i,d]of e.entries()){let e=r.signs?.get(i),y=d.poly.slice();if(y.length>3&&y[0][0]===y[y.length-1][0]&&y[0][1]===y[y.length-1][1]&&y.pop(),y.length<3)continue;wb(y)<0&&(y=y.reverse());let b=Math.abs(wb(y));if(b<6)continue;let x=y.reduce((e,t)=>e+t[0],0)/y.length,S=y.reduce((e,t)=>e+t[1],0)/y.length;if(r.skipNear?.some(e=>Math.hypot(e.x-x,e.z-S)<e.r))continue;let C=xb(Math.floor(x*31+S*17));Tb=i*.6180339%1;let w=t.project(_(x,0,S)),T=w.s>r.townFrom&&w.dist<32&&b>25||!!e&&w.dist<40&&b>10,E=d.levels??(T?2+ +(C()<.45):b<45?1:C()<.3?2:1);(d.type===`roof`||d.type===`shed`||d.type===`hut`)&&(E=1),E=Math.min(E,8);let D=y.map(([e,t])=>n(e,t)).filter(e=>!Number.isNaN(e));if(!D.length)continue;let O=Math.min(...D),k=Math.max(...D),A=O-.3,j=k+E*_b;if(g.setHex(vb[Math.floor(C()*vb.length)]),d.type!==`roof`){let e=0,n=T||b>600||d.type===`commercial`||d.type===`retail`?.9:0;C();let r=new W(yb[Math.floor(C()*yb.length)]);for(let i=0;i<y.length;i++){let[s,c]=y[i],[l,d]=y[(i+1)%y.length],p=Math.hypot(l-s,d-c),m=e/4,h=(e+p)/4;e+=p;let v=(d-c)/(p||1),b=-(l-s)/(p||1),x=!1;if(T&&p>2.5){let e=(s+l)/2,n=(c+d)/2,r=t.project(_(e,0,n),w.s,60),i=t.pointAt(r.s),a=i.x-e,o=i.z-n,u=Math.hypot(a,o)||1;x=(a*v+o*b)/u>.45&&r.dist<40}if(x){let e=k+_b;e8(o,_(s,A,c),_(l,A,d),_(l,e,d),_(s,e,c),[-m,(A-k)/_b,-h,(A-k)/_b,-h,.999,-m,.999],g),e8(a,_(s,e,c),_(l,e,d),_(l,j+n,d),_(s,j+n,c),[-m,0,-h,0,-h,(j+n-e)/_b,-m,(j+n-e)/_b],g);let t=1.9,i=e-.25,y=e-.85;e8(u,_(s,i,c),_(l,i,d),_(l+v*t,y,d+b*t),_(s+v*t,y,c+b*t),[0,0,p/2,0,p/2,1,0,1],r);for(let e=1;e<E;e++)if(p>5&&C()<.5){let t=Math.min(p*.42,3.4),n=k+e*_b+(e===1?.92:.12),r=(s+l)/2,i=(c+d)/2,a=(l-s)/p,o=(d-c)/p,u=new W([3816768,0xe8e4da,6047282][Math.floor(C()*3)]),m=.55,h=(e,t,n)=>_(r+a*e+v*t,n,i+o*e+b*t);f(h(0,m,n),_(a*t,0,o*t),_(0,.08,0),_(v*m,0,b*m),new W(0xb9b2a6)),f(h(0,m*2-.04,n+1.02),_(a*t,0,o*t),_(0,.03,0),_(v*.03,0,b*.03),u);for(let e=0;e<=t*5;e++)f(h(-t+e/Math.floor(t*5)*t*2*.99,m*2-.04,n+.52),_(a*.012,0,o*.012),_(0,.48,0),_(v*.012,0,b*.012),u);if(C()<.6)for(let e=0;e<4;e++)f(h(-t*.7+e*.62,m*1.3,n+1.25),_(a*.22,0,o*.22),_(0,.33,0),_(v*.01,0,b*.01),new W([0xd8d2c6,4157332,0xb5483a,0xe0b23c,5012826][Math.floor(C()*5)]))}for(let e=1;e<E;e++)for(let t=0;t<Math.floor(p/4);t++){if(C()<.45)continue;let n=(t+.5+(C()-.5)*.4)/Math.floor(p/4),r=s+(l-s)*n+v*.2,i=c+(d-c)*n+b*.2;f(_(r,k+e*_b+.8,i),_((l-s)/p*.42,0,(d-c)/p*.42),_(0,.3,0),_(v*.2,0,b*.2),new W(0xeeeeea))}}else e8(a,_(s,A,c),_(l,A,d),_(l,j+n,d),_(s,j+n,c),[-m,(A-k)/_b,-h,(A-k)/_b,-h,E+n/_b,-m,E+n/_b],g)}}let M=Sb(y);if(T||b>600||d.type===`commercial`||d.type===`retail`){y.map(([e,t])=>_(e,j+.01,t));let e=new lf(new _u(y.map(([e,t])=>new V(e,-t))));e.rotateX(-Math.PI/2),e.translate(0,j+.02,0);let t=e.attributes.position,n=l.pos.length/3;for(let e=0;e<t.count;e++)l.pos.push(t.getX(e),t.getY(e),t.getZ(e)),l.uv.push(t.getX(e)/6,t.getZ(e)/6),l.col.push(.85,.83,.8);let r=e.index.array;for(let e=0;e<r.length;e+=3)l.idx.push(n+r[e],n+r[e+2],n+r[e+1]);if(b>40&&C()<.7){let e=M.cx+(C()-.5)*M.hw,t=M.cz+(C()-.5)*M.hd;m.push(new U().compose(_(e,j+.95,t),new _n().setFromAxisAngle(_(0,1,0),C()*6),_(1,1,1))),C()<.4&&m.push(new U().makeTranslation(e+1.35,j+.95,t))}}else{let e=.6,t=M.hw+e,n=M.hd+e,r=M.ux,i=M.uz,a=-i,o=r,l=Math.min(n,t)*.55+.4,u=t>=n,[d,f]=u?[t,n]:[n,t],p=u?r:a,m=u?i:o,h=u?a:r,g=u?o:i,v=(e,t,n)=>_(M.cx+p*e+h*t,n,M.cz+m*e+g*t),y=j,b=j+l,x=Math.max(0,d-f),S=C()<.55?s:c,w=new W(S===c?[3112271,3112271,2777e3,0x9a3b2f,9079434][Math.floor(C()*5)]:0xffffff);e8(S,v(-d,-f,y),v(d,-f,y),v(x,0,b),v(-x,0,b),[0,0,2*d/3,0,(d+x)/3,f/3,(d-x)/3,f/3],w),e8(S,v(d,f,y),v(-d,f,y),v(-x,0,b),v(x,0,b),[0,0,2*d/3,0,(d+x)/3,f/3,(d-x)/3,f/3],w),t8(S,v(d,-f,y),v(d,f,y),v(x,0,b),[0,0,2*f/3,0,f/3,f/3],w),t8(S,v(-d,f,y),v(-d,-f,y),v(-x,0,b),[0,0,2*f/3,0,f/3,f/3],w)}if(T){let n=-1,r=1/0;for(let e=0;e<y.length;e++){let[i,a]=y[e],[o,s]=y[(e+1)%y.length];if(Math.hypot(o-i,s-a)<3)continue;let c=t.project(_((i+o)/2,0,(a+s)/2));c.dist<r&&(r=c.dist,n=e)}if(n>=0){let[t,r]=y[n],[i,a]=y[(n+1)%y.length],o=Math.hypot(i-t,a-r),[s,c,l,u]=e??bb[v++%bb.length],d=Math.min(o*.92,9),m=new K(new sf(d,1.25),new wf({map:mb(s,{bg:c,fg:l,sub:u,w:512,h:140}),roughness:.42,emissive:1118481})),h=(a-r)/o,g=-(i-t)/o;m.position.set((t+i)/2+h*1*.35,k+_b+.2,(r+a)/2+g*1*.35),m.rotation.y=Math.atan2(+h,+g);let b=(i-t)/o,x=(a-r)/o;f(m.position.clone().add(_(-h*.11,0,-g*.11)),_(b*d/2,0,x*d/2).multiplyScalar(1.008),_(0,.65,0),_(h*.09,0,g*.09),new W(3815996)),p.push(m)}}h.push({poly:y,base:A,top:j,shop:T,s:w.s,lateral:w.lateral})}let y=(e,t,n)=>{let r=e=>{let n=e.clone();return n.repeat.set(t,t),n.needsUpdate=!0,n};return new wf({vertexColors:!0,side:2,...e?{map:r(u2.map[e]),normalMap:r(u2.nor[e])}:{},...n})},b=gb(!1),x=gb(!0),S=y(`metal`,.8,{color:0xffffff,roughness:.5,metalness:.2}),C=y(null,1,{roughness:.7}),w=y(`tiles`,1.1,{roughness:.8}),T=y(`metal`,1,{roughness:.55,metalness:.25}),E=y(`concrete`,1.5,{roughness:.95});if(m.length){let e=new vc(x4([new vl(.52,.52,1.35,18),new yl(.53,.16,18).translate(0,.75,0),...[-.4,0,.4].map(e=>new ff(.525,.018,5,18).rotateX(Math.PI/2).translate(0,e,0))]),new wf({color:0xc9ccd0,metalness:.95,roughness:.28}),m.length);m.forEach((t,n)=>e.setMatrixAt(n,t)),e.castShadow=!0,i.add(e)}for(let[e,t]of[[a,b],[o,x],[s,w],[c,T],[l,E],[u,S],[d,C]])e.pos.length&&i.add(n8(e,t));for(let e of p)i.add(e);return{group:i,info:h}}var i8=new W,a8=class{g=[];add(e,t,n=0,r=0,i=0,a=1){let o=e.index?e.toNonIndexed():e;o.deleteAttribute(`uv`),o.translate(n,r,i);let s=o.attributes.position.count,c=new Float32Array(s*3);i8.setHex(t).multiplyScalar(a);for(let e=0;e<s;e++)c.set([i8.r,i8.g,i8.b],e*3);return o.setAttribute(`color`,new ao(c,3)),this.g.push(o),this}box(e,t,n,r,i,a,o,s=1){return this.add(new q(e,t,n),r,i,a,o,s)}mesh(){let e=new K(x4(this.g),new wf({vertexColors:!0,roughness:.8,side:2}));return e.castShadow=!0,e}},o8=[0xc8352e,2386088,0xe0a526,8010380,3115610,0xf0ece2,2042948,0xe0708a,3580832,3815994],s8=[0xf0a81e,0xd8d23a,0xb82c3e,8300594,0xe8742a,6957626];function c8(e,t,n,r=5){let i=Math.abs(Math.round(e*7919))%0x7ffffffe+1,a=()=>(i=i*16807%0x7fffffff)/0x7fffffff,o=e=>e[Math.floor(a()*e.length)],s=new pi,c=new a8,l=1.6,u=r/2,d=o([0xb8322c,2776980,3111500,0xd8952a,6961788]),f=8018490;for(let e of[-u+.1,0,u-.1])for(let t of[-1.6,l])c.add(new vl(.045,.05,2.8499999999999996,7),9075298,e,1.3249999999999997,t);c.box(r,2.3,.06,0xb9ad94,0,1.15,-1.6,.75);for(let e of[-1,1])c.box(.05,1.5,l*1.6,0xb9ad94,e*(u-.05),.75,-.35,.8);c.box(r,.05,.05,f,0,2.3699999999999997,l),c.box(r,.05,.05,f,0,2.3,.4),c.box(r-.3,.12,l*2,9276034,0,0,0),c.box(r-.35,.06,1.15,f,0,.86,.95);{let t=new sf(r-.3,.82,44,1),n=t.attributes.position;for(let t=0;t<n.count;t++)n.setZ(t,Math.sin(n.getX(t)*9+e)*(n.getY(t)<0?.055:.012));t.computeVertexNormals(),c.add(t,d,0,.47,1.55),c.box(r-.3,.05,1.2,d,0,.9,.95,1.05),c.box(r-.29,.07,.02,0xe8cf8a,0,.8,1.575)}let p=(e,t,n,r)=>{c.box(.36,.52,.05,r,e,t-.3,n);for(let i of[-1,1]){let a=new q(.2,.17,.045);a.rotateZ(i*-.65),c.add(a,r,e+i*.24,t-.14,n,.92)}c.box(.14,.1,.055,[0xf4efe4,0xe8b93a,1907999][Math.floor(Math.abs(e*13+t))%3],e,t-.27,n+.004),c.box(.02,.1,.02,5592405,e,t+.02,n)},m=(e,t,n,r)=>{c.box(.62,.16,.5,0xa07a4a,e,.99,t);for(let i=0;i<3;i++)for(let o=0;o<4-i;o++)for(let s=0;s<3-i;s++)c.add(new af(r,1),n,e+(o-(3-i)/2)*.145,1.1+i*.1,t+(s-(2-i)/2)*.145,.82+a()*.35)};if(t===`clothes`){for(let e=-u+.45;e<u-.3;e+=.5)a()<.9&&p(e,2.3299999999999996,1.58,o(o8)),p(e+.2,2.25,.42,o(o8)),p(e,2.1,-1.5,o(o8));for(let e=-u+.4;e<u-.3;e+=.42)for(let t=0;t<2;t++){let n=2+Math.floor(a()*5);for(let r=0;r<n;r++)c.box(.34,.045,.38,o(o8),e,.95+r*.05,.7+t*.48)}}else if(t===`fruit`){for(let e=-u+.5,t=Math.floor(a()*6);e<u-.3;e+=.68,t++)for(let n=0;n<2;n++)m(e,.66+n*.54,s8[(t+n*3)%s8.length],.075);for(let e=0;e<4;e++)for(let t=0;t<9;t++){let n=new gl(.03,.14,2,5);n.rotateZ((t%3-1)*.5),c.add(n,0xe6c02c,-u+.8+e*(r-1.6)/3+(t%3-1)*.07,2.13-Math.floor(t/3)*.13,1.55,.85+a()*.25)}}else if(t===`gifts`){for(let e=-u+.4;e<u-.3;e+=.3)for(let t=0;t<3;t++){let n=o([0xd8a030,9067060,0xb84a34,2783882,0xe8e2d2,3828282]),r=.1+a()*.18;a()<.5?c.add(new of([[0,0],[.07,0],[.09,r*.4],[.04,r*.8],[.055,r]].map(([e,t])=>new V(e,t)),9),n,e,.93,.55+t*.36):c.box(.14,r,.11,n,e,.93+r/2,.55+t*.36)}for(let e=-u+.5;e<u-.3;e+=.55)c.add(new yl(.24,.17,14,1,!0),14203e3,e,2.13,l),p(e,2.1,-1.5,o(o8)),c.add(new df(.13,10,8),o([0xd8352e,0xf0a020,3115610,0xe0608a]),e+.27,2.0999999999999996,.42)}else{c.box(1.25,.75,.62,0xb8bcc0,-u+1.05,1.3,1.05),c.box(1.15,.45,.02,0x9fc0c8,-u+1.05,1.42,1.37);for(let e=0;e<3;e++)c.add(new vl(.22,.19,.3,14),0xc4c8cc,.1+e*.55,1.08,.9),c.add(new vl(.2,.2,.02,14),[0xc8642a,9083450,0xb8322c][e],.1+e*.55,1.22,.9);for(let e=0;e<9;e++)c.add(new vl(.035,.04,.22,8),o([0xb8322c,3811866,0xe0c890,5933626]),u-.4-e%3*.11,1.03,.7+Math.floor(e/3)*.12)}if(a()<.6){let e=(a()<.5?-1:1)*(u-.5);c.box(.75,.42,.46,o([0xc8352e,2386088,0xe07a2a]),e,.24,1.9500000000000002),c.box(.78,.07,.49,0xf0eee8,e,.48,1.9500000000000002)}s.add(c.mesh());let h=u2.map.metal.clone();h.repeat.set(2.2,1.6),h.needsUpdate=!0;let g=u2.nor.metal.clone();g.repeat.copy(h.repeat),g.needsUpdate=!0;let _=new K(new q(r+.5,.05,4.9),new wf({map:h,normalMap:g,color:n,roughness:.55,metalness:.15}));return _.position.set(0,2.75,.35),_.rotation.x=.11,_.castShadow=!0,s.add(_),s}function l8(e,n,r){let i=e.clone();return i.needsUpdate=!0,i.wrapS=i.wrapT=t,i.repeat.set(n,r),i}function u8(){let e=document.createElement(`canvas`);e.width=256,e.height=384;let t=e.getContext(`2d`);t.clearRect(0,0,256,384),t.fillStyle=`#e0b23a`;for(let e=0;e<5;e++){let n=70-e*12;t.fillRect(128-n/2,120-e*18,n,16)}t.beginPath(),t.moveTo(118,30),t.lineTo(128,0),t.lineTo(138,30),t.fill(),t.save(),t.translate(128,250),t.fillStyle=`#c8102e`,t.beginPath(),t.ellipse(0,0,92,118,0,0,Math.PI*2),t.fill(),t.fillStyle=`#f0c75e`,t.beginPath(),t.ellipse(0,0,76,100,0,0,Math.PI*2),t.fill(),t.fillStyle=`#1f4fa0`,t.beginPath(),t.ellipse(0,0,58,78,0,0,Math.PI*2),t.fill(),t.fillStyle=`#ffd54a`;for(let e=0;e<16;e++)t.rotate(Math.PI/8),t.fillRect(-3,12,6,30);t.beginPath(),t.arc(0,0,18,0,Math.PI*2),t.fill(),t.restore(),t.fillStyle=`#e8a0b0`,t.fillRect(48,352,160,20);let n=new fl(e);return n.colorSpace=ft,n}function d8(){let e=new pi,t=new wf({map:l8(ub(),8,2),roughness:.9,color:0xb9b6ae}),n=new Ef({map:l8(fb(`#3f8f5a`),30,1),side:2}),r=(t,n,r=0,i=0,a=0,o=1,s=1,c=1)=>{let l=new K(t,n);return l.position.set(r,i,a),l.scale.set(o,s,c),l.castShadow=!0,l.receiveShadow=!0,e.add(l),l};r(new vl(26,27,2,40),t,0,1,0),r(new vl(27.6,27.6,.9,40,1,!0),n,0,2.3,0),r(new vl(15.5,15.5,6,32),new wf({color:0xd8d4cb,roughness:.9}),0,5,0);for(let e=0;e<28;e++){let n=e/28*Math.PI*2;r(new vl(.75,.75,6,8),t,Math.cos(n)*18.5,5,Math.sin(n)*18.5)}r(new vl(20,19.5,1.6,40),t,0,8.8,0),r(new vl(20.3,20.3,.6,40,1,!0),n,0,9.4,0);for(let[t,n]of[[0,!0],[1,!1]]){let r=new K(o3(`buddha.${t}`),p8());r.position.y=9.6,r.castShadow=n,r.receiveShadow=!0,r.userData.near=n,r.name=n?`buddha-near`:`buddha-far`,r.visible=n,e.add(r)}let i=new K(new sf(5.6,8.4),new wf({map:u8(),transparent:!0,roughness:.4,metalness:.2})),a=.5;return i.position.set(Math.sin(a)*17.6,16.2,Math.cos(a)*17.6),i.rotation.y=a,i.rotation.x=-.2,e.add(i),e}var f8=null;function p8(){return f8??=s3([[0xeeebe3,.34],[0xf3f0e8,.3],[0xe6e3db,.42],[0xe9e5dc,.38]],{key:`marble`,grime:.1,fragment:`{ vec3 an = abs(normalize(cross(dFdx(vBind), dFdy(vBind)))); vec2 tuv = an.y > .7 ? vBind.xz : an.x > .6 ? vBind.zy : vBind.xy; tuv *= mi == 3 ? 1.1 : 1.6; vec2 id = floor(tuv + vec2(floor(mod(floor(tuv.y), 2.)) * .5, 0.)), f = abs(fract(tuv + vec2(floor(mod(floor(tuv.y), 2.)) * .5, 0.)) - .5); float w = fwidth(tuv.x) + fwidth(tuv.y), j = smoothstep(.5 - .03 - w, .5 - .012, max(f.x, f.y)) * clamp(1.2 - w * 2.2, 0., 1.);
      float t = h21(id); pcol *= .93 + .10 * t; pcol = mix(pcol, vec3(.45, .44, .41), j * (mi == 3 ? .5 : .28)); gRough += j * .4 + (t - .5) * .12; float rain = vn(vec2(vBind.x * .9 + vBind.z * .9, vBind.y * .09)) * vn(vBind.xz * .3 + vBind.y * .05); pcol *= 1. - .28 * smoothstep(.25, .75, rain) * (1.25 - vMat.y); }`})}function m8(){let e=new pi,t=s3([[0xe0a83a,.26,1],[0xe6b046,.22,1],[0xc98f2c,.35,1],[0xd69c34,.3,1]],{key:`gold`,grime:.25}),n=new wf({map:u2.map.plaster,normalMap:u2.nor.plaster,color:0xe8e0d0,roughness:.8});for(let[t,r,i]of[[6.6,.5,.25],[6,1.3,1.1],[6.4,.3,1.85]]){let a=new K(new q(t,r,t),n);a.position.y=i,a.castShadow=a.receiveShadow=!0,e.add(a)}let r=new K(o3(`buddha.1`),t);return r.scale.setScalar(.165),r.position.y=2,r.castShadow=r.receiveShadow=!0,e.add(r),e}var h8=u3({key:`vehicle`,grime:.1}),g8=(e,t=0xffffff,n=2433311,r=.25)=>[[e,.24,r],[725011,.05,.5],[1315862,.6],[1381653,.93],[0xa9adb1,.3,.8],[0xfff3d6,.12,.1],[0xa3141a,.2],[t,.3],[n,.65]],_8=(e,t=0)=>l3(`car.${t}`,g8(e)),v8=(e,t=0)=>l3(`hatch.${t}`,g8(e)),y8=(e,t=0)=>l3(`pickup.${t}`,g8(e)),b8=(e,t=0)=>l3(`van.${t}`,g8(e)),x8=(e,t,n=0)=>l3(`tuk.${n}`,g8(e,t,8003359,.05)),S8=(e,t=0)=>l3(`atv.${t}`,g8(e,0xffffff,1315860,0)),C8=(e,t=0)=>l3(`scooter.${t}`,g8(e,0xffffff,1775896,.1));function w8(e,t,n,r=0x9a6641,i=0){return l3(`${n===null?`scooter_bare`:`scooter_rider`}.${i}`,[...g8(e,n??1380364,1775896,.1),[t,.85],[2830400,.85],[r,.55]])}var T8=Math.atan2(.985,.174);function E8(e){let t=e.world.landmarks.find(e=>e.kind===`big_buddha`);t&&xy(e.near,t.x,t.z,34,375,14);let n=e.world.landmarks.find(e=>e.kind===`parking`);if(n?.poly){let t=n.poly.map(([t,n])=>by(e,t,n)).sort((e,t)=>e-t);Sy(e.near,n.poly,t[Math.floor(t.length/2)],6)}for(let t of e.world.landmarks)(t.kind===`atv`||t.kind===`tiger`)&&xy(e.near,t.x,t.z,12,by(e,t.x,t.z),10)}var ex=e=>new Ef(e),tx=ex({color:0x9a9a9a});function nx(e,t,n,r,i=2.2){let a=new pi,o=ex({map:mb(e,{...t,w:512,h:Math.round(512*r/n)})}),s=new K(new q(n,r,.15),[tx,tx,tx,tx,o,tx]);s.position.y=i+r/2,s.castShadow=!0,a.add(s);for(let e of[-.4,.4]){let t=new K(new vl(.07,.07,i+r*.6,6),tx);t.position.set(e*n,(i+r*.6)/2,-.1),a.add(t)}return a}function rx(e,t,n,r){let i=new pi,a=ex({color:7031342});for(let[r,o]of[[-1,-1],[1,-1],[-1,1],[1,1]]){let s=new K(new q(.25,n,.25),a);s.position.set(r*e/2,n/2,o*t/2),s.castShadow=!0,i.add(s)}let o=new K(new q(e,.3,t),a);o.position.y=.15,i.add(o);let s=new K(new yl(Math.hypot(e,t)*.62,n*.8,4,1).rotateY(Math.PI/4).scale(e/Math.max(e,t),1,t/Math.max(e,t)),r);return s.position.y=n+n*.4,s.castShadow=!0,i.add(s),i}function ix(e,t,n){let r=new H(0,1,0),[i,a]=Array.isArray(e)?e:[e,null];return new b4(i,a,t,n.map(e=>new U().compose(e.p,new _n().setFromAxisAngle(r,e.yaw),new H().setScalar(e.s??1))),a?38:90).group}var ax=e=>[e(0),e(1)],ox=[],sx={poly:[],y:0},cx=(e,t,n,r,i)=>{let a=Math.cos(n),o=Math.sin(n);ox.push([[-r,-i],[r,-i],[r,i],[-r,i]].map(([n,r])=>[e+(n*a+r*o)/2,t+(-n*o+r*a)/2]))};function lx(e,n){let r=new pi,i=[],a=(t,n)=>by(e,t,n),o=n.width/2,s=(e,t,r)=>{let i=n.pointAt(e),s=n.rightAt(e);return i.addScaledVector(s,t*(o+r)),i.y=a(i.x,i.z),i},c=(e,t)=>{let r=n.rightAt(e);return Math.atan2(-r.x*t,-r.z*t)},l=(e,t,r=22,i=6)=>{n.tangentAt(e);let a=n.pointAt(e-r),s=n.rightAt(e),c=a.clone().addScaledVector(s,-t*1.5).setY(a.y+i),l=n.pointAt(e+6).addScaledVector(s,t*(o+6));return l.y+=3,{from:c,to:l}},u=t=>e.world.landmarks.filter(e=>e.kind===t),d=u(`big_buddha`)[0];if(d){let e=d8();e.position.set(d.x,374.5,d.z),e.rotation.y=T8,r.add(e);let t=m8();t.position.set(d.x+4,375,d.z+32),t.rotation.y=T8,r.add(t);let n=new pi,a=ex({color:0xeeeeea,map:ub()});for(let e=0;e<12;e++){let t=new K(new q(10,.5,1.2),a);t.position.set(0,369+e*.5,-e*1.1),t.receiveShadow=!0,n.add(t)}for(let e of[-1,1]){let t=new K(new vl(.45,.6,14,8),a);t.position.set(e*5.4,372.2,-6),t.rotation.x=Math.atan2(13.2,6)-Math.PI/2+.1,n.add(t);let r=new K(new yl(1,2.6,6),a);r.position.set(e*5.4,370.4,1.2),r.rotation.x=.4,n.add(r)}let o=Math.atan2(-(d.x-30-d.x),0);n.position.set(d.x-34,0,d.z+2),n.rotation.y=-Math.PI/2+0*o,r.add(n),i.push({kind:`big_buddha`,name:`Big Buddha`,s:0,pos:e.position.clone(),camera:{from:new H(d.x-120,383,d.z+50),to:new H(d.x,400,d.z)}});let s=Math.sin(T8),c=Math.cos(T8);i.push({kind:`buddha_front`,name:`Big Buddha (front)`,s:0,pos:e.position.clone(),camera:{from:new H(d.x+s*75-c*20,379,d.z+c*75+s*20),to:new H(d.x,401,d.z)}})}let f=u(`parking`)[0];if(f?.poly){let e=f.poly.map(([e,t])=>a(e,t)),i=e.reduce((e,t)=>e+t,0)/e.length,c=new lf(new _u(f.poly.map(([e,t])=>new V(e,-t)))).rotateX(-Math.PI/2),l=ub().clone();l.needsUpdate=!0,l.repeat.set(.25,.25),l.wrapS=l.wrapT=t;let u=ex({map:l,color:0xb8b4aa});u.polygonOffset=!0,u.polygonOffsetFactor=-3;let d=new K(c,u);d.position.y=i+.08,d.name=`terrain`,sx.poly=f.poly,sx.y=i+.08,d.receiveShadow=!0,r.add(d);let p=(e,t)=>{let n=!1,r=f.poly;for(let i=0,a=r.length-1;i<r.length;a=i++){let[o,s]=r[i],[c,l]=r[a];s>t!=l>t&&e<(c-o)*(t-s)/(l-s)+o&&(n=!n)}return n},m=f.poly.map(e=>e[0]),h=f.poly.map(e=>e[1]),g=[[],[],[],[]],_=[[],[],[]],v=0;for(let e=Math.min(...m)+4;e<Math.max(...m)-3;e+=3.2)for(let t=Math.min(...h)+5;t<Math.max(...h)-4;t+=9){if(!p(e,t)||n.project(new H(e,0,t)).dist<o+3||++v%3==0)continue;let r={p:new H(e,i+.05,t),yaw:(v%2?0:Math.PI)+v%5*.03};cx(e,t,r.yaw,1.8,4),v%4<2?g[v%4].push(r):_[v%3].push(r)}[[0xd7261e,0xffd400],[1989591,0xffffff],[8311585,1989591],[0xffc400,0xd7261e]].forEach(([e,t],n)=>g[n].length&&r.add(ix(ax(n=>x8(e,t,n)),h8,g[n]))),[0xf2f2f2,2236962,0xb5b9bd].forEach((e,t)=>_[t].length&&r.add(ix(ax(t=>_8(e,t)),h8,_[t])));let y=[];for(let e=0;e<4;e++){let t=s(14+e*4.5,-1,2.2),r=Math.atan2(n.tangentAt(14).x,n.tangentAt(14).z);y.push({p:t,yaw:r}),cx(t.x,t.z,r,1.8,4)}r.add(ix(ax(e=>x8(0xd7261e,0xffd400,e)),h8,y.slice(0,2))),r.add(ix(ax(e=>x8(0xffc400,0xd7261e,e)),h8,y.slice(2)))}{let e=s(26,1,6),t=new pi,o=new K(new q(9,3.4,6),ex({map:db(`#f1e3c2`,8)}));o.position.y=1.7,o.castShadow=!0,t.add(o);let u=new K(new q(11,.3,8),ex({map:fb(`#2f7d4f`)}));u.position.y=3.6,u.rotation.x=.08,t.add(u);let d=nx(`CAFE · กาแฟ`,{bg:`#3b2314`,fg:`#ffe2a8`,sub:`COFFEE · COCONUT · ICE CREAM`},6,1.4,2.4);d.position.set(0,0,3.4),t.add(d);for(let e=0;e<3;e++){let n=new K(new yl(1.4,.6,8),ex({color:[0xd32f2f,0xffffff,1668818][e]}));n.position.set(-3+e*3,2.5,5.2),t.add(n);let r=new K(new vl(.04,.04,2.4,4),tx);r.position.set(-3+e*3,1.2,5.2),t.add(r);let i=new K(new vl(.5,.5,.75,8),ex({color:0xeeeeee}));i.position.set(-3+e*3,.38,5.2),t.add(i)}t.position.copy(e).addScaledVector(n.rightAt(26),5),t.position.y=a(t.position.x,t.position.z),t.rotation.y=c(26,1),cx(t.position.x,t.position.z,t.rotation.y,9,6),r.add(t),i.push({kind:`cafe`,name:`Cafe by the car park`,s:26,pos:t.position.clone(),camera:l(26,1,26,4)})}{let e=[`clothes`,`fruit`,`gifts`,`food`,`clothes`,`gifts`,`fruit`];for(let t=34;t<120;t+=5.5){let n=s(t,-1,4.5),i=Math.round((t-34)/5.5),a=c8(t,e[i%e.length],[5216872,4164188,5940596][i%3]);a.position.copy(n),a.rotation.y=c(t,-1),cx(n.x,n.z,a.rotation.y,5,3.3),r.add(a)}}{let e=n.pointAt(7),t=n.rightAt(7),s=n.tangentAt(7),c=Math.atan2(s.x,s.z),l=new pi,u=ex({color:0xd62020});for(let e of[-1,1]){let t=new K(new vl(.6,.7,6.5,10),u);t.position.set(e*(o+1.2),3.25,0),l.add(t)}let d=new K(new q(n.width+3.6,1.6,1),[u,u,u,u,ex({map:mb(`BIG BUDDHA DOWNHILL`,{bg:`#d62020`,fg:`#ffffff`,w:1024,h:160})}),ex({map:mb(`START · เริ่ม`,{bg:`#d62020`,fg:`#ffd400`,w:1024,h:160})})]);d.position.y=6.6,l.add(d);let f=new K(new sf(n.width+3.6,.5),ex({map:hb(),side:2}));f.position.set(0,5.6,.51),l.add(f),l.position.set(e.x,e.y,e.z),l.rotation.y=c+Math.PI;for(let n of[-1,1])cx(e.x+t.x*n*(o+1.2),e.z+t.z*n*(o+1.2),c,1.2,1.2);l.traverse(e=>{e.castShadow=!0}),r.add(l);let p=new K(new sf(n.width,.8),ex({map:hb()}));p.rotation.x=-Math.PI/2,p.rotation.z=-c,p.position.set(e.x,e.y+.09,e.z),r.add(p);let m=e.clone().addScaledVector(t,o+.8).addScaledVector(s,9);m.y=a(m.x,m.z);let h=new K(new q(.5,1.1,.5),ex({color:0xf2c200}));h.position.copy(m).setY(m.y+.55),r.add(h);let g=document.createElement(`canvas`);g.width=128,g.height=8;let _=g.getContext(`2d`);for(let e=0;e<8;e++)_.fillStyle=e%2?`#fff`:`#d62020`,_.fillRect(e*16,0,16,8);let v=new fl(g);v.colorSpace=ft;let y=new K(new q(.12,.12,6),ex({map:v}));y.position.copy(m).setY(m.y+1.1),y.rotation.y=c+Math.PI/2,y.rotateX(-1.2),y.translateZ(-2.8),r.add(y),i.push({kind:`start`,name:`Start line`,s:0,pos:e.clone(),camera:{from:n.pointAt(0).addScaledVector(s,-18).setY(e.y+4),to:e.clone().setY(e.y+3)}})}let p=ex({map:pb()});for(let u of e.world.landmarks){let e=u.side||1,d=Math.min(n.length-5,Math.max(5,u.s)),f=u.offset<60,m=f?new H(u.x,a(u.x,u.z),u.z):s(d,e,14),h=c(d,e);switch(u.kind){case`rabbit_cafe`:{let t=new pi,n=new K(new q(10,.4,7),ex({color:9071174}));n.position.y=.6,t.add(n);let a=new K(new q(6,3,4),ex({map:db(`#f6efe1`,5)}));a.position.set(0,2.1,-1.4),t.add(a);let o=new K(new yl(5,1.8,4).rotateY(Math.PI/4).scale(1.2,1,.9),ex({map:fb(`#b8452f`)}));o.position.set(0,4.5,-1.4),t.add(o);let c=[];for(let e=0;e<9;e++)c.push({p:new H(-4+e%5*2,.8,1+Math.floor(e/5)*1.3),yaw:e*.7,s:1+e%3*.15});t.add(ix(h3(),d3,c)),t.add(ix(h3(8018496),d3,[{p:new H(3,.8,2.4),yaw:2}])),t.position.copy(s(d,e,9)),t.rotation.y=h,t.traverse(e=>{e.castShadow=!0}),r.add(t);let f=nx(`RABBIT CAFE`,{bg:`#ffffff`,fg:`#e75480`,sub:`กาแฟ · ชมวิว · กระต่าย`},4.2,1.6,1.6);f.position.copy(s(d-12,e,1.8)),f.rotation.y=h,r.add(f),i.push({kind:u.kind,name:u.name,s:d,pos:t.position.clone(),camera:l(d,e)});break}case`cafe`:{let t=new pi,n=new K(new q(12,.4,8),ex({color:8215098}));n.position.y=.4,t.add(n);let a=new K(new q(7,3.2,4.5),ex({map:db(`#efe6d2`,6)}));a.position.set(0,2,-1.5),t.add(a);let o=new K(new q(13,.25,9),p);o.position.set(0,3.9,0),o.rotation.x=.1,t.add(o);for(let[e,n]of[[-5.5,3.6],[5.5,3.6],[-5.5,-3.6],[5.5,-3.6]]){let r=new K(new q(.2,3.6,.2),ex({color:5979942}));r.position.set(e,2,n),t.add(r)}t.position.copy(f&&u.offset<30?m:s(d,e,10)),t.rotation.y=h,t.traverse(e=>{e.castShadow=!0}),r.add(t);let c=nx(u.name.toLowerCase().includes(`chili`)?`CHILI CAFE`:u.name.toLowerCase().includes(`baan`)?`BAAN CAFE · SEA VIEW`:`SEAVIEW CAFE`,{bg:`#2e7d32`,fg:`#ffffff`,sub:`กาแฟสด · อาหารไทย`},4.4,1.5,1.6);c.position.copy(s(d-10,e,1.8)),c.rotation.y=h,r.add(c),i.push({kind:u.kind,name:u.name,s:d,pos:t.position.clone(),camera:l(d,e)});break}case`elephant`:{let t=new pi,o=u.offset<40?m.clone():s(d,e,18),c=e=>{let t=1e9;for(let r of[-10,-5,0,5,10])for(let i of[-5,1,7]){let a=Math.cos(h),o=Math.sin(h);t=Math.min(t,n.project(new H(e.x+r*a+i*o,0,e.z-r*o+i*a)).dist)}return t};for(let t=12;c(o)<n.width/2+2&&t<40;t+=2)o=s(d,e,t);let f=rx(6,5,3,p);f.position.set(-6,0,-3),t.add(f);let g=rx(4,4,2.6,p);g.position.set(5,0,-5),t.add(g);let _=new K(new q(2.5,2.6,2.5),ex({color:7031342}));_.position.set(2,1.3,2),t.add(_);let v=[{p:new H(-1,0,4),yaw:.6},{p:new H(6,0,1),yaw:-.9}];(u.name===`Elephant farm`||u.name===`Elephant bathing`)&&v.push({p:new H(-8,0,3),yaw:2.2}),t.add(ix(ax(e=>p3(e)),d3,v));let y=new K(new q(20,1.2,.15),ex({color:0xa88a52}));y.position.set(0,.6,7),t.add(y),t.position.copy(o),t.position.y=a(o.x,o.z),t.rotation.y=h,t.traverse(e=>{e.castShadow=!0}),r.add(t);let b=nx(u.name===`Elephant bathing`?`ELEPHANT BATHING`:u.name===`Elephant Feeding`?`FEED THE ELEPHANTS`:`ELEPHANT CAMP`,{bg:`#5d4037`,fg:`#ffe082`,sub:`ปางช้าง · ELEPHANT CARE`},4.6,1.7,1.8);b.position.copy(s(d-14,e,1.8)),b.rotation.y=h,r.add(b),i.push({kind:u.kind,name:u.name,s:d,pos:t.position.clone(),camera:l(d,e,26,5)});break}case`tiger`:{let n=new pi,a=document.createElement(`canvas`);a.width=64,a.height=64;let o=a.getContext(`2d`);o.fillStyle=`#e57a1c`,o.fillRect(0,0,64,64),o.fillStyle=`#141414`;for(let e=0;e<64;e+=16)o.beginPath(),o.moveTo(0,e),o.lineTo(64,e+8),o.lineTo(64,e+14),o.lineTo(0,e+5),o.fill();let c=new fl(a);c.colorSpace=ft,c.wrapS=c.wrapT=t,c.repeat.set(1,3);for(let e of[-5,5]){let t=new K(new q(1.4,5,1.4),ex({map:c}));t.position.set(e,2.5,0),n.add(t)}let f=new K(new q(11.5,1.6,.8),[tx,tx,tx,tx,ex({map:mb(`TIGER PARK`,{bg:`#141414`,fg:`#ff8c1a`,sub:`สวนเสือ · BIG BUDDHA`,w:1024,h:150})}),tx]);f.position.set(0,5.6,0),n.add(f),n.add(ix(ax(e=>m3(e)),d3,[{p:new H(-8.5,0,1.5),yaw:.4},{p:new H(8.5,0,1.5),yaw:-.4}]));let p=[{p:new H(-6,0,-9),yaw:.1},{p:new H(-2,0,-10),yaw:.1},{p:new H(3,0,-9.5),yaw:-.1}];n.add(ix(ax(e=>y8(0xf5f5f5,e)),h8,p)),n.position.copy(s(d,e,6)),n.rotation.y=h,n.traverse(e=>{e.castShadow=!0}),r.add(n),i.push({kind:u.kind,name:u.name,s:d,pos:n.position.clone(),camera:l(d,e,30,5)});break}case`atv`:{let t=new pi,n=new K(new q(10,3,5),ex({map:db(`#dcd3bf`,9,!1)}));n.position.set(0,1.5,-5),t.add(n);let a=new K(new q(11,.2,7),ex({map:fb(`#1f5fa8`)}));a.position.set(0,3.2,-4.5),a.rotation.x=.08,t.add(a),[0xd32f2f,0xffb300,2001125,3046706,0xff6f00].forEach((e,n)=>t.add(ix(ax(t=>S8(e,t)),h8,[0,1].map(e=>({p:new H(-6+n*2.8,0,e*2.4),yaw:Math.PI+n%2*.1})))));let o=new K(new _l(11,16).rotateX(-Math.PI/2),ex({color:0xa86a3e}));o.position.y=.06,t.add(o),t.position.copy(s(d,e,12)),t.rotation.y=h,t.traverse(e=>{e.castShadow=!0}),r.add(t);let c=nx(u.name.includes(`Buggy`)?`ATV · BUGGY TOURS`:`ATV ADVENTURE`,{bg:`#ff6f00`,fg:`#111`,sub:`ขับ ATV · JUNGLE TRAIL`},4.6,1.7,1.8);c.position.copy(s(d-12,e,1.8)),c.rotation.y=h,r.add(c),i.push({kind:u.kind,name:u.name,s:d,pos:t.position.clone(),camera:l(d,e)});break}case`seven_eleven`:case`big_c`:{let t=new pi,n=u.kind===`seven_eleven`,c=new K(new q(10,3.6,8),ex({color:0xf4f4f0}));c.position.y=1.8,t.add(c);let f=new K(new sf(8.4,2.4),ex({color:0x9cc6d8,emissive:3359824}));f.position.set(0,1.25,4.01),t.add(f);let p=new K(new q(10.4,1.3,.3),[tx,tx,tx,tx,ex({map:n?mb(`24 HRS · MART`,{bg:`#ffffff`,fg:`#1a7a3c`,stripes:[`#f47b20`,`#1a8a3c`,`#e2231a`],w:768,h:160}):mb(`MINI MART`,{bg:`#8dc63f`,fg:`#ffffff`,sub:`มินิมาร์ท · OPEN DAILY`,w:768,h:160})}),tx]);p.position.set(0,3.25,4.1),t.add(p);let m=new K(new q(10.4,.15,2.2),ex({color:n?1739324:6134314}));m.position.set(0,2.75,5.1),t.add(m);let g=s(d,e,dx(u,o));t.position.copy(g),t.position.y=a(g.x,g.z),t.rotation.y=h,t.traverse(e=>{e.castShadow=!0}),r.add(t),i.push({kind:u.kind,name:u.name,s:d,pos:t.position.clone(),camera:l(d,e,24,3)})}}}{let e=n.length-4,t=n.pointAt(e),a=n.tangentAt(e),s=new pi,c=ex({color:1982664});for(let e of[-1,1]){let t=new K(new vl(.6,.7,6.5,10),c);t.position.set(e*(o+1.2),3.25,0),s.add(t)}let l=ex({map:mb(`FINISH · CHALONG`,{bg:`#1e40c8`,fg:`#ffd400`,w:1024,h:160})}),u=new K(new q(n.width+3.6,1.6,1),[c,c,c,c,l,l]);u.position.y=6.6,s.add(u),s.position.copy(t),s.rotation.y=Math.atan2(a.x,a.z)+Math.PI,r.add(s);let d=new K(new sf(n.width,.8),ex({map:hb()}));d.rotation.x=-Math.PI/2,d.rotation.z=-Math.atan2(a.x,a.z),d.position.set(t.x,t.y+.09,t.z),r.add(d),i.push({kind:`finish`,name:`Finish`,s:e,pos:t.clone(),camera:{from:n.pointAt(e-30).setY(t.y+4),to:t.clone().setY(t.y+3)}})}return{group:r,placed:i}}var ux=(e,t)=>e.world.landmarks.filter(e=>e.kind===`seven_eleven`||e.kind===`big_c`||e.kind===`big_buddha`).map(e=>{if(e.kind===`big_buddha`)return{x:e.x,z:e.z,r:55};let n=Math.min(t.length-5,Math.max(5,e.s)),r=t.pointAt(n).addScaledVector(t.rightAt(n),(e.side||1)*(t.width/2+dx(e,t.width/2)));return{x:r.x,z:r.z,r:11}});function dx(e,t){return Math.max(9,e.offset-t+5)}var fx=e=>new Ef(e),px=e=>!!e&&/^[\x20-\x7e’']+$/.test(e);function mx(e){let t=e.name&&e.name.length<=26?e.name.toUpperCase().replace(`’`,`'`):null,n=e.cuisine??``;switch(e.cat){case`food`:return/noodle/.test(n)||/soup|rice soup/i.test(e.name??``)?[t??`ก๋วยเตี๋ยว`,`#d62d20`,`#fff`,t?`โจ๊ก · ก๋วยเตี๋ยว`:`NOODLE SOUP`]:[t??`ร้านอาหาร`,`#c8102e`,`#fff`,t?`อาหารไทย · THAI FOOD`:`THAI FOOD`];case`cafe`:return[t&&px(e.name)?t:`ร้านกาแฟ`,`#4a2c1a`,`#f5deb3`,`กาแฟสด · COFFEE`];case`bar`:return/marley/i.test(e.name??``)?[`REGGAE BAR`,`#1b1b1b`,`#ffd400`,`COLD BEER · LIVE MUSIC`]:[t??`BAR`,`#1b1b1b`,`#ff4d8d`,`COLD BEER`];case`mart`:return[`MINI MART`,`#1f6fbf`,`#fff`,`มินิมาร์ท · 24 ชม.`];case`pharmacy`:return[`ร้านขายยา`,`#0a8a4a`,`#fff`,`✚ PHARMACY`];case`art`:return[t&&px(e.name)?t:`ART GALLERY`,`#f3efe6`,`#7a1f1f`,`ภาพวาด · THAI ART`];case`laundry`:return[`LAUNDRY`,`#2a9fd6`,`#fff`,`ซักรีด · WASH & DRY`];case`beauty`:return[`ร้านเสริมสวย`,`#d0508f`,`#fff`,`BEAUTY · HAIR`];case`clothes`:return[`TAILOR · CLOTHES`,`#3b3b6d`,`#fff`,`ร้านเสื้อผ้า`];case`tattoo`:return[t??`TATTOO`,`#111`,`#e33`,`สัก · TATTOO`];case`pet`:return[`PET SHOP`,`#f2a71b`,`#111`,`ร้านสัตว์เลี้ยง`];case`motorbike`:return[t?`${t} MOTOR`:`ซ่อมรถ`,`#1f4fa0`,`#fff`,`ซ่อมรถ · MOTORBIKE REPAIR`];case`hardware`:return[`วัสดุก่อสร้าง`,`#0b5394`,`#fff`,`HARDWARE`];case`exchange`:return[`EXCHANGE`,`#0d3b66`,`#ffd400`,`แลกเงิน · MONEY`];case`tours`:return[`ATV TOURS`,`#ff6f00`,`#111`,`ขับ ATV · BUGGY`];case`rooms`:return[t??`ROOMS`,`#ffffff`,`#0b5394`,`ห้องพัก · ROOMS FOR RENT`];case`ticket`:return[`TICKETS`,`#7a1f1f`,`#fff`,`จำหน่ายตั๋ว`];case`shop`:return[t??`ร้านค้า`,`#555`,`#fff`,`SHOP`];default:return null}}function hx(e){let t=e.amenity===`pharmacy`?`pharmacy`:e.shop===`convenience`||e.shop===`supermarket`?`mart`:e.shop===`laundry`?`laundry`:e.shop===`hairdresser`?`beauty`:e.shop===`pet`?`pet`:e.shop===`tattoo`?`tattoo`:e.shop===`art`||e.shop===`antiques`?`art`:e.amenity===`fast_food`||e.amenity===`restaurant`?`food`:e.amenity===`cafe`?`cafe`:e.type===`apartments`||e.type===`guest_house`?`rooms`:null;return t?mx({cat:t,name:e.name,osm:``,cuisine:null,x:0,z:0,s:0,offset:0,side:0}):null}function gx(e,t,n){let r=!1;for(let i=0,a=e.length-1;i<e.length;a=i++){let[o,s]=e[i],[c,l]=e[a];s>n!=l>n&&t<(c-o)*(n-s)/(l-s)+o&&(r=!r)}return r}function _x(e,t){let n=new Map,r=new Set;t.forEach((e,t)=>{let r=hx(e);r&&n.set(t,r)});for(let i of e){if(i.osm.startsWith(`way/`)){let e=t.findIndex(e=>Math.abs(e.poly.reduce((e,t)=>e+t[0],0)/e.poly.length-i.x)<1.5&&Math.abs(e.poly.reduce((e,t)=>e+t[1],0)/e.poly.length-i.z)<1.5);if(e>=0){let t=mx(i);t&&n.set(e,t),r.add(i.osm);continue}}let e=t.findIndex(e=>gx(e.poly,i.x,i.z));if(e>=0){let t=mx(i);t&&n.set(e,t),r.add(i.osm)}}return{signs:n,attached:r}}function vx(e,t,n,r,i){let a=new pi,o=[],s=[],c=n.width/2,l=fx({map:pb()}),u=fx({color:7031342}),d=[],f=(e,t,n)=>i.some(r=>r.poly.some(([r,i])=>Math.hypot(r-e,i-t)<n)||gx(r.poly,e,t));for(let i of e){if(t.has(i.osm)||i.s<180||i.cat===`artwork`&&/^arch$/i.test(i.name??``))continue;let e=n.project(new H(i.x,0,i.z)),p=Math.sign(e.lateral)||1,m=e.s,h=n.rightAt(m),g=n.pointAt(m),_=Math.max(c+4,Math.min(e.dist,c+16)),v=g.clone().addScaledVector(h,p*_);if(d.some(e=>e.distanceTo(v)<7)&&v.addScaledVector(n.tangentAt(m),8),i.cat!==`viewpoint`&&i.cat!==`bus`&&f(v.x,v.z,3))continue;v.y=r(v.x,v.z),d.push(v.clone());let y=Math.atan2(-h.x*p,-h.z*p),b=new pi,x=5,S=4,C=mx(i);switch(i.cat){case`viewpoint`:{let e=new K(new q(7,.3,4),u);e.position.y=.5,b.add(e);for(let e=-3;e<=3;e+=1.5){let t=new K(new q(.12,1.1,.12),u);t.position.set(e,1.2,-1.9),b.add(t)}let t=new K(new q(7,.1,.1),u);t.position.set(0,1.7,-1.9),b.add(t);let n=new K(new q(2.4,.12,.5),u);n.position.set(-1.5,1.05,0),b.add(n);let r=nx(`จุดชมวิว · VIEWPOINT`,{bg:`#6b3a1f`,fg:`#ffffff`,sub:i.name?i.name.toUpperCase():`CHALONG BAY`},3.6,1.1,1.2);r.position.set(3.2,0,2.2),b.add(r),x=3.5,S=2;break}case`zipline`:{for(let[e,t]of[[-1.5,-1.5],[1.5,-1.5],[-1.5,1.5],[1.5,1.5]]){let n=new K(new q(.3,9,.3),u);n.position.set(e,4.5,t),b.add(n)}let e=new K(new q(4,.3,4),u);e.position.y=9,b.add(e);let t=new K(new yl(3.4,1.6,4).rotateY(Math.PI/4),l);t.position.y=11.5,b.add(t);let n=new K(new vl(.03,.03,80,4),fx({color:2236962}));n.rotation.x=Math.PI/2-.12,n.position.set(0,4.5,-40),b.add(n);let r=nx(`ZIPLINE · ซิปไลน์`,{bg:`#2e7d32`,fg:`#ffffff`,sub:`JUNGLE ADVENTURE`},3.8,1.2,1.4);r.position.set(3,0,3),b.add(r),x=2,S=2;break}case`artwork`:{let e=document.createElement(`canvas`);e.width=512,e.height=192;let t=e.getContext(`2d`),n=t.createLinearGradient(0,0,512,0);n.addColorStop(0,`#5ec2d8`),n.addColorStop(1,`#f7d26a`),t.fillStyle=n,t.fillRect(0,0,512,192);let r=[`#e63946`,`#ff8fab`,`#ffd166`,`#f4a261`,`#ffffff`,`#9b5de5`];for(let e=0;e<46;e++){let n=e*97%512,i=40+e*53%140,a=8+e%4*5;t.fillStyle=`#2d6a4f`,t.fillRect(n-1,i,3,192-i),t.fillStyle=r[e%r.length];for(let e=0;e<5;e++)t.beginPath(),t.arc(n+Math.cos(e*1.256)*a*.6,i+Math.sin(e*1.256)*a*.6,a*.55,0,7),t.fill();t.fillStyle=`#ffd400`,t.beginPath(),t.arc(n,i,a*.35,0,7),t.fill()}let i=new fl(e);i.colorSpace=ft;let a=new K(new q(9,3,.4),[u,u,u,u,fx({map:i}),fx({color:0xe8e2d4})]);a.position.y=1.5,b.add(a),x=4.5,S=.4;break}case`shelter`:case`bus`:{let e=rx(4,3,2.6,fx({map:fb(`#b8452f`)}));if(b.add(e),i.cat===`bus`){let e=nx(`BUS STOP · ป้ายรถ`,{bg:`#1f4fa0`,fg:`#ffffff`,sub:`↑ BIG BUDDHA · พระใหญ่`},2.6,1,1.6);e.position.set(2.8,0,1.6),b.add(e)}x=2,S=1.5;break}case`bar`:{let e=/marley/i.test(i.name??``),t=new K(new q(5,1.1,1),fx({color:0x9c7a4b}));t.position.set(0,.55,.5),b.add(t),e&&[0xd62020,0xffd400,3050298].forEach((e,t)=>{let n=new K(new q(5.02,.2,1.02),fx({color:e}));n.position.set(0,.35+t*.25,.5),b.add(n)});let n=rx(6,5,2.8,l);b.add(n);for(let e=0;e<4;e++){let t=new K(new vl(.22,.22,.7,6),u);t.position.set(-1.8+e*1.2,.35,1.5),b.add(t)}x=3,S=2.5;break}default:{let e=i.cat===`food`||i.cat===`cafe`,t=C?new W(C[1]).lerp(new W(9079430),.35).getHex():4881064;if(b.add(c8(i.s,e?`food`:i.cat===`art`?`gifts`:[`fruit`,`gifts`,`clothes`][Math.abs(Math.round(i.x))%3],t,6)),C){let e=fx({map:mb(C[0],{bg:C[1],fg:C[2],sub:C[3],w:512,h:140})}),t=fx({color:4473924}),n=new K(new q(5.6,1.2,.15),[t,t,t,t,e,t]);n.position.set(0,3.05,2.3),b.add(n)}if(e)for(let e=0;e<2;e++){let t=new K(new vl(.45,.45,.72,8),fx({color:i.cat===`cafe`?0xffffff:0xd62d20}));t.position.set(-1.6+e*3.2,.36,4.6),b.add(t);for(let t of[-.6,.6]){let n=new K(new vl(.18,.18,.42,6),fx({color:2060223}));n.position.set(-1.6+e*3.2+t,.21,4.6),b.add(n)}}if(i.cat===`art`)for(let e=0;e<3;e++){let t=new K(new q(1,1.3,.06),fx({color:[0xe76f51,2792847,0xe9c46a][e]}));t.position.set(-2+e*2,1,3.4),t.rotation.x=-.15,b.add(t)}if(i.cat===`pharmacy`){let e=new K(new q(.9,.9,.2),fx({color:1688154,emissive:678442}));e.position.set(3.5,2.6,2.4),b.add(e)}x=3.2,S=3}}if(b.position.copy(v),b.rotation.y=y,i.cat===`artwork`||i.cat===`viewpoint`){let e=Math.cos(y)*x,t=-Math.sin(y)*x;b.position.y=Math.max(r(v.x+e,v.z+t),r(v.x-e,v.z-t),v.y)}b.traverse(e=>{e.castShadow=!0}),a.add(b);let w=Math.cos(y),T=-Math.sin(y),E=Math.sin(y),D=Math.cos(y);o.push([[-1,-1],[1,-1],[1,1],[-1,1]].map(([e,t])=>[v.x+w*e*x+E*t*S,v.z+T*e*x+D*t*S])),s.push({cat:i.cat,name:i.name??i.cat,s:m,pos:v.clone()})}for(let e of[950,2450,3950,5520]){if(e>n.length-60)continue;let t=n.rightAt(e),i=n.pointAt(e).addScaledVector(t,c+1.6);i.y=r(i.x,i.z);let o=((n.length-e)/1e3).toFixed(1),s=(e/1e3).toFixed(1),l=new pi,u=fx({map:mb(`CHALONG · ฉลอง  ${o} km`,{bg:`#6b3a1f`,fg:`#ffffff`,border:`#ffffff`,w:768,h:160})}),d=fx({map:mb(`BIG BUDDHA · พระใหญ่  ${s} km`,{bg:`#6b3a1f`,fg:`#ffffff`,border:`#ffffff`,w:768,h:160})}),f=fx({color:7027231}),p=new K(new q(3.6,.75,.08),[f,f,f,f,u,d]);p.position.y=2.4,l.add(p);let m=new K(new vl(.06,.06,2.4,6),fx({color:9080723}));m.position.set(1.4,1.2,0),l.add(m);let h=n.tangentAt(e);l.position.copy(i),l.rotation.y=Math.atan2(-h.x,-h.z),a.add(l)}return{group:a,footprints:o,placed:s}}var yx=(e,t={})=>new Ef({color:e,...t});function bx(e,t){let n=e.attributes.position.count,r=new Float32Array(n*3),i=new W(t);for(let e=0;e<n;e++)r[e*3]=i.r,r[e*3+1]=i.g,r[e*3+2]=i.b;return e.setAttribute(`color`,new ao(r,3)),e.attributes.uv&&e.deleteAttribute(`uv`),e.index?e.toNonIndexed():e}function xx(e){let t=[bx(new vl(.11,.17,10,4).rotateY(Math.PI/4).translate(0,5,0),0xb9b4a8),bx(new q(1.8,.1,.1).translate(0,9.2,0),9407102),bx(new q(1.2,.08,.08).translate(0,7.4,0),9407102)];for(let e of[-.8,-.3,.3,.8])t.push(bx(new vl(.04,.05,.18,5).translate(e,9.34,0),0xdddddd));return e&&(t.push(bx(new vl(.32,.32,.9,8).translate(.45,6.4,0),9278100)),t.push(bx(new q(.9,.08,.6).translate(.3,5.9,0),7172724))),x4(t)}function Sx(){let e=0xe2b33c,t=0xf5d36a;return x4([bx(new vl(.16,.2,1.35,8).translate(0,.68,0),0xf1ece0),bx(new vl(.22,.22,.12,8).translate(0,1.3,0),e),bx(new q(1,.1,1).translate(0,1.42,0),t),bx(new q(.7,.6,.7).translate(0,1.77,0),e),bx(new q(.3,.38,.04).translate(0,1.72,.36),7020306),bx(new yl(.62,.45,4).rotateY(Math.PI/4).translate(0,2.27,0),t),bx(new yl(.46,.42,4).rotateY(Math.PI/4).translate(0,2.5,0),e),bx(new yl(.3,.4,4).rotateY(Math.PI/4).translate(0,2.72,0),t),bx(new yl(.06,.75,6).translate(0,3.2,0),t),...[[-1,-1],[1,-1],[-1,1],[1,1]].map(([e,n])=>bx(new yl(.04,.3,4).translate(e*.43,2.2,n*.43),t)),bx(new vl(.21,.23,.22,8).translate(0,1.05,0),0xd0262b),bx(new ff(.36,.05,4,10).rotateX(Math.PI/2).translate(0,1.5,0),0xff9a1a),bx(new q(.5,.08,.3).translate(0,1.5,.62),0xd0262b)])}function Cx(){let e=document.createElement(`canvas`);e.width=128,e.height=128;let t=e.getContext(`2d`);t.fillStyle=`#111`,t.fillRect(0,0,128,128),t.fillStyle=`#ffcc00`,t.beginPath(),t.moveTo(30,14),t.lineTo(70,64),t.lineTo(30,114),t.lineTo(55,114),t.lineTo(95,64),t.lineTo(55,14),t.closePath(),t.fill();let n=new fl(e);return n.colorSpace=ft,n}function wx(e,t,n,r){let i=new pi,a=new Ef({vertexColors:!0,flatShading:!0}),o=new U,s=new _n,c=new H(1,1,1),l=new H(0,1,0),u=99,d=()=>(u=u*16807%0x7fffffff)/0x7fffffff,f=e.width/2,p=[],m=[],h=[],g=[],_=[{side:1,spacing:42,from:30,to:r.townFrom,wires:3},{side:1,spacing:34,from:r.townFrom,to:e.length,wires:9},{side:-1,spacing:34,from:r.townFrom+17,to:e.length,wires:6}];for(let r of _){let i=null;for(let a=r.from;a<r.to;a+=r.spacing){let u=e.pointAt(a),_=e.rightAt(a),v=e.tangentAt(a),y=f+2.2;u.addScaledVector(_,r.side*y);let b=n(u.x,u.z);if(Number.isNaN(b)||t.clearance(u.x,u.z)<.5&&t.at(u.x,u.z)===130){i=null;continue}u.y=b-.2;let x=Math.atan2(v.x,v.z)+Math.PI/2;s.setFromAxisAngle(l,x);let S=o.clone().compose(u,s,c);if((r.wires>4&&d()<.18?m:p).push(S),g.push(u.clone()),i)for(let e=0;e<r.wires;e++){let t=e<4?[-.8,-.3,.3,.8][e]:(e-6)*.12,n=e<4?9.4:6.8+e%3*.15,r=e<4?.5:.9+e%2*.3,a=new H(Math.cos(x),0,-Math.sin(x)),o=i.clone().addScaledVector(a,t).setY(i.y+n),s=u.clone().addScaledVector(a,t).setY(u.y+n);for(let e=0;e<8;e++){let t=e/8,n=(e+1)/8,i=e=>new H().lerpVectors(o,s,e).setY(o.y+(s.y-o.y)*e-r*4*e*(1-e)),a=i(t),c=i(n);h.push(a.x,a.y,a.z,c.x,c.y,c.z)}}i=u}}let v=(e,t,n=a)=>{if(!t.length)return;let r=new vc(e,n,t.length);t.forEach((e,t)=>r.setMatrixAt(t,e)),r.castShadow=!0,r.computeBoundingSphere(),i.add(r)};v(xx(!1),p),v(xx(!0),m);let y=new bo;y.setAttribute(`position`,new G(h,3)),i.add(new ul(y,new Tc({color:1381653})));let b=[],x=[],S=[];for(let t=40;t<r.townFrom;t+=6){let r=e.tangentAt(t-10),i=e.tangentAt(t+10),a=Math.atan2(r.x*i.z-r.z*i.x,r.x*i.x+r.z*i.z),o=e.pointAt(t),u=e.rightAt(t);if(Math.abs(a)>.5&&Math.floor(t/6)%2==0){let r=a>0?-1:1,i=o.clone().addScaledVector(u,r*(f+1.4));i.y=n(i.x,i.z);let d=e.tangentAt(t);s.setFromAxisAngle(l,Math.atan2(-d.x,-d.z)),b.push(new U().compose(i,s,c))}for(let r of[-1,1]){let i=o.clone().addScaledVector(u,r*(f+3));if(o.y-n(i.x,i.z)>2.2){let n=o.clone().addScaledVector(u,r*(f+.6)),i=e.pointAt(t+6),a=e.rightAt(t+6),s=i.clone().addScaledVector(a,r*(f+.6));n.y=o.y,s.y=i.y,x.push({a:n,b:s}),S.push(n.x,n.y,n.z,s.x,s.y,s.z)}}}new bo;{let e=new vl(.04,.04,1.2,4).translate(0,.6,0),t=new sf(.6,.6).translate(0,1.4,.03),n=new vc(e,yx(0xdddddd),b.length),r=new vc(t,yx(0xffffff,{map:Cx(),side:2}),b.length);b.forEach((e,t)=>{n.setMatrixAt(t,e),r.setMatrixAt(t,e)}),b.length&&(n.computeBoundingSphere(),r.computeBoundingSphere(),i.add(n,r))}if(x.length){let e=[],t=[],n=[];x.forEach(({a:r,b:i},a)=>{let o=a*4;e.push(r.x,r.y+.45,r.z,i.x,i.y+.45,i.z,i.x,i.y+.8,i.z,r.x,r.y+.8,r.z),t.push(o,o+1,o+2,o,o+2,o+3),n.push(new U().makeTranslation(r.x,r.y,r.z))});let r=new bo;r.setAttribute(`position`,new G(e,3)),r.setIndex(t),r.computeVertexNormals();let a=new K(r,new Tf({color:0xcfd3d6,specular:6710886,shininess:40,side:2}));a.castShadow=!0,i.add(a),v(bx(new q(.12,.85,.12).translate(0,.42,0),0x9aa0a4),n)}let C=[0xd32f2f,2001125,2171169,0xfafafa,4431943,0xfdd835],w=C.map(()=>[]),T=[];for(let i=r.townFrom-600;i<e.length;i+=4){let a=e.pointAt(i),o=e.rightAt(i);e.tangentAt(i);for(let e of[-1,1]){let u=i>r.townFrom;if(d()<(u?.22:.05)){let r=a.clone().addScaledVector(o,e*(f+1.3+d()));if(t.at(r.x,r.z)===130)continue;r.y=n(r.x,r.z),s.setFromAxisAngle(l,Math.atan2(o.x,o.z)*e+(d()-.5)*.4),w[Math.floor(d()*C.length)].push(new U().compose(r,s,c))}if(d()<(u?.018:.01)){let r=a.clone().addScaledVector(o,e*(f+3.5));if(t.at(r.x,r.z)===130)continue;r.y=n(r.x,r.z),s.setFromAxisAngle(l,Math.atan2(-o.x*e,-o.z*e)),T.push(new U().compose(r,s,c))}}}return C.forEach((e,t)=>i.add(new b4(C8(e,0),C8(e,1),h8,w[t],22,220).group)),v(Sx(),T),{group:i,rails:x,poles:g}}function Tx(e,t,n,r=6){let i=[],a=t.width/2;for(let r=150;r<t.length-300;r+=6){let o=t.pointAt(r);for(let s=r+50;s<Math.min(t.length-150,r+320);s+=6){let c=t.pointAt(s),l=Math.hypot(c.x-o.x,c.z-o.z),u=s-r-l;if(l>90||l<18||l>(s-r)*.8||u<22)continue;let d=o.y-c.y;if(d<-1||d/l>.42)continue;let f=!0;for(let t=.1;t<=.9&&f;t+=.05){let r=o.x+(c.x-o.x)*t,i=o.z+(c.z-o.z)*t,s=by(e,r,i)-(o.y+(c.y-o.y)*t);(n.at(r,i)===X.building||n.distToRoad(r,i)<a+3||Math.abs(s)>7)&&(f=!1)}f&&i.push({a:r,b:s,save:u})}}i.sort((e,t)=>t.save-e.save);let o=[];for(let e of i){if(o.length>=r)break;o.some(t=>e.a<t.b+120&&e.b>t.a-120)||o.push(e)}return o.sort((e,t)=>e.a-t.a),o.map(({a:e,b:n})=>{let r=t.pointAt(e),i=t.pointAt(n),a=Math.max(4,Math.ceil(Math.hypot(i.x-r.x,i.z-r.z)/2)),o=[];for(let e=0;e<=a;e++){let t=e/a,n=r.x+(i.x-r.x)*t,s=r.z+(i.z-r.z)*t,c=t*t*(3-2*t)*.7+t*.3,l=r.y+(i.y-r.y)*c;o.push([n,l,s,Math.hypot(i.x-r.x,i.z-r.z)*e/a])}return{a:e,b:n,route:new s2({width:3.6,length:o[o.length-1][3],points:o}),halfW:1.8}})}function Ex(e,t,n){for(let r of n)Cy(e.near,r.route.pts,r.halfW+.6,6),t.addTrack(r.route.pts,6);for(let t of n)for(let n of t.route.pts)n.y=by(e,n.x,n.z)}function e5(e,t,n){let r=[],i=e.width/2,a=-1e9;for(let n=300;n<e.length-400;n+=10){if(n-a<420||t.some(e=>n>e.a-40&&n<e.b+20))continue;let o=e.tangentAt(n),s=e.tangentAt(n+60);if(o.x*s.x+o.z*s.z<.985||e.pointAt(n).y-e.pointAt(n+40).y<2)continue;let c=r.length%2?1:-1,l=e.pointAt(n).addScaledVector(e.rightAt(n),c*(i-1.6));r.push({x:l.x,z:l.z,dirX:o.x,dirZ:o.z,len:3.6,halfW:1.3,h:.9}),a=n}for(let e of t){if(e.route.length<28)continue;let t=e.route.length*.45,n=e.route.pointAt(t),i=e.route.tangentAt(t),a=Math.hypot(i.x,i.z);r.push({x:n.x,z:n.z,dirX:i.x/a,dirZ:i.z/a,len:3.2,halfW:1.5,h:1})}return r}function t5(e,t,n){for(let r of e){let e=t-r.x,i=n-r.z;if(e*e+i*i>16)continue;let a=e*r.dirX+i*r.dirZ+r.len/2,o=-e*r.dirZ+i*r.dirX;if(a<0||a>r.len||Math.abs(o)>r.halfW)continue;let s=a/r.len;return r.h*(s*.6+s*s*.4)}return 0}function n5(e,t){let n=new pi,r=new Ef({color:0x9a6a3a}),i=new Ef({color:0xffd400});for(let a of e){let e=new _u;e.moveTo(0,0);for(let t=1;t<=8;t++){let n=t/8;e.lineTo(n*a.len,a.h*(n*.6+n*n*.4))}e.lineTo(a.len,0),e.closePath();let o=new tf(e,{depth:a.halfW*2,bevelEnabled:!1});o.translate(-a.len/2,0,-a.halfW);let s=new K(o,r);s.rotation.y=Math.atan2(a.dirX,a.dirZ)-Math.PI/2,s.position.set(a.x,t(a.x,a.z)-.02,a.z),s.castShadow=!0,s.receiveShadow=!0,n.add(s);let c=new K(new q(.12,.08,a.halfW*2),i);c.position.set(a.len/2-.06,a.h,0),s.add(c)}return n}var r5=(e,t,n)=>{let r=!1;for(let i=0,a=e.length-1;i<e.length;a=i++){let[o,s]=e[i],[c,l]=e[a];s>n!=l>n&&t<(c-o)*(n-s)/(l-s)+o&&(r=!r)}return r},i5=new ym(-1,1,1,-1,0,1),a5=new class extends bo{constructor(){super(),this.setAttribute(`position`,new G([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new G([0,2,0,0,2,0],2))}},o5=class{constructor(e){this._mesh=new K(a5,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,i5)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},s5=`varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }`,c5=(e,t)=>new Sf({vertexShader:s5,fragmentShader:e,uniforms:t,depthTest:!1,depthWrite:!1}),l5=class{r;levels=Y.glow;rt;mips=[];shafts;quad=new o5;w=0;h=0;steps=Math.max(8,Y.shafts);wide=Y.blur;speed=0;hit=0;focus=0;fade=0;down=c5(`uniform sampler2D t; uniform vec2 px; uniform float first; varying vec2 vUv;
    vec3 s(vec2 o){ vec3 c = min(texture2D(t, vUv + o * px).rgb, 12.); if (first > .5) { float l = max(c.r, max(c.g, c.b)); c *= smoothstep(.85, 2.2, l) / (1. + l * .08); } return c; }
    void main(){ gl_FragColor = vec4(s(vec2(0.)) * .25 + (s(vec2(-1.,-1.)) + s(vec2(1.,-1.)) + s(vec2(-1.,1.)) + s(vec2(1.,1.))) * .1875, 1.); }`,{t:{value:null},px:{value:new V},first:{value:0}});up=c5(`uniform sampler2D t; uniform vec2 px; varying vec2 vUv;
    void main(){ vec3 c = vec3(0.); for (int x = -1; x <= 1; x++) for (int y = -1; y <= 1; y++) c += texture2D(t, vUv + vec2(x, y) * px).rgb * (x == 0 ? 2. : 1.) * (y == 0 ? 2. : 1.); gl_FragColor = vec4(c / 16., 1.); }`,{t:{value:null},px:{value:new V}});ray=c5(`uniform sampler2D t; uniform vec2 sun; uniform float on; varying vec2 vUv;
    float n(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
    void main(){ vec2 d = (sun - vUv) / ${(this.steps*1.08).toFixed(1)}; vec2 p = vUv + d * n(gl_FragCoord.xy); vec3 c = vec3(0.); float w = 1.; for (int i = 0; i < ${this.steps}; i++) { c += min(texture2D(t, p).rgb, 3.) * w; w *= ${(.94**(24/this.steps)).toFixed(4)}; p += d; } gl_FragColor = vec4(c / ${(14*this.steps/24).toFixed(2)} * on, 1.); }`,{t:{value:null},sun:{value:new V},on:{value:0}});final=c5(`uniform sampler2D t, bloom, shafts, occ; uniform vec2 px; uniform float beams, time, speed, hit, fade, asp, exposure, sat, focus; uniform vec3 lift, gain, shaftCol; varying vec2 vUv;
    float n(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233)) + time) * 43758.5453); }
    vec3 film(vec3 x){ // ACES as fitted by Stephen Hill
      const mat3 a = mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777), b = mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);
      x = a * (x * .74); x = (x * (x + .0245786) - .000090537) / (x * (.983729 * x + .4329510) + .238081); return clamp(b * x, 0., 1.); }
    void main(){
      vec2 c = vUv - vec2(.5, .46), e = c * vec2(asp, 1.); float r2 = dot(e, e);
      float amt = speed * smoothstep(.05, .75, r2) * .10; vec3 col = vec3(0.);
      if (amt > .0006) { float j = n(gl_FragCoord.xy); for (int i = 0; i < ${this.wide}; i++) col += min(texture2D(t, vUv - c * amt * (float(i) + j) / ${this.wide}.).rgb, 20.); col /= ${this.wide}.; }
      else { col = texture2D(t, vUv).rgb; ${Y.crisp?`vec3 a = texture2D(t, vUv + vec2(px.x, 0.)).rgb, b = texture2D(t, vUv - vec2(px.x, 0.)).rgb, d = texture2D(t, vUv + vec2(0., px.y)).rgb, g = texture2D(t, vUv - vec2(0., px.y)).rgb; vec3 lo = min(col, min(min(a, b), min(d, g))), hi = max(col, max(max(a, b), max(d, g))); col = clamp(col + (col - (a + b + d + g) * .25) * ${Y.crisp.toFixed(2)}, lo, hi);`:``} }
      ${Y.ao?`col *= mix(1., texture2D(occ, vUv).r, 1. - smoothstep(1.2, 4., max(col.r, max(col.g, col.b))));`:``}
      if (hit > .01) { vec2 o = c * hit * .03; col.r = texture2D(t, vUv - o).r; col.b = texture2D(t, vUv + o).b; }
      col += texture2D(bloom, vUv).rgb * .20 + (beams > .5 ? texture2D(shafts, vUv).rgb * shaftCol : vec3(0.));
      col = film(col * exposure * gain) ; col = pow(col, vec3(1. / 2.2));
      col += lift * (1. - col); float l = dot(col, vec3(.2126, .7152, .0722)); col = mix(vec3(l), col, sat); col = mix(col, col * col * (3. - 2. * col), .22);
      col *= 1. - smoothstep(.25, 1.15, r2) * (.34 + focus * .3); col += (n(gl_FragCoord.xy + 7.) - .5) * .022;
      gl_FragColor = vec4(col * (1. - fade), 1.); }`,{beams:{value:0},t:{value:null},bloom:{value:null},occ:{value:null},shafts:{value:null},px:{value:new V},time:{value:0},speed:{value:0},hit:{value:0},fade:{value:0},focus:{value:0},asp:{value:1},exposure:{value:x2.exposure},sat:{value:x2.sat},lift:{value:new H(...x2.lift)},gain:{value:new H(...x2.gain)},shaftCol:{value:new W(x2.sunColour).multiplyScalar(.28)}});occ=c5(`uniform sampler2D z; uniform vec2 px, lens; uniform vec2 clip; varying vec2 vUv;
    float n(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(.06711056, .00583715)))); }
    float dz(vec2 u){ float d = texture2D(z, u).r * 2. - 1.; return 2. * clip.x * clip.y / (clip.y + clip.x - d * (clip.y - clip.x)); }
    vec3 at(vec2 u){ float d = dz(u); return vec3((u * 2. - 1.) * lens * d, -d); }
    void main(){ vec3 p = at(vUv); if (-p.z > 160.) { gl_FragColor = vec4(1., 200., 0., 1.); return; }
      vec3 r = at(vUv + vec2(px.x, 0.)) - p, l = p - at(vUv - vec2(px.x, 0.)), t = at(vUv + vec2(0., px.y)) - p, b = p - at(vUv - vec2(0., px.y));
      vec3 nn = cross(abs(r.z) < abs(l.z) ? r : l, abs(t.z) < abs(b.z) ? t : b); nn /= max(length(nn), 1e-9); float R = .75, sum = 0., turn = n(gl_FragCoord.xy) * 6.2832; vec2 rad = min(vec2(.12), R / (-p.z) / lens * .5);
      for (int i = 0; i < 9; i++) { float k = (float(i) + .5) / 9., a = turn + float(i) * 2.39996; vec3 v = at(vUv + vec2(cos(a), sin(a)) * rad * sqrt(k)) - p; float d2 = dot(v, v); sum += max(0., dot(v, nn) - .012 * -p.z * .12 - .01) / (d2 + .02) * smoothstep(R * R * 2., 0., d2); }
      float o = clamp(1. - sum * .153, .25, 1.); gl_FragColor = vec4(mix(o, 1., smoothstep(90., 160., -p.z)), -p.z, 0., 1.); }`,{z:{value:null},px:{value:new V},lens:{value:new V},clip:{value:new V}});soft=c5(`uniform sampler2D t; uniform vec2 px; varying vec2 vUv;
    void main(){ vec2 c = texture2D(t, vUv).rg; float s = c.r * .01, w = .01; for (int x = -1; x <= 2; x++) for (int y = -1; y <= 2; y++) { vec2 v = texture2D(t, vUv + (vec2(x, y) - .5) * px).rg; float k = exp(-abs(v.g - c.g) * 8. / (1. + c.g * .15)); s += v.r * k; w += k; } gl_FragColor = vec4(s / w, c.g, 0., 1.); }`,{t:{value:null},px:{value:new V}});ao=null;constructor(e){this.r=e;let t=Y.samples,n={type:_,depthBuffer:!1};if(this.rt=new ur(4,4,{type:_,samples:t}),Y.ao){let e=this.rt.depthTexture=new pl(4,4);e.type=h,this.ao=[new ur(4,4,n),new ur(4,4,n)]}for(let e=0;e<this.levels;e++)this.mips.push(new ur(4,4,n));this.shafts=new ur(4,4,n)}size(e,t){(e!==this.w||t!==this.h)&&(this.w=e,this.h=t,this.rt.setSize(e,t),this.mips.forEach((n,r)=>n.setSize(Math.max(2,e>>r+1),Math.max(2,t>>r+1))),this.shafts.setSize(Math.max(2,e>>2),Math.max(2,t>>2)),this.ao?.forEach(n=>n.setSize(e>>1,t>>1)))}pass(e,t){this.quad.material=e,this.r.setRenderTarget(t),this.quad.render(this.r)}render(e,t,n){let r=this.r.getDrawingBufferSize(new V);this.size(r.x,r.y),this.r.setRenderTarget(this.rt),this.r.render(e,t);let i=this.r.info.render.calls,a=this.r.info.render.triangles;if(this.info={calls:i,tris:a},this.ao){let e=this.occ.uniforms,[n,r]=this.ao,i=Math.tan(t.fov*Math.PI/360);e.z.value=this.rt.depthTexture,e.px.value.set(1/n.width,1/n.height),e.lens.value.set(i*t.aspect,i),e.clip.value.set(t.near,t.far),this.pass(this.occ,n),this.soft.uniforms.t.value=n.texture,this.soft.uniforms.px.value.copy(e.px.value),this.pass(this.soft,r)}let o=this.rt;this.mips.forEach((e,t)=>{let n=this.down.uniforms;n.t.value=o.texture,n.px.value.set(1/o.width,1/o.height),n.first.value=+!t,this.pass(this.down,e),o=e});let s=x2.sun.clone().multiplyScalar(1e3).add(t.position).project(t),c=new H;t.getWorldDirection(c);let l=c.dot(x2.sun),u=this.ray.uniforms;u.t.value=this.mips[1].texture,u.sun.value.set(s.x*.5+.5,s.y*.5+.5),u.on.value=gn.smoothstep(l,.25,.75),Y.shafts&&u.on.value>0&&this.pass(this.ray,this.shafts);let d=this.r.autoClear;this.r.autoClear=!1,this.up.blending=2,this.up.transparent=!0;for(let e=this.levels-1;e>0;e--)this.up.uniforms.t.value=this.mips[e].texture,this.up.uniforms.px.value.set(1/this.mips[e].width,1/this.mips[e].height),this.pass(this.up,this.mips[e-1]);this.r.autoClear=d;let f=this.final.uniforms;f.t.value=this.rt.texture,f.bloom.value=this.mips[0].texture,f.shafts.value=this.shafts.texture,f.beams.value=Y.shafts&&u.on.value>0?1:0,this.ao&&(f.occ.value=this.ao[1].texture),f.px.value.set(1/r.x,1/r.y),f.time.value=n%10,f.asp.value=r.x/r.y,f.speed.value=this.speed,f.hit.value=this.hit,f.fade.value=this.fade,f.focus.value=this.focus,this.pass(this.final,null)}info={calls:0,tris:0}},u5=class{camera;keys=new Set;yaw=0;pitch=0;enabled=!0;constructor(e,t){this.camera=e,addEventListener(`keydown`,e=>this.keys.add(e.code)),addEventListener(`keyup`,e=>this.keys.delete(e.code)),t.addEventListener(`click`,()=>{this.enabled&&t.requestPointerLock?.()}),addEventListener(`mousemove`,e=>{this.enabled&&document.pointerLockElement===t&&(this.yaw-=e.movementX*.0025,this.pitch=Math.max(-1.5,Math.min(1.5,this.pitch-e.movementY*.0025)))})}lookAt(e){let t=e.clone().sub(this.camera.position).normalize();this.yaw=Math.atan2(-t.x,-t.z),this.pitch=Math.asin(t.y)}update(e){if(!this.enabled)return;this.camera.quaternion.setFromEuler(new Sr(this.pitch,this.yaw,0,`YXZ`));let t=new H(+!!this.keys.has(`KeyD`)-!!this.keys.has(`KeyA`),+!!this.keys.has(`KeyE`)-!!this.keys.has(`KeyQ`),+!!this.keys.has(`KeyS`)-!!this.keys.has(`KeyW`)),n=this.keys.has(`ShiftLeft`)?200:40;t.applyQuaternion(this.camera.quaternion).multiplyScalar(n*e),this.camera.position.add(t)}},d5={left:!1,right:!1,pedal:!1,brake:!1,boost:!1,bump:!1,hit:!1,shout:!1,pause:!1,stick:!1,stickX:0,stickY:0},f5=()=>{},p5=()=>new URLSearchParams(location.search).has(`touch`)||navigator.maxTouchPoints>0&&matchMedia(`(pointer: coarse)`).matches,m5=e=>e===`bump`||e===`hit`||e===`shout`||e===`pause`,h5=[{id:`stick`,label:`<b class="knob"></b>`,cls:`tb-stick`},{id:`pedal`,label:`GO`,cls:`tb-pedal`},{id:`brake`,label:`BRAKE`,cls:`tb-brake`},{id:`boost`,label:`BOOST`,cls:`tb-round tb-boost`},{id:`bump`,label:`JUMP<br>TRICK`,cls:`tb-round tb-bump`},{id:`hit`,label:`HIT`,cls:`tb-round tb-hit`},{id:`shout`,label:`SHOUT`,cls:`tb-round tb-shout`},{id:`pause`,label:`<i></i><i></i>`,cls:`tb-pause`}],g5=new Set,_5=new Set,v5=e=>e.target?.tagName===`INPUT`;addEventListener(`keydown`,e=>{v5(e)||(g5.has(e.code)||_5.add(e.code),g5.add(e.code),[`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`,`Space`].includes(e.code)&&e.preventDefault())}),addEventListener(`keyup`,e=>g5.delete(e.code)),addEventListener(`blur`,()=>g5.clear());var y5=[],b5=new Map,x5=new Set;function S5(){for(let e of navigator.getGamepads?.()??[])if(e&&e.connected){if(!x5.has(e.index)){let t=b5.get(e.index)??(b5.set(e.index,e.axes.map(e=>e)),b5.get(e.index)),n=e.axes.some((e,n)=>Math.abs(e-(t[n]??0))>.35);if(e.buttons.some(e=>e.pressed)||n)x5.add(e.index);else continue}return e}return null}function C5(){let e=(...e)=>e.some(e=>g5.has(e)),t=(...e)=>e.some(e=>_5.has(e)),n=+!!e(`KeyD`,`ArrowRight`)-!!e(`KeyA`,`ArrowLeft`),r=+!!e(`KeyW`,`ArrowUp`),i=+!!e(`KeyS`,`ArrowDown`),a=e(`KeyC`),o=e(`ShiftLeft`,`ShiftRight`,`KeyE`),s=t(`Space`),c=!1,l=t(`KeyT`,`KeyG`),u=t(`KeyQ`,`KeyJ`),d=t(`KeyF`,`KeyK`),f=t(`Escape`,`KeyP`),p=t(`KeyR`),m=t(`Enter`,`Space`),h=S5();if(h){let e=h.buttons.map(e=>e.pressed),t=t=>e[t]&&!y5[t],a=h.axes[0]??0,u=h.axes[1]??0;Math.abs(a)>.15&&(n=Math.sign(a)*(Math.abs(a)-.15)/.85),u<-.35&&(r=Math.max(r,1)),u>.35&&(i=Math.max(i,(u-.35)/.65)),r=Math.max(r,h.buttons[7]?.value??0,+!!e[0]),c=t(1),l=l||t(12)||t(11),i=Math.max(i,h.buttons[6]?.value??0,+!!e[13]),o=o||!!e[4]||!!e[5]||!!e[3],s||=t(2),f||=t(9),p||=t(8),m||=t(0),y5=e}return d5.stick&&(d5.stickX!==0&&(n=d5.stickX),d5.stickY<-.2&&(r=1),d5.stickY>.2&&(i=Math.max(i,Math.min(1,d5.stickY*1.3)))),d5.pedal&&(r=1),d5.brake&&(i=1),o||=d5.boost,s||=d5.bump,d5.bump=!1,c||=d5.hit,d5.hit=!1,l||=d5.shout,d5.shout=!1,f||=d5.pause,d5.pause=!1,_5.clear(),{steer:n,pedal:r,brake:i,tuck:a,bump:s,pause:f,restart:p,confirm:m,boost:o,punch:u,kick:d,hit:c,shout:l}}var w5=[];addEventListener(`keydown`,e=>{if(v5(e))return;let t={ArrowUp:`up`,KeyW:`up`,ArrowDown:`down`,KeyS:`down`,ArrowLeft:`left`,KeyA:`left`,ArrowRight:`right`,KeyD:`right`,Enter:`ok`,Space:`ok`,Escape:`back`,Backspace:`back`};t[e.code]&&!e.repeat&&w5.push(t[e.code])});var T5=[],E5=!1;function e7(){let e=w5.splice(0),t=S5();if(t){let n=t.buttons.map(e=>e.pressed),r=e=>n[e]&&!T5[e];r(12)&&e.push(`up`),r(13)&&e.push(`down`),r(14)&&e.push(`left`),r(15)&&e.push(`right`),r(0)&&e.push(`ok`),r(1)&&e.push(`back`),r(9)&&e.push(`ok`);let i=t.axes[1]??0,a=t.axes[0]??0;!E5&&Math.abs(i)>.6&&e.push(i<0?`up`:`down`),!E5&&Math.abs(a)>.6&&e.push(a<0?`left`:`right`),E5=Math.abs(i)>.4||Math.abs(a)>.4,T5=n}return e}var t7=class{camera;yaw=0;y=0;init=!1;back=4;roll=0;dip=0;dipV=0;t=0;lag=new H;vel=new H;shake=0;constructor(e){this.camera=e}land(e){this.dipV-=Math.min(3.2,e*.32),this.shake=Math.max(this.shake,Math.min(.25,e*.018))}update(e,t,n){let r=t.speed,i=innerWidth/innerHeight<1.2?1.25:1;this.t+=e;let a=r>3?Math.atan2(t.vel.x,t.vel.z):t.yaw,o=t.yaw+Math.atan2(Math.sin(a-t.yaw),Math.cos(a-t.yaw))*.75;this.init||(this.yaw=t.yaw,this.y=t.pos.y,this.init=!0,this.back=3.9,this.roll=0,this.dip=this.dipV=0,this.lag.set(0,0,0),this.vel.copy(t.vel)),this.yaw+=Math.atan2(Math.sin(o-this.yaw),Math.cos(o-this.yaw))*(1-Math.exp(-e*(t.onGround?7.5:4))),this.y+=(t.pos.y-this.y)*(1-Math.exp(-e*(t.onGround?16:9))),this.dipV+=(-this.dip*130-this.dipV*15)*e,this.dip+=this.dipV*e,this.back+=(3.7+r*.022+t.boosting*.9+(t.onGround?0:.5)-this.back)*(1-Math.exp(-e*4));let s=Math.sin(this.yaw),c=Math.cos(this.yaw),l=this.back*i,u=1.72+r*.008,d=this.camera.position;d.set(t.pos.x-s*l,this.y+u+this.dip,t.pos.z-c*l);let f=Math.max(n(d.x,d.z),n((d.x+t.pos.x)/2,(d.z+t.pos.z)/2)-.35);d.y<f+.85&&(d.y=f+.85);let p=this.shake+(t.onGround?Math.max(0,r-16)*9e-4+t.offRoad*Math.min(1,r/12)*.028:0)+t.boosting*.01,m=e=>Math.sin(this.t*41*e+e*9)*.6+Math.sin(this.t*67*e+e*3)*.4;d.x+=m(1)*p,d.y+=m(1.3)*p;let h=gn.clamp(t.pos.y-n(t.pos.x+s*9,t.pos.z+c*9),-2,5);this.camera.lookAt(t.pos.x+s*7,this.y+1.05-h*.42+this.dip*.4,t.pos.z+c*7),this.roll+=(-t.lean*.16-t.drift*.03-this.roll)*(1-Math.exp(-e*6)),this.camera.rotateZ(this.roll);let g=60+Math.min(17,Math.max(0,r-5)*.62)+t.boosting*9;this.camera.fov+=(g-this.camera.fov)*(1-Math.exp(-e*4)),this.camera.updateProjectionMatrix(),this.shake*=Math.exp(-e*6)}snap(){this.init=!1}},n7=e=>{let t=Math.floor(e/60);return`${t}:${(e-t*60).toFixed(2).padStart(5,`0`)}`},r7=e=>e===1?`ST`:e===2?`ND`:e===3?`RD`:`TH`,i7=class{route;el;$={};map;dial;line=[];xf;shown={};rowsT=0;dialBoost=0;constructor(e){this.route=e,this.el=document.getElementById(`hud`),this.el.innerHTML=`
      <div class="h-tl"><div class="h-place" id="h-place"><b id="h-p">1</b><span><i id="h-o">ST</i><em id="h-of">/ 6</em></span></div><div class="h-time" id="h-time">0:00.00</div><div class="h-left" id="h-left"></div><ol class="h-rows" id="h-rows"></ol></div>
      <div class="h-tr"><canvas id="h-map" width="440" height="190"></canvas><div class="h-stats"><span id="h-nuts" class="h-nuts">🥥 <b id="h-n">0</b></span><span class="h-score"><small>STYLE</small> <b id="h-score">0</b></span></div></div>
      <div class="h-br"><canvas id="h-dial" width="420" height="420"></canvas><div class="h-spd"><b id="h-speed">0</b><small>KM/H</small></div></div>
      <div class="h-pop" id="h-pop"></div><div class="h-combo" id="h-combo"><b id="h-mult">x2</b><i><u id="h-heat"></u></i></div>
      <div class="h-name" id="h-name"></div><div class="h-toast" id="h-toast"></div>
      <div class="h-banner" id="h-banner"></div><div class="h-sub" id="h-sub"></div>`,this.el.querySelectorAll(`[id]`).forEach(e=>{this.$[e.id.slice(2)]=e}),this.map=this.$.map,this.dial=this.$.dial;let t=e.pts.map(e=>e.x),n=e.pts.map(e=>e.z),r=Math.min(...t),i=Math.min(...n),a=this.map.width,o=this.map.height,s=Math.min((a-44)/(Math.max(...t)-r),(o-44)/(Math.max(...n)-i)),c=(a-(Math.max(...t)-r)*s)/2,l=(o-(Math.max(...n)-i)*s)/2;this.xf=(e,t)=>[c+(e-r)*s,l+(t-i)*s],this.line=e.pts.map(e=>this.xf(e.x,e.z))}text(e,t){this.shown[e]!==t&&(this.shown[e]=t,this.$[e].textContent=t)}update(e){if(this.text(`speed`,String(Math.round(e.speed*3.6))),this.text(`time`,n7(e.time)),this.text(`n`,String(e.nuts)),this.text(`score`,e.score.toLocaleString(`en-GB`)),this.text(`left`,`${Math.max(0,(this.route.length-e.s)/1e3).toFixed(1)} km to Chalong`),this.$.place.style.display=e.place?``:`none`,e.place&&(this.text(`p`,String(e.place)),this.text(`o`,r7(e.place)),this.text(`of`,`/ ${e.of}`)),--this.rowsT<=0){this.rowsT=12;let t=e.rows??[],n=Math.max(0,Math.min(t.length-7,t.findIndex(e=>e.me)-3)),r=t.slice(n,n+7).map(e=>`<li class="${e.me?`me`:``}"><i style="background:${e.col}"></i><span>${e.n} ${e.name}</span><em>${e.me?``:`${e.gap>0?`+`:`-`}${Math.abs(e.gap).toFixed(0)} m`}</em></li>`).join(``);r!==this.shown.rows&&(this.shown.rows=r,this.$.rows.innerHTML=r),this.drawMap(e)}let t=e.mult>1&&e.heat>0;this.$.combo.style.opacity=t?`1`:`0`,t&&(this.text(`mult`,`x${e.mult}`),this.$.heat.style.width=`${e.heat*100}%`),this.drawDial(e)}drawMap(e){let t=this.map.getContext(`2d`),n=e.s/this.route.length,r=this.line,i=Math.floor(r.length*n);t.clearRect(0,0,440,190),t.lineCap=t.lineJoin=`round`;let a=(e,n)=>{t.beginPath();for(let i=e;i<=n&&i<r.length;i+=3)i===e?t.moveTo(...r[i]):t.lineTo(...r[i]);t.stroke()};t.strokeStyle=`rgba(0,0,0,.55)`,t.lineWidth=13,a(0,r.length-1),t.strokeStyle=`rgba(255,255,255,.9)`,t.lineWidth=6,a(0,r.length-1),t.strokeStyle=`#ff8a1f`,a(0,i);let o=r[r.length-1];t.fillStyle=`#fff`,t.fillRect(o[0]-7,o[1]-7,14,14),t.fillStyle=`#111`,t.fillRect(o[0]-7,o[1]-7,7,7),t.fillRect(o[0],o[1],7,7);for(let n of[...e.dots].sort((e,t)=>Number(e.me)-Number(t.me))){let[e,r]=this.xf(n.x,n.z);t.beginPath(),t.arc(e,r,n.me?11:7,0,7),t.fillStyle=n.me?`#ffd21f`:`#e8433a`,t.fill(),t.lineWidth=3,t.strokeStyle=`#111`,t.stroke()}}drawDial(e){this.dialBoost+=(e.boost-this.dialBoost)*.18;let t=this.dial.getContext(`2d`),n=Math.PI*.75,r=Math.PI*1.5;t.clearRect(0,0,420,420),t.lineCap=`butt`;let i=(e,i,a,o,s)=>{t.beginPath(),t.arc(210,210,e,n+r*a,n+r*o),t.lineWidth=i,t.strokeStyle=s,t.stroke()};i(158,78,0,1,`rgba(8,10,14,.42)`);let a=Math.min(1,e.speed*3.6/130);for(let e=0;e<44;e++){let t=e/44;i(142,26,t,t+.014,t<a?t>.75?`#ff5a36`:`#ffffff`:`rgba(255,255,255,.22)`)}if(i(182,15,0,1,`rgba(255,255,255,.16)`),this.dialBoost>.004){let n=t.createLinearGradient(40,380,380,40);n.addColorStop(0,`#ffb21f`),n.addColorStop(1,e.boosting>.3?`#fff3b0`:`#ff5a1f`),t.shadowColor=`#ff8a1f`,t.shadowBlur=e.boosting>.3?26:8,i(182,15,0,this.dialBoost,n),t.shadowBlur=0}}show(e,t=``){if(this.shown.banner!==e){this.shown.banner=e;let t=this.$.banner;t.textContent=e,t.classList.remove(`in`),t.offsetWidth,e&&t.classList.add(`in`)}this.text(`sub`,t),this.$.banner.style.opacity=e?`1`:`0`,this.$.sub.style.opacity=t?`1`:`0`}pop(e,t,n){let r=document.createElement(`div`);for(r.innerHTML=`${e} <b>+${t.toLocaleString(`en-GB`)}</b>${n>1?` <i>x${n}</i>`:``}`,this.$.pop.prepend(r);this.$.pop.children.length>3;)this.$.pop.lastChild.remove();setTimeout(()=>r.remove(),1900)}nameT=0;toastT=0;name(e,t=``){this.$.name.innerHTML=`${t?`<span>${t}</span>`:``}<b>${e}</b>`,this.$.name.classList.add(`in`),clearTimeout(this.nameT),this.nameT=window.setTimeout(()=>this.$.name.classList.remove(`in`),3600)}toast(e){this.$.toast.textContent=e,this.$.toast.style.opacity=`1`,clearTimeout(this.toastT),this.toastT=window.setTimeout(()=>{this.$.toast.style.opacity=`0`},2600)}bumpCoconuts(){let e=this.$.nuts;e.classList.remove(`pop`),e.offsetWidth,e.classList.add(`pop`)}setVisible(e){this.el.style.display=e?``:`none`}},a7=new H,o7=new H;function s7(e,t,n=12){let r=e.tangentAt(Math.max(0,t-n),a7),i=e.tangentAt(Math.min(e.length,t+n),o7);return Math.atan2(r.x*i.z-r.z*i.x,r.x*i.x+r.z*i.z)/(2*n)}function c7(e,t,n,r=0){let i=e.speed,a=6+i*.55,o=t.pointAt(Math.min(t.length,e.s+a)),s=t.rightAt(Math.min(t.length,e.s+a));o.addScaledVector(s,n.lineOffset+r);let c=Math.atan2(o.x-e.pos.x,o.z-e.pos.z)-e.yaw;c=Math.atan2(Math.sin(c),Math.cos(c));let l=gn.clamp(-c*2.6,-1,1),u=0;for(let n=5;n<18+i*2.2;n+=5)u=Math.max(u,Math.abs(s7(t,e.s+n)));let d=Math.sqrt(n.cornerSpeed*n.skill/Math.max(u,.001)),f=i>d+1?gn.clamp((i-d)/4,0,1):0;return{steer:l,pedal:f>0?0:+(i<d),brake:f,tuck:f===0&&u<.01&&i>12,bump:!1,pause:!1,restart:!1,confirm:!1}}var l7=e=>440*2**((e-69)/12);function u7(e,t=1){let n=e.createBuffer(1,e.sampleRate*t,e.sampleRate),r=n.getChannelData(0);for(let e=0;e<r.length;e++)r[e]=Math.random()*2-1;return n}function d7(e){let t=1024,n=new Float32Array(t);for(let r=0;r<t;r++){let t=r/1023*2-1;n[r]=(1+e)*t/(1+e*Math.abs(t))}return n}var f7=class{ctx;out;noise;bus;reverb;tracks;index=0;nextTime=0;step=0;timer=0;playing=!1;constructor(e,t){this.ctx=e,this.out=e.createGain(),this.out.gain.value=.55;let n=e.createDynamicsCompressor();n.threshold.value=-14,n.ratio.value=4,n.attack.value=.004,n.release.value=.2,this.bus=e.createGain(),this.bus.connect(n),n.connect(this.out),this.out.connect(t),this.noise=u7(e,2),this.reverb=e.createConvolver();let r=e.createBuffer(2,e.sampleRate*1.8,e.sampleRate);for(let e=0;e<2;e++){let t=r.getChannelData(e);for(let e=0;e<t.length;e++)t[e]=(Math.random()*2-1)*(1-e/t.length)**3}this.reverb.buffer=r;let i=e.createGain();i.gain.value=.22,this.reverb.connect(i),i.connect(this.bus),this.tracks=[this.afroHouse(),this.drill()]}get track(){return this.tracks[this.index]}get trackNames(){return this.tracks.map(e=>`${e.name} (${e.style})`)}play(e=this.index){this.index=e,this.ctx.state===`suspended`&&this.ctx.resume(),this.stop(),this.playing=!0,this.step=0,this.nextTime=this.ctx.currentTime+.1;let t=()=>{if(!this.playing)return;let e=60/this.track.bpm/4;for(;this.nextTime<this.ctx.currentTime+.15;)this.track.schedule(this.step%16,this.nextTime,Math.floor(this.step/16)),this.nextTime+=e,this.step++;this.timer=window.setTimeout(t,25)};t()}stop(){this.playing=!1,clearTimeout(this.timer)}next(){this.play((this.index+1)%this.tracks.length)}setVolume(e){this.out.gain.setTargetAtTime(e,this.ctx.currentTime,.05)}env(e,t,n,r,i=this.bus){let a=this.ctx.createGain();return a.gain.setValueAtTime(1e-4,e),a.gain.exponentialRampToValueAtTime(r,e+t),a.gain.exponentialRampToValueAtTime(1e-4,e+t+n),a.connect(i),a}osc(e,t,n,r,i){let a=this.ctx.createOscillator();return a.type=e,a.frequency.setValueAtTime(t,n),a.connect(i),a.start(n),a.stop(n+r+.05),a}kick(e,t=1,n=150,r=45,i=.35){let a=this.env(e,.002,i,.9*t);this.osc(`sine`,n,e,i,a).frequency.exponentialRampToValueAtTime(r,e+.09);let o=this.env(e,.001,.07,.45*t);this.osc(`triangle`,260,e,.08,o).frequency.exponentialRampToValueAtTime(140,e+.06),this.noiseHit(e,.22*t,.012,`highpass`,3500)}noiseHit(e,t,n,r,i,a=1,o=0){let s=this.ctx.createBufferSource();s.buffer=this.noise;let c=this.ctx.createBiquadFilter();c.type=r,c.frequency.value=i,c.Q.value=a;let l=this.env(e,.001,n,t);if(s.connect(c),c.connect(l),o){let e=this.ctx.createGain();e.gain.value=o,c.connect(e),e.connect(this.reverb)}s.start(e,Math.random()*1.5),s.stop(e+n+.05)}perc(e,t,n,r=.18,i=`sine`){let a=this.env(e,.002,r,n);this.osc(i,t*1.6,e,r,a).frequency.exponentialRampToValueAtTime(t,e+.03)}pluck(e,t,n,r=.5,i=.4){let a=this.env(e,.002,r,n);this.osc(`sine`,l7(t),e,r,a);let o=this.env(e,.001,r*.25,n*.35);if(this.osc(`sine`,l7(t)*4.2,e,r*.3,o),i){let e=this.ctx.createGain();e.gain.value=i,a.connect(e),e.connect(this.reverb)}}stab(e,t,n,r=.22,i=2200){let a=this.ctx.createBiquadFilter();a.type=`lowpass`,a.frequency.setValueAtTime(i,e),a.frequency.exponentialRampToValueAtTime(i*.3,e+r);let o=this.env(e,.004,r,n);a.connect(o);let s=this.ctx.createGain();s.gain.value=.5,o.connect(s),s.connect(this.reverb);for(let n of t)for(let t of[-6,6]){let i=this.osc(`sawtooth`,l7(n),e,r,a);i.detune.value=t}}pad(e,t,n,r){let i=this.ctx.createBiquadFilter();i.type=`lowpass`,i.frequency.value=900;let a=this.ctx.createGain();a.gain.setValueAtTime(1e-4,e),a.gain.linearRampToValueAtTime(n,e+r*.3),a.gain.linearRampToValueAtTime(1e-4,e+r),i.connect(a),a.connect(this.bus);let o=this.ctx.createGain();o.gain.value=.6,a.connect(o),o.connect(this.reverb);for(let n of t)for(let t of[-9,9]){let a=this.osc(`triangle`,l7(n),e,r,i);a.detune.value=t}}logBass(e,t,n,r=.28){let i=this.ctx.createWaveShaper();i.curve=d7(3);let a=this.env(e,.003,r,n);i.connect(a),this.osc(`sine`,l7(t)*1.5,e,r,i).frequency.exponentialRampToValueAtTime(l7(t),e+.04);let o=this.env(e,.003,r*.8,n*.35);this.osc(`triangle`,l7(t+12)*1.5,e,r,o).frequency.exponentialRampToValueAtTime(l7(t+12),e+.04)}bass808(e,t,n,r,i){let a=this.ctx.createWaveShaper();a.curve=d7(6);let o=this.ctx.createBiquadFilter();o.type=`lowpass`,o.frequency.value=600;let s=this.ctx.createGain();s.gain.setValueAtTime(n,e),s.gain.exponentialRampToValueAtTime(1e-4,e+r),a.connect(o),o.connect(s),s.connect(this.bus);let c=this.osc(`sine`,l7(t),e,r,a);i!==void 0&&(c.frequency.setValueAtTime(l7(t),e+r*.45),c.frequency.exponentialRampToValueAtTime(l7(i),e+r*.75));let l=this.ctx.createGain();l.gain.setValueAtTime(n*.5,e),l.gain.exponentialRampToValueAtTime(1e-4,e+r*.8),l.connect(this.bus);let u=this.osc(`triangle`,l7(t+12),e,r,l);i!==void 0&&(u.frequency.setValueAtTime(l7(t+12),e+r*.45),u.frequency.exponentialRampToValueAtTime(l7(i+12),e+r*.75))}afroHouse(){let e=[[57,60,64,67,71],[53,57,60,64,67],[55,59,62,64,67],[52,55,59,62,67]],t=[45,41,43,40],n=[0,-1,-1,0,-1,-1,7,-1,-1,0,-1,10,-1,7,-1,-1],r=[0,0,1,0,2,0,1,1,0,0,1,0,2,1,0,1],i=[76,74,72,69,72,74,76,79,76,74,72,74];return{name:`Chalong Sunset`,style:`Afro house`,bpm:122,schedule:(a,o,s)=>{let c=1+Math.floor(s/8)%3,l=Math.floor(s/2)%4;a%4==0&&this.kick(o,1),(a===4||a===12)&&this.noiseHit(o,.35,.12,`bandpass`,1500,.8,.3),this.noiseHit(o,a%4==2?.16:.07,.05,`highpass`,7e3),a%4==2&&this.noiseHit(o,.12,.09,`highpass`,9e3);let u=r[a];u&&c>0&&this.perc(o,u===1?330:220,.28,.16),(a===6||a===14)&&this.perc(o,880,.12,.06,`triangle`);let d=n[a];d>=0&&c>0&&this.logBass(o,t[l]+12+d,.5),(a===2||a===7||a===10)&&c!==0&&this.stab(o,e[l],.09,.2,2600),a===0&&s%2==0&&this.pad(o,e[l],.05,60/122*8),c>=2&&(a===0||a===3||a===6||a===10||a===12)&&Math.random()<.75&&this.pluck(o,i[(s*5+a)%i.length],.13,.6)}}}drill(){let e=[36,32,29,31],t=[[72,75,79,75],[68,72,75,72],[65,68,72,68],[67,71,74,71]],n=[1,0,0,0,0,0,0,1,0,0,1,0,0,0,0,0];return{name:`Nakkerd Hill`,style:`UK drill`,bpm:142,schedule:(r,i,a)=>{let o=a%4,s=60/142/4;if(r%2==0&&this.noiseHit(i,.17,.04,`highpass`,7e3),(r===13||r===14)&&a%2==1)for(let e=1;e<3;e++)this.noiseHit(i+s*e/1.5,.12,.03,`highpass`,7500);r===8&&this.noiseHit(i,.75,.2,`bandpass`,1800,.7,.35),(r===15&&a%2==0||r===3&&a%4==3)&&this.noiseHit(i,.3,.08,`bandpass`,2e3,.7),(n[r]||r===13&&a%2==1)&&this.kick(i,.8,120,50,.2),r===0&&this.bass808(i,e[o],.55,s*7,a%2?e[o]+7:void 0),r===10&&this.bass808(i,e[o]+(a%2?3:0),.45,s*6,e[(o+1)%4]),r%4==0&&this.pluck(i,t[o][r/4],.17,.45,.6),r%4==2&&a%2==1&&this.pluck(i,t[o][(r+2)/4%4]+12,.08,.3,.6),r===0&&a%4==0&&this.pad(i,[e[0]+24,e[0]+27,e[0]+31],.06,60/142*16)}}}},p7=class{ctx;wind;windF;tyre;tyreF;tickAcc=0;cicada;slide;slideF;jet;jetF;out;constructor(e,t){this.ctx=e,this.out=e.createGain(),this.out.gain.value=.7,this.out.connect(t);let n=e.createBuffer(1,e.sampleRate*2,e.sampleRate),r=n.getChannelData(0),i=0;for(let e=0;e<r.length;e++)i=.97*i+.03*(Math.random()*2-1),r[e]=i*6;let a=(t,r)=>{let i=e.createBufferSource();i.buffer=n,i.loop=!0;let a=e.createBiquadFilter();a.type=t,a.frequency.value=r;let o=e.createGain();return o.gain.value=0,i.connect(a),a.connect(o),o.connect(this.out),i.start(),[o,a]};[this.wind,this.windF]=a(`bandpass`,600),[this.tyre,this.tyreF]=a(`lowpass`,300),[this.slide,this.slideF]=a(`bandpass`,950),this.slideF.Q.value=5,[this.jet,this.jetF]=a(`bandpass`,1500),this.jetF.Q.value=.7;let o=e.createBuffer(1,e.sampleRate*2,e.sampleRate),s=o.getChannelData(0);for(let e=0;e<s.length;e++)s[e]=Math.random()*2-1;let c=e.createBufferSource();c.buffer=o,c.loop=!0;let l=e.createBiquadFilter();l.type=`bandpass`,l.frequency.value=5200,l.Q.value=9;let u=e.createGain();u.gain.value=.5;let d=e.createOscillator();d.frequency.value=38;let f=e.createGain();f.gain.value=.5,d.connect(f),f.connect(u.gain),d.start();let p=e.createOscillator();p.frequency.value=.09;let m=e.createGain();m.gain.value=.35,this.cicada=e.createGain(),this.cicada.gain.value=0;let h=e.createGain();h.gain.value=.65,p.connect(m),m.connect(h.gain),p.start(),c.connect(l),l.connect(u),u.connect(h),h.connect(this.cicada),this.cicada.connect(this.out),c.start()}update(e,t,n,r,i,a=1,o=0,s=0){let c=this.ctx.currentTime;this.slide.gain.setTargetAtTime(o&&n?1.5:0,c,.05),this.slideF.frequency.setTargetAtTime(880+Math.random()*180+t*9,c,.04),this.jet.gain.setTargetAtTime(s*.9,c,.06),this.jetF.frequency.setTargetAtTime(700+s*2400,c,.15),this.cicada.gain.setTargetAtTime(.09*a,c,.8);let l=Math.min(1,t/25);if(this.wind.gain.setTargetAtTime(l*l*.5,c,.1),this.windF.frequency.setTargetAtTime(400+l*1400,c,.1),this.tyre.gain.setTargetAtTime(n?l*(.25+r*.5):0,c,.05),this.tyreF.frequency.setTargetAtTime(n?180+l*500+r*300:100,c,.05),!i&&t>1&&n)for(this.tickAcc+=e*(4+t*2.2);this.tickAcc>1;)--this.tickAcc,this.click(c+Math.random()*.01,.05)}click(e,t){let n=this.ctx.createOscillator();n.type=`square`,n.frequency.value=3200;let r=this.ctx.createGain();r.gain.setValueAtTime(t,e),r.gain.exponentialRampToValueAtTime(1e-4,e+.012),n.connect(r),r.connect(this.out),n.start(e),n.stop(e+.02)}thump(e){let t=this.ctx.currentTime,n=this.ctx.createOscillator();n.frequency.setValueAtTime(120,t),n.frequency.exponentialRampToValueAtTime(40,t+.15);let r=this.ctx.createGain();r.gain.setValueAtTime(Math.min(1,e),t),r.gain.exponentialRampToValueAtTime(1e-4,t+.25),n.connect(r),r.connect(this.out),n.start(t),n.stop(t+.3)}tone(e,t,n,r,i,a=`triangle`){let o=this.ctx.currentTime+n,s=this.ctx.createOscillator(),c=this.ctx.createGain();s.type=a,s.frequency.setValueAtTime(e,o),s.frequency.exponentialRampToValueAtTime(t,o+r),c.gain.setValueAtTime(1e-4,o),c.gain.exponentialRampToValueAtTime(i,o+.012),c.gain.exponentialRampToValueAtTime(1e-4,o+r),s.connect(c),c.connect(this.out),s.start(o),s.stop(o+r+.02)}trick(e){let t=392*2**(Math.min(7,e-1)/12);[1,1.25,1.5,2].forEach((e,n)=>this.tone(t*e,t*e*1.01,n*.055,.22,.2))}close(){this.tone(1500,260,0,.32,.16,`sawtooth`)}hop(){this.tone(150,330,0,.13,.35,`sine`)}hiss(e,t,n,r=0,i=.8){let a=this.ctx.currentTime+r,o=this.ctx.createBufferSource(),s=Math.floor(this.ctx.sampleRate*t),c=this.ctx.createBuffer(1,s,this.ctx.sampleRate),l=c.getChannelData(0);for(let e=0;e<s;e++)l[e]=(Math.random()*2-1)*(1-e/s)**2;o.buffer=c;let u=this.ctx.createBiquadFilter(),d=this.ctx.createGain();u.type=`bandpass`,u.frequency.value=e,u.Q.value=i,d.gain.value=n,o.connect(u),u.connect(d),d.connect(this.out),o.start(a)}swish(e){this.hiss(1400,.16,.35*e,.05)}smack(e,t){this.thump((e?1:.7)*t),this.hiss(e?700:1900,.09,1.3*t),this.tone(e?170:260,60,0,.12,.4*t,`sine`)}clatter(e){[0,.09,.2,.34,.52].forEach((t,n)=>{this.tone(900+500*Math.sin(n*7),500,t,.08,.1*e,`square`),this.hiss(3e3,.1,.4*e,t)}),this.hiss(900,.8,.5*e,.1,.5)}beep(e){this.tone(e?880:440,e?880:440,0,e?.6:.22,.25,`square`)}crash(){this.thump(1);for(let e=0;e<6;e++)this.click(this.ctx.currentTime+e*.03,.2)}nutRun=0;nutLast=0;coconut(e){let t=this.ctx.currentTime;this.nutRun=t-this.nutLast<.9?Math.min(this.nutRun+1,7):0,this.nutLast=t;let n=660*2**(this.nutRun/12*2);[0,.06].forEach((e,r)=>{let i=this.ctx.createOscillator();i.type=`triangle`,i.frequency.value=n*(r?1.5:1);let a=this.ctx.createGain();a.gain.setValueAtTime(1e-4,t+e),a.gain.exponentialRampToValueAtTime(.35,t+e+.01),a.gain.exponentialRampToValueAtTime(1e-4,t+e+.18),i.connect(a),a.connect(this.out),i.start(t+e),i.stop(t+e+.2)})}horn(e,t){let n=this.ctx.currentTime;for(let[r,i]of[[0,.16],[.24,.3]]){let a=this.ctx.createGain();a.gain.setValueAtTime(1e-4,n+r),a.gain.exponentialRampToValueAtTime(.22*t,n+r+.02),a.gain.setValueAtTime(.22*t,n+r+i-.04),a.gain.exponentialRampToValueAtTime(1e-4,n+r+i);let o=this.ctx.createBiquadFilter();o.type=`lowpass`,o.frequency.value=1800,o.connect(a),a.connect(this.out);for(let t of[400,500]){let a=this.ctx.createOscillator();a.type=`square`,a.frequency.value=t*e,a.connect(o),a.start(n+r),a.stop(n+r+i+.02)}}}},m7={go1:`Oi! Move it!`,go2:`Get out the way, man!`,go3:`My nan rides faster than you!`,go4:`Is that all you’ve got?`,go5:`Nice bike! Did it come with a basket?`,go6:`See you in Chalong!`,go7:`Eat my dust, bruv!`,go8:`Wake up! It’s a race!`},h7={ko1:`Have a little lie down!`,ko2:`Sit down!`,ko3:`Sorry! Not sorry!`},g7={re1:`Cheeky git!`,re2:`I’m telling your mum!`,re3:`Come here and say that!`,re4:`You what?`,re5:`All right, calm down!`,re6:`Do one, mate!`},_7={ow1:`Ow! That hurt!`,ow2:`Not the good leg!`,ow3:`Right, you’re having it!`,ow4:`Oi! Get off!`},v7={xgo1:`Hey! Fuck you!`,xgo2:`Get out the fucking way!`,xgo3:`Move it, you wanker!`,xgo4:`You ride like shit, mate!`,xgo5:`Fuck off back to the start!`},y7={xre1:`Fuck you too, mate!`,xre2:`You absolute wanker!`,xre3:`You fucking what?`},b7={xow1:`Ow! You bastard!`,xow2:`Bollocks!`},x7=class{sound;adult=!1;voices=!0;bank=new Map;marks={};asked=new Set;last=new Map;el;live=[];bars=[];queue=[];v=new H;constructor(e,t,n){this.sound=n,addEventListener(`resize`,this.size),this.el=document.createElement(`div`),this.el.className=`h-over`,e.prepend(this.el);for(let e=0;e<t;e++){let e=document.createElement(`div`);e.className=`h-tag`,e.innerHTML=`<span></span><i><u></u></i>`,this.el.append(e),this.bars.push({el:e,name:e.children[0],bar:e.querySelector(`u`),r:null,g:-1})}}w=innerWidth;h=innerHeight;size=()=>{this.w=innerWidth,this.h=innerHeight};load(){let e=this.sound();if(e&&this.voices)for(let t of this.adult?[`shouts`,`shouts-x`]:[`shouts`])this.asked.has(t)||(this.asked.add(t),Promise.all([fetch(`./audio/${t}.json`).then(e=>e.json()),fetch(`./audio/${t}.mp3`).then(e=>e.arrayBuffer()).then(t=>e.ctx.decodeAudioData(t))]).then(([e,n])=>{for(let n in e)this.marks[n]=[e[n][0],e[n][1],t];this.bank.set(t,n)}).catch(()=>{}))}pool(e){let t=this.adult;return e===`go`?t?{...m7,...v7,...v7}:m7:e===`ko`?h7:e===`back`?t?{...g7,...y7}:g7:t?{..._7,...b7}:_7}say(e,t,n,r=1){this.load();let i=this.pool(t),a=this.last.get(t),o=t===`go`&&this.adult&&Math.random()<.65,s=Object.keys(i).filter(e=>e!==a&&(!o||e[0]===`x`)),c=s[Math.floor(Math.random()*s.length)];this.last.set(t,c),e.fight.shout=n?1.3:1.1,this.bubble(e,i[c],n);let l=this.sound(),u=this.marks[`${n?`p`:`r`}${e.voice}-${c}`],d=u&&this.bank.get(u[2]);if(!l||!d)return;let f=l.ctx.createBufferSource(),p=l.ctx.createGain();f.buffer=d,f.playbackRate.value=n?1:.92+(e.name.length*37+e.name.charCodeAt(0))%17/100,p.gain.value=1.15*r,f.connect(p),p.connect(l.out),f.start(0,u[0],u[1])}later(e,t){this.queue.push({t:e,f:t})}bubble(e,t,n){for(let t of this.live)t.r===e&&(t.t=0);let r=document.createElement(`div`);r.className=`h-say${n?` me`:``}`;let i=document.createElement(`b`);i.textContent=t,r.append(i),this.el.append(r),this.live.push({r:e,el:r,t:2.1}),this.live.length>5&&(this.live[0].t=0)}clear(){for(let e of this.live)e.el.remove();this.live=[],this.queue=[];for(let e of this.bars)e.el.style.display=`none`}put(e,t,n,r){let i=this.v.copy(t.model.root.position);i.y+=n,i.project(r);let a=i.z<1&&Math.abs(i.x)<1.1&&Math.abs(i.y)<1.1,o=a?``:`none`;return e.style.display!==o&&(e.style.display=o),a&&(e.style.transform=`translate(${((i.x+1)*this.w/2).toFixed(1)}px,${((1-i.y)*this.h/2).toFixed(1)}px) translate(-50%,-100%)`),a}update(e,t,n,r,i){this.load();for(let t=this.queue.length-1;t>=0;t--)(this.queue[t].t-=e)<=0&&this.queue.splice(t,1)[0].f();this.live=this.live.filter(t=>(t.t-=e,t.t<=0?(t.el.remove(),!1):(this.put(t.el,t.r,t.r.fight.fall>0?1.2:2.12,r),t.el.style.opacity=String(Math.min(1,t.t*4)),!0)));let a=i?t.filter(e=>e===n?e.fight.guts<.97:e.fight.fall<=0&&e.finished===void 0&&(e.bike.pos.distanceTo(n.bike.pos)<9||e.fight.guts<.95&&e.bike.pos.distanceTo(n.bike.pos)<16)).sort((e,t)=>e.bike.pos.distanceToSquared(n.bike.pos)-t.bike.pos.distanceToSquared(n.bike.pos)):[];this.bars.forEach((e,t)=>{let i=a[t];if(!i){e.r&&(e.r=null,e.el.style.display=`none`);return}e.r!==i&&(e.r=i,e.name.textContent=i===n?``:i.name,e.g=-1);let o=Math.max(0,Math.round(i.fight.guts*20)/20);o!==e.g&&(e.g=o,e.bar.style.width=`${o*100}%`,e.bar.style.background=o>.6?`#7be35a`:o>.3?`#ffb21f`:`#ff4a2e`),this.live.some(e=>e.r===i)?e.el.style.display=`none`:this.put(e.el,i,i===n?2.02:1.98,r)})}},S7=()=>({guts:1,swing:null,cool:0,safe:0,flinch:0,flinchSide:1,fall:0,fallDur:1,fallSide:1,shout:0,grudge:null,grudgeT:0,wait:2+Math.random()*5,ko:0,seen:0}),C7=e=>{Object.assign(e,S7())},w7={punch:{dur:.42,land:.42,reach:1.75,hurt:.36,shove:2.4,cool:.14},kick:{dur:.62,land:.45,reach:2.2,hurt:.52,shove:5.2,cool:.5}},T7=1.5,E7=2.3,e9=(e,t)=>{let n=t.bike.pos.x-e.bike.pos.x,r=t.bike.pos.z-e.bike.pos.z;return{along:n*e.bike.fwd.x+r*e.bike.fwd.z,side:n*e.bike.right.x+r*e.bike.right.z,up:Math.abs(t.bike.pos.y-e.bike.pos.y)}},t9=e=>e.bike.crashed<=0&&e.finished===void 0;function n9(e,t,n=3){let r=null,i=9;for(let a of t){if(a===e||!t9(a))continue;let t=e9(e,a);if(Math.abs(t.along)>2.2||Math.abs(t.side)>n||t.up>1.4)continue;let o=Math.abs(t.side)+Math.abs(t.along)*.6;o<i&&(i=o,r={r:a,side:t.side})}return r}function r9(e,t,n,r,i,a=Math.random){e.forEach((o,s)=>{let c=o.fight,l=o.bike,u=t[s];if(c.cool=Math.max(0,c.cool-n),c.safe=Math.max(0,c.safe-n),c.shout=Math.max(0,c.shout-n),c.flinch=Math.max(0,c.flinch-n*2.2),c.grudgeT-=n,c.grudgeT<=0&&(c.grudge=null),c.guts=Math.min(1,c.guts+n*.085),c.seen=Math.max(0,c.seen-n),l.crashed>0){c.fall<=0&&(c.fallDur=Math.max(1.2,l.crashed),c.fall=c.fallDur),c.fall=l.crashed,c.swing=null,l.crashed<.1&&(c.guts=1,c.safe=3.5);return}if(c.fall=0,!c.swing&&c.cool<=0&&l.onGround&&o.finished===void 0){let t=null,s=null,d=0;if(o.ai&&o!==r){if(c.wait-=n,c.wait<=0){let n=n9(o,e,2.1);if(!n)c.wait=.3;else if(n.r.fight.safe>0||n.r===r&&e.some(e=>e!==o&&e.fight.swing?.at===r))c.wait=.8;else{let e=o.ai.aggression+(c.grudge===n.r?.6:0);c.wait=1.6+a()*4.5/Math.max(.25,e),a()<e&&(t=Math.abs(n.side)>1.35||a()<.3?`kick`:`punch`,s=n.r,d=n.side)}}}else if(u.punch||u.kick||u.hit){let n=n9(o,e);if(s=n?.r??null,d=n?.side??(u.steer||c.flinchSide),t=u.kick?`kick`:u.punch?`punch`:n&&Math.abs(n.side)>1.45||c.ko%3==2?`kick`:`punch`,n&&Math.abs(d)>1.2){let e=Math.sign(d)*Math.min(2.6,(Math.abs(d)-1)*3);l.vel.x+=l.right.x*e,l.vel.z+=l.right.z*e}}t&&(c.swing={kind:t,side:d>=0?1:-1,t:0,dur:w7[t].dur,done:!1,at:s},i.swing(o,t))}let d=c.swing;if(!d)return;d.t+=n;let f=w7[d.kind];if(!d.done&&d.t>=d.dur*f.land){d.done=!0;let t=null,n=9;for(let r of e){if(r===o||!t9(r)||r.fight.safe>0)continue;let e=e9(o,r);Math.abs(e.along)>T7||e.up>1.4||Math.sign(e.side)!==d.side||Math.abs(e.side)>f.reach||Math.abs(e.side)<n&&(n=Math.abs(e.side),t=r)}t?i9(o,t,d,r,i,a):i.miss(o)}d.t>=d.dur&&(c.swing=null,c.cool=f.cool)})}function i9(e,t,n,r,i,a){let o=w7[n.kind],s=t.fight,c=e.bike.right,l=n.side*o.shove*(t===r?.6:1),u=e!==r&&t!==r;s.guts-=o.hurt*(t===r?.62:u?.55:1)*(.9+a()*.2),t.bike.vel.x+=c.x*l,t.bike.vel.z+=c.z*l,e.bike.vel.x-=c.x*l*.18,e.bike.vel.z-=c.z*l*.18,t.bike.yaw-=n.side*(n.kind===`kick`?.1:.04)*(t===r?.6:1),s.flinch=1,s.flinchSide=-(e9(t,e).side>=0?1:-1),s.grudge=e,s.grudgeT=25,s.wait=Math.min(s.wait,.7+a()),s.guts<=0?(t.bike.crashed=E7,s.fall=s.fallDur=E7,s.fallSide=s.flinchSide,s.swing=null,e.fight.ko++,t.bike.trick=null,i.off(e,t,n.kind)):i.hit(e,t,n.kind)}function a9(e){if(!e)return{wind:0,out:0};let t=e.t/e.dur,n=gn.smoothstep;return{wind:n(t,0,.2)*(1-n(t,.24,.4)),out:n(t,.22,.42)*(1-n(t,.6,1))}}var o9=9.81,s9={table:{id:1,name:`TABLETOP`,pts:250},tweak:{id:2,name:`BAR TWEAK`,pts:120},superman:{id:3,name:`SUPERMAN`,pts:350},flip:{id:4,name:`BACKFLIP`,pts:600}},c9=class{pos=new H;vel=new H;yaw=0;lean=0;pitch=0;onGround=!0;airTime=0;offRoad=0;wheelSpin=0;pedalPhase=0;crashed=0;s=0;lastLanding=0;cleanLanding=0;arcade=!1;boost=.3;boosting=0;drift=0;driftT=0;driftOut=0;trick=null;hopped=!1;hopCool=0;trickCool=0;airTricks=0;events=[];fwd=new H;right=new H;stats={gravity:1.5,pedalTop:18,pedalAccel:6,drag:.003,tuckDrag:.0019,grip:11,turn:2.6,topClamp:33};place(e,t){this.pos.copy(e),this.yaw=t,this.vel.set(0,0,0),this.onGround=!0,this.airTime=0,this.crashed=0,this.boost=.3,this.boosting=0,this.drift=0,this.driftT=0,this.trick=null,this.events.length=0,this.fwd.set(Math.sin(t),0,Math.cos(t)),this.right.set(-this.fwd.z,0,this.fwd.x)}get speed(){return Math.hypot(this.vel.x,this.vel.z)}timeToLand(e){for(let t=.05;t<3.5;t+=.05)if(this.pos.y+this.vel.y*t-4.905*t*t<=e.height(this.pos.x+this.vel.x*t,this.pos.z+this.vel.z*t))return t;return 3.5}step(e,t,n){let r=this.fwd.set(Math.sin(this.yaw),0,Math.cos(this.yaw)),i=this.right.set(-r.z,0,r.x),a=n.onRoad(this.pos.x,this.pos.z);this.s=a.s;let o=Math.abs(a.lateral)-a.halfWidth;this.offRoad=gn.clamp(o/4,0,1),this.crashed>0&&(this.crashed-=e,this.vel.multiplyScalar(Math.exp(-3*e)),t={...t,steer:0,pedal:0,brake:0,tuck:!1}),this.hopCool-=e,this.trickCool-=e;let s=!!t.boost&&this.boost>0&&this.crashed<=0;this.boosting+=(+!!s-this.boosting)*Math.min(1,e*7),s&&(this.boost=Math.max(0,this.boost-e*.32));let c=this.vel.x*r.x+this.vel.z*r.z,l=this.vel.x*i.x+this.vel.z*i.z;if(this.onGround){let i=n.height(this.pos.x-r.x,this.pos.z-r.z),a=(n.height(this.pos.x+r.x,this.pos.z+r.z)-i)/2,o=-9.81*this.stats.gravity*a/Math.sqrt(1+a*a);t.pedal>0&&c<this.stats.pedalTop&&(o+=this.stats.pedalAccel*t.pedal*(1-Math.max(0,c)/this.stats.pedalTop));let u=(t.tuck?this.stats.tuckDrag:this.stats.drag)*(1+this.offRoad*2.5);if(o-=u*c*Math.abs(c),o-=Math.sign(c)*(.12+this.offRoad*2.2),s&&(o+=6.5),this.arcade&&!this.drift&&t.brake>.3&&Math.abs(t.steer)>.35&&c>8.5&&this.offRoad<.6&&(this.drift=Math.sign(t.steer),this.driftT=0,this.driftOut=0),this.drift){this.driftT+=e;let n=t.steer*this.drift<-.4,r=t.brake<.2&&Math.abs(t.steer)<.3;this.driftOut=n||r?this.driftOut+e:0,(this.driftOut>.16||c<6||this.crashed>0)&&(this.driftT>.45&&(this.boost=Math.min(1,this.boost+Math.min(.4,this.driftT*.2)),this.events.push({kind:`drift`,time:this.driftT}),this.crashed<=0&&c>6&&(c+=Math.min(2.2,this.driftT*1.4))),this.drift=0)}t.brake>0&&(o-=Math.sign(c)*Math.min(Math.abs(c)/e,(this.drift?4.2:9)*t.brake)),(c+=o*e)<-2&&(c=-2);let d=Math.abs(c),f=this.stats.turn/(1+d*.045)*(t.tuck?.75:1);this.yaw-=(this.drift?this.drift*.55+t.steer*.85:t.steer)*f*e*Math.min(1,d/2+.2);let p=this.stats.grip*(1-this.offRoad*.55)*(this.drift?.24:t.brake>.5&&d>10?.45:1);l*=Math.exp(-p*e),this.offRoad>.3&&d>3&&(c*=1-.25*e*this.offRoad)}else this.yaw-=t.steer*.8*e,c-=(t.tuck?this.stats.tuckDrag:this.stats.drag)*c*Math.abs(c)*e;c=Math.min(c,this.stats.topClamp+this.boosting*2.5);let u=this.fwd.set(Math.sin(this.yaw),0,Math.cos(this.yaw)),d=this.right.set(-u.z,0,u.x),f=this.vel.y;this.vel.set(u.x*c+d.x*l,f,u.z*c+d.z*l),this.pos.x+=this.vel.x*e,this.pos.z+=this.vel.z*e;let p=n.height(this.pos.x,this.pos.z);if(this.onGround&&t.hop&&this.hopCool<=0&&this.crashed<=0&&this.speed>2)this.onGround=!1,this.airTime=0,this.hopped=!0,this.hopCool=.35,this.trickCool=.1,this.airTricks=0,this.drift=0,this.vel.y=Math.max(f,-20)+4.4,this.pos.y+=this.vel.y*e,this.events.push({kind:`hop`});else if(this.onGround){let t=this.pos.y+f*e-.5*o9*e*e;if(t>p+.04&&this.speed>7)this.onGround=!1,this.airTime=0,this.hopped=!1,this.airTricks=0,this.drift=0,this.events.push({kind:`takeoff`}),this.pos.y=t,this.vel.y=f-o9*e;else{let t=(p-this.pos.y)/e;this.vel.y=gn.clamp(t,-30,30),this.pos.y=p}}else{if(this.airTime+=e,this.vel.y-=o9*e,this.pos.y+=this.vel.y*e,this.arcade&&t.bump&&!this.trick&&this.trickCool<=0&&this.crashed<=0){let e=this.timeToLand(n)*.94;if(e>.32){let n=e<.5?`tweak`:t.brake>.3&&e>.75?`flip`:Math.abs(t.steer)>.3?`table`:`superman`;this.trick={kind:n,t:0,dur:n===`flip`?Math.min(e,1.15):Math.min(e,.95)},this.trickCool=.15}}if(this.trick&&(this.trick.t+=e,this.trick.t>=this.trick.dur&&(this.events.push({kind:`trick`,trick:this.trick.kind}),this.boost=Math.min(1,this.boost+s9[this.trick.kind].pts/1900),this.airTricks++,this.trick=null)),this.pos.y<=p){this.trick&&=(this.trick.t>this.trick.dur*.7&&this.events.push({kind:`trick`,trick:this.trick.kind}),null);let e=(n.height(this.pos.x+u.x,this.pos.z+u.z)-n.height(this.pos.x-u.x,this.pos.z-u.z))/2*c;this.lastLanding=Math.max(0,e-this.vel.y),this.pos.y=p,this.onGround=!0,this.events.push({kind:`land`,air:this.airTime,impact:this.lastLanding,hop:this.hopped}),this.hopCool=Math.max(this.hopCool,.12),this.lastLanding>12?this.crashed=1.6:this.lastLanding>8?this.vel.multiplyScalar(.85):!this.hopped&&this.airTime>.45&&Math.abs(this.lean)<.3&&(this.vel.x+=u.x*1.5,this.vel.z+=u.z*1.5,this.cleanLanding=this.airTime),this.vel.y=0}}let m=this.speed,h=this.onGround?t.steer*Math.min(.55,m*.03):this.lean*.98;this.lean+=(h-this.lean)*Math.min(1,e*8);let g=n.height(this.pos.x+u.x*.6,this.pos.z+u.z*.6)-n.height(this.pos.x-u.x*.6,this.pos.z-u.z*.6),_=this.onGround?-Math.atan2(g,1.2):Math.atan2(-this.vel.y,Math.max(1,m))*.5;this.pitch+=(_-this.pitch)*Math.min(1,e*10),this.wheelSpin+=c/.36*e,t.pedal>0&&this.onGround&&(this.pedalPhase+=e*9)}},l9=()=>({yaw:0,lean:0,pitch:0,spin:0,pedal:0,tuck:0,steer:0,crouch:0,air:0,comp:0,trick:0,trickKind:0,shift:0,look:0,roll:0,flip:0,whip:0,punch:0,punchWind:0,kick:0,side:1,flinch:0,fist:0,fall:0,fallSide:1,shake:0}),u9=e=>new H(e[0],e[1],e[2]),d9=new H(0,1,0),f9=new H(1,0,0),p9=null;function m9(){let e=Object.fromEntries(r3.bones.map(e=>[e.name,{a:u9(e.a),b:u9(e.b)}])),t=e.pelvis.a,n=e.chest.b,r=r3.bike,i=(e,t,n)=>{let r=t.clone().sub(e).normalize(),i=n.clone().cross(r).normalize(),a=r.clone().cross(i);return new U().makeBasis(a,r,i).setPosition(e)},a=(e,t,n)=>{let r=t.clone().sub(e).cross(n.clone().sub(t)).normalize();return{up:i(e,t,r).invert(),lo:i(t,n,r).invert()}},o=u9(r.headTop),s=u9(r.head);return{b:e,hip:t,neck:n,seg:i,bb:u9(r.bb),steerAxis:o.clone().sub(s).normalize(),headTop:o,front:new H(0,r.R,r.wb/2),rear:new H(0,r.R,-r.wb/2),inv:{aL:a(e.upL.a,e.upL.b,e.foL.b),aR:a(e.upR.a,e.upR.b,e.foR.b),lL:a(e.thL.a,e.thL.b,e.shL.b),lR:a(e.thR.a,e.thR.b,e.shR.b)}}}function h9(e){let t=r3.bike.R,n=[c3(new ff(t-.031,.03,e?10:6,e?56:24).rotateY(Math.PI/2),0)];if(n.push(c3(new ff(t-.066,.013,6,e?48:20).scale(1,1,1.25).rotateY(Math.PI/2),1),c3(new vl(.022,.022,.1,10).rotateZ(Math.PI/2),1)),e)for(let e=0;e<54;e++)for(let[r,i,a]of[[-.01,t,.013],[.01,t,.013],[-.026,t-.01,.011],[.026,t-.01,.011]]){let t=(e+(r>0?.5:0)+(Math.abs(r)>.02?.25:0))/54*Math.PI*2;n.push(c3(new q(a,.008,.019).rotateZ(-r*26).translate(r,i-.001,0).rotateX(t),0))}let r=e?32:12;for(let e=0;e<r;e++){let i=e/r*Math.PI*2,a=e%2?1:-1,o=(e%4<2?1:-1)*.22,s=t-.075;n.push(c3(new vl(.0014,.0014,s,3).rotateZ(a*.1).rotateX(o).translate(a*.022,s/2,0).rotateX(i),2))}return n.push(c3(new cf(.068,.1,e?36:14,1).rotateY(-Math.PI/2).translate(-.036,0,0),2),c3(new cf(.068,.1,e?36:14,1).rotateY(Math.PI/2).translate(-.035,0,0),2)),x4(n)}function g9(){let e=[],t=r3.bike.crank;for(let n of[1,-1])e.push(c3(new gl(.0125,t,4,8).rotateX(Math.PI/2).translate(n*.082,0,n*t/2),1));e.push(c3(new ff(.066,.006,6,32).rotateY(Math.PI/2).translate(-.058,0,0),2),c3(new vl(.02,.02,.16,12).rotateZ(Math.PI/2),2));for(let t=0;t<4;t++)e.push(c3(new q(.006,.066,.014).translate(-.058,.033,0).rotateX(t*Math.PI/2),2));return x4(e)}var _9=e=>c3(new q(.105,.016,.105,1,1,1).translate(e*.142,-.004,0),1);function v9(e,t){let n=[];for(let r of[.064,-.064]){let i=new H(-.058,e.y+r,e.z),a=new H(-.058,t.y+r*.5,t.z),o=i.clone().add(a).multiplyScalar(.5);n.push(c3(new q(.007,.009,i.distanceTo(a)).rotateX(Math.atan2(-(i.y-a.y),i.z-a.z)).translate(o.x,o.y,o.z),2))}for(let e=0;e<6;e++)n.push(c3(new vl(.03+e*.006,.03+e*.006,.0025,18).rotateZ(Math.PI/2).translate(-.06+e*.005,t.y,t.z),2));return n.push(c3(new q(.014,.1,.03).translate(-.075,t.y-.075,t.z+.01),1)),x4(n)}function y9(){class e extends xl{constructor(){super()}getPoint(e){let t=e*Math.PI*2*7;return new H(Math.cos(t)*.029,e*.13,Math.sin(t)*.029)}}let t=new H(0,.505,.04),n=new H(0,.655,-.02),r=new pf(new e,90,.0052,5);return r.applyQuaternion(new _n().setFromUnitVectors(d9,n.clone().sub(t).normalize())),r.translate(t.x,t.y,t.z),c3(r,6)}function b9(e,t,n=`#ffffff`){let r=document.createElement(`canvas`);r.width=256,r.height=256;let i=r.getContext(`2d`);i.textAlign=`center`,i.fillStyle=n,i.textBaseline=`middle`;let a=46,o=()=>{i.font=`800 ${a}px "Barlow Condensed", "Arial Narrow", sans-serif`};o();let s=e.toUpperCase().slice(0,14);for(;i.measureText(s).width>220&&a>18;)a-=2,o();i.fillText(s,128,46),i.font=`italic 900 150px "Barlow Condensed", "Arial Narrow", sans-serif`,i.fillText(String(t),124,158);let c=new fl(r);return c.anisotropy=4,c}var x9=`float ja = dot(vBind - vec3(0., .99, -.34), vec3(0., .7228, .6910)); float jd = dot(vBind - vec3(0., .99, -.34), vec3(0., -.6910, .7228));
  if (mi == 0) { float ax = abs(vBind.x); vec3 acc = uPal[6].rgb, drk = uPal[1].rgb * .55;
    float sw = ja - ax * .55; pcol = mix(pcol, drk, smoothstep(.0, .004, .055 - ja + ax * .25)); float st = smoothstep(.003, .0, abs(sw - .13) - .020); pcol = mix(pcol, acc, st); pcol = mix(pcol, vec3(.9), smoothstep(.002, .0, abs(sw - .172) - .006));
    if (ax > .24) { float t = ax; pcol = mix(uPal[0].rgb, drk, smoothstep(.0, .004, t - .335)); pcol = mix(pcol, acc, smoothstep(.003, .0, abs(t - .325) - .010)); }
    vec2 bu = vec2(.5 - vBind.x / .30, (ja - .16) / .30); if (jd < -.02 && ax < .15 && bu.y > 0. && bu.y < 1.) pcol = mix(pcol, uInk, texture2D(uBack, bu).a * .96);
    gRough += .06 * sin(vBind.x * 900.) * sin(vBind.y * 900.); }
  if (mi == 1) { float sd = smoothstep(.003, 0., abs(vBind.z * .5 + vBind.y - .56) - .014); pcol = mix(pcol, uPal[6].rgb, sd * step(.0, abs(vBind.x) - .15)); }
  if (mi == 3) { float hy = vBind.y - 1.6; float s1 = abs(hy - .06 - abs(vBind.x) * .35 + (vBind.z - .2) * .45); pcol = mix(pcol, uPal[6].rgb, smoothstep(.003, 0., s1 - .016) * step(.015, hy)); pcol = mix(pcol, vec3(.03), smoothstep(.002, 0., abs(s1 - .026) - .004) * step(.015, hy)); if (hy < -.062) pcol = mix(pcol, uPal[0].rgb, .9); }`;function S9(e){return C4(x4(e.map(e=>{let t=e.index?e.toNonIndexed():e,n=new bo;for(let[e,r]of[[`position`,3],[`normal`,3],[`aMat`,2]]){let i=t.attributes[e],a=new Float32Array(i.count*r);for(let e=0;e<i.count;e++)for(let t=0;t<r;t++)a[e*r+t]=i.getComponent(e,t);n.setAttribute(e,new ao(a,r))}return n})))}function C9(e,t={}){if(!p9){let e=m9();p9={rest:e,wheel:h9(!0),wheelLo:h9(!1),crank:g9(),frames:[`frame.0`,`frame.1`].map(t=>S9([o3(t),v9(e.bb,e.rear),y9()]))}}let n=p9,r=n.rest,i=r3.bike,a=new pi,o=new pi,s=new pi,c=new pi,l=new pi,u=[];a.add(o,l),o.add(s),l.matrixAutoUpdate=!1;let d={value:+!t.near},f={value:0},p={value:b9(e.name??``,e.number??1)},m={value:new W(0xffffff)},h=e=>[[e.jersey,.78],[e.pants,.82],[1052690,.7],[e.helmet,.22],[0xff7a1a,.06,.85],[e.skin??0xb98058,.55],[e.accent,.35],[1513499,.75],[0xe9e7e2,.7],[e.hair??1774092,.45]],g=e=>[[e.frame,.2,.25],[1184534,.42,.3],[0xc9a24a,.18,.9],[e.accent,.28,.2],[1710618,.9],[0xf4f4f2,.5],[e.accent,.35,.3]],_=[[1118482,.92],[1513498,.35,.4],[0xb9bcc0,.28,.9]],v=s3(h(e),{key:`suit`,seen:d,fragment:x9,head:`uniform sampler2D uBack; uniform vec3 uInk;`,uniforms:{uBack:p,uInk:m},grime:.16}),y=s3(g(e),{key:`bike`,head:`uniform float uComp;`,seen:d,uniforms:{uComp:f},vertex:`if (position.y < .72 && position.z < 0. && aMat.x < .5) transformed.y += uComp * smoothstep(-.16, -.62, position.z);`,grime:.3,fragment:`if (mi == 0) { float sp = vBind.z * 1.0 + vBind.y * .55; pcol = mix(pcol, uPal[3].rgb, smoothstep(.004, 0., abs(sp - .34) - .022) * step(.035, abs(vBind.x) + .02)); pcol = mix(pcol, vec3(.92), smoothstep(.003, 0., abs(sp - .40) - .006)); }`}),b=s3(g(e),{key:`fork`,head:`uniform float uComp;`,seen:d,uniforms:{uComp:f},vertex:`if ((aMat.x > 2.5 && aMat.x < 3.5) || (position.y < .8 && aMat.x < 1.5 && position.z > .5)) transformed.y += uComp;`,grime:.3}),x=s3(_,{key:`wheel`,seen:d,grime:.45}),S=r3.bones.map(e=>{let t=new ac;return t.name=e.name,t.matrixAutoUpdate=!1,t.matrixWorldAutoUpdate=!1,t}),C=new lc(S,S.map(()=>new U)),w=Object.fromEntries(S.map(e=>[e.name,e.matrixWorld])),T=e=>{let t=new ic(o3(e),v);return t.bindMode=`detached`,t.bind(C,new U),t.frustumCulled=!1,t.castShadow=!0,t.receiveShadow=!0,l.add(t),t},E=(e,t,n)=>{let r=new K(e,t);return r.castShadow=!0,r.receiveShadow=!0,n.add(r),r},D=t.near??!1,O=D?[T(`rider.0`)]:[T(`rider.0`),T(`rider.1`)],k=t.ponytail?T(`ponytail.0`):null;k&&(k.name=`hair`);let A=[E(n.frames[0],y,s),E(n.frames[1],y,s)],j=[E(o3(`fork.0`),b,c),E(o3(`fork.1`),b,c)];s.add(c);let M=new pi,N=new pi;M.position.copy(r.front),N.position.copy(r.rear),c.add(M),s.add(N);let P=[E(n.wheel,x,M),E(n.wheelLo,x,M)],ee=[E(n.wheel,x,N),E(n.wheelLo,x,N)],F=new pi;F.position.copy(r.bb),s.add(F),u.push(E(n.crank,y,F));let te=[1,-1].map(e=>E(_9(e),y,s));u.push(...te);let ne=l9(),re=new U,ie=new U,ae=new _n,oe=(e,t,n,r)=>r.makeRotationFromQuaternion(t).multiply(ie.makeTranslation(-n.x,-n.y,-n.z)).premultiply(re.makeTranslation(e.x,e.y,e.z)),se=(e,t,n,i,a,o,s,c)=>{let l=t.clone().sub(e),u=Math.min(l.length(),(n+i)*.998),d=l.clone().normalize(),f=(n*n-i*i+u*u)/(2*u),p=Math.sqrt(Math.max(1e-6,n*n-f*f)),m=a.clone().addScaledVector(d,-a.dot(d)).normalize(),h=e.clone().addScaledVector(d,f).addScaledVector(m,p),g=e.clone().addScaledVector(d,u),_=h.clone().sub(e).cross(g.clone().sub(h)).normalize();return s.multiplyMatrices(r.seg(e,h,_),o.up),c.multiplyMatrices(r.seg(h,g,_),o.lo),g},ce=new H,le=new _n,ue=()=>{let e=ne,t=e.trick;if(a.rotation.set(0,e.yaw,0),o.rotation.set(e.pitch+e.flip,0,e.lean+e.roll,`YXZ`),o.position.set(0,0,0),e.flip||e.roll){let t=new H(0,.85,0),n=t.clone().applyEuler(new Sr(e.flip,0,e.roll));o.position.copy(t.sub(n))}let n=e.fall,u=-e.fallSide,d=gn.smoothstep,p=n>0?d(n,0,.16)*(1-d(n,.8,.95)):0,m=n>0?d(n,0,.14)*(1-d(n,.78,.98)):0,h=d(n,.52,.7);p&&(o.rotation.z+=-u*p*1.42,o.rotation.y=u*p*.5,o.position.y+=p*.1,o.position.x-=u*p*.25),f.value=e.comp,s.position.y=-e.comp,M.position.y=r.front.y+e.comp,N.position.y=r.rear.y+e.comp;for(let t of[...P,...ee])t.rotation.x=e.spin;let g=e.trickKind===1?t:0,_=e.trickKind===3?t:0,v=e.trickKind===2?t:0;ae.setFromAxisAngle(r.steerAxis,-e.steer-g*.5+v*.9),c.quaternion.copy(ae),ce.copy(r.headTop),c.position.copy(ce).sub(ce.clone().applyQuaternion(ae)),le.copy(ae),F.rotation.x=e.pedal;let y=i.crank,b=[1,-1].map(t=>new H(0,-Math.sin(e.pedal)*y*t,Math.cos(e.pedal)*y*t));te.forEach((e,t)=>{e.position.copy(r.bb).add(b[t]),e.rotation.x=.06});let x=e.crouch*.15+e.tuck*.1-e.air*.03,S=Math.sin(e.pedal*2)*.012*(1-e.tuck),C=r.hip.clone().add(new H(e.shift*.1+g*.12,-x+S+_*.36+g*.05,-e.crouch*.1-e.air*.07*(1-_)-e.tuck*.05-_*.34)),T=e.tuck*.34+e.crouch*.24-e.air*.05*(1-_)+_*.68,E=new _n().setFromEuler(new Sr(T,e.shift*.18,-e.shift*.16-e.lean*.25,`YXZ`)),D=e.punch+e.kick,O=new _n().setFromEuler(new Sr(e.flinch*.12,-e.side*(e.punch*.55-e.punchWind*.45),-e.side*e.punch*.34+e.side*e.kick*.42-e.flinch*e.fallSide*.5,`YXZ`)),k=E.clone().multiply(O).multiply(new _n).multiply(new _n().setFromEuler(new Sr(e.tuck*.05,-e.steer*.35+e.shift*.1,0)));C.x+=e.side*e.kick*.12-e.side*e.punch*-.05-e.flinch*e.fallSide*.08,m&&(E.slerp(new _n().setFromEuler(new Sr(.25+h*.35,0,0)),m),k.slerp(E,m)),oe(C,E,r.hip,w.pelvis);let re=r.hip.clone().lerp(r.neck,.45),ie=re.clone().applyMatrix4(w.pelvis);oe(ie,k,re,w.chest);let ue=r.neck.clone().applyMatrix4(w.chest),de=new _n().setFromEuler(new Sr(-e.pitch*.6+e.tuck*-.05+e.crouch*.05-e.flip*.15,-e.steer*.9+e.look-e.side*(D+e.punchWind)*.75,-e.lean*.55-e.roll*.2,`YXZ`));oe(ue,de,r.neck,w.head);for(let t of[`L`,`R`]){let n=t===`L`?1:-1,i=n===-e.side,a=r.b[`ha${t}`].a.clone().sub(ce).applyQuaternion(le).add(ce),o=r.b[`up${t}`].a.clone().applyMatrix4(w.chest),s=(e,t,n)=>o.clone().add(new H(e,t,n).applyQuaternion(k)),c=new H(n,.35+e.tuck*-.4,-.35);i&&e.punchWind&&a.lerp(s(n*.02,.02,.2),e.punchWind),i&&e.punch&&a.lerp(s(n*.6,.04,.1),e.punch),n===1&&e.fist&&a.lerp(s(.26+e.shake*.05,.44,.1+e.shake*.06),e.fist),m&&(a.lerp(s(n*(.42-h*.1),.15-h*.5,.18+h*.05),m),c.lerp(new H(n,-.3,-.6),m)),se(o,a,r3.len.upper,r3.len.fore,c,r.inv[`a${t}`],w[`up${t}`],w[`fo${t}`]);{let s=Math.max(m,i?Math.max(e.punch,e.punchWind):0,n===1?e.fist:0),c=s?le.clone().slerp(k.clone().multiply(new _n().setFromEuler(new Sr(n===1&&e.fist?-1.3*e.fist:0,0,i?n*1.1*e.punch:0))),s):le,l=a.clone().sub(o),u=r3.len.upper+r3.len.fore;l.length()>u*.995&&a.copy(o).addScaledVector(l.normalize(),u*.995),oe(a,c,r.b[`ha${t}`].a,w[`ha${t}`])}let l=t===`L`?0:1,u=r.b[`ft${t}`].a,d=u.clone().setY(r.bb.y+.09).setZ(r.bb.z).add(b[l]);_&&d.lerp(new H(n*.12,1.42,-1.47),_),g&&(d.y+=g*.02);let f=r.b[`th${t}`].a.clone().applyMatrix4(w.pelvis);i&&e.kick&&d.lerp(f.clone().add(new H(n*.78,-.06,.1)),e.kick),m&&d.lerp(f.clone().add(new H(n*.22,-.62+h*.36,.22+h*.34).applyQuaternion(E)),m);let p=se(f,d,r3.len.thigh,r3.len.shin,new H(n*(.35+e.crouch*.4+n*e.shift*.5),.3,1),r.inv[`l${t}`],w[`th${t}`],w[`sh${t}`]);oe(p,ae.setFromAxisAngle(f9,Math.cos(e.pedal)*0+_*1.1+.1*Math.sin(e.pedal)*n),u,w[`ft${t}`])}if(o.updateMatrix(),s.updateMatrix(),l.matrix.multiplyMatrices(o.matrix,s.matrix),m){let e=d(n,0,.12),t=d(n,.02,.5)*Math.PI*2+d(n,0,.14)*1.35*(1-h),r=.24+Math.sin(Math.min(1,n/.22)*Math.PI)*.75*(1-d(n,.2,.24)),i=new H(u*(.5*e+1*d(n,0,.35)),r,.35*e),a=new _n().setFromEuler(new Sr(h*-.5,0,-u*t,`YXZ`)),o=new H,s=new _n,c=new H,f=C.clone().applyMatrix4(l.matrix);l.matrix.decompose(o,s,c),s.slerp(a,m),f.lerp(i,m);let p=C.clone().applyQuaternion(s);l.matrix.compose(f.sub(p),s,c.set(1,1,1))}if(l.matrixWorldNeedsUpdate=!0,e.whip)for(let e of[...A,...j]);},de=(e,t)=>e.userData.pal.forEach((e,n)=>{let r=t[Math.min(n,t.length-1)],i=new W(r[0]);e.set(i.r,i.g,i.b,r[1])}),fe={root:a,body:o,pose:ne,wheels:[M,N],colours:e,apply:ue,solo:D,setLod(e,t=!1,n=!0,r=!0){let i=`${t}${n}${r}`;if(i!==u[0].userData.key){for(let e of u)e.visible=!t,e.userData.key=i;a.traverse(e=>{e.isMesh&&(e.castShadow=n&&(r||!u.includes(e)&&e!==k))})}O.forEach((t,n)=>{t.visible=O.length===1||n===0===e}),A[0].visible=e,A[1].visible=!e,j[0].visible=e,j[1].visible=!e,P[0].visible=ee[0].visible=e,P[1].visible=ee[1].visible=!e},tint(e){fe.colours=e,de(v,h(e)),de(y,g(e)),de(b,g(e)),p.value.dispose(),p.value=b9(e.name??``,e.number??1);let t=new W(e.jersey),n=t.r*.3+t.g*.6+t.b*.1;m.value.set(n>.42?1118481:0xffffff)},dispose(){for(let e of[v,y,b,x])e.dispose();p.value.dispose(),C.dispose()}},pe=a.updateMatrixWorld.bind(a);return a.updateMatrixWorld=e=>{a.visible&&pe(e)},fe.tint(e),fe.setLod(D),ue(),fe}function w9(e,t,n,r,i,a,o){let s=e.pose;s.yaw=t,s.lean=n,s.pitch=r,s.spin=i,s.pedal=a,s.tuck=+!!o,e.apply()}var T9=new H;function E9(e,t,n){let r=-1,i=null,a=e.width/2;return{height:n,inCut:()=>i,reset:()=>{r=-1,i=null},onRoad(n,o){T9.set(n,0,o),i=null;for(let e of t){if(r>=0&&(r<e.a-30||r>e.b+30))continue;let t=e.route.project(T9);if(t.dist<e.halfW+1.2&&t.s>1&&t.s<e.route.length-1){i=e;let n=e.a+(e.b-e.a)*t.s/e.route.length;return r=n,{lateral:a+.5,s:n,halfWidth:a}}}let s=e.project(T9,r);return r=s.s,{lateral:s.lateral,s:s.s,halfWidth:a}}}}var eS=class{cells=new Map;C=12;key(e,t){return(e+5e3)*10007+(t+5e3)}add(e,t,n,r,i){for(let a=Math.floor(t/this.C);a<=Math.floor(r/this.C);a++)for(let t=Math.floor(n/this.C);t<=Math.floor(i/this.C);t++){let n=this.key(a,t),r=this.cells.get(n);r||this.cells.set(n,r=[]),r.push(e)}}addCircle(e,t,n){this.add({kind:`circle`,x:e,z:t,r:n},e-n,t-n,e+n,t+n)}addSeg(e,t,n,r){this.add({kind:`seg`,ax:e,az:t,bx:n,bz:r},Math.min(e,n),Math.min(t,r),Math.max(e,n),Math.max(t,r))}addPoly(e){let t=e.map(e=>e[0]),n=e.map(e=>e[1]);this.add({kind:`poly`,poly:e},Math.min(...t),Math.min(...n),Math.max(...t),Math.max(...n))}resolve(e,t=.45){let n=this.cells.get(this.key(Math.floor(e.pos.x/this.C),Math.floor(e.pos.z/this.C)));if(!n)return 0;let r=0;for(let i of n){let n=0,a=0,o=0;if(i.kind===`circle`){let r=e.pos.x-i.x,s=e.pos.z-i.z,c=Math.hypot(r,s);if(c>=i.r+t||c<1e-6)continue;n=r/c,a=s/c,o=i.r+t-c}else if(i.kind===`seg`){let[r,s]=tS(e.pos.x,e.pos.z,i.ax,i.az,i.bx,i.bz),c=e.pos.x-r,l=e.pos.z-s,u=Math.hypot(c,l);if(u>=t+.1||u<1e-6)continue;n=c/u,a=l/u,o=t+.1-u}else{let r=i.poly,s=1/0,c=0,l=0;for(let t=0,n=r.length-1;t<r.length;n=t++){let[i,a]=tS(e.pos.x,e.pos.z,r[n][0],r[n][1],r[t][0],r[t][1]),o=Math.hypot(e.pos.x-i,e.pos.z-a);o<s&&(s=o,c=i,l=a)}let u=nS(r,e.pos.x,e.pos.z);if(!u&&s>=t||s<1e-6)continue;n=(e.pos.x-c)/s,a=(e.pos.z-l)/s,u?(n=-n,a=-a,o=s+t):o=t-s}e.pos.x+=n*o,e.pos.z+=a*o;let s=e.vel.x*n+e.vel.z*a;s<0&&(e.vel.x-=n*s*1.25,e.vel.z-=a*s*1.25,e.vel.x*=.92,e.vel.z*=.92,r=Math.max(r,-s))}return r}};function tS(e,t,n,r,i,a){let o=i-n,s=a-r,c=Math.max(0,Math.min(1,((e-n)*o+(t-r)*s)/(o*o+s*s||1)));return[n+o*c,r+s*c]}function nS(e,t,n){let r=!1;for(let i=0,a=e.length-1;i<e.length;a=i++){let[o,s]=e[i],[c,l]=e[a];s>n!=l>n&&t<(c-o)*(n-s)/(l-s)+o&&(r=!r)}return r}var rS=()=>({comp:0,cv:0,vy:0,crouch:0,air:0,tuck:0,steer:0,shift:0,trick:0,lean:0,slide:0,down:1}),iS=[{name:`Nok`,hair:!0,colours:{jersey:0xe0218a,pants:1118481,helmet:0xffffff,frame:1118481,accent:0xe0218a,name:`Nok`,number:7,skin:0xb98058},style:{skill:1.04,aggression:.8,lineOffset:-.6,cornerSpeed:9}},{name:`Lek`,colours:{jersey:1986500,pants:863050,helmet:1986500,frame:0xffffff,accent:0xffd400,name:`Lek`,number:11,skin:0xb07a50},style:{skill:1,aggression:.4,lineOffset:.5,cornerSpeed:9}},{name:`Dee`,colours:{jersey:3046706,pants:3355443,helmet:1118481,frame:3046706,accent:0xffffff,name:`Dee`,number:23,skin:7029032},style:{skill:.97,aggression:.7,lineOffset:0,cornerSpeed:9}},{name:`Marcus`,colours:{jersey:0xf4f4f4,pants:2236962,helmet:0xd32f2f,frame:0xd32f2f,accent:1118481,name:`Marcus`,number:4,skin:0xe0b08c},style:{skill:.94,aggression:.3,lineOffset:-.9,cornerSpeed:9}},{name:`Ploy`,hair:!0,colours:{jersey:9315498,pants:2236962,helmet:0xffc400,frame:9315498,accent:0xffc400,name:`Ploy`,number:88,skin:0xc08a5e},style:{skill:.9,aggression:.5,lineOffset:.9,cornerSpeed:9}},{name:`Tiger`,colours:{jersey:0xf26a12,pants:1315860,helmet:1315860,frame:0xf26a12,accent:1315860,name:`Tiger`,number:99,skin:0xb07a50},style:{skill:1.02,aggression:.95,lineOffset:1.7,cornerSpeed:9}},{name:`Jaz`,hair:!0,colours:{jersey:1381655,pants:1381655,helmet:3659386,frame:3659386,accent:3659386,name:`Jaz`,number:16,skin:9067064},style:{skill:.99,aggression:.85,lineOffset:-1.8,cornerSpeed:9}},{name:`Big Ron`,colours:{jersey:8000544,pants:2106412,helmet:0xe8e2d2,frame:3159100,accent:0xe8c46a,name:`Big Ron`,number:55,skin:0xe6b794},style:{skill:.93,aggression:1,lineOffset:1.2,cornerSpeed:9}},{name:`Fern`,hair:!0,colours:{jersey:0xe8dcc0,pants:5913378,helmet:3107658,frame:0xc8502a,accent:3107658,name:`Fern`,number:3,skin:0xe2b08c},style:{skill:1,aggression:.35,lineOffset:-1.3,cornerSpeed:9}},{name:`Boom`,colours:{jersey:0xffd21f,pants:1842204,helmet:0xe03020,frame:1842204,accent:0xe03020,name:`Boom`,number:66,skin:0xa87048},style:{skill:.96,aggression:.9,lineOffset:2.1,cornerSpeed:9}},{name:`Kwame`,colours:{jersey:0xf6e4a,pants:1052688,helmet:0xf2c21a,frame:0xf2c21a,accent:0xc8201e,name:`Kwame`,number:10,skin:4860956},style:{skill:1.03,aggression:.6,lineOffset:-2.2,cornerSpeed:9}},{name:`Suki`,hair:!0,colours:{jersey:0xff6f61,pants:2763316,helmet:0xffffff,frame:2763316,accent:0xffffff,name:`Suki`,number:42,skin:0xe4ba96},style:{skill:.95,aggression:.65,lineOffset:.2,cornerSpeed:9}},{name:`Dutch`,colours:{jersey:0xff7f11,pants:2043727,helmet:0xffffff,frame:0xff7f11,accent:2043727,name:`Dutch`,number:14,skin:0xe8c0a0},style:{skill:.98,aggression:.45,lineOffset:-.3,cornerSpeed:9}},{name:`Mali`,hair:!0,colours:{jersey:0xb8e04a,pants:2306090,helmet:2306090,frame:0xb8e04a,accent:0xff4fa0,name:`Mali`,number:21,skin:0xb98058},style:{skill:.92,aggression:.55,lineOffset:1.5,cornerSpeed:9}},{name:`Spanner`,colours:{jersey:5922920,pants:2764082,helmet:0xff5a1f,frame:5922920,accent:0xff5a1f,name:`Spanner`,number:8,skin:0xdcae8c},style:{skill:.91,aggression:.75,lineOffset:-1.6,cornerSpeed:9}},{name:`Som`,hair:!0,colours:{jersey:3127241,pants:1320492,helmet:0xff8a3d,frame:3127241,accent:0xff8a3d,name:`Som`,number:31,skin:0xb98058},style:{skill:1.01,aggression:.5,lineOffset:-2.5,cornerSpeed:9}},{name:`Gaz`,colours:{jersey:4009850,pants:1579036,helmet:0xf0f0f0,frame:0xc9c9d2,accent:0xffa630,name:`Gaz`,number:77,skin:0xe2b494},style:{skill:.92,aggression:.95,lineOffset:2.4,cornerSpeed:9}},{name:`Chai`,colours:{jersey:0xb5562a,pants:2824722,helmet:0xf1dcb4,frame:8010268,accent:0xf1dcb4,name:`Chai`,number:18,skin:0xa87048},style:{skill:.99,aggression:.6,lineOffset:.8,cornerSpeed:9}},{name:`Bex`,hair:!0,colours:{jersey:0xf5f0e6,pants:2039588,helmet:0xd81e5b,frame:0xd81e5b,accent:2039588,name:`Bex`,number:5,skin:0xe8c2a2},style:{skill:1,aggression:.7,lineOffset:-.2,cornerSpeed:9}},{name:`Otto`,colours:{jersey:2238513,pants:2238513,helmet:0xd7ff3e,frame:0xd7ff3e,accent:0xd7ff3e,name:`Otto`,number:60,skin:0xe4bd9c},style:{skill:.96,aggression:.4,lineOffset:1,cornerSpeed:9}},{name:`Nina`,hair:!0,colours:{jersey:7323507,pants:3811914,helmet:0xffffff,frame:3811914,accent:0xffe066,name:`Nina`,number:29,skin:8014896},style:{skill:.94,aggression:.55,lineOffset:-1.1,cornerSpeed:9}},{name:`Turbo`,colours:{jersey:0xd32222,pants:0xf2f2f2,helmet:0xd32222,frame:0xf2c21a,accent:0xf2f2f2,name:`Turbo`,number:1,skin:0xb07a50},style:{skill:1.05,aggression:.8,lineOffset:2.6,cornerSpeed:9}},{name:`Pim`,hair:!0,colours:{jersey:0xffb3d1,pants:4206666,helmet:8015824,frame:8015824,accent:0xffffff,name:`Pim`,number:12,skin:0xc08a5e},style:{skill:.9,aggression:.45,lineOffset:.4,cornerSpeed:9}}];function aS(e,t,n,r,i,a,o={}){return{name:e,bike:new c9,model:C9(t,o),ground:E9(n,r,i),ai:a,bumpCool:0,tuck:!1,anim:rS(),fight:S7(),voice:o.ponytail?`f`:`m`}}function oS(e,t,n,r,i){let a=e.bike,o=e.ai,s=gn.clamp(1-r/2500,.93,1.06),c={...o,skill:o.skill*s};if(!e.cut){let t=n.find(e=>a.s>e.a-4&&a.s<e.a+2);t&&o.aggression>=.5&&(e.cut=t,e.cutP=0)}if(e.cut){let n=e.cut,r=n.route.project(a.pos);if(e.cutP=r.s,r.s>n.route.length-3||r.dist>8)return e.cut=null,c7(a,t,c);let i=n.route.pointAt(Math.min(n.route.length,r.s+5+a.speed*.4)),o=Math.atan2(i.x-a.pos.x,i.z-a.pos.z)-a.yaw;o=Math.atan2(Math.sin(o),Math.cos(o));let s=a.speed;return{steer:gn.clamp(-o*2.8,-1,1),pedal:+(s<9),brake:s>13?.6:0,tuck:!1,bump:!1,pause:!1,restart:!1,confirm:!1}}let l=c7(a,t,c,i?.(a,c.lineOffset)??0);return a.boost=Math.min(1,a.boost+1/120*.035),r<-18&&a.boost>.25&&Math.abs(s7(t,a.s+20))<.012&&(e.push=1),(a.boost<.03||l.brake>0)&&(e.push=0),l.boost=!!e.push,l.bump=o.aggression>.6&&Math.random()<.004,l}function sS(e,t,n,r){for(let t of e)t.bumpCool=Math.max(0,t.bumpCool-n);for(let n=0;n<e.length;n++)for(let i=n+1;i<e.length;i++){let a=e[n].bike,o=e[i].bike,s=o.pos.x-a.pos.x,c=o.pos.z-a.pos.z,l=Math.hypot(s,c);if(l>2.4||a.crashed>0||o.crashed>0||Math.abs(a.pos.y-o.pos.y)>1.5)continue;let u=s/(l||1),d=c/(l||1);if(l<1){let e=(1-l)/2;a.pos.x-=u*e,a.pos.z-=d*e,o.pos.x+=u*e,o.pos.z+=d*e;let t=(o.vel.x-a.vel.x)*u+(o.vel.z-a.vel.z)*d;t<0&&(a.vel.x+=u*t*.5,a.vel.z+=d*t*.5,o.vel.x-=u*t*.5,o.vel.z-=d*t*.5)}for(let[a,o,s]of[[n,i,1],[i,n,-1]]){let n=e[a],i=e[o];!t[a].bump||n.bumpCool>0||n.bike.crashed>0||Math.abs(u*n.bike.fwd.x+d*n.bike.fwd.z)*l>1.6||(i.bike.vel.x+=u*s*4.5,i.bike.vel.z+=d*s*4.5,n.bike.vel.x-=u*s*1.2,n.bike.vel.z-=d*s*1.2,i.bike.yaw+=(Math.random()-.5)*.25,i.fight.guts-=.16,i.fight.flinch=.6,i.fight.flinchSide=u*s*i.bike.right.x+d*s*i.bike.right.z>=0?1:-1,n.bumpCool=.9,r(n,i))}}}function cS(e,t=1/60,n,r){let i=e.bike,a=e.anim,o=e.model.pose,s=e=>1-Math.exp(-t*e),c=i.speed,l=i.onGround?gn.clamp(i.vel.y,-12,12):a.vy,u=i.onGround?(l-a.vy)/Math.max(t,1/240):-12;a.vy=i.onGround?l:i.vel.y;let d=i.onGround?(Math.random()-.5)*(6+i.offRoad*60)*Math.min(1,c/14):0;for(let e=0;e<2;e++){let e=t/2;a.cv+=(gn.clamp(u*.35,-20,60)+d-a.comp*420-a.cv*24)*e,a.comp+=a.cv*e}a.comp=gn.clamp(a.comp,-.025,.13);let f=i.trick,p=f?f.t/f.dur:0,m=f?gn.smoothstep(p,0,.3)*(1-gn.smoothstep(p,.72,1)):0;a.trick=f?m:0,-i.yaw,a.crouch+=((i.onGround?Math.min(1,a.comp*9+i.offRoad*.35+(i.drift?.45:0)):.25)-a.crouch)*s(9),a.air+=(+!i.onGround-a.air)*s(8),a.tuck+=((e.tuck&&i.onGround&&!i.drift?1:0)-a.tuck)*s(5),a.lean+=(i.lean*(i.onGround?1.25:.6)+i.drift*.18-a.lean)*s(10),a.shift+=(gn.clamp(-i.lean*.9,-1,1)-a.shift)*s(7);let h=Math.atan2(i.vel.x*i.right.x+i.vel.z*i.right.z,Math.max(3,i.vel.x*i.fwd.x+i.vel.z*i.fwd.z));a.steer+=(gn.clamp(i.lean*.55/(1+c*.06)+h*.9,-.5,.5)-a.steer)*s(10);let g=i.pos.y,_=i.pitch;if(a.down+=(+!!i.onGround-a.down)*s(i.onGround?40:16),r&&a.down>.01&&(e.model.root.visible||e.model.solo)){let e=.62,t=e=>r(i.pos.x+i.fwd.x*e,i.pos.z+i.fwd.z*e,i.s),n=t(0),o=e=>gn.clamp(e,n-.55,n+.55),s=o(t(e)),c=o(t(-.62));g+=((s+c)/2-g)*a.down,_+=(-Math.atan2(s-c,2*e)-_)*a.down}o.yaw=i.yaw,o.lean=a.lean,o.pitch=_,o.spin=i.wheelSpin,o.pedal=i.pedalPhase,o.tuck=a.tuck,o.steer=a.steer,o.crouch=a.crouch,o.air=a.air,o.comp=Math.max(-.02,a.comp),o.shift=a.shift,o.look=-a.lean*.35,o.trickKind=f?s9[f.kind].id:0,o.trick=a.trick,o.roll=f?.kind===`table`?+m:0,o.flip=f?.kind===`flip`?-gn.smootherstep(p,0,1)*Math.PI*2:0;let v=e.fight,y=a9(v.swing),b=v.swing?.kind===`kick`,x=(e,t,n)=>e+(t-e)*s(n);o.side=v.swing?v.swing.side:o.side,o.punch=b?0:y.out,o.punchWind=b?0:y.wind,o.kick=b?Math.max(0,y.out+y.wind*.35):0,o.flinch=x(o.flinch,v.flinch,22),o.fallSide=v.fall>0?v.fallSide:v.flinchSide,o.fall=v.fall>0?gn.clamp(1-v.fall/v.fallDur,.001,1):0,o.fist=x(o.fist,+(v.shout>.5&&!v.swing&&v.fall<=0),12),o.shake=o.fist?Math.sin(performance.now()/45):0;let S=n?n.distanceTo(i.pos):0;e.model.root.position.set(i.pos.x,g,i.pos.z),S>14&&!e.model.root.visible||(e.model.setLod(!!e.model.solo||S<Y.riderNear*Y.ease,S>Y.riderParts,S<Y.riderShade*Y.ease,Y.wholeShade||!!e.model.solo),e.model.apply())}var lS=class{el;items=[];sel=0;title=``;sub=``;extra=``;shown=0;constructor(){this.el=document.createElement(`div`),this.el.className=`ov`,document.body.appendChild(this.el)}get open(){return this.el.style.display!==`none`}hide(){this.el.style.display=`none`}show(e,t,n,r=``){this.title=e,this.sub=t,this.items=n,this.extra=r,this.sel=0,this.shown++,this.el.style.display=``,this.render()}nav(e){if(this.open)for(let t of e){let e=this.items[this.sel],n=this.shown;t===`up`?this.sel=(this.sel+this.items.length-1)%this.items.length:t===`down`?this.sel=(this.sel+1)%this.items.length:t===`left`?e?.left?.():t===`right`?e?.right?.():t===`ok`&&(e?.ok??e?.right)?.(),this.shown===n&&this.render()}}setExtra(e){this.extra=e,this.render()}get screen(){return this.shown}render(){this.el.innerHTML=`
      <div class="ov-box">
        <div class="ov-title">${this.title}</div>
        <div class="ov-sub">${this.sub}</div>
        ${this.extra}
        <div class="ov-items">${this.items.map((e,t)=>`<div class="ov-item${t===this.sel?` sel`:``}" data-i="${t}">${e.label}${e.value?`<span class="ov-val">‹ ${e.value()} ›</span>`:``}</div>`).join(``)}</div>
        <div class="ov-help">↑ ↓ choose · ← → change · Enter / Ⓐ select</div>
      </div>`,this.el.querySelectorAll(`.ov-item`).forEach(e=>{e.onclick=()=>{this.sel=Number(e.dataset.i),this.nav([`ok`])}})}};function uS(e,t){let n=e.findIndex(e=>e.me);return`<table class="ov-table">${e.map((e,t)=>({r:e,i:t})).filter(({i:t})=>e.length<9||t<3||Math.abs(t-Math.max(5,Math.min(e.length-3,n)))<=2).map(({r:e,i:t})=>`<tr class="${e.me?`me`:``}"><td>${t+1}</td><td>${e.name}</td><td>${e.time===null?`${((e.dnfS??0)/1e3).toFixed(2)} km to go`:n7(e.time)}</td></tr>`).join(``)}</table>
  ${t?`<div class="ov-best">Personal best ${n7(t)}</div>`:``}`}function dS(e,t=0){let n=[[e.shirt,.85],[e.legs,.85],[e.skin,.52],[e.hair??1380364,.5],[2762276,.7],[1182987,e.hat===void 0?.35:.1],[e.hat??0xd8c69a,.9],[e.pack??3355443,.75]],r=e.print===void 0?null:new W(e.print);return l3(`${e.body}.${t}`,n,r?(e,t,n,i,a)=>{i===0&&Math.sin(e*46+Math.sin(t*31)*2)+Math.sin(t*43+n*29)>.75&&a.copy(r)}:void 0)}var fS={tourist:[{body:`p_hat`,shirt:0xe9e6df,legs:0xb49b70,skin:0xd9a583,hair:8017203,hat:0xd9c490},{body:`p_shorts`,shirt:4891592,legs:2901096,skin:0xdfb090,hair:0xb08d4a},{body:`p_skirt`,shirt:0xd9788a,legs:0xeae4d8,skin:0xd39c78,hair:4861724},{body:`p_long`,shirt:0xf0c23c,legs:3495998,skin:0xc98f69,hair:2102286},{body:`p_pack`,shirt:11944e3,legs:3818064,skin:0xe2b598,hair:0x9a5a2a,hat:2504783,pack:3113078},{body:`p_pack`,shirt:7241562,legs:9075292,skin:9067068,hair:1182728,hat:0xcfc3a4,pack:9060138},{body:`p_shorts`,shirt:2060171,legs:0xd8cdb8,skin:0xe0b092,hair:5913120,print:0xf2b441},{body:`p_skirt`,shirt:0xf1ede4,legs:3112838,skin:8014898,hair:1051400,print:0xe07a5f}],local:[{body:`p_trousers`,shirt:3112822,legs:2500138,skin:0xa06c47},{body:`p_trousers`,shirt:0xd98a4a,legs:3816e3,skin:9986621},{body:`p_skirt`,shirt:6966406,legs:2301994,skin:0xad7751},{body:`p_shorts`,shirt:0xdedbd2,legs:2895682,skin:9395514},{body:`p_hat`,shirt:8362610,legs:5522223,skin:0x9b6843,hat:0xcbb27a},{body:`p_long`,shirt:0xc9485b,legs:3293290,skin:0xb27c55},{body:`p_trousers`,shirt:0xe7e4da,legs:2042436,skin:0xa36f4a}],monk:[{body:`p_monk`,shirt:0xd9761c,legs:0xd9761c,skin:0x9c6843}]},pS={value:0},mS=u3({key:`person`,head:`attribute vec2 aWalk; attribute vec4 aBi; attribute vec4 aBw; uniform float uTime;
  vec3 rx(vec3 p, float a) { float c = cos(a), s = sin(a); return vec3(p.x, p.y * c - p.z * s, p.y * s + p.z * c); }
  vec3 joint(float b, vec3 p, float ph, float am, float w) {
    if (b < .5) return w > 0. ? p + vec3(0., 0., am > 1.6 ? (p.y - .9) * .16 : 0.) : p;
    bool leg = b < 4.5; float n = leg ? b - 1. : b - 5.; float sd = n < 1.5 ? 1. : -1.; bool low = mod(n, 2.) > .5;
    vec3 o1 = leg ? vec3(.088 * sd, .90, 0.) : vec3(.178 * sd, 1.375, -.01), o2 = leg ? vec3(.098 * sd, .49, .012) : vec3(.232 * sd, 1.105, -.025); float A, K, run = smoothstep(1.4, 2., am), a1 = min(am, 1.4);
    if (leg) { A = -(sin(ph) * sd * .46 * a1 + .06 * a1); K = a1 * (.10 + (.75 + .6 * run) * max(0., cos(ph) * sd)); } else { A = sin(ph) * sd * .42 * a1 + .05 * sin(uTime * .9 + aWalk.x) * (1. - min(1., am)); K = -(.16 + 1.25 * run + .16 * a1 * max(0., -sin(ph) * sd)); }
    if (low) p = rx(p - o2 * w, K) + o2 * w; p = rx(p - o1 * w, A) + o1 * w; return p; }
  vec3 body(vec3 p, float w) { float am = aWalk.y, ph = uTime * (4.6 + 2.4 * min(am, 2.4)) + aWalk.x; vec3 r = vec3(0.); for (int i = 0; i < 4; i++) { float k = aBw[i]; if (k > .004) r += k * joint(aBi[i], p, ph, am, w); } return r + w * vec3(sin(uTime * .7 + aWalk.x) * .006, abs(cos(ph)) * .032 * min(am, 1.6) - .02 * min(am, 1.), 0.); }`,uniforms:{uTime:pS},normal:`objectNormal = normalize(body(objectNormal, 0.));`,vertex:`transformed = body(transformed, 1.);`,grime:.12}),hS=function(e){return()=>{e|=0,e=e+0x6d2b79f5|0;let t=Math.imul(e^e>>>15,1|e);return(((t=t+Math.imul(t^t>>>7,61|t)^t)^t>>>14)>>>0)/4294967296}}(20261219),gS=e=>e[Math.floor(hS()*e.length)],_S=class{group=new pi;people=[];meshes=[];walk=[];used=[];height;blocked;m=new U;q=new _n;p=new H;one=new H(1,1,1);up=new H(0,1,0);constructor(e){this.height=e.height;let{route:t}=e,n=t.width/2,r=e.buildings.filter(e=>Math.abs(e.lateral)<60);this.blocked=(e,t)=>r.some(n=>Math.abs(n.poly[0][0]-e)<60&&Math.abs(n.poly[0][1]-t)<60&&vS(n.poly,e,t));let i=[...fS.tourist,...fS.local,...fS.monk],a=[],o=(e,n,r)=>t.pointAt(e).addScaledVector(t.rightAt(e),n*r),s=(e,r,i=1.1+hS()*.5)=>{r.some(e=>this.blocked(e.x,e.z)&&!e.hide)||r.some(e=>t.project(new H(e.x,0,e.z)).dist<n+.7)||a.push({outfit:gS(fS[e]),path:r,speed:i})},c=t=>hS()<t*e.density;for(let t of r){if(!t.shop||t.s<e.townFrom||Math.abs(t.lateral)>45)continue;let r=Math.sign(t.lateral)||1;for(let e=0;e<3;e++){if(!c(e===0?.9:e===1?.6:.4))continue;let i=o(t.s+(hS()-.5)*10,r,n+1.6+hS()*1.5);for(let e=0;e<3&&this.blocked(i.x,i.z);e++)i=o(t.s+(hS()-.5)*10,r,n+.9+hS()*.6);let a=yS(t.poly,i.x,i.z),l=a[0]-i.x,u=a[1]-i.z,d=Math.hypot(l,u);if(d<1.5||d>40)continue;let f=a[0]+l/d*1,p=a[1]+u/d*1,m={x:a[0]-l/d*(.6+hS()*.8),z:a[1]-u/d*(.6+hS()*.8)};e===2?s(`local`,[{...m,wait:1e9,face:Math.atan2(-l,-u)+(hS()-.5)}]):s(hS()<.55?`local`:`tourist`,[{x:i.x,z:i.z,wait:1+hS()*4},{...m,wait:.3+hS()*2},{x:f,z:p,wait:4+hS()*10,hide:!0},{...m,wait:.5+hS()*2}])}}for(let r=e.townFrom;r<t.length-10;r+=8)for(let e of[-1,1]){if(!c(.7))continue;let i=n+1.4+hS()*2.2,a=12+hS()*25,l=o(r,e,i),u=o(Math.min(t.length,r+a),e,i+(hS()-.5));s(hS()<.6?`local`:`tourist`,[{x:l.x,z:l.z,wait:1+hS()*3},{x:u.x,z:u.z,wait:1+hS()*3}])}for(let e=60;e<t.length-20;e+=35+hS()*45){if(!c(1))continue;let r=hS()<.5?-1:1,i=n+.9+hS()*1.2,s=hS()<.22,l=120+hS()*260,u=hS()<.5,d=[];for(let n=0;n<=l;n+=8){let a=o(Math.min(t.length-2,u?e+l-n:e+n),r,i+Math.sin(n/23)*.25);d.push({x:a.x,z:a.z,wait:0})}d[d.length-1].wait=2+hS()*6;let f=d.slice(1,-1).reverse().map(e=>({...e})),p=[...d,...f];p[0].wait=2+hS()*6,p.filter(e=>this.blocked(e.x,e.z)).length>2||a.push({outfit:gS(fS[s||hS()<.6?`tourist`:`local`]),path:p.filter(e=>!this.blocked(e.x,e.z)),speed:s?2.6+hS()*.9:1+hS()*.5})}let l=(e,t,n,r,i,a)=>{for(let o=0;o<r;o++){if(!c(1))continue;let r=()=>{let r=hS()*Math.PI*2,i=t+hS()*(n-t);return{x:e.x+Math.sin(r)*i,z:e.z+Math.cos(r)*i}},o=gS(i);if(hS()<.5){let t=r(),n=a??e;s(o,[{...t,wait:1e9,face:Math.atan2(n.x-t.x,n.z-t.z)+(hS()-.5)*.6}])}else s(o,[0,1,2].map(()=>({...r(),wait:2+hS()*6})),.8+hS()*.4)}};for(let n of e.landmarks)n.kind===`elephant`?l(n.pos,6,13,12,[`tourist`,`tourist`,`tourist`,`local`],n.pos):n.kind===`big_buddha`?l(n.pos,24,34,26,[`tourist`,`tourist`,`local`,`monk`],n.pos):n.kind===`start`?l(n.pos.clone().addScaledVector(t.rightAt(0),-14),3,16,14,[`tourist`,`tourist`,`local`,`monk`]):n.kind===`cafe`||n.kind===`rabbit_cafe`?l(n.pos,2,6,6,[`tourist`,`local`]):n.kind===`tiger`||n.kind===`atv`?l(n.pos,4,9,6,[`tourist`,`local`]):(n.kind===`seven_eleven`||n.kind===`big_c`)&&l(n.pos,3,9,7,[`local`,`tourist`]);for(let t of e.places)l(t.pos,1.5,4.5,t.cat===`viewpoint`?5:3,t.cat===`viewpoint`||t.cat===`tours`?[`tourist`]:[`local`,`tourist`]);let u=new Map;a.forEach((e,t)=>{let n=u.get(e.outfit)??[];n.push(t),u.set(e.outfit,n)});for(let e of i){let t=u.get(e);if(!t)continue;let n=this.meshes.length;for(let n of[0,1]){let r=n?t.length:Math.min(t.length,14),i=dS(e,n),a=new uc(new Float32Array(r*2),2);i.setAttribute(`aWalk`,a);let o=new vc(i,mS,r);o.castShadow=o.receiveShadow=!0,o.frustumCulled=!1,o.count=0;let s=0,c=this.meshes.length;o.onBeforeShadow=()=>{s=o.count,o.count=this.shade[c]??0},o.onAfterShadow=()=>{o.count=s},this.meshes.push(o),this.walk.push(a),this.used.push(0),this.group.add(o)}t.forEach((e,t)=>{let r=a[e],i=r.path[0];this.people.push({mesh:n,slot:t,x:i.x,z:i.z,yaw:i.face??hS()*6.28,speed:r.speed,path:r.path,i:0,wait:hS()*3,phase:hS()*6.28,hidden:!1,dodge:0})})}}shade=[];get count(){return this.people.length}late=[];update(e,t,n,r){pS.value+=e,this.used.fill(0),this.late.length=0;let i=Y.people*Y.ease,a=Y.shadowR;for(let o of this.people){if(Math.abs(o.x-t.x)>i||Math.abs(o.z-t.z)>i)continue;let s=0;for(let e of n){let t=o.x-e.pos.x,n=o.z-e.pos.z,r=Math.hypot(t,n);r<1.4&&!o.hidden&&Math.abs(this.height(o.x,o.z)-e.pos.y)<2&&(o.x=e.pos.x+t/(r||1)*1.4,o.z=e.pos.z+n/(r||1)*1.4,o.dodge=.6)}if(o.dodge>0)o.dodge-=e;else if(o.wait>0)o.wait-=e,o.wait<=0&&(o.i=(o.i+1)%o.path.length,o.hidden&&=!1);else{let t=o.path[o.i],n=t.x-o.x,r=t.z-o.z,i=Math.hypot(n,r);if(i<.15||o.path.length===1)o.wait=t.wait,o.hidden=!!t.hide,t.face!==void 0&&(o.yaw=t.face);else{let t=Math.min(i,o.speed*e);o.x+=n/i*t,o.z+=r/i*t;let a=Math.atan2(n,r);o.yaw+=Math.atan2(Math.sin(a-o.yaw),Math.cos(a-o.yaw))*Math.min(1,e*8),s=o.speed/1.3}}if(o.hidden)continue;let c=o.x-t.x,l=o.z-t.z;r&&c*r.x+l*r.z<-14||(Math.abs(c)<a&&Math.abs(l)<a?this.place(o,s,t):this.late.push([o,s]))}this.used.forEach((e,t)=>{this.shade[t]=e});for(let[e,n]of this.late)this.place(e,n,t);this.meshes.forEach((e,t)=>{e.count=this.used[t],e.visible=e.count>0,e.count&&(e.instanceMatrix.needsUpdate=!0,this.walk[t].needsUpdate=!0)})}place(e,t,n){let r=Math.hypot(e.x-n.x,e.z-n.z),i=e.mesh+(r<26*Y.props*Y.ease?0:1);i===e.mesh&&this.used[i]>=this.meshes[i].instanceMatrix.count&&i++;let a=this.used[i]++,o=.94+e.phase/6.28*.12;this.p.set(e.x,this.height(e.x,e.z),e.z),this.one.set(o,o,o),this.m.compose(this.p,this.q.setFromAxisAngle(this.up,e.yaw),this.one),this.meshes[i].setMatrixAt(a,this.m),this.walk[i].setXY(a,e.phase,t)}};function vS(e,t,n){let r=!1;for(let i=0,a=e.length-1;i<e.length;a=i++){let[o,s]=e[i],[c,l]=e[a];s>n!=l>n&&t<(c-o)*(n-s)/(l-s)+o&&(r=!r)}return r}function yS(e,t,n){let r=e[0],i=1/0;for(let a=0,o=e.length-1;a<e.length;o=a++){let[s,c]=e[o],[l,u]=e[a],d=l-s,f=u-c,p=Math.max(0,Math.min(1,((t-s)*d+(n-c)*f)/(d*d+f*f||1))),m=s+d*p,h=c+f*p,g=(m-t)**2+(h-n)**2;g<i&&(i=g,r=[m,h])}return r}var bS={car:[2.15,.88],pickup:[2.55,.92],tuk:[1.9,.8],scooter:[.85,.35],cyclist:[.75,.35]},xS=class{route;roadY;group=new pi;list=[];geos;spawnT=0;downT=4;cycleT=8;onHorn;onNear;side=new WeakMap;impacts=0;constructor(e,t=t=>e.pointAt(t).y){this.route=e,this.roadY=t;let n=new Map,r=0,i=e=>{let t=r++;return[0,1].map(r=>()=>n.get(`${t}.${r}`)??(n.set(`${t}.${r}`,e(r)),n.get(`${t}.${r}`)))};this.geos={car:[0xf2f2f2,1842204,0xb3202a,9080726].map(e=>i(t=>_8(e,t))).concat([0xf2f2f2,0xd8b23a,2051724].map(e=>i(t=>v8(e,t))),[0xf5f5f5,0xb8bcc2].map(e=>i(t=>b8(e,t)))),pickup:[0xf5f5f5,7172728,1911885,0x9e2a2b].map(e=>i(t=>y8(e,t))),tuk:[[0xd32f2f,0xffd400],[2001125,0xffffff],[0x9ccc2c,1118481],[0xffc107,0xd32f2f]].map(([e,t])=>i(n=>x8(e,t,n))),scooter:[[0xd32f2f,2792847,0xffffff],[1118481,0xf4a261,null],[0xffffff,6013163,0xd32f2f],[2001125,0xeeeeee,1118481],[0xff8fab,6966419,0xffffff]].map(([e,t,n])=>i(r=>w8(e,t,n,void 0,r)))}}reset(){for(let e of this.list)this.group.remove(e.obj);this.list.length=0,this.spawnT=0,this.downT=4,this.cycleT=8}spawn(e,t,n,r,i){let a,o;if(e===`cyclist`){let e=[0xffffff,0xffd23f,2792847,0xd64545];(o=C9({jersey:e[Math.floor(Math.random()*e.length)],pants:2236962,helmet:0xeeeeee,frame:3828362,accent:0xf2f2f2,number:1+Math.floor(Math.random()*98)})).setLod(!1),a=o.root}else{let t=this.geos[e],n=t[Math.floor(Math.random()*t.length)],r=new ns;n.forEach((e,t)=>{let n=new K(e(),h8);n.castShadow=n.receiveShadow=!0,r.addLevel(n,t*38)}),a=r}let[s,c]=bS[e],l={kind:e,obj:a,rider:o,s:t,lat:r,lane:r,dir:n,v:i,cruise:i,hl:s,hw:c,horn:0,spin:0,heading:new H};this.list.push(l),this.group.add(a),this.pose(l)}update(e,t,n,r){let i=this.route,a=t>4100;this.spawnT-=e;let o=this.list.filter(e=>e.dir<0&&e.kind!==`cyclist`);if(this.spawnT<=0&&o.length<(a?6:3)){let e=t+280+Math.random()*160;if(e>160&&e<i.length-8&&!this.list.some(t=>Math.abs(t.s-e)<30)){let t=Math.random(),n=t<.32?`car`:t<.5?`pickup`:t<.7?`tuk`:`scooter`;this.spawn(n,e,-1,n===`scooter`?2.9:2.25,n===`scooter`?7.5+Math.random()*2.5:8+Math.random()*3.5)}this.spawnT=(a?2:4)+Math.random()*(a?3:6)}if(this.downT-=e,this.downT<=0&&!this.list.some(e=>e.dir>0)){let e=t+160+Math.random()*90;e>160&&e<i.length-150&&this.spawn(`scooter`,e,1,-2.7,6+Math.random()*2),this.downT=12+Math.random()*15}if(this.cycleT-=e,this.cycleT<=0&&!a&&!this.list.some(e=>e.kind===`cyclist`)){let e=t+220+Math.random()*120;e>160&&e<4200&&this.spawn(`cyclist`,e,-1,3.1,2.2+Math.random()),this.cycleT=18+Math.random()*20}for(let a=this.list.length-1;a>=0;a--){let o=this.list[a],s=Math.min(o.cruise,Math.sqrt(7/Math.max(.001,Math.abs(s7(i,o.s+o.dir*10))))),c=!1;for(let e of n){let t=(e.s-o.s)*o.dir;if(t<=0||t>=45)continue;let n=i.project(e.pos,e.s).lateral;Math.abs(n-o.lat)<o.hw+1.6&&(c=!0),t<22&&Math.abs(n-o.lat)<o.hw+1&&(s=Math.min(s,Math.max(0,(t-6)*.5)),e===r&&o.horn<=0&&o.kind!==`cyclist`&&t<18&&(o.horn=5,this.onHorn?.(o)))}for(let e of this.list){if(e===o||e.dir!==o.dir||Math.abs(e.lat-o.lat)>1.5)continue;let t=(e.s-o.s)*o.dir;t>0&&t<14&&(s=Math.min(s,e.v*.9))}let l=Math.sign(o.lane)*(i.width/2-o.hw-.15);if(o.lat+=gn.clamp((c?l:o.lane)-o.lat,-1.6*e,1.6*e),o.horn-=e,o.v+=gn.clamp(s-o.v,-6*e,2.5*e),o.s+=o.dir*o.v*e,o.spin+=o.v*e/.36,t-o.s>90||o.s<120||o.s>i.length-4||o.s-t>600){o.rider?.dispose(),this.group.remove(o.obj),this.list.splice(a,1);continue}this.pose(o);let u=o.obj.position,d=r.pos.x-u.x,f=r.pos.z-u.z,p=d*o.heading.x+f*o.heading.z,m=this.side.get(o);if(m!==void 0&&Math.sign(m)!==Math.sign(p)&&Math.abs(p)<6){let e=Math.abs(d*o.heading.z-f*o.heading.x)-o.hw-.35,t=Math.hypot(r.vel.x-o.heading.x*o.v,r.vel.z-o.heading.z*o.v);e>0&&e<1.25&&t>9&&r.crashed<=0&&this.onNear?.(o,e)}this.side.set(o,p)}}pose(e){let t=this.route,n=t.tangentAt(e.s),r=t.pointAt(e.s).addScaledVector(t.rightAt(e.s),e.lat);r.y=this.roadY(e.s,e.lat),e.heading.set(n.x*e.dir,0,n.z*e.dir).normalize();let i=Math.atan2(e.heading.x,e.heading.z),a=-Math.asin(gn.clamp(n.y*e.dir,-1,1));e.rider?(w9(e.rider,i,0,a,e.spin,e.spin*.5,!1),e.rider.root.position.copy(r)):(e.obj.position.copy(r),e.obj.rotation.set(a,i,0,`YXZ`))}resolve(e,t=.45){let n=0;for(let r of this.list){let i=r.obj.position,a=e.pos.x-i.x,o=e.pos.z-i.z;if(a*a+o*o>30||Math.abs(e.pos.y-i.y)>2.2)continue;let s=r.heading.x,c=r.heading.z,l=a*s+o*c,u=a*c-o*s,d=r.hl+t,f=r.hw+t,p,m,h;if(Math.abs(l)>=d||Math.abs(u)>=f)continue;if(d-Math.abs(l)<f-Math.abs(u)){let e=Math.sign(l)||1;p=s*e,m=c*e,h=d-Math.abs(l)}else{let e=Math.sign(u)||1;p=c*e,m=-s*e,h=f-Math.abs(u)}e.pos.x+=p*h,e.pos.z+=m*h;let g=e.vel.x-s*r.v,_=e.vel.z-c*r.v,v=g*p+_*m;v<0&&(e.vel.x-=p*v*1.3,e.vel.z-=m*v*1.3,n=Math.max(n,-v),-v>3&&this.impacts++),r.kind!==`cyclist`&&r.kind!==`scooter`&&(r.v=Math.min(r.v,1))}return n}avoid(e,t){let n=null,r=0;for(let i of this.list){let a=i.s-e.s,o=e.speed-i.dir*i.v;if(a<-3||a>18+Math.max(0,o)*2.4)continue;n??=this.route.project(e.pos,e.s).lateral;let s=i.hw+1.4;if(Math.abs(i.lat-t)<s||Math.abs(i.lat-n)<s){let e=i.lat-Math.sign(i.lat||1)*(s+.1)-t;Math.abs(e)>Math.abs(r)&&(r=e)}}return r}},SS=()=>{let e=u3({key:`nut`,grime:.1});return e.emissive.set(2373642),e},CS=()=>l3(`coconut.0`,[[6265388,.42],[0xf3ecd2,.6],[0xf0467f,.35]],(e,t,n,r,i)=>{r===0&&i.multiplyScalar(.75+.45*Math.min(1,t+.6))}),wS=class{mesh;total;pts=[];got=[];m=new U;q=new _n;sc=new H;up=new H(0,1,0);pos=new H;t=0;collected=0;constructor(e,t,n){let r=1219,i=()=>(r=r*16807%0x7fffffff)/0x7fffffff,a=(t,r)=>e.pointAt(t).addScaledVector(e.rightAt(t),r).setY(n(t)+1),o=e.width/2-.9;for(let n=120;n<e.length-40;){if(t.some(e=>n>e.a-10&&n<e.b+10)){n+=20;continue}let e=5+Math.floor(i()*4),r=4.5,s=Math.floor(i()*4),c=(i()*2-1)*o,l=(i()*2-1)*o;for(let t=0;t<e;t++){let i=t/(e-1),u=s===0?c:s===1?Math.sin(i*Math.PI*2)*o*.8:s===2?c+(l-c)*i:c*Math.cos(i*Math.PI);this.pts.push(a(n+t*r,gn.clamp(u,-o,o)))}n+=e*r+70+i()*70}for(let e of t)for(let t=6;t<e.route.length-4;t+=5){let n=e.route.pointAt(t);n.y+=1,this.pts.push(n)}this.total=this.pts.length,this.mesh=new vc(CS(),SS(),this.total),this.mesh.castShadow=!0,this.mesh.frustumCulled=!1,this.reset()}reset(){this.got=this.pts.map(()=>!1),this.collected=0,this.mesh.count=0}write(e){let t=this.pts[e];if(this.got[e])return;let n=this.t*2.2+e*.7,r=Math.sin(this.t*3+e)*.08;this.m.compose(this.pos.set(t.x,t.y+r,t.z),this.q.setFromAxisAngle(this.up,n),this.sc.setScalar(1)),this.mesh.setMatrixAt(this.mesh.count++,this.m)}update(e,t){this.t+=e;let n=0,r=t?.pos;this.mesh.count=0;for(let e=0;e<this.pts.length;e++){let t=this.pts[e];if(!(r&&(Math.abs(t.x-r.x)>160||Math.abs(t.z-r.z)>160))){if(r&&!this.got[e]){let i=t.x-r.x,a=t.z-r.z,o=t.y-(r.y+.9);i*i+a*a<1.6*1.6&&Math.abs(o)<1.6&&(this.got[e]=!0,this.collected++,n++)}this.write(e)}}return this.mesh.instanceMatrix.needsUpdate=!0,n}},TS=420,ES=260,eC=class{height;group=new pi;ps=[];geo;A=new Float32Array(TS*4);B=new Float32Array(TS*4);C=new Float32Array(TS*2);skidPos=new Float32Array(ES*6*3);skidA=new Float32Array(ES*6);skidGeo=new bo;skidI=0;last=[null,null];emit=0;constructor(e,t){this.height=e;let n=this.geo=new Sm,r=new sf(1,1);n.index=r.index,n.setAttribute(`position`,r.attributes.position),n.setAttribute(`uv`,r.attributes.uv);for(let[e,t,r]of[[`aP`,this.A,4],[`aC`,this.B,4],[`aR`,this.C,2]]){let i=new uc(t,r);i.setUsage(vt),n.setAttribute(e,i)}let i=new K(n,new Sf({transparent:!0,depthWrite:!1,uniforms:{tone:{value:new W(x2.sunColour).multiplyScalar(x2.sunPower*.16).add(new W(.35,.38,.42))}},vertexShader:`attribute vec4 aP, aC; attribute vec2 aR; varying vec4 vC; varying vec2 vU; varying float vH;
      void main(){ vC = aC; vU = uv; vH = aR.y; float c = cos(aR.x), s = sin(aR.x); vec2 p = mat2(c, s, -s, c) * position.xy * aP.w; vec4 v = viewMatrix * vec4(aP.xyz, 1.); v.xy += p; gl_Position = projectionMatrix * v; }`,fragmentShader:`uniform vec3 tone; varying vec4 vC; varying vec2 vU; varying float vH; float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); } float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h(i), h(i + vec2(1., 0.)), f.x), mix(h(i + vec2(0., 1.)), h(i + 1.), f.x), f.y); }
      void main(){ vec2 q = vU * 2. - 1.; float r = dot(q, q); float a = vH > .5 ? step(r, .7 + .3 * h(floor(vU * 3.) + vC.rg)) : smoothstep(1., .1, r + (n(vU * 5. + vC.rg * 40.) - .5) * .9) * (.55 + .45 * n(vU * 9.)); if (a < .02) discard; vec3 c = vC.rgb * (vH > 1.5 ? vec3(1.) : tone * (.8 + .35 * (1. - vU.y * .3))); gl_FragColor = vec4(c, a * vC.a); }`}));i.frustumCulled=!1,i.renderOrder=5,this.group.add(i),this.skidGeo.setAttribute(`position`,new ao(this.skidPos,3)),this.skidGeo.setAttribute(`aA`,new ao(this.skidA,1));let a=new K(this.skidGeo,new Sf({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4,vertexShader:`attribute float aA; varying float a; void main(){ a = aA; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,fragmentShader:`varying float a; void main(){ gl_FragColor = vec4(.012, .011, .010, a); }`}));a.frustumCulled=!1,a.renderOrder=2,this.group.add(a),t&&this.group.add(this.drifting())}drifting(){let e=new Sm,t=new sf(.11,.055);e.index=t.index,e.setAttribute(`position`,t.attributes.position);let n=new Float32Array(680);for(let e=0;e<680;e++)n[e]=Math.random();e.setAttribute(`aS`,new uc(n,4)),e.instanceCount=170;let r=new K(e,new Sf({side:2,transparent:!0,uniforms:{t:S2,tone:{value:new W(x2.sunColour).multiplyScalar(x2.sunPower*.2)}},vertexShader:`attribute vec4 aS; uniform float t; varying vec3 vC; varying float vF;
      void main(){ vec3 box = vec3(34., 14., 34.); vec3 p = aS.xyz * box; p.y -= t * (.5 + aS.w * .6); p.x += sin(t * .8 + aS.w * 40.) * 1.1 + t * .5; p.z += cos(t * .6 + aS.w * 30.) * .9; vec3 o = cameraPosition - box * vec3(.5, .35, .5); p = o + mod(p - o, box);
      float A = t * (2. + aS.w * 4.) + aS.x * 30., B = t * 1.7 + aS.y * 30.; bool mote = aS.w > .55; vec3 v = position * (mote ? .13 : 1.); v = vec3(v.x * cos(A) - v.y * sin(A) * .3, v.x * sin(A) * .7 + v.y * cos(B), v.y * sin(B) + v.x * sin(A)); vC = mote ? vec3(1.4, 1.2, .8) : mix(vec3(.30, .27, .05), vec3(.36, .16, .04), aS.x); vec4 e = viewMatrix * vec4(p + v, 1.); vF = smoothstep(17., 9., -e.z) * smoothstep(.5, 2.5, -e.z) * (mote ? .6 : 1.); gl_Position = projectionMatrix * e; }`,fragmentShader:`uniform vec3 tone; varying vec3 vC; varying float vF; void main(){ gl_FragColor = vec4(vC * tone, vF); }`}));return r.frustumCulled=!1,r}add(e){this.ps.length>=TS&&this.ps.shift();let t={vx:0,vy:0,vz:0,s:.3,gs:1,life:0,max:.8,a:.4,r:.5,g:.4,b:.3,rot:Math.random()*6.3,vr:(Math.random()-.5)*2,grav:0,hard:0,...e};t.max=e.max??.8,this.ps.push(t)}burst(e,t,n,r=1){for(let i=0;i<t;i++){let t=Math.random()*6.28,i=(.8+Math.random()*2)*r;this.add({x:e.x,y:e.y+.12,z:e.z,vx:Math.cos(t)*i,vy:.3+Math.random()*.8*r,vz:Math.sin(t)*i,s:.35,gs:1.7,max:.7+Math.random()*.5,a:.3,...n?{r:.36,g:.2,b:.1}:{r:.42,g:.4,b:.37}})}}chips(e,t,n,r){for(let i=0;i<n;i++)this.add({x:e.x+(Math.random()-.5)*.3,y:e.y+.1,z:e.z+(Math.random()-.5)*.3,vx:t.x*.5+(Math.random()-.5)*4,vy:1.5+Math.random()*3,vz:t.z*.5+(Math.random()-.5)*4,s:.04+Math.random()*.05,gs:0,max:.7,a:1,grav:9.8,hard:1,r:r[0],g:r[1],b:r[2],vr:14})}sparkle(e,t,n=12){for(let r=0;r<n;r++){let n=Math.random()*6.28,r=Math.random()*2-1,i=2+Math.random()*2.5;this.add({x:e.x,y:e.y,z:e.z,vx:Math.cos(n)*i,vy:r*i+1.5,vz:Math.sin(n)*i,s:.03+Math.random()*.03,gs:-.03,max:.45,a:1,grav:5,hard:2,r:t[0],g:t[1],b:t[2]})}}ride(e,t,n){if(!n)return;let r=e.speed,i=e.pos.x-e.fwd.x*.6,a=e.pos.z-e.fwd.z*.6,o=e.pos.y;e.onGround&&e.offRoad>.12&&r>4&&Math.random()<t*50&&(this.add({x:i,y:o+.15,z:a,vx:e.vel.x*.25+(Math.random()-.5),vy:.7,vz:e.vel.z*.25+(Math.random()-.5),s:.35,gs:1.8,max:1,a:.16,r:.36,g:.24,b:.16}),Math.random()<.4&&this.chips(new H(i,o,a),e.vel,1,[.12,.06,.03])),e.onGround&&e.drift&&Math.random()<t*70&&this.add({x:i,y:o+.12,z:a,vx:e.vel.x*.2+(Math.random()-.5),vy:.6,vz:e.vel.z*.2+(Math.random()-.5),s:.3,gs:2.2,max:.9,a:.26,r:.55,g:.54,b:.52}),e.boosting>.3&&Math.random()<t*60&&this.add({x:i+(Math.random()-.5)*.3,y:o+.35+Math.random()*.5,z:a+(Math.random()-.5)*.3,vx:e.vel.x*.55,vy:.2,vz:e.vel.z*.55,s:.09,gs:-.12,max:.35,a:.9,r:3.2,g:1.3,b:.25,hard:2})}skid(e){[.62,-.62].forEach((t,n)=>{if(!(e.onGround&&e.drift&&e.offRoad<.2)){this.last[n]=null;return}let r=new H(e.pos.x+e.fwd.x*t,0,e.pos.z+e.fwd.z*t);r.y=this.height(r.x,r.z)+.035;let i=this.last[n];if(!i){this.last[n]=r;return}let a=r.clone().sub(i);if(a.length()<.35)return;let o=-a.z/a.length()*.035,s=a.x/a.length()*.035,c=this.skidI++%ES,l=[i.x-o,i.y,i.z-s,i.x+o,i.y,i.z+s,r.x+o,r.y,r.z+s,i.x-o,i.y,i.z-s,r.x+o,r.y,r.z+s,r.x-o,r.y,r.z-s];this.skidPos.set(l,c*18),this.skidA.fill(.55,c*6,c*6+6),this.last[n]=r,this.skidGeo.attributes.position.needsUpdate=this.skidGeo.attributes.aA.needsUpdate=!0})}update(e){let t=0,n=Math.exp(-e*1.8);this.emit+=e,this.ps=this.ps.filter(t=>(t.life+=e,t.life>=t.max?!1:(t.vy-=t.grav*e,t.grav||(t.vx*=n,t.vz*=n),t.x+=t.vx*e,t.y+=t.vy*e,t.z+=t.vz*e,t.s=Math.max(.005,t.s+t.gs*e),t.rot+=t.vr*e,!0)));for(let e of this.ps){let n=e.life/e.max;this.A.set([e.x,e.y,e.z,e.s],t*4),this.B.set([e.r,e.g,e.b,e.a*(e.hard?1-n*n:(1-n)*Math.min(1,n*8))],t*4),this.C.set([e.rot,e.hard],t*2),t++}this.geo.instanceCount=t;for(let e of[`aP`,`aC`,`aR`])this.geo.attributes[e].needsUpdate=!0}},tC=class{score=0;mult=1;best=0;left=0;run=0;list=[];onAdd;onBank;reset(){this.score=0,this.mult=1,this.left=0,this.run=0}add(e,t){this.left>0&&(this.mult=Math.min(8,this.mult+1));let n=Math.round(t*this.mult/10)*10;this.score+=n,this.run+=n,this.left=4.5,this.onAdd?.(e,n,this.mult)}update(e){this.left<=0||(this.left-=e,this.left<=0&&(this.run>800&&this.onBank?.(this.run),this.mult=1,this.run=0))}drop(){this.left=0,this.mult=1,this.run=0}get heat(){return Math.max(0,this.left/4.5)}},nC={url:`https://qnuhbyeaptvkfywvfyww.supabase.co`,key:`sb_publishable_iLQaMuLin83TRF0iWHyCBA_U2GzfGfj`},rC=()=>!!nC.url&&!!nC.key;function iC(){let e=localStorage.getItem(`bbd-client`);return e||(e=crypto.randomUUID?.()??`xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx`.replace(/[xy]/g,e=>{let t=Math.random()*16|0;return(e===`x`?t:t&3|8).toString(16)}),localStorage.setItem(`bbd-client`,e)),e}var aC=()=>localStorage.getItem(`bbd-name`)??``,oC=e=>localStorage.setItem(`bbd-name`,e),sC=e=>e.replace(/\s+/g,` `).trim(),cC=e=>/^[A-Za-z0-9฀-๿ _.-]{2,14}$/.test(sC(e));async function lC(e,t){let n={"Content-Type":`application/json`,apikey:nC.key};nC.key.startsWith(`eyJ`)&&(n.Authorization=`Bearer ${nC.key}`);let r=new AbortController,i=setTimeout(()=>r.abort(),8e3);try{let i=await fetch(`${nC.url}/rest/v1/rpc/${e}`,{method:`POST`,headers:n,body:JSON.stringify(t),signal:r.signal});if(!i.ok)throw Error(`leaderboard ${i.status}`);return await i.json()}finally{clearTimeout(i)}}function uC(e,t=10){return lC(`get_leaderboard`,{p_mode:e,p_client:iC(),p_limit:t})}var dC=e=>e.replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e]),fC=new URLSearchParams(location.search),pC=document.getElementById(`game`),mC=(()=>{try{return new _y({canvas:pC,antialias:!1,powerPreference:`high-performance`})}catch(e){throw document.getElementById(`load-tip`).innerHTML=`Your browser could not start 3D graphics. Close other games or heavy apps, then refresh this page.<br>Still stuck? Turn on hardware acceleration in your browser settings.`,e}})(),hC=function(e){try{let t=e.getExtension(`WEBGL_debug_renderer_info`);return String(e.getParameter(t?t.UNMASKED_RENDERER_WEBGL:e.RENDERER))}catch{return``}}(mC.getContext());mC.toneMapping=0,mC.shadowMap.enabled=!0,mC.shadowMap.type=1,mC.info.autoReset=!1;var Z={quality:(()=>{let e=fC.get(`q`);if(e&&e in Ty)return e;let t=JSON.parse(sessionStorage.getItem(`bbd-trial`)??`null`);if(t&&Ey(b2).includes(t.now))return t.now;let n=localStorage.getItem(`bbd-detail`);return n&&Ey(b2).includes(n)?n:localStorage.getItem(`bbd-quality`)===`low`?`low`:i2(b2,hC)})(),rivals:localStorage.getItem(`bbd-rivals`)!==`0`,time:(fC.get(`time`)??localStorage.getItem(`bbd-time`))||`golden`,kit:Number(localStorage.getItem(`bbd-kit`)??0),track:Number(localStorage.getItem(`bbd-track`)??0),music:localStorage.getItem(`bbd-muted`)!==`1`,adult:localStorage.getItem(`bbd-banter`)===`adult`};Z.time in y2||(Z.time=`golden`);var gC=()=>{localStorage.setItem(`bbd-time`,Z.time),localStorage.setItem(`bbd-kit`,String(Z.kit)),fC.has(`q`)||localStorage.setItem(`bbd-detail`,Z.quality),localStorage.setItem(`bbd-rivals`,Z.rivals?`1`:`0`),localStorage.setItem(`bbd-banter`,Z.adult?`adult`:`cheeky`),localStorage.setItem(`bbd-track`,String(Z.track)),localStorage.setItem(`bbd-muted`,Z.music?`0`:`1`)};{let e=Z.quality;Object.assign(Y,Ty[e],{ease:1});for(let e of(new URLSearchParams(location.search).get(`set`)??``).split(`,`)){let[t,n]=e.split(`:`),r=Y;t in r&&n!==void 0&&Number.isFinite(+n)&&(r[t]=typeof r[t]==`boolean`?!!+n:+n)}}var _C=1,vC=()=>Math.min(Y.ratio,Math.max(devicePixelRatio,Y.over),Math.sqrt(Y.pixels*1e6/(innerWidth*innerHeight)));function yC(){let e=vC();mC.setPixelRatio(Math.max(Math.min(Y.ratioMin,e),e*_C))}var bC=!1;function xC(){bC=!0;try{mC.forceContextLoss()}catch{}setTimeout(()=>location.reload(),150)}pC.addEventListener(`webglcontextlost`,e=>{if(e.preventDefault(),bC)return;if(sessionStorage.getItem(`bbd-trial`)){SC.next(1/0);return}let t=sessionStorage.getItem(`bbd-lost`)===`1`;sessionStorage.setItem(`bbd-lost`,`1`),t?(document.getElementById(`load`).classList.remove(`done`),document.getElementById(`load-tip`).textContent=`This device ran out of graphics memory. Close some other tabs or apps, then reload.`):(localStorage.setItem(`bbd-detail`,Z.quality===`ultra`?`high`:Z.quality===`sharp`?`smooth`:`low`),(Z.quality===`ultra`||Z.quality===`sharp`)&&sessionStorage.removeItem(`bbd-lost`),setTimeout(()=>xC(),400))});var SC={begin(){sessionStorage.setItem(`bbd-trial`,JSON.stringify({now:Ey(b2)[+!!b2]})),xC()},next(e){let t=b2?[`sharp`,`smooth`,`low`]:[`ultra`,`high`,`smooth`,`low`],n=t.indexOf(Z.quality),r=n===t.length-1;return e<=21||r?(sessionStorage.removeItem(`bbd-trial`),localStorage.setItem(`bbd-detail`,Z.quality),sessionStorage.setItem(`bbd-tested`,`Tested: ${Ty[Z.quality].label} is the best fit for this device.`),setTimeout(xC,200),`again`):(sessionStorage.setItem(`bbd-trial`,JSON.stringify({now:t[Math.min(t.length-1,n+(e>60&&e<1e6?2:1))]})),setTimeout(()=>xC(),200),`again`)},async run(){let e=sessionStorage.getItem(`bbd-tested`);if(e)return sessionStorage.removeItem(`bbd-tested`),e;if(!sessionStorage.getItem(`bbd-trial`))return null;document.getElementById(`load-tip`).textContent=`Testing ${Ty[Z.quality].label} graphics`,mC.setSize(innerWidth,innerHeight,!1),lw.aspect=innerWidth/innerHeight,lw.fov=62,lw.updateProjectionMatrix(),yC();let t=mC.getContext(),n=new Uint8Array(4),r=[];for(let e of[1700,3100]){let i=cw.pointAt(e),a=cw.pointAt(e+30);hw.forEach((t,n)=>{aT(t,e+4+n*1.6,n%3-1),cS(t,1/60,void 0,aw.top),t.model.root.visible=!0}),lw.position.set(i.x,i.y+2.2,i.z),lw.lookAt(a.x,a.y+1,a.z),lw.updateMatrixWorld();for(let e=0;e<32;e++){await new Promise(e=>requestAnimationFrame(e));let a=performance.now();aw.update(1/60,lw,i),ow.render(sw,lw,e/60),t.readPixels(0,0,1,1,t.RGBA,t.UNSIGNED_BYTE,n),e>9&&r.push(performance.now()-a)}}r.sort((e,t)=>e-t);let i=r[Math.floor(r.length*.6)];return console.log(`graphics test ${Z.quality} ${i.toFixed(1)} ms`),this.next(i)}},CC=[{name:`Sunrise`,hair:!1,c:{jersey:0xf2b705,pants:1842982,helmet:0xf4f4f2,frame:1730262,accent:0xe8432e,number:22}},{name:`Lotus`,hair:!0,c:{jersey:0xe0558f,pants:2760752,helmet:0xfaf4ee,frame:2142880,accent:0xffc23d,number:9,hair:1314057}},{name:`Red Devil`,hair:!1,c:{jersey:0xc8181e,pants:1184276,helmet:1579034,frame:0xc8181e,accent:0xf5f2ea,number:7}},{name:`Andaman`,hair:!0,c:{jersey:0xf8f98,pants:1323580,helmet:0xf0ead8,frame:0xf0ead8,accent:0xff7a3d,number:12,hair:2758413}},{name:`Jungle`,hair:!1,c:{jersey:3107636,pants:3813926,helmet:0xd8cfae,frame:0xd8a11e,accent:0xd8a11e,number:31}},{name:`Midnight`,hair:!0,c:{jersey:2761552,pants:1052696,helmet:2761552,frame:9395199,accent:0xff4fa0,number:88,hair:5909524}}];Z.kit=Math.max(0,Math.min(CC.length-1,Math.round(Z.kit)||0));var wC=document.getElementById(`load`),TC=document.getElementById(`load-bar`),EC=[`Pumping up the tyres`,`Watering the jungle`,`Waking up the elephants`,`Opening the coconuts`,`Asking the soi dogs to move`];document.getElementById(`load-tip`).textContent=EC[Math.floor(Math.random()*EC.length)];var ew=e=>{TC.style.width=`${4+e*96}%`},tw=()=>new Promise(e=>setTimeout(e,20)),nw=Z.quality,rw=Z.time;x2=y2[Z.time],_h.fog_pars_vertex=`#ifdef USE_FOG
 varying vec3 vFogPos;
#endif`,_h.fog_vertex=`#ifdef USE_FOG
 vFogPos = (vec4(mvPosition.xyz, 0.) * viewMatrix).xyz;
#endif`,_h.fog_pars_fragment=`#ifdef USE_FOG
    uniform vec3 fogColor; varying vec3 vFogPos; uniform float fogNear; uniform float fogFar;
    vec3 airlight(vec3 c, vec3 rel) {
      float d = length(rel); vec3 fd = rel / max(d, 1e-3); float k = rel.y / 190.;
      float path = d * ${x2.haze.toFixed(6)} * exp(-cameraPosition.y / 190.) * (abs(k) < 1e-3 ? 1. : (1. - exp(-k)) / k) + max(0., d - 20.) * ${(x2.haze*.35).toFixed(6)};
      float s = max(dot(fd, ${C2(x2.sun.toArray())}), 0.);
      vec3 air = fogColor + ${C2(x2.glow)} * (pow(s, 10.) * .75 + s * s * .22);
      return mix(c, air, 1. - exp(-path));
    }
  #endif`,_h.fog_fragment=`#ifdef USE_FOG
 gl_FragColor.rgb = airlight(gl_FragColor.rgb, vFogPos);
#endif`;var[iw]=await Promise.all([async function(e=`./data/`){let t=async t=>(await fetch(e+t)).json(),n=async t=>(await fetch(e+t)).arrayBuffer(),r=await t(`terrain.json`),{min:i,scale:a}=r.height_encoding,[o,s,c,l]=await Promise.all([n(r.layers.near.file),n(r.layers.far.file),t(`route.json`),t(`world.json`)]),u=new vy(r.layers.near,yy(o,i,a)),d=new vy(r.layers.far,yy(s,i,a));if(u.h.length!==r.layers.near.nx*r.layers.near.nz)throw Error(`near heightmap size mismatch`);if(d.h.length!==r.layers.far.nx*r.layers.far.nz)throw Error(`far heightmap size mismatch`);return{meta:r,near:u,far:d,route:c,world:l}}(),async function(e,r=()=>{}){let i=new am,a=0,o=l2.length*2+6,c=e=>e.then(e=>(r(++a/o),e)),l=(e,n)=>c(i.loadAsync(`./art/${e}.webp`)).then(e=>(e.wrapS=e.wrapT=t,e.anisotropy=Y.aniso,n&&(e.colorSpace=ft),e)),u=(e,t)=>c(i.loadAsync(`./art/${e}.webp`)).then(e=>d2(e.image,t)),[d,f,p,m,h,g,_,v]=await Promise.all([Promise.all(l2.map(e=>l(e,!0))),Promise.all(l2.map(e=>l(`${e}-n`,!1))),u(`ground`,!0),u(`ground-n`,!1),l(`foliage`,!0),l(`foliage-n`,!1),l(`sky-${e}`,!1),c(new c2().loadAsync(`./art/env-${e}.hdr`))]);for(let e of[h,g])e.wrapS=e.wrapT=n,e.anisotropy=Math.max(4,Y.aniso/2);_.wrapT=n,_.generateMipmaps=!1,_.minFilter=s,v.mapping=303;let y=e=>Object.fromEntries(l2.map((t,n)=>[t,e[n]]));return u2={map:y(d),nor:y(f),ground:p,groundN:m,leaves:h,leavesN:g,sky:_,env:v}}(Z.time,e=>ew(e*.7)),async function(e=`./art/`){let[t,n]=await Promise.all([fetch(`${e}models.json`).then(e=>e.json()),fetch(`${e}models.bin`).then(e=>e.arrayBuffer())]);r3=t,i3=n}()]);ew(.78),await tw();var aw=function(e,t){let n=new Si;T2(n,t);let{sun:r}=E2(n);E8(e);let i=new s2(e.route),a=new b3(e,i),o=Tx(e,i,a);Ex(e,a,o),console.log(`shortcuts`,o.map(e=>`${Math.round(e.a)}-${Math.round(e.b)} (${Math.round(e.route.length)} m)`).join(`, `));let s=e.near.layer,c=Math.ceil(s.nx*s.cell/20)+1,l=Math.ceil(s.nz*s.cell/20)+1,u=new Uint8Array(c*l);for(let e=0;e<l;e++)for(let t=0;t<c;t++){let n=s.x0+t*20,r=s.z0+e*20;a.distToRoad(n,r)>45||i.project(new H(n,0,r)).s>4330&&(u[e*c+t]=1)}let d=(e,t)=>u[Math.round((t-s.z0)/20)*c+Math.round((e-s.x0)/20)]===1,f=(e,t,n,r,i)=>{e.w[0]=t,e.w[1]=n,e.w[2]=r,e.w[3]=i};n.add(_2(e.near,{mix:(e,t,n,r,i)=>{let o=E3(e/40,n/40),s=E3(e/9,n/9),c=a.at(e,n),l=a.distToRoad(e,n);if(c!==X.mainRoad&&c!==X.water&&l<24&&d(e,n)){let e=l>15?Math.min(1,(l-15)/7)*.7:0;f(i,e,.08*s,1-e-.08,0),i.tint.setRGB(.62+s*.2,.6+s*.19,.57+s*.17)}else{switch(c){case X.residential:f(i,.35+o*.4,.2*s,.2*(1-o),.2);break;case X.farm:f(i,.45+o*.3,.15,0,.3);break;case X.grass:f(i,.9,.05,0,.05);break;case X.bare:f(i,.1*s,.85,0,.05);break;case X.verge:f(i,.25+.5*o,.55*(1-o),0,.2);break;case X.mainRoad:case X.sideRoad:f(i,.1,.6,.2,.1);break;case X.parking:case X.building:f(i,0,.1,.9,0);break;default:{let e=Math.max(0,1-l/26);f(i,e*.45*o+.1*s,e*.25*(1-o),0,.25+.3*s),i.tint.setScalar(.92-.25*o*(1-e)),l>70&&i.tint.setRGB(.62,.95,.42)}}if(t<2.5&&(f(i,0,.35,.65,0),i.tint.setRGB(1.1,1,.8)),r>.75){let e=Math.min(.75,(r-.75)*1.6);for(let t=0;t<4;t++)i.w[t]*=1-e;i.w[1]+=e*.7}}},material:h2()})),n.add(_2(e.far,{mix:(e,t,n,r,i)=>{let a=E3(e/120,n/120);t<3?(f(i,0,.3,.7,0),i.tint.setRGB(1.1,1,.8)):t<25?(f(i,.35+a*.3,.05,.3*(1-a),.1),i.tint.setRGB(.9,.95,.75)):(f(i,.15*a,0,0,0),i.tint.setRGB(.55,.92,.36))},material:h2(!0),hole:{x0:s.x0+40,z0:s.z0+40,x1:s.x0+(s.nx-1)*s.cell-40,z1:s.z0+(s.nz-1)*s.cell-40,drop:25}}));let p=(t,n)=>by(e,t,n);n.add(u4(i,p,i4(i.width/2,4330)));let m=new wf({map:u2.map.asphalt,normalMap:u2.nor.asphalt,color:new W(1.75,1.68,1.56),roughness:.92,polygonOffset:!0,polygonOffsetFactor:-1}),h=new wf({map:u2.map.concrete,normalMap:u2.nor.concrete,color:0xb8794a,roughness:1,polygonOffset:!0,polygonOffsetFactor:-2});n.add(f4(e.world.roads,p,y3,m,h));for(let t of o){n.add(d4(t.route,t.route.width,.08,2,h));let r=i.tangentAt(t.a),a=t.route.tangentAt(1),o=Math.sign(i.rightAt(t.a).x*a.x+i.rightAt(t.a).z*a.z)||1,s=i.pointAt(t.a-22).addScaledVector(i.rightAt(t.a-22),o*(i.width/2+1.2));s.y=by(e,s.x,s.z);let c=nx(o>0?`ทางลัด  SHORTCUT  ➜`:`⬅  SHORTCUT  ทางลัด`,{bg:`#7a4a1e`,fg:`#ffe9b0`},3.2,.9,1.4);c.position.copy(s),c.rotation.y=Math.atan2(-r.x,-r.z),n.add(c)}let g=e5(i,o,(t,n)=>by(e,t,n));n.add(n5(g,(t,n)=>by(e,t,n)));let _=(e,t)=>{let n=i.project(new H(e,0,t));return i.pointAt(n.s).y},v=e.world.landmarks.find(e=>e.kind===`big_buddha`),y=rb(a,i,p,_,{density:Y.density,high:Y.fine,keepClear:(e,t)=>!!v&&Math.hypot(e-v.x,t-v.z)<48});n.add(y.group),console.log(`vegetation instances`,y.count);let b=e.world.pois??[],x=_x(b,e.world.buildings),S=r8(e.world.buildings,i,(t,n)=>by(e,t,n),{townFrom:4300,skipNear:ux(e,i),signs:x.signs});n.add(S.group);let C=vx(b,x.attached,i,(t,n)=>by(e,t,n),e.world.buildings);n.add(C.group),console.log(`real places`,C.placed.length,`standalone,`,x.attached.size,`in buildings,`,x.signs.size,`signed buildings`);let w=lx(e,i);n.add(w.group),o.forEach((e,t)=>{let n=e.route.pointAt(e.route.length*.5),r=e.route.pointAt(0),i=e.route.tangentAt(e.route.length*.5);w.placed.push({kind:`shortcut${t}`,name:`Shortcut ${t+1}`,s:e.a,pos:n,camera:{from:new H(r.x-i.x*12+i.z*14,r.y+12,r.z-i.z*12-i.x*14),to:n.clone()}})});let T=wx(i,a,(t,n)=>by(e,t,n),{townFrom:4300});n.add(T.group);let E=new K(new sf(4e4,4e4),function(){let e=new wf({color:0xf4a58,roughness:.16,metalness:.1});return e.onBeforeCompile=e=>{e.uniforms.uT=S2,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec2 vS;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vS = position.xy;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform float uT; varying vec2 vS;`).replace(`#include <normal_fragment_maps>`,`vec2 w = vec2(sin(vS.x * .11 + uT * .7 + sin(vS.y * .07)) + sin(vS.x * .31 - vS.y * .23 + uT), cos(vS.y * .13 + uT * .6 + sin(vS.x * .05)) + sin(vS.y * .37 + vS.x * .19 - uT * 1.2)); normal = normalize((viewMatrix * vec4(normalize(vec3(w.x * .05, 1., w.y * .05)), 0.)).xyz);`)},e}());E.rotation.x=-Math.PI/2,E.position.y=.4,n.add(E);for(let e of[S.group,C.group,w.group,T.group])t3(e);[[0xb07a45,0xe8d8bc],[2827040,9071178],[0xd8c8a8,0xf4eee2]].forEach((t,r)=>{let a=[];for(let t=0;t<9;t++){let n=[90,1420,2650,3300,4400,4720,5010,5290,5560][t]+r*37,o=(t+r)%2?1:-1,s=i.pointAt(n).addScaledVector(i.rightAt(n),o*(i.width/2+2.6+(t*7+r)%4*.5)),c=by(e,s.x,s.z);Number.isNaN(c)||S.info.some(e=>Math.hypot(e.poly[0][0]-s.x,e.poly[0][1]-s.z)<4)||a.push(new U().compose(new H(s.x,c,s.z),new _n().setFromAxisAngle(new H(0,1,0),t*2.1+r),new H(1,1,1)))}n.add(new b4(g3(...t),null,u3({key:`dog`,grime:.4}),a,40,130).group)});let D=n.getObjectByName(`buddha-near`),O=n.getObjectByName(`buddha-far`);return h4(n),function(e){e.updateMatrixWorld(!0),o2(e);for(let t of e.children)!t.isLight&&!t.children.some(e=>e.isLight)&&(t.updateMatrixWorld=()=>{})}(n),{scene:n,route:i,sun:r,landuse:a,buildings:S.info,props:T,landmarks:w.placed,shortcuts:o,kickers:g,places:C.placed,placeFootprints:C.footprints,height:(t,n)=>by(e,t,n)+t5(g,t,n),top:(()=>{let t=new H;return(n,r,a)=>{let s=by(e,n,r),c=t5(g,n,r),l=s+.02;a<200&&sx.poly.length&&r5(sx.poly,n,r)&&(l=Math.max(l,sx.y)),t.set(n,0,r);for(let e of o)if(a>e.a-30&&a<e.b+30){let n=e.route.project(t);if(n.dist<e.halfW){let t=e.route.pointAt(n.s);l=Math.max(l,t.y+.08)}}let u=i.project(t,a,12),d=u.dist<i.width/2+2.4?l4(u.s,u.lateral):null;return d!==null&&(l=Math.max(l,d)),l+c}})(),update(e,t,n){if(S2.value+=e,n4(r,n),y.update(t),function(e){v4.setFromProjectionMatrix(y4.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse));for(let t of g4)t.update(e.position)}(t),function(e){if(!(n3++%10))for(let t of E4)t.o.visible=t.p.distanceToSquared(e)<t.d*t.d}(t.position),p2(t.position),D&&O&&v){let e=Math.hypot(t.position.x-v.x,t.position.z-v.z)<330*Math.min(1.5,Y.props);D.visible=e,O.visible=!e}}}}(iw,mC);ew(.92),await tw();var ow=new l5(mC),{scene:sw,route:cw}=aw,lw=new vm(68,1,.3,14e3);yC();var uw=(e,t)=>aw.height(e,t),dw=Y.fine,Q=aS(`You`,{...CC[Z.kit].c,name:aC()||`RIDER`},cw,aw.shortcuts,uw,void 0,{near:dw,ponytail:!0}),fw=()=>{let e=CC[Z.kit];Q.model.tint({...e.c,name:aC()||`RIDER`}),Q.model.root.traverse(t=>{t.name===`hair`&&(t.visible=e.hair)})},pw=Math.min(iS.length,Number(fC.get(`pack`)??Y.pack)),mw=iS.slice(0,pw).map(e=>aS(e.name,e.colours,cw,aw.shortcuts,uw,e.style,{ponytail:e.hair}));for(let e of[Q,...mw])sw.add(e.model.root);var hw=[Q],gw=new eS;for(let e of aw.props.poles)gw.addCircle(e.x,e.z,.3);for(let e of aw.props.rails)gw.addSeg(e.a.x,e.a.z,e.b.x,e.b.z);for(let e of aw.buildings)gw.addPoly(e.poly);for(let e of aw.placeFootprints)gw.addPoly(e);for(let e of ox)gw.addPoly(e);var _w=e=>cw.pointAt(e).y,vw=new eC(uw,dw);sw.add(vw.group);var yw=new tC,bw=new _S({route:cw,height:uw,buildings:aw.buildings,townFrom:4300,density:Y.crowd,landmarks:aw.landmarks,places:aw.places});sw.add(bw.group);var xw=new xS(cw,(e,t)=>l4(e,t)??_w(e));sw.add(xw.group),xw.onHorn=e=>{let t=e.obj.position.distanceTo(Q.bike.pos);tT?.sfx.horn(e.kind===`scooter`?1.5:e.kind===`tuk`?1.2:1,Math.max(.15,1-t/40))},xw.onNear=(e,t)=>{$===`race`&&Q.finished===void 0&&(yw.add(t<.5?`TOO CLOSE!`:`CLOSE ONE`,t<.5?300:150),Q.bike.boost=Math.min(1,Q.bike.boost+.12),tT?.sfx.close())};var Sw=new wS(cw,aw.shortcuts,_w);sw.add(Sw.mesh),h4(sw),fw(),console.log(`people`,bw.count,`coconuts`,Sw.total);var Cw=new t7(lw),ww=new u5(lw,pC);ww.enabled=fC.has(`fly`);var Tw=new i7(cw);yw.onAdd=(e,t,n)=>Tw.pop(e,t,n),yw.onBank=e=>Tw.toast(`Combo banked · ${e.toLocaleString(`en-GB`)}`);{let e=document.createElement(`div`);e.id=`version`,e.textContent=`V11`,document.body.appendChild(e)}var Ew=new x7(document.getElementById(`hud`),Y.tags,()=>tT&&tT.ctx.state===`running`?{ctx:tT.ctx,out:tT.sfx.out}:null),eT=new lS;eT.hide();var tT=null,nT=()=>{let e=document.getElementById(`sound-hint`);e&&(e.style.visibility=`hidden`)};function rT(){if(tT){tT.ctx.state===`suspended`&&tT.ctx.resume();return}if(fC.has(`shot`))return;let e=navigator;e.audioSession&&(e.audioSession.type=`playback`);let t=new AudioContext({latencyHint:`interactive`});t.state===`suspended`&&t.resume();let n=t.createGain();n.connect(t.destination),(tT={ctx:t,music:new f7(t,n),sfx:new p7(t,n)}).music.setVolume(Z.music?.55:0),tT.music.play(Z.track),nT(),t.onstatechange=()=>{t.state===`running`&&nT()};let r=t.createAnalyser();r.fftSize=2048;let i=t.createBiquadFilter();i.type=`highpass`,i.frequency.value=180,n.connect(i),i.connect(r);let a=new Float32Array(r.fftSize);Object.assign(window,{__audioLevel:()=>{r.getFloatTimeDomainData(a);let e=0;for(let t of a)e+=t*t;return{rms:Math.sqrt(e/a.length),state:t.state,t:t.currentTime}}})}addEventListener(`keydown`,e=>{rT(),tT&&e.target?.tagName!==`INPUT`&&(e.code===`KeyM`&&(Z.music=!Z.music,gC(),tT.music.setVolume(Z.music?.55:0),Tw.toast(Z.music?`Music on`:`Music off`)),e.code===`KeyN`&&(tT.music.next(),Z.track=tT.music.index,gC(),Tw.toast(`♪ ${tT.music.trackNames[tT.music.index]}`)))}),addEventListener(`pointerdown`,rT),addEventListener(`mousedown`,rT);for(let e of[`touchend`,`click`])addEventListener(e,()=>{rT(),tT?.ctx.state===`suspended`&&tT.ctx.resume()});(function(){if(!p5())return;document.body.classList.add(`touch`);let e=document.createElement(`div`);e.id=`touchpad`,e.innerHTML=h5.map(e=>`<div class="tb ${e.cls}" data-b="${e.id}">${e.label}</div>`).join(``)+`<div class="tb-rotate">Turn your device sideways to ride</div>`,document.body.appendChild(e);let t=new Map,n=null,r=0,i=0,a=e.querySelector(`.tb-stick`),o=a.querySelector(`.knob`),s=(e,t)=>{let n=a.getBoundingClientRect(),s=n.width/2,c=(e-(n.left+s))/s,l=(t-(n.top+s))/s,u=Math.hypot(c,l);u>1&&(c/=u,l/=u),r=c,i=l,o.style.transform=`translate(${c*s*.6}px, ${l*s*.6}px)`},c=()=>{n=null,r=i=0,o.style.transform=``},l=()=>{let o=new Set(t.values());for(let e of h5)m5(e.id)||e.id===`stick`||(d5[e.id]=o.has(e.id));let s=e=>Math.abs(e)<.18?0:Math.sign(e)*(Math.abs(e)-.18)/.82;d5.stick=n!==null,d5.stickX=s(r),d5.stickY=s(i),e.querySelectorAll(`.tb`).forEach(e=>e.classList.toggle(`on`,o.has(e.dataset.b)&&e.dataset.b!==`stick`)),a.classList.toggle(`on`,d5.stick)},u=(e,t)=>{let n=(document.elementFromPoint(e,t)?.closest(`.tb`))?.dataset.b;if(n)return n;let r=a.getBoundingClientRect();return e<r.right+r.width*.6&&t>r.top-r.height*.6?`stick`:null},d=(e,r,i)=>{let a=u(r,i);return a?a===`stick`?(n===null&&(n=e,s(r,i),l()),!0):(t.set(e,a),m5(a)&&(d5[a]=!0),l(),!0):!1},f=(e,r,i)=>{if(e===n){s(r,i),l();return}if(!t.has(e))return;let a=u(r,i);a!==t.get(e)&&a!==`stick`&&(t.set(e,a),(a===`bump`||a===`hit`)&&(d5[a]=!0),l())},p=e=>{e===n?(c(),l()):t.delete(e)&&l()};if(`ontouchstart`in window){let t=(e,t)=>{for(let n=0;n<e.changedTouches.length;n++)t(e.changedTouches[n])};e.addEventListener(`touchstart`,n=>{if(!e.classList.contains(`riding`))return;let r=!1;t(n,e=>{r=d(e.identifier,e.clientX,e.clientY)||r}),r&&n.preventDefault()},{passive:!1}),document.addEventListener(`touchstart`,n=>{if(!e.classList.contains(`riding`)||e.contains(n.target))return;let r=!1;t(n,e=>{u(e.clientX,e.clientY)===`stick`&&(r=d(e.identifier,e.clientX,e.clientY)||r)}),r&&n.preventDefault()},{passive:!1}),addEventListener(`touchmove`,e=>t(e,e=>f(e.identifier,e.clientX,e.clientY)),{capture:!0,passive:!0});for(let e of[`touchend`,`touchcancel`])addEventListener(e,e=>t(e,e=>p(e.identifier)),!0)}else{e.addEventListener(`pointerdown`,e=>{d(e.pointerId,e.clientX,e.clientY)&&e.preventDefault()}),addEventListener(`pointermove`,e=>f(e.pointerId,e.clientX,e.clientY),!0);for(let e of[`pointerup`,`pointercancel`])addEventListener(e,e=>p(e.pointerId),!0)}let m=()=>{t.clear(),c(),l()};addEventListener(`touchend`,e=>{e.touches.length===0&&m()},!0),addEventListener(`blur`,m),addEventListener(`orientationchange`,m),document.addEventListener(`visibilitychange`,m),f5=m;for(let e of[`touchstart`,`touchmove`,`gesturestart`,`contextmenu`])document.addEventListener(e,e=>{e.target.closest?.(`#touchpad, canvas`)&&e.preventDefault()},{passive:!1})})();var iT=[`Chalong Sunset · Afro house`,`Nakkerd Hill · UK drill`];function aT(e,t,n=0){let r=cw.pointAt(t),i=cw.tangentAt(t),a=cw.rightAt(t);r.addScaledVector(a,n),r.y=by(iw,r.x,r.z),e.bike.place(r,Math.atan2(i.x,i.z)),e.ground.reset(),e.ground.onRoad(r.x,r.z),e.bike.s=t,e.cut=null,e.finished=void 0,e.anim.vy=0,e.anim.comp=e.anim.cv=0,e.anim.down=1,C7(e.fight)}var $=`menu`,oT=0,sT=0,cT=[],lT=Number(fC.get(`s`)??4),uT=()=>Z.rivals?`bbd-best`:`bbd-best-tt`,dT=()=>Number(localStorage.getItem(uT())??0)||null,fT=iw.world.landmarks.find(e=>e.kind===`big_buddha`),pT=Math.atan2(Math.sin(100*Math.PI/180),-Math.cos(100*Math.PI/180)),mT=!1,hT=0,gT=9,_T=document.getElementById(`cine`),vT=8.2,yT=null;function bT(){if(mT=!0,$=`intro`,hT=0,Tw.setVisible(!1),document.body.classList.add(`bars`),!fT){xT();return}let e=cw.pointAt(lT),t=cw.tangentAt(lT),n=(e,t,n)=>new H(e,t,n),r=n(Math.sin(pT),0,Math.cos(pT)),i=n(r.z,0,-r.x),a=n(fT.x,375,fT.z),o=(e,t,n)=>a.clone().addScaledVector(r,e).addScaledVector(i,t).setY(375+n),s=n(e.x-t.x*3.9,e.y+1.75,e.z-t.z*3.9);yT={p:new ru([o(24,-14,50),o(34,4,45),o(58,26,34),s.clone().addScaledVector(t,-34).setY(e.y+17),s.clone().addScaledVector(t,-9).setY(e.y+4.2),s],!1,`centripetal`),l:new ru([o(0,0,46),o(0,0,42),o(0,0,30),n(e.x,e.y+3,e.z),n(e.x+t.x*5,e.y+1.3,e.z+t.z*5),n(e.x+t.x*7,e.y+1.05,e.z+t.z*7)],!1,`centripetal`)}}function xT(){document.body.classList.remove(`bars`),_T.style.opacity=`0`,yT=null,$=`countdown`,oT=0,Tw.setVisible(!0),Cw.snap()}for(let e of[`keydown`,`pointerdown`,`touchstart`])addEventListener(e,()=>{$===`intro`&&hT>.5&&xT()});var ST=new Set,CT=[{s:30,en:`The Big Buddha`,th:`พระใหญ่เมืองภูเก็ต`},...aw.landmarks.filter(e=>e.kind===`elephant`).slice(0,2).map(e=>({s:e.s-40,en:e.name,th:`ปางช้าง`})),{s:4330,en:`Chalong`,th:`ฉลอง`},{s:cw.length-320,en:`Last bend`,th:`ใกล้ถึงแล้ว`}],wT=0;function TT(){hw=Z.rivals?[Q,...mw]:[Q];for(let e of mw)e.model.root.visible=Z.rivals;let e=[-2.7,-.9,.9,2.7],t=[...mw].sort((e,t)=>e.ai.skill-t.ai.skill);aT(Q,lT,fC.has(`s`)?0:e[0]),t.forEach((t,n)=>{let r=n+1;aT(t,lT+Math.floor(r/4)*3.6+r%2*.9,e[r%4])}),Ew.clear(),Ew.adult=Z.adult,Q.voice=CC[Z.kit].hair?`f`:`m`,wT=0,Cw.snap(),xw.reset(),Sw.reset(),cT=[],yw.reset(),ST.clear(),Q.bike.arcade=!0,eT.hide(),Tw.setVisible(!0);let n=fC.has(`s`)||fC.has(`shot`);$=n?`race`:`countdown`,sT=oT=0,gT=9,n||mT||fC.has(`nointro`)||bT()}function ET(){$=`menu`,Tw.setVisible(!1);let e=Number(localStorage.getItem(`bbd-best`)??0),t=Number(localStorage.getItem(`bbd-best-tt`)??0);eT.show(`Big Buddha<em>Downhill</em><small>พระใหญ่ สู่ ฉลอง</small>`,`Phuket · Big Buddha to Chalong · 5.8 km · 360 m drop${e?` · best race ${n7(e)}`:``}${t?` · best solo ${n7(t)}`:``}`,[{label:`Ride`,ok:()=>TT()},{label:`Mode`,value:()=>Z.rivals?`Race ${pw} rivals`:`Time trial`,left:()=>{Z.rivals=!Z.rivals,gC()},right:()=>{Z.rivals=!Z.rivals,gC()}},{label:`Rider`,value:()=>CC[Z.kit].name,left:()=>aE(-1),right:()=>aE(1)},{label:`Light`,value:()=>tE[Z.time],left:()=>iE(-1),right:()=>iE(1)},{label:`Music`,value:()=>Z.music?iT[Z.track]:`Off`,left:()=>sE(-1),right:()=>sE(1)},{label:`Banter`,value:()=>Z.adult?`Adults only (swearing)`:`Cheeky`,left:()=>{Z.adult=!Z.adult,gC()},right:()=>{Z.adult=!Z.adult,gC()}},{label:`Graphics`,value:()=>e2[Z.quality],left:()=>cE(-1),right:()=>cE(1),ok:()=>eE()},...rC()?[{label:`Leaderboard`,ok:()=>mE(uE(),()=>ET())}]:[],{label:`Controls`,ok:()=>(eT.show(`Controls`,``,[{label:`Back`,ok:()=>ET()}],`<div class="ov-keys">
    <b>A D / ← →</b><i>left stick</i><span>Steer</span><b>W / ↑</b><i>RT or Ⓐ</i><span>Ride: pedals, then tucks when fast</span><b>S / ↓</b><i>LT</i><span>Brake</span>
    <b>Brake + steer</b><i></i><span>Slide the back wheel. Let go to get boost</span><b>Shift / E</b><i>bumpers or Ⓨ</i><span>Boost</span><b>Space</b><i>Ⓧ</i><span>Jump</span><b>Q</b><i>Ⓑ</i><span>Punch the rider beside you</span><b>F</b><i>Ⓑ</i><span>Kick: slower, but it sends them flying</span><b>T</b><i>D-pad up</i><span>Shout at somebody</span>
    <b>Space in the air</b><i>Ⓧ</i><span>Superman. Add a direction for a tabletop, brake for a backflip</span><b>R / Esc</b><i>Back / Start</i><span>Restart / pause</span><b>N / M</b><i></i><span>Next track / music on and off</span>
    <h4>Good to know</h4><span style="grid-column:1/-1">Everybody has a balance bar: empty it and they come off. Coconuts, slides, tricks, close shaves and a good punch fill the boost ring. Chain them for a bigger multiplier. Look for the wooden SHORTCUT signs and the ramps. Thailand drives on the left, so mind the traffic coming up.</span></div>`),void 0)},{label:`Credits`,ok:()=>(eT.show(`CREDITS`,``,[{label:`Back`,ok:()=>ET()}],`<div class="ov-sub" style="line-height:1.6;font-size:16px">
    Road, buildings and landmarks: © OpenStreetMap contributors, available under the Open Database Licence (openstreetmap.org/copyright).<br>
    Terrain: produced using Copernicus WorldDEM-30 © DLR e.V. 2010-2014 and © Airbus Defence and Space GmbH 2014-2018
    provided under COPERNICUS by the European Union and ESA; all rights reserved.<br>
    Skies, ground, bark and leaf photographs: <a href="https://polyhaven.com" target="_blank" rel="noopener" style="color:#ffb21f">Poly Haven</a>, public domain (CC0). Shouting: synthetic voices made with Chatterbox (MIT) and a Piper voice trained on the VCTK Corpus, University of Edinburgh (CC BY 4.0). Fonts: Barlow and Kanit, SIL Open Font Licence.<br>
    The bikes, riders, people, animals, vehicles, Big Buddha, signs, music and sounds are original, sculpted and made in code for this game.<br>
    Shop signs are original lookalikes, not real logos. Not affiliated with any business shown.<br><br>
    Enjoying it? <a href="https://buymeacoffee.com/brooklynkrm" target="_blank" rel="noopener" style="color:#ffd400">Buy me a coffee ☕</a></div>`),void 0)}],`${tT&&tT.ctx.state===`running`?``:`<div id="sound-hint" class="ov-sound">🔊 Tap or press any key for sound</div>`}<div class="ov-credit">Map data © OpenStreetMap contributors (ODbL) · Elevation: Copernicus WorldDEM-30</div>`)}function eE(e=``){let t=()=>`<div class="ov-note" id="gfx-note">${e?`<b>${e}</b><br>`:``}${a2[Z.quality]}${!b2&&r2(hC)?`<br><br><b>Got a dedicated graphics card?</b> Your browser is using the built in one at the moment. On Windows: Settings, System, Display, Graphics, add your browser and choose High performance. Restart the browser, then pick Ultra.`:!b2&&Z.quality!==`ultra`?`<br>Got a dedicated graphics card? Go for Ultra.`:``}</div>`,n=n=>{e=``,cE(n),eT.setExtra(t())};eT.show(`GRAPHICS`,``,[{label:`Level`,value:()=>e2[Z.quality],left:()=>n(-1),right:()=>n(1)},{label:`Find my best level`,ok:()=>{clearTimeout(nE),SC.begin()}},{label:`Back`,ok:()=>ET()}],t())}var tE={golden:`Golden hour`,day:`Midday sun`,sunset:`Sunset`},nE=0;function rE(){clearTimeout(nE),(Z.time!==rw||Z.quality!==nw)&&(nE=window.setTimeout(()=>{$===`menu`&&(wC.classList.remove(`done`),ew(0),setTimeout(()=>xC(),500))},900))}function iE(e){let t=Object.keys(tE);Z.time=t[(t.indexOf(Z.time)+e+t.length)%t.length],gC(),rE()}function aE(e){Z.kit=(Z.kit+e+CC.length)%CC.length,gC(),fw(),oE=6}var oE=0;function sE(e){let t=[-1,0,1],n=Z.music?Z.track:-1,r=t[(t.indexOf(n)+e+t.length)%t.length];Z.music=r>=0,r>=0&&(Z.track=r),gC(),rT(),tT&&(tT.music.setVolume(Z.music?.55:0),Z.music&&tT.music.index!==Z.track&&tT.music.play(Z.track))}function cE(e=1){let t=Ey(b2);Z.quality=t[(Math.max(0,t.indexOf(Z.quality))+e+t.length)%t.length],gC(),$===`menu`?rE():Tw.toast(`Graphics change when you are back at the title`)}function lE(){$=`paused`,eT.show(`PAUSED`,n7(sT),[{label:`Carry on`,ok:()=>{eT.hide(),$=`race`}},{label:`Restart`,ok:()=>TT()},{label:`Music`,value:()=>Z.music?iT[Z.track]:`Off`,left:()=>sE(-1),right:()=>sE(1)},{label:`Graphics`,value:()=>e2[Z.quality],left:()=>cE(-1),right:()=>cE(1)},{label:`Quit to title`,ok:()=>ET()}])}var uE=()=>Z.rivals?`race`:`solo`,dE={name:`That name is not allowed. Try another.`,busy:`Too many times sent. Wait a moment.`,time:`This time could not be checked.`,splits:`This ride could not be checked.`};function fE(){Tw.setVisible(!1);let e=dT(),t=!e||sT<e;t&&localStorage.setItem(uT(),String(sT));let n=()=>hw.map(e=>({name:e===Q?dC(aC()||`You`):e.name,time:e.finished??null,me:e===Q,dnfS:cw.length-e.bike.s})).sort((e,t)=>(e.time??1e9+(e.dnfS??0))-(t.time??1e9+(t.dnfS??0))),r=n().findIndex(e=>e.me)+1,i=Z.rivals?r===1?`YOU WIN!`:`${hE(r)} PLACE`:`FINISH!`,a=Number(localStorage.getItem(`bbd-coconuts`)??0);Sw.collected>a&&localStorage.setItem(`bbd-coconuts`,String(Sw.collected)),`${Sw.collected}${Sw.total}`,Sw.collected>a&&a>0||a&&`${Math.max(a,Sw.collected)}`;let o=Number(localStorage.getItem(`bbd-style`)??0),s=yw.score>o;s&&localStorage.setItem(`bbd-style`,String(yw.score));let c={time:Q.finished??sT,nuts:Sw.collected,splits:[...cT],mode:uE(),posted:!1},l=``,u=()=>{let r=[{label:`Ride again`,ok:()=>TT()}];d()&&!c.posted&&r.push({label:aC()?`Post my time`:`Put me on the leaderboard`,ok:()=>aC()?f():pE(()=>{u(),aC()&&f()})}),rC()&&r.push({label:`Leaderboard`,ok:()=>mE(c.mode,()=>u())}),r.push({label:`Title`,ok:()=>ET()}),eT.show(i,`${n7(sT)}${t?` · new personal best!`:``} · Chalong`,r,`<div class="ov-stats"><span><b>${yw.score.toLocaleString(`en-GB`)}</b>style${s?` · best yet!`:` · best ${o.toLocaleString(`en-GB`)}`}</span><span><b>🥥 ${Sw.collected}</b>of ${Sw.total}${Sw.collected>a&&a>0?` · most ever!`:``}</span>${Z.rivals?`<span><b>👊 ${wT}</b>knocked off</span>`:``}</div>`+uS(n(),t?sT:e)+(l?`<div class="ov-best" id="lb-line">${l}</div>`:``))},d=()=>rC()&&c.splits.length===11&&!fC.has(`s`)&&!fC.has(`shot`)&&!ww.enabled,f=()=>{var e;l=`🌍 Sending your time…`,u(),(e={name:aC(),mode:c.mode,timeMs:c.time*1e3,coconuts:c.nuts,splits:c.splits,version:11},lC(`submit_score`,{p_client:iC(),p_name:sC(e.name),p_mode:e.mode,p_time_ms:Math.round(e.timeMs),p_coconuts:e.coconuts,p_splits:e.splits.map(Math.round),p_version:e.version})).then(e=>{e.ok?(c.posted=!0,l=`🌍 You're <b>#${e.rank}</b> of ${e.players} on the ${c.mode===`race`?`race`:`time trial`} leaderboard`):(l=`🌍 ${dE[e.error]??`The leaderboard said no.`}`,e.error===`name`&&oC(``))}).catch(()=>{l=`🌍 Could not reach the leaderboard. Check your signal and try again.`}).finally(()=>{eT.open&&eT.title===i&&u()})};u(),d()&&aC()&&f()}function pE(e,t=aC(),n=``){eT.show(`YOUR NAME`,`For the online leaderboard. Use a nickname, not your real name.`,[{label:`Save`,ok:()=>i()},{label:`Cancel`,ok:()=>e()}],`<input id="nick" class="ov-input" maxlength="14" autocomplete="off" autocorrect="off" autocapitalize="words" spellcheck="false" enterkeyhint="done" placeholder="e.g. Speedy Fon" value="${dC(t)}">
     <div class="ov-err">${dC(n)}</div>`);let r=document.getElementById(`nick`);r.focus(),r.setSelectionRange(r.value.length,r.value.length),r.onkeydown=e=>{e.key===`Enter`&&(e.preventDefault(),i())};function i(){let t=sC(r.value);cC(t)?(oC(t),fw(),e()):pE(e,t,`2 to 14 letters or numbers (spaces, - _ . are fine too)`)}}function mE(e,t){let n=e===`race`?`Race against the pack`:`Time trial (no rivals)`;eT.show(`LEADERBOARD`,`Fastest riders worldwide · each rider once, by their best time`,[{label:`Mode`,value:()=>n,left:()=>mE(e===`race`?`solo`:`race`,t),right:()=>mE(e===`race`?`solo`:`race`,t)},{label:`Your name`,value:()=>aC()||`not set`,ok:()=>pE(()=>mE(e,t))},{label:`Back`,ok:()=>t()}],`<div class="ov-best">Loading…</div>`);let r=eT.screen;uC(e).then(e=>{if(eT.screen!==r)return;if(!e.length){eT.setExtra(`<div class="ov-best">No times yet. Be the first!</div>`);return}let t=0,n=e.map(e=>{let n=e.rank>t+1&&t>0?`<tr><td colspan="4">…</td></tr>`:``;return t=e.rank,`${n}<tr class="${e.is_me?`me`:``}"><td>${e.rank}</td><td>${dC(e.name)}</td><td>${n7(e.time_ms/1e3)}</td><td>🥥 ${e.coconuts}</td></tr>`}).join(``);eT.setExtra(`<table class="ov-table ov-board">${n}</table><div class="ov-credit">${e[0].players} rider${e[0].players===1?``:`s`} so far</div>`)}).catch(()=>{eT.screen===r&&eT.setExtra(`<div class="ov-best">Could not reach the leaderboard. Check your signal.</div>`)})}var hE=e=>`${e}${e===1?`ST`:e===2?`ND`:e===3?`RD`:`TH`}`,gE=fC.has(`shot`),_E=fC.get(`view`),vE=null;if(_E){let e=aw.landmarks.find((e,t)=>e.kind===_E||String(t)===_E||e.name===_E);e&&(vE=e.camera)}var yE=fC.get(`cam`)?.split(`,`).map(Number);if(yE?.length===6)vE={from:new H(yE[0],yE[1],yE[2]),to:new H(yE[3],yE[4],yE[5])};else if(yE?.length===4){let[e,t,n,r]=yE,i=cw.pointAt(e-n),a=cw.rightAt(e),o=cw.pointAt(e).addScaledVector(a,t*12);vE={from:i.clone().addScaledVector(a,-t*2).setY(i.y+r),to:o.setY(o.y+3)}}if(yE&&Tw.setVisible(!1),Object.assign(window,{__landmarks:aw.landmarks.map((e,t)=>({i:t,kind:e.kind,name:e.name,s:Math.round(e.s)})),__places:aw.places.map(e=>({cat:e.cat,name:e.name,s:Math.round(e.s),x:+e.pos.x.toFixed(1),y:+e.pos.y.toFixed(1),z:+e.pos.z.toFixed(1)}))}),fC.has(`s`)||fC.has(`shot`)||ww.enabled?TT():ET(),(_E||yE)&&Tw.setVisible(!1),fC.has(`menu`)&&ET(),ww.enabled){let e=cw.pointAt(lT),t=cw.tangentAt(lT);lw.position.set(e.x-t.x*40,e.y+25,e.z-t.z*40),ww.lookAt(cw.pointAt(lT+80))}var bE=fC.has(`debug`)?Object.assign(document.createElement(`div`),{className:`dbg`}):null;bE&&document.body.appendChild(bE);var xE=1/120,SE=fC.has(`auto`)?{skill:1,aggression:0,lineOffset:0,cornerSpeed:9}:null,CE=[],wE={steer:0,pedal:0,brake:0,tuck:!1,bump:!1,pause:!1,restart:!1,confirm:!1},TE=new H,EE=new Sc,eD=new U,tD=new fo(new H,2.4),nD=0,rD=performance.now(),iD=0,aD=0,oD=0,sD=0;function cD(){for(let e of hw){let t=e.bike,n=e===Q&&$===`race`&&e.finished===void 0;for(let r of t.events)if(r.kind===`land`&&(r.air>.25&&(vw.burst(t.pos,Math.min(12,3+Math.round(r.impact)),t.offRoad>.2),e===Q&&Cw.land(r.impact)),n&&!r.hop&&r.air>.7&&yw.add(r.air>1.4?`HUGE AIR`:`BIG AIR`,Math.round(r.air*180))),n){if(r.kind===`trick`){let e=s9[r.trick];yw.add(e.name,e.pts),tT?.sfx.trick(yw.mult),vw.sparkle(new H(t.pos.x,t.pos.y+1,t.pos.z),[3,1.6,.4],16)}else r.kind===`drift`?(yw.add(r.time>1.6?`MASSIVE SLIDE`:`SLIDE`,Math.round(r.time*160)),tT?.sfx.trick(1)):r.kind===`hop`&&tT?.sfx.hop()}t.events.length=0}}var lD=e=>gn.clamp(1.15-e.bike.pos.distanceTo(Q.bike.pos)/26,0,1),uD=e=>new H(e.bike.pos.x,e.bike.pos.y+1.25,e.bike.pos.z),dD={swing:e=>{lD(e)>.3&&tT?.sfx.swish(lD(e))},miss:()=>{},hit:(e,t,n)=>{let r=Math.max(lD(e),lD(t));r<=0||(tT?.sfx.smack(n===`kick`,r),vw.sparkle(uD(t),[2.4,2.2,1.6],7),e===Q&&(Cw.shake=Math.max(Cw.shake,.1),yw.add(n===`kick`?`KICK`:`PUNCH`,n===`kick`?120:80),Q.bike.boost=Math.min(1,Q.bike.boost+.06),Math.random()<.45&&Ew.later(.2,()=>Ew.say(t,`ow`,!1,lD(t)))),t===Q&&(Cw.shake=Math.max(Cw.shake,.22),aD=Math.max(aD,.45),Math.random()<.3&&Ew.say(e,`back`,!1,lD(e))))},off:(e,t,n)=>{let r=Math.max(lD(e),lD(t));r>0&&(tT?.sfx.smack(!0,r),tT?.sfx.clatter(r),vw.sparkle(uD(t),[3,2.2,.8],14),vw.burst(t.bike.pos,12,!0,1.5),vw.chips(t.bike.pos,t.bike.vel,8,[.15,.08,.04])),e===Q&&(wT++,Cw.shake=.24,yw.add(n===`kick`?`KICKED OFF!`:`KNOCKED OFF!`,400),Q.bike.boost=Math.min(1,Q.bike.boost+.22),Math.random()<.7&&Ew.later(.45,()=>Ew.say(Q,`ko`,!0))),t===Q&&(Cw.shake=.4,aD=1,yw.drop(),Tw.toast(`${e.name} knocked you off!`),Ew.later(.5,()=>Ew.say(e,`back`,!1,.9)))}};function fD(){if(Q.fight.shout>0||Q.fight.fall>0)return;Ew.say(Q,`go`,!0);let e=mw.filter(e=>Z.rivals&&e.finished===void 0&&e.fight.fall<=0&&e.bike.pos.distanceTo(Q.bike.pos)<16).sort((e,t)=>e.bike.pos.distanceToSquared(Q.bike.pos)-t.bike.pos.distanceToSquared(Q.bike.pos))[0];e&&(e.fight.seen<=0&&(e.fight.seen=12,yw.add(`BANTER`,50)),e.fight.grudge=Q,e.fight.grudgeT=15,Math.random()<.8&&Ew.later(1.5+Math.random()*.4,()=>{e.fight.fall<=0&&$===`race`&&Ew.say(e,`back`,!1,Math.max(.4,lD(e)))}))}function pD(e,t){for(nD+=e;nD>=xE;){let e=hw.map(e=>e===Q?$===`countdown`?{...t,pedal:0,steer:0,bump:!1}:e.finished===void 0?SE?{...c7(e.bike,cw,SE,xw.avoid(e.bike,0)),hit:Math.random()<.006}:(t.bump&&!Q.ai&&e.bike.onGround&&(t={...t,hop:!0,bump:!1}),t.pedal>.5&&t.brake===0&&e.bike.speed>8.5?{...t,tuck:!0}:t):{...wE,brake:.6}:$===`countdown`?wE:e.finished===void 0?oS(e,cw,aw.shortcuts,e.bike.s-Q.bike.s,(e,t)=>xw.avoid(e,t)):{...wE,brake:.5});$===`race`&&r9(hw,e,xE,Q,dD),hw.forEach((t,n)=>{t.tuck=e[n].tuck,t.bike.step(xE,e[n],t.ground);let r=Math.max(gw.resolve(t.bike),xw.resolve(t.bike));r>9&&t.bike.crashed<=0?(t.bike.crashed=1.6,t===Q&&(tT?.sfx.crash(),Cw.shake=.35,aD=1,yw.drop(),vw.burst(t.bike.pos,14,!0,1.6),vw.chips(t.bike.pos,t.bike.vel,10,[.15,.08,.04]))):r>3&&t===Q&&tT?.sfx.thump(r/12)}),(t.punch||t.kick||t.hit)&&(t={...t,punch:!1,kick:!1,hit:!1}),sS(hw,e,xE,(e,t)=>{(e===Q||t===Q)&&tT?.sfx.thump(.6)});for(let e of hw){if(e===Q&&$===`race`&&e.finished===void 0)for(;cT.length<11&&e.bike.s>=(cT.length+1)*500;)cT.push(sT*1e3);e.finished===void 0&&$===`race`&&e.bike.s>=cw.length-3&&(e.finished=sT);let t=cw.project(e.bike.pos,e.bike.s);(t.dist>70&&!e.ground.inCut()||Number.isNaN(e.bike.pos.y))&&aT(e,t.s)}nD-=xE}}var mD=0,hD=0;function gD(e){hD+=e,iD+=e,oE-=e,hD>9&&(hD=0,mD++);let t=hD/9;ow.fade=oE>0?0:Math.max(0,1-hD*1.6,(hD-9+.5)*2)*(iD<1?0:1);let n=50;if(oE>0){let t=cw.pointAt(40),r=cw.tangentAt(40),i=by(iw,t.x,t.z),a=Math.atan2(r.x,r.z)+.9+Math.sin(iD*.5)*.5;aT(Q,40),cS(Q,e,void 0,aw.top),Q.model.root.visible=!0;let o=Math.cos(a),s=-Math.sin(a);lw.position.set(t.x+Math.sin(a)*3.6,i+1.35,t.z+Math.cos(a)*3.6),lw.lookAt(t.x+o*-.95,i+.95,t.z+s*-.95),n=44}else if(mD%4==0){let e=pT-.5+t*.55,n=84-t*14;lw.position.set(fT.x+Math.sin(e)*n,390+t*13,fT.z+Math.cos(e)*n),lw.lookAt(fT.x+Math.cos(e)*-17,402,fT.z-Math.sin(e)*-17)}else{let e=[0,1180,4720,3250][mD%4]+t*46,r=cw.pointAt(e),i=cw.pointAt(e+32),a=[0,1.5,3.2,5.5][mD%4];lw.position.set(r.x,by(iw,r.x,r.z)+a,r.z),lw.lookAt(i.x,by(iw,i.x,i.z)+a*.8+1,i.z),n=56}lw.fov=n,lw.updateProjectionMatrix()}var _D=0,vD=null,yD=0,bD=0,xD={sharp:2,ease:2};function SD(e,t){if(gE||$===`menu`||$===`paused`||e>=.1||(oD+=e,_D+=t/1e3,sD++,oD<1.5))return;let n=oD/sD*1e3,r=_D/sD*1e3;if(oD=sD=_D=0,yD++,bD=n>18.5?bD+1:0,vD){let e=vD;vD=null,n>18.5&&n>e.ms*.95&&(xD[e.what]=yD+14,e.what===`sharp`?(_C=e.from,yC()):Y.ease=e.from)}if(bD>1){let e=Y.ratioMin/vC(),t={ease:Y.ease>.45&&yD>xD.ease,sharp:_C>e&&yD>xD.sharp},i=(r>11||r>n*.7)&&t.ease?`ease`:t.sharp?`sharp`:t.ease?`ease`:null;if(!i)return;vD={what:i,from:i===`ease`?Y.ease:_C,ms:n},i===`ease`?Y.ease=Math.max(.45,Y.ease-.18):(_C=Math.max(e,_C-(n>22?.16:.09)),yC())}else n<17.4&&r<9&&Math.random()<.15&&(_C<1?(_C=Math.min(1,_C+.06),yC()):Y.ease<1&&(Y.ease=Math.min(1,Y.ease+.09)))}var CD=0,wD=0;function TD(e){if(bC)return;let t=performance.now(),n=Math.min(.1,(e-rD)/1e3);rD=e,(innerWidth!==CD||innerHeight!==wD)&&(CD=innerWidth,wD=innerHeight,yC(),mC.setSize(CD,wD,!1)),lw.aspect=innerWidth/innerHeight;let r=C5(),i=e7();if(bE&&(bE.textContent=`steer ${r.steer.toFixed(2)} pedal ${r.pedal} brake ${r.brake}
touch ${JSON.stringify(d5)}
pads ${JSON.stringify((navigator.getGamepads?.()??[]).filter(Boolean).map(e=>({id:e.id,axes:e.axes.map(e=>+e.toFixed(2)),live:x5.has(e.index)})))}`),oT+=n,$===`menu`||$===`paused`||$===`finished`&&eT.open?(eT.nav(i),$===`paused`&&r.pause&&(eT.hide(),$=`race`)):(r.restart&&TT(),r.pause&&$===`race`&&lE()),$===`intro`&&((hT+=n)>=vT?xT():(_T.innerHTML=hT<3.4?`Big Buddha<small>Phuket, Thailand · พระใหญ่เมืองภูเก็ต</small>`:`Down to<br>Chalong<small>5.8 km · 360 m drop · สู่ ฉลอง</small>`,_T.style.opacity=hT>.5&&hT<3.1||hT>3.7&&hT<6.6?`1`:`0`)),$===`countdown`){let e=3-Math.floor(oT);Tw.show(e>0?String(e):`GO!`,e>0?`Big Buddha → Chalong`:``),e!==gT&&(gT=e,tT?.sfx.beep(e<=0)),oT>=3&&($=`race`,oT=0)}else if($===`race`){sT<.05&&!fC.has(`s`)&&tT?.sfx.beep(!0),oT>.8&&oT<1&&Tw.show(``);for(let e of CT)!ST.has(e.en)&&Q.bike.s>e.s&&Q.bike.s<e.s+60&&(ST.add(e.en),Tw.name(e.en,e.th));sT+=n}let a=!gE&&!ww.enabled&&($===`countdown`||$===`race`||$===`finished`);a&&r.shout&&fD(),a&&pD(n,r),a&&$!==`countdown`&&xw.update(n,Q.bike.s,hw.map(e=>e.bike),Q.bike),bw.update(gE?0:n,$===`menu`||ww.enabled?lw.position:Q.bike.pos,hw.map(e=>e.bike),lw.getWorldDirection(TE));let o=Sw.update(gE?0:n,$===`race`&&Q.finished===void 0?Q.bike:null);if(o&&(tT?.sfx.coconut(Sw.collected),Tw.bumpCoconuts(),Q.bike.boost=Math.min(1,Q.bike.boost+.035*o),vw.sparkle(new H(Q.bike.pos.x,Q.bike.pos.y+1,Q.bike.pos.z),[.5,1.5,.25],6)),$===`race`&&Q.finished!==void 0&&($=`finished`,oT=0,Tw.show(`FINISH!`,n7(Q.finished)),setTimeout(()=>{$===`finished`&&(Tw.show(``),fE())},2200)),Q.bike.cleanLanding>0&&($===`race`&&Tw.toast(`Clean landing: free speed`),Q.bike.cleanLanding=0),a){cD(),$===`race`&&yw.update(n);for(let e of hw)vw.ride(e.bike,n,e===Q||e.bike.pos.distanceTo(lw.position)<45);vw.skid(Q.bike)}if(vw.update(gE?0:n),tT){let e=Q.bike,t=$!==`menu`;tT.sfx.update(n,t?e.speed:0,e.onGround,e.offRoad,r.pedal>0,t?gn.clamp((4500-e.s)/600,.15,1):1,t&&$!==`paused`?e.drift:0,t?e.boosting:0),e.lastLanding>4&&(tT.sfx.thump(e.lastLanding/12),e.lastLanding=0)}if($!==`paused`)for(let e of hw)cS(e,Math.max(n,1/240),lw.position,aw.top);if(vE)lw.position.copy(vE.from),lw.lookAt(vE.to),lw.fov=60,lw.updateProjectionMatrix();else if($===`menu`&&fT)gD(n);else if($===`intro`&&yT){let e=gn.smootherstep(hT/vT,0,1);lw.position.copy(yT.p.getPoint(e));let t=by(iw,lw.position.x,lw.position.z)+1.2;lw.position.y<t&&(lw.position.y=t),lw.lookAt(yT.l.getPoint(e)),lw.fov=48+e*12,lw.updateProjectionMatrix()}else ww.enabled?ww.update(n):Cw.update(n,Q.bike,(e,t)=>by(iw,e,t));if(aD*=Math.exp(-n*4),$!==`menu`&&(ow.fade=0),ow.hit=aD+Q.bike.boosting*.1*Number($===`race`),ow.speed=$===`race`||$===`finished`?gn.clamp((Q.bike.speed-13)/20,0,.8)+Q.bike.boosting*.22:0,aw.update(n,lw,ww.enabled||$===`menu`?lw.position:Q.bike.pos),function(e){let t=document.getElementById(`touchpad`);t&&t.classList.contains(`riding`)!==e&&(t.classList.toggle(`riding`,e),f5())}($===`countdown`||$===`race`||$===`finished`&&!eT.open),$!==`menu`){let e=[...hw].sort((e,t)=>(e.finished??1e9)-(t.finished??1e9)||t.bike.s-e.bike.s),t=e.indexOf(Q)+1,n=e=>`#${e.toString(16).padStart(6,`0`)}`;Tw.update({speed:Q.bike.speed,time:sT,s:Q.bike.s,nuts:Sw.collected,boost:Q.bike.boost,boosting:Q.bike.boosting,score:yw.score,mult:yw.mult,heat:yw.heat,dots:[...mw.filter(()=>Z.rivals).map(e=>({x:e.bike.pos.x,z:e.bike.pos.z,me:!1})),{x:Q.bike.pos.x,z:Q.bike.pos.z,me:!0}],place:Z.rivals?t:void 0,of:hw.length,rows:Z.rivals?e.map((e,t)=>({n:t+1,name:e===Q?dC(aC()||`You`):e.name,gap:Q.bike.s-e.bike.s,me:e===Q,col:n(e.model.colours.jersey)})):[]})}if($!==`menu`){lw.updateMatrixWorld(),EE.setFromProjectionMatrix(eD.multiplyMatrices(lw.projectionMatrix,lw.matrixWorldInverse));for(let e of hw)tD.center.copy(e.model.root.position),e.model.root.visible=EE.intersectsSphere(tD)||tD.center.distanceTo(lw.position)<9}($===`race`||$===`finished`||$===`countdown`)&&Ew.update(gE?0:n,hw,Q,lw,$===`race`&&Q.finished===void 0&&Z.rivals),mC.info.reset(),ow.render(sw,lw,e/1e3);let s=performance.now()-t;SD(n,s),SE&&$===`race`&&CE.push([e,s,ow.info.tris]),requestAnimationFrame(TD)}mC.compile(sw,lw),ew(1);var ED=await SC.run();ED!==`again`&&requestAnimationFrame(e=>{rD=e,TD(e),ED&&eE(ED),setTimeout(()=>wC.classList.add(`done`),120)}),Object.assign(window,{__gl:mC,__scene:sw,__renderInfo:()=>ow.info}),Object.assign(window,{__state:{ready:!0,length:cw.length,shortcuts:aw.shortcuts.map(e=>[Math.round(e.a),Math.round(e.b)]),kickers:aw.kickers.length},__game:{player:Q.bike,style:yw,route:cw,scene:sw,traffic:xw,coconuts:Sw,crowd:bw,kickers:aw.kickers,ground:Q.ground,buildings:aw.buildings,phase:()=>$,frames:CE,sharp:()=>_C,detail:Y,get riders(){return hw},scrap:(e,t,n)=>{gE=!0;let r=Q.bike,i=mw[0],a=mw[1];for(let[e,t]of[[i,1.5],[a,-1.7]])aT(e,r.s+.2,t),C7(e.fight);C7(Q.fight),(e===`punch`||e===`kick`)&&(Q.fight.swing={kind:e,side:t,t:n,dur:1,done:!0,at:null},(t>0?i:a).fight.flinch=+(n>.4),(t>0?i:a).fight.flinchSide=t),e===`fall`&&(i.bike.crashed=1-n,i.fight.fall=1-n,i.fight.fallDur=1,i.fight.fallSide=t),e===`fist`&&(Q.fight.shout=9,Ew.say(Q,`go`,!0));let o=cw.tangentAt(r.s),s=e===`fall`?i.bike.pos:r.pos;vE={from:new H(s.x+o.x*3.4+r.right.x*1.6,s.y+1.5+o.y*3.4,s.z+o.z*3.4+r.right.z*1.6),to:new H(s.x,s.y+.8,s.z)},Tw.setVisible(e===`fist`)},wheels:(e=[`road`,`terrain`,`sideroad`],t=[-3.2,-1.1,0,1.6,3.4,4.8])=>{let n=new uh,r=new H(0,-1,0),i=[],a=new Set(e);sw.traverse(e=>{a.has(e.name)&&i.push(e)}),sw.updateMatrixWorld(!0);let o=[],s=9,c=-9,l=0,u=new H;for(let e=30;e<cw.length-30;e+=23)for(let a of t){aT(Q,e,a),Q.bike.lean=0,cS(Q,1/60,void 0,aw.top),Q.model.root.updateMatrixWorld(!0);for(let t of Q.model.wheels){t.getWorldPosition(u);let d=t.position.y-Q.model.pose.comp;n.set(u.clone().setY(u.y+3),r);let f=n.intersectObjects(i,!0)[0];if(!f)continue;let p=u.y-d-f.point.y;l++,s=Math.min(s,p),c=Math.max(c,p),Math.abs(p)>.06&&o.push(`${Math.round(e)}/${a}: ${p.toFixed(2)}`)}}let d=[];for(let e of aw.shortcuts){let t=9,a=-9;for(let o=3;o<e.route.length-3;o+=1.7){let s=e.route.pointAt(o),c=e.route.tangentAt(o);if(Q.bike.place(s.clone().setY(by(iw,s.x,s.z)),Math.atan2(c.x,c.z)),Q.bike.s=e.a+(e.b-e.a)*o/e.route.length,!aw.kickers.some(e=>Math.hypot(e.x-s.x,e.z-s.z)<3.5)){cS(Q,1/60,void 0,aw.top),Q.model.root.updateMatrixWorld(!0);for(let e of Q.model.wheels){e.getWorldPosition(u),n.set(u.clone().setY(u.y+3),r);let o=n.intersectObjects(i,!0)[0];if(o){let n=u.y-(e.position.y-Q.model.pose.comp)-o.point.y;t=Math.min(t,n),a=Math.max(a,n)}}}}d.push(`${t.toFixed(2)}..${a.toFixed(2)}`)}return{checked:l,lowest:+s.toFixed(3),highest:+c.toFixed(3),off:o.length,where:o.slice(0,16),cuts:d}},step:(e,t={})=>{let n={...wE,...t};for(let t=0;t<e;t+=xE)Q.bike.step(xE,n,Q.ground);let r=Q.bike;return{s:r.s,speed:r.speed,y:r.pos.y,air:!r.onGround}},autoride:(e=900,t=!1,n=!1)=>{Z.rivals=t,TT(),$===`intro`&&xT(),$=`race`;let r=0;xw.impacts=0;let i=0,a=0,o=0,s=0,c=0,l=0,u=!1,d=!1,f={skill:1,aggression:n?.9:0,lineOffset:0,cornerSpeed:9};for(Q.ai=f;i<e&&hw.some(e=>e.finished===void 0);){sT=i,Q.bike.arcade=!1;let e=n?oS(Q,cw,aw.shortcuts,0,(e,t)=>xw.avoid(e,t)):c7(Q.bike,cw,f,xw.avoid(Q.bike,0));nD=xE,pD(0,e),xw.update(xE,Q.bike.s,hw.map(e=>e.bike),Q.bike),Sw.update(xE,Q.finished===void 0?Q.bike:null);let p=Q.bike;for(let e of xw.list)e.obj.position.distanceTo(p.pos)<2.2&&r++;if(Q.finished===void 0&&(a=Math.max(a,p.speed),!p.onGround&&!u&&o++,p.onGround||(s=Math.max(s,p.airTime)),p.crashed>0&&!d&&l++,u=!p.onGround,d=p.crashed>0,p.offRoad>.5&&(c+=xE)),i+=xE,Q.finished!==void 0&&!t)break}return Q.ai=void 0,{time:Q.finished??i,finished:Q.finished!==void 0,coconuts:`${Sw.collected}/${Sw.total}`,trafficContactFrames:r,trafficImpacts:xw.impacts,vmaxKmh:a*3.6,airs:o,airMax:s,offRoadSec:c,crashes:l,field:hw.map(e=>({name:e.name,time:e.finished??null,s:Math.round(e.bike.s)}))}}}});