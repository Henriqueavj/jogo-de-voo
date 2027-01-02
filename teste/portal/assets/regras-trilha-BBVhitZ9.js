var e=1e3,t=1001,n=1002,r=1003,i=1004,a=1006,o=1008,s=1009,c=1012,l=1014,u=1015,d=1016,f=1017,p=1018,m=1020,h=1023,g=1026,_=1027,v=1028,y=1029,b=1030,x=1031,S=1033,C=2300,w=2301,T=2302,E=2303,D=2400,O=2401,ee=2402,k=`srgb`,A=`srgb-linear`,j=`linear`,M=`srgb`,N=7680,te=35044,ne=35048,re=2e3;function P(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function ie(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function ae(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function oe(){let e=ae(`canvas`);return e.style.display=`block`,e}var se={};function ce(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function le(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function F(...e){e=le(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function I(...e){e=le(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function ue(...e){let t=e.join(` `);t in se||(se[t]=!0,F(...e))}function de(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var fe={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},pe=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},L=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),me=Math.PI/180,he=180/Math.PI;function ge(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(L[e&255]+L[e>>8&255]+L[e>>16&255]+L[e>>24&255]+`-`+L[t&255]+L[t>>8&255]+`-`+L[t>>16&15|64]+L[t>>24&255]+`-`+L[n&63|128]+L[n>>8&255]+`-`+L[n>>16&255]+L[n>>24&255]+L[r&255]+L[r>>8&255]+L[r>>16&255]+L[r>>24&255]).toLowerCase()}function R(e,t,n){return Math.max(t,Math.min(n,e))}function _e(e,t){return(e%t+t)%t}function ve(e,t,n){return(1-n)*e+n*t}function ye(e){return 2**Math.floor(Math.log2(e))}function be(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function xe(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=be(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function Se(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=be(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var z=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=R(this.x,e.x,t.x),this.y=R(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=R(this.x,e,t),this.y=R(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(R(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(R(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ce=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:F(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(R(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Te.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Te.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=R(this.x,e.x,t.x),this.y=R(this.y,e.y,t.y),this.z=R(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=R(this.x,e,t),this.y=R(this.y,e,t),this.z=R(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(R(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return we.copy(this).projectOnVector(e),this.sub(we)}reflect(e){return this.sub(we.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(R(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},we=new B,Te=new Ce,V=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return ue(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Ee.makeScale(e,t)),this}rotate(e){return ue(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Ee.makeRotation(-e)),this}translate(e,t){return ue(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Ee.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ee=new V,et=new V().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),tt=new V().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),nt=function(){let e={enabled:!0,workingColorSpace:A,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=rt(e.r),e.g=rt(e.g),e.b=rt(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=it(e.r),e.g=it(e.g),e.b=it(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?j:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[A]:{primaries:t,whitePoint:r,transfer:j,toXYZ:et,fromXYZ:tt,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:k},outputColorSpaceConfig:{drawingBufferColorSpace:k}},[k]:{primaries:t,whitePoint:r,transfer:M,toXYZ:et,fromXYZ:tt,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:k}}}),e}();function rt(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function it(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var at,ot=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{at===void 0&&(at=ae(`canvas`)),at.width=e.width,at.height=e.height;let t=at.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=at}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=ae(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=rt(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(rt(t[e]/255)*255):t[e]=rt(t[e]);return{data:t,width:e.width,height:e.height}}return F(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},st=0,ct=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:st++}),this.uuid=ge(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(lt(r[t].image)):e.push(lt(r[t]))}else e=lt(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function lt(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?ot.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(F(`Texture: Unable to serialize Texture.`),{})}var H=0,ut=new B,dt=class r extends pe{constructor(e=r.DEFAULT_IMAGE,n=r.DEFAULT_MAPPING,i=t,c=t,l=a,u=o,d=h,f=s,p=r.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:H++}),this.uuid=ge(),this.name=``,this.source=new ct(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=c,this.magFilter=l,this.minFilter=u,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new z(0,0),this.repeat=new z(1,1),this.center=new z(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new V,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ut).x}get height(){return this.source.getSize(ut).y}get depth(){return this.source.getSize(ut).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){F(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?F(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(r){if(this.mapping!==300)return r;if(r.applyMatrix3(this.matrix),r.x<0||r.x>1)switch(this.wrapS){case e:r.x-=Math.floor(r.x);break;case t:r.x=r.x<0?0:1;break;case n:Math.abs(Math.floor(r.x)%2)===1?r.x=Math.ceil(r.x)-r.x:r.x-=Math.floor(r.x)}if(r.y<0||r.y>1)switch(this.wrapT){case e:r.y-=Math.floor(r.y);break;case t:r.y=r.y<0?0:1;break;case n:Math.abs(Math.floor(r.y)%2)===1?r.y=Math.ceil(r.y)-r.y:r.y-=Math.floor(r.y)}return this.flipY&&(r.y=1-r.y),r}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};dt.DEFAULT_IMAGE=null,dt.DEFAULT_MAPPING=300,dt.DEFAULT_ANISOTROPY=1;var ft=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=R(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=R(this.x,e.x,t.x),this.y=R(this.y,e.y,t.y),this.z=R(this.z,e.z,t.z),this.w=R(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=R(this.x,e,t),this.y=R(this.y,e,t),this.z=R(this.z,e,t),this.w=R(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(R(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},pt=class extends pe{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:a,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ft(0,0,e,t),this.scissorTest=!1,this.viewport=new ft(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new dt({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:a,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new ct(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},mt=class extends pt{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},U=class extends dt{constructor(e=null,n=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},ht=class extends dt{constructor(e=null,n=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},W=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/G.setFromMatrixColumn(e,0).length(),i=1/G.setFromMatrixColumn(e,1).length(),a=1/G.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(gt,e,_t)}lookAt(e,t,n){let r=this.elements;return bt.subVectors(e,t),bt.lengthSq()===0&&(bt.z=1),bt.normalize(),vt.crossVectors(n,bt),vt.lengthSq()===0&&(Math.abs(n.z)===1?bt.x+=1e-4:bt.z+=1e-4,bt.normalize(),vt.crossVectors(n,bt)),vt.normalize(),yt.crossVectors(bt,vt),r[0]=vt.x,r[4]=yt.x,r[8]=bt.x,r[1]=vt.y,r[5]=yt.y,r[9]=bt.y,r[2]=vt.z,r[6]=yt.z,r[10]=bt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],ee=r[2],k=r[6],A=r[10],j=r[14],M=r[3],N=r[7],te=r[11],ne=r[15];return i[0]=a*x+o*T+s*ee+c*M,i[4]=a*S+o*E+s*k+c*N,i[8]=a*C+o*D+s*A+c*te,i[12]=a*w+o*O+s*j+c*ne,i[1]=l*x+u*T+d*ee+f*M,i[5]=l*S+u*E+d*k+f*N,i[9]=l*C+u*D+d*A+f*te,i[13]=l*w+u*O+d*j+f*ne,i[2]=p*x+m*T+h*ee+g*M,i[6]=p*S+m*E+h*k+g*N,i[10]=p*C+m*D+h*A+g*te,i[14]=p*w+m*O+h*j+g*ne,i[3]=_*x+v*T+y*ee+b*M,i[7]=_*S+v*E+y*k+b*N,i[11]=_*C+v*D+y*A+b*te,i[15]=_*w+v*O+y*j+b*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,ee=_*O-v*D+y*E+b*T-x*w+S*C;if(ee===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/ee;return e[0]=(o*O-s*D+c*E)*k,e[1]=(r*D-n*O-i*E)*k,e[2]=(m*S-h*x+g*b)*k,e[3]=(d*x-u*S-f*b)*k,e[4]=(s*T-a*O-c*w)*k,e[5]=(t*O-r*T+i*w)*k,e[6]=(h*y-p*S-g*v)*k,e[7]=(l*S-d*y+f*v)*k,e[8]=(a*D-o*T+c*C)*k,e[9]=(n*T-t*D-i*C)*k,e[10]=(p*x-m*y+g*_)*k,e[11]=(u*y-l*x-f*_)*k,e[12]=(o*w-a*E-s*C)*k,e[13]=(t*E-n*w+r*C)*k,e[14]=(m*v-p*b-h*_)*k,e[15]=(l*b-u*v+d*_)*k,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=G.set(r[0],r[1],r[2]).length(),o=G.set(r[4],r[5],r[6]).length(),s=G.set(r[8],r[9],r[10]).length();i<0&&(a=-a),K.copy(this);let c=1/a,l=1/o,u=1/s;return K.elements[0]*=c,K.elements[1]*=c,K.elements[2]*=c,K.elements[4]*=l,K.elements[5]*=l,K.elements[6]*=l,K.elements[8]*=u,K.elements[9]*=u,K.elements[10]*=u,t.setFromRotationMatrix(K),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=re,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=re,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},G=new B,K=new W,gt=new B(0,0,0),_t=new B(1,1,1),vt=new B,yt=new B,bt=new B,xt=new W,St=new Ce,Ct=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(R(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-R(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(R(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-R(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(R(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-R(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:F(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return xt.makeRotationFromQuaternion(e),this.setFromRotationMatrix(xt,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return St.setFromEuler(this),this.setFromQuaternion(St,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ct.DEFAULT_ORDER=`XYZ`;var wt=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Tt=0,Et=new B,en=new Ce,tn=new W,nn=new B,rn=new B,an=new B,on=new Ce,sn=new B(1,0,0),cn=new B(0,1,0),ln=new B(0,0,1),un={type:`added`},dn={type:`removed`},fn={type:`childadded`,child:null},pn={type:`childremoved`,child:null},mn=!0,hn=!0,gn=class e extends pe{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Tt++}),this.uuid=ge(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new B,n=new Ct,r=new Ce,i=new B(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new W},normalMatrix:{value:new V}}),this.matrix=new W,this.matrixWorld=new W,this.matrixAutoUpdate=mn,this.matrixWorldAutoUpdate=hn,this.matrixWorldNeedsUpdate=!1,this.layers=new wt,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return en.setFromAxisAngle(e,t),this.quaternion.multiply(en),this}rotateOnWorldAxis(e,t){return en.setFromAxisAngle(e,t),this.quaternion.premultiply(en),this}rotateX(e){return this.rotateOnAxis(sn,e)}rotateY(e){return this.rotateOnAxis(cn,e)}rotateZ(e){return this.rotateOnAxis(ln,e)}translateOnAxis(e,t){return Et.copy(e).applyQuaternion(this.quaternion),this.position.add(Et.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(sn,e)}translateY(e){return this.translateOnAxis(cn,e)}translateZ(e){return this.translateOnAxis(ln,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(tn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?nn.copy(e):nn.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),rn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?tn.lookAt(rn,nn,this.up):tn.lookAt(nn,rn,this.up),this.quaternion.setFromRotationMatrix(tn),r&&(tn.extractRotation(r.matrixWorld),en.setFromRotationMatrix(tn),this.quaternion.premultiply(en.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(I(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(un),fn.child=e,this.dispatchEvent(fn),fn.child=null):I(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(dn),pn.child=e,this.dispatchEvent(pn),pn.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),tn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),tn.multiply(e.parent.matrixWorld)),e.applyMatrix4(tn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(un),fn.child=e,this.dispatchEvent(fn),fn.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rn,e,an),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rn,on,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ue(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),mn}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ue(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),mn=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ue(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),hn}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ue(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),hn=e}};gn.DEFAULT_UP=new B(0,1,0);var _n=class extends gn{constructor(){super(),this.isGroup=!0,this.type=`Group`}},vn={type:`move`},yn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _n,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _n,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _n,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(vn)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new _n;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},bn={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},xn={h:0,s:0,l:0},Sn={h:0,s:0,l:0};function Cn(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var q=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=k){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=nt.workingColorSpace){return this.r=e,this.g=t,this.b=n,nt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=nt.workingColorSpace){if(e=_e(e,1),t=R(t,0,1),n=R(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Cn(i,r,e+1/3),this.g=Cn(i,r,e),this.b=Cn(i,r,e-1/3)}return nt.colorSpaceToWorking(this,r),this}setStyle(e,t=k){function n(t){t!==void 0&&parseFloat(t)<1&&F(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:F(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);F(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=k){let n=bn[e.toLowerCase()];return n===void 0?F(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=rt(e.r),this.g=rt(e.g),this.b=rt(e.b),this}copyLinearToSRGB(e){return this.r=it(e.r),this.g=it(e.g),this.b=it(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=k){return nt.workingToColorSpace(wn.copy(this),e),Math.round(R(wn.r*255,0,255))*65536+Math.round(R(wn.g*255,0,255))*256+Math.round(R(wn.b*255,0,255))}getHexString(e=k){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nt.workingColorSpace){nt.workingToColorSpace(wn.copy(this),t);let n=wn.r,r=wn.g,i=wn.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=nt.workingColorSpace){return nt.workingToColorSpace(wn.copy(this),t),e.r=wn.r,e.g=wn.g,e.b=wn.b,e}getStyle(e=k){nt.workingToColorSpace(wn.copy(this),e);let t=wn.r,n=wn.g,r=wn.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(xn),this.setHSL(xn.h+e,xn.s+t,xn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(xn),e.getHSL(Sn),xn.s===0&&(xn.h=Sn.h),Sn.s===0&&(Sn.h=xn.h);let n=ve(xn.h,Sn.h,t),r=ve(xn.s,Sn.s,t),i=ve(xn.l,Sn.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},wn=new q;q.NAMES=bn;var Tn=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new q(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},En=class extends gn{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ct,this.environmentIntensity=1,this.environmentRotation=new Ct,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},er=new B,tr=new B,nr=new B,rr=new B,ir=new B,ar=new B,or=new B,sr=new B,cr=new B,lr=new B,ur=new ft,dr=new ft,fr=new ft,pr=class e{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),er.subVectors(e,t),r.cross(er);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){er.subVectors(r,t),tr.subVectors(n,t),nr.subVectors(e,t);let a=er.dot(er),o=er.dot(tr),s=er.dot(nr),c=tr.dot(tr),l=tr.dot(nr),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,rr)!==null&&rr.x>=0&&rr.y>=0&&rr.x+rr.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,rr)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,rr.x),s.addScaledVector(a,rr.y),s.addScaledVector(o,rr.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return ur.setScalar(0),dr.setScalar(0),fr.setScalar(0),ur.fromBufferAttribute(e,t),dr.fromBufferAttribute(e,n),fr.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ur,i.x),a.addScaledVector(dr,i.y),a.addScaledVector(fr,i.z),a}static isFrontFacing(e,t,n,r){return er.subVectors(n,t),tr.subVectors(e,t),er.cross(tr).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return er.subVectors(this.c,this.b),tr.subVectors(this.a,this.b),er.cross(tr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;ir.subVectors(r,n),ar.subVectors(i,n),sr.subVectors(e,n);let s=ir.dot(sr),c=ar.dot(sr);if(s<=0&&c<=0)return t.copy(n);cr.subVectors(e,r);let l=ir.dot(cr),u=ar.dot(cr);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(ir,a);lr.subVectors(e,i);let f=ir.dot(lr),p=ar.dot(lr);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(ar,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return or.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(or,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(ir,a).addScaledVector(ar,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},mr=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(gr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(gr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=gr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,gr):gr.fromBufferAttribute(r,t),gr.applyMatrix4(e.matrixWorld),this.expandByPoint(gr);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),_r.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),_r.copy(e.boundingBox)),_r.applyMatrix4(e.matrixWorld),this.union(_r)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,gr),gr.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(wr),Tr.subVectors(this.max,wr),vr.subVectors(e.a,wr),yr.subVectors(e.b,wr),br.subVectors(e.c,wr),!ni(ti,vr,yr,br,Tr)))return!1;xr.subVectors(yr,vr),Sr.subVectors(br,yr),Cr.subVectors(vr,br);let t=[0,-xr.z,xr.y,0,-Sr.z,Sr.y,0,-Cr.z,Cr.y,xr.z,0,-xr.x,Sr.z,0,-Sr.x,Cr.z,0,-Cr.x,-xr.y,xr.x,0,-Sr.y,Sr.x,0,-Cr.y,Cr.x,0];return ni(t,vr,yr,br,Tr)?(Er.crossVectors(xr,Sr),t=[Er.x,Er.y,Er.z],ni(t,vr,yr,br,Tr)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,gr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(gr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(hr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),hr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),hr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),hr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),hr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),hr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),hr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),hr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(hr)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},hr=[new B,new B,new B,new B,new B,new B,new B,new B],gr=new B,_r=new mr,vr=new B,yr=new B,br=new B,xr=new B,Sr=new B,Cr=new B,wr=new B,Tr=new B,Er=new B,ei=new B,ti=[1,0,0,0,1,0,0,0,1];function ni(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){ei.fromArray(e,a);let o=i.x*Math.abs(ei.x)+i.y*Math.abs(ei.y)+i.z*Math.abs(ei.z),s=t.dot(ei),c=n.dot(ei),l=r.dot(ei);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var ri=new B,ii=new z,ai=0,oi=class extends pe{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ai++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=te,this.updateRanges=[],this.gpuType=u,this.version=0,this._normalizationScale=e===void 0?void 0:be(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ii.fromBufferAttribute(this,t),ii.applyMatrix3(e),this.setXY(t,ii.x,ii.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ri.fromBufferAttribute(this,t),ri.applyMatrix3(e),this.setXYZ(t,ri.x,ri.y,ri.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ri.fromBufferAttribute(this,t),ri.applyMatrix4(e),this.setXYZ(t,ri.x,ri.y,ri.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ri.fromBufferAttribute(this,t),ri.applyNormalMatrix(e),this.setXYZ(t,ri.x,ri.y,ri.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ri.fromBufferAttribute(this,t),ri.transformDirection(e),this.setXYZ(t,ri.x,ri.y,ri.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?xe(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Se(e,this.array):Math.round(e*t)}},si=class extends oi{constructor(e,t,n){super(new Uint16Array(e),t,n)}},ci=class extends oi{constructor(e,t,n){super(new Uint32Array(e),t,n)}},J=class extends oi{constructor(e,t,n){super(new Float32Array(e),t,n)}},li=new mr,ui=new B,di=new B,fi=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?li.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ui.subVectors(e,this.center);let t=ui.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(ui,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(di.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ui.copy(e.center).add(di)),this.expandByPoint(ui.copy(e.center).sub(di))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},pi=0,mi=new W,hi=new gn,gi=new B,_i=new mr,vi=new mr,yi=new B,bi=new B,xi=new B,Si=class e extends pe{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:pi++}),this.uuid=ge(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(P(e)?ci:si)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new V().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return mi.makeRotationFromQuaternion(e),this.applyMatrix4(mi),this}rotateX(e){return mi.makeRotationX(e),this.applyMatrix4(mi),this}rotateY(e){return mi.makeRotationY(e),this.applyMatrix4(mi),this}rotateZ(e){return mi.makeRotationZ(e),this.applyMatrix4(mi),this}translate(e,t,n){return mi.makeTranslation(e,t,n),this.applyMatrix4(mi),this}scale(e,t,n){return mi.makeScale(e,t,n),this.applyMatrix4(mi),this}lookAt(e){return hi.lookAt(e),hi.updateMatrix(),this.applyMatrix4(hi.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gi).negate(),this.translate(gi.x,gi.y,gi.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new J(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&F(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)I(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];_i.setFromBufferAttribute(n),this.morphTargetsRelative?(bi.addVectors(this.boundingBox.min,_i.min),xi.addVectors(this.boundingBox.max,_i.max),this.boundingBox.expandByPoint(bi),this.boundingBox.expandByPoint(xi)):(this.boundingBox.expandByPoint(_i.min),this.boundingBox.expandByPoint(_i.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&I(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)I(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new B,1/0);else if(e){let n=this.boundingSphere.center;if(_i.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];vi.setFromBufferAttribute(n),this.morphTargetsRelative?(bi.addVectors(_i.min,vi.min),xi.addVectors(_i.max,vi.max),_i.expandByPoint(bi),_i.expandByPoint(xi)):(_i.expandByPoint(vi.min),_i.expandByPoint(vi.max))}_i.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)yi.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(yi));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)yi.fromBufferAttribute(a,t),o&&(gi.fromBufferAttribute(e,t),yi.add(gi)),r=Math.max(r,n.distanceToSquared(yi))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&I(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){I(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new oi(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new B,s[e]=new B;let l=new B,u=new B,d=new B,f=new z,p=new z,m=new z,h=new B,g=new B;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new B,b=new B,x=new B,S=new B;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new oi(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new B,i=new B,a=new B,o=new B,s=new B,c=new B,l=new B,u=new B;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)yi.fromBufferAttribute(e,t),yi.normalize(),e.setXYZ(t,yi.x,yi.y,yi.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new oi(a,r,i)}if(this.index===null)return F(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Ci=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=te,this.updateRanges=[],this.version=0,this.uuid=ge()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=wi(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=wi(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function wi(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=ge()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var Ti=new B,Ei=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:be(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Ti.fromBufferAttribute(this,t),Ti.applyMatrix4(e),this.setXYZ(t,Ti.x,Ti.y,Ti.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ti.fromBufferAttribute(this,t),Ti.applyNormalMatrix(e),this.setXYZ(t,Ti.x,Ti.y,Ti.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ti.fromBufferAttribute(this,t),Ti.transformDirection(e),this.setXYZ(t,Ti.x,Ti.y,Ti.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){ce(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new oi(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ce(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?xe(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Se(e,this.data.array):Math.round(e*t)}},ea=new B,ta=new B,na=new V,ra=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=ea.subVectors(n,t).cross(ta.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(ea),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||na.getNormalMatrix(e),r=this.coplanarPoint(ea).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ia=0,aa=class extends pe{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ia++}),this.uuid=ge(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new q(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=N,this.stencilZFail=N,this.stencilZPass=N,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){F(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?F(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new q().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new ra().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new z().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new z().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},oa=class extends aa{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new q(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},sa,ca=new B,la=new B,ua=new B,da=new z,fa=new z,pa=new W,ma=new B,ha=new B,ga=new B,_a=new z,va=new z,ya=new z,ba=class extends gn{constructor(e=new oa){if(super(),this.isSprite=!0,this.type=`Sprite`,sa===void 0){sa=new Si;let e=new Ci(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);sa.setIndex([0,1,2,0,2,3]),sa.setAttribute(`position`,new Ei(e,3,0,!1)),sa.setAttribute(`uv`,new Ei(e,2,3,!1))}this.geometry=sa,this.material=e,this.center=new z(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&I(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),la.setFromMatrixScale(this.matrixWorld),pa.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ua.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&la.multiplyScalar(-ua.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;xa(ma.set(-.5,-.5,0),ua,a,la,r,i),xa(ha.set(.5,-.5,0),ua,a,la,r,i),xa(ga.set(.5,.5,0),ua,a,la,r,i),_a.set(0,0),va.set(1,0),ya.set(1,1);let o=e.ray.intersectTriangle(ma,ha,ga,!1,ca);if(o===null&&(xa(ha.set(-.5,.5,0),ua,a,la,r,i),va.set(0,1),(o=e.ray.intersectTriangle(ma,ga,ha,!1,ca))===null))return;let s=e.ray.origin.distanceTo(ca);s<e.near||s>e.far||t.push({distance:s,point:ca.clone(),uv:pr.getInterpolation(ca,ma,ha,ga,_a,va,ya,new z),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function xa(e,t,n,r,i,a){da.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?fa.copy(da):(fa.x=a*da.x-i*da.y,fa.y=i*da.x+a*da.y),e.copy(t),e.x+=fa.x,e.y+=fa.y,e.applyMatrix4(pa)}var Sa=new B,Ca=new B,wa=new B,Ta=new B,Ea=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Sa)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Sa.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Sa.copy(this.origin).addScaledVector(this.direction,t),Sa.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Ca.copy(e).add(t).multiplyScalar(.5),wa.copy(t).sub(e).normalize(),Ta.copy(this.origin).sub(Ca);let i=e.distanceTo(t)*.5,a=-this.direction.dot(wa),o=Ta.dot(this.direction),s=-Ta.dot(wa),c=Ta.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Ca).addScaledVector(wa,d),f}intersectSphere(e,t){if(e.radius<0)return null;Sa.subVectors(e.center,this.origin);let n=Sa.dot(this.direction),r=Sa.dot(Sa)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Sa)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,ee,k,A,j,M;if(y>=b&&y>=x?(w=s,D=u,k=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,ee=h,A=_,j=v):(S=l,C=c,T=f,E=d,O=h,ee=m,A=v,j=_)):b>=x?(w=c,D=d,k=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,ee=p,A=v,j=g):(S=s,C=l,T=u,E=f,O=p,ee=h,A=g,j=v)):(w=l,D=f,k=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,ee=m,A=g,j=_):(S=c,C=s,T=d,E=u,O=m,ee=p,A=_,j=g)),w===0)return null;let N=S/w,te=C/w,ne=1/w,re=T-N*D,P=E-te*D,ie=O-N*k,ae=ee-te*k,oe=A-N*M,se=j-te*M,ce=oe*ae-se*ie,le=re*se-P*oe,F=ie*P-ae*re;if(r){if(ce<0||le<0||F<0)return null}else if((ce<0||le<0||F<0)&&(ce>0||le>0||F>0))return null;let I=ce+le+F;if(I===0)return null;let ue=ne*(ce*D+le*k+F*M);return(I>0?ue<0:ue>0)?null:this.at(ue/I,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},eo=class extends aa{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new q(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ct,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},to=new W,no=new Ea,ro=new fi,io=new B,ao=new B,oo=new B,so=new B,co=new B,lo=new B,uo=new B,fo=new z,po=new z,mo=new z,ho=new ft,go=new ft,_o=new B,vo=new B,yo=class extends gn{constructor(e=new Si,t=new eo){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){go.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(ho.fromBufferAttribute(a[e],t),o?go.addScaledVector(ho,r):go.addScaledVector(ho.sub(n),r))}n.add(go)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ro.copy(n.boundingSphere),ro.applyMatrix4(i),no.copy(e.ray).recast(e.near),ro.containsPoint(no.origin)===!1&&(no.intersectSphere(ro,io)===null||no.origin.distanceToSquared(io)>(e.far-e.near)**2)||(to.copy(i).invert(),no.copy(e.ray).applyMatrix4(to),(n.boundingBox===null||no.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,no)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=xo(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=xo(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=xo(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=xo(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function bo(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;vo.copy(s),vo.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(vo);return c<n.near||c>n.far?null:{distance:c,point:vo.clone(),object:e}}function xo(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,ao),e.getVertexAttribute(`position`,c,oo),e.getVertexAttribute(`position`,l,so);let u=bo(e,t,n,r,ao,oo,so,_o);if(u){let t=new B;pr.getBarycoord(_o,ao,oo,so,t),i&&(e.getVertexAttribute(`uv`,s,fo),e.getVertexAttribute(`uv`,c,po),e.getVertexAttribute(`uv`,l,mo),u.uv=new z().addScaledVector(fo,t.x).addScaledVector(po,t.y).addScaledVector(mo,t.z)),a&&(e.getVertexAttribute(`uv1`,s,fo),e.getVertexAttribute(`uv1`,c,po),e.getVertexAttribute(`uv1`,l,mo),u.uv1=new z().addScaledVector(fo,t.x).addScaledVector(po,t.y).addScaledVector(mo,t.z)),o&&(e.getVertexAttribute(`normal`,s,co),e.getVertexAttribute(`normal`,c,lo),e.getVertexAttribute(`normal`,l,uo),u.normal=new B().addScaledVector(co,t.x).addScaledVector(lo,t.y).addScaledVector(uo,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new B,materialIndex:0};pr.getNormal(ao,oo,so,n.normal),u.face=n,u.barycoord=t}return u}var So=new ft,Co=new ft,wo=new ft,To=new ft,Eo=new ft,es=new B,ts=new fi,ns=new W,rs=new Ea,is=class extends yo{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=`attached`,this.bindMatrix=new W,this.bindMatrixInverse=new W,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new mr),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,es),this.boundingBox.expandByPoint(es)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new fi),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,es),this.boundingSphere.expandByPoint(es)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ts.copy(this.boundingSphere),ts.applyMatrix4(r),e.ray.intersectsSphere(ts)!==!1&&(ns.copy(r).invert(),rs.copy(e.ray).applyMatrix4(ns),this.boundingBox===null||rs.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,rs))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e===`position`?this.applyBoneTransform(t,n):(e===`normal`||e===`tangent`)&&(Eo.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,Eo),n.x=Eo.x,n.y=Eo.y,n.z=Eo.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ft,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():F(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;Co.fromBufferAttribute(r.attributes.skinIndex,e),wo.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(So.copy(t),t.set(0,0,0,0)):(So.set(t.x,t.y,t.z,1),t.set(0,0,0)),So.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=wo.getComponent(e);if(r!==0){let i=Co.getComponent(e);To.copy(So).applyMatrix4(n.boneInverses[i]).applyMatrix4(n.bones[i].matrixWorld),t.addScaledVector(To,r)}}return t.isVector4&&(t.w=So.w),t.applyMatrix4(this.bindMatrixInverse)}},as=class extends gn{constructor(){super(),this.isBone=!0,this.type=`Bone`}},os=class extends dt{constructor(e=null,t=1,n=1,i,a,o,s,c,l=r,u=r,d,f){super(null,o,s,c,l,u,i,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ss=new W,cs=new W,ls=class e{constructor(e=[],t=[]){this.uuid=ge(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){F(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new W)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new W;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:cs;ss.multiplyMatrices(i,t[r]),ss.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new os(t,e,e,h,u);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(F(`Skeleton: No bone found with UUID:`,r),i=new as),this.bones.push(i),this.boneInverses.push(new W().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},us=class extends oi{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ds=new W,fs=new W,ps=[],ms=new mr,hs=new W,gs=new yo,_s=new fi,vs=class extends yo{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new us(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,hs)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new mr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ds),ms.copy(e.boundingBox).applyMatrix4(ds),this.boundingBox.union(ms)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new fi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ds),_s.copy(e.boundingSphere).applyMatrix4(ds),this.boundingSphere.union(_s)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(gs.geometry=this.geometry,gs.material=this.material,gs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_s.copy(this.boundingSphere),_s.applyMatrix4(n),e.ray.intersectsSphere(_s)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,ds),fs.multiplyMatrices(n,ds),gs.matrixWorld=fs,gs.raycast(e,ps);for(let e=0,n=ps.length;e<n;e++){let n=ps[e];n.instanceId=i,n.object=this,t.push(n)}ps.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new us(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new os(new Float32Array(r*this.count),r,this.count,v,u));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ys=new fi,bs=new z(.5,.5),xs=new B,Ss=class{constructor(e=new ra,t=new ra,n=new ra,r=new ra,i=new ra,a=new ra){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=re,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ys.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ys.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ys)}intersectsSprite(e){return ys.center.set(0,0,0),ys.radius=.7071067811865476+bs.distanceTo(e.center),ys.applyMatrix4(e.matrixWorld),this.intersectsSphere(ys)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(xs.x=r.normal.x>0?e.max.x:e.min.x,xs.y=r.normal.y>0?e.max.y:e.min.y,xs.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(xs)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Cs=new W,ws=class e{constructor(){this.coordinateSystem=re,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];Cs.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new Ss),n[e].setFromProjectionMatrix(Cs,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Ss),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},Ts=class extends aa{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new q(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Es=new W,ec=new Ea,tc=new fi,nc=new B,rc=class extends gn{constructor(e=new Si,t=new Ts){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),tc.copy(n.boundingSphere),tc.applyMatrix4(r),tc.radius+=i,e.ray.intersectsSphere(tc)===!1)return;Es.copy(r).invert(),ec.copy(e.ray).applyMatrix4(Es);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);nc.fromBufferAttribute(l,n),ic(nc,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)nc.fromBufferAttribute(l,a),ic(nc,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function ic(e,t,n,r,i,a,o){let s=ec.distanceSqToPoint(e);if(s<n){let n=new B;ec.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ac=class extends dt{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},oc=class extends dt{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},sc=class extends dt{constructor(e,t,n=l,i,a,o,s=r,c=r,u,d=g,f=1){if(d!==1026&&d!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:f},i,a,o,s,c,d,n,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ct(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},cc=class extends sc{constructor(e,t=l,n=301,i,a,o=r,s=r,c,u=g){let d={width:e,height:e,depth:1},f=[d,d,d,d,d,d];super(e,e,t,n,i,a,o,s,c,u),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},lc=class extends dt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},uc=class e extends Si{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new J(c,3)),this.setAttribute(`normal`,new J(l,3)),this.setAttribute(`uv`,new J(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new B;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},dc=class e extends Si{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new B,l=new z;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new J(a,3)),this.setAttribute(`normal`,new J(o,3)),this.setAttribute(`uv`,new J(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},fc=class e extends Si{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new B,r=new B,i=new B;for(let a=0;a<t.length;a+=3)l(t[a+0],n),l(t[a+1],r),l(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new B;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new B;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=f(e)/2/Math.PI+.5,r=p(e)/Math.PI+.5;a.push(n,1-r)}u(),s()}(),this.setAttribute(`position`,new J(i,3)),this.setAttribute(`normal`,new J(i.slice(),3)),this.setAttribute(`uv`,new J(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(c(a[e][n+1]),c(a[e+1][n]),c(a[e][n])):(c(a[e][n+1]),c(a[e+1][n+1]),c(a[e+1][n]))}}function s(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function c(e){i.push(e.x,e.y,e.z)}function l(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function u(){let e=new B,t=new B,n=new B,r=new B,o=new z,s=new z,c=new z;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=f(r);d(o,u+0,e,p),d(s,u+2,t,p),d(c,u+4,n,p)}}function d(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function f(e){return Math.atan2(e.z,-e.x)}function p(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},pc=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){F(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new z:new B);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new B,r=[],i=[],a=[],o=new B,s=new W;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new B)}i[0]=new B,a[0]=new B;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(R(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(R(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},mc=class extends pc{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new z){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},hc=class extends mc{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function gc(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var _c=new B,vc=new B,yc=new gc,bc=new gc,xc=new gc,Sc=class extends pc{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new B){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o,c,l;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1),this.closed||o>0?c=r[(o-1)%i]:(vc.subVectors(r[0],r[1]).add(r[0]),c=vc);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(_c.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=_c),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),yc.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),bc.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),xc.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(yc.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),bc.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),xc.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(yc.calc(s),bc.calc(s),xc.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new B().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Cc(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function wc(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+function(e,t){return 2*(1-e)*e*t}(e,n)+function(e,t){return e*e*t}(e,r)}function Tc(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+function(e,t){return 3*(1-e)*e*e*t}(e,r)+function(e,t){return e*e*e*t}(e,i)}var Ec=class extends pc{constructor(e=new z,t=new z,n=new z,r=new z){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new z){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(Tc(e,r.x,i.x,a.x,o.x),Tc(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},el=class extends pc{constructor(e=new B,t=new B,n=new B,r=new B){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new B){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(Tc(e,r.x,i.x,a.x,o.x),Tc(e,r.y,i.y,a.y,o.y),Tc(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},tl=class extends pc{constructor(e=new z,t=new z){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new z){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},nl=class extends pc{constructor(e=new B,t=new B){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new B){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},rl=class extends pc{constructor(e=new z,t=new z,n=new z){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new z){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(wc(e,r.x,i.x,a.x),wc(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},il=class extends pc{constructor(e=new B,t=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new B){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(wc(e,r.x,i.x,a.x),wc(e,r.y,i.y,a.y),wc(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},al=class extends pc{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new z){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(Cc(o,s.x,c.x,l.x,u.x),Cc(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new z().fromArray(n))}return this}},ol=Object.freeze({__proto__:null,ArcCurve:hc,CatmullRomCurve3:Sc,CubicBezierCurve:Ec,CubicBezierCurve3:el,EllipseCurve:mc,LineCurve:tl,LineCurve3:nl,QuadraticBezierCurve:rl,QuadraticBezierCurve3:il,SplineCurve:al}),sl=class extends pc{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new ol[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new ol[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},cl=class extends sl{constructor(e){super(),this.type=`Path`,this.currentPoint=new z,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new tl(this.currentPoint.clone(),new z(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new rl(this.currentPoint.clone(),new z(e,t),new z(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new Ec(this.currentPoint.clone(),new z(e,t),new z(n,r),new z(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new al([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new mc(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ll=class extends cl{constructor(e){super(e),this.uuid=ge(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new cl().fromJSON(n))}return this}};function ul(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=dl(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=vl(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return pl(a,o,n,s,c,l,0),o}function dl(e,t,n,r,i){let a;if(i===hu(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=fu(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=fu(i/r|0,e[i],e[i+1],a);return a&&iu(a,a.next)&&(pu(a),a=a.next),a}function fl(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(iu(n,n.next)||ru(n.prev,n,n.next)===0)){if(pu(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function pl(e,t,n,r,i,a,o){if(!e)return;!o&&a&&Cl(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?hl(e,r,i,a):ml(e))t.push(c.i,e.i,l.i),pu(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=gl(fl(e),t),pl(e,t,n,r,i,a,2)):o===2&&_l(e,t,n,r,i,a):pl(fl(e),t,n,r,i,a,1);break}}}function ml(e){let t=e.prev,n=e,r=e.next;if(ru(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&tu(i,s,a,c,o,l,m.x,m.y)&&ru(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function hl(e,t,n,r){let i=e.prev,a=e,o=e.next;if(ru(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=Tl(p,m,t,n,r),v=Tl(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&tu(s,u,c,d,l,f,y.x,y.y)&&ru(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&tu(s,u,c,d,l,f,b.x,b.y)&&ru(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&tu(s,u,c,d,l,f,y.x,y.y)&&ru(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&tu(s,u,c,d,l,f,b.x,b.y)&&ru(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function gl(e,t){let n=e;do{let r=n.prev,i=n.next.next;!iu(r,i)&&au(r,n,n.next,i)&&lu(r,i)&&lu(i,r)&&(t.push(r.i,n.i,i.i),pu(n),pu(n.next),n=e=i),n=n.next}while(n!==e);return fl(n)}function _l(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&nu(o,e)){let s=du(o,e);o=fl(o,o.next),s=fl(s,s.next),pl(o,t,n,r,i,a,0),pl(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function vl(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=dl(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(El(o))}i.sort(yl);for(let e=0;e<i.length;e++)n=bl(i[e],n);return n}function yl(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function bl(e,t){let n=xl(e,t);if(!n)return t;let r=du(n,e);return fl(r,r.next),fl(n,n.next)}function xl(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(iu(e,n))return n;do{if(iu(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&eu(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);lu(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&Sl(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function Sl(e,t){return ru(e.prev,e,t.prev)<0&&ru(t.next,e,e.next)<0}function Cl(e,t,n,r){let i=e;do i.z===0&&(i.z=Tl(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,wl(i)}function wl(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function Tl(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function El(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function eu(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function tu(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&eu(e,t,n,r,i,a,o,s)}function nu(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!cu(e,t)&&(lu(e,t)&&lu(t,e)&&uu(e,t)&&(ru(e.prev,e,t.prev)||ru(e,t.prev,t))||iu(e,t)&&ru(e.prev,e,e.next)>0&&ru(t.prev,t,t.next)>0)}function ru(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function iu(e,t){return e.x===t.x&&e.y===t.y}function au(e,t,n,r){let i=su(ru(e,t,n)),a=su(ru(e,t,r)),o=su(ru(n,r,e)),s=su(ru(n,r,t));return!!(i!==a&&o!==s||i===0&&ou(e,n,t)||a===0&&ou(e,r,t)||o===0&&ou(n,e,r)||s===0&&ou(n,t,r))}function ou(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function su(e){return e>0?1:e<0?-1:0}function cu(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&au(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function lu(e,t){return ru(e.prev,e,e.next)<0?ru(e,t,e.next)>=0&&ru(e,e.prev,t)>=0:ru(e,t,e.prev)<0||ru(e,e.next,t)<0}function uu(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function du(e,t){let n=mu(e.i,e.x,e.y),r=mu(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function fu(e,t,n,r){let i=mu(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function pu(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function mu(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function hu(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var gu=class{static triangulate(e,t,n=2){return ul(e,t,n)}},_u=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];vu(e),yu(n,e);let a=e.length;t.forEach(vu);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,yu(n,t[e]);let o=gu.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function vu(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function yu(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var bu=class e extends fc{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},xu=class e extends Si{constructor(e=[new z(0,-.5),new z(.5,0),new z(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=R(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new B,d=new z,f=new B,p=new B,m=new B,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new J(a,3)),this.setAttribute(`uv`,new J(o,2)),this.setAttribute(`normal`,new J(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},Su=class e extends fc{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Cu=class e extends Si{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new J(p,3)),this.setAttribute(`normal`,new J(m,3)),this.setAttribute(`uv`,new J(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},wu=class e extends Si{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new B,p=new z;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new J(s,3)),this.setAttribute(`normal`,new J(c,3)),this.setAttribute(`uv`,new J(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Tu=class e extends Si{constructor(e=new ll([new z(0,.5),new z(-.5,-.5),new z(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new J(r,3)),this.setAttribute(`normal`,new J(i,3)),this.setAttribute(`uv`,new J(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;_u.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];_u.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=_u.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return Eu(this.parameters.shapes,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}};function Eu(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}var ed=class e extends Si{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new B,d=new B,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new J(p,3)),this.setAttribute(`normal`,new J(m,3)),this.setAttribute(`uv`,new J(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function td(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(rd(i))i.isRenderTargetTexture?(F(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(rd(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function nd(e){let t={};for(let n=0;n<e.length;n++){let r=td(e[n]);for(let e in r)t[e]=r[e]}return t}function rd(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function id(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function ad(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:nt.workingColorSpace}var od={clone:td,merge:nd},sd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ld=class extends aa{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=sd,this.fragmentShader=cd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=td(e.uniforms),this.uniformsGroups=id(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new q().setHex(r.value);break;case`v2`:this.uniforms[n].value=new z().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new B().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new ft().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new V().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new W().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ud=class extends ld{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},dd=class extends aa{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new q(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new q(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new z(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ct,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},fd=class extends aa{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},pd=class extends aa{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function md(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function hd(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var gd=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},_d=class extends gd{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:D,endingEnd:D}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case O:i=e,o=2*t-n;break;case ee:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case O:a=e,s=2*n-t;break;case ee:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},vd=class extends gd{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},yd=class extends gd{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},bd=class extends gd{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=Cd(n,t,g,y,r);i[p]=xd(x,o,_,b,m)}return i}};function xd(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Sd(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Cd(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=xd(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Sd(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var wd=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=md(t,this.TimeBufferType),this.values=md(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:md(e.times,Array),values:md(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),hd(e.settings)&&(n.settings={inTangents:md(e.settings.inTangents,Array),outTangents:md(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new yd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new vd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new _d(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new bd(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case C:t=this.InterpolantFactoryMethodDiscrete;break;case w:t=this.InterpolantFactoryMethodLinear;break;case T:t=this.InterpolantFactoryMethodSmooth;break;case E:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return F(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return C;case this.InterpolantFactoryMethodLinear:return w;case this.InterpolantFactoryMethodSmooth:return T;case this.InterpolantFactoryMethodBezier:return E}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;hd(this.settings)&&(Td(this.settings.inTangents,e),Td(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;hd(this.settings)&&(Ed(this.settings.inTangents,e),Ed(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(I(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(I(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){I(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){I(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ie(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){I(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===T,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,hd(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Td(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function Ed(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}wd.prototype.ValueTypeName=``,wd.prototype.TimeBufferType=Float32Array,wd.prototype.ValueBufferType=Float32Array,wd.prototype.DefaultInterpolation=w;var ef=class extends wd{constructor(e,t,n){super(e,t,n)}};ef.prototype.ValueTypeName=`bool`,ef.prototype.ValueBufferType=Array,ef.prototype.DefaultInterpolation=C,ef.prototype.InterpolantFactoryMethodLinear=void 0,ef.prototype.InterpolantFactoryMethodSmooth=void 0;var tf=class extends wd{constructor(e,t,n,r){super(e,t,n,r)}};tf.prototype.ValueTypeName=`color`;var nf=class extends wd{constructor(e,t,n,r){super(e,t,n,r)}};nf.prototype.ValueTypeName=`number`;var rf=class extends gd{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)Ce.slerpFlat(i,0,a,c-o,a,c,s);return i}},af=class extends wd{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new rf(this.times,this.values,this.getValueSize(),e)}};af.prototype.ValueTypeName=`quaternion`,af.prototype.InterpolantFactoryMethodSmooth=void 0;var of=class extends wd{constructor(e,t,n){super(e,t,n)}};of.prototype.ValueTypeName=`string`,of.prototype.ValueBufferType=Array,of.prototype.DefaultInterpolation=C,of.prototype.InterpolantFactoryMethodLinear=void 0,of.prototype.InterpolantFactoryMethodSmooth=void 0;var sf=class extends wd{constructor(e,t,n,r){super(e,t,n,r)}};sf.prototype.ValueTypeName=`vector`;var cf=class extends gn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new q(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},lf=class extends cf{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new q(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},uf=new W,df=new B,ff=new B,pf=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new z(512,512),this.mapType=s,this.map=null,this.mapPass=null,this.matrix=new W,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ss,this._frameExtents=new z(1,1),this._viewportCount=1,this._viewports=[new ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;df.setFromMatrixPosition(e.matrixWorld),t.position.copy(df),ff.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ff),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){uf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(uf,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(uf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},mf=new B,hf=new Ce,gf=new B,_f=class extends gn{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new W,this.projectionMatrix=new W,this.projectionMatrixInverse=new W,this.coordinateSystem=re,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(mf,hf,gf),gf.x===1&&gf.y===1&&gf.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(mf,hf,gf.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(mf,hf,gf),gf.x===1&&gf.y===1&&gf.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(mf,hf,gf.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},vf=new B,yf=new z,bf=new z,xf=class extends _f{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=he*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(me*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return he*2*Math.atan(Math.tan(me*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){vf.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(vf.x,vf.y).multiplyScalar(-e/vf.z),vf.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(vf.x,vf.y).multiplyScalar(-e/vf.z)}getViewSize(e,t){return this.getViewBounds(e,yf,bf),t.subVectors(bf,yf)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(me*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Sf=class extends _f{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Cf=class extends pf{constructor(){super(new Sf(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},wf=class extends cf{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.target=new gn,this.shadow=new Cf}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Tf=class extends Si{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},Ef=-90,ep=1,tp=class extends gn{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new xf(Ef,ep,e,t);r.layers=this.layers,this.add(r);let i=new xf(Ef,ep,e,t);i.layers=this.layers,this.add(i);let a=new xf(Ef,ep,e,t);a.layers=this.layers,this.add(a);let o=new xf(Ef,ep,e,t);o.layers=this.layers,this.add(o);let s=new xf(Ef,ep,e,t);s.layers=this.layers,this.add(s);let c=new xf(Ef,ep,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},np=class extends xf{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},rp=RegExp(`[\\[\\]\\.:\\/]`,`g`),ip=`[^\\[\\]\\.:\\/]`,ap=`((?:WC+[\\/:])*)`.replace(`WC`,ip),op=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,ip),sp=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,ip),cp=RegExp(`^`+ap+`([^\\[\\]:\\/]+)?`+op+sp+`$`),lp=[`material`,`materials`,`bones`,`map`],up=[`__proto__`,`constructor`,`prototype`],dp=class{constructor(e,t,n){let r=n||fp.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},fp=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(rp,``)}static parseTrackName(e){let t=cp.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);lp.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){F(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(up.includes(r)||up.includes(n.objectIndex)||up.includes(i)||up.includes(a)){I(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){I(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){I(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){I(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){I(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){I(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){I(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){I(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){I(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){I(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){I(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){I(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};fp.Composite=dp,fp.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},fp.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},fp.prototype.GetterByBindingType=[fp.prototype._getValue_direct,fp.prototype._getValue_array,fp.prototype._getValue_arrayElement,fp.prototype._getValue_toArray],fp.prototype.SetterByBindingTypeAndVersioning=[[fp.prototype._setValue_direct,fp.prototype._setValue_direct_setNeedsUpdate,fp.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[fp.prototype._setValue_array,fp.prototype._setValue_array_setNeedsUpdate,fp.prototype._setValue_array_setMatrixWorldNeedsUpdate],[fp.prototype._setValue_arrayElement,fp.prototype._setValue_arrayElement_setNeedsUpdate,fp.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[fp.prototype._setValue_fromArray,fp.prototype._setValue_fromArray_setNeedsUpdate,fp.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};function pp(e,t,n,r){let i=mp(r);switch(n){case 1021:return e*t;case v:case y:return e*t/i.components*i.byteLength;case b:case x:return e*t*2/i.components*i.byteLength;case 1022:return e*t*3/i.components*i.byteLength;case h:case S:return e*t*4/i.components*i.byteLength;case 33776:case 33777:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(e,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(e,8)*Math.max(t,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 37496:case 37490:case 37491:case 37808:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(e/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(e/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function mp(e){switch(e){case s:case 1010:return{byteLength:1,components:1};case c:case 1011:case d:return{byteLength:2,components:1};case f:case p:return{byteLength:2,components:4};case l:case 1013:case u:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?F(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function hp(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function gp(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var Y={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},_p=class extends mt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ac(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new uc(5,5,5),i=new ld({name:`CubemapFromEquirect`,uniforms:td(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let o=new yo(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=a),new tp(1,10,this).update(e,o),t.minFilter=s,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},vp=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new tp(1,10,null),this._boxMesh=new yo(new uc(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=xp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function yp(e,t,n){return new _p(e,{minFilter:o,generateMipmaps:t,type:d,colorSpace:A,depthBuffer:n})}function bp(e,t,n){return new ld({name:e,uniforms:t,vertexShader:Y.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function xp(e){return bp(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function Sp(e){return bp(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Cp=256,wp=256,Tp=512,Ep=class{constructor(e){this._cubeMapGenerator=new vp(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,o=Math.min(Math.max(ye(6/i),16),Cp),s=Math.min(2*o,wp),c=2/s,l=2/o,u=Math.max(Math.sqrt(Math.max(i*i-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=yp(o,!1,!1),n.texture.minFilter=a);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=em());let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/s),f.sourceSize.value=s,f.radius.value=o>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(ye(n),wp),Tp);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=yp(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function em(){return bp(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var X={common:{diffuse:{value:new q(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new V},alphaMap:{value:null},alphaMapTransform:{value:new V},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new V}},envmap:{envMap:{value:null},envMapRotation:{value:new V},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new V}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new V}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new V},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new V},normalScale:{value:new z(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new V},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new V}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new V}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new V}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new q(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new q(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new V},alphaTest:{value:0},uvTransform:{value:new V}},sprite:{diffuse:{value:new q(0xffffff)},opacity:{value:1},center:{value:new z(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new V},alphaMap:{value:null},alphaMapTransform:{value:new V},alphaTest:{value:0}}},tm={basic:{uniforms:nd([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.fog]),vertexShader:Y.meshbasic_vert,fragmentShader:Y.meshbasic_frag},lambert:{uniforms:nd([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new q(0)},envMapIntensity:{value:1}}]),vertexShader:Y.meshlambert_vert,fragmentShader:Y.meshlambert_frag},phong:{uniforms:nd([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new q(0)},specular:{value:new q(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Y.meshphong_vert,fragmentShader:Y.meshphong_frag},standard:{uniforms:nd([X.common,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.roughnessmap,X.metalnessmap,X.fog,X.lights,{emissive:{value:new q(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Y.meshphysical_vert,fragmentShader:Y.meshphysical_frag},toon:{uniforms:nd([X.common,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.gradientmap,X.fog,X.lights,{emissive:{value:new q(0)}}]),vertexShader:Y.meshtoon_vert,fragmentShader:Y.meshtoon_frag},matcap:{uniforms:nd([X.common,X.bumpmap,X.normalmap,X.displacementmap,X.fog,{matcap:{value:null}}]),vertexShader:Y.meshmatcap_vert,fragmentShader:Y.meshmatcap_frag},points:{uniforms:nd([X.points,X.fog]),vertexShader:Y.points_vert,fragmentShader:Y.points_frag},dashed:{uniforms:nd([X.common,X.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Y.linedashed_vert,fragmentShader:Y.linedashed_frag},depth:{uniforms:nd([X.common,X.displacementmap]),vertexShader:Y.depth_vert,fragmentShader:Y.depth_frag},normal:{uniforms:nd([X.common,X.bumpmap,X.normalmap,X.displacementmap,{opacity:{value:1}}]),vertexShader:Y.meshnormal_vert,fragmentShader:Y.meshnormal_frag},sprite:{uniforms:nd([X.sprite,X.fog]),vertexShader:Y.sprite_vert,fragmentShader:Y.sprite_frag},background:{uniforms:{uvTransform:{value:new V},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Y.background_vert,fragmentShader:Y.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new V}},vertexShader:Y.backgroundCube_vert,fragmentShader:Y.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Y.cube_vert,fragmentShader:Y.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Y.equirect_vert,fragmentShader:Y.equirect_frag},distance:{uniforms:nd([X.common,X.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Y.distance_vert,fragmentShader:Y.distance_frag},shadow:{uniforms:nd([X.lights,X.fog,{color:{value:new q(0)},opacity:{value:1}}]),vertexShader:Y.shadow_vert,fragmentShader:Y.shadow_frag}};tm.physical={uniforms:nd([tm.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new V},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new V},clearcoatNormalScale:{value:new z(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new V},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new V},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new V},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new V},sheen:{value:0},sheenColor:{value:new q(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new V},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new V},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new V},transmissionSamplerSize:{value:new z},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new V},attenuationDistance:{value:0},attenuationColor:{value:new q(0)},specularColor:{value:new q(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new V},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new V},anisotropyVector:{value:new z},anisotropyMap:{value:null},anisotropyMapTransform:{value:new V}}]),vertexShader:Y.meshphysical_vert,fragmentShader:Y.meshphysical_frag};var nm={r:0,b:0,g:0},rm=new W,im=new V;im.set(-1,0,0,0,1,0,0,0,1);function am(e,t,n,r,i,a){let o=new q(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?g(e):t.get(n)}return n}function g(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new Ep(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function _(t,r){t.getRGB(nm,ad(e)),n.buffers.color.setClear(nm.r,nm.g,nm.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,_(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,_(o,s)},render:function(t){let r=!1,i=h(t);i===null?_(o,s):i&&i.isColor&&(_(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new yo(new uc(1,1,1),new ld({name:`BackgroundCubeMaterial`,uniforms:td(tm.backgroundCube.uniforms),vertexShader:tm.backgroundCube.vertexShader,fragmentShader:tm.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(rm.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(im),l.material.toneMapped=nt.getTransfer(i.colorSpace)!==M,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new yo(new Cu(2,2),new ld({name:`BackgroundMaterial`,uniforms:td(tm.background.uniforms),vertexShader:tm.background.vertexShader,fragmentShader:tm.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=nt.getTransfer(i.colorSpace)!==M,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function om(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function sm(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function cm(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(F(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&F(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&F(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function lm(e){let t=this,n=null,r=0,i=!1,a=!1,o=new ra,s=new V,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var um=256,dm=3,fm=20,pm=256,mm=16,hm=3,gm=new B,_m=new q,vm=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new vp(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=gm}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(_m));let h=new tp(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(um,ye(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?um:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=yp(e,!1,!1),n=Math.log2(e)-dm;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=yp(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ym(),this._integrationMaterial=bm());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/mm);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-hm)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(pm*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=xm());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function ym(){return bp(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${pm}u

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
	`)}function bm(){return bp(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:mm}},`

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
	`)}function xm(){return bp(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${fm}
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
	`)}function Sm(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new _p(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new vm(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new vm(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function Cm(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&ue(`WebGLRenderer: `+e+` extension not supported.`),t}}}function wm(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?ci:si)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function Tm(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function Em(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:I(`WebGLInfo: Unknown draw mode:`,r)}}}}function eh(e,t,n){let r=new WeakMap,i=new ft;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=l===void 0?0:l.length,f=r.get(o);if(f===void 0||f.count!==d){f!==void 0&&f.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],p=0;e===!0&&(p=1),n===!0&&(p=2),a===!0&&(p=3);let m=o.attributes.position.count*p,h=1;m>t.maxTextureSize&&(h=Math.ceil(m/t.maxTextureSize),m=t.maxTextureSize);let g=new Float32Array(m*h*4*d),_=new U(g,m,h,d);_.type=u,_.needsUpdate=!0;let v=p*4;for(let t=0;t<d;t++){let r=s[t],o=c[t],u=l[t],d=m*h*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}f={count:d,texture:_,size:new z(m,h)},r.set(o,f);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,f.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,f.size)}}}function th(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var nh={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function rh(e,t,n,r,i,a){let o=new mt(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new Si;u.setAttribute(`position`,new J([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new J([0,2,0,0,2,0],2));let f=new ud({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new yo(u,f),h=new Sf(-1,1,1,-1,0,1),g=null,v=null,y=!1,b,x=null,S=[],C=!1,w=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<S.length;n++){let r=S[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){S=e,C=S.length>0&&S[0].isRenderPass===!0;let t=o.width,n=o.height;S.length>0&&s===null&&(s=new mt(t,n,{type:d,depthBuffer:!1,stencilBuffer:!1}),c=new mt(t,n,{type:d,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&S.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new sc(t,n),a===!0&&(l.format=_,l.type=m)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<S.length;e++){let i=S[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(y||e.toneMapping===0&&S.length===0)return!1;if(x=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return C===!1&&e.setRenderTarget(o),b=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return C},this.end=function(e){e.toneMapping=b,y=!0;let t=performance.now(),n=(t-w)/1e3;w=t;let r=o,i=s;for(let t=0;t<S.length;t++){let a=S[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(g!==e.outputColorSpace||v!==e.toneMapping){g=e.outputColorSpace,v=e.toneMapping,f.defines={},nt.getTransfer(g)===`srgb`&&(f.defines.SRGB_TRANSFER=``);let t=nh[v];t&&(f.defines[t]=``),f.needsUpdate=!0}f.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(x),e.render(p,h),x=null,y=!1},this.isCompositing=function(){return y},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),f.dispose()}}var ih=new dt,ah=new sc(1,1),oh=new cc(1),sh=new U,ch=new ht,lh=new ac,uh=[],dh=[],fh=new Float32Array(16),ph=new Float32Array(9),mh=new Float32Array(4);function hh(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=uh[i];if(a===void 0&&(a=new Float32Array(i),uh[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function gh(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function _h(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function vh(e,t){let n=dh[t];n===void 0&&(n=new Int32Array(t),dh[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function yh(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function bh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(gh(n,t))return;e.uniform2fv(this.addr,t),_h(n,t)}}function xh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(gh(n,t))return;e.uniform3fv(this.addr,t),_h(n,t)}}function Sh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(gh(n,t))return;e.uniform4fv(this.addr,t),_h(n,t)}}function Ch(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(gh(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),_h(n,t)}else{if(gh(n,r))return;mh.set(r),e.uniformMatrix2fv(this.addr,!1,mh),_h(n,r)}}function wh(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(gh(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),_h(n,t)}else{if(gh(n,r))return;ph.set(r),e.uniformMatrix3fv(this.addr,!1,ph),_h(n,r)}}function Th(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(gh(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),_h(n,t)}else{if(gh(n,r))return;fh.set(r),e.uniformMatrix4fv(this.addr,!1,fh),_h(n,r)}}function Eh(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function eg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(gh(n,t))return;e.uniform2iv(this.addr,t),_h(n,t)}}function tg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(gh(n,t))return;e.uniform3iv(this.addr,t),_h(n,t)}}function ng(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(gh(n,t))return;e.uniform4iv(this.addr,t),_h(n,t)}}function rg(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function ig(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(gh(n,t))return;e.uniform2uiv(this.addr,t),_h(n,t)}}function ag(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(gh(n,t))return;e.uniform3uiv(this.addr,t),_h(n,t)}}function og(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(gh(n,t))return;e.uniform4uiv(this.addr,t),_h(n,t)}}function sg(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function cg(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?sg(ah):ih,n.setTexture2D(t||a,i)}function lg(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||ch,i)}function ug(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?sg(oh):lh,n.setTextureCube(t||a,i)}function dg(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||sh,i)}function fg(e){switch(e){case 5126:return yh;case 35664:return bh;case 35665:return xh;case 35666:return Sh;case 35674:return Ch;case 35675:return wh;case 35676:return Th;case 5124:case 35670:return Eh;case 35667:case 35671:return eg;case 35668:case 35672:return tg;case 35669:case 35673:return ng;case 5125:return rg;case 36294:return ig;case 36295:return ag;case 36296:return og;case 35678:case 36198:case 36298:case 36306:case 35682:return cg;case 35679:case 36299:case 36307:return lg;case 35680:case 36300:case 36308:case 36293:return ug;case 36289:case 36303:case 36311:case 36292:return dg}}function pg(e,t){e.uniform1fv(this.addr,t)}function mg(e,t){let n=hh(t,this.size,2);e.uniform2fv(this.addr,n)}function hg(e,t){let n=hh(t,this.size,3);e.uniform3fv(this.addr,n)}function gg(e,t){let n=hh(t,this.size,4);e.uniform4fv(this.addr,n)}function _g(e,t){let n=hh(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function vg(e,t){let n=hh(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function yg(e,t){let n=hh(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function bg(e,t){e.uniform1iv(this.addr,t)}function xg(e,t){e.uniform2iv(this.addr,t)}function Sg(e,t){e.uniform3iv(this.addr,t)}function Cg(e,t){e.uniform4iv(this.addr,t)}function wg(e,t){e.uniform1uiv(this.addr,t)}function Tg(e,t){e.uniform2uiv(this.addr,t)}function Eg(e,t){e.uniform3uiv(this.addr,t)}function e_(e,t){e.uniform4uiv(this.addr,t)}function t_(e,t,n){let r=this.cache,i=t.length,a=vh(n,i),o;gh(r,a)||(e.uniform1iv(this.addr,a),_h(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?sg(ah):ih;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function n_(e,t,n){let r=this.cache,i=t.length,a=vh(n,i);gh(r,a)||(e.uniform1iv(this.addr,a),_h(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||ch,a[e])}function r_(e,t,n){let r=this.cache,i=t.length,a=vh(n,i),o;gh(r,a)||(e.uniform1iv(this.addr,a),_h(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?sg(oh):lh;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function i_(e,t,n){let r=this.cache,i=t.length,a=vh(n,i);gh(r,a)||(e.uniform1iv(this.addr,a),_h(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||sh,a[e])}function a_(e){switch(e){case 5126:return pg;case 35664:return mg;case 35665:return hg;case 35666:return gg;case 35674:return _g;case 35675:return vg;case 35676:return yg;case 5124:case 35670:return bg;case 35667:case 35671:return xg;case 35668:case 35672:return Sg;case 35669:case 35673:return Cg;case 5125:return wg;case 36294:return Tg;case 36295:return Eg;case 36296:return e_;case 35678:case 36198:case 36298:case 36306:case 35682:return t_;case 35679:case 36299:case 36307:return n_;case 35680:case 36300:case 36308:case 36293:return r_;case 36289:case 36303:case 36311:case 36292:return i_}}var o_=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=fg(t.type)}},s_=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=a_(t.type)}},c_=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},l_=/(\w+)(\])?(\[|\.)?/g;function u_(e,t){e.seq.push(t),e.map[t.id]=t}function d_(e,t,n){let r=e.name,i=r.length;for(l_.lastIndex=0;;){let a=l_.exec(r),o=l_.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){u_(n,l===void 0?new o_(s,e,t):new s_(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new c_(s),u_(n,e)),n=e}}}var f_=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);d_(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function p_(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var m_=37297,h_=0;function g_(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var __=new V;function v_(e){nt._getMatrix(__,nt.workingColorSpace,e);let t=`mat3( ${__.elements.map(e=>e.toFixed(4))} )`;switch(nt.getTransfer(e)){case j:return[t,`LinearTransferOETF`];case M:return[t,`sRGBTransferOETF`];default:return F(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function y_(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+g_(e.getShaderSource(t),r)}return i}var b_={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},x_=new B;function S_(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function C_(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function w_(e){return e!==``}function T_(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function E_(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var e1=/^[ \t]*#include +<([\w\d./]+)>/gm;function t1(e){return e.replace(e1,n1)}function n1(e,t){let n=Y[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return t1(n)}var r1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function i1(e){return e.replace(r1,a1)}function a1(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function o1(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var s1={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},c1={302:`ENVMAP_MODE_REFRACTION`},l1={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function u1(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return s1[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:c1[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:l1[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(w_).join(`
`),p=S_(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(w_).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(w_).join(`
`)).length>0&&(g+=`
`)):(h=[o1(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(w_).join(`
`),g=[o1(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Y.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=b_[t];return n===void 0?(F(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Y.colorspace_pars_fragment,function(e,t){let n=v_(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(nt.getLuminanceCoefficients(x_),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${x_.x.toFixed(4)}, ${x_.y.toFixed(4)}, ${x_.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(w_).join(`
`)),o=t1(o),o=T_(o,n),o=E_(o,n),s=t1(s),s=T_(s,n),s=E_(s,n),o=i1(o),s=i1(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=p_(i,i.VERTEX_SHADER,v),x=p_(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=y_(i,b,`vertex`),n=y_(i,x,`fragment`);I(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):F(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new f_(i,m),w=C_(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,m_)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=h_++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var d1=0,f1=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new p1(e),t.set(e,n)),n}},p1=class{constructor(e){this.id=d1++,this.code=e,this.usedTimes=0}};function m1(e,t,n,r,i,a){let o=new wt,s=new f1,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&F(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,ee,k;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=tm[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),ee=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,N=m.isBatchedMesh===!0,te=!!i.map,ne=!!i.matcap,re=!!x,P=re&&x.isPMREMTexture===!0,ie=!!i.aoMap,ae=!!i.lightMap,oe=!!i.bumpMap&&i.wireframe===!1,se=!!i.normalMap,ce=!!i.displacementMap,le=!!i.emissiveMap,I=!!i.metalnessMap,ue=!!i.roughnessMap,de=i.anisotropy>0,fe=i.clearcoat>0,pe=i.diffuseRoughness>0,L=i.dispersion>0,me=i.retroreflectivity>0,he=i.iridescence>0,ge=i.sheen>0,R=i.transmission>0,_e=de&&!!i.anisotropyMap,ve=fe&&!!i.clearcoatMap,ye=fe&&!!i.clearcoatNormalMap,be=fe&&!!i.clearcoatRoughnessMap,xe=pe&&!!i.diffuseRoughnessMap,Se=he&&!!i.iridescenceMap,z=he&&!!i.iridescenceThicknessMap,Ce=ge&&!!i.sheenColorMap,B=ge&&!!i.sheenRoughnessMap,we=!!i.specularMap,Te=!!i.specularColorMap,V=!!i.specularIntensityMap,Ee=R&&!!i.transmissionMap,et=R&&!!i.thicknessMap,tt=!!i.gradientMap,rt=!!i.alphaMap,it=i.alphaTest>0,at=!!i.alphaHash,ot=!!i.extensions,st=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(st=e.toneMapping);let ct=P?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,lt={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:ee,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:N,batchingColor:N&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:nt.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:te,matcap:ne,envMap:re,envMapMode:re&&x.mapping,envMapPMREM:P,envMapMaxLod:P?ct.length-1:null,envMapSize:P?ct[0].width:null,aoMap:ie,lightMap:ae,bumpMap:oe,normalMap:se,displacementMap:ce,emissiveMap:le,normalMapObjectSpace:se&&i.normalMapType===1,normalMapTangentSpace:se&&i.normalMapType===0,packedNormalMap:se&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:I,roughnessMap:ue,anisotropy:de,anisotropyMap:_e,clearcoat:fe,clearcoatMap:ve,clearcoatNormalMap:ye,clearcoatRoughnessMap:be,diffuseRoughness:pe,diffuseRoughnessMap:xe,dispersion:L,retroreflection:me,iridescence:he,iridescenceMap:Se,iridescenceThicknessMap:z,sheen:ge,sheenColorMap:Ce,sheenRoughnessMap:B,specularMap:we,specularColorMap:Te,specularIntensityMap:V,transmission:R,transmissionMap:Ee,thicknessMap:et,gradientMap:tt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:rt,alphaTest:it,alphaHash:at,combine:i.combine,mapUv:te&&p(i.map.channel),aoMapUv:ie&&p(i.aoMap.channel),lightMapUv:ae&&p(i.lightMap.channel),bumpMapUv:oe&&p(i.bumpMap.channel),normalMapUv:se&&p(i.normalMap.channel),displacementMapUv:ce&&p(i.displacementMap.channel),emissiveMapUv:le&&p(i.emissiveMap.channel),metalnessMapUv:I&&p(i.metalnessMap.channel),roughnessMapUv:ue&&p(i.roughnessMap.channel),anisotropyMapUv:_e&&p(i.anisotropyMap.channel),clearcoatMapUv:ve&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:ye&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:be&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:xe&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Se&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:z&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:B&&p(i.sheenRoughnessMap.channel),specularMapUv:we&&p(i.specularMap.channel),specularColorMapUv:Te&&p(i.specularColorMap.channel),specularIntensityMapUv:V&&p(i.specularIntensityMap.channel),transmissionMapUv:Ee&&p(i.transmissionMap.channel),thicknessMapUv:et&&p(i.thicknessMap.channel),alphaMapUv:rt&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(se||de),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(te||rt),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&se===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:st,decodeVideoTexture:te&&i.map.isVideoTexture===!0&&nt.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:le&&i.emissiveMap.isVideoTexture===!0&&nt.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:ot&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ot&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return lt.vertexUv1s=c.has(1),lt.vertexUv2s=c.has(2),lt.vertexUv3s=c.has(3),c.clear(),lt},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(m(t,e),h(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=tm[t];n=od.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new u1(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function h1(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function g1(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function _1(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function v1(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||g1),r.length>1&&r.sort(t||_1),i.length>1&&i.sort(t||_1)}}}function y1(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new v1,e.set(t,[i])):n>=r.length?(i=new v1,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function b1(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new B,color:new q};break;case`SpotLight`:n={position:new B,direction:new B,color:new q,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new B,color:new q,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new B,skyColor:new q,groundColor:new q};break;case`RectAreaLight`:n={color:new q,position:new B,halfWidth:new B,halfHeight:new B}}return e[t.id]=n,n}}}function x1(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new z};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new z,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var S1=0;function C1(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function w1(e){let t=new b1,n=x1(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new B,a=new W,o=new W;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(C1);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=X.LTC_FLOAT_1,r.rectAreaLTC2=X.LTC_FLOAT_2):(r.rectAreaLTC1=X.LTC_HALF_1,r.rectAreaLTC2=X.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=S1++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function T1(e){let t=new w1(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function E1(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new T1(e),t.set(n,[a])):r>=i.length?(a=new T1(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var e0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,t0=`uniform sampler2D shadow_pass;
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
}`,n0=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],r0=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],i0=new W,a0=new B,o0=new B;function s0(e,t,n){let i=new Ss,o=new z,s=new z,c=new ft,f=new fd,p=new pd,m={},h=n.maxTextureSize,_={0:1,1:0,2:2},v=new ld({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new z},radius:{value:4}},vertexShader:e0,fragmentShader:t0}),y=v.clone();y.defines.HORIZONTAL_PASS=1;let x=new Si;x.setAttribute(`position`,new oi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new yo(x,v),C=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let w=this.type;this.render=function(t,n,f){if(C.enabled===!1||C.autoUpdate===!1&&C.needsUpdate===!1||t.length===0)return;this.type===2&&(F(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let p=e.getRenderTarget(),m=e.getActiveCubeFace(),_=e.getActiveMipmapLevel(),v=e.state;v.setBlending(0),v.buffers.depth.getReversed()===!0?v.buffers.color.setClear(0,0,0,0):v.buffers.color.setClear(1,1,1,1),v.buffers.depth.setTest(!0),v.setScissorTest(!1);let y=w!==this.type;y&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let p=0,m=t.length;p<m;p++){let m=t[p],_=m.shadow;if(_===void 0){F(`WebGLShadowMap:`,m,`has no shadow.`);continue}if(_.autoUpdate===!1&&_.needsUpdate===!1)continue;o.copy(_.mapSize);let x=_.getFrameExtents();o.multiply(x),s.copy(_.mapSize),(o.x>h||o.y>h)&&(o.x>h&&(s.x=Math.floor(h/x.x),o.x=s.x*x.x,_.mapSize.x=s.x),o.y>h&&(s.y=Math.floor(h/x.y),o.y=s.y*x.y,_.mapSize.y=s.y));let S=e.state.buffers.depth.getReversed();if(_.camera._reversedDepth=S,_.map===null||y===!0){if(_.map!==null&&(_.map.depthTexture!==null&&(_.map.depthTexture.dispose(),_.map.depthTexture=null),_.map.dispose()),this.type===3){if(m.isPointLight){F(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}_.map=new mt(o.x,o.y,{format:b,type:d,minFilter:a,magFilter:a,generateMipmaps:!1}),_.map.texture.name=m.name+`.shadowMap`,_.map.depthTexture=new sc(o.x,o.y,u),_.map.depthTexture.name=m.name+`.shadowMapDepth`,_.map.depthTexture.format=g,_.map.depthTexture.compareFunction=null,_.map.depthTexture.minFilter=r,_.map.depthTexture.magFilter=r}else m.isPointLight?(_.map=new _p(o.x),_.map.depthTexture=new cc(o.x,l)):(_.map=new mt(o.x,o.y),_.map.depthTexture=new sc(o.x,o.y,l)),_.map.depthTexture.name=m.name+`.shadowMap`,_.map.depthTexture.format=g,this.type===1?(_.map.depthTexture.compareFunction=S?518:515,_.map.depthTexture.minFilter=a,_.map.depthTexture.magFilter=a):(_.map.depthTexture.compareFunction=null,_.map.depthTexture.minFilter=r,_.map.depthTexture.magFilter=r);_.camera.updateProjectionMatrix()}_.map.isWebGLCubeRenderTarget!==!0&&(_.map.width!==o.x||_.map.height!==o.y)&&_.map.setSize(o.x,o.y);let C=_.map.isWebGLCubeRenderTarget?6:_.getViewportCount();m.isPointLight!==!0&&_.updateMatrices(m,f);let w=_.camera.layers.mask&0xfffffffe?_.camera.layers:f.layers;for(let t=0;t<C;t++){let r=_.getCamera(t);if(m.isPointLight){let e=_.camera,n=_.matrix,r=m.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),a0.setFromMatrixPosition(m.matrixWorld),e.position.copy(a0),o0.copy(e.position),o0.add(n0[t]),e.up.copy(r0[t]),e.lookAt(o0),e.updateMatrixWorld(),n.makeTranslation(-a0.x,-a0.y,-a0.z),i0.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),_._frustum.setFromProjectionMatrix(i0,e.coordinateSystem,e.reversedDepth)}if(_.map.isWebGLCubeRenderTarget)e.setRenderTarget(_.map,t),e.clear();else{t===0&&(e.setRenderTarget(_.map),e.clear());let n=_.getViewport(t);c.set(s.x*n.x,s.y*n.y,s.x*n.z,s.y*n.w),v.viewport(c)}i=_.getFrustum(t),D(n,f,r,m,w,this.type)}_.isPointLightShadow!==!0&&this.type===3&&T(_,f),_.needsUpdate=!1}w=this.type,C.needsUpdate=!1,e.setRenderTarget(p,m,_)};function T(n,r){let i=t.update(S);v.defines.VSM_SAMPLES!==n.blurSamples&&(v.defines.VSM_SAMPLES=n.blurSamples,y.defines.VSM_SAMPLES=n.blurSamples,v.needsUpdate=!0,y.needsUpdate=!0),n.mapPass===null?n.mapPass=new mt(o.x,o.y,{format:b,type:d}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),v.uniforms.shadow_pass.value=n.map.depthTexture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,v,S,null),y.uniforms.shadow_pass.value=n.mapPass.texture,y.uniforms.resolution.value.set(n.map.width,n.map.height),y.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,y,S,null)}function E(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?p:f,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=m[e];r===void 0&&(r={},m[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,O)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?_[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function D(n,r,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(i))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let i=t.update(n),s=n.material;if(Array.isArray(s)){let t=i.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=E(n,d,o,c);n.onBeforeShadow(e,n,r,a,i,t,u),e.renderBufferDirect(a,null,i,t,n,u),n.onAfterShadow(e,n,r,a,i,t,u)}}}else if(s.visible){let t=E(n,s,o,c);n.onBeforeShadow(e,n,r,a,i,t,null),e.renderBufferDirect(a,null,i,t,n,null),n.onAfterShadow(e,n,r,a,i,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)D(l[e],r,a,o,s,c)}function O(e){e.target.removeEventListener(`dispose`,O);for(let t in m){let n=m[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function c0(e,t){let n=new function(){let t=!1,n=new ft,r=null,i=new ft(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?oe(e.DEPTH_TEST):se(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=fe[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?oe(e.STENCIL_TEST):se(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new q(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ee=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,A=0,j=e.getParameter(e.VERSION);j.indexOf(`WebGL`)===-1?j.indexOf(`OpenGL ES`)!==-1&&(A=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),k=A>=2):(A=parseFloat(/^WebGL (\d)/.exec(j)[1]),k=A>=1);let M=null,N={},te=e.getParameter(e.SCISSOR_BOX),ne=e.getParameter(e.VIEWPORT),re=new ft().fromArray(te),P=new ft().fromArray(ne);function ie(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ae={};ae[e.TEXTURE_2D]=ie(e.TEXTURE_2D,e.TEXTURE_2D,1),ae[e.TEXTURE_CUBE_MAP]=ie(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[e.TEXTURE_2D_ARRAY]=ie(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ae[e.TEXTURE_3D]=ie(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),oe(e.DEPTH_TEST),r.setFunc(3),ue(!1),de(1),oe(e.CULL_FACE),F(0);function oe(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function se(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ce={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ce[103]=e.MIN,ce[104]=e.MAX;let le={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function F(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(se(e.BLEND),p=!1);else if(p===!1&&(oe(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:I(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:I(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:I(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:I(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(ce[n],ce[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(le[r],le[i],le[o],le[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function ue(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function de(t){t===0?se(e.CULL_FACE):(oe(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function pe(t,n,i){t?(oe(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):se(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:oe,disable:se,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:F,setMaterial:function(t,a){t.side===2?se(e.CULL_FACE):oe(e.CULL_FACE);let o=t.side===1;a&&(o=!o),ue(o),t.blending===1&&t.transparent===!1?F(0):F(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),pe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?oe(e.SAMPLE_ALPHA_TO_COVERAGE):se(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ue,setCullFace:de,setLineWidth:function(t){t!==E&&(k&&e.lineWidth(t),E=t)},setPolygonOffset:pe,setScissorTest:function(t){t?oe(e.SCISSOR_TEST):se(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+ee-1),M!==t&&(e.activeTexture(t),M=t)},bindTexture:function(t,n,r){r===void 0&&(r=M===null?e.TEXTURE0+ee-1:M);let i=N[r];i===void 0&&(i={type:void 0,texture:void 0},N[r]=i),(i.type!==t||i.texture!==n)&&(M!==r&&(e.activeTexture(r),M=r),e.bindTexture(t,n||ae[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=N[M];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){I(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){I(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){I(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){I(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){I(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){I(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){I(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){I(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){I(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){I(`WebGLState:`,e)}},scissor:function(t){re.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),re.copy(t))},viewport:function(t){P.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),P.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},M=null,N={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new q(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,re.set(0,0,e.canvas.width,e.canvas.height),P.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function l0(s,c,l,u,d,f,p){let m=c.has(`WEBGL_multisampled_render_to_texture`)?c.get(`WEBGL_multisampled_render_to_texture`):null,h=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),g=new z,v=new WeakMap,y=new Set,b,x=new WeakMap,S=new Set,C=new FinalizationRegistry(e=>S.delete(e)),w=!1;try{w=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function T(e,t){return w?new OffscreenCanvas(e,t):ae(`canvas`)}function E(e,t,n){let r=1,i=et(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);b===void 0&&(b=T(n,a));let o=t?T(n,a):b;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),F(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&F(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function D(e){return e.type===1015&&(c.has(`OES_texture_float_linear`)===!1||c.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function O(e){s.generateMipmap(e)}function ee(e){return e.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:e.isWebGL3DRenderTarget?s.TEXTURE_3D:e.isWebGLArrayRenderTarget||e.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function k(e,t,n,r,i,a=!1){if(e!==null){if(s[e]!==void 0)return s[e];F(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+e+`'`)}let o;r&&((o=c.get(`EXT_texture_norm16`))||F(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=t;if(t===s.RED&&(n===s.FLOAT&&(l=s.R32F),n===s.HALF_FLOAT&&(l=s.R16F),n===s.UNSIGNED_BYTE&&(l=s.R8),n===s.UNSIGNED_SHORT&&o&&(l=o.R16_EXT),n===s.SHORT&&o&&(l=o.R16_SNORM_EXT)),t===s.RED_INTEGER&&(n===s.UNSIGNED_BYTE&&(l=s.R8UI),n===s.UNSIGNED_SHORT&&(l=s.R16UI),n===s.UNSIGNED_INT&&(l=s.R32UI),n===s.BYTE&&(l=s.R8I),n===s.SHORT&&(l=s.R16I),n===s.INT&&(l=s.R32I)),t===s.RG&&(n===s.FLOAT&&(l=s.RG32F),n===s.HALF_FLOAT&&(l=s.RG16F),n===s.UNSIGNED_BYTE&&(l=s.RG8),n===s.UNSIGNED_SHORT&&o&&(l=o.RG16_EXT),n===s.SHORT&&o&&(l=o.RG16_SNORM_EXT)),t===s.RG_INTEGER&&(n===s.UNSIGNED_BYTE&&(l=s.RG8UI),n===s.UNSIGNED_SHORT&&(l=s.RG16UI),n===s.UNSIGNED_INT&&(l=s.RG32UI),n===s.BYTE&&(l=s.RG8I),n===s.SHORT&&(l=s.RG16I),n===s.INT&&(l=s.RG32I)),t===s.RGB_INTEGER&&(n===s.UNSIGNED_BYTE&&(l=s.RGB8UI),n===s.UNSIGNED_SHORT&&(l=s.RGB16UI),n===s.UNSIGNED_INT&&(l=s.RGB32UI),n===s.BYTE&&(l=s.RGB8I),n===s.SHORT&&(l=s.RGB16I),n===s.INT&&(l=s.RGB32I)),t===s.RGBA_INTEGER&&(n===s.UNSIGNED_BYTE&&(l=s.RGBA8UI),n===s.UNSIGNED_SHORT&&(l=s.RGBA16UI),n===s.UNSIGNED_INT&&(l=s.RGBA32UI),n===s.BYTE&&(l=s.RGBA8I),n===s.SHORT&&(l=s.RGBA16I),n===s.INT&&(l=s.RGBA32I)),t===s.RGB&&(n===s.UNSIGNED_SHORT&&o&&(l=o.RGB16_EXT),n===s.SHORT&&o&&(l=o.RGB16_SNORM_EXT),n===s.UNSIGNED_INT_5_9_9_9_REV&&(l=s.RGB9_E5),n===s.UNSIGNED_INT_10F_11F_11F_REV&&(l=s.R11F_G11F_B10F)),t===s.RGBA){let e=a?j:nt.getTransfer(i);n===s.FLOAT&&(l=s.RGBA32F),n===s.HALF_FLOAT&&(l=s.RGBA16F),n===s.UNSIGNED_BYTE&&(l=e===`srgb`?s.SRGB8_ALPHA8:s.RGBA8),n===s.UNSIGNED_SHORT&&o&&(l=o.RGBA16_EXT),n===s.SHORT&&o&&(l=o.RGBA16_SNORM_EXT),n===s.UNSIGNED_SHORT_4_4_4_4&&(l=s.RGBA4),n===s.UNSIGNED_SHORT_5_5_5_1&&(l=s.RGB5_A1)}return(l===s.R16F||l===s.R32F||l===s.RG16F||l===s.RG32F||l===s.RGBA16F||l===s.RGBA32F)&&c.get(`EXT_color_buffer_float`),l}function A(e,t){let n;return e?t===null||t===1014||t===1020?n=s.DEPTH24_STENCIL8:t===1015?n=s.DEPTH32F_STENCIL8:t===1012&&(n=s.DEPTH24_STENCIL8,F(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):t===null||t===1014||t===1020?n=s.DEPTH_COMPONENT24:t===1015?n=s.DEPTH_COMPONENT32F:t===1012&&(n=s.DEPTH_COMPONENT16),n}function M(e,t){return D(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function N(e){let t=new WeakRef(e);u.get(e).__ref=t,S.add(t),C.register(e,t,t)}function te(e){let t=u.get(e).__ref;t!==void 0&&(S.delete(t),C.unregister(t))}function ne(e){P(e.target)}function re(e){ie(e.target)}function P(e){e.removeEventListener(`dispose`,ne),te(e),oe(e),e.isVideoTexture&&v.delete(e),e.isHTMLTexture&&y.delete(e)}function ie(e){e.removeEventListener(`dispose`,re),te(e),ce(e)}function oe(e){let t=u.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=x.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&se(e),Object.keys(r).length===0&&x.delete(n)}u.remove(e)}function se(e){let t=u.get(e);s.deleteTexture(t.__webglTexture);let n=e.source,r=x.get(n);delete r[t.__cacheKey],p.memory.textures--}function ce(e){let t=u.get(e);t.__depthDisposeCallback&&t.__depthDisposeCallback();let n=e.depthTexture;if(n&&n.renderTarget===e&&P(n),e.isWebGLCubeRenderTarget)for(let e=0;e<6;e++){if(Array.isArray(t.__webglFramebuffer[e]))for(let n=0;n<t.__webglFramebuffer[e].length;n++)s.deleteFramebuffer(t.__webglFramebuffer[e][n]);else s.deleteFramebuffer(t.__webglFramebuffer[e]);t.__webglDepthbuffer&&s.deleteRenderbuffer(t.__webglDepthbuffer[e])}else{if(Array.isArray(t.__webglFramebuffer))for(let e=0;e<t.__webglFramebuffer.length;e++)s.deleteFramebuffer(t.__webglFramebuffer[e]);else s.deleteFramebuffer(t.__webglFramebuffer);if(t.__webglDepthbuffer&&s.deleteRenderbuffer(t.__webglDepthbuffer),t.__webglMultisampledFramebuffer&&s.deleteFramebuffer(t.__webglMultisampledFramebuffer),t.__webglColorRenderbuffer)for(let e=0;e<t.__webglColorRenderbuffer.length;e++)t.__webglColorRenderbuffer[e]&&s.deleteRenderbuffer(t.__webglColorRenderbuffer[e]);t.__webglDepthRenderbuffer&&s.deleteRenderbuffer(t.__webglDepthRenderbuffer)}let r=e.textures;for(let e=0,t=r.length;e<t;e++){let t=u.get(r[e]);t.__webglTexture&&(s.deleteTexture(t.__webglTexture),p.memory.textures--),u.remove(r[e])}u.remove(e)}let le=0;function de(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function fe(e,t){let n=u.get(e);if(e.isVideoTexture&&function(e){let t=p.render.frame;v.get(e)!==t&&(v.set(e,t),e.update())}(e),e.isRenderTargetTexture===!1&&e.isExternalTexture!==!0&&e.version>0&&n.__version!==e.version){let r=e.image;if(r===null)F(`WebGLRenderer: Texture marked for update but no image data found.`);else if(r.complete===!1)F(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ye(n,e,t);return}}else e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null);l.bindTexture(s.TEXTURE_2D,n.__webglTexture,s.TEXTURE0+t)}function pe(e,t){let n=u.get(e);e.version>0&&n.__version!==e.version?be(n,e,t):l.bindTexture(s.TEXTURE_CUBE_MAP,n.__webglTexture,s.TEXTURE0+t)}let L={[e]:s.REPEAT,[t]:s.CLAMP_TO_EDGE,[n]:s.MIRRORED_REPEAT},me={[r]:s.NEAREST,[i]:s.NEAREST_MIPMAP_NEAREST,1005:s.NEAREST_MIPMAP_LINEAR,[a]:s.LINEAR,1007:s.LINEAR_MIPMAP_NEAREST,[o]:s.LINEAR_MIPMAP_LINEAR},he={512:s.NEVER,519:s.ALWAYS,513:s.LESS,515:s.LEQUAL,514:s.EQUAL,518:s.GEQUAL,516:s.GREATER,517:s.NOTEQUAL};function ge(e,t){let n=t.magFilter,a=t.minFilter;if(t.type===1015&&t.format!==1026&&t.format!==1027&&c.has(`OES_texture_float_linear`)===!1&&((n!==1003||a!==1003&&a!==1004)&&ue(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),n=r,a=a!==1003&&a!==1006&&t.mipmaps.length>0?i:r),s.texParameteri(e,s.TEXTURE_WRAP_S,L[t.wrapS]),s.texParameteri(e,s.TEXTURE_WRAP_T,L[t.wrapT]),(e===s.TEXTURE_3D||e===s.TEXTURE_2D_ARRAY)&&s.texParameteri(e,s.TEXTURE_WRAP_R,L[t.wrapR]),s.texParameteri(e,s.TEXTURE_MAG_FILTER,me[n]),s.texParameteri(e,s.TEXTURE_MIN_FILTER,me[a]),t.compareFunction&&(s.texParameteri(e,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(e,s.TEXTURE_COMPARE_FUNC,he[t.compareFunction])),c.has(`EXT_texture_filter_anisotropic`)===!0){if(t.magFilter===1003||t.minFilter!==1005&&t.minFilter!==1008||t.type===1015&&c.has(`OES_texture_float_linear`)===!1)return;if(t.anisotropy>1||u.get(t).__currentAnisotropy){let n=c.get(`EXT_texture_filter_anisotropic`);s.texParameterf(e,n.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(t.anisotropy,d.getMaxAnisotropy())),u.get(t).__currentAnisotropy=t.anisotropy}}}function R(e,t){let n=!1;e.__webglInit===void 0&&(e.__webglInit=!0,t.addEventListener(`dispose`,ne),N(t));let r=t.source,i=x.get(r);i===void 0&&(i={},x.set(r,i));let a=de(t);if(a!==e.__cacheKey){i[a]===void 0&&(i[a]={texture:s.createTexture(),usedTimes:0},p.memory.textures++,n=!0),i[a].usedTimes++;let r=i[e.__cacheKey];r!==void 0&&(i[e.__cacheKey].usedTimes--,r.usedTimes===0&&se(t)),e.__cacheKey=a,e.__webglTexture=i[a].texture}return n}function _e(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ve(e,t,n,r){let i=e.updateRanges;if(i.length===0)l.texSubImage2D(s.TEXTURE_2D,0,0,0,t.width,t.height,n,r,t.data);else{i.sort((e,t)=>e.start-t.start);let a=0;for(let e=1;e<i.length;e++){let n=i[a],r=i[e],o=n.start+n.count,s=_e(r.start,t.width,4),c=_e(n.start,t.width,4);r.start<=o+1&&s===c&&_e(r.start+r.count-1,t.width,4)===s?n.count=Math.max(n.count,r.start+r.count-n.start):(++a,i[a]=r)}i.length=a+1;let o=l.getParameter(s.UNPACK_ROW_LENGTH),c=l.getParameter(s.UNPACK_SKIP_PIXELS),u=l.getParameter(s.UNPACK_SKIP_ROWS);l.pixelStorei(s.UNPACK_ROW_LENGTH,t.width);for(let e=0,a=i.length;e<a;e++){let a=i[e],o=Math.floor(a.start/4),c=Math.ceil(a.count/4),u=o%t.width,d=Math.floor(o/t.width),f=c;l.pixelStorei(s.UNPACK_SKIP_PIXELS,u),l.pixelStorei(s.UNPACK_SKIP_ROWS,d),l.texSubImage2D(s.TEXTURE_2D,0,u,d,f,1,n,r,t.data)}e.clearUpdateRanges(),l.pixelStorei(s.UNPACK_ROW_LENGTH,o),l.pixelStorei(s.UNPACK_SKIP_PIXELS,c),l.pixelStorei(s.UNPACK_SKIP_ROWS,u)}}function ye(e,t,n){let r=s.TEXTURE_2D;(t.isDataArrayTexture||t.isCompressedArrayTexture)&&(r=s.TEXTURE_2D_ARRAY),t.isData3DTexture&&(r=s.TEXTURE_3D);let i=R(e,t),a=t.source;l.bindTexture(r,e.__webglTexture,s.TEXTURE0+n);let o=u.get(a);if(a.version!==o.__version||i===!0){if(l.activeTexture(s.TEXTURE0+n),!(typeof ImageBitmap<`u`&&t.image instanceof ImageBitmap)){let e=nt.getPrimaries(nt.workingColorSpace),n=t.colorSpace===``?null:nt.getPrimaries(t.colorSpace),r=t.colorSpace===``||e===n?s.NONE:s.BROWSER_DEFAULT_WEBGL;l.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,t.flipY),l.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),l.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,r)}l.pixelStorei(s.UNPACK_ALIGNMENT,t.unpackAlignment);let c=E(t.image,!1,d.maxTextureSize);c=Ee(t,c);let u=f.convert(t.format,t.colorSpace),p=f.convert(t.type),m=k(t.internalFormat,u,p,t.normalized,t.colorSpace,t.isVideoTexture);ge(r,t);let h,g=t.mipmaps,v=t.isVideoTexture!==!0,b=o.__version===void 0||i===!0,x=a.dataReady,S=M(t,c);if(t.isDepthTexture)m=A(t.format===_,t.type),b&&(v?l.texStorage2D(s.TEXTURE_2D,1,m,c.width,c.height):l.texImage2D(s.TEXTURE_2D,0,m,c.width,c.height,0,u,p,null));else if(t.isDataTexture){if(g.length>0){v&&b&&l.texStorage2D(s.TEXTURE_2D,S,m,g[0].width,g[0].height);for(let e=0,t=g.length;e<t;e++)h=g[e],v?x&&l.texSubImage2D(s.TEXTURE_2D,e,0,0,h.width,h.height,u,p,h.data):l.texImage2D(s.TEXTURE_2D,e,m,h.width,h.height,0,u,p,h.data);t.generateMipmaps=!1}else v?(b&&l.texStorage2D(s.TEXTURE_2D,S,m,c.width,c.height),x&&ve(t,c,u,p)):l.texImage2D(s.TEXTURE_2D,0,m,c.width,c.height,0,u,p,c.data)}else if(t.isCompressedTexture){if(t.isCompressedArrayTexture){v&&b&&l.texStorage3D(s.TEXTURE_2D_ARRAY,S,m,g[0].width,g[0].height,c.depth);for(let e=0,n=g.length;e<n;e++)if(h=g[e],t.format!==1023){if(u!==null){if(v){if(x){if(t.layerUpdates.size>0){let n=pp(h.width,h.height,t.format,t.type);for(let r of t.layerUpdates){let t=h.data.subarray(r*n/h.data.BYTES_PER_ELEMENT,(r+1)*n/h.data.BYTES_PER_ELEMENT);l.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,e,0,0,r,h.width,h.height,1,u,t)}}else l.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,e,0,0,0,h.width,h.height,c.depth,u,h.data)}}else l.compressedTexImage3D(s.TEXTURE_2D_ARRAY,e,m,h.width,h.height,c.depth,0,h.data,0,0)}else F(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?x&&l.texSubImage3D(s.TEXTURE_2D_ARRAY,e,0,0,0,h.width,h.height,c.depth,u,p,h.data):l.texImage3D(s.TEXTURE_2D_ARRAY,e,m,h.width,h.height,c.depth,0,u,p,h.data);t.layerUpdates.size>0&&t.clearLayerUpdates()}else{v&&b&&l.texStorage2D(s.TEXTURE_2D,S,m,g[0].width,g[0].height);for(let e=0,n=g.length;e<n;e++)h=g[e],t.format===1023?v?x&&l.texSubImage2D(s.TEXTURE_2D,e,0,0,h.width,h.height,u,p,h.data):l.texImage2D(s.TEXTURE_2D,e,m,h.width,h.height,0,u,p,h.data):u===null?F(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?x&&l.compressedTexSubImage2D(s.TEXTURE_2D,e,0,0,h.width,h.height,u,h.data):l.compressedTexImage2D(s.TEXTURE_2D,e,m,h.width,h.height,0,h.data)}}else if(t.isDataArrayTexture){if(v){if(b&&l.texStorage3D(s.TEXTURE_2D_ARRAY,S,m,c.width,c.height,c.depth),x){if(t.layerUpdates.size>0){let e=pp(c.width,c.height,t.format,t.type);for(let n of t.layerUpdates){let t=c.data.subarray(n*e/c.data.BYTES_PER_ELEMENT,(n+1)*e/c.data.BYTES_PER_ELEMENT);l.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,n,c.width,c.height,1,u,p,t)}t.clearLayerUpdates()}else l.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,c.width,c.height,c.depth,u,p,c.data)}}else l.texImage3D(s.TEXTURE_2D_ARRAY,0,m,c.width,c.height,c.depth,0,u,p,c.data)}else if(t.isData3DTexture)v?(b&&l.texStorage3D(s.TEXTURE_3D,S,m,c.width,c.height,c.depth),x&&l.texSubImage3D(s.TEXTURE_3D,0,0,0,0,c.width,c.height,c.depth,u,p,c.data)):l.texImage3D(s.TEXTURE_3D,0,m,c.width,c.height,c.depth,0,u,p,c.data);else if(t.isFramebufferTexture){if(b){if(v)l.texStorage2D(s.TEXTURE_2D,S,m,c.width,c.height);else{let e=c.width,t=c.height;for(let n=0;n<S;n++)l.texImage2D(s.TEXTURE_2D,n,m,e,t,0,u,p,null),e>>=1,t>>=1}}}else if(t.isHTMLTexture){if(typeof s.texElementSubImage2D==`function`){let n=s.canvas,r;if(n.getAttribute(`content`)!==`drawable`&&n.setAttribute(`content`,`drawable`),c.hasAttribute(`drawable`)||c.setAttribute(`drawable`,``),c.parentNode!==n){n.appendChild(c),y.add(t),n.onpaint=e=>{let t=e.changedElements;for(let e of y)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}try{r=n.getElementImageDefaultSize(c)}catch(e){if(e.name!==`InvalidStateError`)throw e;n.requestPaint();return}let i=Math.ceil(r.width),a=Math.ceil(r.height);if(i===0||a===0)return;(b||e.__width!==i||e.__height!==a)&&(l.texImage2D(s.TEXTURE_2D,0,s.RGBA8,i,a,0,s.RGBA,s.UNSIGNED_BYTE,null),e.__width=i,e.__height=a),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,c,{width:i,height:a}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(g.length>0){if(v&&b){let e=et(g[0]);l.texStorage2D(s.TEXTURE_2D,S,m,e.width,e.height)}for(let e=0,t=g.length;e<t;e++)h=g[e],v?x&&l.texSubImage2D(s.TEXTURE_2D,e,0,0,u,p,h):l.texImage2D(s.TEXTURE_2D,e,m,u,p,h);t.generateMipmaps=!1}else if(v){if(b){let e=et(c);l.texStorage2D(s.TEXTURE_2D,S,m,e.width,e.height)}x&&l.texSubImage2D(s.TEXTURE_2D,0,0,0,u,p,c)}else l.texImage2D(s.TEXTURE_2D,0,m,u,p,c);D(t)&&t.mipmapsAutoUpdate===!0&&O(r),o.__version=a.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function be(e,t,n){if(t.image.length!==6)return;let r=R(e,t),i=t.source;l.bindTexture(s.TEXTURE_CUBE_MAP,e.__webglTexture,s.TEXTURE0+n);let a=u.get(i);if(i.version!==a.__version||r===!0){l.activeTexture(s.TEXTURE0+n);let e=nt.getPrimaries(nt.workingColorSpace),o=t.colorSpace===``?null:nt.getPrimaries(t.colorSpace),c=t.colorSpace===``||e===o?s.NONE:s.BROWSER_DEFAULT_WEBGL;l.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,t.flipY),l.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),l.pixelStorei(s.UNPACK_ALIGNMENT,t.unpackAlignment),l.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,c);let u=t.isCompressedTexture||t.image[0].isCompressedTexture,p=t.image[0]&&t.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!u&&!p?m[e]=E(t.image[e],!0,d.maxCubemapSize):m[e]=p?t.image[e].image:t.image[e],m[e]=Ee(t,m[e]);let h=m[0],g=f.convert(t.format,t.colorSpace),v=f.convert(t.type),y=k(t.internalFormat,g,v,t.normalized,t.colorSpace),b=t.isVideoTexture!==!0,x=a.__version===void 0||r===!0,S=i.dataReady,C=M(t,h),w;if(ge(s.TEXTURE_CUBE_MAP,t),t.isDepthTexture){if(y=A(t.format===_,t.type),x){if(b)l.texStorage2D(s.TEXTURE_CUBE_MAP,1,y,h.width,h.height);else for(let e=0;e<6;e++)l.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,y,h.width,h.height,0,g,v,null)}}else if(u){b&&x&&l.texStorage2D(s.TEXTURE_CUBE_MAP,C,y,h.width,h.height);for(let e=0;e<6;e++){w=m[e].mipmaps;for(let n=0;n<w.length;n++){let r=w[n];t.format===1023?b?S&&l.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,v,r.data):l.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,y,r.width,r.height,0,g,v,r.data):g===null?F(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):b?S&&l.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,r.data):l.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,y,r.width,r.height,0,r.data)}}}else{if(w=t.mipmaps,b&&x){w.length>0&&C++;let e=et(m[0]);l.texStorage2D(s.TEXTURE_CUBE_MAP,C,y,e.width,e.height)}for(let e=0;e<6;e++)if(p){b?S&&l.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,m[e].width,m[e].height,g,v,m[e].data):l.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,y,m[e].width,m[e].height,0,g,v,m[e].data);for(let t=0;t<w.length;t++){let n=w[t].image[e].image;b?S&&l.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,n.width,n.height,g,v,n.data):l.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,y,n.width,n.height,0,g,v,n.data)}}else{b?S&&l.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,g,v,m[e]):l.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,y,g,v,m[e]);for(let t=0;t<w.length;t++){let n=w[t];b?S&&l.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,g,v,n.image[e]):l.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,y,g,v,n.image[e])}}}D(t)&&t.mipmapsAutoUpdate===!0&&O(s.TEXTURE_CUBE_MAP),a.__version=i.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function xe(e,t,n,r,i,a){let o=f.convert(n.format,n.colorSpace),c=f.convert(n.type),d=k(n.internalFormat,o,c,n.normalized,n.colorSpace),p=u.get(t),h=u.get(n);if(h.__renderTarget=t,!p.__hasExternalTextures){let e=Math.max(1,t.width>>a),n=Math.max(1,t.height>>a);i===s.TEXTURE_3D||i===s.TEXTURE_2D_ARRAY?l.texImage3D(i,a,d,e,n,t.depth,0,o,c,null):l.texImage2D(i,a,d,e,n,0,o,c,null)}l.bindFramebuffer(s.FRAMEBUFFER,e),V(t)?m.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,r,i,h.__webglTexture,0,Te(t)):(i===s.TEXTURE_2D||i>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&i<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,r,i,h.__webglTexture,a),l.bindFramebuffer(s.FRAMEBUFFER,null)}function Se(e,t,n){if(s.bindRenderbuffer(s.RENDERBUFFER,e),t.depthBuffer){let r=t.depthTexture,i=r&&r.isDepthTexture?r.type:null,a=A(t.stencilBuffer,i),o=t.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;V(t)?m.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Te(t),a,t.width,t.height):n?s.renderbufferStorageMultisample(s.RENDERBUFFER,Te(t),a,t.width,t.height):s.renderbufferStorage(s.RENDERBUFFER,a,t.width,t.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,o,s.RENDERBUFFER,e)}else{let e=t.textures;for(let r=0;r<e.length;r++){let i=e[r],a=f.convert(i.format,i.colorSpace),o=f.convert(i.type),c=k(i.internalFormat,a,o,i.normalized,i.colorSpace);V(t)?m.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Te(t),c,t.width,t.height):n?s.renderbufferStorageMultisample(s.RENDERBUFFER,Te(t),c,t.width,t.height):s.renderbufferStorage(s.RENDERBUFFER,c,t.width,t.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ce(e,t,n){let r=t.isWebGLCubeRenderTarget===!0;if(l.bindFramebuffer(s.FRAMEBUFFER,e),!(t.depthTexture&&t.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let i=u.get(t.depthTexture);i.__renderTarget=t;let a=r?t.depthTexture.image[0]:t.depthTexture.image;i.__webglTexture&&a.width===t.width&&a.height===t.height||(a.width=t.width,a.height=t.height,t.depthTexture.needsUpdate=!0),r?pe(t.depthTexture,0):fe(t.depthTexture,0);let o=i.__webglTexture,c=Te(t),d=r?s.TEXTURE_CUBE_MAP_POSITIVE_X+n:s.TEXTURE_2D,f=t.depthTexture.format===1027?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(t.depthTexture.format===1026)V(t)?m.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,f,d,o,0,c):s.framebufferTexture2D(s.FRAMEBUFFER,f,d,o,0);else if(t.depthTexture.format===1027)V(t)?m.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,f,d,o,0,c):s.framebufferTexture2D(s.FRAMEBUFFER,f,d,o,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function B(e){let t=u.get(e),n=e.isWebGLCubeRenderTarget===!0;if(t.__boundDepthTexture!==e.depthTexture){let n=e.depthTexture;if(t.__depthDisposeCallback&&t.__depthDisposeCallback(),n){let e=()=>{delete t.__boundDepthTexture,delete t.__depthDisposeCallback,n.removeEventListener(`dispose`,e)};n.addEventListener(`dispose`,e),t.__depthDisposeCallback=e}t.__boundDepthTexture=n}if(e.depthTexture&&!t.__autoAllocateDepthBuffer){if(n)for(let n=0;n<6;n++)Ce(t.__webglFramebuffer[n],e,n);else e.texture.mipmaps.length>0?Ce(t.__webglFramebuffer[0],e,0):Ce(t.__webglFramebuffer,e,0)}else if(n){t.__webglDepthbuffer=[];for(let n=0;n<6;n++)if(l.bindFramebuffer(s.FRAMEBUFFER,t.__webglFramebuffer[n]),t.__webglDepthbuffer[n]===void 0)t.__webglDepthbuffer[n]=s.createRenderbuffer(),Se(t.__webglDepthbuffer[n],e,!1);else{let r=e.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,i=t.__webglDepthbuffer[n];s.bindRenderbuffer(s.RENDERBUFFER,i),s.framebufferRenderbuffer(s.FRAMEBUFFER,r,s.RENDERBUFFER,i)}}else if(e.texture.mipmaps.length>0?l.bindFramebuffer(s.FRAMEBUFFER,t.__webglFramebuffer[0]):l.bindFramebuffer(s.FRAMEBUFFER,t.__webglFramebuffer),t.__webglDepthbuffer===void 0)t.__webglDepthbuffer=s.createRenderbuffer(),Se(t.__webglDepthbuffer,e,!1);else{let n=e.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,r=t.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,r),s.framebufferRenderbuffer(s.FRAMEBUFFER,n,s.RENDERBUFFER,r)}l.bindFramebuffer(s.FRAMEBUFFER,null)}let we=[];function Te(e){return Math.min(d.maxSamples,e.samples)}function V(e){let t=u.get(e);return e.samples>0&&c.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function Ee(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(nt.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&F(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):I(`WebGLTextures: Unsupported texture color space:`,n)),t}function et(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(g.width=e.naturalWidth||e.width,g.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(g.width=e.displayWidth,g.height=e.displayHeight):(g.width=e.width,g.height=e.height),g}this.allocateTextureUnit=function(){let e=le;return e>=d.maxTextures&&F(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+d.maxTextures),le+=1,e},this.resetTextureUnits=function(){le=0},this.getTextureUnits=function(){return le},this.setTextureUnits=function(e){le=e},this.setTexture2D=fe,this.setTexture2DArray=function(e,t){let n=u.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?ye(n,e,t):(e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null),l.bindTexture(s.TEXTURE_2D_ARRAY,n.__webglTexture,s.TEXTURE0+t))},this.setTexture3D=function(e,t){let n=u.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?ye(n,e,t):l.bindTexture(s.TEXTURE_3D,n.__webglTexture,s.TEXTURE0+t)},this.setTextureCube=pe,this.rebindTextures=function(e,t,n){let r=u.get(e);t!==void 0&&xe(r.__webglFramebuffer,e,e.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),n!==void 0&&B(e)},this.setupRenderTarget=function(e){let t=e.texture,n=u.get(e),r=u.get(t);e.addEventListener(`dispose`,re),N(e);let i=e.textures,a=e.isWebGLCubeRenderTarget===!0,o=i.length>1;if(o||(r.__webglTexture===void 0&&(r.__webglTexture=s.createTexture()),r.__version=t.version,p.memory.textures++),a){n.__webglFramebuffer=[];for(let e=0;e<6;e++)if(t.mipmaps.length>0){n.__webglFramebuffer[e]=[];for(let r=0;r<t.mipmaps.length;r++)n.__webglFramebuffer[e][r]=s.createFramebuffer()}else n.__webglFramebuffer[e]=s.createFramebuffer()}else{if(t.mipmaps.length>0){n.__webglFramebuffer=[];for(let e=0;e<t.mipmaps.length;e++)n.__webglFramebuffer[e]=s.createFramebuffer()}else n.__webglFramebuffer=s.createFramebuffer();if(o)for(let e=0,t=i.length;e<t;e++){let t=u.get(i[e]);t.__webglTexture===void 0&&(t.__webglTexture=s.createTexture(),p.memory.textures++)}if(e.samples>0&&V(e)===!1){n.__webglMultisampledFramebuffer=s.createFramebuffer(),n.__webglColorRenderbuffer=[],l.bindFramebuffer(s.FRAMEBUFFER,n.__webglMultisampledFramebuffer);for(let t=0;t<i.length;t++){let r=i[t];n.__webglColorRenderbuffer[t]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,n.__webglColorRenderbuffer[t]);let a=f.convert(r.format,r.colorSpace),o=f.convert(r.type),c=k(r.internalFormat,a,o,r.normalized,r.colorSpace,e.isXRRenderTarget===!0),l=Te(e);s.renderbufferStorageMultisample(s.RENDERBUFFER,l,c,e.width,e.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+t,s.RENDERBUFFER,n.__webglColorRenderbuffer[t])}s.bindRenderbuffer(s.RENDERBUFFER,null),e.depthBuffer&&(n.__webglDepthRenderbuffer=s.createRenderbuffer(),Se(n.__webglDepthRenderbuffer,e,!0)),l.bindFramebuffer(s.FRAMEBUFFER,null)}}if(a){l.bindTexture(s.TEXTURE_CUBE_MAP,r.__webglTexture),ge(s.TEXTURE_CUBE_MAP,t);for(let r=0;r<6;r++)if(t.mipmaps.length>0)for(let i=0;i<t.mipmaps.length;i++)xe(n.__webglFramebuffer[r][i],e,t,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+r,i);else xe(n.__webglFramebuffer[r],e,t,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+r,0);D(t)?O(s.TEXTURE_CUBE_MAP):t.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),l.unbindTexture()}else if(o){for(let t=0,r=i.length;t<r;t++){let r=i[t],a=u.get(r),o=s.TEXTURE_2D;(e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(o=e.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),l.bindTexture(o,a.__webglTexture),ge(o,r),xe(n.__webglFramebuffer,e,r,s.COLOR_ATTACHMENT0+t,o,0),D(r)&&O(o)}l.unbindTexture()}else{let i=s.TEXTURE_2D;if((e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(i=e.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),l.bindTexture(i,r.__webglTexture),ge(i,t),t.mipmaps.length>0)for(let r=0;r<t.mipmaps.length;r++)xe(n.__webglFramebuffer[r],e,t,s.COLOR_ATTACHMENT0,i,r);else xe(n.__webglFramebuffer,e,t,s.COLOR_ATTACHMENT0,i,0);D(t)?O(i):t.mipmaps.length>0&&s.texParameteri(i,s.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),l.unbindTexture()}e.depthBuffer&&B(e)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(D(r)&&r.mipmapsAutoUpdate===!0){let t=ee(e),n=u.get(r).__webglTexture;l.bindTexture(t,n),O(t),l.unbindTexture()}}},this.updateMultisampleRenderTarget=function(e){if(e.samples>0){if(V(e)===!1){let t=e.textures,n=e.width,r=e.height,i=s.COLOR_BUFFER_BIT,a=e.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,o=u.get(e),c=t.length>1;if(c)for(let e=0;e<t.length;e++)l.bindFramebuffer(s.FRAMEBUFFER,o.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+e,s.RENDERBUFFER,null),l.bindFramebuffer(s.FRAMEBUFFER,o.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+e,s.TEXTURE_2D,null,0);l.bindFramebuffer(s.READ_FRAMEBUFFER,o.__webglMultisampledFramebuffer),e.texture.mipmaps.length>0?l.bindFramebuffer(s.DRAW_FRAMEBUFFER,o.__webglFramebuffer[0]):l.bindFramebuffer(s.DRAW_FRAMEBUFFER,o.__webglFramebuffer);for(let l=0;l<t.length;l++){if(e.resolveDepthBuffer&&(e.depthBuffer&&(i|=s.DEPTH_BUFFER_BIT),e.stencilBuffer&&e.resolveStencilBuffer&&(i|=s.STENCIL_BUFFER_BIT)),c){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,o.__webglColorRenderbuffer[l]);let e=u.get(t[l]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,e,0)}s.blitFramebuffer(0,0,n,r,0,0,n,r,i,s.NEAREST),h===!0&&(we.length=0,we.push(s.COLOR_ATTACHMENT0+l),e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&we.push(a),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,we))}if(l.bindFramebuffer(s.READ_FRAMEBUFFER,null),l.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),c)for(let e=0;e<t.length;e++){l.bindFramebuffer(s.FRAMEBUFFER,o.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+e,s.RENDERBUFFER,o.__webglColorRenderbuffer[e]);let n=u.get(t[e]).__webglTexture;l.bindFramebuffer(s.FRAMEBUFFER,o.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+e,s.TEXTURE_2D,n,0)}l.bindFramebuffer(s.DRAW_FRAMEBUFFER,o.__webglMultisampledFramebuffer)}else if(e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&h){let t=e.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[t])}}},this.setupDepthRenderbuffer=B,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=V,this.dispose=function(){for(let e of S){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ie(t):P(t))}S.clear(),y.clear()}}function u0(e,t){return{convert:function(n,r=``){let i,a=nt.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var d0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,f0=`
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

}`,p0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new lc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ld({vertexShader:d0,fragmentShader:f0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new yo(new Cu(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},m0=class extends pe{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,c=1,u=null,d=null,f=null,p=null,v=null,y=null,b=typeof XRWebGLBinding<`u`,x=new p0,S={},C=t.getContextAttributes(),w=null,T=null,E=[],D=[],O=new z,ee=null,k=null,A=new xf;A.viewport=new ft;let j=new xf;j.viewport=new ft;let M=[A,j],N=new np,te=null,ne=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=E[e];return t===void 0&&(t=new yn,E[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=E[e];return t===void 0&&(t=new yn,E[e]=t),t.getGripSpace()},this.getHand=function(e){let t=E[e];return t===void 0&&(t=new yn,E[e]=t),t.getHandSpace()};function re(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=E[t];n!==void 0&&(n.update(e.inputSource,e.frame,u||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function P(){r.removeEventListener(`select`,re),r.removeEventListener(`selectstart`,re),r.removeEventListener(`selectend`,re),r.removeEventListener(`squeeze`,re),r.removeEventListener(`squeezestart`,re),r.removeEventListener(`squeezeend`,re),r.removeEventListener(`end`,P),r.removeEventListener(`inputsourceschange`,ie);for(let e=0;e<E.length;e++){let t=D[e];t!==null&&(D[e]=null,E[e].disconnect(t))}te=null,ne=null,x.reset();for(let e in S)delete S[e];if(e.setRenderTarget(w),v=null,p=null,f=null,r=null,T=null,ce.stop(),n.isPresenting=!1,e.setPixelRatio(ee),e.setSize(O.width,O.height,!1),k!==null){let e=k.camera;e.fov=k.fov,e.zoom=k.zoom,e.updateProjectionMatrix(),k=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&F(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&F(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(e){u=e},this.getBaseLayer=function(){return p===null?v:p},this.getBinding=function(){return f===null&&b&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return y},this.getSession=function(){return r},this.setSession=async function(d){if((r=d)!==null){if(w=e.getRenderTarget(),r.addEventListener(`select`,re),r.addEventListener(`selectstart`,re),r.addEventListener(`selectend`,re),r.addEventListener(`squeeze`,re),r.addEventListener(`squeezestart`,re),r.addEventListener(`squeezeend`,re),r.addEventListener(`end`,P),r.addEventListener(`inputsourceschange`,ie),C.xrCompatible!==!0&&await t.makeXRCompatible(),ee=e.getPixelRatio(),e.getSize(O),b&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;C.depth&&(o=C.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=C.stencil?_:g,a=C.stencil?m:l);let c={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};f=this.getBinding(),p=f.createProjectionLayer(c),r.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),T=new mt(p.textureWidth,p.textureHeight,{format:h,type:s,depthTexture:new sc(p.textureWidth,p.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:C.stencil,colorSpace:e.outputColorSpace,samples:C.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let n={antialias:C.antialias,alpha:!0,depth:C.depth,stencil:C.stencil,framebufferScaleFactor:i};v=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:v}),e.setPixelRatio(1),e.setSize(v.framebufferWidth,v.framebufferHeight,!1),T=new mt(v.framebufferWidth,v.framebufferHeight,{format:h,type:s,colorSpace:e.outputColorSpace,stencilBuffer:C.stencil,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1,storeMultisampledDepthBuffer:v.ignoreDepthValues===!1,storeMultisampledStencilBuffer:v.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(c),u=null,a=await r.requestReferenceSpace(o),ce.setContext(r),ce.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function ie(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,E[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<E.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=E[r];i&&i.connect(n)}}function ae(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;x.texture!==null&&(x.depthNear>0&&(t=x.depthNear),x.depthFar>0&&(n=x.depthFar)),N.near=j.near=A.near=t,N.far=j.far=A.far=n,(te!==N.near||ne!==N.far)&&(r.updateRenderState({depthNear:N.near,depthFar:N.far}),te=N.near,ne=N.far),N.layers.mask=e.layers.mask|6,A.layers.mask=N.layers.mask&-5,j.layers.mask=N.layers.mask&-3;let i=e.parent,a=N.cameras;ae(N,i);for(let e=0;e<a.length;e++)ae(a[e],i);N.projectionMatrix.copy(A.projectionMatrix),N.projectionMatrixInverse.copy(A.projectionMatrixInverse),k===null&&e.isPerspectiveCamera&&(k={camera:e,fov:e.fov,zoom:e.zoom}),oe(e,N,i)};function oe(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=he*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(p!==null||v!==null)return c},this.setFoveation=function(e){c=e,p!==null&&(p.fixedFoveation=e),v!==null&&v.fixedFoveation!==void 0&&(v.fixedFoveation=e)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(N)},this.getCameraTexture=function(e){return S[e]};let se=null,ce=new hp;ce.setAnimationLoop(function(t,i){if(d=i.getViewerPose(u||a),y=i,d!==null){let t=d.views;v!==null&&(e.setRenderTargetFramebuffer(T,v.framebuffer),e.setRenderTarget(T));let i=!1;t.length!==N.cameras.length&&(N.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(v!==null)a=v.getViewport(r);else{let t=f.getViewSubImage(p,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(T,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(T))}let o=M[n];o===void 0&&(o=new xf,o.layers.enable(n),o.viewport=new ft,M[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(N.matrix.copy(o.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),i===!0&&N.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&b){f=n.getBinding();let e=f.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&x.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&b){e.state.unbindTexture(),f=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=S[n];e||(e=new lc,S[n]=e);let t=f.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<E.length;e++){let t=D[e],n=E[e];t!==null&&n!==void 0&&n.update(t,i,u||a)}se&&se(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),y=null}),this.setAnimationLoop=function(e){se=e},this.dispose=function(){}}},h0=new W,g0=new V;g0.set(-1,0,0,0,1,0,0,0,1);function _0(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(h0.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(g0),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,ad(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function v0(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?F(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):F(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var y0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),b0=null;function x0(){return b0===null&&(b0=new os(y0,16,16,b,d),b0.name=`DFG_LUT`,b0.minFilter=a,b0.magFilter=a,b0.wrapS=t,b0.wrapT=t,b0.generateMipmaps=!1,b0.needsUpdate=!0),b0}var S0=class{constructor(e={}){let{canvas:t=oe(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:u=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:g=!1,powerPreference:_=`default`,failIfMajorPerformanceCaveat:v=!1,reversedDepthBuffer:b=!1,outputBufferType:C=s}=e;this.isWebGLRenderer=!0;let w;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);w=n.getContextAttributes().alpha}else w=a;let T=C,E=new Set([S,x,y]),D=new Set([s,l,c,m,f,p]),O=new Uint32Array(4),ee=new Int32Array(4),A={textures:[],min:[],max:[],resolution:[],intensity:[]},j=null,M=null,N=[],te=[],ne=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,ie=!1,ae=null,se=null,le=null,ue=null;this._outputColorSpace=k;let fe=0,pe=0,L=null,me=-1,he=null,ge=new ft,R=new ft,_e=null,ve=new q(0),ye=0,be=t.width,xe=t.height,Se=1,z=null,Ce=null,we=new ft(0,0,be,xe),Te=new ft(0,0,be,xe),V=!1,Ee=new Ss,et=new ws,tt=!1,rt=!1,it=new W,at=new B,ot=new ft,st={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ct=!1;function lt(){return L===null?Se:1}let H=n;function ut(e,n){return t.getContext(e,n)}let dt,pt,U,ht,G,K,gt,_t,vt,yt,bt,xt,St,Ct,wt,Tt,Et,en,tn,nn,rn,an,on;try{let e={alpha:!0,depth:r,stencil:i,antialias:u,premultipliedAlpha:h,preserveDrawingBuffer:g,powerPreference:_,failIfMajorPerformanceCaveat:v};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,ln,!1),t.addEventListener(`webglcontextrestored`,un,!1),t.addEventListener(`webglcontextcreationerror`,dn,!1),H===null){let t=`webgl2`;if((H=ut(t,e))===null)throw ut(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}sn()}catch(e){throw t.removeEventListener(`webglcontextlost`,ln,!1),t.removeEventListener(`webglcontextrestored`,un,!1),t.removeEventListener(`webglcontextcreationerror`,dn,!1),I(`WebGLRenderer: `+e.message),e}function sn(){dt=new Cm(H),dt.init(),rn=new u0(H,dt),pt=new cm(H,dt,e,rn),U=new c0(H,dt),pt.reversedDepthBuffer&&b&&U.buffers.depth.setReversed(!0),se=H.createFramebuffer(),le=H.createFramebuffer(),ue=H.createFramebuffer(),ht=new Em(H),G=new h1,K=new l0(H,dt,U,G,pt,rn,ht),gt=new Sm(P),_t=new gp(H),an=new om(H,_t),vt=new wm(H,_t,ht,an),yt=new th(H,vt,_t,an,ht),en=new eh(H,pt,K),wt=new lm(G),bt=new m1(P,gt,dt,pt,an,wt),xt=new _0(P,G),St=new y1,Ct=new E1(dt),Et=new am(P,gt,U,yt,w,h),Tt=new s0(P,yt,pt),on=new v0(H,ht,pt,U),tn=new sm(H,dt,ht),nn=new Tm(H,dt,ht),ht.programs=bt.programs,P.capabilities=pt,P.extensions=dt,P.properties=G,P.renderLists=St,P.shadowMap=Tt,P.state=U,P.info=ht}T!==1009&&(ne=new rh(T,t.width,t.height,u,r,i));let cn=new m0(P,H);this.xr=cn,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let e=dt.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=dt.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return Se},this.setPixelRatio=function(e){e!==void 0&&e!==Se&&(Se=e,this.setSize(be,xe,!1))},this.getSize=function(e){return e.set(be,xe)},this.setSize=function(e,n,r=!0){cn.isPresenting?F(`WebGLRenderer: Can't change size while VR device is presenting.`):(be=e,xe=n,t.width=Math.floor(e*Se),t.height=Math.floor(n*Se),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ne!==null&&ne.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(be*Se,xe*Se).floor()},this.setDrawingBufferSize=function(e,n,r){be=e,xe=n,Se=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),ne!==null&&ne.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(T===1009)I(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){F(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ne.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ge)},this.getViewport=function(e){return e.copy(we)},this.setViewport=function(e,t,n,r){e.isVector4?we.set(e.x,e.y,e.z,e.w):we.set(e,t,n,r),U.viewport(ge.copy(we).multiplyScalar(lt()).round())},this.getScissor=function(e){return e.copy(Te)},this.setScissor=function(e,t,n,r){e.isVector4?Te.set(e.x,e.y,e.z,e.w):Te.set(e,t,n,r),U.scissor(R.copy(Te).multiplyScalar(lt()).round())},this.getScissorTest=function(){return V},this.setScissorTest=function(e){U.setScissorTest(V=e)},this.setOpaqueSort=function(e){z=e},this.setTransparentSort=function(e){Ce=e},this.getClearColor=function(e){return e.copy(Et.getClearColor())},this.setClearColor=function(){Et.setClearColor(...arguments)},this.getClearAlpha=function(){return Et.getClearAlpha()},this.setClearAlpha=function(){Et.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(L!==null){let t=L.texture.format;e=E.has(t)}if(e){let e=L.texture.type,t=D.has(e),n=Et.getClearColor(),r=Et.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(O[0]=i,O[1]=a,O[2]=o,O[3]=r,H.clearBufferuiv(H.COLOR,0,O)):(ee[0]=i,ee[1]=a,ee[2]=o,ee[3]=r,H.clearBufferiv(H.COLOR,0,ee))}else r|=H.COLOR_BUFFER_BIT}t&&(r|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&H.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),ae=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,ln,!1),t.removeEventListener(`webglcontextrestored`,un,!1),t.removeEventListener(`webglcontextcreationerror`,dn,!1),ne!==null&&ne.dispose(),Et.dispose(),St.dispose(),Ct.dispose(),K.dispose(),G.dispose(),gt.dispose(),yt.dispose(),vt.dispose(),an.dispose(),on.dispose(),bt.dispose(),cn.dispose(),cn.removeEventListener(`sessionstart`,hn),cn.removeEventListener(`sessionend`,gn),_n.stop()};function ln(e){e.preventDefault(),ce(`WebGLRenderer: Context Lost.`),ie=!0}function un(){ce(`WebGLRenderer: Context Restored.`),ie=!1;let e=ht.autoReset,t=Tt.enabled,n=Tt.autoUpdate,r=Tt.needsUpdate,i=Tt.type;sn(),ht.autoReset=e,Tt.enabled=t,Tt.autoUpdate=n,Tt.needsUpdate=r,Tt.type=i}function dn(e){I(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function fn(e){let t=e.target;t.removeEventListener(`dispose`,fn),function(e){(function(e){let t=G.get(e).programs;t!==void 0&&(t.forEach(function(e){bt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&bt.releaseShaderCache(e)})(e),G.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=st);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=tr(e,t,n,r,i);U.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=vt.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;an.setup(i,r,s,n,c);let h,g=tn;if(c!==null&&(h=_t.get(c),(g=nn).setIndex(h)),i.isMesh)r.wireframe===!0?(U.setLineWidth(r.wireframeLinewidth*lt()),g.setMode(H.LINES)):g.setMode(H.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),U.setLineWidth(e*lt()),i.isLineSegments?g.setMode(H.LINES):i.isLineLoop?g.setMode(H.LINE_LOOP):g.setMode(H.LINE_STRIP)}else i.isPoints?g.setMode(H.POINTS):i.isSprite&&g.setMode(H.TRIANGLES);if(i.isBatchedMesh){if(dt.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?_t.get(c).bytesPerElement:1,o=G.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(H,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function pn(e,t,n,r){ae!==null&&e.isNodeMaterial&&ae.setObject(r,e),tt===!0&&wt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,wn(e,t,r),e.side=0,e.needsUpdate=!0,wn(e,t,r),e.side=2):wn(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),ae!==null&&ae.renderStart(e,t,n),M=Ct.get(n),M.init(t),te.push(M),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(M.pushLight(e),e.castShadow&&M.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(M.pushLight(e),e.castShadow&&M.pushShadow(e))}),M.setupLights(),ae!==null&&ae.updateLights(M.state.lightsArray),rt=this.localClippingEnabled,(tt=wt.init(this.clippingPlanes,rt))===!0&&wt.setGlobalState(this.clippingPlanes,t),ae!==null&&Tt.render(M.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];pn(o,n,t,e),r.add(o)}else pn(i,n,t,e),r.add(i)}}),M=te.pop(),ae!==null&&ae.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=G.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}dt.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let mn=null;function hn(){_n.stop()}function gn(){_n.start()}let _n=new hp;_n.setAnimationLoop(function(e){mn&&mn(e)}),typeof self<`u`&&_n.setContext(self),this.setAnimationLoop=function(e){mn=e,cn.setAnimationLoop(e),e===null?_n.stop():_n.start()},cn.addEventListener(`sessionstart`,hn),cn.addEventListener(`sessionend`,gn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){I(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ie===!0)return;ae!==null&&ae.renderStart(e,t);let n=cn.enabled===!0&&cn.isPresenting===!0,r=ne!==null&&(L===null||n)&&ne.begin(P,L);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),cn.enabled===!0&&cn.isPresenting===!0&&(ne===null||ne.isCompositing()===!1)&&(cn.cameraAutoUpdate===!0&&cn.updateCamera(t),t=cn.getCamera()),e.isScene===!0&&e.onBeforeRender(P,e,t,L),M=Ct.get(e,te.length),M.init(t),M.state.textureUnits=K.getTextureUnits(),te.push(M),it.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?et.setFromArrayCamera(t):Ee.setFromProjectionMatrix(it,re,t.reversedDepth),rt=this.localClippingEnabled,tt=wt.init(this.clippingPlanes,rt),j=St.get(e,N.length),j.init(),N.push(j),this.info.render.frame++,cn.enabled===!0&&cn.isPresenting===!0){let e=P.xr.getDepthSensingMesh();e!==null&&vn(e,t,-1/0,P.sortObjects)}vn(e,t,0,P.sortObjects),j.finish(),ae!==null&&ae.updateLights(M.state.lightsArray),P.sortObjects===!0&&j.sort(z,Ce),(ct=cn.enabled===!1||cn.isPresenting===!1||cn.hasDepthSensing()===!1)&&Et.addToRenderList(j,e),this.info.autoReset===!0&&this.info.reset(),tt===!0&&wt.beginShadows();let i=M.state.shadowsArray;if(Tt.render(i,e,t),tt===!0&&wt.endShadows(),(r&&ne.hasRenderPass())===!1){let n=j.opaque,r=j.transmissive;if(M.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)bn(n,r,e,i[t]);ct&&Et.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];yn(j,e,n,n.viewport)}}else r.length>0&&bn(n,r,e,t),ct&&Et.render(e),yn(j,e,t)}L!==null&&pe===0&&(K.updateMultisampleRenderTarget(L),K.updateRenderTargetMipmap(L)),r&&ne.end(P),e.isScene===!0&&e.onAfterRender(P,e,t),an.resetDefaultState(),me=-1,he=null,te.pop(),te.length>0?(M=te[te.length-1],K.setTextureUnits(M.state.textureUnits),tt===!0&&wt.setGlobalState(P.clippingPlanes,M.state.camera)):M=null,N.pop(),j=N.length>0?N[N.length-1]:null,ae!==null&&ae.renderEnd()};function vn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)M.pushLight(e),e.castShadow&&M.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?et:Ee;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&ot.setFromMatrixPosition(e.matrixWorld).applyMatrix4(it);let i=yt.update(e),a=e.material;a.visible&&j.push(e,i,a,n,ot.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?et:Ee;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=yt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ot.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ot.copy(e.boundingSphere.center)),ot.applyMatrix4(e.matrixWorld).applyMatrix4(it)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&j.push(e,i,c,n,ot.z,s,t)}}else a.visible&&j.push(e,i,a,n,ot.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)vn(i[e],t,n,r)}function yn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;M.setupLightsView(n),tt===!0&&wt.setGlobalState(P.clippingPlanes,n),r&&U.viewport(ge.copy(r)),i.length>0&&xn(i,t,n),a.length>0&&xn(a,t,n),o.length>0&&xn(o,t,n),U.buffers.depth.setTest(!0),U.buffers.depth.setMask(!0),U.buffers.color.setMask(!0),U.setPolygonOffset(!1)}function bn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[r.id]===void 0){let e=dt.has(`EXT_color_buffer_half_float`)||dt.has(`EXT_color_buffer_float`);M.state.transmissionRenderTarget[r.id]=new mt(1,1,{generateMipmaps:!0,type:e?d:s,minFilter:o,samples:Math.max(4,pt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:nt.workingColorSpace})}let a=M.state.transmissionRenderTarget[r.id],c=r.viewport||ge;a.setSize(c.z*P.transmissionResolutionScale,c.w*P.transmissionResolutionScale);let l=P.getRenderTarget(),u=P.getActiveCubeFace(),f=P.getActiveMipmapLevel();P.setRenderTarget(a),P.getClearColor(ve),(ye=P.getClearAlpha())<1&&P.setClearColor(0xffffff,.5),P.clear(),ct&&Et.render(n);let p=P.toneMapping;P.toneMapping=0;let m=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),M.setupLightsView(r),tt===!0&&wt.setGlobalState(P.clippingPlanes,r),xn(e,n,r),K.updateMultisampleRenderTarget(a),K.updateRenderTargetMipmap(a),dt.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Sn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(K.updateMultisampleRenderTarget(a),K.updateRenderTargetMipmap(a))}P.setRenderTarget(l,u,f),P.setClearColor(ve,ye),m!==void 0&&(r.viewport=m),P.toneMapping=p}function xn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Sn(o,t,n,s,l,c)}}function Sn(e,t,n,r,i,a){ae!==null&&i.isNodeMaterial&&ae.setObject(e,i),e.onBeforeRender(P,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(P,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,P.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,P.renderBufferDirect(n,t,r,i,e,a),i.side=2):P.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(P,t,n,r,i,a)}function Cn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function wn(e,t,n){t.isScene!==!0&&(t=st);let r=G.get(e),i=M.state.lights,a=M.state.shadowsArray,o=i.state.version,s=bt.getParameters(e,i.state,a,t,n,M.state.lightProbeGridArray),c=bt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=gt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,fn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return er(e,s),d}else s.uniforms=bt.getUniforms(e),ae!==null&&e.isNodeMaterial&&ae.build(e,n,s),e.onBeforeCompile(s,P),d=bt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=wt.uniform),er(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Cn(M.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Tn(e,t,n,r,i){let a=G.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=wn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function En(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=f_.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function er(e,t){let n=G.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function tr(e,t,n,r,i){t.isScene!==!0&&(t=st),K.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=L===null?P.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:nt.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=gt.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(h=P.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=G.get(r),y=M.state.lights;if(tt===!0&&(rt===!0||e!==he)){let t=e===he&&r.id===me;wt.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==wt.numPlanes||v.numIntersection!==wt.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===Cn(M.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?Tn(r,t,i,s,h):wn(r,t,i),ae&&r.isNodeMaterial&&ae.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),D=v.uniforms;if(U.useProgram(S.program)&&(T=w=C=!0),r.id!==me&&(me=r.id,w=!0),C||he!==e){U.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(H,`projectionMatrix`,e.projectionMatrix),E.setValue(H,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(H,at.setFromMatrixPosition(e.matrixWorld)),pt.logarithmicDepthBuffer&&E.setValue(H,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(H,`isOrthographic`,e.isOrthographicCamera===!0),he!==e&&(he=e,T=w=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(H,`sunShadowMap`,y.state.sunShadowMap,K),y.state.directionalShadowMap.length>0&&E.setValue(H,`directionalShadowMap`,y.state.directionalShadowMap,K),y.state.spotShadowMap.length>0&&E.setValue(H,`spotShadowMap`,y.state.spotShadowMap,K),y.state.pointShadowMap.length>0&&E.setValue(H,`pointShadowMap`,y.state.pointShadowMap,K)),i.isSkinnedMesh){E.setOptional(H,i,`bindMatrix`),E.setOptional(H,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(H,`boneTexture`,e.boneTexture,K))}i.isBatchedMesh&&(E.setOptional(H,i,`batchingTexture`),E.setValue(H,`batchingTexture`,i._matricesTexture,K),E.setOptional(H,i,`batchingIdTexture`),E.setValue(H,`batchingIdTexture`,i._indirectTexture,K),E.setOptional(H,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(H,`batchingColorTexture`,i._colorsTexture,K));let O=n.morphAttributes;if((O.position!==void 0||O.normal!==void 0||O.color!==void 0)&&en.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(H,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(D.envMapIntensity.value=t.environmentIntensity),D.dfgLUT!==void 0&&(D.dfgLUT.value=x0()),w){if(E.setValue(H,`toneMappingExposure`,P.toneMappingExposure),v.needsLights&&nr(D,T),a&&r.fog===!0&&xt.refreshFogUniforms(D,a),xt.refreshMaterialUniforms(D,r,Se,xe,M.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=A,t=0;for(let n of M.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;D.probesSH.value=e.textures,D.probesMin.value=e.min,D.probesMax.value=e.max,D.probesResolution.value=e.resolution,D.probesIntensity.value=e.intensity}f_.upload(H,En(v),D,K)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(f_.upload(H,En(v),D,K),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(H,`center`,i.center),E.setValue(H,`modelViewMatrix`,i.modelViewMatrix),E.setValue(H,`normalMatrix`,i.normalMatrix),E.setValue(H,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];on.update(n,S),on.bind(n,S)}}return S}function nr(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return fe},this.getActiveMipmapLevel=function(){return pe},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(e,t,n){let r=G.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),G.get(e.texture).__webglTexture=t,G.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=G.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){L=e,fe=t,pe=n;let r=null,i=!1,a=!1;if(e){let o=G.get(e);if(o.__useDefaultFramebuffer!==void 0){U.bindFramebuffer(H.FRAMEBUFFER,o.__webglFramebuffer),ge.copy(e.viewport),R.copy(e.scissor),_e=e.scissorTest,U.viewport(ge),U.scissor(R),U.setScissorTest(_e),me=-1;return}if(o.__webglFramebuffer===void 0)K.setupRenderTarget(e);else if(o.__hasExternalTextures)K.rebindTextures(e,G.get(e.texture).__webglTexture,G.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&G.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);K.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=G.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&K.useMultisampledRTT(e)===!1?G.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ge.copy(e.viewport),R.copy(e.scissor),_e=e.scissorTest}else ge.copy(we).multiplyScalar(Se).round(),R.copy(Te).multiplyScalar(Se).round(),_e=V;if(n!==0&&(r=se),U.bindFramebuffer(H.FRAMEBUFFER,r)&&U.drawBuffers(e,r),U.viewport(ge),U.scissor(R),U.setScissorTest(_e),i){let r=G.get(e.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=G.get(e.textures[t]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=G.get(e.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,t.__webglTexture,n)}me=-1};function rr(e){let t=G.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=pt.textureFormatReadable(e.format),t.__typeReadable=pt.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){I(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=G.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=U.getBoundFramebuffer(H.READ_FRAMEBUFFER);U.bindFramebuffer(H.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+s);let u=rr(o);if(u.__formatReadable===!1){I(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){I(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&H.readPixels(t,n,r,i,rn.convert(c),rn.convert(l),a)}finally{U.bindFramebuffer(H.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=G.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=U.getBoundFramebuffer(H.READ_FRAMEBUFFER);U.bindFramebuffer(H.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+s);let f=rr(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,p),H.bufferData(H.PIXEL_PACK_BUFFER,a.byteLength,H.STREAM_READ),H.readPixels(t,n,r,i,rn.convert(u),rn.convert(d),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),U.bindFramebuffer(H.READ_FRAMEBUFFER,o);let m=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await de(H,m,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,p),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,a),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(p),H.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;K.setTexture2D(e,0),U.activeTexture(H.TEXTURE0),H.copyTexSubImage2D(H.TEXTURE_2D,n,0,0,o,s,i,a),U.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=rn.convert(t.format),_=rn.convert(t.type),v;t.isData3DTexture?(K.setTexture3D(t,0),v=H.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(K.setTexture2DArray(t,0),v=H.TEXTURE_2D_ARRAY):(K.setTexture2D(t,0),v=H.TEXTURE_2D),U.activeTexture(H.TEXTURE0),U.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,t.flipY),U.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),U.pixelStorei(H.UNPACK_ALIGNMENT,t.unpackAlignment);let y=U.getParameter(H.UNPACK_ROW_LENGTH),b=U.getParameter(H.UNPACK_IMAGE_HEIGHT),x=U.getParameter(H.UNPACK_SKIP_PIXELS),S=U.getParameter(H.UNPACK_SKIP_ROWS),C=U.getParameter(H.UNPACK_SKIP_IMAGES);U.pixelStorei(H.UNPACK_ROW_LENGTH,h.width),U.pixelStorei(H.UNPACK_IMAGE_HEIGHT,h.height),U.pixelStorei(H.UNPACK_SKIP_PIXELS,l),U.pixelStorei(H.UNPACK_SKIP_ROWS,u),U.pixelStorei(H.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=G.get(e),r=G.get(t),h=G.get(n.__renderTarget),g=G.get(r.__renderTarget);U.bindFramebuffer(H.READ_FRAMEBUFFER,h.__webglFramebuffer),U.bindFramebuffer(H.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,G.get(e).__webglTexture,i,d+n),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,G.get(t).__webglTexture,a,m+n)),H.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,H.DEPTH_BUFFER_BIT,H.NEAREST);U.bindFramebuffer(H.READ_FRAMEBUFFER,null),U.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||G.has(e)){let n=G.get(e),r=G.get(t);U.bindFramebuffer(H.READ_FRAMEBUFFER,le),U.bindFramebuffer(H.DRAW_FRAMEBUFFER,ue);for(let e=0;e<c;e++)w?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,n.__webglTexture,i),T?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,r.__webglTexture,a),i===0?T?H.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):H.copyTexSubImage2D(v,a,f,p,l,u,o,s):H.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,H.COLOR_BUFFER_BIT,H.NEAREST);U.bindFramebuffer(H.READ_FRAMEBUFFER,null),U.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?H.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?H.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):H.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):H.texSubImage2D(H.TEXTURE_2D,a,f,p,o,s,g,_,h);U.pixelStorei(H.UNPACK_ROW_LENGTH,y),U.pixelStorei(H.UNPACK_IMAGE_HEIGHT,b),U.pixelStorei(H.UNPACK_SKIP_PIXELS,x),U.pixelStorei(H.UNPACK_SKIP_ROWS,S),U.pixelStorei(H.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&H.generateMipmap(v),U.unbindTexture()},this.initRenderTarget=function(e){G.get(e).__webglFramebuffer===void 0&&K.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?K.setTextureCube(e,0):e.isData3DTexture?K.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?K.setTexture2DArray(e,0):K.setTexture2D(e,0),U.unbindTexture()},this.resetState=function(){fe=0,pe=0,L=null,U.reset(),an.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return re}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=nt._getUnpackColorSpace()}},C0={velocidade:30,forcaMergulho:20,forcaSubida:13,embalo:.12,peso:.5,forcaCurva:1.1,forcaAsas:10,alturaAsas:5,duracaoFolego:5,voltaFolego:7,forcaFreio:.65,forcaRasante:9,tremor:.35,perdaAltura:.5,atrasoCamera:.32,distanciaCamera:12.5,afastamentoExtra:4,campoVisao:66,aberturaExtra:24,inclinacaoCamera:.12},w0={velocidadeMinima:.55,velocidadeMaxima:2.4,recuperacao:.5,subidaMaxima:1,subidaCansado:.28,mergulhoMaximo:1.15,inclinacaoCorpo:1.05,curvaNoFreio:.9,folegoParaVoltar:.2,batidasPorSegundo:1.7,giroDuracao:.85,giroDistancia:8,giroCurva:.61,giroCurvaMinimo:.5,giroCurvaEspera:2.5,giroCurvaLateral:.625,giroAjudaEspera:1.6,giroAjudaIntervalo:12,giroImpulso:5,giroEsperaImpulso:3,alturaMinima:1.3,subidaDaAgua:6,teto:420,rasantePedra:9,raspar:2.2,pertoAsa:8,rasanteAgua:6,pontosPorSegundo:24,pontosAgua:3,aguaMultiplicador:3,aguaRitmo:.5,aguaEspera:1,segundosPorMultiplicador:3,multiplicadorMaximo:5,pontosGiroRente:25,calmaParaGuardar:4,circuloImpulso:7,circuloCarga:.25,circuloPontos:50,circuloManobra:1.5,circuloBrilho:1,circuloMeio:.5,rotaBonus:300,circuloPerdao:1.5,circuloPerdeu:90,circuloVolta:220,rotaEspera:4,rotaAbandono:420,atracaoAlcance:95,atracaoForca:7,correnteImpulso:26,correnteVelocidade:2.1,correnteGuia:3,correnteAntecipa:.3,correnteAbraca:.9,correntePuxa:1.6,desvioSegundos:1.5,desvioForca:.95,frestaLado:14,grudeFolga:.5,grudePuxa:2.6,grudeVira:.65,grudeEntra:.3,grudeSolta:.08,colchaoAltura:2.1,colchaoComeca:5,colchaoAntecipa:.4,areiaDesce:14,colchaoInsiste:.3,cargaSegundos:2,cargaAgua:4,cargaImpulso:20,cargaFraca:3,cargaQuase:10,cargaEntrega:.35,cargaMinima:.2,feraEspera:5,feraEsperaCirculo:12,feraMergulho:.5,feraSegura:.25,feraAltura:12,envergadura:12,corpo:1.9,perdaBatida:.5,quedaBatida:7,descansoBatida:.7,retornoDuracao:1,retornoFolga:12,retornoAntes:1.6,ventoComeca:740,ventoTotal:900,ventoCurva:1.6,folgaCamera:.9,voltaCamera:2.5,voltaCameraAjuda:.3},T0=[[`velocidade`,{nome:`Velocidade`,min:12,max:50,passo:1}],[`peso`,{nome:`Peso`,min:0,max:1,passo:.05}],[`forcaCurva`,{nome:`Força da curva`,min:.4,max:2.2,passo:.05}],[`forcaMergulho`,{nome:`Força do mergulho`,min:5,max:40,passo:1}],[`forcaSubida`,{nome:`Custo da subida`,min:0,max:30,passo:1}],[`embalo`,{nome:`Perda do embalo`,min:.02,max:.5,passo:.01}],[`forcaAsas`,{nome:`Força das asas`,min:2,max:25,passo:1}],[`alturaAsas`,{nome:`Altura das asas`,min:0,max:15,passo:1}],[`duracaoFolego`,{nome:`Duração do fôlego`,min:1,max:15,passo:.5}],[`voltaFolego`,{nome:`Volta do fôlego`,min:1,max:20,passo:.5}],[`forcaFreio`,{nome:`Força do freio`,min:0,max:1,passo:.05}],[`forcaRasante`,{nome:`Impulso do rasante`,min:0,max:25,passo:1}],[`perdaAltura`,{nome:`Perda de altura`,min:0,max:10,passo:.25}],[`atrasoCamera`,{nome:`Atraso da câmera`,min:.02,max:1.2,passo:.02}],[`distanciaCamera`,{nome:`Distância da câmera`,min:6,max:24,passo:.5}],[`afastamentoExtra`,{nome:`Afastar com velocidade`,min:0,max:12,passo:.5}],[`campoVisao`,{nome:`Campo de visão`,min:45,max:90,passo:1}],[`aberturaExtra`,{nome:`Abertura com velocidade`,min:0,max:45,passo:1}],[`inclinacaoCamera`,{nome:`Inclinação da câmera`,min:0,max:.5,passo:.02}],[`tremor`,{nome:`Tremor na batida`,min:0,max:1,passo:.05}]],E0=1e9,ev=class{blocos;constructor(e){this.blocos=e}maisPerto(e,t,n,r=this.blocos){n.distancia=E0;for(let i of r){let r=e.x-i.centro.x,a=e.y-i.centro.y,o=e.z-i.centro.z,s=i.raio+Math.min(t,n.distancia);if(r*r+a*a+o*o>s*s)continue;let[c,l,u]=i.eixos,d=r*c.x+a*c.y+o*c.z,f=r*l.x+a*l.y+o*l.z,p=r*u.x+a*u.y+o*u.z,m=Math.abs(d)-i.meio.x,h=Math.abs(f)-i.meio.y,g=Math.abs(p)-i.meio.z,_=0,v=0,y=0,b;if(m<=0&&h<=0&&g<=0)(b=Math.max(m,h,g))===m?_=Math.sign(d)||1:b===h?v=Math.sign(f)||1:y=Math.sign(p)||1;else{let e=Math.max(m,0),t=Math.max(h,0),n=Math.max(g,0);(b=Math.hypot(e,t,n))<1e-9&&(b=1e-9),_=e/b*Math.sign(d),v=t/b*Math.sign(f),y=n/b*Math.sign(p)}b>=n.distancia||b>t||(n.distancia=b,n.normal.x=_*c.x+v*l.x+y*u.x,n.normal.y=_*c.y+v*l.y+y*u.y,n.normal.z=_*c.z+v*l.z+y*u.z)}return n}caminhoLivre(e,t,n){let r=t.x-e.x,i=t.y-e.y,a=t.z-e.z,o=Math.hypot(r,i,a);if(o<1e-6)return 1;let s=this.blocos.filter(t=>{let r=t.raio+o+n;return(t.centro.x-e.x)**2+(t.centro.y-e.y)**2+(t.centro.z-e.z)**2<r*r});if(!s.length)return 1;let c=tv(),l=0;for(let t=0;t<60&&l<o;t++){let t=l/o,u={x:e.x+r*t,y:e.y+i*t,z:e.z+a*t},d=this.maisPerto(u,200,c,s).distancia-n;if(d<.02)return t;l+=Math.max(d,.05)}return Math.min(1,l/o)}},tv=()=>({distancia:E0,normal:{x:0,y:1,z:0}}),nv=(e,t,n)=>Math.min(n,Math.max(t,e)),rv=(e,t,n)=>e+(t-e)*n;function Z(e,t,n){let r=nv((n-e)/(t-e),0,1);return r*r*(3-2*r)}var iv=(e,t,n,r)=>t+(e-t)*Math.exp(-r/Math.max(n,1e-4)),av=(e,t)=>Math.atan2(Math.sin(t-e),Math.cos(t-e)),ov=class{valor=0;ritmo=0;passo(e,t,n){let r=2/Math.max(t,.001),i=Math.exp(-r*n),a=this.valor-e,o=(this.ritmo+r*a)*n;return this.valor=e+(a+o)*i,this.ritmo=(this.ritmo-r*o)*i,this.valor}},sv=60,cv=60,lv=class extends ev{quadros=new Map;quadro(e,t){let[n,r]=[Math.floor(e/sv),Math.floor(t/sv)],i=n*4096+r,a=this.quadros.get(i);return a||(a=this.blocos.filter(e=>{let t=Math.max(n*sv-e.centro.x,0,e.centro.x-(n+1)*sv),i=Math.max(r*sv-e.centro.z,0,e.centro.z-(r+1)*sv);return t*t+i*i<=(e.raio+cv)**2}),this.quadros.set(i,a)),a}maisPerto(e,t,n,r){return super.maisPerto(e,t,n,r??(t<=cv?this.quadro(e.x,e.z):this.blocos))}caminhoLivre(e,t,n){let[r,i,a]=[t.x-e.x,t.y-e.y,t.z-e.z],o=Math.hypot(r,i,a);if(o<1e-6)return 1;let s=tv(),c=0;for(let t=0;t<90&&c<o;t++){let t=c/o,l={x:e.x+r*t,y:e.y+i*t,z:e.z+a*t},u=Math.min(cv,this.maisPerto(l,cv,s).distancia)-n;if(u<.02)return t;c+=Math.max(u,.05)}return Math.min(1,c/o)}},uv=Math.PI*2,dv=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},fv=(e,t,n)=>1+.065*Math.sin(2*e+n+t*.9)+.045*Math.sin(3*e+n*2.3-t*1.6)+.02*Math.sin(5*e+n*3.1+t*2.4);function pv(e){let{x:t,z:n,largura:r,fundo:i,altura:a,semente:o}=e,[s,c]=[Math.cos(e.giro),Math.sin(e.giro)],[l,u]=e.pende??[0,0],d=e=>-6+(a+6)*(1-(1-e)**1.55),f=Math.PI*2*Math.sqrt((r*r+i*i)/2),p=(e,t)=>Math.atan2(Math.sin(e-t),Math.cos(e-t)),m=e=>{let r=d(e),i=Math.max(0,r/a);return{x:t+l*i*i,y:Math.min(r,a*.93),z:n+u*i*i}},h=Math.min(11,Math.max(6.5,5.5+a/55));return{nome:e.nome,meio:m,fecha:!0,partes:[Math.max(9,Math.round(a/h*1.15)),Math.max(16,Math.round(f/h))],escala:a>200?1.35:a>100?.95:.7,ponto(f,m){let h=d(f),g=Math.max(0,h/a),_=m*Math.PI*2,v=(1-(e.afina??.36)*g**.85)*Math.sqrt(Math.max(0,1-g**(e.corte?9:5)))+.2*Math.exp(-g*8);for(let[t,n,r]of e.ombros)v*=1-r*dv(1.25,.45,Math.abs(p(_,t)))*dv(n-.05,n+.06,g);for(let[t,n,r]of e.fendas)v*=1-r*Math.exp(-((p(_,t+.18*Math.sin(g*5+o))/n)**2))*dv(.02,.3,g);v*=1+1.5*(fv(_,g*2.2,o)-1)+.03*Math.sin(g*17+2*_+o);let y=a*.075*(.5+.5*Math.sin(2*_+o*1.9))*dv(.55,.86,g)*dv(1,.93,g),[b,x]=[Math.cos(_)*v*r,Math.sin(_)*v*i],S=e.corte?dv(.5,.95,g):0,C=e.corte?e.corte[1]*(b*Math.cos(e.corte[0])+x*Math.sin(e.corte[0])):0,w=Math.min(6.4,a*.032)*(Math.sin(b*.12+o*3)+Math.sin(x*.14+o*5)+.5*Math.sin((b+x)*.2+o));return{x:t+l*g*g+b*s+x*c,y:h-y-S*(C-w),z:n+u*g*g-b*c+x*s}},topo:e=>dv(.8,.87,e.y/a+.05*Math.sin((e.x-t)*.11+o)+.035*Math.sin((e.z-n)*.15))}}function mv(e,t,n,r,i,a,o,s=0,c=!1){let[l,u]=[Math.cos(s),Math.sin(s)],d=c?1.5:5,f=Math.min(9.5,Math.max(5.5,r/7)),p=e=>{let t=e*Math.PI/2;return[Math.cos(t)**(2/d),Math.sin(t)**(c?1.25:2/d)]};return{nome:e,areia:c,fecha:!0,escala:Math.min(1,.42+r/130),partes:[Math.max(7,Math.round((a+r)/f)),Math.max(14,Math.round(Math.PI*(r+i)/f))],meio:e=>({x:t,y:Math.min(-5+(a+5)*p(e)[1],a-4.6),z:n}),ponto(e,s){let[d,f]=p(e),m=s*uv,h=d*(1+1.3*(fv(m,f,o)-1))*(c?1:1.06-.06*f),[g,_]=[Math.cos(m)*h*r,Math.sin(m)*h*i],v=c?0:.04*a*Math.sin(2*m+o)*d*f;return{x:t+g*l+_*u,y:-5+(a+5)*f-v,z:n-g*u+_*l}},topo:e=>c?0:dv(a*.8,a*.93,e.y+.8*Math.sin(e.x*.2)+.6*Math.sin(e.z*.23+1))}}function hv(e,t,n,r,i,a,o,s=1){let c=e=>Math.abs(Math.atan2(Math.sin(e-o),Math.cos(e-o))),l=e=>r*(1+.09*Math.sin(2*e+.6)+.06*Math.sin(3*e+2)+.03*Math.sin(5*e)),u=e=>i*(1+.16*Math.sin(2*e+2.2)+.08*Math.sin(3*e)),d=e=>{let t=c(e);return a*(.42+.34*dv(.9,2.4,t)+.2*Math.sin(3*e+.8)*dv(.7,1.4,t))+4},f=(e,r)=>{let i=r*uv,[a,o]=[l(i),u(i)],f=a*(1-e),p=(f-o)/(a-o),m=.5+.1*Math.sin(2*i+1),h=p<=0?0:dv(p<m?0:1,m,p),g=dv(.12*s,.46*s,c(i));return{x:t+Math.cos(i)*f,y:-4+d(i)*h*g,z:n+Math.sin(i)*f}},p=(e,i)=>{let[a,o]=[e-t,i-n],s=Math.hypot(a,o);if(s>r*1.2)return 0;let c=Math.atan2(o,a),u=l(c);return s>=u?0:Math.max(0,f(1-s/u,c/uv).y)},[m,h]=[Math.round(r/6),Math.round(r*uv/9)];return{nome:e,areia:!0,fecha:!0,escala:1.4,partes:[m,h],ponto:f,altura:p,meio:()=>({x:t,y:-400,z:n}),topo:()=>0,pes(){let[e,t]=[[],[]];for(let n=0;n<=160;n++){let r=(o+n/160*uv)/uv,[i,a]=[0,-9];for(let e=.02;e<1;e+=.02){let t=f(e,r).y;t>a&&([i,a]=[e,t])}if(!(a<.2))for(let[n,a]of[[e,0],[t,1]]){let[e,t]=[a,i];for(let n=0;n<16;n++){let n=(e+t)/2;f(n,r).y<0?e=n:t=n}n.push(f(e,r))}}return[[...e,...t.reverse()]]}}}function gv({nome:e,centro:t,meio:[n,r,i],giro:a,tombo:o,quina:s,semente:c,verde:l}){let[u,d,f,p,m,h]=[Math.cos(a),Math.sin(a),Math.cos(o[0]),Math.sin(o[0]),Math.cos(o[1]),Math.sin(o[1])],g=(e,n,r)=>([e,n]=[e*m-n*h,e*h+n*m],[n,r]=[n*f-r*p,n*p+r*f],{x:t[0]+e*u+r*d,y:t[1]+n,z:t[2]-e*d+r*u}),_=t[1]+r;return{nome:e,fecha:!0,fechaBase:!0,escala:Math.min(.8,.3+(n+r+i)/110),partes:[Math.max(8,Math.round((r+i)/3.6)),Math.max(12,Math.round((n+i)/3))],meio:e=>g(0,(e-.5)*r,0),ponto(e,t){let[a,o]=[(e-.5)*Math.PI,t*uv],l=[Math.cos(a)*Math.cos(o),Math.sin(a),Math.cos(a)*Math.sin(o)],u=(Math.abs(l[0])**s+Math.abs(l[1])**s+Math.abs(l[2])**s)**(-1/s)*(1+.07*Math.sin(2.1*l[0]+3*l[1]+c)+.05*Math.sin(3.7*l[2]-2.2*l[1]+c*1.7)+.03*Math.sin(5*l[0]-4*l[2]+c*2.9));return g(l[0]*u*n,l[1]*u*r,l[2]*u*i)},topo:e=>l?dv(_-r*.55,_-r*.1,e.y+.9*Math.sin(e.x*.3)+.7*Math.sin(e.z*.37+1)):0}}function _v(e,t,n,r,i,a){let[o,s]=[r/35,i/86],c=a*1.7,l=(e,r,i,l,u,d,f,p,m,h,g,_=!1)=>({centro:[t+(e*Math.cos(c)+i*Math.sin(c))*o,r*s,n+(-e*Math.sin(c)+i*Math.cos(c))*o],meio:[l*o,u*s,d*o],giro:f+c,tombo:[p,m],quina:h,semente:g+a,verde:_});return[l(0,7,0,35,23,29,.35,.05,-.07,2.9,.4),l(24,3,25,17,14,14,1.1,-.12,.16,2.6,5.2),l(6,37,-3,29,9.5,23,-.45,.07,.13,3.2,2.2),l(-7,57,2,18,14,19,.8,-.16,-.1,2.7,3.9),l(3,77,-1,25,9,18,.1,.08,-.12,3,1.3,!0)].map((t,n)=>gv({nome:e+` `+(n+1),...t}))}function vv(e,t,n,r,i,a=-7,o){let s=t.length-1,c=e=>{let n=Math.min(.99999,Math.max(0,e))*s,r=Math.floor(n),i=n-r,a=e=>t[Math.min(s,Math.max(0,e))];return[0,1].map(e=>{let[t,n,o,s]=[a(r-1)[e],a(r)[e],a(r+1)[e],a(r+2)[e]];return .5*(2*n+(o-t)*i+(2*t-5*n+4*o-s)*i*i+(3*n-t-3*o+s)*i**3)})},l=0;for(let e=0;e<s;e++)l+=Math.hypot(t[e+1][0]-t[e][0],t[e+1][1]-t[e][1]);let u=-a,d=n/l*1.1,f=e=>e-.6*Math.sin(uv*e)/uv,p=e=>{let t=Math.max(0,1-Math.min(e,1-e)/d);return Math.sqrt(Math.max(0,1-t*t))},m=e=>dv(-.3,.3,Math.sin(e*.052+i*3))+.55*dv(-.25,.25,Math.sin(e*.021+i*1.3))-.75,h=e=>{let t=e*l,n=o?o[2]*(1-dv(o[1]*.75,o[1]*1.6,Math.abs(t-o[0]*l))):0;return r*(1+.13*m(t)+.05*Math.sin(t*.035+i)+.02*Math.sin(t*.19+i*2))-n};return{nome:e,falesia:!0,fecha:!1,partes:[Math.max(14,Math.round(l/4)),34],escala:Math.max(.35,Math.min(1.6,l/190)),meio(e){let t=Math.min(1-d,Math.max(d,f(e))),[n,r]=c(t);return{x:n,y:(h(t)-u)/2,z:r}},ponto(e,t){let o=f(e),[s,d]=c(o),[m,g]=[c(Math.max(0,o-.01)),c(Math.min(1,o+.01))],_=Math.hypot(g[0]-m[0],g[1]-m[1]),[v,y]=[(g[0]-m[0])/_,(g[1]-m[1])/_],b=t*uv,[x,S]=[Math.cos(b),Math.sin(b)],C=p(o),w=h(o)*(.8+.2*C),T=(w+u)/2,E=(Math.abs(x)**3.4+Math.abs(S)**3.4)**(-1/3.4),D=(w-u)/2+S*E*T,O=o*l,ee=x>0?0:2.4,k=Math.abs(Math.sin(O*.078+ee+i+.5*Math.sin(O*.031+i*2)+D*.0025))**.75,A=(4.6+1.8*Math.sin(O*.043+ee+i))*(k*1.5-1)+1.1*Math.sin(O*.29+ee*2+i*1.7-D*.02),j=Math.max(0,D/r)*3.4+.25*Math.sin(O*.05+ee),M=(Math.floor(j)+dv(.55,.95,j-Math.floor(j)))/3.4,N=a<0?4.5*Math.exp(-Math.max(0,D)/6):0,te=n*(1.12-.27*M)+N+A*Math.min(1,Math.abs(x)*1.6),ne=x*E*te*C;return{x:s-y*ne,y:D,z:d+v*ne}},topo:e=>dv(r*.6,r*.7,e.y),pes(){if(a>0)return[];let e=(e,t)=>{let[n,r]=[.75,t];for(let t=0;t<16;t++){let t=(n+r)/2;this.ponto(e,t).y<0?n=t:r=t}return this.ponto(e,n)},t=Array.from({length:61},(e,t)=>.004+t/60*.992);return[[...t.map(t=>e(t,1)),...t.reverse().map(t=>e(t,.5))]]}}}function yv(e,t,n,r,i,a,o,s=0,c=4.2,l=0){let u=-r*Math.PI/180,d=(i/2+o)/42,f=o/17.5,p=[[-47,-10,24,23],[-45,6,21.5,20.5],[-42,24,18,18],[-35,44,17.5,17.5],[-20,61,17.5,18],[0,69,17,18],[20,63,16.5,17.5],[34,47,16.5,16.5],[40,26,16,16.5],[42.5,7,18,18],[44,-10,20.5,20]].map(([e,t,n,r])=>{if(!l)return[e,t,n,r];let i=1+l*(e<0?.75:.3)*dv(58,0,t)-l*.22*dv(50,66,t);return[e+Math.sign(e)*n*Math.max(0,i-1),t,n*i,r*(1+(i-1)*.8)]}).map(([e,t,n,r])=>[e*d,s+(t<0?t:t/69*(a+o)),n*f,r*f]),m=s+a+o*2,h=e=>{let t=Math.min(.99999,Math.max(0,e))*(p.length-1),n=Math.floor(t),r=t-n,i=e=>p[Math.min(p.length-1,Math.max(0,e))];return[0,1,2,3].map(e=>{let[t,a,o,s]=[i(n-1)[e],i(n)[e],i(n+1)[e],i(n+2)[e]];return .5*(2*a+(o-t)*r+(2*t-5*a+4*o-s)*r*r+(3*a-t-3*o+s)*r**3)})},[g,_]=[Math.cos(u),Math.sin(u)],v=(e,r,i)=>({x:t+e*g+i*_,y:r,z:n-e*_+i*g});return{pes:s>0?()=>[]:void 0,nome:e,fecha:!1,escala:Math.min(.9,.35+i/150),partes:[Math.round((i+a*2+60)/7.4),Math.max(9,Math.round(o/1.05))],meio:e=>v(h(e)[0],h(e)[1],0),ponto(e,t){let[n,r,i,a]=h(e),[o,s]=[h(Math.max(0,e-.004)),h(Math.min(1,e+.004))],u=Math.hypot(s[0]-o[0],s[1]-o[1]),[d,f]=[(s[0]-o[0])/u,(s[1]-o[1])/u],p=t*uv,m=fv(p,e*4,c);l&&(m*=(Math.abs(Math.cos(p))**3.2+Math.abs(Math.sin(p))**3.2)**-.3125*.93,m*=1+l*(.07*Math.sin(e*19+c)+.06*Math.sin(2*p+e*12+c*2)+.03*Math.sin(e*37+p)));let g=Math.cos(p)*i*m;return v(n-f*g,r+d*g,Math.sin(p)*a*m)},topo:e=>dv(m-o*.75,m-o*.4,e.y+1.8*Math.sin((e.x-t)*.14)+1.4*Math.sin((e.z-n)*.2+1))}}var bv=(e,t)=>({x:e.x-t.x,y:e.y-t.y,z:e.z-t.z}),xv=(e,t)=>({x:e.y*t.z-e.z*t.y,y:e.z*t.x-e.x*t.z,z:e.x*t.y-e.y*t.x}),Sv=(e,t)=>e.x*t.x+e.y*t.y+e.z*t.z,Cv=e=>Math.hypot(e.x,e.y,e.z),wv=e=>{let t=Cv(e)||1;return{x:e.x/t,y:e.y/t,z:e.z/t}};function Tv(e,t,n){let r=.004;if(e.fecha&&t>.996)return wv(bv(e.ponto(1,0),e.meio(.9)));if(e.fechaBase&&t<r)return wv(bv(e.ponto(0,0),e.meio(.1)));let i=wv(xv(bv(e.ponto(Math.min(1,t+r),n),e.ponto(Math.max(0,t-r),n)),bv(e.ponto(t,n+r),e.ponto(t,n-r))));return Sv(i,bv(e.ponto(t,n),e.meio(t)))<0?{x:-i.x,y:-i.y,z:-i.z}:i}var Ev=5,ey=2.5;function ty(e,t){let[n,r]=t.partes,i=r>=20&&!t.falesia&&!t.areia,a=i?ey:Ev,o=r*2,s=Array.from({length:(n*2+1)*o},(e,r)=>t.ponto(Math.floor(r/o)/(n*2),r%o/o)),c=(e,t)=>s[e*o+t%o];for(let i=0;i<n;i++){let o=t.meio((i+.5)/n);for(let t=0;t<r;t++){let[n,r]=[i*2+1,t*2+1],[s,l,u,d,f]=[c(n,r),c(n-1,r),c(n+1,r),c(n,r-1),c(n,r+1)];if(Math.max(l.y,u.y)<-1)continue;let[p,m]=[bv(u,l),bv(f,d)],h=wv(xv(p,m)),g=Sv(h,bv(s,o))<0?-1:1,_={x:h.x*g,y:h.y*g,z:h.z*g},v=[l,u,d,f].reduce((e,t)=>e+Sv(bv(t,s),_),0)/8,y={x:s.x+_.x*v,y:s.y+_.y*v,z:s.z+_.z*v},b=wv(bv(m,{x:_.x*Sv(m,_),y:_.y*Sv(m,_),z:_.z*Sv(m,_)})),x=xv(b,_),S={x:Cv(m)/2+.25,y:a/2,z:Math.abs(Sv(p,x))/2+.25};e.push({centro:{x:y.x-_.x*a/2,y:y.y-_.y*a/2,z:y.z-_.z*a/2},meio:S,eixos:[b,_,x],raio:Cv(S)})}}let l=(e,r,i,a,l,u)=>{for(let d of[-1,1])for(let f of[-1,1])for(let p of[-1,1]){let m={x:(r.x+i.x)/2+a.x*e.x*d+l.x*e.y*f+u.x*e.z*p,y:(r.y+i.y)/2+a.y*e.x*d+l.y*e.y*f+u.y*e.z*p,z:(r.z+i.z)/2+a.z*e.x*d+l.z*e.y*f+u.z*e.z*p},[h,g]=[1e9,0];for(let e=0;e<s.length;e++){let t=s[e],n=(t.x-m.x)**2+(t.y-m.y)**2+(t.z-m.z)**2;n<h&&([h,g]=[n,e])}let _=s[g],[v,y]=[Math.min(n*2-1,Math.max(1,Math.floor(g/o))),g%o],b=xv(bv(c(v+1,y),c(v-1,y)),bv(c(v,y+1),c(v,y+o-1))),x=Sv(b,bv(_,t.meio(v/(n*2))))<0?-1:1;if(Sv(bv(m,_),b)*x>-.5*Cv(b))return!1}return!0},u=Math.round(n/2);for(let n=0;n<u;n++){let[r,a]=[t.meio(n/u),t.meio((n+1)/u)],o=(n+.5)/u,s=1e9;for(let e of[n/u,o,Math.min(.97,(n+1)/u)])for(let n=0;n<12;n++)s=Math.min(s,Cv(bv(t.ponto(e,n/12),t.meio(e))));if(s<3||Cv(bv(a,r))<.1)continue;let c=wv(bv(a,r)),d=wv(xv(c,Math.abs(c.z)>.9?{x:1,y:0,z:0}:{x:0,y:0,z:1})),f={x:s*.66,y:Cv(bv(a,r))/2,z:s*.66},p=xv(d,c),m=i&&o>.45;for(let e=0;m&&e<9&&!l(f,r,a,d,c,p);e++)f.x*=.8,f.z*=.8;(!m||l(f,r,a,d,c,p))&&e.push({centro:{x:(r.x+a.x)/2,y:(r.y+a.y)/2,z:(r.z+a.z)/2},meio:f,eixos:[d,c,p],raio:Cv(f)})}}function ny(e){return e.pes?e.pes():e.ponto(0,0).y>0?[]:(e.fecha?[[0,1]]:[[0,.5],[1,.5]]).map(([t,n])=>Array.from({length:40},(r,i)=>{let[a,o]=[t,n];for(let t=0;t<18;t++){let t=(a+o)/2;e.ponto(t,i/40).y<0?a=t:o=t}return e.ponto(a,i/40)}))}var ry={x:0,y:55,z:470},iy={x:-.18,y:.13,z:-.975},ay=[[-215,215,88],[-315,135,66],[-360,30,56],[-338,-80,56],[-395,-175,64],[-455,-235,92]],oy=[-4,62],sy=[[330,-120,-30,62,75],[430,30,0,60,85],[428,205,30,64,70]],cy=[-222,208,-48,80,78],ly=[254,178,24,40,30],uy=!globalThis.location||globalThis.location.pathname.includes(`/teste/`),dy={x:566,z:-367,rumo:73.6,vao:40,livre:62,grosso:9},fy={arco:[126,-238],base:200,vao:48,livre:74},py=[[-290,-590,108,130],[-110,-590,122,190],[75,-615,132,210],[270,-600,118,180],[472,-590,134,230]],my=[[-215,620,105,130],[570,130,130,220],[-600,60,140,240],[660,370,125,150],[215,600,90,90]],hy=[[-230,-460,70,110],[-60,-450,64,96],[180,-500,78,125],[-170,-170,72,115],[330,-350,66,100],[210,330,48,66]],gy=[[-150,165,32,13],[-85,-130,30,10],[60,150,36,16],[150,75,32,12],[-190,345,34,15],[-55,290,26,9],[185,365,30,12],[345,95,30,14],[250,-60,30,11],[-300,-330,40,18],[-70,-385,30,12],[420,-250,34,14],[330,440,36,14],[-215,-20,30,13],[-20,230,24,8]],_y=[[208,162,56,9],[286,246,64,8],[318,172,48,7],[172,246,44,10],[236,104,40,8]],vy=[494,456,118,36,15,3],yy=[-530,452,98,60,9,0,2.6],by=[[-60,30,150],[0,-420,60],[110,300,85]],xy=[],Sy={x:-548,z:-386,altura:112},Cy={z:-388,entorta:.34,boca:-552,saida:-634,meia:28,altura:44},wy=[[-544,6,-386,50,26,.95],[-540,5,-368,42,20,.8],[-541,5,-404,42,20,.8],[-530,4,-386,56,14,.65],[-516,4,-370,56,10,.42],[-514,4,-404,56,10,.42],[-543,10,-378,36,44,.6],[-543,10,-396,36,44,.6],[-322,8,44,52,8,.55],[-304,7,18,56,7,.5],[-286,8,40,60,9,.42],[-342,6,22,46,6,.42]],Ty=[[20,50,330,13,20],[-30,36,210,13,20],[20,55,80,13,20],[140,80,10,13,20],[255,70,-10,13,20],[318,45,40,13,20]],Ey=[{nome:`Subida`,tuneis:[{raio:14,caminho:[[0,55,400],[-1.9,50,364.8],[-3.9,45.2,329.7],[-5.8,40.6,294.5],[-7.2,36.5,259.2],[-7.9,33,223.8],[-9.2,30.3,188.4],[-15.1,28.3,153.5],[-30.5,27.3,121.6],[-56.1,27.1,97.3],[-88,27.7,81.7],[-121.9,28.7,71.2],[-156.3,29.8,62.3],[-191,30.9,54.5],[-225.9,31.7,47.7],[-260.4,32.3,39.3],[-292.7,32.9,24.8],[-319,33.6,1.2],[-335.5,34.3,-30.1],[-342,35,-65]]},{raio:15,caminho:[[60,40,-95],[24.8,44.3,-101.7],[-10.5,48.5,-108.4],[-44.4,53.8,-119.4],[-74.8,60.6,-137.5],[-98.9,68.7,-163],[-115.1,77.6,-193.9],[-122.8,87,-227.8],[-122,96.5,-262.6],[-113,105.6,-296.3],[-97,114,-327.5],[-75.5,121.5,-355.5],[-50.2,128.5,-380.3],[-21.9,135.4,-401.5],[9.1,142.5,-418.5],[42.5,149.7,-430.2],[77.4,156.8,-436],[112.8,163.6,-436.1],[148,170.2,-431.1],[182.1,176.6,-421.2],[214.3,183,-406.3],[243.9,189.2,-386.6],[270,195,-362.4],[292,200.4,-334.3],[309.3,205.4,-303],[321.1,209.9,-269.2],[327.2,213.9,-233.9],[328.5,217.6,-198],[326,220.9,-162.2],[320.5,224.3,-126.6],[312.1,227.6,-91.6],[299.9,230.9,-57.9],[281.9,234.3,-26.8],[256.6,237.7,-1.4],[224.1,241.1,13.3],[188.5,244.2,12.9],[157.3,246.6,-4.4],[137,248.1,-33.9],[128.8,248.8,-68.9],[128,249,-105]]},{raio:14,caminho:[[-410,60,-370],[-374.5,59.2,-378],[-338.6,58.5,-383.9],[-302.3,58.2,-384.5],[-266.3,58.4,-379],[-231.4,58.9,-368.8],[-197,59.6,-356.9],[-162.2,60.3,-346.4],[-126.4,61.1,-340.3],[-90.1,62.2,-341.1],[-55.4,63.6,-351.6],[-26.4,65.5,-373.1],[-7.6,67.6,-403.9],[-2.2,69.3,-439.6],[-10,70,-475]]},{raio:14,caminho:[[400,40,350],[367.5,38.8,364.5],[335.1,37.8,379.1],[302.6,38.1,393.7],[270,40.7,407.8],[237.7,44.6,422.4],[206.5,47.8,439.2],[176.5,49.8,458.3],[147.2,51.2,478.4],[118.1,52.5,498.8],[89.1,53.7,519.5],[60,55,540]]}],soltos:[[-295,33,23,55,12,16],[430,42,30,0,13,18],[-20,70,-520,0,12,16],[126,248,-238,0,12,16]]},{nome:`Rasante`,tuneis:[{raio:11,caminho:[[25,48,414],[49.7,46.3,388.7],[74.1,45.1,363.2],[98.5,43.7,337.6],[125.3,37,315.9],[155.5,24,302.9],[187,15.7,289.6],[213.5,16.9,266.6],[231.7,19.3,236.5],[245,17.7,203.8],[258.1,16.1,171],[273,18,139]]},{raio:14,caminho:[[454,43,373],[448.9,42.6,337.3],[443.8,42.1,301.6],[438.8,41.7,265.9],[434,41.3,230.2],[430.1,41.1,194.3],[427.6,40.9,158.3],[427,40.9,122.3],[427.4,40.9,86.2],[426.8,41.1,50.2],[419.7,42.2,15],[401.1,44.9,-15.6],[376.1,47.7,-41.4],[353.8,48.7,-69.6],[337.5,47,-101.7],[323.7,44.8,-134.9],[311,49,-168]]},{raio:13,caminho:[[446,45,-497],[409.8,41.3,-502.1],[373.4,38.5,-501.2],[339.5,37.5,-487.8],[309.5,37.2,-466.6],[278.2,35.5,-447.7],[242.9,32.5,-438.6],[206.3,30.3,-438.7],[169.9,30.4,-443.6],[134.1,32.3,-451.2],[99.3,34.5,-462.5],[66.2,36.1,-478.3],[34,37.2,-495.9],[.1,37.9,-509.7],[-36.3,37.7,-513.2],[-71.8,36.8,-504.5],[-104.4,35.9,-487.8],[-136.2,36,-469.3],[-169,37,-453]]},{raio:13,caminho:[[-134,51,326],[-155.2,44.2,298.4],[-175.4,37.9,269.8],[-195,33.4,240.6],[-216.2,31.1,212.2],[-240.1,30.2,186],[-265.9,29.7,161.6],[-291.6,29.1,137.2],[-315.6,28.6,111],[-335.8,28.3,81.9],[-349.2,27.9,49.1],[-353.9,27.3,14.1],[-351.5,26.8,-21.3],[-347.2,27.3,-56.6],[-346.8,29,-92],[-354.6,31.2,-126.4],[-371.3,32.3,-157.6],[-393.3,32.1,-185.5],[-414.4,31.7,-214],[-430.2,32,-245.7],[-442.7,32.5,-278.9],[-460.1,31.8,-309.7],[-486.6,29.9,-333],[-518.8,27.7,-347.5],[-552,26,-360]]}],soltos:[[286,18,111,-26,12,16],[300,52,-196,19,12,16],[-178,37,-449,115,12,16],[-580,26,-373,68,12,16]]},{nome:`Grande volta`,tuneis:[{raio:14,caminho:[[8,57,431],[43.5,55.9,435.8],[78.9,54.8,440.6],[114.6,54.1,443.7],[150.4,54,444],[186.1,54.7,441.5],[221.5,56.1,436.5],[256.5,58,429.2],[290.8,60.2,419.5],[324.1,62.6,406.6],[355.6,65.3,389.9],[384.9,68.1,369.5],[412.2,71.1,346.5],[438.5,74.2,322.4],[463.8,77.7,297.3],[485.3,82,269.1],[497.7,86.9,236.1],[497.7,91.7,200.8],[489.1,95.2,166.3],[480.4,97,131.6],[478.5,97.2,95.9],[483.8,96.4,60.6],[492.5,95.4,25.9],[501,95.1,-8.9],[508,96,-44]]},{raio:14,caminho:[[495,96,-115],[492.2,97.1,-149.8],[489.6,98.2,-184.7],[486.4,99.2,-219.4],[481.8,100.3,-254.1],[475,101.4,-288.3],[465.4,102.3,-321.9],[453.5,103.1,-354.8],[440.7,104.3,-387.2],[427.4,106.4,-419.5],[409.6,109.1,-449.3],[383.1,110.9,-471.7],[351.1,111.1,-485.8],[317.8,110.7,-496.2],[284.2,110.1,-505.9],[250.6,109.5,-515.3],[217,109,-525]]},{raio:14,caminho:[[120,108,-521],[84.3,110.8,-519.4],[48.7,113.6,-517.8],[13,116.1,-516.3],[-22.7,118.1,-515],[-58.5,119.5,-513.9],[-94.3,120.6,-513],[-130.1,121.5,-512.1],[-165.8,122.5,-510.4],[-201.3,123.6,-506.2],[-235.9,124.4,-497.2],[-268.5,125,-482.4],[-298.2,125.3,-462.5],[-325.5,126,-439.3],[-351.7,127.3,-415],[-378.9,128.7,-391.7],[-407.6,129,-370.3],[-435.6,127.9,-348],[-458,126.6,-320.3],[-469.3,126.3,-286.6],[-470.7,126.6,-250.9],[-471.9,126.1,-215.1],[-478.8,123.9,-180.1],[-487.1,121.1,-145.4],[-492,119,-110]]},{raio:14,caminho:[[-500,112,-20],[-501.9,107.1,15.2],[-503.5,102.2,50.4],[-503.3,97.2,85.6],[-501.1,92.1,120.7],[-498,86.9,155.8],[-494.1,81.7,190.8],[-487.7,76.4,225.3],[-476,71.1,258.5],[-457.7,65.9,288.4],[-433.6,61,314.1],[-406.2,56.5,336.3],[-376.7,52.6,355.8],[-345.7,49.4,373],[-313.2,46.9,387],[-279.3,45.2,397.6],[-244.7,44.1,405.9],[-209.9,43.6,413.5],[-175.3,44.2,421.8],[-141.1,46.8,430.9],[-107,51.6,440],[-73,57,449]]}],soltos:[[513,96,-74,-11,12,16],[214,109,-526,74,12,16],[-496,118,-80,174,12,16],[-44,58,456,-104,12,16]]}],e2=Math.PI/180;function t2(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}}function n2(e,t,n,r,i,a,o=0,s=0,c=0){let[l,u,d]=[Math.cos(o),Math.sin(o),Math.cos(s)],[f,p,m]=[Math.sin(s),Math.cos(c),Math.sin(c)];return{centro:{x:e,y:t,z:n},meio:{x:r/2,y:i/2,z:a/2},eixos:[{x:l*p+u*f*m,y:d*m,z:-u*p+l*f*m},{x:-l*m+u*f*p,y:d*p,z:u*m+l*f*p},{x:u*d,y:-f,z:l*d}],raio:Math.hypot(r,i,a)/2}}function r2(e,t,n,r,i,a,o){let s=t2(a),c=o??s()*Math.PI,l=o===void 0?1:.25,u=i<25?2:i<110?3:4,d=-8;for(let a=0;a<u;a++){let o=r*(1-a/u*.5)*(.9+s()*.1),f=i*((a+1)/u)**.9,p=(r-o)*.35,m=.05*l*!!a;e.push(n2(t+(s()-.5)*p,(d+f)/2,n+(s()-.5)*p,o,f-d+2,o*(.8+s()*.2),c+(s()-.5)*.7*l,(s()-.5)*2*m,(s()-.5)*2*m)),d=f-1}}function i2(e,t){let n=Math.min(1,Math.max(0,t/e.altura));return e.raio*(1-.2*n)*Math.sqrt(1-n**2.6)}function a2(e,t){let n=[],r=t=>e[Math.min(e.length-1,Math.max(0,t))];for(let i=0;i<e.length-1;i++)for(let a=0;a<t;a++){let o=a/t;n.push(e[0].map((e,t)=>{let[n,a,s,c]=[r(i-1)[t],r(i)[t],r(i+1)[t],r(i+2)[t]];return .5*(2*a+(s-n)*o+(2*n-5*a+4*s-c)*o*o+(3*a-n-3*s+c)*o**3)}))}return n.push(e[e.length-1]),n}var o2=()=>a2(ay,8);function s2(e,t,n,r,i,a){let o=t2(700+a),[s,c]=[o()*6.28,o()*6.28],l=o()<.5?1:-1,u=r/2,d=l>0?0:Math.PI,f=pv({nome:e,x:t-l*u*.14,z:n-u*.08,largura:u*.92,fundo:u*.84,altura:i*.95,giro:(o()-.5)*.6,semente:a,afina:.3,ombros:[[d,.52+o()*.1,.36],[d+Math.PI,.76+o()*.06,.24],[1.57,.6+o()*.1,.34],[-1.57,.7+o()*.1,.26]],fendas:[[s,.15,.26],[s+2.1,.12,.22],[1.57+(o()-.5),.13,.26],[c,.1,.2]],pende:[-l*(3+o()*6),(o()-.6)*12],corte:[d+(o()-.5)*1.2+.7,.55+o()*.35]}),p=(r,o,s,l,d,f,p)=>pv({nome:e+` `+r,x:t+o*u,z:n+s*u,largura:u*l,fundo:u*l*.9,altura:i*d,giro:f,semente:a+p,afina:.3,ombros:[[f+1,.6,.32],[f+3.6,.74,.24]],fendas:[[c+p,.18,.24],[c+p+2.6,.14,.2]],corte:[f+.5,.6]});return[f,p(`ombro`,l*.55,.12+o()*.2,.6,.46+o()*.12,o()*2,40),p(`apoio`,-l*.2,.62,.5,.26+o()*.12,2+o()*2,60)]}var c2=(e,t,n,r,i,a)=>gv({nome:e,centro:[t,i*.2,n],meio:[r,i*.85,r*.78],giro:a*2.1,tombo:[.16*Math.sin(a*3),.2*Math.cos(a*2)],quina:3.2,semente:a*1.9,verde:i>12});function l2(){let e=[],t=[],n=[],r=1,i=[],a=[];xy.length=0;let o=o2(),s=e=>o.map(([t,n,r],i)=>{let[a,s]=[o[Math.max(0,i-1)],o[Math.min(o.length-1,i+1)]],c=Math.hypot(s[0]-a[0],s[1]-a[1]),l=r/2+27;return{p:[t-(s[1]-a[1])/c*l*e,n+(s[0]-a[0])/c*l*e],z:n,i}}),[c,l]=[s(-1),s(1)],u=e=>e.filter((t,n)=>n%4==0||n===e.length-1).map(e=>e.p),d=e=>e.p[1];i.push(vv(`cânion oeste 1`,u(c.slice(2,21)),22,96,3),vv(`cânion oeste 2`,u(c.slice(20)),22,108,5),vv(`cânion leste 1`,u(l.filter(e=>d(e)>oy[1]+0&&e.i>1)),21,84,1),vv(`cânion leste 2`,u(l.filter(e=>d(e)<+oy[0])),21,92,7)),a.push(yv(`arco da boca`,...cy,20,0,1.3)),i.push(vv(`anfiteatro sul`,[[-486,-218],[-552,-258],[-586,-318],[-590,-354]],28,128,2),vv(`anfiteatro norte`,[[-588,-415],[-562,-464],[-490,-494],[-420,-484],[-378,-430]],28,138,4),vv(`teto da caverna`,[[-582,-318],[-592,-362],[-592,-408],[-566,-454]],27,126,6,Cy.altura-2,[.5,15,15]),vv(`caverna sul`,[[-566,-326],[-602,-324],[-634,-309]],23,104,8),vv(`caverna norte`,[[-560,-444],[-600,-432],[-634,-414]],24,114,9),vv(`teto do fundo`,[[-606,-300],[-616,-366],[-603,-440]],22,108,10,Cy.altura)),[[-616,51,-336,17,16],[-615,52,-392,17,15],[-594,49,-404,16,12],[-590,50,-352,15,12]].forEach(([e,t,n,r,a],o)=>i.push({...gv({nome:`canto da caverna `+(o+1),centro:[e,t,n],meio:[r,a,r*.9],giro:o*1.4,tombo:[.2-o%3*.2,.15],quina:2.6,semente:o*2.7}),falesia:!0})),[...[[6,-1,9,11],[13,1,8,9],[23,-1,10,13],[27,1,8,9],[33,-1,9,12],[37,1,11,14]].map(([e,t,n,r])=>{let[i,a,s]=[o[e-1],o[e+1],o[e]],c=Math.hypot(a[0]-i[0],a[1]-i[1]),l=(s[2]/2+4)*t;return[s[0]-(a[1]-i[1])/c*l,s[1]+(a[0]-i[0])/c*l,n,r]}),[-306,47,10,9],[-298,10,12,12],[-283,27,7,6]].forEach(([e,t,n,r],a)=>i.push({...gv({nome:`bloco caído `+(a+1),centro:[e,r*.2,t],meio:[n,r*.8,n*.78],giro:a*2.3,tombo:[.14,-.2+a%3*.15],quina:3.4,semente:a*1.7}),falesia:!0})),a.push(pv({nome:`pedra-mãe corpo`,x:112,z:-240,largura:138,fundo:82,altura:204,giro:.04,semente:2.6,afina:.2,pende:[2,0],ombros:[[0,.62,.2],[3.1,.7,.16]],fendas:[[1.25,.1,.22],[1.75,.08,.16],[2.3,.1,.18],[.75,.1,.2],[4.3,.12,.2],[5.1,.1,.18]]}),pv({nome:`pedra-mãe pico alto`,x:30,z:-256,largura:82,fundo:74,altura:292,corte:[2.6,.55],giro:.1,semente:1.4,afina:.22,pende:[4,4],ombros:[[3,.78,.28],[1.5,.66,.3],[-1.5,.8,.26]],fendas:[[1.2,.14,.2],[2.3,.12,.18],[4.4,.16,.2]]}),pv({nome:`pedra-mãe pico baixo`,x:208,z:-226,largura:74,fundo:68,altura:256,corte:[.7,.6],giro:-.15,semente:4.1,afina:.24,pende:[2,-4],ombros:[[Math.PI,.9,.2],[.2,.74,.3],[1.6,.8,.24],[-1.5,.62,.3]],fendas:[[1.9,.15,.22],[.9,.12,.18],[5,.16,.2]]}),pv({nome:`pedra-mãe ombro`,x:-22,z:-206,largura:60,fundo:56,altura:142,corte:[2.8,.6],giro:.5,semente:6.3,afina:.26,pende:[-6,0],ombros:[[2.6,.66,.34]],fendas:[[1.5,.2,.22],[3.9,.16,.18]]}),yv(`arco entre os picos`,fy.arco[0],fy.arco[1],0,fy.vao,fy.livre,12,fy.base,2.2)),py.forEach(([e,t,n,r],i)=>{a.push(...s2(`poente `+(i+1),e,t,n,r,11+i));for(let[r,[o,s,c,l]]of[[1.1+i*.5,.62,15,13],[1.75+i*.5,.7,10,8],[2.9-i*.3,.6,12,11]].entries())a.push(c2(`poente ${i+1} caída ${r+1}`,e+Math.cos(o)*n*s,t+Math.sin(o)*n*s,c,l,i*2.3+r))}),a.push(pv({nome:`poente 5 calço`,x:512,z:-590,largura:27,fundo:30,altura:96,giro:.8,semente:3.4,afina:.3,corte:[.4,.6],ombros:[[0,.6,.3]],fendas:[[1.4,.16,.2]]})),a.push(pv({nome:`poente 3 calço`,x:58,z:-583,largura:30,fundo:25,altura:104,giro:.3,semente:5.2,afina:.3,corte:[1.9,.6],ombros:[[1.2,.62,.3]],fendas:[[2.4,.16,.2]]})),my.forEach(([e,t,n,r],i)=>a.push(...s2(`borda `+(i+1),e,t,n,r,23+i))),hy.forEach(([e,t,n,r],i)=>a.push(..._v(`empilhada `+`abcdef`[i],e,t,n/2,r,i*1.3))),sy.forEach((e,t)=>{a.push(yv(`arco `+(t+1),...e,16,0,1+t*2,1));let n=-e[2]*e2;for(let[r,[i,o,s,c]]of[[-1,24,13,12],[-1.12,-20,9,8],[1,-23,11,10]].entries()){let l=i*(e[3]/2+38);a.push(c2(`pé do arco ${t+1} ${r+1}`,e[0]+l*Math.cos(n)+o*Math.sin(n),e[1]-l*Math.sin(n)+o*Math.cos(n),s,c,t*3+r))}}),a.push(yv(`arco das lajes`,...ly,8,0,3)),gy.forEach(([e,t,n,r],i)=>a.push(gv({nome:`baixa `+(i+1),centro:[e,r*.25,t],meio:[n/2,r*.78,n*.42],giro:i*1.9,tombo:[.06,-.08],quina:2.6,semente:i*2.1,verde:r>11}))),_y.forEach(([e,t,n,r],i)=>a.push(mv(`laje `+(i+1),e,t,n/2,n*.4,r,i*1.7,i))),a.push(mv(`mirante`,590,-130,65,58,62,2.4,.4),mv(`mirante degrau 1`,548,-84,42,34,37,.9,.7),mv(`mirante degrau 2`,520,-132,27,31,19,4.4,.2),c2(`mirante caída 1`,506,-84,12,11,1),c2(`mirante caída 2`,575,-52,10,8,4.2),c2(`mirante caída 3`,556,-190,14,13,6.1)),a.push(mv(`carnaúbas oeste`,-90,400,36,32,38,.7,.3),mv(`carnaúbas leste`,90,398,38,33,36,3.2,1.1));let f=hv(`dunas`,...vy);a.push(f);let p=hv(`enseada`,...yy);a.push(p),a.push(pv({nome:`fenda norte`,x:548,z:-450,largura:62,fundo:58,altura:150,giro:.8,semente:7,corte:[2.4,.6],ombros:[[2.4,.6,.35]],fendas:[[1,.2,.2],[3,.15,.2]]}),pv({nome:`fenda sul`,x:634,z:-308,largura:66,fundo:56,altura:172,giro:.6,semente:9,corte:[.4,.6],ombros:[[.3,.62,.35]],fendas:[[1.8,.2,.2],[4,.15,.2]]}),pv({nome:`fenda fundo`,x:652,z:-426,largura:74,fundo:70,altura:190,giro:0,semente:8,corte:[-1,.6],ombros:[[1.6,.55,.35]],fendas:[[2.6,.17,.4],[5,.15,.2]]})),uy&&a.push(yv(`arco do portal`,dy.x,dy.z,dy.rumo,dy.vao,dy.livre,dy.grosso,0,5.3,.6));let m=t2(77),h=(e,t,n,r,i,a)=>{for(let o=0;o<a;o++){let a=m()*6.28,o=Math.sqrt(m())*.72;xy.push({x:e+Math.cos(a)*n*o,z:t+Math.sin(a)*r*o,y:i,altura:19+m()*9})}};h(-86,392,26,22,36,7),h(86,390,27,23,34,7),h(546,-84,24,18,35,4);for(let[e,t,n]of[[.52,.31,6],[.5,.2,4],[.34,.63,3]])for(let r=0;r<n;r++){let n=f.ponto(e+(m()-.5)*.14,t+(m()-.5)*.09);n.y>.8&&xy.push({x:n.x,z:n.z,y:n.y-.8,altura:17+m()*10})}for(let e=0;e<11;e++){let e=p.ponto(.2+(m()-.5)*.12,.5+(m()-.5)*.36);e.y>1&&xy.push({x:e.x,z:e.z,y:e.y-.8,altura:17+m()*10})}for(let[e,t]of[[0,.22],[0,.26],[0,.6],[1,.4],[1,.44],[2,.5],[3,.3],[3,.7],[4,.45],[5,.3],[5,.34],[5,.72]]){let n=i[e].ponto(t,.25+(m()-.5)*.02);xy.push({x:n.x,z:n.z,y:n.y-1,altura:15+m()*6})}let g=[];for(let t of[...i,...a]){let n=e.length;if(ty(e,t),!t.areia)for(let t=n;t<e.length;t++)g.push(e[t])}let _=[f,p],v=(e,t)=>_.reduce((n,r)=>Math.max(n,r.altura(e,t)),0),y=Math.atan2(iy.x,iy.z);for(let[e,i,a,o]of[[38,1090,230,190],[30,1370,340,340]])for(let s=0;s<e;s++){let c=t2(9e3+r++),l=(s+c()*.4)/e*Math.PI*2,u=Math.min(1,Math.abs(Math.atan2(Math.sin(l-y),Math.cos(l-y)))/.7),d=o*(.7+c()*.7)*(.16+.84*u*u);r2(t,Math.sin(l)*i,Math.cos(l)*i,a,d,r,l),n.push({x:Math.sin(l)*i,z:Math.cos(l)*i,raio:a*(.5+c()*.12),altura:d,semente:r})}return{pedras:e,semAreia:g,chao:v,montanhas:t,paredoes:i,rochas:a,montes:n}}function u2(e=0){let t=d2(Ty.map(([e,t,n,r,i])=>({centro:{x:e,y:t,z:n},raio:r,raioMaximo:i})));for(let[n,r,i,a,o,s]of Ey[e].soltos){let e=a*e2;t.push({centro:{x:n,y:r,z:i},normal:{x:-Math.sin(e),y:0,z:-Math.cos(e)},raio:o,raioMaximo:s,rota:-1})}return t}function d2(e){return e.map((t,n)=>{let{x:r,y:i,z:a}=t.centro,o=e[Math.max(0,n-1)].centro,s=e[Math.min(e.length-1,n+1)].centro,c=f2(r-o.x,i-o.y,a-o.z),l=f2(s.x-r,s.y-i,s.z-a),u=f2(c.x+l.x,c.y+l.y,c.z+l.z);return{...t,normal:u,rota:n}})}function f2(e,t,n){let r=Math.hypot(e,t,n)||1;return{x:e/r,y:t/r,z:n/r}}function p2(e=0){return Ey[e].tuneis.map(({raio:e,caminho:t})=>{let n=[],r=e=>t[Math.min(t.length-1,Math.max(0,e))];for(let e=0;e<t.length-1;e++){let[t,i,a,o]=[r(e-1),r(e),r(e+1),r(e+2)];for(let e=0;e<12;e++){let r=e/12,s=e=>.5*(2*i[e]+(a[e]-t[e])*r+(2*t[e]-5*i[e]+4*a[e]-o[e])*r*r+(3*i[e]-t[e]-3*a[e]+o[e])*r**3);n.push({x:s(0),y:s(1),z:s(2)})}}let[i,a,o]=r(t.length-1);return n.push({x:i,y:a,z:o}),{pontos:n,raio:e}})}var m2={sol:`#FFE7B0`,horizonte:`#F4B183`,nevoa:`#E8C3A8`,ceuAlto:`#6E9FB3`,granito:`#CFA893`,sombra:`#6A5A74`,falesiaVermelha:`#A9472F`,falesiaLaranja:`#D47F4C`,falesiaCreme:`#F0D8B2`,falesiaVinho:`#87352A`,aguaRasa:`#4C9F97`,aguaFunda:`#1D5560`,caatinga:`#7E8B4A`,carnauba:`#36523F`,dourado:`#FFC83D`,verdeAgua:`#5CEBCB`,creme:`#FFF6E3`,escuro:`#2A2333`,couro:`#6B3520`,costura:`#FFF1D0`},h2=[`A`],g2=(e,t,n)=>`vec3(${e.toFixed(4)}, ${t.toFixed(4)}, ${n.toFixed(4)})`;function _2(e){let t=new q(m2[e]);return g2(t.r,t.g,t.b)}function v2(e){let t=parseInt(m2[e].slice(1),16);return g2((t>>16)/255,(t>>8&255)/255,(t&255)/255)}var y2=iy,b2=Math.hypot(y2.x,y2.y,y2.z),x2={value:0},S2={ceuAlto:[`#6B6C9E`,`#1C2A54`,`#7D9CC2`],nevoa:[`#DE9689`,`#46588A`,`#EDBCC0`],horizonte:[`#EE7846`,`#6C84B4`,`#F8BE9E`],sol:[`#FFBE74`,`#C0D2F0`,`#FFE6C6`]},C2=[[1.02,.78,.72],[.4,.5,.84],[1,.87,.88]],w2={ceuAlto:`#151C48`,nevoa:`#4B4274`,horizonte:`#74527D`,sol:`#82587F`},T2=[.32,.37,.66],E2=e=>[(e>>16)/255,(e>>8&255)/255,(e&255)/255],e4=e=>`mat3(${e.flat().map(e=>e.toFixed(4)).join(`, `)})`,t4=e=>{let t=E2(parseInt(m2[e].slice(1),16));return e4(S2[e].map(e=>E2(parseInt(e.slice(1),16)).map((e,n)=>e-t[n])))},n4=e=>`vec3(${e.map(e=>e.toFixed(4)).join(`, `)})`,r4=e=>{let t=E2(parseInt(m2[e].slice(1),16));return`${n4(E2(parseInt(w2[e].slice(1),16)).map((e,n)=>e-t[n]))} * pintado()`},i4=e=>Math.max(0,1-Math.abs(e-5)),a4=e=>[1,2,3].map(t=>Math.max(0,1-Math.abs(e-t))),o4=e=>[0,1,2].map(t=>1+a4(e).reduce((e,n,r)=>e+n*(C2[r][t]-1),0)+i4(e)*(T2[t]-1)),s4=`

vec3 horas() { return max(vec3(0.0), 1.0 - abs(vec3(HORA) - vec3(1.0, 2.0, 3.0))); }
float pintado() { return max(0.0, 1.0 - abs(HORA - 5.0)); }
vec3 luzDaHora() { return vec3(1.0) + ${e4(C2.map(e=>e.map(e=>e-1)))} * horas() + ${n4(T2.map(e=>e-1))} * pintado(); }
vec3 corCeu(vec3 d) {
  vec3 h = horas();
  const vec3 sol = vec3(${(y2.x/b2).toFixed(4)}, ${(y2.y/b2).toFixed(4)}, ${(y2.z/b2).toFixed(4)});
  float perto = dot(d, sol) * 0.5 + 0.5;
  float alto = clamp(d.y, 0.0, 1.0);
  vec3 alta = ${v2(`ceuAlto`)} + ${t4(`ceuAlto`)} * h + ${r4(`ceuAlto`)};
  vec3 rente = ${v2(`nevoa`)} + ${t4(`nevoa`)} * h + ${r4(`nevoa`)};
  vec3 horizonte = mix(mix(rente, alta, 0.45), rente, smoothstep(0.1, 0.6, perto));
  horizonte = mix(horizonte, ${v2(`horizonte`)} + ${t4(`horizonte`)} * h + ${r4(`horizonte`)}, smoothstep(0.55, 0.98, perto) * 0.85);
  vec3 topo = alta * mix(0.72, 0.95, perto);
  // Na noite do céu pintado, o rosa fica só rente ao horizonte
  float azul = pintado() * smoothstep(0.0, 0.24, alto);
  vec3 cor = mix(horizonte, topo, max(azul, smoothstep(0.0, 0.62, pow(alto, 0.8))));
  cor = mix(cor, ${v2(`sol`)} + ${t4(`sol`)} * h + ${r4(`sol`)}, 0.85 * pow(perto, 22.0) * (1.0 - azul));
  return cor;
}`,c4={A:{perto:90,longe:1500,baixa:.7,faixas:0},B:{perto:260,longe:2100,baixa:.3,faixas:7}};function l4(e,t){let n=c4[t];e.near=n.perto,e.far=n.longe,e.color.setRGB(n.baixa,n.faixas/10,0,A)}function u4(e,t){x2.value=t,e.color.g=-t/12.92}function d4(){Y.fog_pars_vertex=`
#ifdef USE_FOG
  varying vec3 vParaPonto;
#endif`,Y.fog_vertex=`
#ifdef USE_FOG
  vParaPonto = mvPosition.xyz * mat3(viewMatrix);
#endif`,Y.fog_pars_fragment=`
#ifdef USE_FOG
  uniform vec3 fogColor;
  uniform float fogNear;
  uniform float fogFar;
  varying vec3 vParaPonto;
  #define HORA max(0.0, -fogColor.g)
  ${s4}
#endif`,Y.fog_fragment=`
#ifdef USE_FOG
  float longe = length(vParaPonto);
  float distancia = clamp((longe - fogNear) / (fogFar - fogNear), 0.0, 1.0);
  float faixas = floor(max(0.0, fogColor.g) * 10.0 + 0.5);
  // Em faixas, cada distância ganha um tom, como recortes de papel; a passagem entre elas é macia.
  if (faixas > 0.5) {
    float f = distancia * faixas;
    distancia = mix(distancia, (floor(f) + smoothstep(0.3, 0.7, fract(f))) / faixas, 0.6);
  }
  float nevoa = 1.0 - pow(1.0 - distancia, 1.7);
  // Uma parte fica deitada sobre a água e some com a altura.
  float altura = cameraPosition.y + vParaPonto.y;
  // Em bancos que andam devagar: aqui mais altos e fechados, ali quase abertos. fogColor.b é o tempo, de 0 a uma volta.
  vec2 chao = cameraPosition.xz + vParaPonto.xz;
  float banco = 0.5 + 0.27 * sin(chao.x * 0.011 + chao.y * 0.006 + fogColor.b * 2.0) + 0.23 * sin(chao.y * 0.017 - chao.x * 0.008 - fogColor.b * 3.0);
  float baixa = fogColor.r * mix(0.6, 1.45, banco) * smoothstep(70.0, 620.0, longe) * exp(-max(altura, 0.0) / mix(13.0, 34.0, banco));
  nevoa = max(nevoa, min(baixa, 0.9));
  if (faixas < 0.5) nevoa *= 1.0 - 0.45 * smoothstep(0.70, 0.98, dot(normalize(vParaPonto), vec3(${(y2.x/b2).toFixed(4)}, ${(y2.y/b2).toFixed(4)}, ${(y2.z/b2).toFixed(4)})) * 0.5 + 0.5) * (1.0 - distancia);
  #ifdef SILHUETA
    // Voando baixo, as carnaúbas se recortam no horizonte e a ilha se desmancha na água. Do alto não há recorte: a névoa as cobre como ao resto
    nevoa *= 1.0 - 0.42 * smoothstep(2.0, 26.0, altura) * (1.0 - smoothstep(20.0, 90.0, cameraPosition.y));
  #endif
  vec3 rumoNevoa = normalize(vec3(vParaPonto.x, max(vParaPonto.y, 0.0), vParaPonto.z));
  float doSol = max(0.0, dot(rumoNevoa, vec3(${(y2.x/b2).toFixed(4)}, ${(y2.y/b2).toFixed(4)}, ${(y2.z/b2).toFixed(4)})));
  // Contra o sol, a névoa baixa acende dourada
  vec3 corNevoa = mix(corCeu(rumoNevoa), vec3(1.0, 0.86, 0.60) * luzDaHora(), 0.5 * doSol * doSol * doSol * smoothstep(0.05, 0.6, baixa));
  gl_FragColor.rgb = mix(gl_FragColor.rgb, corNevoa, nevoa);
#endif`}function f4(){let e=new ld({side:1,depthWrite:!1,uniforms:{hora:x2},vertexShader:`varying vec3 d;
void main() { d = position; vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0); gl_Position = p.xyww; }`,fragmentShader:`varying vec3 d;
uniform float hora;
#define HORA hora
${s4}
void main() {
  vec3 r = normalize(d);
  vec3 cor = corCeu(r);
  // O sol desce até a água, a lua sobe no lugar dele, e de manhã trocam de novo
  vec3 sol = vec3(${(y2.x/b2).toFixed(4)}, ${(y2.y/b2).toFixed(4)}, ${(y2.z/b2).toFixed(4)});
  float foi = smoothstep(0.5, 1.45, hora) - smoothstep(2.55, 3.5, hora) + smoothstep(4.05, 4.6, hora) - smoothstep(5.4, 5.95, hora);
  float lua = smoothstep(1.4, 2.0, hora) - smoothstep(2.0, 2.6, hora);
  float disco = smoothstep(0.9985, 0.9991, dot(r, normalize(sol - vec3(0.0, foi * (sol.y + 0.12), 0.0))));
  disco *= 1.0 - smoothstep(0.55, 0.9, pintado());
  float deLua = smoothstep(0.9987, 0.9991, dot(r, normalize(sol - vec3(0.0, (1.0 - lua) * (sol.y + 0.12), 0.0)))) * step(0.001, lua);
  cor = mix(cor, mix(vec3(1.0, 0.96, 0.84), vec3(1.0, 0.72, 0.42), horas().x), disco);
  gl_FragColor = vec4(mix(cor, vec3(0.93, 0.95, 1.0), deLua), 1.0);
}`}),t=new yo(new ed(10,32,20),e);return t.frustumCulled=!1,t.renderOrder=-1,t}var p4={value:0},m4={value:2},h4=()=>p4.value?.65:1,g4=Math.hypot(iy.x,iy.z),_4=18*Math.PI/180,v4=new B(iy.x/g4*Math.cos(_4),Math.sin(_4),iy.z/g4*Math.cos(_4)),y4=class{uniformes={fotoPedras:{value:null},matrizPedras:{value:new W}};fotografar(e,t,n){let r=new Sf;r.up.set(0,1,0),r.position.copy(v4),r.lookAt(0,0,0),r.position.set(0,0,0),r.updateMatrixWorld();let i=new mr,o=new fi,s=new En,c=new eo({side:1,colorWrite:!1}),u=new eo({side:2,colorWrite:!1});for(let e of t){let t;if(e instanceof vs){let n=new vs(e.geometry,u,e.count);n.instanceMatrix=e.instanceMatrix,n.frustumCulled=!1,t=n}else t=new yo(e.geometry,c),e.geometry.computeBoundingSphere(),i.union(o.copy(e.geometry.boundingSphere).applyMatrix4(r.matrixWorldInverse).getBoundingBox(new mr));s.add(t)}Object.assign(r,{left:i.min.x,right:i.max.x,bottom:i.min.y,top:i.max.y,near:-i.max.z,far:-i.min.z+400}),r.updateProjectionMatrix();let d=Math.min(n?2048:4096,e.capabilities.maxTextureSize),f=new sc(d,d/2,l);f.compareFunction=515,f.minFilter=f.magFilter=a;let p=new mt(d,d/2,{depthTexture:f});e.setRenderTarget(p),e.clear(),e.render(s,r),e.setRenderTarget(null),this.uniformes.fotoPedras.value=f,this.uniformes.matrizPedras.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(r.projectionMatrix).multiply(r.matrixWorldInverse)}},b4=v4,x4=(e,t)=>`
uniform highp sampler2DShadow fotoPedras;
uniform mat4 matrizPedras;
uniform float leve;
const vec3 DE_ONDE = vec3(${b4.x.toFixed(4)}, ${b4.y.toFixed(4)}, ${b4.z.toFixed(4)});
float solDaPedra() {
  // As pedras distantes são mais simples que as da foto: a folga cresce com a distância, para não manchar
  float folga = ${t?`0.0`:`${e?`1.2`:`2.4`} + 5.0 * smoothstep(200.0, 700.0, distance(vMundo, cameraPosition))`};
  vec3 q = (matrizPedras * vec4(vMundo + (DE_ONDE + normalize(vFora) * 0.5) * folga, 1.0)).xyz;
  if (q.x < 0.0 || q.y < 0.0 || q.x > 1.0 || q.y > 1.0) return 1.0;
  q.z = clamp(q.z, 0.0, 0.9999);
  if (leve > 0.5) return texture(fotoPedras, q); // a placa já amacia a beira
  ${e?`vec2 p = 0.6 / vec2(textureSize(fotoPedras, 0));
  return 0.2 * (texture(fotoPedras, q) + texture(fotoPedras, vec3(q.xy + p * vec2(1.9, 0.7), q.z)) + texture(fotoPedras, vec3(q.xy + p * vec2(-0.7, 1.9), q.z))
    + texture(fotoPedras, vec3(q.xy + p * vec2(-1.9, -0.7), q.z)) + texture(fotoPedras, vec3(q.xy + p * vec2(0.7, -1.9), q.z)));`:`return step(0.5, texture(fotoPedras, q));`}
}`,S4=128;function C4(){let t=4711,n=()=>(t=t*16807%0x7fffffff)/0x7fffffff,r=(e,t)=>{let r=Array.from({length:e*t},n),i=e=>e*e*(3-2*e);return(n,a)=>{let[o,s]=[n/S4*e,a/S4*t],[c,l]=[Math.floor(o),Math.floor(s)],[u,d]=[i(o-c),i(s-l)],f=(n,i)=>r[n%e+i%t*e];return(f(c,l)*(1-u)+f(c+1,l)*u)*(1-d)+(f(c,l+1)*(1-u)+f(c+1,l+1)*u)*d}},[i,s,c]=[r(4,4),r(9,9),r(20,20)],[l,u]=[r(16,2),r(38,4)],[d,f]=[r(44,16),r(64,40)],p=new Uint8Array(65536);for(let e=0;e<S4;e++)for(let t=0;t<S4;t++){let n=(e*S4+t)*4;p[n]=255*(i(t,e)*.55+s(t,e)*.3+c(t,e)*.15),p[n+1]=255*(l(t,e)*.65+u(t,e)*.35),p[n+2]=255*(d(t,e)*.6+f(t,e)*.4),p[n+3]=255}let m=new os(p,S4,S4);return m.wrapS=m.wrapT=e,m.magFilter=a,m.minFilter=o,m.generateMipmaps=!0,m.needsUpdate=!0,m}function w4(){let t=977,n=()=>(t=t*16807%0x7fffffff)/0x7fffffff,r=document.createElement(`canvas`);r.width=r.height=256;let i=r.getContext(`2d`);i.fillStyle=`rgb(140,0,0)`,i.fillRect(0,0,256,256),i.lineCap=i.lineJoin=`round`;let a=(e,t,n)=>{i.strokeStyle=t,i.lineWidth=n;let[r,a]=[e.map(e=>e[0]),e.map(e=>e[1])];for(let t of[-256,0,256])for(let o of[-256,0,256])Math.max(...r)+t<-n||Math.min(...r)+t>256+n||Math.max(...a)+o<-n||Math.min(...a)+o>256+n||(i.beginPath(),e.forEach(([e,n],r)=>r?i.lineTo(e+t,n+o):i.moveTo(e+t,n+o)),i.stroke())};for(let e=0;e<420;e++){let[e,t,r]=[n()*256,n()*256,14+n()*44],i=Math.round(95+n()*105);a([[e,t],[e+(n()-.5)*9,t+r]],`rgba(${i},0,0,0.3)`,3+n()*11)}for(let e=0;e<15;e++){let[e,t]=[n()*256,n()*256],r=[[e,t]],i=4+Math.floor(n()*6),o=n()<.1;for(let a=0;a<i;a++)e+=o?8+n()*16:(n()-.5)*22,t+=o?(n()-.5)*14:8+n()*18,r.push([e,t]);a(r.map(([e,t])=>[e+2.2,t+1.6]),`rgba(235,0,0,0.6)`,2.4),a(r,`rgba(18,0,0,0.85)`,1.6+n()*2.2)}i.globalCompositeOperation=`lighter`;for(let e=0;e<90;e++){let[e,t]=[n()*256,n()*256];a([[e,t],[e+(n()-.5)*5,t+8+n()*26]],`rgba(0,${Math.round(70+n()*90)},0,0.7)`,5+n()*13)}let o=new oc(r);return o.wrapS=o.wrapT=e,o}function T4(){let t=1931,n=()=>(t=t*16807%0x7fffffff)/0x7fffffff,r=[1,2,3,5].map(e=>({f:e,a:n()*6.28,b:n()*6.28,g:Math.floor(n()*3)-1})),i=(e,t,n)=>r.reduce((r,i)=>r+Math.sin((e*i.f+t*(i.g+n))*Math.PI*2+i.a*n)*Math.cos((t*i.f-e*i.g)*Math.PI*2+i.b)/i.f,0)/1.6,s=(e,t)=>{let r=Array.from({length:e*t},()=>[n(),n(),n(),n()-.5]);return(n,i)=>{let[a,o]=[n*e,i*t],[s,c]=[Math.floor(a),Math.floor(o)],[l,u,d,f]=[9,9,0,0];for(let n=-1;n<=1;n++)for(let i=-1;i<=1;i++){let p=r[((s+i)%e+e)%e+((c+n)%t+t)%t*e],[m,h]=[s+i+.15+p[0]*.7-a,c+n+.15+p[1]*.7-o],g=Math.abs(m)*.55+Math.hypot(m,h)*.6+h*p[3]*.35;g<l?[u,l,d,f]=[l,g,p[2],m*(p[3]>0?1:-1)+h*.5]:g<u&&(u=g)}return{beira:u-l,tom:d,lado:f}}},[c,l]=[s(5,3),s(11,7)],u=new Uint8Array(262144);for(let e=0;e<256;e++)for(let t=0;t<256;t++){let[n,r]=[t/256,e/256],[a,o]=[n+i(n,r,1)*.018+i(n*4,r*4,2)*.004,r+i(n,r,2)*.03],[s,d]=[c(a,o),l(a,o)],f=i(n,r,3)*.6+.42,p=Math.max(0,1-s.beira/Math.max(.012,.085*f))*Math.min(1,Math.max(0,f*1.6)),m=Math.max(0,1-d.beira/.07)*Math.min(1,Math.max(0,-i(n,r,1)*1.5-.1))*.6,h=.5+(s.tom-.5)*.42+s.lado*.3+((d.tom-.5)*.2+d.lado*.14),g=(e*256+t)*4;u[g]=255*Math.min(1,Math.max(0,h)),u[g+1]=255*Math.min(1,Math.max(p,m)),u[g+3]=255}let d=new os(u,256,256);return d.wrapS=d.wrapT=e,d.magFilter=a,d.minFilter=o,d.generateMipmaps=!0,d.needsUpdate=!0,d}var E4=[[`falesiaVinho`,6],[`falesiaVermelha`,14],[`falesiaLaranja`,4],[`falesiaCreme`,1.6],[`falesiaVermelha`,7],[`falesiaLaranja`,15],[`nevoa`,2.4],[`falesiaLaranja`,4],[`sombra`,1.3],[`falesiaCreme`,8],[`falesiaLaranja`,5],[`falesiaVermelha`,17],[`falesiaCreme`,2],[`falesiaVinho`,3],[`falesiaLaranja`,12],[`falesiaCreme`,11],[`nevoa`,4],[`falesiaLaranja`,7],[`falesiaVermelha`,5],[`falesiaCreme`,14]],e3=E4.reduce((e,[,t])=>e+t,0);function t3(){let t=document.createElement(`canvas`);t.width=4,t.height=1024;let n=t.getContext(`2d`),r=0;for(let[e,t]of E4)n.fillStyle=m2[e],n.fillRect(0,1024-(r+t)/e3*1024,4,t/e3*1024+1),r+=t;for(let e=0;e<90;e++){let t=Math.abs(Math.sin(e*91.7)*43758.5)%1;n.fillStyle=e%3?`rgba(70,25,30,${.05+t*.13})`:`rgba(255,226,180,${.05+t*.12})`,n.fillRect(0,Math.abs(Math.sin(e*47.3+1)*24634.6)%1*1024,4,2+t*9)}let i=new oc(t);return i.colorSpace=k,i.wrapS=i.wrapT=e,i}var n3=1700;function r3(e){let t=n3/512,n=new Float32Array(262144).fill(30),r=(e,r,i,a)=>{let o=e=>[Math.max(0,Math.floor((e-i)/t+256)),Math.min(511,Math.ceil((e+i)/t+256))],[s,c]=o(e),[l,u]=o(r);for(let e=l;e<=u;e++)for(let r=s;r<=c;r++){let i=e*512+r;n[i]=Math.min(n[i],a((r+.5-256)*t,(e+.5-256)*t,n[i]))}};for(let t of[...e.paredoes,...e.rochas].flatMap(ny)){let e=t.reduce((e,t)=>e+t.x,0)/t.length,n=t.reduce((e,t)=>e+t.z,0)/t.length,i=Math.max(...t.map(t=>Math.hypot(t.x-e,t.z-n))),a=t.length,[o,s]=[t.map(e=>e.x),t.map(e=>e.z)],[c,l,u,d]=[Math.min(...o),Math.max(...o),Math.min(...s),Math.max(...s)],f=new Float64Array(a*7);t.forEach((e,n)=>{let r=t[(n+1)%a],[i,o]=[r.x-e.x,r.z-e.z];f.set([e.x,e.z,r.x,r.z,i,o,i*i+o*o||1],n*7)}),r(e,n,i+30,(t,r,a)=>{if(a===0)return a;let o=a+i+1e-6;if((t-e)*(t-e)+(r-n)*(r-n)>o*o)return a;let s=t<c?c-t:t>l?t-l:0,p=r<u?u-r:r>d?r-d:0;if(s*s+p*p>a*a+.001)return a;let[m,h]=[1e9,!1];for(let e=0;e<f.length;e+=7){let n=f[e],i=f[e+1],a=f[e+3],o=f[e+4],s=f[e+5],c=Math.min(1,Math.max(0,((t-n)*o+(r-i)*s)/f[e+6])),l=t-n-o*c,u=r-i-s*c,d=l*l+u*u;d<m&&(m=d),i>r!=a>r&&t<n+o*(r-i)/s&&(h=!h)}return h?0:Math.sqrt(m)})}let i=new Uint8Array(1048576);for(let e=0;e<n.length;e++)i[e*4]=i[e*4+1]=i[e*4+2]=i[e*4+3]=Math.min(255,n[e]/30*255);let o=new os(i,512,512);return o.magFilter=o.minFilter=a,o.needsUpdate=!0,o}var i3=(e,t,n)=>new B(e,t,n),a3=Math.PI*2,o3=e=>()=>(e=e*16807%0x7fffffff)/0x7fffffff,s3=class{pos=[];normais=[];cores=[];tri(e,t,n){e.forEach((e,r)=>{this.pos.push(e.x,e.y,e.z),this.normais.push(...n(e).normalize().toArray()),this.cores.push(...t[r].toArray())})}pronta(){let e=new Si;return e.setAttribute(`position`,new J(this.pos,3)),e.setAttribute(`normal`,new J(this.normais,3)),e.setAttribute(`color`,new J(this.cores,3)),e}},c3=e=>new q(e);function l3(e=!1){let t=new s3,n=o3(31),[r,i]=e?[4,1]:[6,9],a=e=>.0165-.006*e+.006*Math.exp(-e*14),[o,s,c]=[c3(`#a08c74`),c3(`#5d4a3c`),c3(`#6f5e4e`)];for(let e=0;e<i;e++)for(let n=0;n<r;n++){let l=(e,t)=>i3(Math.cos(e/r*a3)*a(t),t*.8,Math.sin(e/r*a3)*a(t)),u=(e,t)=>((Math.round(e)+Math.round(t*i)*2)%3==0&&t<.62?s:o).clone().lerp(c,Math.max(0,t-.6)*2),[d,f]=[e/i,(e+1)/i],p=e=>i3(e.x,0,e.z);t.tri([l(n,d),l(n,f),l(n+1,d)],[u(n,d),u(n,f),u(n+1,d)],p),t.tri([l(n+1,d),l(n,f),l(n+1,f)],[u(n+1,d),u(n,f),u(n+1,f)],p)}let l=i3(0,.8,0),u=e=>e.clone().sub(i3(0,.79,0)).add(i3(0,.03,0)),d=(r,i,a,o,s,c,d,f,p=0)=>{let m=new B().crossVectors(r,i3(0,1,0)).normalize();m.lengthSq()<.5&&m.set(1,0,0),m.applyAxisAngle(r,p);let h=new B().crossVectors(m,r).normalize(),g=l.clone().addScaledVector(r,i);if(!e){let e=m.clone().multiplyScalar(.0022);t.tri([l.clone().sub(e),l.clone().add(e),g],[d,d,d],u)}let _=(e,t,n)=>{let i=(e/o-.5)*s;return g.clone().addScaledVector(r,Math.cos(i)*t).addScaledVector(m,Math.sin(i)*t).addScaledVector(h,n).add(i3(0,-c*t*t*6,0))};for(let e=0;e<o;e++){let r=a*(1-.22*Math.abs((e+.5)/o-.5)*2)*(.92+n()*.14),[i,s,c]=[_(e,r*.56,-.004),_(e+.5,r*.5,.006),_(e+1,r*.56,-.004)],l=_(e+.5,r,-.004),p=d.clone().lerp(f,.55),m=p.clone().multiplyScalar(.74);t.tri([g,i,s],[d,m,p],u),t.tri([g,s,c],[d,p,m],u),t.tri([i,l,s],[m,f,p],u),t.tri([s,l,c],[p,f,m],u)}},f=[c3(`#2f4a30`),c3(`#3f6239`),c3(`#2f4a30`)];for(let e=0;e<5;e++){let n=(e,t,n)=>i3(Math.cos(e/5*a3)*n,.8+t,Math.sin(e/5*a3)*n);t.tri([n(e,0,.066),n(e,.07,0),n(e+1,0,.066)],f,u),t.tri([n(e,0,.066),n(e+1,0,.066),n(e,-.06,0)],f,u)}let p=e?5:9;for(let t=0;t<p;t++){let r=t/p*a3+n()*.5,i=-.95-n()*1.1;d(i3(Math.cos(r),i,Math.sin(r)).normalize(),.04+n()*.03,.105+n()*.04,e?2:3,.95,.5,c3(`#6b4c30`),c3(t%3?`#a9814c`:`#8a6238`))}let m=e?13:21;for(let t=0;t<m;t++){let r=t/(m-1),i=.96-r*1.42,a=t*2.39996+n()*.3,o=Math.sqrt(Math.max(.02,1-i*i)),s=c3(`#5f9150`).lerp(c3(`#93b257`),Math.max(0,.75-r)*(.5+n()*.5)).lerp(c3(`#8f8248`),r>.8?.45:0);d(i3(Math.cos(a)*o,i,Math.sin(a)*o).normalize(),.054+n()*.022,.114+n()*.02,e?4:6,2.3,.1+r*.42,s.clone().multiplyScalar(.62),s.clone().lerp(c3(`#d3dd9c`),.4),(t%2?1:-1)*(.5+n()*.9))}return t.pronta()}function u3(){let e=new s3,t=o3(77),[n,r,i,a]=[c3(`#2f3a24`),c3(`#66753a`),c3(`#a3a75a`),c3(`#b08a4a`)],o=e=>i3(e.x,e.y*1.2+.25,e.z);for(let s=0;s<48;s++){let c=1-(s+.5)/48*1.02,l=s*2.39996,u=Math.sqrt(Math.max(0,1-c*c)),d=.86+.2*Math.sin(l*3+1)*u,f=i3(Math.cos(l)*u,Math.max(.04,c),Math.sin(l)*u).multiplyScalar(d),p=i3(f.x,f.y+.35,f.z).normalize(),m=new B().crossVectors(p,i3(t()-.5,1,t()-.5)).normalize().multiplyScalar(.15+t()*.06),h=f.clone().multiplyScalar(.5),g=f.clone().addScaledVector(p,.14+t()*.16),_=f.clone().multiplyScalar(.9),v=r.clone().lerp(s%7==3?a:i,.25+.75*Math.max(0,c));e.tri([h,_.clone().sub(m),g],[n,r,v],o),e.tri([h,g,_.clone().add(m)],[n,v,r.clone().multiplyScalar(.8)],o)}return e.pronta()}function d3(){let e=new s3,[t,n,r]=[c3(`#56795a`),c3(`#a3bd80`),c3(`#cfd092`)],i=(i,a)=>{let o=e=>{let t=i[e],n=i[Math.min(i.length-1,e+1)].clone().sub(i[Math.max(0,e-1)]).normalize(),r=new B().crossVectors(n,i3(.3,.1,1)).normalize(),o=new B().crossVectors(n,r),s=e===i.length-1?.15:e===i.length-2?.92:1;return Array.from({length:10},(e,n)=>{let i=n/10*a3,c=a*s*(n%2?.66:1.12);return t.clone().addScaledVector(r,Math.cos(i)*c).addScaledVector(o,Math.sin(i)*c)})};for(let a=0;a+1<i.length;a++){let[s,c]=[o(a),o(a+1)],l=e=>e.clone().sub(i[a].clone().lerp(i[a+1],.5)).multiply(i3(1,.4,1)),u=(e,a)=>(e%2?t:n).clone().lerp(r,a===i.length-1?.6:0);for(let t=0;t<10;t++){let n=(t+1)%10;e.tri([s[t],c[t],s[n]],[u(t,a),u(t,a+1),u(n,a)],l),e.tri([s[n],c[t],c[n]],[u(n,a),u(t,a+1),u(n,a+1)],l)}}};i([i3(0,-.05,0),i3(.01,.45,0),i3(0,.93,.01),i3(0,1,.01)],.058);for(let[e,t,n,r]of[[.4,.3,.88,.19],[2.6,.4,.78,.17],[4.4,.24,.66,.2]]){let a=(t,n)=>i3(Math.cos(e)*t,n,Math.sin(e)*t);i([a(.02,t),a(r*.8,t+.05),a(r,t+.16),a(r,n-.05),a(r,n)],.043)}return e.pronta()}function f3(){let e=new s3,t=o3(9),[n,r,i,a]=[c3(`#5a5c34`),c3(`#a59a50`),c3(`#e0b465`),c3(`#ffd99a`)],o=e=>i3(e.x*.6,.55+e.y,e.z*.6);for(let s=0;s<19;s++){let c=s*2.39996,l=Math.sqrt(s/19)*.34,u=.5+t()*.5,d=.16+t()*.3,[f,p]=[Math.cos(c),Math.sin(c)],m=i3(f*l,-.05,p*l),h=m.clone().add(i3(f*d*.35,u*.62,p*d*.35)),g=m.clone().add(i3(f*d,u,p*d)),_=i3(-p,0,f).multiplyScalar(.03);if(e.tri([m.clone().sub(_),m.clone().add(_),h],[n,n,r],o),s%3)e.tri([h.clone().sub(_),h.clone().add(_),g],[r,r,i],o);else{let t=_.clone().multiplyScalar(1.7),n=g.clone().add(i3(f*.06,.13,p*.06));e.tri([h,g.clone().sub(t),g.clone().add(t)],[r,i,i],o),e.tri([g.clone().sub(t),n,g.clone().add(t)],[i,a,i],o)}}return e.pronta()}var p3={falesia:0,granito:1,esculpida:2,canion:3},m3={ligado:!0},h3={declaracoes:`#ifdef USE_INSTANCING
attribute float bioma;
float sorteDoGomo(float n) { return fract(sin(n * 12.9898) * 43758.5453); }
#endif`,codigo:`#ifdef USE_INSTANCING
  {
    float u = -position.z, y = position.y;
    float s = sorteDoGomo(dot(floor(instanceMatrix[3].xz), vec2(0.127, 0.311)));
    float solto = smoothstep(0.0, 0.16, u) * smoothstep(1.0, 0.84, u);
    float recua = 0.0, baixa = 0.0;
    if (bioma < 0.5) { // falésia: ravinas largas embaixo, topo recortado
      for (int k = 0; k < 2; k++) {
        float c = 0.3 + 0.36 * float(k) + 0.1 * sorteDoGomo(s * 7.0 + float(k));
        recua += max(0.0, 1.0 - abs(u - c) / (0.17 - 0.09 * clamp(y / 90.0, 0.0, 1.0))) * (2.6 - 1.4 * clamp(y / 90.0, 0.0, 1.0));
      }
      baixa = 7.5 * sorteDoGomo(floor(u * 40.0) + s * 77.0);
    } else if (bioma < 1.5) { // granito: sulcos fundos no alto, topo redondo
      recua = 2.4 * pow(0.5 + 0.5 * sin(u * 25.0 + s * 6.0), 3.0) * smoothstep(25.0, 85.0, y);
      baixa = 13.0 * pow(abs(2.0 * u - 1.0), 2.0);
    } else if (bioma < 2.5) { // esculpida: avança e recua em curvas largas
      recua = 1.5 * (0.5 + 0.5 * sin(y * 0.10 + u * 4.0 + s * 6.0)) + 1.5 * (0.5 + 0.5 * sin(u * 6.28 + s * 9.0));
      baixa = 3.0 + 3.0 * sin(u * 6.0 + s * 6.0);
    } else { // cânion: blocos em pé, cada um com a sua altura e o seu degrau
      float bloco = floor(u * 3.0 + 0.4 * s);
      float dele = sorteDoGomo(bloco + s * 31.0);
      recua = 1.6 * dele + 1.6 * smoothstep(-3.0, 3.0, y - 25.0 - 45.0 * dele);
      baixa = 10.0 * sorteDoGomo(bloco * 3.0 + s * 13.0);
    }
    if (position.x < ${41 .toFixed(1)}) transformed.x += recua * solto;
    if (position.x < ${41 .toFixed(1)}) transformed.y -= baixa * solto * smoothstep(70.0, 97.0, y);
  }
#endif`},g3=e=>`vec3(${new q(e).toArray().map(e=>e.toFixed(4)).join(`, `)})`,_3=`float sorte(float n) { return fract(sin(n * 12.9898) * 43758.5453); }`,v3=`
  float alto = vMundo.y;
  if (tipo > 2.5) {
    // Cânion: faces lisas em pé, cada uma de uma cor, com fendas soltas e prateleiras que não se alinham
    float q = corrida + 0.9 * sin(alto * 0.06 + corrida * 0.02) + 0.35 * sin(alto * 0.23);
    float i = floor(q / 13.0);
    float k = q < 13.0 * (i + 0.5 * sorte(i)) ? i - 1.0 : i;
    float a0 = q - 13.0 * (k + 0.5 * sorte(k)), a1 = 13.0 * (k + 1.0 + 0.5 * sorte(k + 1.0)) - q;
    float tom = sorte(k * 3.1);
    base = mix(${g3(`#8E5650`)}, tom < 0.62 ? ${g3(`#B4766A`)} : ${g3(`#74505F`)}, tom < 0.62 ? tom * 1.5 : 0.85);
    base *= mix(1.0, mix(0.84, 1.12, smoothstep(0.3, 0.75, grande.r)), forte) * (0.96 + 0.05 * sin(corrida * 0.9 + 2.0 * sin(corrida * 0.23)));
    float passo = 24.0 + 14.0 * sorte(k + 2.0);
    float nivel = (alto + passo * sorte(k + 4.0) + 0.9 * sin(q * 0.45 + k) + (a0 - 6.0) * 0.22 * (sorte(k + 8.0) - 0.5)) / passo;
    float degrau = floor(nivel) + 1.0;
    float d = (1.0 - fract(nivel)) * passo; // metros até a prateleira de cima
    float parte = a0 / (a0 + a1);
    float tem = step(0.34, sorte(degrau * 7.0 + k * 3.3)) * smoothstep(-0.05, 0.05, parte - 0.55 * (sorte(degrau + k * 5.0) - 0.45));
    float labio = 1.1 + 0.7 * sin(q * 1.3 + k * 2.0) * sin(q * 0.57);
    base *= 1.0 - 0.50 * tem * smoothstep(6.5, 0.4, d - labio);
    float escorre = smoothstep(0.35, 0.9, sin(corrida * 1.9 + 1.5 * sin(corrida * 0.7))) * smoothstep(20.0, 3.0, d - labio);
    base = mix(base, ${g3(`#38242F`)}, tem * escorre * 0.42);
    base = mix(base, ${g3(`#EDC4A2`)} * (0.80 + 0.16 * manchada), tem * smoothstep(labio + 0.25, labio - 0.25, d) * 0.80);
    vira.y += tem * smoothstep(labio + 0.3, labio, d) * 0.7;
    // Fendas: poucas, compridas, cada uma começa e acaba onde quer
    float f0 = step(0.42, sorte(k + 5.0)) * smoothstep(-4.0, 6.0, alto - 50.0 * sorte(k + 9.0));
    float f1 = step(0.42, sorte(k + 6.0)) * smoothstep(-4.0, 6.0, alto - 50.0 * sorte(k + 10.0));
    float fenda = max(f0 * smoothstep(0.75, 0.15, a0), f1 * smoothstep(0.75, 0.15, a1));
    vira.x += 0.55 * (smoothstep(2.6, 0.0, a1) - smoothstep(2.6, 0.0, a0));
    base = mix(base, ${g3(`#38242F`)}, fenda * 0.92);
    // A marca clara da cheia, no pé
    float cheia = 5.4 + 1.2 * sin(corrida * 0.11) + (manchada - 0.5) * 2.0;
    base = mix(base, ${g3(`#D3A48E`)}, smoothstep(cheia + 0.5, cheia - 0.4, alto) * 0.46);
  } else if (tipo > 1.5) {
    // Esculpida pelo vento: faixas inclinadas, cada uma escura embaixo e clara no alto, com beiral e sombra macia
    float corre = (alto + corrida * 0.34 + 7.0 * sin(corrida * 0.045 + alto * 0.021) + onda) / 19.0;
    float f = fract(corre);
    vec3 clara = mix(${g3(`#E8C4A6`)}, ${g3(`#F1DDC0`)}, 0.5 + 0.5 * sin(floor(corre) * 2.4));
    base = mix(${g3(`#A56A5C`)}, clara, smoothstep(0.0, 0.62, f));
    base = mix(base, ${g3(`#A06656`)}, smoothstep(0.74, 0.985, f) * 0.62);
    base *= 1.0 - 0.42 * (1.0 - smoothstep(0.0, 0.035, min(f, 1.0 - f)));
    base *= 1.0 + 0.035 * sin(f * 44.0) * forte;
    base *= mix(1.0, mix(0.90, 1.07, smoothstep(0.35, 0.75, grande.r)), forte);
    vira += vec2(0.42 * cos(corrida * 0.075 + 1.6 * sin(alto * 0.03)), 0.75 * smoothstep(0.55, 0.0, f) - 0.85 * smoothstep(0.72, 1.0, f));
  } else if (tipo > 0.5) {
    // Granito claro: face lisa, com sulcos de chuva fundos no alto, que se juntam aos pares embaixo
    base = mix(${g3(`#BFA59D`)}, ${g3(`#E3D2C6`)}, smoothstep(0.25, 0.75, grande.r * 0.6 + manchada * 0.4));
    float fio = 0.5 + 0.5 * sin(corrida * 0.83 + 2.0 * sin(corrida * 0.19) + 1.3 * sin(corrida * 0.37));
    float desce = 96.0 - 74.0 * fract(sin(floor(corrida * 0.132 + 0.32 * sin(corrida * 0.19)) * 12.99) * 43.76);
    float mancha = smoothstep(0.62, 0.86, fio - 0.30 * (1.0 - smoothstep(desce, desce + 40.0, alto))) * smoothstep(desce - 3.0, desce + 22.0, alto);
    base = mix(base, ${g3(`#5F505C`)}, mancha * 0.55);
    base *= mix(1.0, mix(0.84, 1.08, smoothstep(0.3, 0.75, grande.r)), forte);
    float q = (corrida + 1.5 * sin(corrida * 0.17) + 0.5 * sin(alto * 0.07 + corrida * 0.05)) / 6.0;
    float i = floor(q), par = mod(i, 2.0), dupla = i - par;
    float junta = 1.0 - smoothstep(24.0, 40.0, alto - 34.0 * sorte(dupla));
    float centro = 0.5 + (par < 0.5 ? 0.5 : -0.5) * junta;
    float larga = mix(0.45, 1.5, smoothstep(10.0, 92.0, alto)) * (0.7 + 0.6 * sorte(i));
    float d = (q - i - centro) * 6.0 / larga;
    float sulco = smoothstep(1.0, 0.0, abs(d)) * smoothstep(-6.0, 26.0, alto - 26.0 * sorte(dupla + 3.0)) * step(0.16, sorte(dupla + 5.0));
    base = mix(base, ${g3(`#594654`)}, sulco * 0.72);
    vira.x -= d * sulco * 1.5;
    // Uma ou outra cavidade rasa e lisa
    vec2 c = vec2(corrida / 37.0, (alto - 4.0) / 29.0);
    vec2 cela = floor(c);
    float qual = sorte(cela.x * 3.7 + cela.y * 11.3);
    vec2 r = ((fract(c) - vec2(0.35 + 0.3 * sorte(qual * 9.0), 0.4 + 0.2 * sorte(qual * 5.0))) * vec2(37.0, 29.0)) / (vec2(6.5, 3.6) * (0.7 + 0.6 * sorte(qual * 3.0)));
    float cava = step(0.74, qual) * smoothstep(1.0, 0.72, length(r)) * step(6.0, alto) * step(alto, 78.0);
    base = mix(base, mix(${g3(`#D9C3B8`)}, ${g3(`#6B5563`)}, smoothstep(-0.7, 0.8, r.y)), cava * 0.85);
    vira.y -= cava * r.y * 0.6;
  } else {
    // Falésia: ravinas em pé que a chuva abriu, estreitas no alto e largas embaixo, com a areia que caiu no pé
    float i = floor(corrida / 12.0);
    float quer = step(0.22, sorte(i + 3.0));
    float larga = mix(3.4, 0.55, smoothstep(0.0, 86.0, alto)) * (0.65 + 0.5 * sorte(i + 7.0));
    float d = (corrida - 12.0 * (i + 0.36 + 0.28 * sorte(i)) - 1.1 * sin(alto * 0.055 + i)) / larga;
    float vala = smoothstep(1.0, 0.0, abs(d)) * quer * smoothstep(-6.0, -26.0, alto - 96.0 - 30.0 * (sorte(i + 11.0) - 0.5));
    base *= 1.0 - 0.34 * vala;
    vira.x -= d * vala * 1.5;
    float caiu = 1.4 + 5.0 * quer * exp(-d * d * 0.5) * sorte(i + 13.0) + (manchada - 0.5) * 2.4;
    float areia = smoothstep(caiu + 0.5, caiu - 0.5, alto);
    base = mix(base, ${g3(`#E5BE94`)} * (0.92 + 0.14 * manchada), areia * 0.9);
    vira.y += areia * 0.5;
  }
`,y3=`vec3 topo = tipo > 2.5 ? ${g3(`#A8705F`)} : tipo > 1.5 ? ${g3(`#E9C9A2`)} : tipo > 0.5 ? ${g3(`#B9A396`)} : ${g3(`#EBCFA4`)};`,b3={value:new z(1e7,1e7)},x3=Math.hypot(iy.x,iy.y,iy.z),S3=Math.hypot(iy.x,iy.z),C3=`vec2(${(iy.x/S3).toFixed(4)}, ${(iy.z/S3).toFixed(4)})`,w3=[`#1E5A55`,`#3A8F7C`].map(e=>`vec3(${new q(e).toArray().map(e=>e.toFixed(4)).join(`, `)})`),T3=e=>e.toFixed(1),E3=`
uniform sampler2D manchas, camadas, margem, rocha, placas;
uniform float tempo;
uniform vec2 aguaVerde;
vec3 faceDaPedra() {
  vec3 n = normalize(cross(dFdx(vMundo), dFdy(vMundo)));
  return dot(n, cameraPosition - vMundo) < 0.0 ? -n : n;
}
// 1 dentro da caverna, 0 fora. Nas duas bocas a luz do dia entra um pouco.
float naCaverna() {
  return smoothstep(${T3(-Cy.boca-2)}, ${T3(-Cy.boca+18)}, -vMundo.x) * (1.0 - smoothstep(${T3(-Cy.saida-24)}, ${T3(-Cy.saida)}, -vMundo.x))
    * (1.0 - smoothstep(${T3(Cy.meia+6)}, ${T3(Cy.meia+14)}, abs(vMundo.z - ${T3(Cy.z)} - ${Cy.entorta.toFixed(3)} * (${T3(Cy.boca)} - vMundo.x)))) * (1.0 - smoothstep(${T3(Cy.altura+8)}, ${T3(Cy.altura+16)}, vMundo.y));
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
  vec3 sombra = mix(base * 0.72, ${_2(`sombra`)} * (0.4 + 1.1 * dot(base, vec3(0.3333))), 0.42);
  return mix(sombra, base * vec3(1.16, 1.05, 0.92), luz * mix(0.18, 1.0, solAqui));
}
const vec3 LUZ = vec3(${v4.toArray().map(e=>e.toFixed(4)).join(`, `)}); // a mesma luz que faz as sombras
const vec3 SOL = vec3(${(iy.x/x3).toFixed(4)}, ${(iy.y/x3).toFixed(4)}, ${(iy.z/x3).toFixed(4)});
vec2 pintura(vec3 n, float escala) {
  float lado = smoothstep(0.35, 0.65, abs(n.x) / (abs(n.x) + abs(n.z) + 0.001));
  return mix(texture2D(rocha, vMundo.xy * escala).rg, texture2D(rocha, vMundo.zy * escala * 1.17 + vec2(0.37, 0.61)).rg, lado);
}
// Estilo A: sombra funda, lado do sol estourado e um fio de luz na borda de quem está contra o sol.
vec3 contraluz(vec3 base, vec3 n, vec3 forma, float cheia) {
  float luz = smoothstep(-0.30, 0.62, dot(n, LUZ)) * mix(0.16, 1.0, solAqui);
  vec3 sombra = mix(base * 0.40, ${_2(`sombra`)} * (0.16 + 0.75 * dot(base, vec3(0.3333))), 0.55);
  vec3 olhar = normalize(cameraPosition - vMundo);
  float contra = smoothstep(0.1, 0.95, dot(-olhar, SOL));
  sombra *= 1.0 - 0.42 * contra; // contra o sol, a pedra vira silhueta
  float fio = pow(1.0 - clamp(dot(forma, olhar), 0.0, 1.0), 3.0) * contra * smoothstep(-0.5, 0.4, dot(forma, SOL))
    * mix(0.12, 1.0, solAqui); // coberta por outra pedra, a borda também perde o sol
  return mix(sombra, base * vec3(1.55, 1.34, 1.08), luz) + ${_2(`sol`)} * fio * cheia;
}
`,e6=e=>({manchas:e.manchas,camadas:e.camadas,margem:e.margem,rocha:e.rocha,placas:e.placas,tempo:e.tempo,aguaVerde:b3});function t6(e,t,n){let r=e===`A`,i=`
  float onda = sin(vMundo.x * 0.043 + vMundo.y * 0.05) * 1.5 + sin(vMundo.z * 0.057 - vMundo.y * 0.08) * 1.3 + sin((vMundo.x + vMundo.z) * 0.11) * 0.5;
  float nivel = vMundo.y + onda${r?` + (naParede(n, vec2(0.035, 0.03)).b - 0.5) * 0.5`:``};
  vec3 base = texture2D(camadas, vec2(0.5, nivel / ${e3.toFixed(2)})).rgb;`,a=`
  vec3 base = ${_2(`granito`)};
  float risco = naParede(n, vec2(0.021, 0.0075)).g;
  float mancha = naParede(n, vec2(0.012, 0.008)).r;
  // De longe os riscos se acalmam, para as pedras de perto se destacarem das montanhas.
  float calma = 1.0 - 0.65 * smoothstep(350.0, 1000.0, distance(vMundo, cameraPosition));
  base = mix(base, base * vec3(0.55, 0.47, 0.56), calma * ${r?`smoothstep(0.52, 0.78, risco) * 0.9`:`smoothstep(0.60, 0.635, risco) * 0.62`});
  base = mix(base, ${_2(`falesiaCreme`)}, ${r?`smoothstep(0.5, 0.8, mancha) * 0.45`:`smoothstep(0.58, 0.60, mancha) * 0.15`});`;return{chave:`${e}-${t?`falesia`:`granito`}`,uniformes:e6(n),declaracoes:E3,macia:e===`A`,cor:`{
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
  base = mix(base, ${_2(`caatinga`)} * (0.35 + 0.75 * tinta), musgo);`:``}
  float verde = smoothstep(${r?`0.55, 0.85`:`0.68, 0.74`}, face.y${r?` + (texture2D(manchas, vMundo.xz * 0.05).r - 0.5) * 0.5`:``}) * smoothstep(9.0, 13.0, vMundo.y);
  base = mix(base, ${_2(`caatinga`)}${r?` * (0.7 + 0.6 * texture2D(manchas, vMundo.xz * 0.06).b)`:``}, verde);
  float luz = smoothstep(-0.7, 0.7, dot(n, LUZ));
  // O pé da pedra é mais escuro e molhado: ajuda a ver onde a água começa.
  base *= mix(0.78, 1.0, smoothstep(0.0, 26.0, vMundo.y)) * mix(0.62, 1.0, smoothstep(${r?`0.4, 2.6`:`1.3, 1.5`}, vMundo.y));
  outgoingLight = ${r?t?`mix(contraluz(base, n, forma, 0.3), iluminar(base, luz), 0.45)`:`contraluz(base, n, forma, 0.9)`:`iluminar(base, luz)`}; // na falésia, sombra mais clara: as faixas aparecem até contra o sol
  ${t?`float escuro = naCaverna();
  if (escuro > 0.0) outgoingLight = mix(outgoingLight, base * vec3(0.12, 0.15, 0.20) + ${_2(`aguaRasa`)} * ondinhas(vMundo.xz + vMundo.y) * ${r?`0.11`:`0.10`} * (1.0 - smoothstep(2.0, 40.0, vMundo.y)), escuro);`:``}
}`}}function n6(e,t){let n=e===`A`;return{chave:`${e}-rocha`,uniformes:e6(t),declaracoes:E3,macia:e===`A`,cor:`{
  vec3 n = normalize(${n?`vFora`:`mix(normalize(vFora), faceDaPedra(), 0.45)`});
  vec3 base = ${_2(`granito`)} * vec3(1.04, 1.0, 0.98);
  float larga = naParede(n, vec2(0.0055, 0.0016)).r;
  float escorre = naParede(n, vec2(0.0105, 0.0024)).g;
  float calma = 0.9 + 0.2 * naParede(n, vec2(0.013, 0.011)).b;
  base *= ${n?`calma`:`mix(1.0, calma, 0.5)`};
  base = mix(base, base * vec3(0.66, 0.56, 0.66), smoothstep(${n?`0.46, 0.70`:`0.49, 0.62`}, larga) * ${n?`0.8`:`0.6`});
  base = mix(base, base * vec3(0.62, 0.53, 0.63), smoothstep(${n?`0.50, 0.74`:`0.53, 0.64`}, escorre) * 0.42);
  base = mix(base, ${_2(`falesiaCreme`)}, smoothstep(${n?`0.50, 0.30`:`0.40, 0.34`}, larga) * 0.22);
  float areia = step(0.5, diffuseColor.g);
  float distante = distance(vMundo, cameraPosition);
  // Manchas escuras em pé, onde a água escorre
  float molhada = naParede(n, vec2(0.0135, 0.0019)).r;
  base = mix(base, base * vec3(0.46, 0.41, 0.50), smoothstep(${n?`0.56, 0.72`:`0.60, 0.65`}, molhada) * 0.75);
  // Ferrugem: o ferro do granito escorre em ocre, quase sempre ao lado do escuro
  float ferrugem = smoothstep(0.42, 0.56, molhada) * (1.0 - smoothstep(0.58, 0.68, molhada)) * smoothstep(0.42, 0.62, escorre + (calma - 1.0));
  base = mix(base, ${_2(`falesiaLaranja`)} * vec3(0.98, 0.95, 0.80), ferrugem * 0.5);
  // Grão de granito: cristais claros e escuros. De longe, some antes de faiscar.
  float graoPerto = 1.0 - smoothstep(${n?`90.0, 260.0`:`50.0, 150.0`}, distante);
  float grao = leve > 0.5 ? 0.5 : naParede(n, vec2(0.17, 0.23)).b;
  float miudo = leve > 0.5 ? grao : naParede(n.zyx, vec2(0.43, 0.39)).b;
  float pele = naParede(n, vec2(0.036, 0.03)).b; // aspereza maior, que se vê de longe
  base *= 1.0 + (pele - 0.5) * ${n?`0.55`:`0.35`};
  base *= 1.0 + ((grao - 0.5) * 0.55 + (miudo - 0.5) * 0.45) * graoPerto;
  base = mix(base, base * 0.42, smoothstep(0.70, 0.78, miudo) * 0.8 * graoPerto);
  // Planos quebrados: cada placa tem seu tom e um lado mais claro, e a fratura escurece só parte das quinas
  float ladoPlaca = smoothstep(0.35, 0.65, abs(n.x) / (abs(n.x) + abs(n.z) + 0.001));
  vec2 placa = mix(texture2D(placas, vMundo.xy * vec2(0.0125, 0.0105)).rg, texture2D(placas, vMundo.zy * vec2(0.0125, 0.0105) + vec2(0.37, 0.61)).rg, ladoPlaca);
  float longeDela = 1.0 - smoothstep(260.0, 620.0, distante);
  float emPe = 1.0 - smoothstep(0.70, 0.92, abs(n.y)); // no alto plano a textura estica: ali ela sai
  placa = mix(vec2(0.5, 0.0), placa, emPe);
  float fenda = smoothstep(0.10, 0.75, placa.g) * longeDela * (1.0 - areia);
  base *= mix(1.0, mix(0.70, 1.26, smoothstep(0.22, 0.78, placa.r)), 0.5 + 0.5 * longeDela);
  base *= mix(1.0, 0.45, fenda);
  ${n?`// A aspereza também entorta a luz: é o que tira a cara de cera.
  vec3 face = faceDaPedra();
  vec3 tx = dFdx(vMundo), ty = dFdy(vMundo);
  vec3 rx = cross(ty, face), ry = cross(face, tx);
  float area = dot(tx, rx);
  // Bem de perto o relevo se acalma, para os pontos da textura não aparecerem
  float relevo = pele * 0.8 * smoothstep(12.0, 75.0, distante) + (placa.r * 1.6 - fenda * 0.9) * longeDela * (1.0 - areia);
  vec3 inclina = sign(area) * (dFdx(relevo) * rx + dFdy(relevo) * ry) * 0.35 / max(abs(area), 1e-9);
  vec3 forma = n;
  n = normalize(n - inclina * min(1.0, 0.32 / max(length(inclina), 1e-4)));`:``}
  // Por baixo e nos encaixes entre pedras chega pouca luz
  base *= mix(0.5, 1.0, smoothstep(-0.75, 0.05, normalize(vFora).y));
  // O verde do topo: a beira é roída pela pedra, com uma sombra curta embaixo dela, e o capim vai do verde ao palha
  vec4 chao = texture2D(manchas, vMundo.xz * 0.05);
  float verde = diffuseColor.r * (1.0 + (chao.r - 0.5) * 1.1) + (pele - 0.5) * 0.7 + (placa.r - 0.5) * 0.5 - 0.12 * (1.0 - diffuseColor.r);
  float mata = smoothstep(${n?`0.36, 0.50`:`0.48, 0.52`}, verde) * smoothstep(0.02, 0.16, diffuseColor.r);
  base *= 1.0 - 0.45 * smoothstep(0.20, 0.36, verde) * (1.0 - mata) * smoothstep(0.02, 0.16, diffuseColor.r);
  vec3 capim = mix(${_2(`caatinga`)}, vec3(0.42, 0.29, 0.10), smoothstep(0.50, 0.68, texture2D(manchas, vMundo.xz * 0.021 + 0.3).r) * 0.75);
  base = mix(base, capim * (0.62 + 0.75 * chao.b), mata);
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
}`}}function r6(e,t){let n=e===`A`;return{chave:`${e}-mata`,uniformes:e6(t),declaracoes:E3,macia:e===`A`,cor:`{
  vec3 n = normalize(${n?`vFora`:`mix(normalize(vFora), faceDaPedra(), 0.7)`});
  vec3 base = diffuseColor.rgb${n?` * (0.65 + 0.7 * naParede(n, vec2(0.16, 0.16)).b)`:``};
  outgoingLight = ${n?`contraluz(base * 0.8, n, n, 0.5)`:`iluminar(base, smoothstep(-0.6, 0.8, dot(n, LUZ)))`};
}`}}function i6(e,t){let n=e===`A`;return{chave:`${e}`,uniformes:e6(t),declaracoes:E3,macia:e===`A`,cor:`{
  vec2 p = vMundo.xz;
  vec3 olhar = vMundo - cameraPosition;
  float longe = length(olhar);
  olhar /= longe;
  float corrente = texture2D(manchas, p * 0.0065 + vec2(tempo * 0.0011, tempo * 0.0007)).r * 0.62
                 + texture2D(manchas, p * 0.017 - vec2(tempo * 0.0017, tempo * 0.0006)).r * 0.38;
  float pedra = texture2D(margem, p / ${n3.toFixed(1)} + 0.5).r;
  float dentro = step(max(abs(p.x), abs(p.y)), ${(n3/2).toFixed(1)});
  pedra = mix(1.0, pedra, dentro);
  // Manchas claras e escuras, e raso em volta das pedras
  float claro = ${n?`smoothstep(0.508, 0.533, corrente) * 0.36 + smoothstep(0.594, 0.614, corrente) * 0.22`:`smoothstep(0.515, 0.53, corrente) * 0.34 + smoothstep(0.60, 0.612, corrente) * 0.2`};
  claro = max(claro, ${n?`(1.0 - smoothstep(0.23, 0.29, pedra + (corrente - 0.5) * 0.35)) * 0.82 + (1.0 - smoothstep(0.0, 0.2, pedra)) * 0.25`:`(1.0 - smoothstep(0.24, 0.26, pedra + (corrente - 0.5) * 0.3)) * 0.7`});
  // Na sombra as manchas quase somem: a sombra vira uma forma só, sem outras escuras cruzando com ela
  ${n?`claro = mix(mix(claro, 0.2, 0.65), claro, solAqui);`:``}
  vec3 cor = mix(${_2(`aguaFunda`)}, ${_2(`aguaRasa`)}, claro);
  // No cânion da pista, um pouco mais verde. Na baía, nunca
  float noRumo = dot(p, ${C3});
  cor = mix(cor, mix(${w3[0]}, ${w3[1]}, claro), smoothstep(aguaVerde.x - 40.0, aguaVerde.x + 40.0, noRumo) * (1.0 - smoothstep(aguaVerde.y - 40.0, aguaVerde.y + 40.0, noRumo)));
  ${n?`cor *= 0.80 + 0.26 * texture2D(manchas, p * 0.045).b;`:``}
  // Água funda: mais escura, com a beira irregular
  float funda = 0.0;
  ${by.map(([e,t,n])=>`funda = max(funda, 1.0 - smoothstep(${T3(n*.45)}, ${T3(n*1.1)}, distance(p, vec2(${T3(e)}, ${T3(t)})) + (corrente - 0.5) * ${T3(n*.9)}));`).join(`
  `)}
  cor = mix(cor, cor * vec3(0.34, 0.52, 0.62), ${n?`funda`:`step(0.5, funda)`} * 0.75);
  // Mancha roxa em volta das pedras, no lugar do reflexo de verdade
  float reflexo = ${n?`1.0 - smoothstep(0.15, 0.95, pedra + (corrente - 0.5) * 0.9)`:`1.0 - smoothstep(0.66, 0.69, pedra + (corrente - 0.5) * 0.8)`};
  cor = mix(cor, ${_2(`sombra`)} * 0.55, reflexo * ${n?`0.42 * solAqui`:`0.30`} * smoothstep(0.02, 0.2, pedra));
  // De longe e rente, a água devolve a cor do céu
  float raso = pow(1.0 - abs(olhar.y), 5.0);
  vec3 ceu = pow(corCeu(normalize(vec3(olhar.x, abs(olhar.y) * 0.6 + 0.02, olhar.z))), vec3(2.2));
  vec2 frente = normalize(olhar.xz);
  float eixo = max(0.0, dot(frente, ${C3}));
  // Na direção do sol, o A guarda o reflexo inteiro: é o que faz o caminho dourado. Para os lados, a água mostra a própria cor
  cor = mix(cor, ceu, raso * ${n?`mix(0.55, 0.88, pow(eixo, 24.0))`:`0.5`});
  // Caminho do sol, em riscos deitados
  float risco = texture2D(manchas, vec2(p.x * 0.012 + tempo * 0.004, p.y * 0.05 - tempo * 0.006)).r;
  cor *= mix(vec3(0.50, 0.52, 0.66), vec3(1.0), solAqui); // sombra das pedras na água
  float brilho = (0.25 + 0.75 * solAqui) * pow(eixo, ${n?`45.0`:`90.0`}) * smoothstep(0.0, 0.5, raso + 0.25) * ${n?`smoothstep(0.42, 0.72, risco)`:`smoothstep(0.545, 0.565, risco)`};
  cor = mix(cor, ${_2(`sol`)}, brilho * 0.85);
  // Espuma na beira da pedra
  float onda = max(0.015, 0.05 + 0.022 * sin(tempo * 0.9 + p.x * 0.09 + p.y * 0.07) + (corrente - 0.5) * 0.14);
  float espuma = ${n?`(1.0 - smoothstep(onda * 0.3, onda * 1.7, pedra)) * 0.75`:`1.0 - smoothstep(onda, onda + 0.012, pedra)`};
  cor = mix(cor, ${_2(`falesiaCreme`)}, clamp(espuma, 0.0, 1.0) * 0.9);
  // Poço da cachoeira: espuma batida e anéis que se abrem
  vec2 poco = (p - vec2(${T3(Sy.x+2)}, ${T3(Sy.z)})) * vec2(1.25, 0.5);
  float ateQueda = length(poco);
  if (ateQueda < 75.0) {
    float batida = texture2D(manchas, p * 0.05 + vec2(-tempo * 0.09, tempo * 0.03)).r * 0.6 + texture2D(manchas, p * 0.11 - vec2(tempo * 0.13, 0.0)).r * 0.4;
    float branco = smoothstep(34.0, 9.0, ateQueda + (batida - 0.5) * 40.0);
    float anel = sin(ateQueda * 0.62 - tempo * 2.6 + batida * 13.0) * 0.5 + 0.5;
    branco = max(branco, ${n?`smoothstep(0.70, 1.0, anel) * smoothstep(0.42, 0.62, corrente) * 0.42`:`step(0.86, anel) * step(0.5, corrente) * 0.4`} * smoothstep(75.0, 20.0, ateQueda));
    cor = mix(cor, vec3(0.80, 0.88, 0.86), ${n?`branco`:`floor(branco * 3.0 + 0.5) / 3.0`} * 0.9);
  }
  cor = mix(cor, cor * vec3(0.20, 0.33, 0.40) + ${_2(`aguaRasa`)} * 0.10 * ondinhas(p), naCaverna());
  outgoingLight = cor * luzDaHora();
}`}}var a6=9e3,o6={some:.4,volta:.84},s6={nasce:.38,some:.86},c6=e=>{let t=e*Math.PI/180;return{angulo:t,forca:Math.max(0,Math.min(1,Math.sin(t)*5.6))}},l6=[[.1,0],[.33,1],[.44,2],[.78,2],[.86,3],[.97,4]];function u6(e){let t=Math.max(0,e)/a6%1,n=l6.findIndex(([e])=>t<e);if(n<=0)return 0;let[[r,i],[a,o]]=[l6[n-1],l6[n]],s=(t-r)/(a-r);return i+(o-i)*s*s*(3-2*s)}function d6(e){let t=Math.max(0,e)/a6%1,n=t<o6.some?90-90*t/o6.some:t>o6.volta?180-90*(t-o6.volta)/(1-o6.volta):0,r=t>s6.nasce&&t<s6.some?180-180*(t-s6.nasce)/(s6.some-s6.nasce):0;return{sol:c6(n),lua:c6(r)}}var f6=4,p6=.3,m6=8,h6={dentro:.9,fora:1.17,contorno:.02,miolo:.105,meiaEspessura:.05},g6=[6,10],_6=.54,v6=.065,y6=1.6,b6={transparent:!0,depthWrite:!1,fog:!1,blending:5,blendSrc:204,blendDst:205,blendSrcAlpha:200,blendDstAlpha:205};function x6(e){let t=document.createElement(`canvas`);t.width=t.height=128;let n=t.getContext(`2d`);if(n.beginPath(),n.roundRect(14,8,100,112,28),n.fillStyle=m2.couro,n.fill(),n.lineWidth=7,n.strokeStyle=m2.escuro,n.stroke(),n.strokeStyle=n.fillStyle=e===`✓`?m2.creme:m2.verdeAgua,e===`✓`)n.lineWidth=17,n.lineCap=n.lineJoin=`round`,n.beginPath(),n.moveTo(39,67),n.lineTo(57,86),n.lineTo(90,44),n.stroke();else{n.font=`800 92px system-ui, sans-serif`,n.textAlign=`center`,n.textBaseline=`alphabetic`;let t=n.measureText(e);n.fillText(e,64,64+(t.actualBoundingBoxAscent-t.actualBoundingBoxDescent)/2)}let r=new oc(t);return r.colorSpace=k,r.anisotropy=4,new ba(new oa({map:r,...b6}))}var S6=class{pos=[];cores=[];indices=[];tira(e,t,n,r,i,a,o,s=!1,c=!1){let l=new q(o),u=this.pos.length/3,d=(e+t)/2,f=(t-e)/2,p=f/d,m=[];if(s)for(let e=0;e<5;e++)m.push([n+p*(1-Math.cos(e/5*(Math.PI/2))),Math.sin(e/5*(Math.PI/2))]);let[h,g]=s?[n+p,r-p]:[n,r];for(let e=0;e<=i;e++)m.push([h+(g-h)*e/i,1]);if(s)for(let e=4;e>=0;e--)m.push([r-p*(1-Math.cos(e/5*(Math.PI/2))),Math.sin(e/5*(Math.PI/2))]);for(let[e,t]of m)for(let[n,r]of[[d-f*t,a],[d+f*t,a],[d+f*t,-a],[d-f*t,-a]])this.pos.push(Math.cos(e)*n,Math.sin(e)*n,r),this.cores.push(l.r,l.g,l.b);for(let e=0;e<m.length-1;e++)for(let t=0;t<4;t+=c?1:2){let[n,r]=[u+e*4+t,u+e*4+(t+1)%4];this.indices.push(n,r,n+4,r,r+4,n+4)}}juntar(e){this.pos.push(...e.pos),this.cores.push(...e.cores),this.indices.push(...e.indices)}mais(e,t){let n=new q(t),r=this.pos.length/3,i=e.attributes.position.array;for(let e=0;e<i.length;e+=3)this.cores.push(n.r,n.g,n.b);this.pos.push(...i),this.indices.push(...Array.from(e.index.array,e=>e+r))}pronta(){let e=new Si;return e.setAttribute(`position`,new J(this.pos,3)),e.setAttribute(`color`,new J(this.cores,3)),e.setIndex(this.indices),e}};function C6(e,t=0){let{contorno:n,meiaEspessura:r}=h6,[i,a,o]=[h6.dentro-.08*t,h6.fora+.1*t,h6.miolo+.14*t],s=Math.PI*2/m6,c=e?Array.from({length:m6},(e,t)=>[(t+.12)*s,(t+.88)*s]):[[0,Math.PI*2]],l=e?7:72,[u,d,f,p,m]=[new S6,new S6,new S6,new S6,new S6];for(let[t,s]of c){let c=e?n:0,[h,g]=e?[0,0]:[.045,.055];u.tira(i-g,a+h,t,s,l,r,m2.escuro,e,!0),e||u.tira(i-g,a,t,s,l,r,m2.creme),u.tira(i+(e?n:0),a-(e?n:0),t+c,s-c,l,r,m2.couro,e);let _=i+n+(e?.028:0),v=e?.09:0;d.tira(_,_+o,t+v,s-v,l,r,`#fff`,e),e?f.tira(_-.01,_+o+.05,t+v*.7,s-v*.7,l,r,`#fff`,e):f.tira(_,_+o,t,s,l,r,`#fff`),p.tira(.79,_+o,t,s,l,r,`#fff`);let y=e?5:60,[b,x]=[t+v*1.3,s-v*1.3],S=(x-b)/y;for(let e=0;e<y;e++)m.tira(1.087,1.105,b+S*(e+.2),b+S*(e+.8),2,r,m2.costura)}let h=f.pronta(),g=e=>{let t=new S6;return t.juntar(u),t.mais(h,e),t.pronta()};return{junto:g(e?m2.dourado:m2.verdeAgua),juntoPego:g(m2.creme),couro:u.pronta(),miolo:d.pronta(),longe:h,cheio:p.pronta(),costura:m.pronta()}}var w6=class{escondidos=!1;raiz=new _n;desenhos=[];porDistancia=[];tempo=0;alcance=1/0;circulos;creme=new q(m2.creme);formas={inteiro:C6(!1,.4),pedacos:C6(!0)};longe=[.25,.5,.75,1].map(e=>C6(!0,e));constructor(e,t){this.circulos=t;let n=new dc(1,48);for(let e of t.lista){let t=e.rota<0,r=t&&!!e.premio,i=t&&!r?this.formas.pedacos:this.formas.inteiro,a=new _n,o=(e,t)=>{let n=new yo(e,new eo({...b6,vertexColors:t}));return a.add(n),n},s=o(i.couro,!0),c=o(i.miolo,!1),l=o(i.costura,!0),u=new q(t&&!r?m2.dourado:m2.verdeAgua),d=new eo({color:u,transparent:!0,depthWrite:!1,fog:!1,side:2}),f=new yo(n,d);a.add(f),a.position.set(e.centro.x,e.centro.y,e.centro.z);let p=t?null:x6(String(e.rota)),m=x6(`✓`);this.raiz.add(a,m),p&&this.raiz.add(p);let h=[f,s,c,l,...p?[p]:[],m];this.desenhos.push({camadas:h,longe:0,grupo:a,couro:s,miolo:c,costura:l,disco:d,cor:u,livre:t,premio:r,estouro:0,luz:0,pego:0,sumindo:!1,numero:p,feito:m})}this.porDistancia=[...this.desenhos],e.add(this.raiz)}pegar(e){let t=this.desenhos[e];t.estouro=1,t.pego=t.livre&&!t.premio?f6:p6}atualizar(e,t){let n=this.circulos;if(this.raiz.visible=n.ligados&&!this.escondidos,!n.ligados)return;this.tempo+=t;let r=.5+.5*Math.sin(this.tempo*4.2),i=new B(0,0,1),a=new B,o=new B;n.lista.forEach((s,c)=>{let l=this.desenhos[c];(l.grupo.position.x!==s.centro.x||l.grupo.position.z!==s.centro.z)&&(l.grupo.position.set(s.centro.x,s.centro.y,s.centro.z),l.pego=l.luz=l.estouro=0),l.pego=s.feito&&l.livre&&!l.premio?Math.max(l.pego,.5):Math.max(0,l.pego-t);let u=l.pego>0,d=!u&&s.rota===n.proximo,f=(u||l.livre&&!(l.premio&&s.feito)||d)&&l.longe<this.alcance?1:0;l.luz+=(f-l.luz)*(1-Math.exp(-t/(f||l.livre||l.sumindo?.2:.45))),l.luz<.02||d?l.sumindo=!1:u&&(l.sumindo=!0),l.estouro=Math.max(0,l.estouro-t/.7);let p=l.estouro;l.miolo.material.color.copy(u?this.creme:l.cor);let m=n.raio(s),h=m*(1+(d?r*.07:0)+Math.sin(p*Math.PI)*.3);l.grupo.scale.setScalar(h),a.set(s.normal.x,s.normal.y,s.normal.z),l.grupo.quaternion.setFromUnitVectors(i,a),l.livre&&l.grupo.rotateZ(this.tempo*(u?1.2:.35)),l.grupo.visible=l.luz>.01;let g=l.longe=e.distanceTo(l.grupo.position),[_,v]=g6,y=Math.min(this.longe.length,Math.floor((g/m-v)/(v/this.longe.length))+1),b=!l.livre||l.premio?this.formas.inteiro:y>0?this.longe[y-1]:this.formas.pedacos,x=g>v*m;l.couro.geometry=x?u?b.juntoPego:b.junto:b.couro,l.miolo.visible=!x,l.miolo.geometry=b.miolo,l.couro.material.opacity=l.miolo.material.opacity=l.luz,l.costura.material.opacity=l.luz*Math.min(1,Math.max(0,(v-g/m)/(v-_))),l.costura.visible=l.costura.material.opacity>.02,l.disco.opacity=l.livre?p*.3:p*.07,l.camadas[0].visible=p>0;let S=Math.min(m*y6,Math.max(m*_6,g*v6));o.set(0,1,0).addScaledVector(a,-a.y),o.lengthSq()<.01&&o.set(0,1,0),o.normalize().multiplyScalar(h*1.05).add(l.grupo.position),o.y+=(S-m*_6)/2;for(let e of[l.numero,l.feito])e&&(e.visible=(e===l.feito?l.sumindo:!l.sumindo)&&l.luz>.02,e.material.opacity=l.luz,e.position.copy(o),e.scale.setScalar(S))}),this.porDistancia.sort((e,t)=>t.longe-e.longe),this.porDistancia.forEach((e,t)=>e.camadas.forEach((e,n)=>e.renderOrder=1+t+n*.1))}};function T6(e,t,n,r){let i=Math.max(e.raio,r),a=([e,t],n)=>t-e<2*i?(e+t)/2:Math.max(e+i,Math.min(t-i,n)),[o,s]=[a(e.x,t),a(e.y,n)],c=Math.hypot(t-o,n-s),l=Math.max(0,e.raio-r),u=c>l?l/c:1;return{x:o+(t-o)*u,y:s+(n-s)*u}}var Q=[-999,999],E6=(e,[t,n])=>[{s:e,x:Q,y:[Q[0],t]},{s:e,x:Q,y:[n,Q[1]]}],eb=120,tb=[{x:[-32,-8],y:[62,eb],s:[120,132]},{x:[8,32],y:[62,eb],s:[175,187]}],nb={carga:{premios:[{tipo:`carga`,s:160,x:12,y:6}],pedras:[]},fila:{premios:[126,153,181].map((e,t)=>({tipo:`premio`,s:e,x:8+t*2,y:6})),pedras:[]}},rb={fila:{premios:[{tipo:`premio`,s:126,x:4,y:76},{tipo:`premio`,s:153,x:0,y:78},{tipo:`premio`,s:181,x:-4,y:76}],pedras:tb},carga:{premios:[{tipo:`carga`,s:153,x:0,y:78}],pedras:tb}},ib=e=>({s:[294,306],x:0,y:e,largura:26,altura:32}),ab={baixo:ib(24),meio:ib(42),alto:ib(62)},ob={aberta:[]},sb={s:[148,160],y:[30,52]},cb={x:[-2,12],s:[120,187]},lb=187,ub=[[126,-19],[153,-13],[181,-19]].map(([e,t])=>({tipo:`premio`,s:e,x:t,y:40})),db=e=>({s:[294,306],x:e,y:40,largura:26,altura:44}),fb={largo:db(-14),centro:db(0),estreito:db(14)};function pb(e){let[t,n]=[nb[e.baixo],rb[e.alto]],{s:r,y:i}=sb;return{tipo:`altura`,premios:[...t.premios,...n.premios],pedras:[...t.pedras,...n.pedras,...ob[e.ligacao]],barras:e.fechada?[{x:[-32,32],y:i,s:r}]:[],lisas:[],janela:ab[e.portao],passagens:e.fechada?E6(r,i):[],rotas:[t.premios,n.premios],fim:lb}}function mb(e){let{x:t,s:n}=cb,r=[-4,eb],i=(t[1]+27)/2;return{tipo:`lado`,premios:ub,pedras:[],barras:[{x:t,y:r,s:n}],lisas:[{x:[27,32],y:r,s:n}],janela:fb[e.portao],passagens:[{s:n,x:[-30,t[0]],y:Q},{s:n,x:[t[1],27],y:Q}],rotas:[ub,[{s:n[0],x:i,y:40},{s:n[1],x:i,y:40}]],fim:lb}}var hb=([e,t],n)=>{if(t-e>12)return[e*n,t*n];let r=(e+t)/2*n;return[r-(t-e)/2,r+(t-e)/2]};function gb(e,t,n=1,r=0){let i=e.tipo===`altura`?pb(e):mb(e),a=([e,n])=>t>0?[e,n]:[-n,-e],o=i.passagens.map(e=>({...e,x:e.x===Q?Q:a(e.x),s:hb(e.s,n)})),s=e=>e.map(e=>({...e,x:a(e.x),s:hb(e.s,n)})),c=e=>e.map(e=>({...e,x:e.x*t,s:e.s*n})),l={...i.janela,largura:i.janela.largura+r,altura:i.janela.altura+r/3,x:i.janela.x*t,s:hb(i.janela.s,n)};return{tipo:i.tipo,premios:c(i.premios),pedras:s(i.pedras),barras:s(i.barras),lisas:s(i.lisas),janela:l,passagens:[...o,{s:l.s,x:[l.x-l.largura/2,l.x+l.largura/2],y:[l.y-l.altura/2,l.y+l.altura/2]}],rotas:[c(i.rotas[0]),c(i.rotas[1])],fim:i.fim*n}}var _b=[!1,!0].flatMap(e=>[...[`baixo`,`meio`,`alto`].filter(t=>e||t!==`meio`).map(t=>({tipo:`altura`,fechada:e,baixo:`carga`,alto:`fila`,portao:t,ligacao:`aberta`})),...[`baixo`,`meio`].filter(t=>e||t!==`meio`).map(t=>({tipo:`altura`,fechada:e,baixo:`fila`,alto:`carga`,portao:t,ligacao:`aberta`}))]),vb=e=>e.tipo===`altura`&&e.alto===`carga`,yb=[`largo`,`centro`,`estreito`].map(e=>({tipo:`lado`,portao:e})),bb=[{nome:`inclinado`,abre:[[118,24,7],[-24,26,5],[205,16,.8]]},{nome:`ombro`,abre:[[32,15,7],[152,30,2.6],[215,18,1.8]]},{nome:`bico`,abre:[[112,30,6.5],[52,24,5],[-15,22,1.8]],bico:[82,8.5,6.4]},{nome:`gota`,abre:[[72,17,7.2],[214,24,4.6],[-28,16,1.2]]},{nome:`lapa`,abre:[[8,20,5.6],[168,15,4],[100,11,2.2]]},{nome:`degrau`,abre:[[146,13,6.8],[84,26,2.4],[-20,20,3]]},{nome:`orelha`,abre:[[50,12,6.6],[128,34,3.2],[196,14,3.4]]}];bb.length;var xb=-5,Sb=1.5,Cb=1.4,wb=e=>Math.abs(Math.sin(e*127.1+11.7)*43758.5453)%1;function Tb(e,t){let n=e.raio,[r,i,a]=[e.x[0],e.x[1],e.y[1]],o=e.y[0]<-99,s=o?xb:e.y[0],c=[(r+i)/2,o?Math.max(6,(a+4)/2):(s+a)/2],l=[],u=(e,t)=>{let n=Math.hypot(t[0]-e[0],t[1]-e[1]),r=Math.max(1,Math.round(n));if(n>.05)for(let n=0;n<r;n++)l.push([e[0]+(t[0]-e[0])*n/r,e[1]+(t[1]-e[1])*n/r])},d=(e,t,r)=>{let i=Math.max(6,Math.round(n*1.5));for(let a=0;a<i;a++)l.push([e+n*Math.cos(r+Math.PI/2*(a/i)),t+n*Math.sin(r+Math.PI/2*(a/i))])};return u([i,o?s:(s+a)/2],[i,a-n]),d(i-n,a-n,0),u([i-n,a],[r+n,a]),d(r+n,a-n,Math.PI/2),o?(u([r,a-n],[r,s]),l.push([r,s])):(u([r,a-n],[r,s+n]),d(r+n,s+n,Math.PI),u([r+n,s],[i-n,s]),d(i-n,s+n,Math.PI*1.5),u([i,s+n],[i,(s+a)/2]),l.push(l[0])),{volta:l.map(([n,r])=>[n<c[0]?n-t(e.beiras?.[0],r):n+t(e.beiras?.[1],r),r]),centro:c,aberto:o}}function Eb(e,t,n,r,i,a=1){let o=Math.floor(wb(t)*bb.length);n?.startsWith(bb[o].nome)&&(o=(o+1+Math.floor(wb(t+3)*(bb.length-1)))%bb.length);let s=bb[o],c=wb(t+1)<.5,{volta:l,centro:u,aberto:d}=Tb(e,i),[f,p]=u,m=e.y[1]-Math.max(0,e.y[0]),h=Math.max(.24,Math.min(1.1,Math.min(e.x[1]-e.x[0],m)/28))*a,g=wb(t+2)*6.28,_=(e,[t,n])=>{let r=Math.abs(e-t)%360;return r>180&&(r=360-r),Math.exp(-.5*(r/n)**2)},v=[],[y,b]=[0,0],x=l.reduce((e,t,n)=>e+(n?Math.hypot(t[0]-l[n-1][0],t[1]-l[n-1][1]):0),0),S=Math.round(x/Sb),C=(e,n)=>{let[i,o]=l[e],[u,m]=[l[Math.max(0,e-1)],l[Math.min(l.length-1,e+1)]],y=Math.hypot(m[0]-u[0],m[1]-u[1])||1,[b,S]=[(m[1]-u[1])/y,-(m[0]-u[0])/y],C=Math.atan2(o-p,i-f)*180/Math.PI,w=c?180-C:C,T=n/x*Math.PI*2,E=s.abre.reduce((e,t)=>e+t[2]*_(w,t),0)*h;s.bico&&(E=Math.max(0,E-s.bico[2]*h*_(w,s.bico)));let D=Math.max(3,Math.round(x/11)),O=Math.max(2,Math.round(x/26));E+=.3+Math.min(1,h*1.4)*(.42*(1+Math.sin(T*D+g+1.6*Math.sin(T*2+g)))+.4*(1+Math.sin(T*O+g*2)));let ee=Math.max(5,Math.round(x/6));E+=.32*(1+Math.sin(T*ee+g*3+.7*Math.sin(T*3+g)))+.1*(1+Math.sin(T*Math.round(ee*1.7)+g)),d&&(E+=3.4*a*Math.max(0,1-Math.max(0,o)/9)**2*(wb(t+(i<f?5:6))*.6+.5));let[k,A]=[i+b*E,o+S*E];d&&o<2&&(A=o),k=Math.max(-r,Math.min(r,k)),A>84&&(A=Math.max(o+.3,84+7*(1-Math.exp((84-A)/7)))),d||(A=Math.max(A,Math.min(o,Math.max(Cb,o-6)))),v.push({x:k,y:A,anda:n})};for(let e=0;e<l.length;e++)e&&(y+=Math.hypot(l[e][0]-l[e-1][0],l[e][1]-l[e-1][1])),(y>=b-1e-6||e===l.length-1)&&(e===l.length-1&&v.length>S-1&&y-v[v.length-1].anda<Sb*.6&&v.pop(),C(e,y),b=v.length*Sb);return d||(v[v.length-1]={...v[0],anda:x}),{nome:`${s.nome}${c?` ao contrário`:``}`,centro:u,nos:v,aberto:d}}function e8(e,t){let n=new Set([0,e.length-1]),r=(i,a)=>{let[o,s]=[t,-1],[c,l]=[e[a].x-e[i].x,e[a].y-e[i].y],u=c*c+l*l;for(let t=i+1;t<a;t++){let n=u>1e-6?Math.max(0,Math.min(1,((e[t].x-e[i].x)*c+(e[t].y-e[i].y)*l)/u)):0,r=Math.hypot(e[t].x-e[i].x-n*c,e[t].y-e[i].y-n*l);r>o&&([o,s]=[r,t])}s<0||(n.add(s),r(i,s),r(s,a))};return r(0,e.length-1),[...n].sort((e,t)=>e-t).map(t=>e[t])}function t8({nos:e},t,n){let r=!1;for(let i=0,a=e.length-1;i<e.length;a=i++){let[o,s]=[e[i],e[a]];o.y>n!=s.y>n&&t<(s.x-o.x)*(n-o.y)/(s.y-o.y)+o.x&&(r=!r)}return r}function n8({nos:e},t,n){let r=1/0;for(let i=1;i<e.length;i++){let[a,o]=[e[i-1],e[i]],[s,c]=[o.x-a.x,o.y-a.y],l=Math.max(0,Math.min(1,((t-a.x)*s+(n-a.y)*c)/(s*s+c*c||1)));r=Math.min(r,Math.hypot(t-a.x-l*s,n-a.y-l*c))}return r}var r8=[{lado:26,cima:44,baixo:34,espaco:80},{lado:20,cima:34,baixo:28,espaco:95},{lado:16,cima:28,baixo:24,espaco:110}],i8=15,a8=20,o8=48,s8=[1.38,1.5,1.5],c8=[1.12,1.25,1.25],l8=90,u8={espaco:95,meio:10,largo:20,ajuda:{meio:12.5,largo:29},pilares:[5,6,7],meia:3},d8={comeca:104,conduzo:{teto:16,pilares:[48,112,176,240],comprido:262},ajuda:{teto:22,pilares:[70,185],comprido:245},sai:28,pedras:[[[-15,0],[-1,15],[-15,1],[0,15]],[[-1,15],[-15,0],[0,15],[-15,1]],[[-6,6],[-30,-11],[-2,12],[-13,0]]]},f8={buraco:14,ajuda:27,espaco:145,carga:85,desvia:[-9,-5,5,9],sobe:[0,4,-4,0],grossa:4},p8={primeira:125,daGruta:30,cada:70,carga:75},m8={medidas:[[30,34],[26,29],[22,24]],ajuda:[38,37],reto:95,sobe:15,diagonal:125,retoDaAjuda:88,maisEspaco:[0,13,26],de:41,arranjos:[[`ds`,`ei`,`es`],[`ei`,`di`,`es`,`ds`],[`es`,`ds`,`ei`,`di`]],arranjosDaAjuda:[[`ds`,`es`,`ei`],[`ei`,`di`,`ds`,`es`],[`es`,`ei`,`di`,`ds`]]},h8={desce:60,sobe:10,aberto:[200,215,230],pedras:[206,232,258],argolas:{y:5.5,curva:11,naAjuda:7,quantos:4}},g8=[`ecdb`,`dbec`,`eceb`],_8=[[-12,12,-8],[-13,0,12],[8,-9,8]],v8=[[{lado:-1,de:74,ate:150,rampa:26},{lado:1,de:206,ate:268,rampa:27}],[{lado:-1,de:74,ate:144,rampa:26},{lado:-1,de:210,ate:270,rampa:27}],[{lado:-1,de:74,ate:160,rampa:27},{lado:1,de:74,ate:160,rampa:27}]],y8=[180,170,205],b8=[31,52],x8=[338,340,300],S8=(e,t=6)=>[e-t,e+t];function C8(e,t,n,r){let i=r8[n].lado*(r?s8[n]:1);return{s:S8(e),x:t<0?[-30,i-30]:[30-i,30],y:Q}}function w8(e,t,n){let r=r8[t].cima,i=n?r*(s8[t]-1)*.5:0,[a,o]=[o8-Math.min(6,i),o8+r+i];return{s:S8(e),x:Q,y:[a,o>=l8?Q[1]:o]}}var T8=(e,t,n)=>({s:S8(e),x:Q,y:[Q[0],r8[t].baixo*(n?c8[t]:1)]}),E8=e=>!e||e.x===Q||e.x[1]-e.x[0]>45?0:Math.sign(Math.round((e.x[0]+e.x[1])/4));function ex(e,t,n,r=0){let i=-6,a=n;return e.map((e,n)=>{let o=E8(a)*E8(e(0))<0,s=Math.max(t[n]??0,o&&a?r8.filter(e=>a.x[1]-a.x[0]<e.lado+1).length-1:0),c=a&&a.y[1]<99&&e(0).y[0]>0;return i+=Math.max(r,r8[s].espaco)+(o?20:c?i8:0),a=e(i)})}function tx({nome:e,lado:t,arranjo:n,apertos:r,ajuda:i,minimo:a=0,meia:o=u8.meia},s){let c=e=>i?Math.min(1,r[e]??0):r[e]??0,l=r.map((e,t)=>c(t));if(e===`frase`)return ex([...g8[n]].map((e,n)=>r=>e===`c`?w8(r,c(n),i):e===`b`?T8(r,c(n),i):C8(r,e===`e`?-t:t,c(n),i)),l,s,a);if(e===`cantos`){let e=-6,r=s?nx(s):{x:0,y:40};return m8[i?`arranjosDaAjuda`:`arranjos`][n].map((n,o)=>{let[s,l]=i?m8.ajuda:m8.medidas[c(o)],u={s:[0,0],x:(n[0]===`d`?1:-1)*t<0?[-30,s-30]:[30-s,30],y:n[1]===`s`?[m8.de,m8.de+l]:[Q[0],l]},d=nx(u),[f,p]=[Math.abs(d.x-r.x)>14,Math.abs(d.y-r.y)>14];return e+=(f&&p?Math.max(a,m8.diagonal):(i?Math.max(a,m8.retoDaAjuda):m8.reto)+(d.y-r.y>14?m8.sobe:0))+(i?0:m8.maisEspaco[c(o)]),r=d,{...u,s:S8(e)}})}if(e===`onda`)return ex([0,1,2].map(e=>t=>((e+n)%2==0?w8:T8)(t,c(e),i)),l,s,a);if(e===`frestas`)return ex(_8[n].map((e,n)=>r=>{let a=r8[c(n)].lado*(i?s8[c(n)]:1)/2;return{s:S8(r),x:[Math.max(-30,e*t-a),Math.min(30,e*t+a)],y:Q}}),l,s,a);if(e===`slalom`){let{meio:e,largo:r}=i?u8.ajuda:u8,c=r/2,l=(s?E8(s)*t>=0?0:20+(s.x[1]-s.x[0]<u8.largo?a8:0):-15)-6,[u,d,f]=[0,t>0?0:1,0];return Array.from({length:u8.pilares[n]},(n,r)=>{if(l+=Math.max(a,u8.espaco),o&&r%o===o-1)return{...(d++%2?T8:w8)(l,0,i),linha:f};let s=f=e*t*(u++%2?-1:1);return{s:S8(l),x:[s-c,s+c],y:Q}})}if(e===`rasante`){let{teto:e,pilares:r,comprido:a}=d8[i?`ajuda`:`conduzo`],o=[Q[0],e];return[{s:[d8.comeca,d8.comeca+8],x:Q,y:o},...r.flatMap((e,r)=>{let[i,a]=d8.pedras[n][r],[s,c]=t>0?[i,a]:[-a,-i];return[{s:S8(d8.comeca+e,4),x:[-30,s],y:o},{s:S8(d8.comeca+e,4),x:[c,30],y:o}]}),{s:[d8.comeca+a-8,d8.comeca+a],x:Q,y:o}]}if(e===`racha`){let e=nx(s),t=f8.desvia[n]*(i?1.25:1),r=(i?f8.ajuda:f8.buraco)/2,a=Math.max(-19,Math.min(19,e.x+t*(Math.abs(e.x)>10?-Math.sign(e.x*t):1))),o=Math.max(24,Math.min(56,e.y+f8.sobe[n]));return[{s:S8(f8.espaco-6,f8.grossa),x:[a-r,a+r],y:[o-r,o+r]}]}return e===`fila`?[C8((n?p8.cada:Math.max(a,p8.primeira)+(s&&s.y[1]<26?p8.daGruta:0))-6,t,0,i)]:e===`parede`?[...E6(S8(y8[n]),b8),C8(x8[n],v8[n].at(-1).lado*t,c(0),i)]:[]}function nx(e){let t=([e,t])=>(e+t)/2;return e?{x:e.x===Q?e.linha??0:e.x[0]<=-30?Math.max(t(e.x),e.x[1]-8):e.x[1]>=30?Math.min(t(e.x),e.x[0]+8):t(e.x),y:e.y===Q?40:e.y[0]<-99?e.y[1]-Math.min(9,e.y[1]/2):e.y[1]>99?e.y[0]+9:t(e.y)}:{x:0,y:40}}function rx(e){return e.map((t,n)=>{let r=nx(t),i=t=>[e[n-1],e[n+1]].filter(e=>e&&t(e)).map(nx);if(t.x===Q){let e=i(e=>e.x!==Q);e.length&&(r.x=e.reduce((e,t)=>e+t.x,0)/e.length)}return{...r,s:(t.s[0]+t.s[1])/2}})}function ix(e,t,n){let{nome:r,lado:i,arranjo:a,apertos:o}=e;if(r===`racha`){let[e,r]=[nx(n),nx(t[0])];return[{tipo:`carga`,s:t[0].s[0]-f8.carga,x:e.x+(r.x-e.x)*.45,y:e.y+(r.y-e.y)*.45}]}if(r===`fila`)return a?[]:[{tipo:`carga`,s:t[0].s[0]-p8.carga,x:i*9,y:nx(n).y*.8+8}];if(r===`rasante`){let{pilares:t,teto:n}=d8[e.ajuda?`ajuda`:`conduzo`],[r,o]=[d8.pedras[a][0],d8.pedras[a][1]],s=((r[0]+r[1])/2+(o[0]+o[1])/2)/2;return[{tipo:`premio`,s:d8.comeca+(t[0]+t[1])/2,x:s*i,y:Math.min(6,n/2)}]}if(![`frase`,`slalom`,`onda`,`frestas`,`cantos`].includes(r))return[];let s=rx(t),c=[],l=r===`slalom`||r===`frase`&&o.every(e=>e===0);s.forEach((e,t)=>{let n=s[t-1];if(!n)return;let i=e.s-n.s;(r===`slalom`?t%2==0:r!==`cantos`&&!(l||i>100))||c.push({tipo:`premio`,s:(e.s+n.s)/2,x:(e.x+n.x)/2,y:(e.y+n.y)/2,vai:[(e.x-n.x)/i,(e.y-n.y)/i]})});let u=Math.max(...t.map((e,t)=>o[t]??0));if(r!==`slalom`&&u>0){let e=t.findIndex((e,t)=>(o[t]??0)===u);c.push({tipo:`carga`,...s[e]})}return c}var ax={teto:90,parede:95},ox=[-4,10,26,44,62,80,96],sx={avanca:[[0,1.6,3,2.4,.8,0,.6],[1.6,0,.6,2.4,3,1.4,0]],inclinada:[[5,4.4,3.4,2.2,1.1,.3,0],[4,3.6,3,2.1,1.2,.4,0]],cintura:[[.4,2.2,4,3.4,1.4,.3,0],[.8,3,3.8,2.6,1,.2,0]],tocam:[[4.6,3.8,2.6,1.2,0,0,0],[3.8,3.2,2.2,1,0,0,0]]},cx=[`inclinada`,`cintura`,`tocam`],lx={sobe:2,raio:16},ux=(e,t)=>{let n=Math.max(0,Math.abs(e)-(30-lx.raio));return t+lx.sobe-lx.raio+Math.sqrt(Math.max(0,lx.raio**2-n**2))},dx=(e,t)=>Eb({s:[0,9],x:[-30,30],y:[-999,e+lx.sobe],raio:lx.raio},t*13,void 0,31,Sx,.55);function fx(e,t,n){let r=Math.min(2.2,n*.17),i=Math.max(0,Math.min(1,(e-.5)/Math.max(1,t-2)));return r*Math.sin(Math.PI*i**.8)**.8}var px={de:21,alto:6},mx=e=>px.alto*Math.max(0,Math.min(1,(Math.abs(e)-px.de)/(30-px.de)))**2,hx=[[25.6,1.5],[28,3.6]],gx=[[.45,.97],[.78,.8],[1,.5]];function _x(e,t,n){let r=Math.min(4.8,n*.2),i=Math.min(1,Math.abs(e-6*Math.sin(t*1.7))/27),a=5*Math.max(0,(Math.min(30,Math.abs(e))-21)/9)**2;return Math.max(0,r*(1-i**2.2)*(.84+.16*Math.sin(e*.33+t)))-a}var vx={recua:2.2,alto:6},yx=e=>vx.recua*(1-Math.max(0,1-Math.max(0,e)/vx.alto)**2),bx={funda:14,canto:16};function xx(e){let t=Math.max(0,Math.min(1,(Math.abs(e)-30+bx.canto)/bx.canto));return bx.funda*Math.sqrt(1-t*t)+(1-t)*(1.5*Math.sin(e*.27+1)+.7*Math.sin(e*.63))}function Sx(e,t){if(!e)return 0;let n=Math.max(0,Math.min(ox.length-2,ox.findIndex(e=>e>t)-1)),r=Math.max(0,Math.min(1,(t-ox[n])/(ox[n+1]-ox[n])));return e[n]+(e[n+1]-e[n])*r}var Cx=([e,t],n,r=0)=>{let i=(t-e)*(n-1);return r<0?[e,t+i]:r>0?[e-i,t]:[e-i/2,t+i/2]},wx=1.06,Tx=(e,t)=>.36*Math.min(e[1]-e[0],t[1]-Math.max(0,t[0]));function Ex(e,t,n,r){let i=r;return e5(e,t,n).map((t,r)=>{if(!t.raio)return t;let a=Eb(t,n*13+r*5,i,31,Sx,e===`racha`?1.25:1);return i=a.nome,{...t,contorno:a}})}function e5(e,t,n){return t.map((r,i)=>{if(e===`racha`){let[e,t]=[Cx(r.x,8/7),Cx(r.y,8/7)];return{...r,x:e,y:t,raio:(e[1]-e[0])/2}}if(e===`cantos`||e===`cena`&&i===t.length-1){let e=Cx(r.x,wx,r.x[0]<=-30?-1:+(r.x[1]>=30)),t=r.y[0]<-99?[r.y[0],r.y[1]*wx]:Cx(r.y,wx);return{...r,x:e,y:t,raio:Tx(e,t)}}if(r.x===Q||e===`rasante`||e===`cena`)return r;let a=e===`frestas`?cx[(n+i)%3]:`avanca`,[o,s]=sx[a],c=(n+i)%2?[o,s]:[s,o];return a===`tocam`?{...r,y:[r.y[0],86],raio:Math.min(12,(r.x[1]-r.x[0])/2),beiras:c}:{...r,beiras:c}})}var t5={conduzo:{cada:58,linha:9},ajuda:{cada:66,linha:7},folga:6,larga:[15,18,13,20],topos:[6,9,7.5,5.5,8.5],argola:{conduzo:7,ajuda:9}},n5={longo:20,largo:4,alto:1.1};function r5(e,t,n,r){let{cada:i,linha:a}=t5[e?`ajuda`:`conduzo`],o=Math.floor((h8.pedras[n]-20)/i)+1,s=h8.desce+(h8.pedras[n]-(o-1)*i)/2,c=1+r%(o-1),l=Array.from({length:o},(e,n)=>{let o=n%2?-t:t,l=s+n*i,u=o*(a-t5.folga),d=u-o*t5.larga[(r+n)%t5.larga.length],f=o>0?[d,u]:[u,d],p=[l-4,l+4];if(n===c)return{tipo:`areia`,s:p,x:f,topo:n5.alto,alto:0,linha:o*a,vaos:[]};let m=t5.topos[(r+n)%t5.topos.length];return{tipo:`pedra`,s:p,x:f,topo:m,alto:m+2.5,linha:o*a,vaos:[{s:p,x:[-30,f[0]],y:Q},{s:p,x:[f[1],30],y:Q}].filter(e=>e.x[1]-e.x[0]>8)}}),u=l.slice(1).map((e,t)=>{let n=l[t];return{tipo:`premio`,s:(n.s[0]+e.s[1])/2,x:(n.linha+e.linha)/2,y:h8.argolas.y,vai:[(e.linha-n.linha)/i,0]}}),d=l[o-1];return u.push({tipo:`premio`,s:d.s[1]+30,x:d.linha/2,y:9,vai:[-d.linha/90,.15]}),{soltas:l,premios:u}}function i5(e,t,n){let{y:r,quantos:i}=h8.argolas,a=e?h8.argolas.naAjuda:h8.argolas.curva,o=h8.aberto[n],s=e=>t*a*Math.sin(e*Math.PI*(n===1?1:2));return Array.from({length:i},(e,t)=>{let n=(t+.35)/(i-.45);return{tipo:`premio`,s:h8.desce+n*o,x:s(n),y:r,vai:[(s(n+.01)-s(n-.01))/(.02*o),0]}})}function a5(e,t,n){let r=n%2?1:-1;return t.slice(1).map((t,i)=>{let a=i===0?r:-r,o=t.x+a*t5.argola[e?`ajuda`:`conduzo`],s=nv(o+a*t5.larga[(n+i)%t5.larga.length],-29,29),c=a>0?[o,s]:[s,o],l=[t.s-4,t.s+4],u=t5.topos[(n+i)%t5.topos.length];return{tipo:`pedra`,s:l,x:c,topo:u,alto:u+2.5,linha:t.x,vaos:[{s:l,x:[-30,c[0]],y:Q},{s:l,x:[c[1],30],y:Q}].filter(e=>e.x[1]-e.x[0]>8)}})}var o5={cada:[250,600],longo:[30,70],entra:[4.5,8],alto:1},s5=[e=>Math.sin(Math.PI*e)**1.4,e=>Math.sin(Math.PI*e**1.9)**1.6,e=>Math.sin(Math.PI*e)**.9*(.62+.38*Math.cos(e*Math.PI*4+.6)),e=>.32*Math.sin(Math.PI*e)+.68*Math.exp(-(((e-.3)/.13)**2))*Math.sin(Math.PI*e)],c5=(e,t)=>{let n=(t-e.s)/e.longo;return n<=0||n>=1?0:e.entra*s5[e.forma](e.virada?1-n:n)};function l5(e,t){let n=Math.sin(e*12.9898+t*78.233)*43758.5453;return n-Math.floor(n)}var u5={conduzo:{em:[138,197,256],meio:6},ajuda:{em:[150,245],meio:7},larga:9,grossa:3.5,acima:34},d5=(e,t)=>e%2?-t:t;function f5(e,t,n,r=-1){let{em:i,meio:a}=u5[e?`ajuda`:`conduzo`];return i.map((e,i)=>{let o=d5(i,t),s=n(e),[c,l]=[s+o*a,s+o*(a+u5.larga)],u=o>0?[c,l]:[l,c],d=[e-u5.grossa,e+u5.grossa];return{tipo:`coluna`,rachada:i===r,s:d,x:u,topo:0,alto:1/0,linha:s-o*2,vaos:[{s:d,x:[-40,u[0]],y:Q},{s:d,x:[u[1],40],y:Q}].filter(e=>e.x[1]-e.x[0]>8)}})}var p5={conduzo:{cada:84,quantas:4},ajuda:{cada:90,quantas:3},comeca:104,meio:9,pe:7,grossa:5,fino:1.5,linha:6,topo:97,sai:6,margem:{de:25.5,pe:4.2,grossa:3.6,solta:5}},m5=e=>{let{cada:t,quantas:n}=p5[e?`ajuda`:`conduzo`];return p5.comeca+(n-1)*t+p5.grossa+p5.sai},h5=(e,t)=>p5.fino*Z(.5,9,e)*(.88+.12*Math.sin(e*.11+t));function g5(e,t,n=-1){let{cada:r,quantas:i}=p5[e?`ajuda`:`conduzo`],a=Array.from({length:i},(e,i)=>{let a=d5(i,t),o=[p5.comeca+i*r-p5.grossa,p5.comeca+i*r+p5.grossa],s=[a*p5.meio-p5.pe,a*p5.meio+p5.pe];return{tipo:`pilar`,rachada:i===n,s:o,x:s,topo:p5.topo,alto:1/0,linha:-a*p5.linha,vaos:[{s:o,x:[-30,s[0]],y:Q},{s:o,x:[s[1],30],y:Q}]}}),o=a.slice(1).map((e,t)=>{let n=a[t];return{tipo:`premio`,s:(n.s[0]+e.s[1])/2,x:(n.linha+e.linha)/2,y:h8.argolas.y,vai:[(e.linha-n.linha)/r,0]}}),{de:s,pe:c,grossa:l,solta:u}=p5.margem,d=a.slice(1).flatMap((e,n)=>[-1,1].map(i=>{let o=(a[n].s[0]+e.s[1])/2+i*u,d=i*d5(n,t)*(s+1.6*Math.sin(n*2.4+i)),[f,p]=[[o-l,o+l],[d-c,d+c]],m=.5+i*u/r,h=a[n].linha*(1-m)+e.linha*m;return{tipo:`pilar`,margem:!0,caminho:[{s:f,x:[h-8,h+8],y:Q}],s:f,x:p,topo:p5.topo,alto:1/0,linha:e.linha,vaos:[{s:f,x:[-30,p[0]],y:Q},{s:f,x:[p[1],30],y:Q}].filter(e=>e.x[1]-e.x[0]>8)}}));return{soltas:[...a,...d].sort((e,t)=>e.s[0]-t.s[0]),premios:o}}function _5(e,t,n,r){let{em:i}=u5[e?`ajuda`:`conduzo`],[a,o]=[i[0],i[i.length-1]],s=(i.length-1)*Math.PI;return[0,1,2,3].map(e=>{let i=a+(o-a)*e/3,c=Math.PI+s*e/3;return{tipo:`carga`,s:i,x:n(i)+t*6*Math.cos(c),y:r(i)+6*Math.sin(c),vai:[0,r(i+.5)-r(i-.5)]}})}var v5={entra:1,cede:.6,empurra:.3,sopro:.15},y5={sopro:{fora:5,meia:4.5,longo:64,vira:28,carga:.3,acelera:16,ate:70,leva:.6},queda:{mar:{de:46,ate:206,abre:6},borda:{de:50,ate:236,abre:7},meia:4.5,acelera:7,ate:74},salto:2.1,guaras:[.2,.42,.64]},b5=e=>u5[e.ajuda?`ajuda`:`conduzo`].em,x5=(e,t)=>b5(e).findIndex(e=>Math.abs(t-e)<Math.min(y5.sopro.longo,70)/2);function S5(e,t){if(!e.vestida)return null;if(e.nome===`vento`){let n=b5(e),{fora:r,vira:i,longo:a}=y5.sopro,o=-d5(0,e.lado);for(let r=1;r<n.length;r++){let a=(n[r-1]+n[r])/2;o+=(-d5(r,e.lado)-o)*Z(a-i,a+i,t)}let[s,c]=[n[0]-a/2,n[n.length-1]+a/2];return{x:uw(t,e.lado,e.arranjo)+o*r,vale:Z(s-14,s,t)*Z(c+14,c,t)}}if(e.nome!==`mar`&&e.nome!==`borda`)return null;let{de:n,ate:r,abre:i}=y5.queda[e.nome],a=nv((t-n)/(r-n),0,1);return{x:e.lado*i*Math.sin(a*Math.PI*2)*(1-.15*a),vale:Z(n-12,n,t)*Z(r,r-14,t)}}function C5(e,t,n){let r=S5(e,t);if(!r)return 0;let i=e.nome===`vento`?y5.sopro.meia:y5.queda.meia;return r.vale*Z(i,i*.6,Math.abs(n-r.x))}var w5={conduzo:{comeca:12,chega:30,em:4e3,degrau:3},ajuda:{comeca:4,chega:16,em:8e3,degrau:1.5},premios:5},T5=class{ajuda=!1;premios=0;degraus=0;cresce;constructor(e=!0){this.cresce=e}get faixa(){return this.cresce?w5[this.ajuda?`ajuda`:`conduzo`]:{...w5.conduzo,comeca:0,chega:18}}base(e){let{comeca:t,chega:n,em:r}=this.faixa;return this.cresce?t+(n-t)*Math.min(1,Math.max(0,e)/r):0}mais(e){let{comeca:t,chega:n,degrau:r}=this.faixa;return Math.min(n,Math.max(t,this.base(e)+this.degraus*r))}pegarPremio(e){return++this.premios%w5.premios||this.mais(e)>=this.faixa.chega?!1:(this.degraus++,!0)}bater(e){let{comeca:t,chega:n,degrau:r}=this.faixa,i=this.base(e);this.degraus=Math.max((t-i)/r,Math.min(this.degraus,(n-i)/r)-1)}},E5={vazio:94,muda:14,escada:[.3,.8],pouco:24,folga:34,entra:10,ponte:[24,34],saida:[24,42],teto:56};function e7(e,t){let n=e.filter(e=>e.tipo===`premio`&&!e.leve),r=e=>t===`aberto`?e!==2:(t===`pedras`?n.length-1-e:e)%2==0;return e.filter(e=>!n.includes(e)||r(n.indexOf(e)))}var t7=[[`até 15 m`,3,15],[`15 a 50 m`,15,50],[`acima de 50 m`,50,84]],n7=[`largada`,`respiro`,`vento`,`borda`,`mar`];function r7(e,t){let[,n,r]=t7[t],i=[],a=(e,t)=>t>n+1&&e<r-1,o=[...e.passagens,...e.extras];for(let e of new Set(o.map(e=>e.s[0]))){let t=o.filter(t=>t.s[0]===e);[-24.5,-11,0,11,24.5].some(e=>[.15,.5,.85].some(i=>{let a=n+(r-n)*i;return!t.some(t=>e>t.x[0]&&e<t.x[1]&&a>t.y[0]&&a<t.y[1])}))&&i.push(t[0].s)}for(let t of e.soltas)(t.tipo===`pilar`||t.tipo===`pedra`&&a(0,t.topo))&&i.push(t.s);for(let t of e.lajes)i.push([t.de-t.rampa,t.ate]);for(let t of[...e.cena?.pedras??[],...e.cena?.barras??[]])a(t.y[0],t.y[1])&&i.push(t.s);if(e.ceu&&a(e.ceu.y-e.ceu.ry-17,99)&&i.push(e.ceu.s),e.nome===`rasante`){let{teto:t,comprido:n}=d8[e.ajuda?`ajuda`:`conduzo`];r>t&&i.push([d8.comeca,d8.comeca+n])}for(let t of e.premios)t.y>n-4&&t.y<r+4&&i.push([t.s,t.s]);return i}function i7(e,t){return t7.map((n,r)=>{let i=t[r],a=[0,0];for(let[t,n]of[...r7(e,r),[e.comprido,e.comprido]].sort((e,t)=>e[0]-t[0]))t-i>a[1]-a[0]&&(a=[i,t]),i=Math.max(i,n);return a})}var a7=(e,t)=>t7.map((n,r)=>Math.max(t[r],...r7(e,r).map(e=>e[1]))-e.comprido);function o7(e){if(!e)return{x:0,y:40};if(e.nome===`aberto`||e.nome===`pedras`)return{x:e.premios.filter(e=>e.y<14).at(-1)?.x??0,y:h8.argolas.y};if(e.nome===`rasante`)return{x:0,y:7};if(n7.includes(e.nome))return{x:0,y:40};let t=e.retas.filter(e=>e.x!==Q).at(-1);return{x:t?nx(t).x:0,y:nx(e.retas.at(-1)).y}}function s7(e,t,n){if(n7.includes(e.nome)||e.nome===`cena`||e.nome===`racha`)return e.premios;let r=e.nome===`aberto`||e.nome===`pedras`,i=e.premios.find(e=>e.tipo===`premio`&&e.y<14),a=r?{x:i?.x??0,y:h8.argolas.y}:e.nome===`rasante`?{x:0,y:8}:nx(t[0]),o=r?h8.desce+26:t[0]?.s[0]??0;return Math.abs(a.y-n.y)<E5.muda||o<66?e.premios:[...(Math.abs(a.y-n.y)<E5.pouco?[.55]:e.nome===`fila`?[.1,E5.escada[1]]:E5.escada).map(e=>{let t=e*e*(3-2*e);return{tipo:`premio`,s:o*e,x:n.x+(a.x-n.x)*t,y:n.y+(a.y-n.y)*t,leve:!0,vai:[(a.x-n.x)*6*e*(1-e)/o,(a.y-n.y)*6*e*(1-e)/o]}}),...e.premios.filter(e=>e.tipo!==`premio`||e.s>o*.9+22||e.y>40)]}function c7(e){let t=(e,t,n=0)=>({tipo:`premio`,leve:!0,s:e,x:0,y:t,vai:[0,n]}),n=e.ajuda?3:0;if(e.ceu){let r=[e.ceu.s[1]+42,e.ceu.s[1]+52];return{extras:[{s:r,x:Q,y:[Q[0],E5.saida[0]+n]},{s:r,x:Q,y:[E5.saida[1],Q[1]]}],premios:e.ceu.furo?[]:[t(r[0]+5,E5.saida[1]+9,-.3)]}}let[r,i]=E5.ponte,a=e=>[{s:[e-5,e+5],x:Q,y:[Q[0],r+n]},{s:[e-5,e+5],x:Q,y:[i+n,Q[1]]}],o=e=>[{s:[e-5,e+5],x:Q,y:[Q[0],E5.teto+n]}],s=e.comprido/300,c=[...o(74*s),...a(146*s),...o(218*s)];return e.comprido>285&&c.push(...a(284*s)),{extras:c,premios:[t(110*s,45),t(182*s,43,-.3)]}}function l7(e,t){let n=Math.max(1,Math.min(2,Math.round(e.comprido/40))),r={x:0,y:40},i=8*(t.x>1?-1:t.x<-1?1:e.lado),a=e=>({x:t.x*(1-Z(0,1,e))+r.x*e+i*Math.sin(Math.PI*e)**2,y:t.y+(r.y-t.y)*Z(0,1,e)+2.5*Math.sin(Math.PI*e)});return Array.from({length:n},(t,r)=>{let i=(r+.7)/(n+.4),[o,s]=[a(i),a(i+.01)],c=.01*e.comprido;return{tipo:`premio`,leve:!0,s:i*e.comprido,x:o.x,y:o.y,vai:[(s.x-o.x)/c,(s.y-o.y)/c]}})}function u7(e,t,n,r){if(e.nome===`respiro`)return{extras:[],premios:[...e.premios,...l7(e,n)]};if(n7.includes(e.nome))return{extras:[],premios:e.premios};let i=s7(e,t,n),a=[];if(e.nome===`aberto`||e.nome===`pedras`){let t=c7(e);a=t.extras,i=[...i,...t.premios]}if(e.nome===`cena`)return{extras:a,premios:i};for(let t=0;t<9;t++){let o=i7({...e,extras:a,premios:i},r).filter(e=>e[1]-e[0]>E5.vazio).sort((e,t)=>t[1]-t[0]-(e[1]-e[0]));if(!o.length)break;let s=[...[...e.passagens,...a].map(e=>e.s),...e.soltas.filter(e=>e.tipo===`pilar`).map(e=>e.s),...e.lajes.map(e=>[e.de-e.rampa,e.ate]),...e.ceu?[e.ceu.s]:[]].sort((e,t)=>e[0]-t[0]),[c,l,u]=[0,0,0];for(let[t,n]of o){let r=0;for(let[i,a]of[...s,[e.comprido+60,e.comprido+60]]){let[o,s]=[Math.max(r,t),Math.min(i,n)],d=Math.max(r+E5.folga,Math.min(i-E5.folga,(o+s)/2));i-r>=E5.folga*2&&s-o>c&&d>12&&d<e.comprido-8&&([c,l,u]=[s-o,d,i]),r=Math.max(r,a)}if(c)break}if(!c)break;let d=[...e.passagens].filter(e=>e.x!==Q).sort((e,t)=>e.s[0]-t.s[0]),f=d.filter(e=>e.s[1]<l).at(-1),p=e=>Math.abs(e)>6?Math.sign(e):0,[m,h]=[p(f?nx(f).x:n.x),p(nx(d.find(e=>e.s[0]>l)).x)],g=m*h<0||l<66;g&&(l=Math.max(l,Math.min(u-E5.folga,e.comprido-9)));let _=-(h||m||(t%2?1:-1)*e.lado),v=E5.entra-(g?4:e.ajuda?2:0)+Math.round(l)%3;a.push({s:[l-5,l+5],x:_<0?[v-30,30]:[-30,30-v],y:Q})}return{extras:a,premios:i}}var d7={desde:600,cada:600,entra:96,sai:56,longo:[90,138],y:66,rx:13,ry:10,ajuda:{rx:15,ry:11},curva:6,boca:4.5,funil:14},f7=e=>e.costelas.length?e.costelas:[e],p7=9;function m7(e,t,n,r,i){let a=r===`furo`,{entra:o,sai:s,longo:c,y:l}=d7,{rx:u,ry:d}=n?d7.ajuda:d7,f=Math.floor(Math.max(a?117:c[0],Math.min(c[1],e-o-s))/9)*9,p=[o,o+f],m=(e,t)=>[o+e,o+e+t],h=t>0?[45,90]:[90,135],g=(e,t)=>({s:m(e,t),a:h}),_={lado:t,y:l,rx:u,ry:d,semente:i,furo:null,janelas:[],torce:[0,0],costelas:[]};if(r===`costelas`){let e=f>=108?5:4,t=Array.from({length:e},(t,n)=>{let r=o+n*(f-p7)/(e-1),a=e=>Math.abs(Math.sin(i*12.9+n*78.2+e*37.7)*437.5)%1;return{..._,lado:0,s:[r,r+p7],rx:u+2.5*a(1),ry:d+2*a(2),semente:i*3+n*1.7,torce:[(a(3)-.5)*.24,(a(4)-.5)*.3]}});return{..._,lado:0,s:p,costelas:t}}return{..._,s:p,furo:a?{s:m(27,72),a:[202.5,337.5]}:null,janelas:a?[g(9,9)]:[g(27,18),g(f-36,18)]}}var h7=(e,t)=>e.lado*d7.curva*Math.sin(Math.PI*Math.max(0,Math.min(1,(t-e.s[0])/(e.s[1]-e.s[0])))),g7=(e,t)=>d7.boca*Math.max(0,1-Math.min(t-e.s[0],e.s[1]-t)/d7.funil)**2;function _7(e,t,n){let r=n*Math.PI/180,[i,a]=[Math.cos(r),Math.sin(r)],o=.9+.5*Math.sin(2*r+t*.05+e.semente)+.4*Math.sin(3*r-t*.085+e.semente*2),s=Math.max(0,o)+g7(e,t),c=(Math.abs(i)**2.5+Math.abs(a)**2.5)**-.4;return[h7(e,t)+i*c*(e.rx+s),e.y+a*c*(e.ry+s)]}var v7=33;function y7(e,t,n){let r=n*Math.PI/180,[i,a]=[Math.cos(r),Math.sin(r)],o=Math.abs(i),s=h7(e,t),c=(13+(e.furo&&a<0?2:0))*Math.min(1,o/.75),l=e.furo&&a<0?Math.max(0,1-Math.max(0,e.furo.s[0]-t,t-e.furo.s[1])/9):0,[u,d]=[.75+.18*l,.95+.04*l],f=Math.max(0,Math.min(1,(o-u)/(d-u))),p=(s+Math.sign(i)*c)*(1-f)+Math.sign(i)*v7*f,m=(Math.abs(p)/30)**2.4,h=1.1*Math.sin(t*.07+p*.12+e.semente)+.7*Math.sin(t*.15-p*.2+e.semente*3),[g,_]=e.s[1]-e.s[0]<=p7?[4,5]:[6.5,13],v=a>0?e.y+e.ry+7+5*m+h:e.y-e.ry-g-_*m+h,y=o>.95?Math.abs(a)/.3123:1;return[p,e.y+(v-e.y)*y]}var b7=e=>e*e*(3-2*e),x7=e=>[...e.janelas,...e.furo?[e.furo]:[]],S7=1.33;function C7(e,t,n){for(let r of x7(e)){let[i,a,o,s]=[(r.s[0]+r.s[1])/2,(r.a[0]+r.a[1])/2,(r.s[1]-r.s[0])/2,(r.a[1]-r.a[0])/2],[c,l]=[(t-i)/o,(n-a)/s],u=Math.max(Math.abs(c),Math.abs(l));if(u>=S7||u<1e-6)continue;let d=Math.atan2(l,c),f=1+(u/Math.hypot(c,l)*(1+.07*Math.sin(3*d+e.semente)+.05*Math.sin(5*d+e.semente*2))-1)*(1-b7(Math.max(0,Math.min(1,(u-1)/.33000000000000007))));return[i+c*f*o,a+l*f*s]}return[t,n]}var w7=(e,t,n)=>x7(e).some(e=>t>e.s[0]&&t<e.s[1]&&n>e.a[0]&&n<e.a[1]);function T7(e,t,n,r){let i=(t,n,r)=>{let[i,a]=C7(e,n,r),[o,s]=t(e,i,a);return{x:o,y:s,s:i+e.torce[0]*Math.max(-20,Math.min(20,o))+e.torce[1]*(s-e.y)}},a=t.map(e=>n.map(t=>i(_7,e,t))),o=t.map(t=>n.map(n=>{let r=i(y7,t,n);if(!e.furo)return r;let[a,o]=e.furo.s,s=Math.max(0,1-Math.max(0,r.s-o)/18)*+(n>180);return{...r,s:r.s+7*s*b7(Math.max(0,Math.min(1,(r.s-(a+o)/2)/((o-a)/2))))}}));return{dentro:a,fora:o,boca:i=>{let[s,c]=i?[t.length-1,1]:[0,-1];return r.map(r=>n.map((n,i)=>{let[l,u]=[a[s][i],o[s][i]],d=(1-Math.cos(r*Math.PI))/2,f=l.x+(u.x-l.x)*d,p=Math.max(0,Math.min(1,(Math.abs(f)-19)/12))**2,m=3.2*Math.sin(r*Math.PI)+1.3*Math.sin(r*Math.PI)*Math.sin(i*.9+e.semente);return{x:f,y:l.y+(u.y-l.y)*d,s:t[s]+c*(m+9*p*Math.sin(r*Math.PI)**.5)}}))}}}var E7=(e,t=e.s[0])=>e9(e).map(e=>({...e,s:[t-3,t+5]})),e9=e=>[{s:e.s,x:[-e.rx,e.rx],y:[e.y-e.ry,e.y+e.ry],raio:e.ry},{s:e.s,x:[-15,15],y:[-99,e.y-e.ry-12]},{s:e.s,x:[-22,22],y:[-99,e.y-e.ry-16]},{s:e.s,x:Q,y:[-99,e.y-e.ry-21]}];function t9(e){let t=(t,n,r=[0,0])=>({tipo:`premio`,leve:!0,s:t,x:h7(e,t),y:n,vai:r}),n=e.s[0];if(e.costelas.length)return[t((e.costelas[0].s[0]+e.costelas[0].s[1])/2,e.y)];if(!e.furo)return[t(n+8,e.y)];let r=e.furo.s[0];return[t(n+8,e.y),t(r+25,e.y-7,[0,-.8]),t(r+53,e.y-32,[0,-.95])]}var n9={largas:[.92,.2],apertadas:[0,.25],dificilEm:4e3,apertadasSeguidas:2,surpresa:.3,blocos:{frase:{peso:1,de:0},slalom:{peso:1.8,de:0},cantos:{peso:1.9,de:600},onda:{peso:.8,de:0},frestas:{peso:.8,de:350},parede:{peso:.6,de:350},cena:{peso:2.6,de:0},colunas:{peso:4.8,de:600}},longeDoIgual:3,blocosAntesDaCena:2,agua:{primeira:[700,1200],cada:[900,980]},rachada:[500,700],fila:{primeira:[1200,1600],cada:[1300,1700],pedras:[3,5]},respiroCada:45,normaisAntes:1,grande:[1500,4200]},r9=Object.keys(n9.blocos),i9=[`rasante`,`aberto`,`pedras`],a9=[`vento`,`borda`,`mar`],o9=[`frase`,`slalom`,`onda`,`cantos`,`frestas`,`parede`],s9=[...o9,`cena`,`colunas`,`aberto`,`pedras`,`rasante`],c9=(e,t)=>e===`slalom`||e===`frestas`||e===`colunas`?`lado`:e===`onda`||e===`frase`?`altura`:e===`cantos`?`canto`:e===`parede`?`raspar`:i9.includes(e)?`agua`:e===`cena`?t?.tipo===`lado`?`lado`:`altura`:null;function l9(e){let t=e>>>0,n=()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),(((e^=e+Math.imul(e^e>>>7,e|61))^e>>>14)>>>0)/2**32},r=n9,i=e=>e[Math.floor(n()*e.length)],a=()=>n()<.5?1:-1,o=[],s=null,c=``,l=0,u=r.agua.primeira[0]+n()*(r.agua.primeira[1]-r.agua.primeira[0]),d=``,f=0,p=!1,m=!0,h=r.rachada[0],g=r.fila.primeira[0]+n()*(r.fila.primeira[1]-r.fila.primeira[0]),_=0,v=r.grande[0],y={em:0,tempo:0},b=0,x=0,S={altura:``,lado:``},C=[],w=(e,t,i)=>{let a=Math.min(1,t/r.dificilEm),o=(r.apertadas[0]+(r.apertadas[1]-r.apertadas[0])*a)*1.25;return Array.from({length:e},()=>{let e=n()<i?0:f<r.apertadasSeguidas&&n()<o/Math.max(.01,1-i)?2:1;return f=e===2?f+1:0,e})},T=e=>r.largas[0]+(r.largas[1]-r.largas[0])*Math.min(1,e/r.dificilEm),E=e=>{p=!p&&l>2&&n()<r.surpresa;let t=T(e);return(m=e<200||!m&&n()<2*t)&&(f=0),{nome:`frase`,lado:p||e<200?a():1,arranjo:p?2:n()<.5?0:1,apertos:m?[0,0,0,0]:w(4,e,Math.max(0,t*2-1))}},D=()=>{let e;if(b++%2==0){let t=x>=r.normaisAntes&&n()<.5,a=n()<.7,o=_b.filter(e=>e.portao!==S.altura&&e.fechada===a),s=o.filter(e=>vb(e)===t);e=i(s.length?s:o.filter(e=>!vb(e))),x++}else e=i(yb.filter(e=>e.portao!==S.lado));return S[e.tipo]=e.portao,{nome:`cena`,lado:a(),arranjo:0,apertos:[],cena:e}},O=(e,t)=>{if(e===`cena`)return D();if(e===`frase`)return E(t);let r=Math.floor(n()*(e===`onda`?2:3));return e===`slalom`||e===`colunas`?{nome:e,lado:a(),arranjo:r,apertos:[]}:e===`cantos`?{nome:e,lado:a(),arranjo:r,apertos:[...w(1,t,1),...w(3,t,T(t))]}:{nome:e,lado:a(),arranjo:r,apertos:t<200?[0,0,0]:w({parede:1,frestas:3,onda:3}[e],t,T(t))}},ee=e=>{let t=b%2==0?`altura`:`lado`,i=r9.filter(n=>e>=r.blocos[n].de&&(n===`cena`?t:c9(n))!==s&&!o.slice(-r.longeDoIgual).includes(n)&&(n!==`cena`||l>=r.blocosAntesDaCena&&s!==`agua`&&c!==`respiro`&&!a9.includes(c))&&!(n===`onda`&&a9.includes(c))&&(c!==`racha`||n!==`slalom`&&n!==`colunas`)&&!(n===`colunas`&&a9.includes(c))&&(c!==`onda`||n!==`parede`)&&(c!==`frestas`||n!==`frase`)&&(c!==`parede`||n!==`frestas`&&(n!==`cena`||t!==`lado`))),a=i.map(e=>{let t=o.length-1-o.lastIndexOf(e);return r.blocos[e].peso*(o.includes(e)?Math.min(t,12)/5:1.5)**1.5}),u=n()*a.reduce((e,t)=>e+t,0),d=a.findIndex(e=>(u-=e)<0);return O(i[Math.max(0,d)]??(s===`altura`?`slalom`:`frase`),e)},k=e=>{let t=d=i(i9.filter(e=>e!==d));return u=e+r.agua.cada[0]+n()*(r.agua.cada[1]-r.agua.cada[0]),f=0,{nome:t,lado:a(),arranjo:Math.floor(n()*3),apertos:[]}};return(e,{ritmo:t,comRacha:i})=>{y.tempo=c===`respiro`||c===`borda`||c===`mar`?0:y.tempo+(e-y.em)/(30+t.mais(e)),y.em=e;let p=(()=>{let t=(e,t=1)=>({nome:e,lado:a(),arranjo:Math.floor(n()*t),apertos:[]});if(_>0&&i)return{...t(`fila`),arranjo:_--};if(_=0,c===`vento`){let[e,r]=C.slice(-2),i=e===r&&e?e===`mar`?`borda`:`mar`:n()<.5?`mar`:`borda`;return C.push(i),t(i)}let l=c===`respiro`||c===`racha`||c===`aberto`||a9.includes(c);if(e>=v&&d&&!l&&c!==`rasante`&&c!==`colunas`)return v=e+r.grande[1],t(`vento`,3);if(i&&e>=g&&u-e>250&&s9.includes(c)){let[i,a]=r.fila.pedras;_=i+Math.floor(n()*(a-i+1))-1,g=e+r.fila.cada[0]+n()*(r.fila.cada[1]-r.fila.cada[0]);let o=125+70*_;return u=Math.max(u+.5*o,e+o+100),h=Math.max(h,e+350+70*_),t(`fila`)}return i&&e>=h&&o9.includes(c)?(h=e+r.rachada[1],t(`racha`,4)):y.tempo>=r.respiroCada&&!l?t(`respiro`):e>=u&&s!==`agua`&&!i9.includes(o.at(-1)??``)?k(e):ee(e)})();(p.nome===`racha`||p.nome===`fila`||p.nome===`respiro`)&&(f=0),c=p.nome,p.nome===`fila`&&(s=`lado`);let m=c9(p.nome,p.cena);return m&&(s=m,o.push(p.nome),l++),p}}var u9=``;function d9(){for(;;){let e=Math.floor(Math.random()*2**31),t=l9(e)(92,{ritmo:new T5,comRacha:!0}).nome;if(t!==u9)return u9=t,l9(e)}}var f9=120,p9=70,m9=10,h9={largada:92,vento:360,borda:280,mar:1030,cena:306},g9=15,_9=[e=>7*Math.sin(e*Math.PI*2),e=>9*Math.sin(e*Math.PI),e=>5*Math.sin(e*Math.PI*3)],v9={s:[262,280],embaixo:-2,acima:66},y9=224,b9=240,x9=b9-20,$={boca:150,fundo:375,curva:390,volta:640,sobe:830,chega:990,raio:14,meio:-35},S9=$.meio+$.raio;function C9(e){let t=nv(e,0,200);return t<70?.3*t*t/140:t<130?.3*(t-35):39-.3*(200-t)**2/140}function w9(e,t=1){let n=t*(C9(e-$.curva)-C9(e-$.volta)),r=rv($.meio,40,Z($.sobe,$.chega,e));if(e>=$.fundo)return{x:n,y:r,rx:$.raio,ry:$.raio};let i=Math.max(S9,E9(e)+44),a=rv(4,$.meio-$.raio,Z($.boca,$.boca+55,e));return{x:n,y:(i+a)/2,rx:rv(24,$.raio,Z(200,$.fundo,e)),ry:(i-a)/2}}function T9(e,t=1){let n=w9(e,t),r=1.2*Z($.boca+60,$.fundo,e);return{x:n.x,y:n.y,rx:n.rx+r,ry:n.ry+r}}function E9(e){let[t,n,r]=[8,60,1.55],i=nv(e-t,0,n),a=r*i*i/(2*n)+r*Math.max(0,e-t-n);return r*(y9-t-n/2)-a}var[eS,tS]=[0,20].map(e=>{let t=$.sobe;for(;w9(t).y<e;)t++;return t}),nS=Math.hypot(iy.x,iy.z),rS={x:iy.x/nS,z:iy.z/nS},iS={x:-rS.z,z:rS.x},aS=Math.atan2(-rS.x,-rS.z),oS=6e3,sS={x:iS.x*oS,z:iS.z*oS},cS=(e,t,n)=>({x:sS.x+iS.x*e+rS.x*n,y:t,z:sS.z+iS.z*e+rS.z*n}),lS=(e,t,n)=>({x:iS.x*e+rS.x*n,y:t,z:iS.z*e+rS.z*n}),uS=[1-2*iS.x*iS.x,-2*iS.x*iS.z,1-2*iS.z*iS.z],dS=e=>40+200*Z(25,h9.vento-25,e),fS=e=>dS(e)-rv(42,20,Z(60,h9.vento-40,e));function pS(e,t,n,r,i,a,o,s=0,c=0,l=0){let[u,d,f,p,m,h]=[Math.cos(s),Math.sin(s),Math.cos(c),Math.sin(c),Math.cos(l),Math.sin(l)],g=(e,t,n)=>({x:iS.x*e+rS.x*n,y:t,z:iS.z*e+rS.z*n}),_=[u,0,-d],v=[-p*d,f,-p*u];return{tom:e,centro:cS(t,n,r),meio:{x:i/2,y:a/2,z:o/2},eixos:[g(_[0]*m+v[0]*h,_[1]*m+v[1]*h,_[2]*m+v[2]*h),g(v[0]*m-_[0]*h,v[1]*m-_[1]*h,v[2]*m-_[2]*h),g(-f*d,-p,-f*u)],raio:Math.hypot(i,a,o)/2}}var mS=[`furo`,`costelas`,`inteiro`];function hS(e){let[t,n]=e.s,r=n-t<18,i=r?[t,(t+n)/2,n]:[t,t+4.5,...Array.from({length:Math.round((n-t)/9)-1},(e,n)=>t+9+9*n),n-4.5,n],a=Array.from({length:17},(e,t)=>t*22.5),{dentro:o,fora:s}=T7(e,i,a,[]),c=r?a:Array.from({length:33},(e,t)=>t*11.25),l=T7(e,i,c,r?[0,.3,.7,1]:[0,.3,.55,.8,1]),u=[],d=(e,t,n,r)=>{if(e.every(e=>Math.abs(e.x)>31))return;let[i,a,o,s]=e.map(e=>cS(e.x,e.y,e.s)),c=(e,t)=>({x:e.x-t.x,y:e.y-t.y,z:e.z-t.z}),l=(e,t)=>({x:e.y*t.z-e.z*t.y,y:e.z*t.x-e.x*t.z,z:e.x*t.y-e.y*t.x}),d=e=>{let t=Math.hypot(e.x,e.y,e.z)||1;return{x:e.x/t,y:e.y/t,z:e.z/t}},[f,p]=[c(a,i),c(o,i)],[m,h]=[c(s,o),c(s,a)],g=d({x:p.x+h.x,y:p.y+h.y,z:p.z+h.z}),_=d(l({x:f.x+m.x,y:f.y+m.y,z:f.z+m.z},g)),v=l(g,_);r&&(t=_.x*(i.x-r.x)+_.y*(i.y-r.y)+_.z*(i.z-r.z)>0?1:-1);let y=Math.max(Math.hypot(f.x,f.y,f.z),Math.hypot(m.x,m.y,m.z)),b=Math.max(Math.hypot(p.x,p.y,p.z),Math.hypot(h.x,h.y,h.z)),x=e=>(i[e]+a[e]+o[e]+s[e])/4+_[e]*t*n/2;u.push({tom:`quebrada`,centro:{x:x(`x`),y:x(`y`),z:x(`z`)},meio:{x:y/2+.1,y:n/2,z:b/2+.1},eixos:[v,_,g],raio:Math.hypot(y+.2,n,b+.2)/2})},f=(t,n,r,o,s=0,c=a)=>{for(let a=0;a+1<t.length;a++)for(let l=s;l+1<c.length;l++)o&&w7(e,(i[a]+i[a+1])/2,c[l]+5)||d([t[a][l],t[a][l+1],t[a+1][l],t[a+1][l+1]],n,r)};f(o,1,4,!0),f(l.fora,-1,3,!0,r?8:16,c),f(l.boca(0),1,2.5,!1,0,c),f(l.boca(1),-1,2.5,!1,0,c);for(let{s:[t,n],a:[r,a]}of x7(e)){let[e,c,l,u]=[i.indexOf(t),i.indexOf(n),r/22.5,a/22.5],[f,p]=[o,s].map(t=>t[Math.floor((e+c)/2)][Math.floor((l+u)/2)]),m=cS((f.x+p.x)/2,(f.y+p.y)/2,f.s),h=(e,t,n,r)=>d([o[e][t],s[e][t],o[n][r],s[n][r]],1,2.5,m);for(let t=e;t<c;t++)h(t,l,t+1,l),h(t,u,t+1,u);for(let t=l;t<u;t++)h(e,t,e,t+1),h(c,t,c,t+1)}return u}var gS=(e,t,n,r,i,a,o)=>pS(e,(t+n)/2,(r+i)/2,(a+o)/2,n-t,i-r,o-a),_S=(e,t,n)=>n?vS(e,t,ax.parede):[...vS(e,t),...yS(e,t)];function vS(e,t,n=75,r=60){return[gS(`parede`,-30-r,-30,-4,n,e,t),gS(`parede`,30,30+r,-4,n,e,t)]}function yS(e,t){let[n,r,i]=[30-m9,45,14],a=Math.atan2(n,r);return[-1,1].map(o=>pS(`parede`,o*((30+m9)/2+Math.cos(a)*i/2),p9+r/2+Math.sin(a)*i/2,(e+t)/2,i,Math.hypot(n,r),t-e,0,0,o*a))}function bS(e,t,n,r,i,a,o,s=0){let c=Math.atan2(i-n,r-t);return pS(e,s,(n+i)/2-Math.cos(c)*o/2,(t+r)/2+Math.sin(c)*o/2,a,o,Math.hypot(r-t,i-n)+1,0,c)}function xS(e,t=`quebrada`,n=!!e.contorno){let{x:r,y:i,s:a,raio:o,beiras:s}=e;if(e.contorno)return TS(e.contorno,t,a);let[c,l]=[Math.max(-32,r[0]),Math.min(32,r[1])],u=[],d=(e,n,r)=>{let i=e+n*Math.max(0,...r??[]);if(32>i*n&&u.push(gS(t,Math.min(i,n*32),Math.max(i,n*32),-4,f9,...a)),r)for(let i=0;i<ox.length-1;i++){let[o,s]=[e+n*r[i],e+n*r[i+1]];u.push(ES(t,[o,ox[i]],[s,ox[i+1]],n,5,a))}};c>-30&&d(c,-1,s?.[0]),l<30&&d(l,1,s?.[1]);let f=n&&r===Q;if(i[0]>0&&u.push(...f?SS(t,-4,i[0],a):[gS(t,c,l,-4,i[0],...a)]),i[1]<f9&&u.push(...f?SS(t,i[1],f9,a):[gS(t,c,l,i[1],f9,...a)]),n)for(let e of[-1,1])(e<0?r[0]<=-22:r[1]>=22)?r[0]<-99&&(i[0]>0&&u.push(...wS(t,e,-4,i[0],a)),i[1]<f9&&u.push(...wS(t,e,i[1],ax.parede,a))):u.push(...wS(t,e,-4,ax.parede,a));if(o){let e=Math.max(5,o*.55);for(let n=1;n<16;n++){let s=n*Math.PI/8;if(n%4==0||n>8&&i[0]<-99)continue;let[c,l]=[Math.cos(s),Math.sin(s)],[d,f]=[c>0?r[1]-o:r[0]+o,l>0?i[1]-o:i[0]+o];u.push(pS(t,d+c*(o+e/2),f+l*(o+e/2),(a[0]+a[1])/2,o*.8,e,a[1]-a[0],0,0,Math.atan2(-c,l)))}}return u}function SS(e,t,n,r){let i=[-32,-28,-24,-18,-9,0,9,18,24,28,32],a=t<0||n>=f9?24:n-t,[o,s]=[t>0,n<f9].map((e,o)=>i.map(i=>(o?n:t)+(e?(o?-1:1)*Math.max(0,_x(i,r[0],a)):0))),c=Math.min(4,a*.4);return i.slice(1).flatMap((a,l)=>{let u=i[l];return[gS(e,u,a,Math.max(o[l],o[l+1]),Math.min(s[l],s[l+1]),...r),...t>0?[eC([u,o[l]],[a,o[l+1]],r,e,c)]:[],...n<f9?[eC([a,s[l+1]],[u,s[l]],r,e,c)]:[]]})}var CS=e=>e.flatMap((t,n)=>{let r=e[n+1];return e[n-1]?.s[0]===t.s[0]?[]:r?.s[0]===t.s[0]?[...SS(`quebrada`,t.y[1],r.y[0],t.s),...[-1,1].flatMap(e=>wS(`quebrada`,e,t.y[1],r.y[0],t.s))]:xS(t,`quebrada`,!0)}),wS=(e,t,n,r,i)=>hx.map(([a,o])=>gS(e,t>0?a:-32,t>0?32:-a,n,r,i[0]-o,i[1]+o));function TS(e,t,n){let r=e8(e.nos,.18),[i,a]=[r.map(e=>e.x),r.map(e=>e.y)],[o,s,c,l]=[Math.min(...i),Math.max(...i),e.aberto?-4:Math.min(...a),Math.max(...a)],u=[gS(t,-32,32,l,f9,...n)];o>-30&&u.push(gS(t,-32,o,-4,l,...n)),s<30&&u.push(gS(t,s,32,-4,l,...n)),e.aberto||u.push(gS(t,-32,32,-4,c,...n));let d=e.aberto?[...r,r[0]]:r,f=e=>d.slice(1).flatMap((t,n)=>{let r=d[n];return r.y>e==t.y>e?[]:[r.x+(t.x-r.x)*(e-r.y)/(t.y-r.y)]}),p=Math.max(1,Math.round((l-c)/3.4));for(let e=0;e<p;e++){let[i,a]=[c+(l-c)*e/p,c+(l-c)*(e+1)/p],d=[];for(let e of[i+.01,a-.01,...r.filter(e=>e.y>i&&e.y<a).flatMap(e=>[e.y-.01,e.y+.01])]){let t=f(e).sort((e,t)=>e-t);for(let e=0;e+1<t.length;e+=2)d.push([t[e],t[e+1]])}if(!d.length)continue;d.sort((e,t)=>e[0]-t[0]);let m=o;for(let[e,r]of[...d,[s,s]])e-m>.25&&u.push(gS(t,m,e,i,a,...n)),m=Math.max(m,r);let[h,g]=[d[0][0],Math.max(...d.map(e=>e[1]))];h>-22&&u.push(...wS(t,-1,i,a,n)),g<22&&u.push(...wS(t,1,i,a,n))}if(l+4<ax.parede)for(let e of[-1,1])u.push(...wS(t,e,l+4,ax.parede,n));if(c>5)for(let e of[-1,1])u.push(...wS(t,e,-4,c-4,n));for(let i=1;i<r.length;i++){let[a,o]=[r[i-1],r[i]],s=Math.hypot(o.x-a.x,o.y-a.y);if(s<.05||Math.abs(a.x)>30&&Math.abs(o.x)>30)continue;let[c,l]=[(o.y-a.y)/s,-(o.x-a.x)/s],[d,f]=[(a.x+o.x)/2,(a.y+o.y)/2],p=6.5;for(let e=1;e<r.length;e++){if(e===i)continue;let[t,n]=[r[e-1],r[e]],[a,o]=[n.x-t.x,n.y-t.y],s=c*o-l*a;if(Math.abs(s)<1e-6)continue;let u=((t.x-d)*o-(t.y-f)*a)/s,m=((t.x-d)*l-(t.y-f)*c)/s;u>.05&&m>=0&&m<=1&&(p=Math.min(p,u*.92))}u.push(pS(t,d+c*p/2,f+l*p/2,(n[0]+n[1])/2,s+.12,p,n[1]-n[0],0,0,Math.atan2(-c,l)));let m=r[i+1]??(e.aberto?null:r[1]);if(!m)continue;let h=Math.hypot(m.x-o.x,m.y-o.y)||1,[g,_]=[(m.y-o.y)/h,-(m.x-o.x)/h];if(c*_-l*g<.15)continue;let v=Math.hypot(c+g,l+_)||1,[y,b]=[(c+g)/v,(l+_)/v];u.push(pS(t,o.x+y*3.05,o.y+b*3.05,(n[0]+n[1])/2,2.6,6,n[1]-n[0],0,0,Math.atan2(-y,b)))}return u}function ES(e,[t,n],[r,i],a,o,s){let c=Math.hypot(r-t,i-n),[l,u]=[a*Math.abs(i-n)/c,-a*(r-t)*Math.sign(i-n)/c];return pS(e,(t+r)/2+l*o/2,(n+i)/2+u*o/2,(s[0]+s[1])/2,c+.3,o,s[1]-s[0],0,0,Math.atan2(-l,u))}function eC([e,t],[n,r],i,a=`quebrada`,o=4){let s=Math.hypot(n-e,r-t),[c,l]=[-(r-t)/s,(n-e)/s];return pS(a,(e+n)/2+c*o/2,(t+r)/2+l*o/2,(i[0]+i[1])/2,s+.2,o,i[1]-i[0],0,0,Math.atan2(-c,l))}var tC=({nome:e,passagens:t,comprido:n,quebra:r,vestida:i})=>[..._S(0,n,i),...t.flatMap(t=>xS(t,e===`racha`||t===r?`rachada`:`quebrada`,i))],nC=[[-4,2,0],[2,4.5,.4],[4.5,p5.topo,1.3]],rC=[[.97,.5],[.91,.68],[.8,.83],[.5,.97]],iC=(e,t)=>e.filter(e=>e.tipo!==`areia`).flatMap(e=>{let n=(e.s[0]+e.s[1])/2;return t&&e.tipo===`pedra`?gx.map(([t,r],i)=>{let[a,o]=[(e.x[0]+e.x[1])/2,(e.x[1]-e.x[0])/2*r];return gS(e.rachada?`rachada`:`rio`,a-o,a+o,i?gx[i-1][0]*e.topo:-4,t*e.topo,n-(e.s[1]-e.s[0])/2*r,n+(e.s[1]-e.s[0])/2*r)}):e.tipo===`pilar`?nC.flatMap(([r,i,a])=>(t?rC:[[1,1]]).map(([t,o])=>{let[s,c,l]=[(e.x[0]+e.x[1])/2,((e.x[1]-e.x[0])/2-a)*t,((e.s[1]-e.s[0])/2-a)*o];return gS(e.rachada?`rachada`:`quebrada`,s-c,s+c,r,i,n-l,n+l)})):e.tipo===`coluna`?gS(e.rachada?`rachada`:`quebrada`,...e.x,fS(n)-12,dS(n)+u5.acima,...e.s):gS(e.rachada?`rachada`:`rio`,...e.x,-4,e.topo,...e.s)});function aC(e){let t=1.6,[n,r]=[e.s[0]-.4,e.s[0]+1],[i,a]=[Math.max(-4,e.y[0]),e.y[1]],o=e.x[0]<=-30,s=o?e.x[1]:e.x[0],c=e.y[0]>0?e.y[0]-t:a;return[...xS(e),gS(`recorte`,...o?[s,s+t]:[s-t,s],e.y[0]>0?i-t:i,e.y[0]>0?a:a+t,n,r),gS(`recorte`,...o?[-30,s]:[s,30],c,c+t,n,r)]}var oC={largada:tC,respiro:tC,frase:tC,onda:tC,slalom:tC,frestas:tC,racha:tC,fila:tC,aberto:tC,colunas:tC,pedras:tC,cantos:({passagens:e,comprido:t,vestida:n})=>[..._S(0,t,n),...e.flatMap(e=>n?xS(e,`quebrada`,!0):aC(e))],rasante:({passagens:e,comprido:t,ajuda:n,vestida:r,vez:i})=>{let{teto:a,comprido:o}=d8[n?`ajuda`:`conduzo`],s=e.filter(e=>e.x!==Q),c=[d8.comeca,d8.comeca+o],l=[-32,-29,-27,-24,-20,-14,14,20,24,27,29,32],u=l.slice(1).map((e,t)=>eC([l[t],ux(l[t],a)],[e,ux(e,a)],[c[0]+9*.6,c[1]]));return[..._S(0,t,r),gS(`quebrada`,-32,32,a+(r?lx.sobe+.1:0),f9,c[0]+(r?9*.6:0),c[1]),...r?[...u,...TS(dx(a,i),`quebrada`,[c[0],c[0]+9*.6])]:[],...s.filter((e,t)=>t%2==0).flatMap((e,t)=>{let[n,i]=[e.x[1],s[t*2+1].x[0]];return r?[-4,1.5,4,7,a-5,a-2.5,a+2].slice(0,-1).map((t,r,o)=>{let s=o[r+1]??a+2,c=r?fx((t+s)/2,a,i-n):0;return gS(`quebrada`,n+(n>-30?c:0),i-(i<30?c:0),t,s,...e.s)}):[gS(`quebrada`,n,i,-4,a+2,...e.s)]})]},cena:({cena:e,comprido:t,passagens:n,vestida:r})=>{let{pedras:i,barras:a,lisas:o,janela:s}=e,c=n.at(-1),[l,u,d,f]=[s.x-s.largura/2,s.x+s.largura/2,s.y-s.altura/2,s.y+s.altura/2];return[..._S(0,t,r),...[...i,...a].map(({x:e,y:t,s:n})=>gS(`quebrada`,...e,...t,...n)),...r?[...i,...a].flatMap(({x:e,y:t,s:n})=>[-1,1].filter(t=>t<0?e[0]<-29:e[1]>29).flatMap(e=>wS(`quebrada`,e,t[0],Math.min(t[1],ax.parede),n))):[],...o.map(({x:e,y:t,s:n})=>gS(`raspar`,...e,...t,...n)),...xS(r?c:{s:s.s,x:[l,u],y:[d,f]})]},parede:e=>{let t=e.comprido,n=30-g9,[r,i,a]=e.passagens,o=e.lajes.flatMap(({lado:e,de:t,ate:r,rampa:i})=>{let a=-e*Math.atan2(g9,i),o=e*((30+n)/2+Math.cos(a)*14/2),s=t-i/2+Math.abs(Math.sin(a))*14/2,[c,l]=e<0?[-32,-n]:[n,32];return[gS(`raspar`,c,l,-4,100,t,r),pS(`parede`,o,48,s,14,104,Math.hypot(g9,i),a)]});return[..._S(0,t,e.vestida),...o,...e.vestida?SS(`quebrada`,r.y[1],i.y[0],r.s):[gS(`quebrada`,-32,32,r.y[1],i.y[0],...r.s)],...e.vestida?[-1,1].flatMap(e=>wS(`quebrada`,e,r.y[1],i.y[0],r.s)):[],...xS(a,`quebrada`,e.vestida)]},vento:({vestida:e})=>{let t=h9.vento,n=[..._S(0,45,e),...vS(45,220,f9,120)];for(let e=20;e<t;e+=20)n.push(bS(`chao`,e,fS(e),e+20,fS(e+20),fS(e)>105?300:64,40));return n},borda:({vestida:e})=>{let t=h9.borda,n=[-30,-29,-27,-23.5,-19,-14,-9,-4.5,0,4.5,9,14,19,23.5,27,29,30],r=n.slice(1).flatMap((e,t)=>{let[r,i]=[n[t],60-Math.max(0,xx(n[t]),xx(e),xx((n[t]+e)/2))+.3];return[gS(`chao`,r,e,-4,x9,40,i),bS(`parede`,i,x9,110,-4,e-r,40,(r+e)/2)]});return[...e?[gS(`chao`,-150,150,-4,x9,0,40),gS(`chao`,-150,-30,-4,x9,40,60),gS(`chao`,30,150,-4,x9,40,60),...r]:[gS(`chao`,-150,150,-4,x9,0,60),bS(`parede`,60,x9,110,-4,64,40)],...vS(60,130,x9,120),...vS(130,185,170,120),...vS(185,235,f9,120),...vS(235,t,e?ax.parede:void 0)]},mar:e=>[...oC.borda(e),gS(`parede`,-150,150,v9.embaixo,b9+v9.acima,...v9.s),...vS(h9.borda,$.fundo,e.vestida?ax.parede:void 0)]};function sC(e,t,n=!1){let r=n?ax.teto:100;return e===`vento`?{cima:rv(r,dS(t)+32,Z(0,60,t)),lado:rv(40,30,Z(100,180,t))}:e===`borda`?{cima:rv(b9+32,58,nv((t-40)/215,0,1)),lado:rv(30,22,Z(0,60,t))}:e===`mar`?t>=tS?{cima:r,lado:22}:{cima:(t<$.fundo?Math.min(b9+32,Math.max(S9,E9(t))):w9(t).y+$.raio)-11*Z(195,262,t)+7*Z(300,$.fundo,t),lado:t<$.boca?rv(30,17,Z(0,42,t)):99}:{cima:r,lado:99}}function cC(e,t){if(e===`vento`&&t>=0){let e=Math.floor(t/20)*20;return rv(fS(e),fS(e+20),(t-e)/20)}return e===`mar`&&t>=60?t<tS?w9(Math.max(t,$.fundo)).y-$.raio:-99:(e===`borda`||e===`mar`)&&t<60?x9:-99}var lC=6,uC=.9;function dC(e,t,n=0){let r=e.extras.length?[...e.passagens,...e.extras].sort((e,t)=>e.s[0]-t.s[0]):e.passagens,i=r.find(e=>t<e.s[1]+n);return i?r.filter(e=>e.s[0]===i.s[0]&&e.x[1]-e.x[0]>8):[]}var fC=(e,[t,n])=>e<t?t-e:e>n?n-e:0;function pC(e,t,n){return e.reduce((e,r)=>!e||Math.hypot(fC(t,r.x),fC(n,r.y))<Math.hypot(fC(t,e.x),fC(n,e.y))?r:e,void 0)}function mC(e,t,n,r){let i=e.nome;if(i===`vento`)return{x:e.soltas.find(e=>t<e.s[1]+2)?.linha??0,y:dS(t)};if(i===`rasante`&&t>d8.comeca-20&&t<e.comprido-d8.sai)return{x:nv(n,-20,20),y:5};let a=pC(dC(e,t,2),n,r),o=a?Math.min(9,(a.y[1]-a.y[0])/2):9;return a&&t>a.s[0]-60?{x:a.x===Q?nv(n,-10,10):(a.x[0]+a.x[1])/2,y:nv(nv(r,a.y[0]+o,a.y[1]-o),Math.min(14,a.y[1]-5),86)}:e.passagens.length?{x:0,y:nv(r,14,54)}:i===`mar`&&t>$.fundo?w9(t,e.lado):i===`borda`||i===`mar`?{x:0,y:t<60?b9:r}:i===`colunas`?{x:e.soltas.find(e=>t<e.s[1]+2)?.linha??0,y:nv(r,6,86)}:{x:0,y:40}}function hC(e,t,n,r=0,i=!1){if(e.ceu&&n>36&&t<e.ceu.s[0]+5)return E7(e.ceu);let a=n>36&&e.ceu?.costelas.find(e=>t<e.s[0]+5);if(a)return E7(a);if(e.ceu?.furo&&n>36&&t>e.ceu.furo.s[0]-5&&t<e.ceu.furo.s[1]+5)return E7(e.ceu,e.ceu.furo.s[1]);let o=e.soltas.find(e=>t<e.s[1]+r&&n<e.alto&&!(i&&e.rachada)),s=dC(e,t,r).filter(t=>!(i&&e.racha&&t.s[0]===e.racha.s[0]));return o&&(!s.length||o.s[0]<s[0].s[0])?o.vaos:s}function gC(e,t,n,r){let i=e.cena?.pedras.find(e=>t<e.s[1]+2&&t>e.s[0]-40&&r>e.y[0]-2&&r<e.y[1]);if(i)return i.x[0]<-30?[i.x[1]+vC,27]:[-27,i.x[0]-vC];let a=pC(hC(e,t,r,2),n,r);if(a?.raio&&t>a.s[0]-60){let e=T6(a,n,r,vC);return[e.x,e.x]}if(a&&a.x!==Q&&(e.nome===`frestas`||e.nome===`slalom`||t>a.s[0]-60))return[Math.max(-27,a.x[0]+vC),Math.min(27,a.x[1]-vC)];if(e.nome===`parede`){let n=e.lajes.find(e=>t<e.ate+2);if(!n)return[-27,27];let r=t=>e.lajes.some(e=>e.lado===t&&e.de===n.de);return[r(-1)?-30+g9+3:-27,r(1)?30-g9-3:27]}return[-27,27]}var _C={local:null,lado:1},vC=2.8,yC=3.6,bC=1.6,xC=1.7,SC=3,CC={descola:.5,comeca:.66,cheia:.75,fundo:8,forca:.4,ate:.5,empurra:.5,perdoa:.35},wC=2,TC=e=>Math.min(90,wC*e*e),EC=2.2,ew=3.5,tw={teto:84,mais:w0.cargaImpulso,dura:3,volta:1.5},nw=.6,rw={peso:.35,forcaCurva:1.15},iw=2.6,aw=6,ow=.5,sw={pedra:70,agua:220},cw={quantos:2,longe:180,premios:[24,50]},lw=3.4,uw=(e,t,n)=>t*_9[n](nv((e-25)/(h9.vento-50),0,1));function dw(e){return[[470,-5,`premio`],[560,5,`premio`],[650,-5,`premio`],[740,0,`carga`]].map(([t,n,r])=>{let i=w9(t,e);return{tipo:r,s:t,x:i.x+n*e,y:i.y,vai:[w9(t+.5,e).x-w9(t-.5,e).x,0]}})}var fw=1560,pw=class{trechos=[];ritmo;forte=0;destino=null;guardado=null;aoQuebrar=()=>{};aoPassarPeloBuraco=()=>{};ajuda=!1;vaiQuebrar=!1;comRacha=!0;vestida=!1;meiaNoSlalom=u8.meia;todas=new lv([]);inteiras=this.todas;devolver=0;faixa={dentro:0,seguiu:0,sopros:[0,0,0],feitos:0,guaras:0};daFaixa=null;salto=0;aoSeguir=()=>{};usada=!1;cheiaHa=0;solturas=0;embalado=0;empurra={de:0,ate:0,falta:0};doVoo=0;naFila=!1;quebradas=0;ajustes={};tuneis=[];bancos=[];margens=[];proximaMargem=0;ultimaMargem=-1;versao=0;modulo=`largada`;trecho;s=0;distancia=0;silencio=0;passados=0;contado=0;ultimoObstaculo=0;entra=null;get falta(){return this.entra}submersa=!1;naAgua=!1;get deGraca(){return this.contorna>0||this.antes.valem&&this.antes.y-this.antes.chao<14}get semGrude(){let{cena:e,passagens:t,lado:n}=this.trecho;if(e?.tipo===`lado`&&this.antes.x*n<0&&this.s<e.fim)return!0;let r=e=>this.s>e[0]-14&&this.s<e[1]+10;return[...t,...this.trecho.extras].some(e=>e.y!==Q&&r(e.s))||this.trecho.soltas.some(e=>e.tipo===`pilar`&&r(e.s))||this.antes.y>50&&!!e?.pedras.some(e=>r(e.s))}raspa=0;quer={virar:0,subir:0,frear:0};forcou=0;rendeu=0;caiu=!1;contato=tv();batidas=0;contorna=0;gira=0;escorrega=0;rumoAntes=0;sAntes=0;marco=0;antes={x:0,y:0,chao:-99,cima:100,valem:!1};sopro=0;presa=0;partida=0;montados=0;pequenos={faltam:cw.quantos,desde:0};ergue=0;sortear;novoSorteio;novoRitmo;constructor(e=d9,t=()=>new T5){this.novoRitmo=t,this.novoSorteio=e,this.ritmo=t(),this.recomecar()}recomecar(){this.trechos=[],this.partida++,this.montados=this.ergue=this.tuneisNoCeu=0,this.proximoTunel=d7.desde,this.vazioDesde=[0,0,0],this.margens=[],this.proximaMargem=120,this.ultimaMargem=-1,this.pequenos={faltam:cw.quantos,desde:0},this.ritmo=this.novoRitmo(),this.ritmo.ajuda=this.ajuda,this.cheiaHa=this.forte=this.devolver=this.solturas=this.salto=0,this.daFaixa=null,this.destino=this.guardado=null,this.naFila=!1,this.embalado=this.empurra.falta=0,this.sortear=this.novoSorteio(),this.ultimoObstaculo=this.passados=this.contado=this.silencio=this.s=this.distancia=this.marco=this.presa=0,this.caiu=this.antes.valem=this.submersa=this.naAgua=!1,this.raspa=this.forcou=this.rendeu=0,this.sopro=this.batidas=this.contorna=this.gira=this.escorrega=0,this.modulo=`largada`,this.montar({nome:`largada`,lado:1,arranjo:0,apertos:[]},0),this.trecho=this.trechos[0],this.completar(),this.juntar()}largada(){return{posicao:cS(0,44,40),direcao:aS,velocidade:30+this.ritmo.mais(0)}}get antesDaFera(){return{x:this.antes.x,y:this.antes.y}}frente={x:rS.x,y:0,z:rS.z};sentido([e,t]=[0,0]){let n=Math.hypot(1,e,t);return{x:(rS.x+iS.x*e)/n,y:t/n,z:(rS.z+iS.z*e)/n}}lugar=cS;onde(e){let[t,n]=[e.x-sS.x,e.z-sS.z];return{x:t*iS.x+n*iS.z,s:t*rS.x+n*rS.z}}montar({nome:e,lado:t,arranjo:n,apertos:r,cena:i},a){let[o,s]=[rS.x*a,rS.z*a],{ajuda:c,vestida:l}=this,u=this.trechos.at(-1)?.retas.at(-1),d=this.trechos.at(-1)?.retas.filter(e=>e.x!==Q).at(-1),f=((e===`vento`||e===`fila`)&&d?Math.sign(Math.round(nx(d).x)):0)||t,p={nome:e,lado:f,arranjo:n,apertos:r,ajuda:c,minimo:c?iw*(30+this.ritmo.mais(a)):0,meia:this.meiaNoSlalom},m=i?gb(i,f,1,c?aw:0):null,h=e===`parede`?v8[n].map(e=>({...e,lado:e.lado*f})):[],g=m?.passagens??tx(p,u),_=e===`respiro`?Math.max(10,2.9*(30+this.ritmo.mais(a))-118):e===`rasante`?d8.comeca+d8[c?`ajuda`:`conduzo`].comprido+d8.sai:e===`aberto`||e===`pedras`?h8.desce+h8[e][n]+h8.sobe:e===`colunas`?m5(c):e in h9?h9[e]:g.at(-1).s[1],v=this.montados++,y=l?Ex(e,g,v,this.ultimoContorno):g;this.ultimoContorno=y.filter(e=>e.contorno).pop()?.contorno.nome??this.ultimoContorno;let b=e=>uw(e,f,n),x=e===`pedras`?r5(c,f,n,v):null,S=-1;if(e===`colunas`&&this.comRacha&&l5(a,v+7)<.5){let{quantas:e}=p5[c?`ajuda`:`conduzo`];S=this.ultimaDoCampo=(this.ultimaDoCampo+1+Math.floor(l5(v,a+3)*(this.ultimaDoCampo<0?e:e-1)))%e}let C=e===`colunas`?g5(c,f,S):null,w=l&&(e===`aberto`||e===`pedras`)&&a>=this.proximoTunel?m7(_,f,c,mS[this.tuneisNoCeu++%3],v):null;w&&(this.proximoTunel=a+d7.cada);let T=m?.premios??C?.premios??x?.premios??(e===`aberto`?i5(c,f,n):e===`vento`?_5(c,f,b,dS):e===`mar`?dw(f):ix(p,g,u)),E=this.comRacha&&l5(a,v)<.5?Math.floor(l5(v,a)*u5[c?`ajuda`:`conduzo`].em.length):-1,D=e===`vento`?f5(c,f,b,E):e===`aberto`?a5(c,T,v):C?.soltas??x?.soltas??[],O={nome:e,comprido:_,lado:f,ajuda:c,passagens:y,extras:[],soltas:D,lajes:h,cena:m,ceu:w,premios:[...e7(T,e),...w?t9(w):[]]},{extras:ee,premios:k}=l?u7(O,g,o7(this.trechos.at(-1)),this.vazioDesde):O;this.vazioDesde=a7({...O,extras:ee,premios:k},this.vazioDesde);let A=this.escolherQuebravel(e,a,y,D),j=[...oC[e]({nome:e,lajes:h,cena:m,passagens:y,comprido:_,ajuda:c,soltas:D,quebra:A,vestida:l,vez:v}),...iC(D,l),...w?f7(w).flatMap(hS):[],...CS(ee)],M=j.filter(e=>e.tom===`rachada`),N=M.length?{s:A?.s??D.find(e=>e.rachada)?.s??y[0].s,pequena:e!==`racha`,pedras:M,colisao:new ev(M),batidas:0,passou:!1}:null;for(let e of j)e.centro.x+=o,e.centro.z+=s;let te=null;if(e===`vento`){let e=[],t=h9.vento-15;for(let n=15;n<=t;n+=15)e.push(cS(b(n),dS(n),a+n));te={pontos:e,raio:12}}this.trechos.push({nome:e,de:a,pedras:j,tunel:te,lado:f,arranjo:n,ajuda:c,lajes:h,cena:m,passagens:y,retas:g,vestida:l,comprido:_,premios:k,soltas:D,racha:N,vez:v,ceu:w,extras:ee}),this.porMargens()}porMargens(){let e=this.trechos.at(-1),t=e.de+e.comprido,n=[`vento`,`borda`,`mar`];for(;this.proximaMargem<t;){let r=this.proximaMargem,[i,a,o,s]=[1,2,3,4].map(e=>l5(r,e)),c=rv(o5.longo[0],o5.longo[1],i);if(n.includes(e.nome)){this.proximaMargem=t+40+80*i;return}if(r+c>t&&e.nome!==`respiro`){this.proximaMargem=t+10;return}let l=this.ultimaMargem=this.ultimaMargem>=0?(this.ultimaMargem+1+Math.floor(a*3))%4:Math.floor(a*4),u=e.nome===`aberto`?-Math.sign(e.premios.filter(e=>e.y<14).reduce((t,n)=>Math.abs(n.s+e.de-r-c/2)<Math.abs(t.s+e.de-r-c/2)?n:t).x||1):o<.5?-1:1;this.margens.push({forma:l,lado:u,s:r,longo:c,entra:rv(o5.entra[0],o5.entra[1],s),virada:l5(r,5)<.5}),this.proximaMargem=r+rv(o5.cada[0],o5.cada[1],l5(r,6))}}ultimoContorno;vazioDesde=[0,0,0];proximoTunel=d7.desde;tuneisNoCeu=0;ultimaDoCampo=-1;escolherQuebravel(e,t,n,r){if(e===`racha`&&(this.pequenos={faltam:cw.quantos,desde:t}),e===`fila`)return n[0];if(!this.comRacha||!this.pequenos.faltam||t<this.pequenos.desde+cw.longe)return null;let i=r.find(e=>e.tipo===`pedra`),a=e===`slalom`||e===`frase`||e===`frestas`?n.find((e,t)=>t>0&&e.x!==Q):void 0;return!a&&!i?null:(this.pequenos={faltam:this.pequenos.faltam-1,desde:t},a||(i.rachada=!0),a??null)}completar(){let e=this.trecho.de+this.trecho.comprido+fw;for(;;){let t=this.trechos[this.trechos.length-1],n=t.de+t.comprido;if(n>=e)return;this.montar(this.sortear(n,this),n)}}juntar(){let e=this.trechos.flatMap(e=>e.pedras);this.todas=new lv(e),this.inteiras=new lv(e.filter(e=>e.tom!==`rachada`)),this.tuneis=this.trechos.flatMap(e=>e.tunel??[]),this.bancos=this.trechos.flatMap(e=>e.soltas.filter(e=>e.tipo===`areia`).map(t=>({s:e.de+(t.s[0]+t.s[1])/2,x:(t.x[0]+t.x[1])/2,largo:(t.x[1]-t.x[0])/2+n5.largo}))),this.margens=this.margens.filter(e=>e.s+e.longo>this.trechos[0].de),this.versao++}noMar(e){let t=this.trechos.find(t=>t.nome===`mar`&&e>=t.de&&e<t.de+h9.mar);return t?{local:e-t.de,lado:t.lado}:null}fundo(e,t){let n=this.onde({x:e,y:0,z:t});for(let e of this.bancos){let t=((n.s-e.s)/n5.longo)**2+((n.x-e.x)/e.largo)**2;if(t<1)return n5.alto*(1-t)}let r=30-Math.abs(n.x);if(r<o5.entra[1])for(let e of this.margens){let t=Math.sign(n.x)===e.lado?c5(e,n.s):0;if(t>0&&r<t)return o5.alto*(1-Math.max(0,r)/t)*Math.min(1,t/3)}let{local:i}=this.noMar(n.s)??_C;return i!==null&&i>$.boca&&i<tS?-99:0}faltaSair(e){return!this.naAgua||this.s<$.volta?null:Math.max(0,eS-this.s)/Math.max(15,e.velocidade*.92)}paredeDeAgua(e,t){if(!this.submersa||e.y>=0)return!1;let{x:n,s:r}=this.onde(e),{local:i,lado:a}=this.noMar(r)??_C;if(i===null||i<$.boca||i>tS)return!1;let o=T9(i,a),[s,c]=[(n-o.x)/o.rx,(e.y-o.y)/o.ry],l=Math.max(.001,Math.hypot(s,c));t.falta=(1-l)*Math.hypot(n-o.x,e.y-o.y)/l;let[u,d]=[w9(i-1,a),w9(i+1,a)],f=(s*(d.x-u.x)+c*(d.y-u.y))/2/l,p=Math.hypot(1,f);return t.dentro={x:(-iS.x*s/l+rS.x*f)/p,y:-c/l/p,z:(-iS.z*s/l+rS.z*f)/p},!0}descerCamera(e,t){let n=e.posicao,{x:r,s:i}=this.onde(n),{local:a,lado:o}=this.noMar(i)??_C;if(a===null||a<$.boca||a>tS)return;let s=Math.hypot(n.x-t.posicao.x,n.z-t.posicao.z);n.y=Math.min(n.y,t.posicao.y-Math.tan(e.inclinacao)*s+2.2);let c=w9(a,o);if(a>$.fundo&&c.y<0){let e=Math.hypot((r-c.x)/(c.rx-1.5),(n.y-c.y)/(c.ry-1.5));if(e>1){let t=(r-c.x)*(1/e-1);n.x+=iS.x*t,n.z+=iS.z*t,n.y=c.y+(n.y-c.y)/e}}}get noCeu(){let[e,{y:t}]=[this.trecho.ceu,this.antesDaFera];return!e||Math.abs(t-e.y)>e.ry+2?0:Z(e.s[0]-2,e.s[0]+16,this.s)*(1-Z(e.s[1]-16,e.s[1]+4,this.s))}adiante(e){let t=this.trechos.find(t=>e<t.de+t.comprido)??this.trechos[this.trechos.length-1],n=t.ceu,r=n?Z(n.s[0]-70,n.s[0]-12,e-t.de)*(1-Z(n.s[1],n.s[1]+30,e-t.de)):0;return{cima:rv(sC(t.nome,e-t.de,t.vestida).cima,n?n.y+n.ry-3:0,r),chao:cC(t.nome,e-t.de)}}guiar(e,t){let{s:n}=this.onde(t.posicao);if(this.rumoAntes=t.direcao,this.sAntes=n,this.quer=e,t.voltando)return e;if(this.trecho.passagens.length&&this.modulo!==`frestas`&&this.presa>SC){let t=1-Z(SC,4,this.presa);e={...e,subir:e.subir*t,virar:e.virar*t}}let{y:r}=t.posicao,i=Math.max(18,t.velocidade*uC),{local:a,lado:o}=this.noMar(n)??_C;if(a!==null&&a>60&&a<$.chega)return this.levarNoMar(e,t,a,o,i,this.adiante(n+i));let s=this.adiante(n+i),c=e=>{let t=Math.atan2(e,i);return t>0?t/w0.subidaMaxima:t/w0.mergulhoMaximo},l=Math.min(e.subir,Math.max(-1,c(s.cima-r))),u=Z(18,9,r-this.adiante(n).chao);return u>0&&(l=Math.max(l,rv(-1,Math.min(.75,c(s.chao+lC-r)),u))),l===e.subir?e:{...e,subir:l}}levarNoMar(e,t,n,r,i,a){let[o,s]=[w9(Math.max(n,$.fundo),r),w9(Math.max(n+i,$.fundo),r)],{x:c}=this.onde(t.posicao),{y:l}=t.posicao,u=e=>{let t=Math.atan2(e,i);return t>0?t/w0.subidaMaxima:t/w0.mergulhoMaximo},d=e=>1-Math.min(1,Math.abs(e)*2.5),f=$.raio-5,p=n<$.fundo-20?Math.max(Math.min(e.subir,u(a.cima-l)),u(a.chao+$.raio-3-l)):nv(e.subir+d(e.subir)*u(s.y-l),u(s.y-f-l),Math.max(u(s.y+f-l),u(s.y-f-l))),m=aS-Math.atan2(s.x-o.x+(o.x-c)*.5,i),h=e.virar+d(e.virar)*nv(-av(t.direcao,m)*1.6,-.8,.8);return{...e,subir:nv(p,-1,1),virar:h}}amparar(e,t,n){let r=e.posicao,i=this.s,[a,o]=gC(this.trecho,i,t,r.y),s=av(e.direcao,aS),c=0,l=hC(this.trecho,i,r.y,0,this.forte>0);if(l.length&&l[0].x!==Q){let n=Math.max(0,l[0].s[0]-2-i)/(e.velocidade*Math.max(.3,Math.cos(s))),a=t+Math.sin(s)*e.velocidade*n,[o,u]=gC(this.trecho,i,a,r.y),d=a<o?o-a:a>u?u-a:0;n<.7&&Math.abs(d)<yC&&(c=nv(d/Math.max(.12,n*.7),-16,16))}let u=0;if(l.length&&l[0].y!==Q&&i>l[0].s[0]-60){let n=Math.max(0,l[0].s[0]-2-i)/(e.velocidade*Math.max(.3,Math.cos(e.inclinacao))),a=r.y+Math.sin(e.inclinacao)*e.velocidade*n,o=pC(l,t,a),[s,c]=[o.y[0]+2.4,o.y[1]-2.4],d=o.raio?T6(o,t,a,2.4).y-a:a<s?s-a:a>c?c-a:0;if(n<.7&&Math.abs(d)<yC&&(u=nv(d/Math.max(.12,n*.7),-16,16)),this.contorna>0){let e=pC(l,t,r.y),[n,i]=e.y;u=nv(((e.raio?T6(e,t,r.y,5.4).y:nv(r.y,n+5.4,i-5.4))-r.y)*2.5,-14,14),Math.abs(u)>3&&(this.contorna=Math.max(this.contorna,.5))}}if(this.ergue+=(u-this.ergue)*(1-Math.exp(-n/.07)),Math.abs(this.ergue)>.01&&(r.y+=this.ergue*n),e.batidas!==this.batidas&&(e.batidas>this.batidas&&(this.contorna=bC,this.perderForca(),this.ritmo.bater(this.distancia)),this.batidas=e.batidas),this.contorna>0){this.contorna-=n;let i=nv(t,a,o)-t;this.colisao.maisPerto(r,6,this.contato);let{distancia:s,normal:l}=this.contato,u=s<5&&l.x*rS.x+l.z*rS.z<-.5;if(u){let e=Math.max(0,4-s)*7*n;r.x+=l.x*e,r.z+=l.z*e}Math.abs(i)>.2&&(c=nv(i*2.5,-8,8)*(1-.7*Math.abs(e.intensidadeCurva)));let d=aS-Math.atan2(i,u?5:14);this.gira+=(nv(av(this.rumoAntes,d)*4,-1.7,xC)*(1-.7*Math.abs(e.intensidadeCurva))-this.gira)*(1-Math.exp(-n/.09));let f=Z(0,.4,this.contorna),{intensidadeCurva:p}=e,m=s<6&&(l.x*Math.cos(e.direcao)-l.z*Math.sin(e.direcao))*p<-.05?0:-p*e.ajustes.forcaCurva*n;e.direcao=this.rumoAntes+(this.gira*n+m)*f+av(this.rumoAntes,e.direcao)*(1-f),!u&&Math.abs(i)<.2&&Math.abs(av(e.direcao,aS))<.15&&(this.contorna=Math.min(this.contorna,.5));let h=this.sAntes-this.onde(r).s;h>0&&(!u||s>3)&&(r.x+=rS.x*h*.7,r.z+=rS.z*h*.7)}else this.gira=0;this.escorrega+=(c-this.escorrega)*(1-Math.exp(-n/.07)),Math.abs(this.escorrega)>.01&&(r.x+=iS.x*this.escorrega*n,r.z+=iS.z*this.escorrega*n)}antesS=0;mexeu=0;semVento=0;ar={tempo:0,empurra:0,sopro:0};cede(e){return 1-v5.cede*Z(.08,.7,Math.abs(e.intensidadeCurva))}amaciar(e,t){let{ar:n}=this;if(this.modulo!==`vento`||e.voltando||this.contorna>0||t<=0){Object.assign(n,{tempo:0,empurra:0});return}let r=(e.velocidade-this.semVento)/t,i=e.ajustes.velocidade*w0.correnteVelocidade;n.tempo+=t,n.empurra=iv(n.empurra,r*this.cede(e)*Z(0,v5.entra,n.tempo)*Z(i,i-10,e.velocidade),v5.empurra,t),e.velocidade=this.semVento+n.empurra*t}embalar(e,t,n,r){let i=this.trecho,a=this.faixa;if(i!==this.daFaixa)this.daFaixa?.nome===`vento`&&a.seguiu>y5.salto*(this.daFaixa.ajuda?.66:1)&&this.saltar(`salto`),this.daFaixa=i,this.faixa={dentro:0,seguiu:0,sopros:[0,0,0],feitos:0,guaras:0};else if(this.salto>0&&(this.salto-=r,e.velocidade<y5.queda.ate&&(e.velocidade+=15*r)),this.mexeu=Math.abs(this.quer.virar)>.12?1.2:Math.max(0,this.mexeu-r),a.dentro=n>0&&n<5&&!this.submersa&&this.mexeu>0?C5(i,this.s,t):0,i.nome===`vento`){let{longo:t,carga:o,acelera:s,ate:c}=y5.sopro,l=x5(i,this.s),u=this.ar.sopro=iv(this.ar.sopro,l>=0?a.dentro:0,v5.sopro,r);if(u>.01&&n>0&&n<5){let t=(S5(i,this.s).x-S5(i,this.s-n).x)*u*y5.sopro.leva;e.posicao.x+=iS.x*t,e.posicao.z+=iS.z*t,e.posicao.y+=Math.max(0,dS(this.s)+2-e.posicao.y)*3*u*r,e.velocidade+=s*u*this.cede(e)*Z(c,c-6,e.velocidade)*r}if(a.dentro&&l>=0){let e=Math.min(1-a.sopros[l],a.dentro*n/(t-14));a.sopros[l]+=e,a.seguiu+=e,this.devolver+=o*e}l>=a.feitos&&a.sopros[l]>.7&&this.aoSeguir(`sopro`,a.feitos=l+1)}else if(i.nome===`mar`||i.nome===`borda`){let{acelera:t,ate:o}=y5.queda,{de:s,ate:c}=y5.queda[i.nome];if(a.dentro){let i=a.dentro*n/(c-s-12);a.seguiu+=i,e.velocidade<o&&(e.velocidade+=t*a.dentro*r)}a.guaras<3&&a.seguiu>y5.guaras[a.guaras]&&this.aoSeguir(`guara`,++a.guaras),a.guaras===3&&!a.feitos&&(i.nome===`mar`?this.submersa:this.s>c)&&(a.feitos=1,this.saltar(`entrada`))}}saltar(e){this.salto=.8,this.aoSeguir(e,0)}soprar(e,t){let n=e.posicao,{chao:r,cima:i}=this.adiante(this.onde(n).s),a=this.antes,o=0;if(a.valem&&Math.abs(n.y-a.y)<90*t&&Math.abs(r-a.chao)<90*t){let s=(n.y-a.y)/t,c=n.y-r;if((o=Math.max(0,(r-a.chao)/t-s-(c-lC)*2.4))===0&&n.y>i&&(o=-Math.min(22,(n.y-i)*.8)),c<18&&this.modulo===`vento`&&e.velocidade<40&&(e.velocidade+=16*t),this.modulo===`mar`&&this.s>$.boca){let n=this.s>$.sobe-90?68:52;e.velocidade<n&&(e.velocidade+=(n>60?34:20)*t+Math.max(0,42-e.velocidade)*5*t)}}this.sopro+=(o-this.sopro)*(1-Math.exp(-t/(o>this.sopro?.05:o<0?.5:.2))),Math.abs(this.sopro)>.01&&(n.y+=this.sopro*t),this.antes={x:this.onde(n).x,y:n.y,chao:r,cima:i,valem:!0}}get colisao(){return this.forte>0?this.inteiras:this.todas}voar(e,t,n){this.ritmo.ajuda=this.ajuda;let{ajustes:r}=e;e.ajustes=Object.assign(this.ajustes,r,this.ajuda?rw:null,{velocidade:r.velocidade+this.ritmo.mais(this.distancia)}),e.passo(t,n),e.ajustes=r,this.embalado=Math.max(0,this.embalado-n);let i=r.velocidade*w0.velocidadeMaxima;e.velocidade=Math.min(e.velocidade,i+(tw.teto-i)*Math.min(1,this.embalado/tw.volta)),this.doVoo=e.velocidade}embarcar(e){[`vento`,`borda`,`mar`].includes(this.modulo)||(this.embalado=tw.dura+tw.volta,this.empurra={de:this.doVoo,ate:Math.min(tw.teto,e),falta:w0.cargaEntrega+.1})}empurrar(e,t){let n=this.empurra;n.falta<=0||(e.voltando||e.sacudida>0?this.embalado=n.falta=0:(n.falta=Math.max(0,n.falta-t),e.velocidade=Math.max(e.velocidade,n.de+(n.ate-n.de)*Math.min(1,1-(n.falta-.1)/w0.cargaEntrega))))}girar(e,t,n){let r=n.carga>=1&&!e.voltando;r&&this.armar(e),r&&e.giro>0?this.guardado={virar:t}:e.pedirGiro(t,r&&this.naMira(e,1.2))}get podeQuebrar(){return this.cheiaHa>nw}get resta(){return this.destino&&this.forte>0?1:this.forte/EC}perderForca(){this.forte=0,this.naFila=!1,this.destino=this.guardado=null}armar(e){let t=this.onde(e.posicao).s,n=this.trechos.filter(n=>n.racha&&t<n.de+n.racha.s[1]&&n.de+n.racha.s[0]-t<=e.velocidade*ew).at(-1);n&&(this.destino=n.racha,this.forte=EC)}usarCarga(e,t,n){e.voltando||e.sacudida!==0||this.modulo===`mar`||e.raspando>.05&&t.giroNaoEnche&&e.giro>0||(e.raspando>.05?t.carga=Math.min(1,t.carga+e.raspando*n*Math.max(0,e.velocidade/sw.pedra-1/w0.cargaSegundos)):e.rasanteNaAgua>.05&&e.tocouAgua>w0.aguaEspera&&t.carga<1&&(t.carga=nv(t.carga+e.rasanteNaAgua*n*(e.velocidade/sw.agua-1/w0.cargaAgua),0,1))),this.raspa>0&&!e.voltando&&t.receber(this.raspa*n),(this.destino?.passou||!this.trechos.some(e=>e.racha===this.destino))&&(this.destino=null),this.destino||(this.forte=Math.max(0,this.forte-n)),this.forte===0&&(this.naFila=!1);let r=this.usada;if(this.usada=!1,r&&t.solturas===this.solturas&&(t.carga=0),t.solturas>this.solturas&&t.ultima>=1&&this.embarcar(this.doVoo+tw.mais),this.empurrar(e,n),t.solturas>this.solturas&&t.ultima>=1&&!r&&(this.forte=EC,this.armar(e)),this.solturas=t.solturas,this.cheiaHa=t.carga>=1?this.cheiaHa+n:0,this.devolver>0&&t.receber(this.devolver),this.devolver=0,(t.pronta||this.ajuda&&this.cheiaHa>nw)&&!this.guardado&&this.naMira(e)&&this.girar(e,0,t),this.guardado&&t.carga<1&&(this.guardado=null),this.guardado&&e.giro===0){let{virar:n}=this.guardado;this.guardado=null,this.girar(e,n,t)}this.semVento=e.velocidade}get apertada(){let e=this.trecho.de+this.s;return this.trechos.some(t=>t.passagens.some(n=>t.de+n.s[1]>e&&t.de+n.s[0]<e+170)||t.soltas.some(n=>n.tipo===`pilar`&&t.de+n.s[1]>e&&t.de+n.s[0]<e+170))}naMira(e,t=.8){let{x:n,s:r}=this.onde(e.posicao),i=this.trechos.find(e=>e.racha&&r<e.de+e.racha.s[0]);if(!i)return!1;let a=av(e.direcao,aS),o=e.velocidade*Math.cos(e.inclinacao)*Math.cos(a),s=(i.de+i.racha.s[0]-r)/Math.max(1,o);if(o<10||s>t)return!1;let c={x:n+Math.tan(a)*o*s,y:e.posicao.y+Math.sin(e.inclinacao)*e.velocidade*s};return i.racha.colisao.maisPerto(cS(c.x,c.y,i.de+i.racha.s[0]+Math.min(3,(i.racha.s[1]-i.racha.s[0])/2)),10,this.contato).distancia<(this.vaiQuebrar?6:1)}quebrar(e){let t=this.trechos.find(t=>t.racha&&this.distancia<t.de+t.racha.s[1]+20&&t.racha.colisao.maisPerto(e.posicao,10,this.contato).distancia<=lw);if(!t)return;let{racha:n}=t;t.pedras=t.pedras.filter(e=>e.tom!==`rachada`),t.passagens=t.passagens.filter(e=>e.s[0]!==n.s[0]),t.soltas=t.soltas.filter(e=>!e.rachada),t.racha=null,this.quebradas=this.naFila?this.quebradas+1:0,this.usada=this.cheiaHa>0&&!this.naFila,this.perderForca();let r=t.nome===`fila`?this.trechos[this.trechos.indexOf(t)+1]:void 0;if(r?.nome===`fila`&&r.racha){this.forte=EC,this.destino=r.racha,this.naFila=!0;let{x:t}=this.onde(e.posicao);r.premios.push({tipo:`premio`,s:r.racha.s[0]/2,x:t,y:Math.max(5.5,e.posicao.y)}),this.embarcar(Math.max(this.doVoo,e.ajustes.velocidade+this.ritmo.mais(this.distancia)+tw.mais))}else n.pequena&&this.premiar(e,t,n);this.juntar(),this.aoQuebrar(n,t.de,t.nome===`fila`?{vez:this.quebradas,ultima:r?.nome!==`fila`}:null)}premiar(e,t,n){let{x:r}=this.onde(e.posicao),i=Math.max(5.5,e.posicao.y),a=t.de+n.s[1],o={s:a+200,x:r,y:i};for(let e of this.trechos){for(let t of e.soltas)i<t.alto&&e.de+t.s[0]>a+5&&e.de+t.s[0]<o.s&&(o={s:e.de+t.s[0],x:t.linha,y:i});for(let t of e.passagens)if(e.de+t.s[0]>a+5&&e.de+t.s[0]<o.s){let n=nx(pC(e.passagens.filter(e=>e.s[0]===t.s[0]),r,i));o={s:e.de+t.s[0],x:t.x===Q?r:n.x,y:t.y===Q?i:n.y}}}let s=o.s-a,c=[(o.x-r)/s,(o.y-i)/s];if(t.nome===`vento`){let[i,a]=[r-uw(n.s[1],t.lado,t.arranjo),e.posicao.y-dS(n.s[1])];t.premios.push(...cw.premios.map(e=>{let r=n.s[1]+e,o=1-e/75;return{tipo:`premio`,s:r,x:uw(r,t.lado,t.arranjo)+i*o,y:dS(r)+a*o,vai:[0,dS(r+.5)-dS(r-.5)]}}))}else t.premios.push(...cw.premios.map(e=>({tipo:`premio`,s:n.s[1]+e,x:r+c[0]*e,y:i+c[1]*e,vai:c})))}passo(e,t){this.amaciar(e,t);let n=e.posicao,{x:r,s:i}=this.onde(n);this.distancia=Math.max(this.distancia,i);let a=this.trechos.findIndex(e=>i<e.de+e.comprido);a<0&&(a=this.trechos.length-1);let o=this.trecho=this.trechos[a];this.modulo=o.nome,this.s=i-o.de,a>1&&(this.trechos.splice(0,a-1),this.completar(),this.juntar());for(let e of this.trechos)for(let t of[...e.passagens,...e.soltas.filter(e=>e.tipo===`pilar`)]){let n=e.de+t.s[1];n<=this.contado||n>this.distancia||n<this.ultimoObstaculo+60||(this.passados++,this.ultimoObstaculo=n)}this.contado=this.distancia,this.forte>0&&this.quebrar(e);let s=this.trechos.find(e=>e.racha&&!e.racha.passou);if(s){let t=s.racha;s.de+t.s[0]-i>25&&(t.batidas=e.batidas),i>s.de+t.s[1]+1&&(t.passou=!0,!t.pequena&&e.batidas===t.batidas&&(this.devolver=ow,this.aoPassarPeloBuraco()))}this.submersa=this.modulo===`mar`&&this.s>$.boca&&this.s<tS&&n.y<0,this.submersa&&(this.caiu=!0),this.modulo===`mar`?this.s<$.volta?this.naAgua||=this.submersa:this.naAgua&&=this.submersa:this.naAgua=!1,this.entra=this.modulo===`mar`&&!this.caiu&&this.antes.valem&&n.y<this.antes.y&&n.y>0?n.y*t/(this.antes.y-n.y):null;let c=(this.modulo===`borda`||this.modulo===`mar`)&&!this.caiu;if(this.modulo===`mar`?this.caiu||=this.s>$.chega:this.modulo===`borda`?this.s>100&&n.y<90&&e.inclinacao>-.45&&(this.caiu=!0):this.caiu=!1,this.silencio=nv(this.silencio+(c?t/.8:-t/.1),0,1),e.voltando){this.antes.valem=!1;return}this.soprar(e,t),this.embalar(e,r,i-this.antesS,t),this.antesS=i,this.amparar(e,r,t);let{lado:l}=sC(this.modulo,this.s),u=0;if(this.modulo===`mar`&&this.s>$.boca&&this.s<tS){let e=w9(this.s,this.trecho.lado),i=(n.y-e.y)/e.ry;u=e.x,l=(e.rx-5)*Math.sqrt(Math.max(.1,1-i*i));let a=Math.hypot((r-u)/e.rx,i);if(a>.85&&n.y<0){let o=Math.min(40,400*(a-.85))*t/a;n.y-=i*o,n.x-=iS.x*((r-u)/e.rx)*o,n.z-=iS.z*((r-u)/e.rx)*o}}this.raspar(e,r,t);let d=Math.abs(r-u)-l;if(d>0){let e=-Math.sign(r-u)*Math.min(d,TC(d)*t);n.x+=iS.x*e,n.z+=iS.z*e}this.presa+=t,i>this.marco+15&&([this.marco,this.presa]=[i,0]);let f=Z(SC,4,this.presa);if(f>0){let i=mC(this.trecho,this.s,r,n.y),a=nv(i.x-r,-1,1)*16*f*t;n.x+=iS.x*a,n.z+=iS.z*a,n.y+=nv((i.y-n.y)/4,-1,1)*14*f*t,e.direcao+=nv(av(e.direcao,aS-Math.atan2(i.x-r,8))*6,-4,4)*f*t}let p=this.modulo===`mar`&&this.s>30,m=p&&this.s<tS?aS-Math.atan2(w9(this.s+10,this.trecho.lado).x-w9(this.s,this.trecho.lado).x,10):aS,h=av(e.direcao,m),g=f>0?0:p?1.6*Z(.3,.75,Math.abs(h)):Z(1.2,1.9,Math.abs(h));g>0&&(e.direcao+=Math.sign(h)*g*2*t)}raspar(e,t,n){if(this.raspa=0,this.modulo!==`mar`)return;let r=w9(this.s,this.trecho.lado),[i,a]=[(t-r.x)/r.rx,(e.posicao.y-r.y)/r.ry],o=Math.hypot(i,a);if(o<CC.descola&&(this.forcou=this.rendeu=0),this.s<$.fundo||e.posicao.y>-CC.fundo||o<CC.descola)return;let s=(this.quer.virar*i+this.quer.subir*a)/o;o>CC.cheia&&(this.forcou+=s>CC.empurra?n:-Math.min(this.forcou,n*.25)),this.forcou>CC.perdoa&&(this.rendeu=CC.ate),s>CC.empurra||this.quer.frear>.1||e.giro>0||this.rendeu>=CC.ate||(this.raspa=CC.forca*Z(CC.comeca,CC.cheia,o)*Math.min(1,e.velocidade/50),this.rendeu+=this.raspa*n)}get naParede(){let e=w9(this.s,this.trecho.lado),[t,n]=[(this.antes.x-e.x)/e.rx,(this.antes.y-e.y)/e.ry];return{vale:this.raspa>.02,rendeu:this.rendeu,lado:t,alto:n,perto:Math.hypot(t,n)}}get clima(){let e=this.modulo===`vento`||this.s>this.trecho.comprido-60&&this.trechos[this.trechos.indexOf(this.trecho)+1]?.nome===`vento`,{longo:t}=y5.sopro,n=u5[this.trecho.ajuda?`ajuda`:`conduzo`].em,r=e?this.modulo===`vento`?Math.max(.1,n.filter(e=>this.s>e-t/2).length/n.length):.1:0,i=(this.modulo===`borda`||this.modulo===`mar`)&&!this.caiu?nv((230-this.antes.y)/210,.05,1):null;return{musica:{calmo:this.modulo===`largada`||this.modulo===`respiro`,passados:this.passados,sobe:r,queda:i,entra:this.entra},alto:e||this.modulo===`borda`||this.modulo===`mar`&&!this.caiu,tenso:([`frestas`,`onda`,`frase`,`slalom`,`rasante`,`racha`,`fila`,`cantos`,`pedras`,`colunas`,`falesia`].includes(this.modulo)||this.modulo===`cena`&&this.s>100)&&!e,silencio:this.silencio}}},mw=`#e2593f`,hw=`#f2866a`,gw=`#2a2333`,_w=`#4a3438`;function vw(e={pena:mw,clara:hw,ponta:gw,bico:_w}){let[t,n,r,i]=[e.pena,e.clara,e.ponta,e.bico],a=[],o=[],s=[],c=(e,...t)=>{let n=new q(e);for(let e of t)a.push(...e),o.push(Math.max(0,Math.abs(e[0])-.04)),s.push(n.r,n.g,n.b)},[l,u,d,f]=[[0,.01,-.24],[0,.01,.22],[0,.06,-.02],[0,-.05,-.02]];for(let e of[-1,1]){let a=[e*.055,.005,-.02];c(t,l,a,d),c(t,u,d,a),c(n,l,f,a),c(n,u,a,f),c(t,[0,.025,-.4],[e*.022,.01,-.2],[0,.04,-.2]),c(i,[0,-.01,-.52],[e*.014,.015,-.38],[0,.03,-.38]),c(t,[0,.02,.16],[e*.085,.01,.35],[0,.015,.33]);let[o,s,p,m]=[[e*.04,.02,-.12],[e*.04,.015,.1],[e*.28,.03,-.15],[e*.27,.02,.07]],[h,g]=[[e*.41,.025,-.1],[e*.39,.02,.05]];c(t,o,p,s),c(n,s,p,m),c(t,p,h,m),c(n,m,h,g),c(r,h,[e*.5,.02,.03],g)}let p=new Si;return p.setAttribute(`position`,new J(a,3)),p.setAttribute(`asa`,new J(o,1)),p.setAttribute(`color`,new J(s,3)),p.computeVertexNormals(),p}var yw=2.7,bw=class{grupo=new _n;malha;jeito;tamanhos;m=new W;q=new Ce;giro=new Ct(0,0,0,`YXZ`);p=new B;t=new B;constructor(e,t){let n=vw();this.jeito=new us(new Float32Array(t*2),2),n.setAttribute(`jeito`,this.jeito);let r=new dd({vertexColors:!0,side:2,emissive:mw,emissiveIntensity:.28});r.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`void main() {`,`attribute float asa;
attribute vec2 jeito;
void main() {`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
  float ang = jeito.x + jeito.y * smoothstep(0.2, 0.46, asa);
  transformed.y += sin(ang) * asa;
  transformed.x -= sign(position.x) * asa * (1.0 - cos(ang));`)},r.customProgramCacheKey=()=>`ave`,this.malha=new vs(n,r,t),this.malha.frustumCulled=!1,this.tamanhos=Array(t).fill(0),this.grupo.add(this.malha),e.add(this.grupo)}atualizar(e,t){let n=!1;e.aves.forEach((e,r)=>{this.tamanhos[r]=e.espera>0?0:Math.min(1,this.tamanhos[r]+t*4);let i=this.tamanhos[r];n||=i>0;let a=Math.hypot(e.v.x,e.v.z);this.giro.set(Math.atan2(e.v.y,Math.max(6,a))*.8,Math.atan2(-e.v.x,-e.v.z),e.deitar*.9),this.m.compose(this.p.set(e.p.x,e.p.y,e.p.z),this.q.setFromEuler(this.giro),this.t.setScalar(yw*i)),this.malha.setMatrixAt(r,this.m);let o=.12+e.esforco*.75;this.jeito.setXY(r,.14+Math.sin(e.fase)*o,Math.sin(e.fase-1.1)*o*.6)}),this.malha.visible=n,this.malha.instanceMatrix.needsUpdate=!0,this.jeito.needsUpdate=!0}},xw=[[8,6,2,0],[10.8,8.5,2.9,.16],[9.4,2.5,1.6,.33],[13,5.5,2.4,.5]],Sw=xw.length*2,Cw=1,ww=2.6,Tw=16,Ew=5,eT=-1.2,tT=13,nT=.75,rT=class{peixes=[];olhar=0;aoRespingar=()=>{};colisao;contato=tv();rente=0;descanso=0;confere=0;batidas=0;direcao=0;curva=0;susto=!1;olhares=[];constructor(e){this.colisao=e,this.reiniciar()}reiniciar(){this.rente=this.descanso=this.confere=this.batidas=this.curva=this.olhar=0,this.olhares=[],this.susto=!1,this.peixes=[-1,1].flatMap(e=>xw.map((t,n)=>({p:{x:0,y:eT,z:0},v:{x:0,y:0,z:0},lado:e,vaga:n,estado:`fora`,t:0,abre:0,longe:[0,0]})))}get ativo(){return this.peixes.some(e=>e.estado!==`fora`)}passo(e,t,n,r=[0,0]){if(n<=0)return;this.curva=iv(this.curva,nv(av(this.direcao,e.direcao)/n,-3,3),.08,n),this.direcao=e.direcao;let i=e.batidas!==this.batidas;this.batidas=e.batidas,this.rente=e.rasanteNaAgua>.15&&!(e.solo>0)&&!e.voltando?this.rente+n:0,this.ativo||(this.descanso-=n,this.descanso<=0&&this.rente>Cw&&(this.confere-=n)<=0&&(this.confere=.25,this.tentar(e,t,r)));let a=this.susto||i||e.voltando||e.posicao.y>tT||Math.abs(this.curva)>nT;this.susto=!1;for(let t of this.peixes)t.estado!==`fora`&&this.mover(t,e,a,n);let o=this.olhares[0];this.olhar=iv(this.olhar,o?.lado??0,.16,n),o&&(o.tempo-=n)<=0&&this.olhares.shift()}tentar(e,t,[n,r]){if(Math.abs(this.curva)>nT*.5)return;let i=e.posicao,a=e.velocidade*3.6+14,[o,s]=[Math.sin(e.direcao),Math.cos(e.direcao)];for(let e of[0,.5,1]){let[t,n]=[i.x-o*a*e,i.z-s*a*e];if(by.some(([e,r,i])=>Math.hypot(t-e,n-r)<i))return}if(t.some(e=>{let[t,n]=[e.centro.x-i.x,e.centro.z-i.z],r=-t*o-n*s;return r>-10&&r<a+60&&Math.abs(t*s-n*o)<30+Math.max(0,r)*.7&&e.centro.y<60}))return;let c=n===r?[-1,1]:[n<r?-1:1];if(c.every(t=>this.cabe(e,t,a))){this.descanso=Tw;for(let e of this.peixes)c.includes(e.lado)&&([e.estado,e.t,e.abre]=[`espera`,-xw[e.vaga][3]-(e.lado>0?.1:0),0]);for(let e of c)this.olhares.push({lado:e,tempo:c.length>1?1.1:1.8})}}cabe(e,t,n){return!this.colisao||[7,13.5].every(r=>{let[i,a]=[this.daFera(e,t*r,0,2),this.daFera(e,t*r,n,2)];return this.colisao.caminhoLivre(i,a,Ew)>=1})}daFera(e,t,n,r){let[i,a]=[Math.sin(e.direcao),Math.cos(e.direcao)];return{x:e.posicao.x+a*t-i*n,y:r,z:e.posicao.z-i*t-a*n}}mover(e,t,n,r){e.t+=r;let[i,a,o]=xw[e.vaga];if(e.estado===`espera`){n?e.estado=`fora`:e.t>=0&&([e.estado,e.t,e.p]=[`plana`,0,this.lugar(t,e,i,a,o)]);return}let s={...e.p};if(e.estado===`plana`){let c=this.lugar(t,e,i,a,o);e.v={x:(c.x-s.x)/r,y:(c.y-s.y)/r,z:(c.z-s.z)/r},e.p=c,e.abre=Z(.1,.4,e.t),s.y<0&&c.y>=0&&this.aoRespingar(c,e.v,e.lado,!0);let l=this.colisao?this.colisao.maisPerto(c,8,this.contato).distancia<1.5:!1;if(this.susto||=l,e.t>ww||n||l){[e.estado,e.t]=[`mergulha`,0];let[n,r]=[Math.sin(t.direcao),Math.cos(t.direcao)],[i,a]=[c.x-t.posicao.x,c.z-t.posicao.z];e.longe=[i*r-a*n,-i*n-a*r],e.v.y=nv(e.v.y,-1,1)}return}let c=e.v.y-11*r,l=this.daFera(t,e.longe[0]+e.lado*4*e.t,e.longe[1]-5*e.t-5*e.t*e.t,s.y+c*r);e.v={x:(l.x-s.x)/r,y:c,z:(l.z-s.z)/r},e.p=l,e.abre=1-Z(.15,.5,e.t),s.y>=0&&e.p.y<0&&this.aoRespingar(e.p,e.v,e.lado,!1),e.p.y<eT&&(e.estado=`fora`)}lugar(e,t,n,r,i){let a=t.t/ww,o=1-(1-Math.min(1,t.t/.7))**2,s=eT+(i-eT)*o-i*.3*Z(.35,1,a)+Math.sin(t.t*3.1+t.vaga*2+t.lado)*.16*o;return this.daFera(e,t.lado*(n+(1-o)*1.5),r+4-a*7,s)}},iT={dorso:`#3f86c9`,risco:`#23466b`,nadadeira:`#c4ecf2`,contorno:`#1d2f52`,barriga:`#f8e8cb`,olho:`#2a2333`},aT=3,oT=144,sT=24,cT=.6,lT=.9;function uT(){let e=[],t=[],n=[],r=(r,i,...a)=>{let o=new q(r);for(let r of a)e.push(...r),t.push(i?Math.max(0,Math.abs(r[0])-.05):0),n.push(o.r,o.g,o.b)},i=(e,t)=>{let n=e.length,i=[0,1,2].map(t=>e.reduce((e,n)=>e+n[t],0)/n),a=e.map(e=>e.map((e,n)=>i[n]+(e-i[n])*t));for(let t=0;t<n;t++){let i=(t+1)%n;r(iT.contorno,!0,e[t],e[i],a[t]),r(iT.contorno,!0,a[t],e[i],a[i]),t>0&&t<n-1&&r(iT.nadadeira,!0,a[0],a[t],a[t+1])}},a=[[-.5,.004,.004],[-.4,.05,.055],[-.2,.078,.085],[.08,.068,.075],[.3,.032,.036],[.36,.02,.03]];for(let e=0;e+1<a.length;e++){let[[t,n,i],[o,s,c]]=[a[e],a[e+1]];for(let e of[-1,1]){let a=(a,l,u,d,f)=>{let[p,m,h,g]=[[e*n*l,i*u,t],[e*s*l,c*u,o],[e*n*d,i*f,t],[e*s*d,c*f,o]];r(a,!1,p,m,h),r(a,!1,h,m,g)};a(iT.dorso,0,1,.85,.5),a(iT.risco,.85,.5,1,.12),a(iT.barriga,1,.12,0,-1)}}for(let e of[-1,1])i([[e*.055,.03,-.24],[e*.36,.05,-.2],[e*.54,.06,-.04],[e*.5,.06,.03],[e*.06,.03,-.06]],.76),i([[e*.045,0,.1],[e*.21,.01,.2],[e*.19,.01,.25],[e*.04,0,.19]],.66),r(iT.olho,!1,[e*.054,.028,-.385],[e*.066,.03,-.345],[e*.06,0,-.36]);r(iT.dorso,!1,[0,.03,.33],[0,.16,.5],[0,0,.41]),r(iT.dorso,!1,[0,-.03,.33],[0,0,.41],[0,-.2,.54]);let o=new Si;return o.setAttribute(`position`,new J(e,3)),o.setAttribute(`asa`,new J(t,1)),o.setAttribute(`color`,new J(n,3)),o.computeVertexNormals(),o}var dT=class{grupo=new _n;peixes;jeito;gotas;aneis;vivas=Array.from({length:oT},()=>({p:new B,v:new B,t:9,tamanho:1}));rodas=Array.from({length:sT},()=>({x:0,z:0,t:9,tamanho:1}));proxima=0;roda=0;tempo=0;m=new W;q=new Ce;giro=new Ct(0,0,0,`YXZ`);p=new B;t=new B;constructor(e){let t=uT();this.jeito=new us(new Float32Array(Sw*2),2),t.setAttribute(`jeito`,this.jeito);let n=new dd({vertexColors:!0,side:2});n.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`void main() {`,`attribute float asa;
attribute vec2 jeito;
void main() {`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
  float fecha = 1.0 - jeito.x;
  transformed.x -= sign(position.x) * asa * (fecha * 0.85 + (1.0 - cos(jeito.y)));
  transformed.z += asa * fecha * 0.8;
  transformed.y += asa * sin(jeito.y);`),e.fragmentShader=e.fragmentShader.replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
  totalEmissiveRadiance += diffuseColor.rgb * 0.34;`)},n.customProgramCacheKey=()=>`peixe`,this.peixes=new vs(t,n,Sw),this.gotas=new vs(new bu(.12,1),new eo({color:`#e6f7ff`,fog:!1}),oT);let r=new wu(.82,1,20);r.rotateX(-Math.PI/2),this.aneis=new vs(r,new eo({color:`#d5ebe6`}),sT),this.grupo.add(this.peixes),e.add(this.grupo,this.gotas,this.aneis);for(let e of[this.peixes,this.gotas,this.aneis])e.frustumCulled=!1}respingar(e,t,n){let r=()=>Math.random()-.5;this.rodas[this.roda++%sT]={x:e.x,z:e.z,t:0,tamanho:n?1.5:1.9};for(let n=0;n<9;n++){let n=this.vivas[this.proxima++%oT];n.t=0,n.tamanho=.5+Math.random()*.8,n.p.set(e.x+r()*.6,.08,e.z+r()*.6);let i=.55+Math.random()*.35;n.v.set(t.x*i+r()*4,2.2+Math.random()*3,t.z*i+r()*4)}}mostrar(e){this.grupo.visible=this.gotas.visible=this.aneis.visible=e}atualizar(e,t){this.tempo+=t,this.peixes.visible=e.ativo,e.ativo&&(e.peixes.forEach((e,t)=>{let n=e.estado===`fora`||e.estado===`espera`,r=Math.max(8,Math.hypot(e.v.x,e.v.z)),i=Math.max(-.95,Math.min(.7,Math.atan2(e.v.y,r)*3.2));this.giro.set(i,Math.atan2(-e.v.x,-e.v.z),Math.sin(this.tempo*2.3+t)*.12-e.lado*.08),this.m.compose(this.p.set(e.p.x,e.p.y,e.p.z),this.q.setFromEuler(this.giro),this.t.setScalar(n?0:aT)),this.peixes.setMatrixAt(t,this.m),this.jeito.setXY(t,e.abre,.16+Math.sin(this.tempo*31+t*1.7)*.07)}),this.peixes.instanceMatrix.needsUpdate=this.jeito.needsUpdate=!0),this.gotas.visible=this.vivas.some(e=>e.t<cT),this.gotas.visible&&(this.vivas.forEach((e,n)=>{e.t+=t,e.v.y-=14*t,e.p.addScaledVector(e.v,t);let r=e.p.y<0?0:e.tamanho*Math.sqrt(Math.max(0,1-e.t/cT));this.gotas.setMatrixAt(n,this.m.makeScale(r,r*1.3,r).setPosition(e.p))}),this.gotas.instanceMatrix.needsUpdate=!0),this.aneis.visible=this.rodas.some(e=>e.t<lT),this.aneis.visible&&(this.rodas.forEach((e,n)=>{e.t+=t;let r=Math.min(1,e.t/lT),i=r<1?e.tamanho*(.3+r*.9):0;this.aneis.setMatrixAt(n,this.m.makeScale(i,1,i).setPosition(e.x,.09,e.z))}),this.aneis.instanceMatrix.needsUpdate=!0)}},fT={ar:4,agua:3},pT=class{aves=[0,0];peixes=[0,0];anda=50;vira=0;sobe=0;rente=!1;salta=!1;argolas=()=>[];dono={ar:``,agua:``};descanso={ar:0,agua:0};antes={aqui:0,x:0,y:0};zerar(){this.dono={ar:``,agua:``},this.descanso={ar:0,agua:0},[this.aves,this.peixes,this.rente]=[[0,0],[0,0],!1]}passo(e,t,n){if(n<=0)return;t<this.antes.aqui-5&&this.zerar();let{x:r,y:i}=e.antesDaFera,a=Math.min(1,n/.3),o=(t-this.antes.aqui)/n;o>0&&o<150&&(this.anda+=(Math.max(30,o)-this.anda)*a,this.vira+=((r-this.antes.x)/n-this.vira)*a,this.sobe+=((i-this.antes.y)/n-this.sobe)*a),this.antes={aqui:t,x:r,y:i};for(let e of[`ar`,`agua`])this.dono[e]||(this.descanso[e]-=n)}livre(e,t){return this.dono[e]===t||!this.dono[e]&&this.descanso[e]<=0}tomar(e,t,n){this.dono[e]=t,e===`ar`?this.aves=n:this.peixes=n}largar(e,t){this.dono[e]===t&&(this.tomar(e,``,[0,0]),this.descanso[e]=t===`fundo`&&this.rente?.3:fT[e])}lados([e,t],[n,r]){return e&&t?n&&r?[-1,1]:[]:e?r?[1]:[]:t?n?[-1]:[]:[...n?[-1]:[],...r?[1]:[]]}semArgola(e,t){return this.argolas().every(n=>Math.hypot(n.x-e.x,n.y-e.y,n.z-e.z)>t)}},mT={x:310,y:217,r:50,x0:60,x1:565,y0:25,y1:410},hT=[[[[285,165],[270,135],[240,100],[190,97],[120,75],[60,72]],[[240,100],[230,68],[226,25]],[[262,228],[215,235],[155,228],[115,202],[60,188]],[[155,228],[118,262],[72,280],[60,284]],[[270,135],[222,175],[215,235]],[[288,268],[272,310],[242,348],[185,370],[160,410]],[[242,348],[250,410]],[[355,190],[400,180],[450,140],[480,125],[565,110]],[[450,140],[465,100],[475,25]],[[400,180],[427,230],[388,278]],[[345,248],[388,278],[435,305],[500,297],[565,308]],[[435,305],[457,360],[465,410]]],[[[275,182],[235,132],[198,107],[120,92],[60,62]],[[198,107],[165,25]],[[235,132],[285,90],[340,127]],[[325,168],[340,127],[365,85],[392,25]],[[360,212],[420,203],[500,200],[565,168]],[[500,200],[565,230]],[[332,265],[370,330],[408,410]],[[262,245],[180,288],[120,290],[60,298]],[[180,288],[130,355],[97,410]]],[[[290,168],[268,105],[235,65],[190,25]],[[268,105],[270,25]],[[262,210],[192,187],[115,180],[60,172]],[[192,187],[163,250],[200,297]],[[268,252],[200,297],[165,325],[60,352]],[[165,325],[118,410]],[[355,190],[400,168],[440,130],[500,122],[565,121]],[[440,130],[460,95],[494,25]],[[400,168],[447,210],[428,262]],[[358,240],[428,262],[490,292],[565,290]],[[490,292],[565,362]],[[328,265],[360,335],[388,410]]],[[[262,200],[215,188],[185,178],[110,187],[60,185]],[[185,178],[148,120],[60,60]],[[215,188],[190,255],[250,292]],[[285,262],[250,292],[222,345],[165,385],[130,410]],[[222,345],[212,410]],[[335,170],[380,115],[430,85],[565,32]],[[380,115],[407,25]],[[358,208],[440,185],[500,150],[565,131]],[[440,185],[460,250],[408,292]],[[345,248],[408,292],[440,325],[510,340],[565,362]],[[440,325],[485,410]]]],gT=e=>e.map(([e,t])=>[(e-345)/180,1-t/392]),_T=[[[438,-10],[455,65],[425,155],[445,215],[420,300],[438,350],[432,400]],[[455,65],[530,30]],[[425,155],[390,162],[340,155]],[[445,215],[490,195],[530,208]],[[420,300],[365,325],[340,340]],[[438,350],[470,340],[530,356]]].map(e=>gT(e)),vT=[[[205,327],[215,350],[168,378],[85,390]],[[168,378],[168,430]],[[215,350],[245,375],[262,395],[278,430]]].map(e=>e.map(([e,t])=>[(e-70)/260,(428-t)/103])),yT={meia:.4,coroa:[0,740,880,1174.7,1480],coroaEntra:.36,coroaVolume:.1,corrida:[[0,440],[.07,587.3],[.14,659.3],[.21,740],[.28,880]],corridaVolume:.085,pronta:[[.5,587.3],[.68,880]],prontaVolume:.08},bT=60/140,xT=bT*4,ST={viola:{compassos:16},base:{compassos:16},flauta:{compassos:16,corte:2800},mao:{compassos:4},cordas:{compassos:16},grave:{compassos:16},zabumba:{compassos:4,corte:4300},caixa:{compassos:4,corte:4300},pifano:{compassos:16,corte:2800},altivez:{compassos:16},rajada:{compassos:4},galope:{compassos:16,sohNoFrenesi:!0},chamada:{compassos:16,sohNoFrenesi:!0},"triangulo-1":{compassos:4,sohNoFrenesi:!0},"triangulo-2":{compassos:4,sohNoFrenesi:!0},"triangulo-3":{compassos:4,sohNoFrenesi:!0},agua:{compassos:16,soNaPista:!0},"agua-com-vida":{compassos:16,soNaPista:!0}},CT=.5,wT={calmaria:{viola:.95,base:.35},planar:{base:.95,flauta:.8},pulso:{base:.55,flauta:.35,mao:.6,cordas:.4,zabumba:.5},alturas:{base:.45,flauta:.35,altivez:1},frenesi:{base:.3,altivez:.3,cordas:.85,mao:.4,caixa:.7,zabumba:1,pifano:.9,rajada:.8},frenesiMais:{altivez:.4,mao:.6,caixa:.75,zabumba:1,pifano:.9,galope:1,chamada:.9,rajada:.9,grave:.2,"triangulo-1":1,"triangulo-2":1,"triangulo-3":1}},TT={virada:.95,chegada:.95,fecho:.9,"mergulho-na-agua":.95,"saida-da-agua":.8,"triangulo-na-borda":.3},ET=[`mergulho-na-agua`,`saida-da-agua`,`triangulo-na-borda`],eE={entra:.5,antes:.5,resto:xT,fecha:.45,some:1.6,cancela:.3,baseComVida:.85,abafa:[1500,5200],abre:5,virada:.7,chegada:1,minimo:.2,frenesiAcimaDe:56,ventoQueSobra:.1},tE={deUmaVez:[`zabumba`,`caixa`,`mao`,`cordas`,`galope`],viradaMinima:.2,antes:2,subir:{deUmaVez:.02,resto:.25},descer:{deUmaVez:.06,resto:.7,altivez:2.6,entra:1.7},calmas:{entra:1.5,sai:2.2},desiste:.5,mergulho:.5},nE={frenesi:{tunel:1,compassos:4,abaixoDe:45,por:3},frenesiMais:{compassos:8},alturas:{acimaDe:150,por:2,saiAbaixoDe:110},calmaria:{depoisDe:12,abaixoDe:35},minimo:2,sobe:.3,desce:1.8,trocaDeLugar:1,raspar:{mao:.95,cordas:.85,naAgua:.5,some:1},risco:{grave:.6,multiplicador:3,circulo:8},mergulho:{grave:.6,resta:.08},batida:{hz:600,por:.4},agua:{hz:2200,por:.25},respiro:{depoisDe:180,dura:[20,30],some:4},ventoNoFrenesi:.7,geral:.6,menu:.6,espaco:{boostPouca:[.72,.35],boostMeia:[.6,.5],boostCheio:[.32,.8],circulo:[.6,.5],dezDeDez:[.35,2.6],carga:[.7,.4],barraDegrau:[.7,.25],barraCheia:[.65,.6]},taxa:24e3,espera:1.5},rE={frenesi:{seguidos:3,denovo:5,carga:.7,rapido:[55,2],sai:[40,5],dura:5},calma:8,minimo:2,sobe:{mao:.8,zabumba:.75,cordas:.35},queda:{grave:.8,cordas:[.35,.95],mao:[.4,.95]},recolhe:{compassos:1,percussao:.75,resto:.35}};export{yx as $,W as $n,m2 as $t,pw as A,uc as An,f3 as At,h7 as B,J as Bn,x4 as Bt,b9 as C,ev as Cn,si as Cr,b3 as Ct,$ as D,C0 as Dn,mt as Dr,v3 as Dt,rw as E,w0 as En,ft as Er,h3 as Et,uw as F,q as Fn,C4 as Ft,S5 as G,bu as Gn,s4 as Gt,f7 as H,Tn as Hn,m4 as Ht,cC as I,os as In,r3 as It,o5 as J,vs as Jn,l4 as Jt,n5 as K,us as Kn,x2 as Kt,lS as L,wf as Ln,T4 as Lt,dS as M,Si as Mn,d3 as Mt,w9 as N,oc as Nn,u3 as Nt,v9 as O,S0 as On,_3 as Ot,pC as P,Sc as Pn,t3 as Pt,bx as Q,A as Qn,h2 as Qt,T9 as R,ne as Rn,w4 as Rt,vw as S,Z as Sn,ed as Sr,e6 as St,uS as T,T0 as Tn,B as Tr,m3 as Tt,T7 as U,_n as Un,p4 as Ut,e9 as V,u as Vn,y4 as Vt,y5 as W,lf as Wn,h4 as Wt,c5 as X,a as Xn,d4 as Xt,l5 as Y,xu as Yn,f4 as Yt,h5 as Z,o as Zn,o4 as Zt,pT as _,ov as _n,ll as _r,E3 as _t,wT as a,iy as an,Su as ar,Sx as at,rT as b,nv as bn,is as br,t6 as bt,CT as c,dy as cn,Cu as cr,t8 as ct,ET as d,l2 as dn,b as dr,T6 as dt,wy as en,yo as er,_x as et,tE as f,p2 as fn,v as fr,w6 as ft,mT as g,lv as gn,ld as gr,u6 as gt,vT as h,ny as hn,En as hr,d6 as ht,xT as i,Ey as in,gn as ir,mx as it,aS as j,oi as jn,l3 as jt,x9 as k,mr as kn,y3 as kt,bT as l,uy as ln,rc as lr,n8 as lt,_T as m,Tv as mn,k as mr,a6 as mt,yT as n,xy as nn,dd as nr,xx as nt,rE as o,ry as on,Sf as or,ux as ot,hT as p,i2 as pn,e as pr,b6 as pt,u5 as q,Tf as qn,u4 as qt,ST as r,Cy as rn,r as rr,fx as rt,nE as s,fy as sn,xf as sr,d8 as st,eE as t,Sy as tn,eo as tr,dx as tt,TT as u,u2 as un,Ce as ur,Q as ut,dT as v,iv as vn,Tu as vr,i6 as vt,h9 as w,tv as wn,z as wr,p3 as wt,bw as x,rv as xn,fi as xr,n6 as xt,uT as y,av as yn,ls as yr,r6 as yt,_7 as z,Ct as zn,v4 as zt};