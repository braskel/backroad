(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var ir=1e3,ys=1001,ml=1002,du=1003,i=1004,a=1005,o=1006,s=1007,c=1008,l=1009,u=1010,d=1011,f=1012,p=1013,m=1014,h=1015,g=1016,_=1017,v=1018,y=1020,b=35902,x=35899,S=1021,C=1022,w=1023,T=1026,E=1027,D=1028,O=1029,ee=1030,k=1031,A=1033,j=33776,M=33777,N=33778,P=33779,te=35840,ne=35841,F=35842,re=35843,ie=36196,ae=37492,oe=37496,se=37488,ce=37489,le=37490,ue=37491,de=37808,fe=37809,pe=37810,me=37811,he=37812,ge=37813,_e=37814,ve=37815,ye=37816,be=37817,xe=37818,Se=37819,Ce=37820,we=37821,Te=36492,Ee=36494,et=36495,tt=36283,nt=36284,rt=36285,it=36286,at=2300,ot=2301,st=2302,ct=2303,I=2400,lt=2401,ut=2402,dt=3200,ft=`srgb`,L=`srgb-linear`,pt=`linear`,mt=`srgb`,ht=7680,gt=35044,_t=35048,vt=2e3;function yt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var bt={};function xt(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function St(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function R(...e){e=St(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function z(...e){e=St(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Ct(...e){let t=e.join(` `);t in bt||(bt[t]=!0,R(...e))}var wt={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},Tt=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},Et=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),en=Math.PI/180,tn=180/Math.PI;function nn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(Et[e&255]+Et[e>>8&255]+Et[e>>16&255]+Et[e>>24&255]+`-`+Et[t&255]+Et[t>>8&255]+`-`+Et[t>>16&15|64]+Et[t>>24&255]+`-`+Et[n&63|128]+Et[n>>8&255]+`-`+Et[n>>16&255]+Et[n>>24&255]+Et[r&255]+Et[r>>8&255]+Et[r>>16&255]+Et[r>>24&255]).toLowerCase()}function rn(e,t,n){return Math.max(t,Math.min(n,e))}function an(e,t,n){return(1-n)*e+n*t}function on(e){return 2**Math.floor(Math.log2(e))}function sn(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function cn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=sn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function ln(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=sn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var B=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=rn(this.x,e.x,t.x),this.y=rn(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=rn(this.x,e,t),this.y=rn(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},un=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:R(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(fn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(fn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=rn(this.x,e.x,t.x),this.y=rn(this.y,e.y,t.y),this.z=rn(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=rn(this.x,e,t),this.y=rn(this.y,e,t),this.z=rn(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return dn.copy(this).projectOnVector(e),this.sub(dn)}reflect(e){return this.sub(dn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},dn=new V,fn=new un,H=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Ct(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(pn.makeScale(e,t)),this}rotate(e){return Ct(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(pn.makeRotation(-e)),this}translate(e,t){return Ct(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(pn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},pn=new H,mn=new H().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hn=new H().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),gn=function(){let e={enabled:!0,workingColorSpace:L,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=_n(e.r),e.g=_n(e.g),e.b=_n(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=vn(e.r),e.g=vn(e.g),e.b=vn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?pt:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[L]:{primaries:t,whitePoint:r,transfer:pt,toXYZ:mn,fromXYZ:hn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ft},outputColorSpaceConfig:{drawingBufferColorSpace:ft}},[ft]:{primaries:t,whitePoint:r,transfer:mt,toXYZ:mn,fromXYZ:hn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ft}}}),e}();function _n(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function vn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var yn,bn=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{yn===void 0&&(yn=yt(`canvas`)),yn.width=e.width,yn.height=e.height;let t=yn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=yn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=yt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=_n(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(_n(t[e]/255)*255):t[e]=_n(t[e]);return{data:t,width:e.width,height:e.height}}return R(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},xn=0,Sn=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:xn++}),this.uuid=nn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Cn(r[t].image)):e.push(Cn(r[t]))}else e=Cn(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Cn(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?bn.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(R(`Texture: Unable to serialize Texture.`),{})}var wn=0,Tn=new V,En=class e extends Tt{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=ys,i=ys,a=o,s=c,u=w,d=l,f=e.DEFAULT_ANISOTROPY,p=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wn++}),this.uuid=nn(),this.name=``,this.source=new Sn(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=s,this.anisotropy=f,this.format=u,this.internalFormat=null,this.type=d,this.offset=new B(0,0),this.repeat=new B(1,1),this.center=new B(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new H,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Tn).x}get height(){return this.source.getSize(Tn).y}get depth(){return this.source.getSize(Tn).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){R(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?R(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ir:e.x-=Math.floor(e.x);break;case ys:e.x=e.x<0?0:1;break;case ml:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case ir:e.y-=Math.floor(e.y);break;case ys:e.y=e.y<0?0:1;break;case ml:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};En.DEFAULT_IMAGE=null,En.DEFAULT_MAPPING=300,En.DEFAULT_ANISOTROPY=1;var er=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=rn(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=rn(this.x,e.x,t.x),this.y=rn(this.y,e.y,t.y),this.z=rn(this.z,e.z,t.z),this.w=rn(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=rn(this.x,e,t),this.y=rn(this.y,e,t),this.z=rn(this.z,e,t),this.w=rn(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},tr=class extends Tt{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:o,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new er(0,0,e,t),this.scissorTest=!1,this.viewport=new er(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new En({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:o,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Sn(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},nr=class extends tr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},rr=class extends En{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=du,this.minFilter=du,this.wrapR=ys,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},e=class extends En{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=du,this.minFilter=du,this.wrapR=ys,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},ar=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/or.setFromMatrixColumn(e,0).length(),i=1/or.setFromMatrixColumn(e,1).length(),a=1/or.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(cr,e,lr)}lookAt(e,t,n){let r=this.elements;return fr.subVectors(e,t),fr.lengthSq()===0&&(fr.z=1),fr.normalize(),ur.crossVectors(n,fr),ur.lengthSq()===0&&(Math.abs(n.z)===1?fr.x+=1e-4:fr.z+=1e-4,fr.normalize(),ur.crossVectors(n,fr)),ur.normalize(),dr.crossVectors(fr,ur),r[0]=ur.x,r[4]=dr.x,r[8]=fr.x,r[1]=ur.y,r[5]=dr.y,r[9]=fr.y,r[2]=ur.z,r[6]=dr.z,r[10]=fr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],ee=r[2],k=r[6],A=r[10],j=r[14],M=r[3],N=r[7],P=r[11],te=r[15];return i[0]=a*x+o*T+s*ee+c*M,i[4]=a*S+o*E+s*k+c*N,i[8]=a*C+o*D+s*A+c*P,i[12]=a*w+o*O+s*j+c*te,i[1]=l*x+u*T+d*ee+f*M,i[5]=l*S+u*E+d*k+f*N,i[9]=l*C+u*D+d*A+f*P,i[13]=l*w+u*O+d*j+f*te,i[2]=p*x+m*T+h*ee+g*M,i[6]=p*S+m*E+h*k+g*N,i[10]=p*C+m*D+h*A+g*P,i[14]=p*w+m*O+h*j+g*te,i[3]=_*x+v*T+y*ee+b*M,i[7]=_*S+v*E+y*k+b*N,i[11]=_*C+v*D+y*A+b*P,i[15]=_*w+v*O+y*j+b*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,ee=_*O-v*D+y*E+b*T-x*w+S*C;if(ee===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/ee;return e[0]=(o*O-s*D+c*E)*k,e[1]=(r*D-n*O-i*E)*k,e[2]=(m*S-h*x+g*b)*k,e[3]=(d*x-u*S-f*b)*k,e[4]=(s*T-a*O-c*w)*k,e[5]=(t*O-r*T+i*w)*k,e[6]=(h*y-p*S-g*v)*k,e[7]=(l*S-d*y+f*v)*k,e[8]=(a*D-o*T+c*C)*k,e[9]=(n*T-t*D-i*C)*k,e[10]=(p*x-m*y+g*_)*k,e[11]=(u*y-l*x-f*_)*k,e[12]=(o*w-a*E-s*C)*k,e[13]=(t*E-n*w+r*C)*k,e[14]=(m*v-p*b-h*_)*k,e[15]=(l*b-u*v+d*_)*k,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=or.set(r[0],r[1],r[2]).length(),o=or.set(r[4],r[5],r[6]).length(),s=or.set(r[8],r[9],r[10]).length();i<0&&(a=-a),sr.copy(this);let c=1/a,l=1/o,u=1/s;return sr.elements[0]*=c,sr.elements[1]*=c,sr.elements[2]*=c,sr.elements[4]*=l,sr.elements[5]*=l,sr.elements[6]*=l,sr.elements[8]*=u,sr.elements[9]*=u,sr.elements[10]*=u,t.setFromRotationMatrix(sr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=vt,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=vt,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},or=new V,sr=new ar,cr=new V(0,0,0),lr=new V(1,1,1),ur=new V,dr=new V,fr=new V,pr=new ar,mr=new un,hr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(rn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-rn(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(rn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-rn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(rn(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-rn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:R(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return pr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(pr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return mr.setFromEuler(this),this.setFromQuaternion(mr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};hr.DEFAULT_ORDER=`XYZ`;var gr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},_r=0,vr=new V,yr=new un,br=new ar,xr=new V,Sr=new V,Cr=new V,wr=new un,Tr=new V(1,0,0),Er=new V(0,1,0),ei=new V(0,0,1),ti={type:`added`},ni={type:`removed`},ri={type:`childadded`,child:null},ii={type:`childremoved`,child:null},ai=!0,oi=!0,si=class e extends Tt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_r++}),this.uuid=nn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new V,n=new hr,r=new un,i=new V(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ar},normalMatrix:{value:new H}}),this.matrix=new ar,this.matrixWorld=new ar,this.matrixAutoUpdate=ai,this.matrixWorldAutoUpdate=oi,this.matrixWorldNeedsUpdate=!1,this.layers=new gr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return yr.setFromAxisAngle(e,t),this.quaternion.multiply(yr),this}rotateOnWorldAxis(e,t){return yr.setFromAxisAngle(e,t),this.quaternion.premultiply(yr),this}rotateX(e){return this.rotateOnAxis(Tr,e)}rotateY(e){return this.rotateOnAxis(Er,e)}rotateZ(e){return this.rotateOnAxis(ei,e)}translateOnAxis(e,t){return vr.copy(e).applyQuaternion(this.quaternion),this.position.add(vr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Tr,e)}translateY(e){return this.translateOnAxis(Er,e)}translateZ(e){return this.translateOnAxis(ei,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(br.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?xr.copy(e):xr.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Sr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?br.lookAt(Sr,xr,this.up):br.lookAt(xr,Sr,this.up),this.quaternion.setFromRotationMatrix(br),r&&(br.extractRotation(r.matrixWorld),yr.setFromRotationMatrix(br),this.quaternion.premultiply(yr.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?z(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ti),ri.child=e,this.dispatchEvent(ri),ri.child=null):z(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ni),ii.child=e,this.dispatchEvent(ii),ii.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),br.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),br.multiply(e.parent.matrixWorld)),e.applyMatrix4(br),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ti),ri.child=e,this.dispatchEvent(ri),ri.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sr,e,Cr),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sr,wr,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ct(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ai}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Ct(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ai=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ct(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),oi}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Ct(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),oi=e}};si.DEFAULT_UP=new V(0,1,0);var ci=class extends si{constructor(){super(),this.isGroup=!0,this.type=`Group`}},li={type:`move`},ui=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ci,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ci,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ci,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(li)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ci;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},di={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},fi={h:0,s:0,l:0},pi={h:0,s:0,l:0};function mi(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var hi=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ft){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,gn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=gn.workingColorSpace){return this.r=e,this.g=t,this.b=n,gn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=gn.workingColorSpace){if(e=function(e,t){return(e%t+t)%t}(e,1),t=rn(t,0,1),n=rn(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=mi(i,r,e+1/3),this.g=mi(i,r,e),this.b=mi(i,r,e-1/3)}return gn.colorSpaceToWorking(this,r),this}setStyle(e,t=ft){function n(t){t!==void 0&&parseFloat(t)<1&&R(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:R(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);R(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ft){let n=di[e.toLowerCase()];return n===void 0?R(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=_n(e.r),this.g=_n(e.g),this.b=_n(e.b),this}copyLinearToSRGB(e){return this.r=vn(e.r),this.g=vn(e.g),this.b=vn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ft){return gn.workingToColorSpace(gi.copy(this),e),Math.round(rn(gi.r*255,0,255))*65536+Math.round(rn(gi.g*255,0,255))*256+Math.round(rn(gi.b*255,0,255))}getHexString(e=ft){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=gn.workingColorSpace){gn.workingToColorSpace(gi.copy(this),t);let n=gi.r,r=gi.g,i=gi.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=gn.workingColorSpace){return gn.workingToColorSpace(gi.copy(this),t),e.r=gi.r,e.g=gi.g,e.b=gi.b,e}getStyle(e=ft){gn.workingToColorSpace(gi.copy(this),e);let t=gi.r,n=gi.g,r=gi.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(fi),this.setHSL(fi.h+e,fi.s+t,fi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(fi),e.getHSL(pi),fi.s===0&&(fi.h=pi.h),pi.s===0&&(pi.h=fi.h);let n=an(fi.h,pi.h,t),r=an(fi.s,pi.s,t),i=an(fi.l,pi.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},gi=new hi;hi.NAMES=di;var _i=class extends si{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hr,this.environmentIntensity=1,this.environmentRotation=new hr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},vi=new V,yi=new V,bi=new V,xi=new V,Si=new V,Ci=new V,wi=new V,Ti=new V,Ei=new V,ea=new V,ta=new er,na=new er,ra=new er,ia=class e{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),vi.subVectors(e,t),r.cross(vi);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){vi.subVectors(r,t),yi.subVectors(n,t),bi.subVectors(e,t);let a=vi.dot(vi),o=vi.dot(yi),s=vi.dot(bi),c=yi.dot(yi),l=yi.dot(bi),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,xi)!==null&&xi.x>=0&&xi.y>=0&&xi.x+xi.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,xi)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,xi.x),s.addScaledVector(a,xi.y),s.addScaledVector(o,xi.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return ta.setScalar(0),na.setScalar(0),ra.setScalar(0),ta.fromBufferAttribute(e,t),na.fromBufferAttribute(e,n),ra.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ta,i.x),a.addScaledVector(na,i.y),a.addScaledVector(ra,i.z),a}static isFrontFacing(e,t,n,r){return vi.subVectors(n,t),yi.subVectors(e,t),vi.cross(yi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return vi.subVectors(this.c,this.b),yi.subVectors(this.a,this.b),vi.cross(yi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Si.subVectors(r,n),Ci.subVectors(i,n),Ti.subVectors(e,n);let s=Si.dot(Ti),c=Ci.dot(Ti);if(s<=0&&c<=0)return t.copy(n);Ei.subVectors(e,r);let l=Si.dot(Ei),u=Ci.dot(Ei);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Si,a);ea.subVectors(e,i);let f=Si.dot(ea),p=Ci.dot(ea);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Ci,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return wi.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(wi,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Si,a).addScaledVector(Ci,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},aa=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(sa.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(sa.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=sa.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,sa):sa.fromBufferAttribute(r,t),sa.applyMatrix4(e.matrixWorld),this.expandByPoint(sa);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ca.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ca.copy(e.boundingBox)),ca.applyMatrix4(e.matrixWorld),this.union(ca)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,sa),sa.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ha),ga.subVectors(this.max,ha),la.subVectors(e.a,ha),ua.subVectors(e.b,ha),da.subVectors(e.c,ha),!ba(ya,la,ua,da,ga)))return!1;fa.subVectors(ua,la),pa.subVectors(da,ua),ma.subVectors(la,da);let t=[0,-fa.z,fa.y,0,-pa.z,pa.y,0,-ma.z,ma.y,fa.z,0,-fa.x,pa.z,0,-pa.x,ma.z,0,-ma.x,-fa.y,fa.x,0,-pa.y,pa.x,0,-ma.y,ma.x,0];return ba(t,la,ua,da,ga)?(_a.crossVectors(fa,pa),t=[_a.x,_a.y,_a.z],ba(t,la,ua,da,ga)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,sa).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(sa).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(oa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),oa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),oa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),oa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),oa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),oa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),oa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),oa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(oa)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},oa=[new V,new V,new V,new V,new V,new V,new V,new V],sa=new V,ca=new aa,la=new V,ua=new V,da=new V,fa=new V,pa=new V,ma=new V,ha=new V,ga=new V,_a=new V,va=new V,ya=[1,0,0,0,1,0,0,0,1];function ba(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){va.fromArray(e,a);let o=i.x*Math.abs(va.x)+i.y*Math.abs(va.y)+i.z*Math.abs(va.z),s=t.dot(va),c=n.dot(va),l=r.dot(va);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var xa=new V,Sa=new B,Ca=0,wa=class extends Tt{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ca++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=gt,this.updateRanges=[],this.gpuType=h,this.version=0,this._normalizationScale=e===void 0?void 0:sn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Sa.fromBufferAttribute(this,t),Sa.applyMatrix3(e),this.setXY(t,Sa.x,Sa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)xa.fromBufferAttribute(this,t),xa.applyMatrix3(e),this.setXYZ(t,xa.x,xa.y,xa.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)xa.fromBufferAttribute(this,t),xa.applyMatrix4(e),this.setXYZ(t,xa.x,xa.y,xa.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)xa.fromBufferAttribute(this,t),xa.applyNormalMatrix(e),this.setXYZ(t,xa.x,xa.y,xa.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)xa.fromBufferAttribute(this,t),xa.transformDirection(e),this.setXYZ(t,xa.x,xa.y,xa.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?cn(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?ln(e,this.array):Math.round(e*t)}},Ta=class extends wa{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Ea=class extends wa{constructor(e,t,n){super(new Uint32Array(e),t,n)}},eo=class extends wa{constructor(e,t,n){super(new Float32Array(e),t,n)}},to=new aa,no=new V,ro=new V,io=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?to.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;no.subVectors(e,this.center);let t=no.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(no,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ro.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(no.copy(e.center).add(ro)),this.expandByPoint(no.copy(e.center).sub(ro)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ao=0,oo=new ar,so=new si,co=new V,lo=new aa,uo=new aa,fo=new V,po=new V,mo=new V,ho=class e extends Tt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ao++}),this.uuid=nn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?Ea:Ta)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new H().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return oo.makeRotationFromQuaternion(e),this.applyMatrix4(oo),this}rotateX(e){return oo.makeRotationX(e),this.applyMatrix4(oo),this}rotateY(e){return oo.makeRotationY(e),this.applyMatrix4(oo),this}rotateZ(e){return oo.makeRotationZ(e),this.applyMatrix4(oo),this}translate(e,t,n){return oo.makeTranslation(e,t,n),this.applyMatrix4(oo),this}scale(e,t,n){return oo.makeScale(e,t,n),this.applyMatrix4(oo),this}lookAt(e){return so.lookAt(e),so.updateMatrix(),this.applyMatrix4(so.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(co).negate(),this.translate(co.x,co.y,co.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new eo(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&R(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new aa);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)z(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];lo.setFromBufferAttribute(n),this.morphTargetsRelative?(po.addVectors(this.boundingBox.min,lo.min),mo.addVectors(this.boundingBox.max,lo.max),this.boundingBox.expandByPoint(po),this.boundingBox.expandByPoint(mo)):(this.boundingBox.expandByPoint(lo.min),this.boundingBox.expandByPoint(lo.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&z(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new io);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)z(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new V,1/0);else if(e){let n=this.boundingSphere.center;if(lo.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];uo.setFromBufferAttribute(n),this.morphTargetsRelative?(po.addVectors(lo.min,uo.min),mo.addVectors(lo.max,uo.max),lo.expandByPoint(po),lo.expandByPoint(mo)):(lo.expandByPoint(uo.min),lo.expandByPoint(uo.max))}lo.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)fo.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(fo));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)fo.fromBufferAttribute(a,t),o&&(co.fromBufferAttribute(e,t),fo.add(co)),r=Math.max(r,n.distanceToSquared(fo))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&z(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){z(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new wa(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new V,s[e]=new V;let l=new V,u=new V,d=new V,f=new B,p=new B,m=new B,h=new V,g=new V;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new V,b=new V,x=new V,S=new V;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new wa(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new V,i=new V,a=new V,o=new V,s=new V,c=new V,l=new V,u=new V;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)fo.fromBufferAttribute(e,t),fo.normalize(),e.setXYZ(t,fo.x,fo.y,fo.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new wa(a,r,i)}if(this.index===null)return R(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},go=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=gt,this.updateRanges=[],this.version=0,this.uuid=nn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=_o(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=_o(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function _o(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=nn()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var vo=new V,yo=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:sn(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)vo.fromBufferAttribute(this,t),vo.applyMatrix4(e),this.setXYZ(t,vo.x,vo.y,vo.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)vo.fromBufferAttribute(this,t),vo.applyNormalMatrix(e),this.setXYZ(t,vo.x,vo.y,vo.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)vo.fromBufferAttribute(this,t),vo.transformDirection(e),this.setXYZ(t,vo.x,vo.y,vo.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){xt(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new wa(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){xt(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?cn(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?ln(e,this.data.array):Math.round(e*t)}},bo=new V,xo=new V,So=new H,Co=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=bo.subVectors(n,t).cross(xo.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(bo),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||So.getNormalMatrix(e),r=this.coplanarPoint(bo).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},wo=0,To=class extends Tt{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wo++}),this.uuid=nn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new hi(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ht,this.stencilZFail=ht,this.stencilZPass=ht,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){R(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?R(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new hi().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new Co().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new B().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new B().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Eo=class extends To{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new hi(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},es,ts=new V,ns=new V,rs=new V,is=new B,as=new B,os=new ar,ss=new V,cs=new V,ls=new V,us=new B,ds=new B,fs=new B,ps=class extends si{constructor(e=new Eo){if(super(),this.isSprite=!0,this.type=`Sprite`,es===void 0){es=new ho;let e=new go(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);es.setIndex([0,1,2,0,2,3]),es.setAttribute(`position`,new yo(e,3,0,!1)),es.setAttribute(`uv`,new yo(e,2,3,!1))}this.geometry=es,this.material=e,this.center=new B(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&z(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),ns.setFromMatrixScale(this.matrixWorld),os.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),rs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ns.multiplyScalar(-rs.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;ms(ss.set(-.5,-.5,0),rs,a,ns,r,i),ms(cs.set(.5,-.5,0),rs,a,ns,r,i),ms(ls.set(.5,.5,0),rs,a,ns,r,i),us.set(0,0),ds.set(1,0),fs.set(1,1);let o=e.ray.intersectTriangle(ss,cs,ls,!1,ts);if(o===null&&(ms(cs.set(-.5,.5,0),rs,a,ns,r,i),ds.set(0,1),(o=e.ray.intersectTriangle(ss,ls,cs,!1,ts))===null))return;let s=e.ray.origin.distanceTo(ts);s<e.near||s>e.far||t.push({distance:s,point:ts.clone(),uv:ia.getInterpolation(ts,ss,cs,ls,us,ds,fs,new B),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function ms(e,t,n,r,i,a){is.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?as.copy(is):(as.x=a*is.x-i*is.y,as.y=i*is.x+a*is.y),e.copy(t),e.x+=as.x,e.y+=as.y,e.applyMatrix4(os)}var hs=new V,gs=new V,_s=new V,vs=new V,t=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,hs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=hs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(hs.copy(this.origin).addScaledVector(this.direction,t),hs.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){gs.copy(e).add(t).multiplyScalar(.5),_s.copy(t).sub(e).normalize(),vs.copy(this.origin).sub(gs);let i=e.distanceTo(t)*.5,a=-this.direction.dot(_s),o=vs.dot(this.direction),s=-vs.dot(_s),c=vs.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(gs).addScaledVector(_s,d),f}intersectSphere(e,t){if(e.radius<0)return null;hs.subVectors(e.center,this.origin);let n=hs.dot(this.direction),r=hs.dot(hs)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,hs)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,ee,k,A,j,M;if(y>=b&&y>=x?(w=s,D=u,k=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,ee=h,A=_,j=v):(S=l,C=c,T=f,E=d,O=h,ee=m,A=v,j=_)):b>=x?(w=c,D=d,k=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,ee=p,A=v,j=g):(S=s,C=l,T=u,E=f,O=p,ee=h,A=g,j=v)):(w=l,D=f,k=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,ee=m,A=g,j=_):(S=c,C=s,T=d,E=u,O=m,ee=p,A=_,j=g)),w===0)return null;let N=S/w,P=C/w,te=1/w,ne=T-N*D,F=E-P*D,re=O-N*k,ie=ee-P*k,ae=A-N*M,oe=j-P*M,se=ae*ie-oe*re,ce=ne*oe-F*ae,le=re*F-ie*ne;if(r){if(se<0||ce<0||le<0)return null}else if((se<0||ce<0||le<0)&&(se>0||ce>0||le>0))return null;let ue=se+ce+le;if(ue===0)return null;let de=te*(se*D+ce*k+le*M);return(ue>0?de<0:de>0)?null:this.at(de/ue,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},bs=class extends To{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new hi(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},xs=new ar,Ss=new t,Cs=new io,ws=new V,Ts=new V,Es=new V,ec=new V,tc=new V,nc=new V,rc=new V,ic=new B,ac=new B,oc=new B,sc=new er,cc=new er,lc=new V,uc=new V,dc=class extends si{constructor(e=new ho,t=new bs){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){cc.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(sc.fromBufferAttribute(a[e],t),o?cc.addScaledVector(sc,r):cc.addScaledVector(sc.sub(n),r))}n.add(cc)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Cs.copy(n.boundingSphere),Cs.applyMatrix4(i),Ss.copy(e.ray).recast(e.near),Cs.containsPoint(Ss.origin)===!1&&(Ss.intersectSphere(Cs,ws)===null||Ss.origin.distanceToSquared(ws)>(e.far-e.near)**2)||(xs.copy(i).invert(),Ss.copy(e.ray).applyMatrix4(xs),(n.boundingBox===null||Ss.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Ss)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=fc(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=fc(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=fc(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=fc(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function fc(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,Ts),e.getVertexAttribute(`position`,c,Es),e.getVertexAttribute(`position`,l,ec);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;uc.copy(s),uc.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(uc);return c<n.near||c>n.far?null:{distance:c,point:uc.clone(),object:e}}(e,t,n,r,Ts,Es,ec,lc);if(u){let t=new V;ia.getBarycoord(lc,Ts,Es,ec,t),i&&(e.getVertexAttribute(`uv`,s,ic),e.getVertexAttribute(`uv`,c,ac),e.getVertexAttribute(`uv`,l,oc),u.uv=new B().addScaledVector(ic,t.x).addScaledVector(ac,t.y).addScaledVector(oc,t.z)),a&&(e.getVertexAttribute(`uv1`,s,ic),e.getVertexAttribute(`uv1`,c,ac),e.getVertexAttribute(`uv1`,l,oc),u.uv1=new B().addScaledVector(ic,t.x).addScaledVector(ac,t.y).addScaledVector(oc,t.z)),o&&(e.getVertexAttribute(`normal`,s,tc),e.getVertexAttribute(`normal`,c,nc),e.getVertexAttribute(`normal`,l,rc),u.normal=new V().addScaledVector(tc,t.x).addScaledVector(nc,t.y).addScaledVector(rc,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new V,materialIndex:0};ia.getNormal(Ts,Es,ec,n.normal),u.face=n,u.barycoord=t}return u}var pc=class extends En{constructor(e=null,t=1,n=1,r,i,a,o,s,c=du,l=du,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},mc=class extends wa{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},hc=new ar,gc=new ar,_c=[],vc=new aa,yc=new ar,bc=new dc,xc=new io,Sc=class extends dc{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new mc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,yc)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new aa),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,hc),vc.copy(e.boundingBox).applyMatrix4(hc),this.boundingBox.union(vc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new io),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,hc),xc.copy(e.boundingSphere).applyMatrix4(hc),this.boundingSphere.union(xc)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(bc.geometry=this.geometry,bc.material=this.material,bc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xc.copy(this.boundingSphere),xc.applyMatrix4(n),e.ray.intersectsSphere(xc)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,hc),gc.multiplyMatrices(n,hc),bc.matrixWorld=gc,bc.raycast(e,_c);for(let e=0,n=_c.length;e<n;e++){let n=_c[e];n.instanceId=i,n.object=this,t.push(n)}_c.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new mc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new pc(new Float32Array(r*this.count),r,this.count,D,h));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Cc=new io,wc=new B(.5,.5),Tc=new V,Ec=class{constructor(e=new Co,t=new Co,n=new Co,r=new Co,i=new Co,a=new Co){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=vt,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Cc.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Cc.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Cc)}intersectsSprite(e){return Cc.center.set(0,0,0),Cc.radius=.7071067811865476+wc.distanceTo(e.center),Cc.applyMatrix4(e.matrixWorld),this.intersectsSphere(Cc)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Tc.x=r.normal.x>0?e.max.x:e.min.x,Tc.y=r.normal.y>0?e.max.y:e.min.y,Tc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Tc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},el=new ar,tl=class e{constructor(){this.coordinateSystem=vt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];el.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new Ec),n[e].setFromProjectionMatrix(el,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Ec),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},nl=class extends En{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},rl=class extends En{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},il=class extends En{constructor(e,t,n=m,r,i,a,o=du,s=du,c,l=T,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Sn(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},al=class extends il{constructor(e,t=m,n=301,r,i,a=du,o=du,s,c=T){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ol=class extends En{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},sl=class e extends ho{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new eo(c,3)),this.setAttribute(`normal`,new eo(l,3)),this.setAttribute(`uv`,new eo(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new V;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},cl=class e extends ho{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new V,r=new V,i=new V;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new V;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new V;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new V,t=new V,n=new V,r=new V,o=new B,s=new B,c=new B;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new eo(i,3)),this.setAttribute(`normal`,new eo(i.slice(),3)),this.setAttribute(`uv`,new eo(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},ll=class e extends cl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},ul=class e extends cl{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},dl=class e extends ho{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new eo(p,3)),this.setAttribute(`normal`,new eo(m,3)),this.setAttribute(`uv`,new eo(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},fl=class e extends ho{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new V,d=new V,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new eo(p,3)),this.setAttribute(`normal`,new eo(m,3)),this.setAttribute(`uv`,new eo(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function pl(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(hl(i))i.isRenderTargetTexture?(R(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(hl(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function n(e){let t={};for(let n=0;n<e.length;n++){let r=pl(e[n]);for(let e in r)t[e]=r[e]}return t}function hl(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function gl(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:gn.workingColorSpace}var _l={clone:pl,merge:n},vl=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,yl=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,bl=class extends To{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vl,this.fragmentShader=yl,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=pl(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new hi().setHex(r.value);break;case`v2`:this.uniforms[n].value=new B().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new V().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new er().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new H().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new ar().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},xl=class extends bl{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Sl=class extends To{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new hi(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new hi(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new B(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hr,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Cl=class extends To{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=dt,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},wl=class extends To{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Tl(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function El(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var eu=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},tu=class extends eu{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:I,endingEnd:I}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case lt:i=e,o=2*t-n;break;case ut:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case lt:a=e,s=2*n-t;break;case ut:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},nu=class extends eu{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},ru=class extends eu{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},iu=class extends eu{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=su(n,t,g,y,r);i[p]=au(x,o,_,b,m)}return i}};function au(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function ou(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function su(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=au(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=ou(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var cu=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Tl(t,this.TimeBufferType),this.values=Tl(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Tl(e.times,Array),values:Tl(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),El(e.settings)&&(n.settings={inTangents:Tl(e.settings.inTangents,Array),outTangents:Tl(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ru(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new nu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new tu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new iu(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case at:t=this.InterpolantFactoryMethodDiscrete;break;case ot:t=this.InterpolantFactoryMethodLinear;break;case st:t=this.InterpolantFactoryMethodSmooth;break;case ct:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return R(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return at;case this.InterpolantFactoryMethodLinear:return ot;case this.InterpolantFactoryMethodSmooth:return st;case this.InterpolantFactoryMethodBezier:return ct}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;El(this.settings)&&(lu(this.settings.inTangents,e),lu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;El(this.settings)&&(uu(this.settings.inTangents,e),uu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(z(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(z(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){z(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){z(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){z(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===st,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,El(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function lu(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function uu(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}cu.prototype.ValueTypeName=``,cu.prototype.TimeBufferType=Float32Array,cu.prototype.ValueBufferType=Float32Array,cu.prototype.DefaultInterpolation=ot;var r=class extends cu{constructor(e,t,n){super(e,t,n)}};r.prototype.ValueTypeName=`bool`,r.prototype.ValueBufferType=Array,r.prototype.DefaultInterpolation=at,r.prototype.InterpolantFactoryMethodLinear=void 0,r.prototype.InterpolantFactoryMethodSmooth=void 0;var fu=class extends cu{constructor(e,t,n,r){super(e,t,n,r)}};fu.prototype.ValueTypeName=`color`;var pu=class extends cu{constructor(e,t,n,r){super(e,t,n,r)}};pu.prototype.ValueTypeName=`number`;var mu=class extends eu{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)un.slerpFlat(i,0,a,c-o,a,c,s);return i}},hu=class extends cu{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new mu(this.times,this.values,this.getValueSize(),e)}};hu.prototype.ValueTypeName=`quaternion`,hu.prototype.InterpolantFactoryMethodSmooth=void 0;var gu=class extends cu{constructor(e,t,n){super(e,t,n)}};gu.prototype.ValueTypeName=`string`,gu.prototype.ValueBufferType=Array,gu.prototype.DefaultInterpolation=at,gu.prototype.InterpolantFactoryMethodLinear=void 0,gu.prototype.InterpolantFactoryMethodSmooth=void 0;var _u=class extends cu{constructor(e,t,n,r){super(e,t,n,r)}};_u.prototype.ValueTypeName=`vector`;var vu={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(yu(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!yu(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function yu(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var bu=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},xu=class{constructor(e){this.manager=e===void 0?bu:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};xu.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var Su=new WeakMap,Cu=class extends xu{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=vu.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=Su.get(a);e===void 0&&(e=[],Su.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=yt(`img`);function s(){l(),t&&t(this);let n=Su.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}Su.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),vu.remove(`image:${e}`);let n=Su.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}Su.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),vu.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},wu=class extends xu{constructor(e){super(e)}load(e,t,n,r){let i=new En,a=new Cu(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},Tu=class extends si{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new hi(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Eu=class extends Tu{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(si.DEFAULT_UP),this.updateMatrix(),this.groundColor=new hi(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},ed=new ar,td=new V,nd=new V,rd=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new B(512,512),this.mapType=l,this.map=null,this.mapPass=null,this.matrix=new ar,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ec,this._frameExtents=new B(1,1),this._viewportCount=1,this._viewports=[new er(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;td.setFromMatrixPosition(e.matrixWorld),t.position.copy(td),nd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(nd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){ed.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(ed,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(ed)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},id=new V,ad=new un,od=new V,sd=class extends si{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new ar,this.projectionMatrix=new ar,this.projectionMatrixInverse=new ar,this.coordinateSystem=vt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(id,ad,od),od.x===1&&od.y===1&&od.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(id,ad,od.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(id,ad,od),od.x===1&&od.y===1&&od.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(id,ad,od.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},cd=new V,ld=new B,ud=new B,dd=class extends sd{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=tn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(en*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return tn*2*Math.atan(Math.tan(en*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){cd.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(cd.x,cd.y).multiplyScalar(-e/cd.z),cd.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(cd.x,cd.y).multiplyScalar(-e/cd.z)}getViewSize(e,t){return this.getViewBounds(e,ld,ud),t.subVectors(ud,ld)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(en*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},fd=class extends rd{constructor(){super(new dd(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=tn*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},pd=class extends Tu{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(si.DEFAULT_UP),this.updateMatrix(),this.target=new si,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new fd}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},md=class extends sd{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},hd=class extends rd{constructor(){super(new md(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},gd=class extends Tu{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(si.DEFAULT_UP),this.updateMatrix(),this.target=new si,this.shadow=new hd}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},_d=class extends ho{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},vd=-90,yd=1,bd=class extends si{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new dd(vd,yd,e,t);r.layers=this.layers,this.add(r);let i=new dd(vd,yd,e,t);i.layers=this.layers,this.add(i);let a=new dd(vd,yd,e,t);a.layers=this.layers,this.add(a);let o=new dd(vd,yd,e,t);o.layers=this.layers,this.add(o);let s=new dd(vd,yd,e,t);s.layers=this.layers,this.add(s);let c=new dd(vd,yd,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},xd=class extends dd{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Sd=RegExp(`[\\[\\]\\.:\\/]`,`g`),Cd=`[^\\[\\]\\.:\\/]`,wd=`((?:WC+[\\/:])*)`.replace(`WC`,Cd),Td=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Cd),Ed=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Cd),ef=RegExp(`^`+wd+`([^\\[\\]:\\/]+)?`+Td+Ed+`$`),tf=[`material`,`materials`,`bones`,`map`],nf=[`__proto__`,`constructor`,`prototype`],rf=class{constructor(e,t,n){let r=n||af.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},af=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Sd,``)}static parseTrackName(e){let t=ef.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);tf.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){R(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(nf.includes(r)||nf.includes(n.objectIndex)||nf.includes(i)||nf.includes(a)){z(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){z(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){z(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){z(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){z(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){z(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){z(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){z(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){z(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){z(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){z(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){z(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};function of(e,t,n,r){let i=function(e){switch(e){case l:case u:return{byteLength:1,components:1};case f:case d:case g:return{byteLength:2,components:1};case _:case v:return{byteLength:2,components:4};case m:case p:case h:return{byteLength:4,components:1};case b:case x:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case S:return e*t;case D:case O:return e*t/i.components*i.byteLength;case ee:case k:return e*t*2/i.components*i.byteLength;case C:return e*t*3/i.components*i.byteLength;case w:case A:return e*t*4/i.components*i.byteLength;case j:case M:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case N:case P:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ne:case re:return Math.max(e,16)*Math.max(t,8)/4;case te:case F:return Math.max(e,8)*Math.max(t,8)/2;case ie:case ae:case se:case ce:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case oe:case le:case ue:case de:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case fe:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case pe:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case me:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case he:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ge:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case _e:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ve:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case ye:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case be:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case xe:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Se:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Ce:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case we:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Te:case Ee:case et:return Math.ceil(e/4)*Math.ceil(t/4)*16;case tt:case nt:return Math.ceil(e/4)*Math.ceil(t/4)*8;case rt:case it:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}af.Composite=rf,af.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},af.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},af.prototype.GetterByBindingType=[af.prototype._getValue_direct,af.prototype._getValue_array,af.prototype._getValue_arrayElement,af.prototype._getValue_toArray],af.prototype.SetterByBindingTypeAndVersioning=[[af.prototype._setValue_direct,af.prototype._setValue_direct_setNeedsUpdate,af.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[af.prototype._setValue_array,af.prototype._setValue_array_setNeedsUpdate,af.prototype._setValue_array_setMatrixWorldNeedsUpdate],[af.prototype._setValue_arrayElement,af.prototype._setValue_arrayElement_setNeedsUpdate,af.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[af.prototype._setValue_fromArray,af.prototype._setValue_fromArray_setNeedsUpdate,af.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?R(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function sf(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function cf(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var lf={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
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
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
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
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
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
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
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
}`},uf=class extends nr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new nl(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new sl(5,5,5),i=new bl({name:`CubemapFromEquirect`,uniforms:pl(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new dc(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=o),new bd(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},df=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new bd(1,10,null),this._boxMesh=new dc(new sl(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=hf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=mf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ff(e,t,n){return new uf(e,{minFilter:c,generateMipmaps:t,type:g,colorSpace:L,depthBuffer:n})}function pf(e,t,n){return new bl({name:e,uniforms:t,vertexShader:lf.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function mf(e){return pf(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function hf(e){return pf(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var gf=256,_f=256,vf=512,yf=class{constructor(e){this._cubeMapGenerator=new df(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(on(6/i),16),gf),s=Math.min(2*a,_f),c=2/s,l=2/a,u=Math.max(Math.sqrt(Math.max(i*i-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=ff(a,!1,!1),n.texture.minFilter=o);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=pf(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`));let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/s),f.sourceSize.value=s,f.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(on(n),_f),vf);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ff(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},U={common:{diffuse:{value:new hi(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new H},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new H}},envmap:{envMap:{value:null},envMapRotation:{value:new H},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new H}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new H}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new H},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new H},normalScale:{value:new B(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new H},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new H}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new H}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new H}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new hi(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new hi(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0},uvTransform:{value:new H}},sprite:{diffuse:{value:new hi(0xffffff)},opacity:{value:1},center:{value:new B(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new H},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0}}},bf={basic:{uniforms:n([U.common,U.specularmap,U.envmap,U.aomap,U.lightmap,U.fog]),vertexShader:lf.meshbasic_vert,fragmentShader:lf.meshbasic_frag},lambert:{uniforms:n([U.common,U.specularmap,U.envmap,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.fog,U.lights,{emissive:{value:new hi(0)},envMapIntensity:{value:1}}]),vertexShader:lf.meshlambert_vert,fragmentShader:lf.meshlambert_frag},phong:{uniforms:n([U.common,U.specularmap,U.envmap,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.fog,U.lights,{emissive:{value:new hi(0)},specular:{value:new hi(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:lf.meshphong_vert,fragmentShader:lf.meshphong_frag},standard:{uniforms:n([U.common,U.envmap,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.roughnessmap,U.metalnessmap,U.fog,U.lights,{emissive:{value:new hi(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:lf.meshphysical_vert,fragmentShader:lf.meshphysical_frag},toon:{uniforms:n([U.common,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.gradientmap,U.fog,U.lights,{emissive:{value:new hi(0)}}]),vertexShader:lf.meshtoon_vert,fragmentShader:lf.meshtoon_frag},matcap:{uniforms:n([U.common,U.bumpmap,U.normalmap,U.displacementmap,U.fog,{matcap:{value:null}}]),vertexShader:lf.meshmatcap_vert,fragmentShader:lf.meshmatcap_frag},points:{uniforms:n([U.points,U.fog]),vertexShader:lf.points_vert,fragmentShader:lf.points_frag},dashed:{uniforms:n([U.common,U.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:lf.linedashed_vert,fragmentShader:lf.linedashed_frag},depth:{uniforms:n([U.common,U.displacementmap]),vertexShader:lf.depth_vert,fragmentShader:lf.depth_frag},normal:{uniforms:n([U.common,U.bumpmap,U.normalmap,U.displacementmap,{opacity:{value:1}}]),vertexShader:lf.meshnormal_vert,fragmentShader:lf.meshnormal_frag},sprite:{uniforms:n([U.sprite,U.fog]),vertexShader:lf.sprite_vert,fragmentShader:lf.sprite_frag},background:{uniforms:{uvTransform:{value:new H},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:lf.background_vert,fragmentShader:lf.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new H}},vertexShader:lf.backgroundCube_vert,fragmentShader:lf.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:lf.cube_vert,fragmentShader:lf.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:lf.equirect_vert,fragmentShader:lf.equirect_frag},distance:{uniforms:n([U.common,U.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:lf.distance_vert,fragmentShader:lf.distance_frag},shadow:{uniforms:n([U.lights,U.fog,{color:{value:new hi(0)},opacity:{value:1}}]),vertexShader:lf.shadow_vert,fragmentShader:lf.shadow_frag}};bf.physical={uniforms:n([bf.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new H},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new H},clearcoatNormalScale:{value:new B(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new H},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new H},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new H},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new H},sheen:{value:0},sheenColor:{value:new hi(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new H},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new H},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new H},transmissionSamplerSize:{value:new B},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new H},attenuationDistance:{value:0},attenuationColor:{value:new hi(0)},specularColor:{value:new hi(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new H},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new H},anisotropyVector:{value:new B},anisotropyMap:{value:null},anisotropyMapTransform:{value:new H}}]),vertexShader:lf.meshphysical_vert,fragmentShader:lf.meshphysical_frag};var xf={r:0,b:0,g:0},Sf=new ar,Cf=new H;Cf.set(-1,0,0,0,1,0,0,0,1);function wf(e,t,n,r,i,a){let o=new hi(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new yf(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(xf,gl(e)),n.buffers.color.setClear(xf.r,xf.g,xf.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new dc(new sl(1,1,1),new bl({name:`BackgroundCubeMaterial`,uniforms:pl(bf.backgroundCube.uniforms),vertexShader:bf.backgroundCube.vertexShader,fragmentShader:bf.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Sf.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Cf),l.material.toneMapped=gn.getTransfer(i.colorSpace)!==mt,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new dc(new dl(2,2),new bl({name:`BackgroundMaterial`,uniforms:pl(bf.background.uniforms),vertexShader:bf.background.vertexShader,fragmentShader:bf.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=gn.getTransfer(i.colorSpace)!==mt,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function Tf(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function Ef(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function ep(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(R(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&R(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&R(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function tp(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Co,s=new H,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var np=256,rp=3,ip=20,ap=256,op=16,sp=3,cp=new V,lp=new hi,up=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new df(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=cp}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(lp));let h=new bd(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(np,on(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?np:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ff(e,!1,!1),n=Math.log2(e)-rp;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ff(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=pf(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ap}u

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
	`),this._integrationMaterial=pf(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:op}},`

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
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/op);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-sp)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(ap*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=pf(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ip}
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
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function dp(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new up(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new up(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new uf(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function fp(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Ct(`WebGLRenderer: `+e+` extension not supported.`),t}}}function pp(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?Ea:Ta)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function mp(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function hp(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:z(`WebGLInfo: Unknown draw mode:`,r)}}}}function gp(e,t,n){let r=new WeakMap,i=new er;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let g=new Float32Array(p*m*4*u),_=new rr(g,p,m,u);_.type=h,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}d={count:u,texture:_,size:new B(p,m)},r.set(o,d),o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function _p(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var vp={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function yp(e,t,n,r,i,a){let o=new nr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new ho;u.setAttribute(`position`,new eo([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new eo([0,2,0,0,2,0],2));let d=new xl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new dc(u,d),p=new md(-1,1,1,-1,0,1),m=null,h=null,_=!1,v,b=null,x=[],S=!1,C=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new nr(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}),c=new nr(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new il(t,n),a===!0&&(l.format=E,l.type=y)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(_||e.toneMapping===0&&x.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e){e.toneMapping=v,_=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=o,i=s;for(let t=0;t<x.length;t++){let a=x[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},gn.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=vp[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(b),e.render(f,p),b=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var bp=new En,xp=new il(1,1),Sp=new al(1),Cp=new rr,wp=new e,Tp=new nl,Ep=[],em=[],tm=new Float32Array(16),nm=new Float32Array(9),rm=new Float32Array(4);function im(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Ep[i];if(a===void 0&&(a=new Float32Array(i),Ep[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function am(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function om(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function sm(e,t){let n=em[t];n===void 0&&(n=new Int32Array(t),em[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function cm(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function lm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(am(n,t))return;e.uniform2fv(this.addr,t),om(n,t)}}function um(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(am(n,t))return;e.uniform3fv(this.addr,t),om(n,t)}}function dm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(am(n,t))return;e.uniform4fv(this.addr,t),om(n,t)}}function fm(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(am(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),om(n,t)}else{if(am(n,r))return;rm.set(r),e.uniformMatrix2fv(this.addr,!1,rm),om(n,r)}}function pm(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(am(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),om(n,t)}else{if(am(n,r))return;nm.set(r),e.uniformMatrix3fv(this.addr,!1,nm),om(n,r)}}function mm(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(am(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),om(n,t)}else{if(am(n,r))return;tm.set(r),e.uniformMatrix4fv(this.addr,!1,tm),om(n,r)}}function hm(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function gm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(am(n,t))return;e.uniform2iv(this.addr,t),om(n,t)}}function _m(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(am(n,t))return;e.uniform3iv(this.addr,t),om(n,t)}}function vm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(am(n,t))return;e.uniform4iv(this.addr,t),om(n,t)}}function ym(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function bm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(am(n,t))return;e.uniform2uiv(this.addr,t),om(n,t)}}function xm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(am(n,t))return;e.uniform3uiv(this.addr,t),om(n,t)}}function Sm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(am(n,t))return;e.uniform4uiv(this.addr,t),om(n,t)}}function Cm(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function wm(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?Cm(xp):bp,n.setTexture2D(t||a,i)}function Tm(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||wp,i)}function Em(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?Cm(Sp):Tp,n.setTextureCube(t||a,i)}function eh(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Cp,i)}function th(e,t){e.uniform1fv(this.addr,t)}function nh(e,t){let n=im(t,this.size,2);e.uniform2fv(this.addr,n)}function rh(e,t){let n=im(t,this.size,3);e.uniform3fv(this.addr,n)}function ih(e,t){let n=im(t,this.size,4);e.uniform4fv(this.addr,n)}function ah(e,t){let n=im(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function oh(e,t){let n=im(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function sh(e,t){let n=im(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function ch(e,t){e.uniform1iv(this.addr,t)}function lh(e,t){e.uniform2iv(this.addr,t)}function uh(e,t){e.uniform3iv(this.addr,t)}function dh(e,t){e.uniform4iv(this.addr,t)}function fh(e,t){e.uniform1uiv(this.addr,t)}function ph(e,t){e.uniform2uiv(this.addr,t)}function mh(e,t){e.uniform3uiv(this.addr,t)}function hh(e,t){e.uniform4uiv(this.addr,t)}function gh(e,t,n){let r=this.cache,i=t.length,a=sm(n,i),o;am(r,a)||(e.uniform1iv(this.addr,a),om(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?Cm(xp):bp;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function _h(e,t,n){let r=this.cache,i=t.length,a=sm(n,i);am(r,a)||(e.uniform1iv(this.addr,a),om(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||wp,a[e])}function vh(e,t,n){let r=this.cache,i=t.length,a=sm(n,i),o;am(r,a)||(e.uniform1iv(this.addr,a),om(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?Cm(Sp):Tp;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function yh(e,t,n){let r=this.cache,i=t.length,a=sm(n,i);am(r,a)||(e.uniform1iv(this.addr,a),om(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Cp,a[e])}var bh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return cm;case 35664:return lm;case 35665:return um;case 35666:return dm;case 35674:return fm;case 35675:return pm;case 35676:return mm;case 5124:case 35670:return hm;case 35667:case 35671:return gm;case 35668:case 35672:return _m;case 35669:case 35673:return vm;case 5125:return ym;case 36294:return bm;case 36295:return xm;case 36296:return Sm;case 35678:case 36198:case 36298:case 36306:case 35682:return wm;case 35679:case 36299:case 36307:return Tm;case 35680:case 36300:case 36308:case 36293:return Em;case 36289:case 36303:case 36311:case 36292:return eh}}(t.type)}},xh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return th;case 35664:return nh;case 35665:return rh;case 35666:return ih;case 35674:return ah;case 35675:return oh;case 35676:return sh;case 5124:case 35670:return ch;case 35667:case 35671:return lh;case 35668:case 35672:return uh;case 35669:case 35673:return dh;case 5125:return fh;case 36294:return ph;case 36295:return mh;case 36296:return hh;case 35678:case 36198:case 36298:case 36306:case 35682:return gh;case 35679:case 36299:case 36307:return _h;case 35680:case 36300:case 36308:case 36293:return vh;case 36289:case 36303:case 36311:case 36292:return yh}}(t.type)}},Sh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Ch=/(\w+)(\])?(\[|\.)?/g;function wh(e,t){e.seq.push(t),e.map[t.id]=t}function Th(e,t,n){let r=e.name,i=r.length;for(Ch.lastIndex=0;;){let a=Ch.exec(r),o=Ch.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){wh(n,l===void 0?new bh(s,e,t):new xh(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Sh(s),wh(n,e)),n=e}}}var Eh=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Th(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function eg(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var tg=37297,ng=0,rg=new H;function ig(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var ag={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},og=new V;function sg(e){return e!==``}function cg(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function lg(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ug=/^[ \t]*#include +<([\w\d./]+)>/gm;function dg(e){return e.replace(ug,fg)}function fg(e,t){let n=lf[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return dg(n)}var pg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function mg(e){return e.replace(pg,hg)}function hg(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function gg(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var _g={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},vg={302:`ENVMAP_MODE_REFRACTION`},yg={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function bg(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return _g[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:vg[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:yg[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(sg).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(sg).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(sg).join(`
`)).length>0&&(g+=`
`)):(h=[gg(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(sg).join(`
`),g=[gg(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:lf.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=ag[t];return n===void 0?(R(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,lf.colorspace_pars_fragment,function(e,t){let n=function(e){gn._getMatrix(rg,gn.workingColorSpace,e);let t=`mat3( ${rg.elements.map(e=>e.toFixed(4))} )`;switch(gn.getTransfer(e)){case pt:return[t,`LinearTransferOETF`];case mt:return[t,`sRGBTransferOETF`];default:return R(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(gn.getLuminanceCoefficients(og),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${og.x.toFixed(4)}, ${og.y.toFixed(4)}, ${og.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(sg).join(`
`)),o=dg(o),o=cg(o,n),o=lg(o,n),s=dg(s),s=cg(s,n),s=lg(s,n),o=mg(o),s=mg(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=eg(i,i.VERTEX_SHADER,v),x=eg(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=ig(i,b,`vertex`),n=ig(i,x,`fragment`);z(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):R(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new Eh(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,tg)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=ng++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var xg=0,Sg=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Cg(e),t.set(e,n)),n}},Cg=class{constructor(e){this.id=xg++,this.code=e,this.usedTimes=0}};function wg(e,t,n,r,i,a){let o=new gr,s=new Sg,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&R(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,ee,k;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=bf[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),ee=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,N=m.isBatchedMesh===!0,P=!!i.map,te=!!i.matcap,ne=!!x,F=ne&&x.isPMREMTexture===!0,re=!!i.aoMap,ie=!!i.lightMap,ae=!!i.bumpMap&&i.wireframe===!1,oe=!!i.normalMap,se=!!i.displacementMap,ce=!!i.emissiveMap,le=!!i.metalnessMap,ue=!!i.roughnessMap,de=i.anisotropy>0,fe=i.clearcoat>0,pe=i.diffuseRoughness>0,me=i.dispersion>0,he=i.retroreflectivity>0,ge=i.iridescence>0,_e=i.sheen>0,ve=i.transmission>0,ye=de&&!!i.anisotropyMap,be=fe&&!!i.clearcoatMap,xe=fe&&!!i.clearcoatNormalMap,Se=fe&&!!i.clearcoatRoughnessMap,Ce=pe&&!!i.diffuseRoughnessMap,we=ge&&!!i.iridescenceMap,Te=ge&&!!i.iridescenceThicknessMap,Ee=_e&&!!i.sheenColorMap,et=_e&&!!i.sheenRoughnessMap,tt=!!i.specularMap,nt=!!i.specularColorMap,rt=!!i.specularIntensityMap,it=ve&&!!i.transmissionMap,at=ve&&!!i.thicknessMap,ot=!!i.gradientMap,st=!!i.alphaMap,ct=i.alphaTest>0,I=!!i.alphaHash,lt=!!i.extensions,ut=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(ut=e.toneMapping);let dt=F?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,ft={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:ee,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:N,batchingColor:N&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:gn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:P,matcap:te,envMap:ne,envMapMode:ne&&x.mapping,envMapPMREM:F,envMapMaxLod:F?dt.length-1:null,envMapSize:F?dt[0].width:null,aoMap:re,lightMap:ie,bumpMap:ae,normalMap:oe,displacementMap:se,emissiveMap:ce,normalMapObjectSpace:oe&&i.normalMapType===1,normalMapTangentSpace:oe&&i.normalMapType===0,packedNormalMap:oe&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:le,roughnessMap:ue,anisotropy:de,anisotropyMap:ye,clearcoat:fe,clearcoatMap:be,clearcoatNormalMap:xe,clearcoatRoughnessMap:Se,diffuseRoughness:pe,diffuseRoughnessMap:Ce,dispersion:me,retroreflection:he,iridescence:ge,iridescenceMap:we,iridescenceThicknessMap:Te,sheen:_e,sheenColorMap:Ee,sheenRoughnessMap:et,specularMap:tt,specularColorMap:nt,specularIntensityMap:rt,transmission:ve,transmissionMap:it,thicknessMap:at,gradientMap:ot,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:st,alphaTest:ct,alphaHash:I,combine:i.combine,mapUv:P&&p(i.map.channel),aoMapUv:re&&p(i.aoMap.channel),lightMapUv:ie&&p(i.lightMap.channel),bumpMapUv:ae&&p(i.bumpMap.channel),normalMapUv:oe&&p(i.normalMap.channel),displacementMapUv:se&&p(i.displacementMap.channel),emissiveMapUv:ce&&p(i.emissiveMap.channel),metalnessMapUv:le&&p(i.metalnessMap.channel),roughnessMapUv:ue&&p(i.roughnessMap.channel),anisotropyMapUv:ye&&p(i.anisotropyMap.channel),clearcoatMapUv:be&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:xe&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ce&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:we&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:et&&p(i.sheenRoughnessMap.channel),specularMapUv:tt&&p(i.specularMap.channel),specularColorMapUv:nt&&p(i.specularColorMap.channel),specularIntensityMapUv:rt&&p(i.specularIntensityMap.channel),transmissionMapUv:it&&p(i.transmissionMap.channel),thicknessMapUv:at&&p(i.thicknessMap.channel),alphaMapUv:st&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(oe||de),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(P||st),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&oe===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:ut,decodeVideoTexture:P&&i.map.isVideoTexture===!0&&gn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ce&&i.emissiveMap.isVideoTexture===!0&&gn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:lt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(lt&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return ft.vertexUv1s=c.has(1),ft.vertexUv2s=c.has(2),ft.vertexUv3s=c.has(3),c.clear(),ft},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=bf[t];n=_l.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new bg(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function Tg(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function Eg(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function e_(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function t_(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||Eg),r.length>1&&r.sort(t||e_),i.length>1&&i.sort(t||e_)}}}function n_(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new t_,e.set(t,[i])):n>=r.length?(i=new t_,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function r_(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new V,color:new hi};break;case`SpotLight`:n={position:new V,direction:new V,color:new hi,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new V,color:new hi,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new V,skyColor:new hi,groundColor:new hi};break;case`RectAreaLight`:n={color:new hi,position:new V,halfWidth:new V,halfHeight:new V}}return e[t.id]=n,n}}}var i_=0;function a_(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function o_(e){let t=new r_,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new V,a=new ar,o=new ar;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(a_);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=U.LTC_FLOAT_1,r.rectAreaLTC2=U.LTC_FLOAT_2):(r.rectAreaLTC1=U.LTC_HALF_1,r.rectAreaLTC2=U.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=i_++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function s_(e){let t=new o_(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function c_(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new s_(e),t.set(n,[a])):r>=i.length?(a=new s_(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var l_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,u_=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,d_=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],f_=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],p_=new ar,m_=new V,h_=new V;function g_(e,t,n){let r=new Ec,i=new B,a=new B,s=new er,c=new Cl,l=new wl,u={},d=n.maxTextureSize,f={0:1,1:0,2:2},p=new bl({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new B},radius:{value:4}},vertexShader:l_,fragmentShader:u_}),_=p.clone();_.defines.HORIZONTAL_PASS=1;let v=new ho;v.setAttribute(`position`,new wa(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new dc(v,p),b=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let x=this.type;this.render=function(t,n,c){if(b.enabled===!1||b.autoUpdate===!1&&b.needsUpdate===!1||t.length===0)return;this.type===2&&(R(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let l=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.state;p.setBlending(0),p.buffers.depth.getReversed()===!0?p.buffers.color.setClear(0,0,0,0):p.buffers.color.setClear(1,1,1,1),p.buffers.depth.setTest(!0),p.setScissorTest(!1);let _=x!==this.type;_&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let l=0,u=t.length;l<u;l++){let u=t[l],f=u.shadow;if(f===void 0){R(`WebGLShadowMap:`,u,`has no shadow.`);continue}if(f.autoUpdate===!1&&f.needsUpdate===!1)continue;i.copy(f.mapSize);let v=f.getFrameExtents();i.multiply(v),a.copy(f.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(a.x=Math.floor(d/v.x),i.x=a.x*v.x,f.mapSize.x=a.x),i.y>d&&(a.y=Math.floor(d/v.y),i.y=a.y*v.y,f.mapSize.y=a.y));let y=e.state.buffers.depth.getReversed();if(f.camera._reversedDepth=y,f.map===null||_===!0){if(f.map!==null&&(f.map.depthTexture!==null&&(f.map.depthTexture.dispose(),f.map.depthTexture=null),f.map.dispose()),this.type===3){if(u.isPointLight){R(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}f.map=new nr(i.x,i.y,{format:ee,type:g,minFilter:o,magFilter:o,generateMipmaps:!1}),f.map.texture.name=u.name+`.shadowMap`,f.map.depthTexture=new il(i.x,i.y,h),f.map.depthTexture.name=u.name+`.shadowMapDepth`,f.map.depthTexture.format=T,f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=du,f.map.depthTexture.magFilter=du}else u.isPointLight?(f.map=new uf(i.x),f.map.depthTexture=new al(i.x,m)):(f.map=new nr(i.x,i.y),f.map.depthTexture=new il(i.x,i.y,m)),f.map.depthTexture.name=u.name+`.shadowMap`,f.map.depthTexture.format=T,this.type===1?(f.map.depthTexture.compareFunction=y?518:515,f.map.depthTexture.minFilter=o,f.map.depthTexture.magFilter=o):(f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=du,f.map.depthTexture.magFilter=du);f.camera.updateProjectionMatrix()}f.map.isWebGLCubeRenderTarget!==!0&&(f.map.width!==i.x||f.map.height!==i.y)&&f.map.setSize(i.x,i.y);let b=f.map.isWebGLCubeRenderTarget?6:f.getViewportCount();u.isPointLight!==!0&&f.updateMatrices(u,c);let x=f.camera.layers.mask&0xfffffffe?f.camera.layers:c.layers;for(let t=0;t<b;t++){let i=f.getCamera(t);if(u.isPointLight){let e=f.camera,n=f.matrix,r=u.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),m_.setFromMatrixPosition(u.matrixWorld),e.position.copy(m_),h_.copy(e.position),h_.add(d_[t]),e.up.copy(f_[t]),e.lookAt(h_),e.updateMatrixWorld(),n.makeTranslation(-m_.x,-m_.y,-m_.z),p_.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),f._frustum.setFromProjectionMatrix(p_,e.coordinateSystem,e.reversedDepth)}if(f.map.isWebGLCubeRenderTarget)e.setRenderTarget(f.map,t),e.clear();else{t===0&&(e.setRenderTarget(f.map),e.clear());let n=f.getViewport(t);s.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),p.viewport(s)}r=f.getFrustum(t),w(n,c,i,u,x,this.type)}f.isPointLightShadow!==!0&&this.type===3&&S(f,c),f.needsUpdate=!1}x=this.type,b.needsUpdate=!1,e.setRenderTarget(l,u,f)};function S(n,r){let a=t.update(y);p.defines.VSM_SAMPLES!==n.blurSamples&&(p.defines.VSM_SAMPLES=n.blurSamples,_.defines.VSM_SAMPLES=n.blurSamples,p.needsUpdate=!0,_.needsUpdate=!0),n.mapPass===null?n.mapPass=new nr(i.x,i.y,{format:ee,type:g}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),p.uniforms.shadow_pass.value=n.map.depthTexture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,p,y,null),_.uniforms.shadow_pass.value=n.mapPass.texture,_.uniforms.resolution.value.set(n.map.width,n.map.height),_.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,_,y,null)}function C(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?l:c,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=u[e];r===void 0&&(r={},u[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?f[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function w(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=C(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=C(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)w(l[e],i,a,o,s,c)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in u){let n=u[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function __(e,t){let n=new function(){let t=!1,n=new er,r=null,i=new er(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ae(e.DEPTH_TEST):oe(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=wt[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ae(e.STENCIL_TEST):oe(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new hi(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ee=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,A=0,j=e.getParameter(e.VERSION);j.indexOf(`WebGL`)===-1?j.indexOf(`OpenGL ES`)!==-1&&(A=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),k=A>=2):(A=parseFloat(/^WebGL (\d)/.exec(j)[1]),k=A>=1);let M=null,N={},P=e.getParameter(e.SCISSOR_BOX),te=e.getParameter(e.VIEWPORT),ne=new er().fromArray(P),F=new er().fromArray(te);function re(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ie={};ie[e.TEXTURE_2D]=re(e.TEXTURE_2D,e.TEXTURE_2D,1),ie[e.TEXTURE_CUBE_MAP]=re(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ie[e.TEXTURE_2D_ARRAY]=re(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ie[e.TEXTURE_3D]=re(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ae(e.DEPTH_TEST),r.setFunc(3),ue(!1),de(1),ae(e.CULL_FACE),le(0);function ae(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function oe(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let se={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};se[103]=e.MIN,se[104]=e.MAX;let ce={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function le(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(oe(e.BLEND),p=!1);else if(p===!1&&(ae(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:z(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:z(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:z(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:z(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(se[n],se[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ce[r],ce[i],ce[o],ce[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function ue(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function de(t){t===0?oe(e.CULL_FACE):(ae(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function fe(t,n,i){t?(ae(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):oe(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ae,disable:oe,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:le,setMaterial:function(t,a){t.side===2?oe(e.CULL_FACE):ae(e.CULL_FACE);let o=t.side===1;a&&(o=!o),ue(o),t.blending===1&&t.transparent===!1?le(0):le(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),fe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ae(e.SAMPLE_ALPHA_TO_COVERAGE):oe(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ue,setCullFace:de,setLineWidth:function(t){t!==E&&(k&&e.lineWidth(t),E=t)},setPolygonOffset:fe,setScissorTest:function(t){t?ae(e.SCISSOR_TEST):oe(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+ee-1),M!==t&&(e.activeTexture(t),M=t)},bindTexture:function(t,n,r){r===void 0&&(r=M===null?e.TEXTURE0+ee-1:M);let i=N[r];i===void 0&&(i={type:void 0,texture:void 0},N[r]=i),(i.type!==t||i.texture!==n)&&(M!==r&&(e.activeTexture(r),M=r),e.bindTexture(t,n||ie[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=N[M];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},scissor:function(t){ne.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ne.copy(t))},viewport:function(t){F.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),F.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},M=null,N={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new hi(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ne.set(0,0,e.canvas.width,e.canvas.height),F.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function v_(e,t,n,r,l,u,d){let f=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,p=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),m=new B,h=new WeakMap,g=new Set,_,v=new WeakMap,y=new Set,b=new FinalizationRegistry(e=>y.delete(e)),x=!1;try{x=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function S(e,t){return x?new OffscreenCanvas(e,t):yt(`canvas`)}function C(e,t,n){let r=1,i=be(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);_===void 0&&(_=S(n,a));let o=t?S(n,a):_;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),R(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&R(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function w(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function T(t){e.generateMipmap(t)}function D(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function O(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];R(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||R(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?pt:gn.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function ee(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,R(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function k(e,t){return w(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function A(e){let t=new WeakRef(e);r.get(e).__ref=t,y.add(t),b.register(e,t,t)}function j(e){let t=r.get(e).__ref;t!==void 0&&(y.delete(t),b.unregister(t))}function M(e){P(e.target)}function N(e){te(e.target)}function P(e){e.removeEventListener(`dispose`,M),j(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=v.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&ne(e),Object.keys(i).length===0&&v.delete(n)}r.remove(e)}(e),e.isVideoTexture&&h.delete(e),e.isHTMLTexture&&g.delete(e)}function te(t){t.removeEventListener(`dispose`,N),j(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&P(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),d.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function ne(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=v.get(i);delete a[n.__cacheKey],d.memory.textures--}let F=0;function re(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=d.render.frame;h.get(e)!==t&&(h.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)R(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)R(`WebGLRenderer: Texture marked for update but image is incomplete`);else{de(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ie(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?function(t,i,a){if(i.image.length!==6)return;let o=le(t,i),s=i.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+a);let c=r.get(s);if(s.version!==c.__version||o===!0){n.activeTexture(e.TEXTURE0+a);let t=gn.getPrimaries(gn.workingColorSpace),r=i.colorSpace===``?null:gn.getPrimaries(i.colorSpace),d=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=i.isCompressedTexture||i.image[0].isCompressedTexture,p=i.image[0]&&i.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=C(i.image[e],!0,l.maxCubemapSize):m[e]=p?i.image[e].image:i.image[e],m[e]=ye(i,m[e]);let h=m[0],g=u.convert(i.format,i.colorSpace),_=u.convert(i.type),v=O(i.internalFormat,g,_,i.normalized,i.colorSpace),y=i.isVideoTexture!==!0,b=c.__version===void 0||o===!0,x=s.dataReady,S=k(i,h),D;if(ce(e.TEXTURE_CUBE_MAP,i),i.isDepthTexture){if(v=ee(i.format===E,i.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){D=m[t].mipmaps;for(let r=0;r<D.length;r++){let a=D[r];i.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,_,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,g,_,a.data):g===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,a.data)}}}else{if(D=i.mipmaps,y&&b){D.length>0&&S++;let t=be(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<D.length;r++){let i=D[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<D.length;r++){let i=D[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}w(i)&&i.mipmapsAutoUpdate===!0&&T(e.TEXTURE_CUBE_MAP),c.__version=s.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ae={[ir]:e.REPEAT,[ys]:e.CLAMP_TO_EDGE,[ml]:e.MIRRORED_REPEAT},oe={[du]:e.NEAREST,[i]:e.NEAREST_MIPMAP_NEAREST,[a]:e.NEAREST_MIPMAP_LINEAR,[o]:e.LINEAR,[s]:e.LINEAR_MIPMAP_NEAREST,[c]:e.LINEAR_MIPMAP_LINEAR},se={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ce(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&Ct(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=du,s=s!==1003&&s!==1006&&a.mipmaps.length>0?i:du),e.texParameteri(n,e.TEXTURE_WRAP_S,ae[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ae[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ae[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,oe[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,oe[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,se[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let i=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,l.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function le(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,M),A(n));let i=n.source,a=v.get(i);a===void 0&&(a={},v.set(i,a));let o=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},d.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ne(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function ue(e,t,n){return Math.floor(Math.floor(e/n)/t)}function de(t,i,a){let o=e.TEXTURE_2D;(i.isDataArrayTexture||i.isCompressedArrayTexture)&&(o=e.TEXTURE_2D_ARRAY),i.isData3DTexture&&(o=e.TEXTURE_3D);let s=le(t,i),c=i.source;n.bindTexture(o,t.__webglTexture,e.TEXTURE0+a);let d=r.get(c);if(c.version!==d.__version||s===!0){if(n.activeTexture(e.TEXTURE0+a),!(typeof ImageBitmap<`u`&&i.image instanceof ImageBitmap)){let t=gn.getPrimaries(gn.workingColorSpace),r=i.colorSpace===``?null:gn.getPrimaries(i.colorSpace),a=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment);let r=C(i.image,!1,l.maxTextureSize);r=ye(i,r);let f=u.convert(i.format,i.colorSpace),p=u.convert(i.type),m=O(i.internalFormat,f,p,i.normalized,i.colorSpace,i.isVideoTexture);ce(o,i);let h,_=i.mipmaps,v=i.isVideoTexture!==!0,y=d.__version===void 0||s===!0,b=c.dataReady,x=k(i,r);if(i.isDepthTexture)m=ee(i.format===E,i.type),y&&(v?n.texStorage2D(e.TEXTURE_2D,1,m,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,null));else if(i.isDataTexture){if(_.length>0){v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)h=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data);i.generateMipmaps=!1}else v?(y&&n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height),b&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ue(n.start,r.width,4),c=ue(t.start,r.width,4);n.start<=i+1&&a===c&&ue(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(i,r,f,p)):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,r.data)}else if(i.isCompressedTexture){if(i.isCompressedArrayTexture){v&&y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,_[0].width,_[0].height,r.depth);for(let t=0,a=_.length;t<a;t++)if(h=_[t],i.format!==1023){if(f!==null){if(v){if(b){if(i.layerUpdates.size>0){let r=of(h.width,h.height,i.format,i.type);for(let a of i.layerUpdates){let i=h.data.subarray(a*r/h.data.BYTES_PER_ELEMENT,(a+1)*r/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,a,h.width,h.height,1,f,i)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,h.data,0,0)}else R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?b&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,f,p,h.data);i.layerUpdates.size>0&&i.clearLayerUpdates()}else{v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)h=_[t],i.format===1023?v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data):f===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?b&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(i.isDataArrayTexture){if(v){if(y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,r.width,r.height,r.depth),b){if(i.layerUpdates.size>0){let t=of(r.width,r.height,i.format,i.type);for(let a of i.layerUpdates){let i=r.data.subarray(a*t/r.data.BYTES_PER_ELEMENT,(a+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,r.width,r.height,1,f,p,i)}i.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,r.width,r.height,r.depth,0,f,p,r.data)}else if(i.isData3DTexture)v?(y&&n.texStorage3D(e.TEXTURE_3D,x,m,r.width,r.height,r.depth),b&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)):n.texImage3D(e.TEXTURE_3D,0,m,r.width,r.height,r.depth,0,f,p,r.data);else if(i.isFramebufferTexture){if(y){if(v)n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<x;r++)n.texImage2D(e.TEXTURE_2D,r,m,t,i,0,f,p,null),t>>=1,i>>=1}}}else if(i.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let a=e.canvas,o;if(a.getAttribute(`content`)!==`drawable`&&a.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==a){a.appendChild(r),g.add(i),a.onpaint=e=>{let t=e.changedElements;for(let e of g)t.includes(e.image)&&(e.needsUpdate=!0)},a.requestPaint();return}try{o=a.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;a.requestPaint();return}let s=Math.ceil(o.width),c=Math.ceil(o.height);if(s===0||c===0)return;(y||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(v&&y){let t=be(_[0]);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)h=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,f,p,h):n.texImage2D(e.TEXTURE_2D,t,m,f,p,h);i.generateMipmaps=!1}else if(v){if(y){let t=be(r);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}b&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,f,p,r)}else n.texImage2D(e.TEXTURE_2D,0,m,f,p,r);w(i)&&i.mipmapsAutoUpdate===!0&&T(o),d.__version=c.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function fe(t,i,a,o,s,c){let l=u.convert(a.format,a.colorSpace),d=u.convert(a.type),p=O(a.internalFormat,l,d,a.normalized,a.colorSpace),m=r.get(i),h=r.get(a);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>c),r=Math.max(1,i.height>>c);s===e.TEXTURE_3D||s===e.TEXTURE_2D_ARRAY?n.texImage3D(s,c,p,t,r,i.depth,0,l,d,null):n.texImage2D(s,c,p,t,r,0,l,d,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),ve(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,o,s,h.__webglTexture,0,_e(i)):(s===e.TEXTURE_2D||s>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&s<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,o,s,h.__webglTexture,c),n.bindFramebuffer(e.FRAMEBUFFER,null)}function pe(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=ee(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ve(n)?f.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,_e(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,_e(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=u.convert(a.format,a.colorSpace),s=u.convert(a.type),c=O(a.internalFormat,o,s,a.normalized,a.colorSpace);ve(n)?f.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,_e(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,_e(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function me(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let c=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&c.width===i.width&&c.height===i.height||(c.width=i.width,c.height=i.height,i.depthTexture.needsUpdate=!0),o?ie(i.depthTexture,0):re(i.depthTexture,0);let l=s.__webglTexture,u=_e(i),d=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)ve(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,p,d,l,0);else if(i.depthTexture.format===1027)ve(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,p,d,l,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function he(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)me(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?me(i.__webglFramebuffer[0],t,0):me(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),pe(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),pe(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let ge=[];function _e(e){return Math.min(l.maxSamples,e.samples)}function ve(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function ye(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(gn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&R(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):z(`WebGLTextures: Unsupported texture color space:`,n)),t}function be(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(m.width=e.naturalWidth||e.width,m.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(m.width=e.displayWidth,m.height=e.displayHeight):(m.width=e.width,m.height=e.height),m}this.allocateTextureUnit=function(){let e=F;return e>=l.maxTextures&&R(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+l.maxTextures),F+=1,e},this.resetTextureUnits=function(){F=0},this.getTextureUnits=function(){return F},this.setTextureUnits=function(e){F=e},this.setTexture2D=re,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?de(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?de(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ie,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&fe(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&he(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),o=r.get(i);t.addEventListener(`dispose`,N),A(t);let s=t.textures,c=t.isWebGLCubeRenderTarget===!0,l=s.length>1;if(l||(o.__webglTexture===void 0&&(o.__webglTexture=e.createTexture()),o.__version=i.version,d.memory.textures++),c){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(l)for(let t=0,n=s.length;t<n;t++){let n=r.get(s[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),d.memory.textures++)}if(t.samples>0&&ve(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<s.length;n++){let r=s[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=u.convert(r.format,r.colorSpace),o=u.convert(r.type),c=O(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),l=_e(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),pe(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(c){n.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture),ce(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)fe(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else fe(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);w(i)?T(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(l){for(let i=0,o=s.length;i<o;i++){let o=s[i],c=r.get(o),l=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(l=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(l,c.__webglTexture),ce(l,o),fe(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,l,0),w(o)&&T(l)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,o.__webglTexture),ce(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)fe(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else fe(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);w(i)?T(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&he(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(w(a)&&a.mipmapsAutoUpdate===!0){let t=D(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),T(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(ve(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),p===!0&&(ge.length=0,ge.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&ge.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ge))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&p){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=he,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=ve,this.dispose=function(){for(let e of y){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?te(t):P(t))}y.clear(),g.clear()}}function y_(e,t){return{convert:function(n,r=``){let i,a=gn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var b_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,x_=`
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

}`,S_=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ol(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new bl({vertexShader:b_,fragmentShader:x_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new dc(new dl(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},C_=class extends Tt{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,u=null,d=null,f=null,p=null,h=null,g=typeof XRWebGLBinding<`u`,_=new S_,v={},b=t.getContextAttributes(),x=null,S=null,C=[],D=[],O=new B,ee=null,k=null,A=new dd;A.viewport=new er;let j=new dd;j.viewport=new er;let M=[A,j],N=new xd,P=null,te=null;function ne(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function F(){r.removeEventListener(`select`,ne),r.removeEventListener(`selectstart`,ne),r.removeEventListener(`selectend`,ne),r.removeEventListener(`squeeze`,ne),r.removeEventListener(`squeezestart`,ne),r.removeEventListener(`squeezeend`,ne),r.removeEventListener(`end`,F),r.removeEventListener(`inputsourceschange`,re);for(let e=0;e<C.length;e++){let t=D[e];t!==null&&(D[e]=null,C[e].disconnect(t))}P=null,te=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,oe.stop(),n.isPresenting=!1,e.setPixelRatio(ee),e.setSize(O.width,O.height,!1),k!==null){let e=k.camera;e.fov=k.fov,e.zoom=k.zoom,e.updateProjectionMatrix(),k=null}n.dispatchEvent({type:`sessionend`})}function re(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function ie(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new ui,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new ui,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new ui,C[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(u){if((r=u)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,ne),r.addEventListener(`selectstart`,ne),r.addEventListener(`selectend`,ne),r.addEventListener(`squeeze`,ne),r.addEventListener(`squeezestart`,ne),r.addEventListener(`squeezeend`,ne),r.addEventListener(`end`,F),r.addEventListener(`inputsourceschange`,re),b.xrCompatible!==!0&&await t.makeXRCompatible(),ee=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;b.depth&&(o=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?E:T,a=b.stencil?y:m);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new nr(f.textureWidth,f.textureHeight,{format:w,type:l,depthTexture:new il(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new nr(p.framebufferWidth,p.framebufferHeight,{format:w,type:l,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),oe.setContext(r),oe.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),N.near=j.near=A.near=t,N.far=j.far=A.far=n,(P!==N.near||te!==N.far)&&(r.updateRenderState({depthNear:N.near,depthFar:N.far}),P=N.near,te=N.far),N.layers.mask=e.layers.mask|6,A.layers.mask=N.layers.mask&-5,j.layers.mask=N.layers.mask&-3;let i=e.parent,a=N.cameras;ie(N,i);for(let e=0;e<a.length;e++)ie(a[e],i);N.projectionMatrix.copy(A.projectionMatrix),N.projectionMatrixInverse.copy(A.projectionMatrixInverse),k===null&&e.isPerspectiveCamera&&(k={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=tn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,N,i)},this.getCamera=function(){return N},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(N)},this.getCameraTexture=function(e){return v[e]};let ae=null,oe=new sf;oe.setAnimationLoop(function(t,i){if(u=i.getViewerPose(c||a),h=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==N.cameras.length&&(N.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=M[n];o===void 0&&(o=new dd,o.layers.enable(n),o.viewport=new er,M[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(N.matrix.copy(o.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),i===!0&&N.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new ol,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=D[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ae&&ae(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),h=null}),this.setAnimationLoop=function(e){ae=e},this.dispose=function(){}}},w_=new ar,T_=new H;T_.set(-1,0,0,0,1,0,0,0,1);function E_(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(w_.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(T_),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,gl(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function e1(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?R(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):R(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var t1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),n1=null,r1=class{constructor(e={}){let{canvas:t=function(){let e=yt(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:s=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:d=!1,powerPreference:p=`default`,failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:b=!1,outputBufferType:x=l}=e;this.isWebGLRenderer=!0;let S;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);S=n.getContextAttributes().alpha}else S=a;let C=x,w=new Set([A,k,O]),T=new Set([l,m,f,y,_,v]),E=new Uint32Array(4),D=new Int32Array(4),j={textures:[],min:[],max:[],resolution:[],intensity:[]},M=null,N=null,P=[],te=[],ne=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let F=this,re=!1,ie=null,ae=null,oe=null,se=null;this._outputColorSpace=ft;let ce=0,le=0,ue=null,de=-1,fe=null,pe=new er,me=new er,he=null,ge=new hi(0),_e=0,ve=t.width,ye=t.height,be=1,xe=null,Se=null,Ce=new er(0,0,ve,ye),we=new er(0,0,ve,ye),Te=!1,Ee=new Ec,et=new tl,tt=!1,nt=!1,rt=new ar,it=new V,at=new er,ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},st=!1;function ct(){return ue===null?be:1}let I=n;function lt(e,n){return t.getContext(e,n)}let ut,dt,L,pt,mt,ht,gt,_t,bt,St,Ct,wt,Tt,Et,en,tn,nn,rn,an,on,sn,cn,ln;try{let e={alpha:!0,depth:r,stencil:i,antialias:s,premultipliedAlpha:u,preserveDrawingBuffer:d,powerPreference:p,failIfMajorPerformanceCaveat:h};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,dn,!1),t.addEventListener(`webglcontextrestored`,fn,!1),t.addEventListener(`webglcontextcreationerror`,H,!1),I===null){let t=`webgl2`;if((I=lt(t,e))===null)throw lt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}B()}catch(e){throw t.removeEventListener(`webglcontextlost`,dn,!1),t.removeEventListener(`webglcontextrestored`,fn,!1),t.removeEventListener(`webglcontextcreationerror`,H,!1),z(`WebGLRenderer: `+e.message),e}function B(){ut=new fp(I),ut.init(),sn=new y_(I,ut),dt=new ep(I,ut,e,sn),L=new __(I,ut),dt.reversedDepthBuffer&&b&&L.buffers.depth.setReversed(!0),ae=I.createFramebuffer(),oe=I.createFramebuffer(),se=I.createFramebuffer(),pt=new hp(I),mt=new Tg,ht=new v_(I,ut,L,mt,dt,sn,pt),gt=new dp(F),_t=new cf(I),cn=new Tf(I,_t),bt=new pp(I,_t,pt,cn),St=new _p(I,bt,_t,cn,pt),rn=new gp(I,dt,ht),en=new tp(mt),Ct=new wg(F,gt,ut,dt,cn,en),wt=new E_(F,mt),Tt=new n_,Et=new c_(ut),nn=new wf(F,gt,L,St,S,u),tn=new g_(F,St,dt),ln=new e1(I,pt,dt,L),an=new Ef(I,ut,pt),on=new mp(I,ut,pt),pt.programs=Ct.programs,F.capabilities=dt,F.extensions=ut,F.properties=mt,F.renderLists=Tt,F.shadowMap=tn,F.state=L,F.info=pt}C!==1009&&(ne=new yp(C,t.width,t.height,s,r,i));let un=new C_(F,I);function dn(e){e.preventDefault(),xt(`WebGLRenderer: Context Lost.`),re=!0}function fn(){xt(`WebGLRenderer: Context Restored.`),re=!1;let e=pt.autoReset,t=tn.enabled,n=tn.autoUpdate,r=tn.needsUpdate,i=tn.type;B(),pt.autoReset=e,tn.enabled=t,tn.autoUpdate=n,tn.needsUpdate=r,tn.type=i}function H(e){z(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function pn(e){let t=e.target;t.removeEventListener(`dispose`,pn),function(e){(function(e){let t=mt.get(e).programs;t!==void 0&&(t.forEach(function(e){Ct.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&Ct.releaseShaderCache(e)})(e),mt.remove(e)}(t)}function mn(e,t,n,r){ie!==null&&e.isNodeMaterial&&ie.setObject(r,e),tt===!0&&en.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,En(e,t,r),e.side=0,e.needsUpdate=!0,En(e,t,r),e.side=2):En(e,t,r)}this.xr=un,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let e=ut.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ut.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return be},this.setPixelRatio=function(e){e!==void 0&&e!==be&&(be=e,this.setSize(ve,ye,!1))},this.getSize=function(e){return e.set(ve,ye)},this.setSize=function(e,n,r=!0){un.isPresenting?R(`WebGLRenderer: Can't change size while VR device is presenting.`):(ve=e,ye=n,t.width=Math.floor(e*be),t.height=Math.floor(n*be),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ne!==null&&ne.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ve*be,ye*be).floor()},this.setDrawingBufferSize=function(e,n,r){ve=e,ye=n,be=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),ne!==null&&ne.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(C===1009)z(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){R(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ne.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(pe)},this.getViewport=function(e){return e.copy(Ce)},this.setViewport=function(e,t,n,r){e.isVector4?Ce.set(e.x,e.y,e.z,e.w):Ce.set(e,t,n,r),L.viewport(pe.copy(Ce).multiplyScalar(ct()).round())},this.getScissor=function(e){return e.copy(we)},this.setScissor=function(e,t,n,r){e.isVector4?we.set(e.x,e.y,e.z,e.w):we.set(e,t,n,r),L.scissor(me.copy(we).multiplyScalar(ct()).round())},this.getScissorTest=function(){return Te},this.setScissorTest=function(e){L.setScissorTest(Te=e)},this.setOpaqueSort=function(e){xe=e},this.setTransparentSort=function(e){Se=e},this.getClearColor=function(e){return e.copy(nn.getClearColor())},this.setClearColor=function(){nn.setClearColor(...arguments)},this.getClearAlpha=function(){return nn.getClearAlpha()},this.setClearAlpha=function(){nn.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(ue!==null){let t=ue.texture.format;e=w.has(t)}if(e){let e=ue.texture.type,t=T.has(e),n=nn.getClearColor(),r=nn.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(E[0]=i,E[1]=a,E[2]=o,E[3]=r,I.clearBufferuiv(I.COLOR,0,E)):(D[0]=i,D[1]=a,D[2]=o,D[3]=r,I.clearBufferiv(I.COLOR,0,D))}else r|=I.COLOR_BUFFER_BIT}t&&(r|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&I.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),ie=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,dn,!1),t.removeEventListener(`webglcontextrestored`,fn,!1),t.removeEventListener(`webglcontextcreationerror`,H,!1),ne!==null&&ne.dispose(),nn.dispose(),Tt.dispose(),Et.dispose(),ht.dispose(),mt.dispose(),gt.dispose(),St.dispose(),bt.dispose(),cn.dispose(),ln.dispose(),Ct.dispose(),un.dispose(),un.removeEventListener(`sessionstart`,_n),un.removeEventListener(`sessionend`,vn),yn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ot);let s=i.isMesh&&i.matrixWorld.determinantAffine()<0,c=function(e,t,n,r,i){t.isScene!==!0&&(t=ot),ht.resetTextureUnits();let a=t.fog,s=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,c=ue===null?F.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:gn.workingColorSpace,l=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,u=gt.get(r.envMap||s,l),d=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,f=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),p=!!n.morphAttributes.position,m=!!n.morphAttributes.normal,h=!!n.morphAttributes.color,_=0;r.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(_=F.toneMapping);let v=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,y=v===void 0?0:v.length,b=mt.get(r),x=N.state.lights;if(tt===!0&&(nt===!0||e!==fe)){let t=e===fe&&r.id===de;en.setState(r,e,t)}let S=!1,C=!1;r.version===b.__version?b.needsLights&&b.lightsStateVersion!==x.state.version||i.isBatchedMesh&&b.batching===!1||!i.isBatchedMesh&&b.batching===!0||i.isBatchedMesh&&b.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&b.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&b.instancing===!1||!i.isInstancedMesh&&b.instancing===!0||i.isSkinnedMesh&&b.skinning===!1||!i.isSkinnedMesh&&b.skinning===!0||i.isInstancedMesh&&b.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&b.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&b.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&b.instancingMorph===!1&&i.morphTexture!==null?S=!0:b.envMap===u?r.fog===!0&&b.fog!==a||b.numClippingPlanes!==void 0&&(b.numClippingPlanes!==en.numPlanes||b.numIntersection!==en.numIntersection)?S=!0:b.vertexAlphas===d&&b.vertexTangents===f&&b.morphTargets===p&&b.morphNormals===m&&b.morphColors===h&&b.morphTargetsCount===y&&b.numLightProbeGrids===Tn(N.state.lightProbeGridArray)?(b.outputColorSpace!==c||b.toneMapping!==_)&&(C=!0):S=!0:S=!0:(S=!0,b.__version=r.version);let w=b.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=mt.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=En(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,c,_):En(r,t,i),ie&&r.isNodeMaterial&&ie.onUpdateProgram(r,w,b));let T=!1,E=!1,D=!1,O=w.getUniforms(),k=b.uniforms;if(L.useProgram(w.program)&&(D=E=T=!0),r.id!==de&&(de=r.id,E=!0),T||fe!==e){L.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(I,`projectionMatrix`,e.projectionMatrix),O.setValue(I,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(I,it.setFromMatrixPosition(e.matrixWorld)),dt.logarithmicDepthBuffer&&O.setValue(I,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(I,`isOrthographic`,e.isOrthographicCamera===!0),fe!==e&&(fe=e,D=E=!0)}if(b.needsLights&&(x.state.sunShadowMap.length>0&&O.setValue(I,`sunShadowMap`,x.state.sunShadowMap,ht),x.state.directionalShadowMap.length>0&&O.setValue(I,`directionalShadowMap`,x.state.directionalShadowMap,ht),x.state.spotShadowMap.length>0&&O.setValue(I,`spotShadowMap`,x.state.spotShadowMap,ht),x.state.pointShadowMap.length>0&&O.setValue(I,`pointShadowMap`,x.state.pointShadowMap,ht)),i.isSkinnedMesh){O.setOptional(I,i,`bindMatrix`),O.setOptional(I,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(I,`boneTexture`,e.boneTexture,ht))}i.isBatchedMesh&&(O.setOptional(I,i,`batchingTexture`),O.setValue(I,`batchingTexture`,i._matricesTexture,ht),O.setOptional(I,i,`batchingIdTexture`),O.setValue(I,`batchingIdTexture`,i._indirectTexture,ht),O.setOptional(I,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(I,`batchingColorTexture`,i._colorsTexture,ht));let A=n.morphAttributes;if((A.position!==void 0||A.normal!==void 0||A.color!==void 0)&&rn.update(i,n,w),(E||b.receiveShadow!==i.receiveShadow)&&(b.receiveShadow=i.receiveShadow,O.setValue(I,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(k.envMapIntensity.value=t.environmentIntensity),k.dfgLUT!==void 0&&(k.dfgLUT.value=(n1===null&&(n1=new pc(t1,16,16,ee,g),n1.name=`DFG_LUT`,n1.minFilter=o,n1.magFilter=o,n1.wrapS=ys,n1.wrapT=ys,n1.generateMipmaps=!1,n1.needsUpdate=!0),n1)),E){if(O.setValue(I,`toneMappingExposure`,F.toneMappingExposure),b.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(k,D),a&&r.fog===!0&&wt.refreshFogUniforms(k,a),wt.refreshMaterialUniforms(k,r,be,ye,N.state.transmissionRenderTarget[e.id]),b.needsLights&&b.numLightProbeGrids>0){let e=j,t=0;for(let n of N.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;k.probesSH.value=e.textures,k.probesMin.value=e.min,k.probesMax.value=e.max,k.probesResolution.value=e.resolution,k.probesIntensity.value=e.intensity}Eh.upload(I,tr(b),k,ht)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Eh.upload(I,tr(b),k,ht),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(I,`center`,i.center),O.setValue(I,`modelViewMatrix`,i.modelViewMatrix),O.setValue(I,`normalMatrix`,i.normalMatrix),O.setValue(I,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];ln.update(n,w),ln.bind(n,w)}}return w}(e,t,n,r,i);L.setMaterial(r,s);let l=n.index,u=1;if(r.wireframe===!0){if((l=bt.getWireframeAttribute(n))===void 0)return;u=2}let d=n.drawRange,f=n.attributes.position,p=d.start*u,m=(d.start+d.count)*u;a!==null&&(p=Math.max(p,a.start*u),m=Math.min(m,(a.start+a.count)*u)),l===null?f!=null&&(p=Math.max(p,0),m=Math.min(m,f.count)):(p=Math.max(p,0),m=Math.min(m,l.count));let h=m-p;if(h<0||h===1/0)return;cn.setup(i,r,c,n,l);let _,v=an;if(l!==null&&(_=_t.get(l),(v=on).setIndex(_)),i.isMesh)r.wireframe===!0?(L.setLineWidth(r.wireframeLinewidth*ct()),v.setMode(I.LINES)):v.setMode(I.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),L.setLineWidth(e*ct()),i.isLineSegments?v.setMode(I.LINES):i.isLineLoop?v.setMode(I.LINE_LOOP):v.setMode(I.LINE_STRIP)}else i.isPoints?v.setMode(I.POINTS):i.isSprite&&v.setMode(I.TRIANGLES);if(i.isBatchedMesh){if(ut.get(`WEBGL_multi_draw`))v.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=l?_t.get(l).bytesPerElement:1,o=mt.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(I,`_gl_DrawID`,r),v.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)v.renderInstances(p,h,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);v.renderInstances(p,h,t)}else v.render(p,h)},this.compile=function(e,t,n=null){n===null&&(n=e),ie!==null&&ie.renderStart(e,t,n),N=Et.get(n),N.init(t),te.push(N),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(N.pushLight(e),e.castShadow&&N.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(N.pushLight(e),e.castShadow&&N.pushShadow(e))}),N.setupLights(),ie!==null&&ie.updateLights(N.state.lightsArray),nt=this.localClippingEnabled,(tt=en.init(this.clippingPlanes,nt))===!0&&en.setGlobalState(this.clippingPlanes,t),ie!==null&&tn.render(N.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];mn(o,n,t,e),r.add(o)}else mn(i,n,t,e),r.add(i)}}),N=te.pop(),ie!==null&&ie.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=mt.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ut.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let hn=null;function _n(){yn.stop()}function vn(){yn.start()}let yn=new sf;function bn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)N.pushLight(e),e.castShadow&&N.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?et:Ee;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&at.setFromMatrixPosition(e.matrixWorld).applyMatrix4(rt);let i=St.update(e),a=e.material;a.visible&&M.push(e,i,a,n,at.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?et:Ee;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=St.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),at.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),at.copy(e.boundingSphere.center)),at.applyMatrix4(e.matrixWorld).applyMatrix4(rt)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&M.push(e,i,c,n,at.z,s,t)}}else a.visible&&M.push(e,i,a,n,at.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)bn(i[e],t,n,r)}function xn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;N.setupLightsView(n),tt===!0&&en.setGlobalState(F.clippingPlanes,n),r&&L.viewport(pe.copy(r)),i.length>0&&Cn(i,t,n),a.length>0&&Cn(a,t,n),o.length>0&&Cn(o,t,n),L.buffers.depth.setTest(!0),L.buffers.depth.setMask(!0),L.buffers.color.setMask(!0),L.setPolygonOffset(!1)}function Sn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(N.state.transmissionRenderTarget[r.id]===void 0){let e=ut.has(`EXT_color_buffer_half_float`)||ut.has(`EXT_color_buffer_float`);N.state.transmissionRenderTarget[r.id]=new nr(1,1,{generateMipmaps:!0,type:e?g:l,minFilter:c,samples:Math.max(4,dt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:gn.workingColorSpace})}let a=N.state.transmissionRenderTarget[r.id],o=r.viewport||pe;a.setSize(o.z*F.transmissionResolutionScale,o.w*F.transmissionResolutionScale);let s=F.getRenderTarget(),u=F.getActiveCubeFace(),d=F.getActiveMipmapLevel();F.setRenderTarget(a),F.getClearColor(ge),(_e=F.getClearAlpha())<1&&F.setClearColor(0xffffff,.5),F.clear(),st&&nn.render(n);let f=F.toneMapping;F.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),N.setupLightsView(r),tt===!0&&en.setGlobalState(F.clippingPlanes,r),Cn(e,n,r),ht.updateMultisampleRenderTarget(a),ht.updateRenderTargetMipmap(a),ut.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,wn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(ht.updateMultisampleRenderTarget(a),ht.updateRenderTargetMipmap(a))}F.setRenderTarget(s,u,d),F.setClearColor(ge,_e),p!==void 0&&(r.viewport=p),F.toneMapping=f}function Cn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&wn(o,t,n,s,l,c)}}function wn(e,t,n,r,i,a){ie!==null&&i.isNodeMaterial&&ie.setObject(e,i),e.onBeforeRender(F,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(F,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,F.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,F.renderBufferDirect(n,t,r,i,e,a),i.side=2):F.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(F,t,n,r,i,a)}function Tn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function En(e,t,n){t.isScene!==!0&&(t=ot);let r=mt.get(e),i=N.state.lights,a=N.state.shadowsArray,o=i.state.version,s=Ct.getParameters(e,i.state,a,t,n,N.state.lightProbeGridArray),c=Ct.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=gt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,pn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return rr(e,s),d}else s.uniforms=Ct.getUniforms(e),ie!==null&&e.isNodeMaterial&&ie.build(e,n,s),e.onBeforeCompile(s,F),d=Ct.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=en.uniform),rr(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Tn(N.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function tr(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Eh.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function rr(e,t){let n=mt.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function ir(e){let t=mt.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=dt.textureFormatReadable(e.format),t.__typeReadable=dt.textureTypeReadable(e.type)),t}yn.setAnimationLoop(function(e){hn&&hn(e)}),typeof self<`u`&&yn.setContext(self),this.setAnimationLoop=function(e){hn=e,un.setAnimationLoop(e),e===null?yn.stop():yn.start()},un.addEventListener(`sessionstart`,_n),un.addEventListener(`sessionend`,vn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){z(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(re===!0)return;ie!==null&&ie.renderStart(e,t);let n=un.enabled===!0&&un.isPresenting===!0,r=ne!==null&&(ue===null||n)&&ne.begin(F,ue);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),un.enabled===!0&&un.isPresenting===!0&&(ne===null||ne.isCompositing()===!1)&&(un.cameraAutoUpdate===!0&&un.updateCamera(t),t=un.getCamera()),e.isScene===!0&&e.onBeforeRender(F,e,t,ue),N=Et.get(e,te.length),N.init(t),N.state.textureUnits=ht.getTextureUnits(),te.push(N),rt.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?et.setFromArrayCamera(t):Ee.setFromProjectionMatrix(rt,vt,t.reversedDepth),nt=this.localClippingEnabled,tt=en.init(this.clippingPlanes,nt),M=Tt.get(e,P.length),M.init(),P.push(M),this.info.render.frame++,un.enabled===!0&&un.isPresenting===!0){let e=F.xr.getDepthSensingMesh();e!==null&&bn(e,t,-1/0,F.sortObjects)}bn(e,t,0,F.sortObjects),M.finish(),ie!==null&&ie.updateLights(N.state.lightsArray),F.sortObjects===!0&&M.sort(xe,Se),(st=un.enabled===!1||un.isPresenting===!1||un.hasDepthSensing()===!1)&&nn.addToRenderList(M,e),this.info.autoReset===!0&&this.info.reset(),tt===!0&&en.beginShadows();let i=N.state.shadowsArray;if(tn.render(i,e,t),tt===!0&&en.endShadows(),(r&&ne.hasRenderPass())===!1){let n=M.opaque,r=M.transmissive;if(N.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)Sn(n,r,e,i[t]);st&&nn.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];xn(M,e,n,n.viewport)}}else r.length>0&&Sn(n,r,e,t),st&&nn.render(e),xn(M,e,t)}ue!==null&&le===0&&(ht.updateMultisampleRenderTarget(ue),ht.updateRenderTargetMipmap(ue)),r&&ne.end(F),e.isScene===!0&&e.onAfterRender(F,e,t),cn.resetDefaultState(),de=-1,fe=null,te.pop(),te.length>0?(N=te[te.length-1],ht.setTextureUnits(N.state.textureUnits),tt===!0&&en.setGlobalState(F.clippingPlanes,N.state.camera)):N=null,P.pop(),M=P.length>0?P[P.length-1]:null,ie!==null&&ie.renderEnd()},this.getActiveCubeFace=function(){return ce},this.getActiveMipmapLevel=function(){return le},this.getRenderTarget=function(){return ue},this.setRenderTargetTextures=function(e,t,n){let r=mt.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),mt.get(e.texture).__webglTexture=t,mt.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=mt.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){ue=e,ce=t,le=n;let r=null,i=!1,a=!1;if(e){let o=mt.get(e);if(o.__useDefaultFramebuffer!==void 0){L.bindFramebuffer(I.FRAMEBUFFER,o.__webglFramebuffer),pe.copy(e.viewport),me.copy(e.scissor),he=e.scissorTest,L.viewport(pe),L.scissor(me),L.setScissorTest(he),de=-1;return}if(o.__webglFramebuffer===void 0)ht.setupRenderTarget(e);else if(o.__hasExternalTextures)ht.rebindTextures(e,mt.get(e.texture).__webglTexture,mt.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&mt.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);ht.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=mt.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&ht.useMultisampledRTT(e)===!1?mt.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,pe.copy(e.viewport),me.copy(e.scissor),he=e.scissorTest}else pe.copy(Ce).multiplyScalar(be).round(),me.copy(we).multiplyScalar(be).round(),he=Te;if(n!==0&&(r=ae),L.bindFramebuffer(I.FRAMEBUFFER,r)&&L.drawBuffers(e,r),L.viewport(pe),L.scissor(me),L.setScissorTest(he),i){let r=mt.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=mt.get(e.textures[r]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=mt.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,t.__webglTexture,n)}de=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=mt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=L.getBoundFramebuffer(I.READ_FRAMEBUFFER);L.bindFramebuffer(I.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let u=ir(o);if(u.__formatReadable===!1){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&I.readPixels(t,n,r,i,sn.convert(c),sn.convert(l),a)}finally{L.bindFramebuffer(I.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=mt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=L.getBoundFramebuffer(I.READ_FRAMEBUFFER);L.bindFramebuffer(I.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let f=ir(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,p),I.bufferData(I.PIXEL_PACK_BUFFER,a.byteLength,I.STREAM_READ),I.readPixels(t,n,r,i,sn.convert(u),sn.convert(d),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),L.bindFramebuffer(I.READ_FRAMEBUFFER,o);let m=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(I,m,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,p),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,a),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(p),I.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;ht.setTexture2D(e,0),L.activeTexture(I.TEXTURE0),I.copyTexSubImage2D(I.TEXTURE_2D,n,0,0,o,s,i,a),L.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=sn.convert(t.format),_=sn.convert(t.type),v;t.isData3DTexture?(ht.setTexture3D(t,0),v=I.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(ht.setTexture2DArray(t,0),v=I.TEXTURE_2D_ARRAY):(ht.setTexture2D(t,0),v=I.TEXTURE_2D),L.activeTexture(I.TEXTURE0),L.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,t.flipY),L.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),L.pixelStorei(I.UNPACK_ALIGNMENT,t.unpackAlignment);let y=L.getParameter(I.UNPACK_ROW_LENGTH),b=L.getParameter(I.UNPACK_IMAGE_HEIGHT),x=L.getParameter(I.UNPACK_SKIP_PIXELS),S=L.getParameter(I.UNPACK_SKIP_ROWS),C=L.getParameter(I.UNPACK_SKIP_IMAGES);L.pixelStorei(I.UNPACK_ROW_LENGTH,h.width),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,h.height),L.pixelStorei(I.UNPACK_SKIP_PIXELS,l),L.pixelStorei(I.UNPACK_SKIP_ROWS,u),L.pixelStorei(I.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=mt.get(e),r=mt.get(t),h=mt.get(n.__renderTarget),g=mt.get(r.__renderTarget);L.bindFramebuffer(I.READ_FRAMEBUFFER,h.__webglFramebuffer),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,mt.get(e).__webglTexture,i,d+n),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,mt.get(t).__webglTexture,a,m+n)),I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.DEPTH_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||mt.has(e)){let n=mt.get(e),r=mt.get(t);L.bindFramebuffer(I.READ_FRAMEBUFFER,oe),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,se);for(let e=0;e<c;e++)w?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,n.__webglTexture,i),T?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,r.__webglTexture,a),i===0?T?I.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):I.copyTexSubImage2D(v,a,f,p,l,u,o,s):I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.COLOR_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?I.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h);L.pixelStorei(I.UNPACK_ROW_LENGTH,y),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,b),L.pixelStorei(I.UNPACK_SKIP_PIXELS,x),L.pixelStorei(I.UNPACK_SKIP_ROWS,S),L.pixelStorei(I.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&I.generateMipmap(v),L.unbindTexture()},this.initRenderTarget=function(e){mt.get(e).__webglFramebuffer===void 0&&ht.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?ht.setTextureCube(e,0):e.isData3DTexture?ht.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?ht.setTexture2DArray(e,0):ht.setTexture2D(e,0),L.unbindTexture()},this.resetState=function(){ce=0,le=0,ue=null,L.reset(),cn.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return vt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=gn._getDrawingBufferColorSpace(e),t.unpackColorSpace=gn._getUnpackColorSpace()}};function i1(e){let t=0x811c9dc5;for(let n=0;n<e.length;n++)t=Math.imul(t^e.charCodeAt(n),16777619);return t>>>0}var a1=class{a;constructor(e){this.a=e>>>0}next(){let e=this.a=this.a+0x6d2b79f5>>>0;return e=Math.imul(e^e>>>15,e|1),(((e^=e+Math.imul(e^e>>>7,e|61))^e>>>14)>>>0)/4294967296}range(e,t){return e+(t-e)*this.next()}chance(e){return this.next()<e}sign(){return this.next()<.5?-1:1}weighted(e){let t=Object.entries(e),n=this.next()*t.reduce((e,t)=>e+t[1],0);for(let[e,r]of t)if((n-=r)<=0)return e;return t[t.length-1][0]}state(){return this.a}restore(e){this.a=e}};function o1(e,t,n){let r=Math.imul(e|0,668265261)^Math.imul(t|0,374761393)^n;return r=Math.imul(r^r>>>15,0x85ebca6b),(((r=Math.imul(r^r>>>13,0xc2b2ae35))^r>>>16)>>>0)/4294967296}var s1=e=>e*e*e*(e*(e*6-15)+10);function c1(e,t,n){let r=Math.floor(e),i=Math.floor(t),a=s1(e-r),o=s1(t-i),s=o1(r,i,n),c=o1(r+1,i,n),l=o1(r,i+1,n),u=o1(r+1,i+1,n);return 2*(s+(c-s)*a+(l-s)*o+(s-c-l+u)*a*o)-1}var W=(e,t,n)=>e<t?t:e>n?n:e,G=(e,t,n)=>e+(t-e)*n,K=(e,t,n)=>{let r=W((n-e)/(t-e),0,1);return r*r*(3-2*r)};function l1({dist:e,hidden:t,behind:n,side:r}){let i=1-t,a=1.35/(1+e/18)*(.5+.5*i)*(.8+.3*n);return{level:a,echo:a*(.12+.16*K(10,140,e)),cut:W(18e3/(1+(e/95)**1.3),3e3,18e3)*(.75+.25*n)*(.22+.78*i),pan:W(r,-1,1)*.7}}function u1(e,t=Math.random){let n=Math.floor(e*1.1);return[0,1].map(r=>{let i=new Float32Array(n),a=0,o=0;for(let o=0;o<n;o++){let n=o/e;a+=(t()*2-1-a)*(.08+.4*Math.exp(-n*7)),i[o]=a*K(.03,.09,n)*Math.exp(-n*5.5)*(.7+.3*Math.sin(n*23+r*1.7))}for(let[t,n]of[[.029,1],[.047,.7],[.071,.55]]){let a=Math.floor((t+r*.006)*e);for(let e=0;e<40;e++)i[a+e]+=n*.5*Math.sin(Math.PI*e/40)**2}for(let e of i)o+=e*e;let s=1/Math.sqrt(o);for(let e=0;e<n;e++)i[e]*=s;return i})}var d1=.2,f1=.2,p1={flat6_40_na:{rpm:[1e3,1500,2e3,2500,3e3,3500,4e3,4500,5e3,5500,6e3,6500,7e3,7500,8e3],torque:[236.1,233.8,302.6,333.3,361.5,382.7,407.1,429.3,447.5,452,446.5,432.1,415.9,392.7,365.4],closed:[9.8,-30.2,-47.2,-58.6,-68.1,-77.3,-86.1,-94.6,-103.2,-111.7,-120.1,-129.1,-137.8,-147.1,-156.1],boost:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]},v8tt_40:{rpm:[1e3,1500,2e3,2500,3e3,3500,4e3,4500,5e3,5500,6e3,6500,7e3],torque:[159.1,165.8,342.9,532.1,626.6,671.6,667.9,651.5,644.6,630.2,606.4,611.3,584.1],closed:[2.7,-36.2,-59,-76.9,-92.1,-106.6,-120.8,-134.6,-148.3,-162,-175.6,-189.4,-203.5],boost:[2.02,1.9,10.83,16.98,17.1,17.21,17.26,17.23,17.27,17.22,17.1,17.17,17.14]},v8fp_55:{rpm:[1e3,1500,2e3,2500,3e3,3500,4e3,4500,5e3,5500,6e3,6500,7e3,7500,8e3,8500],torque:[256.8,235.1,327.6,395.9,474.2,522.4,556.8,577.4,597,598,631.2,627.7,622.7,609.5,594.8,564.9],closed:[73.9,1.3,-43.3,-70.6,-90.2,-105.7,-118.6,-129.8,-140.4,-151,-161.4,-171.7,-182.3,-193.1,-203.8,-214.6],boost:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]},v8sc_50:{rpm:[1e3,1500,2e3,2500,3e3,3500,4e3,4500,5e3,5500,6e3,6500,7e3],torque:[348.1,412.8,510.1,583.6,642.6,655.3,664.4,654.9,637.3,620,594,565.1,528.6],closed:[33.1,-56.4,-83.3,-101.3,-116.5,-130.3,-143.4,-156.8,-170,-183.5,-197.2,-211.4,-225.2],boost:[9.77,9.44,8.93,8.56,8.12,8.04,7.84,7.76,7.77,8.07,8.45,9,9.53]},v6tt_29:{rpm:[1e3,1500,2e3,2500,3e3,3500,4e3,4500,5e3,5500,6e3,6500,7e3],torque:[145.7,174.5,239.6,360.7,522.6,550.5,576.2,601,608.1,586.5,560.4,536.6,497.5],closed:[13,-15.3,-31.3,-43.6,-53.7,-62.8,-71.4,-79.7,-88.2,-96.7,-105.2,-113.8,-122.2],boost:[1.9,2.67,4.23,10.37,18.74,19.02,19.18,19.32,19.49,19.5,19.76,19.56,19.61]},i5t_25:{rpm:[1e3,1500,2e3,2500,3e3,3500,4e3,4500,5e3,5500,6e3,6500],torque:[205.3,267.9,381.5,433.7,449.2,450.9,450,443.5,431.7,418.2,402.2,382.5],closed:[9.4,-13.8,-37.5,-47.7,-57,-65.7,-74.3,-82.9,-91.5,-100.2,-109.1,-118.3],boost:[1.68,4.14,9.08,10.53,10.85,11.08,11.3,11.46,11.55,11.66,11.72,11.86]},flat4_20_na:{rpm:[1e3,1500,2e3,2500,3e3,3500,4e3,4500,5e3,5500,6e3,6500,7e3,7500],torque:[131.6,143,155.4,168.6,186.1,204.9,220.8,218.5,219.3,213.3,204.5,196.2,186.1,174.1],closed:[13.6,-8.7,-21.3,-31.5,-38.5,-44.8,-51,-57.1,-63.2,-69.3,-75.5,-81.8,-88.3,-94],boost:[0,0,0,0,0,0,0,0,0,0,0,0,0,0]},v8na_40:{rpm:[1e3,1500,2e3,2500,3e3,3500,4e3,4500,5e3,5500,6e3,6500,7e3,7500,8e3],torque:[169.7,138.7,188.6,242.4,308.4,359.3,384.6,386.9,388.4,387.2,385.1,380.9,377.3,371.1,363.2],closed:[32.6,-10.1,-51,-64.5,-75.5,-84.9,-93.7,-102.3,-104.7,-112.9,-120.8,-128.3,-135.7,-143.1,-150.3],boost:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]},v10_50:{rpm:[1e3,1500,2e3,2500,3e3,3500,4e3,4500,5e3,5500,6e3,6500,7e3,7500,8e3],torque:[285.9,365.4,427.3,477.5,506.5,511.4,514.1,513.6,511.9,508,503.5,497.9,490.5,477.3,459.1],closed:[22.7,-31.1,-63.6,-86.4,-106,-123.7,-140.7,-157.6,-174.4,-191.4,-208.5,-226,-243.8,-261.8,-280.3],boost:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]},v8fp_52:{rpm:[1e3,1500,2e3,2500,3e3,3500,4e3,4500,5e3,5500,6e3,6500,7e3,7500,8e3],torque:[282.7,309.2,380.4,441.4,486.5,510.6,527.6,534.5,534.7,532.9,553.9,547.2,533.8,509.8,469],closed:[71,-.7,-47.1,-78.4,-101.7,-120.7,-138,-153.7,-168.5,-182,-197.3,-210.5,-225.8,-240.6,-256],boost:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]},flat6tt_38:{rpm:[1e3,1500,2e3,2500,3e3,3500,4e3,4500,5e3,5500,6e3,6500,7e3],torque:[267.4,359.1,564.4,594.1,624,640.9,654.1,657.1,646.7,631,606.7,566.8,538.8],closed:[-21.4,-41.6,-56.9,-63.9,-70.3,-76.7,-83.1,-89.7,-96.3,-103.1,-109.9,-117.1,-124.4],boost:[2.74,8.01,15.04,15.32,15.53,15.58,15.56,15.46,15.26,15.06,14.85,14.65,14.51]},v8tt_38:{rpm:[1e3,1500,2e3,2500,3e3,3500,4e3,4500,5e3,5500,6e3,6500,7e3,7500,8e3,8500],torque:[202.7,171,245.1,446.7,610.2,651.8,679,693.9,708.1,705,699.9,692.6,679.8,624.7,567.7,524.4],closed:[11.9,-28.3,-48,-60.1,-70.1,-78.7,-86.7,-94.4,-102.2,-109.8,-117.3,-124.8,-133,-141.1,-149.3,-157.6],boost:[1.96,2.42,4.47,16.12,21.12,21.13,21.08,21.02,20.91,20.8,20.7,20.56,20.42,20.26,20.15,20]},v10_84:{rpm:[1e3,1500,2e3,2500,3e3,3500,4e3,4500,5e3,5500,6e3,6500],torque:[399.8,551.1,640,739.2,792.7,808.5,820.2,822.8,817.4,796.3,762.5,713],closed:[-2.9,-98.3,-130.3,-154.1,-175.2,-195.6,-215.8,-236.3,-257.3,-273.6,-296,-318.9],boost:[0,0,0,0,0,0,0,0,0,0,0,0]}},m1={flat6_40_na:{top:8e3,weight:1},v8sc_50:{top:7e3,weight:1.21},v8tt_40:{top:7e3,weight:1.34},v8fp_55:{top:8600,weight:1.18},v6tt_29:{top:7200,weight:1.22},flat4_20_na:{top:7500,weight:.78},i5t_25:{top:6800,weight:.96},v8na_40:{top:8400,weight:1.03},v10_50:{top:8200,weight:1.26},v8fp_52:{top:8250,weight:.96},flat6tt_38:{top:7e3,weight:1.2},v8tt_38:{top:8500,weight:1.3},v10_84:{top:6500,weight:1.3}},h1={kessel:{id:`kessel`,name:`Kessel S406`,blurb:`Precise and neutral, and it tells you everything. Keep the revs up and it sings.`,engine:`flat6_40_na`,card:{layout:`Mid-engine, rear drive`,engine:`4.0 L flat-six`,curb:1450,sixty:4.1,stop:110,top:192},mass:1450,rear:.56,wheelbase:2.484,track:[1.538,1.534],cg:.455,gyration:[.52,1.18,1.16],radius:[.34,.343],grip:[1.17,1.24],peakSlip:[.118,.112],ride:[2,2.15],damping:.62,bars:[15e3,9500],gears:[3.91,2.29,1.65,1.3,1.08,.88,.71],final:3.89,redline:8e3,idle:850,inertia:.135,shift:.09,diff:[90,.35],dragArea:.67,lift:[.18,.3],brake:7600,bias:.6,lag:null,size:{length:4.46,width:1.8,height:1.27},stick:{gears:[3.31,1.95,1.41,1.13,.95,.81],final:3.89}},finlay:{id:`finlay`,name:`Finlay Falcon P85`,blurb:`Instant shove at any speed, with blower whine under your foot and crackles on the lift. Loves a lazy slide.`,engine:`v8sc_50`,card:{layout:`Front-engine, rear drive`,engine:`5.0 L supercharged V8`,curb:1665,sixty:4.5,stop:114,top:202},mass:1745,rear:.5,wheelbase:2.622,track:[1.597,1.649],cg:.475,gyration:[.54,1.29,1.27],radius:[.343,.343],grip:[1.13,1.24],peakSlip:[.126,.128],ride:[1.7,1.8],damping:.57,bars:[16e3,10500],gears:[4.714,3.143,2.106,1.667,1.285,1,.839,.667],final:3.15,redline:7e3,idle:700,inertia:.2,shift:.14,diff:[100,.4],dragArea:.71,lift:[.08,.16],brake:8500,bias:.6,lag:null,size:{length:4.49,width:1.92,height:1.29},open:!0},halden:{id:`halden`,name:`Halden GT5 P`,blurb:`A long hood out front and a huge wave of midrange behind it. Slides on throttle, so be patient on corner exit.`,engine:`v8tt_40`,card:{layout:`Front-mid, rear drive`,engine:`4.0 L twin-turbo V8`,curb:1660,sixty:4.3,stop:113,top:204},mass:1720,rear:.53,wheelbase:2.629,track:[1.695,1.684],cg:.47,gyration:[.55,1.28,1.26],radius:[.334,.345],grip:[1.13,1.2],peakSlip:[.125,.128],ride:[1.75,1.85],damping:.58,bars:[17e3,9500],gears:[3.4,2.19,1.63,1.29,1.03,.84,.63],final:3.88,redline:7e3,idle:750,inertia:.19,shift:.12,diff:[110,.42],dragArea:.74,lift:[.1,.22],brake:8600,bias:.59,lag:[.75,.2],size:{length:4.55,width:2,height:1.26}},meridian:{id:`meridian`,name:`Meridian Caravelle RT67`,blurb:`Low, wide and glued to the road. It rewards commitment and keeps pulling all the way to the redline.`,engine:`v8fp_55`,card:{layout:`Mid-engine, rear drive`,engine:`5.5 L flat-plane V8`,curb:1660,sixty:3.5,stop:104,top:214},mass:1660,rear:.6,wheelbase:2.723,track:[1.68,1.67],cg:.445,gyration:[.55,1.25,1.23],radius:[.337,.353],grip:[1.2,1.31],peakSlip:[.115,.108],ride:[2.05,2.2],damping:.64,bars:[18e3,11e3],gears:[2.91,1.76,1.22,.88,.65,.51,.4,.33],final:5.56,redline:8600,idle:900,inertia:.12,shift:.08,diff:[110,.38],dragArea:.78,lift:[.3,.55],brake:9400,bias:.57,lag:null,size:{length:4.69,width:2.03,height:1.24}},valenti:{id:`valenti`,name:`Valenti Perla FF`,blurb:`Light on its feet for a sedan. Quick to turn in, easy to balance, and happy sideways.`,engine:`v6tt_29`,card:{layout:`Front-engine, rear drive`,engine:`2.9 L twin-turbo V6`,curb:1680,sixty:4.4,stop:109,top:195},mass:1760,rear:.5,wheelbase:2.82,track:[1.555,1.607],cg:.52,gyration:[.56,1.34,1.32],radius:[.327,.327],grip:[1.17,1.3],peakSlip:[.122,.126],ride:[1.7,1.8],damping:.58,bars:[16500,1e4],gears:[5,3.2,2.143,1.72,1.313,1,.823,.64],final:3.09,redline:7200,idle:800,inertia:.18,shift:.1,diff:[100,.42],dragArea:.78,lift:[.08,.16],brake:8600,bias:.59,lag:[.7,.18],size:{length:4.58,width:1.87,height:1.37}},aiko:{id:`aiko`,name:`Tadaima Aiko 3S`,blurb:`Light, simple and honest. Row the gears, keep your speed through the corner, grin.`,engine:`flat4_20_na`,open:!0,card:{layout:`Front-engine, rear drive`,engine:`2.0 L flat-four`,curb:1064,sixty:6,stop:125,top:145},mass:1139,rear:.47,wheelbase:2.31,track:[1.495,1.505],cg:.44,gyration:[.49,1.1,1.08],radius:[.308,.308],grip:[1.05,1.1],peakSlip:[.13,.132],ride:[1.6,1.7],damping:.58,bars:[9e3,5500],gears:[5.087,2.991,2.035,1.594,1.286,1],final:2.866,stick:{gears:[5.087,2.991,2.035,1.594,1.286,1],final:2.866},redline:7500,idle:750,inertia:.1,tie:20,shift:.15,diff:[60,.33],dragArea:.64,lift:[.04,.06],brake:4400,bias:.57,lag:null,size:{length:3.914,width:1.735,height:1.225}},dkr5:{id:`dkr5`,name:`Vorstrom DKR5`,blurb:`All four wheels pull, so get on the gas early. A five-cylinder warble and a surge once the turbo wakes.`,engine:`i5t_25`,front:{share:.55,lock:900},card:{layout:`Front-engine, all-wheel drive`,engine:`2.5 L turbo inline-five`,curb:1450,sixty:4.1,stop:111,top:176},mass:1525,rear:.41,wheelbase:2.468,track:[1.555,1.546],cg:.49,gyration:[.53,1.2,1.18],radius:[.33,.33],grip:[1.06,1.1],peakSlip:[.122,.124],ride:[1.85,2],damping:.6,bars:[11e3,13e3],gears:[3.57,2.16,1.46,1.105,.896,.749],final:3.765,stick:{gears:[3.57,2.16,1.46,1.105,.896,.749],final:3.765},redline:6800,idle:800,inertia:.17,shift:.15,diff:[60,.2],dragArea:.76,lift:[.08,.12],brake:6200,bias:.72,lag:[.6,.18],size:{length:4.198,width:1.842,height:1.342}},xf4:{id:`xf4`,name:`Bergmein XF-4`,blurb:`Top down, V8 up front, and it loves to rev. Heavy but honest, with a tail that listens to your right foot.`,engine:`v8na_40`,open:!0,card:{layout:`Front-engine, rear drive`,engine:`4.0 L V8`,curb:1880,sixty:5,stop:114,top:180},mass:1955,rear:.472,wheelbase:2.761,track:[1.54,1.539],cg:.5,gyration:[.55,1.32,1.3],radius:[.327,.335],grip:[1.08,1.17],peakSlip:[.124,.126],ride:[1.6,1.7],damping:.57,bars:[16500,9500],gears:[4.78,3.056,2.153,1.678,1.39,1.203,1],final:3.154,stick:{gears:[4.055,2.369,1.582,1.192,1,.872],final:3.846},redline:8400,idle:750,inertia:.14,tie:20,shift:.09,diff:[90,.42],dragArea:.74,lift:[.06,.1],brake:8e3,bias:.61,lag:null,size:{length:4.615,width:1.89,height:1.392}},cavali:{id:`cavali`,name:`Panzerotti Cavali`,blurb:`A V10 behind your ears and drive to all four wheels. Sharp, loud, and very hard to unstick.`,engine:`v10_50`,front:{share:.3,lock:350},card:{layout:`Mid-engine, all-wheel drive`,engine:`5.0 L V10`,curb:1420,sixty:3.2,stop:103,top:201},mass:1495,rear:.58,wheelbase:2.56,track:[1.622,1.592],cg:.44,gyration:[.53,1.17,1.15],radius:[.324,.33],grip:[1.17,1.24],peakSlip:[.116,.112],ride:[2.05,2.2],damping:.62,bars:[16e3,11e3],gears:[3.1,2.2,1.65,1.3,1.08,.92,.8],final:3.82,stick:{gears:[2.56,1.85,1.42,1.14,.94,.81],final:3.82},redline:8200,idle:900,inertia:.15,shift:.1,diff:[80,.32],dragArea:.7,lift:[.2,.34],brake:8e3,bias:.59,lag:null,size:{length:4.3,width:1.9,height:1.165}},stallion:{id:`stallion`,name:`Barnes Stallion 52GX`,blurb:`A flat-plane V8, a clutch pedal and no automatic. Huge grip up front, plenty of trouble at the back.`,engine:`v8fp_52`,manualOnly:!0,card:{layout:`Front-engine, rear drive`,engine:`5.2 L flat-plane V8`,curb:1658,sixty:4.5,stop:104,top:174},mass:1735,rear:.465,wheelbase:2.72,track:[1.608,1.63],cg:.485,gyration:[.55,1.33,1.31],radius:[.333,.336],grip:[1.19,1.28],peakSlip:[.12,.122],ride:[1.85,1.95],damping:.6,bars:[17e3,10500],gears:[3.253,2.233,1.61,1.24,1,.629],final:3.73,stick:{gears:[3.253,2.233,1.61,1.24,1,.629],final:3.73},redline:8250,idle:800,inertia:.21,tie:28,shift:.14,diff:[100,.42],dragArea:.9,lift:[.25,.45],brake:7500,bias:.62,lag:null,size:{length:4.818,width:1.928,height:1.36}},g386:{id:`g386`,name:`Kessel G386 Turbo`,blurb:`Boost from nowhere, four driven wheels and the engine out back. It simply leaves, in any gear.`,engine:`flat6tt_38`,front:{share:.36,lock:900},card:{layout:`Rear-engine, all-wheel drive`,engine:`3.8 L twin-turbo flat-six`,curb:1595,sixty:3.2,stop:103,top:196},mass:1672,rear:.61,wheelbase:2.45,track:[1.542,1.59],cg:.47,gyration:[.53,1.2,1.18],radius:[.334,.34],grip:[1.13,1.22],peakSlip:[.12,.114],ride:[1.95,2.1],damping:.62,bars:[17e3,1e4],gears:[3.909,2.286,1.577,1.182,.94,.786,.622],final:3.44,redline:7e3,idle:800,inertia:.16,shift:.08,diff:[100,.4],dragArea:.76,lift:[.12,.26],brake:8400,bias:.6,lag:[.5,.16],size:{length:4.506,width:1.88,height:1.295}},ardwick:{id:`ardwick`,name:`Ardwick 68R Spider`,blurb:`Very light, very low, and all of it aimed at the back wheels. Wait for the boost, then hold on.`,engine:`v8tt_38`,open:!0,card:{layout:`Mid-engine, rear drive`,engine:`3.8 L twin-turbo V8`,curb:1368,sixty:3.3,stop:98,top:205},mass:1443,rear:.58,wheelbase:2.67,track:[1.526,1.542],cg:.43,gyration:[.52,1.17,1.15],radius:[.32,.341],grip:[1.24,1.42],peakSlip:[.114,.112],ride:[2.05,2.2],damping:.63,bars:[16e3,11e3],gears:[3.981,2.613,1.905,1.479,1.161,.906,.686],final:3.308,redline:8500,idle:850,inertia:.13,shift:.05,diff:[80,.36],dragArea:.9,lift:[.24,.42],brake:8400,bias:.59,lag:[.5,.15],size:{length:4.546,width:1.9,height:1.192}},sidewinder:{id:`sidewinder`,name:`Maddox Sidewinder R10`,blurb:`A huge V10, a clutch pedal and a wing you could eat off. The faster it goes, the harder it holds on.`,engine:`v10_84`,manualOnly:!0,card:{layout:`Front-engine, rear drive`,engine:`8.4 L V10`,curb:1539,sixty:3.9,stop:98,top:177},mass:1614,rear:.504,wheelbase:2.62,track:[1.598,1.55],cg:.44,gyration:[.52,1.25,1.24],radius:[.335,.348],grip:[1.29,1.37],peakSlip:[.12,.122],ride:[2.3,2.5],damping:.65,bars:[21e3,14e3],gears:[2.26,1.58,1.19,1,.77,.63],final:3.55,stick:{gears:[2.26,1.58,1.19,1,.77,.63],final:3.55},redline:6400,idle:750,inertia:.24,shift:.14,diff:[110,.45],dragArea:1.24,lift:[.485,.64],aero:{ride:.075,floor:[.6,.3],slide:.45},brake:9e3,bias:.6,lag:null,size:{length:4.57,width:1.91,height:1.175}}},g1={kessel:{lift:.02,door:.695,gloss:.2,tyre:[.25,.31],rim:.803},finlay:{lift:.022,door:.7,gloss:.4,tint:.78,tyre:[.265,.305],rim:.762,open:!0},halden:{lift:.022,door:.7,gloss:.18,tyre:[.27,.31],rim:.78},meridian:{lift:.04,door:.73,gloss:.16,tyre:[.275,.345],rim:.778},valenti:{lift:.014,door:.7,gloss:.2,tyre:[.245,.285],rim:.8},aiko:{lift:.014,door:.685,gloss:.3,tyre:[.2,.2],rim:.731,open:!0},dkr5:{lift:.014,door:.69,gloss:.25,tyre:[.25,.25],rim:.843,wing:[.17,.1]},xf4:{lift:.014,door:.735,gloss:.3,tint:.92,tyre:[.245,.265],rim:.829,open:!0,out:[.06,.05]},cavali:{lift:.018,door:.69,gloss:.25,tyre:[.235,.295],rim:.807},stallion:{lift:.014,door:.755,gloss:.25,tyre:[.295,.305],rim:.774},g386:{lift:.014,door:.695,gloss:.25,tyre:[.245,.305],rim:.82},ardwick:{lift:.014,door:.665,gloss:.25,tyre:[.235,.305],rim:.842,open:!0},sidewinder:{lift:.014,door:.64,gloss:.25,tyre:[.295,.355],rim:.795}},_1={kessel:{badge:{name:`KESSEL`,model:`S406`,ink:`#d9dbe0`},glow:0xffe2c4},finlay:{badge:{name:`F I N L A Y`,model:`FALCON P85`,ink:`#eceef2`},glow:0xe8f0ff},halden:{badge:{name:`HALDEN`,model:`GT5 P`,ink:`#e8eaee`},glow:0xdcffb0},meridian:{badge:{name:`MERIDIAN`,model:`CARAVELLE RT67`,ink:`#c9ccd2`},glow:0xfff28a},valenti:{badge:{name:`VALENTI`,model:`PERLA FF`,ink:`#dfe2e6`},glow:0xc8ffd8,needle:0xf2f3f5,panel:.226},aiko:{badge:{name:`TADAIMA`,model:`AIKO 3S`,ink:`#e8eaee`},glow:0xffe6d0,panel:.236},dkr5:{badge:{name:`VORSTROM`,model:`DKR5`,ink:`#e8eaee`},glow:0xffe0dc},xf4:{badge:{name:`BERGMEIN`,model:`XF-4`,ink:`#e8eaee`},glow:0xffb27a,needle:0xff7a1a,panel:.3},cavali:{badge:{name:`PANZEROTTI`,model:`CAVALI`,ink:`#e8eaee`},glow:0xe6ffc0},stallion:{badge:{name:`BARNES`,model:`52GX`,ink:`#e8eaee`},glow:0xf4f4ff,panel:.2},g386:{badge:{name:`KESSEL`,model:`TURBO`,ink:`#d9dbe0`},glow:0xffe2c4},ardwick:{badge:{name:`ARDWICK`,model:`68R`,ink:`#17181b`},glow:0xfff0d0,panel:.15},sidewinder:{badge:{name:`MADDOX`,model:`R10`,ink:`#d9dbe0`},glow:0xfff0ee,panel:.23}},v1={kessel:{x:-.05,y:1.088},finlay:{x:-.45,y:1.14},halden:{x:-.62,y:1.087},meridian:{x:.22,y:1.087},valenti:{x:-.28,y:1.15},aiko:{x:-.54,y:1.07},dkr5:{x:-.4,y:1.11},xf4:{x:-.55,y:1.13},cavali:{x:.24,y:1.02},stallion:{x:-.36,y:1.16},g386:{x:.05,y:1.11},ardwick:{x:.1,y:.99},sidewinder:{x:-.58,y:1.02}},y1=h1,b1=Object.fromEntries(Object.entries(m1).map(([e,t])=>[e,t.weight])),x1=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],S1=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],C1=(e,t,n=1)=>[e[0]+t[0]*n,e[1]+t[1]*n,e[2]+t[2]*n],w1=e=>{let t=Math.hypot(...e)||1;return[e[0]/t,e[1]/t,e[2]/t]},T1={on:{slip:.075,gain:9,slide:.11,brake:3200,major:[.3,.16]},reduced:{slip:.095,gain:7,slide:.16,brake:1300,major:[.4,.22]}},E1=1.1,e0={quick:[.14,.09,.06,.05],roll:[.85,.6,.42,.28],gap:[150,2600],drag:.55,throw:.13,patience:.3},t0=1/240,n0={time:1,rpm:240},r0=9.81,i0=4,a0=950,o0=1.5,s0=e=>e<1?e*(1.5-.5*e*e):.86+.14/(1+1.1*(e-1)*(e-1)),c0=e=>e<1?s0(e):.88+.12/(1+1.1*(e-1)*(e-1)),l0={ahead:.15,share:.7,calm:.5,rate:.25},u0={lock:.32,more:.3,rate:7},d0={from:.4,full:.7,fade:3},f0=e=>Math.max(e,.05)**-.6*K(.1,.45,e),p0=class{spec;map;pos=[0,0,0];vel=[0,0,0];q=[0,0,0,1];w=[0,0,0];wheels=[];fwd=[1,0,0];up=[0,1,0];right=[0,0,1];gear=1;rpm=900;throttle=0;ignition=!0;engine=`on`;engineFor=9;plate=0;softLimit=0;downshift=!1;reach=.5;lastSteer=0;open=0;room=0;counter=0;swing=0;lastSlide=0;braced=0;softTimer=0;softCut=0;softFire=0;lost=0;cuts=0;spool=0;down=[0,0];shiftTimer=0;shiftTo=0;pedal=0;balks=0;byHand=!1;wish=0;wishFor=0;lastBox;driven;forward;limiter=0;autoHold=0;tcCut=1;carry=1/0;away=1;steerAngle=0;accel=[0,0,0];impact=0;assists={abs:!0,tc:`reduced`,auto:!1,stick:!1};hit={y:0,nx:0,ny:1,nz:0,mu:1,drag:0,loose:0};inertia;constructor(e){this.spec=e,this.map=function(e){let t=p1[e],n=t.rpm[1]-t.rpm[0],r=(e,r)=>{let i=Math.min(Math.max((r-t.rpm[0])/n,0),e.length-1.0001),a=Math.floor(i);return e[a]+(e[a+1]-e[a])*(i-a)},i=Math.max(...t.boost),a=t.rpm[t.rpm.length-1],o=t.torque.map((e,n)=>e*t.rpm[n]);return{peakBoost:i,best:t.rpm[o.indexOf(Math.max(...o))],boost:e=>r(t.boost,e),at(e,n,o){let s=r(t.closed,e),c=r(t.boost,e),l=r(t.torque,e)*(i>1?(14.7+Math.min(o*i,c))/(14.7+c):1),u=1-(1-n)**(1+1.6*Math.max(0,1-e/a));return s+(l-s)*u}}}(e.engine),this.lastBox=this.box;let t=e.mass,[n,r,i]=e.gyration;this.inertia=[t*n*n,t*r*r,t*i*i];for(let n=0;n<4;n++){let r=n<2,i=+!r,a=t*(r?1-e.rear:e.rear)/2,o=a*(2*Math.PI*e.ride[i])**2;this.wheels.push({x:r?e.wheelbase*e.rear:-e.wheelbase*(1-e.rear),z:(n%2?1:-1)*e.track[i]/2,front:r,radius:e.radius[i],travel:0,speed:0,spin:0,steer:0,load:a*r0,kappa:0,alpha:0,slide:0,grounded:!0,loose:0,bog:0,mu:1,brakeCut:1,spring:o,damper:2*e.damping*Math.sqrt(o*a),free:a*r0/o,inertia:r?1.25:1.6})}this.driven=e.front?this.wheels:this.wheels.slice(2),this.forward=e.front?.share??0}get speed(){return S1(this.vel,this.fwd)}get stick(){return!!this.spec.stick&&(!!this.spec.manualOnly||this.assists.stick&&!this.assists.auto)}get box(){return this.stick?this.spec.stick:this.spec}get top(){return this.box.gears.length}get revs(){return this.rpm/this.spec.redline}place(e,t,n,r,i=[0,1,0]){let a=[Math.cos(r),0,Math.sin(r)],o=w1(i),s=w1(x1(a,o)),c=x1(o,s);this.setAxes(c,o,s),this.pos=[e+o[0]*this.spec.cg,t+o[1]*this.spec.cg+.02,n+o[2]*this.spec.cg],this.vel=[0,0,0],this.w=[0,0,0],this.gear=1,this.rpm=this.engine===`on`?this.spec.idle:0,this.shiftTimer=0,this.spool=0,this.steerAngle=this.lastSteer=this.open=this.room=this.counter=this.swing=this.lastSlide=this.braced=0,this.reach=.5,this.ignition=!0,this.softLimit=this.lost=this.softTimer=0,this.pedal=this.wishFor=0,this.away=1;for(let e of this.wheels)e.speed=e.kappa=e.alpha=e.slide=0,e.travel=0;this.axes()}setAxes(e,t,n){let r=e[0],i=e[1],a=e[2],o=t[0],s=t[1],c=t[2],l=n[0],u=n[1],d=n[2],f=r+s+d,p,m,h,g;if(f>0){let e=Math.sqrt(f+1)*2;g=e/4,p=(c-u)/e,m=(l-a)/e,h=(i-o)/e}else if(r>s&&r>d){let e=Math.sqrt(1+r-s-d)*2;g=(c-u)/e,p=e/4,m=(o+i)/e,h=(l+a)/e}else if(s>d){let e=Math.sqrt(1+s-r-d)*2;g=(l-a)/e,p=(o+i)/e,m=e/4,h=(u+c)/e}else{let e=Math.sqrt(1+d-r-s)*2;g=(i-o)/e,p=(l+a)/e,m=(u+c)/e,h=e/4}this.q=[p,m,h,g]}axes(){let[e,t,n,r]=this.q;this.fwd=[1-2*(t*t+n*n),2*(e*t+r*n),2*(e*n-r*t)],this.up=[2*(e*t-r*n),1-2*(e*e+n*n),2*(t*n+r*e)],this.right=[2*(e*n+r*t),2*(t*n-r*e),1-2*(e*e+t*t)]}toWorld(e){let{fwd:t,up:n,right:r}=this;return[t[0]*e[0]+n[0]*e[1]+r[0]*e[2],t[1]*e[0]+n[1]*e[1]+r[1]*e[2],t[2]*e[0]+n[2]*e[1]+r[2]*e[2]]}toBody(e){return[S1(e,this.fwd),S1(e,this.up),S1(e,this.right)]}startStop(e=this.engine===`off`){e!==(this.engine!==`off`)&&(this.engine=e?`crank`:`off`,this.engineFor=0)}requestShift(e){let{top:t}=this,n=this.stick,r=this.shiftTimer>0?this.shiftTo:this.gear;return e<-1||e>t||this.shiftTimer>0&&!(n&&this.byHand)||e===r||e>0&&e<r&&this.wheelRpm(e)>this.spec.redline*1.01||e===-1&&this.speed>2||e>=1&&r===-1&&this.speed<-2?!1:(this.shiftTo=e,this.byHand=n,this.downshift=!n&&e>0&&e<this.gear,n?(this.shiftTimer=e0.throw,this.gear=0):this.shiftTimer=this.spec.shift*(e>0&&e<this.gear?1.7:1),!0)}ratio(e){let{gears:t,final:n}=this.box;return e===0?0:e<0?-t[0]*.92*n:t[e-1]*n}swapBox(e){let{gears:t,final:n}=this.box,r=r=>{if(r<1||r===1&&this.wheelRpm(1)<this.spec.redline)return r;let i=t.findIndex(t=>t*n<=e.gears[r-1]*e.final*1.05);return i<0?t.length:i+1};this.gear=r(this.gear),this.shiftTimer>0&&(this.shiftTo=r(this.shiftTo)),this.wishFor=0,this.lastBox=this.box}wheelRpm(e){return Math.abs(this.turning()*this.ratio(e)*9.5493)}revsAt(e,t){return Math.abs(t/this.spec.radius[1]*this.ratio(e)*9.5493)}turning(){let[e,t,n,r]=this.wheels,i=(n.speed+r.speed)/2;return this.forward?G(i,(e.speed+t.speed)/2,this.forward):i}lock(e){return Math.min(.56,Math.atan(this.spec.wheelbase*1.25*E1*r0/Math.max(e*e,1))+this.spec.peakSlip[0]*1.15)}step(e,t,n=[]){let{spec:r}=this,i=r.mass;this.axes();let{fwd:a,up:o,right:s}=this,c=[0,-i*r0,0],l=[0,0,0],u=this.toBody(this.vel),d=u[0],f=Math.hypot(u[0],u[2]);r.front&&(this.forward=e.handbrake>.5?1:r.front.share),this.box!==this.lastBox&&this.swapBox(this.lastBox),this.foot(e),this.gearbox(e,f);let p=this.lock(d),m=d>4?W(Math.atan2(u[2]+-this.w[1]*this.wheels[0].x,d),-.5,.5):0,h=d>4?Math.atan2(u[2],d):0,g=Math.abs(h);this.swing+=(W((h-this.lastSlide)/t0,-4,4)-this.swing)*.07,this.lastSlide=h;let _=Math.max(0,g+Math.min(0,this.swing*Math.sign(h))*l0.ahead),v=G(Math.abs(m),Math.min(Math.abs(m),_),l0.share),y=G(1,_/Math.max(g,.01),l0.share),b=G(p,p*.1*Math.min(1,y)+v*.8,e.steer*u[2]>0?K(.05,.16,g):0);this.reach=Math.min(b,Math.max(this.reach,.02)+t0*.1),(Math.abs(e.steer)<.02||e.steer*this.lastSteer<0)&&(this.reach=b),this.lastSteer=e.steer;let x=W(e.steer*this.reach+m*.1,-.62,.62);if(e.fine){let t=e.steer*u[2]>0,n=t?K(.05,.16,g):0;this.counter=t?K(d0.from,d0.full,g):0,this.room=Math.max(this.counter,this.room-t0*d0.fade),this.open=Math.abs(e.steer)<.02?n:Math.max(n,this.open-t0*.7);let r=Math.min(1,Math.abs(e.steer)),i=Math.max(0,Math.abs(e.steer)-1);x=W(Math.sign(e.steer)*(r*(p+this.open*(u0.lock-p)*r*(3-2*r))+i*u0.more),-.62,.62),e.angle!==void 0&&(x=e.angle),this.reach=b}let S=t0*(e.fine?u0.rate:3.2);if(this.steerAngle+=W(x-this.steerAngle,-S,S),l[1]-=this.w[1]*this.inertia[1]*1.1*K(.08,.25,g)*(this.wheels.filter(e=>e.grounded).length/4),e.fine||(l[1]-=Math.sign(this.swing)*Math.max(0,Math.abs(this.swing)-l0.rate)*this.inertia[1]*l0.calm*K(8,16,f)*(this.wheels.filter(e=>e.grounded).length/4)),this.braced>0){this.braced-=t0;let e=s[1]-Math.sign(s[1])*Math.min(Math.abs(s[1]),.1);e&&(l[0]+=this.inertia[0]*W(e*90-this.w[0]*9,-30,30))}let C=[];for(let e=0;e<4;e++){let n=this.wheels[e],i=this.hit,c=[n.x,-r.cg+n.radius,n.z],l=C1(this.pos,this.toWorld(c));t(l[0],l[2],e,i);let u=[i.nx,i.ny,i.nz],d=Math.max(.3,S1(o,u)),f=(l[1]-i.y)*u[1]/d-n.radius,p=W(-f,-n.free,.14),m=(p-n.travel)/t0;n.travel=p,n.grounded=-f>-n.free,n.mu=i.mu,n.loose=i.loose,n.bog=i.drag;let h=0;n.grounded&&(h=n.spring*(n.free+p)+n.damper*(m>0?.75:1.15)*W(m,-2.5,2.5),-f>.065&&(h+=n.spring*5*(-f-.065))),n.load=h;let g=C1(this.toWorld([n.x,-r.cg,n.z]),[0,0,0]);n.steer=n.front?this.steerAngle:0;let _=Math.cos(n.steer),v=Math.sin(n.steer),y=[a[0]*_+s[0]*v,a[1]*_+s[1]*v,a[2]*_+s[2]*v];y=w1(C1(y,u,-S1(y,u))),C.push({r:g,n:u,f:y,s:x1(y,u)})}for(let e of[0,2]){let t=this.wheels[e],n=this.wheels[e+1],i=r.bars[e/2]*(t.travel-n.travel);t.grounded&&(t.load+=i),n.grounded&&(n.load-=i)}let w=this.toWorld(this.w),T=[],E=[],D=[0,0,0,0],O=[0,0,0,0];for(let e=0;e<4;e++){let t=C1(this.vel,x1(w,C[e].r));T.push(S1(t,C[e].f)),E.push(S1(t,C[e].s))}let ee=f>5?Math.atan2(u[2],Math.abs(d)):0,k=0,A=this.assists.tc===`off`?null:T1[this.assists.tc];if(A&&f>9){let e=Math.abs(ee)-A.slide;e>0&&Math.sign(-this.w[1])===-Math.sign(ee)&&(k=W(e*5,0,1)*Math.sign(this.w[1]))}let j=this.engineDemand(e,k!==0,f>6?Math.abs(ee):0),M=t0/i0,N=[0,0,0,0];for(let t=0;t<i0;t++){let t=this.drivetrain(M,j,e);for(let n=0;n<4;n++){let a=this.wheels[n],o=+!a.front,s=Math.max(0,a.load),c=(a.front?1-r.rear:r.rear)*i*r0/2,l=r.grip[o]*a.mu*(1-.13*(W(s/c,0,3)-1)),u=Math.abs(T[n]),d=r.peakSlip[o]*(1+1.1*a.loose),f=.105*(1+1.3*a.loose),p=a.speed*a.radius-T[n];a.kappa=W((a.kappa+M*p/.18)/(1+M*u/.18),-8*f,8*f),a.alpha=W((a.alpha+M*E[n]/.32)/(1+M*u/.32),-8*d,8*d);let m=1-K(1,5,u),h=a.kappa/f+m*p*.35,g=a.alpha/d+m*E[n]*.5,_=Math.hypot(h,g)+1e-6,v=l*s*(a.front?s0:c0)(_)/_,y=v*h*1.07,b=-v*g*E1;a.slide=s>50?Math.max(0,_-.8)*K(1.5,6,Math.hypot(p,E[n])):0,D[n]+=y/i0,O[n]+=b/i0;let x=e.brake*r.brake*(a.front?r.bias:1-r.bias)*.5*a.brakeCut;a.front||(x+=e.handbrake*2600),k&&a.front&&(x+=Math.max(0,k*Math.sign(a.z))*(A?.brake??0)),x+=s*a.radius*(.012+N[n]);let S=a.speed+M*(t[n]-y*a.radius)/a.inertia,C=M*x/a.inertia;a.speed=Math.abs(S)<=C?0:S-Math.sign(S)*C,a.spin+=a.speed*M}}for(let t=0;t<4;t++){let n=this.wheels[t],i=this.assists.abs&&e.brake>.05&&Math.abs(T[t])>3&&n.kappa<-.105*(1+1.3*n.loose);if(n.brakeCut=W(n.brakeCut+(i?-.058333333333333334:t0*5),.12,1),!n.grounded||n.load<=0)continue;let{r:a,n:s,f:u,s:d}=C[t];this.groundDrag(t,T[t],D);let f=[s[0]*n.load+u[0]*D[t]+d[0]*O[t],s[1]*n.load+u[1]*D[t]+d[1]*O[t],s[2]*n.load+u[2]*D[t]+d[2]*O[t]];c=C1(c,f);let p=C1(a,o,r.cg*.22);l=C1(l,this.toBody(C1(x1(a,[s[0]*n.load,s[1]*n.load,s[2]*n.load]),x1(p,C1(f,s,-n.load)))))}let{aero:P}=r,te=P?Math.sin(h)**2:0,ne=P?1-P.slide*K(.12,.8,g):1,F=.6*r.dragArea*Math.hypot(...this.vel)*(1+1.3*te);c=C1(c,this.vel,-F);for(let e of[0,1]){let t=r.lift[e]*d*d,n=this.wheels[e*2].x;P&&(t*=ne*(1+P.floor[e]*(f0(1-(this.wheels[e*2].travel+this.wheels[e*2+1].travel)/2/P.ride)-1))),this.down[e]=t,c=C1(c,o,-t),l[2]-=t*n}let re=[c[0]/i,c[1]/i,c[2]/i],ie=this.toBody([re[0],re[1]+r0,re[2]]);for(let e=0;e<3;e++)this.accel[e]+=(ie[e]-this.accel[e])*.08;this.vel=C1(this.vel,re,t0);let ae=this.inertia,oe=this.w;oe[0]+=t0*(l[0]-(ae[2]-ae[1])*oe[1]*oe[2])/ae[0],oe[1]+=t0*(l[1]-(ae[0]-ae[2])*oe[2]*oe[0])/ae[1],oe[2]+=t0*(l[2]-(ae[1]-ae[0])*oe[0]*oe[1])/ae[2],this.collide(t,n),this.pos=C1(this.pos,this.vel,t0);let[se,ce,le,ue]=this.q,de=t0/2,[fe,pe,me]=oe,he=[se+de*(ue*fe+ce*me-le*pe),ce+de*(ue*pe+le*fe-se*me),le+de*(ue*me+se*pe-ce*fe),ue-de*(se*fe+ce*pe+le*me)],ge=Math.hypot(...he);this.q=[he[0]/ge,he[1]/ge,he[2]/ge,he[3]/ge],this.axes(),this.impact*=1-t0*4}groundDrag(e,t,n){let r=this.wheels[e];n[e]-=r.load*.09*r.loose*W(t/3,-1,1),r.bog&&(n[e]-=r.load*r.bog*W(t/3,-1,1))}tyreTorque(e){let t=0;for(let e of this.driven)t+=Math.max(0,e.load)*e.mu*e.radius*this.spec.grip[+!e.front];return t/(e*.94)}foot(e){let t=e.clutch??0;if(!this.stick||t>=this.pedal){this.pedal=t;return}if(this.shiftTimer>0)return;let n=W(Math.abs(this.gear),1,e0.roll.length)-1,r=Math.abs(this.wheelRpm(this.gear)-this.rpm);this.pedal=Math.max(t,this.pedal-t0/G(e0.quick[n],e0.roll[n],K(e0.gap[0],e0.gap[1],r))),this.wheelRpm(this.gear)-this.rpm>250&&(this.pedal=Math.max(this.pedal,1-Math.min(1,e0.drag*this.tyreTorque(Math.abs(this.ratio(this.gear)))/a0)**(1/o0)))}gearbox(e,t){let{spec:n}=this;if(this.stick){let n=this.wishFor>0?this.wish:this.shiftTimer>0?this.shiftTo:this.gear;e.up?this.wish=n<0?1:n+1:e.down&&(this.wish=n===1?t<2?-1:1:n-1),(e.up||e.down)&&(this.wishFor=e0.patience),this.wishFor>0&&(this.wishFor-=t0,this.pedal>.6?(this.wishFor=0,this.requestShift(this.wish)):this.wishFor<=0&&this.balks++)}if(this.shiftTimer>0)this.shiftTimer-=t0,this.shiftTimer<=(this.byHand?0:n.shift*.5)&&(this.gear=this.shiftTo,this.away=Math.min(this.away,1/this.gear**2));else if(!this.stick){if(this.assists.auto&&!e.own&&(this.autoHold-=t0,this.pedal>.05&&(this.autoHold=Math.max(this.autoHold,.35)),e.brake>.1&&t<.6&&this.gear>0&&(this.autoHold=Math.max(this.autoHold,0)),this.gear>=1&&this.autoHold<=0)){let t=n.redline*G(.36,.975,K(.35,.95,e.throttle)),r=n.redline*G(.2,.52,Math.max(K(.4,1,e.throttle),e.brake*.75)),i=this.wheelspin();this.wheelRpm(this.gear)>t&&this.gear<this.top&&(i<.15||this.assists.tc===`off`)&&e.brake<.1?this.requestShift(this.gear+1)&&(this.autoHold=.55):this.gear>1&&this.wheelRpm(this.gear)<r&&this.wheelRpm(this.gear-1)<n.redline*.93&&this.requestShift(this.gear-1)&&(this.autoHold=.28)}e.up&&this.requestShift(this.gear<0?1:this.gear+1),e.down&&this.requestShift(this.gear===1?t<2?-1:1:this.gear-1)}}wheelspin(){let e=this.speed;return Math.max(...this.driven.map(t=>(t.speed*t.radius-e)/Math.max(Math.abs(e),7)))}engineDemand(e,t,n){let{spec:r}=this;if(this.engineFor+=t0,this.engine===`crank`&&this.engineFor>=n0.time&&(this.engine=`on`,this.engineFor=0),this.engine!==`on`)return this.ignition=!1,this.softLimit=this.lost=this.limiter=0,this.tcCut=1,this.carry=1/0,r.lag&&(this.spool*=1-t0/.14),this.throttle=this.plate=0;let i=this.pedal>.5,a=this.assists.tc===`off`||i?null:T1[this.assists.tc],o=e.throttle,s=this.wheelspin(),c=a?W(1-(s-a.slip)*a.gain,.08,1):1;this.tcCut+=(c-this.tcCut)*t0*(c<this.tcCut?30:9),o*=this.tcCut,this.carry=1/0;let l=Math.abs(this.ratio(this.gear));if(a&&l>0){this.carry=this.tyreTorque(l)*(.35+.65*this.tcCut);let e=Math.max(0,r.inertia*l*(this.accel[0]/r.radius[1])),t=Math.abs(this.wheelRpm(this.gear)-this.rpm)<220?e:0,n=this.map.at(this.rpm,0,0),i=this.map.at(this.rpm,1,this.spool),a=W((this.carry*1.05+t-n)/Math.max(1,i-n),0,1);o=Math.min(o,1-(1-a)**(1/(1+1.6*Math.max(0,1-this.rpm/r.redline))))}this.ignition=!0;let u=this.slideLimiter(e,a,s,n,l);t&&!i&&(o*=u?.5:.35),this.shiftTimer>0&&!this.byHand&&(this.shiftTo>this.gear||this.gear===this.shiftTo&&this.wheelRpm(this.gear)<this.rpm)&&(this.ignition=o<.4,o=0),this.rpm>r.redline&&(this.limiter=.045),this.limiter>0&&(this.limiter-=t0,this.ignition=!1,o=0);let d=W((r.idle+40-this.rpm)/400,0,.35);if(this.throttle=Math.max(o,d,this.engineFor<.35?.3:0),this.plate=u?Math.max(e.throttle,this.throttle):this.throttle,r.lag){let t=Math.max(e.throttle,this.throttle)*W(this.map.boost(this.rpm)/this.map.peakBoost,0,1),n=t>this.spool?G(r.lag[0],r.lag[1],K(1800,5e3,this.rpm)):.14;this.spool+=(t-this.spool)*t0/n}else this.spool=1;return this.throttle}slideLimiter(e,t,n,r,i){let{spec:a}=this,o=t&&e.throttle>.15&&this.gear>0&&this.shiftTimer<=0,s=o?W(Math.max((n-t.major[0])/.45,(r-t.major[1])/.22),0,1):0;if(this.lost+=(s-this.lost)*Math.min(1,t0/(s>this.lost?.03:o?.1:.05)),!t||this.lost<.02)return this.softLimit=0,!1;let c=W(Math.max(0,this.speed)/a.radius[1]*i*9.5493,a.redline*.3,a.redline),l=G(a.redline,c*G(1,.84,this.lost),K(0,.2,this.lost));this.softLimit||=Math.min(a.redline,this.rpm*1.05),this.softLimit+=W(l-this.softLimit,-a.redline*2.2*t0,a.redline*1.8*t0);let u=W((this.rpm-this.softLimit)/(a.redline*.07)+.35,0,1);if(this.softTimer-=t0,this.softTimer<=0&&u>0){let e=.8+.4*(this.cuts++*.618%1);this.softCut=G(.022,.034,u)*e,this.softTimer=this.softCut+G(.12,.05,u)*e,this.softFire=this.softTimer-this.softCut}return this.softTimer>this.softFire&&(this.ignition=!1),!0}drive=[0,0,0,0];drivetrain(e,t,n){let{spec:r}=this,[i,a,o,s]=this.wheels,c=this.ratio(this.gear),l=this.rpm/9.5493,u=this.map.at(this.rpm,this.ignition?t:0,this.spool);if(this.engine===`crank`){let e=1+.13*Math.sin(this.engineFor*n0.rpm*.10472*3);u=(n0.rpm*e*K(0,.12,this.engineFor)-this.rpm)*2}else this.engine===`off`&&(u=-(16+.03*this.rpm)*K(0,25,this.rpm));(this.pedal>.5||Math.abs(this.speed)<1)&&(this.shiftTimer<=0||this.byHand)&&n.throttle<.02&&this.engineFor>.4&&(u=Math.min(u,W((r.idle-this.rpm)*.7,-60,60)));let d=this.turning()*c,f=1;this.gear===0?f=0:this.shiftTimer>0&&(f=this.gear===this.shiftTo?.55:.12,this.downshift&&(f=G(.6,.02,K(80,420,this.wheelRpm(this.shiftTo)-this.rpm))));let p=r.idle*1.1,m=Math.abs(d)*9.5493;this.gear!==0&&(n.handbrake>.05||Math.abs(this.gear)===1&&Math.abs(this.speed)<3?this.away=1:m<p*.92?this.away=Math.max(this.away,1/this.gear**2):m>=(p+2300*this.away*n.throttle*n.throttle)*.92&&(this.away=0));let h=p+2300*this.away*n.throttle*n.throttle;m<h*.92&&(f=Math.min(f,n.throttle>.02?.03+.9*K(h-1e3,h+900,this.rpm):n.brake>.02?0:.035)),f=Math.min(f,this.stick?(1-this.pedal)**o0:1-this.pedal),f=this.engine===`on`?Math.min(f,.02+K(.3,1.3,this.engineFor)):0;let g=Math.min(f*a0,m<h?this.carry:1/0),_=W((l-d)*(r.tie??55),-g,g),v=0;if(this.shiftTimer>0&&this.downshift&&this.engine===`on`){let e=this.wheelRpm(this.shiftTo)-this.rpm;e>40&&(v=560*K(0,350,e),this.plate=this.throttle=Math.max(this.throttle,.35+.5*K(0,600,e)))}l+=e*(u+v-_)/r.inertia,this.rpm=W(l*9.5493,this.engine===`on`?Math.min(r.idle*.55,this.rpm):0,r.redline*1.06);let y=_*c*.94;if(r.front){let e=this.forward<1?r.front.lock:0,t=y*this.forward-W((i.speed+a.speed-o.speed-s.speed)/2*300,-e,e),n=W((i.speed-a.speed)*40,-45,45);this.drive[0]=t/2-n/2,this.drive[1]=t/2+n/2,y-=t}let b=r.diff[0]+r.diff[1]*Math.abs(y),x=W((o.speed-s.speed)*160,-b,b);return this.drive[2]=y/2-x/2,this.drive[3]=y/2+x/2,this.drive}push(e,t,n,r,i,a=[0,0,0],o=1/0){let s=0,c=C1(e,this.pos,-1),l=this.toWorld(this.w),u=C1(C1(this.vel,x1(l,c)),a,-1),d=S1(u,t),f=e=>{let t=this.toBody(x1(c,e));return 1/this.spec.mass+1/o+t[0]**2/this.inertia[0]+t[1]**2/this.inertia[1]+t[2]**2/this.inertia[2]},p=(e,t)=>{this.vel=C1(this.vel,e,t/this.spec.mass);let n=this.toBody(x1(c,e));for(let e=0;e<3;e++)this.w[e]+=n[e]*t/this.inertia[e]};if(d<0){let e=-(1+r)*d/f(t);p(t,e),s=e;let n=C1(u,t,-d),a=Math.hypot(...n);if(a>.05){let t=[-n[0]/a,-n[1]/a,-n[2]/a];p(t,Math.min(i*e,a/f(t)))}this.impact=Math.max(this.impact,-d)}return this.pos=C1(this.pos,t,Math.min(n,.08)*.35),s}collide(e,t){let{spec:n}=this,r=n.size.length/2,i=n.size.width/2;for(let t of[-r,r])for(let r of[-i,i])for(let i of[.16-n.cg,n.size.height-n.cg]){let n=i>0?.55:.97,a=C1(this.pos,this.toWorld([t*n,i,r*n])),o=this.hit;e(a[0],a[2],-1,o);let s=(o.y-a[1])*o.ny;s>0&&this.push(a,[o.nx,o.ny,o.nz],s,.05,.35)}for(let e of t){if(this.pos[1]<e.y0-1.5||this.pos[1]>e.y1+1.5)continue;let t=[e.x-this.pos[0],0,e.z-this.pos[2]];if(t[0]*t[0]+t[2]*t[2]>(r+1.5+e.r)**2)continue;let n=t[0]*this.fwd[0]+t[2]*this.fwd[2],a=t[0]*this.right[0]+t[2]*this.right[2],o=W(n,-r,r),s=W(a,-i,i),c=o-n,l=s-a,u=Math.hypot(c,l),d=e.r-u;if(d<=0)continue;if(u<1e-4){let t=r-Math.abs(n),o=i-Math.abs(a);t<o?(c=-Math.sign(n),l=0,d=t+e.r):(c=0,l=-Math.sign(a),d=o+e.r),u=1}let f=w1([(this.fwd[0]*c+this.right[0]*l)/u,0,(this.fwd[2]*c+this.right[2]*l)/u]),p=[this.pos[0]+this.fwd[0]*o+this.right[0]*s,this.pos[1]-.05,this.pos[2]+this.fwd[2]*o+this.right[2]*s],m=this.push(p,f,d,.15,.35,[e.vx??0,0,e.vz??0],e.mass??1/0);m&&e.mass!==void 0&&(e.got={jx:(e.got?.jx??0)-f[0]*m,jz:(e.got?.jz??0)-f[2]*m,x:p[0],z:p[2]})}}hitWall(e,t,n){this.push(e,t,n,.3,.16),this.braced=.8}corners(){let e=this.spec.size.length/2,t=this.spec.size.width/2;return[[e,-t],[e,t],[-e,-t],[-e,t]].map(([e,t])=>C1(this.pos,this.toWorld([e,.05,t])))}},m0={level:.55,cut:620},h0={dist:1e9,closing:0,passing:0,pan:0,speed:0,horn:!1,walls:[0,0]},g0=class{state=`off`;why=``;stats={boost:0,cpu:0,dropouts:0,hold:0,latency:0,reconnects:0};volume=.8;muted=!1;quiet=!1;ctx=null;worker=null;master;engine;own;direct;air=null;tone;exhaust;plain;hushed;tyres=[];noises={};start(){this.ctx?.resume()}get blocked(){return this.ctx?.state===`suspended`}rest(){this.ctx?.suspend()}steady=!1;async prepare(e){let t=this.ctx=new AudioContext({sampleRate:44100,latencyHint:this.steady?.1:`interactive`});this.state=`connecting`,await t.audioWorklet.addModule(new URL(`data:text/javascript;base64,Ly8gUGxheXMgdGhlIGVuZ2luZSBzdHJlYW0uIFJlcG9ydHMgaG93IG11Y2ggaXQgaGFzIHBsYXllZCwgd2hpY2ggaXMgd2hhdCBwYWNlcwovLyB0aGUgc2ltdWxhdG9yLCBzbyB0aGUgdHdvIGNsb2NrcyBjYW4gbmV2ZXIgZHJpZnQgYXBhcnQuCmNsYXNzIEVuZ2luZVBsYXllciBleHRlbmRzIEF1ZGlvV29ya2xldFByb2Nlc3NvciB7CiAgY29uc3RydWN0b3IoKSB7CiAgICBzdXBlcigpCiAgICB0aGlzLnJpbmcgPSBuZXcgRmxvYXQzMkFycmF5KDMyNzY4KTsgdGhpcy5yZWFkID0gMDsgdGhpcy53cml0ZSA9IDAKICAgIHRoaXMucGxheWVkID0gMDsgdGhpcy5sZXZlbCA9IDA7IHRoaXMucHJpbWVkID0gZmFsc2U7IHRoaXMuZHJvcG91dHMgPSAwOyB0aGlzLmhvbGQgPSAxMjgwOyB0aGlzLmxhc3QgPSAwCiAgICB0aGlzLnBvcnQub25tZXNzYWdlID0gKHsgZGF0YSB9KSA9PiB7CiAgICAgIGlmIChkYXRhLnBvcnQpIHsKICAgICAgICB0aGlzLmZlZWQ/LmNsb3NlKCkKICAgICAgICB0aGlzLmZlZWQgPSBkYXRhLnBvcnQKICAgICAgICB0aGlzLnJlYWQgPSB0aGlzLndyaXRlID0gMDsgdGhpcy5wbGF5ZWQgPSAwOyB0aGlzLnByaW1lZCA9IGZhbHNlCiAgICAgICAgdGhpcy5mZWVkLm9ubWVzc2FnZSA9ICh7IGRhdGE6IGQgfSkgPT4gewogICAgICAgICAgaWYgKGQuaG9sZCkgeyB0aGlzLmhvbGQgPSBkLmhvbGQ7IHJldHVybiB9CiAgICAgICAgICBpZiAoZC5mbHVzaCkgeyB0aGlzLnJlYWQgPSB0aGlzLndyaXRlOyB0aGlzLnByaW1lZCA9IGZhbHNlOyB0aGlzLnBsYXllZCA9IDA7IHJldHVybiB9CiAgICAgICAgICBmb3IgKGxldCBpID0gMDsgaSA8IGQubGVuZ3RoOyBpKyspIHRoaXMucmluZ1sodGhpcy53cml0ZSArIGkpICYgMzI3NjddID0gZFtpXQogICAgICAgICAgdGhpcy53cml0ZSArPSBkLmxlbmd0aAogICAgICAgIH0KICAgICAgfQogICAgfQogIH0KICBwcm9jZXNzKF8sIFtbb3V0XV0pIHsKICAgIGNvbnN0IGhhdmUgPSB0aGlzLndyaXRlIC0gdGhpcy5yZWFkCiAgICBpZiAoIXRoaXMucHJpbWVkICYmIGhhdmUgPj0gdGhpcy5ob2xkIC0gMTI4KSB0aGlzLnByaW1lZCA9IHRydWUKICAgIGlmICh0aGlzLnByaW1lZCAmJiBoYXZlIDwgb3V0Lmxlbmd0aCkgeyB0aGlzLnByaW1lZCA9IGZhbHNlOyB0aGlzLmRyb3BvdXRzKys7IHRoaXMuZmVlZD8ucG9zdE1lc3NhZ2UoeyBkcm9wb3V0OiB0aGlzLmRyb3BvdXRzIH0pIH0KICAgIC8vIEZhZGUgb3ZlciBhIGZldyBtaWxsaXNlY29uZHMgaW5zdGVhZCBvZiBjbGlja2luZwogICAgY29uc3QgZ29hbCA9IHRoaXMucHJpbWVkID8gMSA6IDAKICAgIGZvciAobGV0IGkgPSAwOyBpIDwgb3V0Lmxlbmd0aDsgaSsrKSB7CiAgICAgIHRoaXMubGV2ZWwgKz0gKGdvYWwgLSB0aGlzLmxldmVsKSAqIDAuMDEyCiAgICAgIGlmICh0aGlzLnByaW1lZCkgeyB0aGlzLmxhc3QgPSB0aGlzLnJpbmdbdGhpcy5yZWFkICYgMzI3NjddOyB0aGlzLnJlYWQrKyB9IGVsc2UgdGhpcy5sYXN0ICo9IDAuOTk1CiAgICAgIG91dFtpXSA9IHRoaXMubGFzdCAqIHRoaXMubGV2ZWwKICAgIH0KICAgIGlmICh0aGlzLnByaW1lZCkgeyB0aGlzLnBsYXllZCArPSBvdXQubGVuZ3RoOyBpZiAodGhpcy5wbGF5ZWQgJSAyNTYgPT09IDApIHRoaXMuZmVlZD8ucG9zdE1lc3NhZ2UoeyBwbGF5ZWQ6IHRoaXMucGxheWVkIH0pIH0KICAgIHJldHVybiB0cnVlCiAgfQp9CnJlZ2lzdGVyUHJvY2Vzc29yKCdlbmdpbmUtcGxheWVyJywgRW5naW5lUGxheWVyKQo=`,``+import.meta.url)),this.master=new GainNode(t,{gain:0});let n=new DynamicsCompressorNode(t,{threshold:-9,ratio:8,attack:.004,release:.18,knee:6});this.master.connect(n).connect(t.destination),this.own=new GainNode(t),this.direct=new GainNode(t),this.own.connect(this.direct).connect(this.master),this.engine=new GainNode(t,{gain:0}),this.tone=new BiquadFilterNode(t,{type:`lowpass`,frequency:3e3,Q:.3}),this.exhaust=new GainNode(t),this.plain=new GainNode(t,{gain:+!this.quiet}),this.hushed=new GainNode(t,{gain:this.quiet?m0.level:0});let r=[0,1].map(()=>new BiquadFilterNode(t,{type:`lowpass`,frequency:m0.cut,Q:-3}));this.engine.connect(this.plain).connect(this.exhaust),this.engine.connect(r[0]).connect(r[1]).connect(this.hushed).connect(this.exhaust),this.exhaust.connect(this.own),this.echo(t);let i=new AudioWorkletNode(t,`engine-player`,{numberOfInputs:0,outputChannelCount:[1]});i.connect(this.tone).connect(this.engine);let a=new MessageChannel;i.port.postMessage({port:a.port1},[a.port1]),this.worker=new Worker(new URL(new URL(`engine-worker-Dx3ZbEOz.js`,import.meta.url).href,``+import.meta.url),{type:`module`}),this.worker.onmessage=({data:e})=>{e.state?(this.state=e.state,this.why=e.why):this.stats=e.stats},this.worker.postMessage({player:a.port2,engine:e,wasm:new URLSearchParams(location.search).has(`wasm`),steady:this.steady},[a.port2]);let o=t.createBuffer(2,t.sampleRate*3,t.sampleRate);for(let e=0;e<2;e++){let t=o.getChannelData(e);for(let e=0;e<t.length;e++)t[e]=Math.random()*2-1}let s=(e,n,r,i,a=1)=>{let s=new AudioBufferSourceNode(t,{buffer:o,loop:!0,playbackRate:a}),c=new BiquadFilterNode(t,{type:n,frequency:r,Q:i}),l=new GainNode(t,{gain:0});s.connect(c).connect(l).connect(e===`wind`?this.master:this.own),s.start(0,Math.random()*3),this.noises[e]={gain:l,filter:c}};s(`wind`,`bandpass`,420,.5),s(`roll`,`lowpass`,180,.6,.7),s(`scrub`,`bandpass`,900,1),s(`thump`,`lowpass`,210,.9,.6),s(`scrape`,`bandpass`,1900,2.2,.8),s(`whirr`,`lowpass`,340,0,.8),this.makeStarter(t),this.makeTraffic(t,o),this.makeTyres(t);let c=function(e,t,n){let r=Math.floor(e*t),i=new Float32Array(r),a=new a1(n),o=()=>a.next(),s=(n,a,s,c,l,u)=>{for(let d=0;d<n*t;d++){let t=Math.floor(o()*r),n=a*(s/a)**o(),d=l*(.15+o()**u)*(o()<.5?-1:1),f=c*e/n,p=2*Math.PI*n/e;for(let e=0,n=Math.min(r,Math.floor(f*6));e<n;e++)i[(t+e)%r]+=d*Math.min(1,e/(.4*f))*Math.exp(-e/f)*Math.sin(p*e)}};s(150,55,130,.9,.6,2),s(420,140,420,.7,.9,3),s(60,350,750,.6,.45,5);let c=0;for(let e of i)c+=e*e;let l=d1/Math.sqrt(c/r);for(let e=0;e<r;e++)i[e]*=l;return i}(t.sampleRate,4.3,5),l=t.createBuffer(1,c.length,t.sampleRate);l.copyToChannel(c,0);let u=new AudioBufferSourceNode(t,{buffer:l,loop:!0}),d=new GainNode(t,{gain:0});u.connect(new BiquadFilterNode(t,{type:`lowpass`,frequency:620,Q:.4})).connect(d).connect(this.own),u.start(),this.dirt={gain:d,src:u}}dirt;glass;makeTyres(e){let t=new BiquadFilterNode(e,{type:`highpass`,frequency:420,Q:.6}),n=new BiquadFilterNode(e,{type:`lowpass`,frequency:1500,Q:.5}),r=new BiquadFilterNode(e,{type:`lowpass`,frequency:2600,Q:.4});t.connect(n).connect(r).connect(this.own),this.glass={door:n,top:r},this.tyres=[1040,860].map((n,r)=>{let i=function(e,t,n,r){let i=Math.floor(e*t),a=Math.floor(e*.25),o=new Float32Array(i+a),s=new a1(r),c=()=>s.next();for(let t=0;t<4;t++){let r=n*[1,1.043,.94,1.51][t],i=[1,.75,.6,.34][t],a=c(),s=0,l=0,u=0,d=0;for(let t=0;t<o.length;t++){s+=(c()-.5)*9e-4-s*12e-5,l+=((c()-.5)*.9-l)*.012,u+=((c()-.5)*28-u)*.0035,(a+=r*(1+W(s,-.05,.05)+l*.35)/e)>=1&&--a;let n=a*2*Math.PI,f=c()*2-1;d+=(f-d)*.35;let p=Math.sin(n)+.62*Math.sin(2*n+.4)+.4*Math.sin(3*n+1.1)+.2*Math.sin(4*n+2)+.1*Math.sin(5*n);o[t]+=i*(p*W(.75+u,.15,1.5)+(f-d)*.5)}}let l=new Float32Array(i);for(let e=0;e<i;e++){let t=e<a?e/a:1;l[e]=o[e]*Math.sqrt(t)+(e<a?o[i+e]*Math.sqrt(1-t):0)}let u=0;for(let e of l)u+=e*e;let d=f1/Math.sqrt(u/i);for(let e=0;e<i;e++)l[e]*=d;return l}(e.sampleRate,3.1+r*.6,n,11+r),a=e.createBuffer(1,i.length,e.sampleRate);a.copyToChannel(i,0);let o=new AudioBufferSourceNode(e,{buffer:a,loop:!0}),s=new GainNode(e,{gain:0});return o.connect(s).connect(t),o.start(),{gain:s,src:o}})}walls=[];echo(e){this.walls=[-.8,.8].map((t,n)=>{let r=new GainNode(e,{gain:0}),i=new DelayNode(e,{delayTime:.031+n*.012,maxDelayTime:.2}),a=new BiquadFilterNode(e,{type:`lowpass`,frequency:2300,Q:.4});return this.exhaust.connect(r).connect(i).connect(a).connect(new StereoPannerNode(e,{pan:t})).connect(this.own),r})}starter=null;makeStarter(e){let t=new GainNode(e,{gain:0}),n=new BiquadFilterNode(e,{type:`lowpass`,frequency:420,Q:0});n.connect(t).connect(this.own);let r=[[`sine`,1],[`triangle`,.3]].map(([t,r])=>{let i=new OscillatorNode(e,{type:t,frequency:180});return i.connect(new GainNode(e,{gain:r})).connect(n),i.start(),i});this.starter={gain:t,tones:r}}outdoors(e){let t=new DelayNode(e,{maxDelayTime:1.2}),n=new BiquadFilterNode(e,{type:`lowpass`,frequency:9e3,Q:-3}),r=new StereoPannerNode(e),i=new GainNode(e,{gain:0}),a=new GainNode(e,{gain:0}),o=new BiquadFilterNode(e,{type:`peaking`,frequency:1600,Q:.5,gain:6}),s=new BiquadFilterNode(e,{type:`highpass`,frequency:320,Q:-3}),c=u1(e.sampleRate),l=e.createBuffer(2,c[0].length,e.sampleRate);return c.forEach((e,t)=>l.copyToChannel(e,t)),this.own.connect(t).connect(o).connect(n).connect(r).connect(i).connect(this.master),n.connect(s).connect(new ConvolverNode(e,{buffer:l,disableNormalization:!0})).connect(a).connect(this.master),{delay:t,tone:n,pan:r,far:i,hills:a,pause:0,fresh:!0}}lag=NaN;ramp=0;moment(e){let t=Number(document.timeline.currentTime??performance.now())/1e3,n=e-t;return Math.abs(n-this.lag)<.15?this.lag+=(n-this.lag)*.02:this.lag=n,t+this.lag}listen(e,t,n){let r=e.currentTime,i=(e,t,n)=>e.setTargetAtTime(t,r,n),a=this.moment(r);if(i(this.direct.gain,+!t,t?.012:.03),!t){this.air&&(i(this.air.far.gain,0,.012),i(this.air.hills.gain,0,.2),this.air.fresh=!0);return}let o=this.air??=this.outdoors(e),s=Math.min(1.1,t.dist/343);if(n||o.fresh){o.fresh=!1,o.pause=r+.06,i(o.far.gain,0,.012),i(o.hills.gain,0,.012);return}if(r<o.pause)return;o.pause&&(o.pause=0,o.delay.delayTime.cancelScheduledValues(r),o.delay.delayTime.setValueAtTime(s,r),this.ramp=r),this.ramp=Math.max(this.ramp+.002,a+.07),o.delay.delayTime.linearRampToValueAtTime(s,this.ramp);let{level:c,echo:l,cut:u,pan:d}=l1(t);i(o.tone.frequency,u,.05),i(o.pan.pan,d,.05),i(o.far.gain,c,.04),i(o.hills.gain,l,.1)}other=null;makeTraffic(e,t){let n=new StereoPannerNode(e),r=new GainNode(e,{gain:0}),i=new GainNode(e,{gain:0}),a=new GainNode(e,{gain:0});n.connect(this.master);let o=new AudioBufferSourceNode(e,{buffer:t,loop:!0,playbackRate:.9}),s=[0,1].map(()=>new BiquadFilterNode(e,{type:`lowpass`,frequency:180,Q:-3}));o.connect(s[0]).connect(s[1]).connect(r).connect(n),o.start();let c=new OscillatorNode(e,{type:`sawtooth`,frequency:70}),[l,u]=[0,1].map(()=>new BiquadFilterNode(e,{type:`lowpass`,frequency:170,Q:-3}));c.connect(l).connect(u).connect(i).connect(n),c.start();let d=new BiquadFilterNode(e,{type:`lowpass`,frequency:1700});d.connect(a).connect(n);let f=[392,494].map(t=>{let n=new OscillatorNode(e,{type:`sawtooth`,frequency:t});return n.connect(d),n.start(),n});this.other={pan:n,air:r,motor:i,hum:c,tones:s,horn:a,notes:f}}setEngine(e){this.lastGear=0,this.worker?.postMessage({engine:e})}get device(){let e=this.ctx;return e?`${e.sampleRate/1e3} kHz, ${(this.outputDelay*1e3).toFixed(0)} ms, device gaps ${e.playbackStats?.underrunEvents??`unknown`}`:``}get outputDelay(){return this.ctx?(this.ctx.baseLatency||0)+(this.ctx.outputLatency||0):0}felt=0;still=0;awake=!1;was=`off`;lastGear=0;knock(e,t){let n=this.noises.thump.gain.gain;n.cancelScheduledValues(e),n.setValueAtTime(t,e),n.setTargetAtTime(0,e+.03,.09)}update(e,t,n=0,r=h0,i=null,a=!1){let{ctx:o}=this;if(!o||!this.worker)return;let s=o.currentTime,c=(e,t,n=.03)=>e.setTargetAtTime(t,s,this.steady?Math.max(n,.06):n),l=!t&&(e.engine!==`off`||e.rpm>5);l&&(this.still=s);let u=l||s-this.still<.6,d;u!==this.awake&&this.worker.postMessage({asleep:!(this.awake=u)}),e.engine===`on`?(this.lastGear>0&&e.gear>0&&e.gear!==this.lastGear&&(d=e.gear>this.lastGear?`up`:`down`),e.gear>0&&(this.lastGear=e.gear)):this.lastGear=0,this.worker?.postMessage({control:{throttle:e.plate,rpm:e.rpm,ignition:e.ignition,shift:d}}),this.listen(o,i,a),c(this.master.gain,t||this.muted?0:this.volume,.05);let f=W(e.revs,0,1),p=W(e.plate,0,1),m=e.engine===`crank`?1.2:W(e.rpm/(e.spec.idle*.8),0,1);c(this.engine.gain,(.24+.5*f)*(.5+.5*p)*m),c(this.plain.gain,+!this.quiet,.08),c(this.hushed.gain,this.quiet?m0.level:0,.08);let h=this.quiet?m0.level:1;r.walls.forEach((e,t)=>c(this.walls[t].gain,.34*e,.15));let g=this.starter,_=this.noises;c(g.gain.gain,e.engine===`crank`?.085*h:0,e.engine===`crank`?.07:.09),c(_.whirr.gain.gain,e.engine===`crank`?.06*h:0,.07),g.tones.forEach((t,n)=>c(t.frequency,(e.engine===`crank`?Math.max(70,e.rpm/60*44):n0.rpm/60*44)*(1+n),.05)),e.engine!==this.was&&(e.engine===`crank`&&this.knock(s,.18),this.was=e.engine);let v=this.other,y=1/(1+(r.dist/7)**1.8),b=W(343/(343-W(r.closing,-90,90)),.7,1.4),x=K(1,16,r.speed),S=.28+.72*K(3,25,r.passing);c(v.pan.pan,r.pan*.85,.04),c(v.air.gain,1.4*y*x*S,.06);for(let e of v.tones)c(e.frequency,(130+3*r.speed)*b,.04);c(v.motor.gain,.2*y*S*h,.06),c(v.hum.frequency,(38+1.6*r.speed)*b,.04),c(v.horn.gain,r.horn?.3/(1+(r.dist/30)**1.3):0,.012),v.notes.forEach((e,t)=>c(e.frequency,[392,494][t]*b,.04));let C=5200*p*(.35+.65*f)+1600*f;c(this.tone.frequency,i?5e3+1.6*C:(1400+C)*(e.spec.open?1.3:1)+(e.spec.open?700*(1-p):0),.02),c(this.glass.door.frequency,i?3600:1500,.02),c(this.glass.top.frequency,i?6e3:2600,.02),e.engine===`crank`&&c(this.tone.frequency,750,.02);let w=Math.abs(e.speed),T=0,E=0;for(let t of e.wheels)T=Math.max(T,t.slide*(1-t.loose)*W(t.load/4e3,0,1)),E=Math.max(E,t.grounded?t.loose:0);let D=this.noises;c(D.wind.gain.gain,i?.006:.085*K(8,80,w)**1.5,.1),c(D.wind.filter.frequency,i?320:200+4*w,.1),c(D.roll.gain.gain,.5*K(1,45,w)),c(D.roll.filter.frequency,(90+4*w)*(i?3:1)),this.tyres.forEach((t,n)=>{let r=0;for(let t of e.wheels)t.front===(n===0)&&(r=Math.max(r,t.slide*(1-t.loose)*W(t.load/4e3,0,1)));let i=(e=>.11*K(.08,.5,e)+.3*K(.4,2.2,e))(r);c(t.gain.gain,i,i>t.gain.gain.value?.025:.07),c(t.src.playbackRate,((e,t)=>1.08-.2*K(.5,6,e)+.0016*Math.min(t,60))(r,w),.05)}),e.impact>this.felt+.4&&this.knock(s,Math.min(1.6,.25+.16*e.impact)),this.felt=e.impact,c(D.scrape.gain.gain,.3*K(.5,14,n),.02),c(D.scrape.filter.frequency,1500+22*n),c(D.scrub.gain.gain,.12*K(0,.8,T)),c(this.dirt.gain.gain,.29*E*K(.5,20,w),.06),c(this.dirt.src.playbackRate,.72+.4*K(2,40,w),.1)}},_0=[`valley`,`hollow`,`canyon`,`climb`,`ridge`,`skyline`,`descent`,`highway`,`passing`,`snake`,`river`,`grade`,`crest`,`drop`];_0.slice(0,7),_0.slice(7);var v0=e=>e===`climb`||e===`grade`,y0=e=>e===`descent`||e===`drop`,b0={valley:{length:[700,1500],next:{hollow:.58,canyon:.34,climb:.08},corners:{straight:.4,kink:.27,sweeper:.21,constant:.12},size:{straight:[160,420],kink:[110,240],sweeper:[170,330],constant:[48,85]},link:[40,160],half:3.4,crest:620,open:.85},hollow:{length:[1100,2300],next:{climb:.52,canyon:.38,valley:.1},corners:{esses:.42,constant:.2,tightening:.1,opening:.07,kink:.11,straight:.1},size:{esses:[48,95],constant:[42,100],tightening:[32,55],opening:[32,55],kink:[80,160],straight:[60,140]},link:[8,55],half:3.1,crest:260,open:.15},canyon:{length:[650,1350],next:{climb:.5,hollow:.4,valley:.1},corners:{constant:.3,esses:.27,tightening:.24,doubleApex:.19},size:{constant:[24,55],esses:[28,52],tightening:[19,32],doubleApex:[24,42]},link:[4,34],half:2.9,crest:170,open:.1},climb:{length:[700,2300],next:{ridge:.85,skyline:.15},corners:{hairpin:.3,tightening:.16,opening:.11,doubleApex:.14,constant:.24,esses:.05},size:{hairpin:[13.5,20],tightening:[22,40],opening:[22,40],doubleApex:[26,48],constant:[28,75],esses:[40,70]},link:[14,90],half:3.05,crest:190,open:.1},ridge:{length:[900,2100],next:{skyline:.6,descent:.4},corners:{sweeper:.27,constant:.25,opening:.13,tightening:.1,doubleApex:.07,kink:.12,straight:.06},size:{sweeper:[140,280],constant:[55,135],opening:[38,70],tightening:[38,70],doubleApex:[45,80],kink:[90,190],straight:[60,150]},link:[10,80],half:3.2,crest:330,open:.2},skyline:{length:[850,1700],next:{ridge:.3,descent:.7},corners:{sweeper:.5,kink:.28,straight:.22},size:{sweeper:[170,400],kink:[140,300],straight:[120,260]},link:[25,110],half:3.4,crest:560,open:.8},descent:{length:[700,2300],next:{valley:.3,hollow:.42,canyon:.28},corners:{hairpin:.24,tightening:.2,opening:.1,doubleApex:.14,constant:.26,esses:.06},size:{hairpin:[13.5,20],tightening:[22,40],opening:[22,40],doubleApex:[26,48],constant:[28,75],esses:[40,70]},link:[14,90],half:3.05,crest:200,open:.1},highway:{length:[1500,3e3],next:{passing:.42,snake:.28,river:.18,grade:.12},corners:{sweeper:.6,kink:.24,straight:.16},size:{sweeper:[210,480],kink:[240,480],straight:[120,300]},link:[15,130],half:3.7,crest:1100,open:.9},passing:{length:[1100,1900],next:{highway:.4,snake:.2,grade:.25,river:.15},corners:{sweeper:.6,kink:.15,straight:.25},size:{sweeper:[340,700],kink:[400,700],straight:[180,380]},link:[30,160],half:7.3,crest:1700,open:1},snake:{length:[1100,2300],next:{highway:.34,passing:.16,grade:.26,river:.24},corners:{esses:.52,constant:.26,opening:.08,tightening:.06,kink:.08},size:{esses:[62,125],constant:[60,130],opening:[48,75],tightening:[48,75],kink:[110,200]},link:[5,40],half:3.45,crest:430,open:.15},river:{length:[1300,2500],next:{snake:.36,grade:.4,highway:.24},corners:{constant:.36,esses:.18,sweeper:.3,kink:.1,straight:.06},size:{constant:[75,160],esses:[80,140],sweeper:[150,280],kink:[130,240],straight:[70,160]},link:[12,80],half:3.5,crest:700,open:.45},grade:{length:[1400,3400],next:{crest:.62,passing:.2,snake:.18},corners:{constant:.36,opening:.12,tightening:.1,doubleApex:.1,sweeper:.2,hairpin:.12},size:{constant:[50,130],opening:[42,75],tightening:[42,75],doubleApex:[48,90],sweeper:[140,260],hairpin:[21,30]},link:[14,90],half:3.5,crest:480,open:.25},crest:{length:[1200,2400],next:{drop:.5,highway:.2,snake:.18,passing:.12},corners:{sweeper:.46,constant:.24,kink:.18,straight:.12},size:{sweeper:[170,380],constant:[80,170],kink:[160,320],straight:[80,200]},link:[12,90],half:3.5,crest:640,open:.9},drop:{length:[1400,3400],next:{river:.44,highway:.36,snake:.2},corners:{constant:.34,opening:.12,tightening:.12,doubleApex:.1,sweeper:.22,hairpin:.1},size:{constant:[50,130],opening:[42,75],tightening:[42,75],doubleApex:[48,90],sweeper:[140,260],hairpin:[21,30]},link:[14,90],half:3.5,crest:500,open:.25}},x0=e=>e*(.5+.25*Math.min(1,Math.max(0,(e-4.2)/2.6))),S0=Math.PI/180,C0=e=>Math.min(45,Math.max(12,8+.17*e));function w0(e,t,n,r){let i=1/t,a=C0(t),o=n/i-a;if(o<2){o=2,a=Math.max(12,n/i-o);let t=e*n/(a+o);return[{len:a,k:t,camber:r},{len:o,k:t,camber:r},{len:a,k:0,camber:r}]}return[{len:a,k:e*i,camber:r},{len:o,k:e*i,camber:r},{len:a,k:0,camber:r}]}function T0(e,t){let{dir:n,radius:r,angle:i,camber:a}=e;switch(e.type){case`straight`:return[{len:E0(r),k:0,camber:1}];case`tightening`:case`opening`:{let o=r*t.range(1.9,2.6),s=C0(o),c=C0(r)*1.2,l=t.range(.32,.42),u=Math.max(4,l*i*o-s/2-c/2),d=s/2/o+u/o+c/2*(1/o+1/r),f=C0(r),p=Math.max(4,(i-d)*r-f/2),m=n/o,h=n/r;return e.type===`tightening`?[{len:s,k:m,camber:a},{len:u,k:m,camber:a},{len:c,k:h,camber:a},{len:p,k:h,camber:e.exitCamber},{len:f,k:0,camber:e.exitCamber}]:[{len:f,k:h,camber:a},{len:p,k:h,camber:a},{len:c,k:m,camber:a},{len:u,k:m,camber:e.exitCamber},{len:s,k:0,camber:e.exitCamber}]}case`doubleApex`:{let o=n/r,s=o*t.range(.25,.4),c=C0(r),l=t.range(6,18),u=(i-c*Math.abs(o)-c*1.4*(Math.abs(o)+Math.abs(s))-l*Math.abs(s))/2*r,d=Math.max(4,u);return[{len:c,k:o,camber:a},{len:d,k:o,camber:a},{len:c*1.4,k:s,camber:a},{len:l,k:s,camber:a},{len:c*1.4,k:o,camber:a},{len:d,k:o,camber:e.exitCamber},{len:c,k:0,camber:e.exitCamber}]}case`esses`:{let e=[],o=3+Math.floor(t.next()*3);for(let s=0,c=n;s<o;s++,c=-c){let n=r*t.range(.8,1.35);e.push(...w0(c,n,i*(s===0||s===o-1?.6:1)*t.range(.85,1.15),a))}return e}default:return w0(n,r,i,a)}}var E0=e=>e,ev=(e,t=0)=>{let n=0,r=t;for(let t of e)n+=t.len*(r+t.k)/2,r=t.k;return n},tv=1.15,nv=[{at:18.288,name:`60 ft`},{at:100.584,name:`330 ft`},{at:201.168,name:`1/8 mile`},{at:304.8,name:`1000 ft`},{at:402.336,name:`1/4 mile`},{at:804.672,name:`1/2 mile`},{at:1609.344,name:`1 mile`},{at:3218.688,name:`2 miles`}],rv=Math.PI,iv=e=>Math.atan2(Math.sin(e),Math.cos(e)),av=.25;function ov(e,t,n){let r=Math.sign(e),i=Math.abs(e),a=i*t-n,o=r/t;a<2&&(a=2,n=Math.min(n,i*t),o=r*i/(n+a));let s=[0,0,0,0],c=[0],l=0,u=0,d=0,f=0,p=0;for(let[e,t]of[[n,o],[a,o],[n,0]]){let n=Math.ceil(e/av),r=e/n,i=(t-f)/n;for(let e=0;e<n;e++){let e=d+(f+i/4)*(r/2);d+=(f+i/2)*r,f+=i,l+=Math.cos(e)*r,u+=Math.sin(e)*r,p+=r,s.push(l,u,d,f),c.push(p)}}let m=2*n+a;return{len:m,radius:1/Math.abs(o),pts:s,reach:l-u/Math.tan(e),at(e,t){let n=c.length-2,r=W(Math.floor(e/m*(n+1)),0,n);for(;r>0&&c[r]>e;)r--;for(;r<n&&c[r+1]<e;)r++;let i=W((e-c[r])/(c[r+1]-c[r]),0,1);for(let e=0;e<4;e++)t[e]=G(s[r*4+e],s[r*4+4+e],i);return t}}}function sv(e,t,n=1){let r=e.length,i=Math.max(1,Math.round(t/2/2));for(let t=0;t<n;t++){let t=e.slice(),n=0;for(let e=-i;e<=i;e++)n+=t[(e+r)%r];for(let a=0;a<r;a++)e[a]=n/(2*i+1),n+=t[(a+i+1)%r]-t[(a-i+r)%r]}return e}function cv(e,t){let n=t.length;for(let r=0;r<n;r++)e[r*20+2]=t[r],e[r*20+5]=(t[(r+1)%n]-t[(r+n-1)%n])/4}function lv(e,t,n,r,i,a){let o=Math.round(t/2)*20,s=Math.round(n/2)*20,c=e[o+3];return{s0:t,s1:n,n0:r,n1:i,tar:a,x:e[o+0],z:e[o+1],c:Math.cos(c),q:Math.sin(c),y0:e[o+2]-.14,y1:e[s+2]-.14}}function uv(e,t,n,r){let i=t-e.x,a=n-e.z,o=i*e.c+a*e.q,s=-i*e.q+a*e.c,c=Math.max(-o,o-(e.s1-e.s0)),l=Math.max(e.n0-s,s-e.n1);return r.d=c>0&&l>0?Math.hypot(c,l):Math.max(c,l),r.y=G(e.y0,e.y1,W(o/(e.s1-e.s0),0,1)),r}var dv=e=>[new Float32Array(e),new Float32Array(e)],fv={in:60,wall0:172,wall1:760,out:890,at:4.6,run:24,deep:150},pv={start:340,walls:1720,yard:[90,300],pad:[3700,4e3],deep:240},mv=new Map;function hv(e){if(e!==`circuit`&&e!==`strip`)return null;let t=mv.get(e);return t||mv.set(e,t=e===`circuit`?function(){let e=5280,{cells:t,corners:n,turn:r}=function(e,t,n){let r=e.length,i=e.map((t,n)=>Math.atan2(e[(n+1)%r][1]-t[1],e[(n+1)%r][0]-t[0])),a=i.map((e,t)=>iv(e-i[(t+r-1)%r])),o=e.map((e,t)=>ov(a[t],e[2],n(e[2]))),s=(t-o.reduce((e,t)=>e+t.len-2*t.reach,0))/e.reduce((t,n,i)=>t+Math.hypot(n[0]-e[(i+r-1)%r][0],n[1]-e[(i+r-1)%r][1]),0),c=e.map(e=>[e[0]*s,e[1]*s]),l=new Float64Array(t/2*20),u=[],d=[0,0,0,0],f=0,p=i[r-1];for(let e=0;e<r;e++){let n=o[e],i=c[(e+r-1)%r],s=p,m=Math.cos(s),h=Math.sin(s),g=Math.hypot(c[e][0]-i[0],c[e][1]-i[1])-n.reach-o[(e+r-1)%r].reach,_=c[e][0]-m*n.reach,v=c[e][1]-h*n.reach,y=f+g;for(let e=Math.ceil(f/2-1e-9);e*2<y+n.len-1e-9&&e<t/2;e++){let t=e*2-y;t<=0?(d[0]=t,d[1]=d[2]=d[3]=0):n.at(t,d),l[e*20+0]=_+d[0]*m-d[1]*h,l[e*20+1]=v+d[0]*h+d[1]*m,l[e*20+3]=s+d[2],l[e*20+4]=d[3]}u.push({n:e+1,s0:y,s1:y+n.len,apex:y+n.len/2,dir:Math.sign(a[e]),radius:n.radius,angle:Math.abs(a[e])}),f=y+n.len,p=s+a[e]}return{cells:l,corners:u,turn:p-i[r-1]}}([[1e3,0,46],[975,180,80],[1100,275,95],[1080,440,70],[1300,520,56],[1165,665,200],[1060,1e3,27],[985,785,55],[820,772,140],[110,540,72],[-40,665,58],[-200,490,160],[-420,505,78],[-455,130,50],[-120,215,62],[10,0,75]],e,e=>W(10+.25*e,18,70));{let e=t,n=[[60,38],[900,42],[1140,44],[1290,52],[1640,68],[1800,75],[1990,79],[2290,49],[2470,48],[2660,57],[2930,67],[3130,64],[3470,53],[3740,34],[3860,35],[4130,48],[4330,56],[4590,60],[4730,57],[4960,44],[5190,38]],r=e.length/20,i=r*2,a=new Float64Array(r);for(let e=0;e<r;e++){let t=e*2,r=n.findIndex(e=>e[0]>t),o=n[(r<0?0:r)-1]??n[n.length-1],s=n[r<0?0:r],c=o[0]>t?o[0]-i:o[0],l=r<0?s[0]+i:s[0];a[e]=G(o[1],s[1],(t-c)/(l-c))}sv(a,78,3),cv(e,a)}let i=e/2,a=dv(i),o=dv(i),s=dv(i),c=dv(i),l=[new Uint8Array(i).fill(1),new Uint8Array(i).fill(1)],u=new Float32Array(i),d=(e,t,n)=>{for(let r=Math.round(e/2);r<=Math.round(t/2);r++)n((r%i+i)%i,(r*2-e)/(t-e))};for(let e=0;e<i;e++)s[0][e]=s[1][e]=9,a[0][e]=a[1][e]=.3,u[e]=e*2<1e3||e*2>4500||e*2>2700&&e*2<3500?.92:.45;n.forEach((t,r)=>{let i=n[(r+n.length-1)%n.length],l=(t.s0-i.s1+e)%e,u=t.dir>0?0:1,f=11+34*(W(t.angle/rv*2,.3,1)*K(210,60,t.radius))*K(30,420,l);d(t.s0-45,t.s1+45,e=>{s[u][e]=Math.max(s[u][e],f),f>18&&(a[u][e]=Math.max(a[u][e],f>30?13:5),o[u][e]=Math.max(o[u][e],f>30?20:f-9))}),d(t.s0,t.s1,e=>{s[1-u][e]=Math.min(s[1-u][e],Math.max(4,.62*t.radius-6-6))}),t.angle<.3||(d(t.s0+5,t.s1-8,(e,t)=>{c[1-u][e]=Math.max(c[1-u][e],K(0,.1,t)*K(1,.9,t))}),d(t.s1-.3*(t.s1-t.s0),t.s1+34,(e,t)=>{c[u][e]=Math.max(c[u][e],K(0,.12,t)*K(1,.88,t))}),d(t.s0-22,t.s0+8,(e,t)=>{c[u][e]=Math.max(c[u][e],K(0,.2,t)*K(1,.8,t))}))}),d(fv.in,fv.out,e=>{s[1][e]=fv.run,a[1][e]=fv.run+2.4,o[1][e]=0}),d(fv.wall0+8,fv.wall1-8,e=>{l[1][e]=0}),d(130,800,e=>{l[0][e]=2});for(let e of[0,1])sv(s[e],26,2),sv(a[e],14,2),sv(o[e],18,2);sv(u,160,2);for(let n=0;n<i;n++){let r=n*20,i=n*2,a=K(1e3,1130,i)*K(5280,5190,i);t[r+7]=6,t[r+15]=u[n],t[r+6]=.062*Math.tanh(t[r+4]*90),t[r+18]=s[0][n],t[r+19]=s[1][n];let o=t=>c1(Math.cos(i/e*2*rv)*7+t,Math.sin(i/e*2*rv)*7,911);t[r+8]=4+6*o(3),t[r+10]=a*6*o(23),t[r+9]=t[r+11]=.17}return{course:`circuit`,lap:e,count:i,turn:r,cells:t,pave:a,trap:o,rail:l,kerb:c,corners:n,lines:[384,2020,3640],grid:{s:294,n:2.6},walls:[{side:1,s0:fv.wall0,s1:fv.wall1,at:6+fv.at}],yards:[lv(t,fv.wall0-20,fv.wall1+20,6+fv.run,6+fv.run+fv.deep,!0),lv(t,250,640,-52,-18.6,!1)]}}():function(){let e=16128,t=ov(rv,620,300),n=e/2-t.len,r=e/2,i=new Float64Array(r*20),a=[],o=[0,0,0,0],s=t.pts[t.pts.length-3],c=dv(r),l=dv(r),u=dv(r),d=[new Uint8Array(r),new Uint8Array(r)],f=dv(r),p=new Float64Array(r);for(let i=0;i<r;i++){let r=i*2%(e/2)-n;p[i]=r>0?155*t.at(r,o)[3]:0}sv(p,90,2);for(let a=0;a<r;a++){let r=a*2,l=r>=e/2,u=r-(l?e/2:0),m=a*20;u<=n?(o[0]=u,o[1]=o[2]=o[3]=0):(t.at(u-n,o),o[0]+=n),i[m+0]=l?n-o[0]:o[0],i[m+1]=l?s-o[1]:o[1],i[m+3]=o[2]+(l?rv:0),i[m+4]=o[3];let h=p[a];i[m+6]=h,i[m+7]=9,i[m+15]=1,i[m+8]=-20*h,i[m+9]=.45,i[m+11]=.1,i[m+10]=0;let g=K(.02,.1,h),_=u>pv.start-6&&u<pv.start+pv.walls;f[0][a]=_?.4:G(9,1.5,g),f[1][a]=_?.4:9,c[0][a]=c[1][a]=3.4,d[0][a]=_?2:+(g>.3),d[1][a]=_?2:0}let m=new Float64Array(r);for(let e=0;e<r;e++)m[e]=20+10*i[e*20+6];cv(i,m);for(let e of[0,1]){sv(f[e],10);for(let t=0;t<r;t++)i[t*20+(e?19:18)]=f[e][t]}let h=[],g=[];for(let r of[0,e/2])a.push({n:r?2:1,s0:r+n,s1:r+e/2,apex:r+n+t.len/2,dir:1,radius:620,angle:rv}),g.push(r+pv.start),h.push(lv(i,r+pv.yard[0],r+pv.yard[1],10,119,!0),lv(i,r+pv.pad[0],r+pv.pad[1],10,9+pv.deep,!0),lv(i,r+pv.start+10,r+pv.start+460,14,53,!1),lv(i,r+pv.start-40,r+pv.start+460,-57,-14,!1));return{course:`strip`,lap:e,count:r,turn:2*rv,cells:i,pave:c,trap:l,rail:d,kerb:u,corners:a,yards:h,walls:[],lines:g,grid:{s:pv.start,n:4.5}}}()),t}var gv={d:0,y:0},_v=4096,vv=new Set([`valley`,`skyline`,`highway`,`passing`]),yv=new Set([`highway`,`passing`,`snake`,`crest`]),bv={depth:2.3,flat:2.4,bank:3.4,water:4.2,clear:5.5},xv={...bv,depth:3.4},Sv={depth:3.9,flat:4.4,bank:5.6,water:7.4,clear:9},Cv=(e,t)=>e===`sierra`?Sv:t<3?xv:bv,wv=class{seed;region;count=0;bends=[];movements=[];bridges=[];forced=0;venue;blocks=[];rng;macro0;noiseSeed;cur=new Float64Array(20);s=0;form=`valley`;formEnd=0;gradeTarget=0;wave=1;topTarget=180;sinceSkyline=3e3;sinceBridge=1e3;highSide=1;creekSide=1;traverse=1;camber=1;grid=new Map;constructor(e,t=`appalachia`){this.region=t;let n=this.venue=hv(t);if(this.seed=i1(n?t:t===`sierra`?`sierra/${e}`:e),this.rng=new a1(this.seed),this.noiseSeed=this.seed^0x5bd1e995,this.macro0=n?0:this.rng.range(-Math.PI,Math.PI),n){this.count=n.count*20*2;return}let r=this.cur;r[3]=this.macroHeading(0),r[2]=this.rng.range(12,30);let i=t===`sierra`?`highway`:`valley`;i===`highway`&&(r[2]+=25),r[7]=b0[i].half,r[17]=_0.indexOf(i),r[8]=r[10]=3,r[9]=r[11]=.05,r[15]=.8,r[12]=14,this.begin(i,this.rng.range(450,700)),this.push(),this.lay([{len:220,k:0,camber:1}],null)}get length(){return(this.count-1)*2}ensure(e){for(;this.length<e;)this.venue?this.count+=this.venue.count:this.advance()}get(e,t){let n=this.venue;return n?n.cells[e%n.count*20+t]+(t===3?Math.floor(e/n.count)*n.turn:0):this.blocks[e/_v|0][e%_v*20+t]}at(e,t){let n=W(e/2,0,this.count-1.000001),r=Math.floor(n),i=n-r,a=this.venue,o=a?a.cells:this.blocks[r/_v|0],s=(a?r%a.count:r%_v)*20,c=a?a.cells:this.blocks[(r+1)/_v|0],l=(a?(r+1)%a.count:(r+1)%_v)*20;for(let e=0;e<20;e++)t[e]=o[s+e]+(c[l+e]-o[s+e])*i;let u=i*i,d=u*i,f=d-2*u+i,p=d-u,m=2*d-3*u+1,h=o[s+3],g=c[l+3];if(t[0]=m*o[s+0]+(1-m)*c[l+0]+2*(f*Math.cos(h)+p*Math.cos(g)),t[1]=m*o[s+1]+(1-m)*c[l+1]+2*(f*Math.sin(h)+p*Math.sin(g)),t[2]=m*o[s+2]+(1-m)*c[l+2]+2*(f*o[s+5]+p*c[l+5]),t[17]=o[s+17],a){let e=Math.floor(r/a.count)*a.turn;t[3]=h+(g+(l<s?a.turn:0)-h)*i+e}return t}macroHeading(e){return this.venue?0:this.macro0+.62*c1(e/5200,.5,this.noiseSeed)+.25*c1(e/1700,7.5,this.noiseSeed)}formAt(e){return _0[this.get(W(Math.round(e/2),0,this.count-1),17)]}begin(e,t){let n=b0[e];this.movements.length&&(this.movements[this.movements.length-1].s1=this.s),this.movements.push({s0:this.s,s1:1/0,form:e}),this.form=e,this.formEnd=this.s+(t??this.rng.range(...n.length)),e===`climb`&&(this.topTarget=this.rng.range(125,195)),e===`descent`&&(this.topTarget=this.rng.range(8,45)),(e===`hollow`||e===`canyon`)&&(this.creekSide=this.rng.sign()),e===`grade`&&(this.topTarget=this.rng.range(185,260)),e===`drop`&&(this.topTarget=this.rng.range(28,60)),e===`river`&&(this.creekSide=this.rng.sign()),(e===`ridge`||yv.has(e))&&(this.highSide=this.rng.sign()),this.wave=this.rng.sign()}advance(){let{rng:e}=this,t=this.cur[2];if(v0(this.form)?t>this.topTarget||this.s>this.formEnd+1500:y0(this.form)?t<this.topTarget:this.s>this.formEnd){let n={...b0[this.form].next};this.form===`ridge`&&(n.skyline=W((this.sinceSkyline-2500)/5e3,0,1)*2.2),this.form===`climb`&&this.sinceSkyline<7e3&&(n.skyline=0),this.region===`sierra`&&(t>95&&delete n.river,t>150&&(delete n.grade,v0(this.form)||(n.drop=(n.drop??0)+.4))),this.begin(e.weighted(n))}this.element()}element(){let{rng:e}=this,t=b0[this.form],n={cur:this.cur.slice(),rng:e.state(),s:this.s,creek:this.creekSide,high:this.highSide};for(let r=0;;r++){this.cur.set(n.cur),this.s=n.s,this.creekSide=n.creek,this.highSide=n.high,r&&e.restore(n.rng+r*0x9e3779b9>>>0);let i=this.pickCorner(r),a=T0(i,e),o=e.range(...t.link);i.type!==`straight`&&a.push({len:o,k:0,camber:1}),this.setGrade(i);let s=this.clear(a);if(!(!s&&r<24)){if(!s){this.forced++,this.lay([{len:40,k:0,camber:1}],null);return}this.lay(a,i.type===`straight`?null:{s0:this.s,s1:this.s+a.slice(0,-1).reduce((e,t)=>e+t.len,0),type:i.type,dir:i.dir,radius:i.radius,form:this.form,offCamber:i.camber<0||i.exitCamber<0});return}}}pickCorner(e){let{rng:t}=this,n=b0[this.form],r=this.cur[3]-this.macroHeading(this.s),i=v0(this.form)||y0(this.form),a={...n.corners};Math.abs(r)<50*S0?delete a.hairpin:i&&(a.hairpin=(a.hairpin??0)*2.4),e>12&&(delete a.esses,delete a.hairpin);let o=t.weighted(a),s=t.range(...n.size[o]??[60,100]),c;switch(o){case`kink`:c=t.range(8,22)*S0;break;case`sweeper`:c=t.range(24,62)*S0;break;case`esses`:c=t.range(32,62)*S0;break;case`hairpin`:c=W(Math.abs(r)+t.range(62,88)*S0,125*S0,176*S0);break;case`tightening`:case`opening`:c=t.range(62,120)*S0;break;case`doubleApex`:c=t.range(85,135)*S0;break;default:c=t.range(i?45:28,i?105:88)*S0}let l=(i?84:vv.has(this.form)?48:70)*S0,u=t.sign();if(Math.abs(r)>10*S0&&t.chance(.35+.65*Math.abs(r)/l)&&(u=-Math.sign(r)),o===`hairpin`&&(u=-Math.sign(r)),o!==`esses`&&o!==`straight`){Math.abs(r+u*c)>l&&(u=-u);let e=u>0?l-r:l+r;c=Math.min(c,Math.max(e,9*S0))}let d=t.range(.85,1.1),f=d;return(o===`tightening`||o===`opening`||o===`doubleApex`)&&t.chance(.3)&&(f=-t.range(.25,.5)),this.form===`ridge`&&t.chance(.3)&&(this.highSide=-this.highSide,o!==`kink`&&(d=f=-t.range(.3,.6))),(this.form===`hollow`||this.form===`canyon`||this.form===`river`)&&this.sinceBridge>(this.form===`river`?300:420)&&o!==`esses`&&t.chance(this.form===`river`?.6:.4)&&(this.creekSide=-this.creekSide,f=d=-t.range(.1,.35)),{type:o,dir:u,radius:s,angle:c,camber:d,exitCamber:f}}setGrade(e){let{rng:t}=this,n=this.cur[2];switch(this.wave=-this.wave,this.form){case`valley`:this.gradeTarget=W((22-n)/500,-.03,.03)+this.wave*t.range(.004,.022);break;case`hollow`:this.gradeTarget=W((48-n)/1100,-.03,.035)+this.wave*t.range(.008,.035);break;case`canyon`:this.gradeTarget=W((55-n)/800,-.03,.045)+this.wave*t.range(.005,.04);break;case`climb`:this.gradeTarget=e.type===`hairpin`?t.range(.035,.06):t.range(.06,.108);break;case`descent`:this.gradeTarget=-(e.type===`hairpin`?t.range(.035,.06):t.range(.06,.108));break;case`ridge`:this.gradeTarget=W((162-n)/900,-.03,.03)+this.wave*t.range(.022,.062);break;case`skyline`:this.gradeTarget=W((185-n)/900,-.02,.03)+this.wave*t.range(.012,.04);break;case`highway`:this.gradeTarget=W((W(n,45,190)-n)/700,-.03,.03)+this.wave*t.range(.012,.045);break;case`passing`:this.gradeTarget=W((W(n,45,190)-n)/700,-.02,.02)+this.wave*t.range(.01,.04);break;case`snake`:this.gradeTarget=W((W(n,45,200)-n)/700,-.03,.03)+this.wave*t.range(.012,.05);break;case`river`:this.gradeTarget=W((45-n)/900,-.03,.02)+this.wave*t.range(.004,.022);break;case`crest`:this.gradeTarget=W((225-n)/900,-.03,.03)+this.wave*t.range(.018,.05);break;case`grade`:this.gradeTarget=e.type===`hairpin`?t.range(.03,.05):t.range(.045,.078);break;case`drop`:this.gradeTarget=-(e.type===`hairpin`?t.range(.03,.05):t.range(.045,.078))}}clear(e){let t=this.cur[0],n=this.cur[1],r=this.cur[3],i=this.cur[4],a=this.s;if(Math.abs(r+ev(e,i)-this.macroHeading(a))>105*S0)return!1;let o=this.cur[2];for(let s of e){let e=Math.max(1,Math.round(s.len/2)),c=(s.k-i)/e;for(let s=0;s<e;s++)if(r+=(i+c/2)*2,i+=c,t+=Math.cos(r)*2,n+=Math.sin(r)*2,a+=2,s%3==0&&!this.roomAt(t,n,o+this.gradeTarget*(a-this.s),a))return!1}return!0}roomAt(e,t,n,r){let i=Math.floor(e/40),a=Math.floor(t/40);for(let o=-1;o<=1;o++)for(let s=-1;s<=1;s++){let c=this.grid.get((i+o)*73856093+(a+s)*19349663);if(c){for(let i of c)if(!(r-i*2<75)&&Math.hypot(this.get(i,0)-e,this.get(i,1)-t)<(this.region===`sierra`?13+this.get(i,7)+Math.max(this.cur[7],b0[this.form].half):17)+1.25*Math.abs(this.get(i,2)-n))return!1}}return!0}lay(e,t){t&&this.bends.push(t);for(let t of e){let e=Math.max(1,Math.round(t.len/2)),n=(t.k-this.cur[4])/e;for(let r=0;r<e;r++)this.step(this.cur[4]+n,t.camber)}}step(e,t){let n=this.cur,r=b0[this.form],i=this.noiseSeed,a=n[3],o=a+(n[4]+e)/2*2,s=(a+o)/2,c=W(this.gradeTarget-n[5],-2/r.crest,2/r.crest);n[2]+=(n[5]+c/2)*2,n[5]+=c,n[0]+=Math.cos(s)*2,n[1]+=Math.sin(s)*2,n[3]=o,n[4]=e,this.s+=2,this.sinceSkyline=this.form===`skyline`?0:this.sinceSkyline+2;let l=(e,t,r)=>{n[e]+=(t-n[e])*(1-Math.exp(-2/r))};this.camber+=(t-this.camber)*(1-Math.exp(-2/9)),n[6]=.078*Math.tanh(e*62)*this.camber,this.region===`sierra`?n[7]+=W(r.half-n[7],-.056,.056):l(7,r.half,40),l(15,r.open,60);let u=c1(this.s/130,3.5,i),d=c1(this.s/130,9.5,i),f=this.region===`sierra`?c1(this.s/190,15.5,i):0,p=0,m=.1,h=0,g=.1,_=0,v=0;switch(this.form){case`valley`:p=3+3*u,h=3+3*d,m=g=.05;break;case`hollow`:{let e=34+14*u,t=40+14*d;this.creekSide>0?(p=e,m=.55,h=t,g=.3):(h=e,g=.55,p=t,m=.3),v=1,_=.15;break}case`canyon`:{let e=21+8*u,t=24+8*d;this.creekSide>0?(p=e,m=3.4,h=t,g=1.5):(h=e,g=3.4,p=t,m=1.5),_=v=1;break}case`climb`:case`descent`:case`grade`:case`drop`:{let e=this.macroHeading(this.s)+(y0(this.form)?Math.PI:0),t=Math.sin(e-o);this.traverse+=(t-this.traverse)*.12;let n=this.traverse,r=(30+8*u)*n,i=(34+8*d)*n;if(h=n>0?r:i,p=n>0?-i:-r,g=.28+.75*Math.max(0,n)+.35*Math.max(0,-n),m=.28+.75*Math.max(0,-n)+.35*Math.max(0,n),_=.45*Math.abs(n),this.region===`sierra`){let e=Math.abs(n)*K(0,.4,f);n>0?g+=1.6*e:m+=1.6*e,_=Math.max(_,e)}break}case`ridge`:{let e=9+6*u,t=-52+12*d;this.highSide>0?(h=e,g=.45,p=t,m=.5):(p=e,m=.45,h=t,g=.5),_=.3;break}case`skyline`:p=-72+14*u,h=-72+14*d,m=g=.42,_=.1;break;case`highway`:case`passing`:{let e=K(.3,.55,f),t=G(9+8*u,15+3*u,e),n=G(-13+9*d,7+4*d,e),r=G(.2,2.4,e),i=G(.2,1.6,e);this.highSide>0?(h=t,g=r,p=n,m=i):(p=t,m=r,h=n,g=i),_=.1+.85*e;break}case`snake`:{let e=K(-.1,.25,f),t=13+6*u,n=G(-30+9*d,9+4*d,e),r=G(.8,2.6,e);this.highSide>0?(h=t,g=3,p=n,m=r):(p=t,m=3,h=n,g=r),_=1;break}case`river`:{let e=34+14*u,t=42+14*d;this.creekSide>0?(p=e,m=.8,h=t,g=.42):(h=e,g=.8,p=t,m=.42),v=1,_=.55;break}case`crest`:{let e=7+7*u,t=-66+14*d;this.highSide>0?(h=e,g=.4,p=t,m=.5):(p=e,m=.4,h=t,g=.5),_=.45}}l(8,p,26),l(10,h,26),l(9,m,26),l(11,g,26),l(16,_,30),l(13,v,35);let y=Cv(this.region,n[7]),b=this.creekSide*(this.region===`sierra`?17+2*u:this.form===`canyon`?9.5:14+3*u);v>0&&n[13]<.02?n[12]=b:n[12]+=W(b-n[12],-1.24,1.24);let x=n[13]>.25&&Math.abs(n[12])<n[7]+y.clear;if(l(14,+!!x,1.2),x){let e=this.bridges[this.bridges.length-1];e&&this.s-e.s1<=4?e.s1=this.s:this.bridges.push({s0:this.s,s1:this.s}),this.sinceBridge=0}else this.sinceBridge+=2;n[17]=_0.indexOf(this.form),this.push()}push(){let e=this.count++;if(e%_v===0&&this.blocks.push(new Float64Array(_v*20)),this.blocks[e/_v|0].set(this.cur,e%_v*20),e%3==0){let t=Math.floor(this.cur[0]/40)*73856093+Math.floor(this.cur[1]/40)*19349663,n=this.grid.get(t);n?n.push(e):this.grid.set(t,[e])}}};function Tv(e,t,n){let r=e-8-.7*n;return Math.max(0,r>0?t+Math.sqrt(6*r+16)-4:Math.max(t*.75,t+.5*r))}var Ev=class{a=new Float64Array(20);pace;limit;lead=null;dir=1;cap=1/0;constructor(e=.6,t=40){this.pace=e,this.limit=t}place(e){return x0(e)}drive(e,t,n){let r=Math.max(0,e.speed),{road:i}=t,{a,dir:o}=this;i.ensure(t.s+500);let s=4+.42*r;i.at(Math.max(0,t.s+o*s),a);let c=o*this.place(a[7]),l=a[0]-Math.sin(a[3])*c,u=a[1]+Math.cos(a[3])*c,d=l-e.pos[0],f=u-e.pos[2],p=d*e.fwd[0]+f*e.fwd[2],m=d*e.right[0]+f*e.right[2],h=2*m/(p*p+m*m);n.steer=W((Math.atan(e.spec.wheelbase*h)+.0035*r*r*h)/e.lock(r),-1,1);let g=Math.min(this.limit,this.cap);o<0&&(g=Math.min(g,Math.sqrt(6*Math.max(0,t.s-40))));for(let e=0,n=Math.max(160,r*r/8.4+30);e<n;e+=4){let n=Math.abs(i.at(Math.max(0,t.s+o*e),a)[4]);g=Math.min(g,Math.sqrt(this.pace*9.81/Math.max(n,1e-4)+8.4*e))}this.lead&&(g=Math.min(g,Tv(this.lead.gap,this.lead.v,r)));let _=g-r;n.throttle=this.press(W(.12+_*.35,0,1)),n.brake=W(-.05-_*.22,0,1),n.brake>0&&(n.throttle=0),(e.stick||!e.assists.auto||n.own)&&this.shift(e,n)}press(e){return e}shifting=!1;shift(e,t){let{redline:n}=e.spec,r=e.gear;if(r<0)t.up=e.speed>-1,t.clutch=1,e.speed<-1&&(t.throttle=0,t.brake=1);else{if(t.up=t.down=!1,r!==0&&(this.shifting=!1),r>0){let i=e.wheelRpm(r);t.up=r<e.top&&i>n*(t.throttle>.8?.9:.5),t.down=!t.up&&r>1&&i<n*.24,this.shifting=t.up||t.down}t.clutch=0,this.shifting&&e.stick&&(t.clutch=1,t.throttle=0)}}},ey=2.20462,ty=.737562;function ny(e){let{rpm:t,torque:n}=p1[e.engine],r=n.map((e,n)=>e*ty*t[n]/5252),i=e=>e.indexOf(Math.max(...e)),a=i(r),o=i(n);return{hp:r[a],hpAt:t[a],lbft:n[o]*ty,lbftAt:t[o]}}function ry({gears:e,stick:t,manualOnly:n}){return t?n?`${t.gears.length}-speed manual`:`${e.length}-speed or ${t.gears.length}-speed manual`:`${e.length}-speed`}var iy=6,ay=62,oy=7,sy={least:.235,low:.18},cy={calm:1.3,cruise:.9,push:.35,slow:.4,undo:3,strained:6},ly=class{mood=`cruise`;top=new Float64Array(ay);a=new Float64Array(20);calm=0;since=9;last=0;strain=0;climb=0;power;ahead={low:0,lowAt:0,peak:0,dip:0,soon:0};judge(e,t,n,r){let{spec:i,gear:a}=t,o=Math.max(0,t.speed),s=i.redline,c=(e,n=o)=>t.revsAt(e,n)/s;if(this.since+=e,this.climb-=e,a<1||t.shiftTimer>0)return 0;this.play(t,n,r,o);let{low:l,lowAt:u,peak:d,dip:f,soon:p}=this.ahead,m=d-l,h=!!r.lead&&!r.passing&&r.lead.gap<25+1.2*o,g=(h?7:4)-(this.mood===`push`?2:0),_=r.passing||m>g,v=this.mood,y=!r.passing&&(r.brake>.04||p<o-1.2);this.mood=y?`slow`:_?r.passing||u<.9?`push`:`hold`:f<o*.85-1?`hold`:`cruise`,this.calm=this.mood===`cruise`?this.calm+e:0,v!==this.mood&&(this.strain=0);let b=r.passing?.6:G(.42,.62,K(3,12,m)),x=i.idle/s,S=(e,n)=>{let r=c(2,e)<Math.max(1.25*x,.16)?1:2;for(;r<t.top&&c(r,e)>n;)r++;return r},C=c(a),w=Math.abs(t.accel[2])>3.4,T=C<Math.max(sy.low,1.3*x),E=0;if(C>.965)E=1;else if(this.mood===`slow`){let e=_||!h&&o-f>5||r.brake>.45,t=_?S(l,b):S(f,.45);e&&a>t&&this.since>cy.slow&&c(a-1)<.85&&r.brake>(w?.12:.04)&&(E=-1)}else if(this.mood===`push`)C>(r.passing?.92:G(.74,.92,K(4,12,m)))&&(r.passing||c(a,d)>.93)?E=1:a>S(o,b)&&C<b*.72&&this.since>cy.push&&(!w||T)&&(E=-1);else if(this.mood===`cruise`){let i=this.easy(t,n,r,Math.min(o,f));this.strain=this.pulls(t,n,r,a,o)>.9?this.strain+e:0,i>a&&this.calm>cy.calm&&this.climb<=0&&!w?E=1:this.strain>.6&&(E=-1,this.climb=cy.strained)}return!E&&T&&a>1&&(a>2||C<1.2*x)&&(E=-1),E>0&&(a>=t.top||C<.9&&(this.since<cy.cruise||this.last<0&&this.since<cy.undo))&&(E=0),E<0&&(a<=1||c(a-1)>.93||this.since<cy.push||this.last>0&&this.since<cy.undo&&!(this.mood===`slow`||r.passing||T))&&(E=0),E&&(this.since=0,this.last=E,this.strain=0,E<0&&(this.calm=0)),E}easy(e,t,n,r){let{redline:i,idle:a}=e.spec,o=Math.max(sy.least*i,1.7*a);for(let i=e.top;i>1;i--)if(e.revsAt(i,r)>o&&this.pulls(e,t,n,i,r)<.62)return i;return 1}pulls(e,t,n,r,i){let{spec:a}=e,o=e=>t.at(Math.max(0,n.s+n.dir*e),this.a)[2],s=(o(70)-o(0))/70,c=.6*a.dragArea*i*i+a.mass*9.81*(.014+s),l=e.revsAt(r,i);return Math.max(0,c)/Math.max(1,e.map.at(l,1,1)*.94*l/9.5493/Math.max(i,1))}play(e,t,n,r){let{top:i,a}=this,o=e.spec.mass,s=.7*(this.power??=ny(e.spec).hp)*746/o;for(let e=0;e<ay;e++){let r=n.s+n.dir*e*iy;i[e]=Math.min(n.limit,n.cap,r<40?0:99,Math.sqrt(n.pace*9.81/Math.max(Math.abs(t.at(Math.max(0,r),a)[4]),1e-4)))}for(let e=60;e>=0;e--)i[e]=Math.min(i[e],Math.sqrt(i[e+1]**2+8.4*iy));let c=0,l=r,u=r,d=0,f=0,p=r,m=r,h=this.ahead;h.low=h.peak=r,h.lowAt=0;for(let e=.2;e<=oy;e+=.2){let t=Math.min(60.999,c/iy),r=Math.floor(t),a=G(i[r],i[r+1],t-r);n.lead&&!n.passing&&(a=Math.min(a,Tv(n.lead.gap+n.lead.v*e-c,Math.max(0,n.lead.v),l))),l=W(a,Math.max(0,l-6*.2),l+Math.min(4,s/Math.max(l,4))*.2),c+=l*.2,e<1.1&&(p=l),m=Math.min(m,l),l<u-.3&&(u=l,d=e),l-u>f&&(f=l-u,h.low=u,h.lowAt=d,h.peak=l)}f<1&&(h.low=h.peak=u,h.lowAt=d),h.soon=p,h.dip=m}},uy=8,dy={valley:.62,hollow:.42,canyon:.06,climb:.1,ridge:.16,skyline:.07,descent:.1,highway:.34,passing:.08,snake:.04,river:.24,grade:.08,crest:.12,drop:.08},fy=new WeakMap;function py(e,t){let n=fy.get(e);n||fy.set(e,n=new Map);let r=n.get(t);return r===void 0&&n.set(t,r=function(e,t){let n=n=>o1(t*31+n,4177,e.seed),r=t%uy===Math.floor(o1(Math.floor(t/uy),991,e.seed)*uy),i=t*150+25+n(0)*(r?30:95);if(i<140)return null;e.ensure(i+1100);let a=e.at(i,new Float64Array(20));if(!r&&n(1)>dy[_0[a[17]]])return null;let o=n(2)<.5?-1:1;for(let a of r?[0,35,70]:[0])for(let s of[o,-o]){let o=my(e,t,i+a,s,r,n);if(o)return o}return null}(e,t)),r}function my(e,t,n,r,i,a){let o=e.at(n,new Float64Array(20)),s=new Float64Array(20);for(let t=-24;t<=24;t+=6)if(e.at(n+t,s),s[14]>.05||Math.abs(s[4])>(i?1/170:1/80)||s[13]>.15&&Math.sign(s[12])===r)return null;if(o[16]>.5)return null;let c=i?2.7:1.5,l=o[15],u=o[7]+1+_y,d=i?110+150*l:l>.5?55+95*a(3):20+26*a(3),f=i?70:18,p=i?.1:.15,m=d+40,h=new Cy(e,o[0]-m,o[1]-m,o[0]+m,o[1]+m,Math.max(0,n-900),n+900,2,!1),g=Sy(),_=(e,t)=>{let n=1/0;for(let r of h.pts)n=Math.min(n,(r[0]-e)**2+(r[1]-t)**2);return Math.sqrt(n)},v=o[3]+Math.PI/2*r+(a(4)-.5)*.3,y=r*(o[7]-.3),b=o[0]-Math.sin(o[3])*y,x=o[1]+Math.cos(o[3])*y,S=o[2]+yy(y,o[7],o[6]),C=(a(5)-.5)*2/(i?42:30),w=[b,x,S];for(let e=1;e*4<=d;e++){v+=(e>3?C*Math.sin(e*.22+a(6)*3):0)*4,b+=Math.cos(v)*4,x+=Math.sin(v)*4;let t=o[7]-.3+e*4;if(_(b,x)<Math.min(.72*t,26))break;if(t<u+.5)S=o[2]+yy(r*Math.min(t,u),o[7],o[6]);else{let e=h.at(b,x,g).h;if(g.creek>.15||(S=W(e,S-p*4,S+p*4),Math.abs(e-S)>2.6))break}w.push(b,x,S)}let T=w.length/3;if((T-1)*4<f)return null;for(let e=0;e<3;e++)for(let e=3;e<T-1;e++)w[e*3+2]=(w[e*3-1]+2*w[e*3+2]+w[e*3+5])/4;let E=[];if(!i){let e=w[T*3-3],t=w[T*3-2],n=w[T*3-1],r=Math.cos(v),i=Math.sin(v),o=(a,o,s,c)=>{let l=e+r*a-i*o,u=t+i*a+r*o,d=s===`house`?9:10;if(_(l,u)<19)return null;for(let[e,t]of[[0,0],[6,0],[-6,0],[0,6],[0,-6]])if(h.at(l+e,u+t,g),Math.abs(g.h-n)>3.2||g.creek>.1)return null;return{x:l,z:u,y:n,r:d,th:v+c,what:s}},s=(a(7)-.5)*.5,c=a(8)<.5?-1:1,u=o(10,0,`house`,Math.PI+s);if(!u)return null;E.push(u);let d=l>.45&&a(9)<.7?o(6,c*27,`barn`,s+(a(10)<.5?Math.PI/2:0)):null;d&&E.push(d)}let D=0,O=0,ee=0;for(let e=0;e<T;e++)D+=w[e*3]/T,O+=w[e*3+1]/T;for(let e=0;e<T;e++)ee=Math.max(ee,Math.hypot(w[e*3]-D,w[e*3+1]-O));for(let e of E)ee=Math.max(ee,Math.hypot(e.x-D,e.z-O)+e.r);return{id:t,s:n,side:r,kind:i?`road`:`drive`,half:c,pts:Float64Array.from(w),pads:E,cx:D,cz:O,r:ee+14,name:Math.floor(a(11)*8)+(e.region===`sierra`?8:0)}}function hy(e,t,n,r){r.d=1/0;let i=e.pts,a=i.length/3;for(let o=0;o<a-1;o++){let a=i[o*3],s=i[o*3+1],c=i[o*3+3]-a,l=i[o*3+4]-s,u=W(((t-a)*c+(n-s)*l)/(c*c+l*l),0,1),d=Math.hypot(t-a-c*u,n-s-l*u)-e.half;d<r.d&&(r.d=d,r.y=i[o*3+2]+(i[o*3+5]-i[o*3+2])*u)}for(let i of e.pads){let e=Math.hypot(t-i.x,n-i.z)-i.r;e<r.d&&(r.d=e,r.y=i.y)}return r}var gy=e=>1-K(2.5,10,e),_y=1.4,vy=e=>Math.sqrt(e*e+.36)-.6;function yy(e,t,n){let r=.017*(1-K(.012,.05,Math.abs(n))),i=Math.abs(e),a=t+1,o=-W(e,-a,a)*n-r*vy(Math.min(i,a));return i>t&&(o-=.05*Math.min(i-t,1)),i>a&&(o-=.07*(i-a)),o}var by=class{road;a=new Float64Array(20);constructor(e){this.road=e}locate(e,t,n,r){let{road:i,a}=this,o=W(n,0,i.length-2);for(let n=0;n<6;n++){i.at(o,a);let n=e-a[0],s=t-a[1],c=Math.cos(a[3]),l=Math.sin(a[3]),u=n*c+s*l,d=-n*l+s*c,f=u/Math.max(.3,1-d*a[4]);if(o=W(o+W(f,-40,40),0,i.length-2),r.n=d,Math.abs(f)<1e-4)break}return r.s=o,r}search(e,t,n,r,i){let a=1/0,o=n;for(let i=Math.max(0,Math.floor(n/2));i<Math.min(this.road.count,r/2);i+=4){let n=(this.road.get(i,0)-e)**2+(this.road.get(i,1)-t)**2;n<a&&(a=n,o=i*2)}return this.locate(e,t,o,i)}roadHeight(e,t){let n=this.road.at(e,this.a);return n[2]+yy(t,n[7],n[6])+this.texture(e,t,n[7])}texture(e,t,n){let r=this.road.seed;if(this.road.venue)return .0026*c1(e/9,t/3+40,r)+.0011*c1(e/1.7,t/1.1,r);let i=K(n-.7,n+.6,Math.abs(t));return .007*c1(e/7.5,t/2.4+40,r)+.0028*c1(e/1.7,t/1.1,r)+i*.011*c1(e/.9,t/.7,r)}};function xy(e,t,n,r,i=`appalachia`){if(i===`sierra`)return function(e,t,n,r){let i=Math.cos(n),a=Math.sin(n),o=(e*i+t*a)/4200,s=(-e*a+t*i)/2300,c=.5*c1(o*1.5,s+20,r),l=1-Math.abs(c1(o+.3*c,s+c,r^4660)),u=.5+.5*c1(e/9e3,t/9e3,r^59),d=1-Math.abs(c1(e/640,t/640,r^119));return 24+(150+190*u)*l*l+60*d*d*l+26*c1(e/330,t/330,r^153)}(e,t,n,r);if(i===`strip`)return function(e,t,n){let r=Math.hypot(Math.max(-e,e-5800,0),Math.max(-t,t-1252,0)),i=K(900,5200,r),a=1-Math.abs(c1(e/2300,t/2300,n^4660)),o=1-Math.abs(c1(e/610,t/610,n^119));return 19.7+.25*c1(e/170,t/170,n)+.014*Math.max(0,r-700)+i*(520*a*a+90*o*o*a+30*c1(e/240,t/240,n^153))}(e,t,r);let a=Math.cos(n),o=Math.sin(n),s=(e*a+t*o)/5200,c=(-e*o+t*a)/1500,l=.55*c1(s*1.7,c*.9+20,r),u=1-Math.abs(c1(s+.2*l,c+l,r^4660)),d=1-Math.abs(c1(e/720,t/720,r^119));return 14+165*u*u+46*d*d*u+16*c1(e/260,t/260,r^153)}var Sy=()=>({h:0,dist:0,n:0,s:0,creek:0,water:0,open:0,rock:0,bridge:0,spur:1/0}),Cy=class e{pts=[];ss=[];spurs;venue;hit={d:0,y:0};axis;seed;region;static REACH=420;constructor(t,n,r,i,a,o,s,c=2,l=!0){let u=this.venue=t.venue;u&&(o=0,s=u.lap),this.spurs=l&&!u?function(e,t,n,r,i,a,o){let s=[];for(let c=Math.max(0,Math.floor(t/150));c<=Math.floor(n/150);c++){let t=Math.round((c*150+75)/2);if(t>=e.count)break;let n=e.get(t,0),l=e.get(t,1);if(n<r-330||n>a+330||l<i-330||l>o+330)continue;let u=py(e,c);u&&u.cx+u.r>r&&u.cx-u.r<a&&u.cz+u.r>i&&u.cz-u.r<o&&s.push(u)}return s}(t,o,s,n,r,i,a):[],this.region=t.region,this.seed=t.seed,this.axis=t.macroHeading(0)+.35;let d=e.REACH;for(let e=Math.max(0,Math.floor(o/2));e<Math.min(t.count,s/2);e+=c){let o=t.get(e,0),s=t.get(e,1);if(o<n-d||o>i+d||s<r-d||s>a+d)continue;let c=new Float64Array(20);for(let n=0;n<20;n++)c[n]=t.get(e,n);this.pts.push(c),this.ss.push(e*2)}}get empty(){return this.pts.length===0}at(t,n,r){let i=xy(t,n,this.axis,this.seed,this.region);r.h=i,r.dist=1/0,r.n=0,r.s=0,r.creek=0,r.water=-1e9,r.open=0,r.rock=0,r.bridge=0,r.spur=1/0;let a=1/0,o=-1;for(let e=0;e<this.pts.length;e++){let r=this.pts[e],i=(r[0]-t)**2+(r[1]-n)**2;i<a&&(a=i,o=e)}if(o<0||a>e.REACH**2)return r;let s=Math.sqrt(a),c=0,l=0,u=0,d=Math.max(s*4,s+60);for(let e of this.pts){let r=t-e[0],i=n-e[1],a=r*r+i*i;if(a>d*d)continue;let o=Math.sqrt(a),s=-r*Math.sin(e[3])+i*Math.cos(e[3]),f=o>.01?s/o:0,p=1-o/d,m=(f**4+.01)*p*p/(a+1.5)**2,h=K(-.35,.35,f),g=e[7]+1,_=f<0?-1:1,v=yy(_*Math.min(o,g+_y),e[7],e[6]),y=Math.max(0,o-g-_y-(_<0?e[18]:e[19]));if(this.region===`sierra`&&e[13]>.02){let{flat:t,bank:n}=Cv(this.region,e[7]);y=Math.max(0,y-e[13]*Math.max(0,_*e[12]+t+n+1.5-g-_y))}let b=(e,t)=>Math.abs(e)<.5?e*(1-Math.exp(-y*.2)):e*(1-Math.exp(-y*t/Math.abs(e))),x=e[2]+v+G(b(e[8],e[9]),b(e[10],e[11]),h);if(e[13]>.02){let{depth:t,flat:n,bank:r}=Cv(this.region,e[7]),i=e[2]-t,a=Math.abs((_<0?-o:o)-e[12]),s=1-K(n,n+r,a);s*=e[13],o<g+.6&&(s*=e[14]),x=G(x,Math.min(x,i+.1*a),s),u+=m*s}c+=m*x,l+=m}let f=this.ss[o],p=this.pts[o],m=t-p[0],h=n-p[1],g=-m*Math.sin(p[3])+h*Math.cos(p[3]);r.dist=s,r.s=f+m*Math.cos(p[3])+h*Math.sin(p[3]),r.n=Math.sign(g||1)*s,r.open=p[15],r.rock=p[16],r.bridge=p[14],r.creek=l>0?u/l:0,r.water=p[13]>.3?p[2]-Cv(this.region,p[7]).depth+1:-1e9;let _=l>0?c/l:i,v=Math.max(0,s-p[7]-1-_y-(g<0?p[18]:p[19])),y=this.region===`strip`?.12:1;_+=Math.min(1,v/14)*(1-r.creek)*y*(1.5*c1(t/23,n/23,this.seed)+.6*c1(t/8,n/8,this.seed^5)),this.region===`sierra`&&p[16]>.3&&(_+=Math.min(1,v/5)*(1-r.creek)*K(.3,.9,p[16])*(1.5*c1(t/6.5,n/6.5,this.seed^106)+.7*c1(t/3.1,n/3.1,this.seed^107))),r.h=G(_,i,K(95,e.REACH-10,s));for(let e of this.spurs){if((t-e.cx)**2+(n-e.cz)**2>e.r*e.r)continue;let i=hy(e,t,n,this.hit);i.d<r.spur&&(r.spur=i.d),r.h=G(r.h,i.y,gy(i.d)*K(0,1.5,v))}if(this.venue)for(let e of this.venue.yards){let i=uv(e,t,n,this.hit);i.d<r.spur&&(r.spur=i.d),i.d<30&&(r.h=G(r.h,i.y,1-K(3,30,i.d)))}return r}},wy={valley:50,hollow:40,canyon:30,climb:35,ridge:45,skyline:50,descent:35,highway:55,passing:65,snake:40,river:45,grade:45,crest:50,drop:45},Ty=`limit30.limit35.limit40.limit45.limit50.adv15.adv20.adv25.adv30.adv35.adv40.turnL.turnR.curveL.curveR.hairL.hairR.winding.chevL.chevR.sideL.sideR.rocks.deer.grade.ice.stop.nextmile.name0.name1.name2.name3.name4.name5.name6.name7.limit55.limit65.passahead.keepright.laneends.name8.name9.name10.name11.name12.name13.name14.name15`.split(`.`),Ey=[`Laurel Fork Rd`,`Dry Creek Rd`,`Old Mill Ln`,`Bearwallow Rd`,`Chestnut Gap Rd`,`Stillhouse Rd`,`Turkey Pen Rd`,`Piney Knob Rd`,`Rattlesnake Bar Rd`,`Manzanita Dr`,`Poverty Hill Rd`,`Gold Strike Rd`,`Iron Canyon Rd`,`Blue Oak Ln`,`Sugar Pine Rd`,`Old Flume Rd`],e2=(e,t)=>e+(t?.88:1.35);function t2(e,t,n){if(t<0)return 0;if(e.get(t,14)>.3)return 2;let r=e.get(t,4),i=e.get(t,n<0?8:10),a=_0[e.get(t,17)],o=r*n<0,s=Math.abs(r),c=e.get(t,13)>.4&&Math.sign(e.get(t,12))===n;return o&&s>1/75&&i<7||o&&s>1/140&&(i<-12||c)?1:i<-20?+(c1(t*2/210,n*5.5,e.seed^14865)>(a===`skyline`||a===`crest`?.45:a===`ridge`?.12:.02)):0}var n2=7,r2=new WeakMap;function i2(e,t,n){let r=e.venue;if(r)return r.rail[n<0?0:1][Math.max(0,Math.round(t/2))%r.count];let i=Math.max(0,Math.round(t/2)),a=Math.floor(i/48);return function(e,t){let n=r2.get(e);n||r2.set(e,n=new Map);let r=n.get(t);if(r)return r;let i=t*48;e.ensure((i+48+n2+4)*2),r=new Uint8Array(96);let a=function(e,t,n){let r=[];for(let i=Math.max(0,Math.floor(t/150));i<=Math.floor(n/150);i++){let a=py(e,i);a&&a.s>=t&&a.s<=n&&r.push(a)}return r}(e,i*2-30,(i+48)*2+30);for(let t of[-1,1]){let n=Array.from({length:62},(n,r)=>t2(e,i+r-n2,t));for(let e=0;e<48;e++){let o=n[e+n2];if(o!==2){for(let t=0;t<15;t++)if(n[e+t]){o=1;break}}o===1&&a.some(n=>n.side===t&&Math.abs(n.s-(i+e)*2)<n.half+9)&&(o=0),r[(t<0?0:48)+e]=o}}return n.set(t,r),r}(e,a)[(n<0?0:48)+i-a*48]}function a2(e,t,n,r,i){if(!e.venue)return e2(i,r===2);let a=Math.max(0,t)/2,o=Math.floor(a),s=n<0?18:19,c=e.get(o,s);return i+1+.35+c+(e.get(o+1,s)-c)*(a-o)}var o2=[{name:`sedan`,length:4.7,width:1.82,mass:1500},{name:`pickup`,length:5.6,width:1.96,mass:2100},{name:`suv`,length:4.65,width:1.88,mass:1850},{name:`wagon`,length:4.55,width:1.74,mass:1350},{name:`hay`,length:5.6,width:1.96,mass:2700}],s2=950,c2=2.25,l2=.35,u2={ahead:650,behind:340,most:6,queue:3},d2=4,f2=class{list=[];every=1300;towards={since:700,wait:.77};along={since:900,wait:.77};count=0;you=0;they=0;a=new Float64Array(20);random;constructor(e=Math.random){this.random=e}clear(){this.list.length=0,this.towards.since=700,this.along.since=900,this.you=this.they=0}plan(e,t,n,r){let i=(Math.abs(t.along)+13)*e,a=n>0?-1:1,o=Math.min(1,e/12);this.towards.since+=i,this.along.since+=i,this.you+=(Math.max(0,t.along*n)-this.you)*o,this.they+=(this.comfortable(t.s,n,.87,r)-this.they)*o,this.due(this.towards,t.s+n*s2,this.list.filter(e=>e.dir!==n).length<d2)&&this.add(t.s+n*s2,a,r);let s=this.you>this.they+1,c=t.s+n*(s?u2.ahead:-u2.behind),l=this.list.filter(e=>e.dir===n);this.due(this.along,c,l.length<u2.most&&(s||l.filter(e=>(e.s-t.s)*n<0).length<u2.queue))&&this.add(c,n,r,s?.78+.18*this.random():void 0);for(let e=this.list.length-1;e>=0;e--){let r=this.list[e],i=(r.s-t.s)*n;(i<-380||i>1200||!this.every&&Math.abs(i)>150||r.s<25&&r.dir<0)&&this.list.splice(e,1)}for(let n of this.list)n.hit||this.decide(n,e,t,r)}due(e,t,n){return!this.every||e.since<e.wait*this.every||!n||t<40||this.list.some(e=>Math.abs(e.s-t)<60)?!1:(e.since=0,e.wait=.55+.9*this.random(),!0)}add(e,t,n,r=.92+.24*this.random()){let i=t*x0(n.at(e,this.a)[7]),a=this.random(),o={id:++this.count,kind:a<.3?0:a<.55?1:a<.75?2:a<.92?3:4,s:e,n:i,dir:t,v:0,cruise:r,aimN:i,aimV:0,sideways:0,x:0,z:0,yaw:0,was:{x:0,z:0,yaw:0},braking:!1,horn:0,honked:0,stuck:0,round:!1,hit:!1,vx:0,vz:0,spin:0,roll:0,bumpers:[]};o.v=this.pace(o,n),this.pose(o,n),o.was={x:o.x,z:o.z,yaw:o.yaw};let s=o2[o.kind];return o.bumpers=[0,1,2].map(()=>({x:0,z:0,r:s.width/2,y0:0,y1:0,mass:s.mass})),this.list.push(o),o}pace(e,t){return this.comfortable(e.s,e.dir,e.cruise,t)}comfortable(e,t,n,r){let i=wy[_0[r.at(e,this.a)[17]]]*.447*n;for(let n=0;n<110;n+=5){let a=e+t*n;if(a<0)break;i=Math.min(i,Math.sqrt(2.7/Math.max(Math.abs(r.at(a,this.a)[4]),1e-4)+3.8*Math.max(0,n-4)))}return i}decide(e,t,n,r){let i=r.at(e.s,this.a)[7],a=x0(i),o=e.dir*a,s=i-o2[e.kind].width/2+l2,c=(n.s-e.s)*e.dir,l=n.along*e.dir,u=l>=2,d=e.v-l,f=c>(u?-14:-7)&&c<Math.max(32,d*3.2);e.aimV=this.pace(e,r),e.aimN=o,e.braking=!1,e.horn=Math.max(0,e.horn-t),e.honked-=t;let p=Math.min(a,i>6?i*.25:a,n.n*e.dir-c2),m=n.n*e.dir>a-.5&&p>o2[e.kind].width/2+.15;if(f&&u)e.stuck=0,this.share(e,n,c,l,a,s,p,m&&(c<6||i<6||r.at(Math.max(0,e.s+e.dir*200),this.a)[7]>6));else if(f&&l>-2&&m)e.aimN=p*e.dir,e.stuck=0,c>0&&n.n*e.dir-e.n*e.dir<1.85&&(e.aimV=Math.min(e.aimV,Math.max(1.5,Math.sqrt(7*Math.max(0,c-9)))));else if(f){let r=n.n*e.dir,i=Math.max(a,r+c2),o=Math.min(i,s);if(e.aimN=o*e.dir,o-r<1.9&&r-o<1.9&&(c>0||e.round)){let i=Math.abs(n.along)<2,a=Math.max(0,c-(i?16:9));c>0&&(e.aimV=Math.min(e.aimV,Math.sqrt(2*(i?3.5:6)*a)*(i?1:.8))),e.honked<=0&&(i?e.stuck>1.6:c/Math.max(d,1)<2.4)&&(e.horn=i?.35:1.1,e.honked=i?3.2:4),e.v<.8&&i&&(e.stuck+=t),e.round||=e.stuck>5&&!this.list.some(t=>{let n=(t.s-e.s)*e.dir;return t.dir!==e.dir&&!t.hit&&n>0&&n<40+12*t.v}),e.round&&(e.aimN=W(r>0?r-c2:r+c2,-s,s)*e.dir,e.aimV=Math.abs(e.n*e.dir-r)>1.95?5:1.8)}}else e.stuck=0,e.round=!1;for(let t of this.list)if(t!==e){let n=(t.s-e.s)*e.dir;n>0&&n<70&&(Math.abs(t.n-e.aimN)<1.9||t.round&&t.dir!==e.dir)&&(e.aimV=Math.min(e.aimV,Math.sqrt(7*Math.max(0,n-(t.round&&!e.round?38:8.5)))))}}share(e,t,n,r,i,a,o,s){let c=t.n*e.dir,l=e.n*e.dir,u=c-l>1.2,d=l-c>1.2;if(n<(u?-14:-5.5))return;if(n<6&&d){e.aimN=W(c+c2,i,Math.max(i,a))*e.dir;return}if(i-c>=1.95)return;if(s&&(n<6?u:e.aimV-r>3)){if(e.aimN=o*e.dir,c-l>=1.85)return}else if(n<6&&u){e.aimN=Math.min(i,c-c2)*e.dir,e.aimV=Math.min(e.aimV,r*.75);return}let f=7+.7*r;e.aimV=Math.min(e.aimV,n>f?r+Math.sqrt(8*(n-f)):r*.85)}ahead(e,t){let n=null;for(let r of this.list){let i=(r.s-e.s)*t;i>0&&i<(n?.gap??150)&&Math.abs(r.n-e.n)<1.9&&(n={gap:i,v:r.v*r.dir*t})}return n}move(e,t,n){for(let r of this.list){if(r.was.x=r.x,r.was.z=r.z,r.was.yaw=r.yaw,this.struck(r),r.hit){let t=Math.hypot(r.vx,r.vz),i=t>.001?Math.max(0,1-6.2*e/t):0;r.vx*=i,r.vz*=i,r.spin*=1-2.2*e,t<.3&&(r.spin*=1-8*e),r.x+=r.vx*e,r.z+=r.vz*e,r.yaw+=r.spin*e,r.v=0,r.braking=!0,t>.05&&n.level(r.x,r.z,r);continue}let i=W((r.aimV-r.v)*2,-7.5,1.7);r.v=Math.max(0,r.v+i*e),r.braking=i<-.9||r.v<.2;let a=W((r.aimN-r.n)*2,-2.4,2.4)*W(r.v/4,0,1);r.sideways+=W(a-r.sideways,-7*e,7*e),r.n+=r.sideways*e;let o=t.at(r.s,this.a)[4];r.s=Math.max(0,r.s+r.dir*r.v*e/W(1-o*r.n,.5,1.5)),r.roll+=r.v*e,this.pose(r,t)}}pose(e,t){let n=t.at(e.s,this.a),r=n[3];e.x=n[0]-Math.sin(r)*e.n,e.z=n[1]+Math.cos(r)*e.n,e.yaw=r+(e.dir<0?Math.PI:0)+Math.atan2(e.sideways*e.dir,Math.max(e.v,3))}struck(e){let t=o2[e.kind];for(let n of e.bumpers){let r=n.got;r&&(n.got=void 0,e.hit||(e.hit=!0,e.vx=Math.cos(e.yaw)*e.v,e.vz=Math.sin(e.yaw)*e.v,e.spin=0,e.horn=0),e.vx+=r.jx/t.mass,e.vz+=r.jz/t.mass,e.spin=W(e.spin+((r.x-e.x)*r.jz-(r.z-e.z)*r.jx)/(t.mass*1.9),-5,5))}}near(e,t){for(let n of this.list){if(Math.abs(n.x-e.pos[0])>12||Math.abs(n.z-e.pos[2])>12)continue;let r=o2[n.kind],i=Math.cos(n.yaw),a=Math.sin(n.yaw),o=(r.length-r.width)/2;n.bumpers.forEach((r,s)=>{let c=(s-1)*o,l=e.pos[1];r.x=n.x+i*c,r.z=n.z+a*c,r.y0=l-1,r.y1=l+1,r.vx=n.hit?n.vx:i*n.v,r.vz=n.hit?n.vz:a*n.v,t.push(r)})}}},p2=(e,t)=>({x:G(e.was.x,e.x,t),z:G(e.was.z,e.z,t),yaw:G(e.was.yaw,e.yaw,t)}),m2=65,h2=6,g2=.005,_2=3.05,v2=6,y2=66,b2=51.4,x2=class extends Ev{constructor(e=.6,t=b2){super(e,t)}passing=null;quit=null;gears=new ly;next=0;change=null;gas=0;power;at=NaN;sure=0;rest=0;b=new Float64Array(20);top=new Float64Array(y2);bend=new Float64Array(y2);wide=new Float64Array(y2);y=new Float64Array(y2);place(e){return Number.isNaN(this.at)?x0(e):this.at}plan(e,t,n,r,i){i!==this.dir&&(this.dir=i,this.at=NaN,this.passing=this.quit=null);let{road:a}=n,o=n.n*i,s=Math.max(0,t.speed),c=e=>(e.s-n.s)*i,l=e=>e.n*i,u=a.at(n.s,this.b)[7],d=x0(u);if(Number.isNaN(this.at)&&(this.at=o),this.rest-=e,this.cap=1/0,this.passing&&!r.list.includes(this.passing)&&(this.passing=null),this.quit&&(!r.list.includes(this.quit)||c(this.quit)>11+.3*s||c(this.quit)<-13)&&(this.quit=null),this.passing){let e=this.passing,i=c(e);if(i<-13){let e=this.first(r,n.s,70,e=>Math.abs(l(e)-d)<2.1);this.passing=e&&c(e)<45&&this.clear(e,t,n,r,a)?e:null}else i>3&&!this.clear(e,t,n,r,a,.75)&&(this.quit=e,this.passing=null,this.rest=4)}let f=this.passing,p=f?this.beside(f,t,u,n):null,m=p??d;if(this.quit?(m=Math.min(this.at,d),this.cap=Math.max(0,S2(this.quit,i)-5)):!f&&this.at<d-.8&&this.first(r,n.s,14,e=>e.dir===i&&Math.abs(l(e)-d)<2,-12)&&(m=this.at),f){let e=c(f),t=Math.abs(l(f)-o),r=Math.abs(l(f)-(p??d));e>0&&t<r-.55&&(this.cap=Math.min(this.cap,S2(f,i)+Math.sqrt(5*Math.max(0,e-8.5-(f.hit?C2(f,n,this.b):0))))),f.hit&&Math.abs(e)<18&&(this.cap=Math.min(this.cap,7))}this.at+=W(m-this.at,-1,1)*Math.min(1,e*2.1)*W(s/5,0,1);let h=this.first(r,n.s,Math.max(150,7*s),e=>e!==f&&e!==this.quit&&(c(e)<150||S2(e,i)>-.5)&&(Math.abs(l(e)-o)<2||Math.abs(l(e)-m)<2));this.lead=h&&{gap:c(h)-(Math.abs(S2(h,i))<1?8:0),v:S2(h,i)};let g=h&&!f&&!this.quit&&this.rest<=0&&S2(h,i)>-.5&&(h.dir===i||h.hit)&&Math.abs(l(h)-o)<2.2&&c(h)<24+1.2*s&&this.clear(h,t,n,r,a);this.sure=g?this.sure+e:0,g&&this.sure>.35&&(this.passing=h,this.sure=0),this.next=this.gears.judge(e,t,a,{s:n.s,dir:i,pace:this.pace,limit:this.limit,cap:this.cap,lead:this.lead,passing:!!this.passing||this.sure>.1,brake:this.braking})||this.next}braking=0;drive(e,t,n){n.own=!0,super.drive(e,t,n),this.braking+=(n.brake-this.braking)*Math.min(1,t0*8)}press(e){return this.gas=Math.min(e,this.gas+4*t0)}shift(e,t){let{gear:n}=e;if(n<0)return this.change=null,this.next=0,super.shift(e,t);if(t.up=t.down=!1,t.clutch=0,!this.change&&this.next&&n>0&&e.shiftTimer<=0){let r=W(n+this.next,1,e.top);t.up=r>n,t.down=r<n,e.stick&&r!==n&&(this.change={to:r,from:n,t:0,settled:0,calm:this.gears.mood===`cruise`}),this.next=0}let r=this.change;if(!r)return;if(!e.stick){this.change=null;return}r.t+=t0;let i=e.wheelRpm(r.to)-e.rpm,a=r.to<r.from;if(n===r.to){if(r.settled+=t0,Math.abs(i)<150||r.settled>(a?.3:r.calm?.35:.12)){this.change=null,this.gas=0;return}}else if(r.t>.6){this.change=null;return}t.clutch=1,t.throttle=this.gas=a?W(i/700,0,.9):0}first(e,t,n,r,i=0){let a=null,o=n;for(let n of e.list){let e=(n.s-t)*this.dir;e>i&&e<o&&r(n)&&(a=n,o=e)}return a}beside(e,t,n,r){let i=e.n*this.dir,a=t.spec.size.width/2,o=C2(e,r,this.b)+a+.6,s=n-a-.2;return n>h2&&i-n*.25>o-.3?n*.25:i-o>-s?W(i-o-.4,-s,x0(n)):e.hit&&i+o<s+.5?i+o:null}clear(e,t,n,r,i,a=1){let{dir:o}=this,s=this.b,c=e=>(e.s-n.s)*o,l=e.hit||e.v<.5;i.ensure(n.s+396);let u=this.beside(e,t,i.at(n.s,s)[7],n);if(u===null)return!1;for(let e=0;e<y2;e++){let t=n.s+o*e*v2;if(t<40)return!1;i.at(t,s),this.bend[e]=Math.abs(s[4]),this.wide[e]=s[7],this.y[e]=s[2],this.top[e]=Math.min(this.limit,l?7:99,Math.sqrt(this.pace*9.81/Math.max(this.bend[e],1e-4)))}for(let e=64;e>=0;e--)this.top[e]=Math.min(this.top[e],Math.sqrt(this.top[e+1]**2+8.4*v2));let d=.5*(this.power??=ny(t.spec).hp)*746/t.spec.mass,f=l?0:e.v*1.04+.5,p=c(e),m=0,h=0,g=Math.max(0,t.speed),_=p,v=Math.abs(u-n.n*o)/1.7+.3;for(;_>-13;){let e=this.top[Math.min(65,Math.floor(m/v2))];if(g=Math.min(g+Math.min(3,d/Math.max(g,5))*.2,e,h<v&&_>0?f+Math.sqrt(5*Math.max(0,_-8.5))+.5:99),m+=g*.2,h+=.2,_=p+f*h-m,h>(l?25:13)||m>336)return!1}let y=m+1.3*g,b=h+1.3,x=Math.min(65,Math.ceil(y/v2)),S=!0;for(let e=0;e<=x;e++)S&&=this.wide[e]>h2;for(let n of r.list){if(n===e)continue;let r=c(n),i=n.n*o,s=S2(n,o);if(r>-9&&r<y+10&&(n.hit||s<1)&&Math.abs(i-u)<2.4&&s>-.5||s>=1&&Math.abs(i-u)<2&&r>(s>t.speed+1?-45:-14)&&r<p+12||s>=0&&r>p&&r+s*b<y+20*a&&(!S||this.wide[Math.min(65,x+12)]<h2)||!S&&!n.hit&&s<0&&r>-4&&r-(Math.max(n.v,n.aimV)+1)*b<y+m2*a)return!1}if(S||l)return!0;let C=Math.min(65,x+7),w=this.y[0]+1.15,T=this.y[C]+1.15;for(let e=0;e<=C;e++)if(this.wide[e]<_2&&e<=x||a===1&&e<=x&&this.bend[e]>g2||a===1&&this.y[e]>w+(T-w)*e/C)return!1;return!0}},S2=(e,t)=>e.hit?0:e.v*e.dir*t;function C2(e,t,n){let r=o2[e.kind];if(!e.hit)return r.width/2;let i=e.yaw-t.road.at(e.s,n)[3];return(Math.abs(Math.cos(i))*r.width+Math.abs(Math.sin(i))*r.length)/2}var w2=9.81,T2=4,E2=150,e4=3,t4={side:.96,brake:.9,gas:.95},n4=.2,r4=.55,i4={start:.8,on:.4},a4=()=>new Float64Array(E2),o4=class extends x2{base=NaN;count=E2;cx=a4();cz=a4();rx=a4();rz=a4();th=a4();half=a4();slope=a4();lean=a4();tall=a4();dip=a4();lo=a4();hi=a4();n=a4();bendy=a4();dx=a4();dz=a4();w=a4();most=a4();will=a4();when=a4();sides=new Map;s0=new Float64Array(20);lat=0;launch=0;wing=0;air=0;since=9;wentUp=!1;stuck=0;back=0;blocked=-1;from=0;care=1;constructor(){super(1,1/0)}plan(e,t,n,r,i){let{road:a}=n,o=Math.max(0,t.speed),s=n.n*i;if(!this.lat){this.lat=function(e){let{grip:t,cg:n,track:r}=e.spec,i=w2;for(let e=0;e<6;e++)i=w2*Math.min(...[0,1].map(e=>t[e]*1.1*(1-.13*Math.min(1,i/w2*n*2/r[e])**2)));return i}(t);let{lift:e,mass:n,rear:r}=t.spec;this.wing=.87*Math.min(e[0]/(1-r),e[1]/r)/n,this.air=.6*t.spec.dragArea/n,this.launch=function(e){let{grip:t,cg:n,wheelbase:r,rear:i,front:a}=e.spec;return w2*(a?.97*Math.min(...t):t[1]*.97*i/(1-t[1]*.97*n/r))}(t)}i!==this.dir&&(this.dir=i,this.base=NaN),a.ensure(n.s+616);let c=this.slideAlong(a,n.s*i),l=this.off(t,n);(c||Math.abs(l.side)>.7)&&this.startFrom(t,n,s);let u=t.spec.size.width/2,d=this.spot(n.s);for(let e=0;e<E2;e++){let t=Math.max(.1,this.half[e]-u-n4-2.5*Math.abs(this.bendy[e]));this.lo[e]=-t,this.hi[e]=t}this.cap=1/0,this.mind(t,n,r,d,o);let f=r.list.some(e=>{let t=(e.s-n.s)*i;return t>-10&&t<40+4*o});this.care+=W((f?.93:1)-this.care,-e,e*.2),this.straighten(d,o,c?400:Math.abs(l.side)>.7?150:30),this.pace_(t,d,o),this.stuck=o<1?this.stuck+e:o>3?0:this.stuck,this.back>0?(this.back-=e,(this.back<=0||(this.from-n.s)*i>(this.blocked<0?9:15))&&(this.back=this.stuck=0)):this.stuck>4&&t.engine===`on`&&(this.back=11,this.from=n.s),this.next=this.pick(e,t,d,o)||this.next}slideAlong(e,t){let n=Math.floor(t/T2)-e4,r=n-this.base,i=!(r>=0&&r<130);if(r===0)return!1;if(!i)for(let e of[this.cx,this.cz,this.rx,this.rz,this.th,this.half,this.slope,this.lean,this.tall,this.dip,this.n,this.bendy])e.copyWithin(0,r);this.base=n;let{dir:a,s0:o}=this;for(let t=i?0:E2-r;t<E2;t++){let r=Math.max(0,a*(n+t)*T2);e.at(r,o),this.cx[t]=o[0],this.cz[t]=o[1],this.rx[t]=-Math.sin(o[3])*a,this.rz[t]=Math.cos(o[3])*a,this.th[t]=o[3]+(a<0?Math.PI:0),this.half[t]=o[7],this.lean[t]=o[6]*a,this.tall[t]=o[2];let s=o[7]-1.4;this.n[t]=i||t<1?W(o[4]*a*60,-1,1)*s:W(this.n[t-1]+W(o[4]*a*60,-1,1)*.3,-s,s),this.bendy[t]=o[4]*a}for(let e=Math.max(1,i?1:E2-r-1);e<E2;e++)this.slope[e]=(this.tall[e]-this.tall[e-1])/T2;for(let e=3;e<147;e++)this.dip[e]=(this.tall[e-3]-2*this.tall[e]+this.tall[e+3])/144;return this.count=a<0?W(Math.floor(-n-40/T2),6,E2):E2,i}spot(e){return W(e*this.dir/T2-this.base,1,this.count-2.001)}startFrom(e,t,n){let r=this.spot(t.s),i=Math.floor(r),a=Math.hypot(e.vel[0],e.vel[2])>3?c4(Math.atan2(e.vel[2],e.vel[0])-this.th[i]):0,o=W(Math.tan(W(a,-.6,.6)),-.4,.4);for(let e=0;e<=i+2&&e<E2;e++)this.n[e]=n+o*(e-r)*T2}straighten(e,t,n){let{cx:r,cz:i,rx:a,rz:o,n:s,dx:c,dz:l,w:u,lo:d,hi:f,count:p}=this,m=Math.min(p-3,Math.floor(e+1+.12*t/T2)),h=e=>r[e]+a[e]*s[e],g=e=>i[e]+o[e]*s[e];for(let n=m+1;n<p;n++){let r=(n-e)*T2/Math.max(t,6),i=.4+.3*this.lat*r*r,a=s[m];d[n]=Math.min(d[n],a+i),f[n]=Math.max(f[n],a-i),d[n]>f[n]&&(d[n]=f[n]=(d[n]+f[n])/2),s[n]=W(s[n],d[n],f[n])}for(let e=1;e<p-1;e++){let t=h(e-1),n=g(e-1),r=h(e),i=g(e),a=h(e+1),o=g(e+1);c[e]=t-2*r+a,l[e]=n-2*i+o;let s=Math.hypot(a-t,o-n)/2/T2;u[e]=1/W(s*s*s,.4,2.5)/Math.sqrt(W(this.will[e],12,80)/30)}c[0]=l[0]=u[0]=c[p-1]=l[p-1]=u[p-1]=0;for(let e=0;e<n;e++)for(let e=m+1;e<p;e++){let t=u[e-1],n=u[e],r=e+1<p?u[e+1]:0,i=t*(c[e-1]*a[e]+l[e-1]*o[e])-2*n*(c[e]*a[e]+l[e]*o[e])+(r?r*(c[e+1]*a[e]+l[e+1]*o[e]):0),m=W(s[e]-1.75*i/(t+4*n+r+1e-9),d[e],f[e]),h=m-s[e];if(!h)continue;s[e]=m;let g=h*a[e],_=h*o[e];c[e-1]+=g,l[e-1]+=_,c[e]-=2*g,l[e]-=2*_,r&&(c[e+1]+=g,l[e+1]+=_)}let _=0;for(let e=1;e<p-1;e++){let t=h(e)-h(e-1),n=g(e)-g(e-1),r=h(e+1)-h(e),i=g(e+1)-g(e),a=2*(t*i-n*r)/Math.max(1e-6,Math.hypot(t,n)*Math.hypot(r,i)*Math.hypot(t+r,n+i));this.bendy[e]=_=a}this.bendy[0]=this.bendy[1],this.bendy[p-1]=_}weight(e,t){return Math.max(1,w2+t*t*(.87*this.dip[e]+this.wing))}side(e,t){return Math.max(2,this.lat*this.weight(e,t)/w2+w2*this.lean[e]*Math.sign(this.bendy[e]))}pace_(e,t,n){let{most:r,will:i,when:a,bendy:o,dip:s,count:c}=this,{spec:l}=e;l.mass;let u=this.lat/w2,d=Math.floor(t);for(let e=0;e<c;e++){let t=Math.max(Math.abs(o[e]),(Math.abs(o[Math.max(0,e-1)])+2*Math.abs(o[e])+Math.abs(o[Math.min(c-1,e+1)]))/4)-u*(.87*s[e]+this.wing),n=Math.max(2,this.lat+w2*this.lean[e]*Math.sign(o[e]))*t4.side*this.care/Math.max(t,1e-5);r[e]=Math.min(130,Math.sqrt(n),s[e]<-1e-4?Math.sqrt(.7*w2/-s[e]):130)}this.dir<0&&(r[c-1]=c<E2?0:r[c-1]);for(let e=c-2;e>=0;e--){let t=r[e+1];t>=r[e]||(r[e]=Math.min(r[e],Math.sqrt(t*t+8*this.stopping(e,t))))}let f=this.punch(e);i[d]=n,a[d]=0;for(let e=0;e<d;e++)i[e]=n,a[e]=(e-t)*T2/Math.max(n,3);for(let e=d;e<c-1;e++){let t=Math.max(i[e],2),n=Math.min(this.launch*t4.gas*s4(o[e]*t*t,this.side(e,t)),f/t)-this.air*t*t-w2*this.slope[e+1];i[e+1]=Math.max(2,Math.min(r[e+1],Math.sqrt(Math.max(4,t*t+8*n)))),a[e+1]=a[e]+8/(t+i[e+1])}}hp=0;punch(e){if(!this.hp)for(let t=1500;t<e.spec.redline;t+=100)this.hp=Math.max(this.hp,e.map.at(t,1,1)*t/9.5493);return .86*this.hp/e.spec.mass}stopping(e,t){return Math.max(1.5,this.lat*this.weight(e,t)*t4.brake*s4(this.bendy[e]*t*t,this.side(e,t))/w2+w2*this.slope[e]+this.air*t*t)}brakes(e,t,n,r){let i=W(r/Math.max(.15,1-Math.max(0,n)/Math.max(t,1)),8,120),a=Math.min(this.count-1,e+Math.ceil(i/T2)),o=0;for(let r=e;r<=a;r++){let i=t+(n-t)*(r-e)/(a-e+1);o+=Math.min(this.lat,this.stopping(r,i))}return o/(a-e+1)}mind(e,t,n,r,i){let{dir:a,lo:o,hi:s,half:c}=this,{road:l}=t,u=e.spec.size,d=Math.floor(r),f=t.n*a,p=e=>(e.s-t.s)*a,m=n.list.filter(e=>Math.abs(p(e))<900).sort((e,t)=>p(e)-p(t));for(let e of this.sides.keys())m.some(t=>t.id===e)||(this.sides.delete(e),e===this.blocked&&(this.blocked=-1));this.passing=null;let h=(e,t)=>{let n=e.n*a,r=x0(c[t])*e.dir*a,i=e.hit||e.round?0:W(this.when[t]-1,0,1);return n+(r-n)*i},g=(e,t,n)=>{let i=p(e),o=S2(e,a)*n,s=u.length/2+v(e)+1.2,c=-1,l=-1;for(let e=d;e<this.count;e++){let n=i+o*Math.max(0,this.when[e])-(e-r)*T2;if(Math.abs(n)<s+t*Math.abs(this.will[e]-o)+T2/2)c<0&&(c=e),l=e;else if(c>=0)break}return c<0?null:[c,l]},_=e=>C2(e,t,this.s0)+u.width/2+(e.id===this.blocked?.25:r4),v=e=>{let t=o2[e.kind];if(!e.hit)return t.length/2;let n=e.yaw-l.at(e.s,this.s0)[3];return(Math.abs(Math.cos(n))*t.length+Math.abs(Math.sin(n))*t.width)/2},y=(e,[t,n],r)=>{let i=_(e);for(let a=t;a<=n;a++)r===`left`?s[a]=Math.min(s[a],h(e,a)-i):o[a]=Math.max(o[a],h(e,a)+i)},b=(e,[t,n],r,i=0)=>{let a=_(e);for(let c=t;c<=n;c++){let t=h(e,c);if(r===`left`?t-a<o[c]-i:t+a>s[c]+i)return!1}return!0};for(let e of m){if(e.hit||e.dir===a||p(e)<-8)continue;let t=g(e,i4.on,1);if(!t)continue;let n=b(e,t,`right`)||!b(e,t,`left`)||e.n*a<0?`right`:`left`;y(e,t,n),!b(e,t,n,.4)&&p(e)>0&&(this.cap=Math.min(this.cap,Math.sqrt(1.4*this.brakes(d,i,0,p(e))*Math.max(0,p(e)-14))))}for(let e of m){if(!(e.hit||e.dir===a))continue;let t=p(e),n=S2(e,a),l=u.length/2+v(e),m=Math.abs(t)<l+.5,h=this.sides.get(e.id);if(t<-l-3-.3*Math.max(0,i-n)){this.sides.delete(e.id),e.id===this.blocked&&(this.blocked=-1);continue}let x=h===`left`||h===`right`,S=g(e,x?i4.on:i4.start,x?1:1.05),C=t-l,w=Math.abs(e.n*a-f)>_(e)-r4+.2,T=`wait`;if(e.hit&&t<35&&(this.stuck>2||i<15&&S&&!b(e,S,`left`)&&!b(e,S,`right`))&&(this.blocked=e.id),e.id===this.blocked){this.cap=Math.min(this.cap,5);for(let e=d;e<this.count&&(e-r)*T2<t+l+40;e++)o[e]=-c[e]-.8,s[e]=c[e]+.8}if(m&&w)T=f<e.n*a?`left`:`right`;else if(S)(T=(h===`right`?[`right`,`left`]:h===`left`||(Math.abs(e.n)<.7?f<e.n*a:e.n*a>0)?[`left`,`right`]:[`right`,`left`]).find(t=>b(e,S,t,x?.15:0))??`wait`)===`wait`&&x&&(m||i>n+Math.sqrt(1.7*this.lat*Math.max(0,C-2)))&&(T=h);else if(t>60+3*i)continue;let E=S&&!b(e,S,T,.25);if(T!==`wait`){if(this.sides.set(e.id,T),t<60+i&&(this.passing=e),S?y(e,S,T):m&&y(e,[d,Math.min(this.count-1,d+3)],T),t>0&&!w&&(this.cap=Math.min(this.cap,n+Math.sqrt(1.7*this.brakes(d,i,n,C)*Math.max(0,C-1.5)))),e.hit&&Math.abs(t)<25&&(this.cap=Math.min(this.cap,14)),!(m&&E))continue;this.cap=Math.min(this.cap,t>0?Math.max(0,n-5):1/0);continue}this.sides.set(e.id,`wait`);let D=C-(3.5+.22*Math.max(0,n));this.cap=Math.min(this.cap,D>0?n+Math.sqrt(1.4*this.brakes(d,i,n,C)*D+1)-1:Math.max(0,n+D*.8));break}}off(e,t){let n=this.spot(t.s),r=Math.floor(n),i=n-r,{n:a}=this,o=a[r-1],s=a[r],c=a[r+1],l=a[Math.min(this.count-1,r+2)],u=(c-o)/2,d=(l-s)/2,f=i*i,p=f*i,m=(2*p-3*f+1)*s+(p-2*f+i)*u+(3*f-2*p)*c+(p-f)*d,h=((6*f-6*i)*(s-c)+(3*f-4*i+1)*u+(3*f-2*i)*d)/T2,g=this.th[r]+c4(this.th[r+1]-this.th[r])*i,_=c4(this.th[r+1]-this.th[r])/T2,v=g+Math.atan2(h,Math.max(.3,1-m*_)),y=Math.hypot(e.vel[0],e.vel[2]);return{side:t.n*this.dir-m,course:c4(y>2?Math.atan2(e.vel[2],e.vel[0])-v:Math.atan2(e.fwd[2],e.fwd[0])-v)}}read(e,t){let n=W(t,0,this.count-1.001),r=Math.floor(n);return e[r]+(e[r+1]-e[r])*(n-r)}drive(e,t,n){if(n.own=!0,this.back>0)return this.reverse(e,n);if(Number.isNaN(this.base)){n.throttle=0,n.brake=.3;return}let{spec:r}=e,i=Math.max(0,e.speed),a=this.spot(t.s),{side:o,course:s}=this.off(e,t),c=Math.round(a),l=this.side(c,i),u=this.read(this.bendy,a+.13*i/T2),d=Math.max(i,4),f=W(-(2.6*2.6*o+1.8*2.6*d*Math.sin(s)),-.6*l,.6*l),p=5*W(Math.abs(o)-.22,0,1),m=a+.06*i/T2,h=Math.min(this.read(this.most,m)-p,this.cap),g=W((i-h-.5)/2.5,0,1),_=l*(1.04-.14*g),v=W(u*d*d+f,-_,_),y=e.vel[0]*e.right[0]+e.vel[1]*e.right[1]+e.vel[2]*e.right[2],b=-e.w[1],x=r.wheelbase*r.rear,S=r.wheelbase-x,C=i>2?Math.atan2(y+b*x,i):0,w=i>4?Math.atan2(y,i):0,T=W(7*(v/d-b),-6,6),E=W((v+r.gyration[1]**2*T/S)/(l*r.grip[0]/Math.min(...r.grip)),-1,1),D=2*Math.sin(Math.asin(E)/3)*r.peakSlip[0],O=i>5?C*.9+D:Math.atan(r.wheelbase*v/(d*d)),ee=e.lock(i),k=O*w>0?G(ee,ee*.1+Math.abs(C)*.8,K(.05,.16,Math.abs(w))):ee;n.steer=W(O/Math.max(.02,k),-1,1);let A=Math.min(this.read(this.most,m+1)-p,this.cap),j=A<h?(A*A-h*h)/8:0,M=(A<h||h<i?j:0)+(h-i)*4,N=s4(Math.max(Math.abs(v),Math.abs(e.accel[2])*(.9-.1*g)),l),P=this.air*i*i+w2*this.slope[Math.min(this.count-1,c+1)]+.12;if(M+P<-.4){let e=this.lat*N*(1.05+.15*g);n.throttle=this.gas=0,n.brake=W(Math.min(-M-P,e)*r.mass*r.radius[0]/r.brake,0,1)}else{let t=e.gear>0?Math.max(1,e.map.at(e.rpm,1,1))*.94*e.revsAt(e.gear,1)/9.5493/r.mass:1,i=this.launch*l/this.lat*t4.gas*N*(1-W((Math.abs(w)-.07)*6,0,.8));n.brake=0,n.throttle=this.press(W(Math.min(M+P,i)/t,0,1))}this.cap<.5&&i<1&&(n.throttle=0,n.brake=.5),this.shift(e,n)}reverse(e,t){if(t.up=t.down=!1,t.steer=0,t.clutch=e.gear<0?0:1,t.brake=e.gear<0?0:.5,this.change=null,e.gear>=0){t.throttle=0;let n=Math.floor(this.back*4);e.gear>0&&e.shiftTimer<=0&&n!==this.beat&&(t.down=!0,this.beat=n)}else t.throttle=e.speed>-2?.35:0}beat=0;pick(e,t,n,r){let{spec:i,gear:a}=t,o=i.redline,s=(e,n=r)=>t.revsAt(e,n)/o;if(this.since+=e,a<1||t.shiftTimer>0||this.change)return 0;let c=(e,n=r)=>{let a=t.revsAt(e,n);return a>o*.98?0:t.map.at(Math.max(a,i.idle),1,1)*a},l=Math.min(r,this.cap);for(let e=Math.floor(n);e<this.count;e++){let t=this.most[e];if(t>l+1&&l<r||(e-n)*T2>40+3*r)break;l=Math.min(l,t)}let u=this.gas===0&&l<r-1.5,d=Math.max(s(a),t.rpm/o),f=Math.abs(t.accel[2])>.55*this.lat,p=0;if(a<t.top&&!u&&(d>.965||d>.8&&c(a+1)>c(a)*1.02))p=1;else if(a>1&&this.since>(u?.22:this.wentUp?1.2:.5)&&s(a-1)<.9){let e=l<r-1.5?l+1.5:r;c(a-1,e)>c(a,e)*(u?1.03:1.1)&&(u||!f||d<.45)&&(p=-1)}return p&&(this.since=0,this.wentUp=p>0),p}},s4=(e,t)=>Math.sqrt(Math.max(.03,1-Math.min(1,Math.abs(e)/t)**2)),c4=e=>Math.atan2(Math.sin(e),Math.cos(e)),l4=new Float64Array(20),u4={s:0,n:0};function d4(e,t){let{road:n}=t,r=n.venue?70:14,i=n.venue?.walls;if(Math.abs(t.n)>r||Math.abs(t.n)<n.at(t.s,l4)[7]-1.9)return 0;let a=0,o=(r,i,o,s)=>{n.at(u4.s,l4);let c=Math.abs(t.n)<i,l=c?Math.abs(u4.n)-i:i-Math.abs(u4.n),u=l4[2]+yy(u4.n,l4[7],l4[6]);if(l<=0||l>1.4||r[1]-.4-u>1.1)return;let d=c?-s:s,f=[-Math.sin(l4[3])*d,0,Math.cos(l4[3])*d];r[1]=e.pos[1],e.hitWall(r,f,l),a=Math.max(a,Math.hypot(e.vel[0],e.vel[2]))};for(let r of e.corners()){t.surface.locate(r[0],r[2],t.s,u4);let e=u4.n<0?-1:1,a=i2(n,u4.s,e);if(i?.length){let t=u4.s%n.venue.lap;for(let n of i)n.side===e&&t>n.s0&&t<n.s1&&o(r,n.at-.12,2,e)}a&&o(r,a2(n,u4.s,e,a,n.at(u4.s,l4)[7])-.08,a,e)}return a}var f4=class{s=0;n=0;hints=[0,0,0,0,0];loc={s:0,n:0};a=new Float64Array(20);feet={off:0,gravel:0,kerb:0};surface;terrain;constructor(e,t){this.surface=e,this.terrain=t}get road(){return this.surface.road}height(e,t,n,r,i,a){let o=i+1+(a>.5?.25:_y),s=Math.abs(r),c=K(o-.2,o+(a>.5?.1:1.8),s);if(c<=0)return this.surface.roadHeight(n,r);let l=this.terrain(e,t);return c>=1?l:G(this.surface.roadHeight(n,r),l,c)}query=(e,t,n,r)=>{let i=n<0?4:n,a=this.surface.locate(e,t,this.hints[i],this.loc),o=a.s,s=a.n,c=this.road.at(o,this.a),l=c[7],u=c[14],d=c[3];n>=0&&(this.hints[i]=o);let f=this.road.venue,p=f&&function(e,t,n,r,i,a){let o=n<0?0:1,s=(Math.round(t/2)%e.count+e.count)%e.count,c=Math.abs(n)-e.cells[s*20+7],l=e.kerb[o][s],u=Math.max(e.pave[o][s],l*tv);if(a.kerb=c>-.05&&c<1.25?l:0,a.off=K(u-.05,u+.25,c),a.gravel=a.off*(1-K(u+e.trap[o][s]-.3,u+e.trap[o][s]+.3,c)),a.off>0){for(let t of e.yards)if(t.tar&&uv(t,r,i,gv).d<0){a.off=a.gravel=0;break}}return a}(f,o,s,e,t,this.feet),m=p?.kerb?function(e,t,n){return t<=0||t>=1.15||!e?0:e*(.05*K(0,.5,t)*K(tv,.8999999999999999,t)+.006*Math.sin(n*2*rv/.6)*K(.1,.4,t))}(p.kerb,Math.abs(s)-l,o):0,h=this.height(e,t,o,s,l,u)+m,g=Math.cos(d),_=Math.sin(d);if(r.y=h,n<0&&(r.nx=0,r.ny=1,r.nz=0,Math.abs(s)<l+2)){r.mu=1,r.loose=0;return}let v=(this.height(e+g*.22,t+_*.22,o+.22,s,l,u)+m-h)/.22,y=(this.height(e-_*.22,t+g*.22,o,s+.22,l,u)+m-h)/.22,b=v*g-y*_,x=v*_+y*g,S=Math.hypot(b,1,x);if(r.nx=-b/S,r.ny=1/S,r.nz=-x/S,p){let e=this.road.region===`strip`,t=p.off,n=p.gravel;r.mu=G(G(1,e?.66:.5,t),.62,n),r.loose=t*G(e?.4:1,1,n),r.drag=.2*n;return}let C=Math.abs(s)-l,w=K(-.05,.2,C),T=K(.9,1.4,C);r.mu=G(G(1,.66,w),.5,T),r.loose=G(w*.55,1,T),r.drag=0};level(e,t,n){this.surface.locate(e,t,n.s,n);let r=this.road.at(n.s,this.a);return this.height(e,t,n.s,n.n,r[7],r[14])}follow(e,t){let n=this.surface.locate(e.pos[0],e.pos[2],this.s,this.loc);this.s=n.s,this.n=n.n;let r=this.road.venue?.lap,i=r?r/2:1500;if(t&&Math.abs(n.n)>8){let t=this.surface.search(e.pos[0],e.pos[2],this.s-i,this.s+i,{s:0,n:0});Math.abs(t.n)<Math.abs(this.n)-1&&(this.s=t.s,this.n=t.n,this.hints.fill(t.s))}this.hints[4]=this.s}place(e,t,n=1){this.road.ensure(t+600);let r=this.road.at(t,this.a),i=n*(this.road.venue?.grid.n??x0(r[7])),a=r[3],o=r[0]-Math.sin(a)*i,s=r[1]+Math.cos(a)*i;this.s=t,this.n=i,this.hints.fill(t);let c={y:r[2],nx:0,ny:1,nz:0,mu:1,drag:0,loose:0};this.query(o,s,0,c),e.place(o,c.y,s,n>0?a:a+Math.PI,[c.nx,c.ny,c.nz])}},p4=class{ceiling;t=0;n=0;late=0;good=0;wait=4;step;top;rate;constructor(e,t,n=30){this.step=e,this.top=this.ceiling=t,this.rate=n}settle(e=4){this.wait=Math.max(this.wait,e),this.t=this.n=this.late=0,this.good=0}update(e){if(e>.7)return this.settle(2),0;if((this.wait-=e)>0||(this.t+=e,this.n++,e>1.6/this.rate&&this.late++,this.t<4))return 0;let t=this.n/this.t,{late:n}=this;return this.t=this.n=this.late=0,t<this.rate*.85?(this.good=0,this.step===0?0:(this.ceiling=--this.step,this.wait=4,-1)):(this.good=t>this.rate*.96&&n<=2?this.good+1:0,this.good<2||this.step>=Math.min(this.top,this.ceiling)?0:(this.good=0,this.step++,this.wait=2,1))}},m4=class{seen=-1;t=0;calm=8;bad=0;settle(e=8){this.calm=e,this.seen=-1,this.t=this.bad=0}update(e,t,n){if((this.calm-=e)>0)return this.seen=t,!1;if((this.t+=e)<5)return!1;this.t=0;let r=t-this.seen;return this.seen=t,this.bad=r>=2||n>.97?this.bad+1:0,this.bad>=3}},h4={a:0,b:1,x:2,y:3,lb:4,rb:5,view:8,menu:9,up:12,down:13,left:14,right:15},g4=Object.keys(h4),_4={a:`A`,b:`B`,x:`X`,y:`Y`,lb:`LB`,rb:`RB`,view:`View`,menu:`Menu`,up:`▲`,down:`▼`,left:`◀`,right:`▶`,rt:`RT`,lt:`LT`,leftwards:`LS ◀`,rightwards:`LS ▶`},v4={a:`Space`,b:`BracketRight`,x:`Quote`,y:`KeyG`,lb:`ShiftLeft`,rb:`KeyV`,view:`KeyR`,menu:`Escape`,up:`KeyL`,down:`KeyX`,left:`KeyT`,right:`KeyC`},y4={b:`Escape`,menu:`Escape`,x:`KeyX`,rb:`KeyV`},b4={stick:.12,trigger:.05},x4={first:.42,then:.11},S4=(e,t,n=1)=>Math.sign(e)*Math.min(1,Math.max(0,Math.abs(e)-t)/(.97-t))**n,C4=()=>typeof navigator<`u`&&navigator.getGamepads?navigator.getGamepads():[],w4=class{gas=0;brake=0;steer=0;keen=.4;glance=0;push=0;turn=0;tilt=0;live=!1;there=!1;get hands(){return 5+11*this.keen}down=new Set;held=0;onButton;read;constructor(e,t=C4){this.onButton=e,this.read=t}poll(e,t){let n=this.read().find(e=>e?.connected&&e.mapping===`standard`);if(!n){let e=this.there;this.there=!1,this.gas=this.brake=this.steer=this.push=this.turn=this.tilt=0;for(let e of[...this.down])this.set(e,!1);return!e}this.there=!0;let[r=0,i=0,a=0,o=0]=n.axes;this.gas=S4(n.buttons[7]?.value??0,b4.trigger),this.brake=S4(n.buttons[6]?.value??0,b4.trigger),this.steer=S4(r,b4.stick,2-this.keen),this.turn=S4(a,b4.stick),this.tilt=S4(o,b4.stick);let s=Math.hypot(a,o);this.push=Math.min(1,Math.max(0,s-.25)/.45),this.push&&(this.glance=Math.atan2(a,-o)),(this.gas>.1||this.brake>.1||Math.abs(this.steer)>.1||this.push>.2)&&(this.live=!0);let c=t?{left:r<-.6&&Math.abs(r)>Math.abs(i),right:r>.6&&Math.abs(r)>Math.abs(i),up:i<-.6&&Math.abs(i)>=Math.abs(r),down:i>.6&&Math.abs(i)>=Math.abs(r)}:{};this.held+=e;for(let e of g4){let r=!!n.buttons[h4[e]]?.pressed||!!c[e];r===this.down.has(e)?r&&t&&h4[e]>=12&&this.held>x4.first&&(this.held-=x4.then,this.onButton(e,!0,!0)):this.set(e,r)}return!0}set(e,t){t?(this.down.add(e),this.live=!0,this.held=0):this.down.delete(e),this.onButton(e,t,!1)}},T4=2,E4=class{down=new Set;taps=[];c={throttle:0,brake:0,steer:0,handbrake:0,up:!1,down:!1,clutch:0};grab=!1;look=0;pad=null;mouse=null;car={steerAngle:0,counter:0,room:0};over=0;job=e=>e;onUp=()=>{};real=new Map;onKey;constructor(e){this.onKey=e,window.addEventListener(`keydown`,e=>{if(!(e.ctrlKey||e.metaKey||e.target.tagName===`INPUT`)){if(this.grab)/^(Arrow|Space|Tab|Quote|Slash)/.test(e.code)&&e.preventDefault();else if(/^(Arrow|Space|Tab|Enter)/.test(e.code))return;else e.target.tagName===`SELECT`&&e.preventDefault();this.pad&&(this.pad.live=!1),this.grab&&this.job(e.code)!==e.code&&e.preventDefault(),e.repeat||this.hit(e.code)}}),window.addEventListener(`keyup`,e=>this.lift(e.code)),window.addEventListener(`blur`,()=>{this.down.clear(),this.real.clear()})}hit(e){this.lift(e);let t=this.job(e);t&&(this.real.set(e,t),this.press(t,!0))}lift(e){let t=this.real.get(e);t&&(this.real.delete(e),[...this.real.values()].includes(t)||this.press(t,!1),this.onUp(t))}held(...e){return+!!e.some(e=>this.down.has(e))}press(e,t){t?(this.down.add(e),this.taps.push(e),this.onKey(e)):this.down.delete(e)}key(e){return this.down.has(e)}clear(){this.down.clear(),this.real.clear(),this.taps.length=0,this.mouse&&(this.mouse.angle=0),this.over=0,Object.assign(this.c,{throttle:0,brake:0,steer:0,handbrake:0,clutch:0})}update(e,t){let n=this.c,r=(t,n,r,i)=>t+W(n-t,-i*e,r*e),i=this.pad?.live?this.pad:null,a=!i&&this.mouse?.live?this.mouse:null;n.throttle=i?r(n.throttle,i.gas,20,20):r(n.throttle,this.held(`KeyW`,`ArrowUp`),5,9),n.brake=i?r(n.brake,i.brake,20,20):r(n.brake,this.held(`KeyS`,`ArrowDown`),4.2,10),n.handbrake=this.held(`Space`),n.clutch=r(n.clutch??0,this.held(`ShiftLeft`,`ShiftRight`),22,16);let o=this.held(`KeyD`,`ArrowRight`)-this.held(`KeyA`,`ArrowLeft`),s=Math.abs(t);if(n.fine=!!(i||a),this.over=i?Math.min(this.car.room,Math.max(0,this.over+(Math.abs(i.steer)>.9?this.car.counter*T4:-4)*e)):0,i){let t=i.steer*(1+this.over*K(.7,1,Math.abs(i.steer))),r=Math.abs(t)>Math.abs(n.steer)&&t*n.steer>=0,a=i.hands*(r?1:1.6)*e;n.steer+=W(t-n.steer,-a,a)}n.angle=a?.angle,a&&(n.steer=a.at),n.fine||(n.steer=W(n.steer,-1,1));let c=2.9/(1+s/38),l=5.2/(1+s/90),u=(o!==0&&Math.sign(o)===Math.sign(n.steer||o)?c:l)*e;!i&&!a&&(n.steer+=W(o-n.steer,-u,u)),this.mouse&&!a&&(this.mouse.angle=this.car.steerAngle),n.up=this.taps.includes(`BracketRight`),n.down=this.taps.includes(`Quote`),this.taps.length=0,this.look+=((this.held(`KeyE`)-this.held(`KeyQ`))*1.35-this.look)*Math.min(1,e*10)}},e3={appalachia:{name:`Appalachia`,blurb:`Narrow, wooded and steep. Hollows, switchbacks and ridge tops.`,words:[`hollow`,`laurel`,`copperhead`,`foxfire`,`ginseng`,`sourwood`,`balsam`,`whippoorwill`,`tanbark`,`sassafras`,`kettle`,`pawpaw`]},sierra:{name:`Sierra Nevada`,blurb:`Fast, open foothills. Long sweepers, four-lane passing areas, granite cuts and snow on the skyline.`,words:[`manzanita`,`granite`,`tamarack`,`mariposa`,`sutter`,`placer`,`sugarpine`,`kestrel`,`poppy`,`nugget`,`cedar`,`flume`]},circuit:{name:`Hemlock Ridge Raceway`,blurb:`A racing circuit in the hills: 3.3 miles, 16 turns, 150 feet from the hollow to the ridge. Laps are timed.`,words:[`raceway`],closed:!0},strip:{name:`Alkali Flat Proving Ground`,blurb:`Two drag strips of 3.6 miles each on a dry lake, joined by banked turns. Runs are timed from the starting line.`,words:[`proving`],closed:!0}},t3=e=>typeof e==`string`&&Object.hasOwn(e3,e)?e:`appalachia`,n3=Object.keys(y1),r3=Object.keys(e3),i3={appalachia:`Keep right: there is a little traffic, both ways.`,sierra:`Keep right: there is a little traffic, both ways.`,circuit:`The track is yours. Your first lap starts at the line under the gantry.`,strip:`You are at the starting line. Wait for the lights, then go on green.`},a3=(e,t)=>n3[(n3.indexOf(e)+t+n3.length)%n3.length],o3={on:`On: catches most mistakes for you.`,reduced:`Reduced: lets the tail move, then helps.`,off:`Off: it is all you.`},s3=class{at=0;root;stage;drawn=``;since=0;ok=0;steps;active=!1;constructor(e,t){this.root=e,this.stage=t;let n=()=>t.car(),r=(e,n)=>t.key(e)??n;this.steps=[{title:()=>n().spec.name,text:()=>n().spec.blurb,keys:[[`KeyA`,`A`,`previous car`],[`KeyD`,`D`,`next car`],[`KeyX`,`X`,`start or stop`],[`KeyW`,`W`,`hold to rev`]],pad:{left:`KeyA`,right:`KeyD`,x:`KeyX`,rt:`KeyW`},next:`Pick this car`},{title:()=>e3[t.region()].name,text:()=>e3[t.region()].blurb,keys:[[`KeyA`,`A`,`previous place`],[`KeyD`,`D`,`next place`]],pad:{left:`KeyA`,right:`KeyD`},next:`Drive here`},{title:`Climb in`,text:()=>`The same ${t.pad()?`button`:`key`} switches views on the road.`,keys:[[`KeyV`,`V`,`sit inside`]],pad:{rb:`KeyV`},done:()=>t.inside()},{title:`Set your seat`,text:`Move until you see the road and the dials. It is remembered for each car.`,keys:[[`Equal`,`+`,`higher`],[`Minus`,`−`,`lower`],[`KeyO`,`O`,`forward`],[`KeyP`,`P`,`back`]],pad:{up:`Equal`,down:`Minus`,right:`KeyO`,left:`KeyP`},next:`Feels right`},{title:()=>t.auto()?`It shifts for you`:n().stick?`Clutch and stick`:`You do the shifting`,text:()=>t.auto()?`You can still use ${t.pad()?`B and X`:`${r(`BracketRight`,`]`)} and ${r(`Quote`,`’`)}`} whenever you like.`:n().stick?`Hold ${t.pad()?`LB`:r(`ShiftLeft`,`Shift`)}, change gear, let go. To pull away, just ${t.pad()?`squeeze RT`:`press ${r(`KeyW`,`W`)}`}.`:`There is no need for the clutch, or to lift off the gas.`,keys:()=>[[`KeyT`,`T`,n().spec.stick?`auto, manual or clutch`:`auto or manual`],...n().stick?[[`ShiftLeft`,`Shift`,`hold: clutch`]]:[],[`BracketRight`,`]`,`shift up`],[`Quote`,`’`,`shift down`]],pad:{left:`KeyT`,lb:`ShiftLeft`,b:`BracketRight`,x:`Quote`},next:`Next`},{title:`How much should it help?`,text:()=>`Traction control ${o3[n().assists.tc]}`,keys:[[`KeyC`,`C`,`change it`]],pad:{right:`KeyC`},next:`Next`},{title:`Ready to drive`,text:()=>`${i3[t.region()]} The engine stops by itself if you sit still.`,keys:()=>[[`KeyW`,`W`,`gas`],[`KeyS`,`S`,`brake`],...t.key(`KeyW`)&&!t.pad()?[[``,`Mouse`,`steer`]]:[[`KeyA`,`A`,`left`],[`KeyD`,`D`,`right`]],[`Escape`,`Esc`,`menu`]],pad:{rt:`KeyW`,lt:`KeyS`,leftwards:`KeyA`,rightwards:`KeyD`,menu:`Escape`},next:`Drive`}],e.addEventListener(`pointerdown`,e=>{let n=e.target.closest(`button`);n&&n.dataset.key&&(n.setPointerCapture(e.pointerId),this.key(n.dataset.key),t.press(n.dataset.key,!0))});let i=e=>{let n=e.target.closest(`button`);n?.dataset.key&&t.press(n.dataset.key,!1)};e.addEventListener(`pointerup`,i),e.addEventListener(`pointercancel`,i),e.addEventListener(`click`,e=>{let t=e.target.closest(`button`);t?.dataset.go===`next`&&this.next(),t?.dataset.go===`skip`&&this.finish(),t?.dataset.go===`back`&&this.go(this.at-1)}),window.addEventListener(`keydown`,e=>{!this.active||e.repeat||e.ctrlKey||(e.code===`Enter`&&!e.target.closest(`#intro button`)&&(e.preventDefault(),this.steps[this.at].next&&this.next()),(e.code===`ArrowLeft`||e.code===`ArrowRight`)&&this.key(e.code))})}get choosing(){return this.active&&this.at===0}get driving(){return this.active&&this.at>1}begin(){this.active=!0,this.root.hidden=!1,this.go(0)}go(e){this.at=Math.max(0,e),this.since=performance.now(),this.ok=0,this.drawn=``,this.root.classList.remove(`in`),this.root.offsetWidth,this.root.classList.add(`in`)}next(){this.at===this.steps.length-1?this.finish():this.go(this.at+1)}finish(){this.active=!1,this.root.hidden=!0,this.stage.drive()}key(e){if(!this.active)return;let t=e===`KeyD`||e===`ArrowRight`?1:e===`KeyA`||e===`ArrowLeft`?-1:0;t&&this.at===0&&this.stage.change(a3(this.stage.car().spec.id,t)),t&&this.at===1&&this.stage.travel(r3[(r3.indexOf(this.stage.region())+t+r3.length)%r3.length])}code(e){return this.steps[this.at].pad[e]}confirm(){let e=this.steps[this.at];if(e.next)this.next();else{let[t]=Object.values(e.pad);this.stage.press(t,!0),this.stage.press(t,!1)}}back(){this.at&&this.go(this.at-1)}skip(){this.finish()}update(e){if(!this.active)return;let t=this.steps[this.at];if(t.done&&!this.ok&&e-this.since>350&&t.done()&&(this.ok=e),this.ok&&e-this.ok>750){this.go(this.at+1);return}let n=this.stage.pad(),r=(e,r)=>{let i=n&&Object.keys(t.pad).find(n=>t.pad[n]===e);return i?_4[i]:this.driving&&e&&this.stage.key(e)||r},i=(e,t)=>n?` <kbd>${t}</kbd>`:e&&` <kbd>${e}</kbd>`,a=e=>typeof e==`string`?e:e(),o=`<ol aria-hidden="true">${this.steps.map((e,t)=>`<li class="${t<this.at?`past`:t===this.at?`now`:``}"></li>`).join(``)}</ol><h2>${a(t.title)}</h2><p>${a(t.text)}</p><div class="keys">${(typeof t.keys==`function`?t.keys():t.keys).map(([e,t,n])=>`<button type="button" data-key="${e}"><kbd>${r(e,t)}</kbd>${n}</button>`).join(``)}</div><div class="go">${t.next?`<button type="button" data-go="next" class="main">${t.next}${i(`Enter`,`A`)}</button>`:``}${this.at?`<button type="button" data-go="back">Back${this.at&&n&&!t.pad.b?i(``,`B`):``}</button>`:``}<button type="button" data-go="skip">Skip${n&&!t.pad.menu?i(``,`Menu`):``}</button></div>`;o!==this.drawn&&(this.drawn=o,this.root.firstElementChild.innerHTML=o)}light(e,t){this.active&&this.root.querySelector(`[data-key="${e}"]`)?.classList.toggle(`down`,t)}},c3=class{left=[{when:(e,t)=>e>.5&&t.car.engine===`on`&&t.car.speed<1,say:`Hold [KeyW] to pull away`,pad:`Squeeze the right trigger to pull away`},{when:(e,t)=>!t.car.assists.auto&&!t.car.stick&&t.car.revs>.93,say:`Shift up with [BracketRight]`,pad:`Press B to shift up`},{when:(e,t)=>t.car.stick&&t.car.revs>.93,say:`Hold [ShiftLeft] and shift up with [BracketRight]`,pad:`Hold LB and press B to shift up`},{when:(e,t)=>t.off>3,say:`[KeyR] puts you back on the road`,pad:`Press View to get back on the road`},{when:e=>e>22,say:`[KeyQ] and [KeyE] look to the side`,pad:`The right stick looks around`},{when:e=>e>38,say:`[Space] is the handbrake. Hold [ShiftLeft] for the clutch, if you want one`,pad:`A is the handbrake. Hold LB for the clutch, if you want one`},{when:e=>e>55,say:`Hold [Period] or [Comma] to change the time of day`,pad:null},{when:e=>e>64,say:`[KeyG] lets the car drive itself`,pad:`Y lets the car drive itself`},{when:e=>e>68,say:`[KeyN] makes the exhaust quiet, and loud again`,pad:null},{when:e=>e>72,say:`Esc opens the menu: other cars, mouse steering, sound, graphics`,pad:`Menu opens the menu: other cars, time of day, sound, graphics`}];t=0;quiet=0;on=!1;update(e,t,n=!1){if(!this.on||(this.t+=e,this.quiet-=e,this.quiet>0))return null;let r=this.left.findIndex(e=>(!n||e.pad)&&e.when(this.t,t));if(r<0)return null;this.quiet=7,this.left.length===1&&(this.on=!1);let i=this.left.splice(r,1)[0];return n&&i.pad?i.pad:i.say}},l3=[{code:`KeyW`,what:`Gas`,hold:!0},{code:`KeyS`,what:`Brake`,hold:!0},{code:`BracketRight`,what:`Shift up`},{code:`Quote`,what:`Shift down`},{code:`ShiftLeft`,what:`Clutch`,hold:!0},{code:`Space`,what:`Handbrake`,hold:!0},{code:`Look`,what:`Hold to look with the mouse`,hold:!0},{code:`KeyQ`,what:`Look left`,hold:!0},{code:`KeyE`,what:`Look right`,hold:!0},{code:`KeyV`,what:`Cabin or outside view`},{code:`KeyR`,what:`Back on the road`},{code:`KeyG`,what:`Autopilot`},{code:`KeyX`,what:`Start or stop the engine`},{code:`KeyT`,what:`Automatic or manual`},{code:`KeyC`,what:`Traction control`},{code:`KeyL`,what:`Headlights`},{code:`KeyN`,what:`Quiet or open exhaust`},{code:`KeyM`,what:`Mute`},{code:`KeyH`,what:`Hide the readout`},{code:`Equal`,what:`Seat or camera up`,hold:!0},{code:`Minus`,what:`Seat or camera down`,hold:!0},{code:`KeyO`,what:`Seat or camera forward`,hold:!0},{code:`KeyP`,what:`Seat or camera back`,hold:!0},{code:`Comma`,what:`Turn time back`,hold:!0},{code:`Period`,what:`Turn time on`,hold:!0},{code:`Slash`,what:`Stop the clock`}],u3={BracketRight:`Mouse0`,Quote:`Mouse2`,Look:`Mouse1`},d3={Mouse0:`Left click`,Mouse1:`Middle click`,Mouse2:`Right click`,Mouse3:`Mouse back`,Mouse4:`Mouse forward`,WheelUp:`Wheel up`,WheelDown:`Wheel down`,BracketRight:`]`,BracketLeft:`[`,Quote:`’`,Semicolon:`;`,Comma:`,`,Period:`.`,Slash:`/`,Backslash:`\\`,IntlBackslash:`\\`,Backquote:"`",Equal:`+`,Minus:`−`,ShiftLeft:`Shift`,ShiftRight:`Right Shift`,CapsLock:`Caps Lock`,ArrowUp:`↑`,ArrowDown:`↓`,ArrowLeft:`←`,ArrowRight:`→`,ControlLeft:`Ctrl`,ControlRight:`Ctrl`,AltLeft:`Alt`,AltRight:`Alt`,MetaLeft:`The Windows key`,MetaRight:`The Windows key`,Escape:`Esc`,PageUp:`Page Up`,PageDown:`Page Down`,NumpadAdd:`Num +`,NumpadSubtract:`Num −`,NumpadMultiply:`Num *`,NumpadDivide:`Num /`,NumpadDecimal:`Num .`,NumpadEnter:`Num Enter`},f3=e=>d3[e]??e.replace(/^(Key|Digit)(?=.$)/,``).replace(/^Numpad(?=\d$)/,`Num `),p3=e=>!e||/^(Control|Meta|OS|Alt|F\d|Escape|ContextMenu|PrintScreen|NumLock|ScrollLock|Pause)/.test(e),m3=class{own;constructor(e={}){this.own=e}of(e){return this.own[e]??u3[e]??e}job(e){let t=l3.find(t=>this.of(t.code)===e);return t?t.code:l3.some(t=>t.code===e)?null:e}set(e,t){let n=this.of(e),r=l3.find(n=>n.code!==e&&this.of(n.code)===t)??null;return this.put(e,t),r&&this.put(r.code,n),r}put(e,t){t===(u3[e]??e)?delete this.own[e]:this.own[e]=t}reset(){for(let e of Object.keys(this.own))delete this.own[e]}get changed(){return Object.keys(this.own).length>0}spell(e,t=!0){return e.replace(/\[([A-Z]\w+)\]/g,(e,n)=>f3(t?this.of(n):n))}},h3=.62,g3=1.6,_3=class{live=!1;swing=.5;at=0;get travel(){return 4500*(800/4500)**this.swing}move(e){this.at=W(this.at+e/this.travel,-1,1)}get angle(){let e=Math.abs(this.at);return Math.sign(this.at)*h3*e*(g3+-.6000000000000001*e)}set angle(e){let t=Math.min(1,Math.abs(e)/h3),n=.6000000000000001;this.at=Math.sign(e)*(g3-Math.sqrt(g3*g3-4*n*t))/(2*n)}},v3={uHaze:{value:new hi(.6,.68,.76)},uZenith:{value:new hi(.13,.3,.68)},uSunDir:{value:new V(0,1,0)},uGlow:{value:new hi(.2,.17,.12)},uSun:{value:new hi(1,1,1)},uFog:{value:new er(1e-4,0,22,0)},uTime:{value:0},uNight:{value:0},uHill:{value:new B(0,0)},uHillNear:{value:null},uHillFar:{value:null},uHillNearAt:{value:new er},uHillFarAt:{value:new er}},y3=`
uniform vec2 uHill; uniform sampler2D uHillNear, uHillFar; uniform vec4 uHillNearAt, uHillFarAt;
float clears(vec2 top, float y) { float t = clamp((y - top.x + 0.2) / (0.4 + top.y * uHill.y) + 0.5, 0.0, 1.0); return t * t * (3.0 - 2.0 * t); }
float pastHills(vec3 p) {
  if (uHill.x < 0.5) return 1.0;
  vec2 a = (p.xz - uHillNearAt.xy) * uHillNearAt.z, b = (p.xz - uHillFarAt.xy) * uHillFarAt.z;
  float out1 = smoothstep(0.85, 0.98, max(abs(a.x), abs(a.y))), out2 = smoothstep(0.9, 0.99, max(abs(b.x), abs(b.y))), lit = 1.0;
  if (out1 > 0.0) lit = mix(clears(textureLod(uHillFar, b * 0.5 + 0.5, 0.0).xy, p.y - uHillFarAt.w), 1.0, out2);
  if (out1 < 1.0) lit = mix(clears(textureLod(uHillNear, a * 0.5 + 0.5, 0.0).xy, p.y - uHillNearAt.w), lit, out1);
  return lit;
}`,b3=e=>lf.lights_fragment_begin.replace(`getDirectionalLightInfo( directionalLight, directLight );`,`getDirectionalLightInfo( directionalLight, directLight ); directLight.color *= pastHills(${e});`),x3=`
uniform vec3 uHaze, uZenith, uSunDir, uGlow; uniform vec4 uFog; uniform float uTime, uNight;
vec3 hazeColour(vec3 d) { float s = max(dot(d, uSunDir), 0.0); return uHaze + uGlow * (0.4 * pow(s, 4.0) + 0.7 * pow(s, 28.0)); }
vec3 throughAir(vec3 col, vec3 p) {
  vec3 ray = p - cameraPosition; float L = length(ray), k = ray.y / uFog.z;
  float thick = abs(k) > 1e-3 ? (1.0 - exp(-k)) / k : 1.0;
  float lie = uFog.y * exp(-max(cameraPosition.y - 30.0, -27.0) / uFog.z) * min(thick, 40.0);
  float a = 1.0 - exp(-(uFog.x * L + lie * max(L - 6.0, 0.0)));
  return mix(col, hazeColour(ray / max(L, 0.001)), a);
}`;function S3(e,t={}){let n=e.onBeforeCompile;return e.onBeforeCompile=(r,i)=>{n?.call(e,r,i),Object.assign(r.uniforms,v3),r.vertexShader=r.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vAirP; uniform float uTime; ${t.foliage?`attribute float aLeaf;`:``} ${t.glow?`attribute float aGlow; varying float vGlow;`:``}`).replace(`#include <fog_vertex>`,`#include <fog_vertex>
{ vec4 q = vec4(transformed, 1.0);
#ifdef USE_INSTANCING
q = instanceMatrix * q;
#endif
vAirP = (modelMatrix * q).xyz; }${t.glow?` vGlow = aGlow;`:``}`),t.foliage&&(r.vertexShader=r.vertexShader.replace(`#include <color_vertex>`,`vColor.rgb = color.rgb * mix(vec3(1.0), instanceColor.rgb, aLeaf);`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
{ float t = uTime * 1.5 + instanceMatrix[3].x * 0.31 + instanceMatrix[3].z * 0.17, w = ${(t.sway??.01).toFixed(4)} * position.y * ${t.sway?`min(aLeaf, 0.001)`:`aLeaf`}; transformed.x += w * (sin(t + position.y * 0.4) + 0.5 * sin(t * 2.7 + position.x)); transformed.z += w * 0.7 * cos(t * 0.83 + position.y * 0.5); }`)),r.fragmentShader=r.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vAirP; ${t.glow?`varying float vGlow;`:``}${x3}${y3}`).replace(`#include <lights_fragment_begin>`,b3(`vAirP`)).replace(`#include <tonemapping_fragment>`,`${t.glow?`gl_FragColor.rgb += vGlow * uNight * vec3(1.3, 0.72, 0.26);`:``}
gl_FragColor.rgb = throughAir(gl_FragColor.rgb, vAirP);
#include <tonemapping_fragment>`)},e.customProgramCacheKey=()=>`air${JSON.stringify(t)}${n?n.toString().length:0}`,e}var C3={value:new V(0,0,0)},w3={at:{value:new V},colour:{value:new hi(0,0,0)}};function T3(e={}){let t=new Sl({vertexColors:!0,side:2,map:e.map??null,transparent:e.opacity!==void 0||!!e.map&&!e.mask,opacity:e.opacity??1,depthWrite:e.opacity===void 0&&(!e.map||!!e.mask)}),n={value:e.sun??1},r={value:+!!e.cabin};return t.onBeforeCompile=t=>{Object.assign(t.uniforms,{uSun:n,uCabin:r,uSpillAt:w3.at,uSpill:w3.colour,uLamps:e.lamps??C3,uHaze:v3.uHaze,uZenith:v3.uZenith,uSunDir:v3.uSunDir,uHill:v3.uHill,uHillNear:v3.uHillNear,uHillFar:v3.uHillFar,uHillNearAt:v3.uHillNearAt,uHillFarAt:v3.uHillFarAt}),e.mask&&(t.uniforms.uMask={value:e.mask}),e.hide&&(t.uniforms.uHide=e.hide),t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec2 aFx; varying vec2 vFx; varying vec3 vPlace;`+(e.hide?` varying vec3 vOwn;`:``)).replace(`#include <shadowmap_vertex>`,lf.shadowmap_vertex.replaceAll(`worldPosition + `,`worldPosition + vec4( 0.0, 0.9, 0.0, 0.0 ) + `)).replace(`#include <fog_vertex>`,`#include <fog_vertex>
`+(e.hide?`vOwn = position; `:``)+`vFx = aFx; vPlace = (modelMatrix * vec4(transformed, 1.0)).xyz;`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec2 vFx; varying vec3 vPlace; uniform float uSun, uCabin; uniform vec3 uSpillAt, uSpill; uniform vec3 uLamps, uHaze, uZenith, uSunDir;`+(e.mask?` uniform sampler2D uMask;`:``)+(e.hide?` varying vec3 vOwn; uniform vec4 uHide;`:``)+y3).replace(`#include <lights_fragment_begin>`,b3(`vPlace`)).replace(`#include <map_fragment>`,`#include <map_fragment>`+(e.mask?`
vec3 mask = texture2D(uMask, vMapUv).rgb; if (mask.b ${e.only===`glass`?`<`:`>`} 0.5) discard;`:``)+(e.hide?`
if (uHide.w > 0.0 && vOwn.x > uHide.x && vOwn.x < uHide.y && vOwn.y > uHide.z && abs(vOwn.z) < uHide.w) discard;`:``)).replace(`#include <opaque_fragment>`,`{
  vec3 V = normalize(vViewPosition), Nw = inverseTransformDirection(normal, viewMatrix), R = reflect(-inverseTransformDirection(V, viewMatrix), Nw);
  float fres = 0.1 + 0.9 * pow(1.0 - abs(dot(normal, V)), 4.0);
  vec3 sky = mix(uHaze * 0.22, mix(uHaze * 1.15, uZenith, sqrt(max(R.y, 0.0)) * 0.8), smoothstep(-0.12, 0.1, R.y));
  float lamp = vFx.x < 0.5 ? 0.0 : vFx.x < 1.5 ? uLamps.x : vFx.x < 2.5 ? uLamps.y : uLamps.z;${e.mask?` lamp = mask.r * uLamps.x + mask.g * uLamps.y;`:``}
  outgoingLight = reflectedLight.directDiffuse * uSun + reflectedLight.indirectDiffuse * mix(0.85, 1.0, uSun) + vFx.y * uSun * fres * sky * 1.1 + diffuseColor.rgb * lamp;
  vec3 near = (uSpillAt - vPlace) / 0.3; outgoingLight += uCabin * diffuseColor.rgb * uSpill * (0.1 + (0.35 + 0.65 * abs(dot(Nw, normalize(near)))) / (1.0 + dot(near, near)));${e.mask?`
  if (!gl_FrontFacing) outgoingLight *= 0.07;`:``}
}
#include <opaque_fragment>`)},t.customProgramCacheKey=()=>`car4${e.mask?e.only:``}${e.hide?`hide`:``}`,t}var E3=e=>{let t=new hi(e);return[t.r,t.g,t.b]},e6=(e,t,n=1)=>[e[0]+t[0]*n,e[1]+t[1]*n,e[2]+t[2]*n],t6=(e,t)=>e6(e,t,-1),n6=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],r6=e=>{let t=Math.hypot(...e)||1;return[e[0]/t,e[1]/t,e[2]/t]},q=(e,t=0,n=.05,r=0)=>({c:E3(e),gloss:t,vary:n,lamp:r}),i6=class{pos=[];nor=[];col=[];fx=[];uv=[];n=0;tri(e,t,n,r,i){let a=r6(n6(t6(t,e),t6(n,e))),o=Math.sin(++this.n*127.1)*43758.5453,s=1+(r.vary??.05)*2*(o-Math.floor(o)-.5);for(let[o,c]of[e,t,n].entries())this.pos.push(...c),this.nor.push(...a),this.col.push(r.c[0]*s,r.c[1]*s,r.c[2]*s),this.fx.push(r.lamp??0,r.gloss??0),this.uv.push(...i?.[o]??[0,0])}quad(e,t,n,r,i){this.tri(e,t,n,i),this.tri(e,n,r,i)}fan(e,t){for(let n=1;n<e.length-1;n++)this.tri(e[0],e[n],e[n+1],t)}prism(e,t,n,r=n){let i=e.map(e=>e6(e,t));this.fan(e,n),this.fan(i,n),e.forEach((t,n)=>{let a=(n+1)%e.length;this.quad(t,e[a],i[a],i[n],r)})}beam(e,t,n,r,i,a=n,o=r){let s=r6(t6(t,e)),c=r6(n6(s,Math.abs(s[1])>.9?[1,0,0]:[0,1,0])),l=n6(c,s),u=(e,t,n)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([r,i])=>e6(e6(e,c,r*t/2),l,i*n/2));this.skin([u(e,n,r),u(t,a,o)],i,!0,!0)}box(e,t,n,r=0){let i=Math.cos(r),a=Math.sin(r),o=(t,n,r)=>[e[0]+t*i-n*a,e[1]+t*a+n*i,e[2]+r],[s,c,l]=[t[0]/2,t[1]/2,t[2]/2];this.prism([o(-s,-c,-l),o(s,-c,-l),o(s,c,-l),o(-s,c,-l)],[0,0,t[2]],n)}skin(e,t,n=!1,r=!1){let i=typeof t==`function`?t:()=>t;for(let t=0;t<e.length-1;t++)for(let r=0;r<e[t].length-+!n;r++){let n=(r+1)%e[t].length,a=e[t][r],o=e[t][n],s=e[t+1][n],c=e[t+1][r],l=i(t,r);l&&((t+r)%2?this.quad(a,o,s,c,l):this.quad(o,s,c,a,l))}r&&(this.fan(e[0],i(0,0)),this.fan(e[e.length-1],i(e.length-2,0)))}hoop(e,t,n,r,i){let a=e.length,o=e.reduce((e,t)=>e6(e,t,1/a),[0,0,0]),s=typeof i==`function`?i:()=>i,c=e.map(e=>{let i=r6(t6(e,o));return[[-1,-.6],[-.6,-1],[.6,-1],[1,-.6],[1,.6],[.6,1],[-.6,1],[-1,.6]].map(([a,o])=>e6(e6(e,i,a*n/2),t,o*r/2))});this.skin([...c,c[0]],e=>s(e),!0)}picture(e,t,n,r,i){let[a,o,s,c]=i,l={c:[1,1,1],vary:0};this.tri(e,t,n,l,[[a,o],[s,o],[s,c]]),this.tri(e,n,r,l,[[a,o],[s,c],[a,c]])}mesh(e){let t=new ho,n=(e,t)=>new wa(new Float32Array(e),t);t.setAttribute(`position`,n(this.pos,3)),t.setAttribute(`normal`,n(this.nor,3)),t.setAttribute(`color`,n(this.col,3)),t.setAttribute(`aFx`,n(this.fx,2)),t.setAttribute(`uv`,n(this.uv,2));let r=new dc(t,e);return r.frustumCulled=!1,r}},a6=e=>{e(1),e(-1)},o6=(e,t,n,r,i,a=0)=>Array.from({length:r},(o,s)=>{let c=(s+a)/r*Math.PI*2;return e6(e6(e,t,i*Math.cos(c)),n,i*Math.sin(c))});function s6(e,t,n,r=72){let i=new i6,a=q(1513242,.04,.01),o=q(657932,0,.02),s=t/2,c=(e,t)=>o6([0,0,t],[1,0,0],[0,1,0],r,e);return i.skin([c(e*.62,-s),c(e*.95,-s),c(e*.99,-s*.86),c(e,-s*.72),c(e,s*.72),c(e*.99,s*.87),c(e*.955,s),c(e*n*.985,s*.97)],a,!0),i.skin([c(e*n*.985,s*.97),c(e*n*.97,-s*.3)],o,!0),i.fan(c(e*n,-s*.3),o),i.fan(c(e*.9,-s*.9),o),i}var c6=[8202786,2902630,0xb9b6ac,3360826,9075285,2369066,0xa8a9a6,5913384,4156272],l6=[{body:[[2.35,.32],[2.35,.68],[2.2,.8],[.95,.96],[-1.55,.98],[-2.3,.94],[-2.35,.4]],cab:[1.05,.3,-1,-1.75],belt:.95,roof:1.44,axles:[1.42,-1.35],r:.32},{body:[[2.8,.45],[2.8,.98],[2.65,1.12],[1,1.18],[-2.75,1.18],[-2.8,.55]],cab:[1.15,.6,-.5,-.72],belt:1.16,roof:1.84,axles:[1.8,-1.75],r:.39,bed:[-.85,-2.7]},{body:[[2.3,.42],[2.3,.9],[2.15,1.02],[1.05,1.1],[-2.25,1.12],[-2.32,.5]],cab:[1.2,.6,-1.9,-2.2],belt:1.09,roof:1.76,axles:[1.42,-1.38],r:.37},{body:[[2.27,.34],[2.27,.7],[2.15,.82],[.95,.93],[-2.2,.96],[-2.27,.42]],cab:[1.05,.35,-1.75,-2.15],belt:.92,roof:1.46,axles:[1.36,-1.3],r:.31},{body:[[2.8,.45],[2.8,.98],[2.65,1.12],[1,1.18],[-2.75,1.18],[-2.8,.55]],cab:[1.15,.6,-.5,-.72],belt:1.16,roof:1.84,axles:[1.8,-1.75],r:.39,bed:[-.85,-2.7],hay:!0}];function u6(e){let t=document.createElement(`canvas`);t.width=t.height=64;let n=t.getContext(`2d`),r=n.createRadialGradient(32,e?14:32,0,32,e?22:32,32);r.addColorStop(0,`#fff`),r.addColorStop(e?.35:.12,e?`#999`:`#8a8a8a`),r.addColorStop(e?.7:.4,`#242424`),r.addColorStop(1,`#000`),n.fillStyle=r,n.fillRect(0,0,64,64);let i=new rl(t);return i.colorSpace=ft,i}var d6=7,f6=2.6,p6=class{group=new ci;slots=[];constructor(){let e=u6(!1),t=u6(!0);for(let n=0;n<10;n++){let n={value:new V},r=new ci,i=T3({lamps:n});r.visible=!1,this.group.add(r);let a=[0,1].map(()=>{let t=new ps(new Eo({map:e,blending:2,depthWrite:!1,transparent:!0,color:0xfff0d2}));return t.renderOrder=4,this.group.add(t),t}),o=new ho,s=[],c=[];for(let e=0;e<d6;e++)for(let t of[0,.5,1])s.push(t,1-e/6);for(let e=0;e<6;e++)for(let t=0;t<2;t++){let n=e*3+t;c.push(n,n+1,n+3,n+1,n+4,n+3)}o.setAttribute(`position`,new wa(new Float32Array(63),3)),o.setAttribute(`uv`,new eo(s,2)),o.setIndex(c);let l=new dc(o,new bs({map:t,blending:2,depthWrite:!1,transparent:!0,side:2,color:0xfff0d2}));l.frustumCulled=!1,l.renderOrder=1,this.group.add(l),this.slots.push({id:0,group:r,body:null,wheels:[],lamps:n,paint:i,glare:a,pool:l,axles:[0,0],r:.3})}}build(e,t){e.group.traverse(e=>{e.isMesh&&e.geometry.dispose()}),e.group.clear(),e.id=t.id;let n=l6[t.kind];e.axles=n.axles,e.r=n.r,e.body=function(e,t){let n=new i6,r=l6[e],i=o2[e].width/2,a=q(t,.35,.1),o=q(1381914,.1),s=q(1778473,.9,.04),c=q(9211794,.6),l=r.body[0][0],u=r.body[r.body.length-1][0],d=e=>.1*K(1.4,l,Math.abs(e)),f=[];a6(e=>{let t=r.body.map(([t])=>[t,.3,e*(i-.05-d(t))]),s=r.body.map(([t,n])=>[t,.3+(n-.3)*.62,e*(i-d(t))]),c=r.body.map(([t,n])=>[t,n,e*(i-.09-d(t))]);n.skin([t,s,c],a),f.push(t,s,c);for(let t of r.axles){let a=Array.from({length:9},(n,a)=>{let o=a/8*Math.PI;return[t+Math.cos(o)*r.r*1.22,r.r+Math.sin(o)*r.r*1.22,e*(i+.012)]});n.fan([...a,[t-r.r*1.22,.26,e*(i-.02)],[t+r.r*1.22,.26,e*(i-.02)]],o)}});let p=q(1052948,0,.02),m=r.body.length-1;n.skin([f[0],f[3]],p);for(let e of[0,m])n.fan([0,1,2,5,4,3].map(t=>f[t][e]),p);for(let e=0;e<r.body.length-1;e++){let[t,s]=[r.body[e],r.body[e+1]],c=i-.09-d(t[0]),l=i-.09-d(s[0]);if(r.bed&&t[0]>0&&s[0]<-2){let[e,l]=r.bed,u=i-.16;n.quad([e,.72,-u],[e,.72,u],[e,1.18,u],[e,1.18,-u],o),n.quad([t[0],t[1],-c],[t[0],t[1],c],[e,t[1],c],[e,t[1],-c],a),n.quad([e,.72,-u],[e,.72,u],[l,.72,u],[l,.72,-u],o),a6(t=>{n.quad([e,.72,t*u],[l,.72,t*u],[l,1.18,t*u],[e,1.18,t*u],o),n.quad([e,1.18,t*u],[l,1.18,t*u],[l,1.18,t*(i-.09)],[e,1.18,t*(i-.09)],a)}),n.quad([l,.72,-u],[l,.72,u],[l,1.18,u],[l,1.18,-u],a),n.quad([l,1.18,-u],[l,1.18,u],[s[0],1.18,u],[s[0],1.18,-u],a)}else n.quad([t[0],t[1],-c],[t[0],t[1],c],[s[0],s[1],l],[s[0],s[1],-l],a)}let[h,g,_,v]=r.cab,y=i-.12,b=i-.3,x=r.belt-.02,S=r.roof,C=(e,t=0)=>{let n=(e-x)/(S-x),r=y+(b-y)*n-t;return[[h+(g-h)*n-t,e,r],[v+(_-v)*n+t,e,r],[v+(_-v)*n+t,e,-r],[h+(g-h)*n-t,e,-r]]};n.skin([C(x),C(S-.06)],s,!0),n.skin([C(S-.07,-.02),C(S-.02,.01),C(S+.01,.12)],a,!0),n.fan(C(S+.01,.12),a);let w=C(x,-.008),T=C(S-.05,-.008);for(let e=0;e<4;e++)n.beam(w[e],T[e],.07,.07,a);a6(e=>{let t=(w[0][0]+w[1][0])/2;n.beam([t,x,e*(y+.004)],[t-.04,S-.06,e*(b+.004)],.08,.03,a),n.box([h-.12,x+.14,e*(i+.08)],[.1,.16,.18],o)});let E=r.body[1][1],D=d(l);if(n.box([l+.02,.44,0],[.12,.17,2*(i-D)-.06],r.bed?c:o),n.box([u-.02,.5,0],[.12,.17,2*(i-D)-.06],r.bed?c:o),n.box([l+.01,E-.1,0],[.05,.15,i*.95],o),n.box([u-.085,.5,0],[.02,.12,.32],q(0xd8d8d0,0,0)),a6(e=>{n.box([l+.015,E-.1,e*(i-D-.27)],[.06,.16,.3],q(0xfff3d6,.5,0,1)),n.box([u+.02,r.belt-.2,e*(i-D-.2)],[.12,.2,.2],q(0xd02418,.2,0,2))}),r.hay)for(let[e,t]of[[-1.25,.98],[-2.25,.98],[-1.75,1.45]])for(let r of[-.42,.42])n.box([e,t,r],[.95,.46,.8],q(0xb08a3c,0,.22));return n}(t.kind,c6[Math.floor(o1(t.id,3,17)*c6.length)]).mesh(e.paint),e.body.castShadow=e.body.receiveShadow=!0,e.group.add(e.body);let r=function(e,t,n,r){let i=e*.79,a=s6(e,t,.79,32),o=q(657932,0,.02),s=(e,t)=>o6([0,0,t],[1,0,0],[0,1,0],32,e);a.skin([s(i,.11),s(i*.86,.11*.98),s(i*.84,.0385)],n,!0);for(let e=0;e<5;e++){let t=e/5*Math.PI*2+Math.PI/2,r=[Math.cos(t),Math.sin(t),0],s=[-r[1],r[0],0],c=(e,t,n)=>[r[0]*e+s[0]*t,r[1]*e+s[1]*t,n],l=i*.24,u=i*.19,d=i*.12,f=i*.93;for(let e of[1,-1])a.quad(c(d,0,.0924),c(f,0,.11),c(f,e*u,.0946),c(d,e*l,.0726),n),a.quad(c(d,e*l,.0726),c(f,e*u,.0946),c(f,e*u,.11*.4),c(d,e*l,.11*.4),o)}let c=(e,t)=>o6([0,0,t],[1,0,0],[0,1,0],6,e);return a.skin([c(i*.2,.066),c(i*.13,.1012)],r,!0),a.fan(c(i*.13,.1012),r),a}(n.r,.22,q(0x9a9b9d,.3,.1),q(4474186,.2)).mesh(e.paint).geometry;e.wheels=[0,1,2,3].map(i=>{let a=new ci,o=new dc(r,e.paint),s=i%2?1:-1;return a.position.set(n.axles[i>>1],n.r,s*(o2[t.kind].width/2-.1)),a.scale.z=s,o.castShadow=!1,a.add(o),e.group.add(a),a})}update(e,t,n,r,i,a,o){let s=K(.1,.4,a);for(let t of this.slots)if(!e.list.some(e=>e.id===t.id)){t.id=0,t.group.visible=t.pool.visible=!1;for(let e of t.glare)e.visible=!1}for(let a of e.list){let e=this.slots.find(e=>e.id===a.id);if(!e){if(!(e=this.slots.find(e=>!e.id)))continue;this.build(e,a)}let c=p2(a,t),l=Math.cos(c.yaw),u=Math.sin(c.yaw),d={s:a.s,n:a.n},f=Math.hypot(c.x-r.x-i.x,c.z-r.z-i.z),p=(e,t)=>(d.s=a.s,n.level(e,t,d)),m=o2[a.kind].width/2,h=p(c.x+l*1.4,c.z+u*1.4),g=p(c.x-l*1.4,c.z-u*1.4),_=p(c.x-u*m,c.z+l*m),v=p(c.x+u*m,c.z-l*m),y=new V((g-h)/2.8,1,(v-_)/(2*m)).normalize(),b=new V(1,0,0),x=new V().crossVectors(b,y).normalize();b.crossVectors(y,x);let S=new ar().makeRotationY(-c.yaw).multiply(new ar().makeBasis(b,y,x));e.group.visible=!0,e.group.quaternion.setFromRotationMatrix(S),e.group.position.set(c.x-r.x,(h+g)/2,c.z-r.z);for(let t of e.wheels)t.children[0].rotation.z=-(a.roll/e.r)%(Math.PI*2);let C=a.hit&&Math.floor(o/420)%2==0;e.lamps.value.set(.3+2.4*s,a.hit?C?2.6:.2:a.braking?2.6:.12+.7*s,0);let w=l6[a.kind],T=Math.exp(-f*(v3.uFog.value.x+.35*v3.uFog.value.y))*(1-K(700,930,f));if(e.glare.forEach((t,n)=>{let r=w.body[1][1]-.1,a=(n?1:-1)*(m-.33);t.position.set(w.body[0][0]+.12,r,a).applyQuaternion(e.group.quaternion).add(e.group.position);let o=i.x-t.position.x,c=i.z-t.position.z,d=Math.max(0,(o*l+c*u)/(Math.hypot(o,c)||1));t.visible=s>.01&&d>.05,t.scale.setScalar(W(.55+f*.03,.55,12)),t.material.opacity=s*T*d**3*K(1.5,9,f)}),e.pool.visible=s>.01&&f<420&&!a.hit,e.pool.visible){let t=e.pool.geometry.getAttribute(`position`);for(let e=0;e<d6;e++)for(let n=0;n<3;n++){let i=f6+31.4*e/6,a=(n-1)*(1.2+i*.13),o=c.x+l*i-u*a,s=c.z+u*i+l*a;t.setXYZ(e*3+n,o-r.x,p(o,s)+.05+f*4e-4,s-r.z)}t.needsUpdate=!0,e.pool.material.opacity=.32*s*T}}}},m6=(e,t,n,r)=>[e/1024,t/1024,(e+n)/1024,(t+r)/1024],h6={badge:m6(0,6,512,242),name:m6(512,0,512,128),model:m6(512,128,512,128),dials:m6(0,256,1024,512),screen:m6(0,768,512,256),plate:m6(512,768,512,128),clock:m6(512,896,128,128),keys:m6(640,896,384,128)},g6=`"Eurostile", "Bahnschrift", "Arial Narrow", Arial, sans-serif`,J=(e,t,n)=>{e.fillStyle=n,e.beginPath();for(let n=0;n<t.length;n+=2)e.lineTo(t[n],t[n+1]);e.closePath(),e.fill()},_6=(e,t)=>{t(e),e.save(),e.scale(-1,1),t(e),e.restore()};function v6(e,t,n,r,i){if(e.save(),e.translate(n,r),e.scale(i,i),t===`kessel`||t===`g386`)J(e,[-62,-78,62,-78,62,20,0,84,-62,20],`#c9973a`),J(e,[-51,-67,51,-67,51,15,0,68,-51,15],`#121214`),J(e,[-32,-48,-12,-48,-12,40,-32,22],`#d8a545`),J(e,[-12,-12,18,-48,42,-48,2,-2],`#d8a545`),J(e,[-10,-8,6,-14,40,24,22,40],`#d8a545`);else if(t===`finlay`)_6(e,e=>{J(e,[10,-18,70,-52,225,-88,190,-52,60,6,18,22],`#e9ebee`),J(e,[22,12,70,-2,178,-46,140,-8,40,36],`#b9bcc2`),J(e,[18,34,50,26,120,-4,88,30,26,60],`#8f9299`)}),J(e,[-20,-24,0,-66,22,-24,24,40,0,92,-24,40],`#d6d8dc`),J(e,[0,-66,22,-24,24,40,0,92],`#a6a9af`),J(e,[-14,-52,4,-76,24,-60,34,-44,12,-46],`#f4f5f7`);else if(t===`valenti`)J(e,[-150,-82,-74,-70,0,34,0,92,-22,84],`#e9ebee`),J(e,[150,-82,74,-70,0,34,0,92,22,84],`#a9acb3`),J(e,[-150,-82,-74,-70,0,34,-10,40],`#ffffff`),J(e,[150,-82,74,-70,0,34,10,40],`#c9ccd2`);else if(t===`aiko`){let t=`#c3c6cc`;for(let n=0;n<9;n++){let r=Math.PI*(1.04+n*.115),i=.022,a=(e,t)=>[e*Math.cos(t),44+e*Math.sin(t)];J(e,[...a(62,r-i),...a(112,r-i*1.35),...a(112,r+i*1.35),...a(62,r+i)],t)}e.fillStyle=`#7d0d13`,e.beginPath(),e.arc(0,44,44,Math.PI,0),e.closePath(),e.fill(),e.strokeStyle=t,e.lineWidth=6,e.beginPath(),e.arc(0,44,44,Math.PI,0),e.stroke(),e.fillStyle=t,e.fillRect(-112,46,224,8)}else if(t===`dkr5`)for(let[t,n,r]of[[-62,`#f2f3f5`,`#b4b7bd`],[2,`#d9dbdf`,`#96999f`]])J(e,[-112,t,-66,t,0,t+46,0,t+84],n),J(e,[112,t,66,t,0,t+46,0,t+84],r);else if(t===`xf4`)J(e,[-150,62,-72,-22,-48,4,0,-72,48,4,72,-22,150,62,104,62,70,24,46,52,0,-14,-46,52,-70,24,-104,62],`#e9ebee`),J(e,[0,-72,48,4,72,-22,150,62,104,62,70,24,46,52,0,-14],`#a9acb3`);else if(t===`cavali`){J(e,[-84,-88,84,-88,78,4,0,96,-78,4],`#d9dbe0`),J(e,[-71,-76,71,-76,66,-1,0,78,-66,-1],`#101113`);for(let[t,n]of[[-44,34],[-8,58],[28,34]])J(e,[t+14,-58,t+32,-58,t+6,-58+n*1.5,t-12,-58+n*1.5],`#b2ea12`)}else if(t===`ardwick`)J(e,[104,-66,-104,8,-22,8],`#f1f3f5`),J(e,[104,-66,-22,8,-12,70],`#a9acb3`),J(e,[104,-66,-22,8,-20,24],`#d3d6da`);else if(t===`sidewinder`)_6(e,e=>{J(e,[0,-30,104,-84,122,-62,84,-34,0,6],`#e9ebee`),J(e,[20,8,82,-22,80,14,58,52,34,94,32,44],`#d3d6db`),J(e,[58,-10,82,-22,80,14,58,52,34,94,50,34],`#a4a7ae`)});else if(t===`stallion`)J(e,[-128,6,-112,-22,-74,-36,-30,-40,14,-66,52,-62,78,-44,104,-40,124,-20,132,4,118,22,98,20,82,34,62,30,48,40,74,62,60,68,22,40,-8,34,-36,32,-62,40,-92,62,-108,60,-86,34,-92,14,-116,24,-140,40],`#eceef1`),J(e,[92,-40,100,-58,108,-40],`#eceef1`),J(e,[98,-8,108,-10,106,-2],`#141417`);else if(t===`meridian`){let t=Math.PI/180,n=(n,r,i,a,o,s,c,l,u,d)=>{let f=[],p=(e,d)=>{let p=e/40,m=(s+(c-s)*p)*t,h=(l+(u-l)*Math.sin(Math.PI*p))*d;f.push(n*(r+(a-h)*Math.sin(m)),i-(o-h*.85)*Math.cos(m))};for(let e=0;e<=40;e++)p(e,0);for(let e=40;e>=0;e--)p(e,1);e.beginPath();for(let t=0;t<f.length;t+=2)e.lineTo(f[t],f[t+1]);e.closePath(),e.lineJoin=`round`,e.lineWidth=5,e.strokeStyle=`#26282d`,e.stroke(),e.fillStyle=d,e.fill()};n(1,0,14,164,78,108,252,6,27,`#d3d6db`),n(-1,66,30,97,112,-106,100,13,32,`#f3f5f7`),n(1,66,30,97,112,-106,100,13,32,`#bfc3ca`)}else t===`halden`?(_6(e,e=>{J(e,[78,-52,240,-78,206,-50,74,-26],`#eceef1`),J(e,[72,-14,196,-38,164,-12,68,10],`#cfd2d7`),J(e,[66,20,150,2,122,26,62,42],`#a9acb3`)}),J(e,[-54,-70,-22,-70,-30,74,-62,74],`#f3f4f6`),J(e,[28,-70,60,-70,52,74,20,74],`#d5d8dc`),J(e,[-28,-14,28,-14,26,16,-30,16],`#e4e6ea`)):(e.strokeStyle=`#d5d8dc`,e.lineWidth=9,e.beginPath(),e.arc(0,0,78,0,Math.PI*2),e.stroke(),e.fillStyle=`#eceef1`,e.textAlign=`center`,e.textBaseline=`middle`,e.font=`800 104px ${g6}`,e.fillText(_1[t].badge.name[0],0,6));e.restore()}var y6=-128,b6=e=>(y6+256*e-90)*Math.PI/180,x6={finlay:`#c4c7cc`,aiko:`#c4c7cc`,dkr5:`#c4c7cc`,stallion:`#8d9096`,xf4:`#f07a1c`,cavali:`#6d7077`,ardwick:`#6d7077`,sidewinder:`#55575e`,g386:`#5b5d64`};function S6(e,t,n){let{x:r,y:i,r:a}=t,o=(t,n,o,s,c)=>{e.strokeStyle=c,e.lineWidth=s,e.beginPath(),e.moveTo(r+a*n*Math.cos(b6(t)),i+a*n*Math.sin(b6(t))),e.lineTo(r+a*o*Math.cos(b6(t)),i+a*o*Math.sin(b6(t))),e.stroke()},[s,c,l,u,d,f]=t.white?[`#eceded`,`#2a2a2e`,`#3a3a40`,`#17171a`,`#141416`,`#2a2a2e`]:[`#0b0b0d`,`#e8e8ea`,`#c9c9cd`,`#f4f4f6`,`#f2f2f4`,`#a4a4ab`];e.fillStyle=s,e.beginPath(),e.arc(r,i,a,0,7),e.fill(),e.strokeStyle=n,e.lineWidth=a*.05,e.beginPath(),e.arc(r,i,a*.97,0,7),e.stroke(),e.lineWidth=a*.03,e.strokeStyle=c,e.beginPath(),e.arc(r,i,a*.86,b6(0),b6(1)),e.stroke(),t.red!==void 0&&(e.strokeStyle=`#e1231f`,e.lineWidth=a*.12,e.beginPath(),e.arc(r,i,a*.82,b6(t.red/t.max),b6(1)),e.stroke());for(let e=0;e<=t.max+1e-6;e+=t.minor)o(e/t.max,.78,.87,a*.018,l);e.fillStyle=d,e.textAlign=`center`,e.textBaseline=`middle`,e.font=`600 ${a*.2}px ${g6}`;for(let n=0;n<=t.max+1e-6;n+=t.step){let s=n/t.max;o(s,.7,.87,a*.035,u),t.numbers!==!1&&e.fillText(String(n/(t.scale??1)),r+a*.55*Math.cos(b6(s)),i+a*.55*Math.sin(b6(s)))}e.font=`500 ${a*.13}px ${g6}`,e.fillStyle=f,e.fillText(t.label,r,i+a*.42)}var C6={kessel:{speed:{x:175,y:285,r:145,max:220,step:40,minor:20,label:`mph`},tach:{x:512,y:250,r:215,max:9e3,step:1e3,minor:500,red:8e3,scale:1e3,label:`rpm x1000`},oil:{x:849,y:285,r:145,max:100,step:25,minor:12.5,label:`oil psi`}},finlay:{speed:{x:235,y:250,r:220,max:200,step:20,minor:10,label:`mph`},tach:{x:789,y:250,r:220,max:8e3,step:1e3,minor:500,red:7e3,scale:1e3,label:`rpm x1000`}},aiko:{tach:{x:175,y:285,r:145,max:8e3,step:2e3,minor:1e3,red:7500,scale:1e3,label:`rpm x1000`},speed:{x:512,y:250,r:215,max:160,step:20,minor:10,label:`mph`},temp:{x:849,y:285,r:145,max:260,step:65,minor:32.5,red:230,label:`water F`}},dkr5:{tach:{x:235,y:250,r:220,max:8e3,step:1e3,minor:500,red:6800,scale:1e3,label:`rpm x1000`},speed:{x:789,y:250,r:220,max:200,step:20,minor:10,label:`mph`}},xf4:{tach:{x:235,y:250,r:220,max:9e3,step:1e3,minor:500,red:8400,scale:1e3,label:`rpm x1000`},speed:{x:789,y:250,r:220,max:200,step:20,minor:10,label:`mph`}},cavali:{oil:{x:152,y:300,r:122,max:100,step:25,minor:12.5,label:`oil psi`},tach:{x:512,y:250,r:232,max:1e4,step:1e3,minor:500,red:8200,scale:1e3,label:`rpm x1000`},temp:{x:872,y:300,r:122,max:260,step:65,minor:32.5,red:230,label:`water F`}},ardwick:{tach:{x:512,y:250,r:236,max:9e3,step:1e3,minor:250,red:8500,scale:1e3,label:``}},g386:{temp:{x:62,y:338,r:60,max:260,step:130,minor:32.5,red:230,label:`water F`},speed:{x:222,y:278,r:132,max:220,step:40,minor:20,label:`mph`},tach:{x:512,y:246,r:190,max:8e3,step:1e3,minor:500,red:7e3,scale:1e3,label:``},boost:{x:802,y:278,r:132,max:20,step:5,minor:2.5,label:`boost psi`},oil:{x:962,y:338,r:60,max:100,step:50,minor:12.5,label:`oil psi`}},sidewinder:{tach:{x:512,y:250,r:240,max:8e3,step:1e3,minor:250,red:6400,scale:1e3,label:`x1000`,white:!0}},stallion:{tach:{x:235,y:250,r:220,max:9e3,step:1e3,minor:500,red:8250,scale:1e3,label:`rpm x1000`},speed:{x:789,y:250,r:220,max:200,step:20,minor:10,label:`mph`}},valenti:{tach:{x:235,y:250,r:220,max:8e3,step:1e3,minor:500,red:7200,scale:1e3,label:`rpm x1000`},speed:{x:789,y:250,r:220,max:200,step:20,minor:10,label:`mph`}}};function w6(e){if(C6[e]||e===`halden`||e===`meridian`)return C6[e];let{redline:t,card:n}=y1[e],r={y:250,r:220};return{tach:{...r,x:235,max:Math.ceil(t/1e3+.4)*1e3,step:1e3,minor:500,red:t,scale:1e3,label:`rpm x1000`},speed:{...r,x:789,max:Math.ceil(n.top/20+.5)*20,step:20,minor:10,label:`mph`}}}var T6=new Map;async function E6(e=Object.keys(g1)){let t=new wu,n=async(e,n)=>{let r=await t.loadAsync(e);return r.flipY=!1,r.colorSpace=n,r.anisotropy=8,r};await Promise.all(e.filter(e=>!T6.has(e)).map(async e=>{let[t,r,i]=await Promise.all([fetch(`./cars/${e}.bin`).then(t=>{if(!t.ok)throw Error(`No model for ${e}`);return t.arrayBuffer()}),n(`./cars/${e}.webp`,ft),n(`./cars/${e}-mask.png`,``)]),a=new DataView(t).getUint32(0,!0);T6.set(e,{meta:JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,a))),data:new Float32Array(t,4+a),map:r,mask:i})}))}function eb(e){let t=T6.get(e);t&&(t.map.dispose(),t.mask.dispose(),T6.delete(e))}var tb=.36,nb=q(723725,0,.03),rb=q(6512735,.03,.16),ib=q(4802116,.02,.16),Y=q(0xb4b7bd,.35,.1),ab=q(8356234,.1,.12),ob=q(0xb98a52,.05,.12),sb=q(0xa8e010,.06,.08),cb=q(0xb07a42,.12,.08),lb=q(0xeaa616,.06,.06),ub=lb,db=e=>({...q(e,0,0),vary:0}),fb=(e,t)=>Array.from({length:e},(n,r)=>{let i=(r+.5)/e*Math.PI*2;return[t*Math.sin(i),t*Math.cos(i)]}),pb={kessel:{base:rb,mid:ib,low:ib,door:q(0xb3151c,.05,.14),seat:q(5328461,.02,.18),insert:q(0xc2181f,.04,.12),metal:ab,spoke:ab,belt:-.245,open:!1,vent:4,ventRing:ib,rim:fb(14,.191),bottom:[0]},finlay:{base:q(4867909,.03,.16),mid:q(3815221,.02,.16),low:q(0xb4551a,.05,.14),door:q(0xb4551a,.05,.14),seat:q(0xc05e1e,.05,.16),insert:q(3487291,.02,.1),metal:Y,spoke:Y,belt:-.235,open:!0,vent:4,ventRing:Y,rim:fb(12,.192),bottom:[0]},halden:{base:rb,mid:ib,low:ib,door:rb,seat:q(5525840,.02,.18),insert:q(3882050,.02,.12),piping:q(9430548,.1,.05),metal:Y,spoke:Y,belt:-.215,open:!1,vent:8,ventRing:Y,rim:fb(12,.193),bottom:[0]},meridian:{base:rb,mid:ib,low:ib,door:rb,seat:q(5525840,.02,.18),insert:q(0xdcd208,.05,.1),metal:ab,spoke:q(7632510,.08,.12),belt:-.25,open:!1,vent:4,ventRing:ib,rim:[[.09,.168],[.155,.14],[.186,.06],[.186,-.05],[.16,-.12],[.1,-.16],[-.1,-.16],[-.16,-.12],[-.186,-.05],[-.186,.06],[-.155,.14],[-.09,.168]],bottom:[-.055,.055]},valenti:{base:q(5920863,.03,.16),mid:q(4144451,.02,.16),low:q(4144451,.02,.16),door:q(821827,.05,.16),seat:q(4868174,.02,.18),insert:q(1221198,.04,.16),metal:Y,spoke:q(0x9da0a8,.3,.12),belt:-.245,open:!1,vent:4,ventRing:q(9277336,.25,.1),rim:fb(14,.193),bottom:[],thread:db(3534945)},aiko:{base:q(4867909,.03,.14),mid:q(3815221,.02,.14),low:ob,door:ob,seat:ob,insert:q(3487291,.02,.1),metal:Y,spoke:Y,belt:-.25,open:!0,vent:14,ventRing:Y,rim:fb(16,.188),bottom:[],wheel:{grip:q(2566187,.06,.12),hub:.052}},dkr5:{base:rb,mid:ib,low:ib,door:q(1525956,.05,.14),seat:q(4868687,.02,.16),insert:q(1855698,.04,.12),metal:Y,spoke:Y,belt:-.2,open:!1,vent:14,ventRing:Y,rim:fb(16,.191),bottom:[],thread:db(3107839),wheel:{grip:q(2829360,.05,.14),hub:.06}},xf4:{base:q(4671050,.03,.14),mid:q(3618362,.03,.14),low:q(2894639,.06,.14),door:q(0xa8101a,.05,.14),seat:q(0xa8101a,.05,.14),insert:q(8129299,.04,.12),metal:Y,spoke:Y,belt:-.265,open:!0,vent:8,ventRing:Y,rim:fb(16,.192),bottom:[],thread:db(0xff4a3a),wheel:{grip:q(2829103,.05,.14),hub:.056,paddles:Y}},cavali:{base:rb,mid:ib,low:ib,door:q(4013118,.03,.14),seat:q(3355190,.02,.16),insert:sb,metal:Y,spoke:q(3816256,.12,.12),belt:-.205,open:!1,vent:8,ventRing:Y,rim:[[.07,.17],[.135,.158],[.176,.11],[.186,.03],[.18,-.06],[.15,-.13],[.09,-.156],[-.09,-.156],[-.15,-.13],[-.18,-.06],[-.186,.03],[-.176,.11],[-.135,.158],[-.07,.17]],bottom:[],thread:db(0xb4f020),wheel:{grip:q(3881533,.02,.18),hub:.05,mark:sb,paddles:Y}},g386:{base:rb,mid:ib,low:ib,door:q(4144705,.03,.14),seat:q(3618362,.02,.16),insert:q(0xa87440,.04,.14),metal:Y,spoke:Y,belt:-.245,open:!1,vent:4,ventRing:ib,rim:fb(14,.191),bottom:[],thread:db(0xe0923c),wheel:{grip:q(3355190,.03,.16),hub:.062,paddles:Y}},ardwick:{base:q(5065808,.03,.15),mid:q(3815741,.02,.15),low:q(2500138,.12,.1),door:q(4144705,.03,.14),seat:q(3618362,.02,.16),insert:q(2828846,.02,.14),metal:Y,spoke:Y,belt:-.215,open:!0,vent:14,ventRing:Y,rim:fb(16,.191),bottom:[],thread:db(0xf2ae1c),sill:[-.056,-.048,-.018,.008,.016,.01],wheel:{grip:q(3420726,.02,.18),hub:.068,mark:lb,paddles:Y}},sidewinder:{base:q(4013120,.02,.15),mid:q(3092018,.02,.15),low:q(2500138,.04,.14),door:q(3355190,.02,.18),seat:q(2894639,.02,.18),insert:q(2302759,.02,.14),metal:Y,spoke:q(0xa6a9b0,.3,.1),belt:-.255,sill:[0,.005,.015,.02,.02,.01],open:!1,vent:4,ventRing:q(2828846,.05,.1),rim:fb(18,.192),bottom:[],thread:db(0xf0222a),wheel:{grip:q(3026225,.01,.2),hub:.062,mark:q(0xe3141b,.05,.03)}},stallion:{base:rb,mid:ib,low:ib,door:q(4144705,.03,.14),seat:q(3618362,.02,.16),insert:q(2697517,.02,.12),metal:ab,spoke:q(9277592,.25,.1),belt:-.205,open:!1,vent:8,ventRing:Y,rim:fb(16,.192),bottom:[],thread:db(0xf0222a),wheel:{grip:q(3881533,.02,.18),hub:.054,mark:q(0xe3141b,.05,.03)}}},mb={kessel:{header:[[.29,.142,0],[.25,.095,.5]],back:[[-.45,.142,0],[-.45,.09,.49]],foot:[.85,-.252,.69],edge:q(0xb00a12,.3,.16)},finlay:{header:[[.32,.132,0],[.28,.095,.56]],back:[[.32,.132,0],[.28,.095,.56]],foot:[.85,-.225,.72],edge:q(0x9a9da4,.7,.12)},halden:{header:[[.31,.155,0],[.27,.105,.54]],back:[[-.33,.15,0],[-.36,.1,.53]],foot:[.86,-.205,.72],edge:q(1776671,.12,.14)},meridian:{header:[[.3,.125,0],[.25,.07,.48]],back:[[-.47,.13,0],[-.47,.075,.47]],foot:[.88,-.265,.7],edge:q(0xc9b800,.24,.16)},valenti:{header:[[.29,.142,0],[.25,.1,.52]],back:[[-.88,.14,0],[-.88,.095,.5]],foot:[.85,-.25,.69],edge:q(682806,.3,.16),tail:1.08},aiko:{header:[[.33,.145,0],[.31,.108,.5]],back:[[.33,.145,0],[.31,.108,.5]],foot:[.78,-.24,.69],edge:q(2303015,.15,.12),dash:[.7,.95]},dkr5:{header:[[.27,.134,0],[.24,.09,.49]],back:[[-.5,.15,0],[-.5,.1,.5]],foot:[.86,-.235,.7],edge:q(670900,.3,.14),dash:[.72,1],mirror:[.31,.048]},xf4:{header:[[.31,.15,0],[.29,.122,.59]],back:[[.31,.15,0],[.29,.122,.59]],foot:[.8,-.265,.72],edge:q(0xc9cad0,.3,.08),dash:[.735,1.02],tail:1.02},cavali:{header:[[.29,.125,0],[.25,.082,.49]],back:[[-.45,.13,0],[-.45,.09,.5]],foot:[1.02,-.215,.73],edge:q(8828426,.25,.14),mirror:[.36,.05]},g386:{header:[[.3,.142,0],[.26,.095,.5]],back:[[-.45,.142,0],[-.45,.09,.49]],foot:[.86,-.25,.69],edge:q(4854876,.3,.16)},ardwick:{header:[[.37,.142,0],[.35,.11,.49]],back:[[.37,.142,0],[.35,.11,.49]],foot:[.95,-.235,.655],edge:q(1776671,.12,.12),mirror:[.44,.06]},sidewinder:{header:[[.31,.142,0],[.27,.102,.44]],back:[[-.42,.142,0],[-.42,.09,.42]],foot:[.8,-.255,.56],edge:q(0xd9dade,.3,.08),dash:[.75,.97],mirror:[.37,.058]},stallion:{header:[[.3,.14,0],[.27,.105,.51]],back:[[-.52,.15,0],[-.52,.12,.52]],foot:[.86,-.225,.75],edge:q(9408662,.25,.08)}},hb={header:[[.29,.14,0],[.25,.095,.5]],back:[[-.45,.14,0],[-.45,.09,.49]],foot:[.85,-.24,.7],edge:q(1776671,.12,.14)},gb=e=>pb[e]??{base:rb,mid:ib,low:ib,door:q(4144705,.03,.14),seat:q(3618362,.02,.16),insert:q(2697517,.02,.12),metal:ab,spoke:ab,belt:-.235,open:!1,vent:8,ventRing:Y,rim:fb(14,.19),bottom:[0],open:!!g1[e].open},_b=e=>mb[e]??hb,vb={w:.172,top:[.612,-.155],bottom:[.572,-.325]},yb={at:[.43,-.288,-.36],lean:.36},bb=class{target=new nr(1024,256,{type:g,samples:2});camera=new dd(Math.atan(Math.tan(55*Math.PI/180)/4)*360/Math.PI,4,.5,1400);every=2;constructor(){this.target.texture.generateMipmaps=!1}render(e,t){let n=e.shadowMap.needsUpdate;e.shadowMap.needsUpdate=!1,e.setRenderTarget(this.target),e.clear(),e.render(t,this.camera),e.setRenderTarget(null),e.shadowMap.needsUpdate=n}};function xb(e,t,n,r,i=.06){for(let a=0;a<e.pos.length;a+=3){let o=e.pos[a+2],s=Math.abs(o);e.pos[a+1]<t&&s>.5&&(e.pos[a+2]=Math.sign(o)*(.5+(s-.5)*(n-.5)/.29)),e.pos[a]>r&&s>.45&&(e.pos[a+1]-=i)}}function Sb(e,{x:t,y:n,z:r}){let i=(e,t)=>{let n=0;for(;n<t.length-2&&t[n+1]<e;)n++;return[n,Math.min(1,Math.max(0,(e-t[n])/(t[n+1]-t[n])))]};for(let a=0;a<e.pos.length;a+=3){let[o,s]=i(e.pos[a],t),[c,l]=i(e.pos[a+1],n),u=e=>r[e][o]+(r[e][o+1]-r[e][o])*s,d=u(c)+(u(c+1)-u(c))*l-.025;Math.abs(e.pos[a+2])>d&&(e.pos[a+2]=Math.sign(e.pos[a+2])*d)}}var Cb=class{group=new ci;eye;tail;outside=[];inside=[];seen=new er;hide={value:new er};wheels=[];rim=new ci;needles=[];screen=null;glow=[];trash=[];panel=new ci;out;spec;tick=0;oil=40;heat=186;constructor(e,t){this.spec=e;let{id:n}=e,r=function(e,t,n,r){let{meta:i,data:a,map:o,mask:s}=T6.get(e),c=g1[e],l=new i6,u=new i6,d=new i6,f=q(526346,0,.03),p=(e,t,n=(e,t,n)=>[e,t])=>{let[r,o]=i.parts[e],s=new ho,c=new Float32Array(o*3),l=new Float32Array(o*3),u=new Float32Array(o*2),d=new Float32Array(o*2);for(let e=0;e<o;e++){let i=(r+e)*8;c.set(a.subarray(i,i+3),e*3),l.set(a.subarray(i+3,i+6),e*3),u.set(n(a[i+6],a[i+7],a[i+2]),e*2),d[e*2+1]=t}for(let[e,t,n]of[[`position`,c,3],[`normal`,l,3],[`uv`,u,2],[`aFx`,d,2],[`color`,new Float32Array(o*3).fill(1),3]])s.setAttribute(e,new wa(t,n));return s},m=e=>{let t=p(`rim-${e}`,.25),{at:n,uv:r}=i.lips[e],a=[],o=[],s=[],c=n.slice(1).map((e,t)=>{let r=n[t],i=e[0]-r[0],a=e[1]-r[1],o=Math.hypot(i,a)||1;return[-a/o,i/o]});for(let e=0;e<c.length;e++){let t=c[e],i=e=>{if(!e||e[0]*t[0]+e[1]*t[1]<.8)return t;let n=e[0]+t[0],r=e[1]+t[1],i=Math.hypot(n,r);return[n/i,r/i]},l=[i(c[e-1]),i(c[e+1])];for(let t=0;t<72;t++)for(let[i,c]of[[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]]){let u=(t+c)/72*Math.PI*2,[d,f]=n[e+i],[p,m]=l[i];a.push(d*Math.cos(u),d*Math.sin(u),f),o.push(p*Math.cos(u),p*Math.sin(u),m),s.push(...r[e])}}let l=a.length/3,u={position:a,normal:o,uv:s,aFx:Array.from({length:l*2},(e,t)=>t%2*.25),color:Array(l*3).fill(1)};for(let[e,n]of Object.entries(u)){let r=t.getAttribute(e),i=new Float32Array(r.array.length+n.length);i.set(r.array),i.set(n,r.array.length),t.setAttribute(e,new wa(i,r.itemSize))}return t};for(let e of i.art){let[t,n,r,i]=h6[e.region],a=e.nz+1,o={c:[1,1,1],vary:0},s=(a,o)=>{let s=a/e.nz;return[t+(r-t)*(e.end>0?1-s:s),i+(n-i)*o/e.ny]};for(let t=0;t<e.ny;t++)for(let n=0;n<e.nz;n++){let r=[[n,t],[n+1,t],[n+1,t+1],[n,t+1]],i=r.map(([t,n])=>e.at[n*a+t]),c=r.map(([e,t])=>s(e,t));i.some(e=>e.some(e=>e===null))||(d.tri(i[0],i[1],i[2],o,[c[0],c[1],c[2]]),d.tri(i[0],i[2],i[3],o,[c[0],c[2],c[3]]))}}return a6(e=>{let a=t=>[t[0],t[1],t[2]*e];if(l.skin([i.screen.map(e=>a([e[0],e[1]-.006,e[2]])),i.screen.map(e=>a([Math.min(t[0],e[0]),Math.min(t[1],e[1]-.006),e[2]]))],f),n.forEach((t,n)=>{let[a,o]=i.arch,s=(i,s)=>Array.from({length:13},(c,l)=>{let u=(-12+17*l)*Math.PI/180;return[t+a*i*Math.cos(u),r[n]+o*i*Math.sin(u),s*e]});l.skin([s(1.02,.84),s(1.02,.56)],f),l.fan(s(1.02,.56),f)}),c.open){let[e,t]=i.rows;for(let n=0;n<2;n++)u.quad(a(e[n]),a(e[n+1]),a(t[n+1]),a(t[n]),q(1317926,.9,.04))}}),{fit:c,map:o,mask:s,dark:l,glass:u,art:d,tail:i.box[0][0],shell:p(`body`,c.gloss),rims:[`front-left`,`front-right`,`rear-left`,`rear-right`].map(m),mirrors:p(`mirrors`,0,(e,t,n)=>[(n>0?.44:.86)-.3*e,.15+.64*t]),corner:i.screen[3],cowl:i.screen[0][0],room:i.room}}(n,(e=>[v1[e].x+(_b(e).dash?.[1]??1.08),v1[e].y+gb(e).belt-.045])(n),[e.wheelbase*e.rear,e.wheelbase*(e.rear-1)],e.radius),{lift:i}=r.fit,a=function(e){let t=gb(e),n=v1[e],r=new i6,i=new i6,a=new i6,o=new i6,s=new i6,c=new i6,l=_b(e),u=(e,t,r)=>[n.x+e,n.y+t,r],d=.735,f=.17-n.y,p=t.belt,m=(e,n,i=[0,0,0])=>{let a=Math.hypot(n[0]-e[0],n[1]-e[1],n[2]-e[2]),o=Math.max(1,Math.round(a/.024)),s=t=>[e[0]+(n[0]-e[0])*t+i[0],e[1]+(n[1]-e[1])*t+i[1],e[2]+(n[2]-e[2])*t+i[2]];for(let e=0;e<o;e++)r.beam(s((e+.15)/o),s((e+.8)/o),.004,.004,t.thread)},h=[-.735,-.6,-.5,-.22,-.13,.13,.3,.52,.64,d],g=[-.1,-.03,0,0,.015,.015,.03,.025,0,-.08],_=[-.03,-.005,.004,.004,.01,.01,0,-.002,-.008,-.03],v=Math.min(-.175,p+.05);r.skin(h.map((e,t)=>{let n=g[t],r=_[t];return[u(l.dash?.[1]??1.08,p-.045,e),u((l.dash?.[0]??.8)+n,v-.012+r,e),u(.675+n,v-.02+r,e),u(.655+n,v-.045+r,e),u(.7+n,-.36,e),u(.69+n,-.385,e),u(.77+n,-.52,e),u(.98,-.64,e),u(1,f,e)]}),(e,n)=>[t.base,t.base,t.mid,t.base,nb,t.low,t.mid,nb][n]);let y=[[-.215,-.33],[-.212,-.18],[-.14,-.118],[.14,-.118],[.212,-.18],[.215,-.33]],b=(e,t,n)=>y.map(([r,i])=>u(Math.min(e,l.dash?.[0]??.8)+(i<-.3?.05:0),-.25+(i+.25)*t-n,r*t-tb));r.skin([b(.535,.93,0),b(.53,1,0),b(.6,1.05,.002),b(.8,1,.03)],t.base),r.skin([b(.535,.93,0),b(.64,.9,0)],nb),r.quad(u(.64,-.15,-.54),u(.64,-.15,-.18),u(.6,-.36,-.15),u(.6,-.36,-.57),nb);let{w:x,top:S,bottom:C}=vb;e!==`halden`&&e!==`meridian`&&a.picture(u(S[0],S[1],-.36-x),u(S[0],S[1],-.36+x),u(C[0],C[1],-.36+x),u(C[0],C[1],-.36-x),h6.dials);let w=(e,n,i,a,o)=>{let s=t.vent,c=s>4?o6(u(e,n,i),[.12,.993,0],[0,0,1],s,o,.5):[[-a,o],[a,o],[a*.96,-o],[-a*.96,-o]].map(([t,r])=>u(e+r*.12,n+r,i+t));r.hoop(c,[1,0,0],s>4?.014:.01,.03,t.ventRing),r.fan(c.map(e=>[e[0]+.012,e[1],e[2]]),nb);for(let c of[-.5,0,.5]){let l=s>4?o*Math.sqrt(1-c*c)*.92:a*.95;r.box(u(e+.004+c*o*.12,n+c*o,i),[.02,.005,l*2],t.base,.5)}},T=v-.105;if(e===`aiko`)w(.62,T+.004,-.645,0,.044),w(.655,T+.004,-.055,0,.036),w(.655,T+.004,.055,0,.036),w(.665,T+.004,.6,0,.042);else if(e===`dkr5`){t.vent=8,w(.62,T,-.645,0,.046),t.vent=14;for(let e of[-.085,0,.085])w(.655,T+.028,e,0,.033);w(.665,T,.62,0,.042)}else if(e===`cavali`||e===`xf4`){w(.62,T,-.645,0,.046);for(let e of[-.175,.175])w(.645,T-.008,e,0,.036);w(.665,T,.62,0,.042)}else if(e===`g386`){w(.61,T,-.655,.055,.036);for(let e of[-.064,.064])w(.648,T+.026,e,.055,.017);w(.655,T,.63,.05,.026)}else if(e===`ardwick`){let e=(e,t,n,i)=>{let a=(r,i,a=16)=>o6(u(e+i,t,n),[.12,.993,0],[0,0,1],a,r,.5);r.hoop(a(i,0),[1,0,0],.012,.03,Y),r.fan(a(i,.014),nb);for(let a=0;a<8;a++){let o=a/8*Math.PI*2,s=(r,i)=>u(e+i+r*Math.sin(o)*.12,t+r*Math.sin(o),n+r*Math.cos(o));r.beam(s(i*.2,-.002),s(i*.9,.004),.006,.006,ab)}r.skin([a(i*.24,.006,8),a(i*.22,-.008,8)],Y,!0),r.fan(a(i*.22,-.008,8),Y)};e(.6,T-.004,-.605,.044),e(.64,T-.002,.59,.042);let n=(e,t,n=0)=>u(.622+(t+.23)*.3+n,t,e),i=-.196,o=[n(-.128,-.182,.004),n(.128,-.182,.004),n(.108,-.361,.004),n(-.108,-.361,.004)];r.hoop(o,[1,0,0],.012,.06,t.mid),r.fan(o,t.mid);let s=[n(-.058,-.345,-.003),n(-.062,i,-.003),n(.062,i,-.003),n(.058,-.345,-.003)];r.hoop(s.map(e=>[e[0]+.002,e[1],e[2]]),[1,0,0],.006,.008,nb),a.picture(...s,h6.screen),a6(e=>{let a=[n(.076*e,i,0),n(.116*e,i,0),n(.103*e,-.31499999999999995,0),n(.072*e,-.33299999999999996,0)];r.hoop(a,[1,0,0],.007,.014,Y),r.fan(a.map(e=>[e[0]+.002,e[1],e[2]]),nb);for(let a=1;a<5;a++){let o=i+a/5*-.12899999999999995,s=a/5;r.beam(n((.078-.004*s)*e,o,-.002),n((.114-.012*s)*e,o,-.002),.004,.008,t.base)}});for(let e=5;e<9;e++){let t=e=>u(.675+g[e],v-.017+_[e],h[e]);m(t(e),t(e+1),[-.002,.002,0])}}else t.vent===8?(w(.63,T,-.655,0,.05),w(.655,T,-.055,0,.042),w(.655,T,.055,0,.042),w(.665,T,.62,0,.042)):e===`valenti`?(w(.61,T,-.655,.058,.036),w(.64,T-.006,-.066,.06,.019),w(.64,T-.006,.066,.06,.019),w(.65,T,.63,.05,.032)):(w(.61,T-.005,-.655,.055,.04),e===`meridian`?w(.665,T,.3,.09,.028):(w(.65,T,-.062,.055,.03),w(.65,T,.062,.055,.03),(e===`kessel`||e===`sidewinder`)&&w(.65,T,.63,.05,.03)));let E=e===`meridian`?[.63,-.355]:[.645,-.335],D=[.5,-.525],O=Math.hypot(E[0]-D[0],E[1]-D[1]),ee=-(E[1]-D[1])/O,k=(E[0]-D[0])/O,A=(e,t,n=0)=>u(E[0]+(D[0]-E[0])*e+ee*n,E[1]+(D[1]-E[1])*e+k*n,t);a6(e=>{r.quad(A(0,.135*e),A(1,.12*e),u(.8,-.56,.12*e),u(.8,-.34,.135*e),t.mid)}),r.quad(A(0,-.135),A(0,.135),A(1,.12),A(1,-.12),t.base);let j=(e,t,n,i,a,o)=>{let s=r=>[A(e-n,t-i,r),A(e-n,t+i,r),A(e+n,t+i,r),A(e+n,t-i,r)];r.skin([s(0),s(a)],o,!0),r.fan(s(a),o)},M=(e,t,n,i,a=.022)=>{let o=A(e,t),s=[ee*-k===0?0:(D[0]-E[0])/O,(D[1]-E[1])/O,0],c=(e,t)=>o6([o[0]+ee*e,o[1]+k*e,o[2]],s,[0,0,1],8,t,.5);r.skin([c(0,n),c(a*.8,n*.95),c(a,n*.8)],i,!0),r.fan(c(a,n*.8),i)},N={...q(0xd5281e,.1,.03,3)};if(e===`kessel`&&(j(.3,0,.2,.115,.006,t.mid),j(.22,0,.07,.05,.009,nb),M(.27,-.088,.017,Y),M(.27,.088,.017,Y),j(.4,-.022,.055,.018,.013,ab),j(.4,.022,.055,.018,.013,ab),j(.75,0,.15,.1,.002,nb)),e===`finlay`){j(.3,0,.18,.115,.006,t.mid),a.picture(A(.16,-.095,.008),A(.16,.095,.008),A(.38,.095,.008),A(.38,-.095,.008),h6.screen);for(let e=-2;e<=2;e++)j(.5,e*.044,.035,.018,.012,t.base);for(let e of[-.072,0,.072])M(.75,e,.024,Y,.028)}if(e===`halden`){j(.25,0,.17,.11,.004,nb);for(let e of[-.06,0,.06])j(.25,e,.11,.017,.012,t.mid),r.beam(A(.3,e,.008),A(.14,e,.036),.022,.012,Y);j(.58,0,.07,.03,.014,N),j(.85,0,.07,.1,.004,t.mid)}if(e===`valenti`){let e=(e,t,n=0)=>u(.625+(t+.23)*.3+n,t,e);r.hoop([e(-.135,-.178),e(.135,-.178),e(.128,-.274),e(-.128,-.274)],[1,0,0],.014,.05,t.mid),r.fan([e(-.135,-.178,.02),e(.135,-.178,.02),e(.128,-.274,.02),e(-.128,-.274,.02)],nb),a.picture(e(-.129,-.184,-.002),e(.129,-.184,-.002),e(.123,-.268,-.002),e(-.123,-.268,-.002),h6.screen),j(.34,0,.2,.108,.004,t.mid);for(let e of[-.066,0,.066])M(.34,e,.024,Y,.022),M(.34,e,.015,q(0xfae4c,.4,.1),.026)}if(e===`aiko`||e===`dkr5`||e===`xf4`||e===`cavali`){let[n,i,o]={aiko:[.1,-.268,-.35],dkr5:[.115,-.262,-.352],xf4:[.125,-.205,-.305],cavali:[.125,-.195,-.29]}[e],s=(e,t,n=0)=>u(.628+(t+.23)*.3+n,t,e),c=e===`aiko`||e===`cavali`?Y:t.mid,l=(e,t)=>[s(-n-e,i+e,t),s(n+e,i+e,t),s(n+e,o-e,t),s(-n-e,o-e,t)];r.hoop(l(.008,0),[1,0,0],.013,.05,c),r.fan(l(.008,.02),nb),a.picture(...l(0,-.003),h6.screen)}if(e===`g386`){let e=(e,t,n=0)=>u(.618+(t+.3)*.3+n,t,e),n=(t,n)=>[e(-.1-t,-.302+t,n),e(.1+t,-.302+t,n),e(.1+t,-.392-t,n),e(-.1-t,-.392-t,n)];r.hoop(n(.008,0),[1,0,0],.014,.05,t.mid),r.fan(n(.008,.02),nb),a.picture(...n(0,-.003),h6.screen);for(let e=-2;e<=2;e++)j(.44,e*.04,.026,.016,.011,e?ab:q(0xd5281e,.1,.03,3));for(let e of[-.078,.078])for(let t of[.6,.76,.92])j(t,e,.045,.021,.01,ab);let i=(e,t,n=0)=>o6(u(.7+t,v+.035+n,0),[.22,.975,0],[0,0,1],12,e);r.skin([i(.04,.09,-.022),i(.046,.05,-.006),i(.046,0),i(.04,-.004)],t.base,!0),r.hoop(i(.04,-.005),[1,0,0],.006,.01,Y),r.box(u(.745,v+0,0),[.1,.04,.085],t.base);let[o,s,c,l]=h6.clock,d=e=>{let t=e/14*Math.PI*2,n=Math.cos(t),r=Math.sin(t);return[u(.694+.00825*r,v+.035+.0365625*r,.0375*n),[(o+c)/2+(c-o)/2*n,(s+l)/2-(l-s)/2*r]]};for(let e=1;e<13;e++){let t=[d(0),d(e),d(e+1)];a.tri(t[0][0],t[1][0],t[2][0],{c:[1,1,1],vary:0},[t[0][1],t[1][1],t[2][1]])}let f=(e,t)=>{let n=Math.max(1,h.findIndex(t=>t>=e)),r=(e-h[n-1])/(h[n]-h[n-1]),i=e=>e[n-1]+(e[n]-e[n-1])*r;return u(.655+i(g)+.045*(v-.045-t)/(v+.315)-.003,t+i(_)*.5,e)};for(let e of[[-.72,-.6],[.16,.3,.52,.64,.72]])for(let t=0;t<e.length-1;t++)r.beam(f(e[t],-.338),f(e[t+1],-.338),.012,.012,cb);for(let e=5;e<9;e++){let t=e=>u(.675+g[e],v-.017+_[e],h[e]);m(t(e),t(e+1),[-.002,.002,0])}}let P=q(0xd5281e,.1,.04),te=(e,n,i)=>{j(e,n,.075,.013,.008,t.mid),r.beam(A(e+.03,n,.006),A(e-.09,n,.034),.016,.01,i)};if(e===`ardwick`){j(.56,0,.42,.108,.003,t.low);for(let e of[.42,.78])M(e,0,.027,ab,.012),M(e,0,.022,Y,.03)}if(e===`cavali`){j(.3,0,.14,.118,.004,nb);for(let e=-2;e<=2;e++)te(.3,e*.044,e?Y:P);j(.7,0,.17,.1,.004,t.low)}if(e===`xf4`){j(.12,0,.055,.02,.012,N);for(let e of[-3,-2,2,3])j(.12,e*.034,.045,.014,.01,ab);j(.52,0,.2,.112,.004,t.low);for(let e of[-.07,.07])M(.5,e,.028,Y,.028);j(.5,0,.08,.03,.009,ab)}if(e===`dkr5`){j(.32,0,.055,.018,.012,N);for(let e of[-2,-1,1,2])j(.32,e*.042,.045,.016,.01,ab);j(.7,0,.17,.112,.004,t.low);for(let e of[-.072,0,.072])M(.68,e,.023,Y,.026)}if(e===`aiko`){j(.42,0,.2,.122,.006,ob);for(let e of[-.078,0,.078])M(.42,e,.027,Y,.03);j(.78,0,.05,.018,.012,N)}if(e===`stallion`){let e=(e,t,n=0)=>u(.655+(t+.17)*.25+n,t,e);for(let n of[-.055,.055]){let i=(t,r)=>o6(e(n,-.142,r),[.24,.97,0],[0,0,1],12,t);r.skin([i(.05,.07),i(.054,0),i(.05,-.012),i(.046,-.004)],[t.base,Y,Y].at(0),!0),r.hoop(i(.05,-.008),[1,0,0],.008,.012,Y)}for(let[t,n]of[[-.055,0],[.055,1]]){let[r,i,o,s]=h6.screen,c=(o-r)/2,l=a=>{let o=a/12*Math.PI*2,l=Math.cos(o),u=Math.sin(o);return[e(t+.05*l,-.142+.05*u,-.005),[r+c*(n+.5+.5*l),(i+s)/2-(s-i)/2*u]]};for(let e=1;e<11;e++){let t=[l(0),l(e),l(e+1)];a.tri(t[0][0],t[1][0],t[2][0],{c:[1,1,1],vary:0},[t[0][1],t[1][1],t[2][1]])}}j(.3,0,.14,.112,.004,nb);for(let e=0;e<4;e++)te(.3,(e-1.5)*.05,e===3?P:Y);j(.7,0,.17,.1,.004,t.low);for(let e of[-.06,.06])M(.68,e,.022,ab,.024)}if(e===`sidewinder`){let e=(e,t,n=0)=>u(.665+(t+.17)*.25+n,t,e),[n,i,o,s]=h6.screen,c=(o-n)/6;for(let o=0;o<3;o++){let l=(o-1)*.088,u=(t,n)=>o6(e(l,-.142,n),[.24,.97,0],[0,0,1],12,t);r.skin([u(.036,.09),u(.043,.03),u(.045,-.006),u(.039,-.002)],t.base,!0),r.hoop(u(.041,-.007),[1,0,0],.005,.01,ab);let d=t=>{let r=t/14*Math.PI*2,a=Math.cos(r),u=Math.sin(r);return[e(l+.04*a,-.142+.04*u,-.004),[n+c*(2*o+1+a*.98),(i+s)/2-(s-i)*u/3*.98]]};for(let e=1;e<13;e++){let t=[d(0),d(e),d(e+1)];a.tri(t[0][0],t[1][0],t[2][0],{c:[1,1,1],vary:0},[t[0][1],t[1][1],t[2][1]])}}j(.2,0,.2,.118,.005,t.mid),j(.2,0,.155,.07,.009,nb),j(.2,0,.13,.062,.0105,q(1317675,.45,.02)),a6(e=>{for(let t of[.08,.16,.24,.32])j(t,.094*e,.03,.017,.012,q(5592669,.08,.08))});for(let e of[-.07,0,.07])M(.6,e,.026,Y,.018),M(.6,e,.019,nb,.026),j(.545,e+.006,.018,.002,.0275,P);for(let e=5;e<9;e++){let t=e=>u(.675+g[e],v-.017+_[e],h[e]);m(t(e),t(e+1),[-.002,.002,0])}a6(e=>{m(A(.03,.128*e,.004),A(.97,.116*e,.004)),m(u(-.02,-.529,.084*e),u(-.12,-.491,.084*e)),m(u(-.12,-.491,.084*e),u(-.48,-.48100000000000004,.084*e))})}if(e===`meridian`){let e=(e,t,n=0)=>u(.6+(t+.25)*.35+n,t,e);r.hoop([e(-.125,-.185),e(.125,-.185),e(.125,-.325),e(-.125,-.325)],[1,0,0],.016,.03,t.base),r.fan([e(-.125,-.185,.02),e(.125,-.185,.02),e(.125,-.325,.02),e(-.125,-.325,.02)],nb),a.picture(e(-.12,-.192,-.002),e(.12,-.192,-.002),e(.12,-.32,-.002),e(-.12,-.32,-.002),h6.screen),j(.18,-.02,.08,.026,.016,N);for(let e of[.4,.62,.84])j(e,-.02,.08,.026,.016,Y)}let ne=[[.5,-.525],[.2,-.555],[-.02,-.535],[-.12,-.495],[-.5,-.48500000000000004]].map(([e,t])=>[u(e,f,-.125),u(e,t-.02,-.122),u(e,t,-.095),u(e,t,.095),u(e,t-.02,.122),u(e,f,.125)]);r.skin(ne,(e,n)=>n===2?t.base:t.mid);let F=e=>e>.2?-.555+(e-.2)/.3*.03:-.555+(.2-e)/.22*.02,re=(e,t,n)=>[u(e-n,t,-n*.8),u(e+n,t,-n*.8),u(e+n,t,n*.8),u(e-n,t,n*.8)],ie=e=>{for(let[t,n,i]of e)r.skin([re(.26,F(.26),t),re(.26,F(.26)+n,t*.97)],i,!0),r.fan(re(.26,F(.26)+n,t*.97),i)},ae=()=>{let n=F(.02)+.02,i=.075,a=u(.12,n+.075,i);r.beam(u(-.12,n-.005,i),u(.04,n+.042,i),.026,.026,t.mid),r.beam(u(.04,n+.042,i),a,.024,.026,e===`aiko`?nb:t.base,.03,.03),r.beam(a,u(.134,n+.081,i),.014,.014,Y),t.thread&&m(u(-.1,n+.02,i),u(.03,n+.058,i),[0,.002,0])},oe=(e,n,i)=>{let a=F(.26);r.skin([re(.26,a+.006,.054),re(.26,a+.03,.042),re(.258,a+.036,.034),re(.254,a+.066,.015)],t.mid,!0),a6(t=>{for(let n of[-1,1])for(let i=0;i<4;i++){let o=e=>{let r=e/4,i=.054+-.037*r;return u(.26-.004*r+n*i,a+.009+.058*Math.min(1,r*1.15),t*i*.8)};r.beam(o(i+.15),o(i+.8),.005,.005,e)}}),r.beam(u(.256,a+.055,0),u(.246,a+.125,0),.012,.012,Y);let o=(e,t)=>o6(u(.244,a+.142+e,0),[1,0,0],[0,0,1],10,t);r.skin([o(-i,i*.45),o(-i*.6,i*.85),o(0,i),o(i*.6,i*.82),o(i*.95,i*.4)],n,!0,!0)};if(e===`aiko`)ie([[.074,.004,Y],[.066,.006,nb]]),oe(db(0xe0202a),q(1842464,.3,.06),.026),ae();else if(e===`dkr5`)ie([[.076,.005,Y],[.066,.007,nb]]),oe(t.thread,Y,.026),ae();else if(e===`stallion`)ie([[.08,.005,ab],[.07,.01,Y],[.06,.012,nb]]),oe(t.thread,q(0xe9e9ea,.35,.03),.028),ae();else if(e===`sidewinder`){oe(t.thread,q(0xf0f0f1,.35,.02),.03),ae();let e=F(.415),n=(t,n)=>o6(u(.415,e+t,-.055),[1,0,0],[0,0,1],12,n,.5);r.skin([n(0,.03),n(.01,.029),n(.013,.024)],Y,!0),r.skin([n(.008,.023),n(.018,.022),n(.021,.018)],P,!0),r.fan(n(.021,.018),P)}else if(e===`cavali`){ie([[.078,.005,Y],[.07,.007,nb]]);for(let[e,t]of[[1,P],[0,ab],[-1,sb]]){let n=F(.26)+.007,i=(t,r)=>o6(u(.26+e*.044,n+t,0),[1,0,0],[0,0,1],6,r,.5);r.skin([i(0,.021),i(.01,.02),i(.013,.016)],Y,!0),r.fan(i(.0135,.0155),t)}r.box(u(.1,F(.1)+.006,0),[.05,.014,.07],P)}else if(e===`ardwick`){r.skin([[.42,.09],[.2,.09],[-.02,.09]].map(([e,t])=>[u(e,F(e)+.003,-t),u(e,F(e)+.003,t)]),t.low);let[e,n,i,o]=h6.keys;for(let t=0;t<3;t++){let s=.35-t*.056,c=F(s)+.002,l=.023,d=(e,t)=>[u(s+l-t,c+e,-.03+t),u(s+l-t,c+e,.03-t),u(s-l+t,c+e,.03-t),u(s-l+t,c+e,-.03+t)],f=d(.0125,.003);r.skin([d(0,0),d(.012,.002)],ab,!0),r.fan(d(.012,.002),nb),a.picture(...f,[e+(i-e)*t/3,n,e+(i-e)*(t+1)/3,o])}a6(e=>{m(u(-.02,-.529,.084*e),u(-.12,-.491,.084*e)),m(u(-.12,-.491,.084*e),u(-.48,-.48100000000000004,.084*e))})}else if(e===`xf4`){ie([[.082,.005,Y],[.07,.007,nb]]);for(let e=0;e<4;e++)r.box(u(.31-e*.03,F(.26)+.009,.044),[.016,.006,.012],e===3?q(0xff7a1a,.1,.02,3):ab);r.beam(u(.26,F(.26),-.012),u(.244,F(.26)+.08,-.012),.022,.024,Y),r.skin([re(.246,F(.26)+.062,.016),re(.24200000000000002,F(.26)+.095,.027),re(.23600000000000002,F(.26)+.12,.03),re(.234,F(.26)+.13,.022)].map(e=>e.map(e=>[e[0],e[1],e[2]-.012])),q(2763567,.2,.08),!0,!0);let e=F(.08)+.004,t=(t,n)=>o6(u(.08,e+t,0),[1,0,0],[0,0,1],12,n,.5);r.skin([t(0,.036),t(.018,.035),t(.024,.029)],Y,!0),r.fan(t(.024,.029),nb)}else if(e===`kessel`){r.skin([re(.26,F(.26),.065),re(.26,F(.26)+.025,.045),re(.26,F(.26)+.03,.036),re(.26,F(.26)+.06,.016)],t.mid,!0),r.beam(u(.26,F(.26)+.05,0),u(.248,F(.26)+.12,0),.012,.012,Y);let e=(e,t)=>o6(u(.246,F(.26)+.14+e,0),[1,0,0],[0,0,1],7,t);r.skin([e(-.028,.012),e(-.014,.025),e(.01,.026),e(.026,.014)],Y,!0,!0);for(let e of[-.022,.022])r.box(u(.1,F(.1)+.004,e),[.04,.012,.034],ab)}else{r.hoop(re(.26,F(.26)+.004,.07),[0,1,0],.014,.012,e===`meridian`?ab:Y),r.fan(re(.26,F(.26)+.004,.066),nb);let n=e===`finlay`?ab:e===`halden`||e===`valenti`?Y:q(7632509,.15,.12);if(r.beam(u(.26,F(.26),0),u(.24000000000000002,F(.26)+.078,0),.03,.03,t.mid),r.skin([re(.24200000000000002,F(.26)+.0585,.016),re(.23800000000000002,F(.26)+.13*.8,.026),re(.23,F(.26)+.13,.034),re(.23,F(.26)+.13+.012,.028)],n,!0,!0),e===`g386`&&a6(e=>{for(let t=0;t<4;t++)r.box(u(.35-t*.045,F(.35-t*.045)+.004,.079*e),[.03,.012,.024],ab);m(u(-.02,-.529,.084*e),u(-.12,-.491,.084*e)),m(u(-.12,-.491,.084*e),u(-.48,-.48100000000000004,.084*e))}),e===`finlay`){let e=F(0)+.012,t=[u(.13,e,.07),u(.1,e+.06,.07),u(-.04,e+.06,.07),u(-.09,e+.005,.07)];for(let e=0;e<3;e++)r.beam(t[e],t[e+1],.03,.022,Y)}if(e===`valenti`){for(let[e,t]of[[.13,.035],[.13,-.035],[.085,.035],[.085,-.035]])r.box(u(e,F(e)+.004,t),[.034,.01,.05],ab);a6(e=>{m(u(-.02,-.529,.084*e),u(-.12,-.491,.084*e)),m(u(-.12,-.491,.084*e),u(-.48,-.48100000000000004,.084*e))})}if(e===`halden`)for(let[e,n,i]of[[.09,0,.036],[.01,.03,.024]]){let a=F(e)+.004,o=(t,r)=>o6(u(e,a+t,n),[1,0,0],[0,0,1],8,r,.5);r.skin([o(0,i),o(.02,i*.95),o(.026,i*.8)],Y,!0),r.fan(o(.024,i*.8),t.mid)}}a6(n=>{let i=[.95,.78,.45,.1,-.22,-.5].map((e,r)=>{let i=[0,0,.012,.012,.005,0][r],a=t.sill?.[r]??0;return[u(e,p+.012+a,n*.79),u(e,p+.014+a,n*.725),u(e,p-.05,n*(.715-i)),u(e,p-.17,n*(.723-i)),u(e,p-.2,n*(.6849999999999999-i*2)),u(e,p-.235,n*(.6849999999999999-i*2)),u(e,p-.27,n*.725),u(e,f,n*.725)]});if(r.skin(i,(e,n)=>[t.base,t.base,e>0&&e<4?t.door:t.base,t.mid,t.base,t.mid,t.mid][n]),e===`meridian`&&r.quad(u(.5,p-.045,n*.695),u(-.25,p-.055,n*.699),u(-.25,p-.085,n*.699),u(.62,p-.052,n*.705),t.insert),t.thread)for(let e=1;e<4;e++)for(let t of[2,3])m(i[e][t],i[e+1][t],[0,t===2?-.01:.01,-.004*n]);if(e===`cavali`)r.beam(u(.3,p-.07,n*.69),u(.14,p-.078,n*.69),.022,.024,Y),r.beam(u(.02,p-.13,n*.7),u(-.16,p-.12,n*.7),.012,.03,sb),r.box(u(.02,p-.13,n*.7),[.022,.036,.016],Y);else if(e===`ardwick`||e===`sidewinder`){let t=e===`ardwick`?ub:P,i=.69*n,a=p-.062;r.box(u(.26,a,i),[.06,.016,.022],Y);for(let e of[-1,1])r.beam(u(.26+e*.016,a-.006,i),u(.26+e*.016*.9,a-.1,i-.004*n),.008,.024,t);r.beam(u(.244,a-.1,i-.004*n),u(.276,a-.1,i-.004*n),.01,.024,t)}else if(e===`dkr5`){r.beam(u(.36,p-.07,n*.6849999999999999),u(-.1,p-.09,n*.6849999999999999),.024,.024,Y);for(let e of[.34,-.08])r.box(u(e,p-.082,n*.699),[.03,.03,.03],Y)}else if(e===`kessel`)r.beam(u(.32,p-.075,n*.675),u(.16,p-.085,n*.665),.03,.028,ib),r.beam(u(.16,p-.085,n*.665),u(.06,p-.2,n*.665),.03,.028,ib);else{let i=[u(.34,p-.08,n*.693),u(.18,p-.08,n*.693),u(.2,p-.125,n*.699),u(.31,p-.125,n*.699)];r.hoop(i,[0,0,1],.012,.018,t.metal),r.fan(i,nb),e===`g386`&&(r.beam(u(.14,p-.088,n*.699),u(-.42,p-.098,n*.705),.012,.012,cb),r.beam(u(.38,p-.084,n*.701),u(.74,p-.078,n*.713),.012,.012,cb))}});let se=l.tail?-1.14:-.5;if(r.quad(u(1.05,f,-.735),u(1.05,f,d),u(se,f,d),u(se,f,-.735),nb),r.quad(u(se,f,-.735),u(se,f,d),u(se,p+.02,d),u(se,p+.02,-.735),t.mid),e===`ardwick`){let e=[[-.64,.829],[-.5,.85],[-.2,.861],[0,.869],[.2,.861],[.5,.85],[.64,.829]];r.skin([e.map(([e])=>u(se,p+.02,e)),e.map(([e,t])=>[-.35,t,e])],t.mid)}l.tail&&(a6(e=>{let n=[[-.5,0,0],[-.78,.012,.01],[-1.14,.026,.09]].map(([t,n,r])=>[u(t,p+.012+n,e*(.79-r)),u(t,p+.014+n,e*(.725-r)),u(t,p-.05+n,e*(.715-r)),u(t,p-.17+n,e*(.723-r)),u(t,p-.2+n,e*(.6849999999999999-r)),u(t,f,e*(.725-r))]);r.skin(n,(e,n)=>n===2?t.door:n<2?t.base:t.mid);let i=.34*e;r.skin([[-.6,-.72],[-.63,-.655],[-.96,-.7],[-1,-.62],[-1.07,-.3],[-1.1,-.2],[-1.15,-.2]].map(([e,t],n)=>[-.27,-.16,.16,.27].map(r=>u(e+(Math.abs(r)>.2&&n>0&&n<6?.025:0),t+(Math.abs(r)>.2&&n>0&&n<3?.025:0),i+r))),(e,n)=>n===1&&e>0&&e<5?t.insert:t.seat);let a=(e,t,n)=>[u(e,n,i-t),u(e,n,i+t),u(e,n+.13,i+t*.8),u(e,n+.13,i-t*.8)];r.skin([a(-1.06,.1,-.19),a(-1.13,.1,-.19)],t.seat,!0),r.fan(a(-1.06,.1,-.19),t.seat),r.fan(a(-1.13,.1,-.19),t.seat)}),r.quad(u(-1.1,p+.03,-.6),u(-1.1,p+.03,.6),u(-1.5,p+.07,.52),u(-1.5,p+.07,-.52),nb));let ce=e===`aiko`||e===`dkr5`||e===`stallion`||e===`sidewinder`,le=ce?[[-.49,.06],[-.375,.065],[-.265,.05]]:[[-.42,.09],[-.27,.05]],ue=l.dash?l.dash[1]-.09:.93;for(let[e,t]of le)r.box(u(ue,f+.17,e),[.012,.09,t],ce?Y:ab,-.3);if(e===`stallion`||e===`sidewinder`)for(let[e]of le)for(let t of[-.026,0,.026])r.box(u(ue-.009+t*.3,f+.17+t,e),[.006,.01,.04],nb,-.3);if(e===`valenti`)for(let[e,t]of[[-.42,3],[-.27,2]])for(let n=0;n<t;n++)for(let i of[-.026,0,.026])r.box(u(.921+i*.3,f+.17+i,e+(n-(t-1)/2)*.025),[.006,.013,.013],nb,-.3);let de=[[.36,-.73,.2,0],[.3,-.665,.215,.03],[.02,-.71,.225,.07],[-.08,-.69,.225,.09],[-.13,-.55,.23,.09],[-.2,-.33,.235,.075],[-.255,-.19,.2,.05],[-.275,-.135,.12,.02],[-.285,-.1,.105,.015],[-.3,.02,.1,.012],[-.32,.055,.07,0]];a6(n=>{let i=tb*n,a=de.map(([e,t,n,r],a)=>{let o=de[Math.max(0,a-1)],s=de[Math.min(de.length-1,a+1)],c=Math.hypot(s[0]-o[0],s[1]-o[1]),l=-(s[1]-o[1])/c,d=(s[0]-o[0])/c,f=(n,r)=>u(e+l*-1*n,t+d*-1*n,i+r);return[f(-.09,-n*.95),f(r*.55,-n),f(r,-n*.82),f(0,-n*.45),f(0,n*.45),f(r,n*.82),f(r*.55,n),f(-.09,n*.95)]});if(r.skin(a,(n,r)=>r===3&&n<(e===`finlay`?6:7)&&n>0?t.insert:t.seat),r.skin(a.map(e=>[e[0],e[7]]),t.mid),t.piping)for(let e=1;e<a.length-2;e++)for(let n of[2,5])r.beam(a[e][n],a[e+1][n],.012,.012,t.piping);if(t.thread)for(let e=1;e<a.length-2;e++)for(let t of[2,5])m(a[e][t],a[e+1][t],[.004,.003,0]);if(e===`cavali`||e===`sidewinder`)for(let t of[-1,1]){let n=[u(-.27,-.165,i+t*.075),u(-.175,-.25,i+t*.07),u(-.1,-.44,i+t*.062),u(-.03,-.66,i+t*.03)];for(let t=0;t<3;t++)r.beam(n[t],n[t+1],.042,.007,e===`cavali`?sb:P);r.box(u(-.115,-.4,i+t*.064),[.012,.03,.05],Y,.3)}if(e===`halden`||e===`stallion`||e===`sidewinder`)for(let e of[-1,1])r.hoop([u(-.225,-.2,i+e*.035),u(-.225,-.21,i+e*.085),u(-.212,-.255,i+e*.075),u(-.212,-.25,i+e*.04)],[1,0,0],.008,.02,Y)});let fe=q(4538943,0,.12),pe=(e,t=.028)=>[e[0],e[1]-t,e[2]*.97],me=([e,t])=>[e,[e[0]+(t[0]-e[0])*.32,e[1]+(t[1]-e[1])*.34,t[2]*.58],t].map(([e,t,n])=>u(e,t,n)),he=[[],me(l.header),me(l.back)],ge=u(...l.foot);if(a6(e=>i.beam([ge[0],ge[1],ge[2]*e],[he[1][2][0],he[1][2][1],he[1][2][2]*e],.036,.03,l.edge,.04)),t.open&&a6(e=>{for(let t=0;t<2;t++){let[n,r]=[he[1][t],he[1][t+1]];i.beam([n[0],n[1],n[2]*e],[r[0],r[1],r[2]*e],.045,.032,l.edge)}}),t.open){let e=[...he[1].slice(1).reverse().map(e=>pe([e[0],e[1],-e[2]],.016)),...he[1].map(e=>pe(e,.016))];for(let t=0;t<e.length-1;t++)i.beam(e[t],e[t+1],.04,.02,fe)}else{let e=he.slice(1,3).map(e=>[...e.slice(1).reverse().map(e=>pe([e[0],e[1],-e[2]])),...e.map(e=>pe(e))]);i.skin(e,fe);let t=e[0],n=t.map(e=>[e[0]+.05,e[1]+.03,e[2]]);i.skin([t.map(e=>[e[0]-.02,e[1]-.012,e[2]]),n],fe),i.skin([e[1],e[1].map(e=>[e[0]-.1,e[1]-.05,e[2]*1.03])],fe)}for(let[e,t]of[1,-1].map(e=>[ge,he[1][2]].map(t=>[t[0],t[1],t[2]*e])))i.beam([e[0]-.03,e[1]-.005,e[2]*.975],[t[0]-.03,t[1]-.02,t[2]*.968],.026,.026,fe);t.open||a6(e=>{let[,,t]=he[1],[,,r]=he[2];i.beam([t[0],t[1]-.025,t[2]*.985*e],[r[0],r[1]-.025,r[2]*.985*e],.04,.045,fe),i.beam([r[0]+.01,r[1]-.02,r[2]*.98*e],u(-(l.tail??.42),p,(l.tail?.68:.76)*e),.05,.11,fe),l.tail&&i.beam([n.x-.17,(t[1]+r[1])/2-.02,t[2]*.985*e],u(-.2,p,.74*e),.035,.09,fe)});let _e={at:u(l.mirror?.[0]??.4,l.mirror?.[1]??.062,0),w:.094,h:.027},ve=(e,t)=>[[-1.06,-.8],[-.9,1.15],[.9,1.15],[1.06,-.8],[.85,-1.2],[-.85,-1.2]].map(([n,r])=>[_e.at[0]+e,_e.at[1]+r*_e.h*t,n*_e.w*t]);if(r.skin([ve(-.001,1),ve(-.003,1.08),ve(.02,1),ve(.035,.6)],fe,!0),r.fan(ve(.035,.6),fe),r.beam([_e.at[0]+.022,_e.at[1]+_e.h*1.1,0],[he[1][0][0]+.06,he[1][0][1]-.05,0],.02,.014,fe),t.wheel){let n=e,r=t,i=t.wheel,a=s;r.rim.length;let o=n===`aiko`;if(a.hoop(r.rim.map(([e,t])=>[e,t,0]),[0,0,1],o?.026:.034,o?.028:.035,i.grip),i.mark){let e=Math.max(...r.rim.map(e=>e[1]));a.box([0,e,0],[.022,o?.03:.0365,.0375],i.mark)}let l=(e,t)=>o6([0,0,t],[1,0,0],[0,1,0],14,e,.5),u=i.hub,d=q(2500395,.08,.06),f=r.rim.reduce((e,t)=>Math.min(e,t[1]),0)+.012;a.skin([l(u,-.05),l(u*1.02,0),l(u*.88,.02)],d,!0),a.fan(l(u*.88,.02),d),(n===`dkr5`||n===`aiko`)&&a.hoop(l(u*.93,.012),[0,0,1],.007,.018,Y);let p=(e,t,n,r=.006,i=nb,o=.004)=>{let s=(n,r)=>o6([e,t,r],[1,0,0],[0,1,0],8,n);a.skin([s(r,n-.004),s(r,n+o)],i,!0),a.fan(s(r,n+o),i)},m=q(0xd5281e,.1,.04);if(n===`aiko`||n===`stallion`||n===`sidewinder`)for(let e of[.12,Math.PI-.12,-Math.PI/2]){let t=Math.cos(e),i=Math.sin(e),o=(e,n,r)=>[t*e-i*n,i*e+t*n,r],s=n===`aiko`?.016:.024,c=[o(u*.8,-.021,.002),o(.186,-s,-.004),o(.186,s,-.004),o(u*.8,.021,.002)];if(a.prism(c,[0,0,-.005],r.spoke),n===`aiko`)for(let[e,t]of[[.078,.0085],[.108,.0075],[.136,.0065]]){let n=o(e,0,0);p(n[0],n[1],5e-4,t,nb,.0025)}else if(n===`sidewinder`)for(let[e,t]of[[.084,.0095],[.113,.009],[.142,.0085]]){let n=o(e,0,0);p(n[0],n[1],5e-4,t,nb,.0025)}else{a.prism([o(.085,-.0075,.0025),o(.15,-.0085,0),o(.15,.0085,0),o(.085,.0075,.0025)],[0,0,-.012],nb);for(let e of[-.014,.014]){let t=o(.066,e,0);p(t[0],t[1],.004,.0045,Y)}}}else a6(e=>{if(a.beam([u*.75*e,.006,0],[.178*e,.012,0],.036,.014,r.spoke,.034,.022),n===`dkr5`){a.box([.107*e,.009,.01],[.062,.026,.008],q(1513499,.1,.05));for(let t of[.09,.107,.124])p(t*e,.009,.014,.0055,ab)}if(n===`xf4`){for(let t of[.085,.108,.131])a.box([t*e,.009,.01],[.016,.02,.006],q(1842464,.1,.05));a.beam([.03*e,-.042,.002],[.066*e,f-.004,0],.014,.03,Y,.012,.024),a.beam([.036*e,-.062,.009],[.06*e,f+.018,.007],.004,.012,m,.004,.01)}n===`cavali`&&(a.beam([.034*e,-.036,0],[.075*e,f-.002,-.002],.012,.03,q(1908257,.2,.08)),p(.082*e,-.026,.004,.0135,e>0?sb:m,.018),(e>0?[0xd5281e,9057750]:[0xf0d21c,2780400]).forEach((t,n)=>p((.088+n*.026)*e,.012,.01,.0085,q(t,.1,.03),.006)))}),n===`cavali`&&a.beam([-.085,f-.002,0],[.085,f-.002,0],.03,.02,q(1908257,.25,.1)),n===`g386`&&(a6(e=>{a.beam([.016*e,-u*.8,0],[.034*e,f,-.003],.013,.013,Y),a.beam([.075*e,-.012,.002],[.172*e,-.006,-.002],.008,.01,ab)}),a.prism([[-.012,-u*.85,-.004],[.012,-u*.85,-.004],[.026,f,-.006],[-.026,f,-.006]],[0,0,-.004],nb)),n===`ardwick`&&(a6(e=>{a.prism([[u*1.02*e,.012,.0095],[.15*e,.017,.0085],[.142*e,.003,.0085],[u*1.04*e,-.004,.0095]],[0,0,-.004],nb),a.beam([.036*e,-u*.78,0],[.022*e,f,-.003],.013,.014,Y)}),a.beam([-.024,f+.006,-.003],[.024,f+.006,-.003],.014,.014,Y),a.prism([[-.032,-u*.85,-.005],[.032,-u*.85,-.005],[.02,f,-.007],[-.02,f,-.007]],[0,0,-.004],nb)),n===`dkr5`&&a.beam([0,-u*.8,-.002],[0,f,-.004],.012,.036,Y,.012,.03);i.paddles&&a6(e=>{a.prism([[.098*e,.058,-.045],[.158*e,.076,-.045],[.162*e,0,-.045],[.104*e,-.018,-.045]],[0,0,.005],i.paddles),a.box([.136*e,.046,-.038],[.02,.005,.004],nb),e>0&&a.box([.136,.046,-.038],[.005,.02,.004],nb)});let h=u*.92,g=h/2;c.picture([-h,g,.0225],[h,g,.0225],[h,-g,.0225],[-h,-g,.0225],h6.badge)}else{let n=q(4802117,.04,.18),r=e===`meridian`?[[-.075,.032],[-.055,.052],[.055,.052],[.075,.032],[.058,-.052],[-.058,-.052]]:[[-.066,.024],[-.045,.052],[.045,.052],[.066,.024],[.05,-.036],[.026,-.058],[-.026,-.058],[-.05,-.036]];s.hoop(t.rim.map(([e,t])=>[e,t,0]),[0,0,1],.033,.034,n);let i=(e,t)=>r.map(([n,r])=>[n*e,r*e,t]);s.skin([i(1.02,-.05),i(1.04,0),i(.86,.022)],n,!0),s.fan(i(.86,.022),q(5066325,.04,.1)),a6(e=>{s.beam([.055*e,.012,0],[.172*e,.018,0],.03,.014,t.spoke,.03,.022),s.box([.1*e,.014,.012],[.05,.022,.008],t.mid)}),a6(e=>{s.beam([.055*e,.012,-.003],[.17*e,.018,-.003],.012,.046,t.spoke,.012),s.prism([[.1*e,.05,-.045],[.15*e,.062,-.045],[.148*e,-.01,-.045],[.1*e,0,-.045]],[0,0,.005],t.mid)});for(let e of t.bottom){let n=t.rim.reduce((e,t)=>Math.min(e,t[1]),0)+.012,r=e||0;r?s.beam([r,-.04,0],[r*1.25,n,0],.012,.03,t.spoke):(a6(e=>s.beam([.024*e,-.045,0],[.034*e,n,0],.012,.016,t.spoke)),s.quad([-.02,-.05,-.004],[.02,-.05,-.004],[.028,n,-.004],[-.028,n,-.004],t.mid))}if(e===`valenti`){a6(e=>{s.beam([.05*e,-.03,.002],[.017*e,-.182,0],.014,.034,t.spoke,.014,.024),s.beam([.165*e,.012,.004],[.158*e,-.045,.002],.012,.02,t.spoke)});let e=(e,t)=>o6([.088,-.052,t],[1,0,0],[0,1,0],10,e);s.beam([.05,-.022,-.004],[.09,-.054,-.004],.012,.036,t.mid),s.skin([e(.021,-.006),e(.021,.008),e(.016,.01)],q(1627738,.1,.03),!0),s.skin([e(.015,.004),e(.0145,.016),e(.011,.019)],q(0xe0241c,.2,.06),!0),s.fan(e(.011,.019),q(0xe0241c,.2,.04))}let a=e===`kessel`?.06:.05,o=e===`kessel`?.03:.025;c.picture([-a,o,.0235],[a,o,.0235],[a,-o,.0235],[-a,-o,.0235],h6.badge)}return r.beam(u(.72,-.4,-.36),u(.47,-.313,-.36),.09,.08,t.mid),a6(e=>r.beam(u(.5,-.315,-.36+.04*e),u(.485,-.3,-.36+.15*e),.018,.022,t.metal,.024,.03)),{trim:r,over:i,faces:a,art:o,wheel:s,wheelArt:c,mirror:_e,behind:l.tail?l.tail+.12:.42}}(n),o=v1[n],s=new ci,c=function(e){let t=document.createElement(`canvas`);t.width=t.height=1024;let n=t.getContext(`2d`),r=_1[e].badge;v6(n,e,256,128,e===`kessel`||e===`g386`?1.35:1.05);let i=(e,t,r,i,a,o)=>{n.fillStyle=a,n.textAlign=`center`,n.textBaseline=`middle`,n.font=`italic 800 ${i}px ${g6}`,n.fillText(e,t,r,o)},a=(e,t,i,a,o,s=700,c=[])=>{n.textAlign=`center`,n.textBaseline=`middle`,n.font=`${s} ${i}px ${g6}`;for(let i=0;i<e.length;i++)n.fillStyle=c[i]??r.ink,n.save(),n.translate(768+(i-(e.length-1)/2)*a,t),n.scale(o,1),n.fillText(e[i],0,0),n.restore()},o=`#e3141b`,s=`#0c0d0f`;if(e===`meridian`)a(`CARAVELLE`,66,84,57,.84,800),i(r.model,768,194,96,r.ink,500);else if(e===`g386`)a(r.name,66,58,88,1.75),a(r.model,194,58,62,1.35);else if(e===`kessel`)a(r.name,90,58,88,1.75),a(r.model,154,54,58,1.35);else if(e===`sidewinder`)a(r.name,66,56,76,1.25),i(r.model,768,194,92,`#f0202a`,500);else if(e===`ardwick`)a(r.name,66,78,72,.7);else if(e===`xf4`)for(let[e,t,i,a,s]of[[r.name,66,100,`#d3d6dc`,`#4b4e56`],[r.model,194,96,o,`#7d0d13`]])n.font=`italic 800 ${i}px ${g6}`,n.textAlign=`center`,n.textBaseline=`middle`,n.lineJoin=`round`,n.lineWidth=9,n.strokeStyle=s,n.strokeText(e,768,t+2,490),n.fillStyle=a,n.fillText(e,768,t,490);else if(e===`dkr5`)a(r.model,194,96,84,1.25,800,[r.ink,r.ink,`#ff343c`]);else if(e===`valenti`){let[e,t]=r.model.split(` `);i(e,768,66,104,r.ink,500),i(t,768,194,104,s,500)}else i(r.name,768,66,104,r.ink,500),e===`halden`?(i(`GT5 P`,768,194,96,s,500),n.save(),n.beginPath(),n.rect(768+n.measureText(`GT5 P`).width/2-n.measureText(`P`).width-9,128,300,128),n.clip(),n.clearRect(512,128,512,128),i(`GT5 P`,768,194,96,o,500),n.restore()):i(r.model,768,194,96,r.ink,500);if(n.fillStyle=`#121315`,n.fillRect(512,768,512,128),n.strokeStyle=`#8d9096`,n.lineWidth=8,n.strokeRect(518,774,500,116),e===`stallion`?(n.fillStyle=`#08080a`,n.fillRect(512,768,512,128),n.font=`italic 900 104px ${g6}`,n.textAlign=`right`,n.fillStyle=`#f4f5f7`,n.fillText(`52`,766,836),n.textAlign=`left`,n.fillStyle=o,n.fillText(`GX`,774,836)):i(r.model,768,834,78,`#f0f1f3`,470),n.save(),n.translate(0,256),n.fillStyle=`#08080a`,n.fillRect(0,0,1024,512),e===`ardwick`){for(let e of[18,756])n.fillStyle=`#10121a`,n.fillRect(e,96,250,300),n.strokeStyle=`#24262e`,n.lineWidth=5,n.strokeRect(e,96,250,300);i(`[V8]`,164,196,62,`#e8eaee`,170),i(`RWD`,860,196,62,`#e8eaee`,170);for(let e of[-1,1]){let t=164+e*42;n.strokeStyle=`#c4c7cc`,n.lineWidth=9,n.beginPath(),n.arc(t,302,30,0,7),n.stroke(),n.lineWidth=6;for(let e=0;e<6;e++){let r=e/6*Math.PI*2;n.beginPath(),n.moveTo(t+7*Math.cos(r),302+7*Math.sin(r)),n.lineTo(t+22*Math.cos(r+.5),302+22*Math.sin(r+.5)),n.stroke()}n.fillStyle=`#c4c7cc`,n.fillRect(t+(e>0?0:-44),268,44,11)}n.save(),n.beginPath(),n.translate(-30,0),n.rect(836,266,108,72),n.clip(),n.fillStyle=`#1b2f6b`,n.fillRect(836,266,108,72);for(let[e,t]of[[`#eceef1`,15],[`#c8202b`,5]]){n.strokeStyle=e,n.lineWidth=t;for(let[e,t]of[[836,944],[944,836]])n.beginPath(),n.moveTo(e,266),n.lineTo(t,338),n.stroke()}for(let[e,t]of[[`#eceef1`,26],[`#c8202b`,15]])n.fillStyle=e,n.fillRect(890-t/2,266,t,72),n.fillRect(836,302-t/2,108,t);n.restore()}if(e===`sidewinder`){n.fillStyle=`#101116`,n.fillRect(8,150,250,330),n.fillRect(766,150,250,330),n.textBaseline=`middle`;for(let[e,[t,r]]of[[`OIL`,`210°F`],[`OIL`,`73 psi`],[`BATT`,`14.2 V`]].entries()){let i=256+e*80;n.textAlign=`left`,n.font=`600 28px ${g6}`,n.fillStyle=`#ff4a3e`,n.fillText(t,54,i-30),n.font=`700 50px ${g6}`,n.fillStyle=`#eceef1`,n.fillText(r,54,i+10,190)}}let c=w6(e);if(c){let t=x6[e]??`#3a3a40`;for(let e of[c.oil,c.temp,c.speed,c.boost,c.tach])e&&S6(n,e,t)}if(n.restore(),e===`meridian`){n.save(),n.translate(0,768),n.fillStyle=`#0c1118`,n.fillRect(0,0,512,256),J(n,[60,168,74,128,150,108,214,72,300,70,372,104,440,112,456,166,400,176,110,178],`#e6dc12`),J(n,[166,108,218,80,292,80,344,106],`#1a222c`),J(n,[80,140,130,128,126,142,84,150],`#f8f8f0`);for(let e of[136,384])n.fillStyle=`#0a0a0c`,n.beginPath(),n.arc(e,170,34,0,7),n.fill(),n.fillStyle=`#6d6f76`,n.beginPath(),n.arc(e,170,19,0,7),n.fill();n.fillStyle=`#e6dc12`,n.fillRect(60,222,392,5),n.restore()}else if(e===`finlay`)n.fillStyle=`#10161b`,n.fillRect(0,768,512,256),i(`94.9 FM`,256,890,92,`#c9d6de`,460);else if(e===`valenti`)n.save(),n.translate(0,768),n.fillStyle=`#0d1016`,n.fillRect(0,0,512,256),J(n,[0,0,210,0,90,256,0,256],`#141924`),J(n,[210,0,512,0,512,90,300,256,90,256],`#10141c`),J(n,[512,90,512,256,300,256],`#171d29`),n.save(),n.translate(256,112),n.scale(.72,.72),v6(n,e,0,0,1),n.restore(),n.fillStyle=`#1fd65f`,n.fillRect(156,206,200,5),n.restore();else if(e===`stallion`){n.save(),n.translate(0,768),n.fillStyle=`#08080a`,n.fillRect(0,0,512,256);for(let[e,t,r]of[[128,{max:100,step:25,minor:12.5,label:`oil psi`},58],[384,{max:260,step:65,minor:32.5,label:`water F`,red:230},192]]){S6(n,{x:e,y:128,r:118,...t},`#c4c7cc`);let i=b6(r/t.max);n.strokeStyle=`#ff2a1a`,n.lineWidth=7,n.beginPath(),n.moveTo(e,128),n.lineTo(e+84*Math.cos(i),128+84*Math.sin(i)),n.stroke(),n.fillStyle=`#2a2a2e`,n.beginPath(),n.arc(e,128,13,0,7),n.fill()}n.restore()}else if(e===`sidewinder`){n.save(),n.translate(0,768),n.fillStyle=`#08080a`,n.fillRect(0,0,512,256);for(let[e,t,r]of[[0,{max:100,step:25,minor:12.5,label:`oil psi`},73],[1,{max:80,step:20,minor:10,label:`fuel psi`},58],[2,{max:260,step:65,minor:32.5,label:`gearbox F`,red:230},178]]){let i=512*(e+.5)/3;S6(n,{x:i,y:128,r:83,...t},`#6d7077`);let a=b6(r/t.max);n.strokeStyle=`#ff2a1a`,n.lineWidth=6,n.beginPath(),n.moveTo(i,128),n.lineTo(i+60*Math.cos(a),128+60*Math.sin(a)),n.stroke(),n.fillStyle=`#2a2a2e`,n.beginPath(),n.arc(i,128,10,0,7),n.fill()}n.restore()}else if(e===`g386`){n.save(),n.translate(0,768),n.fillStyle=`#0d1118`,n.fillRect(0,0,512,256),n.strokeStyle=`#263041`,n.lineWidth=7;for(let e of[[0,60,200,96,330,40,512,66],[70,256,130,120,110,0],[512,190,380,150,330,256]]){n.beginPath();for(let t=0;t<e.length;t+=2)n.lineTo(e[t],e[t+1]);n.stroke()}n.strokeStyle=`#e0923c`,n.lineWidth=11,n.lineJoin=`round`,n.beginPath();for(let[e,t]of[[230,256],[236,196],[300,150],[286,104],[350,78],[400,0]])n.lineTo(e,t);n.stroke(),J(n,[236,158,256,208,236,196,216,208],`#f4f5f7`),n.fillStyle=`#161b24`,n.fillRect(0,214,190,42),i(`N 12 mi`,92,236,28,`#c9ced8`,170),n.restore(),S6(n,{x:576,y:960,r:62,max:60,step:15,minor:5,label:``},`#8d9096`),n.strokeStyle=`#ff2a1a`,n.lineWidth=4,n.beginPath(),n.moveTo(576,960),n.lineTo(576+44*Math.cos(b6(0)),960+44*Math.sin(b6(0))),n.stroke(),n.fillStyle=`#2a2a2e`,n.beginPath(),n.arc(576,960,7,0,7),n.fill()}else if(e===`ardwick`){n.save(),n.transform(0,1,-1,0,512,768),n.fillStyle=`#0f131d`,n.fillRect(0,0,256,512),J(n,[0,0,256,0,256,120,0,250],`#131927`),n.save(),n.translate(128,104),n.scale(.72,.72),v6(n,e,0,0,1),n.restore(),n.strokeStyle=`#2a3244`,n.lineWidth=7;for(let e of[[0,250,120,270,256,214],[40,512,74,380,30,262],[256,420,150,390,74,380]]){n.beginPath();for(let t=0;t<e.length;t+=2)n.lineTo(e[t],e[t+1]);n.stroke()}n.strokeStyle=`#f2ae1c`,n.lineWidth=10,n.lineJoin=`round`,n.beginPath();for(let[e,t]of[[128,440],[150,390],[120,330],[176,290],[160,236],[210,190]])n.lineTo(e,t);n.stroke(),J(n,[128,412,148,462,128,450,108,462],`#f4f5f7`),n.restore(),n.fillStyle=`#141519`,n.fillRect(640,896,384,128),n.fillStyle=`#f0f1f3`,n.textAlign=`center`,n.textBaseline=`middle`,n.font=`700 78px ${g6}`,[...`PNR`].forEach((e,t)=>n.fillText(e,704+t*128,964))}else if(e===`aiko`||e===`dkr5`||e===`xf4`||e===`cavali`){n.save(),n.translate(0,768),n.fillStyle=`#0b0d11`,n.fillRect(0,0,512,256);let t=e===`cavali`;if(n.fillStyle=r.ink,n.textAlign=`center`,n.textBaseline=`middle`,n.font=`italic 800 62px ${g6}`,n.fillText(r.name,t?306:256,t?96:92,t?370:440),t&&(n.fillText(r.model,306,168,370),n.save(),n.translate(76,128),n.scale(.62,.62),v6(n,e,0,0,1),n.restore()),e===`xf4`)for(let e of[0,1,2])J(n,[40+e*30,210,60+e*30,160,76+e*30,160,56+e*30,210],`#d3151d`),J(n,[472-e*30,210,452-e*30,160,436-e*30,160,456-e*30,210],`#d3151d`);if(e===`aiko`||e===`dkr5`)for(let t=0;t<4;t++){let r=100+t*104,i=e===`dkr5`?`#6fa0ff`:`#ff5a4a`;if(n.strokeStyle=`#3a3e47`,n.lineWidth=4,n.strokeRect(r-36,150,72,72),n.save(),n.translate(r,186),t===0)n.fillStyle=i,n.fillRect(4,-22,6,38),n.fillRect(4,-22,20,8),n.beginPath(),n.arc(-3,16,10,0,7),n.fill();else if(t===1)J(n,[0,-24,20,20,0,10,-20,20],i);else if(t===2)J(n,[-20,-20,-8,-22,-4,-8,-10,-4,4,10,8,4,22,8,20,20,8,22,-22,-8],i);else{n.strokeStyle=i,n.lineWidth=9,n.beginPath(),n.arc(0,0,13,0,7),n.stroke();for(let e=0;e<6;e++)n.rotate(Math.PI/3),n.fillStyle=i,n.fillRect(-4,-26,8,10)}n.restore()}n.restore()}let l=new rl(t);return l.colorSpace=ft,l.flipY=!1,l.anisotropy=8,l}(n);this.out=r.fit.out??[0,0],this.group.add(s),s.position.y=i-e.cg,this.eye=[o.x,o.y+i-e.cg,-tb],this.tail=[r.tail+.25,1.15-e.cg,0];let l=e.open?1:.5,u=T3(),d=T3({sun:l,cabin:!0}),f=T3({opacity:.9}),p=T3({map:c}),m=T3({map:c,sun:l,cabin:!0}),h=new bs({map:c,side:2}),g=new bs({color:_1[n].needle??0xff2a1a,side:2}),_=new bs({map:t.target.texture,side:2,color:0xd8dde2});this.glow.push(h),this.trash.push(c,u,d,f,p,m,h,g,_);let v=(e,t,n=s,r=!1)=>{let i=e.mesh(t);return i.castShadow=r,i.receiveShadow=!(t instanceof bs),n.add(i),this.trash.push(i.geometry),i},y=T3({map:r.map,mask:r.mask,only:`paint`}),b=T3({map:r.map,mask:r.mask,only:`paint`,hide:this.hide}),x=T3({map:r.map,mask:r.mask,only:`glass`,opacity:.86});this.trash.push(y,b,x,r.shell,r.mirrors,...r.rims);let S=_1[n].panel??.19;y.color.setScalar(r.fit.tint??1),b.color.copy(y.color),this.seen.set(o.x-a.behind,r.cowl,o.y-S,r.fit.door+(n===`valenti`?.045:.015));let C=(e,t,n=s,r=!1)=>{let i=new dc(e,t);return i.frustumCulled=!1,i.castShadow=r,i.receiveShadow=!(t instanceof bs),n.add(i),i};if(C(r.shell,b,s,!0),v(r.dark,u),v(r.art,p).renderOrder=1,C(r.mirrors,_),!r.fit.open){let e=C(r.shell,x);e.renderOrder=2,this.outside.push(e)}let w=v(r.glass,f,s,!0);w.renderOrder=2,this.outside.push(w),xb(a.trim,o.y-(S<.19?S:.2),r.fit.door,r.corner[0]-(r.fit.wing?.[0]??.03),r.fit.wing?.[1]),r.room&&Sb(a.trim,r.room),v(a.trim,d),this.inside.push(v(a.over,d)),v(a.faces,h);for(let t=0;t<4;t++){let n=t<2?0:1,a=e.radius[n]+i,o=r.fit.tyre[n],c=new ci,l=new ci;c.scale.z=t%2?1:-1,c.add(l),v(s6(a,o,r.fit.rim),u,l,!0);let d=C(r.rims[t],y,l);d.scale.setScalar(a*r.fit.rim),d.position.z=o/2+.004,s.add(c),this.wheels.push(c)}let T=(e,t)=>new ar().makeBasis(e,t,e.clone().cross(t)),E=new V(0,0,1),D=new ci;D.applyMatrix4(T(E,new V(Math.sin(yb.lean),Math.cos(yb.lean),0))),D.position.set(o.x+yb.at[0],o.y+yb.at[1],yb.at[2]),D.add(this.rim),s.add(D),v(a.wheel,d,this.rim),v(a.wheelArt,m,this.rim).renderOrder=1;let O=this.panel,ee=new V(vb.top[0]-vb.bottom[0],vb.top[1]-vb.bottom[1],0),k=ee.length();O.applyMatrix4(T(E,ee.normalize())),O.position.set(o.x+(vb.top[0]+vb.bottom[0])/2,o.y+(vb.top[1]+vb.bottom[1])/2,-tb),s.add(O);let A=w6(n);if(A){let e=[[A.speed,e=>Math.abs(e.speed)*2.23694],[A.tach,e=>e.rpm],[A.oil,()=>this.oil],[A.temp,()=>this.heat],[A.boost,e=>e.map.boost(e.rpm)*e.spool*e.throttle]];for(let[t,n]of e)if(t){let e=new i6,r=t.r/512*vb.w*.8,i=q(0xff2a1a);e.quad([-r*.035,-r*.18,0],[r*.035,-r*.18,0],[r*.012,r,0],[-r*.012,r,0],i);let a=new ci;v(e,g,a);let o=new i6;o.fan(Array.from({length:8},(e,t)=>[r*.1*Math.cos(t*Math.PI/4),r*.1*Math.sin(t*Math.PI/4),.001]),i);let s=new bs({color:2763310,side:2});this.trash.push(s),v(o,s,a),a.position.set((t.x/512-1)*vb.w,(1-t.y/512*2)*(k/2),.004),O.add(a),this.needles.push({o:a,d:t,read:n})}}let j=document.createElement(`canvas`),M=!!e.aero&&!!A&&!A.speed;j.width=M?240:A?128:768,j.height=M?304:A?128:384;let N=new rl(j);N.colorSpace=ft,N.flipY=!1;let P=new bs({map:N,side:2}),te=new i6,[ne,F,re,ie]=M?[.1235,-.021,.0405,.0513]:A?A.oil||A.temp?[0,-.035,.013,.013]:A.speed?[0,.03,.017,.017]:[0,.0205,.0125,.0125]:[0,0,vb.w,k/2];te.picture([ne-re,F+ie,.002],[ne+re,F+ie,.002],[ne+re,F-ie,.002],[ne-re,F-ie,.002],[0,0,1,1]),v(te,P,O),this.glow.push(P),this.trash.push(N,P),this.screen={g:j.getContext(`2d`),t:N,last:``};let ae=new i6;((e,t,n,r,i,a,o=.5)=>ae.picture([e[0]-.002,e[1]+n,e[2]-t],[e[0]-.002,e[1]+n,e[2]+t],[e[0]-.002,e[1]-n,e[2]+t],[e[0]-.002,e[1]-n,e[2]-t],[r,o+a,i,o-a]))(a.mirror.at,a.mirror.w,a.mirror.h,.67,.33,.2),v(ae,_),this.group.traverse(e=>e.layers.set(1))}update(e,t,n,r,i,a){for(let e of this.outside)e.visible=t;for(let e of this.inside)e.visible=!t;t?this.hide.value.set(0,0,0,0):this.hide.value.copy(this.seen),e.wheels.forEach((e,t)=>{let n=this.wheels[t],r=t%2?1:-1;n.position.set(e.x,e.radius+e.travel,e.z+r*this.out[t<2?0:1]),n.rotation.y=-e.steer,n.children[0].rotation.z=-e.spin,n.scale.z=r}),this.rim.rotation.z=-e.steerAngle*7,this.oil+=(W(22+e.rpm/95,0,92)*W(e.rpm/400,0,1)-this.oil)*Math.min(1,a*4),this.heat+=((e.engine===`off`?165:186+14*W(e.revs,0,1))-this.heat)*Math.min(1,a*.05);for(let t of this.needles)t.o.rotation.z=-(y6+(128-y6)*W(t.read(e)/t.d.max,0,1.02))*Math.PI/180;C3.value.set(r?2.4:.35,i?2.6:r?.8:.12,.25+.5*n),this.panel.getWorldPosition(w3.at.value),w3.colour.value.set(_1[this.spec.id].glow).multiplyScalar(.55*n);for(let e of this.glow)e.color.setScalar(1.05-.35*n);++this.tick%2==0&&this.paint(e)}paint(e){let{screen:t,spec:n}=this;if(!t)return;let r=e.gear<0?`R`:e.gear===0?`N`:String(e.gear),i=Math.round(Math.abs(e.speed)*2.23694),a=Math.round(W(e.rpm/(n.redline*1.05),0,1)*40),{g:o}=t,s=w6(n.id),c=!!s,l=o.canvas.width,u=o.canvas.height,d=Math.round(W(e.map.boost(e.rpm)*e.spool*e.throttle/Math.max(1,e.map.peakBoost),0,1)*5),f=Math.round(e.throttle*6),p=c?s.speed?r:`${r} ${i}`:`${r} ${i} ${a} ${d} ${f} ${e.softLimit>0}`;if(n.aero&&c&&!s.speed){let n=Math.round((e.down[0]+e.down[1])/4.448/5)*5,a=`${r} ${i} ${n}`;if(a===t.last)return;t.last=a,o.fillStyle=`#101116`,o.fillRect(0,0,l,u),o.textAlign=`center`,o.textBaseline=`middle`;let s=(e,t,n,r)=>{o.font=`700 ${n}px ${g6}`,o.fillStyle=r,o.fillText(e,l/2,t,l-12)};s(r,40,70,`#ff4a3e`),s(String(i),114,78,`#f4f5f7`),s(`mph`,164,30,`#a4a7ae`),s(`${n} lb`,226,52,`#f4f5f7`),s(`DOWNFORCE`,272,29,`#a4a7ae`),t.t.needsUpdate=!0;return}if(p===t.last)return;if(t.last=p,o.fillStyle=c?`#141417`:`#07080a`,o.fillRect(0,0,l,u),o.textAlign=`center`,o.textBaseline=`middle`,c){o.strokeStyle=`#5a5b62`,o.lineWidth=8,o.strokeRect(4,4,l-8,u-8),o.fillStyle=`#f6f6f2`,o.font=`700 96px ${g6}`,s.speed?o.fillText(r,l/2,u*.55):(o.font=`700 66px ${g6}`,o.fillText(r,l/2,u*.32),o.font=`700 46px ${g6}`,o.fillText(String(i),l/2,u*.74)),t.t.needsUpdate=!0;return}let m=n.id===`halden`,h=m?`#a4f01c`:`#f2e611`,g=m?`#1e2612`:`#29270c`,_=m?l/2:l*.43,v=u*.62;for(let e=0;e<40;e++){let t=Math.PI*(1.04-(e+.5)*(1.08/40)),n=e<a,r=e>=36,i=Math.cos(t),s=Math.sin(t),c=m?1:Math.min(1.32,1/Math.max(Math.abs(i),Math.abs(s)*1.12)),l=u*.47;o.strokeStyle=n?r?`#ff3b2a`:m&&e<20?`#f4f6f0`:h:r?`#3a1210`:g,o.lineWidth=m?15:17,o.beginPath(),o.moveTo(_+i*l*c*.84*(m?1:1.05),v-s*l*.84*c),o.lineTo(_+i*l*c*(m?1:1.05),v-s*l*c),o.stroke()}if(o.fillStyle=`#f6f7f2`,o.font=`italic 700 ${u*.36}px ${g6}`,o.fillText(String(i),_,v-u*.05),o.font=`800 ${u*.2}px ${g6}`,o.fillStyle=e.softLimit>0?`#ffb32e`:h,o.fillText(r,m?_:l*.8,m?u*.8:u*.34),m)for(let e=0;e<5;e++)o.fillStyle=e<d?`#f4f6f0`:`#23252a`,o.fillRect(l*.07,u*(.76-e*.085),l*(.05+e*.012),u*.055),o.fillStyle=e<Math.ceil(f*.84)?`#f4f6f0`:`#23252a`,o.fillRect(l*(.88-e*.012),u*(.76-e*.085),l*(.05+e*.012),u*.055);else for(let e=0;e<6;e++)o.fillStyle=e<f?h:g,o.fillRect(l*(.72+e*.04),u*(.72-e*.045),l*.03,u*(.08+e*.045));t.t.needsUpdate=!0}dispose(){for(let e of this.trash)e.dispose();this.group.removeFromParent()}},wb=new URLSearchParams(location.search),Tb=wb.get(`phone`)!==`0`&&(wb.has(`phone`)||matchMedia(`(hover:none) and (pointer:coarse)`).matches),Eb=e=>document.getElementById(e),e8=null;async function t8(){let e=navigator.wakeLock;(!e8||e8.released)&&(e8=await e?.request(`screen`).catch(()=>null)??null)}var n8=!1;if(Tb){document.documentElement.classList.add(`phone`);let e=e=>{n8||(Eb(`watch`).hidden=!0,Eb(`phone-say`).textContent=`This phone could not start it: ${e instanceof Error?e.message:String(e)}`)};addEventListener(`error`,t=>e(t.error??t.message)),addEventListener(`unhandledrejection`,t=>e(t.reason))}else document.documentElement.classList.add(`ready`);var r8=()=>window.screen.orientation,i8={high:{ratio:1.5,shadow:3072,box:95,trees:105,mirrors:2,hills:1024,split:1.35,woods:9},medium:{ratio:1,shadow:2048,box:70,trees:62,mirrors:3,hills:1024,split:1.35,woods:9},low:{ratio:.75,shadow:0,box:60,trees:25,mirrors:4,hills:512,split:1.35,woods:9}},a8={ratio:1.25,shadow:1024,box:45,trees:10,mirrors:4,hills:512,split:.75,woods:2,thin:!0},o8=[{...a8,ratio:.8,shadow:0,trees:0,split:.6,woods:1},{...a8,ratio:1,trees:0,split:.6,woods:1},a8,{...a8,ratio:1.6},{...a8,ratio:2}],s8={region:`appalachia`,volume:.8,quiet:!1,auto:!0,stick:!1,traction:`reduced`,traffic:!0,quality:`high`,keen:.4,mouse:!1,swing:.5,keys:{},seats:{},chase:[0,0]},c8=e=>{try{localStorage.setItem(`backroad`,JSON.stringify(e))}catch{}},l8={pass:.68,orbit:.18,fixed:.14},u8={orbit:13,fixed:20,pass:20},d8=8,f8=[0,.6,1.3,2.2,3.4,4.8],p8=[.3,.75,1.2],m8=1.9,h8=class{shot=`orbit`;eye=new V;turn=new un;fov=50;cut=!0;heard=null;spent={pass:0,orbit:0,fixed:0};time=0;fresh=!0;last=new V(1e9,0,0);a=new Float64Array(20);b=new Float64Array(20);solids=[];rails=[];aim=new V;to=new V;m=new ar;want=new un;up=new V(0,1,0);round=0;spin=1;heading=0;reach=7;lift=.25;spot={s:0,way:0,after:0,hidden:0};look=0;away=new V;climb={from:0,to:0,v:0};seen=1;unseen=0;side=0;reset(){this.spent={pass:0,orbit:0,fixed:0},this.fresh=!0,this.last.x=1e9,this.heard=null}update(e,t,n){this.time+=e,this.spent[this.shot]+=e,this.cut=!1;let r=Math.hypot(t.x-this.last.x,t.z-this.last.z)>60;if(this.last.set(t.x,t.y,t.z),this.fresh||r)this.fresh=!1,this.begin(`orbit`,t);else if(this.shot===`orbit`){if(this.time>d8&&(this.look-=e)<0){this.look=.4;for(let e of this.due())if(e!==`orbit`&&this.stand(t,n,e,this.time<u8.orbit)){this.begin(e,t);break}}}else if(this.time>u8[this.shot]||this.gone(e,t,n)){for(let e of this.due())if(e===`orbit`||this.stand(t,n,e)){this.begin(e,t);break}}this.shot===`orbit`?this.orbit(e,t,n):this.roadside(e,t,n)}due(){let{spent:e}=this,t=e.pass+e.orbit+e.fixed,n=n=>l8[n]*t-e[n];return[`pass`,`orbit`,`fixed`].sort((e,t)=>n(t)-n(e))}begin(e,t){this.cut=!0,this.time=0,this.heard=null,this.shot=e,this.look=0,e===`orbit`?(this.spin=-this.spin,this.round=this.spin>0?2.5:-2.5,this.heading=this.facing(t),this.reach=7,this.lift=-1):(this.eye.copy(this.away),this.turn.copy(this.frame),this.spot.after=this.spot.hidden=this.unseen=0,this.side=this.spot.way,this.climb.from=this.climb.to=this.eye.y,this.climb.v=0,this.seen=1)}facing(e){let t=this.to.set(1,0,0).applyQuaternion(e.q);return Math.atan2(t.z,t.x)}face(e,t,n){return n.setFromRotationMatrix(this.m.lookAt(e,t,this.up))}orbit(e,t,n){let r=Math.atan2(Math.sin(this.facing(t)-this.heading),Math.cos(this.facing(t)-this.heading));this.heading+=r*Math.min(1,e*1.4),this.round+=this.spin*.2*e;let i=n.road.at(W(t.s,0,n.road.length),this.a),a=-Math.sin(i[3]),o=Math.cos(i[3]),s=i[7]+m8,c=e=>{let n=Math.cos(e)*a+Math.sin(e)*o;return W((s-Math.sign(n)*t.n)/Math.max(Math.abs(n),.01),3.9,7.4)},l=.2+.1*Math.sin(this.time*.35),u=c(this.heading+this.round),d=t.y-t.cg+.9,f=Math.hypot(t.v[0],t.v[2]),p=this.b;for(let e of[0,.3,.6,.9,1.2]){let r=this.heading+this.round+this.spin*.2*e,i=Math.cos(r),a=Math.sin(r),o=n.road.at(W(t.s+t.dir*f*e,0,n.road.length),p),s=c(r),m=e?o[0]-Math.sin(o[3])*t.n:t.x,h=e?o[2]+.9:d,g=e?o[1]+Math.cos(o[3])*t.n:t.z,_=1/0,v=s;for(let e of[1,.8,.62,.5]){let t=Math.max(3.9,s*e),r=0;for(let e of[.4,.6,.8,1]){let o=n.height(m+i*t*e,g+a*t*e);o!==null&&(r=Math.max(r,Math.atan2(o+(e<1?.35:.8)-h,t*e)))}if(r<_-.05&&(_=r,v=t),_<.36||t===3.9)break}l=Math.max(l,_),u=Math.min(u,v+6*e);for(let t of n.others)Math.hypot(t.x+Math.cos(t.yaw)*t.v*e-m-i*v,t.z+Math.sin(t.yaw)*t.v*e-g-a*v)<4.5&&(l=Math.max(l,Math.atan2(2.8,v)))}l=Math.min(l,1.25),this.lift<0&&(this.lift=l,this.reach=u),this.lift+=Math.min((l-this.lift)*Math.min(1,e*(l>this.lift?5:.9)),1.1*e),this.reach+=(u-this.reach)*Math.min(1,e*3);let m=this.heading+this.round,h=this.reach;this.eye.set(t.x+Math.cos(m)*h,d+Math.tan(this.lift)*h,t.z+Math.sin(m)*h);let g=n.height(this.eye.x,this.eye.z);g!==null&&(this.eye.y=Math.max(this.eye.y,g+.5)),this.fov=52,this.face(this.eye,this.aim.set(t.x,d-.2,t.z),this.turn)}hides(e,t,n,r,i,a,o){let s=Math.hypot(r-e,a-n),c=Math.min(24,Math.ceil(s/4)),l=0;for(let s=1;s<c;s++){let u=s/c,d=o.height(G(e,r,u),G(n,a,u));d!==null&&(l=Math.max(l,d-G(t,i,u)))}return W(l/1.2,0,1)}marks(e,t,n){let r=[],i=this.a,a=0,o=0,s=0,c=0,l=e=>{a&&c?r.push(s/c):!a&&e-o>110&&r.push((o+e)/2)},u=Math.max(0,e-200);o=u;for(let e=u;e<=Math.min(n.length,t+200);e+=4){let t=n.at(e,i)[4],r=Math.abs(t)<.002?0:Math.sign(t);r!==a&&(l(e),a=r,o=e,s=c=0);let u=(t*100)**6;s+=u*e,c+=u}return l(t+200),r.filter(n=>n>=e&&n<=t)}fence(e,t,n){let r=this.a,{rails:i}=this;i.length=0;for(let a of[-1,1]){let o=0,s=0,c=0;for(let l=Math.max(4,Math.floor(e/4)*4);l<=Math.min(t,n.length-60);l+=4){let e=i2(n,l,a);if(e||c){n.at(l,r);let t=a*a2(n,l,a,e||c,r[7]),u=r[0]-Math.sin(r[3])*t,d=r[1]+Math.cos(r[3])*t;c&&i.push(o,s,u,d,r[2]+yy(t,r[7],r[6])+(c===2?.86:.78)),o=u,s=d}c=e}}}between(e,t,n,r,i,a){let o=[],s=n-e,c=r-t,l=Math.hypot(s,c)||1,u=Math.min(48,Math.ceil(l/3)),{rails:d}=this;for(let n=1;n<u;n++){let r=n/u;if(l*(1-r)<2.5)break;let a=i.height(e+s*r,t+c*r);a!==null&&o.push({f:r,low:-1e9,top:a+.12,share:1})}for(let n=0;n<d.length;n+=5){let r=d[n+2]-d[n],i=d[n+3]-d[n+1],a=s*i-c*r;if(Math.abs(a)<1e-6)continue;let l=d[n]-e,u=d[n+1]-t,f=(l*i-u*r)/a,p=(l*c-u*s)/a;f>0&&f<1&&p>=0&&p<=1&&o.push({f,low:-1e9,top:d[n+4],share:1})}for(let n of a){if(n.r<.12)continue;let r=((n.x-e)*s+(n.z-t)*c)/(l*l);r<.01||l*(1-r)<2||Math.abs((n.x-e)*c-(n.z-t)*s)/l<n.r+1.2*r&&o.push({f:r,low:n.y0,top:n.y1,share:Math.min(1,2*n.r/r/4)})}return o}clear(e,t,n){let r=0;for(let i of p8){let a=0;for(let r of n){let n=G(e,t+i,r.f);n>r.low&&n<r.top&&r.share>a&&(a=r.share)}r+=1-a}return r/p8.length}plants=[];stand(e,t,n,r=!1){let{road:i}=t,a=Math.hypot(e.v[0],e.v[2]),o=this.a,s=e.n>0?-1:1,{dir:c}=e,l=W(a*2.8,45,130),u=W(a*5.2,85,230),d=[e.s+c*l,e.s+c*u].sort((e,t)=>e-t),f=this.marks(d[0],d[1],i).map(e=>({s:e,liked:1.2}));if(!r)for(let t of[.1,.3,.5,.75])f.push({s:G(e.s+c*l,e.s+c*u,t),liked:1});if(!f.length)return!1;this.fence(Math.min(e.s,e.s+c*(u+60))-8,Math.max(e.s,e.s+c*(u+60))+8,i);let p=i.at(W(e.s+c*(u+45)*.5,0,i.length),o);t.veil(p[0],p[1],(u+45)*.5+15,this.plants);let m=r?.98:.8,h=!1;for(let{s:r,liked:a}of f)for(let[l,u]of[[s,2.4],[-s,2.6],[s,4],[s,1.5],[-s,4]]){if(r<20||r>i.length-80)continue;let d=a*(l===s?1:.95)*(l===this.side?.95:1);if(d<=m)continue;i.at(r,o);let f=l*(o[7]+u),p=o[0]-Math.sin(o[3])*f,g=o[1]+Math.cos(o[3])*f,_=t.height(p,g);if(_===null)continue;let v=Math.max(_,o[2]-.6)+(n===`fixed`?1.2:1.5),y=Math.abs(r-e.s),b=[],x=this.plants.filter(e=>Math.hypot(e.x-p,e.z-g)<e.r+1.3),S=0;for(let n=-y;n<=45;n+=9){let a=i.at(W(r+c*n,0,i.length),o),s=a[0]-Math.sin(a[3])*e.n,l=a[1]+Math.cos(a[3])*e.n,u=1/(1+Math.abs(n)/80);b.push({d:n,x:s,y:a[2],z:l,weight:u,blocks:this.between(p,g,s,l,t,this.plants)}),S+=u}for(let e of f8){let t=v+e;if(x.some(e=>e.y1>t-1.2&&e.y0<t+.6))continue;let a=0;for(let e of b)a+=this.clear(t,e.y,e.blocks)*e.weight;let s=(a/S-.012*e)*d;if(!(s<=m)&&(m=s,h=!0,this.spot.s=r,this.spot.way=l,this.away.set(p,t,g),n===`fixed`)){let e=-1;for(let n of[-40,-28,-18,-10]){let a=i.at(W(r+c*n,0,i.length),o),s=a[0]-p,l=a[1]-g,u=Math.hypot(s,l)||1,d=0;for(let e of b){let n=Math.hypot(e.x-p,e.z-g)||1;((e.x-p)*s+(e.z-g)*l)/(n*u)>.82&&(d+=this.clear(t,e.y,e.blocks)*e.weight)}d>e&&(e=d,this.face(this.away,this.aim.set(a[0],a[2]+.9,a[1]),this.want))}this.frame.copy(this.want)}}}return h}frame=new un;gone(e,t,n){let r=(t.s-this.spot.s)*t.dir,i=Math.hypot(t.v[0],t.v[2]);if(this.unseen>1.2)return!0;if(r<0)return!1;let a=this.to.set(t.x-this.eye.x,t.y-this.eye.y,t.z-this.eye.z).length(),o=this.shot===`fixed`&&this.to.dot(this.aim.set(0,0,-1).applyQuaternion(this.turn))<.74*a;return this.spot.after=this.spot.hidden>.7||o?this.spot.after+e:0,r>W(i*2.4,28,110)||this.spot.after>(o?1.1:.4)||n.height(this.eye.x,this.eye.z)===null}crane(e,t,n){let{eye:r,climb:i}=this,{road:a}=n,o=Math.hypot(t.v[0],t.v[2]);if((this.look-=e)<0){this.look=.12,n.veil((r.x+t.x)/2,(r.z+t.z)/2,Math.hypot(r.x-t.x,r.z-t.z)/2+6,this.plants);let e=[0,.5,1].map(e=>{let i=a.at(W(t.s+t.dir*o*e,0,a.length),this.a),s=e?i[0]-Math.sin(i[3])*t.n:t.x,c=e?i[1]+Math.cos(i[3])*t.n:t.z;return{y:e?i[2]:t.y-t.cg,blocks:this.between(r.x,r.z,s,c,n,this.plants)}}),s=t=>e.reduce((e,n)=>e+this.clear(t,n.y,n.blocks),0)/e.length;if(this.seen=this.clear(r.y,e[0].y,e[0].blocks),this.shot===`pass`){let e=s(Math.max(r.y,i.to));if(e<.97)for(let t of f8){let n=i.from+t;if(n<=i.to)continue;if(this.plants.some(e=>Math.hypot(e.x-r.x,e.z-r.z)<e.r+.6&&e.y1>r.y&&e.y0<n+.6))break;let a=s(n);a>e+.08&&(e=a,i.to=n)}}}this.unseen=this.seen<.4?this.unseen+e:0;let s=W((i.to-r.y)*3,0,3.5);i.v+=(s-i.v)*Math.min(1,e*6),r.y=Math.min(i.to,r.y+i.v*e)}roadside(e,t,n){this.crane(e,t,n);let{eye:r,aim:i}=this,a=t.y-t.cg+.7,o=Math.hypot(t.x-r.x,a-r.y,t.z-r.z),s=this.hides(r.x,r.y,r.z,t.x,a,t.z,n);if(this.spot.hidden+=(s-this.spot.hidden)*(this.cut?1:Math.min(1,e*6)),this.shot===`fixed`)this.fov=46;else{let n=W(2*Math.atan(4.6/o)*180/Math.PI,15,60);this.fov=this.cut?n:this.fov+(n-this.fov)*Math.min(1,e*7),this.face(r,i.set(t.x,a,t.z),this.want),this.cut?this.turn.copy(this.want):this.turn.rotateTowards(this.want,Math.max(4.5,this.turn.angleTo(this.want)*9)*e)}let c=this.to.set(1,0,0).applyQuaternion(this.turn).dot(i.set(t.x-r.x,a-r.y,t.z-r.z))/o;this.heard={dist:o,side:c,hidden:this.spot.hidden,behind:K(-.7,.7,((r.x-t.x)*-t.v[0]+(r.z-t.z)*-t.v[2])/(Math.max(1,Math.hypot(t.v[0],t.v[2]))*o))}}},g8=[60,100,150,200].map(e=>e/2.23694),_8=100,v8=class{data={laps:{},runs:{}};constructor(){try{let e=JSON.parse(localStorage.getItem(`backroad-times`)??`null`);e?.laps&&e?.runs&&(this.data=e)}catch{}}save(){try{localStorage.setItem(`backroad-times`,JSON.stringify(this.data))}catch{}}},y8=class{at=NaN;news=null;venue;road;book;constructor(e,t,n){this.venue=e,this.road=t,this.book=n}jump(){this.at=NaN}passed(e,t){return(this.at-e)*(t-e)<=0&&t!==this.at&&this.at!==e?(e-this.at)/(t-this.at):-1}},b8=class extends y8{lap=0;time=0;running=!1;sectors=[];trace=[];cut=!1;last=null;a=new Float64Array(20);from=0;dir=1;piloted=!1;key=``;wide=!1;gap=null;name(e){return e.key+(e.dir<0?` reversed`:``)+(e.auto?` *`:``)}best(e){return this.book.data.laps[e]}jump(){super.jump(),this.stop()}stop(){this.running=!1,this.time=0,this.sectors=[],this.trace=[],this.gap=null,this.cut=!1}marks(e){let{lines:t,lap:n}=this.venue,[r,i,a]=t;return e>0?[i-r,a-r,n]:[n-(a-r),n-(i-r),n]}step(e,t){let{lap:n,lines:r}=this.venue,i=this.at;if(Number.isNaN(i)||Math.abs(t.s-i)>6){!Number.isNaN(i)&&this.running&&(this.news=`Lap not counted: you left the course`),this.stop(),this.at=t.s;return}this.running&&(t.dir!==this.dir||t.key!==this.key)&&t.v>3&&this.stop();let a=(t.s-i)*t.dir>0,o=Math.round((t.s-r[0])/n),s=r[0]+o*n,c=this.passed(s,t.s);if(this.running){let r=this.time;this.time+=e,t.auto&&(this.piloted=!0);let a=(t.s-this.from)*this.dir,o=(i-this.from)*this.dir,s=this.best(this.name({...t,auto:this.piloted})),c=Math.floor(a/n*_8);if(a>o&&c>Math.floor(o/n*_8)&&c===this.trace.length+1&&c<_8){let t=r+e*((c*n/_8-o)/(a-o));this.trace.push(t),this.gap=s?.trace[c-1]===void 0?null:t-s.trace[c-1]}let l=this.marks(this.dir)[this.sectors.length];this.sectors.length<2&&o<l&&a>=l&&this.sectors.push(r+e*(l-o)/(a-o)-this.sectors.reduce((e,t)=>e+t,0));let u=this.road.at(t.s,this.a)[7],d=Math.abs(t.n)-u>t.width/2+.2;d&&!this.wide&&!this.cut&&(this.cut=!0,this.news=`Off the track: this lap will not count`),this.wide=d}if(c>=0&&a){let r=c*e;if(this.running&&(s-this.from)*this.dir>n/2&&this.finish(this.time-e+r,t),!this.running||(s-this.from)*this.dir>n/2){let n=this.running||this.lap;this.stop(),this.lap=n?this.lap+1:1,this.running=!0,this.from=s,this.dir=t.dir,this.key=t.key,this.time=e-r,this.piloted=t.auto,this.wide=!1}}this.at=t.s}finish(e,t){if(this.sectors.length<2||this.trace.length<99)return;let n=this.name({...t,auto:this.piloted,dir:this.dir}),r=this.best(n),i={time:e,sectors:[...this.sectors,e-this.sectors[0]-this.sectors[1]],trace:[...this.trace]},a=!this.cut&&(!r||e<r.time);this.last={...i,cut:this.cut,best:a,gap:r?e-r.time:null},a&&(this.book.data.laps[n]={time:S8(e),sectors:i.sectors.map(S8),trace:i.trace.map(S8)},this.book.save()),this.news=this.cut?`${C8(e)}, not counted: off the track`:a&&r?`${C8(e)}: best yet, by ${(r.time-e).toFixed(3)}`:a?`${C8(e)}: the first to beat`:`${C8(e)}`}},x8=class extends y8{light=`off`;run=null;time=0;going=!1;last=null;still=0;lamp=0;away=0;line=NaN;top=0;piloted=!1;key=``;speed=0;past=0;rolling=!0;name(e){return e.key+(e.auto?` *`:``)}best(e){return this.book.data.runs[e]}jump(){super.jump(),this.end(),this.light=`off`,this.still=0}lineOf(e){let{lines:t,lap:n}=this.venue,r=(e%n+n)%n;return Math.floor(e/n)*n+(r>=t[1]-60?t[1]:r>=t[0]-60?t[0]:t[1]-n)}step(e,t){let n=this.at,r=this.speed;if(this.speed=t.v,Number.isNaN(n)||Math.abs(t.s-n)>6)this.jump(),this.at=t.s,this.speed=t.v;else{if(this.going||this.stage(e,t),!this.going&&!this.rolling&&t.dir>0){let r=this.passed(this.line,t.s);if(r>=0&&t.s>n){let n=this.light!==`green`&&this.light!==`off`&&this.light!==`staged`;this.run={marks:nv.map(()=>null),speeds:g8.map(()=>null),top:0,reaction:this.light===`green`?this.lamp-e+r*e:n?this.lamp-2-e+r*e:null},n&&(this.light=`red`,this.news=`Red light: you left before the green`),this.going=!0,this.time=-r*e,this.top=0,this.piloted=t.auto,this.key=t.key,this.past=0}}if(this.going&&this.run){let i=this.time;this.time+=e,t.auto&&(this.piloted=!0);let a=this.run,o=t.s-this.line,s=n-this.line;this.top=Math.max(this.top,t.v),a.top=this.top,this.past+=e,nv.forEach((n,c)=>{if(!a.marks[c]&&s<n.at&&o>=n.at){let l=(n.at-s)/(o-s);a.marks[c]=[i+e*l,r+(t.v-r)*l],c===4&&(this.news=`Quarter mile: ${(i+e*l).toFixed(3)} at ${((r+(t.v-r)*l)*2.23694).toFixed(1)} mph`)}}),g8.forEach((n,o)=>{a.speeds[o]===null&&r<n&&t.v>=n&&(a.speeds[o]=i+e*(n-r)/(t.v-r))});let c=o>nv[nv.length-1].at+1200;(t.v<this.top-9||t.v<1&&this.time>3||t.dir<0||c||t.key!==this.key)&&this.end(t)}(this.light===`green`||this.light===`red`)&&(this.away+=e,this.going&&this.away>6&&(this.light=`off`,this.away=0)),this.at=t.s}}get waiting(){return!this.going&&!this.rolling&&this.light!==`green`&&this.light!==`red`}stage(e,t){let n=this.lineOf(t.s+30),r=n-t.s,i=r>0&&r<2.2&&Math.abs(t.n)<9&&t.dir>0;Math.abs(t.v)<.15&&(i?(this.rolling=!1,this.line=n):r>2.2&&(this.rolling=!0)),!i||t.s>n?(r<-3||r>2.6)&&(this.light=`off`,this.still=0,r>2.6&&(this.rolling=!0)):(this.still=Math.abs(t.v)<.15?this.still+e:this.still,this.light===`off`?this.still>.3&&(this.light=`staged`,this.lamp=0):(this.lamp+=e,this.light===`staged`?this.lamp>1.6&&(this.light=`amber1`,this.lamp=.5):this.light===`green`?this.lamp>14&&(this.light=`off`,this.still=0):this.lamp>=2?(this.light=`green`,this.lamp-=2,this.away=0):this.light=this.lamp<1?`amber1`:this.lamp<1.5?`amber2`:`amber3`))}end(e){if(!this.going)return;this.going=!1,this.rolling=!0;let t=this.run;if(!t?.marks[0]||(this.last=t,!e))return;let n=this.key+(this.piloted?` *`:``),r=this.best(n),i=r?structuredClone(r):{marks:nv.map(()=>null),speeds:g8.map(()=>null),top:0,reaction:null};t.marks.forEach((e,t)=>{let n=i.marks[t];e&&(!n||e[0]<n[0])&&(i.marks[t]=[S8(e[0]),S8(e[1])])}),t.speeds.forEach((e,t)=>{let n=i.speeds[t];e!==null&&(n==null||e<n)&&(i.speeds[t]=S8(e))}),i.top=Math.max(i.top,S8(t.top)),this.book.data.runs[n]=i,this.book.save()}},S8=e=>Math.round(e*1e3)/1e3,C8=e=>{let t=Math.round(e*1e3);return`${Math.floor(t/6e4)}:${String(Math.floor(t/1e3)%60).padStart(2,`0`)}.${String(t%1e3).padStart(3,`0`)}`},w8=(e,t)=>e.venue?new(e.venue.course===`circuit`?b8:x8)(e.venue,e,t):null,T8=2.23694,E8=[`staged`,`amber1`,`amber2`,`amber3`,`green`,`red`],ex=class{drawn=``;dot=null;body;map;flash=0;seen=null;root;constructor(e){this.root=e,e.innerHTML=`<div></div><div></div>`,this.map=e.children[0],this.body=e.children[1]}open(e){if(this.root.hidden=!e,this.drawn=``,this.dot=null,this.map.innerHTML=``,!e)return;let t=1e9,n=-1e9,r=1e9,i=-1e9,a=``,o=e.course===`strip`?40:6;for(let s=0;s<e.count;s+=o){let o=e.cells[s*20+0],c=e.cells[s*20+1];t=Math.min(t,o),n=Math.max(n,o),r=Math.min(r,c),i=Math.max(i,c),a+=`${s?`L`:`M`}${o.toFixed(0)} ${c.toFixed(0)}`}let s=(n-t)*.04,c=(n-t+s*2)/230,l=t=>{let n=Math.round(t/2)%e.count*20;return`cx="${e.cells[n+0].toFixed(0)}" cy="${e.cells[n+1].toFixed(0)}"`};this.map.innerHTML=`<svg viewBox="${t-s} ${r-s} ${n-t+s*2} ${i-r+s*2}" aria-hidden="true"><path d="${a}Z" fill="none" stroke="#f4f1ea" stroke-width="${3*c}" stroke-linejoin="round"/>${e.lines.map((t,n)=>`<circle ${l(t)} r="${(n?3:4)*c}" fill="${n&&e.course===`circuit`?`#9d978b`:`#d9b03a`}"/>`).join(``)}<circle class="me" r="${6*c}" fill="#e2503a" stroke="#1c1a17" stroke-width="${1.5*c}"/></svg>`,this.dot=this.map.querySelector(`.me`)}update(e,t,n,r,i){this.dot?.setAttribute(`cx`,t.toFixed(0)),this.dot?.setAttribute(`cy`,n.toFixed(0));let a=e instanceof b8?this.laps(e,r,i):this.slip(e,r);a!==this.drawn&&(this.drawn=a,this.body.innerHTML=a)}laps(e,t,n){let r=e.best(e.name(t)),i=e.best(e.name({...t,auto:!t.auto}));e.last!==this.seen&&(this.seen=e.last,this.flash=n+6e3);let a=e.last&&n<this.flash?e.last:null,o=a?a.gap:e.gap,s=a?a.sectors:e.sectors,c=(e,t)=>`<dt>${e}</dt><dd>${t}</dd>`;return`<div class="lap">${a?`Lap ${e.lap-1}`:e.running?`Lap ${e.lap}`:`Cross the line to start`}${(a?a.cut:e.cut)?` <i>not counted</i>`:``}</div><div class="big${a?.best?` best`:``}">${a?C8(a.time):C8(e.time).slice(0,-2)}</div><div class="gap">${(e=>e===null?``:`<b class="${e<0?`up`:`down`}">${e<0?`−`:`+`}${Math.abs(e).toFixed(a?3:2)}</b>`)(o)||`&nbsp;`}</div><div class="sec">${[0,1,2].map(e=>{let t=s[e],n=r?.sectors[e];return`<span class="${t===void 0?``:n===void 0||t<=n+5e-4?`up`:`down`}"><small>S${e+1}</small>${t===void 0?`–`:t.toFixed(2)}</span>`}).join(``)}</div><dl>${c(`Last`,e.last?C8(e.last.time)+(e.last.cut?` ✕`:``):`–`)}${c(`Best`,r?C8(r.time):`–`)}${i?c(t.auto?`Your best`:`Autopilot`,C8(i.time)):``}</dl>`}slip(e,t){let n=e.best(e.name(t)),r=e.going?e.run:e.last,i=(e,t=2)=>e==null?`–`:e.toFixed(t),a=E8.indexOf(e.light),o=nv.map((e,t)=>t<6||r?.marks[t]||n?.marks[t]?`<tr><th>${e.name}</th><td>${i(r?.marks[t]?.[0],3)}</td><td>${r?.marks[t]?(r.marks[t][1]*T8).toFixed(1):``}</td><td>${i(n?.marks[t]?.[0],3)}</td></tr>`:``).join(``),s=g8.map((e,t)=>t<2||r?.speeds[t]||n?.speeds[t]?`<tr><th>0–${Math.round(e*T8)}</th><td>${i(r?.speeds[t])}</td><td></td><td>${i(n?.speeds[t])}</td></tr>`:``).join(``);return`<div class="tree">${[`stage`,`amber`,`amber`,`amber`,`green`,`red`].map((t,n)=>`<i class="${t}${n===0?a>=0?` on`:``:n===4?e.light===`green`?` on`:``:n===5?e.light===`red`?` on`:``:a===n?` on`:``}"></i>`).join(``)}</div><div class="big">${e.going?e.time.toFixed(2):r?.marks[4]?r.marks[4][0].toFixed(3):`0.00`}</div><div class="gap">${r?.reaction!==null&&r?.reaction!==void 0?`Reaction ${r.reaction<0?`−`:``}${Math.abs(r.reaction).toFixed(3)}`:e.going?`&nbsp;`:e.light===`off`?`Stop just behind the line`:`Go on green`}</div><table><tr><td></td><td>time</td><td>mph</td><td>best</td></tr>${o}${s}<tr><th>Top speed</th><td></td><td>${r?(r.top*T8).toFixed(1):``}</td><td>${n?(n.top*T8).toFixed(1):`–`}</td></tr></table>`}},tx=[[`staged`,2.55,[1,1,.85]],[`amber1`,2.22,[1,.5,.04]],[`amber2`,1.86,[1,.5,.04]],[`amber3`,1.5,[1,.5,.04]],[`green`,1.12,[.08,1,.2]],[`red`,.76,[1,.06,.04]]],nx=class{group=new ci;glow=tx.map(()=>new bs({toneMapped:!1}));a=new Float64Array(20);constructor(){let e=new fl(.13,14,8);e.scale(.5,1,1),tx.forEach(([,t],n)=>{for(let r of[-9.95,9.95]){let i=new dc(e,this.glow[n]);i.position.set(8.9,t-.05,r),this.group.add(i)}}),this.group.visible=!1}update(e,t,n,r){if(this.group.visible=t!==null,t===null)return;let i=e.at(t,this.a);this.group.position.set(i[0]-r.x,i[2]-.2,i[1]-r.z),this.group.rotation.y=-i[3],tx.forEach(([e,,t],r)=>{let i=e===n||e===`staged`&&n!==`off`?1:.06;this.glow[r].color.setRGB(t[0]*i,t[1]*i,t[2]*i)})}},rx=class{size=0;tops;work=[];near={half:768,snap:48,passes:11,turn:.001,jump:.012};far={half:6144,snap:384,passes:9,turn:.002,jump:.03};job=null;last=null;land=new _i;quad=new _i;camera=new md(-3e4,3e4,3e4,-3e4,-3e4,3e4);top=new bl({side:2,uniforms:{uAt:{value:new er}},vertexShader:`uniform vec4 uAt; varying float vH; void main() { vec3 p = (modelMatrix * vec4(position, 1.0)).xyz; vH = p.y - uAt.w; float z = vH / 4000.0;
#ifdef USE_REVERSED_DEPTH_BUFFER
z = 0.5 + z;
#else
z = -z;
#endif
gl_Position = vec4((p.xz - uAt.xy) / uAt.z, z, 1.0); }`,fragmentShader:`varying float vH; void main() { gl_FragColor = vec4(vH, 1.0, 0.0, 1.0); }`});sweep=new bl({depthTest:!1,depthWrite:!1,uniforms:{uFrom:{value:null},uBeyond:{value:null},uFirst:{value:0},uHalf:{value:1},uStep:{value:new er},uFar:{value:new er}},vertexShader:`varying vec2 vP; void main() { vP = position.xy; gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:`varying vec2 vP; uniform sampler2D uFrom, uBeyond; uniform float uFirst, uHalf; /* towards the sun, metres, fall */ uniform vec4 uStep; /* centre of the wider map from this one, 1 / half, its base above this one's */ uniform vec4 uFar;
vec2 look(vec2 p) {
  vec2 q = p / uHalf, r = (p - uFar.xy) * uFar.z, v = vec2(-2000.0, 0.0);
  if (max(abs(q.x), abs(q.y)) < 1.0) { vec2 t = textureLod(uFrom, q * 0.5 + 0.5, 0.0).xy; if (uFirst < 0.5) v = t; else if (t.y > 0.01) v.x = t.x / t.y; }
  else if (uFar.z > 0.0 && max(abs(r.x), abs(r.y)) < 1.0) v = textureLod(uBeyond, r * 0.5 + 0.5, 0.0).xy + vec2(uFar.w, 0.0);
  return v;
}
void main() {
  vec2 p = vP * uHalf, on = look(p + uStep.xy * uStep.z) + vec2(-uStep.w, uStep.z);
  if (uFirst < 0.5) { vec2 here = look(p); if (here.x >= on.x) on = here; }
  gl_FragColor = vec4(on, 0.0, 1.0);
}`});constructor(){let e=new ho;e.setAttribute(`position`,new wa(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let t=new dc(e,this.sweep);t.frustumCulled=!1,this.quad.add(t),this.land.matrixWorldAutoUpdate=!1,this.land.overrideMaterial=this.top}detail(e,t){if(e===this.size)return;if(this.size)for(let e of[this.tops,...this.work,this.near.shown,this.far.shown])e.dispose();let n=t.extensions.has(`OES_texture_float_linear`)&&t.extensions.has(`EXT_color_buffer_float`),r=(t=!1)=>new nr(e,e,{type:n?h:g,format:ee,minFilter:o,magFilter:o,generateMipmaps:!1,depthBuffer:t});this.size=e,this.tops=r(!0),this.work=[r(),r()],this.near.shown=r(),this.far.shown=r(),this.reset()}reset(){this.near.ready=this.far.ready=!1,this.job=null,v3.uHill.value.x=0}update(e,t,n,r,i,a){let{near:o,far:s}=this,c=e=>Math.max(Math.abs(n-e.x),Math.abs(i-e.z)),l=e=>!e.ready||c(e)>e.snap||e.landed!==t.landed||e.dir.angleTo(a)>e.turn,u=e=>!e.ready||c(e)>e.half*.4||e.dir.angleTo(a)>e.jump,d=e=>{this.job={map:e,k:-1,x:Math.round(n/e.snap)*e.snap,z:Math.round(i/e.snap)*e.snap,base:Math.round(r),dir:a.clone(),landed:t.landed}};if(t.landed){for(let n of[s,o])if(u(n))for(d(n);this.job;)this.step(e,t);if(!this.job){let e=[s,o].filter(l);e.length&&d(e.find(e=>e!==this.last)??e[0])}this.job&&this.step(e,t)}let f=o.ready&&s.ready,p=Math.hypot(o.dir?.x??1,o.dir?.z??0),m=(o.dir?.y??1)/p;if(v3.uHill.value.set(+!!f,.012*(1+m*m)),f)for(let[e,n,r]of[[o,v3.uHillNearAt,v3.uHillNear],[s,v3.uHillFarAt,v3.uHillFar]])n.value.set(e.x-t.origin.x,e.z-t.origin.z,1/e.half,e.base),r.value=e.shown.texture}step(e,t){let n=this.job,{map:r}=n,i=e.getRenderTarget();if(n.k<0){let i=t.land(),a=i.map(e=>e.visible);this.top.uniforms.uAt.value.set(n.x-t.origin.x,n.z-t.origin.z,r.half,n.base);for(let e of i)e.visible=!0;this.land.children=i,e.setRenderTarget(this.tops),e.render(this.land,this.camera),this.land.children=[],i.forEach((e,t)=>{e.visible=a[t]})}else{let t=this.sweep.uniforms,i=2*r.half/this.size,a=Math.hypot(n.dir.x,n.dir.z),o=this.far,s=r===this.near&&o.ready,c=n.k===0?i*1.5:i*2**(n.k-1);t.uFirst.value=+(n.k===0),t.uFrom.value=n.k===0?this.tops.texture:this.work[(n.k-1)%2].texture,t.uBeyond.value=s?o.shown.texture:null,t.uHalf.value=r.half,t.uStep.value.set(n.dir.x/a,n.dir.z/a,c,c*n.dir.y/a),t.uFar.value.set(o.x-n.x,o.z-n.z,s?1/o.half:0,o.base-n.base),e.setRenderTarget(this.work[n.k%2]),e.render(this.quad,this.camera)}if(e.setRenderTarget(i),++n.k<=r.passes)return;let a=r.passes%2,o=r.shown;r.shown=this.work[a],this.work[a]=o,r.x=n.x,r.z=n.z,r.base=n.base,r.dir=n.dir,r.landed=n.landed,r.ready=!0,this.last=r,this.job=null}},ix=24,ax=1024,ox=1500,sx=.3,cx=[.11,.13],lx=96,ux=1.4,dx=16,fx=e=>W(e.load/3500,0,1)*(1-K(.1,.5,e.loose)),px=class{group=new ci;road=``;blocks=[];now=0;next=0;trails=[0,1,2,3].map(()=>({on:!1,edge:[0,0,0,0,0,0],x:0,z:0,dark:0,owed:0}));hit={y:0,nx:0,ny:1,nz:0,mu:1,drag:0,loose:0};rubber=new bl({uniforms:v3,transparent:!0,depthWrite:!1,side:2,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-8,vertexShader:`attribute float aDark; varying float vDark; varying vec3 vP; void main() { vDark = aDark; vec4 q = modelMatrix * vec4(position, 1.0); vP = q.xyz; gl_Position = projectionMatrix * viewMatrix * q; }`,fragmentShader:`varying float vDark; varying vec3 vP; ${x3}
void main() { gl_FragColor = vec4(throughAir(uHaze * 0.012, vP), vDark);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`});index;smoke;born;going;clock={value:0};puff=0;last=-1e9;constructor(){let e=new Uint16Array(ax*6);for(let t=0;t<ax;t++)e.set([0,1,2,2,1,3].map(e=>t*4+e),t*6);this.index=new wa(e,1);let t=new _d;t.instanceCount=lx,t.setIndex([0,1,2,2,1,3]),t.setAttribute(`position`,new wa(new Float32Array([-1,-1,0,1,-1,0,-1,1,0,1,1,0]),3)),this.born=new mc(new Float32Array(384).fill(-1e6),4),this.going=new mc(new Float32Array(384),4),t.setAttribute(`aBorn`,this.born),t.setAttribute(`aGoing`,this.going),this.smoke=new dc(t,new bl({uniforms:{...v3,uNow:this.clock},transparent:!0,depthWrite:!1,vertexShader:`attribute vec4 aBorn, aGoing; uniform float uNow; uniform vec3 uSun; varying vec2 vAt; varying vec4 vC; ${x3}
void main() {
  float age = uNow - aBorn.w, a = age / ${ux.toFixed(2)}, thick = aGoing.w; vAt = position.xy;
  if (a < 0.0 || a >= 1.0) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); vC = vec4(0.0); return; }
  float size = mix(0.22, 0.9 + 0.8 * thick, sqrt(a));
  vec3 c = (modelMatrix * vec4(aBorn.xyz + aGoing.xyz * (1.0 - exp(-2.5 * age)) * 0.4, 1.0)).xyz; c.y += size * 0.55 + age * 0.35;
  vec4 v = viewMatrix * vec4(c, 1.0); float near = smoothstep(0.8, 3.0, -v.z); v.xy += position.xy * size;
  vC = vec4(throughAir(uHaze * 0.8 + uSun * 0.06, c), (0.12 + 0.38 * thick) * smoothstep(0.0, 0.06, a) * (1.0 - a) * (1.0 - a) * near);
  gl_Position = projectionMatrix * v;
}`,fragmentShader:`varying vec2 vAt; varying vec4 vC; void main() { float r = max(0.0, 1.0 - dot(vAt, vAt)); gl_FragColor = vec4(vC.rgb, vC.a * r * r);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`})),this.smoke.frustumCulled=!1,this.smoke.visible=!1,this.smoke.renderOrder=3,this.group.add(this.smoke)}lift(){for(let e of this.trails)e.on=!1,e.owed=0}get laid(){return this.blocks.reduce((e,t)=>e+(t.road===this.road?t.used:0),0)}update(e,t,n){this.now+=e,this.clock.value=this.now,t.wheels.forEach((r,i)=>{let a=this.trails[i],o=r.grounded?.62*(K(.3,2,r.slide)*fx(r)):0,s=r.grounded?K(.7,5,r.slide)*fx(r):0;if(o<.02&&!s&&!a.on)return;let{fwd:c,right:l,up:u,pos:d}=t,f=r.radius-t.spec.cg,p=d[0]+c[0]*r.x+u[0]*f+l[0]*r.z,m=d[2]+c[2]*r.x+u[2]*f+l[2]*r.z,h=this.hit;if(n(p,m,i,h),s>.01){a.owed=Math.min(2,a.owed+e*dx*(.35+.65*s));let n=W(r.speed*r.radius-t.speed,-15,15);for(;a.owed>=1;)a.owed--,this.breathe(p,h.y,m,t.vel[0]*.25-c[0]*n*.3,t.vel[2]*.25-c[2]*n*.3,s)}if(!a.on){o>=.02&&(a.on=!0,a.x=p,a.z=m,a.dark=0,a.edge[0]=NaN);return}let g=p-a.x,_=m-a.z,v=Math.hypot(g,_);if(v<sx)return;let y=cx[+!r.front],b=-_/v*y,x=g/v*y,S=-(h.nx*b+h.nz*x)/h.ny,C=h.y+.012,w=[p-b,C-S,m-x,p+b,C+S,m+x];if(Number.isNaN(a.edge[0])){let e=(h.nx*g+h.nz*_)/h.ny;a.edge=[w[0]-g,w[1]+e,w[2]-_,w[3]-g,w[4]+e,w[5]-_]}this.lay(a.edge,w,a.dark,o),a.edge=w,a.x=p,a.z=m,a.dark=o,a.on=o>=.02}),this.now-this.last>ux&&(this.smoke.visible=!1)}place(e){this.smoke.position.set(-e.x,0,-e.z);for(let t of this.blocks)t.mesh.visible=t.road===this.road&&Math.hypot(t.x-e.x,t.z-e.z)<3e3,t.mesh.position.set(t.x-e.x,0,t.z-e.z)}lay(e,t,n,r){let i=this.block(e[0],e[2]),a=i.used++*4,o=i.at.array;for(let[n,r]of[e,t].entries())for(let e=0;e<2;e++){let t=(a+n*2+e)*3;o[t]=r[e*3]-i.x,o[t+1]=r[e*3+1],o[t+2]=r[e*3+2]-i.z}i.dark.array.set([n,n,r,r],a),i.at.addUpdateRange(a*3,12),i.at.needsUpdate=!0,i.dark.addUpdateRange(a,4),i.dark.needsUpdate=!0,i.mesh.geometry.setDrawRange(0,i.used*6)}block(e,t){let n=this.blocks[this.next];if(n&&n.used<ax&&n.road===this.road&&Math.hypot(e-n.x,t-n.z)<ox)return n;n&&(this.next=(this.next+1)%ix);let r=this.blocks[this.next];if(!r){let n=new ho,i=new wa(new Float32Array(ax*12),3),a=new wa(new Float32Array(ax*4),1);i.setUsage(_t),a.setUsage(_t),n.setAttribute(`position`,i),n.setAttribute(`aDark`,a),n.setIndex(this.index);let o=new dc(n,this.rubber);o.frustumCulled=!1,o.renderOrder=-1,this.group.add(o),r=this.blocks[this.next]={mesh:o,at:i,dark:a,x:e,z:t,used:0,road:this.road}}return r.x=e,r.z=t,r.used=0,r.road=this.road,r}breathe(e,t,n,r,i,a){let o=this.puff,s=()=>Math.random()-.5;this.puff=(o+1)%lx,this.born.setXYZW(o,e+s()*.3,t,n+s()*.3,this.now),this.going.setXYZW(o,r+s()*1.6,s()*.4,i+s()*1.6,a);for(let e of[this.born,this.going])e.addUpdateRange(o*4,4),e.needsUpdate=!0;this.last=this.now,this.smoke.visible=!0}},mx=540,hx=26,gx=24,_x=62,vx=class{mesh;constructor(){let e=[];for(let t=24;t>=0;t--)for(let n=0;n<mx;n++){let r=t*mx+n,i=t*mx+(n+1)%mx,a=r+mx,o=i+mx;e.push(r,i,o,r,o,a)}let t=new ho;t.setIndex(e),t.setAttribute(`position`,new wa(new Float32Array(mx*hx*3),3)),t.setAttribute(`normal`,new wa(new Float32Array(mx*hx*3),3)),this.mesh=new dc(t,new bl({uniforms:v3,side:2,depthTest:!1,depthWrite:!1,vertexShader:`varying vec3 vP, vN; void main() { vP = position; vN = normal; gl_Position = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0); }`,fragmentShader:`varying vec3 vP, vN; uniform vec3 uSun; ${x3}
float h2(vec2 p) { p = fract(p * vec2(0.1031, 0.1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
float vn(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h2(i), h2(i + vec2(1, 0)), f.x), mix(h2(i + vec2(0, 1)), h2(i + vec2(1, 1)), f.x), f.y); }
void main() {
  vec3 n = normalize(vN), d = normalize(vP); float far = length(vP.xz);
  float rough = vn(vP.xz * 2.3) + 0.5 * vn(vP.xz * 5.1);
  float snow = smoothstep(1.9, 2.5, vP.y + 0.9 * (rough - 0.75)) * smoothstep(0.5, 0.74, n.y + 0.3 * (rough - 0.75));
  vec3 rock = mix(vec3(0.05, 0.075, 0.05), vec3(0.3, 0.29, 0.285), smoothstep(0.7, 1.7, vP.y + 0.4 * rough));
  vec3 c = mix(rock, vec3(0.86, 0.89, 0.95), snow);
  c *= uSun * 0.31 * max(dot(n, uSunDir), 0.0) + mix(uHaze, uZenith, 0.45) * 0.62;
  // Haze: thicker low down and further off, and the feet of the range are lost in it
  float veil = 1.0 - exp(-far * 0.0125 * exp(-max(vP.y, 0.0) * 0.28));
  veil = mix(1.0, veil, smoothstep(-0.1, 1.3, vP.y));
  gl_FragColor = vec4(mix(c, hazeColour(d), clamp(veil, 0.0, 1.0)), 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=-9,this.mesh.visible=!1}build(e,t){let n=i1(`peaks/${e}`),r=this.mesh.geometry.getAttribute(`position`),i=t+(n&1?.6:-.6);for(let e=0;e<hx;e++)for(let t=0;t<mx;t++){let a=t/mx*Math.PI*2,o=e/25,s=G(gx,_x,o),c=Math.cos(a)*s,l=Math.sin(a)*s,u=G(.34,1,1-K(.7,2.2,Math.abs(Math.atan2(Math.sin(a-i),Math.cos(a-i))))),d=0,f=1,p=0,m=1;for(let e=0;e<5;e++){let t=1-Math.abs(c1(c/11*f,l/11*f+e*17.3,n+e));d+=t*t*m/f**.95,p+=1/f**.95,m=Math.min(1,t*t*1.6),f*=2.1}let h=K(0,.62,o)*(1-.6*K(.75,1,o));r.setXYZ(e*mx+t,c,-.3+u*h*(1.5+5.6*(d/p)**1.05)+d/p*.5*(1-o),l)}r.needsUpdate=!0,this.mesh.geometry.computeVertexNormals();let a=this.mesh.geometry.getAttribute(`normal`);for(let e=0;e<a.count;e++)a.getY(e)<0&&a.setXYZ(e,-a.getX(e),-a.getY(e),-a.getZ(e));this.mesh.visible=!0}},yx=[[-.3,[.005,.009,.024],[.016,.023,.042],[0,0,0],[0,0,0],.3],[-.1,[.025,.045,.12],[.11,.1,.15],[0,0,0],[.2,.07,.03],.4],[0,[.1,.17,.36],[.62,.36,.27],[1.3,.42,.12],[1.1,.4,.1],1.15],[.1,[.13,.24,.5],[.74,.5,.34],[3.2,1.6,.62],[1,.5,.16],1.5],[.24,[.13,.28,.6],[.66,.6,.54],[3.6,2.5,1.45],[.62,.4,.18],1.65],[.42,[.12,.29,.66],[.55,.64,.73],[3.5,3.05,2.35],[.25,.2,.13],1.7],[1,[.09,.25,.62],[.52,.64,.76],[3.7,3.45,3],[.16,.14,.1],1.85]],bx=2400,xx=class{hour=8.2;sun=new gd(0xffffff,1);fill=new Eu(0xffffff,0xffffff,1);dome;night=0;to=new V(0,1,0);dry=!1;peaks=new vx;box=95;map=3072;constructor(e){let{sun:t}=this;t.castShadow=!0,t.shadow.mapSize.set(3072,3072),t.shadow.bias=-9e-4,t.shadow.normalBias=.12,Object.assign(t.shadow.camera,{left:-this.box,right:this.box,top:this.box,bottom:-this.box,near:1,far:520}),t.shadow.camera.updateProjectionMatrix(),this.dome=new dc(new fl(10,40,24),new bl({uniforms:v3,side:1,depthTest:!1,depthWrite:!1,vertexShader:`varying vec3 vD; void main() { vD = position; gl_Position = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0); }`,fragmentShader:`varying vec3 vD; ${x3}
float h3(vec3 p) { p = fract(p * 0.1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
float vn(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h3(vec3(i, 1.0)), h3(vec3(i + vec2(1, 0), 1.0)), f.x), mix(h3(vec3(i + vec2(0, 1), 1.0)), h3(vec3(i + vec2(1, 1), 1.0)), f.x), f.y); }
void main() {
  vec3 d = normalize(vD); float up = max(d.y, 0.0), s = dot(d, uSunDir);
  vec3 c = mix(hazeColour(d), uZenith, 1.0 - exp(-up * 4.2));
  c += uGlow * 0.5 * pow(max(s, 0.0), 6.0) * exp(-up * 2.0);
  c += (uGlow * 14.0 + vec3(3.0) * (1.0 - uNight)) * smoothstep(0.99985, 0.99993, s) * step(-0.02, uSunDir.y);
  vec3 cell = floor(d * 190.0); float st = h3(cell);
  c += uNight * smoothstep(0.9975, 1.0, st) * smoothstep(0.02, 0.2, d.y) * (0.5 + 0.5 * h3(cell + 7.0)) * vec3(0.75, 0.8, 0.95) * smoothstep(0.42, 0.1, length(fract(d * 190.0) - 0.5));
  vec3 moon = normalize(vec3(-uSunDir.x, 0.55, -uSunDir.z)); float m = dot(d, moon);
  c += uNight * (smoothstep(0.99990, 0.99994, m) * vec3(0.85, 0.87, 0.8) + 0.03 * pow(max(m, 0.0), 300.0));
  if (d.y > 0.015) {
    vec2 q = d.xz / (d.y + 0.09) * 0.9 + uTime * 0.0016;
    float f = 0.5 * vn(q * 1.3) + 0.27 * vn(q * 2.9 + 3.0) + 0.15 * vn(q * 6.1) + 0.08 * vn(q * 13.0);
    float a = smoothstep(0.52, 0.78, f) * smoothstep(0.015, 0.2, d.y);
    vec3 lit = mix(uHaze * 1.12 + uGlow * 0.8 * pow(max(s, 0.0), 3.0) + vec3(0.1) * (1.0 - uNight), uHaze * 0.72, smoothstep(0.62, 0.95, f));
    c = mix(c, lit, a * 0.72);
  }
  gl_FragColor = vec4(c, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`})),this.dome.frustumCulled=!1,this.dome.renderOrder=-10,e.add(t,t.target,this.fill,this.dome,this.peaks.mesh)}shadows(e,t){let{shadow:n}=this.sun;this.sun.castShadow=e>0,this.box=t,e&&e!==this.map&&(this.map=e,n.mapSize.set(e,e),n.map?.dispose(),n.map=null),Object.assign(n.camera,{left:-t,right:t,top:t,bottom:-t}),n.camera.updateProjectionMatrix()}update(e,t,n){this.hour=(this.hour+e*24/bx+24)%24,v3.uTime.value=(v3.uTime.value+Math.min(Math.abs(e),.1))%1e4;let r=(this.hour-13.3)/24*Math.PI*2,i=Math.cos(r)*.8+.17,a=Math.sqrt(Math.max(0,1-i*i)),o=Math.sin(r),s=.42*Math.cos(r)+.25,c=Math.hypot(o,s)||1;v3.uSunDir.value.set(-o/c*a,i,s/c*a);let l=0;for(;l<yx.length-2&&i>yx[l+1][0];)l++;let u=yx[l],d=yx[l+1],f=W((i-u[0])/(d[0]-u[0]),0,1),p=e=>[0,1,2].map(t=>G(u[e][t],d[e][t],f)),[m,h,g,_]=[p(1),p(2),p(3),p(4)],v=G(u[5],d[5],f);this.night=1-K(-.12,.03,i),v3.uNight.value=this.night,v3.uZenith.value.setRGB(...m),v3.uHaze.value.setRGB(...h),v3.uGlow.value.setRGB(..._);let y=i<-.04,b=K(-.04,-.2,i)*.34;y?this.sun.color.setRGB(.5*b,.62*b,.9*b):this.sun.color.setRGB(...g.map(e=>e*K(-.03,.05,i))),this.fill.color.setRGB(G(m[0],h[0],.55)*1.6,G(m[1],h[1],.55)*1.6,G(m[2],h[2],.55)*1.6),this.fill.groundColor.setRGB(h[0]*.42,h[1]*.4,h[2]*.27),this.fill.intensity=v;let x=this.hour,S=Math.max(+(x<12)*(1-K(7.4,10.4,x)),.55*K(19.8,23.5,x));v3.uSun.value.copy(this.sun.color),this.dry?v3.uFog.value.set(6e-5+3e-5*S,5e-5+.0012*S,22,0):v3.uFog.value.set(11e-5+6e-5*S,12e-5+.0055*S,22,0),n.toneMappingExposure=G(1,1.5,this.night);let C=y?new V(-v3.uSunDir.value.x,.55,-v3.uSunDir.value.z).normalize():v3.uSunDir.value.clone().setY(Math.max(v3.uSunDir.value.y,.07)).normalize();this.to.copy(C);let w=2*this.box/this.map,T=new V(0,1,0).cross(C).normalize(),E=C.clone().cross(T),D=t.clone(),O=D.dot(T),ee=D.dot(E);D.addScaledVector(T,Math.round(O/w)*w-O).addScaledVector(E,Math.round(ee/w)*w-ee),this.sun.target.position.copy(D),this.sun.position.copy(D).addScaledVector(C,260),this.sun.target.updateMatrixWorld(),this.sun.updateMatrixWorld()}get clock(){let e=Math.floor(this.hour),t=Math.floor((this.hour-e)*60);return`${(e+11)%12+1}:${String(t).padStart(2,`0`)} ${e<12?`am`:`pm`}`}},Sx=[`oak`,`poplar`,`pine`,`hemlock`,`shrub`,`rock`,`clump`,`stand`],Cx=128,wx=8,Tx=26,Ex=Math.PI*2,e5=class{rise=new Float32Array(3328);x=0;y=0;z=0;look(e,t,n,r){this.x=e,this.y=t,this.z=n;for(let i=0;i<Cx;i++){let a=i/Cx*Ex,o=Math.cos(a),s=Math.sin(a),c=-1e9;for(let a=0;a<Tx;a++){let l=(a+1)*wx,u=r(e+o*l,n+s*l);u!==null&&(c=Math.max(c,(u-1.2-t)/l)),this.rise[i*Tx+a]=c}}}hides(e,t,n,r){let{x:i,y:a,z:o}=this,s=Math.max(e-i,0,i-e-n),c=Math.max(t-o,0,o-t-n),l=Math.hypot(s,c);if(l<60)return!1;let u=Math.min(25,Math.floor((l-4)/wx)-1),d=Math.hypot(Math.max(Math.abs(e-i),Math.abs(e+n-i)),Math.max(Math.abs(t-o),Math.abs(t+n-o))),f=(r-a)/(r>a?l:d),p=Math.atan2(t+n/2-o,e+n/2-i),m=0;for(let r of[e,e+n])for(let e of[t,t+n]){let t=Math.atan2(e-o,r-i)-p;m=Math.max(m,Math.abs(Math.atan2(Math.sin(t),Math.cos(t))))}for(let e=Math.floor((p-m)/Ex*Cx),t=Math.ceil((p+m)/Ex*Cx);e<=t;e++)if(this.rise[(e%Cx+Cx)%Cx*Tx+u]-.012<f)return!1;return!0}},t5=class{pos=[];nor=[];col=[];glow=[];fx=0;fy=0;fz=0;c=1;s=0;at(e,t,n,r=0){return this.fx=e,this.fy=t,this.fz=n,this.c=Math.cos(r),this.s=Math.sin(r),this}get verts(){return this.pos.length/3}tri(e,t,n,r,i=0){let{c:a,s:o,fx:s,fy:c,fz:l}=this,u=e=>[s+e[0]*a-e[2]*o,c+e[1],l+e[0]*o+e[2]*a],d=u(e),f=u(t),p=u(n),m=f[0]-d[0],h=f[1]-d[1],g=f[2]-d[2],_=p[0]-d[0],v=p[1]-d[1],y=p[2]-d[2],b=h*y-g*v,x=g*_-m*y,S=m*v-h*_,C=Math.hypot(b,x,S)||1;this.pos.push(...d,...f,...p);for(let e=0;e<3;e++)this.nor.push(b/C,x/C,S/C),this.col.push(r[0],r[1],r[2]),this.glow.push(i)}quad(e,t,n,r,i,a=0){this.tri(e,t,n,i,a),this.tri(e,n,r,i,a)}box(e,t,n,r,i,a,o,s=0){let c=e-r/2,l=e+r/2,u=n-a/2,d=n+a/2,f=t+i;this.quad([c,t,u],[c,f,u],[l,f,u],[l,t,u],o,s),this.quad([l,t,d],[l,f,d],[c,f,d],[c,t,d],o,s),this.quad([c,t,d],[c,f,d],[c,f,u],[c,t,u],o,s),this.quad([l,t,u],[l,f,u],[l,f,d],[l,t,d],o,s),this.quad([c,f,u],[c,f,d],[l,f,d],[l,f,u],o,s)}post(e,t,n,r,i,a,o,s){for(let c=0;c<o;c++){let l=c/o*Math.PI*2,u=(c+1)/o*Math.PI*2;this.quad([e+i*Math.cos(u),t,n+i*Math.sin(u)],[e+a*Math.cos(u),t+r,n+a*Math.sin(u)],[e+a*Math.cos(l),t+r,n+a*Math.sin(l)],[e+i*Math.cos(l),t,n+i*Math.sin(l)],s)}}roof(e,t,n,r,i,a,o,s){let c=e-r/2,l=e+r/2;for(let r=0;r<i.length-1;r++)for(let u of[-1,1]){let[d,f]=i[r],[p,m]=i[r+1],h=r===0?a:0,g=h*((m-f)/Math.max(.1,d-p)),_=[c-a,t+f-g,n+u*(d+h)],v=[l+a,t+f-g,n+u*(d+h)],y=[l+a,t+m,n+u*p],b=[c-a,t+m,n+u*p];u>0?this.quad(_,v,y,b,o):this.quad(v,_,b,y,o);for(let r of[c,l]){let i=[r,t+f,n+u*d],a=[r,t+m,n+u*p],o=[r,t+f,n],c=[r,t+m,n];u*(r-e)>0?this.quad(o,c,a,i,s):this.quad(i,a,c,o,s)}}}},n5=[.115,.09,.068],r5=[.2,.18,.15];function i5(e){let t=new ho;return t.setAttribute(`position`,new eo(e.pos,3)),t.setAttribute(`normal`,new eo(e.nor,3)),t.setAttribute(`color`,new eo(e.col,3)),t.setAttribute(`aLeaf`,new eo(e.glow,1)),t}function a5(e,t,n,r,i,a,o,s,c,l,u=.3,d=1){let f=(o<0?new ul(1.12):new ll(1,o)).getAttribute(`position`),p=e=>{let o=f.getX(e),c=f.getY(e),l=f.getZ(e),d=1-u/2+u*o1(Math.round(o*50)+Math.round(c*50)*131,Math.round(l*50),s);return[t+o*i*d,n+c*a*d,r+l*i*d]};for(let t=0;t<f.count;t+=3){let n=p(t),r=p(t+1),i=p(t+2),a=(n[1]+r[1]+i[1])/3,o=G(.5,1.18,Math.min(1,Math.max(0,(a-c)/(l-c))))*(.92+.16*o1(t,s,3));e.tri(n,r,i,[o,o,o],d)}}function o5(e,t,n,r,i,a,o){for(let s=0;s<i;s++){let c=e=>{let n=e%i/i*Math.PI*2+a,o=r*(.8+.35*o1(e%i,a,8));return[Math.cos(n)*o,t-.35*r*o1(e%i,a,9),Math.sin(n)*o]};e.tri([0,t+n,0],c(s+1),c(s),[o,o,o],1),e.tri([0,t+.25*n,0],c(s),c(s+1),[o*.5,o*.5,o*.5],1)}}function s5(e,t){for(let[n,r,i,a]of[[.5,-4,21,3.3],[4,2.6,16.5,3],[-4,2.2,18.5,3.1]])for(let o=0;o<t;o++){let s=e=>{let o=e/t*Math.PI*2+i;return[n+Math.cos(o)*a,2.2,r+Math.sin(o)*a]},c=.72+.4*o1(o,i*2,6);e.tri([n,i,r],s(o+1),s(o),[c,c,c],1)}}var c5=(e,t,n,r,i,a=0,o=0)=>e.post(a,-.6,o,t+.6,n,n*.55,r,i);function l5(e,t=[.18,.235,.06]){let n=new t5,r=e?4:8;for(let e=0;e<r;e++){let i=e/r*6.283+o1(e,1,4),a=.05+.14*o1(e,2,4),o=.2+.2*o1(e,3,4),s=.1+.2*o1(e,4,4),c=.022,l=Math.cos(i),u=Math.sin(i),d=l*a,f=u*a,p=.8+.5*o1(e,5,4),m=[t[0]*p,t[1]*p,t[2]*p];n.tri([d-u*c,0,f+l*c],[d+u*c,0,f-l*c],[d+l*s,o,f+u*s],m,.001)}if(e)for(let e=0;e<3;e++){let t=(e-1)*.09,r=e%2*.1-.05,i=.5+.12*e;n.quad([t,.1,r],[t+.012,.1,r],[t+.012,i,r],[t,i,r],[.12,.18,.05]),n.quad([t-.05,i,r],[t,i-.03,r+.05],[t+.05,i,r],[t,i+.09,r-.02],[1,1,1],1)}return i5(n)}var u5=256,d5=`#f2b71c`,f5=`#15130f`,p5=`#f1f0ea`,m5=`#0c5a37`,h5=`#b3201c`,g5=`"Arial Narrow", "Roboto Condensed", Arial, sans-serif`;function _5(e,t,n,r,i,a,o,s=12){e.fillStyle=a,e.beginPath(),e.roundRect(t,n,r,i,s),e.fill(),e.strokeStyle=o,e.lineWidth=5,e.beginPath(),e.roundRect(t+8,n+8,r-16,i-16,s*.6),e.stroke()}function v5(e,t,n,r,i,a=f5,o=200){e.fillStyle=a,e.textAlign=`center`,e.textBaseline=`middle`,e.font=`700 ${n}px ${g5}`,t.forEach((t,n)=>e.fillText(t,u5/2,r+n*i,o))}function y5(e,t,n,r,i=17){e.strokeStyle=e.fillStyle=f5,e.lineWidth=i,e.lineCap=`butt`,e.lineJoin=`round`,e.stroke(new Path2D(t)),e.save(),e.translate(...n),e.rotate(r),e.beginPath(),e.moveTo(0,-30),e.lineTo(23,6),e.lineTo(-23,6),e.closePath(),e.fill(),e.restore()}var b5=2048,x5={};[[`ridge`,`#f3f1ea`,`#173a2a`,`HEMLOCK RIDGE RACEWAY`],[`alkali`,`#f3f1ea`,`#1d2b45`,`ALKALI FLAT PROVING GROUND`],[`copperhead`,`#b5491c`,`#fff3df`,`COPPERHEAD OIL`],[`sourwood`,`#f2c230`,`#1b1a17`,`SOURWOOD TIRE & BRAKE`],[`foxfire`,`#141a3a`,`#ff8a2a`,`FOXFIRE SPARK PLUGS`],[`kettle`,`#a51d22`,`#fff`,`KETTLE CREEK COLA`],[`stillhouse`,`#1f5b46`,`#f6e9bf`,`STILLHOUSE GINGER BEER`],[`pawpaw`,`#f3f1ea`,`#a51d22`,`PAWPAW RADIO 98.1`],[`tanbark`,`#3a2417`,`#f3dcb6`,`TANBARK COFFEE`],[`nugget`,`#0f4d87`,`#ffd45a`,`NUGGET CASINO & LANES`],[`pits`,`#1b1a17`,`#f3f1ea`,`PIT LANE  45`],[`tower`,`#1d2b45`,`#f3f1ea`,`TIMING & SCORING`]].forEach(([e,t,n,r],i)=>{x5[e]={x:i%2*1024,y:Math.floor(i/2)*128,w:1024,h:128,back:t,ink:n,lines:[r],size:92}}),x5.finish={x:0,y:768,w:1024,h:128,back:`#fff`,ink:`#111`,lines:[],size:0},[[`b300`,[`300`],118],[`b200`,[`200`],118],[`b100`,[`100`],118],[`m60`,[`60`,`FT`],96],[`m330`,[`330`,`FT`],96],[`m660`,[`1/8`,`MILE`],96],[`m1000`,[`1000`,`FT`],92],[`m1320`,[`1/4`,`MILE`],96],[`m2640`,[`1/2`,`MILE`],96],[`m5280`,[`1`,`MILE`],96],[`m10560`,[`2`,`MILES`],90]].forEach(([e,t,n],r)=>{x5[e]={x:r%8*256,y:896+Math.floor(r/8)*256,w:256,h:256,back:e[0]===`b`?`#f3f1ea`:`#143a63`,ink:e[0]===`b`?`#1b1a17`:`#fff`,lines:t,size:n}});for(let e=1;e<=16;e++)x5[`t${e}`]={x:(e-1)%8*256,y:1408+Math.floor((e-1)/8)*256,w:256,h:256,back:`#f3f1ea`,ink:`#a51d22`,lines:[String(e)],size:170};var S5=`"Arial Narrow", "Roboto Condensed", Arial, sans-serif`,C5={oak:.3,poplar:.28,pine:.25,hemlock:.26,shrub:0,rock:.85,clump:0,stand:0},w5={appalachia:[[1,1,1],[.62,.42,.03],[.32,.09,.34],[.62,.62,.56]],sierra:[[1,1,1],[.78,.26,.015],[.2,.15,.5],[.6,.56,.42]],circuit:[[1,1,1],[.62,.42,.03],[.32,.09,.34],[.62,.62,.56]],strip:[[1,1,1],[1,1,1],[1,1,1],[1,1,1]]},T5=6500,E5=500,e7=1800,t7=class{group=new ci;fullTrees=105;split=1.35;woods=9;thin=!1;origin={x:0,z:0};tiles=new Map;ribbons=new Map;workers=[];gen=0;busy=0;horizon=new e5;looked={x:1e9,y:0,z:0,frame:0};frame=0;index=new wa(function(){let e=[];for(let t=0;t<32;t++)for(let n=0;n<32;n++){let r=t*33+n,i=r+1,a=r+33,o=a+1;e.push(r,a,i,i,a,o)}for(let t=0;t<4;t++)for(let n=0;n<32;n++){let r=e=>t===0?e:t===1?1056+e:t===2?e*33:e*33+32,i=1089+t*33,a=r(n),o=r(n+1),s=i+n,c=i+n+1;t===0||t===3?e.push(a,o,s,o,c,s):e.push(a,s,o,o,s,c)}return new Uint16Array(e)}(),1);ground=S3(new Sl({vertexColors:!0,flatShading:!0}));leaves=S3(new Sl({vertexColors:!0,side:2}),{foliage:!0});blades=S3(new Sl({vertexColors:!0,side:2}),{foliage:!0,sway:60});built=S3(new Sl({vertexColors:!0,side:2}),{glow:!0});water=new bl({uniforms:v3,side:2,vertexShader:`varying vec3 vP; void main() { vec4 q = modelMatrix * vec4(position, 1.0); vP = q.xyz; gl_Position = projectionMatrix * viewMatrix * q; }`,fragmentShader:`varying vec3 vP; ${x3}
float h2(vec2 p) { p = fract(p * vec2(0.1031, 0.1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
float vn(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h2(i), h2(i + vec2(1, 0)), f.x), mix(h2(i + vec2(0, 1)), h2(i + vec2(1, 1)), f.x), f.y); }
void main() {
  vec3 d = normalize(vP - cameraPosition);
  vec2 q = vP.xz * 1.4 + vec2(uTime * 0.7, uTime * 0.45);
  float r = vn(q) + 0.5 * vn(q * 2.3 - uTime * 0.6), f = pow(1.0 - abs(d.y), 3.0);
  vec3 bed = vec3(0.045, 0.05, 0.034) * (0.6 + dot(uHaze, vec3(0.5))), sky = mix(uZenith, uHaze, 0.55 + 0.35 * f);
  vec3 c = mix(bed, sky, clamp(0.12 + 0.6 * f + 0.22 * (r - 0.75), 0.0, 1.0));
  c += uHaze * 0.6 * smoothstep(1.18, 1.36, r);
  gl_FragColor = vec4(throughAir(c, vP), 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`});signs;plants=function(){let e=(e,t)=>{let n=new t5,r=+!!t;if(e===`oak`){if(c5(n,9.5,.3,t?7:3,n5),(t?[[0,12.4,0,3.6,3.1],[2.5,10.4,.7,2.7,2.2],[-2.2,10.9,1.4,2.8,2.3],[.5,10.1,-2.6,2.6,2.1],[-1,14.6,-.7,2.4,2]]:[[0,12.7,0,3.9,3.5],[2.2,10.5,.2,3,2.3],[-1.9,10.8,.3,3,2.4]]).forEach((e,t)=>a5(n,e[0],e[1],e[2],e[3],e[4],r,11+t,8,16.5)),t)for(let[e,t]of[[1.6,.5],[-1.5,.9],[.3,-1.6]])n.quad([0,6.2,-.08],[0,6.2,.08],[e,9.6,t+.08],[e,9.6,t-.08],n5),n.quad([-.08,6.2,0],[.08,6.2,0],[e+.08,9.6,t],[e-.08,9.6,t],n5)}else if(e===`poplar`)c5(n,14.5,.27,t?7:3,r5),(t?[[0,13.2,0,2.7,2.9],[.6,16.9,.4,2.5,2.9],[-.7,20,-.3,1.8,2.5],[-1.4,14.9,.9,1.9,2],[1.4,14.2,-1,1.9,1.9]]:[[0,14,0,2.9,3.5],[0,18.4,0,2.3,3.5]]).forEach((e,t)=>a5(n,e[0],e[1],e[2],e[3],e[4],r,31+t,10.5,21.5));else if(e===`pine`)c5(n,17,.24,t?6:3,[.15,.095,.06]),(t?[[9.6,2.6,1],[12.1,2.9,1.05],[14.5,2.3,1],[16.6,1.8,1],[18.3,1,1.1]]:[[11,2.8,1.5],[14.3,2.4,1.5],[17.3,1.4,1.6]]).forEach(([e,t,i],a)=>a5(n,(o1(a,1,5)-.5)*1.1,e,(o1(a,2,5)-.5)*1.1,t,i,r,51+a,8.5,18.5,.5));else if(e===`hemlock`){c5(n,13,.24,t?6:3,n5);let e=t?6:3;for(let r=0;r<e;r++){let i=r/e;o5(n,1.6+12.6*i,t?4.2:6.6,3.5*(1-i)+.5,t?9:6,r+1,G(.65,1.15,i))}}else e===`shrub`?(t?[[0,.75,0,1.15,.95],[.95,.6,.35,.85,.75],[-.75,.6,.6,.9,.75]]:[[0,.7,0,1.45,1]]).forEach((e,r)=>a5(n,e[0],e[1],e[2],e[3],e[4],t&&r===0?1:0,71+r,-.1,1.6)):e===`rock`?a5(n,0,.25,0,1,.75,r,91,-.3,1,.55):e===`stand`?s5(n,t?7:5):a5(n,0,11,0,7.2,6.8,+!!t,95,5,17,.42);return i5(n)};return Sx.map(t=>({near:e(t,!0),far:e(t,!1),plain:function(e){let t=new t5,n=(e,n)=>{t.tri([-.3,-.6,0],[.3,-.6,0],[0,e,0],n),t.tri([0,-.6,-.3],[0,-.6,.3],[0,e,0],n)};if(e===`oak`)n(10,n5),a5(t,.1,11.9,.1,4.4,4,0,11,8,16.5);else if(e===`poplar`)n(12,r5),a5(t,0,16,0,2.9,5.8,0,31,10.5,21.5);else if(e===`pine`)n(17,[.15,.095,.06]),a5(t,.2,11.4,-.2,2.9,1.9,-1,51,8.5,18.5,.4),a5(t,-.1,15.8,.1,2.2,2.5,-1,53,8.5,18.5,.4);else if(e===`hemlock`)o5(t,1.6,9,3.6,5,1,.75),o5(t,7.6,7.6,2.2,5,3,1.05);else if(e===`clump`)a5(t,0,11,0,7.2,6.8,-1,95,5,17,.42);else if(e===`stand`)s5(t,4);else return null;return i5(t)}(t)}))}();region=`appalachia`;venue=null;grasses={appalachia:l5(!1),sierra:l5(!1,[.8,.6,.27]),circuit:l5(!1),strip:l5(!1,[.7,.58,.34])};flowers={appalachia:l5(!0),sierra:l5(!0,[.3,.3,.11]),circuit:l5(!0),strip:l5(!0,[.3,.3,.11])};tarmac;courses;boards=null;constructor(e){this.tarmac=S3(function(){let e=new Sl({vertexColors:!0});return e.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec4 aLane; varying vec4 vLane;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vLane = aLane;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec4 vLane;
float hash(vec2 p) { p = fract(p * vec2(0.1031, 0.1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
float vnoise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }
float stripe(float d, float w) { float a = fwidth(d) + 1e-4; return (1.0 - smoothstep(w - a, w + a, abs(d))) * min(1.0, w / a * 1.5); }`).replace(`#include <color_fragment>`,`#include <color_fragment>
{
  float n = vLane.x, s = vLane.y, h = vLane.z, st = vLane.w, an = abs(n);
  float near = 1.0 - smoothstep(0.02, 0.6, fwidth(n));
  // With four lanes, each side of the middle is two lanes wide
  float four = step(5.4, h), off = four > 0.5 ? abs(abs(an - h * 0.5) - h * 0.25) : abs(an - h * 0.5);
  float wob = 0.10 * (vnoise(vec2(s * 1.3, n > 0.0 ? 3.0 : 9.0)) - 0.5);
  float edge = h + wob;
  float grain = mix(0.5, vnoise(vec2(n, s) * 22.0), near), patches = vnoise(vec2(n * 0.7 + 7.0, s * 0.16));
  vec3 road = vec3(0.066, 0.066, 0.070) * (0.78 + 0.30 * grain + 0.30 * patches);
  // Wheel tracks polished darker
  road *= 1.0 - 0.14 * exp(-pow((off - 0.75) / 0.28, 2.0));
  vec3 gravel = vec3(0.27, 0.245, 0.205) * (0.6 + 0.8 * mix(0.5, vnoise(vec2(n, s) * 14.0), near));
  float wear = 0.55 + 0.45 * vnoise(vec2(n * 9.0, s * 2.1));
  if (st > 0.5) {
    float line = st > 1.5 ? stripe(an - 0.10, 0.05) : stripe(n, 0.05) * step(fract(s / 12.0), 0.3);
    road = mix(road, vec3(0.60, 0.40, 0.04), line * wear);
    road = mix(road, vec3(0.62), stripe(an - (h - 0.18), 0.05) * wear * step(3.15, h));
    road = mix(road, vec3(0.62), four * stripe(an - h * 0.5, 0.05) * step(fract(s / 12.0), 0.3) * wear);
  }
  float onGravel = smoothstep(edge - 0.03, edge + 0.03, an);
  float onGrass = smoothstep(h + 0.55, h + 1.05, an + 0.5 * (vnoise(vec2(n * 2.0, s * 0.9)) - 0.5));
  diffuseColor.rgb = mix(mix(road, gravel, onGravel), diffuseColor.rgb, onGrass);
}`)},e}()),this.courses={circuit:S3(n7(!1)),strip:S3(n7(!0))},this.sharp=Math.min(8,e.capabilities.getMaxAnisotropy()),this.group.updateMatrixWorld=()=>{};let t=function(e){let t=document.createElement(`canvas`);t.width=t.height=7*u5;let n=t.getContext(`2d`);Ty.forEach((e,t)=>{n.save(),n.translate(t%7*u5,Math.floor(t/7)*u5),n.beginPath(),n.rect(0,0,u5,u5),n.clip(),function(e,t){let n=(t,n)=>{t&&(e.translate(u5,0),e.scale(-1,1)),n()};if(t.startsWith(`limit`))_5(e,26,2,204,252,p5,f5),v5(e,[`SPEED`,`LIMIT`],48,48,46),v5(e,[t.slice(5)],122,184,0);else if(t.startsWith(`adv`))_5(e,14,14,228,228,d5,f5,18),v5(e,[t.slice(3)],128,104,0),v5(e,[`M.P.H.`],44,200,0);else if(t===`passahead`)_5(e,10,24,236,208,p5,f5,10),v5(e,[`PASSING`,`LANES`,`1/4 MILE`],50,74,54,f5,200);else if(t===`keepright`)_5(e,26,2,204,252,p5,f5),v5(e,[`KEEP`,`RIGHT`,`EXCEPT`,`TO PASS`],44,46,54,f5,176);else if(t===`nextmile`)_5(e,6,58,244,140,d5,f5,14),v5(e,[`NEXT`,`2 MILES`],52,102,54,f5,210);else if(t.startsWith(`name`))_5(e,2,92,252,72,m5,p5,8),v5(e,[Ey[+t.slice(4)]],40,130,0,p5,222);else if(t===`stop`){e.fillStyle=p5;for(let[t,n]of[[126,p5],[116,h5]]){e.fillStyle=n,e.beginPath();for(let n=0;n<8;n++)e.lineTo(128+t*Math.cos((n+.5)*Math.PI/4),128+t*Math.sin((n+.5)*Math.PI/4));e.fill()}v5(e,[`STOP`],86,132,0,p5)}else if(t.startsWith(`chev`))n(t===`chevL`,()=>{_5(e,30,4,196,248,d5,d5),e.fillStyle=f5,e.beginPath();for(let[t,n]of[[58,22],[120,22],[200,128],[120,234],[58,234],[136,128]])e.lineTo(t,n);e.fill()});else if(function(e){e.save(),e.translate(u5/2,u5/2),e.rotate(Math.PI/4),_5(e,-86,-86,172,172,d5,f5,14),e.restore()}(e),t===`turnL`||t===`turnR`)n(t===`turnL`,()=>y5(e,`M96 200 L96 122 Q96 104 114 104 L152 104`,[152,104],Math.PI/2));else if(t===`curveL`||t===`curveR`)n(t===`curveL`,()=>y5(e,`M104 204 L104 160 Q104 122 142 92`,[140,94],.86));else if(t===`hairL`||t===`hairR`)n(t===`hairL`,()=>y5(e,`M90 204 L90 112 A36 36 0 0 1 162 112 L162 142`,[162,142],Math.PI));else if(t===`winding`)y5(e,`M128 212 C92 186 100 168 128 152 C158 134 156 118 128 102 L128 78`,[128,78],0,16);else if(t===`sideL`||t===`sideR`)n(t===`sideL`,()=>{e.strokeStyle=f5,e.lineWidth=20,e.stroke(new Path2D(`M116 200 L116 56`)),e.lineWidth=16,e.stroke(new Path2D(`M116 128 L186 128`))});else if(t===`laneends`)v5(e,[`LANE`,`ENDS`,`MERGE LEFT`],38,86,42,f5,150);else if(t===`rocks`)v5(e,[`FALLEN`,`ROCKS`],44,106,48,f5,170);else if(t===`grade`){e.fillStyle=f5,e.beginPath(),e.moveTo(62,106),e.lineTo(196,168),e.lineTo(62,168),e.fill(),e.save(),e.translate(128,104),e.rotate(.43),e.fillRect(-34,-26,42,30),e.fillRect(12,-14,20,18);for(let t of[-22,0,24])e.beginPath(),e.arc(t,8,8,0,7),e.fill();e.restore(),v5(e,[`9%`],40,196,0)}else t===`ice`?v5(e,[`BRIDGE`,`ICES`,`BEFORE`,`ROAD`],33,72,38,f5,130):t===`deer`&&(e.fillStyle=f5,e.fill(new Path2D(`M66 150 L92 122 L140 116 L160 92 L156 74 L166 82 L170 66 L176 84 L192 74 L182 90 L192 100 L176 104 L164 132 L150 144 L172 166 L164 172 L138 150 L112 148 L96 162 L104 192 L95 194 L84 162 L64 190 L56 186 L76 152 Z`)))}(n,e),n.restore()});let r=new rl(t);return r.colorSpace=ft,r.anisotropy=Math.min(8,e.capabilities.getMaxAnisotropy()),r.generateMipmaps=!0,r}(e);this.signs=S3(new Sl({map:t,emissiveMap:t,emissive:0xffffff,emissiveIntensity:0,alphaTest:.5}));for(let e=0;e<2;e++){let e=new Worker(new URL(new URL(`worker-BxXJvynR.js`,import.meta.url).href,``+import.meta.url),{type:`module`});e.onmessage=({data:e})=>this.receive(e),this.workers.push(e)}}sharp;set signGlow(e){this.signs.emissiveIntensity=e,this.boards&&(this.boards.emissiveIntensity=e)}lettering(){if(this.boards)return this.boards;let e=document.createElement(`canvas`);e.width=e.height=b5,function(e){for(let[t,n]of Object.entries(x5)){if(e.save(),e.translate(n.x,n.y),e.beginPath(),e.rect(0,0,n.w,n.h),e.clip(),e.fillStyle=n.back,e.fillRect(0,0,n.w,n.h),t===`finish`){e.fillStyle=n.ink;for(let t=0;t<32;t++)for(let n=0;n<4;n++)(t+n)%2&&e.fillRect(t*32,n*32,32,32)}e.fillStyle=n.ink,e.textAlign=`center`,e.textBaseline=`middle`,e.font=`700 ${n.size}px ${S5}`,n.lines.forEach((t,r)=>e.fillText(t,n.w/2,n.h/2+4+(r-(n.lines.length-1)/2)*n.size,n.w*.92)),n.w===256&&(e.strokeStyle=n.ink,e.lineWidth=7,e.strokeRect(10,10,n.w-20,n.h-20)),e.restore()}}(e.getContext(`2d`));let t=new rl(e);return t.colorSpace=ft,t.anisotropy=this.sharp,this.boards=S3(new Sl({map:t,emissiveMap:t,emissive:0xffffff,emissiveIntensity:this.signs.emissiveIntensity}))}reset(e,t){this.venue=hv(t),this.region=t,this.gen++,this.busy=0;for(let e of this.tiles.values())this.dropTile(e);for(let e of this.ribbons.values())this.dropStrip(e);this.tiles.clear(),this.ribbons.clear(),this.used.length=0,this.landed=0;for(let n of this.workers)n.postMessage({seed:e,region:t,gen:this.gen})}drop(e){e&&(this.group.remove(e),e.geometry.deleteAttribute(`position`),e.geometry.setIndex(null),e.geometry.dispose())}dropTile(e){this.drop(e.mesh);for(let t of new Set([...e.near,...e.far]))this.group.remove(t),t.dispose();e.near=[],e.far=[],e.trunks=[],e.veil=[]}dropStrip(e){this.drop(e.mesh);for(let t of e.parts)this.group.remove(t),t.geometry.dispose();for(let t of e.tufts)this.group.remove(t),t.dispose()}plant(e,t,n){let r=e.mesh.geometry.boundingSphere.clone();r.radius+=24,e.level<2&&(e.veil=function(e,t,n){let r=[],i=0;return Sx.forEach((a,o)=>{for(let s=0;s<e.counts[o];s++,i++){let o=e.matrix,s=i*16,c=Math.hypot(o[s],o[s+2]),l=o[s+5],u=o[s+12]+t,d=o[s+14]+n,f=o[s+13];a===`shrub`?r.push({x:u,z:d,r:1.3*c,y0:f-1,y1:f+1.65*l}):a===`rock`?r.push({x:u,z:d,r:.9*c,y0:f-1,y1:f+l}):(a===`oak`||a===`poplar`||a===`pine`||a===`hemlock`)&&(r.push({x:u,z:d,r:.3*c,y0:f,y1:f+9*l}),a===`hemlock`&&r.push({x:u,z:d,r:2.8*c,y0:f+1.6*l,y1:f+11*l}))}}),r}(t,e.ix*n,e.iz*n)),this.thin&&e.level>0&&(t=function(e){let t=e.counts.map(e=>Math.ceil(e/2)),n=t.reduce((e,t)=>e+t,0),r=new Float32Array(n*16),i=new Float32Array(n*3),a=0,o=0;return e.counts.forEach(t=>{for(let n=0;n<t;n+=2,o++){r.set(e.matrix.subarray((a+n)*16,(a+n+1)*16),o*16),i.set(e.tint.subarray((a+n)*3,(a+n+1)*3),o*3);for(let e of[0,2,8,10])r[o*16+e]*=1.25}a+=t}),{matrix:r,tint:i,counts:t}}(t));let i=0;Sx.forEach((a,o)=>{let s=t.counts[o];if(!s)return;let c=new mc(t.matrix.subarray(i*16,(i+s)*16),16),l=new mc(t.tint.subarray(i*3,(i+s)*3),3),u=(t,i)=>{let a=new Sc(t,this.leaves,0);a.instanceMatrix=c,a.instanceColor=l,a.count=s,a.boundingSphere=r,a.visible=!1,a.castShadow=i,a.receiveShadow=i,a.matrixAutoUpdate=!1,this.group.add(a),(i?e.near:e.far).push(a),this.position(a,e.ix*n,e.iz*n)};e.level===0&&u(this.plants[o].near,!0);let d=e.level===0||e.level===2||a===`oak`&&this.region===`sierra`?this.plants[o].far:this.plants[o].plain;if(d&&u(d,!1),e.level===0&&C5[a])for(let r=i;r<i+s;r++){let i=r*16,o=Math.hypot(t.matrix[i],t.matrix[i+2]),s=t.matrix[i+13];e.trunks.push({x:t.matrix[i+12]+e.ix*n,z:t.matrix[i+14]+e.iz*n,r:C5[a]*o,y0:s,y1:s+(a===`rock`?.9*o:8)})}i+=s})}furnish(e,t){let n=t=>{this.group.add(t),this.position(t,e.ox,e.oz)},r=(t,n)=>{let r=new ho;for(let[e,n,i]of t)r.setAttribute(e,new wa(n,i));let i=new dc(r,n);return e.parts.push(i),i};if(t.pos.length&&(e.props=r([[`position`,t.pos,3],[`normal`,t.nor,3],[`color`,t.col,3],[`aGlow`,t.glow,1]],this.built),e.props.castShadow=e.props.receiveShadow=!0,n(e.props)),t.face.length&&(e.faces=r([[`position`,t.face,3],[`normal`,t.faceNor,3],[`uv`,t.uv,2]],this.venue?this.lettering():this.signs),e.faces.receiveShadow=!0,n(e.faces)),t.waterIndex.length){let e=r([[`position`,t.water,3]],this.water);e.geometry.setIndex(new wa(t.waterIndex,1)),n(e)}e.solids=t.solids;let i=t.tufts,a=new ar,o=new un,s=new V(0,1,0),c=new V,l=new V,u=new hi;for(let t of[!1,!0]){let r=[];for(let e=0;e<i.length;e+=6)i[e+5]>0===t&&r.push(e);if(!r.length)continue;let d=new Sc((t?this.flowers:this.grasses)[this.region],this.blades,r.length);r.forEach((e,n)=>{d.setMatrixAt(n,a.compose(c.set(i[e],i[e+1],i[e+2]),o.setFromAxisAngle(s,i[e+4]),l.setScalar(i[e+3]*(t?1.25:1))));let r=w5[this.region][i[e+5]];d.setColorAt(n,u.setRGB(r[0],r[1],r[2]))}),d.receiveShadow=!0,d.visible=!1,e.tufts.push(d),n(d)}}near(e,t,n){n.length=0;let r=r=>{for(let i of r)Math.abs(i.x-e)<8+i.r&&Math.abs(i.z-t)<8+i.r&&n.push(i)};for(let n=Math.floor((e-8)/128);n<=Math.floor((e+8)/128);n++)for(let e=Math.floor((t-8)/128);e<=Math.floor((t+8)/128);e++){let t=this.tiles.get(`0/${n}/${e}`);t&&r(t.trunks)}for(let n of this.ribbons.values())Math.abs(n.ox-e)<220&&Math.abs(n.oz-t)<220&&r(n.solids);return n}veil(e,t,n,r){r.length=0;let i=i=>{for(let a of i)Math.hypot(a.x-e,a.z-t)<n+a.r&&r.push(a)};for(let a=Math.floor((e-n)/128);a<=Math.floor((e+n)/128);a++)for(let o=Math.floor((t-n)/128);o<=Math.floor((t+n)/128);o++){let s=this.tiles.get(`0/${a}/${o}`);if(s?.mesh){i(s.veil);continue}let c=this.tiles.get(`1/${a>>1}/${o>>1}`);if(c)for(let i of c.veil)Math.floor(i.x/128)===a&&Math.floor(i.z/128)===o&&Math.hypot(i.x-e,i.z-t)<n+i.r&&r.push(i)}for(let r of this.ribbons.values())Math.abs(r.ox-e)<220+n&&Math.abs(r.oz-t)<220+n&&i(r.solids);return r}knock(e,t,n){for(let r of this.ribbons.values()){let i=r.solids.indexOf(e);if(i<0)continue;r.solids.splice(i,1);let a=Math.cos(1.42),o=Math.sin(1.42),s=e.x-r.ox,c=e.z-r.oz;for(let[i,l]of[[r.props,e.v],[r.faces,e.f]]){if(!i||!l)continue;let r=i.geometry.getAttribute(`position`);for(let i=l[0];i<l[1];i++){let l=r.getX(i)-s,u=r.getY(i)-e.y0,d=r.getZ(i)-c,f=l*t+d*n,p=f*a+u*o;r.setXYZ(i,s+l+(p-f)*t,e.y0+.12+Math.max(0,u*a-f*o),c+d+(p-f)*n)}r.needsUpdate=!0}return}}receive(e){if(e.gen!==this.gen)return;this.busy--,this.looked.x=1e9;let t=new ho;if(t.setAttribute(`position`,new wa(e.pos,3)),t.setAttribute(`normal`,new wa(e.nor,3)),t.setAttribute(`color`,new wa(e.col,3)),e.key){let n=this.tiles.get(e.key);if(!n)return;let r=128<<n.level;t.setIndex(this.index),t.boundingSphere=new io(new V(r/2,(e.low+e.high)/2,r/2),Math.hypot(r*.7072,(e.high-e.low)/2)),n.mesh=new dc(t,this.ground),n.heights=e.heights??null,n.low=e.low,n.high=e.high,n.mesh.visible=!1,n.mesh.receiveShadow=n.level<2,this.group.add(n.mesh),this.position(n.mesh,n.ix*r,n.iz*r),e.trees&&this.plant(n,e.trees,r)}else{let n=this.ribbons.get(e.chunk);if(!n)return;t.setAttribute(`aLane`,new wa(e.lane,4)),t.setIndex(new wa(e.index,1)),e.zone&&t.setAttribute(`aZone`,new wa(e.zone,2)),n.mesh=new dc(t,this.venue?this.courses[this.venue.course]:this.tarmac),n.ox=e.ox,n.oz=e.oz,n.mesh.receiveShadow=!0,this.group.add(n.mesh),this.position(n.mesh,n.ox,n.oz),e.props&&this.furnish(n,e.props)}}position(e,t,n){e.matrixAutoUpdate=!1,e.position.set(t-this.origin.x,0,n-this.origin.z),e.updateMatrix(),e.updateMatrixWorld(!0)}rebase(e,t){this.origin={x:Math.round(e/256)*256,z:Math.round(t/256)*256};for(let e of this.tiles.values())for(let t of[e.mesh,...e.near,...e.far])t&&this.position(t,e.ix*(128<<e.level),e.iz*(128<<e.level));for(let e of this.ribbons.values())for(let t of[e.mesh,...e.parts,...e.tufts])t&&this.position(t,e.ox,e.oz)}ask(e,t,n){this.busy++,this.workers[Math.abs(n)%this.workers.length].postMessage({...e,s:t,gen:this.gen})}tile(e,t,n){let r=`${e}/${t}/${n}`,i=this.tiles.get(r);return i||this.tiles.set(r,i={key:r,level:e,ix:t,iz:n,mesh:null,heights:null,asked:!1,seen:0,low:0,high:0,near:[],far:[],trunks:[],veil:[]}),i.seen=this.frame,i}update(e,t,n,r){this.frame++;let i=this.looked;if(Math.hypot(e-i.x,t-i.y,n-i.z)<2&&this.frame-i.frame<20)return;this.looked={x:e,y:t,z:n,frame:this.frame},this.horizon.look(e,t,n,(e,t)=>this.height(e,t)),Math.hypot(e-this.origin.x,n-this.origin.z)>1024&&this.rebase(e,n);let a=Math.max(0,Math.round(r/500)*500),o=[];for(let e of this.tiles.values())if(e.mesh){e.mesh.visible=!1;for(let t of e.near)t.visible=!1;for(let t of e.far)t.visible=!1}let s=this.used;this.used=[];let c=(t,r,i)=>{let a=128<<t,s=Math.max(r*a-e,0,e-(r+1)*a),l=Math.max(i*a-n,0,n-(i+1)*a),u=Math.hypot(s,l);if(u>T5)return!0;let d=this.tile(t,r,i);if(!d.mesh&&!d.asked&&o.push({t:d,d:u+(6-t)*(t===0?0:40)}),t>0&&u<a*this.split){let e=[0,1,2,3].map(e=>[t-1,r*2+(e&1),i*2+(e>>1)]);if(e.map(([e,t,n])=>{let r=this.tile(e,t,n);return!r.mesh&&!r.asked&&o.push({t:r,d:u}),!!r.mesh}).every(Boolean)){for(let[t,n,r]of e)c(t,n,r);return!0}}if(d.mesh&&this.used.push(d),d.mesh&&!this.horizon.hides(r*a,i*a,a,d.high+25)&&(d.mesh.visible=!0,t<=this.woods))for(let e of t===0&&u<this.fullTrees?d.near:d.far)e.visible=!0;return!!d.mesh},l=4096;for(let t=Math.floor((e-T5)/l);t<=Math.floor((e+T5)/l);t++)for(let e=Math.floor((n-T5)/l);e<=Math.floor((n+T5)/l);e++)c(5,t,e);if((this.used.length!==s.length||this.used.some((e,t)=>e!==s[t]))&&this.landed++,this.venue)this.lap(this.venue,e,n,r);else{let e=Math.max(0,Math.floor((r-E5)/96)),t=Math.floor((r+e7)/96),n=Math.floor(r/96);for(let[r,i]of this.ribbons)if(r<e-2||r>t+2)this.dropStrip(i),this.ribbons.delete(r);else for(let e of i.tufts)e.visible=Math.abs(r-n)<=1||r===n+2;for(let r=0;r<=t-e&&this.busy<8;r++)for(let i of[n+r,n-r])i>=e&&i<=t&&!this.ribbons.has(i)&&(this.ribbons.set(i,{mesh:null,ox:0,oz:0,parts:[],tufts:[],props:null,faces:null,solids:[]}),this.ask({chunk:i},a,i))}o.sort((e,t)=>e.d-t.d);for(let{t:e}of o){if(this.busy>=8)break;e.asked||(e.asked=!0,this.ask({key:e.key,level:e.level,ix:e.ix,iz:e.iz},a,e.ix+e.iz))}if(this.frame-this.swept>120&&(this.swept=this.frame))for(let[e,t]of this.tiles)this.frame-t.seen>900&&(this.dropTile(t),this.tiles.delete(e))}lap(e,t,n,r){let i=e.lap/96,a=Math.floor(r/96)%i,o=e.course===`strip`?2600:2200,s=[];for(let r=0;r<i;r++){let c=(r*96+48)/2*20,l=Math.hypot(e.cells[c+0]-t,e.cells[c+1]-n),u=this.ribbons.get(r),d=Math.min((r-a+i)%i,(a-r+i)%i);if(!u)l<o&&s.push({c:r,d:d<5?d:l});else if(l>o+300)this.dropStrip(u),this.ribbons.delete(r);else{for(let e of u.tufts)e.visible=l<190;u.props&&(u.props.castShadow=l<260)}}s.sort((e,t)=>e.d-t.d);for(let{c:e}of s){if(this.busy>=8)break;this.ribbons.set(e,{mesh:null,ox:0,oz:0,parts:[],tufts:[],props:null,faces:null,solids:[]}),this.ask({chunk:e},0,e)}}simple(e){if(e)for(let e of this.tiles.values())e.near.length&&e.near[0].visible&&this.swapped.push(e);for(let t of this.swapped){for(let n of t.near)n.visible=!e;for(let n of t.far)n.visible=e}e||(this.swapped.length=0)}swapped=[];used=[];landed=0;land(){let e=[];for(let t of this.used)t.mesh&&e.push(t.mesh);for(let t of this.ribbons.values())t.mesh&&e.push(t.mesh);return e}swept=0;height(e,t){let n=Math.floor(e/128),r=Math.floor(t/128),i=this.tiles.get(`0/${n}/${r}`);return i?.heights?function(e,t,n){let r=W(t/4,0,31.999999),i=W(n/4,0,31.999999),a=Math.floor(r),o=Math.floor(i),s=r-a,c=i-o,l=o*33+a,u=e[l],d=e[l+1],f=e[l+33],p=e[l+33+1];return s+c<1?u+(d-u)*s+(f-u)*c:p+(f-p)*(1-s)+(d-p)*(1-c)}(i.heights,e-n*128,t-r*128):null}ready(e,t,n){let r=this.venue?this.venue.lap/96:1/0,i=Math.floor(n/96),a=e=>!!this.ribbons.get(this.venue?e%r:e)?.mesh;return this.height(e,t)!==null&&a(i)&&a(i+1)}get counts(){return{tiles:this.tiles.size,ribbons:this.ribbons.size,busy:this.busy}}};function n7(e){let t=new Sl({vertexColors:!0});return t.customProgramCacheKey=()=>e?`strip`:`circuit`,t.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec4 aLane; attribute vec2 aZone; varying vec4 vLane; varying vec2 vZone;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vLane = aLane; vZone = aZone;`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec4 vLane; varying vec2 vZone;
float hash(vec2 p) { p = fract(p * vec2(0.1031, 0.1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
float vnoise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }
float stripe(float d, float w) { float a = fwidth(d) + 1e-4; return (1.0 - smoothstep(w - a, w + a, abs(d))) * min(1.0, w / a * 1.5); }`).replace(`#include <color_fragment>`,`#include <color_fragment>
{
  float n = vLane.x, s = vLane.y, h = vLane.z, t = abs(n) - h;
  float near = 1.0 - smoothstep(0.02, 0.6, fwidth(n));
  float grain = mix(0.5, vnoise(vec2(n, s) * 24.0), near), patches = vnoise(vec2(n * 0.35 + 7.0, s * 0.045));
  vec3 road = vec3(0.078, 0.078, 0.083) * (0.80 + 0.28 * grain + 0.24 * patches);
  // Paving joints, one to each width of the machine
  road *= 1.0 - 0.10 * stripe(fract((n + h) / 4.0 + 0.5) - 0.5, 0.008);
  ${e?`
  // Rubber laid down off the line, two tracks to a lane, thinning out down the strip
  float u = mod(s, ${8064 .toFixed(1)}) - ${pv.start.toFixed(1)}, lane = abs(abs(n) - 4.5);
  float laid = smoothstep(-14.0, 2.0, u) * (0.35 + 0.65 * exp(-max(u, 0.0) / 140.0)) * (1.0 - smoothstep(420.0, 900.0, u));
  road = mix(road, vec3(0.020), laid * 0.85 * exp(-pow((lane - 0.8) / 0.42, 2.0)) * (0.75 + 0.25 * vnoise(vec2(n * 9.0, s * 0.4))));
  road = mix(road, vec3(0.62), stripe(n, 0.09) * 0.9);
  road = mix(road, vec3(0.62), stripe(t + 0.2, 0.08) * 0.9);`:`
  // Rubber along the line everybody takes
  float off = (n - vLane.w) / 1.5;
  road *= 1.0 - 0.36 * exp(-off * off) * (0.7 + 0.3 * vnoise(vec2(n * 5.0, s * 0.12)));
  road = mix(road, vec3(0.64), stripe(t + 0.1, 0.075) * 0.92);`}
  float paved = max(vZone.x, 0.0);
  vec3 apron = vec3(0.118, 0.117, 0.118) * (0.78 + 0.30 * grain + 0.24 * patches);
  road = mix(road, apron, smoothstep(-0.02, 0.02, t));
  vec3 gravel = vec3(0.43, 0.375, 0.29) * (0.62 + 0.76 * mix(0.5, vnoise(vec2(n, s) * 15.0), near)) * (0.92 + 0.16 * vnoise(vec2(n * 0.8, s * 0.35)));
  vec3 grass = diffuseColor.rgb * (0.80 + 0.40 * mix(0.5, vnoise(vec2(n, s) * 9.0), near)) * ${e?`(0.92 + 0.16 * smoothstep(0.42, 0.5, vnoise(vec2(n, s) * 0.8)))`:`(0.93 + 0.12 * step(0.5, fract(s / 14.0)))`};
  float rag = 0.16 * (vnoise(vec2(s * 1.1, n > 0.0 ? 3.0 : 9.0)) - 0.5), e = max(fwidth(t), 0.02);
  float onGravel = smoothstep(paved - e, paved + e, t + rag), onGrass = smoothstep(paved + vZone.y - e, paved + vZone.y + e, t + rag * 1.6);
  diffuseColor.rgb = mix(mix(road, gravel, onGravel * step(0.4, vZone.y)), grass, onGrass);
}`)},t}var X=e=>document.getElementById(e),r7=new URLSearchParams(location.search),Z=function(){try{return{...s8,traction:localStorage.getItem(`traction`)??s8.traction,...JSON.parse(localStorage.getItem(`backroad`)??`{}`)}}catch{return{...s8}}}(),i7=t3(r7.get(`region`)??(r7.has(`seed`)?`appalachia`:Z.region)),a7=()=>{let{words:e}=e3[i7];return e[Math.floor(Math.random()*e.length)]};Tb&&!(r7.get(`car`)in y1)&&r7.set(`car`,`kessel`),await E6(Tb?[r7.get(`car`)]:void 0);var o7=new r1({antialias:!0,powerPreference:`high-performance`,reversedDepthBuffer:!0});document.body.prepend(o7.domElement);var s7=new _i,c7=new dd(62,1,.08,9e3);Tb&&!o7.capabilities.reversedDepthBuffer&&(c7.near=.25),o7.shadowMap.enabled=!0,o7.shadowMap.type=1,o7.toneMapping=4;var l7=new t7(o7),u7=new xx(s7),d7=new rx;s7.add(l7.group),r7.has(`t`)&&(u7.hour=+r7.get(`t`));var f7=new pd(0xfff1d8,0,210,.82,.85,1.3);s7.add(f7,f7.target);var p7=null,m7=!1,h7=0,g7=[],_7=[],v7=()=>{o7.setSize(innerWidth,innerHeight),c7.aspect=innerWidth/innerHeight,c7.updateProjectionMatrix()};addEventListener(`resize`,v7),v7();var y7=new ci,b7=new bb;s7.add(y7),c7.layers.enable(1);var x7=null,S7=r7.get(`view`)===`out`,C7=0,w7=.6,T7=!Tb,E7=!1,e9=.42,t9=-.2,n9=-1e9,r9=new h8,i9=!1,a9=e=>{let t=c7.aspect<1.2?Math.min(100,Math.atan(Math.tan(e*Math.PI/360)*(1.2/c7.aspect))*360/Math.PI):e;c7.fov!==t&&(c7.fov=t,c7.updateProjectionMatrix())},o9={yaw:0,pitch:0,until:0,held:!1},s9=()=>{o9.until=0,o9.held=!1},c9=()=>E9?1/0:performance.now()+1e4,l9=0,u9=!1,d9=!0,f9=new f2,p9=new p6,m9=new c3,h9=new px;s7.add(p9.group,h9.group);var g9=new v8,_9=new ex(X(`board`)),v9=new nx;s7.add(v9.group);var y9=null,b9={...h0,walls:[0,0]},x9={throttle:0,brake:.6,steer:0,handbrake:1,clutch:1,up:!1,down:!1},S9=new g0;S9.volume=Z.volume,S9.quiet=Z.quiet,S9.steady=Tb;var C9=y1[r7.get(`car`)??`kessel`].engine,w9,T9,Q,E9=null,eS=Z.auto,tS=[`on`,`reduced`,`off`].find(e=>e===(r7.get(`tc`)??Z.traction))??`reduced`,nS=r7.get(`seed`)||a7(),$=!1,rS=!0,iS=new Float64Array(20),aS=Sy();function oS(e,t,n=i7){i7=Z.region=n,nS=t.trim()||a7(),(w9=new wv(nS,i7)).ensure(2e3),l7.reset(nS,i7),d7.reset(),h9.road=`${i7}/${nS}`,u7.dry=i7===`sierra`||i7===`strip`,u7.peaks.mesh.visible=!1,(i7===`sierra`||i7===`strip`)&&u7.peaks.build(nS,w9.macroHeading(0)),T9=new f4(new by(w9),(e,t)=>l7.height(e,t)??new Cy(w9,e,t,e,t,Math.max(0,T9.s-500),T9.s+500).at(e,t,aS).h),y9=w8(w9,g9),_9.open(w9.venue),sS();let r=w9.venue?w9.venue.lap*20:0,i=r7.has(`s`)?+r7.get(`s`)+r:w9.venue?w9.venue.grid.s+r:60;w9.ensure(i+2e3),rS=!0,f9.clear(),X(`fade`).classList.add(`on`),lS(e,i),r7.has(`s`)||cS()}function sS(){f9.every=Z.traffic&&!w9.venue?1300:0,w9.venue&&f9.clear()}function cS(){if(!(y9 instanceof x8))return!1;let{wheelbase:e,rear:t}=Q.spec;return T9.place(Q,y9.lineOf(T9.s)-.45-e*t,1),y9.jump(),lw(),!0}function lS(e,t=Math.max(30,T9.s),n=1){let r=Q?.engine??`off`;Q=new p0(y1[e]),Q.assists.auto=eS,Q.assists.stick=Z.stick,Q.assists.tc=tS,Q.engine=`off`,Q.startStop(r!==`off`),C9!==Q.spec.engine&&S9.setEngine(C9=Q.spec.engine),T9.place(Q,t,n),y9?.jump(),lw(),y9 instanceof x8&&Math.abs(y9.lineOf(t)-t)<6&&cS(),x7?.dispose(),x7=new Cb(Q.spec,b7),y7.add(x7.group),X(`specs`).innerHTML=`<h3>${Q.spec.name}</h3><dl>${function(e){let{card:t}=e,n=ny(e),r=e=>Math.round(e).toLocaleString(`en-US`);return[[`Layout`,t.layout],[`Engine`,t.engine],[`Power`,`${r(n.hp)} hp @ ${r(n.hpAt)}`],[`Torque`,`${r(n.lbft)} lb-ft @ ${r(n.lbftAt)}`],[`Redline`,`${r(e.redline)} rpm`],[`Gearbox`,ry(e)],[`Weight`,`${r(Math.round(t.curb*ey/10)*10)} lb`],[`0–60 mph`,`${t.sixty.toFixed(1)} s`],[`60–0 mph`,`${r(t.stop)} ft`],[`Top speed`,`${t.top} mph`]]}(Q.spec).map(([e,t])=>`<dt>${e}</dt><dd>${t}</dd>`).join(``)}</dl>`,X(`blurb`).textContent=Q.spec.blurb,cC(),uS()}var uS=()=>history.replaceState(null,``,`?${new URLSearchParams({...Object.fromEntries(r7),region:i7,seed:nS,car:Q.spec.id})}`),dS=0,fS=(e,t=2)=>{Tb||(X(`note`).textContent=e,X(`note`).hidden=!1,dS=performance.now()+t*1e3)},pS=new _3,mS=new m3(Z.keys),hS=()=>Z.mouse&&!Tb;pS.swing=Z.swing;var gS=new E4(e=>{if(!(e===`Escape`&&performance.now()-fC<400)){if(pS.live&&e!==`Escape`&&vC(),uC.key(e),uC.light(e,!0),e===`Escape`&&!rS&&!uC.active&&($?TS():ES()),S9.start(),e===`KeyX`&&!rS&&(E9&&$&&Q.engine!==`off`&&bS(!1),SS(Q.engine===`off`)),e===`KeyT`){let e=iw(`hold [ShiftLeft], then [BracketRight] up or [Quote] down`,`hold LB, then B up or X down`);Q.spec.manualOnly||xS(eS?`manual`:Q.spec.stick&&!Q.stick?`stick`:`auto`),$&&fS(Q.spec.manualOnly?`This one only comes with a clutch: ${e}`:eS?`Automatic`:Q.stick?`Manual with clutch: ${e}`:iw(`Manual: [BracketRight] up, [Quote] down`,`Manual: B up, X down`),Q.stick?4:2)}if(e===`KeyC`&&(tS=Q.assists.tc=tS===`on`?`reduced`:tS===`reduced`?`off`:`on`,Z.traction=tS,cC(),$&&fS({on:`Traction control on`,reduced:`Traction control reduced`,off:`Traction control off`}[tS])),!$)e!==`KeyA`&&e!==`KeyD`||uC.active||rS||lC(a3(Q.spec.id,e===`KeyD`?1:-1)),e===`KeyV`&&wS(!E7),e===`KeyW`&&Q.engine===`off`&&SS(!0);else{if(e===`KeyL`&&(p7=!(p7??u7.night>.15),fS(p7?`Headlights on`:`Headlights off`)),e===`Slash`&&(m7=!m7,fS(m7?`Time stopped at ${u7.clock}`:`Time moving`)),e===`KeyV`&&(i9?(i9=S7=!1,fS(`Driver's seat`,1.5)):o9.until?s9():S7&&E9?(i9=!0,r9.reset(),fS(iw(`Cinematic camera. [KeyV] for the driver's seat, [KeyH] hides the readout`,`Cinematic camera. RB for the driver's seat`),4)):S7=!S7),e===`KeyH`&&(X(`hud`).hidden=X(`board`).hidden=!(T7=!T7)),w9.venue||(X(`board`).hidden=!0),e===`KeyR`&&cS())return gS.clear();e===`KeyR`&&(y9?.jump(),T9.place(Q,Math.max(30,T9.s),yS()),lw()),e===`KeyM`&&(S9.muted=!S9.muted,fS(S9.muted?`Sound off`:`Sound on`)),e===`KeyN`&&_S(!Z.quiet),e===`Backquote`&&(X(`debug`).hidden=!X(`debug`).hidden),e===`KeyG`?bS(E9?E9 instanceof o4?!1:`race`:`calm`):E9&&/^(Key[ADS]|Arrow(Left|Right|Down)|Space)$/.test(e)&&bS(!1)}}});function _S(e){S9.quiet=Z.quiet=e,cC(),$&&fS(e?`Quiet exhaust`:`Open exhaust`)}var vS=r7.get(`auto`)===`race`?`race`:`calm`,yS=()=>(w9.at(T9.s,iS),Math.cos(iS[3])*Q.fwd[0]+Math.sin(iS[3])*Q.fwd[2]>=0?1:-1);function bS(e){let t=!!e;E9=e===`race`?new o4:e?new x2(+(r7.get(`pace`)??.6)):null,X(`pilot`).hidden=!t,X(`pilot`).textContent=e===`race`?`Autopilot: racing`:`Autopilot`,t?o9.until&&=c9():(s9(),i9=!1,gS.c.own=!1),t&&(gS.c.handbrake=0,Q.engine===`off`&&SS(!0)),_C();let n=hS()&&!rw.live?`brake`:`steer or brake`;fS(e===`race`?`Autopilot racing: the whole road, no speed limit. ${n[0].toUpperCase()}${n.slice(1)} to take over`:e?iw(`Autopilot on. [KeyG] again to race, ${n} to take over`,`Autopilot on. Y again to race, steer or brake to take over`):`You have the wheel`,t?4:2)}function xS(e){if(Q.spec.manualOnly)return cC();!(eS=Z.auto=Q.assists.auto=e===`auto`)&&Q.spec.stick&&(Z.stick=Q.assists.stick=e===`stick`),cC()}function SS(e){S9.start(),d9=e,l9=0,Q.startStop(e)}function CS(e){X(`fade`).classList.add(`on`),setTimeout(()=>{e(),rS||X(`fade`).classList.remove(`on`)},170)}function wS(e){CS(()=>{E7=e,X(`peek`).textContent=E7?`Look outside`:`Look inside`,e9=uC.active?.12:.42,t9=-.2})}function TS(){E9?o9.held=!1:s9(),$=gS.grab=!1,gS.clear(),document.body.classList.add(`menu`),X(`start`).hidden=!1,X(`go`).textContent=`Resume`,X(`seed`).value=nS,rC.value=Q.spec.id,cC(),_C(),X(`go`).focus()}function ES(){TC(null),$=gS.grab=!0,X(`start`).hidden=!0,document.body.classList.remove(`menu`),X(`hud`).hidden=!T7,X(`board`).hidden=!T7||!w9.venue,gS.clear(),uw=performance.now(),u9=!0,l9=0,Math.abs(Q.speed)<.6&&(Q.gear=1),d9&&SS(!0),_C()}var eC=(e,t,n)=>`${Math.abs(e*39.37).toFixed(1)} in ${e>=0?t:n}`,tC=X(`region`);for(let[e,t]of Object.entries(e3))tC.add(new Option(t.name,e));tC.addEventListener(`change`,()=>CS(()=>nC(t3(tC.value))));function nC(e){if(e===i7)return;let t=X(`seed`).value.trim(),n=e3[i7].words.includes(t);i7=e,w9&&r7.delete(`s`),oS(Q.spec.id,n?``:t,e),X(`seed`).value=nS}var rC=X(`car`);for(let e of Object.values(y1))rC.add(new Option(e.name,e.id));rC.value=r7.get(`car`)??`kessel`,X(`seed`).value=nS,rC.addEventListener(`change`,()=>CS(()=>lS(rC.value,void 0,yS())));function iC(e){Z.quality=e,aC(i8[e])}function aC(e){l7.split=e.split,l7.woods=e.woods,l7.thin=!!e.thin,o7.setPixelRatio(e.ratio>1?Math.min(devicePixelRatio,e.ratio):e.ratio),u7.shadows(e.shadow,e.box),d7.detail(e.hills,o7),l7.fullTrees=e.trees,b7.every=e.mirrors,v7()}var oC=(e,t)=>{let n=X(e);return n.addEventListener(`input`,()=>{t(n.value),cC()}),n},sC={hour:oC(`hour`,e=>{u7.hour=+e}),volume:oC(`volume`,e=>{S9.volume=Z.volume=+e,S9.muted=!1}),keen:oC(`keen`,e=>{rw.keen=Z.keen=+e}),steer:oC(`steer`,e=>{Z.mouse=e===`mouse`,TC(null)}),swing:oC(`swing`,e=>{pS.swing=Z.swing=+e}),exhaust:oC(`exhaust`,e=>_S(e===`quiet`)),box:oC(`box`,xS),tc:oC(`tcs`,e=>{tS=Z.traction=Q.assists.tc=e}),traffic:oC(`traffic`,e=>{Z.traffic=e===`light`,sS()}),quality:oC(`quality`,e=>{Z.picked=!0,iC(e)})};function cC(){tC.value=i7,X(`place`).textContent=e3[i7].blurb,X(`seed`).hidden=X(`seed-for`).hidden=!!e3[i7].closed,X(`traffic-for`).hidden=!!e3[i7].closed,sC.hour.value=String(u7.hour),sC.volume.value=String(Z.volume),sC.keen.value=String(Z.keen),X(`keen-now`).textContent=`${Math.round(Z.keen*100)}%`,sC.exhaust.value=Z.quiet?`quiet`:`open`,X(`stick`).hidden=X(`stick`).disabled=!Q.spec.stick;for(let e of sC.box.querySelectorAll(`option`))e.value!==`stick`&&(e.hidden=e.disabled=!!Q.spec.manualOnly);sC.box.value=Q.stick?`stick`:eS?`auto`:`manual`,sC.tc.value=tS,sC.traffic.value=Z.traffic?`light`:`none`,sC.quality.value=Z.quality,sC.steer.value=Z.mouse?`mouse`:`keys`,sC.swing.value=String(Z.swing),X(`swing-now`).textContent=`${Math.round(Z.swing*100)}%`,X(`swing-for`).hidden=X(`remap`).hidden=!Z.mouse,X(`keys`).hidden=Z.mouse,wC(),X(`hour-now`).textContent=u7.clock,X(`volume-now`).textContent=`${Math.round(Z.volume*100)}%`,c8(Z)}var lC=e=>CS(()=>{rC.value=e,lS(e,void 0,yS())}),uC=new s3(X(`intro`),{car:()=>Q,change:lC,region:()=>i7,travel:e=>{e!==i7&&CS(()=>nC(e))},inside:()=>E7,pad:()=>rw.live,auto:()=>eS&&!Q.stick,key:e=>hS()?f3(mS.of(e)):null,press:(e,t)=>gS.press(e,t),drive:()=>{d9=!0,m9.on=!0,CS(ES)}});function dC(){X(`start`).hidden=!0,E7=!1,uC.begin()}gS.onUp=e=>uC.light(e,!1),gS.mouse=pS,gS.job=e=>hS()&&($||uC.driving)?mS.job(e):e,X(`again`).addEventListener(`click`,dC),X(`peek`).addEventListener(`click`,()=>{wS(!E7),X(`peek`).blur()});var fC=-1e9,pC=0,mC=o7.domElement,hC=()=>document.pointerLockElement===mC,gC=()=>pS.live&&!hC()&&pC<3;function _C(){pS.live=hS()&&$&&!E9,document.body.classList.toggle(`mouse`,pS.live),pS.live?vC():hC()&&document.exitPointerLock()}function vC(){hC()||(mC.requestPointerLock?Promise.resolve(mC.requestPointerLock()).catch(()=>{pC++}):pC=3)}document.addEventListener(`pointerlockchange`,()=>{hC()?pC=0:pS.live&&(fC=performance.now(),TS())}),window.addEventListener(`mousemove`,e=>{if(pS.live&&!gC()){if(rw.live){if(Math.abs(e.movementX)<4)return;rw.live=!1}gS.key(`Look`)?aw(e.movementX,e.movementY):pS.move(e.movementX)}}),window.addEventListener(`mousedown`,e=>{$&&hS()&&e.target===mC&&(!E9||e.button)&&(e.preventDefault(),rw.live=!1,gC()?vC():gS.hit(`Mouse${e.button}`))}),window.addEventListener(`mouseup`,e=>{gS.lift(`Mouse${e.button}`),$&&hS()&&e.button>2&&e.preventDefault()}),window.addEventListener(`contextmenu`,e=>{$&&hS()&&e.preventDefault()});var yC=0;window.addEventListener(`wheel`,e=>{if(!$||!hS()||!e.deltaY||e.timeStamp-yC<60)return;yC=e.timeStamp;let t=e.deltaY<0?`WheelUp`:`WheelDown`;gS.hit(t),gS.lift(t)});var bC=null,xC=``,SC=!1,CC=new Map(l3.map(({code:e,what:t})=>{let n=document.createElement(`button`),r=document.createElement(`kbd`);return n.type=`button`,n.append(t,r),n.addEventListener(`click`,()=>TC(e)),X(`jobs`).append(n),[e,r]}));function wC(){for(let[e,t]of CC)t.textContent=bC===e?`Press a key…`:f3(mS.of(e)),t.classList.toggle(`asking`,bC===e);X(`standard`).hidden=!mS.changed}function TC(e){bC=e,wC()}function EC(e,t){if(e.preventDefault(),e.stopImmediatePropagation(),t===`Escape`)return TC(null);if(p3(t))return fS(`${f3(t)||`That key`} belongs to the browser. Choose another, or Esc to leave it`,3);let n=mS.set(bC,t);bC=null,cC(),n&&fS(`${n.what} is now on ${f3(mS.of(n.code))}`,4)}window.addEventListener(`keydown`,e=>{bC&&(xC=e.code,e.repeat?e.preventDefault():EC(e,e.code))},!0),window.addEventListener(`keyup`,e=>{xC&&e.code===xC&&(xC=``,e.preventDefault(),e.stopImmediatePropagation())},!0),window.addEventListener(`mousedown`,e=>{bC&&(SC=!e.button,EC(e,`Mouse${e.button}`))},!0),window.addEventListener(`mouseup`,e=>{SC&&setTimeout(()=>{SC=!1}),!$&&e.button>2&&e.preventDefault()},!0),window.addEventListener(`click`,e=>{SC&&(SC=!1,e.preventDefault(),e.stopImmediatePropagation())},!0),window.addEventListener(`contextmenu`,e=>{!$&&Z.mouse&&e.target.closest(`#remap`)&&e.preventDefault()}),window.addEventListener(`wheel`,e=>{bC&&e.deltaY&&!l3.find(e=>e.code===bC).hold&&EC(e,e.deltaY<0?`WheelUp`:`WheelDown`)},{capture:!0,passive:!1}),X(`standard`).addEventListener(`click`,()=>{mS.reset(),TC(null),cC()});var ew=0,tw=!1,nw=new Map,rw=new w4((e,t,n)=>{if(!t){let t=nw.get(e);t&&(gS.press(t,!1),uC.light(t,!1),nw.delete(e));return}S9.start();let r;if($)r=v4[e];else if(uC.active){if(!(r=uC.code(e))&&e===`a`)return uC.confirm();if(!r&&e===`b`)return uC.back();if(!r&&e===`menu`)return uC.skip()}else(function(e,t){if(bC)return TC(null),!0;let n=[...X(`card`).querySelectorAll(`select,input[type=range],button,summary`)].filter(e=>e.offsetParent&&!e.disabled),r=n.indexOf(document.activeElement),i=n[r];if(e===`up`||e===`down`){let t=n[r<0?n.indexOf(X(`go`)):W(r+(e===`down`?1:-1),0,n.length-1)];return t.focus(),t.scrollIntoView({block:`nearest`}),!0}if(e===`left`||e===`right`){let n=e===`right`?1:-1;if(i instanceof HTMLInputElement)i.value=String(+i.value+n*(i.id===`hour`?.25:.05)),i.dispatchEvent(new Event(`input`,{bubbles:!0}));else if(!(t||rS)){if(i instanceof HTMLSelectElement&&i!==rC){let e=[...i.options].filter(e=>!e.disabled),t=e.indexOf(i.selectedOptions[0])+n;if(!e[t])return!0;i.value=e[t].value;for(let e of[`input`,`change`])i.dispatchEvent(new Event(e,{bubbles:!0}))}else lC(a3(Q.spec.id,n))}return!0}return e===`a`&&!t&&(!(i instanceof HTMLButtonElement)&&i?.tagName!==`SUMMARY`?X(`go`).click():i.click(),!0)})(e,n)||(r=y4[e]);r&&!n&&(nw.set(e,r),gS.press(r,!0))});gS.pad=rw,rw.keen=Z.keen;var iw=(e,t)=>rw.live?t:mS.spell(e,hS());function aw(e,t){o9.until=c9(),S7?(o9.yaw+=e*.006,o9.pitch=W(o9.pitch+t*.004,-.2,1.2)):(o9.yaw=W(o9.yaw-e*.0035,-2.4,2.4),o9.pitch=W(o9.pitch+t*.003,-.9,.6))}for(let e of[X(`start`),o7.domElement])e.addEventListener(`pointerdown`,t=>{t.target===e&&!pS.live&&(e.setPointerCapture(t.pointerId),o9.held=$,document.activeElement?.blur())});for(let e of[`pointerup`,`pointercancel`])addEventListener(e,()=>{o9.held=!1});for(let e of[X(`start`),o7.domElement])e.addEventListener(`pointermove`,t=>{e.hasPointerCapture(t.pointerId)&&($?o9.held&&!i9&&aw(t.movementX,t.movementY):(n9=performance.now(),E7?(e9=W(e9-t.movementX*.0035,-2.3,2.5),t9=W(t9+t.movementY*.003,-1,.5)):w7+=t.movementX*.006))});X(`start`).addEventListener(`submit`,e=>{e.preventDefault();let t=rC.value,n=X(`seed`).value.trim();n!==nS||tC.value!==i7?oS(t,n,t3(tC.value)):(t!==Q.spec.id&&lS(t,void 0,yS()),uS()),X(`go`).textContent===`Drive`&&(d9=!0),S9.start(),document.activeElement?.blur(),ES()});var ow={p:new V,q:new un},sw={p:new V,q:new un},cw={x:0,z:0};function lw(){cw.x=Q.pos[0],cw.z=Q.pos[2],sw.p.set(0,Q.pos[1],0),sw.q.set(...Q.q),ow.p.copy(sw.p),ow.q.copy(sw.q),h9.lift()}var uw=performance.now(),dw=0,fw=0,pw=60,mw=0,hw=0,gw=0,_w=new un,vw=new hr,yw=new V,bw=new un,xw=new V,Sw=new ar,Cw=new un,ww=new V,Tw=new V;function Ew(e,t){let n=e.x-Q.pos[0],r=e.z-Q.pos[2],i=n*Q.fwd[0]+r*Q.fwd[2],a=n*Q.right[0]+r*Q.right[2],{length:o,width:s}=Q.spec.size;if(Math.abs(a)>s/2+e.r||Math.abs(i)>o/2+e.r+Math.abs(Q.speed)*t||Q.pos[1]>e.y1+.4||Math.abs(Q.speed)<.6)return;let c=Math.hypot(Q.vel[0],Q.vel[2])||1,l=1-e.mass/Q.spec.mass;l7.knock(e,Q.vel[0]/c,Q.vel[2]/c),Q.vel[0]*=l,Q.vel[2]*=l,Q.impact=Math.max(Q.impact,2+c*.1)}var eT={frames:0,since:0,last:0};function tT(e){if(requestAnimationFrame(tT),Tb&&e-uw<28)return;Tb&&gT&&$&&function(e,t){rS||lT?aT.settle():(aT.update(t)&&(Z.step=aT.step,c8(Z),cT=6),cT>0&&((cT-=e)<=0||i9&&r9.cut)&&(cT=0,aC(o8[aT.step])),!S9.muted&&oT.update(e,S9.stats.dropouts,S9.stats.cpu)&&(oT.settle(),mT()))}(Math.min((e-uw)/1e3,.1),(e-uw)/1e3),function(e){(Tb||!$||rS||Z.picked||Z.quality===`low`||e-eT.last>500)&&(eT.frames=0,eT.since=e),eT.last=e,eT.frames++,e-eT.since<4e3||(eT.frames<160&&(iC(Z.quality===`high`?`medium`:`low`),cC(),fS(`Graphics turned down to keep it smooth`,4)),eT.frames=0,eT.since=e)}(e),Tb||function(e){let t=rw.there;rw.poll(e,!$)||(fS(`Controller disconnected`,4),$&&rw.live&&!E9&&TS(),rw.live=!1),!t&&rw.there&&!uC.active&&fS(`Controller ready`,2);let n=rw.push?rw.glance:0,r=Math.atan2(Math.sin(n-ew),Math.cos(n-ew));if(ew=$?ew+r*Math.min(1,e*9)*(rw.push||1):0,rw.live){if($)E9&&(Math.abs(rw.steer)>.2||rw.brake>.15)&&bS(!1);else{if(rw.gas<.1?tw=!1:!tw&&!rS&&(tw=!0,Q.engine===`off`&&SS(!0)),uC.active)for(let[e,t]of[[`KeyW`,rw.gas>.1],[`KeyS`,rw.brake>.1],[`KeyA`,rw.steer<-.1||gS.key(`KeyA`)],[`KeyD`,rw.steer>.1||gS.key(`KeyD`)]])uC.light(e,t);(rw.turn||rw.tilt)&&(n9=performance.now(),E7?(e9=W(e9+rw.turn*e*1.8,-2.3,2.5),t9=W(t9-rw.tilt*e*1.2,-1,.5)):w7+=rw.turn*e*2.2)}}}(Math.min((e-uw)/1e3,.1));let t=Math.min((e-uw)/1e3,.1),n=performance.now();uw=e,fw++,rS&&(l7.update(Q.pos[0],Q.pos[1]+.8,Q.pos[2],T9.s),l7.ready(Q.pos[0],Q.pos[2],T9.s)&&(rS=!1,X(`fade`).classList.remove(`on`),Tb&&!gT&&(E7=!0,_T=12))),_T&&!--_T&&(E7=!1,gT||(gT=!0,function(e,t){let n=Eb(`watch`),r=Eb(`strip`),i=Eb(`mute`),a=[...r.querySelectorAll(`[data-pick]`)],o=(e,t)=>{e.querySelector(`b`).textContent=t},s=()=>{let t=e.now();for(let e of a)o(e,t[e.dataset.pick])},c=0,l=!1,u=()=>{c=performance.now()+5e3,r.classList.remove(`gone`)};n.disabled=!1,n.textContent=`Watch`,s(),n.addEventListener(`click`,()=>{n8=!0;let t=navigator.audioSession;t&&(t.type=`playback`),document.documentElement.requestFullscreen?.().then(()=>(r8().lock?.(`landscape`))?.catch(()=>{})).catch(()=>{}),Eb(`phone`).hidden=!0,r.hidden=!1,Eb(`gauge`).hidden=!wb.has(`figures`),t8(),e.watch(),u()}),i.addEventListener(`click`,()=>{o(i,e.mute()?`Off`:`On`),u()});for(let t of a)t.addEventListener(`click`,async()=>{if(l)return;l=!0,r.classList.add(`busy`),o(t,`Loading…`);let n=!1;try{await e.pick(t.dataset.pick)}catch{n=!0}l=!1,r.classList.remove(`busy`),s(),u(),n&&(o(t,`No connection`),setTimeout(()=>{l||s()},2500))});let d={x:0,y:0,t:0};t.addEventListener(`pointerdown`,e=>{d={x:e.clientX,y:e.clientY,t:e.timeStamp}}),t.addEventListener(`pointerup`,t=>{!n8||Math.hypot(t.clientX-d.x,t.clientY-d.y)>=12||t.timeStamp-d.t>=400||(r.classList.contains(`gone`)||e.next(),u())}),document.addEventListener(`visibilitychange`,()=>{n8&&(document.hidden?e.away():(t8(),e.back(),u()))}),setInterval(()=>{if(n8){if(!l){performance.now()>c&&r.classList.add(`gone`);let t=a.find(e=>e.dataset.pick===`when`);o(t,e.now().when)}wb.has(`figures`)&&(Eb(`gauge`).textContent=e.gauge())}},500)}({watch:()=>{S9.start(),S9.muted=!1,ES(),S7=i9=!0,dT()},next:()=>{S9.start(),s9(),i9?(i9=!1,S7=!0):S7?S7=!1:(S7=i9=!0,r9.reset())},mute:()=>(S9.start(),oT.settle(),S9.muted=!S9.muted),pick:async e=>{if(S9.start(),e===`car`)return uT(pT());if(e===`when`){let e=hT.find(([,e])=>e>u7.hour+.3)??hT[0];return fT(()=>{u7.hour=e[1]})}let t=Object.keys(e3);for(await fT(()=>{nC(t[(t.indexOf(i7)+1)%t.length]),dT()});rS;)await new Promise(e=>setTimeout(e,100))},now:()=>({car:Q.spec.name,where:e3[i7].name,when:u7.clock}),away:()=>S9.rest(),back:()=>{S9.start(),uw=performance.now(),aT.settle(),oT.settle()},gauge:()=>{let e=S9.stats,{render:t}=o7.info,n=o7.domElement;return`${pw.toFixed(0)} fps   ${mw.toFixed(0)} ms work (worst ${hw.toFixed(0)})
${n.width}x${n.height} (level ${aT.step+1} of ${o8.length})   ${(t.triangles/1e3).toFixed(0)}k triangles
engine sound ${S9.state}: ${(e.cpu*100).toFixed(0)}% busy, ${e.dropouts} gaps
${S9.device}
${iT}`}},o7.domElement)));let r=!$&&Math.abs(Q.speed)<3;if(($||r)&&!rS){gS.car=Q,gS.update(t,Q.speed),E9&&(gS.c.fine=!1),x9.throttle=gS.c.throttle,x9.up=gS.c.up,x9.down=gS.c.down;let e=$?Q.engine===`off`&&Math.abs(Q.speed)<1.2?{...gS.c,handbrake:1}:gS.c:x9;if(Q.engine!==`on`||e.throttle>.02||Math.abs(Q.speed)>3?(l9=0,e.throttle>.02&&Q.engine===`on`&&(u9=!1)):l9+=t,l9>($&&u9?30:7)&&(Q.startStop(!1),l9=0,$&&(d9=u9=!1)),$){let e={s:T9.s,n:T9.n,along:Q.speed*yS()};f9.plan(t,e,yS(),w9),E9?.plan(t,Q,T9,f9,yS());let n=m9.update(t,{car:Q,off:Math.abs(T9.n)-w9.at(T9.s,iS)[7]},rw.live);n&&fS(iw(n,n),5),Q.balks&&(Q.balks=0,fS(iw(`Hold [ShiftLeft] while you change gear`,`Hold LB while you change gear`),2.5))}dw+=t,l7.near(Q.pos[0],Q.pos[2],g7),_7.length=0;for(let e of g7)e.mass===void 0?_7.push(e):Ew(e,t);h7=0;let n=yS(),r=n*Q.spec.wheelbase*Q.spec.rear;for(;dw>=t0;){E9&&$&&(E9.drive(Q,T9,gS.c),y9 instanceof x8&&y9.waiting&&(gS.c.throttle=0,gS.c.brake=1)),ow.p.copy(sw.p),ow.q.copy(sw.q),$&&f9.move(t0,w9,T9);let t=_7.length;f9.near(Q,_7),Q.step(e,T9.query,_7),_7.length=t,h7=Math.max(h7,d4(Q,T9)),gS.c.up=gS.c.down=x9.up=x9.down=!1,T9.follow(Q,!1),$&&y9?.step(t0,{s:T9.s+r,n:T9.n,v:Q.speed,dir:n,width:Q.spec.size.width,auto:!!E9,key:Q.spec.id}),sw.p.set(Q.pos[0]-cw.x,Q.pos[1],Q.pos[2]-cw.z),sw.q.set(...Q.q),dw-=t0}$&&h9.update(t,Q,T9.query),fw%12==0&&T9.follow(Q,!0),w9.ensure(T9.s+2e3),y9?.news&&(fS(y9.news,5),y9.news=null),$&&i9||l7.update(Q.pos[0],Q.pos[1]+.8,Q.pos[2],T9.s)}let i=W(dw/t0,0,1);if(yw.lerpVectors(ow.p,sw.p,i),bw.slerpQuaternions(ow.q,sw.q,i),y7.position.set(yw.x+cw.x-l7.origin.x,yw.y,yw.z+cw.z-l7.origin.z),y7.quaternion.copy(bw),function(e){let t=(...e)=>+e.some(e=>gS.key(e)),n=t(`Equal`,`NumpadAdd`)-t(`Minus`,`NumpadSubtract`),r=t(`KeyO`)-t(`KeyP`);if(!(!n&&!r||$&&i9)){if($?S7:!E7){let t=Z.chase;t[0]=W(t[0]+n*e*1.2,-.7,4),t[1]=W(t[1]+r*e*2.5,-6,2.2)}else{let t=Z.seats[Q.spec.id]??=[0,0];t[0]=W(t[0]+n*e*.1,-.12,.16),t[1]=W(t[1]+r*e*.16,-.3,.22),fS(`Seat ${eC(t[0],`up`,`down`)}, ${eC(t[1],`forward`,`back`)}`,1.2)}c8(Z)}}(t),uC.update(e),ww.x+=(W(-Q.accel[0],-12,12)*.004-ww.x)*Math.min(1,t*7),ww.z+=(W(-Q.accel[2],-12,12)*.004-ww.z)*Math.min(1,t*7),ww.y+=(W(-Q.w[1]*.16,-.14,.14)-ww.y)*Math.min(1,t*5),pS.live){let e=gS.key(`Look`);o9.held&&!e&&s9(),o9.held=e,X(`hand`).style.transform=`translateX(${W(gS.c.steer,-1,1)*113}px)`}if(o9.held&&o9.until&&(o9.until=c9()),!o9.held&&e>o9.until){o9.until=0,o9.yaw=Math.atan2(Math.sin(o9.yaw),Math.cos(o9.yaw));let e=Math.exp(-t*9);o9.yaw*=e,o9.pitch*=e}let a=$&&i9&&!rS,o=$?S7||i9:!E7,s=x7.eye,[c,l]=Z.seats[Q.spec.id]??[0,0];if(a9(a?r9.fov:62),a){let e=l7.origin,{spec:n}=Q;r9.update(t,{x:y7.position.x+e.x,y:y7.position.y,z:y7.position.z+e.z,q:bw,v:Q.vel,s:T9.s,n:T9.n,dir:yS(),cg:n.cg},{road:w9,height:(e,t)=>l7.height(e,t),veil:(e,t,n,r)=>l7.veil(e,t,n,r),others:f9.list}),l7.update(r9.eye.x,r9.eye.y,r9.eye.z,T9.s),l7.origin!==e&&(y7.position.x+=e.x-l7.origin.x,y7.position.z+=e.z-l7.origin.z),c7.position.set(r9.eye.x-l7.origin.x,r9.eye.y,r9.eye.z-l7.origin.z),c7.quaternion.copy(r9.turn),a9(r9.fov)}else if(!o)xw.set(s[0]+ww.x+l,s[1]+c,s[2]+ww.z).applyQuaternion(bw),c7.position.copy(y7.position).add(xw),Sw.set(0,0,-1,0,0,1,0,0,1,0,0,0,0,0,0,1),Cw.setFromAxisAngle(xw.set(0,1,0),-(gS.look+ww.y+W(ew,-2.3,2.3)+($?o9.yaw:e9))),c7.quaternion.setFromRotationMatrix(Sw).multiply(_w.setFromEuler(vw.set($?o9.pitch-.07:t9,0,0))).premultiply(Cw).premultiply(bw);else{let n=xw.set(1,0,0).applyQuaternion(bw),r=Math.atan2(n.z,n.x);!rS&&e-n9>2500&&(w7+=t*.22),C7+=Math.atan2(Math.sin(r-C7),Math.cos(r-C7))*Math.min(1,t*5);let i=$?C7+Math.PI+gS.look*1.3+ew+o9.yaw:r+w7,a=($?5.6:5.3)-Z.chase[1],o=$?o9.pitch:0,s=a*Math.cos(o),c=y7.position.x+Math.cos(i)*s,l=y7.position.z+Math.sin(i)*s,u=l7.height(c+l7.origin.x,l+l7.origin.z)??-1e9;c7.position.set(c,Math.max(y7.position.y+($?1.35:.75)+Z.chase[0]+a*Math.sin(o),u+.5),l),c7.lookAt(xw.copy(y7.position).setY(y7.position.y+($?.55:.1)))}$?c7.view?.enabled&&c7.clearViewOffset():uC.active?c7.setViewOffset(innerWidth,innerHeight,0,innerHeight*(E7?.27:.12),innerWidth,innerHeight):c7.setViewOffset(innerWidth,innerHeight,innerWidth>900&&!Tb?-innerWidth*.15:0,0,innerWidth,innerHeight);let u=$?+gS.key(`Period`)-gS.key(`Comma`):0;u&&fS(u7.clock,1),u7.update(u?u*t*150:$&&!m7?t:0,a?xw.lerpVectors(c7.position,y7.position,.5):c7.position,o7),d7.update(o7,l7,Q.pos[0],Q.pos[1],Q.pos[2],u7.to);let d=p7??u7.night>.15;f7.intensity=d?300:0,l7.signGlow=d?.22*u7.night:0,x7.update(Q,o,u7.night,d,gS.c.brake>.04||gS.c.handbrake>0,t),f7.position.copy(y7.position).add(xw.set(1.9,.25,0).applyQuaternion(bw)),f7.target.position.copy(y7.position).add(xw.set(32,-.9,0).applyQuaternion(bw)),f7.target.updateMatrixWorld(),v9.update(w9,y9 instanceof x8?y9.lineOf(T9.s+30):null,y9 instanceof x8?y9.light:`off`,l7.origin),h9.place(l7.origin),p9.update(f9,$?i:1,T9,l7.origin,c7.position,u7.night,e),function(e){let t=e?[r9.eye.x,0,r9.eye.z]:Q.pos,n=e?[0,0,0]:Q.vel,r=e?Tw.set(1,0,0).applyQuaternion(r9.turn).toArray():Q.right;w9.at(T9.s,iS);let i=iS[16],a=yS(),o=i*K(4,18,iS[8]),s=i*K(4,18,iS[10]);if(b9.walls[0]=a>0?o:s,b9.walls[1]=a>0?s:o,b9.dist=1e9,b9.horn=!1,$)for(let e of f9.list){let i=e.x-t[0],a=e.z-t[2],o=Math.hypot(i,a)||1;if(o>b9.dist)continue;let s=e.hit?[e.vx,e.vz]:[Math.cos(e.yaw)*e.v,Math.sin(e.yaw)*e.v];b9.dist=o,b9.closing=((n[0]-s[0])*i+(n[2]-s[1])*a)/o,b9.passing=Math.hypot(n[0]-s[0],n[2]-s[1]),b9.pan=(i*r[0]+a*r[2])/o,b9.speed=Math.hypot(s[0],s[1]),b9.horn=e.horn>0}}(a?r9.heard:null),S9.update(Q,!$&&!r,h7,b9,a?r9.heard:null,a&&r9.cut);let f=!o&&fw%b7.every===0;if(o7.shadowMap.autoUpdate=!1,o7.shadowMap.needsUpdate=o||!f||b7.every<2,f){let e=b7.camera;e.position.set(...x7.tail).applyQuaternion(bw).add(y7.position),e.up.set(0,1,0).applyQuaternion(bw),e.lookAt(xw.set(-60,-3.2,0).applyQuaternion(bw).add(e.position)),l7.simple(!0),b7.render(o7,s7),l7.simple(!1)}o7.render(s7,c7);let p=performance.now()-n;mw+=(p-mw)*.05,hw=Math.max(hw*.995,p),t>0&&(pw+=(1/t-pw)*.05),e-gw>60&&(gw=e,function(e){y9&&$&&T7&&_9.update(y9,Q.pos[0],Q.pos[2],{key:Q.spec.id,auto:!!E9,dir:y9 instanceof x8?1:yS()},e),X(`board`).classList.toggle(`out`,!$),X(`speed`).textContent=String(Math.round(Math.abs(Q.speed)*2.23694)),X(`gear`).textContent=Q.gear<0?`R`:Q.gear===0?`N`:String(Q.gear);let t=W(Q.revs,0,1);X(`rev`).style.transform=`scaleX(${t})`,X(`rev`).style.background=t>.93?`#e2503a`:`#f4f1ea`;let n=X(`tc`),r=Q.softLimit>0,i=X(`mark`);if(n.textContent={on:`TC on`,reduced:`TC reduced`,off:`TC off`}[Q.assists.tc],n.style.color=r?`#ffb32e`:Q.assists.tc===`off`?`#e2503a`:`#f4f1ea`,i.hidden=!r,i.style.left=`${W(Q.softLimit/Q.spec.redline,0,1)*100}%`,e>dS){let e=$&&S9.state===`offline`,t=$&&rw.live&&S9.blocked,n=gC()&&!rw.live;X(`note`).hidden=!(e||t||n||rS&&$),X(`note`).textContent=e?S9.why===`not built`?`Engine audio offline. Run "npm run build:audio", then reload.`:`Engine audio offline. Reconnecting…`:t?`Click once, or press any key, and the browser lets the sound on`:n&&!rS?`Click once to steer with the mouse`:`Building the road…`}X(`specs`).hidden=$||uC.active&&!uC.choosing,document.body.classList.toggle(`pad`,rw.live),X(`tip`).textContent=iw(`A and D change car. Hold W to rev. Drag to look around.`,`◀ ▶ change car, ▲ ▼ go through the choices, A picks. RT revs, RB looks inside, X starts the engine.`);let a=X(`key`);if(a.textContent=$&&rw.live?`Press ▼ on the D-pad to start the engine`:$?mS.spell(`Press [KeyX] to start/stop engine`,hS()):`Press X to start/stop engine`,a.hidden=Q.engine!==`off`||rS||uC.active&&rw.live||uC.active&&X(`intro`).querySelector(`[data-key="KeyX"]`)!==null,X(`debug`).hidden)return;w9.at(T9.s,iS);let o=S9.stats,s=l7.counts;X(`debug`).textContent=`${iT}
${pw.toFixed(0)} fps, ${mw.toFixed(1)} ms cpu (worst ${hw.toFixed(1)}), ${o7.info.render.calls} draws, ${(o7.info.render.triangles/1e3).toFixed(0)}k tris
tiles ${s.tiles} ribbons ${s.ribbons} building ${s.busy}
seed ${nS}  mile ${(T9.s/1609.344).toFixed(2)}  offset ${(T9.n*3.28084).toFixed(1)} ft  ${_0[iS[17]]}
${u7.clock}  R ${Math.abs(3.28084/(iS[4]||1e-9)).toFixed(0)} ft  grade ${(iS[5]*100).toFixed(1)}%  bank ${(iS[6]*100).toFixed(1)}%
lat ${(Q.accel[2]/9.81).toFixed(2)} g  long ${(Q.accel[0]/9.81).toFixed(2)} g  rpm ${Q.rpm.toFixed(0)}
audio ${S9.state}  dropouts ${o.dropouts}  reconnects ${Math.max(0,o.reconnects)}  buffer ${(o.hold/44100*1e3).toFixed(0)} ms
pedal to sound ${(o.latency+S9.outputDelay*1e3).toFixed(0)} ms (stream ${o.latency.toFixed(0)}, browser ${(S9.outputDelay*1e3).toFixed(0)})  sim ${(o.cpu*100).toFixed(0)}% of a core`}(e))}var nT=o7.getContext(),rT=nT.getExtension(`WEBGL_debug_renderer_info`),iT=rT?String(nT.getParameter(rT.UNMASKED_RENDERER_WEBGL)):`unknown`,aT=new p4(W(Z.step??2,0,o8.length-1),o8.length-1),oT=new m4,sT=1/0,cT=0,lT=!1;async function uT(e){lT=!0;try{await E6([e]);let t=Q.spec.id;await fT(()=>{lS(e,void 0,yS()),t!==e&&eb(t),dT()})}finally{lT=!1}}function dT(){Math.abs(Q.speed)<.6&&(Q.gear=1),bS(w9.venue?`race`:vS),u9=d9=!0,l9=0,r9.reset(),oT.settle(),aT.settle()}var fT=e=>new Promise(t=>CS(()=>{e(),t()})),pT=()=>{let e=Q.spec.id;do e=a3(e,1);while(e!==Q.spec.id&&b1[y1[e].engine]>=sT);return e};function mT(){sT=Math.min(sT,b1[Q.spec.engine]);let e=pT();e!==Q.spec.id&&!lT&&uT(e).catch(()=>{})}var hT=[[`Dawn`,6.8],[`Morning`,9.5],[`Midday`,13],[`Evening`,19.2],[`Night`,22.5]],gT=!1,_T=0;Tb?aC(o8[aT.step]):iC(Z.quality),S9.prepare(C9),oS(rC.value,nS),cC(),Tb||(r7.has(`auto`)?bS(vS):dC()),r7.has(`debug`)&&(X(`debug`).hidden=!1),Object.assign(window,{game:{sky:u7,relief:d7,cinema:r9,ease:aT,strain:oT,lighten:mT,get film(){return i9},set film(e){i9=e,r9.reset()},get driver(){return E9},get car(){return Q},get view(){return x7},mirrors:b7,swap:lS,set out(e){S7=e},get ground(){return T9},get road(){return w9},get clocks(){return y9},book:g9,home:cS,world:l7,sound:S9,traffic:f9,intro:uC,settings:Z,keys:mS,wheel:pS,skid:h9,camera:c7,scene:s7,renderer:o7,resume:ES,load:oS,input:gS,pad:rw,probe:function(e,t){return async(n=20)=>{let r=[],i=[],a=[],o=new Map,{info:s}=e;s.autoReset=!1,s.reset();let c=0,l=performance.now()+n*1e3;await new Promise(e=>{let n=u=>{c&&(r.push(u-c),u-c>12&&o.set(t(),(o.get(t())??0)+1)),c=u,i.push(s.render.calls),a.push(s.render.triangles),s.reset(),performance.now()<l?requestAnimationFrame(n):e()};requestAnimationFrame(n)}),s.autoReset=!0;let u=(e,t)=>[...e].sort((e,t)=>e-t)[Math.min(e.length-1,Math.floor(e.length*t))],d=r.reduce((e,t)=>e+t,0);return`${(1e3*r.length/d).toFixed(0)} fps, gap p50 ${u(r,.5).toFixed(1)} p99 ${u(r,.99).toFixed(1)} max ${u(r,1).toFixed(0)}, slow ${r.filter(e=>e>12).length} of ${r.length}, draws p50 ${u(i,.5)} max ${u(i,1)}, ktris p50 ${(u(a,.5)/1e3).toFixed(0)} max ${(u(a,1)/1e3).toFixed(0)}, ${document.visibilityState}; slow at ${[...o].map(([e,t])=>`${e}:${t}`).join(` `).slice(0,300)}`}}(o7,()=>`${Math.round(T9.s/25)*25}`),stats:()=>({fps:pw,cost:mw,worst:hw,info:o7.info.memory})}}),requestAnimationFrame(tT);