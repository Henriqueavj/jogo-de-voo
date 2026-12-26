(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e=1e3,t=1001,n=1002,r=1003,i=1004,a=1005,o=1006,s=1007,c=1008,l=1009,u=1010,d=1011,f=1012,p=1013,m=1014,h=1015,g=1016,_=1017,v=1018,y=1020,b=35902,x=35899,S=1021,C=1022,w=1023,T=1026,E=1027,D=1028,O=1029,k=1030,A=1031,ee=1033,j=33776,te=33777,M=33778,ne=33779,N=35840,re=35841,ie=35842,ae=35843,oe=36196,se=37492,ce=37496,le=37488,ue=37489,de=37490,fe=37491,pe=37808,me=37809,he=37810,ge=37811,_e=37812,ve=37813,ye=37814,be=37815,xe=37816,Se=37817,Ce=37818,we=37819,Te=37820,Ee=37821,et=36492,tt=36494,nt=36495,rt=36283,it=36284,at=36285,ot=36286,st=2300,ct=2301,P=2302,lt=2303,ut=2400,dt=2401,F=2402,ft=3200,pt=`srgb`,I=`srgb-linear`,L=`linear`,mt=`srgb`,ht=7680,gt=35044,_t=35048,vt=2e3;function yt(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function bt(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function xt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function St(){let e=xt(`canvas`);return e.style.display=`block`,e}var Ct={};function wt(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Tt(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function R(...e){e=Tt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function z(...e){e=Tt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Et(...e){let t=e.join(` `);t in Ct||(Ct[t]=!0,R(...e))}function en(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var tn={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},nn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},rn=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),an=Math.PI/180,on=180/Math.PI;function sn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(rn[e&255]+rn[e>>8&255]+rn[e>>16&255]+rn[e>>24&255]+`-`+rn[t&255]+rn[t>>8&255]+`-`+rn[t>>16&15|64]+rn[t>>24&255]+`-`+rn[n&63|128]+rn[n>>8&255]+`-`+rn[n>>16&255]+rn[n>>24&255]+rn[r&255]+rn[r>>8&255]+rn[r>>16&255]+rn[r>>24&255]).toLowerCase()}function B(e,t,n){return Math.max(t,Math.min(n,e))}function cn(e,t){return(e%t+t)%t}function ln(e,t,n){return(1-n)*e+n*t}function un(e){return 2**Math.floor(Math.log2(e))}function dn(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function fn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=dn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function pn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=dn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var V=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=B(this.x,e.x,t.x),this.y=B(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=B(this.x,e,t),this.y=B(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(B(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(B(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},mn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:R(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(B(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(gn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(gn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=B(this.x,e.x,t.x),this.y=B(this.y,e.y,t.y),this.z=B(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=B(this.x,e,t),this.y=B(this.y,e,t),this.z=B(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(B(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return hn.copy(this).projectOnVector(e),this.sub(hn)}reflect(e){return this.sub(hn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(B(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},hn=new H,gn=new mn,U=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Et(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(_n.makeScale(e,t)),this}rotate(e){return Et(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(_n.makeRotation(-e)),this}translate(e,t){return Et(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(_n.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},_n=new U,vn=new U().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yn=new U().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),bn=function(){let e={enabled:!0,workingColorSpace:I,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=xn(e.r),e.g=xn(e.g),e.b=xn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Sn(e.r),e.g=Sn(e.g),e.b=Sn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?L:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[I]:{primaries:t,whitePoint:r,transfer:L,toXYZ:vn,fromXYZ:yn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:pt},outputColorSpaceConfig:{drawingBufferColorSpace:pt}},[pt]:{primaries:t,whitePoint:r,transfer:mt,toXYZ:vn,fromXYZ:yn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:pt}}}),e}();function xn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Sn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Cn,wn=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Cn===void 0&&(Cn=xt(`canvas`)),Cn.width=e.width,Cn.height=e.height;let t=Cn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Cn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=xt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=xn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(xn(t[e]/255)*255):t[e]=xn(t[e]);return{data:t,width:e.width,height:e.height}}return R(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Tn=0,En=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Tn++}),this.uuid=sn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(er(r[t].image)):e.push(er(r[t]))}else e=er(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function er(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?wn.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(R(`Texture: Unable to serialize Texture.`),{})}var tr=0,nr=new H,rr=class r extends nn{constructor(e=r.DEFAULT_IMAGE,n=r.DEFAULT_MAPPING,i=t,a=t,s=o,u=c,d=w,f=l,p=r.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tr++}),this.uuid=sn(),this.name=``,this.source=new En(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=s,this.minFilter=u,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new V(0,0),this.repeat=new V(1,1),this.center=new V(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new U,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(nr).x}get height(){return this.source.getSize(nr).y}get depth(){return this.source.getSize(nr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){R(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?R(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(r){if(this.mapping!==300)return r;if(r.applyMatrix3(this.matrix),r.x<0||r.x>1)switch(this.wrapS){case e:r.x-=Math.floor(r.x);break;case t:r.x=r.x<0?0:1;break;case n:Math.abs(Math.floor(r.x)%2)===1?r.x=Math.ceil(r.x)-r.x:r.x-=Math.floor(r.x)}if(r.y<0||r.y>1)switch(this.wrapT){case e:r.y-=Math.floor(r.y);break;case t:r.y=r.y<0?0:1;break;case n:Math.abs(Math.floor(r.y)%2)===1?r.y=Math.ceil(r.y)-r.y:r.y-=Math.floor(r.y)}return this.flipY&&(r.y=1-r.y),r}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};rr.DEFAULT_IMAGE=null,rr.DEFAULT_MAPPING=300,rr.DEFAULT_ANISOTROPY=1;var ir=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=B(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=B(this.x,e.x,t.x),this.y=B(this.y,e.y,t.y),this.z=B(this.z,e.z,t.z),this.w=B(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=B(this.x,e,t),this.y=B(this.y,e,t),this.z=B(this.z,e,t),this.w=B(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(B(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ar=class extends nn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:o,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ir(0,0,e,t),this.scissorTest=!1,this.viewport=new ir(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new rr({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:o,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new En(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},or=class extends ar{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},sr=class extends rr{constructor(e=null,n=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},cr=class extends rr{constructor(e=null,n=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},lr=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/ur.setFromMatrixColumn(e,0).length(),i=1/ur.setFromMatrixColumn(e,1).length(),a=1/ur.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(fr,e,pr)}lookAt(e,t,n){let r=this.elements;return gr.subVectors(e,t),gr.lengthSq()===0&&(gr.z=1),gr.normalize(),mr.crossVectors(n,gr),mr.lengthSq()===0&&(Math.abs(n.z)===1?gr.x+=1e-4:gr.z+=1e-4,gr.normalize(),mr.crossVectors(n,gr)),mr.normalize(),hr.crossVectors(gr,mr),r[0]=mr.x,r[4]=hr.x,r[8]=gr.x,r[1]=mr.y,r[5]=hr.y,r[9]=gr.y,r[2]=mr.z,r[6]=hr.z,r[10]=gr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],ee=r[10],j=r[14],te=r[3],M=r[7],ne=r[11],N=r[15];return i[0]=a*x+o*T+s*k+c*te,i[4]=a*S+o*E+s*A+c*M,i[8]=a*C+o*D+s*ee+c*ne,i[12]=a*w+o*O+s*j+c*N,i[1]=l*x+u*T+d*k+f*te,i[5]=l*S+u*E+d*A+f*M,i[9]=l*C+u*D+d*ee+f*ne,i[13]=l*w+u*O+d*j+f*N,i[2]=p*x+m*T+h*k+g*te,i[6]=p*S+m*E+h*A+g*M,i[10]=p*C+m*D+h*ee+g*ne,i[14]=p*w+m*O+h*j+g*N,i[3]=_*x+v*T+y*k+b*te,i[7]=_*S+v*E+y*A+b*M,i[11]=_*C+v*D+y*ee+b*ne,i[15]=_*w+v*O+y*j+b*N,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=ur.set(r[0],r[1],r[2]).length(),o=ur.set(r[4],r[5],r[6]).length(),s=ur.set(r[8],r[9],r[10]).length();i<0&&(a=-a),dr.copy(this);let c=1/a,l=1/o,u=1/s;return dr.elements[0]*=c,dr.elements[1]*=c,dr.elements[2]*=c,dr.elements[4]*=l,dr.elements[5]*=l,dr.elements[6]*=l,dr.elements[8]*=u,dr.elements[9]*=u,dr.elements[10]*=u,t.setFromRotationMatrix(dr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=vt,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=vt,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ur=new H,dr=new lr,fr=new H(0,0,0),pr=new H(1,1,1),mr=new H,hr=new H,gr=new H,_r=new lr,vr=new mn,yr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(B(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-B(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(B(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-B(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(B(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-B(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:R(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return _r.makeRotationFromQuaternion(e),this.setFromRotationMatrix(_r,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return vr.setFromEuler(this),this.setFromQuaternion(vr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yr.DEFAULT_ORDER=`XYZ`;var br=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},xr=0,Sr=new H,Cr=new mn,wr=new lr,Tr=new H,Er=new H,ei=new H,ti=new mn,ni=new H(1,0,0),ri=new H(0,1,0),ii=new H(0,0,1),ai={type:`added`},oi={type:`removed`},si={type:`childadded`,child:null},ci={type:`childremoved`,child:null},li=!0,ui=!0,di=class e extends nn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xr++}),this.uuid=sn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new H,n=new yr,r=new mn,i=new H(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new lr},normalMatrix:{value:new U}}),this.matrix=new lr,this.matrixWorld=new lr,this.matrixAutoUpdate=li,this.matrixWorldAutoUpdate=ui,this.matrixWorldNeedsUpdate=!1,this.layers=new br,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Cr.setFromAxisAngle(e,t),this.quaternion.multiply(Cr),this}rotateOnWorldAxis(e,t){return Cr.setFromAxisAngle(e,t),this.quaternion.premultiply(Cr),this}rotateX(e){return this.rotateOnAxis(ni,e)}rotateY(e){return this.rotateOnAxis(ri,e)}rotateZ(e){return this.rotateOnAxis(ii,e)}translateOnAxis(e,t){return Sr.copy(e).applyQuaternion(this.quaternion),this.position.add(Sr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ni,e)}translateY(e){return this.translateOnAxis(ri,e)}translateZ(e){return this.translateOnAxis(ii,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(wr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Tr.copy(e):Tr.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Er.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wr.lookAt(Er,Tr,this.up):wr.lookAt(Tr,Er,this.up),this.quaternion.setFromRotationMatrix(wr),r&&(wr.extractRotation(r.matrixWorld),Cr.setFromRotationMatrix(wr),this.quaternion.premultiply(Cr.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(z(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ai),si.child=e,this.dispatchEvent(si),si.child=null):z(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(oi),ci.child=e,this.dispatchEvent(ci),ci.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),wr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),wr.multiply(e.parent.matrixWorld)),e.applyMatrix4(wr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ai),si.child=e,this.dispatchEvent(si),si.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,e,ei),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,ti,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Et(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),li}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Et(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),li=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Et(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ui}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Et(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ui=e}};di.DEFAULT_UP=new H(0,1,0);var fi=class extends di{constructor(){super(),this.isGroup=!0,this.type=`Group`}},pi={type:`move`},mi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(pi)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new fi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},hi={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},gi={h:0,s:0,l:0},_i={h:0,s:0,l:0};function vi(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var W=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=pt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,bn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=bn.workingColorSpace){return this.r=e,this.g=t,this.b=n,bn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=bn.workingColorSpace){if(e=cn(e,1),t=B(t,0,1),n=B(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=vi(i,r,e+1/3),this.g=vi(i,r,e),this.b=vi(i,r,e-1/3)}return bn.colorSpaceToWorking(this,r),this}setStyle(e,t=pt){function n(t){t!==void 0&&parseFloat(t)<1&&R(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:R(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);R(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=pt){let n=hi[e.toLowerCase()];return n===void 0?R(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=xn(e.r),this.g=xn(e.g),this.b=xn(e.b),this}copyLinearToSRGB(e){return this.r=Sn(e.r),this.g=Sn(e.g),this.b=Sn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=pt){return bn.workingToColorSpace(yi.copy(this),e),Math.round(B(yi.r*255,0,255))*65536+Math.round(B(yi.g*255,0,255))*256+Math.round(B(yi.b*255,0,255))}getHexString(e=pt){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=bn.workingColorSpace){bn.workingToColorSpace(yi.copy(this),t);let n=yi.r,r=yi.g,i=yi.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=bn.workingColorSpace){return bn.workingToColorSpace(yi.copy(this),t),e.r=yi.r,e.g=yi.g,e.b=yi.b,e}getStyle(e=pt){bn.workingToColorSpace(yi.copy(this),e);let t=yi.r,n=yi.g,r=yi.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(gi),this.setHSL(gi.h+e,gi.s+t,gi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(gi),e.getHSL(_i),gi.s===0&&(gi.h=_i.h),_i.s===0&&(_i.h=gi.h);let n=ln(gi.h,_i.h,t),r=ln(gi.s,_i.s,t),i=ln(gi.l,_i.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},yi=new W;W.NAMES=hi;var bi=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new W(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},xi=class extends di{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yr,this.environmentIntensity=1,this.environmentRotation=new yr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Si=new H,Ci=new H,wi=new H,Ti=new H,Ei=new H,ea=new H,ta=new H,na=new H,ra=new H,ia=new H,aa=new ir,oa=new ir,sa=new ir,ca=class e{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Si.subVectors(e,t),r.cross(Si);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Si.subVectors(r,t),Ci.subVectors(n,t),wi.subVectors(e,t);let a=Si.dot(Si),o=Si.dot(Ci),s=Si.dot(wi),c=Ci.dot(Ci),l=Ci.dot(wi),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Ti)!==null&&Ti.x>=0&&Ti.y>=0&&Ti.x+Ti.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Ti)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Ti.x),s.addScaledVector(a,Ti.y),s.addScaledVector(o,Ti.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return aa.setScalar(0),oa.setScalar(0),sa.setScalar(0),aa.fromBufferAttribute(e,t),oa.fromBufferAttribute(e,n),sa.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(aa,i.x),a.addScaledVector(oa,i.y),a.addScaledVector(sa,i.z),a}static isFrontFacing(e,t,n,r){return Si.subVectors(n,t),Ci.subVectors(e,t),Si.cross(Ci).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Si.subVectors(this.c,this.b),Ci.subVectors(this.a,this.b),Si.cross(Ci).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Ei.subVectors(r,n),ea.subVectors(i,n),na.subVectors(e,n);let s=Ei.dot(na),c=ea.dot(na);if(s<=0&&c<=0)return t.copy(n);ra.subVectors(e,r);let l=Ei.dot(ra),u=ea.dot(ra);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Ei,a);ia.subVectors(e,i);let f=Ei.dot(ia),p=ea.dot(ia);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(ea,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return ta.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(ta,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Ei,a).addScaledVector(ea,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},la=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(da.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(da.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=da.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,da):da.fromBufferAttribute(r,t),da.applyMatrix4(e.matrixWorld),this.expandByPoint(da);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),fa.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),fa.copy(e.boundingBox)),fa.applyMatrix4(e.matrixWorld),this.union(fa)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,da),da.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ya),ba.subVectors(this.max,ya),pa.subVectors(e.a,ya),ma.subVectors(e.b,ya),ha.subVectors(e.c,ya),!wa(Ca,pa,ma,ha,ba)))return!1;ga.subVectors(ma,pa),_a.subVectors(ha,ma),va.subVectors(pa,ha);let t=[0,-ga.z,ga.y,0,-_a.z,_a.y,0,-va.z,va.y,ga.z,0,-ga.x,_a.z,0,-_a.x,va.z,0,-va.x,-ga.y,ga.x,0,-_a.y,_a.x,0,-va.y,va.x,0];return wa(t,pa,ma,ha,ba)?(xa.crossVectors(ga,_a),t=[xa.x,xa.y,xa.z],wa(t,pa,ma,ha,ba)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,da).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(da).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ua[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ua[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ua[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ua[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ua[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ua[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ua[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ua[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ua)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ua=[new H,new H,new H,new H,new H,new H,new H,new H],da=new H,fa=new la,pa=new H,ma=new H,ha=new H,ga=new H,_a=new H,va=new H,ya=new H,ba=new H,xa=new H,Sa=new H,Ca=[1,0,0,0,1,0,0,0,1];function wa(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Sa.fromArray(e,a);let o=i.x*Math.abs(Sa.x)+i.y*Math.abs(Sa.y)+i.z*Math.abs(Sa.z),s=t.dot(Sa),c=n.dot(Sa),l=r.dot(Sa);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Ta=new H,Ea=new V,eo=0,to=class extends nn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:eo++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=gt,this.updateRanges=[],this.gpuType=h,this.version=0,this._normalizationScale=e===void 0?void 0:dn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ea.fromBufferAttribute(this,t),Ea.applyMatrix3(e),this.setXY(t,Ea.x,Ea.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ta.fromBufferAttribute(this,t),Ta.applyMatrix3(e),this.setXYZ(t,Ta.x,Ta.y,Ta.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ta.fromBufferAttribute(this,t),Ta.applyMatrix4(e),this.setXYZ(t,Ta.x,Ta.y,Ta.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ta.fromBufferAttribute(this,t),Ta.applyNormalMatrix(e),this.setXYZ(t,Ta.x,Ta.y,Ta.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ta.fromBufferAttribute(this,t),Ta.transformDirection(e),this.setXYZ(t,Ta.x,Ta.y,Ta.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?fn(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?pn(e,this.array):Math.round(e*t)}},no=class extends to{constructor(e,t,n){super(new Uint16Array(e),t,n)}},ro=class extends to{constructor(e,t,n){super(new Uint32Array(e),t,n)}},G=class extends to{constructor(e,t,n){super(new Float32Array(e),t,n)}},io=new la,ao=new H,oo=new H,so=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?io.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ao.subVectors(e,this.center);let t=ao.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(ao,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(oo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ao.copy(e.center).add(oo)),this.expandByPoint(ao.copy(e.center).sub(oo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},co=0,lo=new lr,uo=new di,fo=new H,po=new la,mo=new la,ho=new H,go=new H,_o=new H,vo=class e extends nn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:co++}),this.uuid=sn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(yt(e)?ro:no)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new U().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return lo.makeRotationFromQuaternion(e),this.applyMatrix4(lo),this}rotateX(e){return lo.makeRotationX(e),this.applyMatrix4(lo),this}rotateY(e){return lo.makeRotationY(e),this.applyMatrix4(lo),this}rotateZ(e){return lo.makeRotationZ(e),this.applyMatrix4(lo),this}translate(e,t,n){return lo.makeTranslation(e,t,n),this.applyMatrix4(lo),this}scale(e,t,n){return lo.makeScale(e,t,n),this.applyMatrix4(lo),this}lookAt(e){return uo.lookAt(e),uo.updateMatrix(),this.applyMatrix4(uo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fo).negate(),this.translate(fo.x,fo.y,fo.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new G(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&R(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new la);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)z(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];po.setFromBufferAttribute(n),this.morphTargetsRelative?(go.addVectors(this.boundingBox.min,po.min),_o.addVectors(this.boundingBox.max,po.max),this.boundingBox.expandByPoint(go),this.boundingBox.expandByPoint(_o)):(this.boundingBox.expandByPoint(po.min),this.boundingBox.expandByPoint(po.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&z(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new so);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)z(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new H,1/0);else if(e){let n=this.boundingSphere.center;if(po.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];mo.setFromBufferAttribute(n),this.morphTargetsRelative?(go.addVectors(po.min,mo.min),_o.addVectors(po.max,mo.max),po.expandByPoint(go),po.expandByPoint(_o)):(po.expandByPoint(mo.min),po.expandByPoint(mo.max))}po.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)ho.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(ho));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)ho.fromBufferAttribute(a,t),o&&(fo.fromBufferAttribute(e,t),ho.add(fo)),r=Math.max(r,n.distanceToSquared(ho))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&z(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){z(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new to(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new H,s[e]=new H;let l=new H,u=new H,d=new H,f=new V,p=new V,m=new V,h=new H,g=new H;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new H,b=new H,x=new H,S=new H;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new to(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new H,i=new H,a=new H,o=new H,s=new H,c=new H,l=new H,u=new H;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ho.fromBufferAttribute(e,t),ho.normalize(),e.setXYZ(t,ho.x,ho.y,ho.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new to(a,r,i)}if(this.index===null)return R(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},yo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=gt,this.updateRanges=[],this.version=0,this.uuid=sn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=bo(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=bo(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function bo(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=sn()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var xo=new H,So=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:dn(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)xo.fromBufferAttribute(this,t),xo.applyMatrix4(e),this.setXYZ(t,xo.x,xo.y,xo.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)xo.fromBufferAttribute(this,t),xo.applyNormalMatrix(e),this.setXYZ(t,xo.x,xo.y,xo.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)xo.fromBufferAttribute(this,t),xo.transformDirection(e),this.setXYZ(t,xo.x,xo.y,xo.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){wt(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new to(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){wt(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?fn(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?pn(e,this.data.array):Math.round(e*t)}},Co=new H,wo=new H,To=new U,Eo=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Co.subVectors(n,t).cross(wo.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Co),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||To.getNormalMatrix(e),r=this.coplanarPoint(Co).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},es=0,ts=class extends nn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:es++}),this.uuid=sn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new W(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ht,this.stencilZFail=ht,this.stencilZPass=ht,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){R(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?R(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new W().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new Eo().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new V().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new V().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},ns=class extends ts{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new W(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},rs,is=new H,as=new H,os=new H,ss=new V,cs=new V,ls=new lr,us=new H,ds=new H,fs=new H,ps=new V,ms=new V,hs=new V,gs=class extends di{constructor(e=new ns){if(super(),this.isSprite=!0,this.type=`Sprite`,rs===void 0){rs=new vo;let e=new yo(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);rs.setIndex([0,1,2,0,2,3]),rs.setAttribute(`position`,new So(e,3,0,!1)),rs.setAttribute(`uv`,new So(e,2,3,!1))}this.geometry=rs,this.material=e,this.center=new V(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&z(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),as.setFromMatrixScale(this.matrixWorld),ls.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),os.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&as.multiplyScalar(-os.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;_s(us.set(-.5,-.5,0),os,a,as,r,i),_s(ds.set(.5,-.5,0),os,a,as,r,i),_s(fs.set(.5,.5,0),os,a,as,r,i),ps.set(0,0),ms.set(1,0),hs.set(1,1);let o=e.ray.intersectTriangle(us,ds,fs,!1,is);if(o===null&&(_s(ds.set(-.5,.5,0),os,a,as,r,i),ms.set(0,1),(o=e.ray.intersectTriangle(us,fs,ds,!1,is))===null))return;let s=e.ray.origin.distanceTo(is);s<e.near||s>e.far||t.push({distance:s,point:is.clone(),uv:ca.getInterpolation(is,us,ds,fs,ps,ms,hs,new V),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function _s(e,t,n,r,i,a){ss.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?cs.copy(ss):(cs.x=a*ss.x-i*ss.y,cs.y=i*ss.x+a*ss.y),e.copy(t),e.x+=cs.x,e.y+=cs.y,e.applyMatrix4(ls)}var vs=new H,ys=new H,bs=new H,xs=new H,Ss=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,vs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=vs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(vs.copy(this.origin).addScaledVector(this.direction,t),vs.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ys.copy(e).add(t).multiplyScalar(.5),bs.copy(t).sub(e).normalize(),xs.copy(this.origin).sub(ys);let i=e.distanceTo(t)*.5,a=-this.direction.dot(bs),o=xs.dot(this.direction),s=-xs.dot(bs),c=xs.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(ys).addScaledVector(bs,d),f}intersectSphere(e,t){if(e.radius<0)return null;vs.subVectors(e.center,this.origin);let n=vs.dot(this.direction),r=vs.dot(vs)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,vs)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,ee,j,te;if(y>=b&&y>=x?(w=s,D=u,A=p,te=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,ee=_,j=v):(S=l,C=c,T=f,E=d,O=h,k=m,ee=v,j=_)):b>=x?(w=c,D=d,A=m,te=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,ee=v,j=g):(S=s,C=l,T=u,E=f,O=p,k=h,ee=g,j=v)):(w=l,D=f,A=h,te=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,ee=g,j=_):(S=c,C=s,T=d,E=u,O=m,k=p,ee=_,j=g)),w===0)return null;let M=S/w,ne=C/w,N=1/w,re=T-M*D,ie=E-ne*D,ae=O-M*A,oe=k-ne*A,se=ee-M*te,ce=j-ne*te,le=se*oe-ce*ae,ue=re*ce-ie*se,de=ae*ie-oe*re;if(r){if(le<0||ue<0||de<0)return null}else if((le<0||ue<0||de<0)&&(le>0||ue>0||de>0))return null;let fe=le+ue+de;if(fe===0)return null;let pe=N*(le*D+ue*A+de*te);return(fe>0?pe<0:pe>0)?null:this.at(pe/fe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Cs=class extends ts{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new W(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ws=new lr,Ts=new Ss,Es=new so,ec=new H,tc=new H,nc=new H,rc=new H,ic=new H,ac=new H,oc=new H,sc=new V,cc=new V,lc=new V,uc=new ir,dc=new ir,fc=new H,pc=new H,mc=class extends di{constructor(e=new vo,t=new Cs){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){dc.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(uc.fromBufferAttribute(a[e],t),o?dc.addScaledVector(uc,r):dc.addScaledVector(uc.sub(n),r))}n.add(dc)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Es.copy(n.boundingSphere),Es.applyMatrix4(i),Ts.copy(e.ray).recast(e.near),Es.containsPoint(Ts.origin)===!1&&(Ts.intersectSphere(Es,ec)===null||Ts.origin.distanceToSquared(ec)>(e.far-e.near)**2)||(ws.copy(i).invert(),Ts.copy(e.ray).applyMatrix4(ws),(n.boundingBox===null||Ts.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Ts)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=gc(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=gc(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=gc(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=gc(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function hc(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;pc.copy(s),pc.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(pc);return c<n.near||c>n.far?null:{distance:c,point:pc.clone(),object:e}}function gc(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,tc),e.getVertexAttribute(`position`,c,nc),e.getVertexAttribute(`position`,l,rc);let u=hc(e,t,n,r,tc,nc,rc,fc);if(u){let t=new H;ca.getBarycoord(fc,tc,nc,rc,t),i&&(e.getVertexAttribute(`uv`,s,sc),e.getVertexAttribute(`uv`,c,cc),e.getVertexAttribute(`uv`,l,lc),u.uv=new V().addScaledVector(sc,t.x).addScaledVector(cc,t.y).addScaledVector(lc,t.z)),a&&(e.getVertexAttribute(`uv1`,s,sc),e.getVertexAttribute(`uv1`,c,cc),e.getVertexAttribute(`uv1`,l,lc),u.uv1=new V().addScaledVector(sc,t.x).addScaledVector(cc,t.y).addScaledVector(lc,t.z)),o&&(e.getVertexAttribute(`normal`,s,ic),e.getVertexAttribute(`normal`,c,ac),e.getVertexAttribute(`normal`,l,oc),u.normal=new H().addScaledVector(ic,t.x).addScaledVector(ac,t.y).addScaledVector(oc,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new H,materialIndex:0};ca.getNormal(tc,nc,rc,n.normal),u.face=n,u.barycoord=t}return u}var _c=class extends rr{constructor(e=null,t=1,n=1,i,a,o,s,c,l=r,u=r,d,f){super(null,o,s,c,l,u,i,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},vc=class extends to{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},yc=new lr,bc=new lr,xc=[],Sc=new la,Cc=new lr,wc=new mc,Tc=new so,Ec=class extends mc{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new vc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,Cc)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new la),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,yc),Sc.copy(e.boundingBox).applyMatrix4(yc),this.boundingBox.union(Sc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new so),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,yc),Tc.copy(e.boundingSphere).applyMatrix4(yc),this.boundingSphere.union(Tc)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(wc.geometry=this.geometry,wc.material=this.material,wc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Tc.copy(this.boundingSphere),Tc.applyMatrix4(n),e.ray.intersectsSphere(Tc)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,yc),bc.multiplyMatrices(n,yc),wc.matrixWorld=bc,wc.raycast(e,xc);for(let e=0,n=xc.length;e<n;e++){let n=xc[e];n.instanceId=i,n.object=this,t.push(n)}xc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new vc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new _c(new Float32Array(r*this.count),r,this.count,D,h));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},el=new so,tl=new V(.5,.5),nl=new H,rl=class{constructor(e=new Eo,t=new Eo,n=new Eo,r=new Eo,i=new Eo,a=new Eo){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=vt,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),el.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),el.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(el)}intersectsSprite(e){return el.center.set(0,0,0),el.radius=.7071067811865476+tl.distanceTo(e.center),el.applyMatrix4(e.matrixWorld),this.intersectsSphere(el)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(nl.x=r.normal.x>0?e.max.x:e.min.x,nl.y=r.normal.y>0?e.max.y:e.min.y,nl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(nl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},il=new lr,al=class e{constructor(){this.coordinateSystem=vt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];il.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new rl),n[e].setFromProjectionMatrix(il,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new rl),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},ol=class extends ts{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new W(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},sl=new H,cl=new H,ll=new lr,ul=new Ss,dl=new so,fl=new H,pl=new H,ml=class extends di{constructor(e=new vo,t=new ol){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)sl.fromBufferAttribute(t,e-1),cl.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=sl.distanceTo(cl);e.setAttribute(`lineDistance`,new G(n,1))}else R(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),dl.copy(n.boundingSphere),dl.applyMatrix4(r),dl.radius+=i,e.ray.intersectsSphere(dl)===!1)return;ll.copy(r).invert(),ul.copy(e.ray).applyMatrix4(ll);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=hl(this,e,ul,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=hl(this,e,ul,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=hl(this,e,ul,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=hl(this,e,ul,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function hl(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(sl.fromBufferAttribute(s,i),cl.fromBufferAttribute(s,a),n.distanceSqToSegment(sl,cl,fl,pl)>r)return;fl.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(fl);if(!(c<t.near||c>t.far))return{distance:c,point:pl.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var gl=new H,_l=new H,vl=class extends ml{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)gl.fromBufferAttribute(t,e),_l.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+gl.distanceTo(_l);e.setAttribute(`lineDistance`,new G(n,1))}else R(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},yl=class extends ts{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new W(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},bl=new lr,xl=new Ss,Sl=new so,Cl=new H,wl=class extends di{constructor(e=new vo,t=new yl){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Sl.copy(n.boundingSphere),Sl.applyMatrix4(r),Sl.radius+=i,e.ray.intersectsSphere(Sl)===!1)return;bl.copy(r).invert(),xl.copy(e.ray).applyMatrix4(bl);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);Cl.fromBufferAttribute(l,n),Tl(Cl,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)Cl.fromBufferAttribute(l,a),Tl(Cl,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Tl(e,t,n,r,i,a,o){let s=xl.distanceSqToPoint(e);if(s<n){let n=new H;xl.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var El=class extends rr{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},eu=class extends rr{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},tu=class extends rr{constructor(e,t,n=m,i,a,o,s=r,c=r,l,u=T,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},i,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new En(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},nu=class extends tu{constructor(e,t=m,n=301,i,a,o=r,s=r,c,l=T){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,i,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ru=class extends rr{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},iu=class e extends vo{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new G(c,3)),this.setAttribute(`normal`,new G(l,3)),this.setAttribute(`uv`,new G(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new H;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},au=class e extends vo{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new H,l=new V;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new G(a,3)),this.setAttribute(`normal`,new G(o,3)),this.setAttribute(`uv`,new G(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ou=class e extends vo{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new H,r=new H,i=new H;for(let a=0;a<t.length;a+=3)l(t[a+0],n),l(t[a+1],r),l(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new H;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new H;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=f(e)/2/Math.PI+.5,r=p(e)/Math.PI+.5;a.push(n,1-r)}u(),s()}(),this.setAttribute(`position`,new G(i,3)),this.setAttribute(`normal`,new G(i.slice(),3)),this.setAttribute(`uv`,new G(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(c(a[e][n+1]),c(a[e+1][n]),c(a[e][n])):(c(a[e][n+1]),c(a[e+1][n+1]),c(a[e+1][n]))}}function s(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function c(e){i.push(e.x,e.y,e.z)}function l(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function u(){let e=new H,t=new H,n=new H,r=new H,o=new V,s=new V,c=new V;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=f(r);d(o,u+0,e,p),d(s,u+2,t,p),d(c,u+4,n,p)}}function d(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function f(e){return Math.atan2(e.z,-e.x)}function p(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},su=class e extends ou{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},cu=class e extends vo{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new G(p,3)),this.setAttribute(`normal`,new G(m,3)),this.setAttribute(`uv`,new G(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},lu=class e extends vo{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new H,p=new V;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new G(s,3)),this.setAttribute(`normal`,new G(c,3)),this.setAttribute(`uv`,new G(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},uu=class e extends vo{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new H,d=new H,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new G(p,3)),this.setAttribute(`normal`,new G(m,3)),this.setAttribute(`uv`,new G(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function du(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(pu(i))i.isRenderTargetTexture?(R(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(pu(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function fu(e){let t={};for(let n=0;n<e.length;n++){let r=du(e[n]);for(let e in r)t[e]=r[e]}return t}function pu(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function mu(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function hu(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:bn.workingColorSpace}var gu={clone:du,merge:fu},_u=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,yu=class extends ts{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_u,this.fragmentShader=vu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=du(e.uniforms),this.uniformsGroups=mu(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new W().setHex(r.value);break;case`v2`:this.uniforms[n].value=new V().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new H().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new ir().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new U().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new lr().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},bu=class extends yu{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},xu=class extends ts{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new W(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new W(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new V(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yr,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Su=class extends ts{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=ft,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Cu=class extends ts{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function wu(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Tu(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Eu=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},ed=class extends Eu{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ut,endingEnd:ut}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case dt:i=e,o=2*t-n;break;case F:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case dt:a=e,s=2*n-t;break;case F:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},td=class extends Eu{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},nd=class extends Eu{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},rd=class extends Eu{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=od(n,t,g,y,r);i[p]=id(x,o,_,b,m)}return i}};function id(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function ad(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function od(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=id(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=ad(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var sd=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=wu(t,this.TimeBufferType),this.values=wu(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:wu(e.times,Array),values:wu(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),Tu(e.settings)&&(n.settings={inTangents:wu(e.settings.inTangents,Array),outTangents:wu(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new nd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new td(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ed(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new rd(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case st:t=this.InterpolantFactoryMethodDiscrete;break;case ct:t=this.InterpolantFactoryMethodLinear;break;case P:t=this.InterpolantFactoryMethodSmooth;break;case lt:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return R(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return st;case this.InterpolantFactoryMethodLinear:return ct;case this.InterpolantFactoryMethodSmooth:return P;case this.InterpolantFactoryMethodBezier:return lt}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Tu(this.settings)&&(cd(this.settings.inTangents,e),cd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Tu(this.settings)&&(ld(this.settings.inTangents,e),ld(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(z(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(z(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){z(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){z(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&bt(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){z(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===P,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,Tu(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function cd(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function ld(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}sd.prototype.ValueTypeName=``,sd.prototype.TimeBufferType=Float32Array,sd.prototype.ValueBufferType=Float32Array,sd.prototype.DefaultInterpolation=ct;var ud=class extends sd{constructor(e,t,n){super(e,t,n)}};ud.prototype.ValueTypeName=`bool`,ud.prototype.ValueBufferType=Array,ud.prototype.DefaultInterpolation=st,ud.prototype.InterpolantFactoryMethodLinear=void 0,ud.prototype.InterpolantFactoryMethodSmooth=void 0;var dd=class extends sd{constructor(e,t,n,r){super(e,t,n,r)}};dd.prototype.ValueTypeName=`color`;var fd=class extends sd{constructor(e,t,n,r){super(e,t,n,r)}};fd.prototype.ValueTypeName=`number`;var pd=class extends Eu{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)mn.slerpFlat(i,0,a,c-o,a,c,s);return i}},md=class extends sd{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new pd(this.times,this.values,this.getValueSize(),e)}};md.prototype.ValueTypeName=`quaternion`,md.prototype.InterpolantFactoryMethodSmooth=void 0;var hd=class extends sd{constructor(e,t,n){super(e,t,n)}};hd.prototype.ValueTypeName=`string`,hd.prototype.ValueBufferType=Array,hd.prototype.DefaultInterpolation=st,hd.prototype.InterpolantFactoryMethodLinear=void 0,hd.prototype.InterpolantFactoryMethodSmooth=void 0;var gd=class extends sd{constructor(e,t,n,r){super(e,t,n,r)}};gd.prototype.ValueTypeName=`vector`;var _d=class extends di{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new W(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},vd=class extends _d{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(di.DEFAULT_UP),this.updateMatrix(),this.groundColor=new W(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},yd=new lr,bd=new H,xd=new H,Sd=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new V(512,512),this.mapType=l,this.map=null,this.mapPass=null,this.matrix=new lr,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new rl,this._frameExtents=new V(1,1),this._viewportCount=1,this._viewports=[new ir(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;bd.setFromMatrixPosition(e.matrixWorld),t.position.copy(bd),xd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(xd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){yd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(yd,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(yd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Cd=new H,wd=new mn,Td=new H,Ed=class extends di{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new lr,this.projectionMatrix=new lr,this.projectionMatrixInverse=new lr,this.coordinateSystem=vt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Cd,wd,Td),Td.x===1&&Td.y===1&&Td.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Cd,wd,Td.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Cd,wd,Td),Td.x===1&&Td.y===1&&Td.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Cd,wd,Td.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},ef=new H,tf=new V,nf=new V,rf=class extends Ed{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=on*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(an*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return on*2*Math.atan(Math.tan(an*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ef.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ef.x,ef.y).multiplyScalar(-e/ef.z),ef.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ef.x,ef.y).multiplyScalar(-e/ef.z)}getViewSize(e,t){return this.getViewBounds(e,tf,nf),t.subVectors(nf,tf)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(an*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},af=class extends Ed{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},of=class extends Sd{constructor(){super(new af(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},sf=class extends _d{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(di.DEFAULT_UP),this.updateMatrix(),this.target=new di,this.shadow=new of}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},cf=class extends vo{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},lf=-90,uf=1,df=class extends di{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new rf(lf,uf,e,t);r.layers=this.layers,this.add(r);let i=new rf(lf,uf,e,t);i.layers=this.layers,this.add(i);let a=new rf(lf,uf,e,t);a.layers=this.layers,this.add(a);let o=new rf(lf,uf,e,t);o.layers=this.layers,this.add(o);let s=new rf(lf,uf,e,t);s.layers=this.layers,this.add(s);let c=new rf(lf,uf,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ff=class extends rf{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},pf=RegExp(`[\\[\\]\\.:\\/]`,`g`),mf=`[^\\[\\]\\.:\\/]`,hf=`((?:WC+[\\/:])*)`.replace(`WC`,mf),gf=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,mf),_f=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,mf),vf=RegExp(`^`+hf+`([^\\[\\]:\\/]+)?`+gf+_f+`$`),yf=[`material`,`materials`,`bones`,`map`],bf=[`__proto__`,`constructor`,`prototype`],xf=class{constructor(e,t,n){let r=n||Sf.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Sf=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(pf,``)}static parseTrackName(e){let t=vf.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);yf.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){R(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(bf.includes(r)||bf.includes(n.objectIndex)||bf.includes(i)||bf.includes(a)){z(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){z(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){z(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){z(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){z(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){z(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){z(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){z(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){z(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){z(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){z(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){z(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Sf.Composite=xf,Sf.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Sf.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Sf.prototype.GetterByBindingType=[Sf.prototype._getValue_direct,Sf.prototype._getValue_array,Sf.prototype._getValue_arrayElement,Sf.prototype._getValue_toArray],Sf.prototype.SetterByBindingTypeAndVersioning=[[Sf.prototype._setValue_direct,Sf.prototype._setValue_direct_setNeedsUpdate,Sf.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Sf.prototype._setValue_array,Sf.prototype._setValue_array_setNeedsUpdate,Sf.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Sf.prototype._setValue_arrayElement,Sf.prototype._setValue_arrayElement_setNeedsUpdate,Sf.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Sf.prototype._setValue_fromArray,Sf.prototype._setValue_fromArray_setNeedsUpdate,Sf.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};function Cf(e,t,n,r){let i=wf(r);switch(n){case S:return e*t;case D:case O:return e*t/i.components*i.byteLength;case k:case A:return e*t*2/i.components*i.byteLength;case C:return e*t*3/i.components*i.byteLength;case w:case ee:return e*t*4/i.components*i.byteLength;case j:case te:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case M:case ne:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case re:case ae:return Math.max(e,16)*Math.max(t,8)/4;case N:case ie:return Math.max(e,8)*Math.max(t,8)/2;case oe:case se:case le:case ue:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ce:case de:case fe:case pe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case me:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case he:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ge:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case _e:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ve:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ye:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case be:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case xe:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Se:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Ce:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case we:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Te:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Ee:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case et:case tt:case nt:return Math.ceil(e/4)*Math.ceil(t/4)*16;case rt:case it:return Math.ceil(e/4)*Math.ceil(t/4)*8;case at:case ot:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function wf(e){switch(e){case l:case u:return{byteLength:1,components:1};case f:case d:case g:return{byteLength:2,components:1};case _:case v:return{byteLength:2,components:4};case m:case p:case h:return{byteLength:4,components:1};case b:case x:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?R(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function Tf(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Ef(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var K={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},ep=class extends or{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new El(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new iu(5,5,5),i=new yu({name:`CubemapFromEquirect`,uniforms:du(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new mc(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=o),new df(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},tp=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new df(1,10,null),this._boxMesh=new mc(new iu(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=ap(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ip(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ap(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ip(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function np(e,t,n){return new ep(e,{minFilter:c,generateMipmaps:t,type:g,colorSpace:I,depthBuffer:n})}function rp(e,t,n){return new yu({name:e,uniforms:t,vertexShader:K.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function ip(e){return rp(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function ap(e){return rp(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var op=256,sp=256,cp=512,lp=class{constructor(e){this._cubeMapGenerator=new tp(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(un(6/i),16),op),s=Math.min(2*a,sp),c=2/s,l=2/a,u=Math.max(Math.sqrt(Math.max(i*i-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=np(a,!1,!1),n.texture.minFilter=o);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=up());let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/s),f.sourceSize.value=s,f.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(un(n),sp),cp);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=np(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function up(){return rp(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var q={common:{diffuse:{value:new W(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new U},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new U}},envmap:{envMap:{value:null},envMapRotation:{value:new U},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new U}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new U}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new U},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new U},normalScale:{value:new V(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new U},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new U}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new U}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new U}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new W(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new W(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0},uvTransform:{value:new U}},sprite:{diffuse:{value:new W(0xffffff)},opacity:{value:1},center:{value:new V(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new U},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0}}},dp={basic:{uniforms:fu([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.fog]),vertexShader:K.meshbasic_vert,fragmentShader:K.meshbasic_frag},lambert:{uniforms:fu([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new W(0)},envMapIntensity:{value:1}}]),vertexShader:K.meshlambert_vert,fragmentShader:K.meshlambert_frag},phong:{uniforms:fu([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new W(0)},specular:{value:new W(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:K.meshphong_vert,fragmentShader:K.meshphong_frag},standard:{uniforms:fu([q.common,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.roughnessmap,q.metalnessmap,q.fog,q.lights,{emissive:{value:new W(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:K.meshphysical_vert,fragmentShader:K.meshphysical_frag},toon:{uniforms:fu([q.common,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.gradientmap,q.fog,q.lights,{emissive:{value:new W(0)}}]),vertexShader:K.meshtoon_vert,fragmentShader:K.meshtoon_frag},matcap:{uniforms:fu([q.common,q.bumpmap,q.normalmap,q.displacementmap,q.fog,{matcap:{value:null}}]),vertexShader:K.meshmatcap_vert,fragmentShader:K.meshmatcap_frag},points:{uniforms:fu([q.points,q.fog]),vertexShader:K.points_vert,fragmentShader:K.points_frag},dashed:{uniforms:fu([q.common,q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:K.linedashed_vert,fragmentShader:K.linedashed_frag},depth:{uniforms:fu([q.common,q.displacementmap]),vertexShader:K.depth_vert,fragmentShader:K.depth_frag},normal:{uniforms:fu([q.common,q.bumpmap,q.normalmap,q.displacementmap,{opacity:{value:1}}]),vertexShader:K.meshnormal_vert,fragmentShader:K.meshnormal_frag},sprite:{uniforms:fu([q.sprite,q.fog]),vertexShader:K.sprite_vert,fragmentShader:K.sprite_frag},background:{uniforms:{uvTransform:{value:new U},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:K.background_vert,fragmentShader:K.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new U}},vertexShader:K.backgroundCube_vert,fragmentShader:K.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:K.cube_vert,fragmentShader:K.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:K.equirect_vert,fragmentShader:K.equirect_frag},distance:{uniforms:fu([q.common,q.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:K.distance_vert,fragmentShader:K.distance_frag},shadow:{uniforms:fu([q.lights,q.fog,{color:{value:new W(0)},opacity:{value:1}}]),vertexShader:K.shadow_vert,fragmentShader:K.shadow_frag}};dp.physical={uniforms:fu([dp.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new U},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new U},clearcoatNormalScale:{value:new V(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new U},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new U},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new U},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new U},sheen:{value:0},sheenColor:{value:new W(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new U},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new U},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new U},transmissionSamplerSize:{value:new V},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new U},attenuationDistance:{value:0},attenuationColor:{value:new W(0)},specularColor:{value:new W(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new U},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new U},anisotropyVector:{value:new V},anisotropyMap:{value:null},anisotropyMapTransform:{value:new U}}]),vertexShader:K.meshphysical_vert,fragmentShader:K.meshphysical_frag};var fp={r:0,b:0,g:0},pp=new lr,mp=new U;mp.set(-1,0,0,0,1,0,0,0,1);function hp(e,t,n,r,i,a){let o=new W(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?g(e):t.get(n)}return n}function g(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new lp(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function _(t,r){t.getRGB(fp,hu(e)),n.buffers.color.setClear(fp.r,fp.g,fp.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,_(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,_(o,s)},render:function(t){let r=!1,i=h(t);i===null?_(o,s):i&&i.isColor&&(_(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new mc(new iu(1,1,1),new yu({name:`BackgroundCubeMaterial`,uniforms:du(dp.backgroundCube.uniforms),vertexShader:dp.backgroundCube.vertexShader,fragmentShader:dp.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(pp.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(mp),l.material.toneMapped=bn.getTransfer(i.colorSpace)!==mt,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new mc(new cu(2,2),new yu({name:`BackgroundMaterial`,uniforms:du(dp.background.uniforms),vertexShader:dp.background.vertexShader,fragmentShader:dp.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=bn.getTransfer(i.colorSpace)!==mt,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function gp(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function _p(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function vp(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(R(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&R(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&R(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function yp(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Eo,s=new U,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var bp=256,xp=3,Sp=20,Cp=256,wp=16,Tp=3,Ep=new H,em=new W,tm=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new tp(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Ep}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(em));let h=new df(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(bp,un(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?bp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=np(e,!1,!1),n=Math.log2(e)-xp;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=np(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=nm(),this._integrationMaterial=rm());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/wp);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-Tp)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(Cp*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=im());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function nm(){return rp(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Cp}u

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
	`)}function rm(){return rp(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:wp}},`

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
	`)}function im(){return rp(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Sp}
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
	`)}function am(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new ep(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new tm(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new tm(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function om(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Et(`WebGLRenderer: `+e+` extension not supported.`),t}}}function sm(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?ro:no)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function cm(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function lm(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:z(`WebGLInfo: Unknown draw mode:`,r)}}}}function um(e,t,n){let r=new WeakMap,i=new ir;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let g=new Float32Array(p*m*4*u),_=new sr(g,p,m,u);_.type=h,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new V(p,m)},r.set(o,d);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function dm(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var fm={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function pm(e,t,n,r,i,a){let o=new or(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new vo;u.setAttribute(`position`,new G([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new G([0,2,0,0,2,0],2));let d=new bu({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new mc(u,d),p=new af(-1,1,1,-1,0,1),m=null,h=null,_=!1,v,b=null,x=[],S=!1,C=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new or(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}),c=new or(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new tu(t,n),a===!0&&(l.format=E,l.type=y)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(_||e.toneMapping===0&&x.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e){e.toneMapping=v,_=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=o,i=s;for(let t=0;t<x.length;t++){let a=x[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},bn.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=fm[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(b),e.render(f,p),b=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var mm=new rr,hm=new tu(1,1),gm=new nu(1),_m=new sr,vm=new cr,ym=new El,bm=[],xm=[],Sm=new Float32Array(16),Cm=new Float32Array(9),wm=new Float32Array(4);function Tm(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=bm[i];if(a===void 0&&(a=new Float32Array(i),bm[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Em(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function eh(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function th(e,t){let n=xm[t];n===void 0&&(n=new Int32Array(t),xm[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function nh(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function rh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Em(n,t))return;e.uniform2fv(this.addr,t),eh(n,t)}}function ih(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Em(n,t))return;e.uniform3fv(this.addr,t),eh(n,t)}}function ah(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Em(n,t))return;e.uniform4fv(this.addr,t),eh(n,t)}}function oh(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Em(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),eh(n,t)}else{if(Em(n,r))return;wm.set(r),e.uniformMatrix2fv(this.addr,!1,wm),eh(n,r)}}function sh(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Em(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),eh(n,t)}else{if(Em(n,r))return;Cm.set(r),e.uniformMatrix3fv(this.addr,!1,Cm),eh(n,r)}}function ch(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Em(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),eh(n,t)}else{if(Em(n,r))return;Sm.set(r),e.uniformMatrix4fv(this.addr,!1,Sm),eh(n,r)}}function lh(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function uh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Em(n,t))return;e.uniform2iv(this.addr,t),eh(n,t)}}function dh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Em(n,t))return;e.uniform3iv(this.addr,t),eh(n,t)}}function fh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Em(n,t))return;e.uniform4iv(this.addr,t),eh(n,t)}}function ph(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function mh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Em(n,t))return;e.uniform2uiv(this.addr,t),eh(n,t)}}function hh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Em(n,t))return;e.uniform3uiv(this.addr,t),eh(n,t)}}function gh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Em(n,t))return;e.uniform4uiv(this.addr,t),eh(n,t)}}function _h(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function vh(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?_h(hm):mm,n.setTexture2D(t||a,i)}function yh(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||vm,i)}function bh(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?_h(gm):ym,n.setTextureCube(t||a,i)}function xh(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||_m,i)}function Sh(e){switch(e){case 5126:return nh;case 35664:return rh;case 35665:return ih;case 35666:return ah;case 35674:return oh;case 35675:return sh;case 35676:return ch;case 5124:case 35670:return lh;case 35667:case 35671:return uh;case 35668:case 35672:return dh;case 35669:case 35673:return fh;case 5125:return ph;case 36294:return mh;case 36295:return hh;case 36296:return gh;case 35678:case 36198:case 36298:case 36306:case 35682:return vh;case 35679:case 36299:case 36307:return yh;case 35680:case 36300:case 36308:case 36293:return bh;case 36289:case 36303:case 36311:case 36292:return xh}}function Ch(e,t){e.uniform1fv(this.addr,t)}function wh(e,t){let n=Tm(t,this.size,2);e.uniform2fv(this.addr,n)}function Th(e,t){let n=Tm(t,this.size,3);e.uniform3fv(this.addr,n)}function Eh(e,t){let n=Tm(t,this.size,4);e.uniform4fv(this.addr,n)}function eg(e,t){let n=Tm(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function tg(e,t){let n=Tm(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function ng(e,t){let n=Tm(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function rg(e,t){e.uniform1iv(this.addr,t)}function ig(e,t){e.uniform2iv(this.addr,t)}function ag(e,t){e.uniform3iv(this.addr,t)}function og(e,t){e.uniform4iv(this.addr,t)}function sg(e,t){e.uniform1uiv(this.addr,t)}function cg(e,t){e.uniform2uiv(this.addr,t)}function lg(e,t){e.uniform3uiv(this.addr,t)}function ug(e,t){e.uniform4uiv(this.addr,t)}function dg(e,t,n){let r=this.cache,i=t.length,a=th(n,i),o;Em(r,a)||(e.uniform1iv(this.addr,a),eh(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?_h(hm):mm;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function fg(e,t,n){let r=this.cache,i=t.length,a=th(n,i);Em(r,a)||(e.uniform1iv(this.addr,a),eh(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||vm,a[e])}function pg(e,t,n){let r=this.cache,i=t.length,a=th(n,i),o;Em(r,a)||(e.uniform1iv(this.addr,a),eh(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?_h(gm):ym;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function mg(e,t,n){let r=this.cache,i=t.length,a=th(n,i);Em(r,a)||(e.uniform1iv(this.addr,a),eh(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||_m,a[e])}function hg(e){switch(e){case 5126:return Ch;case 35664:return wh;case 35665:return Th;case 35666:return Eh;case 35674:return eg;case 35675:return tg;case 35676:return ng;case 5124:case 35670:return rg;case 35667:case 35671:return ig;case 35668:case 35672:return ag;case 35669:case 35673:return og;case 5125:return sg;case 36294:return cg;case 36295:return lg;case 36296:return ug;case 35678:case 36198:case 36298:case 36306:case 35682:return dg;case 35679:case 36299:case 36307:return fg;case 35680:case 36300:case 36308:case 36293:return pg;case 36289:case 36303:case 36311:case 36292:return mg}}var gg=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Sh(t.type)}},_g=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=hg(t.type)}},vg=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},yg=/(\w+)(\])?(\[|\.)?/g;function bg(e,t){e.seq.push(t),e.map[t.id]=t}function xg(e,t,n){let r=e.name,i=r.length;for(yg.lastIndex=0;;){let a=yg.exec(r),o=yg.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){bg(n,l===void 0?new gg(s,e,t):new _g(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new vg(s),bg(n,e)),n=e}}}var Sg=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);xg(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Cg(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var wg=37297,Tg=0;function Eg(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var e_=new U;function t_(e){bn._getMatrix(e_,bn.workingColorSpace,e);let t=`mat3( ${e_.elements.map(e=>e.toFixed(4))} )`;switch(bn.getTransfer(e)){case L:return[t,`LinearTransferOETF`];case mt:return[t,`sRGBTransferOETF`];default:return R(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function n_(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Eg(e.getShaderSource(t),r)}return i}var r_={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},i_=new H;function a_(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function o_(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function s_(e){return e!==``}function c_(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function l_(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var u_=/^[ \t]*#include +<([\w\d./]+)>/gm;function d_(e){return e.replace(u_,f_)}function f_(e,t){let n=K[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return d_(n)}var p_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function m_(e){return e.replace(p_,h_)}function h_(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function g_(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var __={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},v_={302:`ENVMAP_MODE_REFRACTION`},y_={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function b_(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return __[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:v_[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:y_[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(s_).join(`
`),p=a_(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(s_).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(s_).join(`
`)).length>0&&(g+=`
`)):(h=[g_(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(s_).join(`
`),g=[g_(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:K.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=r_[t];return n===void 0?(R(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,K.colorspace_pars_fragment,function(e,t){let n=t_(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(bn.getLuminanceCoefficients(i_),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${i_.x.toFixed(4)}, ${i_.y.toFixed(4)}, ${i_.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(s_).join(`
`)),o=d_(o),o=c_(o,n),o=l_(o,n),s=d_(s),s=c_(s,n),s=l_(s,n),o=m_(o),s=m_(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=Cg(i,i.VERTEX_SHADER,v),x=Cg(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=n_(i,b,`vertex`),n=n_(i,x,`fragment`);z(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):R(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new Sg(i,m),w=o_(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,wg)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Tg++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var x_=0,S_=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new C_(e),t.set(e,n)),n}},C_=class{constructor(e){this.id=x_++,this.code=e,this.usedTimes=0}};function w_(e,t,n,r,i,a){let o=new br,s=new S_,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&R(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=dp[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let ee=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),te=m.isInstancedMesh===!0,M=m.isBatchedMesh===!0,ne=!!i.map,N=!!i.matcap,re=!!x,ie=re&&x.isPMREMTexture===!0,ae=!!i.aoMap,oe=!!i.lightMap,se=!!i.bumpMap&&i.wireframe===!1,ce=!!i.normalMap,le=!!i.displacementMap,ue=!!i.emissiveMap,de=!!i.metalnessMap,fe=!!i.roughnessMap,pe=i.anisotropy>0,me=i.clearcoat>0,he=i.diffuseRoughness>0,ge=i.dispersion>0,_e=i.retroreflectivity>0,ve=i.iridescence>0,ye=i.sheen>0,be=i.transmission>0,xe=pe&&!!i.anisotropyMap,Se=me&&!!i.clearcoatMap,Ce=me&&!!i.clearcoatNormalMap,we=me&&!!i.clearcoatRoughnessMap,Te=he&&!!i.diffuseRoughnessMap,Ee=ve&&!!i.iridescenceMap,et=ve&&!!i.iridescenceThicknessMap,tt=ye&&!!i.sheenColorMap,nt=ye&&!!i.sheenRoughnessMap,rt=!!i.specularMap,it=!!i.specularColorMap,at=!!i.specularIntensityMap,ot=be&&!!i.transmissionMap,st=be&&!!i.thicknessMap,ct=!!i.gradientMap,P=!!i.alphaMap,lt=i.alphaTest>0,ut=!!i.alphaHash,dt=!!i.extensions,F=0;i.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(F=e.toneMapping);let ft=ie?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,pt={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:M,batchingColor:M&&m._colorsTexture!==null,instancing:te,instancingColor:te&&m.instanceColor!==null,instancingMorph:te&&m.morphTexture!==null,outputColorSpace:ee===null?e.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:bn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ne,matcap:N,envMap:re,envMapMode:re&&x.mapping,envMapPMREM:ie,envMapMaxLod:ie?ft.length-1:null,envMapSize:ie?ft[0].width:null,aoMap:ae,lightMap:oe,bumpMap:se,normalMap:ce,displacementMap:le,emissiveMap:ue,normalMapObjectSpace:ce&&i.normalMapType===1,normalMapTangentSpace:ce&&i.normalMapType===0,packedNormalMap:ce&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:de,roughnessMap:fe,anisotropy:pe,anisotropyMap:xe,clearcoat:me,clearcoatMap:Se,clearcoatNormalMap:Ce,clearcoatRoughnessMap:we,diffuseRoughness:he,diffuseRoughnessMap:Te,dispersion:ge,retroreflection:_e,iridescence:ve,iridescenceMap:Ee,iridescenceThicknessMap:et,sheen:ye,sheenColorMap:tt,sheenRoughnessMap:nt,specularMap:rt,specularColorMap:it,specularIntensityMap:at,transmission:be,transmissionMap:ot,thicknessMap:st,gradientMap:ct,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:P,alphaTest:lt,alphaHash:ut,combine:i.combine,mapUv:ne&&p(i.map.channel),aoMapUv:ae&&p(i.aoMap.channel),lightMapUv:oe&&p(i.lightMap.channel),bumpMapUv:se&&p(i.bumpMap.channel),normalMapUv:ce&&p(i.normalMap.channel),displacementMapUv:le&&p(i.displacementMap.channel),emissiveMapUv:ue&&p(i.emissiveMap.channel),metalnessMapUv:de&&p(i.metalnessMap.channel),roughnessMapUv:fe&&p(i.roughnessMap.channel),anisotropyMapUv:xe&&p(i.anisotropyMap.channel),clearcoatMapUv:Se&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Ce&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:we&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Te&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Ee&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:et&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:tt&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:nt&&p(i.sheenRoughnessMap.channel),specularMapUv:rt&&p(i.specularMap.channel),specularColorMapUv:it&&p(i.specularColorMap.channel),specularIntensityMapUv:at&&p(i.specularIntensityMap.channel),transmissionMapUv:ot&&p(i.transmissionMap.channel),thicknessMapUv:st&&p(i.thicknessMap.channel),alphaMapUv:P&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ce||pe),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ne||P),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ce===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:F,decodeVideoTexture:ne&&i.map.isVideoTexture===!0&&bn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ue&&i.emissiveMap.isVideoTexture===!0&&bn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:dt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(dt&&i.extensions.multiDraw===!0||M)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return pt.vertexUv1s=c.has(1),pt.vertexUv2s=c.has(2),pt.vertexUv3s=c.has(3),c.clear(),pt},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(m(t,e),h(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=dp[t];n=gu.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new b_(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function T_(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function E_(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function e1(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function t1(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||E_),r.length>1&&r.sort(t||e1),i.length>1&&i.sort(t||e1)}}}function n1(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new t1,e.set(t,[i])):n>=r.length?(i=new t1,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function r1(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new H,color:new W};break;case`SpotLight`:n={position:new H,direction:new H,color:new W,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new H,color:new W,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new H,skyColor:new W,groundColor:new W};break;case`RectAreaLight`:n={color:new W,position:new H,halfWidth:new H,halfHeight:new H}}return e[t.id]=n,n}}}function i1(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var a1=0;function o1(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function s1(e){let t=new r1,n=i1(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new H,a=new lr,o=new lr;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(o1);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=q.LTC_FLOAT_1,r.rectAreaLTC2=q.LTC_FLOAT_2):(r.rectAreaLTC1=q.LTC_HALF_1,r.rectAreaLTC2=q.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=a1++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function c1(e){let t=new s1(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function l1(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new c1(e),t.set(n,[a])):r>=i.length?(a=new c1(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var u1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,d1=`uniform sampler2D shadow_pass;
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
}`,f1=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],p1=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],m1=new lr,h1=new H,g1=new H;function _1(e,t,n){let i=new rl,a=new V,s=new V,c=new ir,l=new Su,u=new Cu,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},_=new yu({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new V},radius:{value:4}},vertexShader:u1,fragmentShader:d1}),v=_.clone();v.defines.HORIZONTAL_PASS=1;let y=new vo;y.setAttribute(`position`,new to(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new mc(y,_),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(R(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.state;_.setBlending(0),_.buffers.depth.getReversed()===!0?_.buffers.color.setClear(0,0,0,0):_.buffers.color.setClear(1,1,1,1),_.buffers.depth.setTest(!0),_.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){R(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),s.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(s.x=Math.floor(f/y.x),a.x=s.x*y.x,p.mapSize.x=s.x),a.y>f&&(s.y=Math.floor(f/y.y),a.y=s.y*y.y,p.mapSize.y=s.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){R(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new or(a.x,a.y,{format:k,type:g,minFilter:o,magFilter:o,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new tu(a.x,a.y,h),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=T,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r}else d.isPointLight?(p.map=new ep(a.x),p.map.depthTexture=new nu(a.x,m)):(p.map=new or(a.x,a.y),p.map.depthTexture=new tu(a.x,a.y,m)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=T,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=o,p.map.depthTexture.magFilter=o):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let r=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),h1.setFromMatrixPosition(d.matrixWorld),e.position.copy(h1),g1.copy(e.position),g1.add(f1[t]),e.up.copy(p1[t]),e.lookAt(g1),e.updateMatrixWorld(),n.makeTranslation(-h1.x,-h1.y,-h1.z),m1.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(m1,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(s.x*n.x,s.y*n.y,s.x*n.z,s.y*n.w),_.viewport(c)}i=p.getFrustum(t),E(n,l,r,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);_.defines.VSM_SAMPLES!==n.blurSamples&&(_.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,_.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new or(a.x,a.y,{format:k,type:g}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),_.uniforms.shadow_pass.value=n.map.depthTexture,_.uniforms.resolution.value.set(n.map.width,n.map.height),_.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,_,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function E(n,r,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(i))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let i=t.update(n),s=n.material;if(Array.isArray(s)){let t=i.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,r,a,i,t,u),e.renderBufferDirect(a,null,i,t,n,u),n.onAfterShadow(e,n,r,a,i,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,r,a,i,t,null),e.renderBufferDirect(a,null,i,t,n,null),n.onAfterShadow(e,n,r,a,i,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)E(l[e],r,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function v1(e,t){let n=new function(){let t=!1,n=new ir,r=null,i=new ir(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?se(e.DEPTH_TEST):ce(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=tn[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?se(e.STENCIL_TEST):ce(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new W(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,ee=0,j=e.getParameter(e.VERSION);j.indexOf(`WebGL`)===-1?j.indexOf(`OpenGL ES`)!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),A=ee>=2):(ee=parseFloat(/^WebGL (\d)/.exec(j)[1]),A=ee>=1);let te=null,M={},ne=e.getParameter(e.SCISSOR_BOX),N=e.getParameter(e.VIEWPORT),re=new ir().fromArray(ne),ie=new ir().fromArray(N);function ae(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let oe={};oe[e.TEXTURE_2D]=ae(e.TEXTURE_2D,e.TEXTURE_2D,1),oe[e.TEXTURE_CUBE_MAP]=ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[e.TEXTURE_2D_ARRAY]=ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),oe[e.TEXTURE_3D]=ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),se(e.DEPTH_TEST),r.setFunc(3),fe(!1),pe(1),se(e.CULL_FACE),de(0);function se(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ce(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let le={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};le[103]=e.MIN,le[104]=e.MAX;let ue={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function de(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(ce(e.BLEND),p=!1);else if(p===!1&&(se(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:z(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:z(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:z(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:z(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(le[n],le[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ue[r],ue[i],ue[o],ue[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function fe(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function pe(t){t===0?ce(e.CULL_FACE):(se(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function me(t,n,i){t?(se(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):ce(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:se,disable:ce,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:de,setMaterial:function(t,a){t.side===2?ce(e.CULL_FACE):se(e.CULL_FACE);let o=t.side===1;a&&(o=!o),fe(o),t.blending===1&&t.transparent===!1?de(0):de(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),me(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?se(e.SAMPLE_ALPHA_TO_COVERAGE):ce(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:fe,setCullFace:pe,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:me,setScissorTest:function(t){t?se(e.SCISSOR_TEST):ce(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),te!==t&&(e.activeTexture(t),te=t)},bindTexture:function(t,n,r){r===void 0&&(r=te===null?e.TEXTURE0+k-1:te);let i=M[r];i===void 0&&(i={type:void 0,texture:void 0},M[r]=i),(i.type!==t||i.texture!==n)&&(te!==r&&(e.activeTexture(r),te=r),e.bindTexture(t,n||oe[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=M[te];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},scissor:function(t){re.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),re.copy(t))},viewport:function(t){ie.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ie.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},te=null,M={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new W(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,re.set(0,0,e.canvas.width,e.canvas.height),ie.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function y1(l,u,d,f,p,m,h){let g=u.has(`WEBGL_multisampled_render_to_texture`)?u.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new V,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function D(e,t){return T?new OffscreenCanvas(e,t):xt(`canvas`)}function O(e,t,n){let r=1,i=it(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=D(n,a));let o=t?D(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),R(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&R(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function k(e){return e.type===1015&&(u.has(`OES_texture_float_linear`)===!1||u.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function A(e){l.generateMipmap(e)}function ee(e){return e.isWebGLCubeRenderTarget?l.TEXTURE_CUBE_MAP:e.isWebGL3DRenderTarget?l.TEXTURE_3D:e.isWebGLArrayRenderTarget||e.isCompressedArrayTexture?l.TEXTURE_2D_ARRAY:l.TEXTURE_2D}function j(e,t,n,r,i,a=!1){if(e!==null){if(l[e]!==void 0)return l[e];R(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+e+`'`)}let o;r&&((o=u.get(`EXT_texture_norm16`))||R(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let s=t;if(t===l.RED&&(n===l.FLOAT&&(s=l.R32F),n===l.HALF_FLOAT&&(s=l.R16F),n===l.UNSIGNED_BYTE&&(s=l.R8),n===l.UNSIGNED_SHORT&&o&&(s=o.R16_EXT),n===l.SHORT&&o&&(s=o.R16_SNORM_EXT)),t===l.RED_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.R8UI),n===l.UNSIGNED_SHORT&&(s=l.R16UI),n===l.UNSIGNED_INT&&(s=l.R32UI),n===l.BYTE&&(s=l.R8I),n===l.SHORT&&(s=l.R16I),n===l.INT&&(s=l.R32I)),t===l.RG&&(n===l.FLOAT&&(s=l.RG32F),n===l.HALF_FLOAT&&(s=l.RG16F),n===l.UNSIGNED_BYTE&&(s=l.RG8),n===l.UNSIGNED_SHORT&&o&&(s=o.RG16_EXT),n===l.SHORT&&o&&(s=o.RG16_SNORM_EXT)),t===l.RG_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RG8UI),n===l.UNSIGNED_SHORT&&(s=l.RG16UI),n===l.UNSIGNED_INT&&(s=l.RG32UI),n===l.BYTE&&(s=l.RG8I),n===l.SHORT&&(s=l.RG16I),n===l.INT&&(s=l.RG32I)),t===l.RGB_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGB8UI),n===l.UNSIGNED_SHORT&&(s=l.RGB16UI),n===l.UNSIGNED_INT&&(s=l.RGB32UI),n===l.BYTE&&(s=l.RGB8I),n===l.SHORT&&(s=l.RGB16I),n===l.INT&&(s=l.RGB32I)),t===l.RGBA_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGBA8UI),n===l.UNSIGNED_SHORT&&(s=l.RGBA16UI),n===l.UNSIGNED_INT&&(s=l.RGBA32UI),n===l.BYTE&&(s=l.RGBA8I),n===l.SHORT&&(s=l.RGBA16I),n===l.INT&&(s=l.RGBA32I)),t===l.RGB&&(n===l.UNSIGNED_SHORT&&o&&(s=o.RGB16_EXT),n===l.SHORT&&o&&(s=o.RGB16_SNORM_EXT),n===l.UNSIGNED_INT_5_9_9_9_REV&&(s=l.RGB9_E5),n===l.UNSIGNED_INT_10F_11F_11F_REV&&(s=l.R11F_G11F_B10F)),t===l.RGBA){let e=a?L:bn.getTransfer(i);n===l.FLOAT&&(s=l.RGBA32F),n===l.HALF_FLOAT&&(s=l.RGBA16F),n===l.UNSIGNED_BYTE&&(s=e===`srgb`?l.SRGB8_ALPHA8:l.RGBA8),n===l.UNSIGNED_SHORT&&o&&(s=o.RGBA16_EXT),n===l.SHORT&&o&&(s=o.RGBA16_SNORM_EXT),n===l.UNSIGNED_SHORT_4_4_4_4&&(s=l.RGBA4),n===l.UNSIGNED_SHORT_5_5_5_1&&(s=l.RGB5_A1)}return(s===l.R16F||s===l.R32F||s===l.RG16F||s===l.RG32F||s===l.RGBA16F||s===l.RGBA32F)&&u.get(`EXT_color_buffer_float`),s}function te(e,t){let n;return e?t===null||t===1014||t===1020?n=l.DEPTH24_STENCIL8:t===1015?n=l.DEPTH32F_STENCIL8:t===1012&&(n=l.DEPTH24_STENCIL8,R(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):t===null||t===1014||t===1020?n=l.DEPTH_COMPONENT24:t===1015?n=l.DEPTH_COMPONENT32F:t===1012&&(n=l.DEPTH_COMPONENT16),n}function M(e,t){return k(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function ne(e){let t=new WeakRef(e);f.get(e).__ref=t,C.add(t),w.register(e,t,t)}function N(e){let t=f.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function re(e){ae(e.target)}function ie(e){oe(e.target)}function ae(e){e.removeEventListener(`dispose`,re),N(e),se(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function oe(e){e.removeEventListener(`dispose`,ie),N(e),le(e)}function se(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=S.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&ce(e),Object.keys(r).length===0&&S.delete(n)}f.remove(e)}function ce(e){let t=f.get(e);l.deleteTexture(t.__webglTexture);let n=e.source,r=S.get(n);delete r[t.__cacheKey],h.memory.textures--}function le(e){let t=f.get(e);t.__depthDisposeCallback&&t.__depthDisposeCallback();let n=e.depthTexture;if(n&&n.renderTarget===e&&ae(n),e.isWebGLCubeRenderTarget)for(let e=0;e<6;e++){if(Array.isArray(t.__webglFramebuffer[e]))for(let n=0;n<t.__webglFramebuffer[e].length;n++)l.deleteFramebuffer(t.__webglFramebuffer[e][n]);else l.deleteFramebuffer(t.__webglFramebuffer[e]);t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer[e])}else{if(Array.isArray(t.__webglFramebuffer))for(let e=0;e<t.__webglFramebuffer.length;e++)l.deleteFramebuffer(t.__webglFramebuffer[e]);else l.deleteFramebuffer(t.__webglFramebuffer);if(t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer),t.__webglMultisampledFramebuffer&&l.deleteFramebuffer(t.__webglMultisampledFramebuffer),t.__webglColorRenderbuffer)for(let e=0;e<t.__webglColorRenderbuffer.length;e++)t.__webglColorRenderbuffer[e]&&l.deleteRenderbuffer(t.__webglColorRenderbuffer[e]);t.__webglDepthRenderbuffer&&l.deleteRenderbuffer(t.__webglDepthRenderbuffer)}let r=e.textures;for(let e=0,t=r.length;e<t;e++){let t=f.get(r[e]);t.__webglTexture&&(l.deleteTexture(t.__webglTexture),h.memory.textures--),f.remove(r[e])}f.remove(e)}let ue=0;function de(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function fe(e,t){let n=f.get(e);if(e.isVideoTexture&&function(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}(e),e.isRenderTargetTexture===!1&&e.isExternalTexture!==!0&&e.version>0&&n.__version!==e.version){let r=e.image;if(r===null)R(`WebGLRenderer: Texture marked for update but no image data found.`);else if(r.complete===!1)R(`WebGLRenderer: Texture marked for update but image is incomplete`);else{xe(n,e,t);return}}else e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null);d.bindTexture(l.TEXTURE_2D,n.__webglTexture,l.TEXTURE0+t)}function pe(e,t){let n=f.get(e);e.version>0&&n.__version!==e.version?Se(n,e,t):d.bindTexture(l.TEXTURE_CUBE_MAP,n.__webglTexture,l.TEXTURE0+t)}let me={[e]:l.REPEAT,[t]:l.CLAMP_TO_EDGE,[n]:l.MIRRORED_REPEAT},he={[r]:l.NEAREST,[i]:l.NEAREST_MIPMAP_NEAREST,[a]:l.NEAREST_MIPMAP_LINEAR,[o]:l.LINEAR,[s]:l.LINEAR_MIPMAP_NEAREST,[c]:l.LINEAR_MIPMAP_LINEAR},ge={512:l.NEVER,519:l.ALWAYS,513:l.LESS,515:l.LEQUAL,514:l.EQUAL,518:l.GEQUAL,516:l.GREATER,517:l.NOTEQUAL};function _e(e,t){let n=t.magFilter,a=t.minFilter;if(t.type===1015&&t.format!==1026&&t.format!==1027&&u.has(`OES_texture_float_linear`)===!1&&((n!==1003||a!==1003&&a!==1004)&&Et(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),n=r,a=a!==1003&&a!==1006&&t.mipmaps.length>0?i:r),l.texParameteri(e,l.TEXTURE_WRAP_S,me[t.wrapS]),l.texParameteri(e,l.TEXTURE_WRAP_T,me[t.wrapT]),(e===l.TEXTURE_3D||e===l.TEXTURE_2D_ARRAY)&&l.texParameteri(e,l.TEXTURE_WRAP_R,me[t.wrapR]),l.texParameteri(e,l.TEXTURE_MAG_FILTER,he[n]),l.texParameteri(e,l.TEXTURE_MIN_FILTER,he[a]),t.compareFunction&&(l.texParameteri(e,l.TEXTURE_COMPARE_MODE,l.COMPARE_REF_TO_TEXTURE),l.texParameteri(e,l.TEXTURE_COMPARE_FUNC,ge[t.compareFunction])),u.has(`EXT_texture_filter_anisotropic`)===!0){if(t.magFilter===1003||t.minFilter!==1005&&t.minFilter!==1008||t.type===1015&&u.has(`OES_texture_float_linear`)===!1)return;if(t.anisotropy>1||f.get(t).__currentAnisotropy){let n=u.get(`EXT_texture_filter_anisotropic`);l.texParameterf(e,n.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(t.anisotropy,p.getMaxAnisotropy())),f.get(t).__currentAnisotropy=t.anisotropy}}}function ve(e,t){let n=!1;e.__webglInit===void 0&&(e.__webglInit=!0,t.addEventListener(`dispose`,re),ne(t));let r=t.source,i=S.get(r);i===void 0&&(i={},S.set(r,i));let a=de(t);if(a!==e.__cacheKey){i[a]===void 0&&(i[a]={texture:l.createTexture(),usedTimes:0},h.memory.textures++,n=!0),i[a].usedTimes++;let r=i[e.__cacheKey];r!==void 0&&(i[e.__cacheKey].usedTimes--,r.usedTimes===0&&ce(t)),e.__cacheKey=a,e.__webglTexture=i[a].texture}return n}function ye(e,t,n){return Math.floor(Math.floor(e/n)/t)}function be(e,t,n,r){let i=e.updateRanges;if(i.length===0)d.texSubImage2D(l.TEXTURE_2D,0,0,0,t.width,t.height,n,r,t.data);else{i.sort((e,t)=>e.start-t.start);let a=0;for(let e=1;e<i.length;e++){let n=i[a],r=i[e],o=n.start+n.count,s=ye(r.start,t.width,4),c=ye(n.start,t.width,4);r.start<=o+1&&s===c&&ye(r.start+r.count-1,t.width,4)===s?n.count=Math.max(n.count,r.start+r.count-n.start):(++a,i[a]=r)}i.length=a+1;let o=d.getParameter(l.UNPACK_ROW_LENGTH),s=d.getParameter(l.UNPACK_SKIP_PIXELS),c=d.getParameter(l.UNPACK_SKIP_ROWS);d.pixelStorei(l.UNPACK_ROW_LENGTH,t.width);for(let e=0,a=i.length;e<a;e++){let a=i[e],o=Math.floor(a.start/4),s=Math.ceil(a.count/4),c=o%t.width,u=Math.floor(o/t.width),f=s;d.pixelStorei(l.UNPACK_SKIP_PIXELS,c),d.pixelStorei(l.UNPACK_SKIP_ROWS,u),d.texSubImage2D(l.TEXTURE_2D,0,c,u,f,1,n,r,t.data)}e.clearUpdateRanges(),d.pixelStorei(l.UNPACK_ROW_LENGTH,o),d.pixelStorei(l.UNPACK_SKIP_PIXELS,s),d.pixelStorei(l.UNPACK_SKIP_ROWS,c)}}function xe(e,t,n){let r=l.TEXTURE_2D;(t.isDataArrayTexture||t.isCompressedArrayTexture)&&(r=l.TEXTURE_2D_ARRAY),t.isData3DTexture&&(r=l.TEXTURE_3D);let i=ve(e,t),a=t.source;d.bindTexture(r,e.__webglTexture,l.TEXTURE0+n);let o=f.get(a);if(a.version!==o.__version||i===!0){if(d.activeTexture(l.TEXTURE0+n),!(typeof ImageBitmap<`u`&&t.image instanceof ImageBitmap)){let e=bn.getPrimaries(bn.workingColorSpace),n=t.colorSpace===``?null:bn.getPrimaries(t.colorSpace),r=t.colorSpace===``||e===n?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,r)}d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment);let s=O(t.image,!1,p.maxTextureSize);s=rt(t,s);let c=m.convert(t.format,t.colorSpace),u=m.convert(t.type),f=j(t.internalFormat,c,u,t.normalized,t.colorSpace,t.isVideoTexture);_e(r,t);let h,g=t.mipmaps,_=t.isVideoTexture!==!0,v=o.__version===void 0||i===!0,y=a.dataReady,x=M(t,s);if(t.isDepthTexture)f=te(t.format===E,t.type),v&&(_?d.texStorage2D(l.TEXTURE_2D,1,f,s.width,s.height):d.texImage2D(l.TEXTURE_2D,0,f,s.width,s.height,0,c,u,null));else if(t.isDataTexture){if(g.length>0){_&&v&&d.texStorage2D(l.TEXTURE_2D,x,f,g[0].width,g[0].height);for(let e=0,t=g.length;e<t;e++)h=g[e],_?y&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,h.width,h.height,c,u,h.data):d.texImage2D(l.TEXTURE_2D,e,f,h.width,h.height,0,c,u,h.data);t.generateMipmaps=!1}else _?(v&&d.texStorage2D(l.TEXTURE_2D,x,f,s.width,s.height),y&&be(t,s,c,u)):d.texImage2D(l.TEXTURE_2D,0,f,s.width,s.height,0,c,u,s.data)}else if(t.isCompressedTexture){if(t.isCompressedArrayTexture){_&&v&&d.texStorage3D(l.TEXTURE_2D_ARRAY,x,f,g[0].width,g[0].height,s.depth);for(let e=0,n=g.length;e<n;e++)if(h=g[e],t.format!==1023){if(c!==null){if(_){if(y){if(t.layerUpdates.size>0){let n=Cf(h.width,h.height,t.format,t.type);for(let r of t.layerUpdates){let t=h.data.subarray(r*n/h.data.BYTES_PER_ELEMENT,(r+1)*n/h.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,e,0,0,r,h.width,h.height,1,c,t)}}else d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,e,0,0,0,h.width,h.height,s.depth,c,h.data)}}else d.compressedTexImage3D(l.TEXTURE_2D_ARRAY,e,f,h.width,h.height,s.depth,0,h.data,0,0)}else R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?y&&d.texSubImage3D(l.TEXTURE_2D_ARRAY,e,0,0,0,h.width,h.height,s.depth,c,u,h.data):d.texImage3D(l.TEXTURE_2D_ARRAY,e,f,h.width,h.height,s.depth,0,c,u,h.data);t.layerUpdates.size>0&&t.clearLayerUpdates()}else{_&&v&&d.texStorage2D(l.TEXTURE_2D,x,f,g[0].width,g[0].height);for(let e=0,n=g.length;e<n;e++)h=g[e],t.format===1023?_?y&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,h.width,h.height,c,u,h.data):d.texImage2D(l.TEXTURE_2D,e,f,h.width,h.height,0,c,u,h.data):c===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?y&&d.compressedTexSubImage2D(l.TEXTURE_2D,e,0,0,h.width,h.height,c,h.data):d.compressedTexImage2D(l.TEXTURE_2D,e,f,h.width,h.height,0,h.data)}}else if(t.isDataArrayTexture){if(_){if(v&&d.texStorage3D(l.TEXTURE_2D_ARRAY,x,f,s.width,s.height,s.depth),y){if(t.layerUpdates.size>0){let e=Cf(s.width,s.height,t.format,t.type);for(let n of t.layerUpdates){let t=s.data.subarray(n*e/s.data.BYTES_PER_ELEMENT,(n+1)*e/s.data.BYTES_PER_ELEMENT);d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,n,s.width,s.height,1,c,u,t)}t.clearLayerUpdates()}else d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,0,s.width,s.height,s.depth,c,u,s.data)}}else d.texImage3D(l.TEXTURE_2D_ARRAY,0,f,s.width,s.height,s.depth,0,c,u,s.data)}else if(t.isData3DTexture)_?(v&&d.texStorage3D(l.TEXTURE_3D,x,f,s.width,s.height,s.depth),y&&d.texSubImage3D(l.TEXTURE_3D,0,0,0,0,s.width,s.height,s.depth,c,u,s.data)):d.texImage3D(l.TEXTURE_3D,0,f,s.width,s.height,s.depth,0,c,u,s.data);else if(t.isFramebufferTexture){if(v){if(_)d.texStorage2D(l.TEXTURE_2D,x,f,s.width,s.height);else{let e=s.width,t=s.height;for(let n=0;n<x;n++)d.texImage2D(l.TEXTURE_2D,n,f,e,t,0,c,u,null),e>>=1,t>>=1}}}else if(t.isHTMLTexture){if(typeof l.texElementSubImage2D==`function`){let n=l.canvas,r;if(n.getAttribute(`content`)!==`drawable`&&n.setAttribute(`content`,`drawable`),s.hasAttribute(`drawable`)||s.setAttribute(`drawable`,``),s.parentNode!==n){n.appendChild(s),b.add(t),n.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}try{r=n.getElementImageDefaultSize(s)}catch(e){if(e.name!==`InvalidStateError`)throw e;n.requestPaint();return}let i=Math.ceil(r.width),a=Math.ceil(r.height);if(i===0||a===0)return;(v||e.__width!==i||e.__height!==a)&&(d.texImage2D(l.TEXTURE_2D,0,l.RGBA8,i,a,0,l.RGBA,l.UNSIGNED_BYTE,null),e.__width=i,e.__height=a),l.texElementSubImage2D(l.TEXTURE_2D,0,0,0,s,{width:i,height:a}),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_MIN_FILTER,l.LINEAR),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_S,l.CLAMP_TO_EDGE),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_T,l.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&v){let e=it(g[0]);d.texStorage2D(l.TEXTURE_2D,x,f,e.width,e.height)}for(let e=0,t=g.length;e<t;e++)h=g[e],_?y&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,c,u,h):d.texImage2D(l.TEXTURE_2D,e,f,c,u,h);t.generateMipmaps=!1}else if(_){if(v){let e=it(s);d.texStorage2D(l.TEXTURE_2D,x,f,e.width,e.height)}y&&d.texSubImage2D(l.TEXTURE_2D,0,0,0,c,u,s)}else d.texImage2D(l.TEXTURE_2D,0,f,c,u,s);k(t)&&t.mipmapsAutoUpdate===!0&&A(r),o.__version=a.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function Se(e,t,n){if(t.image.length!==6)return;let r=ve(e,t),i=t.source;d.bindTexture(l.TEXTURE_CUBE_MAP,e.__webglTexture,l.TEXTURE0+n);let a=f.get(i);if(i.version!==a.__version||r===!0){d.activeTexture(l.TEXTURE0+n);let e=bn.getPrimaries(bn.workingColorSpace),o=t.colorSpace===``?null:bn.getPrimaries(t.colorSpace),s=t.colorSpace===``||e===o?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,s);let c=t.isCompressedTexture||t.image[0].isCompressedTexture,u=t.image[0]&&t.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!c&&!u?f[e]=O(t.image[e],!0,p.maxCubemapSize):f[e]=u?t.image[e].image:t.image[e],f[e]=rt(t,f[e]);let h=f[0],g=m.convert(t.format,t.colorSpace),_=m.convert(t.type),v=j(t.internalFormat,g,_,t.normalized,t.colorSpace),y=t.isVideoTexture!==!0,b=a.__version===void 0||r===!0,x=i.dataReady,S=M(t,h),C;if(_e(l.TEXTURE_CUBE_MAP,t),t.isDepthTexture){if(v=te(t.format===E,t.type),b){if(y)d.texStorage2D(l.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let e=0;e<6;e++)d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,h.width,h.height,0,g,_,null)}}else if(c){y&&b&&d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let e=0;e<6;e++){C=f[e].mipmaps;for(let n=0;n<C.length;n++){let r=C[n];t.format===1023?y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,_,r.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,g,_,r.data):g===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&d.compressedTexSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,r.data):d.compressedTexImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,r.data)}}}else{if(C=t.mipmaps,y&&b){C.length>0&&S++;let e=it(f[0]);d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,e.width,e.height)}for(let e=0;e<6;e++)if(u){y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,f[e].width,f[e].height,g,_,f[e].data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,f[e].width,f[e].height,0,g,_,f[e].data);for(let t=0;t<C.length;t++){let n=C[t].image[e].image;y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,n.width,n.height,g,_,n.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,n.width,n.height,0,g,_,n.data)}}else{y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,g,_,f[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,g,_,f[e]);for(let t=0;t<C.length;t++){let n=C[t];y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,g,_,n.image[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,g,_,n.image[e])}}}k(t)&&t.mipmapsAutoUpdate===!0&&A(l.TEXTURE_CUBE_MAP),a.__version=i.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function Ce(e,t,n,r,i,a){let o=m.convert(n.format,n.colorSpace),s=m.convert(n.type),c=j(n.internalFormat,o,s,n.normalized,n.colorSpace),u=f.get(t),p=f.get(n);if(p.__renderTarget=t,!u.__hasExternalTextures){let e=Math.max(1,t.width>>a),n=Math.max(1,t.height>>a);i===l.TEXTURE_3D||i===l.TEXTURE_2D_ARRAY?d.texImage3D(i,a,c,e,n,t.depth,0,o,s,null):d.texImage2D(i,a,c,e,n,0,o,s,null)}d.bindFramebuffer(l.FRAMEBUFFER,e),nt(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,r,i,p.__webglTexture,0,tt(t)):(i===l.TEXTURE_2D||i>=l.TEXTURE_CUBE_MAP_POSITIVE_X&&i<=l.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&l.framebufferTexture2D(l.FRAMEBUFFER,r,i,p.__webglTexture,a),d.bindFramebuffer(l.FRAMEBUFFER,null)}function we(e,t,n){if(l.bindRenderbuffer(l.RENDERBUFFER,e),t.depthBuffer){let r=t.depthTexture,i=r&&r.isDepthTexture?r.type:null,a=te(t.stencilBuffer,i),o=t.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;nt(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,tt(t),a,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,tt(t),a,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,a,t.width,t.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,o,l.RENDERBUFFER,e)}else{let e=t.textures;for(let r=0;r<e.length;r++){let i=e[r],a=m.convert(i.format,i.colorSpace),o=m.convert(i.type),s=j(i.internalFormat,a,o,i.normalized,i.colorSpace);nt(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,tt(t),s,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,tt(t),s,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,s,t.width,t.height)}}l.bindRenderbuffer(l.RENDERBUFFER,null)}function Te(e,t,n){let r=t.isWebGLCubeRenderTarget===!0;if(d.bindFramebuffer(l.FRAMEBUFFER,e),!(t.depthTexture&&t.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let i=f.get(t.depthTexture);i.__renderTarget=t;let a=r?t.depthTexture.image[0]:t.depthTexture.image;i.__webglTexture&&a.width===t.width&&a.height===t.height||(a.width=t.width,a.height=t.height,t.depthTexture.needsUpdate=!0),r?pe(t.depthTexture,0):fe(t.depthTexture,0);let o=i.__webglTexture,s=tt(t),c=r?l.TEXTURE_CUBE_MAP_POSITIVE_X+n:l.TEXTURE_2D,u=t.depthTexture.format===1027?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;if(t.depthTexture.format===1026)nt(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,u,c,o,0,s):l.framebufferTexture2D(l.FRAMEBUFFER,u,c,o,0);else if(t.depthTexture.format===1027)nt(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,u,c,o,0,s):l.framebufferTexture2D(l.FRAMEBUFFER,u,c,o,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Ee(e){let t=f.get(e),n=e.isWebGLCubeRenderTarget===!0;if(t.__boundDepthTexture!==e.depthTexture){let n=e.depthTexture;if(t.__depthDisposeCallback&&t.__depthDisposeCallback(),n){let e=()=>{delete t.__boundDepthTexture,delete t.__depthDisposeCallback,n.removeEventListener(`dispose`,e)};n.addEventListener(`dispose`,e),t.__depthDisposeCallback=e}t.__boundDepthTexture=n}if(e.depthTexture&&!t.__autoAllocateDepthBuffer){if(n)for(let n=0;n<6;n++)Te(t.__webglFramebuffer[n],e,n);else e.texture.mipmaps.length>0?Te(t.__webglFramebuffer[0],e,0):Te(t.__webglFramebuffer,e,0)}else if(n){t.__webglDepthbuffer=[];for(let n=0;n<6;n++)if(d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[n]),t.__webglDepthbuffer[n]===void 0)t.__webglDepthbuffer[n]=l.createRenderbuffer(),we(t.__webglDepthbuffer[n],e,!1);else{let r=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,i=t.__webglDepthbuffer[n];l.bindRenderbuffer(l.RENDERBUFFER,i),l.framebufferRenderbuffer(l.FRAMEBUFFER,r,l.RENDERBUFFER,i)}}else if(e.texture.mipmaps.length>0?d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[0]):d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer),t.__webglDepthbuffer===void 0)t.__webglDepthbuffer=l.createRenderbuffer(),we(t.__webglDepthbuffer,e,!1);else{let n=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,r=t.__webglDepthbuffer;l.bindRenderbuffer(l.RENDERBUFFER,r),l.framebufferRenderbuffer(l.FRAMEBUFFER,n,l.RENDERBUFFER,r)}d.bindFramebuffer(l.FRAMEBUFFER,null)}let et=[];function tt(e){return Math.min(p.maxSamples,e.samples)}function nt(e){let t=f.get(e);return e.samples>0&&u.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function rt(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(bn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&R(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):z(`WebGLTextures: Unsupported texture color space:`,n)),t}function it(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=ue;return e>=p.maxTextures&&R(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+p.maxTextures),ue+=1,e},this.resetTextureUnits=function(){ue=0},this.getTextureUnits=function(){return ue},this.setTextureUnits=function(e){ue=e},this.setTexture2D=fe,this.setTexture2DArray=function(e,t){let n=f.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?xe(n,e,t):(e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null),d.bindTexture(l.TEXTURE_2D_ARRAY,n.__webglTexture,l.TEXTURE0+t))},this.setTexture3D=function(e,t){let n=f.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?xe(n,e,t):d.bindTexture(l.TEXTURE_3D,n.__webglTexture,l.TEXTURE0+t)},this.setTextureCube=pe,this.rebindTextures=function(e,t,n){let r=f.get(e);t!==void 0&&Ce(r.__webglFramebuffer,e,e.texture,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,0),n!==void 0&&Ee(e)},this.setupRenderTarget=function(e){let t=e.texture,n=f.get(e),r=f.get(t);e.addEventListener(`dispose`,ie),ne(e);let i=e.textures,a=e.isWebGLCubeRenderTarget===!0,o=i.length>1;if(o||(r.__webglTexture===void 0&&(r.__webglTexture=l.createTexture()),r.__version=t.version,h.memory.textures++),a){n.__webglFramebuffer=[];for(let e=0;e<6;e++)if(t.mipmaps.length>0){n.__webglFramebuffer[e]=[];for(let r=0;r<t.mipmaps.length;r++)n.__webglFramebuffer[e][r]=l.createFramebuffer()}else n.__webglFramebuffer[e]=l.createFramebuffer()}else{if(t.mipmaps.length>0){n.__webglFramebuffer=[];for(let e=0;e<t.mipmaps.length;e++)n.__webglFramebuffer[e]=l.createFramebuffer()}else n.__webglFramebuffer=l.createFramebuffer();if(o)for(let e=0,t=i.length;e<t;e++){let t=f.get(i[e]);t.__webglTexture===void 0&&(t.__webglTexture=l.createTexture(),h.memory.textures++)}if(e.samples>0&&nt(e)===!1){n.__webglMultisampledFramebuffer=l.createFramebuffer(),n.__webglColorRenderbuffer=[],d.bindFramebuffer(l.FRAMEBUFFER,n.__webglMultisampledFramebuffer);for(let t=0;t<i.length;t++){let r=i[t];n.__webglColorRenderbuffer[t]=l.createRenderbuffer(),l.bindRenderbuffer(l.RENDERBUFFER,n.__webglColorRenderbuffer[t]);let a=m.convert(r.format,r.colorSpace),o=m.convert(r.type),s=j(r.internalFormat,a,o,r.normalized,r.colorSpace,e.isXRRenderTarget===!0),c=tt(e);l.renderbufferStorageMultisample(l.RENDERBUFFER,c,s,e.width,e.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+t,l.RENDERBUFFER,n.__webglColorRenderbuffer[t])}l.bindRenderbuffer(l.RENDERBUFFER,null),e.depthBuffer&&(n.__webglDepthRenderbuffer=l.createRenderbuffer(),we(n.__webglDepthRenderbuffer,e,!0)),d.bindFramebuffer(l.FRAMEBUFFER,null)}}if(a){d.bindTexture(l.TEXTURE_CUBE_MAP,r.__webglTexture),_e(l.TEXTURE_CUBE_MAP,t);for(let r=0;r<6;r++)if(t.mipmaps.length>0)for(let i=0;i<t.mipmaps.length;i++)Ce(n.__webglFramebuffer[r][i],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,i);else Ce(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,0);k(t)?A(l.TEXTURE_CUBE_MAP):t.mipmaps.length>0&&l.texParameteri(l.TEXTURE_CUBE_MAP,l.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),d.unbindTexture()}else if(o){for(let t=0,r=i.length;t<r;t++){let r=i[t],a=f.get(r),o=l.TEXTURE_2D;(e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(o=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(o,a.__webglTexture),_e(o,r),Ce(n.__webglFramebuffer,e,r,l.COLOR_ATTACHMENT0+t,o,0),k(r)&&A(o)}d.unbindTexture()}else{let i=l.TEXTURE_2D;if((e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(i=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(i,r.__webglTexture),_e(i,t),t.mipmaps.length>0)for(let r=0;r<t.mipmaps.length;r++)Ce(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,i,r);else Ce(n.__webglFramebuffer,e,t,l.COLOR_ATTACHMENT0,i,0);k(t)?A(i):t.mipmaps.length>0&&l.texParameteri(i,l.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),d.unbindTexture()}e.depthBuffer&&Ee(e)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(k(r)&&r.mipmapsAutoUpdate===!0){let t=ee(e),n=f.get(r).__webglTexture;d.bindTexture(t,n),A(t),d.unbindTexture()}}},this.updateMultisampleRenderTarget=function(e){if(e.samples>0){if(nt(e)===!1){let t=e.textures,n=e.width,r=e.height,i=l.COLOR_BUFFER_BIT,a=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,o=f.get(e),s=t.length>1;if(s)for(let e=0;e<t.length;e++)d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,null),d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,null,0);d.bindFramebuffer(l.READ_FRAMEBUFFER,o.__webglMultisampledFramebuffer),e.texture.mipmaps.length>0?d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer[0]):d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer);for(let c=0;c<t.length;c++){if(e.resolveDepthBuffer&&(e.depthBuffer&&(i|=l.DEPTH_BUFFER_BIT),e.stencilBuffer&&e.resolveStencilBuffer&&(i|=l.STENCIL_BUFFER_BIT)),s){l.framebufferRenderbuffer(l.READ_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.RENDERBUFFER,o.__webglColorRenderbuffer[c]);let e=f.get(t[c]).__webglTexture;l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,e,0)}l.blitFramebuffer(0,0,n,r,0,0,n,r,i,l.NEAREST),_===!0&&(et.length=0,et.push(l.COLOR_ATTACHMENT0+c),e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&et.push(a),l.invalidateFramebuffer(l.READ_FRAMEBUFFER,et))}if(d.bindFramebuffer(l.READ_FRAMEBUFFER,null),d.bindFramebuffer(l.DRAW_FRAMEBUFFER,null),s)for(let e=0;e<t.length;e++){d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,o.__webglColorRenderbuffer[e]);let n=f.get(t[e]).__webglTexture;d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,n,0)}d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglMultisampledFramebuffer)}else if(e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&_){let t=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;l.invalidateFramebuffer(l.DRAW_FRAMEBUFFER,[t])}}},this.setupDepthRenderbuffer=Ee,this.setupFrameBufferTexture=Ce,this.useMultisampledRTT=nt,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?oe(t):ae(t))}C.clear(),b.clear()}}function b1(e,t){return{convert:function(n,r=``){let i,a=bn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var x1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,S1=`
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

}`,C1=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ru(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new yu({vertexShader:x1,fragmentShader:S1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new mc(new cu(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},w1=class extends nn{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,u=null,d=null,f=null,p=null,h=null,g=typeof XRWebGLBinding<`u`,_=new C1,v={},b=t.getContextAttributes(),x=null,S=null,C=[],D=[],O=new V,k=null,A=null,ee=new rf;ee.viewport=new ir;let j=new rf;j.viewport=new ir;let te=[ee,j],M=new ff,ne=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new mi,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new mi,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new mi,C[e]=t),t.getHandSpace()};function re(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ie(){r.removeEventListener(`select`,re),r.removeEventListener(`selectstart`,re),r.removeEventListener(`selectend`,re),r.removeEventListener(`squeeze`,re),r.removeEventListener(`squeezestart`,re),r.removeEventListener(`squeezeend`,re),r.removeEventListener(`end`,ie),r.removeEventListener(`inputsourceschange`,ae);for(let e=0;e<C.length;e++){let t=D[e];t!==null&&(D[e]=null,C[e].disconnect(t))}ne=null,N=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,le.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(O.width,O.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(u){if((r=u)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,re),r.addEventListener(`selectstart`,re),r.addEventListener(`selectend`,re),r.addEventListener(`squeeze`,re),r.addEventListener(`squeezestart`,re),r.addEventListener(`squeezeend`,re),r.addEventListener(`end`,ie),r.addEventListener(`inputsourceschange`,ae),b.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;b.depth&&(o=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?E:T,a=b.stencil?y:m);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new or(f.textureWidth,f.textureHeight,{format:w,type:l,depthTexture:new tu(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new or(p.framebufferWidth,p.framebufferHeight,{format:w,type:l,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),le.setContext(r),le.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function ae(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function oe(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),M.near=j.near=ee.near=t,M.far=j.far=ee.far=n,(ne!==M.near||N!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),ne=M.near,N=M.far),M.layers.mask=e.layers.mask|6,ee.layers.mask=M.layers.mask&-5,j.layers.mask=M.layers.mask&-3;let i=e.parent,a=M.cameras;oe(M,i);for(let e=0;e<a.length;e++)oe(a[e],i);M.projectionMatrix.copy(ee.projectionMatrix),M.projectionMatrixInverse.copy(ee.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),se(e,M,i)};function se(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=on*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)},this.getCameraTexture=function(e){return v[e]};let ce=null,le=new Tf;le.setAnimationLoop(function(t,i){if(u=i.getViewerPose(c||a),h=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==M.cameras.length&&(M.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=te[n];o===void 0&&(o=new rf,o.layers.enable(n),o.viewport=new ir,te[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(M.matrix.copy(o.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),i===!0&&M.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new ru,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=D[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ce&&ce(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),h=null}),this.setAnimationLoop=function(e){ce=e},this.dispose=function(){}}},T1=new lr,E1=new U;E1.set(-1,0,0,0,1,0,0,0,1);function e0(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(T1.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(E1),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,hu(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function t0(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?R(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):R(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var n0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),r0=null;function i0(){return r0===null&&(r0=new _c(n0,16,16,k,g),r0.name=`DFG_LUT`,r0.minFilter=o,r0.magFilter=o,r0.wrapS=t,r0.wrapT=t,r0.generateMipmaps=!1,r0.needsUpdate=!0),r0}var a0=class{constructor(e={}){let{canvas:t=St(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:u=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:h=!1,outputBufferType:b=l}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);x=n.getContextAttributes().alpha}else x=a;let S=b,C=new Set([ee,A,O]),w=new Set([l,m,f,y,_,v]),T=new Uint32Array(4),E=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[],intensity:[]},k=null,j=null,te=[],M=[],ne=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,re=!1,ie=null,ae=null,oe=null,se=null;this._outputColorSpace=pt;let ce=0,le=0,ue=null,de=-1,fe=null,pe=new ir,me=new ir,he=null,ge=new W(0),_e=0,ve=t.width,ye=t.height,be=1,xe=null,Se=null,Ce=new ir(0,0,ve,ye),we=new ir(0,0,ve,ye),Te=!1,Ee=new rl,et=new al,tt=!1,nt=!1,rt=new lr,it=new H,at=new ir,ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},st=!1;function ct(){return ue===null?be:1}let P=n;function lt(e,n){return t.getContext(e,n)}let ut,dt,F,ft,I,L,mt,ht,gt,_t,yt,bt,xt,Ct,Tt,Et,tn,nn,rn,an,on,sn,B;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:p};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,un,!1),t.addEventListener(`webglcontextrestored`,dn,!1),t.addEventListener(`webglcontextcreationerror`,fn,!1),P===null){let t=`webgl2`;if((P=lt(t,e))===null)throw lt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}cn()}catch(e){throw t.removeEventListener(`webglcontextlost`,un,!1),t.removeEventListener(`webglcontextrestored`,dn,!1),t.removeEventListener(`webglcontextcreationerror`,fn,!1),z(`WebGLRenderer: `+e.message),e}function cn(){ut=new om(P),ut.init(),on=new b1(P,ut),dt=new vp(P,ut,e,on),F=new v1(P,ut),dt.reversedDepthBuffer&&h&&F.buffers.depth.setReversed(!0),ae=P.createFramebuffer(),oe=P.createFramebuffer(),se=P.createFramebuffer(),ft=new lm(P),I=new T_,L=new y1(P,ut,F,I,dt,on,ft),mt=new am(N),ht=new Ef(P),sn=new gp(P,ht),gt=new sm(P,ht,ft,sn),_t=new dm(P,gt,ht,sn,ft),nn=new um(P,dt,L),Tt=new yp(I),yt=new w_(N,mt,ut,dt,sn,Tt),bt=new e0(N,I),xt=new n1,Ct=new l1(ut),tn=new hp(N,mt,F,_t,x,s),Et=new _1(N,_t,dt),B=new t0(P,ft,dt,F),rn=new _p(P,ut,ft),an=new cm(P,ut,ft),ft.programs=yt.programs,N.capabilities=dt,N.extensions=ut,N.properties=I,N.renderLists=xt,N.shadowMap=Et,N.state=F,N.info=ft}S!==1009&&(ne=new pm(S,t.width,t.height,o,r,i));let ln=new w1(N,P);this.xr=ln,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let e=ut.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ut.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return be},this.setPixelRatio=function(e){e!==void 0&&e!==be&&(be=e,this.setSize(ve,ye,!1))},this.getSize=function(e){return e.set(ve,ye)},this.setSize=function(e,n,r=!0){ln.isPresenting?R(`WebGLRenderer: Can't change size while VR device is presenting.`):(ve=e,ye=n,t.width=Math.floor(e*be),t.height=Math.floor(n*be),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ne!==null&&ne.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ve*be,ye*be).floor()},this.setDrawingBufferSize=function(e,n,r){ve=e,ye=n,be=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),ne!==null&&ne.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(S===1009)z(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){R(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ne.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(pe)},this.getViewport=function(e){return e.copy(Ce)},this.setViewport=function(e,t,n,r){e.isVector4?Ce.set(e.x,e.y,e.z,e.w):Ce.set(e,t,n,r),F.viewport(pe.copy(Ce).multiplyScalar(ct()).round())},this.getScissor=function(e){return e.copy(we)},this.setScissor=function(e,t,n,r){e.isVector4?we.set(e.x,e.y,e.z,e.w):we.set(e,t,n,r),F.scissor(me.copy(we).multiplyScalar(ct()).round())},this.getScissorTest=function(){return Te},this.setScissorTest=function(e){F.setScissorTest(Te=e)},this.setOpaqueSort=function(e){xe=e},this.setTransparentSort=function(e){Se=e},this.getClearColor=function(e){return e.copy(tn.getClearColor())},this.setClearColor=function(){tn.setClearColor(...arguments)},this.getClearAlpha=function(){return tn.getClearAlpha()},this.setClearAlpha=function(){tn.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(ue!==null){let t=ue.texture.format;e=C.has(t)}if(e){let e=ue.texture.type,t=w.has(e),n=tn.getClearColor(),r=tn.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,P.clearBufferuiv(P.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,P.clearBufferiv(P.COLOR,0,E))}else r|=P.COLOR_BUFFER_BIT}t&&(r|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&P.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),ie=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,un,!1),t.removeEventListener(`webglcontextrestored`,dn,!1),t.removeEventListener(`webglcontextcreationerror`,fn,!1),ne!==null&&ne.dispose(),tn.dispose(),xt.dispose(),Ct.dispose(),L.dispose(),I.dispose(),mt.dispose(),_t.dispose(),gt.dispose(),sn.dispose(),B.dispose(),yt.dispose(),ln.dispose(),ln.removeEventListener(`sessionstart`,hn),ln.removeEventListener(`sessionend`,gn),U.stop()};function un(e){e.preventDefault(),wt(`WebGLRenderer: Context Lost.`),re=!0}function dn(){wt(`WebGLRenderer: Context Restored.`),re=!1;let e=ft.autoReset,t=Et.enabled,n=Et.autoUpdate,r=Et.needsUpdate,i=Et.type;cn(),ft.autoReset=e,Et.enabled=t,Et.autoUpdate=n,Et.needsUpdate=r,Et.type=i}function fn(e){z(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function pn(e){let t=e.target;t.removeEventListener(`dispose`,pn),function(e){(function(e){let t=I.get(e).programs;t!==void 0&&(t.forEach(function(e){yt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&yt.releaseShaderCache(e)})(e),I.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ot);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=tr(e,t,n,r,i);F.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=gt.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;sn.setup(i,r,s,n,c);let h,g=rn;if(c!==null&&(h=ht.get(c),(g=an).setIndex(h)),i.isMesh)r.wireframe===!0?(F.setLineWidth(r.wireframeLinewidth*ct()),g.setMode(P.LINES)):g.setMode(P.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),F.setLineWidth(e*ct()),i.isLineSegments?g.setMode(P.LINES):i.isLineLoop?g.setMode(P.LINE_LOOP):g.setMode(P.LINE_STRIP)}else i.isPoints?g.setMode(P.POINTS):i.isSprite&&g.setMode(P.TRIANGLES);if(i.isBatchedMesh){if(ut.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?ht.get(c).bytesPerElement:1,o=I.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(P,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function V(e,t,n,r){ie!==null&&e.isNodeMaterial&&ie.setObject(r,e),tt===!0&&Tt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,wn(e,t,r),e.side=0,e.needsUpdate=!0,wn(e,t,r),e.side=2):wn(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),ie!==null&&ie.renderStart(e,t,n),j=Ct.get(n),j.init(t),M.push(j),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),j.setupLights(),ie!==null&&ie.updateLights(j.state.lightsArray),nt=this.localClippingEnabled,(tt=Tt.init(this.clippingPlanes,nt))===!0&&Tt.setGlobalState(this.clippingPlanes,t),ie!==null&&Et.render(j.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];V(o,n,t,e),r.add(o)}else V(i,n,t,e),r.add(i)}}),j=M.pop(),ie!==null&&ie.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=I.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ut.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let mn=null;function hn(){U.stop()}function gn(){U.start()}let U=new Tf;U.setAnimationLoop(function(e){mn&&mn(e)}),typeof self<`u`&&U.setContext(self),this.setAnimationLoop=function(e){mn=e,ln.setAnimationLoop(e),e===null?U.stop():U.start()},ln.addEventListener(`sessionstart`,hn),ln.addEventListener(`sessionend`,gn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){z(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(re===!0)return;ie!==null&&ie.renderStart(e,t);let n=ln.enabled===!0&&ln.isPresenting===!0,r=ne!==null&&(ue===null||n)&&ne.begin(N,ue);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),ln.enabled===!0&&ln.isPresenting===!0&&(ne===null||ne.isCompositing()===!1)&&(ln.cameraAutoUpdate===!0&&ln.updateCamera(t),t=ln.getCamera()),e.isScene===!0&&e.onBeforeRender(N,e,t,ue),j=Ct.get(e,M.length),j.init(t),j.state.textureUnits=L.getTextureUnits(),M.push(j),rt.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?et.setFromArrayCamera(t):Ee.setFromProjectionMatrix(rt,vt,t.reversedDepth),nt=this.localClippingEnabled,tt=Tt.init(this.clippingPlanes,nt),k=xt.get(e,te.length),k.init(),te.push(k),this.info.render.frame++,ln.enabled===!0&&ln.isPresenting===!0){let e=N.xr.getDepthSensingMesh();e!==null&&_n(e,t,-1/0,N.sortObjects)}_n(e,t,0,N.sortObjects),k.finish(),ie!==null&&ie.updateLights(j.state.lightsArray),N.sortObjects===!0&&k.sort(xe,Se),(st=ln.enabled===!1||ln.isPresenting===!1||ln.hasDepthSensing()===!1)&&tn.addToRenderList(k,e),this.info.autoReset===!0&&this.info.reset(),tt===!0&&Tt.beginShadows();let i=j.state.shadowsArray;if(Et.render(i,e,t),tt===!0&&Tt.endShadows(),(r&&ne.hasRenderPass())===!1){let n=k.opaque,r=k.transmissive;if(j.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)yn(n,r,e,i[t]);st&&tn.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];vn(k,e,n,n.viewport)}}else r.length>0&&yn(n,r,e,t),st&&tn.render(e),vn(k,e,t)}ue!==null&&le===0&&(L.updateMultisampleRenderTarget(ue),L.updateRenderTargetMipmap(ue)),r&&ne.end(N),e.isScene===!0&&e.onAfterRender(N,e,t),sn.resetDefaultState(),de=-1,fe=null,M.pop(),M.length>0?(j=M[M.length-1],L.setTextureUnits(j.state.textureUnits),tt===!0&&Tt.setGlobalState(N.clippingPlanes,j.state.camera)):j=null,te.pop(),k=te.length>0?te[te.length-1]:null,ie!==null&&ie.renderEnd()};function _n(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)j.pushLight(e),e.castShadow&&j.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?et:Ee;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&at.setFromMatrixPosition(e.matrixWorld).applyMatrix4(rt);let i=_t.update(e),a=e.material;a.visible&&k.push(e,i,a,n,at.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?et:Ee;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=_t.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),at.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),at.copy(e.boundingSphere.center)),at.applyMatrix4(e.matrixWorld).applyMatrix4(rt)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&k.push(e,i,c,n,at.z,s,t)}}else a.visible&&k.push(e,i,a,n,at.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)_n(i[e],t,n,r)}function vn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;j.setupLightsView(n),tt===!0&&Tt.setGlobalState(N.clippingPlanes,n),r&&F.viewport(pe.copy(r)),i.length>0&&xn(i,t,n),a.length>0&&xn(a,t,n),o.length>0&&xn(o,t,n),F.buffers.depth.setTest(!0),F.buffers.depth.setMask(!0),F.buffers.color.setMask(!0),F.setPolygonOffset(!1)}function yn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(j.state.transmissionRenderTarget[r.id]===void 0){let e=ut.has(`EXT_color_buffer_half_float`)||ut.has(`EXT_color_buffer_float`);j.state.transmissionRenderTarget[r.id]=new or(1,1,{generateMipmaps:!0,type:e?g:l,minFilter:c,samples:Math.max(4,dt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:bn.workingColorSpace})}let a=j.state.transmissionRenderTarget[r.id],o=r.viewport||pe;a.setSize(o.z*N.transmissionResolutionScale,o.w*N.transmissionResolutionScale);let s=N.getRenderTarget(),u=N.getActiveCubeFace(),d=N.getActiveMipmapLevel();N.setRenderTarget(a),N.getClearColor(ge),(_e=N.getClearAlpha())<1&&N.setClearColor(0xffffff,.5),N.clear(),st&&tn.render(n);let f=N.toneMapping;N.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),j.setupLightsView(r),tt===!0&&Tt.setGlobalState(N.clippingPlanes,r),xn(e,n,r),L.updateMultisampleRenderTarget(a),L.updateRenderTargetMipmap(a),ut.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Sn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(L.updateMultisampleRenderTarget(a),L.updateRenderTargetMipmap(a))}N.setRenderTarget(s,u,d),N.setClearColor(ge,_e),p!==void 0&&(r.viewport=p),N.toneMapping=f}function xn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Sn(o,t,n,s,l,c)}}function Sn(e,t,n,r,i,a){ie!==null&&i.isNodeMaterial&&ie.setObject(e,i),e.onBeforeRender(N,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(N,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=2):N.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(N,t,n,r,i,a)}function Cn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function wn(e,t,n){t.isScene!==!0&&(t=ot);let r=I.get(e),i=j.state.lights,a=j.state.shadowsArray,o=i.state.version,s=yt.getParameters(e,i.state,a,t,n,j.state.lightProbeGridArray),c=yt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=mt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,pn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return er(e,s),d}else s.uniforms=yt.getUniforms(e),ie!==null&&e.isNodeMaterial&&ie.build(e,n,s),e.onBeforeCompile(s,N),d=yt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Tt.uniform),er(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Cn(j.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Tn(e,t,n,r,i){let a=I.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=wn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function En(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Sg.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function er(e,t){let n=I.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function tr(e,t,n,r,i){t.isScene!==!0&&(t=ot),L.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=ue===null?N.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:bn.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=mt.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(h=N.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=I.get(r),y=j.state.lights;if(tt===!0&&(nt===!0||e!==fe)){let t=e===fe&&r.id===de;Tt.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Tt.numPlanes||v.numIntersection!==Tt.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===Cn(j.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?Tn(r,t,i,s,h):wn(r,t,i),ie&&r.isNodeMaterial&&ie.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),O=v.uniforms;if(F.useProgram(S.program)&&(T=w=C=!0),r.id!==de&&(de=r.id,w=!0),C||fe!==e){F.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(P,`projectionMatrix`,e.projectionMatrix),E.setValue(P,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(P,it.setFromMatrixPosition(e.matrixWorld)),dt.logarithmicDepthBuffer&&E.setValue(P,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(P,`isOrthographic`,e.isOrthographicCamera===!0),fe!==e&&(fe=e,T=w=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(P,`sunShadowMap`,y.state.sunShadowMap,L),y.state.directionalShadowMap.length>0&&E.setValue(P,`directionalShadowMap`,y.state.directionalShadowMap,L),y.state.spotShadowMap.length>0&&E.setValue(P,`spotShadowMap`,y.state.spotShadowMap,L),y.state.pointShadowMap.length>0&&E.setValue(P,`pointShadowMap`,y.state.pointShadowMap,L)),i.isSkinnedMesh){E.setOptional(P,i,`bindMatrix`),E.setOptional(P,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(P,`boneTexture`,e.boneTexture,L))}i.isBatchedMesh&&(E.setOptional(P,i,`batchingTexture`),E.setValue(P,`batchingTexture`,i._matricesTexture,L),E.setOptional(P,i,`batchingIdTexture`),E.setValue(P,`batchingIdTexture`,i._indirectTexture,L),E.setOptional(P,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(P,`batchingColorTexture`,i._colorsTexture,L));let k=n.morphAttributes;if((k.position!==void 0||k.normal!==void 0||k.color!==void 0)&&nn.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(P,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=i0()),w){if(E.setValue(P,`toneMappingExposure`,N.toneMappingExposure),v.needsLights&&nr(O,T),a&&r.fog===!0&&bt.refreshFogUniforms(O,a),bt.refreshMaterialUniforms(O,r,be,ye,j.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=D,t=0;for(let n of j.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution,O.probesIntensity.value=e.intensity}Sg.upload(P,En(v),O,L)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Sg.upload(P,En(v),O,L),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(P,`center`,i.center),E.setValue(P,`modelViewMatrix`,i.modelViewMatrix),E.setValue(P,`normalMatrix`,i.normalMatrix),E.setValue(P,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];B.update(n,S),B.bind(n,S)}}return S}function nr(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return ce},this.getActiveMipmapLevel=function(){return le},this.getRenderTarget=function(){return ue},this.setRenderTargetTextures=function(e,t,n){let r=I.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),I.get(e.texture).__webglTexture=t,I.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=I.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){ue=e,ce=t,le=n;let r=null,i=!1,a=!1;if(e){let o=I.get(e);if(o.__useDefaultFramebuffer!==void 0){F.bindFramebuffer(P.FRAMEBUFFER,o.__webglFramebuffer),pe.copy(e.viewport),me.copy(e.scissor),he=e.scissorTest,F.viewport(pe),F.scissor(me),F.setScissorTest(he),de=-1;return}if(o.__webglFramebuffer===void 0)L.setupRenderTarget(e);else if(o.__hasExternalTextures)L.rebindTextures(e,I.get(e.texture).__webglTexture,I.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&I.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);L.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=I.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&L.useMultisampledRTT(e)===!1?I.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,pe.copy(e.viewport),me.copy(e.scissor),he=e.scissorTest}else pe.copy(Ce).multiplyScalar(be).round(),me.copy(we).multiplyScalar(be).round(),he=Te;if(n!==0&&(r=ae),F.bindFramebuffer(P.FRAMEBUFFER,r)&&F.drawBuffers(e,r),F.viewport(pe),F.scissor(me),F.setScissorTest(he),i){let r=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=I.get(e.textures[t]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,t.__webglTexture,n)}de=-1};function rr(e){let t=I.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=dt.textureFormatReadable(e.format),t.__typeReadable=dt.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=F.getBoundFramebuffer(P.READ_FRAMEBUFFER);F.bindFramebuffer(P.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let u=rr(o);if(u.__formatReadable===!1){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&P.readPixels(t,n,r,i,on.convert(c),on.convert(l),a)}finally{F.bindFramebuffer(P.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=F.getBoundFramebuffer(P.READ_FRAMEBUFFER);F.bindFramebuffer(P.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let f=rr(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,p),P.bufferData(P.PIXEL_PACK_BUFFER,a.byteLength,P.STREAM_READ),P.readPixels(t,n,r,i,on.convert(u),on.convert(d),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),F.bindFramebuffer(P.READ_FRAMEBUFFER,o);let m=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await en(P,m,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,p),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,a),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(p),P.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;L.setTexture2D(e,0),F.activeTexture(P.TEXTURE0),P.copyTexSubImage2D(P.TEXTURE_2D,n,0,0,o,s,i,a),F.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=on.convert(t.format),_=on.convert(t.type),v;t.isData3DTexture?(L.setTexture3D(t,0),v=P.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(L.setTexture2DArray(t,0),v=P.TEXTURE_2D_ARRAY):(L.setTexture2D(t,0),v=P.TEXTURE_2D),F.activeTexture(P.TEXTURE0),F.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,t.flipY),F.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),F.pixelStorei(P.UNPACK_ALIGNMENT,t.unpackAlignment);let y=F.getParameter(P.UNPACK_ROW_LENGTH),b=F.getParameter(P.UNPACK_IMAGE_HEIGHT),x=F.getParameter(P.UNPACK_SKIP_PIXELS),S=F.getParameter(P.UNPACK_SKIP_ROWS),C=F.getParameter(P.UNPACK_SKIP_IMAGES);F.pixelStorei(P.UNPACK_ROW_LENGTH,h.width),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,h.height),F.pixelStorei(P.UNPACK_SKIP_PIXELS,l),F.pixelStorei(P.UNPACK_SKIP_ROWS,u),F.pixelStorei(P.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=I.get(e),r=I.get(t),h=I.get(n.__renderTarget),g=I.get(r.__renderTarget);F.bindFramebuffer(P.READ_FRAMEBUFFER,h.__webglFramebuffer),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(e).__webglTexture,i,d+n),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(t).__webglTexture,a,m+n)),P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.DEPTH_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||I.has(e)){let n=I.get(e),r=I.get(t);F.bindFramebuffer(P.READ_FRAMEBUFFER,oe),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,se);for(let e=0;e<c;e++)w?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,n.__webglTexture,i),T?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,r.__webglTexture,a),i===0?T?P.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):P.copyTexSubImage2D(v,a,f,p,l,u,o,s):P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.COLOR_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?P.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h);F.pixelStorei(P.UNPACK_ROW_LENGTH,y),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,b),F.pixelStorei(P.UNPACK_SKIP_PIXELS,x),F.pixelStorei(P.UNPACK_SKIP_ROWS,S),F.pixelStorei(P.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&P.generateMipmap(v),F.unbindTexture()},this.initRenderTarget=function(e){I.get(e).__webglFramebuffer===void 0&&L.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?L.setTextureCube(e,0):e.isData3DTexture?L.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?L.setTexture2DArray(e,0):L.setTexture2D(e,0),F.unbindTexture()},this.resetState=function(){ce=0,le=0,ue=null,F.reset(),sn.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return vt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=bn._getDrawingBufferColorSpace(e),t.unpackColorSpace=bn._getUnpackColorSpace()}},o0={velocidade:30,forcaMergulho:20,forcaSubida:13,embalo:.12,peso:.5,forcaCurva:1.1,forcaAsas:10,alturaAsas:5,duracaoFolego:5,voltaFolego:7,forcaFreio:.65,forcaRasante:9,tremor:.35,perdaAltura:.5,atrasoCamera:.32,distanciaCamera:12.5,afastamentoExtra:4,campoVisao:66,aberturaExtra:24,inclinacaoCamera:.12},J={velocidadeMinima:.55,velocidadeMaxima:2.4,recuperacao:.5,subidaMaxima:1,subidaCansado:.28,mergulhoMaximo:1.15,inclinacaoCorpo:1.05,curvaNoFreio:.9,folegoParaVoltar:.2,batidasPorSegundo:1.7,giroDuracao:.85,giroDistancia:8,giroCurva:.61,giroCurvaMinimo:.5,giroCurvaEspera:2.5,giroCurvaLateral:.625,giroAjudaEspera:1.6,giroAjudaIntervalo:12,giroImpulso:5,giroEsperaImpulso:3,alturaMinima:1.3,subidaDaAgua:6,teto:420,rasantePedra:9,raspar:2.2,pertoAsa:8,rasanteAgua:6,pontosPorSegundo:24,pontosAgua:3,aguaEspera:1,segundosPorMultiplicador:3,multiplicadorMaximo:5,pontosGiroRente:25,calmaParaGuardar:4,circuloImpulso:7,circuloPontos:50,circuloManobra:1.5,circuloMeio:.5,rotaBonus:300,circuloPerdao:1.5,circuloPerdeu:90,circuloVolta:220,rotaEspera:4,rotaAbandono:420,atracaoAlcance:95,atracaoForca:7,correnteImpulso:26,correnteVelocidade:2.1,correnteGuia:3,correntePuxa:1.6,desvioSegundos:1.5,desvioForca:.95,frestaLado:14,envergadura:12,corpo:1.9,perdaBatida:.5,quedaBatida:7,descansoBatida:.7,retornoDuracao:1,retornoFolga:12,retornoAntes:1.6,ventoComeca:740,ventoTotal:900,ventoCurva:1.6,folgaCamera:.9,voltaCamera:2.5,voltaCameraAjuda:.3},s0=[[`velocidade`,{nome:`Velocidade`,min:12,max:50,passo:1}],[`peso`,{nome:`Peso`,min:0,max:1,passo:.05}],[`forcaCurva`,{nome:`Força da curva`,min:.4,max:2.2,passo:.05}],[`forcaMergulho`,{nome:`Força do mergulho`,min:5,max:40,passo:1}],[`forcaSubida`,{nome:`Custo da subida`,min:0,max:30,passo:1}],[`embalo`,{nome:`Perda do embalo`,min:.02,max:.5,passo:.01}],[`forcaAsas`,{nome:`Força das asas`,min:2,max:25,passo:1}],[`alturaAsas`,{nome:`Altura das asas`,min:0,max:15,passo:1}],[`duracaoFolego`,{nome:`Duração do fôlego`,min:1,max:15,passo:.5}],[`voltaFolego`,{nome:`Volta do fôlego`,min:1,max:20,passo:.5}],[`forcaFreio`,{nome:`Força do freio`,min:0,max:1,passo:.05}],[`forcaRasante`,{nome:`Impulso do rasante`,min:0,max:25,passo:1}],[`perdaAltura`,{nome:`Perda de altura`,min:0,max:10,passo:.25}],[`atrasoCamera`,{nome:`Atraso da câmera`,min:.02,max:1.2,passo:.02}],[`distanciaCamera`,{nome:`Distância da câmera`,min:6,max:24,passo:.5}],[`afastamentoExtra`,{nome:`Afastar com velocidade`,min:0,max:12,passo:.5}],[`campoVisao`,{nome:`Campo de visão`,min:45,max:90,passo:1}],[`aberturaExtra`,{nome:`Abertura com velocidade`,min:0,max:45,passo:1}],[`inclinacaoCamera`,{nome:`Inclinação da câmera`,min:0,max:.5,passo:.02}],[`tremor`,{nome:`Tremor na batida`,min:0,max:1,passo:.05}]],c0=(e,t,n)=>Math.min(n,Math.max(t,e)),l0=(e,t,n)=>e+(t-e)*n;function u0(e,t,n){let r=c0((n-e)/(t-e),0,1);return r*r*(3-2*r)}var Y=(e,t,n,r)=>t+(e-t)*Math.exp(-r/Math.max(n,1e-4)),d0=(e,t)=>Math.atan2(Math.sin(t-e),Math.cos(t-e)),f0=class{valor=0;ritmo=0;passo(e,t,n){let r=2/Math.max(t,.001),i=Math.exp(-r*n),a=this.valor-e,o=(this.ritmo+r*a)*n;return this.valor=e+(a+o)*i,this.ritmo=(this.ritmo-r*o)*i,this.valor}},p0=1/30,m0=class{desvioAssistido=!1;batendo=!1;tempoCurva=0;freio=0;olhar=0;alvoDesvio={virar:0,subir:0};desvio={virar:0,subir:0};esperaGiro=0;girouNaCurva=!1;desdeGiroCurva=99;aplicar(e,t,n,r){let i=n.velocidade/n.ajustes.velocidade,a=e.subir>.25||i<.85&&e.subir>-.2;this.batendo=this.batendo?a&&n.folego>.05:a&&n.folego>.45,this.tempoCurva=Math.abs(e.virar)>.8?this.tempoCurva+r:0,Math.abs(e.virar)<.5&&(this.girouNaCurva=!1),this.desdeGiroCurva+=r,t.giro&&!this.girouNaCurva&&this.tempoCurva>J.giroAjudaEspera&&this.desdeGiroCurva>J.giroAjudaIntervalo&&n.giro===0&&(this.girouNaCurva=!0,n.curvaQueCabe(e.virar)>=J.giroCurva&&(this.desdeGiroCurva=0,n.pedirGiro(e.virar)));let o=u0(.35,1,this.tempoCurva)*u0(1.05,1.5,i);return this.freio=Y(this.freio,o,.2,r),this.olhar-=r,this.esperaGiro-=r,this.olhar<=0&&n.colisao&&!n.voltando&&(this.olhar=p0,t.giro&&this.girarNaFresta(n,n.colisao),this.desvioAssistido&&this.procurarDesvio(e,n,n.colisao)),this.desvioAssistido||(this.alvoDesvio.virar=this.alvoDesvio.subir=0),this.desvio.virar=Y(this.desvio.virar,this.alvoDesvio.virar,.1,r),this.desvio.subir=Y(this.desvio.subir,this.alvoDesvio.subir,.1,r),{virar:c0(e.virar+this.desvio.virar,-1,1),subir:c0(e.subir+this.desvio.subir,-1,1),bater:e.bater||t.asas&&this.batendo,frear:Math.max(e.frear,t.freio?this.freio:0)}}girarNaFresta(e,t){if(this.esperaGiro>0||e.giro>0)return;let n=e.posicao,r=h0(e.direcao,e.inclinacao),i=e.velocidade*.35,a={x:n.x+r.x*i,y:n.y+r.y*i,z:n.z+r.z*i},o=Math.cos(e.direcao)*J.frestaLado,s=-Math.sin(e.direcao)*J.frestaLado;t.caminhoLivre(a,{x:a.x+o,y:a.y,z:a.z+s},.1)>=1||t.caminhoLivre(a,{x:a.x-o,y:a.y,z:a.z-s},.1)>=1||t.caminhoLivre(n,a,J.corpo)<1||(this.esperaGiro=2.5,e.pedirGiro(0,!0))}procurarDesvio(e,t,n){let r=t.posicao,i=12+t.velocidade*J.desvioSegundos,a=(e,a)=>{let o=h0(t.direcao-e,c0(t.inclinacao+a,-1.2,1.2)),s={x:r.x+o.x*i,y:Math.max(J.alturaMinima,r.y+o.y*i),z:r.z+o.z*i};return n.caminhoLivre(r,s,J.corpo+1.6)},o=a(0,0);if(o>=1){this.alvoDesvio.virar=this.alvoDesvio.subir=0;return}let s=-1,c=[0,0];for(let[n,r]of[[-.35,0],[.35,0],[-.75,0],[.75,0],[-1.2,0],[1.2,0],[0,.55]]){let i=a(n,r)-Math.abs(n)*.12-(r?.12:0)+n*(e.virar+t.intensidadeCurva)*.12;i>s&&(s=i,c=[n,r])}let l=c0((1-o)*1.8+.35,0,1)*J.desvioForca;this.alvoDesvio.virar=Math.sign(c[0])*l,this.alvoDesvio.subir=Math.sign(c[1])*l}};function h0(e,t){let n=Math.cos(t);return{x:-Math.sin(e)*n,y:Math.sin(t),z:-Math.cos(e)*n}}var g0=class{posicao={x:0,y:0,z:0};direcao=0;inclinacao=0;rolagem=0;campoVisao;atrasDirecao=0;atrasInclinacao=0;livreDirecao=0;livreInclinacao=0;semMexer=99;afastamento=0;livre=1;recentrando=!1;tempo=0;velocidadeLenta;constructor(e){this.campoVisao=e.ajustes.campoVisao,this.velocidadeLenta=e.velocidade,this.atrasDirecao=e.direcao}get foraDoLugar(){return!this.recentrando&&Math.abs(this.livreDirecao)+Math.abs(this.livreInclinacao)>.3}recentrar(){this.recentrando=!0}passo(e,t,n,r,i,a,o=null){if(!i&&(n||r)&&(this.livreDirecao=d0(0,this.livreDirecao-n),this.livreInclinacao=c0(this.livreInclinacao-r,-1.2,1.2),this.semMexer=0,this.recentrando=!1),this.semMexer+=a,i||this.recentrando||this.semMexer>J.voltaCamera){let e=this.recentrando?.17:i?J.voltaCameraAjuda:.6;this.livreDirecao=Y(this.livreDirecao,0,e,a),this.livreInclinacao=Y(this.livreInclinacao,0,e,a)}this.recentrando&&Math.abs(this.livreDirecao)+Math.abs(this.livreInclinacao)<.02&&(this.recentrando=!1);let s=i?-e.intensidadeCurva*.3:0;this.atrasDirecao+=d0(this.atrasDirecao,e.direcao+s)*(1-Math.exp(-a/Math.max(t.atrasoCamera,.01))),this.atrasInclinacao=Y(this.atrasInclinacao,e.inclinacao*.7-.08,t.atrasoCamera,a),this.direcao=this.atrasDirecao+this.livreDirecao,this.inclinacao=c0(this.atrasInclinacao+this.livreInclinacao,-1.35,1.35),this.rolagem=Y(this.rolagem,e.deitar*t.inclinacaoCamera,.25,a),this.velocidadeLenta=Y(this.velocidadeLenta,e.velocidade,.6,a);let c=c0((e.velocidade-this.velocidadeLenta)*.22,-2,4);this.afastamento=Y(this.afastamento,t.afastamentoExtra*e.rapidez,.8,a);let l=t.distanciaCamera+this.afastamento+c,u=Math.cos(this.inclinacao);if(this.posicao.x=e.posicao.x+Math.sin(this.direcao)*u*l,this.posicao.z=e.posicao.z+Math.cos(this.direcao)*u*l,this.posicao.y=Math.max(.7,e.posicao.y-Math.sin(this.inclinacao)*l+2.2),o){let t=o.caminhoLivre(e.posicao,this.posicao,J.folgaCamera);this.livre=t<this.livre?t:Y(this.livre,t,.5,a),this.posicao.x=e.posicao.x+(this.posicao.x-e.posicao.x)*this.livre,this.posicao.y=e.posicao.y+(this.posicao.y-e.posicao.y)*this.livre,this.posicao.z=e.posicao.z+(this.posicao.z-e.posicao.z)*this.livre}this.tempo+=a;let d=e.sacudida*e.sacudida*t.tremor*.06;this.inclinacao+=Math.sin(this.tempo*47)*d,this.direcao+=Math.sin(this.tempo*39)*d,this.campoVisao=Y(this.campoVisao,t.campoVisao+t.aberturaExtra*e.rapidez,.35,a)}},_0=1e9,v0=class{blocos;constructor(e){this.blocos=e}maisPerto(e,t,n,r=this.blocos){n.distancia=_0;for(let i of r){let r=e.x-i.centro.x,a=e.y-i.centro.y,o=e.z-i.centro.z,s=i.raio+Math.min(t,n.distancia);if(r*r+a*a+o*o>s*s)continue;let[c,l,u]=i.eixos,d=r*c.x+a*c.y+o*c.z,f=r*l.x+a*l.y+o*l.z,p=r*u.x+a*u.y+o*u.z,m=Math.abs(d)-i.meio.x,h=Math.abs(f)-i.meio.y,g=Math.abs(p)-i.meio.z,_=0,v=0,y=0,b;if(m<=0&&h<=0&&g<=0)(b=Math.max(m,h,g))===m?_=Math.sign(d)||1:b===h?v=Math.sign(f)||1:y=Math.sign(p)||1;else{let e=Math.max(m,0),t=Math.max(h,0),n=Math.max(g,0);(b=Math.hypot(e,t,n))<1e-9&&(b=1e-9),_=e/b*Math.sign(d),v=t/b*Math.sign(f),y=n/b*Math.sign(p)}b>=n.distancia||b>t||(n.distancia=b,n.normal.x=_*c.x+v*l.x+y*u.x,n.normal.y=_*c.y+v*l.y+y*u.y,n.normal.z=_*c.z+v*l.z+y*u.z)}return n}caminhoLivre(e,t,n){let r=t.x-e.x,i=t.y-e.y,a=t.z-e.z,o=Math.hypot(r,i,a);if(o<1e-6)return 1;let s=this.blocos.filter(t=>{let r=t.raio+o+n;return(t.centro.x-e.x)**2+(t.centro.y-e.y)**2+(t.centro.z-e.z)**2<r*r});if(!s.length)return 1;let c=y0(),l=0;for(let t=0;t<60&&l<o;t++){let t=l/o,u={x:e.x+r*t,y:e.y+i*t,z:e.z+a*t},d=this.maisPerto(u,200,c,s).distancia-n;if(d<.02)return t;l+=Math.max(d,.05)}return Math.min(1,l/o)}},y0=()=>({distancia:_0,normal:{x:0,y:1,z:0}}),b0=60,x0=60,S0=class extends v0{quadros=new Map;quadro(e,t){let[n,r]=[Math.floor(e/b0),Math.floor(t/b0)],i=n*4096+r,a=this.quadros.get(i);return a||(a=this.blocos.filter(e=>{let t=Math.max(n*b0-e.centro.x,0,e.centro.x-(n+1)*b0),i=Math.max(r*b0-e.centro.z,0,e.centro.z-(r+1)*b0);return t*t+i*i<=(e.raio+x0)**2}),this.quadros.set(i,a)),a}maisPerto(e,t,n,r){return super.maisPerto(e,t,n,r??(t<=x0?this.quadro(e.x,e.z):this.blocos))}caminhoLivre(e,t,n){let[r,i,a]=[t.x-e.x,t.y-e.y,t.z-e.z],o=Math.hypot(r,i,a);if(o<1e-6)return 1;let s=y0(),c=0;for(let t=0;t<90&&c<o;t++){let t=c/o,l={x:e.x+r*t,y:e.y+i*t,z:e.z+a*t},u=Math.min(x0,this.maisPerto(l,x0,s).distancia)-n;if(u<.02)return t;c+=Math.max(u,.05)}return Math.min(1,c/o)}},C0=(e,t)=>e*(1+.9*Math.max(0,1-t/40)),w0=class{ligadas=!1;forca=0;lista;limites;constructor(e){this.lista=e,this.limites=e.map(({pontos:e,raio:t})=>{let n=t=>e.map(e=>e[t]),r=(e,t)=>({x:e(...n(`x`))+t,y:e(...n(`y`))+t,z:e(...n(`z`))+t}),i=C0(t,0);return{min:r(Math.min,-i),max:r(Math.max,i)}})}passo(e,t){let n=0;this.ligadas&&!e.voltando&&this.lista.forEach((r,i)=>{let{min:a,max:o}=this.limites[i],s=e.posicao;s.x<a.x||s.x>o.x||s.y<a.y||s.y>o.y||s.z<a.z||s.z>o.z||(n=Math.max(n,this.levar(r,e,t)))}),this.forca+=(n-this.forca)*(1-Math.exp(-t/.15))}levar({pontos:e,raio:t},n,r){let i=n.posicao,a=1/0,o=0,s=0,[c,l,u,d,f,p]=[0,0,0,0,0,0];for(let t=0;t<e.length-1;t++){let n=e[t],r=e[t+1],[m,h,g]=[r.x-n.x,r.y-n.y,r.z-n.z],_=m*m+h*h+g*g,v=Math.sqrt(_),y=o;o+=v;let b=((i.x-n.x)*m+(i.y-n.y)*h+(i.z-n.z)*g)/_;if(t===0&&b<0||t===e.length-2&&b>1)continue;let x=c0(b,0,1),[S,C,w]=[n.x+m*x,n.y+h*x,n.z+g*x],T=Math.hypot(i.x-S,i.y-C,i.z-w);T>=a||(a=T,s=y+x*v,[c,l,u,d,f,p]=[S,C,w,m/v,h/v,g/v])}let m=C0(t,s);if(a>m)return 0;let h=Math.hypot(d,p)||1,g=(-Math.sin(n.direcao)*d-Math.cos(n.direcao)*p)/h,_=(1-u0(m*.7,m,a))*u0(.1,.6,g);if(_<=0)return 0;let v=n.ajustes.velocidade*J.correnteVelocidade;n.velocidade<v&&(n.velocidade=Math.min(v,n.velocidade+J.correnteImpulso*_*r)),n.folego=Math.min(1,n.folego+_*r*.25);let y=_*(.04+.96*(1-c0(Math.max(Math.abs(n.intensidadeCurva),Math.abs(n.inclinacao)/.7),0,1)));n.direcao+=d0(n.direcao,Math.atan2(-d,-p))*(1-Math.exp(-r*J.correnteGuia*y));let b=J.correntePuxa*y;return i.x+=(c-i.x)*b*r,i.z+=(u-i.z)*b*r,i.y+=((l-i.y)*b+f*n.velocidade*y)*r,_}},T0={asas:!1,freio:!1,camera:!1,giro:!1},E0={asas:!0,freio:!0,camera:!0,giro:!0},ev=class{total=0;sequencia=0;rendendo=0;ousadia=0;calma=0;batidas=0;giros=0;toques=0;get multiplicador(){return Math.min(J.multiplicadorMaximo,1+Math.floor(this.ousadia/J.segundosPorMultiplicador))}get restaGuardar(){return Math.max(0,1-this.calma/J.calmaParaGuardar)}get progresso(){return this.multiplicador>=J.multiplicadorMaximo?1:this.ousadia/J.segundosPorMultiplicador%1}somar(e){this.sequencia+=e,this.calma=0}passo(e,t){this.rendendo=0,(e.batidas!==this.batidas||e.toquesAgua!==this.toques)&&(this.batidas=e.batidas,this.toques=e.toquesAgua,this.sequencia=this.ousadia=this.calma=0),e.girosRentes!==this.giros&&(this.giros=e.girosRentes,this.sequencia+=J.pontosGiroRente*this.multiplicador,this.calma=0);let n=!e.voltando&&e.sacudida===0;n&&e.raspando>.05?(this.calma=0,this.ousadia+=t,this.rendendo=e.raspando*(.5+.5*this.multiplicador/J.multiplicadorMaximo),this.sequencia+=e.raspando*J.pontosPorSegundo*this.multiplicador*t):n&&e.rasanteNaAgua>.05&&e.tocouAgua>J.aguaEspera?(this.calma=0,this.sequencia+=e.rasanteNaAgua*J.pontosAgua*t):this.sequencia>0&&(this.calma+=t,this.calma>J.calmaParaGuardar&&(this.total+=this.sequencia,this.sequencia=this.ousadia=this.calma=0))}},tv=.1,nv=class{posicao={x:0,y:60,z:0};direcao=0;velocidade;folego=1;cansado=!1;batendo=!1;faseAsa=0;freio=0;giro=0;ladoGiro=1;tocouAgua=0;rasante=0;rasanteNaPedra=!1;toquesAgua=0;rasanteNaAgua=0;raspando=0;pertoAsas=[0,0];toqueAsa={x:0,y:0,z:0};ladoToque=1;vento=0;batidas=0;sacudida=0;girosRentes=0;batidaFirme=!1;ajustes;colisao;contato=y0();contatoAsa=y0();pontoAsa={x:0,y:0,z:0};descanso=0;desvio=0;empurrao={x:0,y:0,z:0};giroRente=!1;espacoGiro=J.giroDistancia;curvaDoGiro=0;desdeCurvaGiro=99;rastro=[];tempoRastro=0;retorno=null;curva=new f0;subida=new f0;elevacao=0;desdeImpulso=99;constructor(e,t=null){this.colisao=t,this.ajustes=e,this.velocidade=e.velocidade,this.tocouAgua=99}get intensidadeCurva(){return this.curva.valor}get inclinacao(){return this.subida.valor}get deitar(){return-this.curva.valor*J.inclinacaoCorpo}get rapidez(){let e=this.ajustes.velocidade;return c0((this.velocidade-e)/(e*(J.velocidadeMaxima-1)),0,1)}get voltando(){return this.retorno!==null}impulso(e){let t=this.ajustes.velocidade*J.velocidadeMaxima;this.velocidade=Math.min(t,this.velocidade+e)}pedirGiro(e,t=!1){if(!(this.giro>0||this.retorno)){if(this.giroRente=!1,Math.abs(e)>.15&&(this.ladoGiro=Math.sign(e)),this.giro=1e-6,this.espacoGiro=t?0:J.giroDistancia,this.colisao&&!t){let e=this.posicao,t=(J.giroDistancia+1)*this.ladoGiro,n=Math.cos(this.inclinacao);for(let r of[0,.4,.8]){let i=this.velocidade*r,a={x:e.x-Math.sin(this.direcao)*n*i,y:Math.max(J.alturaMinima,e.y+Math.sin(this.inclinacao)*i),z:e.z-Math.cos(this.direcao)*n*i},o={x:a.x+Math.cos(this.direcao)*t,y:a.y,z:a.z-Math.sin(this.direcao)*t},s=this.colisao.caminhoLivre(a,o,J.corpo+.5);this.espacoGiro=Math.min(this.espacoGiro,Math.max(0,s*(J.giroDistancia+1)-1))}}this.curvaDoGiro=0,!t&&Math.abs(e)>=J.giroCurvaMinimo&&this.desdeCurvaGiro>=J.giroCurvaEspera&&(this.curvaDoGiro=this.curvaQueCabe(e),this.curvaDoGiro>0&&(this.desdeCurvaGiro=0,this.espacoGiro*=J.giroCurvaLateral)),this.desdeImpulso>=J.giroEsperaImpulso&&(this.velocidade+=J.giroImpulso,this.desdeImpulso=0)}}curvaQueCabe(e){if(!this.colisao)return J.giroCurva;let t=Math.sign(e),n=.2,r=this.velocidade*n;for(let i of[1,.5]){let a=this.direcao,o={...this.posicao},s=!0;for(let c=0;c<1.8&&s;c+=n){let l=c<J.giroDuracao?J.giroCurva*i*n/J.giroDuracao:0;a-=t*(Math.abs(e)*this.ajustes.forcaCurva*n+l);let u=c<J.giroDuracao?t*J.giroDistancia*J.giroCurvaLateral*n/J.giroDuracao:0,d={x:o.x-Math.sin(a)*r+Math.cos(a)*u,y:Math.max(J.alturaMinima,o.y+Math.sin(this.inclinacao)*r),z:o.z-Math.cos(a)*r-Math.sin(a)*u};s=this.colisao.caminhoLivre(o,d,J.corpo+2)>=1,o=d}if(s)return J.giroCurva*i}return 0}passo(e,t){let n=this.ajustes,r=n.velocidade,i=r*J.velocidadeMinima,a=r*J.velocidadeMaxima,o=.08+n.peso*.75,s=this.posicao;if(this.desdeImpulso+=t,this.desdeCurvaGiro+=t,this.tocouAgua+=t,this.descanso-=t,this.sacudida=Math.max(0,this.sacudida-t/.8),this.retorno)return this.passoRetorno(t);if(this.folego<=0&&(this.cansado=!0),this.folego>=J.folegoParaVoltar&&(this.cansado=!1),this.batendo=e.bater&&!this.cansado,this.batendo)this.folego-=t/n.duracaoFolego,this.faseAsa+=t*J.batidasPorSegundo*Math.PI*2;else{let e=u0(-.15,-.5,this.inclinacao);this.folego+=(1+e)*t/n.voltaFolego}this.folego=c0(this.folego,0,1);let c=u0(i,r,this.velocidade),l=1-u0(J.teto*.8,J.teto,s.y),u=l0(J.subidaCansado,J.subidaMaxima,c)*l,d=e.subir>0?e.subir*u:e.subir*J.mergulhoMaximo;d=Math.max(d,-Math.max(0,s.y-J.alturaMinima)/(this.velocidade*.75)),this.subida.passo(d,o*1.25,t);let f=Math.sin(this.inclinacao),p=Math.cos(this.inclinacao);this.freio=Y(this.freio,e.frear,.15,t),this.curva.passo(e.virar,o,t);let m=c0((r/this.velocidade)**.6,.6,1.3),h=n.forcaCurva*m*(1+this.freio*J.curvaNoFreio*Math.min(1,n.forcaFreio*2));this.direcao-=this.curva.valor*h*t;let g=f>0?-f*n.forcaSubida:-f*n.forcaMergulho,_=this.velocidade-r;if(g-=_*(_>0?n.embalo:J.recuperacao),g-=Math.abs(this.curva.valor)*1.5,this.batendo){let e=1+.7*Math.sin(this.faseAsa);g+=n.forcaAsas*e*(1-u0(r*1.3,r*1.9,this.velocidade))}g+=n.forcaRasante*this.rasante*(1-this.sacudida)*(1-u0(r*1.4,r*2,this.velocidade));let v=r*.6;this.velocidade>v&&(g-=this.freio*n.forcaFreio*(6+(this.velocidade-v)*1.4)),g>0&&(g*=1-Math.min(1,this.velocidade/a)**4),this.velocidade=c0(this.velocidade+g*t,i,a);let y=this.batendo?n.alturaAsas*l:-n.perdaAltura;this.elevacao=Y(this.elevacao,y,.35,t);let b=0;if(this.giro>0){let n=this.giro;b=this.ladoGiro*this.espacoGiro*6*n*(1-n)/J.giroDuracao;let r=u0(0,J.giroCurvaMinimo,e.virar*this.ladoGiro);this.direcao-=this.ladoGiro*this.curvaDoGiro*r*6*n*(1-n)*t/J.giroDuracao,this.giro+=t/J.giroDuracao,this.rasanteNaPedra&&(this.giroRente=!0),this.giro>=1&&(this.giro=0,this.giroRente&&this.girosRentes++)}let x=this.desvio*(1-Math.exp(-t/.12));this.direcao+=x,this.desvio-=x;let S=Math.hypot(s.x,s.z);if(this.vento=u0(J.ventoComeca,J.ventoTotal,S),this.vento>0){let e=d0(this.direcao,Math.atan2(s.x,s.z)),n=Math.min(1,this.vento*3)*J.ventoCurva;this.direcao+=c0(e*2,-1,1)*n*t}let C=Math.sin(this.direcao),w=Math.cos(this.direcao),T=this.empurrao,E=-C*p*this.velocidade+w*b+T.x,D=-w*p*this.velocidade-C*b+T.z;if(this.vento>0){let e=(E*s.x+D*s.z)/S;e>0&&(E-=s.x/S*e*this.vento,D-=s.z/S*e*this.vento)}let O=f*this.velocidade+this.elevacao+T.y;s.x+=E*t,s.z+=D*t,s.y+=O*t;let k=Math.exp(-t/.25);T.x*=k,T.y*=k,T.z*=k,s.y<J.alturaMinima&&(s.y=J.alturaMinima,this.elevacao=Math.max(this.elevacao,c0(-O*.6,1.2,J.subidaDaAgua)),this.subida.valor<0&&(this.subida.valor=0,this.subida.ritmo=Math.max(0,this.subida.ritmo)),this.tocouAgua>.5&&this.toquesAgua++,this.tocouAgua=0),this.passoPedras(t)}passoPedras(e){let t=this.posicao,n=J.retornoFolga+2,r=this.contato;this.colisao&&this.colisao.maisPerto(t,n,r);let i=1-u0(J.corpo+1.5,J.rasantePedra,r.distancia),a=1-u0(J.alturaMinima+1.5,J.rasanteAgua,t.y);this.rasanteNaPedra=i>.05,this.rasante=Y(this.rasante,Math.max(i,a),.12,e),this.rasanteNaAgua=Y(this.rasanteNaAgua,a,.12,e),this.passoAsas(r.distancia,e),r.distancia<J.corpo&&this.bater(),this.tempoRastro+=e,this.tempoRastro>=tv&&!this.retorno&&(this.tempoRastro=0,this.rastro.push({p:{...t},direcao:this.direcao,inclinacao:this.inclinacao,folga:r.distancia}),this.rastro.length>120&&this.rastro.shift())}passoAsas(e,t){let n=J.envergadura/2,r=[J.pertoAsa,J.pertoAsa];if(this.colisao&&e<n+J.pertoAsa){let e=this.posicao,t=this.deitar-u0(0,1,this.giro)*Math.PI*2*this.ladoGiro,[i,a]=[Math.cos(t),Math.sin(t)],[o,s]=[Math.cos(this.direcao),Math.sin(this.direcao)],[c,l]=[Math.cos(this.inclinacao),Math.sin(this.inclinacao)],u=i*o+a*s*l,d=a*c,f=-i*s+a*o*l,p=this.contatoAsa,m=this.pontoAsa,h=1e9;for(let t=0;t<8;t++){let i=t<4?-1:1,a=i*n*(.4+t%4*.2);m.x=e.x+u*a,m.y=e.y+d*a,m.z=e.z+f*a,this.colisao.maisPerto(m,J.pertoAsa,p);let o=t<4?0:1;r[o]=Math.min(r[o],p.distancia),Math.abs(p.distancia)<h&&(h=Math.abs(p.distancia),this.ladoToque=i,this.toqueAsa.x=m.x-p.normal.x*p.distancia,this.toqueAsa.y=m.y-p.normal.y*p.distancia,this.toqueAsa.z=m.z-p.normal.z*p.distancia)}}for(let e of[0,1])this.pertoAsas[e]=Y(this.pertoAsas[e],1-u0(.5,J.pertoAsa,r[e]),.08,t);this.raspando=Y(this.raspando,1-u0(.6,J.raspar,Math.min(r[0],r[1])),.08,t)}bater(){let e=this.posicao,t=this.contato,n=t.normal,r=Math.cos(this.inclinacao),i=-Math.sin(this.direcao)*r,a=Math.sin(this.inclinacao),o=-Math.cos(this.direcao)*r,s=-(i*n.x+a*n.y+o*n.z);for(let n=0;n<4&&t.distancia<J.corpo;n++){let n=J.corpo-t.distancia+.01;e.x+=t.normal.x*n,e.y=Math.max(J.alturaMinima,e.y+t.normal.y*n),e.z+=t.normal.z*n,this.colisao.maisPerto(e,20,t)}if(this.descanso>0)return;let c=c0(s,.2,1);if(this.descanso=J.descansoBatida,this.batidas++,this.sacudida=1,this.giro=0,this.velocidade=Math.max(this.ajustes.velocidade*J.velocidadeMinima,this.velocidade*(1-J.perdaBatida*c)),this.batidaFirme&&this.comecarRetorno())return;let l=Math.hypot(n.x,n.z);if(this.empurrao={x:n.x*16*c,y:n.y*8*c,z:n.z*16*c},this.elevacao=n.y>.5?5:-J.quedaBatida*c,l>.5){let e=n.x/l,t=n.z/l,r=i*e+o*t,a=i-r*e,s=o-r*t,c=Math.hypot(a,s);if(c<.15){let e=this.curva.valor>=0?1:-1;a=-o*e,s=i*e}else a/=c,s/=c;let u=a+e*.45,d=s+t*.45;this.desvio=d0(this.direcao,Math.atan2(-u,-d))}else(n.y>.5&&this.subida.valor<0||n.y<-.5&&this.subida.valor>0)&&(this.subida.valor=this.subida.ritmo=0)}comecarRetorno(){let e=this.rastro,t=e.length-1-Math.round(J.retornoAntes/tv);if(t<0)return!1;let n=t;for(;n>0&&e[n].folga<J.retornoFolga;)n--;e[n].folga<J.retornoFolga&&(n=t);let r={p:{...this.posicao},direcao:this.direcao,inclinacao:this.inclinacao,folga:0};return this.retorno={caminho:[r,...e.slice(n).reverse()],t:0},this.rastro=e.slice(0,n+1),!0}passoRetorno(e){let{caminho:t}=this.retorno,n=this.retorno.t+=e/J.retornoDuracao,r=u0(0,1,n)*(t.length-1),i=Math.min(t.length-2,Math.floor(r)),a=r-i,o=t[i],s=t[i+1];this.posicao.x=l0(o.p.x,s.p.x,a),this.posicao.y=l0(o.p.y,s.p.y,a),this.posicao.z=l0(o.p.z,s.p.z,a),this.direcao=o.direcao+d0(o.direcao,s.direcao)*a,this.subida.valor=l0(o.inclinacao,s.inclinacao,a),this.subida.ritmo=0,this.curva.passo(0,.2,e),this.rasante=this.rasanteNaAgua=this.raspando=this.freio=0,this.pertoAsas=[0,0],this.batendo=!1,n<1||(this.retorno=null,this.velocidade=this.ajustes.velocidade,this.elevacao=this.desvio=0,this.empurrao={x:0,y:0,z:0})}},rv=Math.PI*2,iv=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},av=(e,t,n)=>1+.065*Math.sin(2*e+n+t*.9)+.045*Math.sin(3*e+n*2.3-t*1.6)+.02*Math.sin(5*e+n*3.1+t*2.4);function ov(e){let{x:t,z:n,largura:r,fundo:i,altura:a,semente:o}=e,[s,c]=[Math.cos(e.giro),Math.sin(e.giro)],[l,u]=e.pende??[0,0],d=e=>-6+(a+6)*(1-(1-e)**1.55),f=Math.PI*2*Math.sqrt((r*r+i*i)/2),p=(e,t)=>Math.atan2(Math.sin(e-t),Math.cos(e-t)),m=e=>{let r=d(e),i=Math.max(0,r/a);return{x:t+l*i*i,y:Math.min(r,a*.93),z:n+u*i*i}},h=Math.min(11,Math.max(6.5,5.5+a/55));return{nome:e.nome,meio:m,fecha:!0,partes:[Math.max(9,Math.round(a/h*1.15)),Math.max(16,Math.round(f/h))],escala:a>200?1.35:a>100?.95:.7,ponto(f,m){let h=d(f),g=Math.max(0,h/a),_=m*Math.PI*2,v=(1-(e.afina??.36)*g**.85)*Math.sqrt(Math.max(0,1-g**(e.corte?9:5)))+.2*Math.exp(-g*8);for(let[t,n,r]of e.ombros)v*=1-r*iv(1.25,.45,Math.abs(p(_,t)))*iv(n-.05,n+.06,g);for(let[t,n,r]of e.fendas)v*=1-r*Math.exp(-((p(_,t+.18*Math.sin(g*5+o))/n)**2))*iv(.02,.3,g);v*=1+1.5*(av(_,g*2.2,o)-1)+.03*Math.sin(g*17+2*_+o);let y=a*.075*(.5+.5*Math.sin(2*_+o*1.9))*iv(.55,.86,g)*iv(1,.93,g),[b,x]=[Math.cos(_)*v*r,Math.sin(_)*v*i],S=e.corte?iv(.5,.95,g):0,C=e.corte?e.corte[1]*(b*Math.cos(e.corte[0])+x*Math.sin(e.corte[0])):0,w=Math.min(6.4,a*.032)*(Math.sin(b*.12+o*3)+Math.sin(x*.14+o*5)+.5*Math.sin((b+x)*.2+o));return{x:t+l*g*g+b*s+x*c,y:h-y-S*(C-w),z:n+u*g*g-b*c+x*s}},topo:e=>iv(.8,.87,e.y/a+.05*Math.sin((e.x-t)*.11+o)+.035*Math.sin((e.z-n)*.15))}}function sv(e,t,n,r,i,a,o,s=0,c=!1){let[l,u]=[Math.cos(s),Math.sin(s)],d=c?1.5:5,f=Math.min(9.5,Math.max(5.5,r/7)),p=e=>{let t=e*Math.PI/2;return[Math.cos(t)**(2/d),Math.sin(t)**(c?1.25:2/d)]};return{nome:e,areia:c,fecha:!0,escala:Math.min(1,.42+r/130),partes:[Math.max(7,Math.round((a+r)/f)),Math.max(14,Math.round(Math.PI*(r+i)/f))],meio:e=>({x:t,y:Math.min(-5+(a+5)*p(e)[1],a-4.6),z:n}),ponto(e,s){let[d,f]=p(e),m=s*rv,h=d*(1+1.3*(av(m,f,o)-1))*(c?1:1.06-.06*f),[g,_]=[Math.cos(m)*h*r,Math.sin(m)*h*i],v=c?0:.04*a*Math.sin(2*m+o)*d*f;return{x:t+g*l+_*u,y:-5+(a+5)*f-v,z:n-g*u+_*l}},topo:e=>c?0:iv(a*.8,a*.93,e.y+.8*Math.sin(e.x*.2)+.6*Math.sin(e.z*.23+1))}}function cv(e,t,n,r,i,a,o,s=1){let c=e=>Math.abs(Math.atan2(Math.sin(e-o),Math.cos(e-o))),l=e=>r*(1+.09*Math.sin(2*e+.6)+.06*Math.sin(3*e+2)+.03*Math.sin(5*e)),u=e=>i*(1+.16*Math.sin(2*e+2.2)+.08*Math.sin(3*e)),d=e=>{let t=c(e);return a*(.42+.34*iv(.9,2.4,t)+.2*Math.sin(3*e+.8)*iv(.7,1.4,t))+4},f=(e,r)=>{let i=r*rv,[a,o]=[l(i),u(i)],f=a*(1-e),p=(f-o)/(a-o),m=.5+.1*Math.sin(2*i+1),h=p<=0?0:iv(p<m?0:1,m,p),g=iv(.12*s,.46*s,c(i));return{x:t+Math.cos(i)*f,y:-4+d(i)*h*g,z:n+Math.sin(i)*f}},[p,m]=[Math.round(r/6),Math.round(r*rv/9)];return{nome:e,areia:!0,fecha:!0,escala:1.4,partes:[p,m],ponto:f,meio:()=>({x:t,y:-400,z:n}),topo:()=>0,pes(){let[e,t]=[[],[]];for(let n=0;n<=160;n++){let r=(o+n/160*rv)/rv,[i,a]=[0,-9];for(let e=.02;e<1;e+=.02){let t=f(e,r).y;t>a&&([i,a]=[e,t])}if(!(a<.2))for(let[n,a]of[[e,0],[t,1]]){let[e,t]=[a,i];for(let n=0;n<16;n++){let n=(e+t)/2;f(n,r).y<0?e=n:t=n}n.push(f(e,r))}}return[[...e,...t.reverse()]]}}}function lv({nome:e,centro:t,meio:[n,r,i],giro:a,tombo:o,quina:s,semente:c,verde:l}){let[u,d,f,p,m,h]=[Math.cos(a),Math.sin(a),Math.cos(o[0]),Math.sin(o[0]),Math.cos(o[1]),Math.sin(o[1])],g=(e,n,r)=>([e,n]=[e*m-n*h,e*h+n*m],[n,r]=[n*f-r*p,n*p+r*f],{x:t[0]+e*u+r*d,y:t[1]+n,z:t[2]-e*d+r*u}),_=t[1]+r;return{nome:e,fecha:!0,fechaBase:!0,escala:Math.min(.8,.3+(n+r+i)/110),partes:[Math.max(8,Math.round((r+i)/3.6)),Math.max(12,Math.round((n+i)/3))],meio:e=>g(0,(e-.5)*r,0),ponto(e,t){let[a,o]=[(e-.5)*Math.PI,t*rv],l=[Math.cos(a)*Math.cos(o),Math.sin(a),Math.cos(a)*Math.sin(o)],u=(Math.abs(l[0])**s+Math.abs(l[1])**s+Math.abs(l[2])**s)**(-1/s)*(1+.07*Math.sin(2.1*l[0]+3*l[1]+c)+.05*Math.sin(3.7*l[2]-2.2*l[1]+c*1.7)+.03*Math.sin(5*l[0]-4*l[2]+c*2.9));return g(l[0]*u*n,l[1]*u*r,l[2]*u*i)},topo:e=>l?iv(_-r*.55,_-r*.1,e.y+.9*Math.sin(e.x*.3)+.7*Math.sin(e.z*.37+1)):0}}function uv(e,t,n,r,i,a){let[o,s]=[r/35,i/86],c=a*1.7,l=(e,r,i,l,u,d,f,p,m,h,g,_=!1)=>({centro:[t+(e*Math.cos(c)+i*Math.sin(c))*o,r*s,n+(-e*Math.sin(c)+i*Math.cos(c))*o],meio:[l*o,u*s,d*o],giro:f+c,tombo:[p,m],quina:h,semente:g+a,verde:_});return[l(0,7,0,35,23,29,.35,.05,-.07,2.9,.4),l(24,3,25,17,14,14,1.1,-.12,.16,2.6,5.2),l(6,37,-3,29,9.5,23,-.45,.07,.13,3.2,2.2),l(-7,57,2,18,14,19,.8,-.16,-.1,2.7,3.9),l(3,77,-1,25,9,18,.1,.08,-.12,3,1.3,!0)].map((t,n)=>lv({nome:e+` `+(n+1),...t}))}function dv(e,t,n,r,i,a=-7,o){let s=t.length-1,c=e=>{let n=Math.min(.99999,Math.max(0,e))*s,r=Math.floor(n),i=n-r,a=e=>t[Math.min(s,Math.max(0,e))];return[0,1].map(e=>{let[t,n,o,s]=[a(r-1)[e],a(r)[e],a(r+1)[e],a(r+2)[e]];return .5*(2*n+(o-t)*i+(2*t-5*n+4*o-s)*i*i+(3*n-t-3*o+s)*i**3)})},l=0;for(let e=0;e<s;e++)l+=Math.hypot(t[e+1][0]-t[e][0],t[e+1][1]-t[e][1]);let u=-a,d=n/l*1.1,f=e=>e-.6*Math.sin(rv*e)/rv,p=e=>{let t=Math.max(0,1-Math.min(e,1-e)/d);return Math.sqrt(Math.max(0,1-t*t))},m=e=>iv(-.3,.3,Math.sin(e*.052+i*3))+.55*iv(-.25,.25,Math.sin(e*.021+i*1.3))-.75,h=e=>{let t=e*l,n=o?o[2]*(1-iv(o[1]*.75,o[1]*1.6,Math.abs(t-o[0]*l))):0;return r*(1+.13*m(t)+.05*Math.sin(t*.035+i)+.02*Math.sin(t*.19+i*2))-n};return{nome:e,falesia:!0,fecha:!1,partes:[Math.max(14,Math.round(l/4)),34],escala:Math.max(.35,Math.min(1.6,l/190)),meio(e){let t=Math.min(1-d,Math.max(d,f(e))),[n,r]=c(t);return{x:n,y:(h(t)-u)/2,z:r}},ponto(e,t){let o=f(e),[s,d]=c(o),[m,g]=[c(Math.max(0,o-.01)),c(Math.min(1,o+.01))],_=Math.hypot(g[0]-m[0],g[1]-m[1]),[v,y]=[(g[0]-m[0])/_,(g[1]-m[1])/_],b=t*rv,[x,S]=[Math.cos(b),Math.sin(b)],C=p(o),w=h(o)*(.8+.2*C),T=(w+u)/2,E=(Math.abs(x)**3.4+Math.abs(S)**3.4)**(-1/3.4),D=(w-u)/2+S*E*T,O=o*l,k=x>0?0:2.4,A=Math.abs(Math.sin(O*.078+k+i+.5*Math.sin(O*.031+i*2)+D*.0025))**.75,ee=(4.6+1.8*Math.sin(O*.043+k+i))*(A*1.5-1)+1.1*Math.sin(O*.29+k*2+i*1.7-D*.02),j=Math.max(0,D/r)*3.4+.25*Math.sin(O*.05+k),te=(Math.floor(j)+iv(.55,.95,j-Math.floor(j)))/3.4,M=a<0?4.5*Math.exp(-Math.max(0,D)/6):0,ne=n*(1.12-.27*te)+M+ee*Math.min(1,Math.abs(x)*1.6),N=x*E*ne*C;return{x:s-y*N,y:D,z:d+v*N}},topo:e=>iv(r*.6,r*.7,e.y),pes(){if(a>0)return[];let e=(e,t)=>{let[n,r]=[.75,t];for(let t=0;t<16;t++){let t=(n+r)/2;this.ponto(e,t).y<0?n=t:r=t}return this.ponto(e,n)},t=Array.from({length:61},(e,t)=>.004+t/60*.992);return[[...t.map(t=>e(t,1)),...t.reverse().map(t=>e(t,.5))]]}}}function fv(e,t,n,r,i,a,o,s=0,c=4.2,l=0){let u=-r*Math.PI/180,d=(i/2+o)/42,f=o/17.5,p=[[-47,-10,24,23],[-45,6,21.5,20.5],[-42,24,18,18],[-35,44,17.5,17.5],[-20,61,17.5,18],[0,69,17,18],[20,63,16.5,17.5],[34,47,16.5,16.5],[40,26,16,16.5],[42.5,7,18,18],[44,-10,20.5,20]].map(([e,t,n,r])=>{if(!l)return[e,t,n,r];let i=1+l*(e<0?.75:.3)*iv(58,0,t)-l*.22*iv(50,66,t);return[e+Math.sign(e)*n*Math.max(0,i-1),t,n*i,r*(1+(i-1)*.8)]}).map(([e,t,n,r])=>[e*d,s+(t<0?t:t/69*(a+o)),n*f,r*f]),m=s+a+o*2,h=e=>{let t=Math.min(.99999,Math.max(0,e))*(p.length-1),n=Math.floor(t),r=t-n,i=e=>p[Math.min(p.length-1,Math.max(0,e))];return[0,1,2,3].map(e=>{let[t,a,o,s]=[i(n-1)[e],i(n)[e],i(n+1)[e],i(n+2)[e]];return .5*(2*a+(o-t)*r+(2*t-5*a+4*o-s)*r*r+(3*a-t-3*o+s)*r**3)})},[g,_]=[Math.cos(u),Math.sin(u)],v=(e,r,i)=>({x:t+e*g+i*_,y:r,z:n-e*_+i*g});return{pes:s>0?()=>[]:void 0,nome:e,fecha:!1,escala:Math.min(.9,.35+i/150),partes:[Math.round((i+a*2+60)/7.4),Math.max(9,Math.round(o/1.05))],meio:e=>v(h(e)[0],h(e)[1],0),ponto(e,t){let[n,r,i,a]=h(e),[o,s]=[h(Math.max(0,e-.004)),h(Math.min(1,e+.004))],u=Math.hypot(s[0]-o[0],s[1]-o[1]),[d,f]=[(s[0]-o[0])/u,(s[1]-o[1])/u],p=t*rv,m=av(p,e*4,c);l&&(m*=(Math.abs(Math.cos(p))**3.2+Math.abs(Math.sin(p))**3.2)**-.3125*.93,m*=1+l*(.07*Math.sin(e*19+c)+.06*Math.sin(2*p+e*12+c*2)+.03*Math.sin(e*37+p)));let g=Math.cos(p)*i*m;return v(n-f*g,r+d*g,Math.sin(p)*a*m)},topo:e=>iv(m-o*.75,m-o*.4,e.y+1.8*Math.sin((e.x-t)*.14)+1.4*Math.sin((e.z-n)*.2+1))}}var pv=(e,t)=>({x:e.x-t.x,y:e.y-t.y,z:e.z-t.z}),mv=(e,t)=>({x:e.y*t.z-e.z*t.y,y:e.z*t.x-e.x*t.z,z:e.x*t.y-e.y*t.x}),hv=(e,t)=>e.x*t.x+e.y*t.y+e.z*t.z,gv=e=>Math.hypot(e.x,e.y,e.z),_v=e=>{let t=gv(e)||1;return{x:e.x/t,y:e.y/t,z:e.z/t}};function vv(e,t,n){let r=.004;if(e.fecha&&t>.996)return _v(pv(e.ponto(1,0),e.meio(.9)));if(e.fechaBase&&t<r)return _v(pv(e.ponto(0,0),e.meio(.1)));let i=_v(mv(pv(e.ponto(Math.min(1,t+r),n),e.ponto(Math.max(0,t-r),n)),pv(e.ponto(t,n+r),e.ponto(t,n-r))));return hv(i,pv(e.ponto(t,n),e.meio(t)))<0?{x:-i.x,y:-i.y,z:-i.z}:i}var yv=5,bv=2.5;function xv(e,t){let[n,r]=t.partes,i=r>=20&&!t.falesia&&!t.areia,a=i?bv:yv,o=r*2,s=Array.from({length:(n*2+1)*o},(e,r)=>t.ponto(Math.floor(r/o)/(n*2),r%o/o)),c=(e,t)=>s[e*o+t%o];for(let i=0;i<n;i++){let o=t.meio((i+.5)/n);for(let t=0;t<r;t++){let[n,r]=[i*2+1,t*2+1],[s,l,u,d,f]=[c(n,r),c(n-1,r),c(n+1,r),c(n,r-1),c(n,r+1)];if(Math.max(l.y,u.y)<-1)continue;let[p,m]=[pv(u,l),pv(f,d)],h=_v(mv(p,m)),g=hv(h,pv(s,o))<0?-1:1,_={x:h.x*g,y:h.y*g,z:h.z*g},v=[l,u,d,f].reduce((e,t)=>e+hv(pv(t,s),_),0)/8,y={x:s.x+_.x*v,y:s.y+_.y*v,z:s.z+_.z*v},b=_v(pv(m,{x:_.x*hv(m,_),y:_.y*hv(m,_),z:_.z*hv(m,_)})),x=mv(b,_),S={x:gv(m)/2+.25,y:a/2,z:Math.abs(hv(p,x))/2+.25};e.push({centro:{x:y.x-_.x*a/2,y:y.y-_.y*a/2,z:y.z-_.z*a/2},meio:S,eixos:[b,_,x],raio:gv(S)})}}let l=(e,r,i,a,l,u)=>{for(let d of[-1,1])for(let f of[-1,1])for(let p of[-1,1]){let m={x:(r.x+i.x)/2+a.x*e.x*d+l.x*e.y*f+u.x*e.z*p,y:(r.y+i.y)/2+a.y*e.x*d+l.y*e.y*f+u.y*e.z*p,z:(r.z+i.z)/2+a.z*e.x*d+l.z*e.y*f+u.z*e.z*p},[h,g]=[1e9,0];for(let e=0;e<s.length;e++){let t=s[e],n=(t.x-m.x)**2+(t.y-m.y)**2+(t.z-m.z)**2;n<h&&([h,g]=[n,e])}let _=s[g],[v,y]=[Math.min(n*2-1,Math.max(1,Math.floor(g/o))),g%o],b=mv(pv(c(v+1,y),c(v-1,y)),pv(c(v,y+1),c(v,y+o-1))),x=hv(b,pv(_,t.meio(v/(n*2))))<0?-1:1;if(hv(pv(m,_),b)*x>-.5*gv(b))return!1}return!0},u=Math.round(n/2);for(let n=0;n<u;n++){let[r,a]=[t.meio(n/u),t.meio((n+1)/u)],o=(n+.5)/u,s=1e9;for(let e of[n/u,o,Math.min(.97,(n+1)/u)])for(let n=0;n<12;n++)s=Math.min(s,gv(pv(t.ponto(e,n/12),t.meio(e))));if(s<3||gv(pv(a,r))<.1)continue;let c=_v(pv(a,r)),d=_v(mv(c,Math.abs(c.z)>.9?{x:1,y:0,z:0}:{x:0,y:0,z:1})),f={x:s*.66,y:gv(pv(a,r))/2,z:s*.66},p=mv(d,c),m=i&&o>.45;for(let e=0;m&&e<9&&!l(f,r,a,d,c,p);e++)f.x*=.8,f.z*=.8;(!m||l(f,r,a,d,c,p))&&e.push({centro:{x:(r.x+a.x)/2,y:(r.y+a.y)/2,z:(r.z+a.z)/2},meio:f,eixos:[d,c,p],raio:gv(f)})}}function Sv(e){return e.pes?e.pes():e.ponto(0,0).y>0?[]:(e.fecha?[[0,1]]:[[0,.5],[1,.5]]).map(([t,n])=>Array.from({length:40},(r,i)=>{let[a,o]=[t,n];for(let t=0;t<18;t++){let t=(a+o)/2;e.ponto(t,i/40).y<0?a=t:o=t}return e.ponto(a,i/40)}))}var Cv={x:0,y:55,z:470},wv={x:-.18,y:.13,z:-.975},Tv=[[-215,215,88],[-315,135,66],[-360,30,56],[-338,-80,56],[-395,-175,64],[-455,-235,92]],Ev=[-4,62],ey=[[330,-120,-30,62,75],[430,30,0,60,85],[428,205,30,64,70]],ty=[-222,208,-48,80,78],ny=[254,178,24,40,30],ry={arco:[126,-238],base:200,vao:48,livre:74},iy=[[-290,-590,108,130],[-110,-590,122,190],[75,-615,132,210],[270,-600,118,180],[472,-590,134,230]],ay=[[-215,620,105,130],[570,130,130,220],[-600,60,140,240],[660,370,125,150],[215,600,90,90]],oy=[[-230,-460,70,110],[-60,-450,64,96],[180,-500,78,125],[-170,-170,72,115],[330,-350,66,100],[210,330,48,66]],sy=[[-150,165,32,13],[-85,-130,30,10],[60,150,36,16],[150,75,32,12],[-190,345,34,15],[-55,290,26,9],[185,365,30,12],[345,95,30,14],[250,-60,30,11],[-300,-330,40,18],[-70,-385,30,12],[420,-250,34,14],[330,440,36,14],[-215,-20,30,13],[-20,230,24,8]],cy=[[208,162,56,9],[286,246,64,8],[318,172,48,7],[172,246,44,10],[236,104,40,8]],ly=[494,456,118,36,15,3],uy=[-530,452,98,60,9,0,2.6],dy=[[-60,30,150],[0,-420,60],[110,300,85]],fy=[],py={x:-548,z:-386,altura:112},my={z:-388,entorta:.34,boca:-552,saida:-634,meia:28,altura:44},hy=[[-544,6,-386,50,26,.95],[-540,5,-368,42,20,.8],[-541,5,-404,42,20,.8],[-530,4,-386,56,14,.65],[-516,4,-370,56,10,.42],[-514,4,-404,56,10,.42],[-543,10,-378,36,44,.6],[-543,10,-396,36,44,.6],[-322,8,44,52,8,.55],[-304,7,18,56,7,.5],[-286,8,40,60,9,.42],[-342,6,22,46,6,.42]],gy=[[20,50,330,13,20],[-30,36,210,13,20],[20,55,80,13,20],[140,80,10,13,20],[255,70,-10,13,20],[318,45,40,13,20]],_y=[{nome:`Subida`,tuneis:[{raio:14,caminho:[[0,55,400],[-6,40,290],[-12,30,188],[-29,27,106],[-104,28,82],[-185,31,52],[-250,32,43],[-300,33,24],[-332,34,-12],[-342,35,-65]]},{raio:15,caminho:[[60,40,-95],[-84,62,-140],[-118,104,-290],[20,145,-425],[200,180,-415],[312,206,-300],[325,221,-160],[285,234,-30],[205,243,22],[136,248,-22],[128,249,-105]]},{raio:14,caminho:[[-410,60,-370],[-300,58,-388],[-185,60,-352],[-95,62,-340],[-25,65,-368],[0,69,-425],[-10,70,-475]]},{raio:14,caminho:[[400,40,350],[300,38,395],[205,48,440],[60,55,540]]}],soltos:[[-300,33,28,64,12,16],[430,42,30,0,13,18],[-20,70,-520,0,12,16],[126,248,-238,0,12,16]]},{nome:`Rasante`,tuneis:[{raio:11,caminho:[[25,48,414],[129,39,310],[158,18,306],[206,16,276],[236,21,228],[250,15,188],[273,18,139]]},{raio:14,caminho:[[454,43,373],[429,41,184],[421,42,14],[362,49,-54],[319,45,-147],[311,49,-168]]},{raio:13,caminho:[[446,45,-497],[341,35,-505],[307,40,-450],[210,29,-440],[101,35,-460],[21,37,-502],[-45,39,-520],[-96,35,-488],[-169,37,-453]]},{raio:13,caminho:[[-134,51,326],[-196,32,245],[-203,32,220],[-290,29,139],[-354,28,44],[-345,27,-72],[-365,34,-156],[-422,30,-215],[-448,35,-302],[-456,31,-320],[-552,26,-360]]}],soltos:[[286,18,111,-26,12,16],[300,52,-196,19,12,16],[-178,37,-449,115,12,16],[-580,26,-373,68,12,16]]},{nome:`Grande volta`,tuneis:[{raio:14,caminho:[[8,57,431],[163,54,444],[342,64,399],[470,79,286],[511,90,217],[472,97,139],[488,97,55],[494,94,29],[508,96,-44]]},{raio:14,caminho:[[495,96,-115],[478,101,-276],[433,105,-403],[387,111,-470],[217,109,-525]]},{raio:14,caminho:[[120,108,-521],[-17,118,-515],[-156,122,-510],[-250,125,-494],[-349,126,-419],[-401,131,-368],[-472,124,-319],[-467,128,-233],[-485,122,-165],[-492,119,-110]]},{raio:14,caminho:[[-500,112,-20],[-502,94,108],[-470,69,271],[-342,49,375],[-178,44,421],[-73,57,449]]}],soltos:[[513,96,-74,-11,12,16],[214,109,-526,74,12,16],[-496,118,-80,174,12,16],[-44,58,456,-104,12,16]]}],vy=Math.PI/180;function yy(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}}function by(e,t,n,r,i,a,o=0,s=0,c=0){let[l,u,d]=[Math.cos(o),Math.sin(o),Math.cos(s)],[f,p,m]=[Math.sin(s),Math.cos(c),Math.sin(c)];return{centro:{x:e,y:t,z:n},meio:{x:r/2,y:i/2,z:a/2},eixos:[{x:l*p+u*f*m,y:d*m,z:-u*p+l*f*m},{x:-l*m+u*f*p,y:d*p,z:u*m+l*f*p},{x:u*d,y:-f,z:l*d}],raio:Math.hypot(r,i,a)/2}}function xy(e,t,n,r,i,a,o){let s=yy(a),c=o??s()*Math.PI,l=o===void 0?1:.25,u=i<25?2:i<110?3:4,d=-8;for(let a=0;a<u;a++){let o=r*(1-a/u*.5)*(.9+s()*.1),f=i*((a+1)/u)**.9,p=(r-o)*.35,m=.05*l*!!a;e.push(by(t+(s()-.5)*p,(d+f)/2,n+(s()-.5)*p,o,f-d+2,o*(.8+s()*.2),c+(s()-.5)*.7*l,(s()-.5)*2*m,(s()-.5)*2*m)),d=f-1}}function Sy(e,t){let n=Math.min(1,Math.max(0,t/e.altura));return e.raio*(1-.2*n)*Math.sqrt(1-n**2.6)}function Cy(e,t){let n=[],r=t=>e[Math.min(e.length-1,Math.max(0,t))];for(let i=0;i<e.length-1;i++)for(let a=0;a<t;a++){let o=a/t;n.push(e[0].map((e,t)=>{let[n,a,s,c]=[r(i-1)[t],r(i)[t],r(i+1)[t],r(i+2)[t]];return .5*(2*a+(s-n)*o+(2*n-5*a+4*s-c)*o*o+(3*a-n-3*s+c)*o**3)}))}return n.push(e[e.length-1]),n}var wy=()=>Cy(Tv,8);function Ty(e,t,n,r,i,a){let o=yy(700+a),[s,c]=[o()*6.28,o()*6.28],l=o()<.5?1:-1,u=r/2,d=l>0?0:Math.PI,f=ov({nome:e,x:t-l*u*.14,z:n-u*.08,largura:u*.92,fundo:u*.84,altura:i*.95,giro:(o()-.5)*.6,semente:a,afina:.3,ombros:[[d,.52+o()*.1,.36],[d+Math.PI,.76+o()*.06,.24],[1.57,.6+o()*.1,.34],[-1.57,.7+o()*.1,.26]],fendas:[[s,.15,.26],[s+2.1,.12,.22],[1.57+(o()-.5),.13,.26],[c,.1,.2]],pende:[-l*(3+o()*6),(o()-.6)*12],corte:[d+(o()-.5)*1.2+.7,.55+o()*.35]}),p=(r,o,s,l,d,f,p)=>ov({nome:e+` `+r,x:t+o*u,z:n+s*u,largura:u*l,fundo:u*l*.9,altura:i*d,giro:f,semente:a+p,afina:.3,ombros:[[f+1,.6,.32],[f+3.6,.74,.24]],fendas:[[c+p,.18,.24],[c+p+2.6,.14,.2]],corte:[f+.5,.6]});return[f,p(`ombro`,l*.55,.12+o()*.2,.6,.46+o()*.12,o()*2,40),p(`apoio`,-l*.2,.62,.5,.26+o()*.12,2+o()*2,60)]}var Ey=(e,t,n,r,i,a)=>lv({nome:e,centro:[t,i*.2,n],meio:[r,i*.85,r*.78],giro:a*2.1,tombo:[.16*Math.sin(a*3),.2*Math.cos(a*2)],quina:3.2,semente:a*1.9,verde:i>12});function e2(e=0){let t=t2(gy.map(([e,t,n,r,i])=>({centro:{x:e,y:t,z:n},raio:r,raioMaximo:i})));for(let[n,r,i,a,o,s]of _y[e].soltos){let e=a*vy;t.push({centro:{x:n,y:r,z:i},normal:{x:-Math.sin(e),y:0,z:-Math.cos(e)},raio:o,raioMaximo:s,rota:-1})}return t}function t2(e){return e.map((t,n)=>{let{x:r,y:i,z:a}=t.centro,o=e[Math.max(0,n-1)].centro,s=e[Math.min(e.length-1,n+1)].centro,c=n2(r-o.x,i-o.y,a-o.z),l=n2(s.x-r,s.y-i,s.z-a),u=n2(c.x+l.x,c.y+l.y,c.z+l.z);return{...t,normal:u,rota:n}})}function n2(e,t,n){let r=Math.hypot(e,t,n)||1;return{x:e/r,y:t/r,z:n/r}}function r2(e=0){return _y[e].tuneis.map(({raio:e,caminho:t})=>{let n=[],r=e=>t[Math.min(t.length-1,Math.max(0,e))];for(let e=0;e<t.length-1;e++){let[t,i,a,o]=[r(e-1),r(e),r(e+1),r(e+2)];for(let e=0;e<12;e++){let r=e/12,s=e=>.5*(2*i[e]+(a[e]-t[e])*r+(2*t[e]-5*i[e]+4*a[e]-o[e])*r*r+(3*i[e]-t[e]-3*a[e]+o[e])*r**3);n.push({x:s(0),y:s(1),z:s(2)})}}let[i,a,o]=r(t.length-1);return n.push({x:i,y:a,z:o}),{pontos:n,raio:e}})}var i2={sol:`#FFE7B0`,horizonte:`#F4B183`,nevoa:`#E8C3A8`,ceuAlto:`#6E9FB3`,granito:`#CFA893`,sombra:`#6A5A74`,falesiaVermelha:`#A9472F`,falesiaLaranja:`#D47F4C`,falesiaCreme:`#F0D8B2`,falesiaVinho:`#87352A`,aguaRasa:`#4C9F97`,aguaFunda:`#1D5560`,caatinga:`#7E8B4A`,carnauba:`#36523F`,dourado:`#FFC83D`,verdeAgua:`#5CEBCB`,escuro:`#2A2333`,couro:`#6B3520`,costura:`#FFF1D0`},a2=[`A`],o2=(e,t,n)=>`vec3(${e.toFixed(4)}, ${t.toFixed(4)}, ${n.toFixed(4)})`;function s2(e){let t=new W(i2[e]);return o2(t.r,t.g,t.b)}function c2(e){let t=parseInt(i2[e].slice(1),16);return o2((t>>16)/255,(t>>8&255)/255,(t&255)/255)}var l2=wv,u2=Math.hypot(l2.x,l2.y,l2.z),d2=`
vec3 corCeu(vec3 d) {
  const vec3 sol = vec3(${(l2.x/u2).toFixed(4)}, ${(l2.y/u2).toFixed(4)}, ${(l2.z/u2).toFixed(4)});
  float perto = dot(d, sol) * 0.5 + 0.5;
  float alto = clamp(d.y, 0.0, 1.0);
  vec3 alta = ${c2(`ceuAlto`)};
  vec3 horizonte = mix(mix(${c2(`nevoa`)}, alta, 0.45), ${c2(`nevoa`)}, smoothstep(0.1, 0.6, perto));
  horizonte = mix(horizonte, ${c2(`horizonte`)}, smoothstep(0.55, 0.98, perto) * 0.85);
  vec3 topo = alta * mix(0.72, 0.95, perto);
  vec3 cor = mix(horizonte, topo, smoothstep(0.0, 0.62, pow(alto, 0.8)));
  cor = mix(cor, ${c2(`sol`)}, 0.85 * pow(perto, 22.0));
  return cor;
}`,f2={A:{perto:90,longe:1500,baixa:.7,faixas:0},B:{perto:260,longe:2100,baixa:.3,faixas:7}};function p2(e,t){let n=f2[t];e.near=n.perto,e.far=n.longe,e.color.setRGB(n.baixa,n.faixas/10,0,I)}function m2(){K.fog_pars_vertex=`
#ifdef USE_FOG
  varying vec3 vParaPonto;
#endif`,K.fog_vertex=`
#ifdef USE_FOG
  vParaPonto = mvPosition.xyz * mat3(viewMatrix);
#endif`,K.fog_pars_fragment=`
#ifdef USE_FOG
  uniform vec3 fogColor;
  uniform float fogNear;
  uniform float fogFar;
  varying vec3 vParaPonto;
  ${d2}
#endif`,K.fog_fragment=`
#ifdef USE_FOG
  float longe = length(vParaPonto);
  float distancia = clamp((longe - fogNear) / (fogFar - fogNear), 0.0, 1.0);
  float faixas = floor(fogColor.g * 10.0 + 0.5);
  // Em faixas, cada distância ganha um tom, como recortes de papel; a passagem entre elas é macia.
  if (faixas > 0.5) {
    float f = distancia * faixas;
    distancia = mix(distancia, (floor(f) + smoothstep(0.3, 0.7, fract(f))) / faixas, 0.6);
  }
  float nevoa = 1.0 - pow(1.0 - distancia, 1.7);
  // Uma parte fica deitada sobre a água e some com a altura.
  float altura = cameraPosition.y + vParaPonto.y;
  nevoa = max(nevoa, fogColor.r * smoothstep(150.0, 900.0, longe) * exp(-max(altura, 0.0) / 26.0));
  if (faixas < 0.5) nevoa *= 1.0 - 0.45 * smoothstep(0.70, 0.98, dot(normalize(vParaPonto), vec3(${(l2.x/u2).toFixed(4)}, ${(l2.y/u2).toFixed(4)}, ${(l2.z/u2).toFixed(4)})) * 0.5 + 0.5) * (1.0 - distancia);
  #ifdef SILHUETA
    nevoa *= 0.5; // carnaúbas e ilhas se recortam no horizonte
  #endif
  gl_FragColor.rgb = mix(gl_FragColor.rgb, corCeu(normalize(vec3(vParaPonto.x, max(vParaPonto.y, 0.0), vParaPonto.z))), nevoa);
#endif`}function h2(){let e=new yu({side:1,depthWrite:!1,vertexShader:`varying vec3 d;
void main() { d = position; vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0); gl_Position = p.xyww; }`,fragmentShader:`varying vec3 d;
${d2}
void main() {
  vec3 r = normalize(d);
  vec3 cor = corCeu(r);
  float disco = smoothstep(0.9985, 0.9991, dot(r, vec3(${(l2.x/u2).toFixed(4)}, ${(l2.y/u2).toFixed(4)}, ${(l2.z/u2).toFixed(4)})));
  gl_FragColor = vec4(mix(cor, vec3(1.0, 0.96, 0.84), disco), 1.0);
}`}),t=new mc(new uu(10,32,20),e);return t.frustumCulled=!1,t.renderOrder=-1,t}var g2={A:[56,44],B:[50,38]},_2={A:[96,52],B:[64,36]},v2=[{metros:260,detalhe:.55},{metros:560,detalhe:.34}],y2={A:[28,10],B:[11,6]};function b2(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new vo;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=x2(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=x2(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function x2(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?h:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new to(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}new Int32Array(new Float64Array(1).buffer);function S2(e,t,n){let r=Math.sin(e*127.1+t*311.7+n*74.7)*43758.5453;return r-Math.floor(r)}function C2(e,t,n){let[r,i,a]=[Math.floor(e),Math.floor(t),Math.floor(n)],o=e=>e*e*(3-2*e),[s,c,l]=[o(e-r),o(t-i),o(n-a)],u=(e,t,n)=>e+(t-e)*n,d=(e,t)=>u(S2(r,i+e,a+t),S2(r+1,i+e,a+t),s);return u(u(d(0,0),d(1,0),c),u(d(0,1),d(1,1),c),l)}function w2(e,t,n,r){return r?-.75*C2(e/14,t/3.2,n/14):-.7*(1-Math.abs(C2(e/7,t/60,n/7)*2-1))**3-.2*C2(e/5,t/5,n/5)}function T2(e,t,n){let r=new vo;return r.setAttribute(`position`,new G(e,3)),r.setAttribute(`normal`,new G(t,3)),r.setIndex(n),r}function E2(e,t,n,r){return b2(e.map(e=>{let i=[],a=[],o=[],s=S2(e.semente,3,1)*6.28;for(let o=0;o<=n;o++){let c=1-(1-o/n)**2,l=o===0?-5:e.altura*c,u=Sy(e,l),d=.4,f=(Sy(e,Math.max(0,l-d))-Sy(e,Math.min(e.altura,l+d)))/(2*d),p=Math.hypot(1,f);for(let c=0;c<=t;c++){let d=s+c%t/t*Math.PI*2,[m,h]=[Math.cos(d),Math.sin(d)],g=r&&o<n?w2(e.x+m*u,l,e.z+h*u,!1)+.95:0;i.push(e.x+m*(u+g),l,e.z+h*(u+g)),a.push(o===n?0:m/p,o===n?1:f/p,o===n?0:h/p)}}let c=t+1;for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=e*c+r;o.push(t,t+c,t+1),e<n-1&&o.push(t+1,t+c,t+c+1)}return T2(i,a,o)}))}function e4(e,[t,n]){return b2(e.map(e=>{let[r,i]=[Math.round(t*(e.escala??1)),Math.round(n*Math.min(1.4,e.escala??1))],a=[],o=[],s=[],c=[],l=Array.from({length:(r+1)*i},(t,n)=>e.ponto(Math.floor(n/i)/r,n%i/i)),u=(e,t)=>l[Math.min(r,Math.max(0,e))*i+(t+i)%i];for(let t=0;t<=r;t++){let[n,c]=[t/r,e.meio(t/r)],l=e.fecha&&t===r||e.fechaBase&&t===0;for(let r=0;r<=i;r++){let d=u(t,r),[f,p,m,h]=[u(t+1,r),u(t-1,r),u(t,r+1),u(t,r-1)],g=l?vv(e,n,r%i/i):new H(f.x-p.x,f.y-p.y,f.z-p.z).cross(new H(m.x-h.x,m.y-h.y,m.z-h.z)).normalize();!l&&g.x*(d.x-c.x)+g.y*(d.y-c.y)+g.z*(d.z-c.z)<0&&g.negate(),a.push(d.x,d.y,d.z),o.push(g.x,g.y,g.z),s.push(e.topo(d)*Math.max(0,Math.min(1,g.y*4+.6)),+!!e.areia,0)}}let d=e=>new H().fromArray(a,e*3),[f,p,m]=[Math.floor(r/3)*(i+1),Math.floor(r/3)*(i+1)+1,(Math.floor(r/3)+1)*(i+1)],h=d(p).sub(d(f)).cross(d(m).sub(d(f))).dot(new H().fromArray(o,f*3))>0;for(let e=0;e<r;e++)for(let t=0;t<i;t++){let n=e*(i+1)+t,[r,a,o]=[n+1,n+i+1,n+i+2];h?c.push(n,r,a,r,o,a):c.push(n,a,r,r,a,o)}let g=T2(a,o,c);return g.setAttribute(`color`,new G(s,3)),g}))}function t4(e){return new su(1,+(e===`A`))}function n4(e){let t=e===`A`?1:2.4,n=[],r=(...e)=>e.forEach(e=>n.push(...e));for(let e=0;e<5;e++){let n=(e,t,n)=>{let r=e/5*Math.PI*2;return[Math.cos(r)*t,n,Math.sin(r)*t]};r(n(e,.016*t,0),n(e,.011*t,.8),n(e+1,.016*t,0)),r(n(e+1,.016*t,0),n(e,.011*t,.8),n(e+1,.011*t,.8))}let i=new H(0,.8,0);for(let e=0;e<20;e++){let t=1-e/19*1.45,n=e*2.39996,a=new H(Math.cos(n)*Math.sqrt(Math.max(0,1-t*t)),t,Math.sin(n)*Math.sqrt(Math.max(0,1-t*t))).normalize(),o=new H().crossVectors(a,new H(Math.sin(e*7),.4,Math.cos(e*7))).normalize(),s=i.clone().addScaledVector(a,.06);for(let e=0;e<6;e++){let t=(e,t)=>{let n=(e/6-.5)*2.1;return s.clone().addScaledVector(a,Math.cos(n)*t).addScaledVector(o,Math.sin(n)*t).toArray()};r(s.toArray(),t(e+.1,.09),t(e+.5,.155)),r(s.toArray(),t(e+.5,.155),t(e+.9,.09))}}let a=new vo;return a.setAttribute(`position`,new G(n,3)),a.computeVertexNormals(),a}function r4(e,t){let n=[];return e.forEach((e,r)=>{if(!e.areia)for(let i=0;i<24;i++){let[a,o]=e.falesia?[.06+.88*S2(r,i,1),.25+.2*(S2(r,i,2)-.5)]:e.fecha?[1-.45*S2(r,i,1),S2(r,i,2)]:[.3+.4*S2(r,i,1),S2(r,i,2)],s=e.ponto(a,o);s.y<11||e.topo(s)<.85||vv(e,a,o).y<.6||t({x:s.x,y:s.y+1.6,z:s.z})&&n.push(s)}}),n}var i4=300,a4=.6,o4={value:new V},s4={value:new V},c4={value:1};function l4(e,t=!1){e.uniforms.grade=t?s4:o4,e.vertexShader=e.vertexShader.replace(`void main() {`,`uniform vec2 grade;
void main() {`).replace(`#include <project_vertex>`,`#include <project_vertex>
  if (grade.x > 0.0 && gl_Position.w > 0.5) gl_Position.xy = floor(gl_Position.xy / gl_Position.w * grade + 0.5) / grade * gl_Position.w;`)}var u4=class{alvo;cena=new xi;lente=new af(-1,1,1,-1,0,1);tamanho=new V;ponto={value:1};pontoPersonagem={value:1};constructor(){this.alvo=new or(4,4,{minFilter:r,magFilter:r,colorSpace:pt}),this.alvo.isXRRenderTarget=!0,this.alvo.texture.internalFormat=`RGBA8`;let e=new yu({uniforms:{imagem:{value:this.alvo.texture},ponto:this.ponto,pontoPersonagem:this.pontoPersonagem},depthTest:!1,depthWrite:!1,vertexShader:`void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:`
uniform sampler2D imagem;
uniform float ponto, pontoPersonagem;
bool personagem(vec4 c) { return c.a > 0.125 && c.a < 0.5; }
void main() {
  vec4 cor = texelFetch(imagem, ivec2(gl_FragCoord.xy * 2.0 / ponto), 0);
  vec2 centro = (floor(gl_FragCoord.xy / pontoPersonagem) + 0.5) * pontoPersonagem;
  vec4 fera = texelFetch(imagem, ivec2(centro * 2.0 / ponto), 0);
  if (personagem(fera)) cor = fera;
  // Fora dos personagens e dos círculos, o quadrado inteiro usa a cor do primeiro ponto de cenário que houver nele
  else if (cor.a > 0.125) {
    ivec2 canto = ivec2(gl_FragCoord.xy / ponto) * 2;
    for (int i = 0; i < 4; i++) {
      vec4 c = texelFetch(imagem, canto + ivec2(i % 2, i / 2), 0);
      if (c.a > 0.5) { cor = c; break; }
    }
  }
  gl_FragColor = vec4(cor.rgb, 1.0);
}`}),t=new mc(new cu(2,2),e);t.frustumCulled=!1,this.cena.add(t)}desenhar(e,t,n,r){e.getDrawingBufferSize(this.tamanho);let i=Math.max(1,Math.round(Math.min(this.tamanho.x,this.tamanho.y)/i4)),[a,o]=[Math.max(2,Math.ceil(this.tamanho.x/i)),Math.max(2,Math.ceil(this.tamanho.y/i))];(this.alvo.width!==a*2||this.alvo.height!==o*2)&&this.alvo.setSize(a*2,o*2),this.ponto.value=i,this.pontoPersonagem.value=Math.ceil(i*a4),r&&(o4.value.set(a/2,o/2),s4.value.set(a*2/2,o*2/2)),c4.value=.25,e.setRenderTarget(this.alvo),e.render(t,n),c4.value=1,o4.value.set(0,0),s4.value.set(0,0),e.setRenderTarget(null),e.render(this.cena,this.lente)}},d4=[{x:-86,y:40,z:392,raio:46},{x:86,y:38,z:390,raio:46}],f4=107,p4=[[8.4,1,1.6],[10.4,2.6,.2],[9.2,4.2,2.6],[11.8,.2,1]],m4={lado:6.4,baixo:-5,alto:8.6,frente:40,tras:19},h4=2.4,g4=6,_4=5,v4=30,y4=12,b4=4,x4={raio:25,alto:34,velocidade:11},S4=170,C4=16,w4=.45,T4=1.5,E4=class{aves=[];acordado=[];junto=[];convite=[];olhar=0;aoChamar=()=>{};passou=[];emPaz=[];falas=[];silencio=0;conversa=C4;colisao;contato=y0();saiu=[];semBatida=99;espalhar=0;batidas=0;trilha=[];olhares=[];tempo=0;direcao=0;curva=0;constructor(e){this.colisao=e,this.reiniciar()}reiniciar(){this.acordado=d4.map(()=>-1),this.junto=d4.map(()=>0),this.convite=d4.map(()=>0),this.passou=d4.map(()=>0),this.emPaz=d4.map(()=>v4),this.saiu=d4.map(()=>!1),this.semBatida=99,this.olhar=this.espalhar=this.batidas=this.tempo=0,this.trilha=[],this.olhares=[],this.falas=[],this.silencio=0,this.conversa=C4,this.aves=d4.flatMap((e,t)=>Array.from({length:4},(n,r)=>{let i=e.x<0?1:-1;return{p:{x:e.x+i*(22-r*5),y:e.y+14+r%3*3,z:e.z-6+r*7%12},v:{x:i*4,y:9,z:-6},lugar:t,lado:r%2?1:-1,vaga:(r>>1)*2+t,casa:r,cabe:0,espera:1/0,chegou:!1,plano:0,confere:r*.03,fase:r*1.3+t,esforco:1,deitar:0}}))}aoLado(){let e=e=>this.aves.filter(t=>t.lado===e&&t.chegou&&this.junto[t.lugar]>0&&t.plano<2).length;return[e(-1),e(1)]}responder(){let e=this.aves.find(e=>e.chegou&&this.junto[e.lugar]>0&&e.plano<2);e&&!this.falas.length&&this.silencio>3&&this.falas.push({ave:e,em:.7})}falar(e,t){this.silencio+=t;let n=this.aves.filter(e=>e.chegou&&this.junto[e.lugar]>0&&e.plano<2);if(n.length&&(this.conversa-=t)<=0){this.conversa=C4*(.7+Math.random()*.6);let e=n[Math.floor(Math.random()*n.length)];this.falas.push({ave:e,em:0})}for(let e of this.falas)e.em-=t;let r=this.falas.findIndex(e=>e.em<=0);if(r<0||this.silencio<w4)return;let{ave:i}=this.falas.splice(r,1)[0],[a,o,s]=[i.p.x-e.posicao.x,i.p.y-e.posicao.y,i.p.z-e.posicao.z],c=Math.max(1,Math.hypot(a,o,s));this.silencio=0,this.aoChamar(c0((a*Math.cos(e.direcao)-s*Math.sin(e.direcao))/c,-1,1),i.lugar*4+i.casa,1-u0(15,160,c)*.6)}chamar(){d4.forEach((e,t)=>this.vir(t))}vir(e){if(this.acordado[e]<0)return;this.convite[e]=0;let t=this.junto[e]>0;if(this.junto[e]=g4,this.passou[e]=0,!t)for(let t of this.aves)t.lugar===e&&([t.chegou,t.plano,t.cabe,t.confere]=[!1,0,0,0])}passo(e,t){this.tempo+=t;let n=e.posicao;t>0&&(this.curva=Y(this.curva,c0(d0(this.direcao,e.direcao)/t,-3,3),.08,t)),this.direcao=e.direcao,d4.forEach((e,r)=>{let i=Math.hypot(n.x-e.x,n.z-e.z);if(this.junto[r]<=0&&(this.emPaz[r]+=t),this.acordado[r]>=0){this.acordado[r]+=t,this.convite[r]>0&&(this.convite[r]-=t)<=0&&this.vir(r),i>147?this.saiu[r]=!0:i<f4&&this.saiu[r]&&this.emPaz[r]>=v4&&(this.saiu[r]=!1,this.junto[r]<=0&&this.vir(r));let e=this.aves.filter(e=>e.lugar===r);if(this.junto[r]>0&&e.some(e=>e.chegou)){this.junto[r]<=.01&&(this.passou[r]+=t);let n=this.semBatida>b4&&(this.passou[r]>_4||e.every(e=>e.plano===0));this.junto[r]=Math.max(n?0:.01,this.junto[r]-t),this.junto[r]===0&&(this.emPaz[r]=0),this.junto[r]===0&&this.junto.every(e=>e===0)&&this.falas.push({ave:e[0],em:.8})}}else if(i<f4){this.acordado[r]=0,this.convite[r]=y4;for(let e of this.aves)e.lugar===r&&(e.espera=.12+e.casa*.17);this.falas.length||this.falas.push({ave:this.aves.find(e=>e.lugar===r),em:.5})}});let r=this.trilha[this.trilha.length-1];(!r||Math.hypot(n.x-r.x,n.y-r.y,n.z-r.z)>T4)&&(this.trilha.push({...n}),this.trilha.length>40&&this.trilha.shift()),e.batidas!==this.batidas&&(this.batidas=e.batidas,this.espalhar=1,this.semBatida=0),this.semBatida+=t,this.espalhar=Math.max(0,this.espalhar-t/1.3);for(let n of this.aves)this.mover(n,e,t);t>0&&this.falar(e,t);let i=this.olhares[0];this.olhar=Y(this.olhar,i?.lado??0,.16,t),i&&(i.tempo-=t)<=0&&this.olhares.shift()}daFera(e,t,n,r){let[i,a]=[Math.sin(e.direcao),Math.cos(e.direcao)];return{x:e.posicao.x+a*t+i*r,y:Math.max(2.2,e.posicao.y+n),z:e.posicao.z-i*t+a*r}}alvo(e,t,n){let[r,i,a]=p4[e.vaga],o=Math.sin(this.tempo*.9+e.vaga*2+e.lugar)*.5;if(n===0)return this.daFera(t,e.lado*(r+this.espalhar*9),i+o+this.espalhar*5,a);if(n===1)return this.daFera(t,e.lado*r*.7,8.5+i*.5+o*.5,a);let s=this.trilha.length,c=this.trilha[c0(s-1-Math.round((23+e.vaga*2.2)/T4),0,s-1)]??t.posicao;return{x:c.x,y:c.y+e.lado*.8,z:c.z}}emCasa(e){let t=d4[e.lugar],n=x4.raio+e.casa*4,r=(this.tempo*x4.velocidade/n+e.casa*1.7)*(e.lugar?1:-1);return{x:t.x+Math.cos(r)*n,y:t.y+x4.alto+e.casa*2.5+Math.sin(this.tempo*.5+e.casa)*2,z:t.z+Math.sin(r)*n}}folga(e){return this.colisao?this.colisao.maisPerto(e,12,this.contato).distancia:12}mover(e,t,n){if((e.espera-=n)>0)return;let r=this.junto[e.lugar]>0,i=Math.hypot(e.p.x-t.posicao.x,e.p.y-t.posicao.y,e.p.z-t.posicao.z);if(r&&i>S4)e.p=this.alvo(e,t,2),e.v={x:-Math.sin(t.direcao)*t.velocidade,y:0,z:-Math.cos(t.direcao)*t.velocidade};else if(!r&&i>S4){let n=this.emCasa(e);Math.hypot(n.x-e.p.x,n.y-e.p.y,n.z-e.p.z)>60&&Math.hypot(n.x-t.posicao.x,n.z-t.posicao.z)>S4&&(e.p=n)}if(r&&(e.confere-=n)<=0){e.confere=.12;let n=e.cabe,r=Math.max(12,t.velocidade*.45),[i,a]=[Math.sin(t.direcao)*r,Math.cos(t.direcao)*r];e.cabe=2;for(let r of[0,1]){let o=this.alvo(e,t,r),s=h4+(r<n?1.5:0);if(this.folga(o)>s&&this.folga({x:o.x-i,y:o.y,z:o.z-a})>s&&this.folga({x:o.x-i/2,y:o.y,z:o.z-a/2})>s){e.cabe=r;break}}e.cabe<n&&(e.confere=.6)}r&&(e.plano=Math.max(e.cabe,this.aves.find(t=>t.lugar===e.lugar&&t.vaga===e.vaga&&t!==e).cabe));let a=r?this.alvo(e,t,e.plano):this.emCasa(e),[o,s,c]=[a.x-e.p.x,a.y-e.p.y,a.z-e.p.z],l=Math.hypot(o,s,c),u=t.velocidade,d=Math.cos(t.inclinacao),f={x:-Math.sin(t.direcao)*d*u,y:Math.sin(t.inclinacao)*u,z:-Math.cos(t.direcao)*d*u},[p,m]=[Math.sin(t.direcao),Math.cos(t.direcao)],[h,g,_]=[e.p.x-t.posicao.x,e.p.y-t.posicao.y,e.p.z-t.posicao.z],v=h*m-_*p,y=h*p+_*m;r?e.plano<2&&l<15&&(f.x+=this.curva*(m*y-p*v),f.z-=this.curva*(p*y+m*v)):f.x=f.y=f.z=0;let b=Math.min(22,l*1.9)/Math.max(l,.01),x={x:f.x+o*b,y:f.y+s*b,z:f.z+c*b},S=r?.2:l>20?1.1:.4;if(y<(e.plano<2?m4.tras:15)&&y>-m4.frente&&g>m4.baixo&&g<m4.alto&&Math.abs(v)<m4.lado){let t=(Math.sign(v)||e.lado)*(m4.lado-Math.abs(v))*14;x.x+=m*t,x.z-=p*t,S=.09,g>0&&(x.y+=(m4.alto-g)*5*c0(Math.abs(this.curva),0,1.5))}let C=this.folga(e.p);if(r&&C<1.3&&e.plano<2&&([e.plano,e.cabe,e.confere]=[2,2,.8]),C<h4){let e=this.contato.normal,t=(h4-C)*9;x.x+=e.x*t,x.y+=e.y*t+t*(r?.4:1.5),x.z+=e.z*t}let[w,T]=[e.v.x,e.v.z];e.v.x=Y(e.v.x,x.x,S,n),e.v.y=Y(e.v.y,x.y,S,n),e.v.z=Y(e.v.z,x.z,S,n),e.p.x+=e.v.x*n,e.p.y=Math.max(1.2,e.p.y+e.v.y*n),e.p.z+=e.v.z*n;let E=this.folga(e.p);if(E<.7){let t=this.contato.normal;e.p.x+=t.x*(.7-E),e.p.y+=t.y*(.7-E),e.p.z+=t.z*(.7-E)}r&&!e.chegou&&e.plano<2&&l<5&&(e.chegou=!0,this.aves.some(t=>t!==e&&t.lugar===e.lugar&&t.chegou)||(this.olhares.push({lado:e.lugar?1:-1,tempo:1.7}),this.aves.some(t=>t!==e&&t.chegou&&this.junto[t.lugar]>0)||this.falas.push({ave:e,em:.2})));let D=Math.max(1,e.v.x*e.v.x+e.v.z*e.v.z),O=n>0?(e.v.x*(e.v.z-T)-e.v.z*(e.v.x-w))/D/n:0;e.deitar=Y(e.deitar,c0(-O*.8,-.75,.75),.2,n);let k=Math.max(u0(2,12,l),u0(1,6,e.v.y),Math.sin(this.tempo*.7+e.vaga*2.3+e.lugar)>.2?.75:0);e.esforco=Y(e.esforco,k,.25,n),e.fase+=n*(5+e.esforco*9)}},e3=55,t3={value:d4.map(e=>new ir(e.x,e.z,0,0))},n3={value:0},r3={lugares:t3,relogio:n3};function i3(e,t){n3.value+=t,e.forEach((e,t)=>{t3.value[t].z=e<0?0:e*e3,t3.value[t].w=e<0?0:Math.min(1,e*4)*Math.exp(-e*.9)})}var a3=`uniform vec4 lugares[${d4.length}];`,o3=`
${a3}
vec3 comSono(vec3 cor) {
  float sono = 0.0;
  for (int i = 0; i < ${d4.length}; i++) {
    float d = distance(vMundo.xz, lugares[i].xy);
    if (d < ${d4[0].raio.toFixed(1)}) sono = max(sono, smoothstep(-5.0, 5.0, d - lugares[i].z + 5.0));
  }
  float cinza = dot(cor, vec3(0.30, 0.55, 0.15));
  return mix(cor, cinza * vec3(0.95, 0.97, 1.06), sono * 0.62);
}`;function s3(e){Object.assign(e.uniforms,r3),e.vertexShader=e.vertexShader.replace(`void main() {`,`${a3}
uniform float relogio;
void main() {`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
  vec2 pe = instanceMatrix[3].xz;
  float solto = 0.012;
  for (int i = 0; i < ${d4.length}; i++) {
    float d = distance(pe, lugares[i].xy);
    if (d < ${d4[0].raio.toFixed(1)}) solto = 0.012 * step(d, lugares[i].z) + 0.075 * lugares[i].w * step(d, lugares[i].z);
  }
  float sopro = sin(relogio * 1.3 + pe.x * 0.05) + 0.5 * sin(relogio * 3.7 + pe.y * 0.3);
  float rajada = sin(relogio * 9.0 + pe.x * 0.4);
  float dobra = position.y * position.y * solto;
  transformed.x += dobra * (solto > 0.013 ? rajada : sopro);
  transformed.z += dobra * 0.6 * (solto > 0.013 ? sin(relogio * 7.4 + pe.y * 0.4) : sopro);
  // As folhas tremem mais que o tronco
  transformed.y += solto * 0.35 * smoothstep(0.7, 0.9, position.y) * sin(relogio * 6.0 + position.x * 40.0 + position.z * 31.0);`)}var c3=Math.hypot(wv.x,wv.z),l3=18*Math.PI/180,u3=new H(wv.x/c3*Math.cos(l3),Math.sin(l3),wv.z/c3*Math.cos(l3)),d3=class{uniformes={fotoPedras:{value:null},matrizPedras:{value:new lr}};fotografar(e,t,n){let r=new af;r.up.set(0,1,0),r.position.copy(u3),r.lookAt(0,0,0),r.position.set(0,0,0),r.updateMatrixWorld();let i=new la,a=new so,s=new xi,c=new Cs({side:1,colorWrite:!1}),l=new Cs({side:2,colorWrite:!1});for(let e of t){let t;if(e instanceof Ec){let n=new Ec(e.geometry,l,e.count);n.instanceMatrix=e.instanceMatrix,n.frustumCulled=!1,t=n}else t=new mc(e.geometry,c),e.geometry.computeBoundingSphere(),i.union(a.copy(e.geometry.boundingSphere).applyMatrix4(r.matrixWorldInverse).getBoundingBox(new la));s.add(t)}Object.assign(r,{left:i.min.x,right:i.max.x,bottom:i.min.y,top:i.max.y,near:-i.max.z,far:-i.min.z+400}),r.updateProjectionMatrix();let u=Math.min(n?2048:4096,e.capabilities.maxTextureSize),d=new tu(u,u/2,m);d.compareFunction=515,d.minFilter=d.magFilter=o;let f=new or(u,u/2,{depthTexture:d});e.setRenderTarget(f),e.clear(),e.render(s,r),e.setRenderTarget(null),this.uniformes.fotoPedras.value=d,this.uniformes.matrizPedras.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(r.projectionMatrix).multiply(r.matrixWorldInverse)}},f3=u3,p3=(e,t)=>`
uniform highp sampler2DShadow fotoPedras;
uniform mat4 matrizPedras;
const vec3 DE_ONDE = vec3(${f3.x.toFixed(4)}, ${f3.y.toFixed(4)}, ${f3.z.toFixed(4)});
float solDaPedra() {
  // As pedras distantes são mais simples que as da foto: a folga cresce com a distância, para não manchar
  float folga = ${t?`0.0`:`${e?`1.2`:`2.4`} + 5.0 * smoothstep(200.0, 700.0, distance(vMundo, cameraPosition))`};
  vec3 q = (matrizPedras * vec4(vMundo + (DE_ONDE + normalize(vFora) * 0.5) * folga, 1.0)).xyz;
  if (q.x < 0.0 || q.y < 0.0 || q.x > 1.0 || q.y > 1.0) return 1.0;
  q.z = clamp(q.z, 0.0, 0.9999);
  ${e?`vec2 p = 0.6 / vec2(textureSize(fotoPedras, 0));
  return 0.2 * (texture(fotoPedras, q) + texture(fotoPedras, vec3(q.xy + p * vec2(1.9, 0.7), q.z)) + texture(fotoPedras, vec3(q.xy + p * vec2(-0.7, 1.9), q.z))
    + texture(fotoPedras, vec3(q.xy + p * vec2(-1.9, -0.7), q.z)) + texture(fotoPedras, vec3(q.xy + p * vec2(0.7, -1.9), q.z)));`:`return step(0.5, texture(fotoPedras, q));`}
}`,m3=20,h3=256,g3=1,_3=class{sol=this.criarFoto();pedras=new d3;branco=new Cs({color:`#ffffff`,fog:!1,side:2});preparado=null;uniformes={sombraCorpo:{value:new H},sombraSol:{value:this.sol.alvo.texture},sombraMatrizSol:{value:new lr},sombraToque:{value:new ir}};criarFoto(){let e=m3/2,t=new af(-10,e,e,-10,1,60);return t.layers.set(g3),{camera:t,alvo:new or(h3,h3,{generateMipmaps:!0,minFilter:c})}}aplicar(e,t,n,r=!1){e.onBeforeCompile=e=>{Object.assign(e.uniforms,this.uniformes,this.pedras.uniformes,n.uniformes),t||(l4(e),Object.assign(e.uniforms,r3)),r&&s3(e),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vMundo;
varying vec3 vFora;`).replace(`#include <project_vertex>`,`#include <project_vertex>
  vec4 noMundo = vec4(transformed, 1.0);
  vFora = normal;
  #ifdef USE_INSTANCING
    noMundo = instanceMatrix * noMundo;
    vFora = mat3(instanceMatrix) * (normal / vec3(dot(instanceMatrix[0], instanceMatrix[0]), dot(instanceMatrix[1], instanceMatrix[1]), dot(instanceMatrix[2], instanceMatrix[2])));
  #endif
  vMundo = (modelMatrix * noMundo).xyz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vMundo;
varying vec3 vFora;
uniform vec3 sombraCorpo;
uniform sampler2D sombraSol;
uniform mat4 sombraMatrizSol;
uniform vec4 sombraToque;
float solAqui = 1.0;
${p3(n.macia,t)}
float silhueta(sampler2D foto, mat4 matriz, float h) {
  vec2 uv = (matriz * vec4(vMundo, 1.0)).xy * 0.5 + 0.5;
  if (uv.x < 0.0 || uv.y < 0.0 || uv.x > 1.0 || uv.y > 1.0) return 0.0;
  float r = (0.03 + min(h, 60.0) * 0.016) / ${m3.toFixed(1)};
  float nivel = max(0.0, log2(r * ${h3.toFixed(1)}) - 0.5);
  float soma = textureLod(foto, uv, nivel).r * 0.2;
  for (int i = 0; i < 8; i++) {
    float a = float(i) * 0.7854;
    soma += textureLod(foto, uv + vec2(cos(a), sin(a)) * r, nivel).r * 0.1;
  }
  return soma;
}
float sombraCriatura() {
  vec3 c = sombraCorpo - vMundo;
  float h = dot(c, DE_ONDE); // caminho da luz depois de passar pela criatura
  if (h <= -7.0 || dot(c, c) > ${t?`250000.0`:`40000.0`}) return 0.0;
  return min(1.0, silhueta(sombraSol, sombraMatrizSol, max(0.0, h) * 0.6) * ${t?`1.0 / (1.0 + max(0.0, h) * 0.004)`:`(1.0 - smoothstep(60.0, 190.0, h))`});
}
float contatoNaSombra(float sol) {
  vec3 t = vMundo - sombraToque.xyz;
  return 0.6 * (1.0 - sol) * sombraToque.w * exp(-dot(t, t) / 5.0);
}`).replace(`void main() {`,`${n.declaracoes}${t?``:o3}
void main() {`).replace(`#include <opaque_fragment>`,`float solDasPedras = solDaPedra();
 solAqui = solDasPedras * (1.0 - sombraCriatura());
${n.cor}
${t?``:`outgoingLight = comSono(outgoingLight);`}
outgoingLight *= 1.0 - contatoNaSombra(solDasPedras);
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>`sombra-${t?`agua`:`pedra`}-${n.macia}-${r}-${n.chave}`}atualizar(e,t,n,r){this.preparado!==r.grupo&&(this.preparado=r.grupo,r.grupo.traverse(e=>e.layers.enable(g3)));let i=this.uniformes,a=i.sombraCorpo.value.set(n.posicao.x,n.posicao.y,n.posicao.z),o=t.overrideMaterial;t.overrideMaterial=this.branco,this.sol.camera.position.copy(a).addScaledVector(u3,30),this.fotografar(e,t,this.sol,a,i.sombraMatrizSol.value);let s=n.toqueAsa;i.sombraToque.value.set(s.x,s.y,s.z,Math.max(n.pertoAsas[0],n.pertoAsas[1])**2),t.overrideMaterial=o,e.setRenderTarget(null)}fotografar(e,t,n,r,i){n.camera.lookAt(r),n.camera.updateMatrixWorld(),i.multiplyMatrices(n.camera.projectionMatrix,n.camera.matrixWorldInverse),e.setRenderTarget(n.alvo),e.render(t,n.camera)}},v3=class{alvo;cena=new xi;lente=new af(-1,1,1,-1,0,1);tamanho=new V;marcados=new WeakSet;uniformes={imagem:{value:null},passo:{value:new V},sol:{value:new H},aspecto:{value:1}};constructor(){this.alvo=new or(4,4,{samples:4,generateMipmaps:!0,minFilter:c,magFilter:o,colorSpace:pt}),this.alvo.isXRRenderTarget=!0,this.alvo.texture.internalFormat=`RGBA8`,this.uniformes.imagem.value=this.alvo.texture;let e=new yu({uniforms:this.uniformes,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 u; void main() { u = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:`
varying vec2 u;
uniform sampler2D imagem;
uniform vec2 passo;
uniform vec3 sol;
uniform float aspecto;
vec3 borrada(float nivel) {
  vec2 p = passo * exp2(nivel) * 0.75;
  return 0.25 * (textureLod(imagem, u + p, nivel).rgb + textureLod(imagem, u - p, nivel).rgb
    + textureLod(imagem, u + vec2(p.x, -p.y), nivel).rgb + textureLod(imagem, u + vec2(-p.x, p.y), nivel).rgb);
}
void main() {
  vec4 pura = texture2D(imagem, u);
  float nitido = 1.0 - pura.a;
  vec3 cor = mix(pura.rgb, borrada(0.4), 0.62 * (1.0 - nitido));
  // O que é claro transborda para o que está em volta
  vec3 luz = max(borrada(3.0) - 0.74, 0.0) * 0.5 + max(borrada(4.6) - 0.70, 0.0) * 0.6 + max(borrada(6.0) - 0.66, 0.0) * 0.5;
  cor = 1.0 - (1.0 - cor) * (1.0 - clamp(luz * (1.0 - 0.7 * nitido), 0.0, 1.0));
  // Perto do sol, um véu claro cobre até as pedras da frente
  vec2 d = (u - sol.xy) * vec2(aspecto, 1.0);
  cor = mix(cor, vec3(1.0, 0.93, 0.77), sol.z * (1.0 - 0.7 * nitido) * (0.24 * exp(-dot(d, d) * 14.0) + 0.07 * exp(-dot(d, d) * 1.8)));
  // Escuros mais fechados, claros mais abertos
  cor = mix(cor, cor * cor * (3.0 - 2.0 * cor), 0.32);
  cor += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) / 160.0;
  gl_FragColor = vec4(cor, 1.0);
}`}),t=new mc(new cu(2,2),e);t.frustumCulled=!1,this.cena.add(t)}manterNitido(e){e.traverse(e=>{let t=e.material;if(!t||Array.isArray(t)||this.marcados.has(t))return;this.marcados.add(t);let n=t.onBeforeCompile,r=t.customProgramCacheKey();t.onBeforeCompile=(e,r)=>{n.call(t,e,r),l4(e,!0),e.uniforms.marcaNitida=c4,e.fragmentShader=e.fragmentShader.replace(`void main() {`,`uniform float marcaNitida;
void main() {`).replace(`#include <dithering_fragment>`,`#include <dithering_fragment>
  gl_FragColor.a = marcaNitida;`)},t.customProgramCacheKey=()=>`nitido-${r}`,t.needsUpdate=!0})}desenhar(e,t,n,r){e.getDrawingBufferSize(this.tamanho);let[i,a]=[Math.max(2,this.tamanho.x),Math.max(2,this.tamanho.y)];(this.alvo.width!==i||this.alvo.height!==a)&&this.alvo.setSize(i,a),this.uniformes.passo.value.set(1/i,1/a),this.uniformes.aspecto.value=i/a,this.uniformes.sol.value.set(r.x*.5+.5,r.y*.5+.5,r.z),e.setRenderTarget(this.alvo),c4.value=0,e.render(t,n),c4.value=1,e.setRenderTarget(null),e.render(this.cena,this.lente)}},y3=[{pedra:`teto da caverna`,meio:.5,alto:.12,baixo:.33,solta:7},{pedra:`anfiteatro sul`,meio:.55,alto:.01,baixo:.015,solta:2.5},{pedra:`anfiteatro norte`,meio:.36,alto:.011,baixo:.016,solta:3}];function b3(e,{meio:t,alto:n,baixo:r,solta:i},a,o){let s=[],c=[],l=[],u=e=>(e.x+470)**2+(e.z+360)**2,d=u(e.ponto(t,0))<u(e.ponto(t,.5))?-1:1,f=t=>{let n=Array.from({length:121},(n,r)=>e.ponto(t,.25+d*(r/120*.42-.04))),r=n[0],i=e.ponto(t,d<0?0:.5),a=Math.hypot(i.x-r.x,i.z-r.z),[o,s]=[(i.x-r.x)/a,(i.z-r.z)/a],c=n.map(e=>(e.x-r.x)*o+(e.z-r.z)*s);return{perfil:n,topo:r,dx:o,dz:s,fora:c,beira:Math.max(1,n.findIndex((e,t)=>t>0&&n[t-1].y-e.y>(c[t]-c[t-1])*1.1))}};for(let e=0;e<=a;e++){let l=e/a,u=l*2-1,d=f(t+u*n),[p,m]=[d.perfil[d.beira].y,d.fora[d.beira]],h=r>.1?Math.max(0,(Math.abs(u)-.84)/.16)**1.5:0,[g,_]=[0,0],v=null;for(let e=0;e<=o;e++){let a;if(e<5){let t=d.perfil[Math.round(e/5*d.beira)];a=[t.x,t.y+.7,t.z]}else{let s=(e-5)/(o-5),c=p+.7-(p+1.7)*s**1.25,l=Math.min(1,Math.max(0,(p-c)/(p-52))),d=f(t+u*(n+(r-n)*l*l*(3-2*l))),g=d.perfil.reduce((e,t,n)=>n>=d.beira&&Math.abs(t.y-c)<5?Math.max(e,d.fora[n]):e,0);_=Math.max(_,g+1.2,m+i*(1-Math.exp(-(p-c)/16))*(1-u*u*+(r>.1)));let v=_-h*l*12;a=[d.topo.x+d.dx*v,c,d.topo.z+d.dz*v]}v&&(g+=Math.hypot(a[0]-v[0],a[1]-v[1],a[2]-v[2])),v=a,s.push(...a),c.push(l,0,g)}}let p=o+1,m=e=>new H().fromArray(s,(e*p+Math.round(p*.7))*3),h=m(0).distanceTo(m(a));for(let e=0;e<=a;e++)for(let n=0;n<p;n++)c[(e*p+n)*3+1]=e/a*h+t*90;for(let e=0;e<a;e++)for(let t=0;t<o;t++){let n=e*p+t;l.push(n,n+1,n+p,n+1,n+p+1,n+p)}let g=new vo;return g.setAttribute(`position`,new G(s,3)),g.setAttribute(`jeito`,new G(c,3)),g.setAttribute(`grande`,new G(new Float32Array(s.length/3).fill(h),1)),g.setIndex(l),g.computeBoundingSphere(),g}var x3=e=>y3.map((t,n)=>b3(e.paredoes.find(e=>e.nome===t.pedra),t,n?4:36,n?34:44)),S3=`
float furo() {
  vec2 q = mod(floor(gl_FragCoord.xy / 2.0), 4.0);
  vec2 r = mod(q, 2.0);
  return (4.0 * mod(r.x * 2.0 + r.y * 3.0, 4.0) + mod(floor(q.x / 2.0) * 2.0 + floor(q.y / 2.0) * 3.0, 4.0) + 0.5) / 16.0;
}`,C3=`
${d2}
vec3 comNevoa(vec3 cor, vec3 p) {
  vec3 d = p - cameraPosition;
  float n = clamp((length(d) - 90.0) / 1410.0, 0.0, 1.0);
  return mix(cor, corCeu(normalize(vec3(d.x, max(d.y, 0.0), d.z))), 1.0 - pow(1.0 - n, 1.7));
}`,w3=class{passa={value:0};constructor(e,t,n){let r=x3(t),i=this.quadros();e.add(...a2.map(e=>{let t=this.tintaQueda(e,n),a=new mc(i,this.tintaBruma(e,n));return a.frustumCulled=!1,a.renderOrder=.2,new fi().add(...r.map(e=>new mc(e,t)),a)}))}atualizar(e){let t=Math.abs(e.x-py.x)/26,n=e.y<py.altura&&Math.abs(e.z-py.z)<46;this.passa.value=n?Math.min(1,Math.max(0,(1-t)*2)):0}tintaQueda(e,t){let n=e===`A`;return new yu({uniforms:{manchas:t.manchas,tempo:t.tempo,passa:this.passa},side:2,transparent:n,depthWrite:!n,vertexShader:`
attribute vec3 jeito;
attribute float grande;
varying vec3 j, ponto;
varying float larga;
void main() {
  larga = grande;
  j = jeito;
  ponto = position;
  gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0);
}`,fragmentShader:`
varying vec3 j, ponto;
varying float larga;
uniform sampler2D manchas;
uniform float tempo, passa;
${C3}
${S3}
void main() {
  // Fios compridos que descem, em duas velocidades, e rolos de água mais largos
  float largo = texture2D(manchas, vec2(j.y * 0.021, j.z * 0.007 - tempo * 0.20)).g;
  float fino = texture2D(manchas, vec2(j.y * 0.058 + 0.3, j.z * 0.011 - tempo * 0.34)).g;
  float rolo = texture2D(manchas, vec2(j.y * 0.013, j.z * 0.016 - tempo * 0.40)).r;
  float corpo = largo * 0.4 + fino * 0.35 + rolo * 0.25;
  float cai = smoothstep(105.0, 0.0, ponto.y);
  float beira = min(j.x, 1.0 - j.x) * 2.0;
  // Cheia no alto; ao cair ela se abre em fios
  float cobre = corpo + smoothstep(0.05, 0.6, beira + (largo - 0.5) * 0.9 + (rolo - 0.5) * 0.6) * 0.44 - 0.45 - 0.10 * cai;
  // Na frente da caverna a água é um pano só, de parede a parede: os fios aparecem na cor, não em furos
  float pano = step(40.0, larga) * (1.0 - smoothstep(47.0, 52.0 + 28.0 * beira, ponto.y));
  cobre = mix(cobre, 1.0, pano);
  float olho = distance(ponto, cameraPosition);
  float some = smoothstep(8.0, 27.0, olho) * (1.0 - passa * mix(0.62, 0.95, smoothstep(0.62, 0.40, corpo))); // de perto vira um véu, para não tapar o caminho
  vec3 sombra = mix(vec3(0.60, 0.72, 0.76), vec3(0.70, 0.81, 0.83), cai);
  vec3 clara = mix(vec3(1.0, 0.95, 0.86), vec3(0.93, 0.98, 0.98), cai);
  ${n?`vec3 cor = mix(sombra, clara, smoothstep(0.36, 0.62, corpo + 0.06 * cai));
  float alfa = smoothstep(0.0, 0.24, cobre) * 0.95 * mix(1.0, smoothstep(0.0, 7.0, ponto.y), 1.0 - pano) * mix(0.14, 1.0, some);
  if (alfa < 0.01) discard;
  gl_FragColor = vec4(comNevoa(cor, ponto), alfa);`:`float tom = floor(smoothstep(0.36, 0.62, corpo + 0.06 * cai) * 3.0 + 0.5) / 3.0;
  vec3 cor = mix(sombra, clara, tom);
  if (cobre < 0.06 || furo() > mix(0.14, 1.0, some)) discard;
  gl_FragColor = vec4(comNevoa(cor, ponto), 1.0);`}
}`})}quadros(){let e=new cf;e.setAttribute(`position`,new G([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),e.setIndex([0,1,2,0,2,3]);let t=hy.flatMap((e,t)=>[[...e,t*.37],[...e,t*.37+.5]]);return e.setAttribute(`centro`,new vc(new Float32Array(t.flatMap(e=>e.slice(0,3))),3)),e.setAttribute(`sopro`,new vc(new Float32Array(t.flatMap(e=>e.slice(3))),4)),e.instanceCount=t.length,e}tintaBruma(e,t){let n=e===`A`;return new yu({uniforms:{manchas:t.manchas,tempo:t.tempo,passa:this.passa},transparent:n,depthWrite:!1,vertexShader:`
attribute vec3 centro;
attribute vec4 sopro; // tamanho, quanto sobe, força, começo
uniform float tempo;
varying vec2 u;
varying vec3 ponto;
varying float forca, giro;
void main() {
  float fase = fract(tempo * 0.09 + sopro.w);
  vec3 c = centro + vec3(6.0 * sin(sopro.w * 9.0), sopro.y * fase, 6.0 * cos(sopro.w * 7.0)) * vec3(fase, 1.0, fase);
  vec3 olhar = c - cameraPosition;
  vec3 direita = normalize(vec3(-olhar.z, 0.0, olhar.x));
  float tamanho = sopro.x * (0.55 + 0.45 * fase) * 0.5;
  ponto = c + (direita * position.x + vec3(0.0, position.y * 0.62, 0.0)) * tamanho;
  u = position.xy;
  giro = sopro.w;
  forca = sopro.z * sin(3.1416 * fase) * smoothstep(8.0, 40.0, length(olhar)); // some ao chegar perto
  gl_Position = projectionMatrix * viewMatrix * vec4(ponto, 1.0);
}`,fragmentShader:`
varying vec2 u;
varying vec3 ponto;
varying float forca, giro;
uniform sampler2D manchas;
uniform float tempo, passa;
${C3}
${S3}
void main() {
  float borda = texture2D(manchas, u * 0.16 + vec2(giro, giro * 0.7 - tempo * 0.012)).r;
  float alfa = forca * (1.0 - 0.8 * passa) * smoothstep(1.0, 0.25, length(u) + (borda - 0.5) * 1.1) * smoothstep(0.0, 5.0, ponto.y);
  vec3 cor = comNevoa(mix(vec3(0.80, 0.85, 0.86), vec3(1.0, 0.95, 0.86), 0.5 + 0.5 * u.y * borda), ponto);
  ${n?`if (alfa < 0.004) discard;
  gl_FragColor = vec4(cor, alfa);`:`if (furo() > alfa * 0.6) discard;
  gl_FragColor = vec4(cor, 1.0);`}
}`})}};function T3(e){let[t,n]=[e.x-py.x,e.z-py.z],r=Math.hypot(t,n,Math.max(0,e.y-py.altura));return{ouve:Math.max(0,1-r/330)**2/(1+(r/90)**2),molha:e.y<py.altura&&Math.abs(n)<42?Math.max(0,1-Math.abs(t)/7):0}}var E3=[[-.42,2350,170,620,0],[.4,2450,210,700,1],[-.85,2400,260,980,2],[.86,2350,250,900,0],[-1.4,2450,300,860,1],[1.38,2400,290,1050,2],[-2,2350,280,1e3,0],[1.95,2450,320,840,1],[2.55,2350,300,1080,2],[-2.65,2400,330,920,1],[3.12,2450,270,820,0],[.55,1900,760,620,3],[-.62,1800,690,520,3],[1.5,1700,780,680,3],[-1.7,1750,730,600,3],[2.8,1800,760,700,3]],e6=[[-98,188,-178,96,2],[318,168,-176,116,1],[118,160,-118,58,0],[-330,292,60,115,1],[350,300,330,110,0]];function t6(e,t){let n=0;for(let[r,i,a,o]of e6){let[s,c]=[r-e.x,a-e.z],l=o*.27,u=Math.hypot(Math.hypot(s,c)/(o*.46),(e.y-i-l*.45)/(l*.75)),d=Math.min(1,Math.max(0,(1-u)/.18));d>Math.abs(n)&&(n=s*Math.cos(t)-c*Math.sin(t)<0?-d:d)}return n}var n6=4,[r6,i6]=[256,128],[a6,o6]=[1.2,.6],s6=Math.hypot(wv.x,wv.y,wv.z);function c6(e){let t=311+e*97,n=()=>(t=t*16807%0x7fffffff)/0x7fffffff;for(let e=0;e<5;e++)n();let r=[];if(e===3){for(let e=0;e<9;e++){let e=(n()+n()-1)*.36;r.push({x:e,y:.05+(n()-.5)*.05+e*.05,z:(n()-.5)*.1,r:.09+n()*.1,chato:.13+n()*.08})}return r}let i=(n()-.5)*.3,a=e=>Math.max(0,1-((e-i)/.5)**2);for(let e=0;e<11;e++){let t=-.42+e/10*.84,i=(.055+n()*.03)*(.6+a(t)*.8);r.push({x:t,y:i*.45,z:(n()-.5)*.12,r:i,chato:1})}for(let t=0;t<17;t++){let t=i+(n()+n()-1)*.36,o=a(t)*(.2+e*.025),s=.04+n()*.05;r.push({x:t,y:.03+o*(.35+n()*.65),z:(n()-.5)*.16,r:s,chato:1})}return r}function l6(){let e=new Uint8Array(r6*i6*n6*4);for(let t=0;t<n6;t++){let n=c6(t);for(let r=0;r<i6;r++)for(let i=0;i<r6;i++){let a=((i+.5)/r6-.5)*a6,o=(r+.5)/i6*o6-.06,s=a+.006*Math.sin(o*130+t)+.004*Math.sin(a*210+o*90),c=o+.006*Math.sin(a*120+t*2),l=-1,[u,d,f]=[0,0,0];for(let e of n){let[t,n]=[(s-e.x)/e.r,(c-e.y)/(e.r*e.chato)],r=t*t+n*n;r<1.7&&(f=Math.max(f,1.15-r));let i=e.z+e.r*(r<1?Math.sqrt(1-r):1-r);r<1.7&&i>l&&([l,u,d]=[i,t,n])}let p=(t*i6*r6+r*r6+i)*4,m=Math.min(1,Math.max(0,(o+.025)/.05)),h=Math.min(1,Math.max(0,f/.55));e[p]=Math.max(0,Math.min(255,127.5+u*98)),e[p+1]=Math.max(0,Math.min(255,127.5+d*98)),e[p+3]=255*h*h*(3-2*h)*m}}let t=new _c(e,r6,i6*n6);return t.magFilter=t.minFilter=o,t.needsUpdate=!0,t}var u6=`
const vec3 SOL = vec3(${(wv.x/s6).toFixed(4)}, ${(wv.y/s6).toFixed(4)}, ${(wv.z/s6).toFixed(4)});
${d2}
vec3 corNuvem(vec3 normal, vec3 olhar, float altura, float borda, float luz) {
  float contra = smoothstep(0.45, 0.98, dot(olhar, SOL));
  vec3 ceu = corCeu(olhar);
  vec3 sombra = mix(vec3(0.62, 0.55, 0.66), ceu, 0.45 + 0.25 * contra);
  vec3 clara = mix(vec3(0.98, 0.86, 0.76), vec3(1.0, 0.93, 0.78), contra);
  vec3 cor = mix(sombra, clara, luz);
  cor += vec3(0.30, 0.24, 0.14) * borda * contra;
  // A base se perde na névoa do horizonte
  return mix(cor, ceu, mix(0.62, 0.16, smoothstep(0.0, 0.26, altura)));
}`,d6=`float veu(float d) { return mix(0.22, 1.0, smoothstep(18.0, 85.0, d)) * smoothstep(1.0, 9.0, d); }`,f6=class{grupos;tempo=0;constructor(e){let t=E3.map(e=>({p:this.lugar(e),largura:e[3],forma:e[4]})).sort((e,t)=>t.p.length()-e.p.length()),n=e6.map(([e,t,n,r,i])=>({p:new H(e,t,n),largura:r,forma:i})),r=n.flatMap(({p:e,largura:t,forma:n},r)=>[[0,0,0,1],[.2,.02,.24,.62],[-.24,.03,.12,.56],[.08,.05,-.26,.66],[-.14,0,-.2,.5]].map(([i,a,o,s],c)=>({p:new H(i,a,o).multiplyScalar(t).add(e),largura:t*s,forma:(n+r+c)%3}))),i=a2.map(e=>{let i=e===`A`?this.materialPintado():this.materialFacetado();return e===`A`?[this.pintadas(t,i),this.pintadas(r,i)]:[this.facetadas(t,i),this.facetadas(n,i)]});this.grupos=i.map(([e])=>e),e.add(...i.flat())}atualizar(e){this.tempo+=e;for(let e of this.grupos)e.rotation.y=Math.sin(this.tempo*.02)*.05}lugar([e,t,n]){let r=Math.atan2(wv.x,wv.z)+e;return new H(Math.sin(r)*t,n,Math.cos(r)*t)}pintadas(e,t){let n=new cf;n.setAttribute(`position`,new G([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),n.setIndex([0,1,2,0,2,3]),n.setAttribute(`centro`,new vc(new Float32Array(e.flatMap(e=>e.p.toArray())),3)),n.setAttribute(`jeito`,new vc(new Float32Array(e.flatMap(e=>[e.largura,e.forma])),2)),n.instanceCount=e.length;let r=new mc(n,t);return r.frustumCulled=!1,r.renderOrder=-.5,new fi().add(r)}materialPintado(){return new yu({uniforms:{pintura:{value:l6()}},transparent:!0,depthWrite:!1,side:2,vertexShader:`
attribute vec3 centro;
attribute vec2 jeito;
varying vec2 u;
varying vec3 ponto, direita;
varying float altura;
void main() {
  vec3 c = (modelMatrix * vec4(centro, 1.0)).xyz;
  vec3 olhar = c - cameraPosition;
  direita = normalize(vec3(-olhar.z, 0.0, olhar.x));
  altura = position.y * ${o6} - 0.06;
  ponto = c + direita * position.x * ${a6/2} * jeito.x + vec3(0.0, altura * jeito.x, 0.0);
  // Meio ponto de folga, para uma nuvem não puxar a vizinha
  u = vec2(position.x * 0.5 + 0.5, (jeito.y + mix(${.5/i6}, ${1-.5/i6}, position.y)) / ${n6.toFixed(1)});
  gl_Position = projectionMatrix * viewMatrix * vec4(ponto, 1.0);
}`,fragmentShader:`
varying vec2 u;
varying vec3 ponto, direita;
varying float altura;
uniform sampler2D pintura;
${u6}
${d6}
void main() {
  vec4 t = texture2D(pintura, u);
  if (t.a < 0.01) discard;
  vec2 d = (t.rg * 255.0 - 127.5) / 98.0;
  float frente = sqrt(max(0.0, 1.0 - dot(d, d)));
  vec3 olhar = normalize(ponto - cameraPosition);
  vec3 normal = normalize(normalize(direita) * d.x + vec3(0.0, d.y, 0.0) - olhar * (frente + 0.15));
  float luz = smoothstep(-0.55, 0.85, dot(normal, SOL) + 0.35 * d.y);
  float borda = (1.0 - smoothstep(0.35, 1.0, t.a)) + 0.5 * pow(1.0 - frente, 2.0);
  gl_FragColor = vec4(corNuvem(normal, olhar, altura, borda, luz), t.a * 0.94 * veu(distance(ponto, cameraPosition)));
}`})}materialFacetado(){return new yu({vertexShader:`
varying vec3 ponto;
varying float altura;
void main() {
  altura = position.y;
  vec4 p = modelMatrix * instanceMatrix * vec4(position, 1.0);
  ponto = p.xyz;
  gl_Position = projectionMatrix * viewMatrix * p;
}`,fragmentShader:`
varying vec3 ponto;
varying float altura;
${u6}
${d6}
void main() {
  // De perto a nuvem fica furadinha, como as transparências do PS1
  vec2 q = mod(floor(gl_FragCoord.xy / 2.0), 4.0);
  vec2 r = mod(q, 2.0);
  float furo = (4.0 * mod(r.x * 2.0 + r.y * 3.0, 4.0) + mod(floor(q.x / 2.0) * 2.0 + floor(q.y / 2.0) * 3.0, 4.0) + 0.5) / 16.0;
  if (furo > veu(distance(ponto, cameraPosition))) discard;
  vec3 olhar = normalize(ponto - cameraPosition);
  vec3 normal = normalize(cross(dFdx(ponto), dFdy(ponto)));
  if (dot(normal, olhar) > 0.0) normal = -normal;
  float luz = smoothstep(-0.55, 0.85, dot(normal, SOL) + 0.35 * normal.y);
  float borda = pow(1.0 + dot(normal, olhar), 3.0);
  gl_FragColor = vec4(corNuvem(normal, olhar, altura, borda, luz), 1.0);
}`})}facetadas(e,t){let n=new fi;for(let r=0;r<n6;r++){let i=c6(r).map(e=>{let t=new su(e.r*1.08,1);t.rotateY(e.x*40),t.scale(1,e.chato,.6+e.chato*.4),t.translate(e.x,e.y,e.z);let n=t.attributes.position;for(let e=0;e<n.count;e++)n.setY(e,Math.max(0,n.getY(e)));return t}),a=e.filter(e=>e.forma===r);if(!a.length)continue;let o=new Ec(b2(i),t,a.length);a.forEach((e,t)=>{let{p:n,largura:r}=e,i=new mn().setFromAxisAngle(new H(0,1,0),Math.atan2(-n.x,-n.z));o.setMatrixAt(t,new lr().compose(n,i,new H(r,r,r)))}),o.computeBoundingSphere(),n.add(o)}return n}},p6=e=>e.match(/^(pedra-mãe|arco entre)/)?`pedra-mãe`:e.match(/^((poente|borda|empilhada|pé do arco) \S+|mirante)/)?.[0]??e,m6=class{grupo=new fi;conjuntos=[];constructor(e,t,n,r){let i=e.paredoes.map(e=>[[e],r,_2[t]]),a=new Map;for(let t of e.rochas)a.set(p6(t.nome),[...a.get(p6(t.nome))??[],t]);for(let e of a.values())i.push([e,n,g2[t]]);for(let[e,t,[n,r]]of i){let i=[1,...v2.map(e=>e.detalhe)].map((i,a)=>{let o=new mc(e4(e,[n*i,r*i]),t);return o.visible=a===0,o.matrixAutoUpdate=!1,this.grupo.add(o),o});i[0].geometry.computeBoundingSphere(),this.conjuntos.push({esfera:i[0].geometry.boundingSphere,versoes:i,atual:0})}}get perto(){return this.conjuntos.map(e=>e.versoes[0])}atualizar(e){for(let t of this.conjuntos){let n=t.esfera.center.distanceTo(e)-t.esfera.radius,r=0;v2.forEach((e,i)=>{n>e.metros*(t.atual>i?.9:1)&&(r=i+1)}),r!==t.atual&&(t.versoes[t.atual].visible=!1,t.versoes[r].visible=!0,t.atual=r)}}},h6=24,g6=class{quadros=new Map;d;a;b;constructor(e,t){let n=Math.hypot(t.x,t.y,t.z),r=this.d={x:t.x/n,y:t.y/n,z:t.z/n},i=Math.hypot(r.x,r.z);this.a={x:-r.z/i,y:0,z:r.x/i},this.b={x:-this.a.z*r.y,y:this.a.z*r.x-this.a.x*r.z,z:this.a.x*r.y};for(let t of e){let[e,n]=[this.u(t.centro),this.v(t.centro)],r=t.raio;for(let i=Math.floor((e-r)/h6);i<=Math.floor((e+r)/h6);i++)for(let e=Math.floor((n-r)/h6);e<=Math.floor((n+r)/h6);e++){let n=i*65536+e,r=this.quadros.get(n);r?r.push(t):this.quadros.set(n,[t])}}}u(e){return e.x*this.a.x+e.y*this.a.y+e.z*this.a.z}v(e){return e.x*this.b.x+e.y*this.b.y+e.z*this.b.z}em(e){let{d:t}=this,n=this.quadros.get(Math.floor(this.u(e)/h6)*65536+Math.floor(this.v(e)/h6));if(!n)return!1;for(let r of n){let[n,i,a]=[r.centro.x-e.x,r.centro.y-e.y,r.centro.z-e.z],o=n*t.x+i*t.y+a*t.z;if(o<=0||n*n+i*i+a*a-o*o>=r.raio*r.raio)continue;let s=0,c=1e9;for(let e=0;e<3&&s<=c;e++){let o=r.eixos[e],l=e===0?r.meio.x:e===1?r.meio.y:r.meio.z,u=n*o.x+i*o.y+a*o.z,d=t.x*o.x+t.y*o.y+t.z*o.z||1e-9,[f,p]=[(u-l)/d,(u+l)/d];s=Math.max(s,Math.min(f,p)),c=Math.min(c,Math.max(f,p))}if(s<=c)return!0}return!1}},_6=[[0,1.25,0,.55,`#ffdca0`],[0,.95,1,.75,`#fff0cf`],[0,.52,2,.22,`#ffc9a0`],[.55,.07,3,.16,`#ffd9b8`],[.82,.13,3,.1,`#e8a58c`],[1.18,.05,3,.2,`#fff0cf`],[1.42,.2,3,.08,`#b79ac4`],[1.75,.34,2,.12,`#e8b0a0`]],v6=Math.hypot(wv.x,wv.y,wv.z),y6={x:wv.x/v6,y:wv.y/v6,z:wv.z/v6},b6=[[0,0],[.016,0],[-.016,0],[0,.016],[0,-.016]],x6=class{sol=new H;pontos;malha;uniformes={sol:{value:this.sol},aspecto:{value:1},forca:{value:0}};ponto=new H;constructor(e,t){this.pontos=b6.map(([e,n])=>{let r={x:y6.x-e*y6.z,y:y6.y+n,z:y6.z+e*y6.x};return{d:r,pedra:new g6(t,r)}});let n=[],r=[],i=[],a=[];_6.forEach(([e,t,o,s,c],l)=>{let u=parseInt(c.slice(1),16);for(let[a,c]of[[-1,-1],[1,-1],[1,1],[-1,1]])n.push(a,c,0),r.push(e,t,o,s),i.push((u>>16)/255,(u>>8&255)/255,(u&255)/255);a.push(l*4,l*4+1,l*4+2,l*4,l*4+2,l*4+3)});let o=new vo;o.setAttribute(`position`,new G(n,3)),o.setAttribute(`dados`,new G(r,4)),o.setAttribute(`cor`,new G(i,3)),o.setIndex(a);let s=new yu({uniforms:this.uniformes,transparent:!0,depthTest:!0,depthWrite:!1,blending:5,blendSrc:201,blendDst:203,blendSrcAlpha:200,blendDstAlpha:201,vertexShader:`
attribute vec4 dados;
attribute vec3 cor;
uniform vec3 sol;
uniform float aspecto;
varying vec2 p;
varying vec3 vCor;
varying float forma;
varying float noCeu;
varying vec3 rumo;
varying vec2 fundo;
void main() {
  noCeu = dados.x < 0.01 ? 1.0 : 0.0;
  p = position.xy;
  forma = dados.z;
  vCor = cor * dados.w;
  gl_Position = vec4(sol.xy * (1.0 - dados.x) + position.xy * dados.y * vec2(1.0 / aspecto, 1.0), 0.0, 1.0);
  // Para onde olha cada ponto da tela, com 1 metro para a frente
  rumo = vec3(gl_Position.x / projectionMatrix[0][0], gl_Position.y / projectionMatrix[1][1], -1.0) * mat3(viewMatrix);
  fundo = vec2(projectionMatrix[2][2], projectionMatrix[3][2]);
}`,fragmentShader:`
varying vec2 p;
varying vec3 vCor;
varying float forma;
varying float noCeu;
varying vec3 rumo;
varying vec2 fundo;
uniform float forca;
void main() {
  // Sobre a água, a luz fica logo acima dela, para não ser cortada na linha do horizonte
  float metros = rumo.y < 0.0 ? min(3150.0, cameraPosition.y / -rumo.y * 0.985) : 3150.0;
  gl_FragDepth = noCeu > 0.5 ? clamp(0.5 + 0.5 * (fundo.y / metros - fundo.x), 0.0, 1.0) : 0.0;
  float r = length(p);
  float a = atan(p.y, p.x);
  float borda = 1.0 - smoothstep(0.75, 1.0, r);
  float v;
  if (forma < 0.5) v = exp(-r * r * 6.0) * borda;
  else if (forma < 1.5) v = borda * exp(-r * 3.4) * (pow(abs(cos(a * 3.0 + 0.4)), 40.0) + 0.55 * pow(abs(cos(a * 4.0 + 1.3)), 70.0));
  else if (forma < 2.5) v = smoothstep(0.80, 0.90, r) * (1.0 - smoothstep(0.90, 1.0, r));
  else v = (1.0 - smoothstep(0.86, 1.0, r)) * (0.45 + 0.55 * r * r);
  gl_FragColor = vec4(vCor * v * forca, 1.0);
}`});this.malha=new mc(o,s),this.malha.frustumCulled=!1,this.malha.renderOrder=50,e.add(this.malha)}atualizar(e,t,n,r){let i=this.ponto.set(y6.x,y6.y,y6.z).multiplyScalar(1e3).add(e.position);e.updateMatrixWorld();let a=i.clone().applyMatrix4(e.matrixWorldInverse).z<0;i.project(e);let o=Math.max(Math.abs(i.x),Math.abs(i.y)),s=a&&o<1.35?this.visivel(e.position,t)*Math.min(1,(1.35-o)/.35):0;this.sol.x=a?i.x:9,this.sol.y=a?i.y:9,this.sol.z+=(s-this.sol.z)*(r>0?1-Math.exp(-r/.09):1),this.uniformes.aspecto.value=e.aspect,this.uniformes.forca.value=n*this.sol.z*(.8+.2*(1-Math.min(1,o))),this.malha.visible=this.uniformes.forca.value>.01}visivel(e,t){let[n,r,i]=[t.x-e.x,t.y-e.y,t.z-e.z];return this.pontos.filter(({d:t,pedra:a})=>{let o=n*t.x+r*t.y+i*t.z;return!(o>0&&n*n+r*r+i*i-o*o<1.1*1.1)&&!a.em(e)}).length/this.pontos.length}},S6=128;function C6(){let t=4711,n=()=>(t=t*16807%0x7fffffff)/0x7fffffff,r=(e,t)=>{let r=Array.from({length:e*t},n),i=e=>e*e*(3-2*e);return(n,a)=>{let[o,s]=[n/S6*e,a/S6*t],[c,l]=[Math.floor(o),Math.floor(s)],[u,d]=[i(o-c),i(s-l)],f=(n,i)=>r[n%e+i%t*e];return(f(c,l)*(1-u)+f(c+1,l)*u)*(1-d)+(f(c,l+1)*(1-u)+f(c+1,l+1)*u)*d}},[i,a,s]=[r(4,4),r(9,9),r(20,20)],[l,u]=[r(16,2),r(38,4)],[d,f]=[r(44,16),r(64,40)],p=new Uint8Array(65536);for(let e=0;e<S6;e++)for(let t=0;t<S6;t++){let n=(e*S6+t)*4;p[n]=255*(i(t,e)*.55+a(t,e)*.3+s(t,e)*.15),p[n+1]=255*(l(t,e)*.65+u(t,e)*.35),p[n+2]=255*(d(t,e)*.6+f(t,e)*.4),p[n+3]=255}let m=new _c(p,S6,S6);return m.wrapS=m.wrapT=e,m.magFilter=o,m.minFilter=c,m.generateMipmaps=!0,m.needsUpdate=!0,m}function w6(){let t=977,n=()=>(t=t*16807%0x7fffffff)/0x7fffffff,r=document.createElement(`canvas`);r.width=r.height=256;let i=r.getContext(`2d`);i.fillStyle=`rgb(140,0,0)`,i.fillRect(0,0,256,256),i.lineCap=i.lineJoin=`round`;let a=(e,t,n)=>{i.strokeStyle=t,i.lineWidth=n;for(let t of[-256,0,256])for(let n of[-256,0,256])i.beginPath(),e.forEach(([e,r],a)=>a?i.lineTo(e+t,r+n):i.moveTo(e+t,r+n)),i.stroke()};for(let e=0;e<420;e++){let[e,t,r]=[n()*256,n()*256,14+n()*44],i=Math.round(95+n()*105);a([[e,t],[e+(n()-.5)*9,t+r]],`rgba(${i},0,0,0.3)`,3+n()*11)}for(let e=0;e<15;e++){let[e,t]=[n()*256,n()*256],r=[[e,t]],i=4+Math.floor(n()*6),o=n()<.1;for(let a=0;a<i;a++)e+=o?8+n()*16:(n()-.5)*22,t+=o?(n()-.5)*14:8+n()*18,r.push([e,t]);a(r.map(([e,t])=>[e+2.2,t+1.6]),`rgba(235,0,0,0.6)`,2.4),a(r,`rgba(18,0,0,0.85)`,1.6+n()*2.2)}i.globalCompositeOperation=`lighter`;for(let e=0;e<90;e++){let[e,t]=[n()*256,n()*256];a([[e,t],[e+(n()-.5)*5,t+8+n()*26]],`rgba(0,${Math.round(70+n()*90)},0,0.7)`,5+n()*13)}let o=new eu(r);return o.wrapS=o.wrapT=e,o}var T6=[[`falesiaVinho`,6],[`falesiaVermelha`,14],[`falesiaLaranja`,4],[`falesiaCreme`,1.6],[`falesiaVermelha`,7],[`falesiaLaranja`,15],[`nevoa`,2.4],[`falesiaLaranja`,4],[`sombra`,1.3],[`falesiaCreme`,8],[`falesiaLaranja`,5],[`falesiaVermelha`,17],[`falesiaCreme`,2],[`falesiaVinho`,3],[`falesiaLaranja`,12],[`falesiaCreme`,11],[`nevoa`,4],[`falesiaLaranja`,7],[`falesiaVermelha`,5],[`falesiaCreme`,14]],E6=T6.reduce((e,[,t])=>e+t,0);function eb(){let t=document.createElement(`canvas`);t.width=4,t.height=1024;let n=t.getContext(`2d`),r=0;for(let[e,t]of T6)n.fillStyle=i2[e],n.fillRect(0,1024-(r+t)/E6*1024,4,t/E6*1024+1),r+=t;for(let e=0;e<90;e++){let t=Math.abs(Math.sin(e*91.7)*43758.5)%1;n.fillStyle=e%3?`rgba(70,25,30,${.05+t*.13})`:`rgba(255,226,180,${.05+t*.12})`,n.fillRect(0,Math.abs(Math.sin(e*47.3+1)*24634.6)%1*1024,4,2+t*9)}let i=new eu(t);return i.colorSpace=pt,i.wrapS=i.wrapT=e,i}var tb=1700;function nb(e){let t=tb/512,n=new Float32Array(262144).fill(30),r=(e,r,i,a)=>{let o=e=>[Math.max(0,Math.floor((e-i)/t+256)),Math.min(511,Math.ceil((e+i)/t+256))],[s,c]=o(e),[l,u]=o(r);for(let e=l;e<=u;e++)for(let r=s;r<=c;r++){let i=e*512+r;n[i]=Math.min(n[i],a((r+.5-256)*t,(e+.5-256)*t))}};for(let t of[...e.paredoes,...e.rochas].flatMap(Sv)){let e=t.reduce((e,t)=>e+t.x,0)/t.length,n=t.reduce((e,t)=>e+t.z,0)/t.length;r(e,n,Math.max(...t.map(t=>Math.hypot(t.x-e,t.z-n)))+30,(e,n)=>{let[r,i]=[1e9,!1];return t.forEach((a,o)=>{let s=t[(o+1)%t.length],[c,l]=[s.x-a.x,s.z-a.z],u=Math.min(1,Math.max(0,((e-a.x)*c+(n-a.z)*l)/(c*c+l*l||1)));r=Math.min(r,Math.hypot(e-a.x-c*u,n-a.z-l*u)),a.z>n!=s.z>n&&e<a.x+c*(n-a.z)/l&&(i=!i)}),i?0:r})}let i=new Uint8Array(1048576);n.forEach((e,t)=>i.fill(Math.min(255,e/30*255),t*4,t*4+4));let a=new _c(i,512,512);return a.magFilter=a.minFilter=o,a.needsUpdate=!0,a}var rb=Math.hypot(wv.x,wv.y,wv.z),ib=Math.hypot(wv.x,wv.z),ab=`vec2(${(wv.x/ib).toFixed(4)}, ${(wv.z/ib).toFixed(4)})`,ob=e=>e.toFixed(1),sb=`
uniform sampler2D manchas, camadas, margem, rocha;
uniform float tempo;
vec3 faceDaPedra() {
  vec3 n = normalize(cross(dFdx(vMundo), dFdy(vMundo)));
  return dot(n, cameraPosition - vMundo) < 0.0 ? -n : n;
}
// 1 dentro da caverna, 0 fora. Nas duas bocas a luz do dia entra um pouco.
float naCaverna() {
  return smoothstep(${ob(-my.boca-2)}, ${ob(-my.boca+18)}, -vMundo.x) * (1.0 - smoothstep(${ob(-my.saida-24)}, ${ob(-my.saida)}, -vMundo.x))
    * (1.0 - smoothstep(${ob(my.meia+6)}, ${ob(my.meia+14)}, abs(vMundo.z - ${ob(my.z)} - ${my.entorta.toFixed(3)} * (${ob(my.boca)} - vMundo.x)))) * (1.0 - smoothstep(${ob(my.altura+8)}, ${ob(my.altura+16)}, vMundo.y));
}
// Luz que a água joga nas paredes
float ondinhas(vec2 p) {
  float a = texture2D(manchas, p * 0.022 + tempo * vec2(0.008, 0.005)).r;
  float b = texture2D(manchas, p * 0.027 - tempo * vec2(0.006, 0.009)).r;
  return smoothstep(0.10, 0.0, abs(a - b));
}
// A mesma mancha vista de frente em qualquer parede, sem emenda entre um lado e outro.
vec4 naParede(vec3 n, vec2 escala) {
  float lado = smoothstep(0.35, 0.65, abs(n.x) / (abs(n.x) + abs(n.z) + 0.001));
  return mix(texture2D(manchas, vMundo.xy * escala), texture2D(manchas, vMundo.zy * escala), lado);
}
// Luz de fim de tarde, vinda do lado do sol. A sombra puxa para o roxo.
vec3 iluminar(vec3 base, float luz) {
  vec3 sombra = mix(base * 0.72, ${s2(`sombra`)} * (0.4 + 1.1 * dot(base, vec3(0.3333))), 0.42);
  return mix(sombra, base * vec3(1.16, 1.05, 0.92), luz * mix(0.18, 1.0, solAqui));
}
const vec3 LUZ = vec3(${u3.toArray().map(e=>e.toFixed(4)).join(`, `)}); // a mesma luz que faz as sombras
const vec3 SOL = vec3(${(wv.x/rb).toFixed(4)}, ${(wv.y/rb).toFixed(4)}, ${(wv.z/rb).toFixed(4)});
vec2 pintura(vec3 n, float escala) {
  float lado = smoothstep(0.35, 0.65, abs(n.x) / (abs(n.x) + abs(n.z) + 0.001));
  return mix(texture2D(rocha, vMundo.xy * escala).rg, texture2D(rocha, vMundo.zy * escala * 1.17 + vec2(0.37, 0.61)).rg, lado);
}
// Estilo A: sombra funda, lado do sol estourado e um fio de luz na borda de quem está contra o sol.
vec3 contraluz(vec3 base, vec3 n, vec3 forma, float cheia) {
  float luz = smoothstep(-0.30, 0.62, dot(n, LUZ)) * mix(0.16, 1.0, solAqui);
  vec3 sombra = mix(base * 0.40, ${s2(`sombra`)} * (0.16 + 0.75 * dot(base, vec3(0.3333))), 0.55);
  vec3 olhar = normalize(cameraPosition - vMundo);
  float contra = smoothstep(0.1, 0.95, dot(-olhar, SOL));
  sombra *= 1.0 - 0.42 * contra; // contra o sol, a pedra vira silhueta
  float fio = pow(1.0 - clamp(dot(forma, olhar), 0.0, 1.0), 3.0) * contra * smoothstep(-0.5, 0.4, dot(forma, SOL))
    * mix(0.12, 1.0, solAqui); // coberta por outra pedra, a borda também perde o sol
  return mix(sombra, base * vec3(1.55, 1.34, 1.08), luz) + ${s2(`sol`)} * fio * cheia;
}
`,cb=e=>({manchas:e.manchas,camadas:e.camadas,margem:e.margem,rocha:e.rocha,tempo:e.tempo});function lb(e,t,n){let r=e===`A`,i=`
  float onda = sin(vMundo.x * 0.043 + vMundo.y * 0.05) * 1.5 + sin(vMundo.z * 0.057 - vMundo.y * 0.08) * 1.3 + sin((vMundo.x + vMundo.z) * 0.11) * 0.5;
  float nivel = vMundo.y + onda${r?` + (naParede(n, vec2(0.035, 0.03)).b - 0.5) * 0.5`:``};
  vec3 base = texture2D(camadas, vec2(0.5, nivel / ${E6.toFixed(2)})).rgb;`,a=`
  vec3 base = ${s2(`granito`)};
  float risco = naParede(n, vec2(0.021, 0.0075)).g;
  float mancha = naParede(n, vec2(0.012, 0.008)).r;
  // De longe os riscos se acalmam, para as pedras de perto se destacarem das montanhas.
  float calma = 1.0 - 0.65 * smoothstep(350.0, 1000.0, distance(vMundo, cameraPosition));
  base = mix(base, base * vec3(0.55, 0.47, 0.56), calma * ${r?`smoothstep(0.52, 0.78, risco) * 0.9`:`smoothstep(0.60, 0.635, risco) * 0.62`});
  base = mix(base, ${s2(`falesiaCreme`)}, ${r?`smoothstep(0.5, 0.8, mancha) * 0.45`:`smoothstep(0.58, 0.60, mancha) * 0.15`});`;return{chave:`${e}-${t?`falesia`:`granito`}`,uniformes:cb(n),declaracoes:sb,macia:e===`A`,cor:`{
  vec3 face = faceDaPedra();
  vec3 n = normalize(${r?`vFora`:`mix(normalize(vFora), face, 0.6)`});
  ${t?i:a}
  ${r?`// Duas escalas da mesma pintura: a grande aparece de longe, a pequena dá velocidade de perto.
  vec2 grande = pintura(n, 0.021);
  vec2 pequena = pintura(n, 0.075);
  vec3 forma = n;
  float perto = 1.0 - smoothstep(60.0, 260.0, distance(vMundo, cameraPosition));
  float tinta = grande.r * 0.62 + mix(0.55, pequena.r, perto) * 0.38;
  ${t?`// Na falésia quem manda são as faixas: a pintura só amacia a cor, e as rachaduras quase somem.
  tinta = max(tinta, 0.40);
  base *= mix(0.80, 1.18, smoothstep(0.38, 0.78, tinta));`:`base *= mix(0.35, 1.5, smoothstep(0.12, 0.92, tinta));`}
  // As rachaduras também entortam a luz, como se fossem fundas.
  vec3 tx = dFdx(vMundo), ty = dFdy(vMundo);
  vec3 rx = cross(ty, face), ry = cross(face, tx);
  float area = dot(tx, rx);
  float relevoTinta = tinta * ${t?`0.9`:`1.6`} * perto;
  vec3 inclina = sign(area) * (dFdx(relevoTinta) * rx + dFdy(relevoTinta) * ry);
  inclina *= 0.2 / max(abs(area), 1e-9);
  n = normalize(n - inclina * min(1.0, 0.25 / max(length(inclina), 1e-4))); // com limite, para não faiscar
  float musgo = smoothstep(0.34, 0.62, grande.g + pequena.g * 0.35 * perto) * smoothstep(0.0, 14.0, vMundo.y) * ${t?`0.08`:`0.75`};
  base = mix(base, ${s2(`caatinga`)} * (0.35 + 0.75 * tinta), musgo);`:``}
  float verde = smoothstep(${r?`0.55, 0.85`:`0.68, 0.74`}, face.y${r?` + (texture2D(manchas, vMundo.xz * 0.05).r - 0.5) * 0.5`:``}) * smoothstep(9.0, 13.0, vMundo.y);
  base = mix(base, ${s2(`caatinga`)}${r?` * (0.7 + 0.6 * texture2D(manchas, vMundo.xz * 0.06).b)`:``}, verde);
  float luz = smoothstep(-0.7, 0.7, dot(n, LUZ));
  // O pé da pedra é mais escuro e molhado: ajuda a ver onde a água começa.
  base *= mix(0.78, 1.0, smoothstep(0.0, 26.0, vMundo.y)) * mix(0.62, 1.0, smoothstep(${r?`0.4, 2.6`:`1.3, 1.5`}, vMundo.y));
  outgoingLight = ${r?t?`mix(contraluz(base, n, forma, 0.3), iluminar(base, luz), 0.45)`:`contraluz(base, n, forma, 0.9)`:`iluminar(base, luz)`}; // na falésia, sombra mais clara: as faixas aparecem até contra o sol
  ${t?`float escuro = naCaverna();
  if (escuro > 0.0) outgoingLight = mix(outgoingLight, base * vec3(0.12, 0.15, 0.20) + ${s2(`aguaRasa`)} * ondinhas(vMundo.xz + vMundo.y) * ${r?`0.11`:`0.10`} * (1.0 - smoothstep(2.0, 40.0, vMundo.y)), escuro);`:``}
}`}}function ub(e,t){let n=e===`A`;return{chave:`${e}-rocha`,uniformes:cb(t),declaracoes:sb,macia:e===`A`,cor:`{
  vec3 n = normalize(${n?`vFora`:`mix(normalize(vFora), faceDaPedra(), 0.45)`});
  vec3 base = ${s2(`granito`)} * vec3(1.04, 1.0, 0.98);
  float larga = naParede(n, vec2(0.0055, 0.0016)).r;
  float escorre = naParede(n, vec2(0.0105, 0.0024)).g;
  float calma = 0.9 + 0.2 * naParede(n, vec2(0.013, 0.011)).b;
  base *= ${n?`calma`:`mix(1.0, calma, 0.5)`};
  base = mix(base, base * vec3(0.66, 0.56, 0.66), smoothstep(${n?`0.46, 0.70`:`0.49, 0.62`}, larga) * ${n?`0.8`:`0.6`});
  base = mix(base, base * vec3(0.62, 0.53, 0.63), smoothstep(${n?`0.50, 0.74`:`0.53, 0.64`}, escorre) * 0.42);
  base = mix(base, ${s2(`falesiaCreme`)}, smoothstep(${n?`0.50, 0.30`:`0.40, 0.34`}, larga) * 0.22);
  float areia = step(0.5, diffuseColor.g);
  float distante = distance(vMundo, cameraPosition);
  // Manchas escuras em pé, onde a água escorre
  float molhada = naParede(n, vec2(0.0135, 0.0019)).r;
  base = mix(base, base * vec3(0.46, 0.41, 0.50), smoothstep(${n?`0.56, 0.72`:`0.60, 0.65`}, molhada) * 0.75);
  // Grão de granito: cristais claros e escuros. De longe, some antes de faiscar.
  float graoPerto = 1.0 - smoothstep(${n?`90.0, 260.0`:`50.0, 150.0`}, distante);
  float grao = naParede(n, vec2(0.17, 0.23)).b;
  float miudo = naParede(n.zyx, vec2(0.43, 0.39)).b;
  float pele = naParede(n, vec2(0.036, 0.03)).b; // aspereza maior, que se vê de longe
  base *= 1.0 + (pele - 0.5) * ${n?`0.55`:`0.35`};
  base *= 1.0 + ((grao - 0.5) * 0.55 + (miudo - 0.5) * 0.45) * graoPerto;
  base = mix(base, base * 0.42, smoothstep(0.70, 0.78, miudo) * 0.8 * graoPerto);
  // Poucas fendas finas: a linha onde uma mancha larga muda de lado, e só em alguns lugares
  float campo = naParede(n, vec2(0.0075, 0.0011)).r;
  float metro = length(dFdx(vMundo)) + length(dFdy(vMundo));
  float ateFenda = abs(campo - 0.5) / max(length(vec2(dFdx(campo), dFdy(campo))), 1e-5) * metro * 0.7;
  float onde = smoothstep(0.52, 0.60, naParede(n, vec2(0.009, 0.007)).b) * (1.0 - smoothstep(180.0, 420.0, distante));
  float fenda = (1.0 - smoothstep(0.12, 0.42 + metro * 0.5, ateFenda)) * onde;
  base *= mix(1.0, 0.34, fenda);
  ${n?`// A aspereza também entorta a luz: é o que tira a cara de cera.
  vec3 face = faceDaPedra();
  vec3 tx = dFdx(vMundo), ty = dFdy(vMundo);
  vec3 rx = cross(ty, face), ry = cross(face, tx);
  float area = dot(tx, rx);
  // Bem de perto o relevo se acalma, para os pontos da textura não aparecerem
  float relevo = pele * 1.2 * smoothstep(12.0, 75.0, distante) - fenda * 0.8;
  vec3 inclina = sign(area) * (dFdx(relevo) * rx + dFdy(relevo) * ry) * 0.35 / max(abs(area), 1e-9);
  vec3 forma = n;
  n = normalize(n - inclina * min(1.0, 0.32 / max(length(inclina), 1e-4)));`:``}
  // Por baixo e nos encaixes entre pedras chega pouca luz
  base *= mix(0.5, 1.0, smoothstep(-0.75, 0.05, normalize(vFora).y));
  base = mix(base, ${s2(`caatinga`)} * ${n?`(0.75 + 0.5 * texture2D(manchas, vMundo.xz * 0.05).b)`:`1.0`}, smoothstep(${n?`0.3, 0.7`:`0.48, 0.52`}, diffuseColor.r));
  base = mix(base, pow(vec3(0.93, 0.80, 0.58), vec3(2.2)) * (0.86 + 0.28 * texture2D(manchas, vMundo.xz * 0.03).r), areia);
  if (areia > 0.5) {
    // Marcas do vento: ondinhas finas e tortas, que somem de longe, e o lado da sombra das dunas mais rosado
    float torta = texture2D(manchas, vMundo.xz * 0.012).r * 9.0 + texture2D(manchas, vMundo.xz * 0.045).b * 2.0;
    float onda = sin(dot(vMundo.xz, vec2(0.62, 1.15)) + torta * 2.4);
    base *= 1.0 - 0.17 * ${n?`smoothstep(-0.2, 1.0, onda)`:`step(0.35, onda)`} * (1.0 - smoothstep(60.0, 230.0, distante));
    base = mix(base, base * vec3(0.90, 0.74, 0.72), smoothstep(0.99, 0.90, n.y) * 0.7);
  }
  // Pé molhado, com a marca da água subindo e descendo
  float marca = areia > 0.5 ? 0.6 : 7.0 + 2.6 * sin(vMundo.x * 0.11 + vMundo.z * 0.07) + 1.4 * sin(vMundo.z * 0.19 - vMundo.x * 0.05);
  base *= mix(vec3(0.56, 0.52, 0.62), vec3(1.0), smoothstep(${n?`marca - 3.5, marca + 1.5`:`marca - 0.3, marca + 0.3`}, vMundo.y));
  base *= mix(0.84, 1.0, smoothstep(0.0, 40.0, vMundo.y));
  outgoingLight = ${n?`contraluz(base, n, forma, 0.9)`:`iluminar(base, smoothstep(-0.7, 0.7, dot(n, LUZ)))`};
}`}}function db(e,t){let n=e===`A`;return{chave:`${e}-mata`,uniformes:cb(t),declaracoes:sb,macia:e===`A`,cor:`{
  vec3 n = normalize(${n?`vFora`:`mix(normalize(vFora), faceDaPedra(), 0.7)`});
  vec3 base = diffuseColor.rgb${n?` * (0.65 + 0.7 * naParede(n, vec2(0.16, 0.16)).b)`:``};
  outgoingLight = ${n?`contraluz(base * 0.8, n, n, 0.5)`:`iluminar(base, smoothstep(-0.6, 0.8, dot(n, LUZ)))`};
}`}}function fb(e,t){let n=e===`A`;return{chave:`${e}`,uniformes:cb(t),declaracoes:sb,macia:e===`A`,cor:`{
  vec2 p = vMundo.xz;
  vec3 olhar = vMundo - cameraPosition;
  float longe = length(olhar);
  olhar /= longe;
  float corrente = texture2D(manchas, p * 0.0065 + vec2(tempo * 0.0011, tempo * 0.0007)).r * 0.62
                 + texture2D(manchas, p * 0.017 - vec2(tempo * 0.0017, tempo * 0.0006)).r * 0.38;
  float pedra = texture2D(margem, p / ${tb.toFixed(1)} + 0.5).r;
  float dentro = step(max(abs(p.x), abs(p.y)), ${(tb/2).toFixed(1)});
  pedra = mix(1.0, pedra, dentro);
  // Manchas claras e escuras, e raso em volta das pedras
  float claro = ${n?`smoothstep(0.508, 0.533, corrente) * 0.36 + smoothstep(0.594, 0.614, corrente) * 0.22`:`smoothstep(0.515, 0.53, corrente) * 0.34 + smoothstep(0.60, 0.612, corrente) * 0.2`};
  claro = max(claro, ${n?`(1.0 - smoothstep(0.23, 0.29, pedra + (corrente - 0.5) * 0.35)) * 0.82 + (1.0 - smoothstep(0.0, 0.2, pedra)) * 0.25`:`(1.0 - smoothstep(0.24, 0.26, pedra + (corrente - 0.5) * 0.3)) * 0.7`});
  // Na sombra as manchas quase somem: a sombra vira uma forma só, sem outras escuras cruzando com ela
  ${n?`claro = mix(mix(claro, 0.2, 0.65), claro, solAqui);`:``}
  vec3 cor = mix(${s2(`aguaFunda`)}, ${s2(`aguaRasa`)}, claro);
  ${n?`cor *= 0.80 + 0.26 * texture2D(manchas, p * 0.045).b;`:``}
  // Água funda: mais escura, com a beira irregular
  float funda = 0.0;
  ${dy.map(([e,t,n])=>`funda = max(funda, 1.0 - smoothstep(${ob(n*.45)}, ${ob(n*1.1)}, distance(p, vec2(${ob(e)}, ${ob(t)})) + (corrente - 0.5) * ${ob(n*.9)}));`).join(`
  `)}
  cor = mix(cor, cor * vec3(0.34, 0.52, 0.62), ${n?`funda`:`step(0.5, funda)`} * 0.75);
  // Mancha roxa em volta das pedras, no lugar do reflexo de verdade
  float reflexo = ${n?`1.0 - smoothstep(0.15, 0.95, pedra + (corrente - 0.5) * 0.9)`:`1.0 - smoothstep(0.66, 0.69, pedra + (corrente - 0.5) * 0.8)`};
  cor = mix(cor, ${s2(`sombra`)} * 0.55, reflexo * ${n?`0.42 * solAqui`:`0.30`} * smoothstep(0.02, 0.2, pedra));
  // De longe e rente, a água devolve a cor do céu
  float raso = pow(1.0 - abs(olhar.y), 5.0);
  vec3 ceu = pow(corCeu(normalize(vec3(olhar.x, abs(olhar.y) * 0.6 + 0.02, olhar.z))), vec3(2.2));
  vec2 frente = normalize(olhar.xz);
  float eixo = max(0.0, dot(frente, ${ab}));
  // Na direção do sol, o A guarda o reflexo inteiro: é o que faz o caminho dourado. Para os lados, a água mostra a própria cor
  cor = mix(cor, ceu, raso * ${n?`mix(0.55, 0.88, pow(eixo, 24.0))`:`0.5`});
  // Caminho do sol, em riscos deitados
  float risco = texture2D(manchas, vec2(p.x * 0.012 + tempo * 0.004, p.y * 0.05 - tempo * 0.006)).r;
  cor *= mix(vec3(0.50, 0.52, 0.66), vec3(1.0), solAqui); // sombra das pedras na água
  float brilho = (0.25 + 0.75 * solAqui) * pow(eixo, ${n?`45.0`:`90.0`}) * smoothstep(0.0, 0.5, raso + 0.25) * ${n?`smoothstep(0.42, 0.72, risco)`:`smoothstep(0.545, 0.565, risco)`};
  cor = mix(cor, ${s2(`sol`)}, brilho * 0.85);
  // Espuma na beira da pedra
  float onda = max(0.015, 0.05 + 0.022 * sin(tempo * 0.9 + p.x * 0.09 + p.y * 0.07) + (corrente - 0.5) * 0.14);
  float espuma = ${n?`(1.0 - smoothstep(onda * 0.3, onda * 1.7, pedra)) * 0.75`:`1.0 - smoothstep(onda, onda + 0.012, pedra)`};
  cor = mix(cor, ${s2(`falesiaCreme`)}, clamp(espuma, 0.0, 1.0) * 0.9);
  // Poço da cachoeira: espuma batida e anéis que se abrem
  vec2 poco = (p - vec2(${ob(py.x+2)}, ${ob(py.z)})) * vec2(1.25, 0.5);
  float ateQueda = length(poco);
  if (ateQueda < 75.0) {
    float batida = texture2D(manchas, p * 0.05 + vec2(-tempo * 0.09, tempo * 0.03)).r * 0.6 + texture2D(manchas, p * 0.11 - vec2(tempo * 0.13, 0.0)).r * 0.4;
    float branco = smoothstep(34.0, 9.0, ateQueda + (batida - 0.5) * 40.0);
    float anel = sin(ateQueda * 0.62 - tempo * 2.6 + batida * 13.0) * 0.5 + 0.5;
    branco = max(branco, ${n?`smoothstep(0.70, 1.0, anel) * smoothstep(0.42, 0.62, corrente) * 0.42`:`step(0.86, anel) * step(0.5, corrente) * 0.4`} * smoothstep(75.0, 20.0, ateQueda));
    cor = mix(cor, vec3(0.80, 0.88, 0.86), ${n?`branco`:`floor(branco * 3.0 + 0.5) / 3.0`} * 0.9);
  }
  cor = mix(cor, cor * vec3(0.20, 0.33, 0.40) + ${s2(`aguaRasa`)} * 0.10 * ondinhas(p), naCaverna());
  outgoingLight = cor;
}`}}var pb=420,mb=420,hb=class{pedreiras;aguas=[];marcas;sombra=new _3;comSombra=[];solNoCorpo;solDaqui;pontos=[];m=new lr;nevoa=new bi(`#ffffff`,60,1750);texturas;pixelado=!1;tremorFormas=!0;filme=new v3;serrilhado=null;reflexo;nuvens;cachoeira;cena;constructor(e,t){this.cena=e,m2(),e.fog=this.nevoa,e.add(h2()),e.add(new vd(`#c3d6ee`,`#8d8478`,2.3));let n=new sf(`#ffc98a`,3);n.position.copy(u3),e.add(n),this.solNoCorpo=n,this.solDaqui=new g6(t.pedras,u3),this.texturas={manchas:{value:C6()},camadas:{value:eb()},margem:{value:nb(t)},rocha:{value:w6()},tempo:{value:0}},this.reflexo=new x6(e,t.pedras),this.nuvens=new f6(e),this.cachoeira=new w3(e,t,this.texturas);let r=this.plantar(t);this.pedreiras=a2.map(e=>this.montar(e,t,r));let i=new cu(1,1);i.rotateX(-Math.PI/2),this.marcas=new Ec(i,new Cs({color:`#a9d0c4`}),pb),this.marcas.frustumCulled=!1,e.add(this.marcas);for(let e=0;e<pb;e++)this.pontos.push({x:Math.random()*mb,z:Math.random()*mb,l:1.5+Math.random()*5});p2(this.nevoa,`A`)}aquecer(e,t,n,r){this.sombra.pedras.fotografar(e,[...this.pedreiras[0].perto,...this.comSombra],r),this.filme.manterNitido(n.grupo),this.filme.desenhar(e,this.cena,t,this.reflexo.sol)}manterNitido(e){this.filme.manterNitido(e)}desenhar(e,t,n,r,i){for(let e of this.pedreiras)e.atualizar(t.position);this.reflexo.atualizar(t,n.posicao,this.pixelado?r:r*.55,i),this.pixelado?(this.serrilhado??=new u4).desenhar(e,this.cena,t,this.tremorFormas):this.filme.desenhar(e,this.cena,t,this.reflexo.sol)}plantar(e){let t=new S0(e.pedras),n=y0(),r=r4([...e.rochas,...e.paredoes],e=>t.maisPerto(e,6,n).distancia>.9),i=(e,t)=>Math.abs(Math.sin(e*91.7+t*47.3)*43758.5)%1,a=new mn,o=new H(0,1,0),s=(e,t,n,r,i,s,c)=>new lr().compose(new H(e,t,n),a.setFromAxisAngle(o,c),new H(r,i,s)),c=r.map((e,t)=>{let n=1.7+i(t,1)*2.4;return s(e.x,e.y-.3,e.z,n,1.1+i(t,2)*.9,n*(.7+i(t,3)*.5),i(t,4)*6)}),l=[],u=[],d=Math.atan2(wv.x,wv.z);return[-.62,-.4,-.23,.17,.33,.55,.9,-1,1.7,-1.8,2.5,-2.6].forEach((e,t)=>{let n=d+e,[r,a]=[Math.sin(n)*955,Math.cos(n)*955],o=55+i(t,9)*50;u.push(s(r,-1,a,o,9+i(t,8)*5,26,n));let c=8+Math.floor(i(t,7)*7);for(let e=0;e<c;e++){let c=(i(t*31+e,1)*2-1)*.85,u=(i(t*31+e,2)*2-1)*12,d=42+i(t*31+e,3)*26,[f,p]=[r+Math.cos(n)*c*o+Math.sin(n)*u,a-Math.sin(n)*c*o+Math.cos(n)*u];l.push(s(f,3+(1-c*c)*4,p,d,d,d,i(t*31+e,4)*6))}}),{moitas:c,ilhas:u,palmeiras:l}}montar(e,t,n){let r=new fi,i=(e,t=!1,n={},r=!1)=>{let i=new Cs(n);return this.sombra.aplicar(i,t,e,r),i},a=this.texturas,o=i(lb(e,!1,a)),s=i(lb(e,!0,a)),c=new m6(t,e,i(ub(e,a),!1,{vertexColors:!0}),s);r.add(c.grupo,new mc(E2(t.montes,...y2[e],!1),o));let l=(e,t,n)=>{let i=new Ec(e,n,t.length);return t.forEach((e,t)=>i.setMatrixAt(t,e)),i.computeBoundingSphere(),r.add(i),i};l(t4(e),n.moitas,i(db(e,a),!1,{color:i2.caatinga}));let u=i(db(e,a),!1,{color:i2.carnauba,side:2});u.defines={SILHUETA:``},l(new su(1,2),n.ilhas,u),l(n4(e),n.palmeiras,u);let d=i(db(e,a),!1,{color:`#5f8a45`,side:2},!0),f=l(n4(e),fy.map((e,t)=>new lr().makeRotationY(t).scale(new H(e.altura,e.altura,e.altura)).setPosition(e.x,e.y,e.z)),d);e===`A`&&this.comSombra.push(f);let p=new mc(new cu(6e3,6e3),i(fb(e,a),!0));return p.rotation.x=-Math.PI/2,this.aguas.push(p),r.add(p),this.cena.add(r),c}atualizar(e,t,n,r){let i=t.posicao;this.texturas.tempo.value+=r,this.nuvens.atualizar(r),this.cachoeira.atualizar(i),this.filme.manterNitido(n.grupo);for(let e of this.aguas)e.position.set(i.x,0,i.z);this.solNoCorpo.intensity+=((this.solDaqui.em(i)?.9:3)-this.solNoCorpo.intensity)*(1-Math.exp(-r/.15)),this.sombra.atualizar(e,this.cena,t,n);let a=Math.max(0,1-i.y/140);if(this.marcas.visible=a>0,!this.marcas.visible)return;let o=mb/2;this.pontos.forEach((e,t)=>{let n=i.x-o+((e.x-i.x+o)%mb+mb)%mb,r=i.z-o+((e.z-i.z+o)%mb+mb)%mb,s=Math.max(0,1-Math.hypot(n-i.x,r-i.z)/o),c=a*Math.min(1,s*3);this.m.makeScale(e.l*c,1,.22*c).setPosition(n,.1,r),this.marcas.setMatrixAt(t,this.m)}),this.marcas.instanceMatrix.needsUpdate=!0}},gb=4,_b=.3,vb=8,yb={dentro:.9,fora:1.17,contorno:.02,miolo:.105,meiaEspessura:.05},bb=[6,10],xb=.54,Sb=.065,Cb=1.6,wb={transparent:!0,depthWrite:!1,fog:!1,blending:5,blendSrc:204,blendDst:205,blendSrcAlpha:200,blendDstAlpha:205};function Tb(e){let t=document.createElement(`canvas`);t.width=t.height=128;let n=t.getContext(`2d`);if(n.beginPath(),n.roundRect(14,8,100,112,28),n.fillStyle=i2.couro,n.fill(),n.lineWidth=7,n.strokeStyle=i2.escuro,n.stroke(),n.strokeStyle=n.fillStyle=i2.dourado,e===`✓`)n.lineWidth=17,n.lineCap=n.lineJoin=`round`,n.beginPath(),n.moveTo(39,67),n.lineTo(57,86),n.lineTo(90,44),n.stroke();else{n.font=`800 92px system-ui, sans-serif`,n.textAlign=`center`,n.textBaseline=`alphabetic`;let t=n.measureText(e);n.fillText(e,64,64+(t.actualBoundingBoxAscent-t.actualBoundingBoxDescent)/2)}let r=new eu(t);return r.colorSpace=pt,r.anisotropy=4,new gs(new ns({map:r,...wb}))}var Eb=class{pos=[];cores=[];indices=[];tira(e,t,n,r,i,a,o,s=!1,c=!1){let l=new W(o),u=this.pos.length/3,d=(e+t)/2,f=(t-e)/2,p=f/d,m=[];if(s)for(let e=0;e<5;e++)m.push([n+p*(1-Math.cos(e/5*(Math.PI/2))),Math.sin(e/5*(Math.PI/2))]);let[h,g]=s?[n+p,r-p]:[n,r];for(let e=0;e<=i;e++)m.push([h+(g-h)*e/i,1]);if(s)for(let e=4;e>=0;e--)m.push([r-p*(1-Math.cos(e/5*(Math.PI/2))),Math.sin(e/5*(Math.PI/2))]);for(let[e,t]of m)for(let[n,r]of[[d-f*t,a],[d+f*t,a],[d+f*t,-a],[d-f*t,-a]])this.pos.push(Math.cos(e)*n,Math.sin(e)*n,r),this.cores.push(l.r,l.g,l.b);for(let e=0;e<m.length-1;e++)for(let t=0;t<4;t+=c?1:2){let[n,r]=[u+e*4+t,u+e*4+(t+1)%4];this.indices.push(n,r,n+4,r,r+4,n+4)}}pronta(){let e=new vo;return e.setAttribute(`position`,new G(this.pos,3)),e.setAttribute(`color`,new G(this.cores,3)),e.setIndex(this.indices),e}};function e8(e,t=0){let{contorno:n,meiaEspessura:r}=yb,[i,a,o]=[yb.dentro-.08*t,yb.fora+.1*t,yb.miolo+.14*t],s=Math.PI*2/vb,c=e?Array.from({length:vb},(e,t)=>[(t+.12)*s,(t+.88)*s]):[[0,Math.PI*2]],l=e?7:72,[u,d,f,p,m]=[new Eb,new Eb,new Eb,new Eb,new Eb];for(let[t,s]of c){let c=e?n:0;u.tira(i,a,t,s,l,r,i2.escuro,e,!0),u.tira(i+n,a-n,t+c,s-c,l,r,i2.couro,e);let h=i+n+(e?.028:0),g=e?.09:0;d.tira(h,h+o,t+g,s-g,l,r,`#fff`,e),f.tira(h-.01,h+o+.05,t+g*.7,s-g*.7,l,r,`#fff`,e),p.tira(.79,h+o,t,s,l,r,`#fff`);let _=e?5:60,[v,y]=[t+g*1.3,s-g*1.3],b=(y-v)/_;for(let e=0;e<_;e++)m.tira(1.087,1.105,v+b*(e+.2),v+b*(e+.8),2,r,i2.costura)}return{couro:u.pronta(),miolo:d.pronta(),longe:f.pronta(),cheio:p.pronta(),costura:m.pronta()}}var t8=class{raiz=new fi;desenhos=[];porDistancia=[];tempo=0;circulos;ouro=new W(i2.dourado);formas={inteiro:e8(!1),pedacos:e8(!0)};longe=[.25,.5,.75,1].map(e=>e8(!0,e));constructor(e,t){this.circulos=t;let n=new au(1,48);for(let e of t.lista){let t=e.rota<0,r=t?this.formas.pedacos:this.formas.inteiro,i=new fi,a=(e,t)=>{let n=new mc(e,new Cs({...wb,vertexColors:t}));return i.add(n),n},o=a(r.couro,!0),s=a(r.miolo,!1),c=a(r.costura,!0),l=new Cs({color:i2.dourado,transparent:!0,depthWrite:!1,fog:!1,side:2}),u=new mc(n,l);i.add(u),i.position.set(e.centro.x,e.centro.y,e.centro.z);let d=t?null:Tb(String(e.rota)),f=Tb(`✓`);this.raiz.add(i,f),d&&this.raiz.add(d);let p=new W(t?i2.verdeAgua:i2.dourado),m=[u,o,s,c,...d?[d]:[],f];this.desenhos.push({camadas:m,longe:0,grupo:i,couro:o,miolo:s,costura:c,disco:l,cor:p,livre:t,estouro:0,luz:0,pego:0,dourado:!1,numero:d,feito:f})}this.porDistancia=[...this.desenhos],e.add(this.raiz)}pegar(e){let t=this.desenhos[e];t.estouro=1,t.pego=t.livre?gb:_b}atualizar(e,t){let n=this.circulos;if(this.raiz.visible=n.ligados,!n.ligados)return;this.tempo+=t;let r=.5+.5*Math.sin(this.tempo*4.2),i=new H(0,0,1),a=new H,o=new H;n.lista.forEach((s,c)=>{let l=this.desenhos[c];(l.grupo.position.x!==s.centro.x||l.grupo.position.z!==s.centro.z)&&(l.grupo.position.set(s.centro.x,s.centro.y,s.centro.z),l.pego=l.luz=l.estouro=0),l.pego=s.feito&&l.livre?Math.max(l.pego,.5):Math.max(0,l.pego-t);let u=l.pego>0,d=!u&&s.rota===n.proximo,f=u||l.livre||d?1:0;l.luz+=(f-l.luz)*(1-Math.exp(-t/(f||l.livre||l.dourado?.2:.45))),l.luz<.02||d?l.dourado=!1:u&&(l.dourado=!0),l.estouro=Math.max(0,l.estouro-t/.7);let p=l.estouro;l.miolo.material.color.copy(u?this.ouro:l.cor);let m=n.raio(s),h=m*(1+(d?r*.07:0)+Math.sin(p*Math.PI)*.3);l.grupo.scale.setScalar(h),a.set(s.normal.x,s.normal.y,s.normal.z),l.grupo.quaternion.setFromUnitVectors(i,a),l.livre&&l.grupo.rotateZ(this.tempo*(u?1.2:.35)),l.grupo.visible=l.luz>.01;let g=l.longe=e.distanceTo(l.grupo.position),[_,v]=bb,y=Math.min(this.longe.length,Math.floor((g/m-v)/(v/this.longe.length))+1),b=l.livre?y>0?this.longe[y-1]:this.formas.pedacos:this.formas.inteiro;l.couro.geometry=b.couro,l.miolo.geometry=g>v*m?b.longe:b.miolo,l.couro.material.opacity=l.miolo.material.opacity=l.luz,l.costura.material.opacity=l.luz*Math.min(1,Math.max(0,(v-g/m)/(v-_))),l.costura.visible=l.costura.material.opacity>.02,l.disco.opacity=l.livre?p*.3:p*.07;let x=Math.min(m*Cb,Math.max(m*xb,g*Sb));o.set(0,1,0).addScaledVector(a,-a.y),o.lengthSq()<.01&&o.set(0,1,0),o.normalize().multiplyScalar(h*1.05).add(l.grupo.position),o.y+=(x-m*xb)/2;for(let e of[l.numero,l.feito])e&&(e.visible=(e===l.feito?l.dourado:!l.dourado)&&l.luz>.02,e.material.opacity=l.luz,e.position.copy(o),e.scale.setScalar(x))}),this.porDistancia.sort((e,t)=>t.longe-e.longe),this.porDistancia.forEach((e,t)=>e.camadas.forEach((e,n)=>e.renderOrder=1+t+n*.1))}},n8=`#f6fbff`,r8=4.5,i8=11,a8=class{correntes;malha;cena;riscos=[];medidas=[];m=new lr;p=new H;t=new H;lado=new H;cima=new H;constructor(e,t){this.correntes=t,this.cena=e,this.malha=this.montar()}trocar(){this.cena.remove(this.malha),this.malha.geometry.dispose(),this.malha.material.dispose(),this.malha.dispose(),this.malha=this.montar()}montar(){this.riscos=[],this.medidas=this.correntes.lista.map(({pontos:e})=>{let t=[0];for(let n=1;n<e.length;n++){let[r,i]=[e[n-1],e[n]];t.push(t[n-1]+Math.hypot(i.x-r.x,i.y-r.y,i.z-r.z))}return t}),this.medidas.forEach((e,t)=>{let n=e[e.length-1];for(let e=0;e<n/r8;e++)this.riscos.push({tunel:t,onde:Math.random()*n,ritmo:45+Math.random()*30,angulo:Math.random()*Math.PI*2,longe:.35+Math.random()*.65})});let e=new Cs({color:n8,transparent:!0,opacity:.5,depthWrite:!1}),t=new Ec(new iu(1,1,1),e,this.riscos.length);return t.frustumCulled=!1,this.cena.add(t),t}atualizar(e,t){this.malha.visible=this.correntes.ligadas,this.malha.visible&&(this.riscos.forEach((n,r)=>{let i=this.medidas[n.tunel],{pontos:a,raio:o}=this.correntes.lista[n.tunel],s=i[i.length-1];n.onde+=n.ritmo*t,n.onde>s&&(n.onde%=s,n.angulo=Math.random()*Math.PI*2),n.angulo+=t*.7;let c=Math.min(i.length-2,Math.floor(n.onde/s*(i.length-1)));for(;c>0&&i[c]>n.onde;)c--;for(;c<i.length-2&&i[c+1]<n.onde;)c++;let[l,u]=[a[c],a[c+1]],d=(n.onde-i[c])/(i[c+1]-i[c]);this.t.set(u.x-l.x,u.y-l.y,u.z-l.z),this.p.set(l.x,l.y,l.z).addScaledVector(this.t,d),this.t.normalize(),this.lado.set(-this.t.z,0,this.t.x).normalize(),this.cima.crossVectors(this.lado,this.t);let f=C0(o,n.onde)*n.longe;this.p.addScaledVector(this.lado,Math.cos(n.angulo)*f).addScaledVector(this.cima,Math.sin(n.angulo)*f);let p=Math.min(1,n.onde/25,(s-n.onde)/40),m=Math.min(.9,Math.max(.07,this.p.distanceTo(e)*.0021))*p;this.m.makeBasis(this.lado.multiplyScalar(m),this.cima.multiplyScalar(m),this.t.multiplyScalar(i8*p)).setPosition(this.p),this.malha.setMatrixAt(r,this.m)}),this.malha.instanceMatrix.needsUpdate=!0)}},o8=110,s8=70,c8=class{pontos=new Float32Array(330);vertices=new Float32Array(660);linhas;antes=new H;rumo=new H;constructor(e){for(let e=0;e<this.pontos.length;e++)this.pontos[e]=Math.random()*s8;let t=new vo;t.setAttribute(`position`,new to(this.vertices,3).setUsage(_t)),this.linhas=new vl(t,new ol({color:`#ffffff`,transparent:!0,opacity:0,depthWrite:!1,fog:!1})),this.linhas.frustumCulled=!1,e.add(this.linhas)}atualizar(e,t,n,r,i=0){this.linhas.visible=n>0;let a=e.posicao;r>0&&this.rumo.set(a.x,a.y,a.z).sub(this.antes).normalize(),this.antes.set(a.x,a.y,a.z);let o=Math.max(e.rapidez**.8,Math.min(.7,e.vento*2),i);this.linhas.material.opacity=(.03+o*.5)*n;let s=.4+o*7,c=this.vertices,l=s8/2,u=[t.x,t.y,t.z],d=[this.rumo.x,this.rumo.y,this.rumo.z];for(let e=0;e<o8;e++)if(e>=o8*n)c.fill(0,e*6,e*6+6);else for(let t=0;t<3;t++){let n=this.pontos[e*3+t]-u[t]+l,r=u[t]-l+(n%s8+s8)%s8;c[e*6+t]=r,c[e*6+3+t]=r+d[t]*s}this.linhas.geometry.attributes.position.needsUpdate=!0}},l8=.1,u8=.9,d8=class{abertura=8;forca=0;t=u8;soprar(){this.t=this.forca*l8}atualizar(e){this.t=Math.min(u8,this.t+e);let t=1-Math.max(0,this.t-l8)/.8;this.forca=this.t<l8?this.t/l8:t*t}},f8=`#e2593f`,p8=`#f2866a`,m8=`#2a2333`,h8=`#4a3438`;function g8(){let e=[],t=[],n=[],r=(r,...i)=>{let a=new W(r);for(let r of i)e.push(...r),t.push(Math.max(0,Math.abs(r[0])-.04)),n.push(a.r,a.g,a.b)},[i,a,o,s]=[[0,.01,-.24],[0,.01,.22],[0,.06,-.02],[0,-.05,-.02]];for(let e of[-1,1]){let t=[e*.055,.005,-.02];r(f8,i,t,o),r(f8,a,o,t),r(p8,i,s,t),r(p8,a,t,s),r(f8,[0,.025,-.4],[e*.022,.01,-.2],[0,.04,-.2]),r(h8,[0,-.01,-.52],[e*.014,.015,-.38],[0,.03,-.38]),r(f8,[0,.02,.16],[e*.085,.01,.35],[0,.015,.33]);let[n,c,l,u]=[[e*.04,.02,-.12],[e*.04,.015,.1],[e*.28,.03,-.15],[e*.27,.02,.07]],[d,f]=[[e*.41,.025,-.1],[e*.39,.02,.05]];r(f8,n,l,c),r(p8,c,l,u),r(f8,l,d,u),r(p8,u,d,f),r(m8,d,[e*.5,.02,.03],f)}let c=new vo;return c.setAttribute(`position`,new G(e,3)),c.setAttribute(`asa`,new G(t,1)),c.setAttribute(`color`,new G(n,3)),c.computeVertexNormals(),c}var _8=2.7,v8=class{grupo=new fi;malha;jeito;tamanhos;m=new lr;q=new mn;giro=new yr(0,0,0,`YXZ`);p=new H;t=new H;constructor(e,t){let n=g8();this.jeito=new vc(new Float32Array(t*2),2),n.setAttribute(`jeito`,this.jeito);let r=new xu({vertexColors:!0,side:2,emissive:f8,emissiveIntensity:.28});r.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`void main() {`,`attribute float asa;
attribute vec2 jeito;
void main() {`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
  float ang = jeito.x + jeito.y * smoothstep(0.2, 0.46, asa);
  transformed.y += sin(ang) * asa;
  transformed.x -= sign(position.x) * asa * (1.0 - cos(ang));`)},r.customProgramCacheKey=()=>`ave`,this.malha=new Ec(n,r,t),this.malha.frustumCulled=!1,this.tamanhos=Array(t).fill(0),this.grupo.add(this.malha),e.add(this.grupo)}atualizar(e,t){let n=!1;e.aves.forEach((e,r)=>{this.tamanhos[r]=e.espera>0?0:Math.min(1,this.tamanhos[r]+t*4);let i=this.tamanhos[r];n||=i>0;let a=Math.hypot(e.v.x,e.v.z);this.giro.set(Math.atan2(e.v.y,Math.max(6,a))*.8,Math.atan2(-e.v.x,-e.v.z),e.deitar*.9),this.m.compose(this.p.set(e.p.x,e.p.y,e.p.z),this.q.setFromEuler(this.giro),this.t.setScalar(_8*i)),this.malha.setMatrixAt(r,this.m);let o=.12+e.esforco*.75;this.jeito.setXY(r,.14+Math.sin(e.fase)*o,Math.sin(e.fase-1.1)*o*.6)}),this.malha.visible=n,this.malha.instanceMatrix.needsUpdate=!0,this.jeito.needsUpdate=!0}},y8=[[8,6,2,0],[10.8,8.5,2.9,.16],[9.4,2.5,1.6,.33],[13,5.5,2.4,.5]],b8=y8.length*2,x8=1,S8=2.6,C8=16,w8=5,T8=-1.2,E8=13,ex=.75,tx=class{peixes=[];olhar=0;aoRespingar=()=>{};colisao;contato=y0();rente=0;descanso=0;confere=0;batidas=0;direcao=0;curva=0;susto=!1;olhares=[];constructor(e){this.colisao=e,this.reiniciar()}reiniciar(){this.rente=this.descanso=this.confere=this.batidas=this.curva=this.olhar=0,this.olhares=[],this.susto=!1,this.peixes=[-1,1].flatMap(e=>y8.map((t,n)=>({p:{x:0,y:T8,z:0},v:{x:0,y:0,z:0},lado:e,vaga:n,estado:`fora`,t:0,abre:0,longe:[0,0]})))}get ativo(){return this.peixes.some(e=>e.estado!==`fora`)}passo(e,t,n,r=[0,0]){if(n<=0)return;this.curva=Y(this.curva,c0(d0(this.direcao,e.direcao)/n,-3,3),.08,n),this.direcao=e.direcao;let i=e.batidas!==this.batidas;this.batidas=e.batidas,this.rente=e.rasanteNaAgua>.15&&!e.voltando?this.rente+n:0,this.ativo||(this.descanso-=n,this.descanso<=0&&this.rente>x8&&(this.confere-=n)<=0&&(this.confere=.25,this.tentar(e,t,r)));let a=this.susto||i||e.voltando||e.posicao.y>E8||Math.abs(this.curva)>ex;this.susto=!1;for(let t of this.peixes)t.estado!==`fora`&&this.mover(t,e,a,n);let o=this.olhares[0];this.olhar=Y(this.olhar,o?.lado??0,.16,n),o&&(o.tempo-=n)<=0&&this.olhares.shift()}tentar(e,t,[n,r]){if(Math.abs(this.curva)>ex*.5)return;let i=e.posicao,a=e.velocidade*3.6+14,[o,s]=[Math.sin(e.direcao),Math.cos(e.direcao)];for(let e of[0,.5,1]){let[t,n]=[i.x-o*a*e,i.z-s*a*e];if(dy.some(([e,r,i])=>Math.hypot(t-e,n-r)<i))return}if(t.some(e=>{let[t,n]=[e.centro.x-i.x,e.centro.z-i.z],r=-t*o-n*s;return r>-10&&r<a+60&&Math.abs(t*s-n*o)<30+Math.max(0,r)*.7&&e.centro.y<60}))return;let c=n===r?[-1,1]:[n<r?-1:1];if(c.every(t=>this.cabe(e,t,a))){this.descanso=C8;for(let e of this.peixes)c.includes(e.lado)&&([e.estado,e.t,e.abre]=[`espera`,-y8[e.vaga][3]-(e.lado>0?.1:0),0]);for(let e of c)this.olhares.push({lado:e,tempo:c.length>1?1.1:1.8})}}cabe(e,t,n){return!this.colisao||[7,13.5].every(r=>{let[i,a]=[this.daFera(e,t*r,0,2),this.daFera(e,t*r,n,2)];return this.colisao.caminhoLivre(i,a,w8)>=1})}daFera(e,t,n,r){let[i,a]=[Math.sin(e.direcao),Math.cos(e.direcao)];return{x:e.posicao.x+a*t-i*n,y:r,z:e.posicao.z-i*t-a*n}}mover(e,t,n,r){e.t+=r;let[i,a,o]=y8[e.vaga];if(e.estado===`espera`){n?e.estado=`fora`:e.t>=0&&([e.estado,e.t,e.p]=[`plana`,0,this.lugar(t,e,i,a,o)]);return}let s={...e.p};if(e.estado===`plana`){let c=this.lugar(t,e,i,a,o);e.v={x:(c.x-s.x)/r,y:(c.y-s.y)/r,z:(c.z-s.z)/r},e.p=c,e.abre=u0(.1,.4,e.t),s.y<0&&c.y>=0&&this.aoRespingar(c,e.v,e.lado,!0);let l=this.colisao?this.colisao.maisPerto(c,8,this.contato).distancia<1.5:!1;if(this.susto||=l,e.t>S8||n||l){[e.estado,e.t]=[`mergulha`,0];let[n,r]=[Math.sin(t.direcao),Math.cos(t.direcao)],[i,a]=[c.x-t.posicao.x,c.z-t.posicao.z];e.longe=[i*r-a*n,-i*n-a*r],e.v.y=c0(e.v.y,-1,1)}return}let c=e.v.y-11*r,l=this.daFera(t,e.longe[0]+e.lado*4*e.t,e.longe[1]-5*e.t-5*e.t*e.t,s.y+c*r);e.v={x:(l.x-s.x)/r,y:c,z:(l.z-s.z)/r},e.p=l,e.abre=1-u0(.15,.5,e.t),s.y>=0&&e.p.y<0&&this.aoRespingar(e.p,e.v,e.lado,!1),e.p.y<T8&&(e.estado=`fora`)}lugar(e,t,n,r,i){let a=t.t/S8,o=1-(1-Math.min(1,t.t/.7))**2,s=T8+(i-T8)*o-i*.3*u0(.35,1,a)+Math.sin(t.t*3.1+t.vaga*2+t.lado)*.16*o;return this.daFera(e,t.lado*(n+(1-o)*1.5),r+4-a*7,s)}},nx={dorso:`#3f86c9`,risco:`#23466b`,nadadeira:`#c4ecf2`,contorno:`#1d2f52`,barriga:`#f8e8cb`,olho:`#2a2333`},rx=3,ix=144,ax=24,ox=.6,sx=.9;function cx(){let e=[],t=[],n=[],r=(r,i,...a)=>{let o=new W(r);for(let r of a)e.push(...r),t.push(i?Math.max(0,Math.abs(r[0])-.05):0),n.push(o.r,o.g,o.b)},i=(e,t)=>{let n=e.length,i=[0,1,2].map(t=>e.reduce((e,n)=>e+n[t],0)/n),a=e.map(e=>e.map((e,n)=>i[n]+(e-i[n])*t));for(let t=0;t<n;t++){let i=(t+1)%n;r(nx.contorno,!0,e[t],e[i],a[t]),r(nx.contorno,!0,a[t],e[i],a[i]),t>0&&t<n-1&&r(nx.nadadeira,!0,a[0],a[t],a[t+1])}},a=[[-.5,.004,.004],[-.4,.05,.055],[-.2,.078,.085],[.08,.068,.075],[.3,.032,.036],[.36,.02,.03]];for(let e=0;e+1<a.length;e++){let[[t,n,i],[o,s,c]]=[a[e],a[e+1]];for(let e of[-1,1]){let a=(a,l,u,d,f)=>{let[p,m,h,g]=[[e*n*l,i*u,t],[e*s*l,c*u,o],[e*n*d,i*f,t],[e*s*d,c*f,o]];r(a,!1,p,m,h),r(a,!1,h,m,g)};a(nx.dorso,0,1,.85,.5),a(nx.risco,.85,.5,1,.12),a(nx.barriga,1,.12,0,-1)}}for(let e of[-1,1])i([[e*.055,.03,-.24],[e*.36,.05,-.2],[e*.54,.06,-.04],[e*.5,.06,.03],[e*.06,.03,-.06]],.76),i([[e*.045,0,.1],[e*.21,.01,.2],[e*.19,.01,.25],[e*.04,0,.19]],.66),r(nx.olho,!1,[e*.054,.028,-.385],[e*.066,.03,-.345],[e*.06,0,-.36]);r(nx.dorso,!1,[0,.03,.33],[0,.16,.5],[0,0,.41]),r(nx.dorso,!1,[0,-.03,.33],[0,0,.41],[0,-.2,.54]);let o=new vo;return o.setAttribute(`position`,new G(e,3)),o.setAttribute(`asa`,new G(t,1)),o.setAttribute(`color`,new G(n,3)),o.computeVertexNormals(),o}var lx=class{grupo=new fi;peixes;jeito;gotas;aneis;vivas=Array.from({length:ix},()=>({p:new H,v:new H,t:9,tamanho:1}));rodas=Array.from({length:ax},()=>({x:0,z:0,t:9,tamanho:1}));proxima=0;roda=0;tempo=0;m=new lr;q=new mn;giro=new yr(0,0,0,`YXZ`);p=new H;t=new H;constructor(e){let t=cx();this.jeito=new vc(new Float32Array(b8*2),2),t.setAttribute(`jeito`,this.jeito);let n=new xu({vertexColors:!0,side:2});n.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`void main() {`,`attribute float asa;
attribute vec2 jeito;
void main() {`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
  float fecha = 1.0 - jeito.x;
  transformed.x -= sign(position.x) * asa * (fecha * 0.85 + (1.0 - cos(jeito.y)));
  transformed.z += asa * fecha * 0.8;
  transformed.y += asa * sin(jeito.y);`),e.fragmentShader=e.fragmentShader.replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
  totalEmissiveRadiance += diffuseColor.rgb * 0.34;`)},n.customProgramCacheKey=()=>`peixe`,this.peixes=new Ec(t,n,b8),this.gotas=new Ec(new su(.12,1),new Cs({color:`#e6f7ff`,fog:!1}),ix);let r=new lu(.82,1,20);r.rotateX(-Math.PI/2),this.aneis=new Ec(r,new Cs({color:`#d5ebe6`}),ax),this.grupo.add(this.peixes),e.add(this.grupo,this.gotas,this.aneis);for(let e of[this.peixes,this.gotas,this.aneis])e.frustumCulled=!1}respingar(e,t,n){let r=()=>Math.random()-.5;this.rodas[this.roda++%ax]={x:e.x,z:e.z,t:0,tamanho:n?1.5:1.9};for(let n=0;n<9;n++){let n=this.vivas[this.proxima++%ix];n.t=0,n.tamanho=.5+Math.random()*.8,n.p.set(e.x+r()*.6,.08,e.z+r()*.6);let i=.55+Math.random()*.35;n.v.set(t.x*i+r()*4,2.2+Math.random()*3,t.z*i+r()*4)}}atualizar(e,t){this.tempo+=t,this.peixes.visible=e.ativo,e.ativo&&(e.peixes.forEach((e,t)=>{let n=e.estado===`fora`||e.estado===`espera`,r=Math.max(8,Math.hypot(e.v.x,e.v.z)),i=Math.max(-.95,Math.min(.7,Math.atan2(e.v.y,r)*3.2));this.giro.set(i,Math.atan2(-e.v.x,-e.v.z),Math.sin(this.tempo*2.3+t)*.12-e.lado*.08),this.m.compose(this.p.set(e.p.x,e.p.y,e.p.z),this.q.setFromEuler(this.giro),this.t.setScalar(n?0:rx)),this.peixes.setMatrixAt(t,this.m),this.jeito.setXY(t,e.abre,.16+Math.sin(this.tempo*31+t*1.7)*.07)}),this.peixes.instanceMatrix.needsUpdate=this.jeito.needsUpdate=!0),this.gotas.visible=this.vivas.some(e=>e.t<ox),this.gotas.visible&&(this.vivas.forEach((e,n)=>{e.t+=t,e.v.y-=14*t,e.p.addScaledVector(e.v,t);let r=e.p.y<0?0:e.tamanho*Math.sqrt(Math.max(0,1-e.t/ox));this.gotas.setMatrixAt(n,this.m.makeScale(r,r*1.3,r).setPosition(e.p))}),this.gotas.instanceMatrix.needsUpdate=!0),this.aneis.visible=this.rodas.some(e=>e.t<sx),this.aneis.visible&&(this.rodas.forEach((e,n)=>{e.t+=t;let r=Math.min(1,e.t/sx),i=r<1?e.tamanho*(.3+r*.9):0;this.aneis.setMatrixAt(n,this.m.makeScale(i,1,i).setPosition(e.x,.09,e.z))}),this.aneis.instanceMatrix.needsUpdate=!0)}},ux=`jogo-voo:ventos`;function dx(e=Math.random){let t=-1;try{t=Number(localStorage.getItem(ux)??-1)}catch{}let n=_y.map((e,t)=>t).filter(e=>e!==t),r=n[Math.min(n.length-1,Math.floor(e()*n.length))];try{localStorage.setItem(ux,String(r))}catch{}return r}var fx=900,px=170,mx=4,hx=55,gx=class{pontos;g=new vo;proximo=0;tempo=0;ultimo=-99;festa=0;resto=0;p=new H;q=new mn;constructor(e){let t=(e,t)=>this.g.setAttribute(e,new to(new Float32Array(fx*t).fill(e===`vida`?-99:0),t).setUsage(_t));t(`position`,3),t(`vel`,3),t(`vida`,3),this.pontos=new wl(this.g,new yu({...wb,uniforms:{tempo:{value:0},altura:{value:720},forte:{value:new W(i2.dourado)},claro:{value:new W(i2.costura)},azul:{value:new W(`#3cc4ff`)},azulClaro:{value:new W(`#d8fbff`)}},vertexShader:`attribute vec3 vel; attribute vec3 vida; uniform float tempo; uniform float altura; varying vec2 v; varying float vAzul;
void main() {
  vAzul = step(vida.z, 0.0);
  float t = tempo - vida.x;
  float u = clamp(t / max(vida.y, 0.01), 0.0, 1.0);
  // O ar freia o grão aos poucos, e ele sobe rodopiando
  vec3 p = position + vel * (1.0 - exp(-0.9 * t)) / 0.9;
  float fase = vida.x * 7.0 + vel.x * 3.0 + vel.y * 5.0;
  p += vec3(sin(t * 2.6 + fase), 0.7 * sin(t * 1.9 + fase * 1.7) + 0.8 * t, cos(t * 2.2 + fase)) * 0.55 * min(1.0, t * 1.5);
  vec4 m = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * m;
  float vivo = t < 0.0 || t > vida.y ? 0.0 : 1.0;
  gl_PointSize = clamp(abs(vida.z) * vivo * altura * projectionMatrix[1][1] * 0.5 / max(0.5, -m.z), 0.0, 26.0) * (1.0 - 0.5 * u);
  v = vec2((1.0 - u) * min(1.0, t * 12.0 + 0.3) * (0.75 + 0.25 * sin(t * 13.0 + fase)), fract(fase));
  if (vivo < 0.5) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
}`,fragmentShader:`uniform vec3 forte; uniform vec3 claro; uniform vec3 azul; uniform vec3 azulClaro; varying vec2 v; varying float vAzul;
void main() {
  float r = length(gl_PointCoord - 0.5) * 2.0;
  float a = smoothstep(1.0, 0.35, r) * v.x;
  if (a < 0.02) discard;
  gl_FragColor = vec4(mix(mix(forte, azul, vAzul), mix(claro, azulClaro, vAzul), max(v.y * 0.8, smoothstep(0.8, 0.0, r))), a);
}`})),this.pontos.frustumCulled=!1,this.pontos.renderOrder=60,this.pontos.onBeforeRender=e=>{this.pontos.material.uniforms.altura.value=e.getRenderTarget()?.height??e.domElement.height},e.add(this.pontos)}desfazer(e,t,n,r,i=!1){this.q.setFromUnitVectors(new H(0,0,1),this.p.set(t.x,t.y,t.z));let a=Math.cos(r.inclinacao);for(let t=0;t<px;t++){let t=Math.random()*Math.PI*2,o=n*(.88+Math.random()*.28);this.p.set(Math.cos(t)*o,Math.sin(t)*o,0).applyQuaternion(this.q);let s=r.velocidade*(.45+Math.random()*.85),c=(Math.random()-.65)*5;this.nascer(e.x+this.p.x,e.y+this.p.y,e.z+this.p.z,-Math.sin(r.direcao)*a*s+this.p.x/o*c,Math.sin(r.inclinacao)*s+this.p.y/o*c+Math.random()*1.5,-Math.cos(r.direcao)*a*s+this.p.z/o*c,1.1+Math.random()*1.3,(.22+Math.random()*.3)*(i?-1:1))}this.marcar()}acompanhar(){this.festa=mx}parar(){this.festa=0,this.ultimo=-99,this.g.attributes.vida.array.fill(-99),this.marcar()}atualizar(e,t,n){if(this.tempo+=n,this.festa>0&&n>0){this.festa-=n,this.resto+=n*hx*Math.min(1,this.festa/1.2);let r=()=>Math.random()-.5,i=!1;for(;this.resto>=1;this.resto--)for(let n of[0,1]){t.pontaAsa(n,this.p);let a=e.velocidade*(.72+Math.random()*.2);this.nascer(this.p.x+r()*1.6,this.p.y+r()*.8,this.p.z+r()*1.6,-Math.sin(e.direcao)*a+r()*2,Math.sin(e.inclinacao)*a+r()*2,-Math.cos(e.direcao)*a+r()*2,.9+Math.random()*.9,.2+Math.random()*.25),i=!0}i&&this.marcar()}this.pontos.material.uniforms.tempo.value=this.tempo,this.pontos.visible=this.tempo<this.ultimo}nascer(e,t,n,r,i,a,o,s){let c=this.proximo++%fx;this.g.attributes.position.setXYZ(c,e,t,n),this.g.attributes.vel.setXYZ(c,r,i,a),this.g.attributes.vida.setXYZ(c,this.tempo,o,s),this.ultimo=Math.max(this.ultimo,this.tempo+o)}marcar(){for(let e of[`position`,`vel`,`vida`])this.g.attributes[e].needsUpdate=!0}},_x=99,vx=class{ligados=!1;maiores=!1;atracao=!1;lista;tamanhoRota;ativa=!1;proximo=0;seguidos=0;aoAcontecer=()=>{};giroAutomatico=!1;sortear=null;espera=0;manobra=0;antes=null;batidas=0;constructor(e){this.lista=e.map(e=>({...e,feito:!1})),this.tamanhoRota=e.filter(e=>e.rota>=0).length}raio(e){return this.maiores?Math.min(e.raioMaximo,e.raio*1.5):e.raio}get esperado(){return this.lista.find(e=>e.rota===this.proximo)}reiniciar(){this.ativa=!1,this.proximo=this.seguidos=0;for(let e of this.lista)e.feito=!1}novaRota(e){this.espera=0,this.ativa=!1,this.proximo=this.seguidos=0;let t=this.sortear?.(e);this.lista.filter(e=>e.rota>=0).forEach((e,n)=>Object.assign(e,t?.[n],{feito:!1}))}passo(e,t,n){let r=e.posicao,i=this.antes;if(this.antes={...r},e.batidas!==this.batidas&&(this.batidas=e.batidas,this.seguidos=0),this.manobra=e.giro>0?.35:this.manobra-n,!this.ligados||!i||e.voltando)return;this.giroAutomatico&&e.giro===0&&this.girarNoMeio(e),this.lista.forEach((n,a)=>{let o=n.normal,s=i.x-n.centro.x,c=i.y-n.centro.y,l=i.z-n.centro.z,u=r.x-n.centro.x,d=r.y-n.centro.y,f=r.z-n.centro.z,p=Math.hypot(u,d,f);n.rota<0&&n.feito&&p>J.circuloVolta&&(n.feito=!1);let m=s*o.x+c*o.y+l*o.z,h=u*o.x+d*o.y+f*o.z;if(m===h||m*h>0)return;let g=m/(m-h),_=Math.hypot(s+(u-s)*g,c+(d-c)*g,l+(f-l)*g);_<=this.raio(n)+J.circuloPerdao?this.atravessar(n,a,e,t):this.ativa&&n.rota===this.proximo&&_<J.circuloPerdeu&&m<0&&this.perder(a)}),this.espera>0&&(this.espera-=n)<=0&&this.novaRota(e);let a=this.esperado;(this.ativa||this.sortear)&&a&&Math.hypot(r.x-a.centro.x,r.y-a.centro.y,r.z-a.centro.z)>J.rotaAbandono&&this.encerrarRota(1),this.atracao&&this.puxar(e,n)}encerrarRota(e=J.rotaEspera){this.ativa=!1,this.seguidos=0,this.proximo=this.sortear?_x:0,this.sortear&&(this.espera=e);for(let e of this.lista)e.rota>=0&&(e.feito=!1)}perder(e){this.seguidos=0,this.proximo++,this.aoAcontecer({tipo:`perdeu`,indice:e,numero:this.proximo,seguidos:0,pontos:0,manobra:!1}),this.proximo>=this.tamanhoRota&&this.encerrarRota()}atravessar(e,t,n,r){if(e.feito)return;let i=this.manobra>0,a=J.circuloPontos*(i?J.circuloManobra:1);if(e.rota<0){e.feito=!0,n.impulso(J.circuloImpulso),r.somar(a),this.aoAcontecer({tipo:`solto`,indice:t,numero:0,seguidos:1,pontos:a,manobra:i});return}if(!this.ativa){if(e.rota!==0||this.espera>0)return;this.ativa=!0}if(e.rota<this.proximo)return;this.seguidos=e.rota===this.proximo?this.seguidos+1:1,this.proximo=e.rota+1,e.feito=!0,n.impulso(J.circuloImpulso),r.somar(a*this.seguidos);let o=this.proximo>=this.tamanhoRota;o&&this.seguidos>=this.tamanhoRota&&r.somar(J.rotaBonus),this.aoAcontecer({tipo:o?`completa`:`rota`,indice:t,numero:e.rota+1,seguidos:this.seguidos,pontos:a*this.seguidos,manobra:i}),o&&this.encerrarRota()}girarNoMeio(e){let t=e.posicao,n=Math.cos(e.inclinacao),r={x:-Math.sin(e.direcao)*n,y:Math.sin(e.inclinacao),z:-Math.cos(e.direcao)*n};for(let n of this.lista){if(n.feito||n.rota>=0&&n.rota!==this.proximo)continue;let i=n.normal,[a,o,s]=[n.centro.x-t.x,n.centro.y-t.y,n.centro.z-t.z],c=r.x*i.x+r.y*i.y+r.z*i.z;if(Math.abs(c)<.4)continue;let l=(a*i.x+o*i.y+s*i.z)/c;if(!(l<0||l>e.velocidade*J.giroDuracao*.5)&&!(Math.hypot(r.x*l-a,r.y*l-o,r.z*l-s)>this.raio(n)*J.circuloMeio)){e.pedirGiro(e.intensidadeCurva,!0);return}}}puxar(e,t){let n=e.posicao,r=Math.cos(e.inclinacao),i={x:-Math.sin(e.direcao)*r,y:Math.sin(e.inclinacao),z:-Math.cos(e.direcao)*r};for(let e of this.lista){if(e.feito||e.rota>=0&&e.rota!==this.proximo)continue;let r=e.centro.x-n.x,a=e.centro.y-n.y,o=e.centro.z-n.z,s=Math.hypot(r,a,o),c=r*i.x+a*i.y+o*i.z;if(s>J.atracaoAlcance||c<s*.75)continue;let l=r-i.x*c,u=a-i.y*c,d=o-i.z*c,f=Math.hypot(l,u,d);if(f<.5)continue;let p=Math.min(J.atracaoForca,f*1.5)*t;n.x+=l/f*p,n.y+=u/f*p,n.z+=d/f*p;return}}},yx={longe:[170,250],curva:[0,.35],sobe:.25,desce:.4,gosto:`reto`},bx={longe:[140,190],curva:[0,.4],sobe:.22,desce:.3,gosto:`reto`},xx={longe:[130,200],curva:[.4,.95],sobe:.42,desce:.35,gosto:`curva`},Sx={longe:[140,210],curva:[0,.7],sobe:.3,desce:.7,gosto:`mergulho`},Cx={longe:[120,210],curva:[0,.95],sobe:.42,desce:.6,gosto:`fresta`},wx={longe:[110,145],curva:[0,.3],sobe:.18,desce:.25,gosto:`reto`},Tx=[22,210],Ex=600,e5=13,t5=38,n5=24;function r5(e,t=!1){return t?wx:e<=1?yx:e<=3?bx:e<=7?xx:e===9?Cx:Sx}var i5=(e,t,n,r)=>({x:e.x-Math.sin(t)*n,y:e.y+Math.tan(r)*n,z:e.z-Math.cos(t)*n});function*a5(e,t,n,r,i,a=!1,o=Math.random){let s=y0(),c=(t,n)=>e.maisPerto(t,n,s).distancia,l=e=>e.y>=Tx[0]&&e.y<=Tx[1]&&Math.hypot(e.x,e.z)<=Ex,u=(t,n,r)=>e.caminhoLivre(t,n,r)>=1;for(let e=0;e<14;e++){let s=e<3||a?r5(i,a):bx,f=Math.max(0,e-3)*.28,p=[];for(let e=0;e<n5;e++){let a=s.longe[0]+o()*(s.longe[1]-s.longe[0]),u=(s.curva[0]+o()*(s.curva[1]+f-s.curva[0]))*(o()<.5?-1:1),d=-s.desce+o()*(s.desce+s.sobe);s.gosto===`mergulho`&&e%3&&(d=-.25-o()*(s.desce-.25)),n.y+Math.tan(d)*a<Tx[0]+5&&(d=Math.min(.42,Math.atan((Tx[0]+5+o()*15-n.y)/a))),n.y+Math.tan(d)*a>Tx[1]&&(d=Math.max(-.7,Math.atan((Tx[1]-5-o()*25-n.y)/a)));let m=i5(n,r+u,a,d);if(!l(m)||t.some(e=>Math.hypot(e.x-m.x,e.y-m.y,e.z-m.z)<70)||c(m,16)<16)continue;let h=o()*.6;s.gosto===`curva`&&(h+=Math.abs(u)*.35+(i>=6?d*3:0)),s.gosto===`mergulho`&&(h+=-d*2),s.gosto===`fresta`&&(h+=d*2.5),p.push({c:m,rumo:r+u,sobe:d,nota:h})}yield;for(let e of p){if(e.nota+=.5-c(e.c,40)/80,s.gosto!==`fresta`)continue;let t=[-1,1].filter(t=>!u(e.c,{x:e.c.x+Math.cos(e.rumo)*t*42,y:e.c.y,z:e.c.z-Math.sin(e.rumo)*t*42},.5)).length;e.nota+=[0,.5,2][t],yield}p.sort((e,t)=>t.nota-e.nota);for(let t of p){if(yield,!(i<=1&&e>10)&&!u(n,t.c,s.gosto===`fresta`?7:5)||(yield,!u(t.c,i5(t.c,t.rumo,e>10?t5/2:s.gosto===`fresta`?t5*1.6:t5,0),4))||(yield,i<10&&e<12&&!(yield*d(t.c,t.rumo))))continue;let r={x:t.c.x-n.x,y:t.c.y-n.y,z:t.c.z-n.z},a=Math.hypot(r.x,r.y,r.z);return{centro:t.c,normal:{x:r.x/a,y:r.y/a,z:r.z/a},raio:e5,raioMaximo:Math.max(e5,Math.min(20,c(t.c,30)-1,t.c.y-2)),rumo:t.rumo,gosto:s.gosto===`mergulho`&&t.sobe>-.25?`reto`:s.gosto}}}return null;function*d(e,t){for(let n of[0,.45,-.45,.85,-.85])for(let r of[0,.35]){let i=i5(e,t+n,150,r);if(!(!l(i)||c(i,16)<16)&&(yield,u(e,i,5)))return!0}return!1}}function o5(...e){let t=a5(...e);for(;;){let e=t.next();if(e.done)return e.value}}var s5=110,c5=700,l5=.7,u5=40,d5=.5,f5=2,p5=-5e3,m5=class extends vx{perdoes=1;aoSequencia=()=>{};naHora=0;erros=0;falta=0;gosto=`reto`;pedras;sorte;primeiro;numero=0;voltou=!1;anterior=null;menor=1/0;andou=0;girou=0;batidasAntes=0;desdeBatida=99;conta=null;pronto=null;previsto={x:0,y:0,z:0,direcao:0};constructor(e,t,n=Math.random){super([...e,...Array.from({length:10},(e,t)=>({centro:{x:0,y:p5,z:0},normal:{x:0,y:0,z:1},raio:13,raioMaximo:13,rota:t+1}))]),this.primeiro=e.length,this.pedras=t,this.sorte=n,this.tamanhoRota=10,this.guardar()}get restam(){return this.perdoes===0?1/0:Math.max(0,this.perdoes-this.erros)}reiniciar(){super.reiniciar(),this.guardar()}novaRota(e){this.guardar(),this.numero=1,this.surgir(e)}passo(e,t,n){let r=this.anterior,i={...e.posicao};if(this.anterior=i,this.girou=e.giro>0?.35:this.girou-n,this.desdeBatida=e.batidas===this.batidasAntes?this.desdeBatida+n:0,this.batidasAntes=e.batidas,super.passo(e,t,n),!this.ligados||!r||e.voltando)return;if(this.falta>0){(this.falta-=n)<=0&&this.surgir(e);return}let a=this.esperado;if(!a)return;let o=a.normal,[s,c,l]=[r.x-a.centro.x,r.y-a.centro.y,r.z-a.centro.z],[u,d,f]=[i.x-a.centro.x,i.y-a.centro.y,i.z-a.centro.z],[p,m]=[s*o.x+c*o.y+l*o.z,u*o.x+d*o.y+f*o.z];if(p!==m&&p*m<=0){let n=p/(p-m),r=Math.hypot(s+(u-s)*n,c+(d-c)*n,l+(f-l)*n);if(r<=this.raio(a)+J.circuloPerdao)return this.pegar(e,t);if(this.numero>1&&p<0&&r<J.circuloPerdeu&&this.desdeBatida>f5)return this.errar()}let h=Math.hypot(u,d,f);if(this.menor=Math.min(this.menor,h),this.andou+=Math.hypot(i.x-r.x,i.y-r.y,i.z-r.z),this.andou>c5)return this.voltou=this.numero>1,this.esperar(this.numero,l5);h<this.menor+s5||(this.numero>1?this.errar():this.esperar(1,1))}preparar(e,t=1.5){if(!this.ligados||this.pronto||this.numero===0)return;if(this.falta>0){if(this.falta>1)return;let t=this.prever(e,this.falta);this.conta&&!this.serve(t)&&(this.conta=null),this.conta??=this.contar(t,this.numero,this.voltou)}else if(this.numero<10){let e=this.lista[this.primeiro+this.numero-1];this.conta??=this.contar({...e.centro,direcao:Math.atan2(-e.normal.x,-e.normal.z)},this.numero+1,!1)}if(!this.conta)return;let n=performance.now()+t;do{let e=this.conta.next();if(e.done){this.conta=null,this.pronto=e.value;return}}while(performance.now()<n)}contar(e,t,n){return this.previsto=e,a5(this.pedras,this.evitar(),{x:e.x,y:e.y,z:e.z},e.direcao,t,n,this.sorte)}evitar(){return this.lista.filter(e=>e.centro.y>0&&(e.rota<0||e.rota===this.numero&&!e.feito)).map(e=>e.centro)}prever(e,t){let[n,r]=[e.posicao,e.velocidade*t],i=r*Math.cos(e.inclinacao),a={x:n.x-Math.sin(e.direcao)*i,y:Math.max(3,n.y+Math.sin(e.inclinacao)*r),z:n.z-Math.cos(e.direcao)*i},o=r>1?this.pedras.caminhoLivre(n,a,6):1;return{x:n.x+(a.x-n.x)*o,y:n.y+(a.y-n.y)*o,z:n.z+(a.z-n.z)*o,direcao:e.direcao}}serve(e){let t=this.previsto;return Math.hypot(e.x-t.x,e.y-t.y,e.z-t.z)<u5&&Math.abs(d0(t.direcao,e.direcao))<d5}surgir(e){let t={...e.posicao,direcao:e.direcao},n=this.pronto&&this.serve(t)&&this.pedras.caminhoLivre(e.posicao,this.pronto.centro,4)>=1?this.pronto:null;if(this.pronto=this.conta=null,!(n||=(this.naHora++,o5(this.pedras,this.evitar(),e.posicao,e.direcao,this.numero,this.voltou,this.sorte))))return this.esperar(this.numero,.6);let r=this.lista[this.primeiro+this.numero-1];Object.assign(r,{centro:n.centro,normal:n.normal,raio:n.raio,raioMaximo:n.raioMaximo,feito:!1}),this.gosto=n.gosto,this.proximo=this.numero,this.falta=0,this.voltou=!1,this.menor=1/0,this.andou=0}pegar(e,t){let{numero:n}=this,r=this.primeiro+n-1,i=this.girou>0,a=J.circuloPontos*n*(i?J.circuloManobra:1);this.lista[r].feito=!0,e.impulso(J.circuloImpulso),t.somar(a),n===10?(t.somar(J.rotaBonus),this.encerrar()):(this.numero++,this.surgir(e)),this.aoSequencia({tipo:n===10?`completa`:`pego`,indice:r,numero:n,pontos:a,manobra:i,restam:this.restam})}errar(){let{numero:e}=this,t=this.primeiro+e-1,n=this.restam>0;this.erros++,n?(this.voltou=!0,this.esperar(e,l5)):this.encerrar(),this.aoSequencia({tipo:n?`erro`:`fim`,indice:t,numero:e,pontos:0,manobra:!1,restam:this.restam})}esperar(e,t){this.numero=e,this.falta=t,this.proximo=0,this.pronto=this.conta=null;for(let e of this.lista)e.rota>0&&(e.feito=!0)}encerrar(){this.erros=0,this.voltou=!1,this.esperar(1,J.rotaEspera)}guardar(){this.erros=this.falta=0,this.voltou=!1,this.numero=this.proximo=0,this.pronto=this.conta=null;for(let e of this.lista)e.rota>0&&([e.feito,e.centro]=[!0,{x:0,y:p5,z:0}])}},h5=6,g5=class{malha;faixas;pos;cava;a=new H;b=new H;constructor(e,t,n=0){this.cava=n,this.faixas=e;let r=e.length*2*h5,i=new vo;this.pos=new to(new Float32Array(r*3),3).setUsage(_t);let[a,o]=[[],[]],[s,c]=[new W,new W];e.forEach(({cores:[e,t]},n)=>{for(let n=0;n<2;n++)for(let n=0;n<h5;n++)s.set(e).lerp(c.set(t),Math.min(1,n/5*1.6)),a.push(s.r,s.g,s.b);for(let e=0;e+1<h5;e++){let t=n*2*h5+e;o.push(t,t+h5,t+1,t+1,t+h5,t+h5+1)}}),i.setAttribute(`position`,this.pos),i.setAttribute(`color`,new G(a,3)),i.setAttribute(`luz`,new G(new Float32Array(r*3),3)),i.setIndex(o),this.malha=new mc(i),this.malha.userData.tinta=`pele`,this.malha.frustumCulled=!1,t.add(this.malha)}esticar(e,t){e.updateMatrix(),t.updateMatrix();let n=0;for(let{corpo:r,asa:i,onde:a}of this.faixas)for(let o=0;o<2;o++){this.a.set(...r[o]),this.b.set(...i[o]).applyMatrix4(t.matrix).applyMatrix4(e.matrix);for(let e=0;e<h5;e++,n++){let t=e/5,r=Math.sin(t*Math.PI)*this.cava*a[o]**3;this.pos.setXYZ(n,this.a.x+(this.b.x-this.a.x)*t,this.a.y+(this.b.y-this.a.y)*t,this.a.z+(this.b.z-this.a.z)*t-r)}}this.pos.needsUpdate=!0,this.malha.geometry.computeVertexNormals()}};function _5(e,t,n,r){let i=[],a=0;for(let[o,s]of r){let r=Math.max(1,Math.round((o-a)/.12));for(let c=0;c<r;c++){let[l,u]=[a+(o-a)*c/r,a+(o-a)*(c+1)/r];i.push({corpo:[e(l),e(u)],asa:[t(l),t(u)],cores:[n,s],onde:[l,u]})}a=o}return i}var v5=class{pos=[];cor=[];luz=[];indices=[];solta=0;c=new W;por(e,t,n,r){return this.c.set(t),this.pos.push(e.x,e.y,e.z),this.cor.push(this.c.r,this.c.g,this.c.b),this.luz.push(n,r,this.solta),this.pos.length/3-1}pronto(){let e=new vo;return e.setAttribute(`position`,new G(this.pos,3)),e.setAttribute(`color`,new G(this.cor,3)),e.setAttribute(`luz`,new G(this.luz,3)),e.setIndex(this.indices),e.computeVertexNormals(),e}};function y5(e,{lados:t=8,brilho:n=0,contorno:r=1,cima:i=[0,1,0]}={}){let a=new v5,o=e.map(e=>new H(...e[0])),s=new H(...i),c=new H;e.forEach(([,i,l,u,d],f)=>{let p=o[Math.min(f+1,e.length-1)].clone().sub(o[Math.max(f-1,0)]).normalize(),m=new H().crossVectors(s,p).normalize(),h=new H().crossVectors(p,m);for(let e=0;e<t;e++){let s=(e+.5)/t*Math.PI*2;if(c.copy(o[f]).addScaledVector(m,Math.cos(s)*i).addScaledVector(h,Math.sin(s)*l),a.por(c,d&&Math.sin(s)<-.2?d:u,n,r),f===0)continue;let[p,g]=[(f-1)*t,f*t],_=(e+1)%t;a.indices.push(p+e,g+e,p+_,p+_,g+e,g+_)}});for(let i of[0,e.length-1]){let s=a.por(o[i],e[i][3],n,r);for(let e=0;e<t;e++)a.indices.push(s,i*t+e,i*t+(e+1)%t)}return a.pronto()}function b5(e,t,n){let r=new uu(1,9,7);r.deleteAttribute(`uv`),r.scale(...t),r.translate(...e);let i=new W(n),a=r.attributes.position.count;return r.setAttribute(`color`,new G(Array.from({length:a},()=>[i.r,i.g,i.b]).flat(),3)),r.setAttribute(`luz`,new G(Array.from({length:a},()=>[0,1,0]).flat(),3)),r}function x5(e,t,n,r,i,{cima:a=[0,1,0],cai:o=.06,fina:s=0,brilho:c=.5,aguda:l=0,curva:u=0,vibra:d=[0,0]}={}){let f=new v5,p=new H(...e),m=new H(...t).normalize(),h=new H().crossVectors(new H(...a),m).normalize(),g=new H().crossVectors(m,h),_=[...new Set([0,.14,.45,...l?[.66,.78,.88,.95]:[.76,.9],1,...i.map(e=>e[0])])].filter(e=>e<=1).sort((e,t)=>e-t),v=e=>{let t=.5+.5*Math.min(1,e/.14),n=l?1-.92*Math.max(0,(e-.55)/.45)**l:e>.76?Math.sqrt(Math.max(.03,1-((e-.76)/.25)**2)):1;return r/2*t*n*(1-s*Math.max(0,e-.4))},y=new H;for(let e=0;e+1<_.length;e++){let t=(_[e]+_[e+1])/2,a=(i.find(e=>t<e[0])??i[i.length-1])[1],s=f.pos.length/3;for(let t of[_[e],_[e+1]]){f.solta=d[1]?d[0]+Math.max(0,(t-.35)/.65)**2*.99*d[1]:0;for(let e of[-1,0,1])y.copy(p).addScaledVector(m,t*n).addScaledVector(h,e*v(t)+u*t*t),y.addScaledVector(g,(e?0:r*.1)-t*t*o*n),f.por(y,a,t>.95?c:0,0)}let l=s;f.indices.push(l,l+3,l+1,l+1,l+3,l+4,l+1,l+4,l+2,l+2,l+4,l+5)}return f.pronto()}function S5(e,t){let n=new mc(b2(e));return n.userData.tinta=`pele`,n.frustumCulled=!1,t.add(n),n}var C5=.42;function w5(e,t,n,r){let[i,a]=[14,5],o=[],s=[],c=[];for(let r=0;r<=i;r++){let[l,u]=[e(r/i),t(r/i)];for(let e=0;e<=a;e++){let t=e/a,d=n[0]+(n[1]-n[0])*r/i,f=Math.min(1,Math.abs(d-C5)/.08)*Math.sin(t*Math.PI)*.07*Math.abs(u[2]-l[2]);if(o.push(l[0]+(u[0]-l[0])*t,l[1]+(u[1]-l[1])*t+f,l[2]+(u[2]-l[2])*t),s.push(d,t),r<i&&e<a){let t=r*(a+1)+e;c.push(t,t+1,t+a+1,t+1,t+a+2,t+a+1)}}}let l=new vo;l.setAttribute(`position`,new G(o,3)),l.setAttribute(`uv`,new G(s,2)),l.setIndex(c),l.computeVertexNormals();let u=new mc(l);return u.userData.tinta=`membrana`,u.frustumCulled=!1,r.add(u),u}var T5=`#a9683f`,E5=`#e6d6b2`,e7=`#4c6250`,t7=`#2b1f20`,n7=class{grupo=new fi;tronco=new fi;cabeca=new fi;bracos=[];toque=[0,0];tempo=0;constructor(){this.grupo.add(this.tronco),S5([b5([0,.05,.02],[.24,.19,.24],e7),...[-1,1].flatMap(e=>[y5([[[e*.12,.05,0],.13,.13,e7],[[e*.34,.03,-.22],.12,.12,e7]],{lados:6}),y5([[[e*.34,.03,-.22],.085,.085,T5],[[e*.42,-.2,.14],.06,.06,T5],[[e*.42,-.24,.32],.05,.035,T5]],{lados:6})])],this.grupo),S5([y5([[[0,0,0],.22,.17,E5],[[0,.3,0],.23,.16,E5],[[0,.52,0],.25,.14,E5],[[0,.6,0],.1,.09,T5]],{cima:[0,0,1]})],this.tronco),this.cabeca.position.set(0,.62,0),this.tronco.add(this.cabeca),S5([b5([0,.2,-.03],[.2,.23,.21],T5),b5([0,.26,.03],[.23,.22,.22],t7),...[[-.14,.44,.02],[.03,.48,.04],[.17,.42,.05],[-.05,.4,.18],[.12,.34,.2],[-.19,.3,.12]].map(([e,t,n])=>b5([e,t,n],[.1,.09,.1],t7))],this.cabeca);for(let e of[-1,1]){let t=new fi;t.position.set(e*.23,.5,0),this.tronco.add(t),S5([y5([[[0,.03,0],.09,.09,E5],[[0,-.22,0],.085,.085,E5]],{lados:6,cima:[0,0,1]}),y5([[[0,-.2,0],.055,.055,T5],[[0,-.52,0],.045,.045,T5]],{lados:6,cima:[0,0,1]}),b5([0,-.58,0],[.075,.09,.05],T5)],t),this.bracos.push(t)}}atualizar(e,t,n,r,i){this.tempo+=i,this.toque[0]=Y(this.toque[0],Math.max(0,-e),.22,i),this.toque[1]=Y(this.toque[1],Math.max(0,e),.22,i);let a=this.toque[1]-this.toque[0],o=Math.max(this.toque[0],this.toque[1]);this.tronco.rotation.set(-.85+o*.4+r*.15+Math.sin(this.tempo*2.1)*.015,0,-a*.18);let s=t*(1-o);this.cabeca.rotation.set(.45-o*.1+Math.abs(s)*.18,-n*.3-a*.75-s*1.15,0),this.bracos.forEach((e,t)=>{let n=t?1:-1,r=this.toque[t],i=Math.sin(this.tempo*5)*.16*r;e.rotation.set(1.25-r*.95,0,n*(.45+r*1.45+i))})}},[r7,i7]=[128,48];function a7(e){let t=new Uint8Array(r7*i7*4),n=Object.fromEntries(Object.entries({fundo:`#4b2320`,vinho:`#6f2e25`,laranja:`#cf6430`,creme:`#c99a72`,agua:`#5f9a94`,osso:`#33201d`}).map(([e,t])=>{let n=parseInt(t.slice(1),16);return[e,[n>>16,n>>8&255,n&255]]})),i=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)};for(let e=0;e<i7;e++)for(let r=0;r<r7;r++){let[a,o]=[(r+.5)/r7,(e+.5)/i7],s=n.fundo,c=(e,t)=>s=s.map((n,r)=>n+(e[r]-n)*t);c(n.vinho,i(.1,.5,o)*.9);let l=.56+.07*Math.sin(a*17)+.03*Math.sin(a*41);c(n.creme,(1-i(.1,.15,Math.abs(o-l-.1)))*i(.08,.16,a)*(1-i(.6,.7,a))*.85);let u=Math.sin(a*46+1.3)*Math.sin(o*15+a*9);c(n.laranja,i(.25,.5,u)*i(.28,.4,o)*(1-i(.86,.95,o))),c(n.agua,(1-i(.022,.045,Math.abs(o-.4-.055*Math.sin(a*31))))*i(.1,.14,a)*(1-i(.6,.64,a))),[[.7,.47,.06],[.81,.45,.05],[.9,.44,.036]].forEach(([e,t,r])=>{let s=Math.hypot(a-e,(o-t)*.32)/r;c(n.creme,1-i(.88,1,s)),c(n.agua,1-i(.62,.74,s)),c(n.laranja,1-i(.32,.44,s))}),c(n.fundo,i(.9,.97,o));for(let e of[.42,.63,.77])c(n.osso,(1-i(.004,.011,Math.abs(a-e-o*.03)))*.8);let d=(e*r7+r)*4;for(let e=0;e<3;e++)t[d+e]=s[e];t[d+3]=255}let a=new _c(t,r7,i7);return a.colorSpace=pt,a.magFilter=e?r:o,a.minFilter=c,a.generateMipmaps=!0,a.anisotropy=4,a.needsUpdate=!0,a}var o7={tempo:{value:0},forca:{value:0},batida:{value:new V}},s7=`
uniform float vibraTempo, vibraForca;
uniform vec2 vibraBatida;
float flexao(float longe) {
  float cede = sin(vibraBatida.x - longe * 0.45) * vibraBatida.y * (0.16 + 0.05 * longe);
  return cede + sin(vibraTempo * 2.6 - longe * 1.5) * (0.035 + vibraForca * 0.5);
}`,c7={pele:function(e){let t=new xu({vertexColors:!0,flatShading:e===`B`,side:2});return t.onBeforeCompile=e=>{e.uniforms.vibraTempo=o7.tempo,e.uniforms.vibraForca=o7.forca,e.uniforms.vibraBatida=o7.batida,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec3 luz;
varying vec2 vLuz;`+s7).replace(`#include <begin_vertex>`,`#include <begin_vertex>
  vLuz = luz.xy;
  float qual = floor(luz.z); // cada pena treme no seu tempo
  transformed += objectNormal * fract(luz.z) * vibraForca * (sin(vibraTempo * 19.0 + qual * 1.9) + 0.6 * sin(vibraTempo * 31.0 + qual * 4.1));
  // Só nas penas das asas: a pena inteira se curva com o ar
  if (qual > 0.5 && qual < 55.0) transformed.y += fract(luz.z) * flexao(abs(position.x) + (qual < 30.5 ? 2.25 : 0.0));`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec2 vLuz;`).replace(`#include <opaque_fragment>`,`// Fio de luz: acende as bordas marcadas e o contorno do corpo virado para o sol
  float contorno = pow(1.0 - abs(dot(normalize(normal), normalize(vViewPosition))), 3.0) * (0.35 + 0.65 * max(0.0, dot(normal, directionalLights[0].direction)));
  outgoingLight += vec3(1.0, 0.62, 0.30) * (vLuz.x * 0.6 + vLuz.y * contorno * 0.55);
#include <opaque_fragment>`)},t.customProgramCacheKey=()=>`pele`,t},membrana:function(e){let t=new xu({map:a7(e===`B`),flatShading:e===`B`,side:2});return t.onBeforeCompile=e=>{e.uniforms.vibraTempo=o7.tempo,e.uniforms.vibraForca=o7.forca,e.uniforms.vibraBatida=o7.batida,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>`+s7).replace(`#include <begin_vertex>`,`#include <begin_vertex>
  transformed.y += uv.y * uv.y * (0.45 * smoothstep(0.02, 0.35, uv.x) + 0.55 * smoothstep(0.45, 0.95, uv.x)) * vibraForca * sin(vibraTempo * 17.0 - uv.x * 34.0);
  transformed.y += uv.y * uv.y * smoothstep(0.02, 0.35, uv.x) * 0.6 * flexao(uv.x * 4.5);`)},t.customProgramCacheKey=()=>`membrana`,t}},l7=new Map;function u7(e,t){e.traverse(e=>{e.userData.tinta&&(e.material=function(e,t){let n=e+t;return l7.has(n)||l7.set(n,c7[e](t)),l7.get(n)}(e.userData.tinta,t))})}var d7=class{grupo=new fi;olhar=0;corpo=new fi;pescoco=new fi;cauda=[];asas=[];menino=new n7;tempo=0;abrir=0;recolher=0;flecha=0;leme=.2;antes={rolar:0,inclinacao:0};puxar=0;pernas=[];batida=0;inclinada;aux=new H;constructor(e){this.grupo.rotation.order=`YXZ`,this.grupo.add(this.corpo),this.corpo.add(this.pescoco,this.menino.grupo),this.inclinada=e.inclinada;let{ombro:[t,n,r],junta:i,recuo:a,inclinada:o}=e;for(let e of[-1,1]){let s=new fi;s.position.set(t*e,n,r);let c=new fi;c.rotation.x=o;let l=new fi;l.position.set(i[0]*e,0,i[1]);let u=new di;u.position.set((J.envergadura/2-t-i[0])*e,0,a),this.corpo.add(s.add(c.add(l.add(u)))),this.asas.push({ombro:s,braco:c,mao:l,ponta:u,lado:e,costura:null,axila:null,fecha:0,verga:0,ritmo:0})}}novaPerna(e,t,n=0){let[r,i,a]=[new fi,new fi,new di];r.position.set(...e);let o=n?new fi:null;return o&&(o.position.z=t,r.add(o)),i.position.z=n||t,this.corpo.add(r),(o??r).add(i.add(a)),this.pernas.push({coxa:r,joelho:o,pe:i,sola:a,descer:0,estica:1-this.pernas.length%2}),{coxa:r,joelho:o??r,pe:i}}moverPernas(e,t){let n=e.giro>0?0:u0(5.2,2.5,e.posicao.y),r=e.inclinacao+this.corpo.rotation.x,i=Math.max(.5,Math.cos(e.deitar)),a=Math.abs(e.deitar)>.15?e.deitar>0?0:1:Math.floor(this.tempo/4.5)%2;this.grupo.updateMatrixWorld(!0),this.pernas.forEach((o,s)=>{let{coxa:c,joelho:l,pe:u}=o;o.estica=Y(o.estica,+(s===a),.3,t),o.descer=Y(o.descer,n,.26-o.estica*.1,t);let[d,f]=[o.descer,1-o.estica],p=Math.sin(this.tempo*2.1+s*2.4),m=Math.max(0,c.getWorldPosition(this.aux).y+.04+p*.04)/i;if(l){let[e,t]=[l.position.z,u.position.z],[n,i]=[.5,.25];for(let r=0;r<9;r++,i/=2)n+=e*Math.sin(.35+n*.9)+t*Math.sin(.8+n*.7)<m?i:-i;let a=Math.asin(Math.min(.8,Math.max(.08,(m-.5-e*.3)/t))),s=(e,t)=>e+(t-r-e)*d,[h,g,_]=[s(.06+this.abrir*.95,(.35+n*.9)*o.estica+(.3+p*.05)*f),s(3.12-this.abrir*.85,(.8+n*.7)*o.estica+(Math.PI-a+p*.06)*f),s(3.3-this.abrir*.7,2.6*o.estica+2.25*f)];c.rotation.x=h,l.rotation.x=g-h,u.rotation.x=_-g;return}let h=Math.asin(Math.min(.96-f*.36,m*(1-f*.45)/u.position.z))-r,g=.12+Math.sin(this.tempo*1.6+s*1.4)*.05+this.abrir*.7-this.recolher*.12;c.rotation.x=g+(h-g)*d,c.rotation.y=-e.intensidadeCurva*.2*(1-d),u.rotation.x=-c.rotation.x*.7*d})}usarEstilo(e){u7(this.grupo,e)}atualizar(e,t,n){this.tempo+=t;let{x:r,y:i,z:a}=e.posicao;this.grupo.position.set(r,i,a);let o=u0(0,1,e.giro)*Math.PI*2;this.grupo.rotation.set(e.inclinacao,e.direcao,e.deitar-o*e.ladoGiro),this.corpo.rotation.z=Math.sin(this.tempo*26)*.35*e.sacudida,this.batida=Y(this.batida,+!!e.batendo,.18,t),this.recolher=Y(this.recolher,u0(-.3,-.9,e.inclinacao),.16,t),this.flecha=Y(this.flecha,u0(-.75,-1.1,e.inclinacao),.2,t),this.abrir=Y(this.abrir,e.freio,.15,t);let s=.14+Math.sin(this.tempo*1.3)*.03+this.abrir*.35;this.vento(e,t);let c=Math.cos(e.faseAsa)*.75,l=Math.cos(e.faseAsa-.9)*.6;for(let e of this.asas)e.ombro.rotation.z=e.lado*(s+c*this.batida),e.braco.rotation.x=this.inclinada+this.recolher*.3+this.abrir*.3,e.ombro.rotation.y=-e.lado*(this.recolher*.65+this.flecha*.3+e.fecha*.55-this.abrir*.18),e.mao.rotation.z=e.lado*(-.12+l*this.batida+e.verga),e.mao.rotation.y=-e.lado*(this.recolher*.75+this.flecha*.3+e.fecha*1.05),e.costura?.esticar(e.ombro,e.braco),e.axila&&(e.axila.position.copy(e.ombro.position),e.axila.rotation.set(e.braco.rotation.x*.9,e.ombro.rotation.y*.6,e.ombro.rotation.z*.62));this.corpo.position.y=-Math.cos(e.faseAsa)*.18*this.batida,this.corpo.rotation.x=this.abrir*.32;let u=e.intensidadeCurva;this.pescoco.rotation.y=-u*.35-this.olhar*.62,this.pescoco.rotation.x=-this.abrir*.2,this.cauda.forEach((n,r)=>{n.rotation.y=Y(n.rotation.y,u*this.leme+Math.sin(this.tempo*1.8-r*.7)*.05,.1+r*.07,t),n.rotation.x=Y(n.rotation.x,e.inclinacao*.12-this.puxar*this.leme,.1+r*.07,t)}),this.menino.atualizar(n,this.olhar,u,this.abrir,t),this.gestos(e,t),this.moverPernas(e,t),this.grupo.updateMatrixWorld(!0)}vento(e,t){if(t<=0)return;let{antes:n}=this,r=u0(0,1,e.giro)*Math.PI*2*e.ladoGiro,i=e.deitar-r,a=i-n.rolar;a-=Math.round(a/(Math.PI*2))*Math.PI*2,a=c0(a/t,-12,12),this.puxar=Y(this.puxar,c0((e.inclinacao-n.inclinacao)/t,-1,1),.12,t),n.rolar=i,n.inclinacao=e.inclinacao;let o=e.giro>0?u0(0,.2,e.giro)*(1-u0(.55,.85,e.giro)):0,s=c0(e.velocidade/e.ajustes.velocidade-.6,0,1);o7.tempo.value=this.tempo%1e3,o7.batida.value.set(e.faseAsa%(Math.PI*2),this.batida),o7.forca.value=.008+s*.03+e.rapidez*.03+this.abrir*s*.05;for(let n of this.asas){let r=n.lado*e.ladoGiro>0,i=Math.max(0,e.intensidadeCurva*n.lado)*.22;n.fecha=Y(n.fecha,Math.max(o*(r?.6:1),i),.06,t);let s=c0(-n.lado*a*.055,-.55,.55)+e.rapidez*.08,c=Math.ceil(t/.01);for(let e=0;e<c;e++)n.ritmo+=((s-n.verga)*190-n.ritmo*13)*(t/c),n.verga+=n.ritmo*(t/c)}}pontaAsa(e,t){return this.asas[e].ponta.getWorldPosition(t)}pata(e,t){return this.pernas[e].sola.getWorldPosition(t)}},X={corpo:`#665349`,claro:`#95806f`,barriga:`#8a776a`,escuro:`#4a3a34`,medio:`#7a6557`,vermelho:`#86301f`,ocre:`#b5782c`,bico:`#2d2629`,cara:`#988778`},f7=class extends d7{penacho=[];leque=[];animo=.4;constructor(){super({ombro:[.55,.34,-.75],junta:[2.25,-.5],recuo:.75,inclinada:.3}),this.menino.grupo.position.set(0,.68,-.3);let e=[[-1.55,.4,.4,.38],[-1,.18,.74,.62],[-.2,0,.84,.68],[.7,-.08,.66,.52],[1.4,-.14,.38,.28],[1.9,-.18,.14,.1]],t=[],n=t=>{let n=Math.max(1,e.findIndex(e=>e[0]>=t)),[r,i]=[e[n-1],e[n]],a=(t-r[0])/(i[0]-r[0]);return[1,2,3].map(e=>r[e]+(i[e]-r[e])*a)};[1.35,1,.65,.3,-.05,-.4,-.75,-1.1].forEach((e,r)=>{let[i,a,o]=n(e);for(let n=0;n<6;n++){let s=(n+.5+r%2*.5)/6*2.5+.32-.1,[c,l]=[Math.sin(s),Math.cos(s)];t.push(x5([l*a*.96,i+c*o*.96,e],[l*.06,.05,1],.62,.42*(.55+a*.6),[[.8,(r+n)%2?X.corpo:`#5a4940`],[1,X.medio]],{cima:[l,c,0],brilho:.05}))}}),S5([y5(e.map(([e,t,n,r])=>[[0,t,e],n,r,X.corpo,X.barriga]),{lados:10}),...t],this.corpo),this.pescoco.position.set(0,.42,-1.4),S5([y5([[[0,-.05,.2],.44,.42,X.corpo,X.barriga],[[0,.3,-.25],.38,.38,X.claro,X.barriga],[[0,.62,-.62],.4,.38,X.cara],[[0,.7,-.98],.34,.31,X.cara],[[0,.62,-1.28],.18,.18,X.cara]],{lados:9}),y5([[[0,.63,-1.22],.15,.17,X.ocre],[[0,.6,-1.5],.1,.14,X.bico],[[0,.44,-1.68],.04,.05,X.bico]],{lados:6}),...Array.from({length:9},(e,t)=>{let n=t/8*2.9+.12,[r,i]=[Math.sin(n),Math.cos(n)];return x5([i*.33,.42+r*.3,-.42],[i*.4,r*.25-.1,1],.55,.3,[[.7,X.claro],[1,X.cara]],{cima:[i,r,0],brilho:.15,aguda:1.7,vibra:[t+80,.35]})})],this.pescoco);for(let e of[-1,1]){let t=new fi;t.position.set(0,.86,-.72),this.pescoco.add(t),S5([.12,.42,.74,1.08,1.42].map((t,n)=>x5([e*Math.sin(t)*.16,Math.cos(t)*.1-.06,n*.03],[e*Math.sin(t),Math.cos(t),.45],.92-n*.07,.2,[[.3,X.vermelho],[.78,X.ocre],[1,X.escuro]],{cima:[0,-.4,1],cai:.12,brilho:.7,vibra:[n+70+(e>0?5:0),.55]})),t),this.penacho.push(t)}this.leme=.36;for(let e of this.asas)this.emplumar(e.braco,e.mao,e.lado),e.costura=new g5(_5(t=>{let r=-.8+t*2.1,[i,a,o]=n(r);return[e.lado*a*.86,i+o*.3,r]},t=>[e.lado*.22,-.03,.02+t*1.75],X.corpo,[[.32,X.medio],[.42,X.vermelho],[.62,X.ocre],[.7,X.corpo],[.76,X.ocre],[.83,X.vermelho],[1,X.escuro]]),this.corpo,.2),e.axila=new fi,this.corpo.add(e.axila),S5([0,1,2,3].map(t=>x5([e.lado*(-.12+t*.13),-.05+t*.012,.35],[e.lado*(-.08+t*.05),-.02,1],1.92-t*.04-t%2*.09,.46,[[.32,X.corpo],[.49,X.ocre],[.54,X.claro],[.6,X.corpo],[.69,X.ocre],[.76,X.vermelho],[1,X.escuro]],{brilho:.45,aguda:2.6,vibra:[t+31+(e.lado>0?5:0),.6]})),e.axila);for(let e of[-1,1]){let{coxa:t,joelho:n,pe:r}=this.novaPerna([e*.27,-.36,.3],.72,.95);S5([y5([[[0,.06,-.12],.2,.22,X.corpo,X.barriga],[[0,.02,.3],.2,.2,X.medio,X.barriga],[[0,0,.68],.11,.11,X.barriga],[[0,0,.8],.03,.03,X.barriga]],{lados:7})],t),S5([y5([[[0,0,-.1],.03,.03,X.barriga],[[0,0,0],.105,.105,X.barriga],[[0,0,.32],.085,.085,X.claro]],{lados:6}),y5([[[0,0,.26],.06,.06,X.ocre],[[0,0,.95],.052,.052,X.ocre]],{lados:6})],n);let i=(e,t)=>y5([[[0,0,0],.058,.05,X.ocre],[[e*.6,-.02,t*.6],.045,.04,X.ocre],[[e*.85,0,t*.85],.04,.04,X.bico],[[e,.1,t],.008,.008,X.bico]],{lados:5});S5([i(-.13,.36),i(0,.43),i(.13,.36),i(0,-.17)],r)}let r=new fi;r.position.set(0,-.1,1.25),this.corpo.add(r),this.cauda.push(r);for(let e=-4;e<=4;e++){let t=new fi;r.add(t),S5([x5([0,-Math.abs(e)*.022,0],[0,-.32,1],2.5-Math.abs(e)*.1,.6,[[.5,X.corpo],[.56,X.medio],[.7,X.ocre],[.8,X.vermelho],[1,X.escuro]],{brilho:.6,aguda:1.7,vibra:[e+64,.8]})],t),this.leque.push({junta:t,lugar:e})}}emplumar(e,t,n){let r=(e,t,r)=>[(e[0]+(t[0]-e[0])*r)*n,e[1]+(t[1]-e[1])*r,e[2]+(t[2]-e[2])*r],i=[],a=[],[o,s]=[[0,0,0],[2.25,0,-.5]],c=[[8,2.15,.46,0,[[.66,X.corpo],[.74,X.ocre],[.8,X.vermelho],[1,X.escuro]],.45],[8,1.32,.42,.05,[[.7,X.corpo],[.93,X.ocre],[1,X.claro]],0],[8,.86,.4,.1,[[.6,X.medio],[.95,X.vermelho],[1,X.claro]],0],[8,.6,.38,.15,[[.6,X.medio],[1,X.claro]],0]];for(let[e,t,l,u,d,f]of c){if(u===0)this.secundarias(i,n);else for(let a=0;a<e;a++){let c=(a+.3)/e,p=r(o,s,c);i.push(x5([p[0],u+a*.002,p[2]],[n*(.02+c*.16),0,1],t*(.95+c*.05),l,d,{brilho:f,vibra:[a+31,t>1?.1:0]}))}let c=e+1;for(let e=0;e<c;e++){let i=e/(c-1),o=u===0,s=o?.02+i*1.33:.18+i*1.2,p=r([0,0,0],[o?.95:1.05,0,.02],i),m=o?2.1+i*.27:t*(1-i*.12),h=o?[[.5,X.corpo],[.57,X.ocre],[.62,X.vermelho],[1,X.escuro]]:d;a.push(x5([p[0],u+e*.004,p[2]],[n*Math.sin(s),0,Math.cos(s)],m,o?.42:l,h,{fina:o?.45+i*.3:0,brilho:f,cai:-.03,curva:o?n*(.1-i*.3):0,vibra:[e+1+(n>0?20:0),+!!o]}))}}i.push(y5([[[0,.02,.05],.3,.2,X.corpo],[[n*1.1,.06,-.2],.22,.16,X.claro],[[n*2.3,.06,-.46],.17,.13,X.claro]],{lados:7})),i.push(y5([[[n*.1,.12,-.24],.035,.035,X.ocre],[[n*1.1,.16,-.42],.035,.035,X.ocre],[[n*2.25,.12,-.64],.035,.035,X.ocre]],{lados:4,brilho:1})),a.push(y5([[[0,.06,0],.17,.13,X.claro],[[n*.65,.05,-.02],.12,.1,X.claro],[[n*1.25,.02,.14],.04,.04,X.claro]],{lados:7})),a.push(y5([[[0,.12,-.15],.035,.035,X.ocre],[[n*.65,.1,-.14],.035,.035,X.ocre],[[n*1.3,.04,.1],.02,.02,X.ocre]],{lados:4,brilho:1})),S5(i,e),S5(a,t)}secundarias(e,t){for(let n=0;n<13;n++){let r=(n+.2)/13,i=[0,.05,.02,.07][n%4],a=2.2+Math.sin(r*Math.PI)*.2-r*r*.2-i;e.push(x5([t*r*2.25,n*.002-.09,-.5*r],[t*(.03+r*r*.09),0,1],a,.46-r*.05,[[.62,X.corpo],[.7,X.ocre],[.76,X.vermelho],[1,X.escuro]],{brilho:.45,aguda:2.6-r*.9,fina:r*r*.45,curva:t*(.05+r*.07),vibra:[n+31+(t>0?11:0),.7+r*.29]}))}}gestos(e,t){let n=Math.min(1,.25+e.rapidez*.6+this.abrir*.7+Math.max(e.pertoAsas[0],e.pertoAsas[1])*.5);this.animo=Y(this.animo,n,.3,t),this.penacho.forEach((e,t)=>{let n=t?1:-1;e.rotation.set(.75-this.animo*.75,0,n*(.3-this.animo*.42)+Math.sin(this.tempo*3+t)*.02)});let r=.1+this.abrir*.11-this.recolher*.055+Math.abs(e.intensidadeCurva)*.02;for(let{junta:e,lugar:t}of this.leque)e.rotation.set(this.recolher*.55+this.abrir*.4,t*r,0);this.cauda[0].rotation.z=-e.intensidadeCurva*.5}},Z={corpo:`#4b2f27`,claro:`#6b4433`,barriga:`#8a6048`,escuro:`#2c1d1c`,laranja:`#cf6430`,vermelho:`#8e3423`,agua:`#5f9a94`,creme:`#c99a72`},p7=class extends d7{cabeca=new fi;inclina=0;constructor(){super({ombro:[.5,.3,-.75],junta:[2.05,-.75],recuo:1.05,inclinada:.32}),this.menino.grupo.position.set(0,.58,-.2),S5([y5([[[0,.35,-1.45],.3,.3,Z.corpo,Z.barriga],[[0,.16,-.95],.66,.54,Z.corpo,Z.barriga],[[0,0,-.2],.68,.56,Z.corpo,Z.barriga],[[0,-.08,.6],.48,.42,Z.corpo,Z.barriga],[[0,-.1,1.2],.36,.3,Z.claro,Z.barriga],[[0,-.1,1.6],.16,.14,Z.claro]],{lados:9}),...Array.from({length:22},(e,t)=>{let n=Math.floor(t/4),r=.55+(t%4+n%2*.5)*.58,[i,a]=[Math.sin(r),Math.cos(r)],o=-.95+n*.4,s=.67-Math.max(0,n-2)*.1;return x5([a*s*.92,.1-n*.04+i*s*.76,o],[a*.15,.06,1],.55,.26,[[.6,Z.corpo],[1,t%3?Z.claro:Z.vermelho]],{cima:[a,i,0],fina:1,brilho:.1,vibra:[t+80,.3]})})],this.corpo),this.pescoco.position.set(0,.38,-1.3),this.pescoco.add(this.cabeca),S5([y5([[[0,-.05,.15],.34,.33,Z.corpo,Z.barriga],[[0,.35,-.3],.23,.25,Z.claro,Z.creme],[[0,.78,-.62],.21,.22,Z.claro,Z.creme]])],this.pescoco),this.cabeca.position.set(0,.8,-.65),S5([y5([[[0,0,.12],.17,.18,Z.claro],[[0,.04,-.25],.27,.27,Z.claro,Z.creme],[[0,0,-.65],.17,.18,Z.creme],[[0,-.1,-1.35],.03,.04,Z.escuro]]),(e=>y5(e.map(([e,t,n,r,i])=>[[0,e,t],r,n,i]),{lados:8,cima:[0,0,1]}))([[.12,-.2,.36,.13,Z.vermelho],[.5,-.14,.42,.12,Z.laranja],[.52,-.14,.42,.12,Z.agua],[.66,-.11,.44,.115,Z.agua],[.68,-.11,.44,.115,Z.laranja],[1.15,.02,.44,.09,Z.laranja],[1.17,.02,.44,.09,Z.vermelho],[1.55,.18,.28,.06,Z.vermelho],[1.85,.34,.06,.03,Z.escuro]]),y5([[[0,.2,.22],.045,.045,Z.creme],[[0,.68,.36],.04,.04,Z.creme],[[0,1.17,.48],.035,.035,Z.creme],[[0,1.85,.42],.02,.02,Z.creme]],{lados:4,brilho:.7,cima:[0,0,1]})],this.cabeca);for(let e of this.asas)this.esticar(e.braco,e.mao,e.lado),e.costura=new g5(_5(t=>[e.lado*(.58-t*t*.32),.16-t*.2,-.85+t*2.3],t=>[e.lado*(-.15-t*.05),0,t*2.35],Z.corpo,[[1,`#4b2320`]]),this.corpo,.45);for(let e of[-1,1]){let{coxa:t,pe:n}=this.novaPerna([e*.34,-.2,.95],1.75);S5([y5([[[0,0,0],.2,.22,Z.claro],[[e*.12,.08,.75],.13,.14,Z.claro],[[e*.04,.04,1.3],.065,.065,Z.escuro],[[0,0,1.75],.06,.06,Z.escuro]],{lados:6})],t),S5([y5([[[0,0,-.06],.07,.06,Z.escuro],[[0,0,.3],.1,.04,Z.escuro]],{lados:6}),...[-1,0,1].map(e=>y5([[[e*.06,0,.25],.035,.03,Z.escuro],[[e*.15,-.03,.55],.008,.008,Z.escuro]],{lados:4}))],n)}let e=this.corpo;for(let t=0;t<4;t++){let n=new fi;n.position.set(0,t?-.03:-.1,t?.55:1.45),e.add(n),S5([y5([[[0,0,0],.13-t*.025,.13-t*.025,Z.claro],[[0,-.03,.57],.1-t*.022,.1-t*.022,Z.claro]],{lados:6})],n),this.cauda.push(n),e=n}S5([-2,-1,0,1,2].map(e=>x5([0,-.03,.4],[e*.2,-.12,1],.95-Math.abs(e)*.12,.22,[[.45,Z.vermelho],[.8,Z.laranja],[1,Z.creme]],{fina:.6,brilho:.4,aguda:1.7,vibra:[e+64,.9]})),e)}esticar(e,t,n){let[r,i]=[2.05,-.75],a=5.5-r,o=1.05,s=(e,t,r,i)=>[(t[0]+(r[0]-t[0])*e)*n,t[1]+(r[1]-t[1])*e,t[2]+(r[2]-t[2])*e-Math.sin(e*Math.PI)*i];w5(e=>s(e,[-.15,0,0],[r,0,i],0),e=>s(e,[-.2,0,2.35],[r,0,i+2.1],.22),[0,C5],e);let c=[0,.36,.6,1];w5(e=>s(e,[0,0,0],[a,0,o],.12),e=>{let t=s(e,[0,0,2.1],[a,0,1.09],.2),n=e>=c[2]?2:+(e>=c[1]),r=(e-c[n])/(c[n+1]-c[n]);return[t[0],t[1],t[2]-Math.sin(r*Math.PI)*[.2,.17,.12][n]]},[C5,1],t),S5([y5([[[-n*.1,.02,.05],.24,.22,Z.corpo],[[n*.9,.05,-.28],.16,.15,Z.claro],[[n*1.4,.05,-.5],.13,.13,Z.claro],[[n*r,.03,i],.12,.11,Z.claro]],{lados:7}),y5([[[n*.1,.1,-.2],.03,.03,Z.laranja],[[n*.9,.14,-.44],.035,.035,Z.laranja],[[n*r,.1,i-.12],.035,.035,Z.laranja]],{lados:4,brilho:1}),...[-.25,.1,.45].map(e=>y5([[[n*(r-.05),.05,i-.05],.05,.05,Z.claro],[[n*(r+e*.6),.08,i-.42],.035,.035,Z.escuro],[[n*(r+e*.8),-.02,i-.58],.008,.008,Z.escuro]],{lados:5}))],e);let l=(e,t,n)=>{let r=s(e,[0,0,0],[a,0,o],.12);return[r[0],t,r[2]+n]};S5([y5([[l(0,.03,0),.11,.1,Z.claro],[l(.35,.03,0),.075,.07,Z.claro],[l(.7,.02,0),.05,.045,Z.claro],[l(1,0,0),.012,.012,Z.escuro]],{lados:6}),y5([[l(0,.1,-.1),.035,.035,Z.laranja],[l(.35,.08,-.07),.032,.032,Z.laranja],[l(.7,.05,-.05),.028,.028,Z.laranja],[l(1,0,0),.01,.01,Z.laranja]],{lados:4,brilho:1})],t)}gestos(e,t){this.inclina=Y(this.inclina,e.intensidadeCurva,.25,t),this.cabeca.rotation.set(-this.recolher*.35+this.abrir*.15,-this.inclina*.55,Math.sin(this.tempo*1.1)*.03)}},m7={harpia:`Harpia-sol`,pterossauro:`Pterossauro`},h7=class{grupo=new fi;olhar=0;lista={harpia:new f7,pterossauro:new p7};atual=this.lista.harpia;constructor(){this.grupo.add(this.lista.harpia.grupo,this.lista.pterossauro.grupo),this.usarEstilo(`A`),this.usar(`harpia`)}usar(e){this.atual=this.lista[e];for(let e of Object.values(this.lista))e.grupo.visible=e===this.atual}usarEstilo(e){for(let t of Object.values(this.lista))t.usarEstilo(e)}atualizar(e,t,n){this.atual.olhar=this.olhar,this.atual.atualizar(e,t,n)}pontaAsa(e,t){return this.atual.pontaAsa(e,t)}pata(e,t){return this.atual.pata(e,t)}},g7=60,_7=.4,v7=class{malha;lista=Array.from({length:g7},()=>({p:new H,v:new H,t:_7}));proxima=0;resto=0;m=new lr;q=new mn;e=new H;frente=new H(0,0,1);constructor(e){this.malha=new Ec(new iu(.09,.09,1),new Cs({color:`#fff0bf`,fog:!1}),g7),this.malha.frustumCulled=!1,e.add(this.malha)}atualizar(e,t,n){this.resto+=t>.15?n*(30+t*90):0;let r=Math.cos(e.inclinacao),i=()=>Math.random()-.5;for(;this.resto>=1;this.resto--){let t=this.lista[this.proxima++%g7];t.t=0,t.p.set(e.toqueAsa.x,e.toqueAsa.y,e.toqueAsa.z);let n=e.velocidade*(.55+Math.random()*.3);t.v.set(-Math.sin(e.direcao)*r*n+i()*9,Math.sin(e.inclinacao)*n+i()*9+2,-Math.cos(e.direcao)*r*n+i()*9)}let a=!1;this.lista.forEach((e,t)=>{e.t+=n;let r=Math.max(0,1-e.t/_7);r>0&&(a=!0),e.v.y-=14*n,e.p.addScaledVector(e.v,n),this.q.setFromUnitVectors(this.frente,this.e.copy(e.v).normalize()),this.m.compose(e.p,this.q,this.e.set(r,r,r)),this.malha.setMatrixAt(t,this.m)}),this.malha.visible=a,this.malha.instanceMatrix.needsUpdate=!0}},y7=24,b7=.5,x7=class{malha;lugar=new vc(new Float32Array(96),4).setUsage(_t);rumo=new vc(new Float32Array(72),3).setUsage(_t);lista=Array.from({length:y7},()=>({p:new H,v:new H,r:new H,t:b7,longo:1}));proximo=0;resto=0;ponta=new H;constructor(e){let t=new cu(1,1,1,8),n=new cf;n.index=t.index,n.setAttribute(`position`,t.attributes.position),n.setAttribute(`lugar`,this.lugar),n.setAttribute(`rumo`,this.rumo),n.instanceCount=y7;let r=new yu({transparent:!0,depthWrite:!1,side:2,vertexShader:`
attribute vec4 lugar;
attribute vec3 rumo;
varying vec2 u;
varying float f;
void main() {
  u = position.xy * 2.0;
  f = lugar.w;
  vec4 p = modelViewMatrix * vec4(lugar.xyz + rumo * position.y, 1.0);
  vec3 r = (modelViewMatrix * vec4(rumo, 0.0)).xyz;
  vec3 lado = normalize(cross(r, p.xyz) + vec3(1e-5));
  p.xyz += lado * (position.x * min(0.07, -p.z * 0.0045) + 0.05 * length(rumo) * (1.0 - u.y * u.y));
  gl_Position = projectionMatrix * p;
}`,fragmentShader:`varying vec2 u; varying float f; void main(){ gl_FragColor = vec4(1.0, 1.0, 1.0, f * (1.0 - u.y * u.y) * (1.0 - u.x * u.x * 0.6)); }`});this.malha=new mc(n,r),this.malha.frustumCulled=!1,this.malha.visible=!1,e.add(this.malha)}atualizar(e,t,n,r){let i=c0((e.velocidade/e.ajustes.velocidade-.7)/.8,0,1),a=e.freio*i;this.resto=a>.15?this.resto+r*26*a*n:0;let o=Math.cos(e.inclinacao),[s,c,l]=[-Math.sin(e.direcao)*o,Math.sin(e.inclinacao),-Math.cos(e.direcao)*o];for(;this.resto>=1;this.resto--){let n=this.proximo++,r=this.lista[n%y7];t.pontaAsa(n%2,this.ponta).sub(e.posicao),r.p.copy(this.ponta).multiplyScalar(.5+Math.random()*.45).add(e.posicao),r.p.x-=s*1.6,r.p.y-=c*1.6,r.p.z-=l*1.6,r.v.copy(this.ponta).normalize().multiplyScalar(1.5);let i=e.velocidade*(.72+Math.random()*.12);r.v.x+=s*i,r.v.y+=c*i,r.v.z+=l*i,r.r.copy(this.ponta).normalize().multiplyScalar(-.25),r.r.x+=s,r.r.y+=c,r.r.z+=l,r.t=0,r.longo=1.2+Math.random()*1.4}let u=!1;this.lista.forEach((e,t)=>{e.t+=r;let n=e.t/b7;n<1&&(u=!0),e.p.addScaledVector(e.v,r);let i=e.longo*(.5+n*.7);this.lugar.setXYZW(t,e.p.x,e.p.y,e.p.z,n<1?Math.sin(Math.sqrt(n)*Math.PI)*.4:0),this.rumo.setXYZ(t,e.r.x*i,e.r.y*i,e.r.z*i)}),this.malha.visible=u,this.lugar.needsUpdate=this.rumo.needsUpdate=!0}},S7=280,C7=.65,w7=6.5,T7=e=>Math.min(1,Math.max(0,(.16-e)/.12)),E7=e=>Math.min(1,Math.max(0,(5.5-e.posicao.y)/3.7))*Math.min(1.2,e.velocidade/e.ajustes.velocidade),e9=class{malha;lista=Array.from({length:S7},()=>({p:new H,v:new H,t:C7,tamanho:1}));quanto=1;proxima=0;resto=[0,0];jato=[0,0];borrifo=0;chuva=0;ponta=new H;m=new lr;constructor(e){this.malha=new Ec(new su(.115,1),new Cs({color:`#e6f7ff`,fog:!1}),S7),this.malha.frustumCulled=!1,e.add(this.malha)}atualizar(e,t,n,r=0){let i=()=>Math.random()-.5;for(this.chuva=r>0?this.chuva+n*260*r:0;this.chuva>=1;this.chuva--){let t=this.lista[this.proxima++%S7],[n,r]=[i()*9,e.velocidade*(.75+Math.random()*.3)];t.t=0,t.tamanho=.7+Math.random()*.9,t.p.set(e.posicao.x+Math.cos(e.direcao)*n,e.posicao.y+.8,e.posicao.z-Math.sin(e.direcao)*n),t.v.set(-Math.sin(e.direcao)*r+i()*8,3+Math.random()*5,-Math.cos(e.direcao)*r+i()*8)}for(let r=0;r<2;r++){t.pontaAsa(r,this.ponta);let a=e.rasanteNaAgua>.05?Math.min(1,Math.max(0,1-this.ponta.y/w7)):0;for(this.resto[r]=a>0?this.resto[r]+n*(12+a*55):0;this.resto[r]>=1;this.resto[r]--){let t=this.lista[this.proxima++%S7];t.t=0,t.tamanho=.6+Math.random()*.7,t.p.set(this.ponta.x+i()*1.2,.1,this.ponta.z+i()*1.2);let n=e.velocidade*(.5+Math.random()*.25);t.v.set(-Math.sin(e.direcao)*n+i()*3,2.5+a*2.5+Math.random()*2,-Math.cos(e.direcao)*n+i()*3)}}let[a,o]=[Math.sin(e.direcao),Math.cos(e.direcao)],s=(e,t,n,r,i,s)=>{let c=this.lista[this.proxima++%S7];c.t=0,c.tamanho=s,c.p.set(e,.1,t),c.v.set(-a*n+o*r,i,-o*n-a*r)};for(let r=0;r<2;r++){let a=T7(t.pata(r,this.ponta).y);for(this.jato[r]=a>0?this.jato[r]+n*210*a*this.quanto:0;this.jato[r]>=1;this.jato[r]--)s(this.ponta.x+i()*.3,this.ponta.z+i()*.3,e.velocidade*(.55+Math.random()*.35),i()*4+(r?1.2:-1.2),2.5+Math.random()*4,.35+Math.random()**2*.9)}let c=E7(e);for(this.borrifo=c>0?this.borrifo+n*95*c*c*this.quanto:0;this.borrifo>=1;this.borrifo--){let t=Math.random()<.5?-1:1,n=t*(1+Math.random()*1.6);s(e.posicao.x+o*n,e.posicao.z-a*n,e.velocidade*(.5+Math.random()*.3),t*(3+Math.random()*5),1.2+c*1.5+Math.random()*1.8,.35+Math.random()*.5)}let l=!1;this.lista.forEach((e,t)=>{e.t+=n,e.v.y-=14*n,e.p.addScaledVector(e.v,n);let r=e.p.y<0?0:Math.max(0,1-e.t/C7);r>0&&(l=!0);let i=e.tamanho*Math.sqrt(r);this.malha.setMatrixAt(t,this.m.makeScale(i,i*1.3,i).setPosition(e.p))}),this.malha.visible=l,this.malha.instanceMatrix.needsUpdate=!0}},t9=44,n9=.03,r9=t9*n9,i9=4,a9=class{antigo=!1;lista=Array.from({length:t9},()=>({p:Array.from({length:i9},()=>new H),forca:[0,0,0,0],lado:new H,idade:99,andou:0}));malha;desde=0;andou=0;constructor(e){let t=[];for(let e=0;e<i9;e++)for(let n=0;n+1<t9;n++){let r=(e*t9+n)*2;t.push(r,r+1,r+2,r+1,r+3,r+2)}let n=new vo;n.setAttribute(`position`,new to(new Float32Array(1056),3)),n.setAttribute(`jeito`,new to(new Float32Array(1056),3)),n.setIndex(t),this.malha=new mc(n,new yu({uniforms:{antigo:{value:0}},transparent:!0,depthWrite:!1,side:2,vertexShader:`attribute vec3 jeito; varying vec3 j; void main(){ j = jeito; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`uniform float antigo; varying vec3 j;
void main() {
  float falha = 0.5 + 0.28 * sin(j.z * 1.9 + j.y * 2.0) + 0.22 * sin(j.z * 4.3 - j.y * 3.1);
  float a = j.x * (1.0 - j.y * j.y) * mix(1.0, falha, 0.65) * 1.25;
  a = mix(a, floor(a * 3.0 + 0.5) / 3.0, antigo);
  if (a < 0.01) discard;
  gl_FragColor = vec4(0.86, 0.95, 0.94, min(a, 0.9));
}`})),this.malha.frustumCulled=!1,e.add(this.malha)}atualizar(e,t,n){this.malha.material.uniforms.antigo.value=+!!this.antigo,this.andou+=e.velocidade*n,this.desde+=n;for(let e of this.lista)e.idade+=n;this.desde>=n9&&(this.desde%=n9,this.lista.unshift(this.lista.pop()));let r=this.lista[0];r.idade=0,r.andou=this.andou,r.lado.set(Math.cos(e.direcao),0,-Math.sin(e.direcao));let i=E7(e);for(let n of[0,1])r.p[n].set(e.posicao.x,0,e.posicao.z),r.forca[n]=i*.75,t.pata(n,r.p[n+2]),r.forca[n+2]=T7(r.p[n+2].y);let a=this.malha.geometry.attributes.position,o=this.malha.geometry.attributes.jeito,s=!1;for(let e=0;e<i9;e++)for(let t=0;t<t9;t++){let n=this.lista[t],r=Math.max(0,1-n.idade/r9),i=e<2,c=i?(e?1:-1)*(.9+n.idade*8.5*(.5+r*.5)):0,l=i?.22+n.idade*.9:.16+n.idade*.7,u=n.forca[e]*r;u>.01&&(s=!0);for(let r of[-1,1]){let i=(e*t9+t)*2+ +(r>0);a.setXYZ(i,n.p[e].x+n.lado.x*(c+r*l),.07,n.p[e].z+n.lado.z*(c+r*l)),o.setXYZ(i,u,r,n.andou+e*5)}}this.malha.visible=s,a.needsUpdate=o.needsUpdate=!0}},o9=64,s9=.8,c9=.07,l9=class{fitas=[];forca=0;ouro=0;cor=new W(1,1,1);desde=0;t=new H;o=new H;constructor(e){let t=[];for(let e=0;e<63;e++){let n=e*2;t.push(n,n+1,n+2,n+1,n+3,n+2)}for(let n=0;n<2;n++){let n=new vo;n.setAttribute(`position`,new to(new Float32Array(384),3)),n.setAttribute(`forca`,new to(new Float32Array(128),1)),n.setIndex(t);let r=new mc(n,new yu({uniforms:{cor:{value:this.cor}},transparent:!0,depthWrite:!1,side:2,vertexShader:`attribute float forca; varying float f; void main(){ f = forca; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`uniform vec3 cor; varying float f; void main(){ gl_FragColor = vec4(cor, f); }`}));r.frustumCulled=!1,e.add(r),this.fitas.push({malha:r,pos:Array.from({length:o9},()=>new H),forca:Array(o9).fill(0),idade:Array(o9).fill(99)})}}atualizar(e,t,n,r,i){this.ouro=Y(this.ouro,r,.15,i),this.cor.setRGB(1,1-this.ouro*.2,1-this.ouro*.68);let a=u0(.75,1,Math.abs(e.intensidadeCurva))*u0(.7,1,e.velocidade/e.ajustes.velocidade),o=u0(-.35,-.7,e.inclinacao),s=e.freio*.6*u0(.7,1.4,e.velocidade/e.ajustes.velocidade);this.forca=Y(this.forca,Math.max(a,o,+(e.giro>0),s,r),.12,i),this.desde+=i;let c=s9/50,l=this.desde>=c;l&&(this.desde%=c),this.fitas.forEach((e,r)=>{for(let t=0;t<o9;t++)e.idade[t]+=i;l&&(e.pos.unshift(e.pos.pop()),e.forca.unshift(e.forca.pop()),e.idade.unshift(e.idade.pop())),t.pontaAsa(r,e.pos[0]),e.forca[0]=this.forca,e.idade[0]=0;let a=e.malha.geometry.attributes.position,o=e.malha.geometry.attributes.forca,s=!1;for(let t=0;t<o9;t++){let r=e.pos[t],i=r.distanceTo(n);this.t.copy(e.pos[Math.max(0,t-1)]).sub(e.pos[Math.min(63,t+1)]),this.o.copy(n).sub(r).cross(this.t).normalize().multiplyScalar(Math.min(c9*(1+this.ouro*.9),i*(.0035+this.ouro*.003))),a.setXYZ(t*2,r.x+this.o.x,r.y+this.o.y,r.z+this.o.z),a.setXYZ(t*2+1,r.x-this.o.x,r.y-this.o.y,r.z-this.o.z);let c=e.forca[t]*Math.max(0,1-e.idade[t]/s9)*.75*u0(1.5,7,i);c>.01&&(s=!0),o.setX(t*2,c),o.setX(t*2+1,c)}e.malha.visible=s,a.needsUpdate=o.needsUpdate=!0})}},u9=()=>matchMedia(`(pointer: coarse)`).matches,d9={girada:!1,largura:innerWidth,altura:innerHeight};function f9(e){d9.girada=e&&u9()&&innerHeight>innerWidth,d9.largura=d9.girada?innerHeight:innerWidth,d9.altura=d9.girada?innerWidth:innerHeight;let t=document.documentElement;t.style.setProperty(`--largura`,`${d9.largura}px`),t.style.setProperty(`--altura`,`${d9.altura}px`),t.classList.toggle(`girada`,d9.girada),t.classList.toggle(`estreita`,d9.largura<=480),t.classList.toggle(`baixa`,d9.altura<=480)}function p9(e){return d9.girada?{x:e.clientY,y:innerWidth-e.clientX}:{x:e.clientX,y:e.clientY}}async function m9(e){if(!u9())return;let t=screen.orientation;try{if(!e){t?.unlock?.();return}document.fullscreenElement||await document.documentElement.requestFullscreen?.({navigationUI:`hide`}),await t?.lock?.(`landscape`)}catch{}}var h9=60,g9=class{aoAgir=()=>{};aoLigarToque=()=>{};toque=!1;pausado=!0;teclas=new Set;olharX=0;olharY=0;direcional={id:-1,x0:0,y0:0,x:0,y:0};olhar={id:-1,x:0,y:0};botoes={asas:!1,freio:!1};mouse={asas:!1,freio:!1};roda=-1e9;giroRoda=-1e9;antes=[];base=document.createElement(`div`);bola=document.createElement(`div`);areaBotoes=document.createElement(`div`);tela;pref;constructor(e,t,n){this.tela=e,this.pref=n,addEventListener(`keydown`,e=>this.tecla(e)),addEventListener(`keyup`,e=>this.teclas.delete(e.code)),addEventListener(`blur`,()=>this.soltar()),document.addEventListener(`visibilitychange`,()=>this.soltar()),e.addEventListener(`contextmenu`,e=>e.preventDefault()),e.addEventListener(`pointerdown`,e=>this.apertar(e)),e.addEventListener(`mousedown`,e=>this.clicar(e.button,!this.pausado)),addEventListener(`mouseup`,e=>this.clicar(e.button,!1)),addEventListener(`wheel`,e=>this.rodar(e),{passive:!1}),addEventListener(`pointermove`,e=>this.mover(e)),addEventListener(`pointerup`,e=>this.largar(e)),addEventListener(`pointercancel`,e=>this.largar(e)),this.base.className=`direcional`,this.bola.className=`bola`,this.base.append(this.bola),this.areaBotoes.className=`botoes-toque`,t.append(this.base,this.areaBotoes),this.botaoToque(`Giro`,`giro`),this.botaoToque(`Freio`,`freio`),this.botaoToque(`Asas`,`asas`),matchMedia(`(pointer: coarse)`).matches&&this.ligarToque(),this.mostrarBotoes(n.ajudas)}mostrarBotoes(e){let t=e.asas&&e.freio&&e.camera&&e.giro,n={asas:e.asas,freio:e.freio,giro:t};for(let e of this.areaBotoes.children)e.hidden=n[e.dataset.acao];this.botoes.asas=this.botoes.freio=!1}rodar(e){if(e.ctrlKey||this.pausado||e.target.closest?.(`.painel`))return;e.preventDefault();let t=e.timeStamp-this.roda>180||e.timeStamp-this.giroRoda>950;this.roda=e.timeStamp,!t||e.deltaY===0&&e.deltaX===0||(this.giroRoda=e.timeStamp,this.aoAgir(`giro`))}clicar(e,t){e===0&&(this.mouse.asas=t),e===2&&(this.mouse.freio=t)}capturarMouse(){if(!(this.toque||this.pausado||this.pref.ajudas.camera||document.pointerLockElement))try{this.tela.requestPointerLock()?.catch?.(()=>{})}catch{}}ligarToque(){this.toque||(this.toque=!0,document.body.classList.add(`toque`),this.aoLigarToque())}botaoToque(e,t){let n=document.createElement(`button`);n.textContent=e,n.dataset.acao=t;let r=e=>{n.classList.toggle(`apertado`,e),t!==`giro`&&(this.botoes[t]=e)};n.addEventListener(`pointerdown`,e=>{e.preventDefault(),n.setPointerCapture(e.pointerId),t===`giro`&&this.aoAgir(`giro`),r(!0)});for(let e of[`pointerup`,`pointercancel`,`lostpointercapture`])n.addEventListener(e,()=>r(!1));this.areaBotoes.append(n)}tecla(e){let t=e.target;if(e.ctrlKey||e.metaKey||e.altKey||t.tagName===`TEXTAREA`||t.closest?.(`input, button`)&&(e.code.startsWith(`Arrow`)||e.code===`Space`)||this.pausado)return;let n=Object.keys(this.pref.teclas).find(t=>this.pref.teclas[t].includes(e.code));n&&e.preventDefault(),e.repeat||(this.teclas.add(e.code),n===`giro`||n===`recentrar`?this.aoAgir(n):e.code===`Escape`?this.aoAgir(`menu`):!n&&e.code===`KeyP`?this.aoAgir(`pausa`):!n&&e.code===`KeyO`?this.aoAgir(`painel`):!n&&e.code===`KeyM`?this.aoAgir(`modo`):!n&&e.code===`KeyF`&&this.aoAgir(`fera`))}soltar(){this.teclas.clear(),this.antes=[],this.botoes.asas=this.botoes.freio=!1,this.mouse.asas=this.mouse.freio=!1,this.direcional.id=this.olhar.id=-1,this.olharX=this.olharY=0,this.direcional.x=this.direcional.y=0,this.descansar()}descansar(){this.bola.style.transform=this.base.style.left=this.base.style.top=``,this.base.classList.remove(`ativo`)}apertar(e){let{x:t,y:n}=p9(e);if(e.pointerType===`mouse`){this.capturarMouse(),this.olhar={id:e.pointerId,x:t,y:n};return}e.preventDefault(),this.ligarToque();let r=this.pref.ajudas.camera||t>d9.largura/2===this.pref.direita;r&&this.direcional.id<0?(this.direcional={id:e.pointerId,x0:t,y0:n,x:0,y:0},this.base.style.left=`${t}px`,this.base.style.top=`${n}px`,this.bola.style.transform=``,this.base.classList.add(`ativo`)):!r&&this.olhar.id<0&&(this.olhar={id:e.pointerId,x:t,y:n})}mover(e){let t=p9(e),n=this.direcional;if(e.pointerId===n.id){let e=(t.x-n.x0)/h9,r=(t.y-n.y0)/h9,i=Math.hypot(e,r);i>1&&(e/=i,r/=i),n.x=e,n.y=-r,this.bola.style.transform=`translate(${e*h9}px, ${r*h9}px)`;return}let r=document.pointerLockElement===this.tela;e.pointerType===`mouse`&&r?(this.olharX+=e.movementX*.0025,this.olharY+=e.movementY*.0025):e.pointerId===this.olhar.id&&(this.olharX+=(t.x-this.olhar.x)*.005,this.olharY+=(t.y-this.olhar.y)*.005,this.olhar.x=t.x,this.olhar.y=t.y)}largar(e){e.pointerId===this.direcional.id&&(this.direcional.id=-1,this.direcional.x=this.direcional.y=0,this.descansar()),e.pointerId===this.olhar.id&&(this.olhar.id=-1)}ler(e){let t=e=>+!!this.pref.teclas[e].some(e=>this.teclas.has(e)),n=t(`direita`)-t(`esquerda`)+this.direcional.x,r=t(`cima`)-t(`baixo`)+this.direcional.y,i=t(`asas`)>0||this.botoes.asas||this.mouse.asas,a=Math.max(t(`freio`),this.botoes.freio||this.mouse.freio?1:0),o=[...navigator.getGamepads?.()??[]].find(e=>e?.connected);if(o){let t=e=>{let t=o.axes[e]??0,n=Math.abs(t);return n<.14?0:Math.sign(t)*(n-.14)/.86},s=e=>o.buttons[e]?.pressed??!1;n+=t(0)+ +!!s(15)-+!!s(14),r+=-t(1)+ +!!s(12)-+!!s(13);let c=this.pref.controle;i||=c.asas.some(s),a=Math.max(a,...c.freio.map(e=>o.buttons[e]?.value??0)),this.olharX+=t(2)*2.6*e,this.olharY+=t(3)*2*e;let l=o.buttons.map(e=>e.pressed),u=e=>l[e]&&this.antes.length>0&&!this.antes[e];c.giro.some(u)&&this.aoAgir(`giro`),c.recentrar.some(u)&&this.aoAgir(`recentrar`),u(9)&&this.aoAgir(`menu`),u(8)&&this.aoAgir(`painel`),this.antes=l}this.pref.cimaSobe||(r=-r);let s={comandos:{virar:c0(n,-1,1),subir:c0(r,-1,1),bater:i,frear:c0(a,0,1)},olharX:this.olharX,olharY:this.olharY};return this.olharX=this.olharY=0,s}},_9={cima:`Para cima`,baixo:`Para baixo`,esquerda:`Esquerda`,direita:`Direita`,asas:`Bater asas`,freio:`Freio`,giro:`Giro`,recentrar:`Recentrar câmera`},v9={cima:[`KeyW`,`ArrowUp`],baixo:[`KeyS`,`ArrowDown`],esquerda:[`KeyA`,`ArrowLeft`],direita:[`KeyD`,`ArrowRight`],asas:[`Space`],freio:[`KeyQ`],giro:[`KeyE`],recentrar:[`KeyR`]},y9={asas:[0,7],freio:[2,6],giro:[1,5],recentrar:[11]},b9=new Set([8,9,12,13,14,15]),x9=new Set([`Escape`,`F5`,`F11`,`F12`,`Tab`,`ControlLeft`,`ControlRight`,`AltLeft`,`AltRight`,`MetaLeft`,`MetaRight`]),S9={Space:`Espaço`,ArrowUp:`↑`,ArrowDown:`↓`,ArrowLeft:`←`,ArrowRight:`→`,Enter:`Enter`,ShiftLeft:`Shift esquerdo`,ShiftRight:`Shift direito`,Comma:`,`,Period:`.`,Semicolon:`Ç`,Backspace:`Apagar`},C9=[`A`,`B`,`X`,`Y`,`LB`,`RB`,`LT`,`RT`,`Select`,`Start`,`Analógico esq.`,`Analógico dir.`],w9=e=>S9[e]??e.replace(/^(Key|Digit)/,``).replace(/^Numpad/,`Num `),T9=e=>C9[e]??`Botão ${e}`;function E9(e,t,n){let r=e[t][0];if(r!==n){for(let i of Object.keys(e))i!==t&&e[i].includes(n)&&(e[i]=e[i].filter(e=>e!==n),e[i].length||(e[i]=[r]));e[t]=[n,...e[t].slice(1).filter(e=>e!==n)]}}var eS=`jogo-voo:1`,tS=[.5,.6,.7,.8,.9,1,1.1,1.2],nS=[1,.4,0],rS=[1,.4,0],iS=[1,3,0];function aS(e,t){Object.assign(e.ajudas,t);let n=t===E0;e.perdoes=n?3:1,e.circulosMaiores=n}function oS(e,t,n){if(t&&typeof t==`object`)for(let r of Object.keys(e)){let i=t[r];Array.isArray(i)&&i.length&&i.every(e=>typeof e===n)&&(e[r]=i)}}function sS(e){return Object.fromEntries(Object.entries(e).filter(([e,t])=>t!==o0[e]))}function cS(e){try{localStorage.setItem(eS,JSON.stringify({versao:2,...e,ajustes:sS(e.ajustes)}))}catch{}}var lS=`A fera`,uS=`${lS} me ajuda`;function dS(e){let t=Number(e.asas)+Number(e.freio)+Number(e.camera)+Number(e.giro);return t===0?`Eu conduzo`:t===4?uS:`Personalizado`}var fS={inicio:`Jogo de voo`,modo:`Modo e acessibilidade`,teclado:`Teclas`,controle:`Botões do controle`},pS=class{aoFechar=()=>{};aoMudar=()=>{};aoRecomecar=()=>{};aoAbrirPainel=()=>{};aberto=!1;raiz=document.createElement(`section`);titulo=document.createElement(`h1`);lista=document.createElement(`div`);texto=document.createElement(`p`);pagina=`inicio`;linhas=[];botoes=[];foco=0;secao=null;jaVoou=!1;capturando=null;capturaControle=!1;espera=0;apertados=[];pref;constructor(e,t){this.pref=t,this.raiz.className=`menu`,this.raiz.setAttribute(`role`,`dialog`),this.raiz.setAttribute(`aria-label`,`Menu`),this.raiz.hidden=!0,this.texto.className=`menu-ajuda`,this.texto.setAttribute(`aria-live`,`polite`),this.lista.className=`menu-lista`;let n=document.createElement(`div`);n.className=`menu-caixa`,n.append(this.titulo,this.lista,this.texto),this.raiz.append(n),e.append(this.raiz),addEventListener(`keydown`,e=>this.tecla(e),!0)}abrir(){this.aberto||(this.aberto=!0,this.raiz.hidden=!1,this.raiz.parentElement?.classList.add(`com-menu`),this.apertados=[],this.espera=.3,this.mostrar(`inicio`),this.lerControle(performance.now()))}fechar(e=!1){this.aberto&&(this.aberto=!1,this.jaVoou=!0,this.capturando=null,this.raiz.hidden=!0,this.raiz.parentElement?.classList.remove(`com-menu`),document.activeElement?.blur?.(),this.aoFechar(e))}mudou(){cS(this.pref),this.aoMudar(),this.atualizar()}mostrar(e,t=0){this.pagina=e,this.capturando=null,this.titulo.textContent=e===`inicio`&&this.jaVoou?`Pausa`:fS[e],e!==`modo`&&(this.secao=null),this.linhas=this.recolher(this.criarLinhas(e)),this.botoes=this.linhas.map((e,t)=>{let n=document.createElement(`button`);n.className=`menu-linha${e.destaque?` destaque`:``}${e.secao?` secao`:``}${e.dentro?` dentro`:``}`,e.secao&&n.setAttribute(`aria-expanded`,String(this.secao===e.nome));let r=document.createElement(`span`);if(r.textContent=e.nome,n.append(r),e.cartao){n.className=`menu-modo`;let t=document.createElement(`small`);t.textContent=e.cartao.texto,n.append(t)}return e.valor&&n.append(document.createElement(`output`)),n.addEventListener(`click`,()=>{this.focar(t);let e=this.linhas[t];e.escolher?e.escolher():e.mudar(1)}),n.addEventListener(`focus`,()=>{this.foco=t,this.atualizar()}),n});let n=this.botoes.filter((e,t)=>this.linhas[t].cartao);if(n.length){let e=e=>Object.assign(document.createElement(`h2`),{textContent:e}),t=document.createElement(`div`);t.className=`menu-modos`,t.append(...n),this.lista.replaceChildren(this.botoes[0],e(`Quem conduz`),t,e(`Ajustes`),...this.botoes.slice(1+n.length))}else this.lista.replaceChildren(...this.botoes);this.lista.scrollTop=0,this.focar(t),this.atualizar()}recolher(e){let t=[],n=null;for(let r of e){if(r.grupo){let e=n=r.grupo;t.push({nome:e,secao:!0,valor:()=>this.secao===e?`▴`:`▾`,mudar:t=>{this.secao=t>0&&this.secao!==e?e:null,this.mostrar(this.pagina);let n=this.linhas.findIndex(t=>t.nome===e);this.focar(n),this.secao&&this.botoes[n].scrollIntoView({block:`start`})},ajuda:()=>this.secao===e?`Esquerda fecha.`:`Direita ou toque abre as opções.`})}n?n===this.secao&&t.push({...r,dentro:!0}):t.push(r)}return t}andar(e){let t=this.linhas.length,n=!!this.linhas[this.foco].cartao,r=(this.foco+e+t)%t;if(n)for(;this.linhas[r].cartao;)r=(r+e+t)%t;else if(this.linhas[r].cartao){let e=this.linhas.findIndex(e=>e.cartao?.escolhido());r=e>=0?e:this.linhas.findIndex(e=>e.cartao)}this.focar(r)}focar(e){this.foco=(e+this.linhas.length)%this.linhas.length,this.botoes[this.foco].focus(),this.botoes[this.foco].scrollIntoView({block:`nearest`})}atualizar(){this.linhas.forEach((e,t)=>{let n=this.botoes[t]?.querySelector(`output`);n&&e.valor&&(n.textContent=e.valor()),e.cartao&&this.botoes[t].setAttribute(`aria-pressed`,String(e.cartao.escolhido()))}),this.capturando||(this.texto.textContent=this.linhas[this.foco]?.ajuda?.()??``)}criarLinhas(e){let t=this.pref,n=(e,t,n,r)=>({nome:e,valor:()=>t()?`Ligado`:`Desligado`,mudar:()=>(n(!t()),this.mudou()),ajuda:()=>r}),r=(e,t,n)=>({nome:e,valor:()=>`›`,mudar:e=>e>0&&this.mostrar(t),ajuda:()=>n}),i=(e,t)=>({nome:`‹ Voltar`,mudar:()=>this.mostrar(e,t)});if(e===`inicio`)return[{nome:this.jaVoou?`Continuar`:`Voar`,destaque:!0,mudar:e=>e>0&&this.fechar(),ajuda:()=>u9()?`Toque para começar o voo.`:`Direita, Enter ou A começa o voo.`},...this.jaVoou?[{nome:`Recomeçar`,mudar:e=>e>0&&(this.aoRecomecar(),this.fechar()),ajuda:()=>`Volta à largada, zera os pontos e sorteia outro conjunto de ventos.`}]:[],{nome:`Modo e acessibilidade`,valor:()=>`${dS(t.ajudas)} ›`,mudar:e=>e>0&&this.mostrar(`modo`),ajuda:()=>`Quem conduz o voo, ajudas, ritmo do jogo e menos efeitos.`},{nome:`Fera`,valor:()=>m7[t.fera],mudar:()=>(t.fera=t.fera===`harpia`?`pterossauro`:`harpia`,this.mudou()),ajuda:()=>`Muda só o desenho; o voo é o mesmo. ${u9()?`Em voo, o botão com o nome dela`:`Em voo, a tecla F ou o botão com o nome dela`} troca na hora.`},n(`Minimapa`,()=>t.minimapa,e=>t.minimapa=e,`Mostra a baía vista de cima. A seta é a fera, e o que está à frente dela fica para cima.`),n(`Contador de quadros`,()=>t.quadros,e=>t.quadros=e,`Mostra os quadros por segundo dos últimos 30 s de voo. Zera ao trocar de fera, para comparar no mesmo trecho. Em voo, um toque nele copia os números.`),n(`Círculos`,()=>t.circulos,e=>t.circulos=t.vento=e,`Os numerados formam uma sequência sorteada, um por vez, até o 10. Cada um vale mais que o anterior. Os de anel em pedaços são livres. Passar girando vale mais.`),n(`Túneis de vento`,()=>t.vento,e=>t.vento=e,`Entre pelo lado mais aberto, no sentido dos riscos brancos: o vento acelera e guia. Para sair, é só virar. Ligam junto com os círculos.`),{nome:`Ao bater`,valor:()=>t.batidaFirme?`Firme`:`Suave`,mudar:()=>(t.batidaFirme=!t.batidaFirme,this.mudou()),ajuda:()=>t.batidaFirme?`Também volta ao último ponto seguro.`:`Perde velocidade, altura e os pontos em jogo, e segue.`},r(`Teclas`,`teclado`,`Trocar as teclas do teclado. No mouse, o botão esquerdo bate asas, o direito freia e a roda gira.`),r(`Botões do controle`,`controle`,`Trocar os botões do controle.`),{nome:`Som`,valor:()=>t.som===0?`Desligado`:t.som<1?`Baixo`:`Normal`,mudar:e=>{t.som=rS[(rS.indexOf(t.som)+e+rS.length)%rS.length],this.mudou()},ajuda:()=>`Ar, água, pedra, batida, pontos e círculos. O que o som avisa também aparece na tela.`},...u9()?[{nome:`Direcional`,valor:()=>t.direita?`À direita`:`À esquerda`,mudar:()=>(t.direita=!t.direita,this.mudou()),ajuda:()=>`De que lado fica o direcional. Os botões vão para o outro lado. Com a câmera automática, dá para dirigir de qualquer parte da tela.`},{nome:`Tela no celular`,valor:()=>t.telaDeitada?`Deitada`:`Livre`,mudar:()=>(t.telaDeitada=!t.telaDeitada,this.mudou()),ajuda:()=>`Deitada: segure o celular de lado. Livre: o jogo segue a posição do aparelho, inclusive em pé.`}]:[],{nome:`Ajuste fino do voo`,valor:()=>`›`,mudar:e=>{e<0||(this.fechar(),this.aoAbrirPainel())},ajuda:()=>`Velocidade, peso, curva e câmera, com o voo em andamento. Atalho: P.`}];if(e===`modo`){let e=(e,n)=>{aS(t,e),this.focar(n),this.mudou()},r=(n,r,i,a)=>({nome:n,cartao:{texto:a,escolhido:()=>dS(t.ajudas)===n},escolher:()=>e(r,i),mudar:t=>t<0?e(T0,1):e(E0,2),ajuda:()=>dS(t.ajudas)===`Personalizado`?`Suas ajudas estão personalizadas. Escolher um modo refaz as quatro automáticas.`:`O modo liga ou desliga as ajudas automáticas e escolhe os perdões e o tamanho dos círculos. Abaixo, dá para mudar cada um.`}),a=(e,t,n)=>e[(e.indexOf(t)+n+e.length)%e.length];return[i(`inicio`,1),r(`Eu conduzo`,T0,1,`Você cuida das asas, do freio, do giro e da câmera.`),r(uS,E0,2,`Só um direcional. ${lS} cuida do resto.`),{...n(`Asas automáticas`,()=>t.ajudas.asas,e=>t.ajudas.asas=e,`${lS} bate as asas quando você sobe ou está lento.`),grupo:`Ajudas no voo`},n(`Freio automático`,()=>t.ajudas.freio,e=>t.ajudas.freio=e,`Freia sozinho em curvas fechadas e rápidas.`),n(`Câmera automática`,()=>t.ajudas.camera,e=>t.ajudas.camera=e,`A câmera acompanha o voo sem precisar de comando.`),n(`Giro automático`,()=>t.ajudas.giro,e=>t.ajudas.giro=e,`Gira sozinho em frestas, no meio dos círculos e, de vez em quando, em uma curva fechada bem longa.`),n(`Desvio assistido`,()=>t.desvio,e=>t.desvio=e,`Ajuda a virar quando há uma pedra à frente.`),{nome:`Ritmo do jogo`,valor:()=>`${Math.round(t.ritmo*100)}%`,mudar:e=>(t.ritmo=a(tS,t.ritmo,e),this.mudou()),ajuda:()=>`Deixa tudo mais lento ou mais rápido, com o mesmo voo. Menos ritmo dá mais tempo para reagir.`},{grupo:`Ajudas nos círculos`,nome:`Perdões na sequência`,valor:()=>t.perdoes===0?`Sem limite`:String(t.perdoes),mudar:e=>(t.perdoes=a(iS,t.perdoes,e),this.mudou()),ajuda:()=>`Quantas vezes dá para errar um círculo numerado e seguir. Ele volta mais perto e mais fácil, valendo o mesmo.`},{...n(`Círculos maiores`,()=>t.circulosMaiores,e=>t.circulosMaiores=e,`Círculos até uma vez e meia maiores.`)},n(`Atração até os círculos`,()=>t.atracao,e=>t.atracao=e,`Um empurrão leve para o centro do círculo à frente.`),{grupo:`Conforto`,...n(`Reduzir efeitos`,()=>t.reduzir,e=>t.reduzir=e,`Menos partículas e linhas, sem tremor nem abertura brusca da imagem. O voo e os pontos não mudam.`)},{nome:`Linhas de velocidade`,valor:()=>({1:`Normais`,.4:`Reduzidas`,0:`Desligadas`})[t.linhas]??`Normais`,mudar:e=>(t.linhas=a(nS,t.linhas,e),this.mudou()),ajuda:()=>`Riscos de vento em volta da tela.`},n(`Reflexo do sol na lente`,()=>t.reflexo,e=>t.reflexo=e,`Raios e manchas de luz quando o sol está no quadro.`),n(`Tremor da câmera`,()=>t.tremor,e=>t.tremor=e,`A câmera treme ao bater.`),n(`Câmera dinâmica`,()=>t.abertura,e=>t.abertura=e,`A câmera abre, recua e inclina com a velocidade. Desligue se causar enjoo.`),n(`Para cima sobe`,()=>t.cimaSobe,e=>t.cimaSobe=e,`Desligado: para cima mergulha e para baixo sobe.`)]}let a=e===`teclado`,o=a?t.teclas:t.controle,s=e=>a?w9(e):T9(e),c=Object.keys(a?v9:y9);return[i(`inicio`,a?7:8),...c.map(e=>({nome:_9[e],valor:()=>o[e].map(s).join(` ou `),mudar:t=>{t<0||(this.capturaControle=!a,this.texto.textContent=a?`Aperte a nova tecla para "${_9[e]}". Esc cancela.`:`Aperte o novo botão para "${_9[e]}". Start cancela.`,this.raiz.classList.add(`capturando`),this.capturando=t=>{E9(o,e,t),this.mudou()})},ajuda:()=>a?`Enter ou direita, depois a nova tecla.`:`A ou direita, depois o novo botão.`})),{nome:`Voltar ao padrão`,mudar:e=>{e<0||(Object.assign(o,structuredClone(a?v9:y9)),this.mudou())},ajuda:()=>`Todos voltam ao que eram.`}]}terminarCaptura(e){let t=this.capturando;this.capturando=null,this.raiz.classList.remove(`capturando`),e!==null&&t?.(e),this.atualizar()}voltarUm(){this.pagina===`inicio`?this.jaVoou&&this.fechar(!0):this.linhas[0].mudar(1)}tecla(e){if(!this.aberto||e.ctrlKey||e.metaKey||e.altKey)return;if(this.capturando){if(e.preventDefault(),e.stopPropagation(),e.repeat)return;e.code===`Escape`?this.terminarCaptura(null):!this.capturaControle&&!x9.has(e.code)&&this.terminarCaptura(e.code);return}let t={ArrowUp:()=>this.andar(-1),ArrowDown:()=>this.andar(1),ArrowLeft:()=>this.linhas[this.foco].mudar(-1),ArrowRight:()=>this.linhas[this.foco].mudar(1),Escape:()=>this.voltarUm()};Object.assign(t,{KeyW:t.ArrowUp,KeyS:t.ArrowDown,KeyA:t.ArrowLeft,KeyD:t.ArrowRight});let n=t[e.code];n&&(e.preventDefault(),!e.repeat||e.code!==`Escape`&&!this.linhas[this.foco].destaque)&&n(),e.code!==`Tab`&&e.stopPropagation()}antes=0;lerControle=e=>{if(!this.aberto)return;let t=Math.min(.1,(e-this.antes)/1e3);this.antes=e,this.espera-=t;let n=[...navigator.getGamepads?.()??[]].find(e=>e?.connected);if(n){let e=!this.apertados.length,t=n.buttons.map((t,n)=>t.pressed&&!e&&!this.apertados[n]);this.apertados=n.buttons.map(e=>e.pressed);let r=Math.abs(n.axes[0])>.55?Math.sign(n.axes[0]):Number(n.buttons[15]?.pressed??0)-Number(n.buttons[14]?.pressed??0),i=Math.abs(n.axes[1])>.55?Math.sign(n.axes[1]):Number(n.buttons[13]?.pressed??0)-Number(n.buttons[12]?.pressed??0);if(this.capturando){if(t[9])this.terminarCaptura(null);else if(this.capturaControle){let e=t.findIndex((e,t)=>e&&!b9.has(t));e>=0&&this.terminarCaptura(e)}this.espera=.3}else t[0]?this.botoes[this.foco].click():t[1]||t[9]?this.voltarUm():!r&&!i?this.espera=Math.min(this.espera,e?.3:0):this.espera<=0&&(this.espera=.28,i?this.andar(i):this.linhas[this.foco].mudar(r))}this.aberto&&requestAnimationFrame(this.lerControle)}},mS=(e,t,n=``)=>{let r=document.createElement(e);return r.className=t,r.textContent=n,r},hS=class{aoPedirMenu=()=>{};aoPedirPausa=()=>{};aoPedirPainel=()=>{};aoRecentrar=()=>{};aoTrocarFera=()=>{};fera;numeros=mS(`div`,`numeros`);folego=mS(`div`,`folego`);barra=mS(`div`,``);dica=mS(`div`,`dica`);pontos=mS(`div`,`pontos`);total=mS(`div`,`total`,`0`);sequencia=mS(`div`,`sequencia`);emJogo=mS(`div`,`em-jogo`);emJogoBarra=mS(`i`,``);guardadoResta=0;aviso=mS(`div`,`aviso`);recentrar=mS(`button`,`recentrar`,`Recentrar câmera`);raspa=mS(`div`,`raspa`);raspaVezes=mS(`b`,``);raspaBarra=mS(`i`,``);raspaPontos=mS(`span`,``);raspaResta=0;naSequencia=0;batidas=0;relogio=0;some=0;avisoResta=0;multiplicador=1;toques=0;guardado=0;mostrado=0;constructor(e){let t=mS(`div`,`topo`),n=(e,n)=>{let r=mS(`button`,``,e);return r.addEventListener(`click`,()=>(n(),r.blur())),t.append(r),r};this.fera=n(`Fera`,()=>this.aoTrocarFera()),n(`Menu`,()=>this.aoPedirMenu()),n(`Ajustes`,()=>this.aoPedirPainel());let r=n(``,()=>this.aoPedirPausa());r.className=`botao-pausa`,r.setAttribute(`aria-label`,`Pausar`),this.recentrar.addEventListener(`click`,()=>(this.aoRecentrar(),this.recentrar.blur())),this.folego.setAttribute(`aria-label`,`Fôlego`),this.folego.append(this.barra),this.emJogo.append(this.emJogoBarra),this.pontos.append(mS(`small`,``,`Total`),this.total,this.sequencia,this.emJogo);let i=mS(`div`,`raspa-barra`);i.append(this.raspaBarra),this.raspa.append(mS(`small`,``,`Raspando`),this.raspaVezes,i,this.raspaPontos),e.append(this.raspa,this.pontos,this.aviso,this.recentrar,t,this.numeros,this.folego,this.dica)}mostrarModo(e,t){this.fera.textContent=e.fera===`harpia`?`Harpia`:`Ptero`,this.fera.setAttribute(`aria-label`,`Trocar de fera. Agora: ${m7[e.fera]}`);let n=e.ajudas,r=t=>`${w9(e.teclas[t][0])} ou ${T9(e.controle[t][0])}`,i=[dS(n),e.cimaSobe?`Para cima: sobe`:`Para baixo: sobe`];i.push(`Asa na pedra: pontos. Corpo na pedra: batida`),t?(i.push(`Arraste o dedo para dirigir`),n.camera||i.push(e.direita?`Lado esquerdo: câmera`:`Lado direito: câmera`)):(n.asas||i.push(`Clique esquerdo, ${r(`asas`)}: asas`),n.freio||i.push(`Clique direito, ${r(`freio`)}: freio`),n.giro||i.push(`Roda do mouse, ${r(`giro`)}: giro (na curva, fecha mais)`),n.camera||i.push(`Mouse ou analógico direito: câmera`,`${w9(e.teclas.recentrar[0])}: recentrar`),i.push(`P: pausa`,`Esc ou Start: menu`)),this.dica.replaceChildren(...i.map(e=>mS(`span`,``,e))),this.dica.classList.remove(`sumir`),this.some=10}avisar(e,t=1.8){this.aviso.textContent=e,this.avisoResta=t}animar(e,t){e.classList.remove(t),e.offsetWidth,e.classList.add(t)}mostrarRaspa(e,t,n,r){e.rendendo>.05&&(this.raspaResta=.7),this.raspaResta=e.sequencia>0?this.raspaResta-r:0;let i=this.raspaResta>0;if(this.raspa.classList.toggle(`visivel`,i),!i)return;let a=Math.min(d9.largura-70,Math.max(70,t)),o=Math.min(d9.altura-30,Math.max(150,n));this.raspa.style.transform=`translate(${a.toFixed(1)}px, ${o.toFixed(1)}px) translate(-50%, -100%)`,this.raspaVezes.textContent=`x${e.multiplicador}`,this.raspaPontos.textContent=`+${Math.round(e.sequencia)}`,this.raspaBarra.style.transform=`scaleX(${e.progresso.toFixed(3)})`}atualizar(e,t,n,r,i,a){if(this.mostrarRaspa(t,r,i,a),e.batidas!==this.batidas&&(this.batidas=e.batidas,this.avisar(this.naSequencia>=1?`Bateu: perdeu os ${Math.round(this.naSequencia)} em jogo`:`Bateu`)),e.toquesAgua!==this.toques&&(this.toques=e.toquesAgua,this.naSequencia>=1&&this.avisar(`Tocou a água: perdeu os ${Math.round(this.naSequencia)} em jogo`)),this.naSequencia=t.sequencia,this.recentrar.classList.toggle(`visivel`,n),this.some>0&&(this.some-=a)<=0&&this.dica.classList.add(`sumir`),this.avisoResta-=a,this.avisoResta<=0&&e.vento>.03&&this.avisar(`O vento te leva de volta`,.4),this.aviso.classList.toggle(`visivel`,this.avisoResta>0),this.barra.style.transform=`scaleX(${e.folego.toFixed(3)})`,this.folego.classList.toggle(`cansado`,e.cansado),this.folego.classList.toggle(`cheio`,e.folego>=1),t.multiplicador>this.multiplicador&&(this.animar(this.sequencia,`pulsar`),this.animar(this.raspaVezes,`pulsar`)),this.multiplicador=t.multiplicador,t.total>this.guardado&&(this.sequencia.textContent=`✓ ${Math.round(t.total-this.guardado)} guardados`,this.guardado=t.total,this.guardadoResta=1.6,this.animar(this.sequencia,`guardar`),this.animar(this.total,`receber`)),this.mostrado+=(t.total-this.mostrado)*(1-Math.exp(-a/.25)),this.guardadoResta=t.sequencia>0?0:this.guardadoResta-a,this.emJogo.classList.toggle(`visivel`,t.sequencia>=1),this.emJogoBarra.style.transform=`scaleX(${t.restaGuardar.toFixed(3)})`,this.relogio+=a,this.relogio<.08)return;this.relogio=0,this.total.textContent=Math.round(this.mostrado).toLocaleString(`pt-BR`);let o=Math.round(t.sequencia);o>0&&(this.sequencia.textContent=`${o} em jogo${t.multiplicador>1?`  x${t.multiplicador}`:``}`),this.sequencia.classList.toggle(`visivel`,o>0||this.guardadoResta>0),this.sequencia.classList.toggle(`rendendo`,t.rendendo>0),this.numeros.textContent=`${Math.round(e.velocidade*3.6)} km/h   ${Math.round(e.posicao.y)} m`}},gS=class{raiz=document.createElement(`aside`);redesenhar=[];constructor(e,t){this.raiz.className=`painel`,this.raiz.hidden=!0,e.append(this.raiz);let n=this.elemento(`div`,`painel-topo`);n.append(this.elemento(`h2`,``,`Ajuste fino do voo`),this.botao(`Fechar`,()=>this.alternar()));let r=this.elemento(`div`,`lista`);for(let[e,n]of s0){let i=this.elemento(`label`,`linha`),a=this.elemento(`output`,``),o=document.createElement(`input`);Object.assign(o,{type:`range`,min:String(n.min),max:String(n.max),step:String(n.passo)}),o.addEventListener(`input`,()=>{t.ajustes[e]=Number(o.value),a.textContent=o.value,i.classList.toggle(`mudado`,t.ajustes[e]!==o0[e]),cS(t)}),o.addEventListener(`pointerup`,()=>o.blur()),i.append(this.elemento(`span`,``,n.nome),a,o),r.append(i),this.redesenhar.push(()=>{o.value=String(t.ajustes[e]),a.textContent=String(t.ajustes[e]),i.classList.toggle(`mudado`,t.ajustes[e]!==o0[e])})}let i=document.createElement(`textarea`);i.readOnly=!0,i.hidden=!0,i.setAttribute(`aria-label`,`Valores para copiar`);let a=this.elemento(`div`,`painel-rodape`),o=this.botao(`Copiar valores`,async()=>{i.value=JSON.stringify(t.ajustes,null,2);let e=!1;try{await navigator.clipboard.writeText(i.value),e=!0}catch{i.hidden=!1,i.select(),e=document.execCommand(`copy`)}o.textContent=e?`Copiado`:`Copie o texto abaixo`,setTimeout(()=>o.textContent=`Copiar valores`,1800)}),s=this.botao(`Voltar ao padrão`,()=>{Object.assign(t.ajustes,o0),cS(t),this.atualizar()});a.append(o,s),this.raiz.append(n,r,a,i),this.atualizar()}get aberto(){return!this.raiz.hidden}alternar(){this.raiz.hidden=!this.raiz.hidden,this.raiz.parentElement?.classList.toggle(`com-painel`,this.aberto)}atualizar(){for(let e of this.redesenhar)e()}elemento(e,t,n=``){let r=document.createElement(e);return t&&(r.className=t),r.textContent=n,r}botao(e,t){let n=document.createElement(`button`);return n.textContent=e,n.addEventListener(`click`,e=>{t(),e.detail>0&&n.blur()}),n}},_S=56,vS=class{ctx=null;geral;soprado;sopros=[];raspa;ar;asa=0;leve;antigo=!1;limpo;velho;saida;corrente=0;queda=0;ladoQueda=0;girando=!1;macio;arCalmo;arRapido;agua;cachoeira;freio;pulsoFreio;ruido;multiplicador=1;batidas=0;guardados=0;toques=0;emJogo=0;constructor(){for(let e of[`pointerup`,`keydown`])addEventListener(e,()=>this.ligar(),!0)}ligar(){if(this.ctx){this.ctx.state===`suspended`&&this.ctx.resume().catch(()=>{});return}if(typeof AudioContext>`u`)return;let e=this.ctx=new AudioContext;this.geral=e.createGain(),this.geral.gain.value=0,this.limpo=e.createGain(),this.velho=e.createGain(),this.limpo.gain.value=+!this.antigo,this.velho.gain.value=+!!this.antigo,this.soprado=e.createGain(),this.soprado.gain.value=0,this.leve=e.createGain(),this.leve.gain.value=0,this.leve.connect(this.limpo),this.envelhecer(e,this.leve,this.velho,1100),this.saida=this.criarTrava(e);let t=e.createGain();t.gain.value=.5,this.limpo.connect(t),this.velho.connect(t),t.connect(this.saida).connect(e.destination),this.geral.connect(this.limpo),this.soprado.connect(this.limpo),this.envelhecer(e,this.geral,this.velho,2600),this.envelhecer(e,this.soprado,this.velho,850);let n=this.ruido=e.createBuffer(1,e.sampleRate*2,e.sampleRate),r=n.getChannelData(0);for(let e=0;e<r.length;e++)r[e]=Math.random()*2-1;let i=(t,r,i=this.soprado,a=n)=>{let o=e.createBufferSource();o.buffer=a,o.loop=!0;let s=e.createBiquadFilter();s.type=`bandpass`,s.Q.value=t;let c=e.createGain();c.gain.value=0;let l=e.createStereoPanner();return o.connect(s).connect(c).connect(l).connect(i),o.start(0,r),{filtro:s,ganho:c,lado:l}};this.ar=e.createGain(),this.ar.connect(this.soprado),this.macio=this.criarRuidoMacio(e),this.arCalmo=i(.3,.2,this.ar,this.macio),this.arRapido=i(.5,2.7,this.ar,this.macio),this.agua=i(.4,1.3,this.leve,this.macio),this.cachoeira=i(.35,4.1,this.soprado,this.macio);let a=e.createGain();a.gain.value=.54,a.connect(this.soprado);let o=e.createOscillator();o.frequency.value=12,this.pulsoFreio=o;let s=e.createGain();s.gain.value=.46,o.connect(s).connect(a.gain),o.start(),this.freio=i(.9,3.4,a,this.macio);let c=e.createBufferSource();c.buffer=this.criarPedra(e),c.loop=!0;let l=e.createGain();l.gain.value=0;let u=e.createStereoPanner(),d=t=>{let[n,r]=[0,1].map(()=>{let t=e.createBiquadFilter();return t.type=`lowpass`,t.frequency.value=800,t.Q.value=.5,t});return n.connect(r).connect(t),n},f=d(this.soprado);this.sopros=[i(.8,0,f,this.macio),i(.8,1,f,this.macio)],c.connect(d(l)),l.connect(u).connect(this.soprado),c.start(),this.raspa={fonte:c,ganho:l,lado:u}}criarTrava(e){let t=e.createWaveShaper(),n=new Float32Array(8193);for(let e=0;e<n.length;e++){let t=(e/(n.length-1)*2-1)*2,r=Math.abs(t);n[e]=Math.sign(t)*(r<.7?r:.7+.25*Math.tanh((r-.7)/.25))}return t.curve=n,t}envelhecer(e,t,n,r){let i=e.createGain();i.gain.value=.5;let a=e.createGain();a.gain.value=2;let o=t=>{let n=e.createBiquadFilter();return n.type=`lowpass`,n.frequency.value=t,n},s=e.createWaveShaper(),c=new Float32Array(16385);for(let e=0;e<c.length;e++){let t=e/(c.length-1)*2-1;c[e]=t*.35+Math.round(t*_S)/_S*.65}s.curve=c,t.connect(o(r*1.45)).connect(i).connect(s).connect(o(r)).connect(o(r*1.3)).connect(a).connect(n)}criarPedra(e){let t=e.sampleRate,n=t*3,r=e.createBuffer(1,n,t),i=r.getChannelData(0);for(let e=0;e<210;e++){let e=Math.floor(Math.random()*n),r=130+Math.random()**2*430,a=.012+Math.random()*.03,o=.1+Math.random()**3*.45,s=Math.floor(a*6*t);for(let c=0;c<s;c++){let s=c/t;i[(e+c)%n]+=o*Math.min(1,s/.005)*Math.exp(-s/a)*Math.sin(2*Math.PI*r*s)}}return r}atualizar(e,t,n,r,i){let a=this.ctx,o=t.multiplicador>this.multiplicador;this.multiplicador=t.multiplicador;let s=e.batidas>this.batidas;this.batidas=e.batidas;let c=e.toquesAgua>this.toques&&this.emJogo>=1;this.toques=e.toquesAgua,this.emJogo=t.sequencia;let l=t.total>this.guardados;if(this.guardados=t.total,!a||a.state!==`running`)return;let u=a.currentTime,d=Math.cos(n)*.9;for(let e of[this.geral,this.soprado,this.leve])e.gain.setTargetAtTime(i?0:r*2,u,.05);let f=this.antigo?.6:1;this.limpo.gain.setTargetAtTime(+!this.antigo,u,.08),this.velho.gain.setTargetAtTime(+!!this.antigo,u,.08);let p=u0(.02,.6,e.rapidez),m=.8+.13*Math.sin(u*.9)+.07*Math.sin(u*2.3),h=.75+.17*Math.sin(u*1.7)+.08*Math.sin(u*3.9),g=(e,t,n)=>{e.ganho.gain.setTargetAtTime(t,u,.12),e.filtro.frequency.setTargetAtTime(n,u,.12)};g(this.arCalmo,(.16-p*.05)*m,150+40*m);let _=this.corrente;g(this.arRapido,(p*.42+_*.35)*h,(230+e.rapidez*330*h+_*110*Math.sin(u*5))*f),g(this.agua,e.rasanteNaAgua*(this.antigo?.32:.5),(1500+e.rapidez*500)*(this.antigo?.46:1)),g(this.cachoeira,this.queda*.62,190+this.queda*190),this.cachoeira.lado.pan.setTargetAtTime(this.ladoQueda*.6,u,.1);let v=u0(.5,1.5,e.velocidade/e.ajustes.velocidade);g(this.freio,e.freio*(.25+v*.75)*.9,80+v*130),e.freio>.05?this.pulsoFreio.frequency.setTargetAtTime(3+10*v,u,.18):this.pulsoFreio.frequency.setTargetAtTime(3+10*v,u,.03),this.sopros.forEach((t,n)=>{let r=e.pertoAsas[n];t.ganho.gain.setTargetAtTime(r*r*.3,u,.04),t.filtro.frequency.setTargetAtTime(130+r*130,u,.05),t.lado.pan.setTargetAtTime(n===0?-d:d,u,.05)});let y=t.rendendo>0?e.raspando:0;if(this.raspa.ganho.gain.setTargetAtTime(y*.38,u,.04),this.raspa.fonte.playbackRate.setTargetAtTime(.85+e.rapidez*.45,u,.1),this.ar.gain.setTargetAtTime(1-y*.6,u,.12),this.raspa.lado.pan.setTargetAtTime(e.ladoToque*d*.75,u,.05),i)return;let b=Math.floor((e.faseAsa-.5)/(Math.PI*2));b!==this.asa&&e.batendo&&this.lufada(),this.asa=b,e.giro>0&&!this.girando&&this.giro(-e.ladoGiro*d,e.ladoGiro*d),this.girando=e.giro>0,s?this.batida():c?(this.nota(165,0,.14),this.nota(110,.1,.14)):l&&this.nota(196,0,.1),o&&this.nota(330*2**([0,0,2,4,7][Math.min(4,t.multiplicador-1)]/12))}circulo(e,t){if(this.ctx?.state!==`running`)return;let n=[0,2,4,7,9,12],r=e=>440*2**(n[Math.min(5,Math.max(0,e))]/12),i=e-1;this.nota(r(i),0,.2),this.nota(r(i)*1.5,.07,.1),t&&[0,2,3,5].forEach((e,t)=>this.nota(r(e),.18+t*.1,.18))}sequencia(e,t){if(this.ctx?.state!==`running`)return;let n=e=>330*2**([0,2,4,7,9,12,14,16,19,21,24][e]/12);this.nota(n(e-1),0,.2),this.nota(n(e-1)*1.5,.07,.08),t&&[[10,.2],[8,.36],[7,.52],[5,.72],[3,.92],[5,1.2],[0,1.2]].forEach(([e,t])=>this.nota(n(e),t,.17))}respingo(e,t){let n=this.ctx;if(n?.state!==`running`)return;let r=n.currentTime,i=n.createStereoPanner();i.pan.value=e*.6,i.connect(this.geral);let a=(t?680:980)*(.88+Math.random()*.26),o=n.createOscillator();o.frequency.setValueAtTime(a,r),o.frequency.exponentialRampToValueAtTime(a*(t?1.9:.6),r+.1);let s=n.createGain();s.gain.setValueAtTime(0,r),s.gain.linearRampToValueAtTime(.11,r+.008),s.gain.exponentialRampToValueAtTime(.001,r+.24),o.connect(s).connect(i),o.start(r),o.stop(r+.26);let c=n.createBufferSource();c.buffer=this.macio;let l=n.createBiquadFilter();l.type=`lowpass`,l.frequency.value=700;let u=n.createGain();u.gain.setValueAtTime(0,r),u.gain.linearRampToValueAtTime(.3,r+.012),u.gain.exponentialRampToValueAtTime(.001,r+.2),c.connect(l).connect(u).connect(i),c.start(r,Math.random()*4),c.stop(r+.22)}chamado(e,t,n){let r=this.ctx;if(r?.state!==`running`)return;let i=r.currentTime,a=r.createStereoPanner();a.pan.value=e*.7;let o=r.createBiquadFilter();o.type=`lowpass`,o.frequency.value=1500+n*1500,o.connect(a).connect(this.geral);let s=(820+t*3%8*38)*(.97+Math.random()*.06),c=r.createOscillator();c.frequency.setValueAtTime(s,i),c.frequency.exponentialRampToValueAtTime(s*1.4,i+.1),c.frequency.exponentialRampToValueAtTime(s*.85,i+.3);let l=r.createGain();l.gain.setValueAtTime(0,i),l.gain.linearRampToValueAtTime(.085*n,i+.03),l.gain.exponentialRampToValueAtTime(8e-4,i+.3),c.connect(l).connect(o),c.start(i),c.stop(i+.32)}criarRuidoMacio(e){let t=e.sampleRate,n=t*5,r=Math.floor(t*.5),i=new Float32Array(n+r),[a,o,s]=[0,0,0];for(let e=0;e<i.length;e++){let t=Math.random()*2-1;a=.99765*a+t*.099,o=.963*o+t*.2965,s=.57*s+t*1.0527,i[e]=(a+o+s*.35)*.16}let c=e.createBuffer(1,n,t),l=c.getChannelData(0);for(let e=0;e<n;e++){let t=e<r?e/r:1;l[e]=e<r?i[e]*Math.sqrt(t)+i[n+e]*Math.sqrt(1-t):i[e]}return c}giro(e,t){let n=this.ctx,r=n.currentTime,i=n.createStereoPanner();i.pan.setValueAtTime(e,r),i.pan.linearRampToValueAtTime(t,r+.75),i.connect(this.soprado),[0,.3].forEach((e,t)=>{let a=r+e,o=n.createBufferSource();o.buffer=this.macio;let s=n.createBiquadFilter();s.type=`bandpass`,s.Q.value=1.8,s.frequency.setValueAtTime(220,a),s.frequency.exponentialRampToValueAtTime(t?950:720,a+.17),s.frequency.exponentialRampToValueAtTime(200,a+.48);let c=n.createGain();c.gain.setValueAtTime(0,a),c.gain.linearRampToValueAtTime(t?1:.8,a+.15),c.gain.exponentialRampToValueAtTime(.001,a+.5),o.connect(s).connect(c).connect(i),o.start(a,Math.random()*3),o.stop(a+.55)})}lufada(){let e=this.ctx,t=e.currentTime,n=e.createBufferSource();n.buffer=this.ruido,n.playbackRate.value=.9+Math.random()*.2;let r=e.createBiquadFilter();r.type=`lowpass`,r.Q.value=1.5;let i=this.antigo?1.3:1;r.frequency.setValueAtTime(110*i,t),r.frequency.exponentialRampToValueAtTime(480*i,t+.11),r.frequency.exponentialRampToValueAtTime(90*i,t+.36);let a=e.createGain();a.gain.setValueAtTime(0,t),a.gain.linearRampToValueAtTime(.7,t+.1),a.gain.exponentialRampToValueAtTime(.001,t+.38),n.connect(r).connect(a).connect(this.soprado),n.start(t,Math.random()),n.stop(t+.4)}batida(){let e=this.ctx,t=e.currentTime,n=e.createOscillator(),r=e.createGain();n.frequency.setValueAtTime(130,t),n.frequency.exponentialRampToValueAtTime(48,t+.22),r.gain.setValueAtTime(.55,t),r.gain.exponentialRampToValueAtTime(.001,t+.32),n.connect(r).connect(this.geral),n.start(t),n.stop(t+.35);let i=e.createBufferSource();i.buffer=this.ruido;let a=e.createBiquadFilter();a.type=`lowpass`,a.frequency.value=420;let o=e.createGain();o.gain.setValueAtTime(.5,t),o.gain.exponentialRampToValueAtTime(.001,t+.25),i.connect(a).connect(o).connect(this.soprado),i.start(t,Math.random()),i.stop(t+.3)}nota(e,t=0,n=.22){let r=this.ctx,i=r.currentTime+t,a=r.createOscillator(),o=r.createGain();a.type=`triangle`,a.frequency.value=e,o.gain.setValueAtTime(0,i),o.gain.linearRampToValueAtTime(n,i+.015),o.gain.exponentialRampToValueAtTime(.001,i+.45),a.connect(o).connect(this.geral),a.start(i),a.stop(i+.5)}},yS=1800,bS=1024,xS=330,SS={agua:`#2c6873`,pedra:`#e2c3a6`,falesia:`#c2694a`,areia:`#f0dfae`,arco:`#f6e6d2`,contorno:`#2a2333`,circulo:`#ffc83d`},CS=class{raiz=document.createElement(`canvas`);tinta=this.raiz.getContext(`2d`);baia;constructor(e,t){this.raiz.className=`minimapa`,this.raiz.setAttribute(`role`,`img`),this.raiz.setAttribute(`aria-label`,`Minimapa`),e.prepend(this.raiz),this.baia=wS(t)}mostrar(e){this.raiz.hidden=!e}atualizar(e,t){if(this.raiz.hidden)return;let n=Math.round(this.raiz.clientWidth*Math.min(devicePixelRatio,2));if(!n)return;this.raiz.width!==n&&(this.raiz.width=this.raiz.height=n);let r=this.tinta,i=n/2,a=i/xS,{x:o,z:s}=e.posicao;if(r.setTransform(1,0,0,1,0,0),r.fillStyle=SS.agua,r.fillRect(0,0,n,n),r.translate(i,i),r.rotate(e.direcao),r.scale(a,a),r.drawImage(this.baia,-900-o,-900-s,yS,yS),r.setTransform(1,0,0,1,i,i),t.ligados){let n=t.esperado;for(let r of t.lista)!r.feito&&r!==n&&this.circulo(r.centro,e,a,i,!1);n&&this.circulo(n.centro,e,a,i,!0)}let c=n/150;r.beginPath(),r.moveTo(0,-9*c),r.lineTo(7*c,7*c),r.lineTo(0,3.5*c),r.lineTo(-7*c,7*c),r.closePath(),r.fillStyle=`#fff`,r.strokeStyle=SS.contorno,r.lineWidth=2*c,r.lineJoin=`round`,r.stroke(),r.fill()}circulo(e,t,n,r,i){let[a,o]=[(e.x-t.posicao.x)*n,(e.z-t.posicao.z)*n],[s,c]=[Math.cos(t.direcao),Math.sin(t.direcao)],[l,u]=[a*s-o*c,a*c+o*s],d=r*.86,f=Math.hypot(l,u);if(f>d){if(!i)return;[l,u]=[l/f*d,u/f*d]}let p=this.tinta;p.beginPath(),p.arc(l,u,r*(i?.09:.045),0,Math.PI*2),p.fillStyle=SS.circulo,p.strokeStyle=i?`#fff`:SS.contorno,p.lineWidth=r*(i?.035:.02),p.fill(),p.stroke()}};function wS(e){let t=document.createElement(`canvas`);t.width=t.height=bS;let n=t.getContext(`2d`);n.scale(bS/yS,bS/yS),n.translate(yS/2,yS/2),n.lineJoin=n.lineCap=`round`,n.strokeStyle=SS.contorno,n.lineWidth=5;let r=[...e.paredoes,...e.rochas].flatMap(t=>Sv(t).map(n=>({pe:n,cor:t.areia?SS.areia:e.paredoes.includes(t)?SS.falesia:SS.pedra}))),i=e=>{n.beginPath(),e.forEach((e,t)=>t?n.lineTo(e.x,e.z):n.moveTo(e.x,e.z)),n.closePath()};for(let e of r)i(e.pe),n.stroke();for(let e of r)i(e.pe),n.fillStyle=e.cor,n.fill();for(let t of e.rochas){if(!t.nome.startsWith(`arco`))continue;let[e,r]=[t.meio(.12),t.meio(.88)];for(let[t,i]of[[SS.contorno,20],[SS.arco,12]])n.strokeStyle=t,n.lineWidth=i,n.beginPath(),n.moveTo(e.x,e.z),n.lineTo(r.x,r.z),n.stroke()}return t}var TS=class{aoFechar=()=>{};aoPedirMenu=()=>{};aberta=!1;raiz=document.createElement(`div`);continuar=document.createElement(`button`);apertados=[];constructor(e){this.raiz.className=`pausa`,this.raiz.hidden=!0,this.raiz.setAttribute(`role`,`dialog`),this.raiz.setAttribute(`aria-label`,`Pausado`);let t=document.createElement(`h1`);t.textContent=`Pausado`,this.continuar.textContent=`Continuar`,this.continuar.className=`pausa-continuar`;let n=document.createElement(`button`);n.textContent=`Menu`,n.addEventListener(`click`,e=>{e.stopPropagation(),this.sumir(),this.aoPedirMenu()});let r=document.createElement(`small`);r.textContent=`Toque em qualquer lugar para voltar`,this.raiz.append(t,this.continuar,n,r),this.raiz.addEventListener(`click`,()=>this.fechar()),e.append(this.raiz),addEventListener(`keydown`,e=>{!this.aberta||e.ctrlKey||e.metaKey||e.altKey||(document.activeElement!==n||e.code!==`Enter`&&e.code!==`Space`)&&[`KeyP`,`Escape`,`Enter`,`Space`].includes(e.code)&&(e.preventDefault(),e.stopImmediatePropagation(),e.repeat||this.fechar())},!0)}abrir(){this.aberta||(this.aberta=!0,this.raiz.hidden=!1,this.raiz.parentElement?.classList.add(`com-pausa`),this.apertados=[],this.continuar.focus())}fechar(){this.aberta&&(this.sumir(),this.aoFechar())}lerControle(){let e=[...navigator.getGamepads?.()??[]].find(e=>e?.connected);if(!e)return;let t=e.buttons.map(e=>e.pressed),n=this.apertados.length>0&&[0,9].some(e=>t[e]&&!this.apertados[e]);this.apertados=t,n&&this.fechar()}sumir(){this.aberta=!1,this.raiz.hidden=!0,this.raiz.parentElement?.classList.remove(`com-pausa`),document.activeElement?.blur?.()}},ES=class{raiz=document.createElement(`button`);texto=document.createElement(`span`);dica=document.createElement(`small`);medidas=new Map;volta=0;desde=0;antes=0;quantos=0;pior=0;segundos=[];nome=``;constructor(e){this.raiz.className=`quadros`,this.raiz.type=`button`,this.raiz.hidden=!0,this.dica.textContent=`toque para copiar`,this.raiz.append(this.texto,this.dica),this.raiz.addEventListener(`click`,()=>this.copiar()),e.append(this.raiz)}mostrar(e,t){(this.raiz.hidden===e||t!==this.nome)&&this.zerar(),this.raiz.hidden=!e,this.nome=t}zerar(){this.desde=this.antes=this.quantos=this.pior=0,this.segundos=[],this.texto.textContent=`medindo…`}async copiar(){this.raiz.blur();let e=`Tela ${innerWidth}x${innerHeight}, densidade ${Math.round(devicePixelRatio*100)/100}
${navigator.userAgent}`,t=this.medidas.size?[...this.medidas.values(),e].join(`

`):``,n=!1;if(t)try{await navigator.clipboard.writeText(t),n=!0}catch{let e=document.createElement(`textarea`);e.value=t,e.style.cssText=`position:fixed;opacity:0`,document.body.append(e),e.select(),n=document.execCommand(`copy`),e.remove()}this.dica.textContent=n?`✓ copiado`:t?`não deu para copiar`:`espere medir um pouco`,clearTimeout(this.volta),this.volta=window.setTimeout(()=>this.dica.textContent=`toque para copiar`,1800)}contar(e){if(this.raiz.hidden)return;if(!this.antes||e-this.antes>1e3){this.desde=this.antes=e,this.quantos=this.pior=0;return}this.quantos++,this.pior=Math.max(this.pior,e-this.antes),this.antes=e;let t=e-this.desde;if(t<1e3)return;this.segundos.push({media:this.quantos*1e3/t,pior:this.pior}),this.segundos.length>30&&this.segundos.shift(),this.desde=e,this.quantos=this.pior=0;let n=this.segundos,r=n.reduce((e,t)=>e+t.media,0)/n.length,i=Math.min(...n.map(e=>e.media)),a=`${this.nome}: ${Math.round(n[n.length-1].media)} quadros/s
média ${Math.round(r)}, menor ${Math.round(i)} (${n.length} s)
maior engasgo ${Math.round(Math.max(...n.map(e=>e.pior)))} ms`;this.texto.textContent=a,this.medidas.set(this.nome,a)}},eC=document.querySelector(`#cena`),tC=document.querySelector(`#interface`),nC=matchMedia(`(pointer: coarse)`).matches,rC=new a0({canvas:eC,antialias:!0,powerPreference:`high-performance`});rC.setPixelRatio(Math.min(devicePixelRatio,nC?1.5:2));var iC=new xi,aC=new rf(62,1,.5,3200);aC.rotation.order=`YXZ`;var Q=function(){let e={ajustes:{...o0},ajudas:{...T0},cimaSobe:!1,batidaFirme:!1,circulos:!0,vento:!0,circulosMaiores:!1,perdoes:1,atracao:!1,desvio:!1,ritmo:1,linhas:1,reduzir:!1,tremor:!0,abertura:!0,som:1,telaDeitada:!0,fera:`harpia`,minimapa:!0,direita:!0,quadros:!1,reflexo:!0,teclas:structuredClone(v9),controle:structuredClone(y9)};try{let t=JSON.parse(localStorage.getItem(eS)??`{}`);for(let n of Object.keys(o0))Number.isFinite(t.ajustes?.[n])&&(e.ajustes[n]=t.ajustes[n]);for(let n of[`asas`,`freio`,`camera`])e.ajudas[n]=t.ajudas?.[n]===!0;e.ajudas.giro=t.ajudas?.giro??(e.ajudas.asas&&e.ajudas.freio&&e.ajudas.camera);for(let n of[`cimaSobe`,`batidaFirme`,`circulosMaiores`,`atracao`,`desvio`,`reduzir`,`tremor`,`abertura`,`telaDeitada`,`minimapa`,`direita`,`quadros`,`reflexo`])typeof t[n]==`boolean`&&(e[n]=t[n]);if(t.versao>=2)for(let n of[`circulos`,`vento`])typeof t[n]==`boolean`&&(e[n]=t[n]);(t.fera===`harpia`||t.fera===`pterossauro`)&&(e.fera=t.fera),iS.includes(t.perdoes)?e.perdoes=t.perdoes:e.ajudas.asas&&e.ajudas.freio&&e.ajudas.camera&&e.ajudas.giro&&aS(e,E0),tS.includes(t.ritmo)&&(e.ritmo=t.ritmo),nS.includes(t.linhas)&&(e.linhas=t.linhas),rS.includes(t.som)&&(e.som=t.som),oS(e.teclas,t.teclas,`string`),oS(e.controle,t.controle,`number`)}catch{}return e}(),oC=function(){let e=[],t=[],n=[],r=1,i=[],a=[];fy.length=0;let o=wy(),s=e=>o.map(([t,n,r],i)=>{let[a,s]=[o[Math.max(0,i-1)],o[Math.min(o.length-1,i+1)]],c=Math.hypot(s[0]-a[0],s[1]-a[1]),l=r/2+27;return{p:[t-(s[1]-a[1])/c*l*e,n+(s[0]-a[0])/c*l*e],z:n,i}}),[c,l]=[s(-1),s(1)],u=e=>e.filter((t,n)=>n%4==0||n===e.length-1).map(e=>e.p),d=e=>e.p[1];i.push(dv(`cânion oeste 1`,u(c.slice(2,21)),22,96,3),dv(`cânion oeste 2`,u(c.slice(20)),22,108,5),dv(`cânion leste 1`,u(l.filter(e=>d(e)>Ev[1]+0&&e.i>1)),21,84,1),dv(`cânion leste 2`,u(l.filter(e=>d(e)<+Ev[0])),21,92,7)),a.push(fv(`arco da boca`,...ty,20,0,1.3)),i.push(dv(`anfiteatro sul`,[[-486,-218],[-552,-258],[-586,-318],[-590,-354]],28,128,2),dv(`anfiteatro norte`,[[-588,-415],[-562,-464],[-490,-494],[-420,-484],[-378,-430]],28,138,4),dv(`teto da caverna`,[[-582,-318],[-592,-362],[-592,-408],[-566,-454]],27,126,6,my.altura-2,[.5,15,15]),dv(`caverna sul`,[[-566,-326],[-602,-324],[-634,-309]],23,104,8),dv(`caverna norte`,[[-560,-444],[-600,-432],[-634,-414]],24,114,9),dv(`teto do fundo`,[[-606,-300],[-616,-366],[-603,-440]],22,108,10,my.altura)),[[-616,51,-336,17,16],[-615,52,-392,17,15],[-594,49,-404,16,12],[-590,50,-352,15,12]].forEach(([e,t,n,r,a],o)=>i.push({...lv({nome:`canto da caverna `+(o+1),centro:[e,t,n],meio:[r,a,r*.9],giro:o*1.4,tombo:[.2-o%3*.2,.15],quina:2.6,semente:o*2.7}),falesia:!0})),[...[[6,-1,9,11],[13,1,8,9],[23,-1,10,13],[27,1,8,9],[33,-1,9,12],[37,1,11,14]].map(([e,t,n,r])=>{let[i,a,s]=[o[e-1],o[e+1],o[e]],c=Math.hypot(a[0]-i[0],a[1]-i[1]),l=(s[2]/2+4)*t;return[s[0]-(a[1]-i[1])/c*l,s[1]+(a[0]-i[0])/c*l,n,r]}),[-306,47,10,9],[-298,10,12,12],[-283,27,7,6]].forEach(([e,t,n,r],a)=>i.push({...lv({nome:`bloco caído `+(a+1),centro:[e,r*.2,t],meio:[n,r*.8,n*.78],giro:a*2.3,tombo:[.14,-.2+a%3*.15],quina:3.4,semente:a*1.7}),falesia:!0})),a.push(ov({nome:`pedra-mãe corpo`,x:112,z:-240,largura:138,fundo:82,altura:204,giro:.04,semente:2.6,afina:.2,pende:[2,0],ombros:[[0,.62,.2],[3.1,.7,.16]],fendas:[[1.25,.1,.22],[1.75,.08,.16],[2.3,.1,.18],[.75,.1,.2],[4.3,.12,.2],[5.1,.1,.18]]}),ov({nome:`pedra-mãe pico alto`,x:30,z:-256,largura:82,fundo:74,altura:292,corte:[2.6,.55],giro:.1,semente:1.4,afina:.22,pende:[4,4],ombros:[[3,.78,.28],[1.5,.66,.3],[-1.5,.8,.26]],fendas:[[1.2,.14,.2],[2.3,.12,.18],[4.4,.16,.2]]}),ov({nome:`pedra-mãe pico baixo`,x:208,z:-226,largura:74,fundo:68,altura:256,corte:[.7,.6],giro:-.15,semente:4.1,afina:.24,pende:[2,-4],ombros:[[Math.PI,.9,.2],[.2,.74,.3],[1.6,.8,.24],[-1.5,.62,.3]],fendas:[[1.9,.15,.22],[.9,.12,.18],[5,.16,.2]]}),ov({nome:`pedra-mãe ombro`,x:-22,z:-206,largura:60,fundo:56,altura:142,corte:[2.8,.6],giro:.5,semente:6.3,afina:.26,pende:[-6,0],ombros:[[2.6,.66,.34]],fendas:[[1.5,.2,.22],[3.9,.16,.18]]}),fv(`arco entre os picos`,ry.arco[0],ry.arco[1],0,ry.vao,ry.livre,12,ry.base,2.2)),iy.forEach(([e,t,n,r],i)=>{a.push(...Ty(`poente `+(i+1),e,t,n,r,11+i));for(let[r,[o,s,c,l]]of[[1.1+i*.5,.62,15,13],[1.75+i*.5,.7,10,8],[2.9-i*.3,.6,12,11]].entries())a.push(Ey(`poente ${i+1} caída ${r+1}`,e+Math.cos(o)*n*s,t+Math.sin(o)*n*s,c,l,i*2.3+r))}),a.push(ov({nome:`poente 5 calço`,x:512,z:-590,largura:27,fundo:30,altura:96,giro:.8,semente:3.4,afina:.3,corte:[.4,.6],ombros:[[0,.6,.3]],fendas:[[1.4,.16,.2]]})),a.push(ov({nome:`poente 3 calço`,x:58,z:-583,largura:30,fundo:25,altura:104,giro:.3,semente:5.2,afina:.3,corte:[1.9,.6],ombros:[[1.2,.62,.3]],fendas:[[2.4,.16,.2]]})),ay.forEach(([e,t,n,r],i)=>a.push(...Ty(`borda `+(i+1),e,t,n,r,23+i))),oy.forEach(([e,t,n,r],i)=>a.push(...uv(`empilhada `+`abcdef`[i],e,t,n/2,r,i*1.3))),ey.forEach((e,t)=>{a.push(fv(`arco `+(t+1),...e,16,0,1+t*2,1));let n=-e[2]*vy;for(let[r,[i,o,s,c]]of[[-1,24,13,12],[-1.12,-20,9,8],[1,-23,11,10]].entries()){let l=i*(e[3]/2+38);a.push(Ey(`pé do arco ${t+1} ${r+1}`,e[0]+l*Math.cos(n)+o*Math.sin(n),e[1]-l*Math.sin(n)+o*Math.cos(n),s,c,t*3+r))}}),a.push(fv(`arco das lajes`,...ny,8,0,3)),sy.forEach(([e,t,n,r],i)=>a.push(lv({nome:`baixa `+(i+1),centro:[e,r*.25,t],meio:[n/2,r*.78,n*.42],giro:i*1.9,tombo:[.06,-.08],quina:2.6,semente:i*2.1,verde:r>11}))),cy.forEach(([e,t,n,r],i)=>a.push(sv(`laje `+(i+1),e,t,n/2,n*.4,r,i*1.7,i))),a.push(sv(`mirante`,590,-130,65,58,62,2.4,.4),sv(`mirante degrau 1`,548,-84,42,34,37,.9,.7),sv(`mirante degrau 2`,520,-132,27,31,19,4.4,.2),Ey(`mirante caída 1`,506,-84,12,11,1),Ey(`mirante caída 2`,575,-52,10,8,4.2),Ey(`mirante caída 3`,556,-190,14,13,6.1)),a.push(sv(`carnaúbas oeste`,-90,400,36,32,38,.7,.3),sv(`carnaúbas leste`,90,398,38,33,36,3.2,1.1));let f=cv(`dunas`,...ly);a.push(f);let p=cv(`enseada`,...uy);a.push(p),a.push(ov({nome:`fenda norte`,x:548,z:-450,largura:62,fundo:58,altura:150,giro:.8,semente:7,corte:[2.4,.6],ombros:[[2.4,.6,.35]],fendas:[[1,.2,.2],[3,.15,.2]]}),ov({nome:`fenda sul`,x:634,z:-308,largura:66,fundo:56,altura:172,giro:.6,semente:9,corte:[.4,.6],ombros:[[.3,.62,.35]],fendas:[[1.8,.2,.2],[4,.15,.2]]}),ov({nome:`fenda fundo`,x:652,z:-426,largura:74,fundo:70,altura:190,giro:0,semente:8,corte:[-1,.6],ombros:[[1.6,.55,.35]],fendas:[[2.6,.17,.4],[5,.15,.2]]}));let m=yy(77),h=(e,t,n,r,i,a)=>{for(let o=0;o<a;o++){let a=m()*6.28,o=Math.sqrt(m())*.72;fy.push({x:e+Math.cos(a)*n*o,z:t+Math.sin(a)*r*o,y:i,altura:19+m()*9})}};h(-86,392,26,22,36,7),h(86,390,27,23,34,7),h(546,-84,24,18,35,4);for(let[e,t,n]of[[.52,.31,6],[.5,.2,4],[.34,.63,3]])for(let r=0;r<n;r++){let n=f.ponto(e+(m()-.5)*.14,t+(m()-.5)*.09);n.y>.8&&fy.push({x:n.x,z:n.z,y:n.y-.8,altura:17+m()*10})}for(let e=0;e<11;e++){let e=p.ponto(.2+(m()-.5)*.12,.5+(m()-.5)*.36);e.y>1&&fy.push({x:e.x,z:e.z,y:e.y-.8,altura:17+m()*10})}for(let[e,t]of[[0,.22],[0,.26],[0,.6],[1,.4],[1,.44],[2,.5],[3,.3],[3,.7],[4,.45],[5,.3],[5,.34],[5,.72]]){let n=i[e].ponto(t,.25+(m()-.5)*.02);fy.push({x:n.x,z:n.z,y:n.y-1,altura:15+m()*6})}for(let t of[...i,...a])xv(e,t);let g=Math.atan2(wv.x,wv.z);for(let[e,i,a,o]of[[38,1090,230,190],[30,1370,340,340]])for(let s=0;s<e;s++){let c=yy(9e3+r++),l=(s+c()*.4)/e*Math.PI*2,u=Math.min(1,Math.abs(Math.atan2(Math.sin(l-g),Math.cos(l-g)))/.7),d=o*(.7+c()*.7)*(.16+.84*u*u);xy(t,Math.sin(l)*i,Math.cos(l)*i,a,d,r,l),n.push({x:Math.sin(l)*i,z:Math.cos(l)*i,raio:a*(.5+c()*.12),altura:d,semente:r})}return{pedras:e,montanhas:t,paredoes:i,rochas:a,montes:n}}(),sC=new S0([...oC.pedras,...oC.montanhas]),$=new nv(Q.ajustes,sC);$.posicao={...Cv};var cC=new m0,lC=new g0($),uC=new ev,dC=dx(),fC=()=>new m5(e2(dC).filter(e=>e.rota<0),sC),pC=fC(),mC=new w0(r2(dC)),hC=new hb(iC,oC),gC=new t8(iC,pC),_C=new gx(iC),vC=new a8(iC,mC),yC=new E4(sC),bC=new v8(iC,d4.length*4);hC.manterNitido(bC.grupo);var xC=new tx(sC),SC=new lx(iC);hC.manterNitido(SC.grupo);var CC=new c8(iC),wC=new d8,TC=new h7;iC.add(TC.grupo);var EC=new l9(iC),ew=new v7(iC),tw=new e9(iC),nw=new x7(iC),rw=new a9(iC),iw=new vS,aw=new H,ow=new g9(eC,tC,Q),sw=new hS(tC),cw=new gS(tC,Q),lw=new pS(tC,Q),uw=new ES(tC),dw=new TS(tC),fw=new CS(tC,oC),pw=0,mw=0;function hw(){$.batidaFirme=Q.batidaFirme,cC.desvioAssistido=Q.desvio,pC.ligados!==Q.circulos&&(pC.reiniciar(),pC.novaRota($)),pC.ligados=Q.circulos,TC.usar(Q.fera),fw.mostrar(Q.minimapa),document.body.classList.toggle(`direita`,Q.direita),uw.mostrar(Q.quadros,m7[Q.fera]),mC.ligadas=Q.vento,tw.quanto=Q.reduzir?.35:1,Sw(),pC.perdoes=Q.perdoes,pC.maiores=Q.circulosMaiores,pC.atracao=Q.atracao,pC.giroAutomatico=Q.ajudas.giro,ow.mostrarBotoes(Q.ajudas),sw.mostrarModo(Q,ow.toque)}function gw(){lw.aberto||(ow.soltar(),ow.pausado=!0,cw.aberto&&cw.alternar(),lw.abrir(),document.pointerLockElement&&document.exitPointerLock())}function _w(){lw.aberto||dw.aberta||(ow.soltar(),ow.pausado=!0,cw.aberto&&cw.alternar(),dw.abrir(),document.pointerLockElement&&document.exitPointerLock())}dw.aoPedirMenu=gw,dw.aoFechar=()=>{ow.soltar(),ow.pausado=!1,ow.capturarMouse()},document.addEventListener(`visibilitychange`,()=>{document.hidden&&_w()}),lw.aoMudar=hw,lw.aoAbrirPainel=()=>{document.pointerLockElement&&document.exitPointerLock(),cw.aberto||cw.alternar()},lw.aoFechar=e=>{ow.soltar(),ow.pausado=!1,e||ow.capturarMouse(),m9(Q.telaDeitada),sw.mostrarModo(Q,ow.toque)};function vw(e=dx()){dC=e;let{aoAcontecer:t,aoSequencia:n}=pC;Object.assign($,new nv(Q.ajustes,sC),{posicao:{...Cv}}),Object.assign(lC,new g0($)),Object.assign(uC,new ev),Object.assign(pC,fC(),{aoAcontecer:t,aoSequencia:n}),_C.parar(),Object.assign(mC,new w0(r2(dC))),vC.trocar(),yC.reiniciar(),xC.reiniciar(),hw()}lw.aoRecomecar=()=>vw();function yw(){Q.fera=Q.fera===`harpia`?`pterossauro`:`harpia`,cS(Q),hw(),sw.avisar(m7[Q.fera])}sw.aoTrocarFera=yw,sw.aoPedirMenu=gw,sw.aoPedirPausa=_w,sw.aoPedirPainel=()=>cw.alternar(),sw.aoRecentrar=()=>lC.recentrar(),ow.aoLigarToque=()=>sw.mostrarModo(Q,!0),ow.aoAgir=e=>{e===`menu`&&gw(),e===`pausa`&&_w(),lw.aberto||(e===`giro`&&$.pedirGiro(pw),e===`recentrar`&&lC.recentrar(),e===`fera`&&yw(),e===`painel`&&(cw.alternar(),cw.aberto&&document.pointerLockElement&&document.exitPointerLock()),e===`modo`&&(aS(Q,dS(Q.ajudas)===`A fera me ajuda`?T0:E0),cS(Q),hw(),Q.ajudas.camera&&document.pointerLockElement&&document.exitPointerLock()))};var bw=!1;document.addEventListener(`pointerlockchange`,()=>{let e=document.pointerLockElement===eC;!bw||e||lw.aberto||dw.aberta||cw.aberto||Q.ajudas.camera||!document.hasFocus()||gw(),bw=e});var xw=(e,t)=>`+${Math.round(e)}${t?` com giro`:``}`;pC.aoAcontecer=e=>{gC.pegar(e.indice);let t=pC.lista[e.indice];_C.desfazer(t.centro,t.normal,pC.raio(t),$,!0),iw.circulo(e.seguidos,!1),sw.avisar(xw(e.pontos,e.manobra)),wC.soprar()},pC.aoSequencia=e=>{if(e.tipo===`fim`)return;if(e.tipo===`erro`){sw.avisar(`O ${e.numero} volta mais perto${e.restam===1/0?``:e.restam===0?`. Era o último perdão`:e.restam===1?`. Resta 1 perdão`:`. Restam ${e.restam} perdões`}`,2.4);return}let t=pC.lista[e.indice];if(gC.pegar(e.indice),_C.desfazer(t.centro,t.normal,pC.raio(t),$),iw.sequencia(e.numero,e.tipo===`completa`),e.tipo===`pego`)return sw.avisar(`${e.numero} de 10   ${xw(e.pontos,e.manobra)}`);sw.avisar(`Dez de dez`,3),_C.acompanhar(),yC.chamar()},xC.aoRespingar=(e,t,n,r)=>{SC.respingar(e,t,r),iw.respingo(n,r),r&&yC.responder()},yC.aoChamar=(e,t,n)=>iw.chamado(e,t,n),hw(),hC.aquecer(rC,aC,TC,nC),lw.abrir();function Sw(){f9(Q.telaDeitada),rC.setSize(d9.largura,d9.altura,!1),aC.aspect=d9.largura/d9.altura}addEventListener(`resize`,Sw);var Cw=1/120,ww=!1;function Tw(e){let{comandos:t,olharX:n,olharY:r}=ow.ler(e);pw=t.virar;let i=e*Q.ritmo,a=Math.max(1,Math.ceil(i/Cw)),o=i/a;for(let e=0;e<a;e++)$.passo(cC.aplicar(t,Q.ajudas,$,o),o),mC.passo($,o),uC.passo($,o),pC.passo($,uC,o);pC.preparar($),yC.passo($,i),xC.passo($,pC.ligados?pC.lista.filter(e=>!e.feito&&(e.rota<0||e.rota===pC.proximo)):[],i,yC.aoLado()),mC.forca>.3&&!ww&&sw.avisar(`Túnel de vento`),ww=mC.forca>(ww?.05:.3),lC.passo($,function(){let e={...Q.ajustes};return(!Q.tremor||Q.reduzir)&&(e.tremor=0),Q.abertura||(e.aberturaExtra=e.afastamentoExtra=e.inclinacaoCamera=0),e}(),n,r,Q.ajudas.camera,i,sC)}function Ew(e){let t=e*Q.ritmo;aC.position.set(lC.posicao.x,lC.posicao.y,lC.posicao.z),aC.rotation.set(lC.inclinacao,lC.direcao,lC.rolagem),wC.atualizar(t);let n=lC.campoVisao+(Q.abertura&&!Q.reduzir?wC.forca*wC.abertura:0),r=Math.tan(n*Math.PI/360)/Math.min(1,Math.max(.65,aC.aspect));aC.fov=Math.atan(r)*360/Math.PI,aC.updateProjectionMatrix();let i=t6($.posicao,$.direcao);i===0?mw=0:mw||=Math.sign(i),i3(yC.acordado,t),bC.atualizar(yC,t),SC.atualizar(xC,t),TC.olhar=Math.abs(xC.olhar)>Math.abs(yC.olhar)?xC.olhar:yC.olhar,TC.atualizar($,t,Math.abs(i)*mw),hC.atualizar(rC,$,TC,t),gC.atualizar(aC.position,t),_C.atualizar($,TC,t),vC.atualizar(aC.position,t),CC.atualizar($,aC.position,Q.reduzir?Math.min(Q.linhas,.4):Q.linhas,t,wC.forca),EC.atualizar($,TC,aC.position,uC.rendendo,t),ew.atualizar($,uC.rendendo,t);let a=T3($.posicao);tw.atualizar($,TC,t,a.molha),nw.atualizar($,TC,Q.reduzir?.35:1,t),rw.atualizar($,TC,t),iw.queda=a.ouve;let[o,s]=[py.x-$.posicao.x,py.z-$.posicao.z];iw.ladoQueda=(o*Math.cos(lC.direcao)-s*Math.sin(lC.direcao))/Math.max(20,Math.hypot(o,s)),iw.corrente=mC.forca,iw.atualizar($,uC,lC.direcao-$.direcao,Q.som,lw.aberto||dw.aberta||document.hidden),aC.updateMatrixWorld(),aw.set($.posicao.x,$.posicao.y+2.6,$.posicao.z).project(aC),sw.atualizar($,uC,lC.foraDoLugar&&!Q.ajudas.camera,(aw.x+1)/2*d9.largura,(1-aw.y)/2*d9.altura,e),fw.atualizar($,pC),hC.desenhar(rC,aC,$,+!!Q.reflexo,e)}var eT=performance.now();rC.setAnimationLoop(e=>{let t=Math.min(Math.max((e-eT)/1e3,0),.05);eT=e,lw.aberto?(tT&&Tw(Cw),tT=!1,Ew(0)):dw.aberta?(dw.lerControle(),Ew(0)):t===0||document.hidden||(Tw(t),Ew(t),uw.contar(e))});var tT=!0;