var e=1e3,t=1001,n=1002,r=1003,i=1004,a=1006,o=1008,s=1009,c=1012,l=1014,u=1015,d=1016,f=1017,p=1018,m=1020,h=1023,g=1026,_=1027,v=1028,y=1029,b=1030,x=1031,S=1033,C=2300,w=2301,T=2302,E=2303,D=2400,O=2401,ee=2402,k=`srgb`,te=`srgb-linear`,ne=`linear`,A=`srgb`,j=7680,re=35044,ie=35048,ae=2e3;function M(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function oe(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function se(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function ce(){let e=se(`canvas`);return e.style.display=`block`,e}var le={};function ue(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function de(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function N(...e){e=de(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function P(...e){e=de(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function fe(...e){let t=e.join(` `);t in le||(le[t]=!0,N(...e))}function pe(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var me={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},he=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},ge=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),_e=Math.PI/180,ve=180/Math.PI;function ye(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(ge[e&255]+ge[e>>8&255]+ge[e>>16&255]+ge[e>>24&255]+`-`+ge[t&255]+ge[t>>8&255]+`-`+ge[t>>16&15|64]+ge[t>>24&255]+`-`+ge[n&63|128]+ge[n>>8&255]+`-`+ge[n>>16&255]+ge[n>>24&255]+ge[r&255]+ge[r>>8&255]+ge[r>>16&255]+ge[r>>24&255]).toLowerCase()}function be(e,t,n){return Math.max(t,Math.min(n,e))}function xe(e,t){return(e%t+t)%t}function Se(e,t,n){return(1-n)*e+n*t}function Ce(e){return 2**Math.floor(Math.log2(e))}function we(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function Te(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=we(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function Ee(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=we(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var F=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=be(this.x,e.x,t.x),this.y=be(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=be(this.x,e,t),this.y=be(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(be(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(be(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},et=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:N(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(be(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(nt.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(nt.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=be(this.x,e.x,t.x),this.y=be(this.y,e.y,t.y),this.z=be(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=be(this.x,e,t),this.y=be(this.y,e,t),this.z=be(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(be(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return tt.copy(this).projectOnVector(e),this.sub(tt)}reflect(e){return this.sub(tt.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(be(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},tt=new I,nt=new et,L=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return fe(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(rt.makeScale(e,t)),this}rotate(e){return fe(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(rt.makeRotation(-e)),this}translate(e,t){return fe(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(rt.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},rt=new L,it=new L().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),at=new L().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),ot=function(){let e={enabled:!0,workingColorSpace:te,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=st(e.r),e.g=st(e.g),e.b=st(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=ct(e.r),e.g=ct(e.g),e.b=ct(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?ne:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[te]:{primaries:t,whitePoint:r,transfer:ne,toXYZ:it,fromXYZ:at,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:k},outputColorSpaceConfig:{drawingBufferColorSpace:k}},[k]:{primaries:t,whitePoint:r,transfer:A,toXYZ:it,fromXYZ:at,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:k}}}),e}();function st(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function ct(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var lt,ut=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{lt===void 0&&(lt=se(`canvas`)),lt.width=e.width,lt.height=e.height;let t=lt.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=lt}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=se(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=st(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(st(t[e]/255)*255):t[e]=st(t[e]);return{data:t,width:e.width,height:e.height}}return N(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},dt=0,ft=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:dt++}),this.uuid=ye(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(pt(r[t].image)):e.push(pt(r[t]))}else e=pt(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function pt(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?ut.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(N(`Texture: Unable to serialize Texture.`),{})}var R=0,mt=new I,ht=class r extends he{constructor(e=r.DEFAULT_IMAGE,n=r.DEFAULT_MAPPING,i=t,c=t,l=a,u=o,d=h,f=s,p=r.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:R++}),this.uuid=ye(),this.name=``,this.source=new ft(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=c,this.magFilter=l,this.minFilter=u,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new F(0,0),this.repeat=new F(1,1),this.center=new F(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new L,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(mt).x}get height(){return this.source.getSize(mt).y}get depth(){return this.source.getSize(mt).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){N(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?N(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(r){if(this.mapping!==300)return r;if(r.applyMatrix3(this.matrix),r.x<0||r.x>1)switch(this.wrapS){case e:r.x-=Math.floor(r.x);break;case t:r.x=r.x<0?0:1;break;case n:Math.abs(Math.floor(r.x)%2)===1?r.x=Math.ceil(r.x)-r.x:r.x-=Math.floor(r.x)}if(r.y<0||r.y>1)switch(this.wrapT){case e:r.y-=Math.floor(r.y);break;case t:r.y=r.y<0?0:1;break;case n:Math.abs(Math.floor(r.y)%2)===1?r.y=Math.ceil(r.y)-r.y:r.y-=Math.floor(r.y)}return this.flipY&&(r.y=1-r.y),r}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ht.DEFAULT_IMAGE=null,ht.DEFAULT_MAPPING=300,ht.DEFAULT_ANISOTROPY=1;var gt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=be(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=be(this.x,e.x,t.x),this.y=be(this.y,e.y,t.y),this.z=be(this.z,e.z,t.z),this.w=be(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=be(this.x,e,t),this.y=be(this.y,e,t),this.z=be(this.z,e,t),this.w=be(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(be(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},_t=class extends he{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:a,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new gt(0,0,e,t),this.scissorTest=!1,this.viewport=new gt(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new ht({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:a,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new ft(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},vt=class extends _t{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},z=class extends ht{constructor(e=null,n=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},yt=class extends ht{constructor(e=null,n=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},B=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/bt.setFromMatrixColumn(e,0).length(),i=1/bt.setFromMatrixColumn(e,1).length(),a=1/bt.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(St,e,Ct)}lookAt(e,t,n){let r=this.elements;return Et.subVectors(e,t),Et.lengthSq()===0&&(Et.z=1),Et.normalize(),wt.crossVectors(n,Et),wt.lengthSq()===0&&(Math.abs(n.z)===1?Et.x+=1e-4:Et.z+=1e-4,Et.normalize(),wt.crossVectors(n,Et)),wt.normalize(),Tt.crossVectors(Et,wt),r[0]=wt.x,r[4]=Tt.x,r[8]=Et.x,r[1]=wt.y,r[5]=Tt.y,r[9]=Et.y,r[2]=wt.z,r[6]=Tt.z,r[10]=Et.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],ee=r[2],k=r[6],te=r[10],ne=r[14],A=r[3],j=r[7],re=r[11],ie=r[15];return i[0]=a*x+o*T+s*ee+c*A,i[4]=a*S+o*E+s*k+c*j,i[8]=a*C+o*D+s*te+c*re,i[12]=a*w+o*O+s*ne+c*ie,i[1]=l*x+u*T+d*ee+f*A,i[5]=l*S+u*E+d*k+f*j,i[9]=l*C+u*D+d*te+f*re,i[13]=l*w+u*O+d*ne+f*ie,i[2]=p*x+m*T+h*ee+g*A,i[6]=p*S+m*E+h*k+g*j,i[10]=p*C+m*D+h*te+g*re,i[14]=p*w+m*O+h*ne+g*ie,i[3]=_*x+v*T+y*ee+b*A,i[7]=_*S+v*E+y*k+b*j,i[11]=_*C+v*D+y*te+b*re,i[15]=_*w+v*O+y*ne+b*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,ee=_*O-v*D+y*E+b*T-x*w+S*C;if(ee===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/ee;return e[0]=(o*O-s*D+c*E)*k,e[1]=(r*D-n*O-i*E)*k,e[2]=(m*S-h*x+g*b)*k,e[3]=(d*x-u*S-f*b)*k,e[4]=(s*T-a*O-c*w)*k,e[5]=(t*O-r*T+i*w)*k,e[6]=(h*y-p*S-g*v)*k,e[7]=(l*S-d*y+f*v)*k,e[8]=(a*D-o*T+c*C)*k,e[9]=(n*T-t*D-i*C)*k,e[10]=(p*x-m*y+g*_)*k,e[11]=(u*y-l*x-f*_)*k,e[12]=(o*w-a*E-s*C)*k,e[13]=(t*E-n*w+r*C)*k,e[14]=(m*v-p*b-h*_)*k,e[15]=(l*b-u*v+d*_)*k,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=bt.set(r[0],r[1],r[2]).length(),o=bt.set(r[4],r[5],r[6]).length(),s=bt.set(r[8],r[9],r[10]).length();i<0&&(a=-a),xt.copy(this);let c=1/a,l=1/o,u=1/s;return xt.elements[0]*=c,xt.elements[1]*=c,xt.elements[2]*=c,xt.elements[4]*=l,xt.elements[5]*=l,xt.elements[6]*=l,xt.elements[8]*=u,xt.elements[9]*=u,xt.elements[10]*=u,t.setFromRotationMatrix(xt),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=ae,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=ae,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},bt=new I,xt=new B,St=new I(0,0,0),Ct=new I(1,1,1),wt=new I,Tt=new I,Et=new I,en=new B,tn=new et,nn=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(be(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-be(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(be(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-be(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(be(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-be(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:N(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return en.makeRotationFromQuaternion(e),this.setFromRotationMatrix(en,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return tn.setFromEuler(this),this.setFromQuaternion(tn,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};nn.DEFAULT_ORDER=`XYZ`;var rn=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},an=0,on=new I,sn=new et,cn=new B,ln=new I,un=new I,dn=new I,fn=new et,pn=new I(1,0,0),mn=new I(0,1,0),hn=new I(0,0,1),gn={type:`added`},_n={type:`removed`},vn={type:`childadded`,child:null},yn={type:`childremoved`,child:null},bn=!0,xn=!0,Sn=class e extends he{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:an++}),this.uuid=ye(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new I,n=new nn,r=new et,i=new I(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new B},normalMatrix:{value:new L}}),this.matrix=new B,this.matrixWorld=new B,this.matrixAutoUpdate=bn,this.matrixWorldAutoUpdate=xn,this.matrixWorldNeedsUpdate=!1,this.layers=new rn,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return sn.setFromAxisAngle(e,t),this.quaternion.multiply(sn),this}rotateOnWorldAxis(e,t){return sn.setFromAxisAngle(e,t),this.quaternion.premultiply(sn),this}rotateX(e){return this.rotateOnAxis(pn,e)}rotateY(e){return this.rotateOnAxis(mn,e)}rotateZ(e){return this.rotateOnAxis(hn,e)}translateOnAxis(e,t){return on.copy(e).applyQuaternion(this.quaternion),this.position.add(on.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(pn,e)}translateY(e){return this.translateOnAxis(mn,e)}translateZ(e){return this.translateOnAxis(hn,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(cn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ln.copy(e):ln.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),un.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?cn.lookAt(un,ln,this.up):cn.lookAt(ln,un,this.up),this.quaternion.setFromRotationMatrix(cn),r&&(cn.extractRotation(r.matrixWorld),sn.setFromRotationMatrix(cn),this.quaternion.premultiply(sn.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(P(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(gn),vn.child=e,this.dispatchEvent(vn),vn.child=null):P(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(_n),yn.child=e,this.dispatchEvent(yn),yn.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),cn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),cn.multiply(e.parent.matrixWorld)),e.applyMatrix4(cn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(gn),vn.child=e,this.dispatchEvent(vn),vn.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(un,e,dn),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(un,fn,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return fe(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),bn}static set DEFAULT_MATRIX_AUTO_UPDATE(e){fe(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),bn=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return fe(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),xn}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){fe(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),xn=e}};Sn.DEFAULT_UP=new I(0,1,0);var V=class extends Sn{constructor(){super(),this.isGroup=!0,this.type=`Group`}},Cn={type:`move`},wn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new V,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new V,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new V,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Cn)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new V;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Tn={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},En={h:0,s:0,l:0},er={h:0,s:0,l:0};function tr(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var H=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=k){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ot.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=ot.workingColorSpace){return this.r=e,this.g=t,this.b=n,ot.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=ot.workingColorSpace){if(e=xe(e,1),t=be(t,0,1),n=be(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=tr(i,r,e+1/3),this.g=tr(i,r,e),this.b=tr(i,r,e-1/3)}return ot.colorSpaceToWorking(this,r),this}setStyle(e,t=k){function n(t){t!==void 0&&parseFloat(t)<1&&N(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:N(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);N(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=k){let n=Tn[e.toLowerCase()];return n===void 0?N(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=st(e.r),this.g=st(e.g),this.b=st(e.b),this}copyLinearToSRGB(e){return this.r=ct(e.r),this.g=ct(e.g),this.b=ct(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=k){return ot.workingToColorSpace(nr.copy(this),e),Math.round(be(nr.r*255,0,255))*65536+Math.round(be(nr.g*255,0,255))*256+Math.round(be(nr.b*255,0,255))}getHexString(e=k){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.workingToColorSpace(nr.copy(this),t);let n=nr.r,r=nr.g,i=nr.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=ot.workingColorSpace){return ot.workingToColorSpace(nr.copy(this),t),e.r=nr.r,e.g=nr.g,e.b=nr.b,e}getStyle(e=k){ot.workingToColorSpace(nr.copy(this),e);let t=nr.r,n=nr.g,r=nr.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(En),this.setHSL(En.h+e,En.s+t,En.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(En),e.getHSL(er),En.s===0&&(En.h=er.h),er.s===0&&(er.h=En.h);let n=Se(En.h,er.h,t),r=Se(En.s,er.s,t),i=Se(En.l,er.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},nr=new H;H.NAMES=Tn;var rr=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new H(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ir=class extends Sn{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new nn,this.environmentIntensity=1,this.environmentRotation=new nn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ar=new I,or=new I,sr=new I,cr=new I,lr=new I,ur=new I,dr=new I,fr=new I,pr=new I,mr=new I,hr=new gt,gr=new gt,_r=new gt,vr=class e{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),ar.subVectors(e,t),r.cross(ar);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){ar.subVectors(r,t),or.subVectors(n,t),sr.subVectors(e,t);let a=ar.dot(ar),o=ar.dot(or),s=ar.dot(sr),c=or.dot(or),l=or.dot(sr),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,cr)!==null&&cr.x>=0&&cr.y>=0&&cr.x+cr.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,cr)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,cr.x),s.addScaledVector(a,cr.y),s.addScaledVector(o,cr.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return hr.setScalar(0),gr.setScalar(0),_r.setScalar(0),hr.fromBufferAttribute(e,t),gr.fromBufferAttribute(e,n),_r.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(hr,i.x),a.addScaledVector(gr,i.y),a.addScaledVector(_r,i.z),a}static isFrontFacing(e,t,n,r){return ar.subVectors(n,t),or.subVectors(e,t),ar.cross(or).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ar.subVectors(this.c,this.b),or.subVectors(this.a,this.b),ar.cross(or).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;lr.subVectors(r,n),ur.subVectors(i,n),fr.subVectors(e,n);let s=lr.dot(fr),c=ur.dot(fr);if(s<=0&&c<=0)return t.copy(n);pr.subVectors(e,r);let l=lr.dot(pr),u=ur.dot(pr);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(lr,a);mr.subVectors(e,i);let f=lr.dot(mr),p=ur.dot(mr);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(ur,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return dr.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(dr,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(lr,a).addScaledVector(ur,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},yr=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(xr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(xr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=xr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,xr):xr.fromBufferAttribute(r,t),xr.applyMatrix4(e.matrixWorld),this.expandByPoint(xr);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),Sr.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),Sr.copy(e.boundingBox)),Sr.applyMatrix4(e.matrixWorld),this.union(Sr)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,xr),xr.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ni),ri.subVectors(this.max,ni),Cr.subVectors(e.a,ni),wr.subVectors(e.b,ni),Tr.subVectors(e.c,ni),!si(oi,Cr,wr,Tr,ri)))return!1;Er.subVectors(wr,Cr),ei.subVectors(Tr,wr),ti.subVectors(Cr,Tr);let t=[0,-Er.z,Er.y,0,-ei.z,ei.y,0,-ti.z,ti.y,Er.z,0,-Er.x,ei.z,0,-ei.x,ti.z,0,-ti.x,-Er.y,Er.x,0,-ei.y,ei.x,0,-ti.y,ti.x,0];return si(t,Cr,wr,Tr,ri)?(ii.crossVectors(Er,ei),t=[ii.x,ii.y,ii.z],si(t,Cr,wr,Tr,ri)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,xr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(xr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(br[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),br[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),br[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),br[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),br[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),br[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),br[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),br[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(br)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},br=[new I,new I,new I,new I,new I,new I,new I,new I],xr=new I,Sr=new yr,Cr=new I,wr=new I,Tr=new I,Er=new I,ei=new I,ti=new I,ni=new I,ri=new I,ii=new I,ai=new I,oi=[1,0,0,0,1,0,0,0,1];function si(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){ai.fromArray(e,a);let o=i.x*Math.abs(ai.x)+i.y*Math.abs(ai.y)+i.z*Math.abs(ai.z),s=t.dot(ai),c=n.dot(ai),l=r.dot(ai);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var ci=new I,li=new F,ui=0,di=class extends he{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ui++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=re,this.updateRanges=[],this.gpuType=u,this.version=0,this._normalizationScale=e===void 0?void 0:we(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)li.fromBufferAttribute(this,t),li.applyMatrix3(e),this.setXY(t,li.x,li.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ci.fromBufferAttribute(this,t),ci.applyMatrix3(e),this.setXYZ(t,ci.x,ci.y,ci.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ci.fromBufferAttribute(this,t),ci.applyMatrix4(e),this.setXYZ(t,ci.x,ci.y,ci.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ci.fromBufferAttribute(this,t),ci.applyNormalMatrix(e),this.setXYZ(t,ci.x,ci.y,ci.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ci.fromBufferAttribute(this,t),ci.transformDirection(e),this.setXYZ(t,ci.x,ci.y,ci.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?Te(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Ee(e,this.array):Math.round(e*t)}},fi=class extends di{constructor(e,t,n){super(new Uint16Array(e),t,n)}},pi=class extends di{constructor(e,t,n){super(new Uint32Array(e),t,n)}},U=class extends di{constructor(e,t,n){super(new Float32Array(e),t,n)}},mi=new yr,hi=new I,gi=new I,_i=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?mi.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;hi.subVectors(e,this.center);let t=hi.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(hi,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(gi.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(hi.copy(e.center).add(gi)),this.expandByPoint(hi.copy(e.center).sub(gi))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},vi=0,yi=new B,bi=new Sn,xi=new I,Si=new yr,Ci=new yr,wi=new I,Ti=new I,Ei=new I,ea=class e extends he{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vi++}),this.uuid=ye(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(M(e)?pi:fi)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new L().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return yi.makeRotationFromQuaternion(e),this.applyMatrix4(yi),this}rotateX(e){return yi.makeRotationX(e),this.applyMatrix4(yi),this}rotateY(e){return yi.makeRotationY(e),this.applyMatrix4(yi),this}rotateZ(e){return yi.makeRotationZ(e),this.applyMatrix4(yi),this}translate(e,t,n){return yi.makeTranslation(e,t,n),this.applyMatrix4(yi),this}scale(e,t,n){return yi.makeScale(e,t,n),this.applyMatrix4(yi),this}lookAt(e){return bi.lookAt(e),bi.updateMatrix(),this.applyMatrix4(bi.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xi).negate(),this.translate(xi.x,xi.y,xi.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new U(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&N(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new yr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)P(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Si.setFromBufferAttribute(n),this.morphTargetsRelative?(Ti.addVectors(this.boundingBox.min,Si.min),Ei.addVectors(this.boundingBox.max,Si.max),this.boundingBox.expandByPoint(Ti),this.boundingBox.expandByPoint(Ei)):(this.boundingBox.expandByPoint(Si.min),this.boundingBox.expandByPoint(Si.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&P(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _i);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)P(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new I,1/0);else if(e){let n=this.boundingSphere.center;if(Si.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Ci.setFromBufferAttribute(n),this.morphTargetsRelative?(Ti.addVectors(Si.min,Ci.min),Ei.addVectors(Si.max,Ci.max),Si.expandByPoint(Ti),Si.expandByPoint(Ei)):(Si.expandByPoint(Ci.min),Si.expandByPoint(Ci.max))}Si.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)wi.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(wi));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)wi.fromBufferAttribute(a,t),o&&(xi.fromBufferAttribute(e,t),wi.add(xi)),r=Math.max(r,n.distanceToSquared(wi))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&P(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){P(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new di(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new I,s[e]=new I;let l=new I,u=new I,d=new I,f=new F,p=new F,m=new F,h=new I,g=new I;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new I,b=new I,x=new I,S=new I;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new di(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new I,i=new I,a=new I,o=new I,s=new I,c=new I,l=new I,u=new I;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)wi.fromBufferAttribute(e,t),wi.normalize(),e.setXYZ(t,wi.x,wi.y,wi.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new di(a,r,i)}if(this.index===null)return N(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},ta=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=re,this.updateRanges=[],this.version=0,this.uuid=ye()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=na(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=na(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function na(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=ye()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var ra=new I,ia=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:we(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)ra.fromBufferAttribute(this,t),ra.applyMatrix4(e),this.setXYZ(t,ra.x,ra.y,ra.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ra.fromBufferAttribute(this,t),ra.applyNormalMatrix(e),this.setXYZ(t,ra.x,ra.y,ra.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ra.fromBufferAttribute(this,t),ra.transformDirection(e),this.setXYZ(t,ra.x,ra.y,ra.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){ue(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new di(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ue(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?Te(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Ee(e,this.data.array):Math.round(e*t)}},aa=new I,oa=new I,sa=new L,ca=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=aa.subVectors(n,t).cross(oa.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(aa),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||sa.getNormalMatrix(e),r=this.coplanarPoint(aa).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},la=0,ua=class extends he{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:la++}),this.uuid=ye(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new H(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=j,this.stencilZFail=j,this.stencilZPass=j,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){N(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?N(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new H().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new ca().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new F().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new F().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},da=class extends ua{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new H(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},fa,pa=new I,ma=new I,ha=new I,ga=new F,_a=new F,va=new B,ya=new I,ba=new I,xa=new I,Sa=new F,Ca=new F,wa=new F,Ta=class extends Sn{constructor(e=new da){if(super(),this.isSprite=!0,this.type=`Sprite`,fa===void 0){fa=new ea;let e=new ta(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);fa.setIndex([0,1,2,0,2,3]),fa.setAttribute(`position`,new ia(e,3,0,!1)),fa.setAttribute(`uv`,new ia(e,2,3,!1))}this.geometry=fa,this.material=e,this.center=new F(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&P(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),ma.setFromMatrixScale(this.matrixWorld),va.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ha.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ma.multiplyScalar(-ha.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;Ea(ya.set(-.5,-.5,0),ha,a,ma,r,i),Ea(ba.set(.5,-.5,0),ha,a,ma,r,i),Ea(xa.set(.5,.5,0),ha,a,ma,r,i),Sa.set(0,0),Ca.set(1,0),wa.set(1,1);let o=e.ray.intersectTriangle(ya,ba,xa,!1,pa);if(o===null&&(Ea(ba.set(-.5,.5,0),ha,a,ma,r,i),Ca.set(0,1),(o=e.ray.intersectTriangle(ya,xa,ba,!1,pa))===null))return;let s=e.ray.origin.distanceTo(pa);s<e.near||s>e.far||t.push({distance:s,point:pa.clone(),uv:vr.getInterpolation(pa,ya,ba,xa,Sa,Ca,wa,new F),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function Ea(e,t,n,r,i,a){ga.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?_a.copy(ga):(_a.x=a*ga.x-i*ga.y,_a.y=i*ga.x+a*ga.y),e.copy(t),e.x+=_a.x,e.y+=_a.y,e.applyMatrix4(va)}var eo=new I,to=new I,no=new I,ro=new I,io=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,eo)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=eo.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(eo.copy(this.origin).addScaledVector(this.direction,t),eo.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){to.copy(e).add(t).multiplyScalar(.5),no.copy(t).sub(e).normalize(),ro.copy(this.origin).sub(to);let i=e.distanceTo(t)*.5,a=-this.direction.dot(no),o=ro.dot(this.direction),s=-ro.dot(no),c=ro.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(to).addScaledVector(no,d),f}intersectSphere(e,t){if(e.radius<0)return null;eo.subVectors(e.center,this.origin);let n=eo.dot(this.direction),r=eo.dot(eo)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,eo)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,ee,k,te,ne,A;if(y>=b&&y>=x?(w=s,D=u,k=p,A=g,s>=0?(S=c,C=l,T=d,E=f,O=m,ee=h,te=_,ne=v):(S=l,C=c,T=f,E=d,O=h,ee=m,te=v,ne=_)):b>=x?(w=c,D=d,k=m,A=_,c>=0?(S=l,C=s,T=f,E=u,O=h,ee=p,te=v,ne=g):(S=s,C=l,T=u,E=f,O=p,ee=h,te=g,ne=v)):(w=l,D=f,k=h,A=v,l>=0?(S=s,C=c,T=u,E=d,O=p,ee=m,te=g,ne=_):(S=c,C=s,T=d,E=u,O=m,ee=p,te=_,ne=g)),w===0)return null;let j=S/w,re=C/w,ie=1/w,ae=T-j*D,M=E-re*D,oe=O-j*k,se=ee-re*k,ce=te-j*A,le=ne-re*A,ue=ce*se-le*oe,de=ae*le-M*ce,N=oe*M-se*ae;if(r){if(ue<0||de<0||N<0)return null}else if((ue<0||de<0||N<0)&&(ue>0||de>0||N>0))return null;let P=ue+de+N;if(P===0)return null;let fe=ie*(ue*D+de*k+N*A);return(P>0?fe<0:fe>0)?null:this.at(fe/P,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ao=class extends ua{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new H(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},oo=new B,so=new io,co=new _i,lo=new I,uo=new I,fo=new I,po=new I,mo=new I,ho=new I,go=new I,_o=new F,vo=new F,yo=new F,bo=new gt,xo=new gt,So=new I,Co=new I,wo=class extends Sn{constructor(e=new ea,t=new ao){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){xo.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(bo.fromBufferAttribute(a[e],t),o?xo.addScaledVector(bo,r):xo.addScaledVector(bo.sub(n),r))}n.add(xo)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),co.copy(n.boundingSphere),co.applyMatrix4(i),so.copy(e.ray).recast(e.near),co.containsPoint(so.origin)===!1&&(so.intersectSphere(co,lo)===null||so.origin.distanceToSquared(lo)>(e.far-e.near)**2)||(oo.copy(i).invert(),so.copy(e.ray).applyMatrix4(oo),(n.boundingBox===null||so.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,so)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=Eo(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=Eo(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=Eo(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=Eo(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function To(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;Co.copy(s),Co.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(Co);return c<n.near||c>n.far?null:{distance:c,point:Co.clone(),object:e}}function Eo(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,uo),e.getVertexAttribute(`position`,c,fo),e.getVertexAttribute(`position`,l,po);let u=To(e,t,n,r,uo,fo,po,So);if(u){let t=new I;vr.getBarycoord(So,uo,fo,po,t),i&&(e.getVertexAttribute(`uv`,s,_o),e.getVertexAttribute(`uv`,c,vo),e.getVertexAttribute(`uv`,l,yo),u.uv=new F().addScaledVector(_o,t.x).addScaledVector(vo,t.y).addScaledVector(yo,t.z)),a&&(e.getVertexAttribute(`uv1`,s,_o),e.getVertexAttribute(`uv1`,c,vo),e.getVertexAttribute(`uv1`,l,yo),u.uv1=new F().addScaledVector(_o,t.x).addScaledVector(vo,t.y).addScaledVector(yo,t.z)),o&&(e.getVertexAttribute(`normal`,s,mo),e.getVertexAttribute(`normal`,c,ho),e.getVertexAttribute(`normal`,l,go),u.normal=new I().addScaledVector(mo,t.x).addScaledVector(ho,t.y).addScaledVector(go,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new I,materialIndex:0};vr.getNormal(uo,fo,po,n.normal),u.face=n,u.barycoord=t}return u}var es=new gt,ts=new gt,ns=new gt,rs=new gt,is=new gt,as=new I,os=new _i,ss=new B,cs=new io,ls=class extends wo{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=`attached`,this.bindMatrix=new B,this.bindMatrixInverse=new B,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new yr),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,as),this.boundingBox.expandByPoint(as)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new _i),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,as),this.boundingSphere.expandByPoint(as)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),os.copy(this.boundingSphere),os.applyMatrix4(r),e.ray.intersectsSphere(os)!==!1&&(ss.copy(r).invert(),cs.copy(e.ray).applyMatrix4(ss),this.boundingBox===null||cs.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,cs))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e===`position`?this.applyBoneTransform(t,n):(e===`normal`||e===`tangent`)&&(is.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,is),n.x=is.x,n.y=is.y,n.z=is.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new gt,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():N(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;ts.fromBufferAttribute(r.attributes.skinIndex,e),ns.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(es.copy(t),t.set(0,0,0,0)):(es.set(t.x,t.y,t.z,1),t.set(0,0,0)),es.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=ns.getComponent(e);if(r!==0){let i=ts.getComponent(e);rs.copy(es).applyMatrix4(n.boneInverses[i]).applyMatrix4(n.bones[i].matrixWorld),t.addScaledVector(rs,r)}}return t.isVector4&&(t.w=es.w),t.applyMatrix4(this.bindMatrixInverse)}},us=class extends Sn{constructor(){super(),this.isBone=!0,this.type=`Bone`}},ds=class extends ht{constructor(e=null,t=1,n=1,i,a,o,s,c,l=r,u=r,d,f){super(null,o,s,c,l,u,i,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},fs=new B,ps=new B,ms=class e{constructor(e=[],t=[]){this.uuid=ye(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){N(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new B)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new B;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:ps;fs.multiplyMatrices(i,t[r]),fs.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ds(t,e,e,h,u);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(N(`Skeleton: No bone found with UUID:`,r),i=new us),this.bones.push(i),this.boneInverses.push(new B().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},hs=class extends di{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},gs=new B,_s=new B,vs=[],ys=new yr,bs=new B,xs=new wo,Ss=new _i,Cs=class extends wo{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new hs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,bs)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new yr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,gs),ys.copy(e.boundingBox).applyMatrix4(gs),this.boundingBox.union(ys)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new _i),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,gs),Ss.copy(e.boundingSphere).applyMatrix4(gs),this.boundingSphere.union(Ss)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(xs.geometry=this.geometry,xs.material=this.material,xs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ss.copy(this.boundingSphere),Ss.applyMatrix4(n),e.ray.intersectsSphere(Ss)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,gs),_s.multiplyMatrices(n,gs),xs.matrixWorld=_s,xs.raycast(e,vs);for(let e=0,n=vs.length;e<n;e++){let n=vs[e];n.instanceId=i,n.object=this,t.push(n)}vs.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new hs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new ds(new Float32Array(r*this.count),r,this.count,v,u));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ws=new _i,Ts=new F(.5,.5),Es=new I,ec=class{constructor(e=new ca,t=new ca,n=new ca,r=new ca,i=new ca,a=new ca){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ae,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ws.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ws.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ws)}intersectsSprite(e){return ws.center.set(0,0,0),ws.radius=.7071067811865476+Ts.distanceTo(e.center),ws.applyMatrix4(e.matrixWorld),this.intersectsSphere(ws)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Es.x=r.normal.x>0?e.max.x:e.min.x,Es.y=r.normal.y>0?e.max.y:e.min.y,Es.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Es)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},tc=new B,nc=class e{constructor(){this.coordinateSystem=ae,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];tc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new ec),n[e].setFromProjectionMatrix(tc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new ec),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},rc=class extends ua{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new H(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ic=new B,ac=new io,oc=new _i,sc=new I,cc=class extends Sn{constructor(e=new ea,t=new rc){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),oc.copy(n.boundingSphere),oc.applyMatrix4(r),oc.radius+=i,e.ray.intersectsSphere(oc)===!1)return;ic.copy(r).invert(),ac.copy(e.ray).applyMatrix4(ic);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);sc.fromBufferAttribute(l,n),lc(sc,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)sc.fromBufferAttribute(l,a),lc(sc,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function lc(e,t,n,r,i,a,o){let s=ac.distanceSqToPoint(e);if(s<n){let n=new I;ac.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var uc=class extends ht{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},dc=class extends ht{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},fc=class extends ht{constructor(e,t,n=l,i,a,o,s=r,c=r,u,d=g,f=1){if(d!==1026&&d!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:f},i,a,o,s,c,d,n,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ft(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},pc=class extends fc{constructor(e,t=l,n=301,i,a,o=r,s=r,c,u=g){let d={width:e,height:e,depth:1},f=[d,d,d,d,d,d];super(e,e,t,n,i,a,o,s,c,u),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},mc=class extends ht{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},hc=class e extends ea{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new U(c,3)),this.setAttribute(`normal`,new U(l,3)),this.setAttribute(`uv`,new U(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new I;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},gc=class e extends ea{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new I,l=new F;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new U(a,3)),this.setAttribute(`normal`,new U(o,3)),this.setAttribute(`uv`,new U(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},_c=class e extends ea{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new I,r=new I,i=new I;for(let a=0;a<t.length;a+=3)l(t[a+0],n),l(t[a+1],r),l(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new I;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new I;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=f(e)/2/Math.PI+.5,r=p(e)/Math.PI+.5;a.push(n,1-r)}u(),s()}(),this.setAttribute(`position`,new U(i,3)),this.setAttribute(`normal`,new U(i.slice(),3)),this.setAttribute(`uv`,new U(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(c(a[e][n+1]),c(a[e+1][n]),c(a[e][n])):(c(a[e][n+1]),c(a[e+1][n+1]),c(a[e+1][n]))}}function s(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function c(e){i.push(e.x,e.y,e.z)}function l(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function u(){let e=new I,t=new I,n=new I,r=new I,o=new F,s=new F,c=new F;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=f(r);d(o,u+0,e,p),d(s,u+2,t,p),d(c,u+4,n,p)}}function d(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function f(e){return Math.atan2(e.z,-e.x)}function p(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},vc=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){N(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new F:new I);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new I,r=[],i=[],a=[],o=new I,s=new B;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new I)}i[0]=new I,a[0]=new I;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(be(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(be(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},yc=class extends vc{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new F){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},bc=class extends yc{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function xc(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var Sc=new I,Cc=new I,wc=new xc,Tc=new xc,Ec=new xc,el=class extends vc{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new I){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o,c,l;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1),this.closed||o>0?c=r[(o-1)%i]:(Cc.subVectors(r[0],r[1]).add(r[0]),c=Cc);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(Sc.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=Sc),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),wc.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),Tc.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),Ec.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(wc.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),Tc.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),Ec.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(wc.calc(s),Tc.calc(s),Ec.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new I().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function tl(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function nl(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+function(e,t){return 2*(1-e)*e*t}(e,n)+function(e,t){return e*e*t}(e,r)}function rl(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+function(e,t){return 3*(1-e)*e*e*t}(e,r)+function(e,t){return e*e*e*t}(e,i)}var il=class extends vc{constructor(e=new F,t=new F,n=new F,r=new F){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new F){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(rl(e,r.x,i.x,a.x,o.x),rl(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},al=class extends vc{constructor(e=new I,t=new I,n=new I,r=new I){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new I){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(rl(e,r.x,i.x,a.x,o.x),rl(e,r.y,i.y,a.y,o.y),rl(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ol=class extends vc{constructor(e=new F,t=new F){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new F){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},sl=class extends vc{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new I){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},cl=class extends vc{constructor(e=new F,t=new F,n=new F){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new F){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(nl(e,r.x,i.x,a.x),nl(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ll=class extends vc{constructor(e=new I,t=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new I){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(nl(e,r.x,i.x,a.x),nl(e,r.y,i.y,a.y),nl(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ul=class extends vc{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new F){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(tl(o,s.x,c.x,l.x,u.x),tl(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new F().fromArray(n))}return this}},dl=Object.freeze({__proto__:null,ArcCurve:bc,CatmullRomCurve3:el,CubicBezierCurve:il,CubicBezierCurve3:al,EllipseCurve:yc,LineCurve:ol,LineCurve3:sl,QuadraticBezierCurve:cl,QuadraticBezierCurve3:ll,SplineCurve:ul}),fl=class extends vc{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new dl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new dl[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},pl=class extends fl{constructor(e){super(),this.type=`Path`,this.currentPoint=new F,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ol(this.currentPoint.clone(),new F(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new cl(this.currentPoint.clone(),new F(e,t),new F(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new il(this.currentPoint.clone(),new F(e,t),new F(n,r),new F(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new ul([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new yc(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ml=class extends pl{constructor(e){super(e),this.uuid=ye(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new pl().fromJSON(n))}return this}};function hl(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=gl(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=Cl(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return vl(a,o,n,s,c,l,0),o}function gl(e,t,n,r,i){let a;if(i===bu(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=_u(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=_u(i/r|0,e[i],e[i+1],a);return a&&lu(a,a.next)&&(vu(a),a=a.next),a}function _l(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(lu(n,n.next)||cu(n.prev,n,n.next)===0)){if(vu(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function vl(e,t,n,r,i,a,o){if(!e)return;!o&&a&&tu(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?bl(e,r,i,a):yl(e))t.push(c.i,e.i,l.i),vu(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=xl(_l(e),t),vl(e,t,n,r,i,a,2)):o===2&&Sl(e,t,n,r,i,a):vl(_l(e),t,n,r,i,a,1);break}}}function yl(e){let t=e.prev,n=e,r=e.next;if(cu(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&ou(i,s,a,c,o,l,m.x,m.y)&&cu(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function bl(e,t,n,r){let i=e.prev,a=e,o=e.next;if(cu(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=ru(p,m,t,n,r),v=ru(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&ou(s,u,c,d,l,f,y.x,y.y)&&cu(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&ou(s,u,c,d,l,f,b.x,b.y)&&cu(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&ou(s,u,c,d,l,f,y.x,y.y)&&cu(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&ou(s,u,c,d,l,f,b.x,b.y)&&cu(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function xl(e,t){let n=e;do{let r=n.prev,i=n.next.next;!lu(r,i)&&uu(r,n,n.next,i)&&mu(r,i)&&mu(i,r)&&(t.push(r.i,n.i,i.i),vu(n),vu(n.next),n=e=i),n=n.next}while(n!==e);return _l(n)}function Sl(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&su(o,e)){let s=gu(o,e);o=_l(o,o.next),s=_l(s,s.next),vl(o,t,n,r,i,a,0),vl(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function Cl(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=gl(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(iu(o))}i.sort(wl);for(let e=0;e<i.length;e++)n=Tl(i[e],n);return n}function wl(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function Tl(e,t){let n=El(e,t);if(!n)return t;let r=gu(n,e);return _l(r,r.next),_l(n,n.next)}function El(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(lu(e,n))return n;do{if(lu(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&au(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);mu(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&eu(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function eu(e,t){return cu(e.prev,e,t.prev)<0&&cu(t.next,e,e.next)<0}function tu(e,t,n,r){let i=e;do i.z===0&&(i.z=ru(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,nu(i)}function nu(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function ru(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function iu(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function au(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function ou(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&au(e,t,n,r,i,a,o,s)}function su(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!pu(e,t)&&(mu(e,t)&&mu(t,e)&&hu(e,t)&&(cu(e.prev,e,t.prev)||cu(e,t.prev,t))||lu(e,t)&&cu(e.prev,e,e.next)>0&&cu(t.prev,t,t.next)>0)}function cu(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function lu(e,t){return e.x===t.x&&e.y===t.y}function uu(e,t,n,r){let i=fu(cu(e,t,n)),a=fu(cu(e,t,r)),o=fu(cu(n,r,e)),s=fu(cu(n,r,t));return!!(i!==a&&o!==s||i===0&&du(e,n,t)||a===0&&du(e,r,t)||o===0&&du(n,e,r)||s===0&&du(n,t,r))}function du(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function fu(e){return e>0?1:e<0?-1:0}function pu(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&uu(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function mu(e,t){return cu(e.prev,e,e.next)<0?cu(e,t,e.next)>=0&&cu(e,e.prev,t)>=0:cu(e,t,e.prev)<0||cu(e,e.next,t)<0}function hu(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function gu(e,t){let n=yu(e.i,e.x,e.y),r=yu(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function _u(e,t,n,r){let i=yu(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function vu(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function yu(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function bu(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var xu=class{static triangulate(e,t,n=2){return hl(e,t,n)}},Su=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];Cu(e),wu(n,e);let a=e.length;t.forEach(Cu);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,wu(n,t[e]);let o=xu.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function Cu(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function wu(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var Tu=class e extends _c{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Eu=class e extends ea{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new U(p,3)),this.setAttribute(`normal`,new U(m,3)),this.setAttribute(`uv`,new U(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},ed=class e extends ea{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new I,p=new F;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new U(s,3)),this.setAttribute(`normal`,new U(c,3)),this.setAttribute(`uv`,new U(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},td=class e extends ea{constructor(e=new ml([new F(0,.5),new F(-.5,-.5),new F(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new U(r,3)),this.setAttribute(`normal`,new U(i,3)),this.setAttribute(`uv`,new U(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;Su.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];Su.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=Su.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return nd(this.parameters.shapes,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}};function nd(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}var rd=class e extends ea{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new I,d=new I,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new U(p,3)),this.setAttribute(`normal`,new U(m,3)),this.setAttribute(`uv`,new U(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function id(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(od(i))i.isRenderTargetTexture?(N(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(od(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function ad(e){let t={};for(let n=0;n<e.length;n++){let r=id(e[n]);for(let e in r)t[e]=r[e]}return t}function od(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function sd(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function cd(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ot.workingColorSpace}var ld={clone:id,merge:ad},ud=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,dd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,fd=class extends ua{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ud,this.fragmentShader=dd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=id(e.uniforms),this.uniformsGroups=sd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new H().setHex(r.value);break;case`v2`:this.uniforms[n].value=new F().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new I().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new gt().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new L().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new B().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},pd=class extends fd{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},md=class extends ua{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new H(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new H(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new F(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nn,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},hd=class extends ua{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},gd=class extends ua{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function _d(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function vd(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var yd=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},bd=class extends yd{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:D,endingEnd:D}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case O:i=e,o=2*t-n;break;case ee:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case O:a=e,s=2*n-t;break;case ee:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},xd=class extends yd{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Sd=class extends yd{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Cd=class extends yd{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=Ed(n,t,g,y,r);i[p]=wd(x,o,_,b,m)}return i}};function wd(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Td(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Ed(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=wd(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Td(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var ef=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=_d(t,this.TimeBufferType),this.values=_d(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:_d(e.times,Array),values:_d(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),vd(e.settings)&&(n.settings={inTangents:_d(e.settings.inTangents,Array),outTangents:_d(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Sd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new xd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new bd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Cd(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case C:t=this.InterpolantFactoryMethodDiscrete;break;case w:t=this.InterpolantFactoryMethodLinear;break;case T:t=this.InterpolantFactoryMethodSmooth;break;case E:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return N(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return C;case this.InterpolantFactoryMethodLinear:return w;case this.InterpolantFactoryMethodSmooth:return T;case this.InterpolantFactoryMethodBezier:return E}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;vd(this.settings)&&(tf(this.settings.inTangents,e),tf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;vd(this.settings)&&(nf(this.settings.inTangents,e),nf(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(P(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(P(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){P(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){P(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&oe(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){P(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===T,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,vd(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function tf(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function nf(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}ef.prototype.ValueTypeName=``,ef.prototype.TimeBufferType=Float32Array,ef.prototype.ValueBufferType=Float32Array,ef.prototype.DefaultInterpolation=w;var rf=class extends ef{constructor(e,t,n){super(e,t,n)}};rf.prototype.ValueTypeName=`bool`,rf.prototype.ValueBufferType=Array,rf.prototype.DefaultInterpolation=C,rf.prototype.InterpolantFactoryMethodLinear=void 0,rf.prototype.InterpolantFactoryMethodSmooth=void 0;var af=class extends ef{constructor(e,t,n,r){super(e,t,n,r)}};af.prototype.ValueTypeName=`color`;var of=class extends ef{constructor(e,t,n,r){super(e,t,n,r)}};of.prototype.ValueTypeName=`number`;var sf=class extends yd{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)et.slerpFlat(i,0,a,c-o,a,c,s);return i}},cf=class extends ef{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new sf(this.times,this.values,this.getValueSize(),e)}};cf.prototype.ValueTypeName=`quaternion`,cf.prototype.InterpolantFactoryMethodSmooth=void 0;var lf=class extends ef{constructor(e,t,n){super(e,t,n)}};lf.prototype.ValueTypeName=`string`,lf.prototype.ValueBufferType=Array,lf.prototype.DefaultInterpolation=C,lf.prototype.InterpolantFactoryMethodLinear=void 0,lf.prototype.InterpolantFactoryMethodSmooth=void 0;var uf=class extends ef{constructor(e,t,n,r){super(e,t,n,r)}};uf.prototype.ValueTypeName=`vector`;var df=class extends Sn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new H(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ff=class extends df{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(Sn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new H(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},pf=new B,mf=new I,hf=new I,gf=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new F(512,512),this.mapType=s,this.map=null,this.mapPass=null,this.matrix=new B,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ec,this._frameExtents=new F(1,1),this._viewportCount=1,this._viewports=[new gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;mf.setFromMatrixPosition(e.matrixWorld),t.position.copy(mf),hf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(hf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){pf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(pf,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(pf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},_f=new I,vf=new et,yf=new I,bf=class extends Sn{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new B,this.projectionMatrix=new B,this.projectionMatrixInverse=new B,this.coordinateSystem=ae,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(_f,vf,yf),yf.x===1&&yf.y===1&&yf.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_f,vf,yf.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(_f,vf,yf),yf.x===1&&yf.y===1&&yf.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_f,vf,yf.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},xf=new I,Sf=new F,Cf=new F,wf=class extends bf{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ve*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(_e*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ve*2*Math.atan(Math.tan(_e*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){xf.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(xf.x,xf.y).multiplyScalar(-e/xf.z),xf.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(xf.x,xf.y).multiplyScalar(-e/xf.z)}getViewSize(e,t){return this.getViewBounds(e,Sf,Cf),t.subVectors(Cf,Sf)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(_e*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Tf=class extends bf{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ef=class extends gf{constructor(){super(new Tf(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ep=class extends df{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(Sn.DEFAULT_UP),this.updateMatrix(),this.target=new Sn,this.shadow=new Ef}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},tp=class extends ea{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},np=-90,rp=1,ip=class extends Sn{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new wf(np,rp,e,t);r.layers=this.layers,this.add(r);let i=new wf(np,rp,e,t);i.layers=this.layers,this.add(i);let a=new wf(np,rp,e,t);a.layers=this.layers,this.add(a);let o=new wf(np,rp,e,t);o.layers=this.layers,this.add(o);let s=new wf(np,rp,e,t);s.layers=this.layers,this.add(s);let c=new wf(np,rp,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ap=class extends wf{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},op=RegExp(`[\\[\\]\\.:\\/]`,`g`),sp=`[^\\[\\]\\.:\\/]`,cp=`((?:WC+[\\/:])*)`.replace(`WC`,sp),lp=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,sp),up=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,sp),dp=RegExp(`^`+cp+`([^\\[\\]:\\/]+)?`+lp+up+`$`),fp=[`material`,`materials`,`bones`,`map`],pp=[`__proto__`,`constructor`,`prototype`],mp=class{constructor(e,t,n){let r=n||hp.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},hp=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(op,``)}static parseTrackName(e){let t=dp.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);fp.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){N(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(pp.includes(r)||pp.includes(n.objectIndex)||pp.includes(i)||pp.includes(a)){P(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){P(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){P(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){P(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){P(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){P(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){P(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){P(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){P(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){P(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){P(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){P(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};hp.Composite=mp,hp.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},hp.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},hp.prototype.GetterByBindingType=[hp.prototype._getValue_direct,hp.prototype._getValue_array,hp.prototype._getValue_arrayElement,hp.prototype._getValue_toArray],hp.prototype.SetterByBindingTypeAndVersioning=[[hp.prototype._setValue_direct,hp.prototype._setValue_direct_setNeedsUpdate,hp.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[hp.prototype._setValue_array,hp.prototype._setValue_array_setNeedsUpdate,hp.prototype._setValue_array_setMatrixWorldNeedsUpdate],[hp.prototype._setValue_arrayElement,hp.prototype._setValue_arrayElement_setNeedsUpdate,hp.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[hp.prototype._setValue_fromArray,hp.prototype._setValue_fromArray_setNeedsUpdate,hp.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};function gp(e,t,n,r){let i=_p(r);switch(n){case 1021:return e*t;case v:case y:return e*t/i.components*i.byteLength;case b:case x:return e*t*2/i.components*i.byteLength;case 1022:return e*t*3/i.components*i.byteLength;case h:case S:return e*t*4/i.components*i.byteLength;case 33776:case 33777:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(e,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(e,8)*Math.max(t,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 37496:case 37490:case 37491:case 37808:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(e/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(e/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function _p(e){switch(e){case s:case 1010:return{byteLength:1,components:1};case c:case 1011:case d:return{byteLength:2,components:1};case f:case p:return{byteLength:2,components:4};case l:case 1013:case u:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?N(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function vp(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function yp(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var bp={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},xp=class extends vt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new uc(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new hc(5,5,5),i=new fd({name:`CubemapFromEquirect`,uniforms:id(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let o=new wo(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=a),new ip(1,10,this).update(e,o),t.minFilter=s,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Sp=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ip(1,10,null),this._boxMesh=new wo(new hc(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ep(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Tp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ep(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Tp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Cp(e,t,n){return new xp(e,{minFilter:o,generateMipmaps:t,type:d,colorSpace:te,depthBuffer:n})}function wp(e,t,n){return new fd({name:e,uniforms:t,vertexShader:bp.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Tp(e){return wp(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function Ep(e){return wp(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var em=256,tm=256,nm=512,rm=class{constructor(e){this._cubeMapGenerator=new Sp(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,o=Math.min(Math.max(Ce(6/i),16),em),s=Math.min(2*o,tm),c=2/s,l=2/o,u=Math.max(Math.sqrt(Math.max(i*i-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Cp(o,!1,!1),n.texture.minFilter=a);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=im());let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/s),f.sourceSize.value=s,f.radius.value=o>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Ce(n),tm),nm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Cp(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function im(){return wp(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var W={common:{diffuse:{value:new H(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new L},alphaMap:{value:null},alphaMapTransform:{value:new L},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new L}},envmap:{envMap:{value:null},envMapRotation:{value:new L},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new L}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new L}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new L},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new L},normalScale:{value:new F(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new L},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new L}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new L}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new L}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new H(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new H(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new L},alphaTest:{value:0},uvTransform:{value:new L}},sprite:{diffuse:{value:new H(0xffffff)},opacity:{value:1},center:{value:new F(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new L},alphaMap:{value:null},alphaMapTransform:{value:new L},alphaTest:{value:0}}},am={basic:{uniforms:ad([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.fog]),vertexShader:bp.meshbasic_vert,fragmentShader:bp.meshbasic_frag},lambert:{uniforms:ad([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.fog,W.lights,{emissive:{value:new H(0)},envMapIntensity:{value:1}}]),vertexShader:bp.meshlambert_vert,fragmentShader:bp.meshlambert_frag},phong:{uniforms:ad([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.fog,W.lights,{emissive:{value:new H(0)},specular:{value:new H(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:bp.meshphong_vert,fragmentShader:bp.meshphong_frag},standard:{uniforms:ad([W.common,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.roughnessmap,W.metalnessmap,W.fog,W.lights,{emissive:{value:new H(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:bp.meshphysical_vert,fragmentShader:bp.meshphysical_frag},toon:{uniforms:ad([W.common,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.gradientmap,W.fog,W.lights,{emissive:{value:new H(0)}}]),vertexShader:bp.meshtoon_vert,fragmentShader:bp.meshtoon_frag},matcap:{uniforms:ad([W.common,W.bumpmap,W.normalmap,W.displacementmap,W.fog,{matcap:{value:null}}]),vertexShader:bp.meshmatcap_vert,fragmentShader:bp.meshmatcap_frag},points:{uniforms:ad([W.points,W.fog]),vertexShader:bp.points_vert,fragmentShader:bp.points_frag},dashed:{uniforms:ad([W.common,W.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:bp.linedashed_vert,fragmentShader:bp.linedashed_frag},depth:{uniforms:ad([W.common,W.displacementmap]),vertexShader:bp.depth_vert,fragmentShader:bp.depth_frag},normal:{uniforms:ad([W.common,W.bumpmap,W.normalmap,W.displacementmap,{opacity:{value:1}}]),vertexShader:bp.meshnormal_vert,fragmentShader:bp.meshnormal_frag},sprite:{uniforms:ad([W.sprite,W.fog]),vertexShader:bp.sprite_vert,fragmentShader:bp.sprite_frag},background:{uniforms:{uvTransform:{value:new L},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:bp.background_vert,fragmentShader:bp.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new L}},vertexShader:bp.backgroundCube_vert,fragmentShader:bp.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:bp.cube_vert,fragmentShader:bp.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:bp.equirect_vert,fragmentShader:bp.equirect_frag},distance:{uniforms:ad([W.common,W.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:bp.distance_vert,fragmentShader:bp.distance_frag},shadow:{uniforms:ad([W.lights,W.fog,{color:{value:new H(0)},opacity:{value:1}}]),vertexShader:bp.shadow_vert,fragmentShader:bp.shadow_frag}};am.physical={uniforms:ad([am.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new L},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new L},clearcoatNormalScale:{value:new F(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new L},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new L},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new L},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new L},sheen:{value:0},sheenColor:{value:new H(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new L},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new L},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new L},transmissionSamplerSize:{value:new F},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new L},attenuationDistance:{value:0},attenuationColor:{value:new H(0)},specularColor:{value:new H(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new L},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new L},anisotropyVector:{value:new F},anisotropyMap:{value:null},anisotropyMapTransform:{value:new L}}]),vertexShader:bp.meshphysical_vert,fragmentShader:bp.meshphysical_frag};var om={r:0,b:0,g:0},sm=new B,cm=new L;cm.set(-1,0,0,0,1,0,0,0,1);function lm(e,t,n,r,i,a){let o=new H(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?g(e):t.get(n)}return n}function g(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new rm(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function _(t,r){t.getRGB(om,cd(e)),n.buffers.color.setClear(om.r,om.g,om.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,_(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,_(o,s)},render:function(t){let r=!1,i=h(t);i===null?_(o,s):i&&i.isColor&&(_(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new wo(new hc(1,1,1),new fd({name:`BackgroundCubeMaterial`,uniforms:id(am.backgroundCube.uniforms),vertexShader:am.backgroundCube.vertexShader,fragmentShader:am.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(sm.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(cm),l.material.toneMapped=ot.getTransfer(i.colorSpace)!==A,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new wo(new Eu(2,2),new fd({name:`BackgroundMaterial`,uniforms:id(am.background.uniforms),vertexShader:am.background.vertexShader,fragmentShader:am.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=ot.getTransfer(i.colorSpace)!==A,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function um(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function dm(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function fm(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(N(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&N(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&N(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function pm(e){let t=this,n=null,r=0,i=!1,a=!1,o=new ca,s=new L,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var mm=256,hm=3,gm=20,_m=256,vm=16,ym=3,bm=new I,xm=new H,Sm=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Sp(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=bm}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(xm));let h=new ip(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(mm,Ce(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?mm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Cp(e,!1,!1),n=Math.log2(e)-hm;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Cp(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Cm(),this._integrationMaterial=wm());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/vm);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-ym)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(_m*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Tm());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function Cm(){return wp(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${_m}u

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
	`)}function wm(){return wp(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:vm}},`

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
	`)}function Tm(){return wp(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${gm}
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
	`)}function Em(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new xp(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new Sm(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new Sm(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function eh(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&fe(`WebGLRenderer: `+e+` extension not supported.`),t}}}function th(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?pi:fi)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function nh(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function rh(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:P(`WebGLInfo: Unknown draw mode:`,r)}}}}function ih(e,t,n){let r=new WeakMap,i=new gt;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=l===void 0?0:l.length,f=r.get(o);if(f===void 0||f.count!==d){f!==void 0&&f.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],p=0;e===!0&&(p=1),n===!0&&(p=2),a===!0&&(p=3);let m=o.attributes.position.count*p,h=1;m>t.maxTextureSize&&(h=Math.ceil(m/t.maxTextureSize),m=t.maxTextureSize);let g=new Float32Array(m*h*4*d),_=new z(g,m,h,d);_.type=u,_.needsUpdate=!0;let v=p*4;for(let t=0;t<d;t++){let r=s[t],o=c[t],u=l[t],d=m*h*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}f={count:d,texture:_,size:new F(m,h)},r.set(o,f);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,f.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,f.size)}}}function ah(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var oh={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function sh(e,t,n,r,i,a){let o=new vt(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new ea;u.setAttribute(`position`,new U([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new U([0,2,0,0,2,0],2));let f=new pd({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new wo(u,f),h=new Tf(-1,1,1,-1,0,1),g=null,v=null,y=!1,b,x=null,S=[],C=!1,w=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<S.length;n++){let r=S[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){S=e,C=S.length>0&&S[0].isRenderPass===!0;let t=o.width,n=o.height;S.length>0&&s===null&&(s=new vt(t,n,{type:d,depthBuffer:!1,stencilBuffer:!1}),c=new vt(t,n,{type:d,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&S.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new fc(t,n),a===!0&&(l.format=_,l.type=m)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<S.length;e++){let i=S[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(y||e.toneMapping===0&&S.length===0)return!1;if(x=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return C===!1&&e.setRenderTarget(o),b=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return C},this.end=function(e){e.toneMapping=b,y=!0;let t=performance.now(),n=(t-w)/1e3;w=t;let r=o,i=s;for(let t=0;t<S.length;t++){let a=S[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(g!==e.outputColorSpace||v!==e.toneMapping){g=e.outputColorSpace,v=e.toneMapping,f.defines={},ot.getTransfer(g)===`srgb`&&(f.defines.SRGB_TRANSFER=``);let t=oh[v];t&&(f.defines[t]=``),f.needsUpdate=!0}f.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(x),e.render(p,h),x=null,y=!1},this.isCompositing=function(){return y},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),f.dispose()}}var ch=new ht,lh=new fc(1,1),uh=new pc(1),dh=new z,fh=new yt,ph=new uc,mh=[],hh=[],gh=new Float32Array(16),_h=new Float32Array(9),vh=new Float32Array(4);function yh(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=mh[i];if(a===void 0&&(a=new Float32Array(i),mh[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function bh(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function xh(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Sh(e,t){let n=hh[t];n===void 0&&(n=new Int32Array(t),hh[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Ch(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function wh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(bh(n,t))return;e.uniform2fv(this.addr,t),xh(n,t)}}function Th(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(bh(n,t))return;e.uniform3fv(this.addr,t),xh(n,t)}}function Eh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(bh(n,t))return;e.uniform4fv(this.addr,t),xh(n,t)}}function eg(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(bh(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),xh(n,t)}else{if(bh(n,r))return;vh.set(r),e.uniformMatrix2fv(this.addr,!1,vh),xh(n,r)}}function tg(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(bh(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),xh(n,t)}else{if(bh(n,r))return;_h.set(r),e.uniformMatrix3fv(this.addr,!1,_h),xh(n,r)}}function ng(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(bh(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),xh(n,t)}else{if(bh(n,r))return;gh.set(r),e.uniformMatrix4fv(this.addr,!1,gh),xh(n,r)}}function rg(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function ig(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(bh(n,t))return;e.uniform2iv(this.addr,t),xh(n,t)}}function ag(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(bh(n,t))return;e.uniform3iv(this.addr,t),xh(n,t)}}function og(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(bh(n,t))return;e.uniform4iv(this.addr,t),xh(n,t)}}function sg(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function cg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(bh(n,t))return;e.uniform2uiv(this.addr,t),xh(n,t)}}function lg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(bh(n,t))return;e.uniform3uiv(this.addr,t),xh(n,t)}}function ug(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(bh(n,t))return;e.uniform4uiv(this.addr,t),xh(n,t)}}function dg(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function fg(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?dg(lh):ch,n.setTexture2D(t||a,i)}function pg(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||fh,i)}function mg(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?dg(uh):ph,n.setTextureCube(t||a,i)}function hg(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||dh,i)}function gg(e){switch(e){case 5126:return Ch;case 35664:return wh;case 35665:return Th;case 35666:return Eh;case 35674:return eg;case 35675:return tg;case 35676:return ng;case 5124:case 35670:return rg;case 35667:case 35671:return ig;case 35668:case 35672:return ag;case 35669:case 35673:return og;case 5125:return sg;case 36294:return cg;case 36295:return lg;case 36296:return ug;case 35678:case 36198:case 36298:case 36306:case 35682:return fg;case 35679:case 36299:case 36307:return pg;case 35680:case 36300:case 36308:case 36293:return mg;case 36289:case 36303:case 36311:case 36292:return hg}}function _g(e,t){e.uniform1fv(this.addr,t)}function vg(e,t){let n=yh(t,this.size,2);e.uniform2fv(this.addr,n)}function yg(e,t){let n=yh(t,this.size,3);e.uniform3fv(this.addr,n)}function bg(e,t){let n=yh(t,this.size,4);e.uniform4fv(this.addr,n)}function xg(e,t){let n=yh(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Sg(e,t){let n=yh(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Cg(e,t){let n=yh(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function wg(e,t){e.uniform1iv(this.addr,t)}function Tg(e,t){e.uniform2iv(this.addr,t)}function Eg(e,t){e.uniform3iv(this.addr,t)}function e_(e,t){e.uniform4iv(this.addr,t)}function t_(e,t){e.uniform1uiv(this.addr,t)}function n_(e,t){e.uniform2uiv(this.addr,t)}function r_(e,t){e.uniform3uiv(this.addr,t)}function i_(e,t){e.uniform4uiv(this.addr,t)}function a_(e,t,n){let r=this.cache,i=t.length,a=Sh(n,i),o;bh(r,a)||(e.uniform1iv(this.addr,a),xh(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?dg(lh):ch;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function o_(e,t,n){let r=this.cache,i=t.length,a=Sh(n,i);bh(r,a)||(e.uniform1iv(this.addr,a),xh(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||fh,a[e])}function s_(e,t,n){let r=this.cache,i=t.length,a=Sh(n,i),o;bh(r,a)||(e.uniform1iv(this.addr,a),xh(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?dg(uh):ph;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function c_(e,t,n){let r=this.cache,i=t.length,a=Sh(n,i);bh(r,a)||(e.uniform1iv(this.addr,a),xh(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||dh,a[e])}function l_(e){switch(e){case 5126:return _g;case 35664:return vg;case 35665:return yg;case 35666:return bg;case 35674:return xg;case 35675:return Sg;case 35676:return Cg;case 5124:case 35670:return wg;case 35667:case 35671:return Tg;case 35668:case 35672:return Eg;case 35669:case 35673:return e_;case 5125:return t_;case 36294:return n_;case 36295:return r_;case 36296:return i_;case 35678:case 36198:case 36298:case 36306:case 35682:return a_;case 35679:case 36299:case 36307:return o_;case 35680:case 36300:case 36308:case 36293:return s_;case 36289:case 36303:case 36311:case 36292:return c_}}var u_=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=gg(t.type)}},d_=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=l_(t.type)}},f_=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},p_=/(\w+)(\])?(\[|\.)?/g;function m_(e,t){e.seq.push(t),e.map[t.id]=t}function h_(e,t,n){let r=e.name,i=r.length;for(p_.lastIndex=0;;){let a=p_.exec(r),o=p_.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){m_(n,l===void 0?new u_(s,e,t):new d_(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new f_(s),m_(n,e)),n=e}}}var g_=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);h_(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function __(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var v_=37297,y_=0;function b_(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var x_=new L;function S_(e){ot._getMatrix(x_,ot.workingColorSpace,e);let t=`mat3( ${x_.elements.map(e=>e.toFixed(4))} )`;switch(ot.getTransfer(e)){case ne:return[t,`LinearTransferOETF`];case A:return[t,`sRGBTransferOETF`];default:return N(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function C_(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+b_(e.getShaderSource(t),r)}return i}var w_={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},T_=new I;function E_(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function e1(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function t1(e){return e!==``}function n1(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function r1(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var i1=/^[ \t]*#include +<([\w\d./]+)>/gm;function a1(e){return e.replace(i1,o1)}function o1(e,t){let n=bp[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return a1(n)}var s1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function c1(e){return e.replace(s1,l1)}function l1(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function u1(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var d1={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},f1={302:`ENVMAP_MODE_REFRACTION`},p1={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function m1(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return d1[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:f1[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:p1[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(t1).join(`
`),p=E_(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(t1).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(t1).join(`
`)).length>0&&(g+=`
`)):(h=[u1(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(t1).join(`
`),g=[u1(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:bp.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=w_[t];return n===void 0?(N(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,bp.colorspace_pars_fragment,function(e,t){let n=S_(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(ot.getLuminanceCoefficients(T_),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${T_.x.toFixed(4)}, ${T_.y.toFixed(4)}, ${T_.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(t1).join(`
`)),o=a1(o),o=n1(o,n),o=r1(o,n),s=a1(s),s=n1(s,n),s=r1(s,n),o=c1(o),s=c1(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=__(i,i.VERTEX_SHADER,v),x=__(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=C_(i,b,`vertex`),n=C_(i,x,`fragment`);P(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):N(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new g_(i,m),w=e1(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,v_)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=y_++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var h1=0,g1=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new _1(e),t.set(e,n)),n}},_1=class{constructor(e){this.id=h1++,this.code=e,this.usedTimes=0}};function v1(e,t,n,r,i,a){let o=new rn,s=new g1,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&N(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,ee,k;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=am[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),ee=e.id,k=t.id}let te=e.getRenderTarget(),ne=e.state.buffers.depth.getReversed(),A=m.isInstancedMesh===!0,j=m.isBatchedMesh===!0,re=!!i.map,ie=!!i.matcap,ae=!!x,M=ae&&x.isPMREMTexture===!0,oe=!!i.aoMap,se=!!i.lightMap,ce=!!i.bumpMap&&i.wireframe===!1,le=!!i.normalMap,ue=!!i.displacementMap,de=!!i.emissiveMap,P=!!i.metalnessMap,fe=!!i.roughnessMap,pe=i.anisotropy>0,me=i.clearcoat>0,he=i.diffuseRoughness>0,ge=i.dispersion>0,_e=i.retroreflectivity>0,ve=i.iridescence>0,ye=i.sheen>0,be=i.transmission>0,xe=pe&&!!i.anisotropyMap,Se=me&&!!i.clearcoatMap,Ce=me&&!!i.clearcoatNormalMap,we=me&&!!i.clearcoatRoughnessMap,Te=he&&!!i.diffuseRoughnessMap,Ee=ve&&!!i.iridescenceMap,F=ve&&!!i.iridescenceThicknessMap,et=ye&&!!i.sheenColorMap,I=ye&&!!i.sheenRoughnessMap,tt=!!i.specularMap,nt=!!i.specularColorMap,L=!!i.specularIntensityMap,rt=be&&!!i.transmissionMap,it=be&&!!i.thicknessMap,at=!!i.gradientMap,st=!!i.alphaMap,ct=i.alphaTest>0,lt=!!i.alphaHash,ut=!!i.extensions,dt=0;i.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(dt=e.toneMapping);let ft=M?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,pt={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:ee,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:j,batchingColor:j&&m._colorsTexture!==null,instancing:A,instancingColor:A&&m.instanceColor!==null,instancingMorph:A&&m.morphTexture!==null,outputColorSpace:te===null?e.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:ot.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:re,matcap:ie,envMap:ae,envMapMode:ae&&x.mapping,envMapPMREM:M,envMapMaxLod:M?ft.length-1:null,envMapSize:M?ft[0].width:null,aoMap:oe,lightMap:se,bumpMap:ce,normalMap:le,displacementMap:ue,emissiveMap:de,normalMapObjectSpace:le&&i.normalMapType===1,normalMapTangentSpace:le&&i.normalMapType===0,packedNormalMap:le&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:P,roughnessMap:fe,anisotropy:pe,anisotropyMap:xe,clearcoat:me,clearcoatMap:Se,clearcoatNormalMap:Ce,clearcoatRoughnessMap:we,diffuseRoughness:he,diffuseRoughnessMap:Te,dispersion:ge,retroreflection:_e,iridescence:ve,iridescenceMap:Ee,iridescenceThicknessMap:F,sheen:ye,sheenColorMap:et,sheenRoughnessMap:I,specularMap:tt,specularColorMap:nt,specularIntensityMap:L,transmission:be,transmissionMap:rt,thicknessMap:it,gradientMap:at,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:st,alphaTest:ct,alphaHash:lt,combine:i.combine,mapUv:re&&p(i.map.channel),aoMapUv:oe&&p(i.aoMap.channel),lightMapUv:se&&p(i.lightMap.channel),bumpMapUv:ce&&p(i.bumpMap.channel),normalMapUv:le&&p(i.normalMap.channel),displacementMapUv:ue&&p(i.displacementMap.channel),emissiveMapUv:de&&p(i.emissiveMap.channel),metalnessMapUv:P&&p(i.metalnessMap.channel),roughnessMapUv:fe&&p(i.roughnessMap.channel),anisotropyMapUv:xe&&p(i.anisotropyMap.channel),clearcoatMapUv:Se&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Ce&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:we&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Te&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Ee&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:F&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:et&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:I&&p(i.sheenRoughnessMap.channel),specularMapUv:tt&&p(i.specularMap.channel),specularColorMapUv:nt&&p(i.specularColorMap.channel),specularIntensityMapUv:L&&p(i.specularIntensityMap.channel),transmissionMapUv:rt&&p(i.transmissionMap.channel),thicknessMapUv:it&&p(i.thicknessMap.channel),alphaMapUv:st&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(le||pe),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(re||st),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&le===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ne,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:dt,decodeVideoTexture:re&&i.map.isVideoTexture===!0&&ot.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:de&&i.emissiveMap.isVideoTexture===!0&&ot.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:ut&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ut&&i.extensions.multiDraw===!0||j)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return pt.vertexUv1s=c.has(1),pt.vertexUv2s=c.has(2),pt.vertexUv3s=c.has(3),c.clear(),pt},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(m(t,e),h(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=am[t];n=ld.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new m1(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function y1(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function b1(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function x1(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function S1(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||b1),r.length>1&&r.sort(t||x1),i.length>1&&i.sort(t||x1)}}}function C1(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new S1,e.set(t,[i])):n>=r.length?(i=new S1,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function w1(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new I,color:new H};break;case`SpotLight`:n={position:new I,direction:new I,color:new H,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new I,color:new H,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new I,skyColor:new H,groundColor:new H};break;case`RectAreaLight`:n={color:new H,position:new I,halfWidth:new I,halfHeight:new I}}return e[t.id]=n,n}}}function T1(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new F};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new F,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var E1=0;function e0(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function t0(e){let t=new w1,n=T1(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new I,a=new B,o=new B;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(e0);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=W.LTC_FLOAT_1,r.rectAreaLTC2=W.LTC_FLOAT_2):(r.rectAreaLTC1=W.LTC_HALF_1,r.rectAreaLTC2=W.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=E1++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function n0(e){let t=new t0(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function r0(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new n0(e),t.set(n,[a])):r>=i.length?(a=new n0(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var i0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,a0=`uniform sampler2D shadow_pass;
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
}`,o0=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],s0=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],c0=new B,l0=new I,u0=new I;function d0(e,t,n){let i=new ec,o=new F,s=new F,c=new gt,f=new hd,p=new gd,m={},h=n.maxTextureSize,_={0:1,1:0,2:2},v=new fd({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new F},radius:{value:4}},vertexShader:i0,fragmentShader:a0}),y=v.clone();y.defines.HORIZONTAL_PASS=1;let x=new ea;x.setAttribute(`position`,new di(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new wo(x,v),C=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let w=this.type;this.render=function(t,n,f){if(C.enabled===!1||C.autoUpdate===!1&&C.needsUpdate===!1||t.length===0)return;this.type===2&&(N(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let p=e.getRenderTarget(),m=e.getActiveCubeFace(),_=e.getActiveMipmapLevel(),v=e.state;v.setBlending(0),v.buffers.depth.getReversed()===!0?v.buffers.color.setClear(0,0,0,0):v.buffers.color.setClear(1,1,1,1),v.buffers.depth.setTest(!0),v.setScissorTest(!1);let y=w!==this.type;y&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let p=0,m=t.length;p<m;p++){let m=t[p],_=m.shadow;if(_===void 0){N(`WebGLShadowMap:`,m,`has no shadow.`);continue}if(_.autoUpdate===!1&&_.needsUpdate===!1)continue;o.copy(_.mapSize);let x=_.getFrameExtents();o.multiply(x),s.copy(_.mapSize),(o.x>h||o.y>h)&&(o.x>h&&(s.x=Math.floor(h/x.x),o.x=s.x*x.x,_.mapSize.x=s.x),o.y>h&&(s.y=Math.floor(h/x.y),o.y=s.y*x.y,_.mapSize.y=s.y));let S=e.state.buffers.depth.getReversed();if(_.camera._reversedDepth=S,_.map===null||y===!0){if(_.map!==null&&(_.map.depthTexture!==null&&(_.map.depthTexture.dispose(),_.map.depthTexture=null),_.map.dispose()),this.type===3){if(m.isPointLight){N(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}_.map=new vt(o.x,o.y,{format:b,type:d,minFilter:a,magFilter:a,generateMipmaps:!1}),_.map.texture.name=m.name+`.shadowMap`,_.map.depthTexture=new fc(o.x,o.y,u),_.map.depthTexture.name=m.name+`.shadowMapDepth`,_.map.depthTexture.format=g,_.map.depthTexture.compareFunction=null,_.map.depthTexture.minFilter=r,_.map.depthTexture.magFilter=r}else m.isPointLight?(_.map=new xp(o.x),_.map.depthTexture=new pc(o.x,l)):(_.map=new vt(o.x,o.y),_.map.depthTexture=new fc(o.x,o.y,l)),_.map.depthTexture.name=m.name+`.shadowMap`,_.map.depthTexture.format=g,this.type===1?(_.map.depthTexture.compareFunction=S?518:515,_.map.depthTexture.minFilter=a,_.map.depthTexture.magFilter=a):(_.map.depthTexture.compareFunction=null,_.map.depthTexture.minFilter=r,_.map.depthTexture.magFilter=r);_.camera.updateProjectionMatrix()}_.map.isWebGLCubeRenderTarget!==!0&&(_.map.width!==o.x||_.map.height!==o.y)&&_.map.setSize(o.x,o.y);let C=_.map.isWebGLCubeRenderTarget?6:_.getViewportCount();m.isPointLight!==!0&&_.updateMatrices(m,f);let w=_.camera.layers.mask&0xfffffffe?_.camera.layers:f.layers;for(let t=0;t<C;t++){let r=_.getCamera(t);if(m.isPointLight){let e=_.camera,n=_.matrix,r=m.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),l0.setFromMatrixPosition(m.matrixWorld),e.position.copy(l0),u0.copy(e.position),u0.add(o0[t]),e.up.copy(s0[t]),e.lookAt(u0),e.updateMatrixWorld(),n.makeTranslation(-l0.x,-l0.y,-l0.z),c0.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),_._frustum.setFromProjectionMatrix(c0,e.coordinateSystem,e.reversedDepth)}if(_.map.isWebGLCubeRenderTarget)e.setRenderTarget(_.map,t),e.clear();else{t===0&&(e.setRenderTarget(_.map),e.clear());let n=_.getViewport(t);c.set(s.x*n.x,s.y*n.y,s.x*n.z,s.y*n.w),v.viewport(c)}i=_.getFrustum(t),D(n,f,r,m,w,this.type)}_.isPointLightShadow!==!0&&this.type===3&&T(_,f),_.needsUpdate=!1}w=this.type,C.needsUpdate=!1,e.setRenderTarget(p,m,_)};function T(n,r){let i=t.update(S);v.defines.VSM_SAMPLES!==n.blurSamples&&(v.defines.VSM_SAMPLES=n.blurSamples,y.defines.VSM_SAMPLES=n.blurSamples,v.needsUpdate=!0,y.needsUpdate=!0),n.mapPass===null?n.mapPass=new vt(o.x,o.y,{format:b,type:d}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),v.uniforms.shadow_pass.value=n.map.depthTexture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,v,S,null),y.uniforms.shadow_pass.value=n.mapPass.texture,y.uniforms.resolution.value.set(n.map.width,n.map.height),y.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,y,S,null)}function E(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?p:f,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=m[e];r===void 0&&(r={},m[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,O)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?_[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function D(n,r,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(i))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let i=t.update(n),s=n.material;if(Array.isArray(s)){let t=i.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=E(n,d,o,c);n.onBeforeShadow(e,n,r,a,i,t,u),e.renderBufferDirect(a,null,i,t,n,u),n.onAfterShadow(e,n,r,a,i,t,u)}}}else if(s.visible){let t=E(n,s,o,c);n.onBeforeShadow(e,n,r,a,i,t,null),e.renderBufferDirect(a,null,i,t,n,null),n.onAfterShadow(e,n,r,a,i,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)D(l[e],r,a,o,s,c)}function O(e){e.target.removeEventListener(`dispose`,O);for(let t in m){let n=m[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function f0(e,t){let n=new function(){let t=!1,n=new gt,r=null,i=new gt(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ce(e.DEPTH_TEST):le(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=me[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ce(e.STENCIL_TEST):le(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new H(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ee=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,te=0,ne=e.getParameter(e.VERSION);ne.indexOf(`WebGL`)===-1?ne.indexOf(`OpenGL ES`)!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),k=te>=2):(te=parseFloat(/^WebGL (\d)/.exec(ne)[1]),k=te>=1);let A=null,j={},re=e.getParameter(e.SCISSOR_BOX),ie=e.getParameter(e.VIEWPORT),ae=new gt().fromArray(re),M=new gt().fromArray(ie);function oe(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let se={};se[e.TEXTURE_2D]=oe(e.TEXTURE_2D,e.TEXTURE_2D,1),se[e.TEXTURE_CUBE_MAP]=oe(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[e.TEXTURE_2D_ARRAY]=oe(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),se[e.TEXTURE_3D]=oe(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ce(e.DEPTH_TEST),r.setFunc(3),fe(!1),pe(1),ce(e.CULL_FACE),N(0);function ce(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function le(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ue={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ue[103]=e.MIN,ue[104]=e.MAX;let de={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function N(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(le(e.BLEND),p=!1);else if(p===!1&&(ce(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:P(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:P(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:P(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:P(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(ue[n],ue[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(de[r],de[i],de[o],de[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function fe(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function pe(t){t===0?le(e.CULL_FACE):(ce(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function he(t,n,i){t?(ce(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):le(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ce,disable:le,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:N,setMaterial:function(t,a){t.side===2?le(e.CULL_FACE):ce(e.CULL_FACE);let o=t.side===1;a&&(o=!o),fe(o),t.blending===1&&t.transparent===!1?N(0):N(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),he(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ce(e.SAMPLE_ALPHA_TO_COVERAGE):le(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:fe,setCullFace:pe,setLineWidth:function(t){t!==E&&(k&&e.lineWidth(t),E=t)},setPolygonOffset:he,setScissorTest:function(t){t?ce(e.SCISSOR_TEST):le(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+ee-1),A!==t&&(e.activeTexture(t),A=t)},bindTexture:function(t,n,r){r===void 0&&(r=A===null?e.TEXTURE0+ee-1:A);let i=j[r];i===void 0&&(i={type:void 0,texture:void 0},j[r]=i),(i.type!==t||i.texture!==n)&&(A!==r&&(e.activeTexture(r),A=r),e.bindTexture(t,n||se[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=j[A];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){P(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){P(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){P(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){P(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){P(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){P(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){P(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){P(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){P(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){P(`WebGLState:`,e)}},scissor:function(t){ae.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ae.copy(t))},viewport:function(t){M.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),M.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},A=null,j={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new H(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ae.set(0,0,e.canvas.width,e.canvas.height),M.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function p0(s,c,l,u,d,f,p){let m=c.has(`WEBGL_multisampled_render_to_texture`)?c.get(`WEBGL_multisampled_render_to_texture`):null,h=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),g=new F,v=new WeakMap,y=new Set,b,x=new WeakMap,S=new Set,C=new FinalizationRegistry(e=>S.delete(e)),w=!1;try{w=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function T(e,t){return w?new OffscreenCanvas(e,t):se(`canvas`)}function E(e,t,n){let r=1,i=it(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);b===void 0&&(b=T(n,a));let o=t?T(n,a):b;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),N(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&N(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function D(e){return e.type===1015&&(c.has(`OES_texture_float_linear`)===!1||c.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function O(e){s.generateMipmap(e)}function ee(e){return e.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:e.isWebGL3DRenderTarget?s.TEXTURE_3D:e.isWebGLArrayRenderTarget||e.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function k(e,t,n,r,i,a=!1){if(e!==null){if(s[e]!==void 0)return s[e];N(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+e+`'`)}let o;r&&((o=c.get(`EXT_texture_norm16`))||N(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=t;if(t===s.RED&&(n===s.FLOAT&&(l=s.R32F),n===s.HALF_FLOAT&&(l=s.R16F),n===s.UNSIGNED_BYTE&&(l=s.R8),n===s.UNSIGNED_SHORT&&o&&(l=o.R16_EXT),n===s.SHORT&&o&&(l=o.R16_SNORM_EXT)),t===s.RED_INTEGER&&(n===s.UNSIGNED_BYTE&&(l=s.R8UI),n===s.UNSIGNED_SHORT&&(l=s.R16UI),n===s.UNSIGNED_INT&&(l=s.R32UI),n===s.BYTE&&(l=s.R8I),n===s.SHORT&&(l=s.R16I),n===s.INT&&(l=s.R32I)),t===s.RG&&(n===s.FLOAT&&(l=s.RG32F),n===s.HALF_FLOAT&&(l=s.RG16F),n===s.UNSIGNED_BYTE&&(l=s.RG8),n===s.UNSIGNED_SHORT&&o&&(l=o.RG16_EXT),n===s.SHORT&&o&&(l=o.RG16_SNORM_EXT)),t===s.RG_INTEGER&&(n===s.UNSIGNED_BYTE&&(l=s.RG8UI),n===s.UNSIGNED_SHORT&&(l=s.RG16UI),n===s.UNSIGNED_INT&&(l=s.RG32UI),n===s.BYTE&&(l=s.RG8I),n===s.SHORT&&(l=s.RG16I),n===s.INT&&(l=s.RG32I)),t===s.RGB_INTEGER&&(n===s.UNSIGNED_BYTE&&(l=s.RGB8UI),n===s.UNSIGNED_SHORT&&(l=s.RGB16UI),n===s.UNSIGNED_INT&&(l=s.RGB32UI),n===s.BYTE&&(l=s.RGB8I),n===s.SHORT&&(l=s.RGB16I),n===s.INT&&(l=s.RGB32I)),t===s.RGBA_INTEGER&&(n===s.UNSIGNED_BYTE&&(l=s.RGBA8UI),n===s.UNSIGNED_SHORT&&(l=s.RGBA16UI),n===s.UNSIGNED_INT&&(l=s.RGBA32UI),n===s.BYTE&&(l=s.RGBA8I),n===s.SHORT&&(l=s.RGBA16I),n===s.INT&&(l=s.RGBA32I)),t===s.RGB&&(n===s.UNSIGNED_SHORT&&o&&(l=o.RGB16_EXT),n===s.SHORT&&o&&(l=o.RGB16_SNORM_EXT),n===s.UNSIGNED_INT_5_9_9_9_REV&&(l=s.RGB9_E5),n===s.UNSIGNED_INT_10F_11F_11F_REV&&(l=s.R11F_G11F_B10F)),t===s.RGBA){let e=a?ne:ot.getTransfer(i);n===s.FLOAT&&(l=s.RGBA32F),n===s.HALF_FLOAT&&(l=s.RGBA16F),n===s.UNSIGNED_BYTE&&(l=e===`srgb`?s.SRGB8_ALPHA8:s.RGBA8),n===s.UNSIGNED_SHORT&&o&&(l=o.RGBA16_EXT),n===s.SHORT&&o&&(l=o.RGBA16_SNORM_EXT),n===s.UNSIGNED_SHORT_4_4_4_4&&(l=s.RGBA4),n===s.UNSIGNED_SHORT_5_5_5_1&&(l=s.RGB5_A1)}return(l===s.R16F||l===s.R32F||l===s.RG16F||l===s.RG32F||l===s.RGBA16F||l===s.RGBA32F)&&c.get(`EXT_color_buffer_float`),l}function te(e,t){let n;return e?t===null||t===1014||t===1020?n=s.DEPTH24_STENCIL8:t===1015?n=s.DEPTH32F_STENCIL8:t===1012&&(n=s.DEPTH24_STENCIL8,N(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):t===null||t===1014||t===1020?n=s.DEPTH_COMPONENT24:t===1015?n=s.DEPTH_COMPONENT32F:t===1012&&(n=s.DEPTH_COMPONENT16),n}function A(e,t){return D(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function j(e){let t=new WeakRef(e);u.get(e).__ref=t,S.add(t),C.register(e,t,t)}function re(e){let t=u.get(e).__ref;t!==void 0&&(S.delete(t),C.unregister(t))}function ie(e){M(e.target)}function ae(e){oe(e.target)}function M(e){e.removeEventListener(`dispose`,ie),re(e),ce(e),e.isVideoTexture&&v.delete(e),e.isHTMLTexture&&y.delete(e)}function oe(e){e.removeEventListener(`dispose`,ae),re(e),ue(e)}function ce(e){let t=u.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=x.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&le(e),Object.keys(r).length===0&&x.delete(n)}u.remove(e)}function le(e){let t=u.get(e);s.deleteTexture(t.__webglTexture);let n=e.source,r=x.get(n);delete r[t.__cacheKey],p.memory.textures--}function ue(e){let t=u.get(e);t.__depthDisposeCallback&&t.__depthDisposeCallback();let n=e.depthTexture;if(n&&n.renderTarget===e&&M(n),e.isWebGLCubeRenderTarget)for(let e=0;e<6;e++){if(Array.isArray(t.__webglFramebuffer[e]))for(let n=0;n<t.__webglFramebuffer[e].length;n++)s.deleteFramebuffer(t.__webglFramebuffer[e][n]);else s.deleteFramebuffer(t.__webglFramebuffer[e]);t.__webglDepthbuffer&&s.deleteRenderbuffer(t.__webglDepthbuffer[e])}else{if(Array.isArray(t.__webglFramebuffer))for(let e=0;e<t.__webglFramebuffer.length;e++)s.deleteFramebuffer(t.__webglFramebuffer[e]);else s.deleteFramebuffer(t.__webglFramebuffer);if(t.__webglDepthbuffer&&s.deleteRenderbuffer(t.__webglDepthbuffer),t.__webglMultisampledFramebuffer&&s.deleteFramebuffer(t.__webglMultisampledFramebuffer),t.__webglColorRenderbuffer)for(let e=0;e<t.__webglColorRenderbuffer.length;e++)t.__webglColorRenderbuffer[e]&&s.deleteRenderbuffer(t.__webglColorRenderbuffer[e]);t.__webglDepthRenderbuffer&&s.deleteRenderbuffer(t.__webglDepthRenderbuffer)}let r=e.textures;for(let e=0,t=r.length;e<t;e++){let t=u.get(r[e]);t.__webglTexture&&(s.deleteTexture(t.__webglTexture),p.memory.textures--),u.remove(r[e])}u.remove(e)}let de=0;function pe(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function me(e,t){let n=u.get(e);if(e.isVideoTexture&&function(e){let t=p.render.frame;v.get(e)!==t&&(v.set(e,t),e.update())}(e),e.isRenderTargetTexture===!1&&e.isExternalTexture!==!0&&e.version>0&&n.__version!==e.version){let r=e.image;if(r===null)N(`WebGLRenderer: Texture marked for update but no image data found.`);else if(r.complete===!1)N(`WebGLRenderer: Texture marked for update but image is incomplete`);else{Ce(n,e,t);return}}else e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null);l.bindTexture(s.TEXTURE_2D,n.__webglTexture,s.TEXTURE0+t)}function he(e,t){let n=u.get(e);e.version>0&&n.__version!==e.version?we(n,e,t):l.bindTexture(s.TEXTURE_CUBE_MAP,n.__webglTexture,s.TEXTURE0+t)}let ge={[e]:s.REPEAT,[t]:s.CLAMP_TO_EDGE,[n]:s.MIRRORED_REPEAT},_e={[r]:s.NEAREST,[i]:s.NEAREST_MIPMAP_NEAREST,1005:s.NEAREST_MIPMAP_LINEAR,[a]:s.LINEAR,1007:s.LINEAR_MIPMAP_NEAREST,[o]:s.LINEAR_MIPMAP_LINEAR},ve={512:s.NEVER,519:s.ALWAYS,513:s.LESS,515:s.LEQUAL,514:s.EQUAL,518:s.GEQUAL,516:s.GREATER,517:s.NOTEQUAL};function ye(e,t){let n=t.magFilter,a=t.minFilter;if(t.type===1015&&t.format!==1026&&t.format!==1027&&c.has(`OES_texture_float_linear`)===!1&&((n!==1003||a!==1003&&a!==1004)&&fe(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),n=r,a=a!==1003&&a!==1006&&t.mipmaps.length>0?i:r),s.texParameteri(e,s.TEXTURE_WRAP_S,ge[t.wrapS]),s.texParameteri(e,s.TEXTURE_WRAP_T,ge[t.wrapT]),(e===s.TEXTURE_3D||e===s.TEXTURE_2D_ARRAY)&&s.texParameteri(e,s.TEXTURE_WRAP_R,ge[t.wrapR]),s.texParameteri(e,s.TEXTURE_MAG_FILTER,_e[n]),s.texParameteri(e,s.TEXTURE_MIN_FILTER,_e[a]),t.compareFunction&&(s.texParameteri(e,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(e,s.TEXTURE_COMPARE_FUNC,ve[t.compareFunction])),c.has(`EXT_texture_filter_anisotropic`)===!0){if(t.magFilter===1003||t.minFilter!==1005&&t.minFilter!==1008||t.type===1015&&c.has(`OES_texture_float_linear`)===!1)return;if(t.anisotropy>1||u.get(t).__currentAnisotropy){let n=c.get(`EXT_texture_filter_anisotropic`);s.texParameterf(e,n.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(t.anisotropy,d.getMaxAnisotropy())),u.get(t).__currentAnisotropy=t.anisotropy}}}function be(e,t){let n=!1;e.__webglInit===void 0&&(e.__webglInit=!0,t.addEventListener(`dispose`,ie),j(t));let r=t.source,i=x.get(r);i===void 0&&(i={},x.set(r,i));let a=pe(t);if(a!==e.__cacheKey){i[a]===void 0&&(i[a]={texture:s.createTexture(),usedTimes:0},p.memory.textures++,n=!0),i[a].usedTimes++;let r=i[e.__cacheKey];r!==void 0&&(i[e.__cacheKey].usedTimes--,r.usedTimes===0&&le(t)),e.__cacheKey=a,e.__webglTexture=i[a].texture}return n}function xe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function Se(e,t,n,r){let i=e.updateRanges;if(i.length===0)l.texSubImage2D(s.TEXTURE_2D,0,0,0,t.width,t.height,n,r,t.data);else{i.sort((e,t)=>e.start-t.start);let a=0;for(let e=1;e<i.length;e++){let n=i[a],r=i[e],o=n.start+n.count,s=xe(r.start,t.width,4),c=xe(n.start,t.width,4);r.start<=o+1&&s===c&&xe(r.start+r.count-1,t.width,4)===s?n.count=Math.max(n.count,r.start+r.count-n.start):(++a,i[a]=r)}i.length=a+1;let o=l.getParameter(s.UNPACK_ROW_LENGTH),c=l.getParameter(s.UNPACK_SKIP_PIXELS),u=l.getParameter(s.UNPACK_SKIP_ROWS);l.pixelStorei(s.UNPACK_ROW_LENGTH,t.width);for(let e=0,a=i.length;e<a;e++){let a=i[e],o=Math.floor(a.start/4),c=Math.ceil(a.count/4),u=o%t.width,d=Math.floor(o/t.width),f=c;l.pixelStorei(s.UNPACK_SKIP_PIXELS,u),l.pixelStorei(s.UNPACK_SKIP_ROWS,d),l.texSubImage2D(s.TEXTURE_2D,0,u,d,f,1,n,r,t.data)}e.clearUpdateRanges(),l.pixelStorei(s.UNPACK_ROW_LENGTH,o),l.pixelStorei(s.UNPACK_SKIP_PIXELS,c),l.pixelStorei(s.UNPACK_SKIP_ROWS,u)}}function Ce(e,t,n){let r=s.TEXTURE_2D;(t.isDataArrayTexture||t.isCompressedArrayTexture)&&(r=s.TEXTURE_2D_ARRAY),t.isData3DTexture&&(r=s.TEXTURE_3D);let i=be(e,t),a=t.source;l.bindTexture(r,e.__webglTexture,s.TEXTURE0+n);let o=u.get(a);if(a.version!==o.__version||i===!0){if(l.activeTexture(s.TEXTURE0+n),!(typeof ImageBitmap<`u`&&t.image instanceof ImageBitmap)){let e=ot.getPrimaries(ot.workingColorSpace),n=t.colorSpace===``?null:ot.getPrimaries(t.colorSpace),r=t.colorSpace===``||e===n?s.NONE:s.BROWSER_DEFAULT_WEBGL;l.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,t.flipY),l.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),l.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,r)}l.pixelStorei(s.UNPACK_ALIGNMENT,t.unpackAlignment);let c=E(t.image,!1,d.maxTextureSize);c=rt(t,c);let u=f.convert(t.format,t.colorSpace),p=f.convert(t.type),m=k(t.internalFormat,u,p,t.normalized,t.colorSpace,t.isVideoTexture);ye(r,t);let h,g=t.mipmaps,v=t.isVideoTexture!==!0,b=o.__version===void 0||i===!0,x=a.dataReady,S=A(t,c);if(t.isDepthTexture)m=te(t.format===_,t.type),b&&(v?l.texStorage2D(s.TEXTURE_2D,1,m,c.width,c.height):l.texImage2D(s.TEXTURE_2D,0,m,c.width,c.height,0,u,p,null));else if(t.isDataTexture){if(g.length>0){v&&b&&l.texStorage2D(s.TEXTURE_2D,S,m,g[0].width,g[0].height);for(let e=0,t=g.length;e<t;e++)h=g[e],v?x&&l.texSubImage2D(s.TEXTURE_2D,e,0,0,h.width,h.height,u,p,h.data):l.texImage2D(s.TEXTURE_2D,e,m,h.width,h.height,0,u,p,h.data);t.generateMipmaps=!1}else v?(b&&l.texStorage2D(s.TEXTURE_2D,S,m,c.width,c.height),x&&Se(t,c,u,p)):l.texImage2D(s.TEXTURE_2D,0,m,c.width,c.height,0,u,p,c.data)}else if(t.isCompressedTexture){if(t.isCompressedArrayTexture){v&&b&&l.texStorage3D(s.TEXTURE_2D_ARRAY,S,m,g[0].width,g[0].height,c.depth);for(let e=0,n=g.length;e<n;e++)if(h=g[e],t.format!==1023){if(u!==null){if(v){if(x){if(t.layerUpdates.size>0){let n=gp(h.width,h.height,t.format,t.type);for(let r of t.layerUpdates){let t=h.data.subarray(r*n/h.data.BYTES_PER_ELEMENT,(r+1)*n/h.data.BYTES_PER_ELEMENT);l.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,e,0,0,r,h.width,h.height,1,u,t)}}else l.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,e,0,0,0,h.width,h.height,c.depth,u,h.data)}}else l.compressedTexImage3D(s.TEXTURE_2D_ARRAY,e,m,h.width,h.height,c.depth,0,h.data,0,0)}else N(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?x&&l.texSubImage3D(s.TEXTURE_2D_ARRAY,e,0,0,0,h.width,h.height,c.depth,u,p,h.data):l.texImage3D(s.TEXTURE_2D_ARRAY,e,m,h.width,h.height,c.depth,0,u,p,h.data);t.layerUpdates.size>0&&t.clearLayerUpdates()}else{v&&b&&l.texStorage2D(s.TEXTURE_2D,S,m,g[0].width,g[0].height);for(let e=0,n=g.length;e<n;e++)h=g[e],t.format===1023?v?x&&l.texSubImage2D(s.TEXTURE_2D,e,0,0,h.width,h.height,u,p,h.data):l.texImage2D(s.TEXTURE_2D,e,m,h.width,h.height,0,u,p,h.data):u===null?N(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?x&&l.compressedTexSubImage2D(s.TEXTURE_2D,e,0,0,h.width,h.height,u,h.data):l.compressedTexImage2D(s.TEXTURE_2D,e,m,h.width,h.height,0,h.data)}}else if(t.isDataArrayTexture){if(v){if(b&&l.texStorage3D(s.TEXTURE_2D_ARRAY,S,m,c.width,c.height,c.depth),x){if(t.layerUpdates.size>0){let e=gp(c.width,c.height,t.format,t.type);for(let n of t.layerUpdates){let t=c.data.subarray(n*e/c.data.BYTES_PER_ELEMENT,(n+1)*e/c.data.BYTES_PER_ELEMENT);l.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,n,c.width,c.height,1,u,p,t)}t.clearLayerUpdates()}else l.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,c.width,c.height,c.depth,u,p,c.data)}}else l.texImage3D(s.TEXTURE_2D_ARRAY,0,m,c.width,c.height,c.depth,0,u,p,c.data)}else if(t.isData3DTexture)v?(b&&l.texStorage3D(s.TEXTURE_3D,S,m,c.width,c.height,c.depth),x&&l.texSubImage3D(s.TEXTURE_3D,0,0,0,0,c.width,c.height,c.depth,u,p,c.data)):l.texImage3D(s.TEXTURE_3D,0,m,c.width,c.height,c.depth,0,u,p,c.data);else if(t.isFramebufferTexture){if(b){if(v)l.texStorage2D(s.TEXTURE_2D,S,m,c.width,c.height);else{let e=c.width,t=c.height;for(let n=0;n<S;n++)l.texImage2D(s.TEXTURE_2D,n,m,e,t,0,u,p,null),e>>=1,t>>=1}}}else if(t.isHTMLTexture){if(typeof s.texElementSubImage2D==`function`){let n=s.canvas,r;if(n.getAttribute(`content`)!==`drawable`&&n.setAttribute(`content`,`drawable`),c.hasAttribute(`drawable`)||c.setAttribute(`drawable`,``),c.parentNode!==n){n.appendChild(c),y.add(t),n.onpaint=e=>{let t=e.changedElements;for(let e of y)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}try{r=n.getElementImageDefaultSize(c)}catch(e){if(e.name!==`InvalidStateError`)throw e;n.requestPaint();return}let i=Math.ceil(r.width),a=Math.ceil(r.height);if(i===0||a===0)return;(b||e.__width!==i||e.__height!==a)&&(l.texImage2D(s.TEXTURE_2D,0,s.RGBA8,i,a,0,s.RGBA,s.UNSIGNED_BYTE,null),e.__width=i,e.__height=a),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,c,{width:i,height:a}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(g.length>0){if(v&&b){let e=it(g[0]);l.texStorage2D(s.TEXTURE_2D,S,m,e.width,e.height)}for(let e=0,t=g.length;e<t;e++)h=g[e],v?x&&l.texSubImage2D(s.TEXTURE_2D,e,0,0,u,p,h):l.texImage2D(s.TEXTURE_2D,e,m,u,p,h);t.generateMipmaps=!1}else if(v){if(b){let e=it(c);l.texStorage2D(s.TEXTURE_2D,S,m,e.width,e.height)}x&&l.texSubImage2D(s.TEXTURE_2D,0,0,0,u,p,c)}else l.texImage2D(s.TEXTURE_2D,0,m,u,p,c);D(t)&&t.mipmapsAutoUpdate===!0&&O(r),o.__version=a.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function we(e,t,n){if(t.image.length!==6)return;let r=be(e,t),i=t.source;l.bindTexture(s.TEXTURE_CUBE_MAP,e.__webglTexture,s.TEXTURE0+n);let a=u.get(i);if(i.version!==a.__version||r===!0){l.activeTexture(s.TEXTURE0+n);let e=ot.getPrimaries(ot.workingColorSpace),o=t.colorSpace===``?null:ot.getPrimaries(t.colorSpace),c=t.colorSpace===``||e===o?s.NONE:s.BROWSER_DEFAULT_WEBGL;l.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,t.flipY),l.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),l.pixelStorei(s.UNPACK_ALIGNMENT,t.unpackAlignment),l.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,c);let u=t.isCompressedTexture||t.image[0].isCompressedTexture,p=t.image[0]&&t.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!u&&!p?m[e]=E(t.image[e],!0,d.maxCubemapSize):m[e]=p?t.image[e].image:t.image[e],m[e]=rt(t,m[e]);let h=m[0],g=f.convert(t.format,t.colorSpace),v=f.convert(t.type),y=k(t.internalFormat,g,v,t.normalized,t.colorSpace),b=t.isVideoTexture!==!0,x=a.__version===void 0||r===!0,S=i.dataReady,C=A(t,h),w;if(ye(s.TEXTURE_CUBE_MAP,t),t.isDepthTexture){if(y=te(t.format===_,t.type),x){if(b)l.texStorage2D(s.TEXTURE_CUBE_MAP,1,y,h.width,h.height);else for(let e=0;e<6;e++)l.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,y,h.width,h.height,0,g,v,null)}}else if(u){b&&x&&l.texStorage2D(s.TEXTURE_CUBE_MAP,C,y,h.width,h.height);for(let e=0;e<6;e++){w=m[e].mipmaps;for(let n=0;n<w.length;n++){let r=w[n];t.format===1023?b?S&&l.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,v,r.data):l.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,y,r.width,r.height,0,g,v,r.data):g===null?N(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):b?S&&l.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,r.data):l.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,y,r.width,r.height,0,r.data)}}}else{if(w=t.mipmaps,b&&x){w.length>0&&C++;let e=it(m[0]);l.texStorage2D(s.TEXTURE_CUBE_MAP,C,y,e.width,e.height)}for(let e=0;e<6;e++)if(p){b?S&&l.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,m[e].width,m[e].height,g,v,m[e].data):l.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,y,m[e].width,m[e].height,0,g,v,m[e].data);for(let t=0;t<w.length;t++){let n=w[t].image[e].image;b?S&&l.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,n.width,n.height,g,v,n.data):l.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,y,n.width,n.height,0,g,v,n.data)}}else{b?S&&l.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,g,v,m[e]):l.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,y,g,v,m[e]);for(let t=0;t<w.length;t++){let n=w[t];b?S&&l.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,g,v,n.image[e]):l.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,y,g,v,n.image[e])}}}D(t)&&t.mipmapsAutoUpdate===!0&&O(s.TEXTURE_CUBE_MAP),a.__version=i.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function Te(e,t,n,r,i,a){let o=f.convert(n.format,n.colorSpace),c=f.convert(n.type),d=k(n.internalFormat,o,c,n.normalized,n.colorSpace),p=u.get(t),h=u.get(n);if(h.__renderTarget=t,!p.__hasExternalTextures){let e=Math.max(1,t.width>>a),n=Math.max(1,t.height>>a);i===s.TEXTURE_3D||i===s.TEXTURE_2D_ARRAY?l.texImage3D(i,a,d,e,n,t.depth,0,o,c,null):l.texImage2D(i,a,d,e,n,0,o,c,null)}l.bindFramebuffer(s.FRAMEBUFFER,e),L(t)?m.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,r,i,h.__webglTexture,0,nt(t)):(i===s.TEXTURE_2D||i>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&i<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,r,i,h.__webglTexture,a),l.bindFramebuffer(s.FRAMEBUFFER,null)}function Ee(e,t,n){if(s.bindRenderbuffer(s.RENDERBUFFER,e),t.depthBuffer){let r=t.depthTexture,i=r&&r.isDepthTexture?r.type:null,a=te(t.stencilBuffer,i),o=t.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;L(t)?m.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,nt(t),a,t.width,t.height):n?s.renderbufferStorageMultisample(s.RENDERBUFFER,nt(t),a,t.width,t.height):s.renderbufferStorage(s.RENDERBUFFER,a,t.width,t.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,o,s.RENDERBUFFER,e)}else{let e=t.textures;for(let r=0;r<e.length;r++){let i=e[r],a=f.convert(i.format,i.colorSpace),o=f.convert(i.type),c=k(i.internalFormat,a,o,i.normalized,i.colorSpace);L(t)?m.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,nt(t),c,t.width,t.height):n?s.renderbufferStorageMultisample(s.RENDERBUFFER,nt(t),c,t.width,t.height):s.renderbufferStorage(s.RENDERBUFFER,c,t.width,t.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function et(e,t,n){let r=t.isWebGLCubeRenderTarget===!0;if(l.bindFramebuffer(s.FRAMEBUFFER,e),!(t.depthTexture&&t.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let i=u.get(t.depthTexture);i.__renderTarget=t;let a=r?t.depthTexture.image[0]:t.depthTexture.image;i.__webglTexture&&a.width===t.width&&a.height===t.height||(a.width=t.width,a.height=t.height,t.depthTexture.needsUpdate=!0),r?he(t.depthTexture,0):me(t.depthTexture,0);let o=i.__webglTexture,c=nt(t),d=r?s.TEXTURE_CUBE_MAP_POSITIVE_X+n:s.TEXTURE_2D,f=t.depthTexture.format===1027?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(t.depthTexture.format===1026)L(t)?m.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,f,d,o,0,c):s.framebufferTexture2D(s.FRAMEBUFFER,f,d,o,0);else if(t.depthTexture.format===1027)L(t)?m.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,f,d,o,0,c):s.framebufferTexture2D(s.FRAMEBUFFER,f,d,o,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function I(e){let t=u.get(e),n=e.isWebGLCubeRenderTarget===!0;if(t.__boundDepthTexture!==e.depthTexture){let n=e.depthTexture;if(t.__depthDisposeCallback&&t.__depthDisposeCallback(),n){let e=()=>{delete t.__boundDepthTexture,delete t.__depthDisposeCallback,n.removeEventListener(`dispose`,e)};n.addEventListener(`dispose`,e),t.__depthDisposeCallback=e}t.__boundDepthTexture=n}if(e.depthTexture&&!t.__autoAllocateDepthBuffer){if(n)for(let n=0;n<6;n++)et(t.__webglFramebuffer[n],e,n);else e.texture.mipmaps.length>0?et(t.__webglFramebuffer[0],e,0):et(t.__webglFramebuffer,e,0)}else if(n){t.__webglDepthbuffer=[];for(let n=0;n<6;n++)if(l.bindFramebuffer(s.FRAMEBUFFER,t.__webglFramebuffer[n]),t.__webglDepthbuffer[n]===void 0)t.__webglDepthbuffer[n]=s.createRenderbuffer(),Ee(t.__webglDepthbuffer[n],e,!1);else{let r=e.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,i=t.__webglDepthbuffer[n];s.bindRenderbuffer(s.RENDERBUFFER,i),s.framebufferRenderbuffer(s.FRAMEBUFFER,r,s.RENDERBUFFER,i)}}else if(e.texture.mipmaps.length>0?l.bindFramebuffer(s.FRAMEBUFFER,t.__webglFramebuffer[0]):l.bindFramebuffer(s.FRAMEBUFFER,t.__webglFramebuffer),t.__webglDepthbuffer===void 0)t.__webglDepthbuffer=s.createRenderbuffer(),Ee(t.__webglDepthbuffer,e,!1);else{let n=e.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,r=t.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,r),s.framebufferRenderbuffer(s.FRAMEBUFFER,n,s.RENDERBUFFER,r)}l.bindFramebuffer(s.FRAMEBUFFER,null)}let tt=[];function nt(e){return Math.min(d.maxSamples,e.samples)}function L(e){let t=u.get(e);return e.samples>0&&c.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function rt(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(ot.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&N(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):P(`WebGLTextures: Unsupported texture color space:`,n)),t}function it(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(g.width=e.naturalWidth||e.width,g.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(g.width=e.displayWidth,g.height=e.displayHeight):(g.width=e.width,g.height=e.height),g}this.allocateTextureUnit=function(){let e=de;return e>=d.maxTextures&&N(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+d.maxTextures),de+=1,e},this.resetTextureUnits=function(){de=0},this.getTextureUnits=function(){return de},this.setTextureUnits=function(e){de=e},this.setTexture2D=me,this.setTexture2DArray=function(e,t){let n=u.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?Ce(n,e,t):(e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null),l.bindTexture(s.TEXTURE_2D_ARRAY,n.__webglTexture,s.TEXTURE0+t))},this.setTexture3D=function(e,t){let n=u.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?Ce(n,e,t):l.bindTexture(s.TEXTURE_3D,n.__webglTexture,s.TEXTURE0+t)},this.setTextureCube=he,this.rebindTextures=function(e,t,n){let r=u.get(e);t!==void 0&&Te(r.__webglFramebuffer,e,e.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),n!==void 0&&I(e)},this.setupRenderTarget=function(e){let t=e.texture,n=u.get(e),r=u.get(t);e.addEventListener(`dispose`,ae),j(e);let i=e.textures,a=e.isWebGLCubeRenderTarget===!0,o=i.length>1;if(o||(r.__webglTexture===void 0&&(r.__webglTexture=s.createTexture()),r.__version=t.version,p.memory.textures++),a){n.__webglFramebuffer=[];for(let e=0;e<6;e++)if(t.mipmaps.length>0){n.__webglFramebuffer[e]=[];for(let r=0;r<t.mipmaps.length;r++)n.__webglFramebuffer[e][r]=s.createFramebuffer()}else n.__webglFramebuffer[e]=s.createFramebuffer()}else{if(t.mipmaps.length>0){n.__webglFramebuffer=[];for(let e=0;e<t.mipmaps.length;e++)n.__webglFramebuffer[e]=s.createFramebuffer()}else n.__webglFramebuffer=s.createFramebuffer();if(o)for(let e=0,t=i.length;e<t;e++){let t=u.get(i[e]);t.__webglTexture===void 0&&(t.__webglTexture=s.createTexture(),p.memory.textures++)}if(e.samples>0&&L(e)===!1){n.__webglMultisampledFramebuffer=s.createFramebuffer(),n.__webglColorRenderbuffer=[],l.bindFramebuffer(s.FRAMEBUFFER,n.__webglMultisampledFramebuffer);for(let t=0;t<i.length;t++){let r=i[t];n.__webglColorRenderbuffer[t]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,n.__webglColorRenderbuffer[t]);let a=f.convert(r.format,r.colorSpace),o=f.convert(r.type),c=k(r.internalFormat,a,o,r.normalized,r.colorSpace,e.isXRRenderTarget===!0),l=nt(e);s.renderbufferStorageMultisample(s.RENDERBUFFER,l,c,e.width,e.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+t,s.RENDERBUFFER,n.__webglColorRenderbuffer[t])}s.bindRenderbuffer(s.RENDERBUFFER,null),e.depthBuffer&&(n.__webglDepthRenderbuffer=s.createRenderbuffer(),Ee(n.__webglDepthRenderbuffer,e,!0)),l.bindFramebuffer(s.FRAMEBUFFER,null)}}if(a){l.bindTexture(s.TEXTURE_CUBE_MAP,r.__webglTexture),ye(s.TEXTURE_CUBE_MAP,t);for(let r=0;r<6;r++)if(t.mipmaps.length>0)for(let i=0;i<t.mipmaps.length;i++)Te(n.__webglFramebuffer[r][i],e,t,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+r,i);else Te(n.__webglFramebuffer[r],e,t,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+r,0);D(t)?O(s.TEXTURE_CUBE_MAP):t.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),l.unbindTexture()}else if(o){for(let t=0,r=i.length;t<r;t++){let r=i[t],a=u.get(r),o=s.TEXTURE_2D;(e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(o=e.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),l.bindTexture(o,a.__webglTexture),ye(o,r),Te(n.__webglFramebuffer,e,r,s.COLOR_ATTACHMENT0+t,o,0),D(r)&&O(o)}l.unbindTexture()}else{let i=s.TEXTURE_2D;if((e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(i=e.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),l.bindTexture(i,r.__webglTexture),ye(i,t),t.mipmaps.length>0)for(let r=0;r<t.mipmaps.length;r++)Te(n.__webglFramebuffer[r],e,t,s.COLOR_ATTACHMENT0,i,r);else Te(n.__webglFramebuffer,e,t,s.COLOR_ATTACHMENT0,i,0);D(t)?O(i):t.mipmaps.length>0&&s.texParameteri(i,s.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),l.unbindTexture()}e.depthBuffer&&I(e)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(D(r)&&r.mipmapsAutoUpdate===!0){let t=ee(e),n=u.get(r).__webglTexture;l.bindTexture(t,n),O(t),l.unbindTexture()}}},this.updateMultisampleRenderTarget=function(e){if(e.samples>0){if(L(e)===!1){let t=e.textures,n=e.width,r=e.height,i=s.COLOR_BUFFER_BIT,a=e.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,o=u.get(e),c=t.length>1;if(c)for(let e=0;e<t.length;e++)l.bindFramebuffer(s.FRAMEBUFFER,o.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+e,s.RENDERBUFFER,null),l.bindFramebuffer(s.FRAMEBUFFER,o.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+e,s.TEXTURE_2D,null,0);l.bindFramebuffer(s.READ_FRAMEBUFFER,o.__webglMultisampledFramebuffer),e.texture.mipmaps.length>0?l.bindFramebuffer(s.DRAW_FRAMEBUFFER,o.__webglFramebuffer[0]):l.bindFramebuffer(s.DRAW_FRAMEBUFFER,o.__webglFramebuffer);for(let l=0;l<t.length;l++){if(e.resolveDepthBuffer&&(e.depthBuffer&&(i|=s.DEPTH_BUFFER_BIT),e.stencilBuffer&&e.resolveStencilBuffer&&(i|=s.STENCIL_BUFFER_BIT)),c){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,o.__webglColorRenderbuffer[l]);let e=u.get(t[l]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,e,0)}s.blitFramebuffer(0,0,n,r,0,0,n,r,i,s.NEAREST),h===!0&&(tt.length=0,tt.push(s.COLOR_ATTACHMENT0+l),e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&tt.push(a),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,tt))}if(l.bindFramebuffer(s.READ_FRAMEBUFFER,null),l.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),c)for(let e=0;e<t.length;e++){l.bindFramebuffer(s.FRAMEBUFFER,o.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+e,s.RENDERBUFFER,o.__webglColorRenderbuffer[e]);let n=u.get(t[e]).__webglTexture;l.bindFramebuffer(s.FRAMEBUFFER,o.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+e,s.TEXTURE_2D,n,0)}l.bindFramebuffer(s.DRAW_FRAMEBUFFER,o.__webglMultisampledFramebuffer)}else if(e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&h){let t=e.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[t])}}},this.setupDepthRenderbuffer=I,this.setupFrameBufferTexture=Te,this.useMultisampledRTT=L,this.dispose=function(){for(let e of S){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?oe(t):M(t))}S.clear(),y.clear()}}function m0(e,t){return{convert:function(n,r=``){let i,a=ot.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var h0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,g0=`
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

}`,_0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new mc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new fd({vertexShader:h0,fragmentShader:g0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new wo(new Eu(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},v0=class extends he{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,c=1,u=null,d=null,f=null,p=null,v=null,y=null,b=typeof XRWebGLBinding<`u`,x=new _0,S={},C=t.getContextAttributes(),w=null,T=null,E=[],D=[],O=new F,ee=null,k=null,te=new wf;te.viewport=new gt;let ne=new wf;ne.viewport=new gt;let A=[te,ne],j=new ap,re=null,ie=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=E[e];return t===void 0&&(t=new wn,E[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=E[e];return t===void 0&&(t=new wn,E[e]=t),t.getGripSpace()},this.getHand=function(e){let t=E[e];return t===void 0&&(t=new wn,E[e]=t),t.getHandSpace()};function ae(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=E[t];n!==void 0&&(n.update(e.inputSource,e.frame,u||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function M(){r.removeEventListener(`select`,ae),r.removeEventListener(`selectstart`,ae),r.removeEventListener(`selectend`,ae),r.removeEventListener(`squeeze`,ae),r.removeEventListener(`squeezestart`,ae),r.removeEventListener(`squeezeend`,ae),r.removeEventListener(`end`,M),r.removeEventListener(`inputsourceschange`,oe);for(let e=0;e<E.length;e++){let t=D[e];t!==null&&(D[e]=null,E[e].disconnect(t))}re=null,ie=null,x.reset();for(let e in S)delete S[e];if(e.setRenderTarget(w),v=null,p=null,f=null,r=null,T=null,ue.stop(),n.isPresenting=!1,e.setPixelRatio(ee),e.setSize(O.width,O.height,!1),k!==null){let e=k.camera;e.fov=k.fov,e.zoom=k.zoom,e.updateProjectionMatrix(),k=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&N(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&N(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(e){u=e},this.getBaseLayer=function(){return p===null?v:p},this.getBinding=function(){return f===null&&b&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return y},this.getSession=function(){return r},this.setSession=async function(d){if((r=d)!==null){if(w=e.getRenderTarget(),r.addEventListener(`select`,ae),r.addEventListener(`selectstart`,ae),r.addEventListener(`selectend`,ae),r.addEventListener(`squeeze`,ae),r.addEventListener(`squeezestart`,ae),r.addEventListener(`squeezeend`,ae),r.addEventListener(`end`,M),r.addEventListener(`inputsourceschange`,oe),C.xrCompatible!==!0&&await t.makeXRCompatible(),ee=e.getPixelRatio(),e.getSize(O),b&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;C.depth&&(o=C.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=C.stencil?_:g,a=C.stencil?m:l);let c={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};f=this.getBinding(),p=f.createProjectionLayer(c),r.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),T=new vt(p.textureWidth,p.textureHeight,{format:h,type:s,depthTexture:new fc(p.textureWidth,p.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:C.stencil,colorSpace:e.outputColorSpace,samples:C.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let n={antialias:C.antialias,alpha:!0,depth:C.depth,stencil:C.stencil,framebufferScaleFactor:i};v=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:v}),e.setPixelRatio(1),e.setSize(v.framebufferWidth,v.framebufferHeight,!1),T=new vt(v.framebufferWidth,v.framebufferHeight,{format:h,type:s,colorSpace:e.outputColorSpace,stencilBuffer:C.stencil,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1,storeMultisampledDepthBuffer:v.ignoreDepthValues===!1,storeMultisampledStencilBuffer:v.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(c),u=null,a=await r.requestReferenceSpace(o),ue.setContext(r),ue.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function oe(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,E[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<E.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=E[r];i&&i.connect(n)}}function se(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;x.texture!==null&&(x.depthNear>0&&(t=x.depthNear),x.depthFar>0&&(n=x.depthFar)),j.near=ne.near=te.near=t,j.far=ne.far=te.far=n,(re!==j.near||ie!==j.far)&&(r.updateRenderState({depthNear:j.near,depthFar:j.far}),re=j.near,ie=j.far),j.layers.mask=e.layers.mask|6,te.layers.mask=j.layers.mask&-5,ne.layers.mask=j.layers.mask&-3;let i=e.parent,a=j.cameras;se(j,i);for(let e=0;e<a.length;e++)se(a[e],i);j.projectionMatrix.copy(te.projectionMatrix),j.projectionMatrixInverse.copy(te.projectionMatrixInverse),k===null&&e.isPerspectiveCamera&&(k={camera:e,fov:e.fov,zoom:e.zoom}),ce(e,j,i)};function ce(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=ve*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return j},this.getFoveation=function(){if(p!==null||v!==null)return c},this.setFoveation=function(e){c=e,p!==null&&(p.fixedFoveation=e),v!==null&&v.fixedFoveation!==void 0&&(v.fixedFoveation=e)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(j)},this.getCameraTexture=function(e){return S[e]};let le=null,ue=new vp;ue.setAnimationLoop(function(t,i){if(d=i.getViewerPose(u||a),y=i,d!==null){let t=d.views;v!==null&&(e.setRenderTargetFramebuffer(T,v.framebuffer),e.setRenderTarget(T));let i=!1;t.length!==j.cameras.length&&(j.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(v!==null)a=v.getViewport(r);else{let t=f.getViewSubImage(p,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(T,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(T))}let o=A[n];o===void 0&&(o=new wf,o.layers.enable(n),o.viewport=new gt,A[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(j.matrix.copy(o.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale)),i===!0&&j.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&b){f=n.getBinding();let e=f.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&x.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&b){e.state.unbindTexture(),f=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=S[n];e||(e=new mc,S[n]=e);let t=f.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<E.length;e++){let t=D[e],n=E[e];t!==null&&n!==void 0&&n.update(t,i,u||a)}le&&le(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),y=null}),this.setAnimationLoop=function(e){le=e},this.dispose=function(){}}},y0=new B,b0=new L;b0.set(-1,0,0,0,1,0,0,0,1);function x0(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(y0.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(b0),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,cd(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function S0(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?N(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):N(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var C0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),w0=null;function T0(){return w0===null&&(w0=new ds(C0,16,16,b,d),w0.name=`DFG_LUT`,w0.minFilter=a,w0.magFilter=a,w0.wrapS=t,w0.wrapT=t,w0.generateMipmaps=!1,w0.needsUpdate=!0),w0}var E0=class{constructor(e={}){let{canvas:t=ce(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:u=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:g=!1,powerPreference:_=`default`,failIfMajorPerformanceCaveat:v=!1,reversedDepthBuffer:b=!1,outputBufferType:C=s}=e;this.isWebGLRenderer=!0;let w;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);w=n.getContextAttributes().alpha}else w=a;let T=C,E=new Set([S,x,y]),D=new Set([s,l,c,m,f,p]),O=new Uint32Array(4),ee=new Int32Array(4),te={textures:[],min:[],max:[],resolution:[],intensity:[]},ne=null,A=null,j=[],re=[],ie=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,oe=!1,se=null,le=null,de=null,fe=null;this._outputColorSpace=k;let me=0,he=0,ge=null,_e=-1,ve=null,ye=new gt,be=new gt,xe=null,Se=new H(0),Ce=0,we=t.width,Te=t.height,Ee=1,F=null,et=null,tt=new gt(0,0,we,Te),nt=new gt(0,0,we,Te),L=!1,rt=new ec,it=new nc,at=!1,st=!1,ct=new B,lt=new I,ut=new gt,dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ft=!1;function pt(){return ge===null?Ee:1}let R=n;function mt(e,n){return t.getContext(e,n)}let ht,_t,z,yt,bt,xt,St,Ct,wt,Tt,Et,en,tn,nn,rn,an,on,sn,cn,ln,un,dn,fn;try{let e={alpha:!0,depth:r,stencil:i,antialias:u,premultipliedAlpha:h,preserveDrawingBuffer:g,powerPreference:_,failIfMajorPerformanceCaveat:v};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,hn,!1),t.addEventListener(`webglcontextrestored`,gn,!1),t.addEventListener(`webglcontextcreationerror`,_n,!1),R===null){let t=`webgl2`;if((R=mt(t,e))===null)throw mt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}pn()}catch(e){throw t.removeEventListener(`webglcontextlost`,hn,!1),t.removeEventListener(`webglcontextrestored`,gn,!1),t.removeEventListener(`webglcontextcreationerror`,_n,!1),P(`WebGLRenderer: `+e.message),e}function pn(){ht=new eh(R),ht.init(),un=new m0(R,ht),_t=new fm(R,ht,e,un),z=new f0(R,ht),_t.reversedDepthBuffer&&b&&z.buffers.depth.setReversed(!0),le=R.createFramebuffer(),de=R.createFramebuffer(),fe=R.createFramebuffer(),yt=new rh(R),bt=new y1,xt=new p0(R,ht,z,bt,_t,un,yt),St=new Em(M),Ct=new yp(R),dn=new um(R,Ct),wt=new th(R,Ct,yt,dn),Tt=new ah(R,wt,Ct,dn,yt),sn=new ih(R,_t,xt),rn=new pm(bt),Et=new v1(M,St,ht,_t,dn,rn),en=new x0(M,bt),tn=new C1,nn=new r0(ht),on=new lm(M,St,z,Tt,w,h),an=new d0(M,Tt,_t),fn=new S0(R,yt,_t,z),cn=new dm(R,ht,yt),ln=new nh(R,ht,yt),yt.programs=Et.programs,M.capabilities=_t,M.extensions=ht,M.properties=bt,M.renderLists=tn,M.shadowMap=an,M.state=z,M.info=yt}T!==1009&&(ie=new sh(T,t.width,t.height,u,r,i));let mn=new v0(M,R);this.xr=mn,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let e=ht.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ht.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return Ee},this.setPixelRatio=function(e){e!==void 0&&e!==Ee&&(Ee=e,this.setSize(we,Te,!1))},this.getSize=function(e){return e.set(we,Te)},this.setSize=function(e,n,r=!0){mn.isPresenting?N(`WebGLRenderer: Can't change size while VR device is presenting.`):(we=e,Te=n,t.width=Math.floor(e*Ee),t.height=Math.floor(n*Ee),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ie!==null&&ie.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(we*Ee,Te*Ee).floor()},this.setDrawingBufferSize=function(e,n,r){we=e,Te=n,Ee=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),ie!==null&&ie.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(T===1009)P(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){N(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ie.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ye)},this.getViewport=function(e){return e.copy(tt)},this.setViewport=function(e,t,n,r){e.isVector4?tt.set(e.x,e.y,e.z,e.w):tt.set(e,t,n,r),z.viewport(ye.copy(tt).multiplyScalar(pt()).round())},this.getScissor=function(e){return e.copy(nt)},this.setScissor=function(e,t,n,r){e.isVector4?nt.set(e.x,e.y,e.z,e.w):nt.set(e,t,n,r),z.scissor(be.copy(nt).multiplyScalar(pt()).round())},this.getScissorTest=function(){return L},this.setScissorTest=function(e){z.setScissorTest(L=e)},this.setOpaqueSort=function(e){F=e},this.setTransparentSort=function(e){et=e},this.getClearColor=function(e){return e.copy(on.getClearColor())},this.setClearColor=function(){on.setClearColor(...arguments)},this.getClearAlpha=function(){return on.getClearAlpha()},this.setClearAlpha=function(){on.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(ge!==null){let t=ge.texture.format;e=E.has(t)}if(e){let e=ge.texture.type,t=D.has(e),n=on.getClearColor(),r=on.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(O[0]=i,O[1]=a,O[2]=o,O[3]=r,R.clearBufferuiv(R.COLOR,0,O)):(ee[0]=i,ee[1]=a,ee[2]=o,ee[3]=r,R.clearBufferiv(R.COLOR,0,ee))}else r|=R.COLOR_BUFFER_BIT}t&&(r|=R.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&R.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),se=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,hn,!1),t.removeEventListener(`webglcontextrestored`,gn,!1),t.removeEventListener(`webglcontextcreationerror`,_n,!1),ie!==null&&ie.dispose(),on.dispose(),tn.dispose(),nn.dispose(),xt.dispose(),bt.dispose(),St.dispose(),Tt.dispose(),wt.dispose(),dn.dispose(),fn.dispose(),Et.dispose(),mn.dispose(),mn.removeEventListener(`sessionstart`,xn),mn.removeEventListener(`sessionend`,Sn),V.stop()};function hn(e){e.preventDefault(),ue(`WebGLRenderer: Context Lost.`),oe=!0}function gn(){ue(`WebGLRenderer: Context Restored.`),oe=!1;let e=yt.autoReset,t=an.enabled,n=an.autoUpdate,r=an.needsUpdate,i=an.type;pn(),yt.autoReset=e,an.enabled=t,an.autoUpdate=n,an.needsUpdate=r,an.type=i}function _n(e){P(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function vn(e){let t=e.target;t.removeEventListener(`dispose`,vn),function(e){(function(e){let t=bt.get(e).programs;t!==void 0&&(t.forEach(function(e){Et.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&Et.releaseShaderCache(e)})(e),bt.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=dt);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=or(e,t,n,r,i);z.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=wt.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;dn.setup(i,r,s,n,c);let h,g=cn;if(c!==null&&(h=Ct.get(c),(g=ln).setIndex(h)),i.isMesh)r.wireframe===!0?(z.setLineWidth(r.wireframeLinewidth*pt()),g.setMode(R.LINES)):g.setMode(R.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),z.setLineWidth(e*pt()),i.isLineSegments?g.setMode(R.LINES):i.isLineLoop?g.setMode(R.LINE_LOOP):g.setMode(R.LINE_STRIP)}else i.isPoints?g.setMode(R.POINTS):i.isSprite&&g.setMode(R.TRIANGLES);if(i.isBatchedMesh){if(ht.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Ct.get(c).bytesPerElement:1,o=bt.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(R,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function yn(e,t,n,r){se!==null&&e.isNodeMaterial&&se.setObject(r,e),at===!0&&rn.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,nr(e,t,r),e.side=0,e.needsUpdate=!0,nr(e,t,r),e.side=2):nr(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),se!==null&&se.renderStart(e,t,n),A=nn.get(n),A.init(t),re.push(A),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(A.pushLight(e),e.castShadow&&A.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(A.pushLight(e),e.castShadow&&A.pushShadow(e))}),A.setupLights(),se!==null&&se.updateLights(A.state.lightsArray),st=this.localClippingEnabled,(at=rn.init(this.clippingPlanes,st))===!0&&rn.setGlobalState(this.clippingPlanes,t),se!==null&&an.render(A.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];yn(o,n,t,e),r.add(o)}else yn(i,n,t,e),r.add(i)}}),A=re.pop(),se!==null&&se.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=bt.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ht.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let bn=null;function xn(){V.stop()}function Sn(){V.start()}let V=new vp;V.setAnimationLoop(function(e){bn&&bn(e)}),typeof self<`u`&&V.setContext(self),this.setAnimationLoop=function(e){bn=e,mn.setAnimationLoop(e),e===null?V.stop():V.start()},mn.addEventListener(`sessionstart`,xn),mn.addEventListener(`sessionend`,Sn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){P(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(oe===!0)return;se!==null&&se.renderStart(e,t);let n=mn.enabled===!0&&mn.isPresenting===!0,r=ie!==null&&(ge===null||n)&&ie.begin(M,ge);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),mn.enabled===!0&&mn.isPresenting===!0&&(ie===null||ie.isCompositing()===!1)&&(mn.cameraAutoUpdate===!0&&mn.updateCamera(t),t=mn.getCamera()),e.isScene===!0&&e.onBeforeRender(M,e,t,ge),A=nn.get(e,re.length),A.init(t),A.state.textureUnits=xt.getTextureUnits(),re.push(A),ct.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?it.setFromArrayCamera(t):rt.setFromProjectionMatrix(ct,ae,t.reversedDepth),st=this.localClippingEnabled,at=rn.init(this.clippingPlanes,st),ne=tn.get(e,j.length),ne.init(),j.push(ne),this.info.render.frame++,mn.enabled===!0&&mn.isPresenting===!0){let e=M.xr.getDepthSensingMesh();e!==null&&Cn(e,t,-1/0,M.sortObjects)}Cn(e,t,0,M.sortObjects),ne.finish(),se!==null&&se.updateLights(A.state.lightsArray),M.sortObjects===!0&&ne.sort(F,et),(ft=mn.enabled===!1||mn.isPresenting===!1||mn.hasDepthSensing()===!1)&&on.addToRenderList(ne,e),this.info.autoReset===!0&&this.info.reset(),at===!0&&rn.beginShadows();let i=A.state.shadowsArray;if(an.render(i,e,t),at===!0&&rn.endShadows(),(r&&ie.hasRenderPass())===!1){let n=ne.opaque,r=ne.transmissive;if(A.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)Tn(n,r,e,i[t]);ft&&on.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];wn(ne,e,n,n.viewport)}}else r.length>0&&Tn(n,r,e,t),ft&&on.render(e),wn(ne,e,t)}ge!==null&&he===0&&(xt.updateMultisampleRenderTarget(ge),xt.updateRenderTargetMipmap(ge)),r&&ie.end(M),e.isScene===!0&&e.onAfterRender(M,e,t),dn.resetDefaultState(),_e=-1,ve=null,re.pop(),re.length>0?(A=re[re.length-1],xt.setTextureUnits(A.state.textureUnits),at===!0&&rn.setGlobalState(M.clippingPlanes,A.state.camera)):A=null,j.pop(),ne=j.length>0?j[j.length-1]:null,se!==null&&se.renderEnd()};function Cn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)A.pushLight(e),e.castShadow&&A.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?it:rt;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&ut.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ct);let i=Tt.update(e),a=e.material;a.visible&&ne.push(e,i,a,n,ut.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?it:rt;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Tt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ut.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ut.copy(e.boundingSphere.center)),ut.applyMatrix4(e.matrixWorld).applyMatrix4(ct)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&ne.push(e,i,c,n,ut.z,s,t)}}else a.visible&&ne.push(e,i,a,n,ut.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)Cn(i[e],t,n,r)}function wn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;A.setupLightsView(n),at===!0&&rn.setGlobalState(M.clippingPlanes,n),r&&z.viewport(ye.copy(r)),i.length>0&&En(i,t,n),a.length>0&&En(a,t,n),o.length>0&&En(o,t,n),z.buffers.depth.setTest(!0),z.buffers.depth.setMask(!0),z.buffers.color.setMask(!0),z.setPolygonOffset(!1)}function Tn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[r.id]===void 0){let e=ht.has(`EXT_color_buffer_half_float`)||ht.has(`EXT_color_buffer_float`);A.state.transmissionRenderTarget[r.id]=new vt(1,1,{generateMipmaps:!0,type:e?d:s,minFilter:o,samples:Math.max(4,_t.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ot.workingColorSpace})}let a=A.state.transmissionRenderTarget[r.id],c=r.viewport||ye;a.setSize(c.z*M.transmissionResolutionScale,c.w*M.transmissionResolutionScale);let l=M.getRenderTarget(),u=M.getActiveCubeFace(),f=M.getActiveMipmapLevel();M.setRenderTarget(a),M.getClearColor(Se),(Ce=M.getClearAlpha())<1&&M.setClearColor(0xffffff,.5),M.clear(),ft&&on.render(n);let p=M.toneMapping;M.toneMapping=0;let m=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),A.setupLightsView(r),at===!0&&rn.setGlobalState(M.clippingPlanes,r),En(e,n,r),xt.updateMultisampleRenderTarget(a),xt.updateRenderTargetMipmap(a),ht.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,er(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(xt.updateMultisampleRenderTarget(a),xt.updateRenderTargetMipmap(a))}M.setRenderTarget(l,u,f),M.setClearColor(Se,Ce),m!==void 0&&(r.viewport=m),M.toneMapping=p}function En(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&er(o,t,n,s,l,c)}}function er(e,t,n,r,i,a){se!==null&&i.isNodeMaterial&&se.setObject(e,i),e.onBeforeRender(M,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(M,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,M.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,M.renderBufferDirect(n,t,r,i,e,a),i.side=2):M.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(M,t,n,r,i,a)}function tr(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function nr(e,t,n){t.isScene!==!0&&(t=dt);let r=bt.get(e),i=A.state.lights,a=A.state.shadowsArray,o=i.state.version,s=Et.getParameters(e,i.state,a,t,n,A.state.lightProbeGridArray),c=Et.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=St.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,vn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return ar(e,s),d}else s.uniforms=Et.getUniforms(e),se!==null&&e.isNodeMaterial&&se.build(e,n,s),e.onBeforeCompile(s,M),d=Et.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=rn.uniform),ar(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=tr(A.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function rr(e,t,n,r,i){let a=bt.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=nr(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function ir(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=g_.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function ar(e,t){let n=bt.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function or(e,t,n,r,i){t.isScene!==!0&&(t=dt),xt.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=ge===null?M.outputColorSpace:ge.isXRRenderTarget===!0?ge.texture.colorSpace:ot.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=St.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(ge===null||ge.isXRRenderTarget===!0)&&(h=M.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=bt.get(r),y=A.state.lights;if(at===!0&&(st===!0||e!==ve)){let t=e===ve&&r.id===_e;rn.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==rn.numPlanes||v.numIntersection!==rn.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===tr(A.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?rr(r,t,i,s,h):nr(r,t,i),se&&r.isNodeMaterial&&se.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),D=v.uniforms;if(z.useProgram(S.program)&&(T=w=C=!0),r.id!==_e&&(_e=r.id,w=!0),C||ve!==e){z.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(R,`projectionMatrix`,e.projectionMatrix),E.setValue(R,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(R,lt.setFromMatrixPosition(e.matrixWorld)),_t.logarithmicDepthBuffer&&E.setValue(R,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(R,`isOrthographic`,e.isOrthographicCamera===!0),ve!==e&&(ve=e,T=w=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(R,`sunShadowMap`,y.state.sunShadowMap,xt),y.state.directionalShadowMap.length>0&&E.setValue(R,`directionalShadowMap`,y.state.directionalShadowMap,xt),y.state.spotShadowMap.length>0&&E.setValue(R,`spotShadowMap`,y.state.spotShadowMap,xt),y.state.pointShadowMap.length>0&&E.setValue(R,`pointShadowMap`,y.state.pointShadowMap,xt)),i.isSkinnedMesh){E.setOptional(R,i,`bindMatrix`),E.setOptional(R,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(R,`boneTexture`,e.boneTexture,xt))}i.isBatchedMesh&&(E.setOptional(R,i,`batchingTexture`),E.setValue(R,`batchingTexture`,i._matricesTexture,xt),E.setOptional(R,i,`batchingIdTexture`),E.setValue(R,`batchingIdTexture`,i._indirectTexture,xt),E.setOptional(R,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(R,`batchingColorTexture`,i._colorsTexture,xt));let O=n.morphAttributes;if((O.position!==void 0||O.normal!==void 0||O.color!==void 0)&&sn.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(R,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(D.envMapIntensity.value=t.environmentIntensity),D.dfgLUT!==void 0&&(D.dfgLUT.value=T0()),w){if(E.setValue(R,`toneMappingExposure`,M.toneMappingExposure),v.needsLights&&sr(D,T),a&&r.fog===!0&&en.refreshFogUniforms(D,a),en.refreshMaterialUniforms(D,r,Ee,Te,A.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=te,t=0;for(let n of A.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;D.probesSH.value=e.textures,D.probesMin.value=e.min,D.probesMax.value=e.max,D.probesResolution.value=e.resolution,D.probesIntensity.value=e.intensity}g_.upload(R,ir(v),D,xt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(g_.upload(R,ir(v),D,xt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(R,`center`,i.center),E.setValue(R,`modelViewMatrix`,i.modelViewMatrix),E.setValue(R,`normalMatrix`,i.normalMatrix),E.setValue(R,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];fn.update(n,S),fn.bind(n,S)}}return S}function sr(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return me},this.getActiveMipmapLevel=function(){return he},this.getRenderTarget=function(){return ge},this.setRenderTargetTextures=function(e,t,n){let r=bt.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),bt.get(e.texture).__webglTexture=t,bt.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=bt.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){ge=e,me=t,he=n;let r=null,i=!1,a=!1;if(e){let o=bt.get(e);if(o.__useDefaultFramebuffer!==void 0){z.bindFramebuffer(R.FRAMEBUFFER,o.__webglFramebuffer),ye.copy(e.viewport),be.copy(e.scissor),xe=e.scissorTest,z.viewport(ye),z.scissor(be),z.setScissorTest(xe),_e=-1;return}if(o.__webglFramebuffer===void 0)xt.setupRenderTarget(e);else if(o.__hasExternalTextures)xt.rebindTextures(e,bt.get(e.texture).__webglTexture,bt.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&bt.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);xt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=bt.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&xt.useMultisampledRTT(e)===!1?bt.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ye.copy(e.viewport),be.copy(e.scissor),xe=e.scissorTest}else ye.copy(tt).multiplyScalar(Ee).round(),be.copy(nt).multiplyScalar(Ee).round(),xe=L;if(n!==0&&(r=le),z.bindFramebuffer(R.FRAMEBUFFER,r)&&z.drawBuffers(e,r),z.viewport(ye),z.scissor(be),z.setScissorTest(xe),i){let r=bt.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=bt.get(e.textures[t]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=bt.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,t.__webglTexture,n)}_e=-1};function cr(e){let t=bt.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=_t.textureFormatReadable(e.format),t.__typeReadable=_t.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){P(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=bt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=z.getBoundFramebuffer(R.READ_FRAMEBUFFER);z.bindFramebuffer(R.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let u=cr(o);if(u.__formatReadable===!1){P(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){P(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&R.readPixels(t,n,r,i,un.convert(c),un.convert(l),a)}finally{z.bindFramebuffer(R.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=bt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=z.getBoundFramebuffer(R.READ_FRAMEBUFFER);z.bindFramebuffer(R.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let f=cr(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,p),R.bufferData(R.PIXEL_PACK_BUFFER,a.byteLength,R.STREAM_READ),R.readPixels(t,n,r,i,un.convert(u),un.convert(d),0),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),z.bindFramebuffer(R.READ_FRAMEBUFFER,o);let m=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await pe(R,m,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,p),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,a),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),R.deleteBuffer(p),R.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;xt.setTexture2D(e,0),z.activeTexture(R.TEXTURE0),R.copyTexSubImage2D(R.TEXTURE_2D,n,0,0,o,s,i,a),z.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=un.convert(t.format),_=un.convert(t.type),v;t.isData3DTexture?(xt.setTexture3D(t,0),v=R.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(xt.setTexture2DArray(t,0),v=R.TEXTURE_2D_ARRAY):(xt.setTexture2D(t,0),v=R.TEXTURE_2D),z.activeTexture(R.TEXTURE0),z.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,t.flipY),z.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),z.pixelStorei(R.UNPACK_ALIGNMENT,t.unpackAlignment);let y=z.getParameter(R.UNPACK_ROW_LENGTH),b=z.getParameter(R.UNPACK_IMAGE_HEIGHT),x=z.getParameter(R.UNPACK_SKIP_PIXELS),S=z.getParameter(R.UNPACK_SKIP_ROWS),C=z.getParameter(R.UNPACK_SKIP_IMAGES);z.pixelStorei(R.UNPACK_ROW_LENGTH,h.width),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,h.height),z.pixelStorei(R.UNPACK_SKIP_PIXELS,l),z.pixelStorei(R.UNPACK_SKIP_ROWS,u),z.pixelStorei(R.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=bt.get(e),r=bt.get(t),h=bt.get(n.__renderTarget),g=bt.get(r.__renderTarget);z.bindFramebuffer(R.READ_FRAMEBUFFER,h.__webglFramebuffer),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,bt.get(e).__webglTexture,i,d+n),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,bt.get(t).__webglTexture,a,m+n)),R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.DEPTH_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||bt.has(e)){let n=bt.get(e),r=bt.get(t);z.bindFramebuffer(R.READ_FRAMEBUFFER,de),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,fe);for(let e=0;e<c;e++)w?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,n.__webglTexture,i),T?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,r.__webglTexture,a),i===0?T?R.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):R.copyTexSubImage2D(v,a,f,p,l,u,o,s):R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.COLOR_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?R.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h);z.pixelStorei(R.UNPACK_ROW_LENGTH,y),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,b),z.pixelStorei(R.UNPACK_SKIP_PIXELS,x),z.pixelStorei(R.UNPACK_SKIP_ROWS,S),z.pixelStorei(R.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&R.generateMipmap(v),z.unbindTexture()},this.initRenderTarget=function(e){bt.get(e).__webglFramebuffer===void 0&&xt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?xt.setTextureCube(e,0):e.isData3DTexture?xt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?xt.setTexture2DArray(e,0):xt.setTexture2D(e,0),z.unbindTexture()},this.resetState=function(){me=0,he=0,ge=null,z.reset(),dn.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return ae}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=ot._getUnpackColorSpace()}},ev={velocidade:30,forcaMergulho:20,forcaSubida:13,embalo:.12,peso:.5,forcaCurva:1.1,forcaAsas:10,alturaAsas:5,duracaoFolego:5,voltaFolego:7,forcaFreio:.65,forcaRasante:9,tremor:.35,perdaAltura:.5,atrasoCamera:.32,distanciaCamera:12.5,afastamentoExtra:4,campoVisao:66,aberturaExtra:24,inclinacaoCamera:.12},G={velocidadeMinima:.55,velocidadeMaxima:2.4,recuperacao:.5,subidaMaxima:1,subidaCansado:.28,mergulhoMaximo:1.15,inclinacaoCorpo:1.05,curvaNoFreio:.9,folegoParaVoltar:.2,batidasPorSegundo:1.7,giroDuracao:.85,giroDistancia:8,giroCurva:.61,giroCurvaMinimo:.5,giroCurvaEspera:2.5,giroCurvaLateral:.625,giroAjudaEspera:1.6,giroAjudaIntervalo:12,giroImpulso:5,giroEsperaImpulso:3,alturaMinima:1.3,subidaDaAgua:6,teto:420,rasantePedra:9,raspar:2.2,pertoAsa:8,rasanteAgua:6,pontosPorSegundo:24,pontosAgua:3,aguaMultiplicador:3,aguaRitmo:.5,aguaEspera:1,segundosPorMultiplicador:3,multiplicadorMaximo:5,pontosGiroRente:25,calmaParaGuardar:4,circuloImpulso:7,circuloCarga:.25,circuloPontos:50,circuloManobra:1.5,circuloBrilho:1,circuloMeio:.5,rotaBonus:300,circuloPerdao:1.5,circuloPerdeu:90,circuloVolta:220,rotaEspera:4,rotaAbandono:420,atracaoAlcance:95,atracaoForca:7,correnteImpulso:26,correnteVelocidade:2.1,correnteGuia:3,correnteAntecipa:.3,correnteAbraca:.9,correntePuxa:1.6,desvioSegundos:1.5,desvioForca:.95,frestaLado:14,grudeFolga:.5,grudePuxa:2.6,grudeVira:.65,grudeEntra:.3,grudeSolta:.08,colchaoAltura:2.1,colchaoComeca:5,colchaoAntecipa:.4,areiaDesce:14,colchaoInsiste:.3,cargaSegundos:2,cargaAgua:4,cargaImpulso:20,cargaFraca:3,cargaQuase:10,cargaEntrega:.35,cargaMinima:.2,feraEspera:5,feraEsperaCirculo:12,feraMergulho:.5,feraSegura:.25,feraAltura:12,envergadura:12,corpo:1.9,perdaBatida:.5,quedaBatida:7,descansoBatida:.7,retornoDuracao:1,retornoFolga:12,retornoAntes:1.6,ventoComeca:740,ventoTotal:900,ventoCurva:1.6,folgaCamera:.9,voltaCamera:2.5,voltaCameraAjuda:.3},tv=[[`velocidade`,{nome:`Velocidade`,min:12,max:50,passo:1}],[`peso`,{nome:`Peso`,min:0,max:1,passo:.05}],[`forcaCurva`,{nome:`Força da curva`,min:.4,max:2.2,passo:.05}],[`forcaMergulho`,{nome:`Força do mergulho`,min:5,max:40,passo:1}],[`forcaSubida`,{nome:`Custo da subida`,min:0,max:30,passo:1}],[`embalo`,{nome:`Perda do embalo`,min:.02,max:.5,passo:.01}],[`forcaAsas`,{nome:`Força das asas`,min:2,max:25,passo:1}],[`alturaAsas`,{nome:`Altura das asas`,min:0,max:15,passo:1}],[`duracaoFolego`,{nome:`Duração do fôlego`,min:1,max:15,passo:.5}],[`voltaFolego`,{nome:`Volta do fôlego`,min:1,max:20,passo:.5}],[`forcaFreio`,{nome:`Força do freio`,min:0,max:1,passo:.05}],[`forcaRasante`,{nome:`Impulso do rasante`,min:0,max:25,passo:1}],[`perdaAltura`,{nome:`Perda de altura`,min:0,max:10,passo:.25}],[`atrasoCamera`,{nome:`Atraso da câmera`,min:.02,max:1.2,passo:.02}],[`distanciaCamera`,{nome:`Distância da câmera`,min:6,max:24,passo:.5}],[`afastamentoExtra`,{nome:`Afastar com velocidade`,min:0,max:12,passo:.5}],[`campoVisao`,{nome:`Campo de visão`,min:45,max:90,passo:1}],[`aberturaExtra`,{nome:`Abertura com velocidade`,min:0,max:45,passo:1}],[`inclinacaoCamera`,{nome:`Inclinação da câmera`,min:0,max:.5,passo:.02}],[`tremor`,{nome:`Tremor na batida`,min:0,max:1,passo:.05}]],nv=1e9,rv=class{blocos;constructor(e){this.blocos=e}maisPerto(e,t,n,r=this.blocos){n.distancia=nv;for(let i of r){let r=e.x-i.centro.x,a=e.y-i.centro.y,o=e.z-i.centro.z,s=i.raio+Math.min(t,n.distancia);if(r*r+a*a+o*o>s*s)continue;let[c,l,u]=i.eixos,d=r*c.x+a*c.y+o*c.z,f=r*l.x+a*l.y+o*l.z,p=r*u.x+a*u.y+o*u.z,m=Math.abs(d)-i.meio.x,h=Math.abs(f)-i.meio.y,g=Math.abs(p)-i.meio.z,_=0,v=0,y=0,b;if(m<=0&&h<=0&&g<=0)(b=Math.max(m,h,g))===m?_=Math.sign(d)||1:b===h?v=Math.sign(f)||1:y=Math.sign(p)||1;else{let e=Math.max(m,0),t=Math.max(h,0),n=Math.max(g,0);(b=Math.hypot(e,t,n))<1e-9&&(b=1e-9),_=e/b*Math.sign(d),v=t/b*Math.sign(f),y=n/b*Math.sign(p)}b>=n.distancia||b>t||(n.distancia=b,n.normal.x=_*c.x+v*l.x+y*u.x,n.normal.y=_*c.y+v*l.y+y*u.y,n.normal.z=_*c.z+v*l.z+y*u.z)}return n}caminhoLivre(e,t,n){let r=t.x-e.x,i=t.y-e.y,a=t.z-e.z,o=Math.hypot(r,i,a);if(o<1e-6)return 1;let s=this.blocos.filter(t=>{let r=t.raio+o+n;return(t.centro.x-e.x)**2+(t.centro.y-e.y)**2+(t.centro.z-e.z)**2<r*r});if(!s.length)return 1;let c=iv(),l=0;for(let t=0;t<60&&l<o;t++){let t=l/o,u={x:e.x+r*t,y:e.y+i*t,z:e.z+a*t},d=this.maisPerto(u,200,c,s).distancia-n;if(d<.02)return t;l+=Math.max(d,.05)}return Math.min(1,l/o)}},iv=()=>({distancia:nv,normal:{x:0,y:1,z:0}}),K=(e,t,n)=>Math.min(n,Math.max(t,e)),av=(e,t,n)=>e+(t-e)*n;function q(e,t,n){let r=K((n-e)/(t-e),0,1);return r*r*(3-2*r)}var J=(e,t,n,r)=>t+(e-t)*Math.exp(-r/Math.max(n,1e-4)),ov=(e,t)=>Math.atan2(Math.sin(t-e),Math.cos(t-e)),sv=class{valor=0;ritmo=0;passo(e,t,n){let r=2/Math.max(t,.001),i=Math.exp(-r*n),a=this.valor-e,o=(this.ritmo+r*a)*n;return this.valor=e+(a+o)*i,this.ritmo=(this.ritmo-r*o)*i,this.valor}},cv=class{ligada=!0;forca=0;contato=iv();n={x:0,y:0,z:0};tempo=0;passo(e,{virar:t},n){this.tempo+=n;let r=this.ligada&&e.colisao&&e.giro===0&&e.sacudida===0&&!e.voltando?this.medir(e,t):null;if(this.forca=J(this.forca,r?.quanto??0,r&&r.quanto>this.forca?G.grudeEntra:G.grudeSolta,n),!r||this.forca<.01)return;let{n:i}=this,a=G.grudeFolga+.15*Math.sin(this.tempo*1.7),o=K((r.folga-a)*2,-G.grudePuxa,G.grudePuxa)*this.forca*n;e.posicao.x-=i.x*o,e.posicao.z-=i.z*o;let s=-r.lado*K((r.folga-a)*.15,-.2,.2);e.direcao+=K((r.torto+s)*4,-G.grudeVira,G.grudeVira)*this.forca*n}medir(e,t){let n=this.contato,r=G.envergadura/2;e.colisao.maisPerto(e.posicao,r+4,n);let i=Math.hypot(n.normal.x,n.normal.z);if(n.distancia>r+4||i<.75)return null;let{n:a}=this,o=this.forca<.02?1:.06;a.x+=(n.normal.x/i-a.x)*o,a.z+=(n.normal.z/i-a.z)*o;let s=Math.hypot(a.x,a.z)||1;a.x/=s,a.z/=s;let[c,l]=[Math.sin(e.direcao),Math.cos(e.direcao)],u=-(l*a.x-c*a.z),d=Math.abs(u)*Math.cos(e.deitar)*r,f=n.distancia-d,p=-c*a.x-l*a.z,m=ov(e.direcao,Math.atan2(c+p*a.x,l+p*a.z)),h=1-q(G.raspar-.4,G.raspar+1,f),g=1-q(.4,.75,Math.abs(m)),_=q(.12,.5,-t*Math.sign(u));return{quanto:h*g*(1-_),folga:f,torto:m,lado:Math.sign(u)}}},lv=class{carga=0;solturas=0;ultima=0;automatica=!1;guardar=!1;apontado=!1;avisos=0;por=`botao`;esperando=0;mergulha=0;solto=!1;gastou=!1;resta=0;batidas=0;girando=!1;calma=0;noGiro=0;desdeGiro=99;get brilho(){return this.desdeGiro>=.35?this.carga:this.gastou?Math.max(this.carga,this.noGiro):0}get pronta(){return this.automatica&&this.carga>=1}get impulso(){if(this.carga>=1)return G.cargaImpulso;if(this.carga<G.cargaMinima)return G.cargaFraca*this.carga/G.cargaMinima;let e=(this.carga-G.cargaMinima)/(1-G.cargaMinima);return G.cargaFraca+(G.cargaQuase-G.cargaFraca)*e}receber(e){this.carga=Math.min(1,this.carga+e),this.calma=0}passo(e,t,n=0){e.batidas!==this.batidas&&(this.batidas=e.batidas,this.carga=this.resta=this.noGiro=0);let r=e.giro>0&&!this.girando;if(this.girando=e.giro>0,this.desdeGiro=this.girando?0:this.desdeGiro+t,r&&(this.noGiro=0,this.gastou=!1),!e.voltando&&(e.raspando>.05&&e.sacudida===0?(this.carga=Math.min(1,this.carga+e.raspando*t/G.cargaSegundos),this.calma=0):this.calma+=t,this.calma>0&&e.rasanteNaAgua>.05&&e.tocouAgua>G.aguaEspera&&e.sacudida===0&&(this.carga=Math.min(1,this.carga+e.rasanteNaAgua*t/G.cargaAgua)),r?(e.quemGirou===`voce`?this.carga>.02:e.quemGirou===`fera`&&this.carga>=1&&this.livre(e,1,3.5))&&this.soltar(e,e.quemGirou===`voce`?`botao`:`circulo`):this.escolher(e,n,t),this.resta>0)){let n=Math.min(this.resta,G.cargaImpulso/G.cargaEntrega*t);this.resta-=n,e.impulso(n)}}escolher(e,t,n){if(!this.pronta)this.esperando=this.mergulha=0,this.solto=!1;else if(this.esperando===0&&this.avisos++,this.esperando+=n,t>-G.feraMergulho*.6?(this.solto=!0,this.mergulha=0):this.solto&&t<=-G.feraMergulho&&(this.mergulha+=n),!(e.giro>0)){if(this.mergulha>=G.feraSegura&&!this.apontado&&e.posicao.y-e.solo>G.feraAltura&&this.livre(e,1.6,4))return this.girar(e,`mergulho`);this.esperando<(this.guardar?G.feraEsperaCirculo:G.feraEspera)||e.velocidade<=e.ajustes.velocidade*G.velocidadeMaxima-G.cargaImpulso*.7&&this.calma>1&&Math.abs(e.intensidadeCurva)<.35&&this.livre(e,1.8,5)&&this.girar(e,`fera`)}}girar(e,t){e.pedirGiro(0,!0,`fera`),this.girando=!0,this.soltar(e,t)}soltar(e,t){this.por=t,this.gastou=!0,e.giroInteiro(),this.resta=this.impulso,this.ultima=this.noGiro=this.carga,this.desdeGiro=0,this.carga=0,this.solturas++}livre(e,t,n){if(!e.colisao)return!0;let r=t/4,i=(e.velocidade+this.impulso)*r,a=Math.cos(e.inclinacao),o=e.direcao,s={...e.posicao};for(let t=0;t<4;t++){o-=e.intensidadeCurva*e.ajustes.forcaCurva*r;let t={x:s.x-Math.sin(o)*a*i,y:Math.max(G.alturaMinima,s.y+Math.sin(e.inclinacao)*i),z:s.z-Math.cos(o)*a*i};if(e.colisao.caminhoLivre(s,t,n)<1)return!1;s=t}return!0}},uv=class{ligado=!0;forca=0;nariz=0;sustenta=0;sobe=0;freada=0;insiste=0;tempo=0;antes=0;soloAntes=0;surfe=0;rampa=0;passo(e,{subir:t},n){this.tempo+=n;let r=e.posicao,i=(r.y-this.antes)/n,a=Math.abs(i)>90,o=this.chaoAdiante(e),s=a||Math.abs(o-this.soloAntes)>60*n?0:(o-this.soloAntes)/n;this.soloAntes=o;let c=r.y-o,l=a?0:s-(i+this.sobe),u=G.colchaoAltura+.14*Math.sin(this.tempo*1.5)+.06*Math.sin(this.tempo*2.7),d=G.colchaoComeca+G.colchaoAntecipa*Math.max(0,l);this.insiste=J(this.insiste,c<40?q(.5,.85,-t):0,G.colchaoInsiste,n),this.surfe=t>.25||e.sacudida>0?0:e.solo>0&&this.forca>.6&&c<8?1.4:Math.max(0,this.surfe-n);let f=this.ligado&&!a&&(c<d||this.surfe>0)&&e.sacudida===0&&!e.voltando&&e.tocouAgua>.3;this.forca=J(this.forca,f?1-q(.5,.9,this.insiste):0,f?.06:.12,n);let p=(u-c)*1.4+s-i,m=-G.areiaDesce*Math.min(1,this.surfe*2),h=a||this.forca<.005?0:Math.max(m,p,this.rampa>0?this.rampa-i:m)*this.forca,g=Math.max(.6,c-G.alturaMinima-.5);this.freada=J(this.freada,K(l*l/(2*g),o>0?70:14,150),.04,n);let _=this.sobe;this.sobe=h>this.sobe?Math.min(J(this.sobe,h,.05,n),this.sobe+this.freada*n):Math.max(J(this.sobe,h,.07,n),this.surfe>0?this.sobe-80*n:-99),a&&(this.sobe=0),r.y+=this.sobe*n,this.antes=r.y;let v=this.sobe<.05&&this.sobe>-.05?0:Math.atan2(i+this.sobe,e.velocidade)-Math.atan2(i,e.velocidade);this.nariz=J(this.nariz,v,.09,n),this.sustenta=J(this.sustenta,K((this.sobe-_)/n/55,0,1),this.sobe>_?.07:.22,n)}chaoAdiante(e){if(this.rampa=0,!e.chao||e.posicao.y>90)return 0;let{x:t,z:n}=e.posicao,[r,i]=[-Math.sin(e.direcao)*e.velocidade,-Math.cos(e.direcao)*e.velocidade],a=0;for(let o=0;o<10;o++){let s=o*.1-.1,c=e.chao(t+r*s,n+i*s);o<6&&(a+=c/6),s>.05&&c>0&&(this.rampa=Math.max(this.rampa,(c+G.colchaoAltura-e.posicao.y)/s))}return Math.max(a,e.solo-.4)}},dv=1/30,fv=class{desvioAssistido=!1;batendo=!1;tempoCurva=0;freio=0;olhar=0;alvoDesvio={virar:0,subir:0};desvio={virar:0,subir:0};esperaGiro=0;girouNaCurva=!1;desdeGiroCurva=99;aplicar(e,t,n,r){let i=n.velocidade/n.ajustes.velocidade,a=e.subir>.25||i<.85&&e.subir>-.2;this.batendo=this.batendo?a&&n.folego>.05:a&&n.folego>.45,this.tempoCurva=Math.abs(e.virar)>.8?this.tempoCurva+r:0,Math.abs(e.virar)<.5&&(this.girouNaCurva=!1),this.desdeGiroCurva+=r,t.giro&&!this.girouNaCurva&&this.tempoCurva>G.giroAjudaEspera&&this.desdeGiroCurva>G.giroAjudaIntervalo&&n.giro===0&&(this.girouNaCurva=!0,n.curvaQueCabe(e.virar)>=G.giroCurva&&(this.desdeGiroCurva=0,n.pedirGiro(e.virar,!1,`feraGuarda`)));let o=q(.35,1,this.tempoCurva)*q(1.05,1.5,i);return this.freio=J(this.freio,o,.2,r),this.olhar-=r,this.esperaGiro-=r,this.olhar<=0&&n.colisao&&!n.voltando&&(this.olhar=dv,t.giro&&this.girarNaFresta(n,n.colisao),this.desvioAssistido&&this.procurarDesvio(e,n,n.colisao)),this.desvioAssistido||(this.alvoDesvio.virar=this.alvoDesvio.subir=0),this.desvio.virar=J(this.desvio.virar,this.alvoDesvio.virar,.1,r),this.desvio.subir=J(this.desvio.subir,this.alvoDesvio.subir,.1,r),{virar:K(e.virar+this.desvio.virar,-1,1),subir:K(e.subir+this.desvio.subir,-1,1),bater:e.bater||t.asas&&this.batendo,frear:Math.max(e.frear,t.freio?this.freio:0)}}girarNaFresta(e,t){if(this.esperaGiro>0||e.giro>0)return;let n=e.posicao,r=pv(e.direcao,e.inclinacao),i=e.velocidade*.35,a={x:n.x+r.x*i,y:n.y+r.y*i,z:n.z+r.z*i},o=Math.cos(e.direcao)*G.frestaLado,s=-Math.sin(e.direcao)*G.frestaLado;t.caminhoLivre(a,{x:a.x+o,y:a.y,z:a.z+s},.1)>=1||t.caminhoLivre(a,{x:a.x-o,y:a.y,z:a.z-s},.1)>=1||t.caminhoLivre(n,a,G.corpo)<1||(this.esperaGiro=2.5,e.pedirGiro(0,!0,`feraGuarda`))}procurarDesvio(e,t,n){let r=t.posicao,i=12+t.velocidade*G.desvioSegundos,a=(e,a)=>{let o=pv(t.direcao-e,K(t.inclinacao+a,-1.2,1.2)),s={x:r.x+o.x*i,y:Math.max(G.alturaMinima,r.y+o.y*i),z:r.z+o.z*i};return n.caminhoLivre(r,s,G.corpo+1.6)},o=a(0,0);if(o>=1){this.alvoDesvio.virar=this.alvoDesvio.subir=0;return}let s=-1,c=[0,0];for(let[n,r]of[[-.35,0],[.35,0],[-.75,0],[.75,0],[-1.2,0],[1.2,0],[0,.55]]){let i=a(n,r)-Math.abs(n)*.12-(r?.12:0)+n*(e.virar+t.intensidadeCurva)*.12;i>s&&(s=i,c=[n,r])}let l=K((1-o)*1.8+.35,0,1)*G.desvioForca;this.alvoDesvio.virar=Math.sign(c[0])*l,this.alvoDesvio.subir=Math.sign(c[1])*l}};function pv(e,t){let n=Math.cos(t);return{x:-Math.sin(e)*n,y:Math.sin(t),z:-Math.cos(e)*n}}var mv=class{posicao={x:0,y:0,z:0};direcao=0;inclinacao=0;rolagem=0;campoVisao;atrasDirecao=0;atrasInclinacao=0;livreDirecao=0;livreInclinacao=0;semMexer=99;afastamento=0;livre=1;ergue=0;recentrando=!1;tempo=0;velocidadeLenta;constructor(e){this.campoVisao=e.ajustes.campoVisao,this.velocidadeLenta=e.velocidade,this.atrasDirecao=e.direcao}get foraDoLugar(){return!this.recentrando&&Math.abs(this.livreDirecao)+Math.abs(this.livreInclinacao)>.3}recentrar(){this.recentrando=!0}passo(e,t,n,r,i,a,o=null){if(!i&&(n||r)&&(this.livreDirecao=ov(0,this.livreDirecao-n),this.livreInclinacao=K(this.livreInclinacao-r,-1.2,1.2),this.semMexer=0,this.recentrando=!1),this.semMexer+=a,i||this.recentrando||this.semMexer>G.voltaCamera){let e=this.recentrando?.17:i?G.voltaCameraAjuda:.6;this.livreDirecao=J(this.livreDirecao,0,e,a),this.livreInclinacao=J(this.livreInclinacao,0,e,a)}this.recentrando&&Math.abs(this.livreDirecao)+Math.abs(this.livreInclinacao)<.02&&(this.recentrando=!1);let s=i?-e.intensidadeCurva*.3:0;this.atrasDirecao+=ov(this.atrasDirecao,e.direcao+s)*(1-Math.exp(-a/Math.max(t.atrasoCamera,.01))),this.atrasInclinacao=J(this.atrasInclinacao,e.inclinacao*.7-.08,t.atrasoCamera,a),this.direcao=this.atrasDirecao+this.livreDirecao,this.inclinacao=K(this.atrasInclinacao+this.livreInclinacao,-1.35,1.35),this.rolagem=J(this.rolagem,e.deitar*t.inclinacaoCamera,.25,a),this.velocidadeLenta=J(this.velocidadeLenta,e.velocidade,.6,a);let c=K((e.velocidade-this.velocidadeLenta)*.22,-2,4);this.afastamento=J(this.afastamento,t.afastamentoExtra*e.rapidez,.8,a);let l=t.distanciaCamera+this.afastamento+c,u=Math.cos(this.inclinacao);if(this.posicao.x=e.posicao.x+Math.sin(this.direcao)*u*l,this.posicao.z=e.posicao.z+Math.cos(this.direcao)*u*l,this.posicao.y=Math.max(.7,e.posicao.y-Math.sin(this.inclinacao)*l+2.2),e.chao){let t=0,{x:n,y:r,z:i}=e.posicao;for(let a of[.35,.7,1]){let o=e.chao(n+(this.posicao.x-n)*a,i+(this.posicao.z-i)*a);o>0&&(t=Math.max(t,(o+1.3-r*(1-a))/a-this.posicao.y))}this.ergue=J(this.ergue,Math.min(t,14),t>this.ergue?.12:.5,a),this.ergue<.001&&(this.ergue=0),this.posicao.y=Math.max(this.posicao.y+this.ergue,e.chao(this.posicao.x,this.posicao.z)+.7)}if(o){let t=o.caminhoLivre(e.posicao,this.posicao,G.folgaCamera);this.livre=t<this.livre?t:J(this.livre,t,.5,a),this.posicao.x=e.posicao.x+(this.posicao.x-e.posicao.x)*this.livre,this.posicao.y=e.posicao.y+(this.posicao.y-e.posicao.y)*this.livre,this.posicao.z=e.posicao.z+(this.posicao.z-e.posicao.z)*this.livre}this.tempo+=a;let d=e.sacudida*e.sacudida*t.tremor*.06;this.inclinacao+=Math.sin(this.tempo*47)*d,this.direcao+=Math.sin(this.tempo*39)*d,this.campoVisao=J(this.campoVisao,t.campoVisao+t.aberturaExtra*e.rapidez,.35,a)}},hv=60,gv=60,_v=class extends rv{quadros=new Map;quadro(e,t){let[n,r]=[Math.floor(e/hv),Math.floor(t/hv)],i=n*4096+r,a=this.quadros.get(i);return a||(a=this.blocos.filter(e=>{let t=Math.max(n*hv-e.centro.x,0,e.centro.x-(n+1)*hv),i=Math.max(r*hv-e.centro.z,0,e.centro.z-(r+1)*hv);return t*t+i*i<=(e.raio+gv)**2}),this.quadros.set(i,a)),a}maisPerto(e,t,n,r){return super.maisPerto(e,t,n,r??(t<=gv?this.quadro(e.x,e.z):this.blocos))}caminhoLivre(e,t,n){let[r,i,a]=[t.x-e.x,t.y-e.y,t.z-e.z],o=Math.hypot(r,i,a);if(o<1e-6)return 1;let s=iv(),c=0;for(let t=0;t<90&&c<o;t++){let t=c/o,l={x:e.x+r*t,y:e.y+i*t,z:e.z+a*t},u=Math.min(gv,this.maisPerto(l,gv,s).distancia)-n;if(u<.02)return t;c+=Math.max(u,.05)}return Math.min(1,c/o)}},vv=(e,t)=>e*(1+.9*Math.max(0,1-t/40)),yv=class{ligadas=!1;forca=0;vira=0;quer=0;guia=0;abraco=0;lista;metros;limites;constructor(e){this.lista=e,this.metros=e.map(({pontos:e})=>{let t=[0];for(let n=1;n<e.length;n++)t.push(t[n-1]+Math.hypot(e[n].x-e[n-1].x,e[n].y-e[n-1].y,e[n].z-e[n-1].z));return t}),this.limites=e.map(({pontos:e,raio:t})=>{let n=t=>e.map(e=>e[t]),r=(e,t)=>({x:e(...n(`x`))+t,y:e(...n(`y`))+t,z:e(...n(`z`))+t}),i=vv(t,0);return{min:r(Math.min,-i),max:r(Math.max,i)}})}passo(e,t){let n=0;this.quer=0;let r=e.direcao;this.ligadas&&!e.voltando&&this.lista.forEach((r,i)=>{let{min:a,max:o}=this.limites[i],s=e.posicao;s.x<a.x||s.x>o.x||s.y<a.y||s.y>o.y||s.z<a.z||s.z>o.z||(n=Math.max(n,this.levar(r,this.metros[i],e,t)))}),this.guia=e.voltando?0:J(this.guia,this.quer,.1,t),Math.abs(this.guia)>1e-4&&(e.direcao+=this.guia*t),n===0&&(this.abraco=Math.max(0,this.abraco-t/.4)),this.forca+=(n-this.forca)*(1-Math.exp(-t/.15)),e.giroDoVento=this.forca>.1?-1:0,t>0&&(this.vira=J(this.vira,(e.direcao-r)/t,.2,t))}lugar(e,t,n){let r=0;for(;r<t.length-2&&t[r+1]<n;)r++;let[i,a]=[e[r],e[r+1]],o=K((n-t[r])/(t[r+1]-t[r]),0,1);return{x:i.x+(a.x-i.x)*o,y:i.y+(a.y-i.y)*o,z:i.z+(a.z-i.z)*o}}levar({pontos:e,raio:t},n,r,i){let a=r.posicao,o=1/0,s=0,c=0,[l,u,d,f,p,m]=[0,0,0,0,0,0];for(let t=0;t<e.length-1;t++){let n=e[t],r=e[t+1],[i,h,g]=[r.x-n.x,r.y-n.y,r.z-n.z],_=i*i+h*h+g*g,v=Math.sqrt(_),y=s;s+=v;let b=((a.x-n.x)*i+(a.y-n.y)*h+(a.z-n.z)*g)/_;if(t===0&&b<0||t===e.length-2&&b>1)continue;let x=K(b,0,1),[S,C,w]=[n.x+i*x,n.y+h*x,n.z+g*x],T=Math.hypot(a.x-S,a.y-C,a.z-w);T>=o||(o=T,c=y+x*v,[l,u,d,f,p,m]=[S,C,w,i/v,h/v,g/v])}let h=vv(t,c);if(o>h)return 0;let g=Math.hypot(f,m)||1,_=(-Math.sin(r.direcao)*f-Math.cos(r.direcao)*m)/g,v=(1-q(h*.7,h,o))*q(.1,.6,_);if(v<=0)return 0;this.abraco=Math.min(1,this.abraco+i*(c<40?2.5:1)/G.correnteAbraca);let y=q(0,1,this.abraco),b=r.ajustes.velocidade*G.correnteVelocidade;r.velocidade<b&&(r.velocidade=Math.min(b,r.velocidade+G.correnteImpulso*v*y*i)),r.folego=Math.min(1,r.folego+v*i*.25);let x=1-K(Math.max(Math.abs(r.intensidadeCurva),Math.abs(r.inclinacao)/.7),0,1),S=v*y*(.04+.96*x),C=Math.min(n[n.length-1]-8,c+r.velocidade*G.correnteAntecipa),[w,T]=[this.lugar(e,n,C-8),this.lugar(e,n,C+8)],E=Math.atan2(w.x-T.x,w.z-T.z);this.quer+=K(ov(r.direcao,E),-.5,.5)*G.correnteGuia*S;let D=G.correntePuxa*S;return a.x+=(l-a.x)*D*i,a.z+=(d-a.z)*D*i,a.y+=((u-a.y)*D+p*r.velocidade*S)*i,v*y}},bv={asas:!1,freio:!1,camera:!1,giro:!1},xv={asas:!0,freio:!0,camera:!0,giro:!0},Sv=class{total=0;sequencia=0;rendendo=0;planando=!1;ousadia=0;calma=0;batidas=0;giros=0;toques=0;get multiplicador(){return Math.min(G.multiplicadorMaximo,1+Math.floor(this.ousadia/G.segundosPorMultiplicador))}get restaGuardar(){return Math.max(0,1-this.calma/G.calmaParaGuardar)}get progresso(){return this.multiplicador>=G.multiplicadorMaximo?1:this.ousadia/G.segundosPorMultiplicador%1}somar(e){this.sequencia+=e,this.calma=0}passo(e,t){this.rendendo=0,this.planando=!1,(e.batidas!==this.batidas||e.toquesAgua!==this.toques)&&(this.batidas=e.batidas,this.toques=e.toquesAgua,this.sequencia=this.ousadia=this.calma=0),e.girosRentes!==this.giros&&(this.giros=e.girosRentes,this.sequencia+=G.pontosGiroRente*this.multiplicador,this.calma=0);let n=!e.voltando&&e.sacudida===0;if(n&&e.raspando>.05)this.calma=0,this.ousadia+=t,this.rendendo=e.raspando*(.5+.5*this.multiplicador/G.multiplicadorMaximo),this.sequencia+=e.raspando*G.pontosPorSegundo*this.multiplicador*t;else if(n&&e.rasanteNaAgua>.05&&e.tocouAgua>G.aguaEspera){this.calma=0,this.planando=!0;let n=(G.aguaMultiplicador-1)*G.segundosPorMultiplicador;this.ousadia<n&&(this.ousadia=Math.min(n,this.ousadia+G.aguaRitmo*t)),this.sequencia+=e.rasanteNaAgua*G.pontosAgua*this.multiplicador*t}else this.sequencia>0&&(this.calma+=t,this.calma>G.calmaParaGuardar&&(this.total+=this.sequencia,this.sequencia=this.ousadia=this.calma=0))}},Cv=.1,wv=class{posicao={x:0,y:60,z:0};direcao=0;velocidade;folego=1;cansado=!1;batendo=!1;faseAsa=0;freio=0;giro=0;giroDoVento=0;ladoGiro=1;quemGirou=`voce`;empurraoGiro=1;tocouAgua=0;rasante=0;rasanteNaPedra=!1;toquesAgua=0;rasanteNaAgua=0;solo=0;chao=null;raspando=0;pertoAsas=[0,0];toqueAsa={x:0,y:0,z:0};ladoToque=1;vento=0;batidas=0;sacudida=0;girosRentes=0;batidaFirme=!1;semBorda=!1;ajustes;colisao;contato=iv();contatoAsa=iv();pontoAsa={x:0,y:0,z:0};descanso=0;desvio=0;empurrao={x:0,y:0,z:0};giroRente=!1;espacoGiro=G.giroDistancia;curvaDoGiro=0;desdeCurvaGiro=99;semGirar=99;faltaGiro=0;rastro=[];tempoRastro=0;retorno=null;curva=new sv;subida=new sv;elevacao=0;desdeImpulso=99;constructor(e,t=null){this.colisao=t,this.ajustes=e,this.velocidade=e.velocidade,this.tocouAgua=99}get intensidadeCurva(){return this.curva.valor}get inclinacao(){return this.subida.valor}get deitar(){return-this.curva.valor*G.inclinacaoCorpo}get rapidez(){let e=this.ajustes.velocidade;return K((this.velocidade-e)/(e*(G.velocidadeMaxima-1)),0,1)}get voltando(){return this.retorno!==null}impulso(e){let t=this.ajustes.velocidade*G.velocidadeMaxima;this.velocidade=Math.min(t,this.velocidade+e)}pedirGiro(e,t=!1,n=`voce`){if(!(this.giro>0||this.retorno)){if(this.quemGirou=n,this.giroRente=!1,Math.abs(e)>.15?this.ladoGiro=Math.sign(e):this.giroDoVento&&(this.ladoGiro=this.giroDoVento),this.giro=1e-6,this.espacoGiro=t?0:G.giroDistancia,this.colisao&&!t){let e=this.posicao,t=(G.giroDistancia+1)*this.ladoGiro,n=Math.cos(this.inclinacao);for(let r of[0,.4,.8]){let i=this.velocidade*r,a={x:e.x-Math.sin(this.direcao)*n*i,y:Math.max(G.alturaMinima,e.y+Math.sin(this.inclinacao)*i),z:e.z-Math.cos(this.direcao)*n*i},o={x:a.x+Math.cos(this.direcao)*t,y:a.y,z:a.z-Math.sin(this.direcao)*t},s=this.colisao.caminhoLivre(a,o,G.corpo+.5);this.espacoGiro=Math.min(this.espacoGiro,Math.max(0,s*(G.giroDistancia+1)-1))}}this.curvaDoGiro=0,!t&&Math.abs(e)>=G.giroCurvaMinimo&&this.desdeCurvaGiro>=G.giroCurvaEspera&&(this.curvaDoGiro=this.curvaQueCabe(e),this.curvaDoGiro>0&&(this.desdeCurvaGiro=0,this.espacoGiro*=G.giroCurvaLateral)),this.empurraoGiro=this.faltaGiro=0,this.desdeImpulso>=G.giroEsperaImpulso&&(this.empurraoGiro=q(.15,1,this.semGirar/G.giroEsperaImpulso),this.velocidade+=G.giroImpulso*this.empurraoGiro,this.faltaGiro=G.giroImpulso*(1-this.empurraoGiro),this.desdeImpulso=0),this.semGirar=0}}giroInteiro(){this.velocidade+=this.faltaGiro,this.faltaGiro=0,this.empurraoGiro=1}curvaQueCabe(e){if(!this.colisao)return G.giroCurva;let t=Math.sign(e),n=.2,r=this.velocidade*n;for(let i of[1,.5]){let a=this.direcao,o={...this.posicao},s=!0;for(let c=0;c<1.8&&s;c+=n){let l=c<G.giroDuracao?G.giroCurva*i*n/G.giroDuracao:0;a-=t*(Math.abs(e)*this.ajustes.forcaCurva*n+l);let u=c<G.giroDuracao?t*G.giroDistancia*G.giroCurvaLateral*n/G.giroDuracao:0,d={x:o.x-Math.sin(a)*r+Math.cos(a)*u,y:Math.max(G.alturaMinima,o.y+Math.sin(this.inclinacao)*r),z:o.z-Math.cos(a)*r-Math.sin(a)*u};s=this.colisao.caminhoLivre(o,d,G.corpo+2)>=1,o=d}if(s)return G.giroCurva*i}return 0}passo(e,t){let n=this.ajustes,r=n.velocidade,i=r*G.velocidadeMinima,a=r*G.velocidadeMaxima,o=.08+n.peso*.75,s=this.posicao;if(this.desdeImpulso+=t,this.desdeCurvaGiro+=t,this.semGirar=this.giro>0?0:this.semGirar+t,this.tocouAgua+=t,this.descanso-=t,this.sacudida=Math.max(0,this.sacudida-t/.8),this.retorno)return this.passoRetorno(t);if(this.folego<=0&&(this.cansado=!0),this.folego>=G.folegoParaVoltar&&(this.cansado=!1),this.batendo=e.bater&&!this.cansado,this.batendo)this.folego-=t/n.duracaoFolego,this.faseAsa+=t*G.batidasPorSegundo*Math.PI*2;else{let e=q(-.15,-.5,this.inclinacao);this.folego+=(1+e)*t/n.voltaFolego}this.folego=K(this.folego,0,1);let c=q(i,r,this.velocidade),l=1-q(G.teto*.8,G.teto,s.y),u=av(G.subidaCansado,G.subidaMaxima,c)*l,d=e.subir>0?e.subir*u:e.subir*G.mergulhoMaximo;d=Math.max(d,-Math.max(0,s.y-this.solo-G.alturaMinima)/(this.velocidade*.75)),this.subida.passo(d,o*1.25,t);let f=Math.sin(this.inclinacao),p=Math.cos(this.inclinacao);this.freio=J(this.freio,e.frear,.15,t),this.curva.passo(e.virar,o,t);let m=K((r/this.velocidade)**.6,.6,1.3),h=n.forcaCurva*m*(1+this.freio*G.curvaNoFreio*Math.min(1,n.forcaFreio*2));this.direcao-=this.curva.valor*h*t;let g=f>0?-f*n.forcaSubida:-f*n.forcaMergulho,_=this.velocidade-r;if(g-=_*(_>0?n.embalo:G.recuperacao),g-=Math.abs(this.curva.valor)*1.5,this.batendo){let e=1+.7*Math.sin(this.faseAsa);g+=n.forcaAsas*e*(1-q(r*1.3,r*1.9,this.velocidade))}g+=n.forcaRasante*this.rasante*(1-this.sacudida)*(1-q(r*1.4,r*2,this.velocidade));let v=r*.6;this.velocidade>v&&(g-=this.freio*n.forcaFreio*(6+(this.velocidade-v)*1.4)),g>0&&(g*=1-Math.min(1,this.velocidade/a)**4),this.velocidade=K(this.velocidade+g*t,i,a);let y=this.batendo?n.alturaAsas*l:-n.perdaAltura;this.elevacao=J(this.elevacao,y,.35,t);let b=0;if(this.giro>0){let n=this.giro;b=this.ladoGiro*this.espacoGiro*6*n*(1-n)/G.giroDuracao;let r=q(0,G.giroCurvaMinimo,e.virar*this.ladoGiro);this.direcao-=this.ladoGiro*this.curvaDoGiro*r*6*n*(1-n)*t/G.giroDuracao,this.giro+=t/G.giroDuracao,this.rasanteNaPedra&&(this.giroRente=!0),this.giro>=1&&(this.giro=0,this.giroRente&&this.girosRentes++)}let x=this.desvio*(1-Math.exp(-t/.12));this.direcao+=x,this.desvio-=x;let S=Math.hypot(s.x,s.z);if(this.vento=this.semBorda?0:q(G.ventoComeca,G.ventoTotal,S),this.vento>0){let e=ov(this.direcao,Math.atan2(s.x,s.z)),n=Math.min(1,this.vento*3)*G.ventoCurva;this.direcao+=K(e*2,-1,1)*n*t}let C=Math.sin(this.direcao),w=Math.cos(this.direcao),T=this.empurrao,E=-C*p*this.velocidade+w*b+T.x,D=-w*p*this.velocidade-C*b+T.z;if(this.vento>0){let e=(E*s.x+D*s.z)/S;e>0&&(E-=s.x/S*e*this.vento,D-=s.z/S*e*this.vento)}let O=f*this.velocidade+this.elevacao+T.y;s.x+=E*t,s.z+=D*t,s.y+=O*t;let ee=Math.exp(-t/.25);T.x*=ee,T.y*=ee,T.z*=ee,this.chao&&(this.solo=this.chao(s.x,s.z)),s.y<this.solo+G.alturaMinima&&(s.y=this.solo+G.alturaMinima,this.elevacao=Math.max(this.elevacao,K(-O*.6,1.2,G.subidaDaAgua)),this.subida.valor<0&&(this.subida.valor=0,this.subida.ritmo=Math.max(0,this.subida.ritmo)),this.tocouAgua>.5&&this.toquesAgua++,this.tocouAgua=0),this.passoPedras(t)}passoPedras(e){let t=this.posicao,n=G.retornoFolga+2,r=this.contato;this.colisao&&this.colisao.maisPerto(t,n,r);let i=1-q(G.corpo+1.5,G.rasantePedra,r.distancia),a=1-q(G.alturaMinima+1.5,G.rasanteAgua,t.y-this.solo);this.rasanteNaPedra=i>.05,this.rasante=J(this.rasante,Math.max(i,a),.12,e),this.rasanteNaAgua=J(this.rasanteNaAgua,a,.12,e),this.passoAsas(r.distancia,e),r.distancia<G.corpo&&this.bater(),this.tempoRastro+=e,this.tempoRastro>=Cv&&!this.retorno&&(this.tempoRastro=0,this.rastro.push({p:{...t},direcao:this.direcao,inclinacao:this.inclinacao,folga:r.distancia}),this.rastro.length>120&&this.rastro.shift())}passoAsas(e,t){let n=G.envergadura/2,r=[G.pertoAsa,G.pertoAsa];if(this.colisao&&e<n+G.pertoAsa){let e=this.posicao,t=this.deitar-q(0,1,this.giro)*Math.PI*2*this.ladoGiro,[i,a]=[Math.cos(t),Math.sin(t)],[o,s]=[Math.cos(this.direcao),Math.sin(this.direcao)],[c,l]=[Math.cos(this.inclinacao),Math.sin(this.inclinacao)],u=i*o+a*s*l,d=a*c,f=-i*s+a*o*l,p=this.contatoAsa,m=this.pontoAsa,h=1e9;for(let t=0;t<8;t++){let i=t<4?-1:1,a=i*n*(.4+t%4*.2);m.x=e.x+u*a,m.y=e.y+d*a,m.z=e.z+f*a,this.colisao.maisPerto(m,G.pertoAsa,p);let o=t<4?0:1;r[o]=Math.min(r[o],p.distancia),Math.abs(p.distancia)<h&&(h=Math.abs(p.distancia),this.ladoToque=i,this.toqueAsa.x=m.x-p.normal.x*p.distancia,this.toqueAsa.y=m.y-p.normal.y*p.distancia,this.toqueAsa.z=m.z-p.normal.z*p.distancia)}}for(let e of[0,1])this.pertoAsas[e]=J(this.pertoAsas[e],1-q(.5,G.pertoAsa,r[e]),.08,t);this.raspando=J(this.raspando,1-q(.6,G.raspar,Math.min(r[0],r[1])),.08,t)}bater(){let e=this.posicao,t=this.contato,n=t.normal,r=Math.cos(this.inclinacao),i=-Math.sin(this.direcao)*r,a=Math.sin(this.inclinacao),o=-Math.cos(this.direcao)*r,s=-(i*n.x+a*n.y+o*n.z);for(let n=0;n<4&&t.distancia<G.corpo;n++){let n=G.corpo-t.distancia+.01;e.x+=t.normal.x*n,e.y=Math.max(G.alturaMinima,e.y+t.normal.y*n),e.z+=t.normal.z*n,this.colisao.maisPerto(e,20,t)}if(this.descanso>0)return;let c=K(s,.2,1);if(this.descanso=G.descansoBatida,this.batidas++,this.sacudida=1,this.giro=0,this.velocidade=Math.max(this.ajustes.velocidade*G.velocidadeMinima,this.velocidade*(1-G.perdaBatida*c)),this.batidaFirme&&this.comecarRetorno())return;let l=Math.hypot(n.x,n.z);if(this.empurrao={x:n.x*16*c,y:n.y*8*c,z:n.z*16*c},this.elevacao=n.y>.5?5:-G.quedaBatida*c,l>.5){let e=n.x/l,t=n.z/l,r=i*e+o*t,a=i-r*e,s=o-r*t,c=Math.hypot(a,s);if(c<.15){let e=this.curva.valor>=0?1:-1;a=-o*e,s=i*e}else a/=c,s/=c;let u=a+e*.45,d=s+t*.45;this.desvio=ov(this.direcao,Math.atan2(-u,-d))}else(n.y>.5&&this.subida.valor<0||n.y<-.5&&this.subida.valor>0)&&(this.subida.valor=this.subida.ritmo=0)}comecarRetorno(){let e=this.rastro,t=e.length-1-Math.round(G.retornoAntes/Cv);if(t<0)return!1;let n=t;for(;n>0&&e[n].folga<G.retornoFolga;)n--;e[n].folga<G.retornoFolga&&(n=t);let r={p:{...this.posicao},direcao:this.direcao,inclinacao:this.inclinacao,folga:0};return this.retorno={caminho:[r,...e.slice(n).reverse()],t:0},this.rastro=e.slice(0,n+1),!0}passoRetorno(e){let{caminho:t}=this.retorno,n=this.retorno.t+=e/G.retornoDuracao,r=q(0,1,n)*(t.length-1),i=Math.min(t.length-2,Math.floor(r)),a=r-i,o=t[i],s=t[i+1];this.posicao.x=av(o.p.x,s.p.x,a),this.posicao.y=av(o.p.y,s.p.y,a),this.posicao.z=av(o.p.z,s.p.z,a),this.direcao=o.direcao+ov(o.direcao,s.direcao)*a,this.subida.valor=av(o.inclinacao,s.inclinacao,a),this.subida.ritmo=0,this.curva.passo(0,.2,e),this.rasante=this.rasanteNaAgua=this.raspando=this.freio=0,this.pertoAsas=[0,0],this.batendo=!1,n<1||(this.retorno=null,this.velocidade=this.ajustes.velocidade,this.elevacao=this.desvio=0,this.empurrao={x:0,y:0,z:0})}},Tv=Math.PI*2,Ev=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},ey=(e,t,n)=>1+.065*Math.sin(2*e+n+t*.9)+.045*Math.sin(3*e+n*2.3-t*1.6)+.02*Math.sin(5*e+n*3.1+t*2.4);function ty(e){let{x:t,z:n,largura:r,fundo:i,altura:a,semente:o}=e,[s,c]=[Math.cos(e.giro),Math.sin(e.giro)],[l,u]=e.pende??[0,0],d=e=>-6+(a+6)*(1-(1-e)**1.55),f=Math.PI*2*Math.sqrt((r*r+i*i)/2),p=(e,t)=>Math.atan2(Math.sin(e-t),Math.cos(e-t)),m=e=>{let r=d(e),i=Math.max(0,r/a);return{x:t+l*i*i,y:Math.min(r,a*.93),z:n+u*i*i}},h=Math.min(11,Math.max(6.5,5.5+a/55));return{nome:e.nome,meio:m,fecha:!0,partes:[Math.max(9,Math.round(a/h*1.15)),Math.max(16,Math.round(f/h))],escala:a>200?1.35:a>100?.95:.7,ponto(f,m){let h=d(f),g=Math.max(0,h/a),_=m*Math.PI*2,v=(1-(e.afina??.36)*g**.85)*Math.sqrt(Math.max(0,1-g**(e.corte?9:5)))+.2*Math.exp(-g*8);for(let[t,n,r]of e.ombros)v*=1-r*Ev(1.25,.45,Math.abs(p(_,t)))*Ev(n-.05,n+.06,g);for(let[t,n,r]of e.fendas)v*=1-r*Math.exp(-((p(_,t+.18*Math.sin(g*5+o))/n)**2))*Ev(.02,.3,g);v*=1+1.5*(ey(_,g*2.2,o)-1)+.03*Math.sin(g*17+2*_+o);let y=a*.075*(.5+.5*Math.sin(2*_+o*1.9))*Ev(.55,.86,g)*Ev(1,.93,g),[b,x]=[Math.cos(_)*v*r,Math.sin(_)*v*i],S=e.corte?Ev(.5,.95,g):0,C=e.corte?e.corte[1]*(b*Math.cos(e.corte[0])+x*Math.sin(e.corte[0])):0,w=Math.min(6.4,a*.032)*(Math.sin(b*.12+o*3)+Math.sin(x*.14+o*5)+.5*Math.sin((b+x)*.2+o));return{x:t+l*g*g+b*s+x*c,y:h-y-S*(C-w),z:n+u*g*g-b*c+x*s}},topo:e=>Ev(.8,.87,e.y/a+.05*Math.sin((e.x-t)*.11+o)+.035*Math.sin((e.z-n)*.15))}}function ny(e,t,n,r,i,a,o,s=0,c=!1){let[l,u]=[Math.cos(s),Math.sin(s)],d=c?1.5:5,f=Math.min(9.5,Math.max(5.5,r/7)),p=e=>{let t=e*Math.PI/2;return[Math.cos(t)**(2/d),Math.sin(t)**(c?1.25:2/d)]};return{nome:e,areia:c,fecha:!0,escala:Math.min(1,.42+r/130),partes:[Math.max(7,Math.round((a+r)/f)),Math.max(14,Math.round(Math.PI*(r+i)/f))],meio:e=>({x:t,y:Math.min(-5+(a+5)*p(e)[1],a-4.6),z:n}),ponto(e,s){let[d,f]=p(e),m=s*Tv,h=d*(1+1.3*(ey(m,f,o)-1))*(c?1:1.06-.06*f),[g,_]=[Math.cos(m)*h*r,Math.sin(m)*h*i],v=c?0:.04*a*Math.sin(2*m+o)*d*f;return{x:t+g*l+_*u,y:-5+(a+5)*f-v,z:n-g*u+_*l}},topo:e=>c?0:Ev(a*.8,a*.93,e.y+.8*Math.sin(e.x*.2)+.6*Math.sin(e.z*.23+1))}}function ry(e,t,n,r,i,a,o,s=1){let c=e=>Math.abs(Math.atan2(Math.sin(e-o),Math.cos(e-o))),l=e=>r*(1+.09*Math.sin(2*e+.6)+.06*Math.sin(3*e+2)+.03*Math.sin(5*e)),u=e=>i*(1+.16*Math.sin(2*e+2.2)+.08*Math.sin(3*e)),d=e=>{let t=c(e);return a*(.42+.34*Ev(.9,2.4,t)+.2*Math.sin(3*e+.8)*Ev(.7,1.4,t))+4},f=(e,r)=>{let i=r*Tv,[a,o]=[l(i),u(i)],f=a*(1-e),p=(f-o)/(a-o),m=.5+.1*Math.sin(2*i+1),h=p<=0?0:Ev(p<m?0:1,m,p),g=Ev(.12*s,.46*s,c(i));return{x:t+Math.cos(i)*f,y:-4+d(i)*h*g,z:n+Math.sin(i)*f}},p=(e,i)=>{let[a,o]=[e-t,i-n],s=Math.hypot(a,o);if(s>r*1.2)return 0;let c=Math.atan2(o,a),u=l(c);return s>=u?0:Math.max(0,f(1-s/u,c/Tv).y)},[m,h]=[Math.round(r/6),Math.round(r*Tv/9)];return{nome:e,areia:!0,fecha:!0,escala:1.4,partes:[m,h],ponto:f,altura:p,meio:()=>({x:t,y:-400,z:n}),topo:()=>0,pes(){let[e,t]=[[],[]];for(let n=0;n<=160;n++){let r=(o+n/160*Tv)/Tv,[i,a]=[0,-9];for(let e=.02;e<1;e+=.02){let t=f(e,r).y;t>a&&([i,a]=[e,t])}if(!(a<.2))for(let[n,a]of[[e,0],[t,1]]){let[e,t]=[a,i];for(let n=0;n<16;n++){let n=(e+t)/2;f(n,r).y<0?e=n:t=n}n.push(f(e,r))}}return[[...e,...t.reverse()]]}}}function iy({nome:e,centro:t,meio:[n,r,i],giro:a,tombo:o,quina:s,semente:c,verde:l}){let[u,d,f,p,m,h]=[Math.cos(a),Math.sin(a),Math.cos(o[0]),Math.sin(o[0]),Math.cos(o[1]),Math.sin(o[1])],g=(e,n,r)=>([e,n]=[e*m-n*h,e*h+n*m],[n,r]=[n*f-r*p,n*p+r*f],{x:t[0]+e*u+r*d,y:t[1]+n,z:t[2]-e*d+r*u}),_=t[1]+r;return{nome:e,fecha:!0,fechaBase:!0,escala:Math.min(.8,.3+(n+r+i)/110),partes:[Math.max(8,Math.round((r+i)/3.6)),Math.max(12,Math.round((n+i)/3))],meio:e=>g(0,(e-.5)*r,0),ponto(e,t){let[a,o]=[(e-.5)*Math.PI,t*Tv],l=[Math.cos(a)*Math.cos(o),Math.sin(a),Math.cos(a)*Math.sin(o)],u=(Math.abs(l[0])**s+Math.abs(l[1])**s+Math.abs(l[2])**s)**(-1/s)*(1+.07*Math.sin(2.1*l[0]+3*l[1]+c)+.05*Math.sin(3.7*l[2]-2.2*l[1]+c*1.7)+.03*Math.sin(5*l[0]-4*l[2]+c*2.9));return g(l[0]*u*n,l[1]*u*r,l[2]*u*i)},topo:e=>l?Ev(_-r*.55,_-r*.1,e.y+.9*Math.sin(e.x*.3)+.7*Math.sin(e.z*.37+1)):0}}function ay(e,t,n,r,i,a){let[o,s]=[r/35,i/86],c=a*1.7,l=(e,r,i,l,u,d,f,p,m,h,g,_=!1)=>({centro:[t+(e*Math.cos(c)+i*Math.sin(c))*o,r*s,n+(-e*Math.sin(c)+i*Math.cos(c))*o],meio:[l*o,u*s,d*o],giro:f+c,tombo:[p,m],quina:h,semente:g+a,verde:_});return[l(0,7,0,35,23,29,.35,.05,-.07,2.9,.4),l(24,3,25,17,14,14,1.1,-.12,.16,2.6,5.2),l(6,37,-3,29,9.5,23,-.45,.07,.13,3.2,2.2),l(-7,57,2,18,14,19,.8,-.16,-.1,2.7,3.9),l(3,77,-1,25,9,18,.1,.08,-.12,3,1.3,!0)].map((t,n)=>iy({nome:e+` `+(n+1),...t}))}function oy(e,t,n,r,i,a=-7,o){let s=t.length-1,c=e=>{let n=Math.min(.99999,Math.max(0,e))*s,r=Math.floor(n),i=n-r,a=e=>t[Math.min(s,Math.max(0,e))];return[0,1].map(e=>{let[t,n,o,s]=[a(r-1)[e],a(r)[e],a(r+1)[e],a(r+2)[e]];return .5*(2*n+(o-t)*i+(2*t-5*n+4*o-s)*i*i+(3*n-t-3*o+s)*i**3)})},l=0;for(let e=0;e<s;e++)l+=Math.hypot(t[e+1][0]-t[e][0],t[e+1][1]-t[e][1]);let u=-a,d=n/l*1.1,f=e=>e-.6*Math.sin(Tv*e)/Tv,p=e=>{let t=Math.max(0,1-Math.min(e,1-e)/d);return Math.sqrt(Math.max(0,1-t*t))},m=e=>Ev(-.3,.3,Math.sin(e*.052+i*3))+.55*Ev(-.25,.25,Math.sin(e*.021+i*1.3))-.75,h=e=>{let t=e*l,n=o?o[2]*(1-Ev(o[1]*.75,o[1]*1.6,Math.abs(t-o[0]*l))):0;return r*(1+.13*m(t)+.05*Math.sin(t*.035+i)+.02*Math.sin(t*.19+i*2))-n};return{nome:e,falesia:!0,fecha:!1,partes:[Math.max(14,Math.round(l/4)),34],escala:Math.max(.35,Math.min(1.6,l/190)),meio(e){let t=Math.min(1-d,Math.max(d,f(e))),[n,r]=c(t);return{x:n,y:(h(t)-u)/2,z:r}},ponto(e,t){let o=f(e),[s,d]=c(o),[m,g]=[c(Math.max(0,o-.01)),c(Math.min(1,o+.01))],_=Math.hypot(g[0]-m[0],g[1]-m[1]),[v,y]=[(g[0]-m[0])/_,(g[1]-m[1])/_],b=t*Tv,[x,S]=[Math.cos(b),Math.sin(b)],C=p(o),w=h(o)*(.8+.2*C),T=(w+u)/2,E=(Math.abs(x)**3.4+Math.abs(S)**3.4)**(-1/3.4),D=(w-u)/2+S*E*T,O=o*l,ee=x>0?0:2.4,k=Math.abs(Math.sin(O*.078+ee+i+.5*Math.sin(O*.031+i*2)+D*.0025))**.75,te=(4.6+1.8*Math.sin(O*.043+ee+i))*(k*1.5-1)+1.1*Math.sin(O*.29+ee*2+i*1.7-D*.02),ne=Math.max(0,D/r)*3.4+.25*Math.sin(O*.05+ee),A=(Math.floor(ne)+Ev(.55,.95,ne-Math.floor(ne)))/3.4,j=a<0?4.5*Math.exp(-Math.max(0,D)/6):0,re=n*(1.12-.27*A)+j+te*Math.min(1,Math.abs(x)*1.6),ie=x*E*re*C;return{x:s-y*ie,y:D,z:d+v*ie}},topo:e=>Ev(r*.6,r*.7,e.y),pes(){if(a>0)return[];let e=(e,t)=>{let[n,r]=[.75,t];for(let t=0;t<16;t++){let t=(n+r)/2;this.ponto(e,t).y<0?n=t:r=t}return this.ponto(e,n)},t=Array.from({length:61},(e,t)=>.004+t/60*.992);return[[...t.map(t=>e(t,1)),...t.reverse().map(t=>e(t,.5))]]}}}function sy(e,t,n,r,i,a,o,s=0,c=4.2,l=0){let u=-r*Math.PI/180,d=(i/2+o)/42,f=o/17.5,p=[[-47,-10,24,23],[-45,6,21.5,20.5],[-42,24,18,18],[-35,44,17.5,17.5],[-20,61,17.5,18],[0,69,17,18],[20,63,16.5,17.5],[34,47,16.5,16.5],[40,26,16,16.5],[42.5,7,18,18],[44,-10,20.5,20]].map(([e,t,n,r])=>{if(!l)return[e,t,n,r];let i=1+l*(e<0?.75:.3)*Ev(58,0,t)-l*.22*Ev(50,66,t);return[e+Math.sign(e)*n*Math.max(0,i-1),t,n*i,r*(1+(i-1)*.8)]}).map(([e,t,n,r])=>[e*d,s+(t<0?t:t/69*(a+o)),n*f,r*f]),m=s+a+o*2,h=e=>{let t=Math.min(.99999,Math.max(0,e))*(p.length-1),n=Math.floor(t),r=t-n,i=e=>p[Math.min(p.length-1,Math.max(0,e))];return[0,1,2,3].map(e=>{let[t,a,o,s]=[i(n-1)[e],i(n)[e],i(n+1)[e],i(n+2)[e]];return .5*(2*a+(o-t)*r+(2*t-5*a+4*o-s)*r*r+(3*a-t-3*o+s)*r**3)})},[g,_]=[Math.cos(u),Math.sin(u)],v=(e,r,i)=>({x:t+e*g+i*_,y:r,z:n-e*_+i*g});return{pes:s>0?()=>[]:void 0,nome:e,fecha:!1,escala:Math.min(.9,.35+i/150),partes:[Math.round((i+a*2+60)/7.4),Math.max(9,Math.round(o/1.05))],meio:e=>v(h(e)[0],h(e)[1],0),ponto(e,t){let[n,r,i,a]=h(e),[o,s]=[h(Math.max(0,e-.004)),h(Math.min(1,e+.004))],u=Math.hypot(s[0]-o[0],s[1]-o[1]),[d,f]=[(s[0]-o[0])/u,(s[1]-o[1])/u],p=t*Tv,m=ey(p,e*4,c);l&&(m*=(Math.abs(Math.cos(p))**3.2+Math.abs(Math.sin(p))**3.2)**-.3125*.93,m*=1+l*(.07*Math.sin(e*19+c)+.06*Math.sin(2*p+e*12+c*2)+.03*Math.sin(e*37+p)));let g=Math.cos(p)*i*m;return v(n-f*g,r+d*g,Math.sin(p)*a*m)},topo:e=>Ev(m-o*.75,m-o*.4,e.y+1.8*Math.sin((e.x-t)*.14)+1.4*Math.sin((e.z-n)*.2+1))}}var cy=(e,t)=>({x:e.x-t.x,y:e.y-t.y,z:e.z-t.z}),ly=(e,t)=>({x:e.y*t.z-e.z*t.y,y:e.z*t.x-e.x*t.z,z:e.x*t.y-e.y*t.x}),uy=(e,t)=>e.x*t.x+e.y*t.y+e.z*t.z,dy=e=>Math.hypot(e.x,e.y,e.z),fy=e=>{let t=dy(e)||1;return{x:e.x/t,y:e.y/t,z:e.z/t}};function py(e,t,n){let r=.004;if(e.fecha&&t>.996)return fy(cy(e.ponto(1,0),e.meio(.9)));if(e.fechaBase&&t<r)return fy(cy(e.ponto(0,0),e.meio(.1)));let i=fy(ly(cy(e.ponto(Math.min(1,t+r),n),e.ponto(Math.max(0,t-r),n)),cy(e.ponto(t,n+r),e.ponto(t,n-r))));return uy(i,cy(e.ponto(t,n),e.meio(t)))<0?{x:-i.x,y:-i.y,z:-i.z}:i}var my=5,hy=2.5;function gy(e,t){let[n,r]=t.partes,i=r>=20&&!t.falesia&&!t.areia,a=i?hy:my,o=r*2,s=Array.from({length:(n*2+1)*o},(e,r)=>t.ponto(Math.floor(r/o)/(n*2),r%o/o)),c=(e,t)=>s[e*o+t%o];for(let i=0;i<n;i++){let o=t.meio((i+.5)/n);for(let t=0;t<r;t++){let[n,r]=[i*2+1,t*2+1],[s,l,u,d,f]=[c(n,r),c(n-1,r),c(n+1,r),c(n,r-1),c(n,r+1)];if(Math.max(l.y,u.y)<-1)continue;let[p,m]=[cy(u,l),cy(f,d)],h=fy(ly(p,m)),g=uy(h,cy(s,o))<0?-1:1,_={x:h.x*g,y:h.y*g,z:h.z*g},v=[l,u,d,f].reduce((e,t)=>e+uy(cy(t,s),_),0)/8,y={x:s.x+_.x*v,y:s.y+_.y*v,z:s.z+_.z*v},b=fy(cy(m,{x:_.x*uy(m,_),y:_.y*uy(m,_),z:_.z*uy(m,_)})),x=ly(b,_),S={x:dy(m)/2+.25,y:a/2,z:Math.abs(uy(p,x))/2+.25};e.push({centro:{x:y.x-_.x*a/2,y:y.y-_.y*a/2,z:y.z-_.z*a/2},meio:S,eixos:[b,_,x],raio:dy(S)})}}let l=(e,r,i,a,l,u)=>{for(let d of[-1,1])for(let f of[-1,1])for(let p of[-1,1]){let m={x:(r.x+i.x)/2+a.x*e.x*d+l.x*e.y*f+u.x*e.z*p,y:(r.y+i.y)/2+a.y*e.x*d+l.y*e.y*f+u.y*e.z*p,z:(r.z+i.z)/2+a.z*e.x*d+l.z*e.y*f+u.z*e.z*p},[h,g]=[1e9,0];for(let e=0;e<s.length;e++){let t=s[e],n=(t.x-m.x)**2+(t.y-m.y)**2+(t.z-m.z)**2;n<h&&([h,g]=[n,e])}let _=s[g],[v,y]=[Math.min(n*2-1,Math.max(1,Math.floor(g/o))),g%o],b=ly(cy(c(v+1,y),c(v-1,y)),cy(c(v,y+1),c(v,y+o-1))),x=uy(b,cy(_,t.meio(v/(n*2))))<0?-1:1;if(uy(cy(m,_),b)*x>-.5*dy(b))return!1}return!0},u=Math.round(n/2);for(let n=0;n<u;n++){let[r,a]=[t.meio(n/u),t.meio((n+1)/u)],o=(n+.5)/u,s=1e9;for(let e of[n/u,o,Math.min(.97,(n+1)/u)])for(let n=0;n<12;n++)s=Math.min(s,dy(cy(t.ponto(e,n/12),t.meio(e))));if(s<3||dy(cy(a,r))<.1)continue;let c=fy(cy(a,r)),d=fy(ly(c,Math.abs(c.z)>.9?{x:1,y:0,z:0}:{x:0,y:0,z:1})),f={x:s*.66,y:dy(cy(a,r))/2,z:s*.66},p=ly(d,c),m=i&&o>.45;for(let e=0;m&&e<9&&!l(f,r,a,d,c,p);e++)f.x*=.8,f.z*=.8;(!m||l(f,r,a,d,c,p))&&e.push({centro:{x:(r.x+a.x)/2,y:(r.y+a.y)/2,z:(r.z+a.z)/2},meio:f,eixos:[d,c,p],raio:dy(f)})}}function _y(e){return e.pes?e.pes():e.ponto(0,0).y>0?[]:(e.fecha?[[0,1]]:[[0,.5],[1,.5]]).map(([t,n])=>Array.from({length:40},(r,i)=>{let[a,o]=[t,n];for(let t=0;t<18;t++){let t=(a+o)/2;e.ponto(t,i/40).y<0?a=t:o=t}return e.ponto(a,i/40)}))}var vy={x:0,y:55,z:470},yy={x:-.18,y:.13,z:-.975},by=[[-215,215,88],[-315,135,66],[-360,30,56],[-338,-80,56],[-395,-175,64],[-455,-235,92]],xy=[-4,62],Sy=[[330,-120,-30,62,75],[430,30,0,60,85],[428,205,30,64,70]],Cy=[-222,208,-48,80,78],wy=[254,178,24,40,30],Ty={arco:[126,-238],base:200,vao:48,livre:74},Ey=[[-290,-590,108,130],[-110,-590,122,190],[75,-615,132,210],[270,-600,118,180],[472,-590,134,230]],e2=[[-215,620,105,130],[570,130,130,220],[-600,60,140,240],[660,370,125,150],[215,600,90,90]],t2=[[-230,-460,70,110],[-60,-450,64,96],[180,-500,78,125],[-170,-170,72,115],[330,-350,66,100],[210,330,48,66]],n2=[[-150,165,32,13],[-85,-130,30,10],[60,150,36,16],[150,75,32,12],[-190,345,34,15],[-55,290,26,9],[185,365,30,12],[345,95,30,14],[250,-60,30,11],[-300,-330,40,18],[-70,-385,30,12],[420,-250,34,14],[330,440,36,14],[-215,-20,30,13],[-20,230,24,8]],r2=[[208,162,56,9],[286,246,64,8],[318,172,48,7],[172,246,44,10],[236,104,40,8]],i2=[494,456,118,36,15,3],a2=[-530,452,98,60,9,0,2.6],o2=[[-60,30,150],[0,-420,60],[110,300,85]],s2=[],c2={x:-548,z:-386,altura:112},l2={z:-388,entorta:.34,boca:-552,saida:-634,meia:28,altura:44},u2=[[-544,6,-386,50,26,.95],[-540,5,-368,42,20,.8],[-541,5,-404,42,20,.8],[-530,4,-386,56,14,.65],[-516,4,-370,56,10,.42],[-514,4,-404,56,10,.42],[-543,10,-378,36,44,.6],[-543,10,-396,36,44,.6],[-322,8,44,52,8,.55],[-304,7,18,56,7,.5],[-286,8,40,60,9,.42],[-342,6,22,46,6,.42]],d2=[[20,50,330,13,20],[-30,36,210,13,20],[20,55,80,13,20],[140,80,10,13,20],[255,70,-10,13,20],[318,45,40,13,20]],f2=[{nome:`Subida`,tuneis:[{raio:14,caminho:[[0,55,400],[-1.9,50,364.8],[-3.9,45.2,329.7],[-5.8,40.6,294.5],[-7.2,36.5,259.2],[-7.9,33,223.8],[-9.2,30.3,188.4],[-15.1,28.3,153.5],[-30.5,27.3,121.6],[-56.1,27.1,97.3],[-88,27.7,81.7],[-121.9,28.7,71.2],[-156.3,29.8,62.3],[-191,30.9,54.5],[-225.9,31.7,47.7],[-260.4,32.3,39.3],[-292.7,32.9,24.8],[-319,33.6,1.2],[-335.5,34.3,-30.1],[-342,35,-65]]},{raio:15,caminho:[[60,40,-95],[24.8,44.3,-101.7],[-10.5,48.5,-108.4],[-44.4,53.8,-119.4],[-74.8,60.6,-137.5],[-98.9,68.7,-163],[-115.1,77.6,-193.9],[-122.8,87,-227.8],[-122,96.5,-262.6],[-113,105.6,-296.3],[-97,114,-327.5],[-75.5,121.5,-355.5],[-50.2,128.5,-380.3],[-21.9,135.4,-401.5],[9.1,142.5,-418.5],[42.5,149.7,-430.2],[77.4,156.8,-436],[112.8,163.6,-436.1],[148,170.2,-431.1],[182.1,176.6,-421.2],[214.3,183,-406.3],[243.9,189.2,-386.6],[270,195,-362.4],[292,200.4,-334.3],[309.3,205.4,-303],[321.1,209.9,-269.2],[327.2,213.9,-233.9],[328.5,217.6,-198],[326,220.9,-162.2],[320.5,224.3,-126.6],[312.1,227.6,-91.6],[299.9,230.9,-57.9],[281.9,234.3,-26.8],[256.6,237.7,-1.4],[224.1,241.1,13.3],[188.5,244.2,12.9],[157.3,246.6,-4.4],[137,248.1,-33.9],[128.8,248.8,-68.9],[128,249,-105]]},{raio:14,caminho:[[-410,60,-370],[-374.5,59.2,-378],[-338.6,58.5,-383.9],[-302.3,58.2,-384.5],[-266.3,58.4,-379],[-231.4,58.9,-368.8],[-197,59.6,-356.9],[-162.2,60.3,-346.4],[-126.4,61.1,-340.3],[-90.1,62.2,-341.1],[-55.4,63.6,-351.6],[-26.4,65.5,-373.1],[-7.6,67.6,-403.9],[-2.2,69.3,-439.6],[-10,70,-475]]},{raio:14,caminho:[[400,40,350],[367.5,38.8,364.5],[335.1,37.8,379.1],[302.6,38.1,393.7],[270,40.7,407.8],[237.7,44.6,422.4],[206.5,47.8,439.2],[176.5,49.8,458.3],[147.2,51.2,478.4],[118.1,52.5,498.8],[89.1,53.7,519.5],[60,55,540]]}],soltos:[[-295,33,23,55,12,16],[430,42,30,0,13,18],[-20,70,-520,0,12,16],[126,248,-238,0,12,16]]},{nome:`Rasante`,tuneis:[{raio:11,caminho:[[25,48,414],[49.7,46.3,388.7],[74.1,45.1,363.2],[98.5,43.7,337.6],[125.3,37,315.9],[155.5,24,302.9],[187,15.7,289.6],[213.5,16.9,266.6],[231.7,19.3,236.5],[245,17.7,203.8],[258.1,16.1,171],[273,18,139]]},{raio:14,caminho:[[454,43,373],[448.9,42.6,337.3],[443.8,42.1,301.6],[438.8,41.7,265.9],[434,41.3,230.2],[430.1,41.1,194.3],[427.6,40.9,158.3],[427,40.9,122.3],[427.4,40.9,86.2],[426.8,41.1,50.2],[419.7,42.2,15],[401.1,44.9,-15.6],[376.1,47.7,-41.4],[353.8,48.7,-69.6],[337.5,47,-101.7],[323.7,44.8,-134.9],[311,49,-168]]},{raio:13,caminho:[[446,45,-497],[409.8,41.3,-502.1],[373.4,38.5,-501.2],[339.5,37.5,-487.8],[309.5,37.2,-466.6],[278.2,35.5,-447.7],[242.9,32.5,-438.6],[206.3,30.3,-438.7],[169.9,30.4,-443.6],[134.1,32.3,-451.2],[99.3,34.5,-462.5],[66.2,36.1,-478.3],[34,37.2,-495.9],[.1,37.9,-509.7],[-36.3,37.7,-513.2],[-71.8,36.8,-504.5],[-104.4,35.9,-487.8],[-136.2,36,-469.3],[-169,37,-453]]},{raio:13,caminho:[[-134,51,326],[-155.2,44.2,298.4],[-175.4,37.9,269.8],[-195,33.4,240.6],[-216.2,31.1,212.2],[-240.1,30.2,186],[-265.9,29.7,161.6],[-291.6,29.1,137.2],[-315.6,28.6,111],[-335.8,28.3,81.9],[-349.2,27.9,49.1],[-353.9,27.3,14.1],[-351.5,26.8,-21.3],[-347.2,27.3,-56.6],[-346.8,29,-92],[-354.6,31.2,-126.4],[-371.3,32.3,-157.6],[-393.3,32.1,-185.5],[-414.4,31.7,-214],[-430.2,32,-245.7],[-442.7,32.5,-278.9],[-460.1,31.8,-309.7],[-486.6,29.9,-333],[-518.8,27.7,-347.5],[-552,26,-360]]}],soltos:[[286,18,111,-26,12,16],[300,52,-196,19,12,16],[-178,37,-449,115,12,16],[-580,26,-373,68,12,16]]},{nome:`Grande volta`,tuneis:[{raio:14,caminho:[[8,57,431],[43.5,55.9,435.8],[78.9,54.8,440.6],[114.6,54.1,443.7],[150.4,54,444],[186.1,54.7,441.5],[221.5,56.1,436.5],[256.5,58,429.2],[290.8,60.2,419.5],[324.1,62.6,406.6],[355.6,65.3,389.9],[384.9,68.1,369.5],[412.2,71.1,346.5],[438.5,74.2,322.4],[463.8,77.7,297.3],[485.3,82,269.1],[497.7,86.9,236.1],[497.7,91.7,200.8],[489.1,95.2,166.3],[480.4,97,131.6],[478.5,97.2,95.9],[483.8,96.4,60.6],[492.5,95.4,25.9],[501,95.1,-8.9],[508,96,-44]]},{raio:14,caminho:[[495,96,-115],[492.2,97.1,-149.8],[489.6,98.2,-184.7],[486.4,99.2,-219.4],[481.8,100.3,-254.1],[475,101.4,-288.3],[465.4,102.3,-321.9],[453.5,103.1,-354.8],[440.7,104.3,-387.2],[427.4,106.4,-419.5],[409.6,109.1,-449.3],[383.1,110.9,-471.7],[351.1,111.1,-485.8],[317.8,110.7,-496.2],[284.2,110.1,-505.9],[250.6,109.5,-515.3],[217,109,-525]]},{raio:14,caminho:[[120,108,-521],[84.3,110.8,-519.4],[48.7,113.6,-517.8],[13,116.1,-516.3],[-22.7,118.1,-515],[-58.5,119.5,-513.9],[-94.3,120.6,-513],[-130.1,121.5,-512.1],[-165.8,122.5,-510.4],[-201.3,123.6,-506.2],[-235.9,124.4,-497.2],[-268.5,125,-482.4],[-298.2,125.3,-462.5],[-325.5,126,-439.3],[-351.7,127.3,-415],[-378.9,128.7,-391.7],[-407.6,129,-370.3],[-435.6,127.9,-348],[-458,126.6,-320.3],[-469.3,126.3,-286.6],[-470.7,126.6,-250.9],[-471.9,126.1,-215.1],[-478.8,123.9,-180.1],[-487.1,121.1,-145.4],[-492,119,-110]]},{raio:14,caminho:[[-500,112,-20],[-501.9,107.1,15.2],[-503.5,102.2,50.4],[-503.3,97.2,85.6],[-501.1,92.1,120.7],[-498,86.9,155.8],[-494.1,81.7,190.8],[-487.7,76.4,225.3],[-476,71.1,258.5],[-457.7,65.9,288.4],[-433.6,61,314.1],[-406.2,56.5,336.3],[-376.7,52.6,355.8],[-345.7,49.4,373],[-313.2,46.9,387],[-279.3,45.2,397.6],[-244.7,44.1,405.9],[-209.9,43.6,413.5],[-175.3,44.2,421.8],[-141.1,46.8,430.9],[-107,51.6,440],[-73,57,449]]}],soltos:[[513,96,-74,-11,12,16],[214,109,-526,74,12,16],[-496,118,-80,174,12,16],[-44,58,456,-104,12,16]]}],p2=Math.PI/180;function m2(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}}function h2(e,t,n,r,i,a,o=0,s=0,c=0){let[l,u,d]=[Math.cos(o),Math.sin(o),Math.cos(s)],[f,p,m]=[Math.sin(s),Math.cos(c),Math.sin(c)];return{centro:{x:e,y:t,z:n},meio:{x:r/2,y:i/2,z:a/2},eixos:[{x:l*p+u*f*m,y:d*m,z:-u*p+l*f*m},{x:-l*m+u*f*p,y:d*p,z:u*m+l*f*p},{x:u*d,y:-f,z:l*d}],raio:Math.hypot(r,i,a)/2}}function g2(e,t,n,r,i,a,o){let s=m2(a),c=o??s()*Math.PI,l=o===void 0?1:.25,u=i<25?2:i<110?3:4,d=-8;for(let a=0;a<u;a++){let o=r*(1-a/u*.5)*(.9+s()*.1),f=i*((a+1)/u)**.9,p=(r-o)*.35,m=.05*l*!!a;e.push(h2(t+(s()-.5)*p,(d+f)/2,n+(s()-.5)*p,o,f-d+2,o*(.8+s()*.2),c+(s()-.5)*.7*l,(s()-.5)*2*m,(s()-.5)*2*m)),d=f-1}}function _2(e,t){let n=Math.min(1,Math.max(0,t/e.altura));return e.raio*(1-.2*n)*Math.sqrt(1-n**2.6)}function v2(e,t){let n=[],r=t=>e[Math.min(e.length-1,Math.max(0,t))];for(let i=0;i<e.length-1;i++)for(let a=0;a<t;a++){let o=a/t;n.push(e[0].map((e,t)=>{let[n,a,s,c]=[r(i-1)[t],r(i)[t],r(i+1)[t],r(i+2)[t]];return .5*(2*a+(s-n)*o+(2*n-5*a+4*s-c)*o*o+(3*a-n-3*s+c)*o**3)}))}return n.push(e[e.length-1]),n}var y2=()=>v2(by,8);function b2(e,t,n,r,i,a){let o=m2(700+a),[s,c]=[o()*6.28,o()*6.28],l=o()<.5?1:-1,u=r/2,d=l>0?0:Math.PI,f=ty({nome:e,x:t-l*u*.14,z:n-u*.08,largura:u*.92,fundo:u*.84,altura:i*.95,giro:(o()-.5)*.6,semente:a,afina:.3,ombros:[[d,.52+o()*.1,.36],[d+Math.PI,.76+o()*.06,.24],[1.57,.6+o()*.1,.34],[-1.57,.7+o()*.1,.26]],fendas:[[s,.15,.26],[s+2.1,.12,.22],[1.57+(o()-.5),.13,.26],[c,.1,.2]],pende:[-l*(3+o()*6),(o()-.6)*12],corte:[d+(o()-.5)*1.2+.7,.55+o()*.35]}),p=(r,o,s,l,d,f,p)=>ty({nome:e+` `+r,x:t+o*u,z:n+s*u,largura:u*l,fundo:u*l*.9,altura:i*d,giro:f,semente:a+p,afina:.3,ombros:[[f+1,.6,.32],[f+3.6,.74,.24]],fendas:[[c+p,.18,.24],[c+p+2.6,.14,.2]],corte:[f+.5,.6]});return[f,p(`ombro`,l*.55,.12+o()*.2,.6,.46+o()*.12,o()*2,40),p(`apoio`,-l*.2,.62,.5,.26+o()*.12,2+o()*2,60)]}var x2=(e,t,n,r,i,a)=>iy({nome:e,centro:[t,i*.2,n],meio:[r,i*.85,r*.78],giro:a*2.1,tombo:[.16*Math.sin(a*3),.2*Math.cos(a*2)],quina:3.2,semente:a*1.9,verde:i>12});function S2(e=0){let t=C2(d2.map(([e,t,n,r,i])=>({centro:{x:e,y:t,z:n},raio:r,raioMaximo:i})));for(let[n,r,i,a,o,s]of f2[e].soltos){let e=a*p2;t.push({centro:{x:n,y:r,z:i},normal:{x:-Math.sin(e),y:0,z:-Math.cos(e)},raio:o,raioMaximo:s,rota:-1})}return t}function C2(e){return e.map((t,n)=>{let{x:r,y:i,z:a}=t.centro,o=e[Math.max(0,n-1)].centro,s=e[Math.min(e.length-1,n+1)].centro,c=w2(r-o.x,i-o.y,a-o.z),l=w2(s.x-r,s.y-i,s.z-a),u=w2(c.x+l.x,c.y+l.y,c.z+l.z);return{...t,normal:u,rota:n}})}function w2(e,t,n){let r=Math.hypot(e,t,n)||1;return{x:e/r,y:t/r,z:n/r}}function T2(e=0){return f2[e].tuneis.map(({raio:e,caminho:t})=>{let n=[],r=e=>t[Math.min(t.length-1,Math.max(0,e))];for(let e=0;e<t.length-1;e++){let[t,i,a,o]=[r(e-1),r(e),r(e+1),r(e+2)];for(let e=0;e<12;e++){let r=e/12,s=e=>.5*(2*i[e]+(a[e]-t[e])*r+(2*t[e]-5*i[e]+4*a[e]-o[e])*r*r+(3*i[e]-t[e]-3*a[e]+o[e])*r**3);n.push({x:s(0),y:s(1),z:s(2)})}}let[i,a,o]=r(t.length-1);return n.push({x:i,y:a,z:o}),{pontos:n,raio:e}})}var E2={sol:`#FFE7B0`,horizonte:`#F4B183`,nevoa:`#E8C3A8`,ceuAlto:`#6E9FB3`,granito:`#CFA893`,sombra:`#6A5A74`,falesiaVermelha:`#A9472F`,falesiaLaranja:`#D47F4C`,falesiaCreme:`#F0D8B2`,falesiaVinho:`#87352A`,aguaRasa:`#4C9F97`,aguaFunda:`#1D5560`,caatinga:`#7E8B4A`,carnauba:`#36523F`,dourado:`#FFC83D`,verdeAgua:`#5CEBCB`,escuro:`#2A2333`,couro:`#6B3520`,costura:`#FFF1D0`},e4=[`A`],t4=(e,t,n)=>`vec3(${e.toFixed(4)}, ${t.toFixed(4)}, ${n.toFixed(4)})`;function n4(e){let t=new H(E2[e]);return t4(t.r,t.g,t.b)}function r4(e){let t=parseInt(E2[e].slice(1),16);return t4((t>>16)/255,(t>>8&255)/255,(t&255)/255)}var i4=yy,a4=Math.hypot(i4.x,i4.y,i4.z),o4=`
vec3 corCeu(vec3 d) {
  const vec3 sol = vec3(${(i4.x/a4).toFixed(4)}, ${(i4.y/a4).toFixed(4)}, ${(i4.z/a4).toFixed(4)});
  float perto = dot(d, sol) * 0.5 + 0.5;
  float alto = clamp(d.y, 0.0, 1.0);
  vec3 alta = ${r4(`ceuAlto`)};
  vec3 horizonte = mix(mix(${r4(`nevoa`)}, alta, 0.45), ${r4(`nevoa`)}, smoothstep(0.1, 0.6, perto));
  horizonte = mix(horizonte, ${r4(`horizonte`)}, smoothstep(0.55, 0.98, perto) * 0.85);
  vec3 topo = alta * mix(0.72, 0.95, perto);
  vec3 cor = mix(horizonte, topo, smoothstep(0.0, 0.62, pow(alto, 0.8)));
  cor = mix(cor, ${r4(`sol`)}, 0.85 * pow(perto, 22.0));
  return cor;
}`,s4={A:{perto:90,longe:1500,baixa:.7,faixas:0},B:{perto:260,longe:2100,baixa:.3,faixas:7}};function c4(e,t){let n=s4[t];e.near=n.perto,e.far=n.longe,e.color.setRGB(n.baixa,n.faixas/10,0,te)}function l4(){bp.fog_pars_vertex=`
#ifdef USE_FOG
  varying vec3 vParaPonto;
#endif`,bp.fog_vertex=`
#ifdef USE_FOG
  vParaPonto = mvPosition.xyz * mat3(viewMatrix);
#endif`,bp.fog_pars_fragment=`
#ifdef USE_FOG
  uniform vec3 fogColor;
  uniform float fogNear;
  uniform float fogFar;
  varying vec3 vParaPonto;
  ${o4}
#endif`,bp.fog_fragment=`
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
  // Em bancos que andam devagar: aqui mais altos e fechados, ali quase abertos. fogColor.b é o tempo, de 0 a uma volta.
  vec2 chao = cameraPosition.xz + vParaPonto.xz;
  float banco = 0.5 + 0.27 * sin(chao.x * 0.011 + chao.y * 0.006 + fogColor.b * 2.0) + 0.23 * sin(chao.y * 0.017 - chao.x * 0.008 - fogColor.b * 3.0);
  float baixa = fogColor.r * mix(0.6, 1.45, banco) * smoothstep(70.0, 620.0, longe) * exp(-max(altura, 0.0) / mix(13.0, 34.0, banco));
  nevoa = max(nevoa, min(baixa, 0.9));
  if (faixas < 0.5) nevoa *= 1.0 - 0.45 * smoothstep(0.70, 0.98, dot(normalize(vParaPonto), vec3(${(i4.x/a4).toFixed(4)}, ${(i4.y/a4).toFixed(4)}, ${(i4.z/a4).toFixed(4)})) * 0.5 + 0.5) * (1.0 - distancia);
  #ifdef SILHUETA
    // Voando baixo, as carnaúbas se recortam no horizonte e a ilha se desmancha na água. Do alto não há recorte: a névoa as cobre como ao resto
    nevoa *= 1.0 - 0.42 * smoothstep(2.0, 26.0, altura) * (1.0 - smoothstep(20.0, 90.0, cameraPosition.y));
  #endif
  vec3 rumoNevoa = normalize(vec3(vParaPonto.x, max(vParaPonto.y, 0.0), vParaPonto.z));
  float doSol = max(0.0, dot(rumoNevoa, vec3(${(i4.x/a4).toFixed(4)}, ${(i4.y/a4).toFixed(4)}, ${(i4.z/a4).toFixed(4)})));
  // Contra o sol, a névoa baixa acende dourada
  vec3 corNevoa = mix(corCeu(rumoNevoa), vec3(1.0, 0.86, 0.60), 0.5 * doSol * doSol * doSol * smoothstep(0.05, 0.6, baixa));
  gl_FragColor.rgb = mix(gl_FragColor.rgb, corNevoa, nevoa);
#endif`}function u4(){let e=new fd({side:1,depthWrite:!1,vertexShader:`varying vec3 d;
void main() { d = position; vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0); gl_Position = p.xyww; }`,fragmentShader:`varying vec3 d;
${o4}
void main() {
  vec3 r = normalize(d);
  vec3 cor = corCeu(r);
  float disco = smoothstep(0.9985, 0.9991, dot(r, vec3(${(i4.x/a4).toFixed(4)}, ${(i4.y/a4).toFixed(4)}, ${(i4.z/a4).toFixed(4)})));
  gl_FragColor = vec4(mix(cor, vec3(1.0, 0.96, 0.84), disco), 1.0);
}`}),t=new wo(new rd(10,32,20),e);return t.frustumCulled=!1,t.renderOrder=-1,t}var d4={A:[56,44],B:[50,38]},f4={A:[96,52],B:[64,36]},p4=[{metros:260,detalhe:.55},{metros:560,detalhe:.34}],m4={A:[28,10],B:[11,6]};function h4(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new ea;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=g4(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=g4(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function g4(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?u:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new di(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}new Int32Array(new Float64Array(1).buffer);function _4(e,t,n){let r=Math.sin(e*127.1+t*311.7+n*74.7)*43758.5453;return r-Math.floor(r)}function v4(e,t,n){let[r,i,a]=[Math.floor(e),Math.floor(t),Math.floor(n)],o=e=>e*e*(3-2*e),[s,c,l]=[o(e-r),o(t-i),o(n-a)],u=(e,t,n)=>e+(t-e)*n,d=(e,t)=>u(_4(r,i+e,a+t),_4(r+1,i+e,a+t),s);return u(u(d(0,0),d(1,0),c),u(d(0,1),d(1,1),c),l)}function y4(e,t,n,r){return r?-.75*v4(e/14,t/3.2,n/14):-.7*(1-Math.abs(v4(e/7,t/60,n/7)*2-1))**3-.2*v4(e/5,t/5,n/5)}function b4(e,t,n){let r=new ea;return r.setAttribute(`position`,new U(e,3)),r.setAttribute(`normal`,new U(t,3)),r.setIndex(n),r}function x4(e,t,n,r){return h4(e.map(e=>{let i=[],a=[],o=[],s=_4(e.semente,3,1)*6.28;for(let o=0;o<=n;o++){let c=1-(1-o/n)**2,l=o===0?-5:e.altura*c,u=_2(e,l),d=.4,f=(_2(e,Math.max(0,l-d))-_2(e,Math.min(e.altura,l+d)))/(2*d),p=Math.hypot(1,f);for(let c=0;c<=t;c++){let d=s+c%t/t*Math.PI*2,[m,h]=[Math.cos(d),Math.sin(d)],g=r&&o<n?y4(e.x+m*u,l,e.z+h*u,!1)+.95:0;i.push(e.x+m*(u+g),l,e.z+h*(u+g)),a.push(o===n?0:m/p,o===n?1:f/p,o===n?0:h/p)}}let c=t+1;for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=e*c+r;o.push(t,t+c,t+1),e<n-1&&o.push(t+1,t+c,t+c+1)}return b4(i,a,o)}))}function S4(e,[t,n]){return h4(e.map(e=>{let[r,i]=[Math.round(t*(e.escala??1)),Math.round(n*Math.min(1.4,e.escala??1))],a=[],o=[],s=[],c=[],l=Array.from({length:(r+1)*i},(t,n)=>e.ponto(Math.floor(n/i)/r,n%i/i)),u=(e,t)=>l[Math.min(r,Math.max(0,e))*i+(t+i)%i];for(let t=0;t<=r;t++){let[n,c]=[t/r,e.meio(t/r)],l=e.fecha&&t===r||e.fechaBase&&t===0;for(let r=0;r<=i;r++){let d=u(t,r),[f,p,m,h]=[u(t+1,r),u(t-1,r),u(t,r+1),u(t,r-1)],g=l?py(e,n,r%i/i):new I(f.x-p.x,f.y-p.y,f.z-p.z).cross(new I(m.x-h.x,m.y-h.y,m.z-h.z)).normalize();!l&&g.x*(d.x-c.x)+g.y*(d.y-c.y)+g.z*(d.z-c.z)<0&&g.negate(),a.push(d.x,d.y,d.z),o.push(g.x,g.y,g.z),s.push(e.topo(d)*Math.max(0,Math.min(1,g.y*4+.6)),+!!e.areia,0)}}let d=e=>new I().fromArray(a,e*3),[f,p,m]=[Math.floor(r/3)*(i+1),Math.floor(r/3)*(i+1)+1,(Math.floor(r/3)+1)*(i+1)],h=d(p).sub(d(f)).cross(d(m).sub(d(f))).dot(new I().fromArray(o,f*3))>0;for(let e=0;e<r;e++)for(let t=0;t<i;t++){let n=e*(i+1)+t,[r,a,o]=[n+1,n+i+1,n+i+2];h?c.push(n,r,a,r,o,a):c.push(n,a,r,r,a,o)}let g=b4(a,o,c);return g.setAttribute(`color`,new U(s,3)),g}))}function C4(e,t,n=0,r=24){let i=[];return e.forEach((e,a)=>{if(!e.areia)for(let o=n;o<n+r;o++){let[n,r]=e.falesia?[.06+.88*_4(a,o,1),.25+.2*(_4(a,o,2)-.5)]:e.fecha?[1-.45*_4(a,o,1),_4(a,o,2)]:[.3+.4*_4(a,o,1),_4(a,o,2)],s=e.ponto(n,r);s.y<11||e.topo(s)<.85||py(e,n,r).y<.6||t({x:s.x,y:s.y+1.6,z:s.z})&&i.push(s)}}),i}var w4=300,T4=.6,E4={value:new F},e3={value:new F},t3={value:1};function n3(e,t=!1){e.uniforms.grade=t?e3:E4,e.vertexShader=e.vertexShader.replace(`void main() {`,`uniform vec2 grade;
void main() {`).replace(`#include <project_vertex>`,`#include <project_vertex>
  if (grade.x > 0.0 && gl_Position.w > 0.5) gl_Position.xy = floor(gl_Position.xy / gl_Position.w * grade + 0.5) / grade * gl_Position.w;`)}var r3=class{alvo;cena=new ir;lente=new Tf(-1,1,1,-1,0,1);tamanho=new F;ponto={value:1};pontoPersonagem={value:1};constructor(){this.alvo=new vt(4,4,{minFilter:r,magFilter:r,colorSpace:k}),this.alvo.isXRRenderTarget=!0,this.alvo.texture.internalFormat=`RGBA8`;let e=new fd({uniforms:{imagem:{value:this.alvo.texture},ponto:this.ponto,pontoPersonagem:this.pontoPersonagem},depthTest:!1,depthWrite:!1,vertexShader:`void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:`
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
}`}),t=new wo(new Eu(2,2),e);t.frustumCulled=!1,this.cena.add(t)}desenhar(e,t,n,r){e.getDrawingBufferSize(this.tamanho);let i=Math.max(1,Math.round(Math.min(this.tamanho.x,this.tamanho.y)/w4)),[a,o]=[Math.max(2,Math.ceil(this.tamanho.x/i)),Math.max(2,Math.ceil(this.tamanho.y/i))];(this.alvo.width!==a*2||this.alvo.height!==o*2)&&this.alvo.setSize(a*2,o*2),this.ponto.value=i,this.pontoPersonagem.value=Math.ceil(i*T4),r&&(E4.value.set(a/2,o/2),e3.value.set(a*2/2,o*2/2)),t3.value=.25,e.setRenderTarget(this.alvo),e.render(t,n),t3.value=1,E4.value.set(0,0),e3.value.set(0,0),e.setRenderTarget(null),e.render(this.cena,this.lente)}},i3=[{x:-86,y:40,z:392,raio:46},{x:86,y:38,z:390,raio:46}],a3=107,o3=[[8.4,1,1.6],[10.4,2.6,.2],[9.2,4.2,2.6],[11.8,.2,1]],s3={lado:6.4,baixo:-5,alto:8.6,frente:40,tras:19},c3=2.4,l3=6,u3=5,d3=30,f3=12,p3=4,m3={raio:25,alto:34,velocidade:11},h3=170,g3=16,_3=.45,v3=1.5,y3=class{aves=[];acordado=[];junto=[];convite=[];olhar=0;aoChamar=()=>{};passou=[];emPaz=[];falas=[];silencio=0;conversa=g3;colisao;contato=iv();saiu=[];semBatida=99;espalhar=0;batidas=0;trilha=[];olhares=[];tempo=0;direcao=0;curva=0;constructor(e){this.colisao=e,this.reiniciar()}reiniciar(){this.acordado=i3.map(()=>-1),this.junto=i3.map(()=>0),this.convite=i3.map(()=>0),this.passou=i3.map(()=>0),this.emPaz=i3.map(()=>d3),this.saiu=i3.map(()=>!1),this.semBatida=99,this.olhar=this.espalhar=this.batidas=this.tempo=0,this.trilha=[],this.olhares=[],this.falas=[],this.silencio=0,this.conversa=g3,this.aves=i3.flatMap((e,t)=>Array.from({length:4},(n,r)=>{let i=e.x<0?1:-1;return{p:{x:e.x+i*(22-r*5),y:e.y+14+r%3*3,z:e.z-6+r*7%12},v:{x:i*4,y:9,z:-6},lugar:t,lado:r%2?1:-1,vaga:(r>>1)*2+t,casa:r,cabe:0,espera:1/0,chegou:!1,plano:0,confere:r*.03,fase:r*1.3+t,esforco:1,deitar:0}}))}aoLado(){let e=e=>this.aves.filter(t=>t.lado===e&&t.chegou&&this.junto[t.lugar]>0&&t.plano<2).length;return[e(-1),e(1)]}responder(){let e=this.aves.find(e=>e.chegou&&this.junto[e.lugar]>0&&e.plano<2);e&&!this.falas.length&&this.silencio>3&&this.falas.push({ave:e,em:.7})}falar(e,t){this.silencio+=t;let n=this.aves.filter(e=>e.chegou&&this.junto[e.lugar]>0&&e.plano<2);if(n.length&&(this.conversa-=t)<=0){this.conversa=g3*(.7+Math.random()*.6);let e=n[Math.floor(Math.random()*n.length)];this.falas.push({ave:e,em:0})}for(let e of this.falas)e.em-=t;let r=this.falas.findIndex(e=>e.em<=0);if(r<0||this.silencio<_3)return;let{ave:i}=this.falas.splice(r,1)[0],[a,o,s]=[i.p.x-e.posicao.x,i.p.y-e.posicao.y,i.p.z-e.posicao.z],c=Math.max(1,Math.hypot(a,o,s));this.silencio=0,this.aoChamar(K((a*Math.cos(e.direcao)-s*Math.sin(e.direcao))/c,-1,1),i.lugar*4+i.casa,1-q(15,160,c)*.6)}chamar(){i3.forEach((e,t)=>this.vir(t))}vir(e){if(this.acordado[e]<0)return;this.convite[e]=0;let t=this.junto[e]>0;if(this.junto[e]=l3,this.passou[e]=0,!t)for(let t of this.aves)t.lugar===e&&([t.chegou,t.plano,t.cabe,t.confere]=[!1,0,0,0])}passo(e,t){this.tempo+=t;let n=e.posicao;t>0&&(this.curva=J(this.curva,K(ov(this.direcao,e.direcao)/t,-3,3),.08,t)),this.direcao=e.direcao,i3.forEach((e,r)=>{let i=Math.hypot(n.x-e.x,n.z-e.z);if(this.junto[r]<=0&&(this.emPaz[r]+=t),this.acordado[r]>=0){this.acordado[r]+=t,this.convite[r]>0&&(this.convite[r]-=t)<=0&&this.vir(r),i>147?this.saiu[r]=!0:i<a3&&this.saiu[r]&&this.emPaz[r]>=d3&&(this.saiu[r]=!1,this.junto[r]<=0&&this.vir(r));let e=this.aves.filter(e=>e.lugar===r);if(this.junto[r]>0&&e.some(e=>e.chegou)){this.junto[r]<=.01&&(this.passou[r]+=t);let n=this.semBatida>p3&&(this.passou[r]>u3||e.every(e=>e.plano===0));this.junto[r]=Math.max(n?0:.01,this.junto[r]-t),this.junto[r]===0&&(this.emPaz[r]=0),this.junto[r]===0&&this.junto.every(e=>e===0)&&this.falas.push({ave:e[0],em:.8})}}else if(i<a3){this.acordado[r]=0,this.convite[r]=f3;for(let e of this.aves)e.lugar===r&&(e.espera=.12+e.casa*.17);this.falas.length||this.falas.push({ave:this.aves.find(e=>e.lugar===r),em:.5})}});let r=this.trilha[this.trilha.length-1];(!r||Math.hypot(n.x-r.x,n.y-r.y,n.z-r.z)>v3)&&(this.trilha.push({...n}),this.trilha.length>40&&this.trilha.shift()),e.batidas!==this.batidas&&(this.batidas=e.batidas,this.espalhar=1,this.semBatida=0),this.semBatida+=t,this.espalhar=Math.max(0,this.espalhar-t/1.3);for(let n of this.aves)this.mover(n,e,t);t>0&&this.falar(e,t);let i=this.olhares[0];this.olhar=J(this.olhar,i?.lado??0,.16,t),i&&(i.tempo-=t)<=0&&this.olhares.shift()}daFera(e,t,n,r){let[i,a]=[Math.sin(e.direcao),Math.cos(e.direcao)];return{x:e.posicao.x+a*t+i*r,y:Math.max(2.2,e.posicao.y+n),z:e.posicao.z-i*t+a*r}}alvo(e,t,n){let[r,i,a]=o3[e.vaga],o=Math.sin(this.tempo*.9+e.vaga*2+e.lugar)*.5;if(n===0)return this.daFera(t,e.lado*(r+this.espalhar*9),i+o+this.espalhar*5,a);if(n===1)return this.daFera(t,e.lado*r*.7,8.5+i*.5+o*.5,a);let s=this.trilha.length,c=this.trilha[K(s-1-Math.round((23+e.vaga*2.2)/v3),0,s-1)]??t.posicao;return{x:c.x,y:c.y+e.lado*.8,z:c.z}}emCasa(e){let t=i3[e.lugar],n=m3.raio+e.casa*4,r=(this.tempo*m3.velocidade/n+e.casa*1.7)*(e.lugar?1:-1);return{x:t.x+Math.cos(r)*n,y:t.y+m3.alto+e.casa*2.5+Math.sin(this.tempo*.5+e.casa)*2,z:t.z+Math.sin(r)*n}}folga(e){return this.colisao?this.colisao.maisPerto(e,12,this.contato).distancia:12}mover(e,t,n){if((e.espera-=n)>0)return;let r=this.junto[e.lugar]>0,i=Math.hypot(e.p.x-t.posicao.x,e.p.y-t.posicao.y,e.p.z-t.posicao.z);if(r&&i>h3)e.p=this.alvo(e,t,2),e.v={x:-Math.sin(t.direcao)*t.velocidade,y:0,z:-Math.cos(t.direcao)*t.velocidade};else if(!r&&i>h3){let n=this.emCasa(e);Math.hypot(n.x-e.p.x,n.y-e.p.y,n.z-e.p.z)>60&&Math.hypot(n.x-t.posicao.x,n.z-t.posicao.z)>h3&&(e.p=n)}if(r&&(e.confere-=n)<=0){e.confere=.12;let n=e.cabe,r=Math.max(12,t.velocidade*.45),[i,a]=[Math.sin(t.direcao)*r,Math.cos(t.direcao)*r];e.cabe=2;for(let r of[0,1]){let o=this.alvo(e,t,r),s=c3+(r<n?1.5:0);if(this.folga(o)>s&&this.folga({x:o.x-i,y:o.y,z:o.z-a})>s&&this.folga({x:o.x-i/2,y:o.y,z:o.z-a/2})>s){e.cabe=r;break}}e.cabe<n&&(e.confere=.6)}r&&(e.plano=Math.max(e.cabe,this.aves.find(t=>t.lugar===e.lugar&&t.vaga===e.vaga&&t!==e).cabe));let a=r?this.alvo(e,t,e.plano):this.emCasa(e),[o,s,c]=[a.x-e.p.x,a.y-e.p.y,a.z-e.p.z],l=Math.hypot(o,s,c),u=t.velocidade,d=Math.cos(t.inclinacao),f={x:-Math.sin(t.direcao)*d*u,y:Math.sin(t.inclinacao)*u,z:-Math.cos(t.direcao)*d*u},[p,m]=[Math.sin(t.direcao),Math.cos(t.direcao)],[h,g,_]=[e.p.x-t.posicao.x,e.p.y-t.posicao.y,e.p.z-t.posicao.z],v=h*m-_*p,y=h*p+_*m;r?e.plano<2&&l<15&&(f.x+=this.curva*(m*y-p*v),f.z-=this.curva*(p*y+m*v)):f.x=f.y=f.z=0;let b=Math.min(22,l*1.9)/Math.max(l,.01),x={x:f.x+o*b,y:f.y+s*b,z:f.z+c*b},S=r?.2:l>20?1.1:.4;if(y<(e.plano<2?s3.tras:15)&&y>-s3.frente&&g>s3.baixo&&g<s3.alto&&Math.abs(v)<s3.lado){let t=(Math.sign(v)||e.lado)*(s3.lado-Math.abs(v))*14;x.x+=m*t,x.z-=p*t,S=.09,g>0&&(x.y+=(s3.alto-g)*5*K(Math.abs(this.curva),0,1.5))}let C=this.folga(e.p);if(r&&C<1.3&&e.plano<2&&([e.plano,e.cabe,e.confere]=[2,2,.8]),C<c3){let e=this.contato.normal,t=(c3-C)*9;x.x+=e.x*t,x.y+=e.y*t+t*(r?.4:1.5),x.z+=e.z*t}let[w,T]=[e.v.x,e.v.z];e.v.x=J(e.v.x,x.x,S,n),e.v.y=J(e.v.y,x.y,S,n),e.v.z=J(e.v.z,x.z,S,n),e.p.x+=e.v.x*n,e.p.y=Math.max(1.2,e.p.y+e.v.y*n),e.p.z+=e.v.z*n;let E=this.folga(e.p);if(E<.7){let t=this.contato.normal;e.p.x+=t.x*(.7-E),e.p.y+=t.y*(.7-E),e.p.z+=t.z*(.7-E)}r&&!e.chegou&&e.plano<2&&l<5&&(e.chegou=!0,this.aves.some(t=>t!==e&&t.lugar===e.lugar&&t.chegou)||(this.olhares.push({lado:e.lugar?1:-1,tempo:1.7}),this.aves.some(t=>t!==e&&t.chegou&&this.junto[t.lugar]>0)||this.falas.push({ave:e,em:.2})));let D=Math.max(1,e.v.x*e.v.x+e.v.z*e.v.z),O=n>0?(e.v.x*(e.v.z-T)-e.v.z*(e.v.x-w))/D/n:0;e.deitar=J(e.deitar,K(-O*.8,-.75,.75),.2,n);let ee=Math.max(q(2,12,l),q(1,6,e.v.y),Math.sin(this.tempo*.7+e.vaga*2.3+e.lugar)>.2?.75:0);e.esforco=J(e.esforco,ee,.25,n),e.fase+=n*(5+e.esforco*9)}},b3=55,x3={value:i3.map(e=>new gt(e.x,e.z,0,0))},S3={value:0},C3={value:[new gt(0,-99,0,0),new gt(0,-99,0,0)]},w3={lugares:x3,relogio:S3,passou:C3};function T3(e,t,n){[.14,.75].forEach((r,i)=>{let a=C3.value[i],o=Math.hypot(a.x-e.x,a.y-e.y,a.z-e.z)>120?1:1-Math.exp(-n/r);a.set(a.x+(e.x-a.x)*o,a.y+(e.y-a.y)*o,a.z+(e.z-a.z)*o,a.w+(t-a.w)*o)})}function E3(e,t){S3.value+=t,e.forEach((e,t)=>{x3.value[t].z=e<0?0:e*b3,x3.value[t].w=e<0?0:Math.min(1,e*4)*Math.exp(-e*.9)})}var e6=`uniform vec4 lugares[${i3.length}];`,t6=`
${e6}
vec3 comSono(vec3 cor) {
  float sono = 0.0;
  for (int i = 0; i < ${i3.length}; i++) {
    float d = distance(vMundo.xz, lugares[i].xy);
    if (d < ${i3[0].raio.toFixed(1)}) sono = max(sono, smoothstep(-5.0, 5.0, d - lugares[i].z + 5.0));
  }
  float cinza = dot(cor, vec3(0.30, 0.55, 0.15));
  return mix(cor, cinza * vec3(0.95, 0.97, 1.06), sono * 0.62);
}`;function n6(e){Object.assign(e.uniforms,w3),e.vertexShader=e.vertexShader.replace(`void main() {`,`${e6}
uniform float relogio;
uniform vec4 passou[2];
void main() {`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
  vec2 pe = instanceMatrix[3].xz;
  float solto = 0.012;
  for (int i = 0; i < ${i3.length}; i++) {
    float d = distance(pe, lugares[i].xy);
    if (d < ${i3[0].raio.toFixed(1)}) solto = 0.012 * step(d, lugares[i].z) + 0.075 * lugares[i].w * step(d, lugares[i].z);
  }
  float sopro = sin(relogio * 1.3 + pe.x * 0.05) + 0.5 * sin(relogio * 3.7 + pe.y * 0.3);
  float rajada = sin(relogio * 9.0 + pe.x * 0.4);
  float dobra = position.y * position.y * solto;
  transformed.x += dobra * (solto > 0.013 ? rajada : sopro);
  transformed.z += dobra * 0.6 * (solto > 0.013 ? sin(relogio * 7.4 + pe.y * 0.4) : sopro);
  // As folhas tremem mais que o tronco
  transformed.y += solto * 0.35 * smoothstep(0.7, 0.9, position.y) * sin(relogio * 6.0 + position.x * 40.0 + position.z * 31.0);
  // A passagem da fera
  vec3 copa = instanceMatrix[3].xyz + instanceMatrix[1].xyz * 0.75;
  vec3 longeDela = copa - passou[0].xyz, longeDepois = copa - passou[1].xyz;
  float empurra = passou[0].w * exp(-dot(longeDela, longeDela) / 110.0);
  float treme = passou[1].w * exp(-dot(longeDepois, longeDepois) / 260.0);
  if (empurra + treme > 0.01) {
    vec3 para = normalize(vec3(longeDela.x, 0.0, longeDela.z) + 0.001) * empurra * 0.42;
    para += vec3(sin(relogio * 14.0 + pe.x), 0.0, cos(relogio * 12.0 + pe.y)) * treme * 0.10;
    float alto = max(0.0, position.y);
    transformed += (transpose(mat3(instanceMatrix)) * para) / length(instanceMatrix[1].xyz) * alto * alto;
    transformed.y -= empurra * 0.10 * alto * alto;
  }`)}var r6=Math.hypot(yy.x,yy.z),i6=18*Math.PI/180,a6=new I(yy.x/r6*Math.cos(i6),Math.sin(i6),yy.z/r6*Math.cos(i6)),o6=class{uniformes={fotoPedras:{value:null},matrizPedras:{value:new B}};fotografar(e,t,n){let r=new Tf;r.up.set(0,1,0),r.position.copy(a6),r.lookAt(0,0,0),r.position.set(0,0,0),r.updateMatrixWorld();let i=new yr,o=new _i,s=new ir,c=new ao({side:1,colorWrite:!1}),u=new ao({side:2,colorWrite:!1});for(let e of t){let t;if(e instanceof Cs){let n=new Cs(e.geometry,u,e.count);n.instanceMatrix=e.instanceMatrix,n.frustumCulled=!1,t=n}else t=new wo(e.geometry,c),e.geometry.computeBoundingSphere(),i.union(o.copy(e.geometry.boundingSphere).applyMatrix4(r.matrixWorldInverse).getBoundingBox(new yr));s.add(t)}Object.assign(r,{left:i.min.x,right:i.max.x,bottom:i.min.y,top:i.max.y,near:-i.max.z,far:-i.min.z+400}),r.updateProjectionMatrix();let d=Math.min(n?2048:4096,e.capabilities.maxTextureSize),f=new fc(d,d/2,l);f.compareFunction=515,f.minFilter=f.magFilter=a;let p=new vt(d,d/2,{depthTexture:f});e.setRenderTarget(p),e.clear(),e.render(s,r),e.setRenderTarget(null),this.uniformes.fotoPedras.value=f,this.uniformes.matrizPedras.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(r.projectionMatrix).multiply(r.matrixWorldInverse)}},s6=a6,c6=(e,t)=>`
uniform highp sampler2DShadow fotoPedras;
uniform mat4 matrizPedras;
const vec3 DE_ONDE = vec3(${s6.x.toFixed(4)}, ${s6.y.toFixed(4)}, ${s6.z.toFixed(4)});
float solDaPedra() {
  // As pedras distantes são mais simples que as da foto: a folga cresce com a distância, para não manchar
  float folga = ${t?`0.0`:`${e?`1.2`:`2.4`} + 5.0 * smoothstep(200.0, 700.0, distance(vMundo, cameraPosition))`};
  vec3 q = (matrizPedras * vec4(vMundo + (DE_ONDE + normalize(vFora) * 0.5) * folga, 1.0)).xyz;
  if (q.x < 0.0 || q.y < 0.0 || q.x > 1.0 || q.y > 1.0) return 1.0;
  q.z = clamp(q.z, 0.0, 0.9999);
  ${e?`vec2 p = 0.6 / vec2(textureSize(fotoPedras, 0));
  return 0.2 * (texture(fotoPedras, q) + texture(fotoPedras, vec3(q.xy + p * vec2(1.9, 0.7), q.z)) + texture(fotoPedras, vec3(q.xy + p * vec2(-0.7, 1.9), q.z))
    + texture(fotoPedras, vec3(q.xy + p * vec2(-1.9, -0.7), q.z)) + texture(fotoPedras, vec3(q.xy + p * vec2(0.7, -1.9), q.z)));`:`return step(0.5, texture(fotoPedras, q));`}
}`,l6=20,u6=256,d6=1,f6=class{sol=this.criarFoto();pedras=new o6;branco=new ao({color:`#ffffff`,fog:!1,side:2});preparado=null;uniformes={sombraCorpo:{value:new I},sombraSol:{value:this.sol.alvo.texture},sombraMatrizSol:{value:new B},sombraToque:{value:new gt}};criarFoto(){let e=l6/2,t=new Tf(-10,e,e,-10,1,60);return t.layers.set(d6),{camera:t,alvo:new vt(u6,u6,{generateMipmaps:!0,minFilter:o})}}aplicar(e,t,n,r=!1){e.onBeforeCompile=e=>{Object.assign(e.uniforms,this.uniformes,this.pedras.uniformes,n.uniformes),t||(n3(e),Object.assign(e.uniforms,w3)),r&&n6(e),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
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
${c6(n.macia,t)}
float silhueta(sampler2D foto, mat4 matriz, float h) {
  vec2 uv = (matriz * vec4(vMundo, 1.0)).xy * 0.5 + 0.5;
  if (uv.x < 0.0 || uv.y < 0.0 || uv.x > 1.0 || uv.y > 1.0) return 0.0;
  float r = (0.03 + min(h, 60.0) * 0.016) / ${l6.toFixed(1)};
  float nivel = max(0.0, log2(r * ${u6.toFixed(1)}) - 0.5);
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
}`).replace(`void main() {`,`${n.declaracoes}${t?``:t6}
void main() {`).replace(`#include <opaque_fragment>`,`float solDasPedras = solDaPedra();
 solAqui = solDasPedras * (1.0 - sombraCriatura());
${n.cor}
${t?``:`outgoingLight = comSono(outgoingLight);`}
outgoingLight *= 1.0 - contatoNaSombra(solDasPedras);
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>`sombra-${t?`agua`:`pedra`}-${n.macia}-${r}-${n.chave}`}atualizar(e,t,n,r){this.preparado!==r.grupo&&(this.preparado=r.grupo,r.grupo.traverse(e=>e.layers.enable(d6)));let i=this.uniformes,a=i.sombraCorpo.value.set(n.posicao.x,n.posicao.y,n.posicao.z),o=t.overrideMaterial;t.overrideMaterial=this.branco,this.sol.camera.position.copy(a).addScaledVector(a6,30),this.fotografar(e,t,this.sol,a,i.sombraMatrizSol.value);let s=n.toqueAsa;i.sombraToque.value.set(s.x,s.y,s.z,Math.max(n.pertoAsas[0],n.pertoAsas[1])**2),t.overrideMaterial=o,e.setRenderTarget(null)}fotografar(e,t,n,r,i){n.camera.lookAt(r),n.camera.updateMatrixWorld(),i.multiplyMatrices(n.camera.projectionMatrix,n.camera.matrixWorldInverse),e.setRenderTarget(n.alvo),e.render(t,n.camera)}},p6=20,m6=class{malha;lista=Array.from({length:p6},()=>({x:0,y:0,vx:0,vy:0,t:9,dura:1,tamanho:0}));proxima=0;resto=0;m=new B;aspecto;constructor(e,t){this.aspecto=t,this.malha=new Cs(new Eu(2,2),new fd({uniforms:{imagem:e},transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 q; varying vec2 meio; varying vec2 raio; varying float vida;
void main() {
  q = position.xy;
  vec4 c = instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);
  vida = c.z;
  meio = c.xy * 0.5 + 0.5;
  raio = vec2(instanceMatrix[0][0], instanceMatrix[1][1]);
  gl_Position = vec4(c.xy + q * raio, 0.0, 1.0);
}`,fragmentShader:`uniform sampler2D imagem; varying vec2 q; varying vec2 meio; varying vec2 raio; varying float vida;
void main() {
  // Redonda embaixo, mais fina em cima
  vec2 p = vec2(q.x * (1.0 + 0.35 * max(0.0, q.y)), q.y);
  float r = length(p);
  float a = 1.0 - smoothstep(0.80, 1.0, r);
  if (a < 0.01) discard;
  vec3 cor = textureLod(imagem, clamp(meio - q * raio * (2.2 + 2.5 * r * r), 0.01, 0.99), 1.0).rgb;
  cor *= 1.08 - 0.42 * smoothstep(0.45, 1.0, r) * (0.6 + 0.4 * q.y);
  cor += 0.55 * (1.0 - smoothstep(0.0, 0.24, length(p - vec2(-0.32, 0.38)))) + 0.16 * smoothstep(0.55, 0.9, r) * max(0.0, -q.y);
  gl_FragColor = vec4(cor, a * vida * 0.88);
}`}),p6),this.malha.frustumCulled=!1,this.malha.renderOrder=1;for(let e=0;e<p6;e++)this.malha.setMatrixAt(e,this.m.makeScale(0,0,0))}atualizar(e,t,n,r){if(this.resto=e>.02?this.resto+r*e*6:0,this.resto>=1){this.resto=Math.random()*.5;let e=this.lista[this.proxima++%p6],r=Math.abs(t)>.3?Math.sign(t):Math.random()<.5?-1:1;e.x=r*(.42+Math.random()*.54),e.y=-.8+Math.random()*1.45,e.vx=r*(.02+n*.1),e.vy=-.05-Math.random()*.12,e.t=0,e.dura=1.1+Math.random()*1.1,e.tamanho=.013+Math.random()**2*.04}let i=!1;this.lista.forEach((e,t)=>{e.t+=r;let n=e.t/e.dura;if(n>=1)return void this.malha.setMatrixAt(t,this.m.makeScale(0,0,0));i=!0;let a=Math.min(1,Math.max(0,(n-.2)*2));e.x+=e.vx*a*r,e.y+=e.vy*a*(1+.6*Math.sin(e.t*9+t))*r;let o=Math.min(1,e.t/.07),s=e.tamanho*o*(1+.22*Math.exp(-e.t*12))*(1-.35*n),c=1+a*.3;this.m.makeScale(s/this.aspecto.value/Math.sqrt(c),s*c,1).setPosition(e.x,e.y,o*Math.min(1,(1-n)*3)),this.malha.setMatrixAt(t,this.m)}),this.malha.visible=i,this.malha.instanceMatrix.needsUpdate=!0}limpar(){for(let e of this.lista)e.t=9}},h6=class{bordas=4;gotas;corre=0;alvo;cena=new ir;lente=new Tf(-1,1,1,-1,0,1);tamanho=new F;marcados=new WeakSet;uniformes={imagem:{value:null},passo:{value:new F},sol:{value:new I},aspecto:{value:1},raios:{value:0},corre:{value:0}};constructor(){this.alvo=new vt(4,4,{samples:4,generateMipmaps:!0,minFilter:o,magFilter:a,colorSpace:k}),this.alvo.isXRRenderTarget=!0,this.alvo.texture.internalFormat=`RGBA8`,this.uniformes.imagem.value=this.alvo.texture;let e=new fd({uniforms:this.uniformes,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 u; void main() { u = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:`
varying vec2 u;
uniform sampler2D imagem;
uniform vec2 passo;
uniform vec3 sol;
uniform float aspecto, raios, corre;
float acaso() { return fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453); }
vec3 borrada(float nivel) {
  vec2 p = passo * exp2(nivel) * 0.75;
  return 0.25 * (textureLod(imagem, u + p, nivel).rgb + textureLod(imagem, u - p, nivel).rgb
    + textureLod(imagem, u + vec2(p.x, -p.y), nivel).rgb + textureLod(imagem, u + vec2(-p.x, p.y), nivel).rgb);
}
void main() {
  vec4 pura = texture2D(imagem, u);
  float nitido = 1.0 - pura.a;
  vec3 cor = mix(pura.rgb, borrada(0.4), 0.62 * (1.0 - nitido));
  // Velocidade: a borda da imagem corre para fora, a partir do meio
  vec2 doMeio = u - 0.5;
  float borda = corre * smoothstep(0.30, 0.78, length(doMeio * vec2(min(aspecto, 1.5) * 0.8, 1.0))) * (1.0 - nitido);
  if (borda > 0.01) {
    vec4 soma = vec4(cor, 1.0) * 0.6;
    float solta = acaso() - 0.5;
    for (int i = 1; i <= 5; i++) {
      vec4 c = textureLod(imagem, u - doMeio * (float(i) + solta) * 0.026 * borda, 1.0);
      soma += vec4(c.rgb, 1.0) * c.a; // a criatura não mancha o fundo
    }
    cor = soma.rgb / soma.a;
  }
  // O que é claro transborda para o que está em volta
  vec3 luz = max(borrada(3.0) - 0.74, 0.0) * 0.5 + max(borrada(4.6) - 0.70, 0.0) * 0.6 + max(borrada(6.0) - 0.66, 0.0) * 0.5;
  cor = 1.0 - (1.0 - cor) * (1.0 - clamp(luz * (1.0 - 0.7 * nitido), 0.0, 1.0));
  // Perto do sol, um véu claro cobre até as pedras da frente
  vec2 d = (u - sol.xy) * vec2(aspecto, 1.0);
  cor = mix(cor, vec3(1.0, 0.93, 0.77), sol.z * (1.0 - 0.7 * nitido) * (0.24 * exp(-dot(d, d) * 14.0) + 0.07 * exp(-dot(d, d) * 1.8)));
  // Raios de sol: cada ponto olha na direção do sol e junta a luz que passa entre as pedras do caminho
  if (raios > 0.01) {
    // Só o trecho perto do sol conta: as amostras ficam todas ali. O ruído em trama esconde os degraus
    vec2 passoSol = (u - sol.xy) * min(1.0, 0.42 / max(length(d), 1e-3)) / 10.0;
    vec2 q = sol.xy + passoSol * (0.25 + 0.75 * fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))));
    float junta = 0.0;
    for (int i = 0; i < 10; i++) {
      vec2 s = (q - sol.xy) * vec2(aspecto, 1.0);
      junta += smoothstep(0.62, 0.92, dot(textureLod(imagem, q, 2.0).rgb, vec3(0.4, 0.45, 0.15))) * exp(-dot(s, s) * 12.0); // só o clarão em volta do sol faz raio
      q += passoSol;
    }
    junta = min(1.0, junta * 0.14) * raios * exp(-dot(d, d) * 1.1) * (1.0 - 0.6 * nitido);
    cor = 1.0 - (1.0 - cor) * (1.0 - vec3(1.0, 0.80, 0.50) * junta * 0.42);
  }
  // Escuros mais fechados, claros mais abertos
  cor = mix(cor, cor * cor * (3.0 - 2.0 * cor), 0.32);
  cor += (acaso() - 0.5) / 160.0;
  gl_FragColor = vec4(cor, 1.0);
}`}),t=new wo(new Eu(2,2),e);t.frustumCulled=!1,this.gotas=new m6(this.uniformes.imagem,this.uniformes.aspecto),this.cena.add(t,this.gotas.malha)}manterNitido(e){e.traverse(e=>{let t=e.material;if(!t||Array.isArray(t)||this.marcados.has(t))return;this.marcados.add(t);let n=t.onBeforeCompile,r=t.customProgramCacheKey();t.onBeforeCompile=(e,r)=>{n.call(t,e,r),n3(e,!0),e.uniforms.marcaNitida=t3,e.fragmentShader=e.fragmentShader.replace(`void main() {`,`uniform float marcaNitida;
void main() {`).replace(`#include <dithering_fragment>`,`#include <dithering_fragment>
  gl_FragColor.a = marcaNitida;`)},t.customProgramCacheKey=()=>`nitido-${r}`,t.needsUpdate=!0})}desenhar(e,t,n,r,i=0){e.getDrawingBufferSize(this.tamanho);let[a,o]=[Math.max(2,this.tamanho.x),Math.max(2,this.tamanho.y)];this.alvo.samples!==this.bordas&&(this.alvo.samples=this.bordas,this.alvo.dispose()),(this.alvo.width!==a||this.alvo.height!==o)&&this.alvo.setSize(a,o),this.uniformes.passo.value.set(1/a,1/o),this.uniformes.aspecto.value=a/o,this.uniformes.sol.value.set(r.x*.5+.5,r.y*.5+.5,r.z);let s=Math.max(Math.abs(r.x),Math.abs(r.y));this.uniformes.raios.value=this.bordas<4?0:i*Math.min(1,Math.max(0,(1.5-s)/.5)),this.uniformes.corre.value=this.corre,e.setRenderTarget(this.alvo),t3.value=0,e.render(t,n),t3.value=1,e.setRenderTarget(null),e.render(this.cena,this.lente)}},g6=[{pedra:`teto da caverna`,meio:.5,alto:.12,baixo:.33,solta:7},{pedra:`anfiteatro sul`,meio:.55,alto:.01,baixo:.015,solta:2.5},{pedra:`anfiteatro norte`,meio:.36,alto:.011,baixo:.016,solta:3}];function _6(e,{meio:t,alto:n,baixo:r,solta:i},a,o){let s=[],c=[],l=[],u=e=>(e.x+470)**2+(e.z+360)**2,d=u(e.ponto(t,0))<u(e.ponto(t,.5))?-1:1,f=t=>{let n=Array.from({length:121},(n,r)=>e.ponto(t,.25+d*(r/120*.42-.04))),r=n[0],i=e.ponto(t,d<0?0:.5),a=Math.hypot(i.x-r.x,i.z-r.z),[o,s]=[(i.x-r.x)/a,(i.z-r.z)/a],c=n.map(e=>(e.x-r.x)*o+(e.z-r.z)*s);return{perfil:n,topo:r,dx:o,dz:s,fora:c,beira:Math.max(1,n.findIndex((e,t)=>t>0&&n[t-1].y-e.y>(c[t]-c[t-1])*1.1))}};for(let e=0;e<=a;e++){let l=e/a,u=l*2-1,d=f(t+u*n),[p,m]=[d.perfil[d.beira].y,d.fora[d.beira]],h=r>.1?Math.max(0,(Math.abs(u)-.84)/.16)**1.5:0,[g,_]=[0,0],v=null;for(let e=0;e<=o;e++){let a;if(e<5){let t=d.perfil[Math.round(e/5*d.beira)];a=[t.x,t.y+.7,t.z]}else{let s=(e-5)/(o-5),c=p+.7-(p+1.7)*s**1.25,l=Math.min(1,Math.max(0,(p-c)/(p-52))),d=f(t+u*(n+(r-n)*l*l*(3-2*l))),g=d.perfil.reduce((e,t,n)=>n>=d.beira&&Math.abs(t.y-c)<5?Math.max(e,d.fora[n]):e,0);_=Math.max(_,g+1.2,m+i*(1-Math.exp(-(p-c)/16))*(1-u*u*+(r>.1)));let v=_-h*l*12;a=[d.topo.x+d.dx*v,c,d.topo.z+d.dz*v]}v&&(g+=Math.hypot(a[0]-v[0],a[1]-v[1],a[2]-v[2])),v=a,s.push(...a),c.push(l,0,g)}}let p=o+1,m=e=>new I().fromArray(s,(e*p+Math.round(p*.7))*3),h=m(0).distanceTo(m(a));for(let e=0;e<=a;e++)for(let n=0;n<p;n++)c[(e*p+n)*3+1]=e/a*h+t*90;for(let e=0;e<a;e++)for(let t=0;t<o;t++){let n=e*p+t;l.push(n,n+1,n+p,n+1,n+p+1,n+p)}let g=new ea;return g.setAttribute(`position`,new U(s,3)),g.setAttribute(`jeito`,new U(c,3)),g.setAttribute(`grande`,new U(new Float32Array(s.length/3).fill(h),1)),g.setIndex(l),g.computeBoundingSphere(),g}var v6=e=>g6.map((t,n)=>_6(e.paredoes.find(e=>e.nome===t.pedra),t,n?4:36,n?34:44)),y6=`
float furo() {
  vec2 q = mod(floor(gl_FragCoord.xy / 2.0), 4.0);
  vec2 r = mod(q, 2.0);
  return (4.0 * mod(r.x * 2.0 + r.y * 3.0, 4.0) + mod(floor(q.x / 2.0) * 2.0 + floor(q.y / 2.0) * 3.0, 4.0) + 0.5) / 16.0;
}`,b6=`
${o4}
vec3 comNevoa(vec3 cor, vec3 p) {
  vec3 d = p - cameraPosition;
  float n = clamp((length(d) - 90.0) / 1410.0, 0.0, 1.0);
  return mix(cor, corCeu(normalize(vec3(d.x, max(d.y, 0.0), d.z))), 1.0 - pow(1.0 - n, 1.7));
}`,x6=-566,S6=34,C6=class{passa={value:0};olho=0;fera={value:new I};quedas;constructor(e,t,n){let r=v6(t),i=this.quadros(),a=e=>{let t=this.tintaQueda(e,n),a=new wo(i,this.tintaBruma(e,n));a.frustumCulled=!1,a.renderOrder=.2;let o=new V().add(...r.map(e=>new wo(e,t)),a);return e===`A`?o.add(this.goticulas(r,n)):o};this.quedas=e4.map(a),e.add(...this.quedas)}atualizar(e){let t=Math.min(1,Math.abs(e.x-x6)/S6),n=(e.x-x6)*(this.olho-x6)<0,r=e.y<c2.altura&&Math.abs(e.z-c2.z)<46;this.passa.value=r?n&&t<1?1:1-t*t*(3-2*t):0,this.fera.value.set(e.x,e.y,e.z)}tintaQueda(e,t){let n=e===`A`;return new fd({uniforms:{manchas:t.manchas,tempo:t.tempo,passa:this.passa,fera:this.fera},side:2,transparent:n,depthWrite:!n,vertexShader:`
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
uniform vec3 fera;
${b6}
${y6}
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
  // A abertura acompanha a linha do olho até a fera, com a borda desfiada, e cresce com a chegada dela
  vec3 rumo = normalize(fera - cameraPosition), ate = ponto - cameraPosition;
  float daLinha = length((ate - rumo * dot(ate, rumo)) * vec3(1.0, 1.25, 1.0)) + (largo - 0.5) * 9.0 + (fino - 0.5) * 6.0;
  float abre = passa * (1.0 - smoothstep(15.0 * passa - 7.0, 15.0 * passa + 5.0, daLinha)) * mix(0.72, 0.97, smoothstep(0.62, 0.40, corpo));
  float some = smoothstep(3.0, 13.0, olho) * (1.0 - abre); // encostada na câmera, vira um véu, para não tapar a tela
  vec3 sombra = mix(vec3(0.60, 0.72, 0.76), vec3(0.70, 0.81, 0.83), cai);
  vec3 clara = mix(vec3(1.0, 0.95, 0.86), vec3(0.93, 0.98, 0.98), cai);
  ${n?`vec3 cor = mix(sombra, clara, smoothstep(0.36, 0.62, corpo + 0.06 * cai));
  float alfa = smoothstep(0.0, 0.24, cobre) * 0.95 * mix(1.0, smoothstep(0.0, 7.0, ponto.y), 1.0 - pano) * mix(0.14, 1.0, some);
  if (alfa < 0.01) discard;
  gl_FragColor = vec4(comNevoa(cor, ponto), alfa);`:`float tom = floor(smoothstep(0.36, 0.62, corpo + 0.06 * cai) * 3.0 + 0.5) / 3.0;
  vec3 cor = mix(sombra, clara, tom);
  if (cobre < 0.06 || furo() > mix(0.14, 1.0, some)) discard;
  gl_FragColor = vec4(comNevoa(cor, ponto), 1.0);`}
}`})}goticulas(e,t){let n=new tp;n.setAttribute(`position`,new U([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),n.setIndex([0,1,2,0,2,3]);let[r,i,a]=[[],[],[]],o=()=>Math.random()-.5,s=new yr;e.forEach((e,t)=>{let n=e.attributes.position,c=t?35:45,l=n.count/c,u=Math.floor(l/2)*c,d=new I(n.getX(u+c-1)-n.getX(u),0,n.getZ(u+c-1)-n.getZ(u)).normalize(),f=(l-1)*c+c-1,p=Math.sign((n.getX(f)-n.getX(c-1))*-d.z+(n.getZ(f)-n.getZ(c-1))*d.x);for(let e=0;e<(t?50:520);e++){let u=e%5<3,f=u?c-1:Math.floor(c*(.3+Math.random()*.55)),[m,h]=[Math.random(),e%2==0],g=h?m<.5?m*.3:1-(m-.5)*.3:m,_=Math.min(l-1,Math.floor(g*l))*c+f,v=o()*(t?6:8)+(h?Math.sign(g-.5)*p*(t?2:5):0),y=u?4+Math.random()*(t?7:17):2+Math.random()*5,b=new I(n.getX(_)+d.x+o()*2,u?.1:n.getY(_),n.getZ(_)+d.z+o()*2);r.push(...b.toArray()),i.push(d.x*y-d.z*v,u?7+Math.random()**2*(t?6:12):-6-Math.random()*6,d.z*y+d.x*v),a.push(.2+Math.random()**3*.42,u?1.3+Math.random()*1.3:1.1+Math.random()*.8,Math.random()),s.expandByPoint(b)}}),n.setAttribute(`de`,new hs(new Float32Array(r),3)),n.setAttribute(`rumo`,new hs(new Float32Array(i),3)),n.setAttribute(`jeito`,new hs(new Float32Array(a),3)),n.instanceCount=r.length/3,n.boundingSphere=s.expandByScalar(20).getBoundingSphere(new _i);let c=new wo(n,new fd({uniforms:{tempo:t.tempo},side:2,transparent:!0,depthWrite:!1,vertexShader:`
attribute vec3 de, rumo, jeito; // jeito: tamanho, segundos de vida, começo
uniform float tempo;
varying vec2 u;
varying vec3 ponto;
varying float forca;
void main() {
  float parte = fract(tempo / jeito.y + jeito.z);
  float s = parte * jeito.y;
  vec3 v = rumo - vec3(0.0, 11.0 * s, 0.0);
  vec3 c = de + rumo * s - vec3(0.0, 5.5 * s * s, 0.0);
  vec3 olhar = c - cameraPosition;
  float longe = length(olhar);
  vec3 eixo = normalize(v);
  vec3 lado = normalize(cross(eixo, olhar));
  float tamanho = max(jeito.x, longe * 0.0026) * (1.0 - 0.4 * parte); // de longe ainda se vê um pontinho
  ponto = c + lado * position.x * tamanho + eixo * position.y * tamanho * (1.15 + min(0.9, length(v) * 0.05));
  u = position.xy;
  forca = step(0.0, c.y) * smoothstep(0.0, 0.08, parte) * (1.0 - smoothstep(0.7, 1.0, parte)) * smoothstep(3.0, 9.0, longe) * (1.0 - smoothstep(260.0, 420.0, longe));
  gl_Position = projectionMatrix * viewMatrix * vec4(ponto, 1.0);
}`,fragmentShader:`
varying vec2 u;
varying vec3 ponto;
varying float forca;
${b6}
void main() {
  float r = length(u);
  float alfa = forca * (1.0 - smoothstep(0.72, 1.0, r)) * 0.92;
  if (alfa < 0.01) discard;
  // A mesma cara das gotas da fera: cor de água no meio, borda e alto claros
  vec3 cor = mix(vec3(0.36, 0.64, 0.70), vec3(0.93, 0.98, 1.0), smoothstep(0.1, 0.8, r * 0.7 + u.y * 0.45 + 0.15));
  gl_FragColor = vec4(comNevoa(cor, ponto), alfa);
}`}));return c.renderOrder=.3,c}quadros(){let e=new tp;e.setAttribute(`position`,new U([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),e.setIndex([0,1,2,0,2,3]);let t=u2.flatMap((e,t)=>[[...e,t*.37],[...e,t*.37+.5]]);return e.setAttribute(`centro`,new hs(new Float32Array(t.flatMap(e=>e.slice(0,3))),3)),e.setAttribute(`sopro`,new hs(new Float32Array(t.flatMap(e=>e.slice(3))),4)),e.instanceCount=t.length,e}tintaBruma(e,t){let n=e===`A`;return new fd({uniforms:{manchas:t.manchas,tempo:t.tempo,passa:this.passa},transparent:n,depthWrite:!1,vertexShader:`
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
${b6}
${y6}
void main() {
  float borda = texture2D(manchas, u * 0.16 + vec2(giro, giro * 0.7 - tempo * 0.012)).r;
  float alfa = forca * (1.0 - 0.6 * passa) * smoothstep(1.0, 0.25, length(u) + (borda - 0.5) * 1.1) * smoothstep(0.0, 5.0, ponto.y);
  vec3 cor = comNevoa(mix(vec3(0.80, 0.85, 0.86), vec3(1.0, 0.95, 0.86), 0.5 + 0.5 * u.y * borda), ponto);
  ${n?`if (alfa < 0.004) discard;
  gl_FragColor = vec4(cor, alfa);`:`if (furo() > alfa * 0.6) discard;
  gl_FragColor = vec4(cor, 1.0);`}
}`})}};function w6(e){let[t,n]=[e.x-c2.x,e.z-c2.z],r=Math.hypot(t,n,Math.max(0,e.y-c2.altura));return{ouve:Math.max(0,1-r/330)**2/(1+(r/90)**2),molha:e.y<c2.altura&&Math.abs(n)<42?Math.max(0,1-Math.abs(e.x-x6)/9):0}}var T6=[[-.42,2350,170,620,0],[.4,2450,210,700,1],[-.85,2400,260,980,2],[.86,2350,250,900,0],[-1.4,2450,300,860,1],[1.38,2400,290,1050,2],[-2,2350,280,1e3,0],[1.95,2450,320,840,1],[2.55,2350,300,1080,2],[-2.65,2400,330,920,1],[3.12,2450,270,820,0],[.55,1900,760,620,3],[-.62,1800,690,520,3],[1.5,1700,780,680,3],[-1.7,1750,730,600,3],[2.8,1800,760,700,3]],E6=[[-98,188,-178,96,2],[318,168,-176,116,1],[118,160,-118,58,0],[-330,292,60,115,1],[350,300,330,110,0]];function eb(e,t){let n=0;for(let[r,i,a,o]of E6){let[s,c]=[r-e.x,a-e.z],l=o*.27,u=Math.hypot(Math.hypot(s,c)/(o*.46),(e.y-i-l*.45)/(l*.75)),d=Math.min(1,Math.max(0,(1-u)/.18));d>Math.abs(n)&&(n=s*Math.cos(t)-c*Math.sin(t)<0?-d:d)}return n}var tb=4,[nb,rb]=[256,128],[ib,ab]=[1.2,.6],ob=Math.hypot(yy.x,yy.y,yy.z);function sb(e){let t=311+e*97,n=()=>(t=t*16807%0x7fffffff)/0x7fffffff;for(let e=0;e<5;e++)n();let r=[];if(e===3){for(let e=0;e<9;e++){let e=(n()+n()-1)*.36;r.push({x:e,y:.05+(n()-.5)*.05+e*.05,z:(n()-.5)*.1,r:.09+n()*.1,chato:.13+n()*.08})}return r}let i=(n()-.5)*.3,a=e=>Math.max(0,1-((e-i)/.5)**2);for(let e=0;e<11;e++){let t=-.42+e/10*.84,i=(.055+n()*.03)*(.6+a(t)*.8);r.push({x:t,y:i*.45,z:(n()-.5)*.12,r:i,chato:1})}for(let t=0;t<17;t++){let t=i+(n()+n()-1)*.36,o=a(t)*(.2+e*.025),s=.04+n()*.05;r.push({x:t,y:.03+o*(.35+n()*.65),z:(n()-.5)*.16,r:s,chato:1})}return r}function cb(){let e=new Uint8Array(nb*rb*tb*4);for(let t=0;t<tb;t++){let n=sb(t);for(let r=0;r<rb;r++)for(let i=0;i<nb;i++){let a=((i+.5)/nb-.5)*ib,o=(r+.5)/rb*ab-.06,s=a+.006*Math.sin(o*130+t)+.004*Math.sin(a*210+o*90),c=o+.006*Math.sin(a*120+t*2),l=-1,[u,d,f]=[0,0,0];for(let e of n){let[t,n]=[(s-e.x)/e.r,(c-e.y)/(e.r*e.chato)],r=t*t+n*n;r<1.7&&(f=Math.max(f,1.15-r));let i=e.z+e.r*(r<1?Math.sqrt(1-r):1-r);r<1.7&&i>l&&([l,u,d]=[i,t,n])}let p=(t*rb*nb+r*nb+i)*4,m=Math.min(1,Math.max(0,(o+.025)/.05)),h=Math.min(1,Math.max(0,f/.55));e[p]=Math.max(0,Math.min(255,127.5+u*98)),e[p+1]=Math.max(0,Math.min(255,127.5+d*98)),e[p+3]=255*h*h*(3-2*h)*m}}let t=new ds(e,nb,rb*tb);return t.magFilter=t.minFilter=a,t.needsUpdate=!0,t}var lb=`
const vec3 SOL = vec3(${(yy.x/ob).toFixed(4)}, ${(yy.y/ob).toFixed(4)}, ${(yy.z/ob).toFixed(4)});
${o4}
vec3 corNuvem(vec3 normal, vec3 olhar, float altura, float borda, float luz) {
  float contra = smoothstep(0.45, 0.98, dot(olhar, SOL));
  vec3 ceu = corCeu(olhar);
  vec3 sombra = mix(vec3(0.62, 0.55, 0.66), ceu, 0.45 + 0.25 * contra);
  vec3 clara = mix(vec3(0.98, 0.86, 0.76), vec3(1.0, 0.93, 0.78), contra);
  vec3 cor = mix(sombra, clara, luz);
  cor += vec3(0.30, 0.24, 0.14) * borda * contra;
  // A base se perde na névoa do horizonte
  return mix(cor, ceu, mix(0.62, 0.16, smoothstep(0.0, 0.26, altura)));
}`,ub=`float veu(float d) { return mix(0.22, 1.0, smoothstep(18.0, 85.0, d)) * smoothstep(1.0, 9.0, d); }`,db=class{grupos;alcancaveis;tempo=0;constructor(e){let t=T6.map(e=>({p:this.lugar(e),largura:e[3],forma:e[4]})).sort((e,t)=>t.p.length()-e.p.length()),n=E6.map(([e,t,n,r,i])=>({p:new I(e,t,n),largura:r,forma:i})),r=n.flatMap(({p:e,largura:t,forma:n},r)=>[[0,0,0,1],[.2,.02,.24,.62],[-.24,.03,.12,.56],[.08,.05,-.26,.66],[-.14,0,-.2,.5]].map(([i,a,o,s],c)=>({p:new I(i,a,o).multiplyScalar(t).add(e),largura:t*s,forma:(n+r+c)%3}))),i=e4.map(e=>{let i=e===`A`?this.materialPintado():this.materialFacetado();return e===`A`?[this.pintadas(t,i),this.pintadas(r,i)]:[this.facetadas(t,i),this.facetadas(n,i)]});this.grupos=i.map(([e])=>e),this.alcancaveis=i.map(([,e])=>e),e.add(...i.flat())}centrar(e,t){for(let n of this.grupos)n.position.set(e,0,t)}atualizar(e){this.tempo+=e;for(let e of this.grupos)e.rotation.y=Math.sin(this.tempo*.02)*.05}lugar([e,t,n]){let r=Math.atan2(yy.x,yy.z)+e;return new I(Math.sin(r)*t,n,Math.cos(r)*t)}pintadas(e,t){let n=new tp;n.setAttribute(`position`,new U([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),n.setIndex([0,1,2,0,2,3]),n.setAttribute(`centro`,new hs(new Float32Array(e.flatMap(e=>e.p.toArray())),3)),n.setAttribute(`jeito`,new hs(new Float32Array(e.flatMap(e=>[e.largura,e.forma])),2)),n.instanceCount=e.length;let r=new wo(n,t);return r.frustumCulled=!1,r.renderOrder=-.5,new V().add(r)}materialPintado(){return new fd({uniforms:{pintura:{value:cb()}},transparent:!0,depthWrite:!1,side:2,vertexShader:`
attribute vec3 centro;
attribute vec2 jeito;
varying vec2 u;
varying vec3 ponto, direita;
varying float altura;
void main() {
  vec3 c = (modelMatrix * vec4(centro, 1.0)).xyz;
  vec3 olhar = c - cameraPosition;
  direita = normalize(vec3(-olhar.z, 0.0, olhar.x));
  altura = position.y * ${ab} - 0.06;
  ponto = c + direita * position.x * ${ib/2} * jeito.x + vec3(0.0, altura * jeito.x, 0.0);
  // Meio ponto de folga, para uma nuvem não puxar a vizinha
  u = vec2(position.x * 0.5 + 0.5, (jeito.y + mix(${.5/rb}, ${1-.5/rb}, position.y)) / ${tb.toFixed(1)});
  gl_Position = projectionMatrix * viewMatrix * vec4(ponto, 1.0);
}`,fragmentShader:`
varying vec2 u;
varying vec3 ponto, direita;
varying float altura;
uniform sampler2D pintura;
${lb}
${ub}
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
}`})}materialFacetado(){return new fd({vertexShader:`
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
${lb}
${ub}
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
}`})}facetadas(e,t){let n=new V;for(let r=0;r<tb;r++){let i=sb(r).map(e=>{let t=new Tu(e.r*1.08,1);t.rotateY(e.x*40),t.scale(1,e.chato,.6+e.chato*.4),t.translate(e.x,e.y,e.z);let n=t.attributes.position;for(let e=0;e<n.count;e++)n.setY(e,Math.max(0,n.getY(e)));return t}),a=e.filter(e=>e.forma===r);if(!a.length)continue;let o=new Cs(h4(i),t,a.length);a.forEach((e,t)=>{let{p:n,largura:r}=e,i=new et().setFromAxisAngle(new I(0,1,0),Math.atan2(-n.x,-n.z));o.setMatrixAt(t,new B().compose(n,i,new I(r,r,r)))}),o.computeBoundingSphere(),n.add(o)}return n}},fb=e=>e.match(/^(pedra-mãe|arco entre)/)?`pedra-mãe`:e.match(/^((poente|borda|empilhada|pé do arco) \S+|mirante)/)?.[0]??e,pb=class{grupo=new V;conjuntos=[];constructor(e,t,n,r){let i=e.paredoes.map(e=>[[e],r,f4[t]]),a=new Map;for(let t of e.rochas)a.set(fb(t.nome),[...a.get(fb(t.nome))??[],t]);for(let e of a.values())i.push([e,n,d4[t]]);for(let[e,t,[n,r]]of i){let i=[1,...p4.map(e=>e.detalhe)].map((i,a)=>{let o=new wo(S4(e,[n*i,r*i]),t);return o.visible=a===0,o.matrixAutoUpdate=!1,this.grupo.add(o),o});i[0].geometry.computeBoundingSphere(),this.conjuntos.push({esfera:i[0].geometry.boundingSphere,versoes:i,atual:0})}}get perto(){return this.conjuntos.map(e=>e.versoes[0])}atualizar(e){for(let t of this.conjuntos){let n=t.esfera.center.distanceTo(e)-t.esfera.radius,r=0;p4.forEach((e,i)=>{n>e.metros*(t.atual>i?.9:1)&&(r=i+1)}),r!==t.atual&&(t.versoes[t.atual].visible=!1,t.versoes[r].visible=!0,t.atual=r)}}},mb=130,hb=46,gb=class{malha;u={tempo:{value:0},altura:{value:700},forca:{value:1}};constructor(e){let t=new ea;t.setAttribute(`position`,new U(Array.from({length:390},()=>Math.random()*hb),3));let n=new I(yy.x,yy.y,yy.z).normalize().toArray().map(e=>e.toFixed(4)).join(`, `);this.malha=new cc(t,new fd({uniforms:this.u,transparent:!0,depthWrite:!1,vertexShader:`
uniform float tempo, altura, forca;
varying float v;
void main() {
  float qual = fract(position.x * 7.31 + position.z * 3.17);
  vec3 anda = position + vec3(sin(tempo * 0.5 + qual * 40.0), sin(tempo * 0.35 + qual * 70.0) * 0.7, cos(tempo * 0.4 + qual * 55.0)) * 1.3;
  vec3 meio = mod(anda - cameraPosition, ${hb.toFixed(1)}) - ${(hb/2).toFixed(1)};
  float longe = length(meio);
  gl_Position = projectionMatrix * vec4(mat3(viewMatrix) * meio, 1.0);
  gl_PointSize = clamp(altura * (0.04 + 0.05 * qual) / max(longe, 0.1), 1.5, altura * 0.012);
  float contra = max(0.0, dot(meio / longe, vec3(${n})));
  float pisca = 0.55 + 0.45 * sin(tempo * (1.0 + qual * 1.7) + qual * 90.0);
  v = forca * (0.1 + 0.75 * contra * contra * contra) * pisca * smoothstep(2.5, 6.0, longe) * smoothstep(${(hb/2).toFixed(1)}, ${(hb*.3).toFixed(1)}, longe);
}`,fragmentShader:`varying float v;
void main() { float r = length(gl_PointCoord - 0.5) * 2.0; gl_FragColor = vec4(1.0, 0.86, 0.56, v * (1.0 - smoothstep(0.1, 1.0, r))); }`})),this.malha.frustumCulled=!1,e.add(this.malha)}atualizar(e,t,n){this.u.tempo.value=(this.u.tempo.value+n)%3600,this.u.altura.value=e,this.u.forca.value=t,this.malha.geometry.setDrawRange(0,Math.round(mb*Math.min(1,t)))}},_b=24,vb=class{quadros=new Map;d;a;b;constructor(e,t){let n=Math.hypot(t.x,t.y,t.z),r=this.d={x:t.x/n,y:t.y/n,z:t.z/n},i=Math.hypot(r.x,r.z);this.a={x:-r.z/i,y:0,z:r.x/i},this.b={x:-this.a.z*r.y,y:this.a.z*r.x-this.a.x*r.z,z:this.a.x*r.y};for(let t of e){let[e,n]=[this.u(t.centro),this.v(t.centro)],r=t.raio;for(let i=Math.floor((e-r)/_b);i<=Math.floor((e+r)/_b);i++)for(let e=Math.floor((n-r)/_b);e<=Math.floor((n+r)/_b);e++){let n=i*65536+e,r=this.quadros.get(n);r?r.push(t):this.quadros.set(n,[t])}}}u(e){return e.x*this.a.x+e.y*this.a.y+e.z*this.a.z}v(e){return e.x*this.b.x+e.y*this.b.y+e.z*this.b.z}em(e){let{d:t}=this,n=this.quadros.get(Math.floor(this.u(e)/_b)*65536+Math.floor(this.v(e)/_b));return n?yb(n,e,t):!1}};function yb(e,t,n){for(let r of e){let[e,i,a]=[r.centro.x-t.x,r.centro.y-t.y,r.centro.z-t.z],o=e*n.x+i*n.y+a*n.z;if(o<=0||e*e+i*i+a*a-o*o>=r.raio*r.raio)continue;let s=0,c=1e9;for(let t=0;t<3&&s<=c;t++){let o=r.eixos[t],l=t===0?r.meio.x:t===1?r.meio.y:r.meio.z,u=e*o.x+i*o.y+a*o.z,d=n.x*o.x+n.y*o.y+n.z*o.z||1e-9,[f,p]=[(u-l)/d,(u+l)/d];s=Math.max(s,Math.min(f,p)),c=Math.min(c,Math.max(f,p))}if(s<=c)return!0}return!1}var bb=[[0,1.25,0,.55,`#ffdca0`],[0,.95,1,.75,`#fff0cf`],[0,.52,2,.22,`#ffc9a0`],[.55,.07,3,.16,`#ffd9b8`],[.82,.13,3,.1,`#e8a58c`],[1.18,.05,3,.2,`#fff0cf`],[1.42,.2,3,.08,`#b79ac4`],[1.75,.34,2,.12,`#e8b0a0`]],xb=Math.hypot(yy.x,yy.y,yy.z),Sb={x:yy.x/xb,y:yy.y/xb,z:yy.z/xb},Cb=[[0,0],[.016,0],[-.016,0],[0,.016],[0,-.016]],wb=class{sol=new I;pontos;outras=null;submerso=!1;malha;uniformes={sol:{value:this.sol},aspecto:{value:1},forca:{value:0}};ponto=new I;constructor(e,t){this.pontos=Cb.map(([e,n])=>{let r={x:Sb.x-e*Sb.z,y:Sb.y+n,z:Sb.z+e*Sb.x};return{d:r,pedra:new vb(t,r)}});let n=[],r=[],i=[],a=[];bb.forEach(([e,t,o,s,c],l)=>{let u=parseInt(c.slice(1),16);for(let[a,c]of[[-1,-1],[1,-1],[1,1],[-1,1]])n.push(a,c,0),r.push(e,t,o,s),i.push((u>>16)/255,(u>>8&255)/255,(u&255)/255);a.push(l*4,l*4+1,l*4+2,l*4,l*4+2,l*4+3)});let o=new ea;o.setAttribute(`position`,new U(n,3)),o.setAttribute(`dados`,new U(r,4)),o.setAttribute(`cor`,new U(i,3)),o.setIndex(a);let s=new fd({uniforms:this.uniformes,transparent:!0,depthTest:!0,depthWrite:!1,blending:5,blendSrc:201,blendDst:203,blendSrcAlpha:200,blendDstAlpha:201,vertexShader:`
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
}`});this.malha=new wo(o,s),this.malha.frustumCulled=!1,this.malha.renderOrder=50,e.add(this.malha)}atualizar(e,t,n,r){let i=this.ponto.set(Sb.x,Sb.y,Sb.z).multiplyScalar(1e3).add(e.position);e.updateMatrixWorld();let a=i.clone().applyMatrix4(e.matrixWorldInverse).z<0;i.project(e);let o=Math.max(Math.abs(i.x),Math.abs(i.y)),s=a&&o<1.35&&!this.submerso?this.visivel(e.position,t)*Math.min(1,(1.35-o)/.35):0;this.sol.x=a?i.x:9,this.sol.y=a?i.y:9,this.sol.z+=(s-this.sol.z)*(r>0?1-Math.exp(-r/.09):1),this.uniformes.aspecto.value=e.aspect,this.uniformes.forca.value=n*this.sol.z*(.8+.2*(1-Math.min(1,o))),this.malha.visible=this.uniformes.forca.value>.01}visivel(e,t){let[n,r,i]=[t.x-e.x,t.y-e.y,t.z-e.z];return this.pontos.filter(({d:t,pedra:a})=>{let o=n*t.x+r*t.y+i*t.z;return!(o>0&&n*n+r*r+i*i-o*o<1.1*1.1)&&!(this.outras?yb(this.outras,e,t):a.em(e))}).length/this.pontos.length}},Tb=128;function Eb(){let t=4711,n=()=>(t=t*16807%0x7fffffff)/0x7fffffff,r=(e,t)=>{let r=Array.from({length:e*t},n),i=e=>e*e*(3-2*e);return(n,a)=>{let[o,s]=[n/Tb*e,a/Tb*t],[c,l]=[Math.floor(o),Math.floor(s)],[u,d]=[i(o-c),i(s-l)],f=(n,i)=>r[n%e+i%t*e];return(f(c,l)*(1-u)+f(c+1,l)*u)*(1-d)+(f(c,l+1)*(1-u)+f(c+1,l+1)*u)*d}},[i,s,c]=[r(4,4),r(9,9),r(20,20)],[l,u]=[r(16,2),r(38,4)],[d,f]=[r(44,16),r(64,40)],p=new Uint8Array(65536);for(let e=0;e<Tb;e++)for(let t=0;t<Tb;t++){let n=(e*Tb+t)*4;p[n]=255*(i(t,e)*.55+s(t,e)*.3+c(t,e)*.15),p[n+1]=255*(l(t,e)*.65+u(t,e)*.35),p[n+2]=255*(d(t,e)*.6+f(t,e)*.4),p[n+3]=255}let m=new ds(p,Tb,Tb);return m.wrapS=m.wrapT=e,m.magFilter=a,m.minFilter=o,m.generateMipmaps=!0,m.needsUpdate=!0,m}function e8(){let t=977,n=()=>(t=t*16807%0x7fffffff)/0x7fffffff,r=document.createElement(`canvas`);r.width=r.height=256;let i=r.getContext(`2d`);i.fillStyle=`rgb(140,0,0)`,i.fillRect(0,0,256,256),i.lineCap=i.lineJoin=`round`;let a=(e,t,n)=>{i.strokeStyle=t,i.lineWidth=n;for(let t of[-256,0,256])for(let n of[-256,0,256])i.beginPath(),e.forEach(([e,r],a)=>a?i.lineTo(e+t,r+n):i.moveTo(e+t,r+n)),i.stroke()};for(let e=0;e<420;e++){let[e,t,r]=[n()*256,n()*256,14+n()*44],i=Math.round(95+n()*105);a([[e,t],[e+(n()-.5)*9,t+r]],`rgba(${i},0,0,0.3)`,3+n()*11)}for(let e=0;e<15;e++){let[e,t]=[n()*256,n()*256],r=[[e,t]],i=4+Math.floor(n()*6),o=n()<.1;for(let a=0;a<i;a++)e+=o?8+n()*16:(n()-.5)*22,t+=o?(n()-.5)*14:8+n()*18,r.push([e,t]);a(r.map(([e,t])=>[e+2.2,t+1.6]),`rgba(235,0,0,0.6)`,2.4),a(r,`rgba(18,0,0,0.85)`,1.6+n()*2.2)}i.globalCompositeOperation=`lighter`;for(let e=0;e<90;e++){let[e,t]=[n()*256,n()*256];a([[e,t],[e+(n()-.5)*5,t+8+n()*26]],`rgba(0,${Math.round(70+n()*90)},0,0.7)`,5+n()*13)}let o=new dc(r);return o.wrapS=o.wrapT=e,o}function t8(){let t=1931,n=()=>(t=t*16807%0x7fffffff)/0x7fffffff,r=[1,2,3,5].map(e=>({f:e,a:n()*6.28,b:n()*6.28,g:Math.floor(n()*3)-1})),i=(e,t,n)=>r.reduce((r,i)=>r+Math.sin((e*i.f+t*(i.g+n))*Math.PI*2+i.a*n)*Math.cos((t*i.f-e*i.g)*Math.PI*2+i.b)/i.f,0)/1.6,s=(e,t)=>{let r=Array.from({length:e*t},()=>[n(),n(),n(),n()-.5]);return(n,i)=>{let[a,o]=[n*e,i*t],[s,c]=[Math.floor(a),Math.floor(o)],[l,u,d,f]=[9,9,0,0];for(let n=-1;n<=1;n++)for(let i=-1;i<=1;i++){let p=r[((s+i)%e+e)%e+((c+n)%t+t)%t*e],[m,h]=[s+i+.15+p[0]*.7-a,c+n+.15+p[1]*.7-o],g=Math.abs(m)*.55+Math.hypot(m,h)*.6+h*p[3]*.35;g<l?[u,l,d,f]=[l,g,p[2],m*(p[3]>0?1:-1)+h*.5]:g<u&&(u=g)}return{beira:u-l,tom:d,lado:f}}},[c,l]=[s(5,3),s(11,7)],u=new Uint8Array(262144);for(let e=0;e<256;e++)for(let t=0;t<256;t++){let[n,r]=[t/256,e/256],[a,o]=[n+i(n,r,1)*.018+i(n*4,r*4,2)*.004,r+i(n,r,2)*.03],[s,d]=[c(a,o),l(a,o)],f=i(n,r,3)*.6+.42,p=Math.max(0,1-s.beira/Math.max(.012,.085*f))*Math.min(1,Math.max(0,f*1.6)),m=Math.max(0,1-d.beira/.07)*Math.min(1,Math.max(0,-i(n,r,1)*1.5-.1))*.6,h=.5+(s.tom-.5)*.42+s.lado*.3+((d.tom-.5)*.2+d.lado*.14),g=(e*256+t)*4;u[g]=255*Math.min(1,Math.max(0,h)),u[g+1]=255*Math.min(1,Math.max(p,m)),u[g+3]=255}let d=new ds(u,256,256);return d.wrapS=d.wrapT=e,d.magFilter=a,d.minFilter=o,d.generateMipmaps=!0,d.needsUpdate=!0,d}var n8=[[`falesiaVinho`,6],[`falesiaVermelha`,14],[`falesiaLaranja`,4],[`falesiaCreme`,1.6],[`falesiaVermelha`,7],[`falesiaLaranja`,15],[`nevoa`,2.4],[`falesiaLaranja`,4],[`sombra`,1.3],[`falesiaCreme`,8],[`falesiaLaranja`,5],[`falesiaVermelha`,17],[`falesiaCreme`,2],[`falesiaVinho`,3],[`falesiaLaranja`,12],[`falesiaCreme`,11],[`nevoa`,4],[`falesiaLaranja`,7],[`falesiaVermelha`,5],[`falesiaCreme`,14]],r8=n8.reduce((e,[,t])=>e+t,0);function i8(){let t=document.createElement(`canvas`);t.width=4,t.height=1024;let n=t.getContext(`2d`),r=0;for(let[e,t]of n8)n.fillStyle=E2[e],n.fillRect(0,1024-(r+t)/r8*1024,4,t/r8*1024+1),r+=t;for(let e=0;e<90;e++){let t=Math.abs(Math.sin(e*91.7)*43758.5)%1;n.fillStyle=e%3?`rgba(70,25,30,${.05+t*.13})`:`rgba(255,226,180,${.05+t*.12})`,n.fillRect(0,Math.abs(Math.sin(e*47.3+1)*24634.6)%1*1024,4,2+t*9)}let i=new dc(t);return i.colorSpace=k,i.wrapS=i.wrapT=e,i}var a8=1700;function o8(e){let t=a8/512,n=new Float32Array(262144).fill(30),r=(e,r,i,a)=>{let o=e=>[Math.max(0,Math.floor((e-i)/t+256)),Math.min(511,Math.ceil((e+i)/t+256))],[s,c]=o(e),[l,u]=o(r);for(let e=l;e<=u;e++)for(let r=s;r<=c;r++){let i=e*512+r;n[i]=Math.min(n[i],a((r+.5-256)*t,(e+.5-256)*t))}};for(let t of[...e.paredoes,...e.rochas].flatMap(_y)){let e=t.reduce((e,t)=>e+t.x,0)/t.length,n=t.reduce((e,t)=>e+t.z,0)/t.length;r(e,n,Math.max(...t.map(t=>Math.hypot(t.x-e,t.z-n)))+30,(e,n)=>{let[r,i]=[1e9,!1];return t.forEach((a,o)=>{let s=t[(o+1)%t.length],[c,l]=[s.x-a.x,s.z-a.z],u=Math.min(1,Math.max(0,((e-a.x)*c+(n-a.z)*l)/(c*c+l*l||1)));r=Math.min(r,Math.hypot(e-a.x-c*u,n-a.z-l*u)),a.z>n!=s.z>n&&e<a.x+c*(n-a.z)/l&&(i=!i)}),i?0:r})}let i=new Uint8Array(1048576);n.forEach((e,t)=>i.fill(Math.min(255,e/30*255),t*4,t*4+4));let o=new ds(i,512,512);return o.magFilter=o.minFilter=a,o.needsUpdate=!0,o}var s8=18,c8=class{malha;feito=new I(1/0,0,0);m=new B;tamanho=new I;lugares;alcance;constructor(e,t,n,r){this.lugares=n,this.alcance=r,this.malha=new Cs(e,t,n.length),n.forEach((e,t)=>this.malha.setMatrixAt(t,e)),this.malha.computeBoundingSphere()}atualizar(e){if(this.feito.distanceTo(e)<s8)return;this.feito.copy(e);let t=0;for(let n of this.lugares){let r=n.elements,i=Math.hypot(r[12]-e.x,r[13]-e.y,r[14]-e.z);if(i>this.alcance)continue;let a=Math.min(1,(1-i/this.alcance)*5+.05);this.malha.setMatrixAt(t++,a<1?this.m.copy(n).scale(this.tamanho.setScalar(a)):n)}this.malha.count=t,this.malha.instanceMatrix.needsUpdate=!0}},l8=(e,t,n)=>new I(e,t,n),u8=Math.PI*2,d8=e=>()=>(e=e*16807%0x7fffffff)/0x7fffffff,f8=class{pos=[];normais=[];cores=[];tri(e,t,n){e.forEach((e,r)=>{this.pos.push(e.x,e.y,e.z),this.normais.push(...n(e).normalize().toArray()),this.cores.push(...t[r].toArray())})}pronta(){let e=new ea;return e.setAttribute(`position`,new U(this.pos,3)),e.setAttribute(`normal`,new U(this.normais,3)),e.setAttribute(`color`,new U(this.cores,3)),e}},p8=e=>new H(e);function m8(e=!1){let t=new f8,n=d8(31),[r,i]=e?[4,1]:[6,9],a=e=>.0165-.006*e+.006*Math.exp(-e*14),[o,s,c]=[p8(`#a08c74`),p8(`#5d4a3c`),p8(`#6f5e4e`)];for(let e=0;e<i;e++)for(let n=0;n<r;n++){let l=(e,t)=>l8(Math.cos(e/r*u8)*a(t),t*.8,Math.sin(e/r*u8)*a(t)),u=(e,t)=>((Math.round(e)+Math.round(t*i)*2)%3==0&&t<.62?s:o).clone().lerp(c,Math.max(0,t-.6)*2),[d,f]=[e/i,(e+1)/i],p=e=>l8(e.x,0,e.z);t.tri([l(n,d),l(n,f),l(n+1,d)],[u(n,d),u(n,f),u(n+1,d)],p),t.tri([l(n+1,d),l(n,f),l(n+1,f)],[u(n+1,d),u(n,f),u(n+1,f)],p)}let l=l8(0,.8,0),u=e=>e.clone().sub(l8(0,.79,0)).add(l8(0,.03,0)),d=(r,i,a,o,s,c,d,f,p=0)=>{let m=new I().crossVectors(r,l8(0,1,0)).normalize();m.lengthSq()<.5&&m.set(1,0,0),m.applyAxisAngle(r,p);let h=new I().crossVectors(m,r).normalize(),g=l.clone().addScaledVector(r,i);if(!e){let e=m.clone().multiplyScalar(.0022);t.tri([l.clone().sub(e),l.clone().add(e),g],[d,d,d],u)}let _=(e,t,n)=>{let i=(e/o-.5)*s;return g.clone().addScaledVector(r,Math.cos(i)*t).addScaledVector(m,Math.sin(i)*t).addScaledVector(h,n).add(l8(0,-c*t*t*6,0))};for(let e=0;e<o;e++){let r=a*(1-.22*Math.abs((e+.5)/o-.5)*2)*(.92+n()*.14),[i,s,c]=[_(e,r*.56,-.004),_(e+.5,r*.5,.006),_(e+1,r*.56,-.004)],l=_(e+.5,r,-.004),p=d.clone().lerp(f,.55),m=p.clone().multiplyScalar(.74);t.tri([g,i,s],[d,m,p],u),t.tri([g,s,c],[d,p,m],u),t.tri([i,l,s],[m,f,p],u),t.tri([s,l,c],[p,f,m],u)}},f=[p8(`#2f4a30`),p8(`#3f6239`),p8(`#2f4a30`)];for(let e=0;e<5;e++){let n=(e,t,n)=>l8(Math.cos(e/5*u8)*n,.8+t,Math.sin(e/5*u8)*n);t.tri([n(e,0,.066),n(e,.07,0),n(e+1,0,.066)],f,u),t.tri([n(e,0,.066),n(e+1,0,.066),n(e,-.06,0)],f,u)}let p=e?5:9;for(let t=0;t<p;t++){let r=t/p*u8+n()*.5,i=-.95-n()*1.1;d(l8(Math.cos(r),i,Math.sin(r)).normalize(),.04+n()*.03,.105+n()*.04,e?2:3,.95,.5,p8(`#6b4c30`),p8(t%3?`#a9814c`:`#8a6238`))}let m=e?13:21;for(let t=0;t<m;t++){let r=t/(m-1),i=.96-r*1.42,a=t*2.39996+n()*.3,o=Math.sqrt(Math.max(.02,1-i*i)),s=p8(`#5f9150`).lerp(p8(`#93b257`),Math.max(0,.75-r)*(.5+n()*.5)).lerp(p8(`#8f8248`),r>.8?.45:0);d(l8(Math.cos(a)*o,i,Math.sin(a)*o).normalize(),.054+n()*.022,.114+n()*.02,e?4:6,2.3,.1+r*.42,s.clone().multiplyScalar(.62),s.clone().lerp(p8(`#d3dd9c`),.4),(t%2?1:-1)*(.5+n()*.9))}return t.pronta()}function h8(){let e=new f8,t=d8(77),[n,r,i,a]=[p8(`#2f3a24`),p8(`#66753a`),p8(`#a3a75a`),p8(`#b08a4a`)],o=e=>l8(e.x,e.y*1.2+.25,e.z);for(let s=0;s<48;s++){let c=1-(s+.5)/48*1.02,l=s*2.39996,u=Math.sqrt(Math.max(0,1-c*c)),d=.86+.2*Math.sin(l*3+1)*u,f=l8(Math.cos(l)*u,Math.max(.04,c),Math.sin(l)*u).multiplyScalar(d),p=l8(f.x,f.y+.35,f.z).normalize(),m=new I().crossVectors(p,l8(t()-.5,1,t()-.5)).normalize().multiplyScalar(.15+t()*.06),h=f.clone().multiplyScalar(.5),g=f.clone().addScaledVector(p,.14+t()*.16),_=f.clone().multiplyScalar(.9),v=r.clone().lerp(s%7==3?a:i,.25+.75*Math.max(0,c));e.tri([h,_.clone().sub(m),g],[n,r,v],o),e.tri([h,g,_.clone().add(m)],[n,v,r.clone().multiplyScalar(.8)],o)}return e.pronta()}function g8(){let e=new f8,[t,n,r]=[p8(`#56795a`),p8(`#a3bd80`),p8(`#cfd092`)],i=(i,a)=>{let o=e=>{let t=i[e],n=i[Math.min(i.length-1,e+1)].clone().sub(i[Math.max(0,e-1)]).normalize(),r=new I().crossVectors(n,l8(.3,.1,1)).normalize(),o=new I().crossVectors(n,r),s=e===i.length-1?.15:e===i.length-2?.92:1;return Array.from({length:10},(e,n)=>{let i=n/10*u8,c=a*s*(n%2?.66:1.12);return t.clone().addScaledVector(r,Math.cos(i)*c).addScaledVector(o,Math.sin(i)*c)})};for(let a=0;a+1<i.length;a++){let[s,c]=[o(a),o(a+1)],l=e=>e.clone().sub(i[a].clone().lerp(i[a+1],.5)).multiply(l8(1,.4,1)),u=(e,a)=>(e%2?t:n).clone().lerp(r,a===i.length-1?.6:0);for(let t=0;t<10;t++){let n=(t+1)%10;e.tri([s[t],c[t],s[n]],[u(t,a),u(t,a+1),u(n,a)],l),e.tri([s[n],c[t],c[n]],[u(n,a),u(t,a+1),u(n,a+1)],l)}}};i([l8(0,-.05,0),l8(.01,.45,0),l8(0,.93,.01),l8(0,1,.01)],.058);for(let[e,t,n,r]of[[.4,.3,.88,.19],[2.6,.4,.78,.17],[4.4,.24,.66,.2]]){let a=(t,n)=>l8(Math.cos(e)*t,n,Math.sin(e)*t);i([a(.02,t),a(r*.8,t+.05),a(r,t+.16),a(r,n-.05),a(r,n)],.043)}return e.pronta()}function _8(){let e=new f8,t=d8(9),[n,r,i,a]=[p8(`#5a5c34`),p8(`#a59a50`),p8(`#e0b465`),p8(`#ffd99a`)],o=e=>l8(e.x*.6,.55+e.y,e.z*.6);for(let s=0;s<19;s++){let c=s*2.39996,l=Math.sqrt(s/19)*.34,u=.5+t()*.5,d=.16+t()*.3,[f,p]=[Math.cos(c),Math.sin(c)],m=l8(f*l,-.05,p*l),h=m.clone().add(l8(f*d*.35,u*.62,p*d*.35)),g=m.clone().add(l8(f*d,u,p*d)),_=l8(-p,0,f).multiplyScalar(.03);if(e.tri([m.clone().sub(_),m.clone().add(_),h],[n,n,r],o),s%3)e.tri([h.clone().sub(_),h.clone().add(_),g],[r,r,i],o);else{let t=_.clone().multiplyScalar(1.7),n=g.clone().add(l8(f*.06,.13,p*.06));e.tri([h,g.clone().sub(t),g.clone().add(t)],[r,i,i],o),e.tri([g.clone().sub(t),n,g.clone().add(t)],[i,a,i],o)}}return e.pronta()}var v8=Math.hypot(yy.x,yy.y,yy.z),y8=Math.hypot(yy.x,yy.z),b8=`vec2(${(yy.x/y8).toFixed(4)}, ${(yy.z/y8).toFixed(4)})`,x8=e=>e.toFixed(1),S8=`
uniform sampler2D manchas, camadas, margem, rocha, placas;
uniform float tempo;
vec3 faceDaPedra() {
  vec3 n = normalize(cross(dFdx(vMundo), dFdy(vMundo)));
  return dot(n, cameraPosition - vMundo) < 0.0 ? -n : n;
}
// 1 dentro da caverna, 0 fora. Nas duas bocas a luz do dia entra um pouco.
float naCaverna() {
  return smoothstep(${x8(-l2.boca-2)}, ${x8(-l2.boca+18)}, -vMundo.x) * (1.0 - smoothstep(${x8(-l2.saida-24)}, ${x8(-l2.saida)}, -vMundo.x))
    * (1.0 - smoothstep(${x8(l2.meia+6)}, ${x8(l2.meia+14)}, abs(vMundo.z - ${x8(l2.z)} - ${l2.entorta.toFixed(3)} * (${x8(l2.boca)} - vMundo.x)))) * (1.0 - smoothstep(${x8(l2.altura+8)}, ${x8(l2.altura+16)}, vMundo.y));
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
  vec3 sombra = mix(base * 0.72, ${n4(`sombra`)} * (0.4 + 1.1 * dot(base, vec3(0.3333))), 0.42);
  return mix(sombra, base * vec3(1.16, 1.05, 0.92), luz * mix(0.18, 1.0, solAqui));
}
const vec3 LUZ = vec3(${a6.toArray().map(e=>e.toFixed(4)).join(`, `)}); // a mesma luz que faz as sombras
const vec3 SOL = vec3(${(yy.x/v8).toFixed(4)}, ${(yy.y/v8).toFixed(4)}, ${(yy.z/v8).toFixed(4)});
vec2 pintura(vec3 n, float escala) {
  float lado = smoothstep(0.35, 0.65, abs(n.x) / (abs(n.x) + abs(n.z) + 0.001));
  return mix(texture2D(rocha, vMundo.xy * escala).rg, texture2D(rocha, vMundo.zy * escala * 1.17 + vec2(0.37, 0.61)).rg, lado);
}
// Estilo A: sombra funda, lado do sol estourado e um fio de luz na borda de quem está contra o sol.
vec3 contraluz(vec3 base, vec3 n, vec3 forma, float cheia) {
  float luz = smoothstep(-0.30, 0.62, dot(n, LUZ)) * mix(0.16, 1.0, solAqui);
  vec3 sombra = mix(base * 0.40, ${n4(`sombra`)} * (0.16 + 0.75 * dot(base, vec3(0.3333))), 0.55);
  vec3 olhar = normalize(cameraPosition - vMundo);
  float contra = smoothstep(0.1, 0.95, dot(-olhar, SOL));
  sombra *= 1.0 - 0.42 * contra; // contra o sol, a pedra vira silhueta
  float fio = pow(1.0 - clamp(dot(forma, olhar), 0.0, 1.0), 3.0) * contra * smoothstep(-0.5, 0.4, dot(forma, SOL))
    * mix(0.12, 1.0, solAqui); // coberta por outra pedra, a borda também perde o sol
  return mix(sombra, base * vec3(1.55, 1.34, 1.08), luz) + ${n4(`sol`)} * fio * cheia;
}
`,C8=e=>({manchas:e.manchas,camadas:e.camadas,margem:e.margem,rocha:e.rocha,placas:e.placas,tempo:e.tempo});function w8(e,t,n){let r=e===`A`,i=`
  float onda = sin(vMundo.x * 0.043 + vMundo.y * 0.05) * 1.5 + sin(vMundo.z * 0.057 - vMundo.y * 0.08) * 1.3 + sin((vMundo.x + vMundo.z) * 0.11) * 0.5;
  float nivel = vMundo.y + onda${r?` + (naParede(n, vec2(0.035, 0.03)).b - 0.5) * 0.5`:``};
  vec3 base = texture2D(camadas, vec2(0.5, nivel / ${r8.toFixed(2)})).rgb;`,a=`
  vec3 base = ${n4(`granito`)};
  float risco = naParede(n, vec2(0.021, 0.0075)).g;
  float mancha = naParede(n, vec2(0.012, 0.008)).r;
  // De longe os riscos se acalmam, para as pedras de perto se destacarem das montanhas.
  float calma = 1.0 - 0.65 * smoothstep(350.0, 1000.0, distance(vMundo, cameraPosition));
  base = mix(base, base * vec3(0.55, 0.47, 0.56), calma * ${r?`smoothstep(0.52, 0.78, risco) * 0.9`:`smoothstep(0.60, 0.635, risco) * 0.62`});
  base = mix(base, ${n4(`falesiaCreme`)}, ${r?`smoothstep(0.5, 0.8, mancha) * 0.45`:`smoothstep(0.58, 0.60, mancha) * 0.15`});`;return{chave:`${e}-${t?`falesia`:`granito`}`,uniformes:C8(n),declaracoes:S8,macia:e===`A`,cor:`{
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
  base = mix(base, ${n4(`caatinga`)} * (0.35 + 0.75 * tinta), musgo);`:``}
  float verde = smoothstep(${r?`0.55, 0.85`:`0.68, 0.74`}, face.y${r?` + (texture2D(manchas, vMundo.xz * 0.05).r - 0.5) * 0.5`:``}) * smoothstep(9.0, 13.0, vMundo.y);
  base = mix(base, ${n4(`caatinga`)}${r?` * (0.7 + 0.6 * texture2D(manchas, vMundo.xz * 0.06).b)`:``}, verde);
  float luz = smoothstep(-0.7, 0.7, dot(n, LUZ));
  // O pé da pedra é mais escuro e molhado: ajuda a ver onde a água começa.
  base *= mix(0.78, 1.0, smoothstep(0.0, 26.0, vMundo.y)) * mix(0.62, 1.0, smoothstep(${r?`0.4, 2.6`:`1.3, 1.5`}, vMundo.y));
  outgoingLight = ${r?t?`mix(contraluz(base, n, forma, 0.3), iluminar(base, luz), 0.45)`:`contraluz(base, n, forma, 0.9)`:`iluminar(base, luz)`}; // na falésia, sombra mais clara: as faixas aparecem até contra o sol
  ${t?`float escuro = naCaverna();
  if (escuro > 0.0) outgoingLight = mix(outgoingLight, base * vec3(0.12, 0.15, 0.20) + ${n4(`aguaRasa`)} * ondinhas(vMundo.xz + vMundo.y) * ${r?`0.11`:`0.10`} * (1.0 - smoothstep(2.0, 40.0, vMundo.y)), escuro);`:``}
}`}}function T8(e,t){let n=e===`A`;return{chave:`${e}-rocha`,uniformes:C8(t),declaracoes:S8,macia:e===`A`,cor:`{
  vec3 n = normalize(${n?`vFora`:`mix(normalize(vFora), faceDaPedra(), 0.45)`});
  vec3 base = ${n4(`granito`)} * vec3(1.04, 1.0, 0.98);
  float larga = naParede(n, vec2(0.0055, 0.0016)).r;
  float escorre = naParede(n, vec2(0.0105, 0.0024)).g;
  float calma = 0.9 + 0.2 * naParede(n, vec2(0.013, 0.011)).b;
  base *= ${n?`calma`:`mix(1.0, calma, 0.5)`};
  base = mix(base, base * vec3(0.66, 0.56, 0.66), smoothstep(${n?`0.46, 0.70`:`0.49, 0.62`}, larga) * ${n?`0.8`:`0.6`});
  base = mix(base, base * vec3(0.62, 0.53, 0.63), smoothstep(${n?`0.50, 0.74`:`0.53, 0.64`}, escorre) * 0.42);
  base = mix(base, ${n4(`falesiaCreme`)}, smoothstep(${n?`0.50, 0.30`:`0.40, 0.34`}, larga) * 0.22);
  float areia = step(0.5, diffuseColor.g);
  float distante = distance(vMundo, cameraPosition);
  // Manchas escuras em pé, onde a água escorre
  float molhada = naParede(n, vec2(0.0135, 0.0019)).r;
  base = mix(base, base * vec3(0.46, 0.41, 0.50), smoothstep(${n?`0.56, 0.72`:`0.60, 0.65`}, molhada) * 0.75);
  // Ferrugem: o ferro do granito escorre em ocre, quase sempre ao lado do escuro
  float ferrugem = smoothstep(0.42, 0.56, molhada) * (1.0 - smoothstep(0.58, 0.68, molhada)) * smoothstep(0.42, 0.62, escorre + (calma - 1.0));
  base = mix(base, ${n4(`falesiaLaranja`)} * vec3(0.98, 0.95, 0.80), ferrugem * 0.5);
  // Grão de granito: cristais claros e escuros. De longe, some antes de faiscar.
  float graoPerto = 1.0 - smoothstep(${n?`90.0, 260.0`:`50.0, 150.0`}, distante);
  float grao = naParede(n, vec2(0.17, 0.23)).b;
  float miudo = naParede(n.zyx, vec2(0.43, 0.39)).b;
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
  vec3 capim = mix(${n4(`caatinga`)}, vec3(0.42, 0.29, 0.10), smoothstep(0.50, 0.68, texture2D(manchas, vMundo.xz * 0.021 + 0.3).r) * 0.75);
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
}`}}function E8(e,t){let n=e===`A`;return{chave:`${e}-mata`,uniformes:C8(t),declaracoes:S8,macia:e===`A`,cor:`{
  vec3 n = normalize(${n?`vFora`:`mix(normalize(vFora), faceDaPedra(), 0.7)`});
  vec3 base = diffuseColor.rgb${n?` * (0.65 + 0.7 * naParede(n, vec2(0.16, 0.16)).b)`:``};
  outgoingLight = ${n?`contraluz(base * 0.8, n, n, 0.5)`:`iluminar(base, smoothstep(-0.6, 0.8, dot(n, LUZ)))`};
}`}}function ex(e,t){let n=e===`A`;return{chave:`${e}`,uniformes:C8(t),declaracoes:S8,macia:e===`A`,cor:`{
  vec2 p = vMundo.xz;
  vec3 olhar = vMundo - cameraPosition;
  float longe = length(olhar);
  olhar /= longe;
  float corrente = texture2D(manchas, p * 0.0065 + vec2(tempo * 0.0011, tempo * 0.0007)).r * 0.62
                 + texture2D(manchas, p * 0.017 - vec2(tempo * 0.0017, tempo * 0.0006)).r * 0.38;
  float pedra = texture2D(margem, p / ${a8.toFixed(1)} + 0.5).r;
  float dentro = step(max(abs(p.x), abs(p.y)), ${(a8/2).toFixed(1)});
  pedra = mix(1.0, pedra, dentro);
  // Manchas claras e escuras, e raso em volta das pedras
  float claro = ${n?`smoothstep(0.508, 0.533, corrente) * 0.36 + smoothstep(0.594, 0.614, corrente) * 0.22`:`smoothstep(0.515, 0.53, corrente) * 0.34 + smoothstep(0.60, 0.612, corrente) * 0.2`};
  claro = max(claro, ${n?`(1.0 - smoothstep(0.23, 0.29, pedra + (corrente - 0.5) * 0.35)) * 0.82 + (1.0 - smoothstep(0.0, 0.2, pedra)) * 0.25`:`(1.0 - smoothstep(0.24, 0.26, pedra + (corrente - 0.5) * 0.3)) * 0.7`});
  // Na sombra as manchas quase somem: a sombra vira uma forma só, sem outras escuras cruzando com ela
  ${n?`claro = mix(mix(claro, 0.2, 0.65), claro, solAqui);`:``}
  vec3 cor = mix(${n4(`aguaFunda`)}, ${n4(`aguaRasa`)}, claro);
  ${n?`cor *= 0.80 + 0.26 * texture2D(manchas, p * 0.045).b;`:``}
  // Água funda: mais escura, com a beira irregular
  float funda = 0.0;
  ${o2.map(([e,t,n])=>`funda = max(funda, 1.0 - smoothstep(${x8(n*.45)}, ${x8(n*1.1)}, distance(p, vec2(${x8(e)}, ${x8(t)})) + (corrente - 0.5) * ${x8(n*.9)}));`).join(`
  `)}
  cor = mix(cor, cor * vec3(0.34, 0.52, 0.62), ${n?`funda`:`step(0.5, funda)`} * 0.75);
  // Mancha roxa em volta das pedras, no lugar do reflexo de verdade
  float reflexo = ${n?`1.0 - smoothstep(0.15, 0.95, pedra + (corrente - 0.5) * 0.9)`:`1.0 - smoothstep(0.66, 0.69, pedra + (corrente - 0.5) * 0.8)`};
  cor = mix(cor, ${n4(`sombra`)} * 0.55, reflexo * ${n?`0.42 * solAqui`:`0.30`} * smoothstep(0.02, 0.2, pedra));
  // De longe e rente, a água devolve a cor do céu
  float raso = pow(1.0 - abs(olhar.y), 5.0);
  vec3 ceu = pow(corCeu(normalize(vec3(olhar.x, abs(olhar.y) * 0.6 + 0.02, olhar.z))), vec3(2.2));
  vec2 frente = normalize(olhar.xz);
  float eixo = max(0.0, dot(frente, ${b8}));
  // Na direção do sol, o A guarda o reflexo inteiro: é o que faz o caminho dourado. Para os lados, a água mostra a própria cor
  cor = mix(cor, ceu, raso * ${n?`mix(0.55, 0.88, pow(eixo, 24.0))`:`0.5`});
  // Caminho do sol, em riscos deitados
  float risco = texture2D(manchas, vec2(p.x * 0.012 + tempo * 0.004, p.y * 0.05 - tempo * 0.006)).r;
  cor *= mix(vec3(0.50, 0.52, 0.66), vec3(1.0), solAqui); // sombra das pedras na água
  float brilho = (0.25 + 0.75 * solAqui) * pow(eixo, ${n?`45.0`:`90.0`}) * smoothstep(0.0, 0.5, raso + 0.25) * ${n?`smoothstep(0.42, 0.72, risco)`:`smoothstep(0.545, 0.565, risco)`};
  cor = mix(cor, ${n4(`sol`)}, brilho * 0.85);
  // Espuma na beira da pedra
  float onda = max(0.015, 0.05 + 0.022 * sin(tempo * 0.9 + p.x * 0.09 + p.y * 0.07) + (corrente - 0.5) * 0.14);
  float espuma = ${n?`(1.0 - smoothstep(onda * 0.3, onda * 1.7, pedra)) * 0.75`:`1.0 - smoothstep(onda, onda + 0.012, pedra)`};
  cor = mix(cor, ${n4(`falesiaCreme`)}, clamp(espuma, 0.0, 1.0) * 0.9);
  // Poço da cachoeira: espuma batida e anéis que se abrem
  vec2 poco = (p - vec2(${x8(c2.x+2)}, ${x8(c2.z)})) * vec2(1.25, 0.5);
  float ateQueda = length(poco);
  if (ateQueda < 75.0) {
    float batida = texture2D(manchas, p * 0.05 + vec2(-tempo * 0.09, tempo * 0.03)).r * 0.6 + texture2D(manchas, p * 0.11 - vec2(tempo * 0.13, 0.0)).r * 0.4;
    float branco = smoothstep(34.0, 9.0, ateQueda + (batida - 0.5) * 40.0);
    float anel = sin(ateQueda * 0.62 - tempo * 2.6 + batida * 13.0) * 0.5 + 0.5;
    branco = max(branco, ${n?`smoothstep(0.70, 1.0, anel) * smoothstep(0.42, 0.62, corrente) * 0.42`:`step(0.86, anel) * step(0.5, corrente) * 0.4`} * smoothstep(75.0, 20.0, ateQueda));
    cor = mix(cor, vec3(0.80, 0.88, 0.86), ${n?`branco`:`floor(branco * 3.0 + 0.5) / 3.0`} * 0.9);
  }
  cor = mix(cor, cor * vec3(0.20, 0.33, 0.40) + ${n4(`aguaRasa`)} * 0.10 * ondinhas(p), naCaverna());
  outgoingLight = cor;
}`}}var tx=420,nx=420;function rx(){let e=new ml;return e.moveTo(-.5,-.5),e.quadraticCurveTo(0,1.1,.5,-.5),e.quadraticCurveTo(0,.1,-.5,-.5),new td(e,6).rotateX(-Math.PI/2)}var ix=class{pedreiras;aguas=[];marcas;sombra=new f6;comSombra=[];solNoCorpo;solDaqui;pontos=[];m=new B;nevoa=new rr(`#ffffff`,60,1750);texturas;pixelado=!1;tremorFormas=!0;filme=new h6;serrilhado=null;reflexo;nuvens;poeira;reduzir=!1;cachoeira;canteiros=[];cena;soDaqui=[];naBaia=!0;constructor(e,t){this.cena=e,l4(),e.fog=this.nevoa,e.add(u4()),e.add(new ff(`#c3d6ee`,`#8d8478`,2.3));let n=new ep(`#ffc98a`,3);n.position.copy(a6),e.add(n),this.solNoCorpo=n,this.solDaqui=new vb(t.pedras,a6),this.texturas={manchas:{value:Eb()},camadas:{value:i8()},margem:{value:o8(t)},rocha:{value:e8()},placas:{value:t8()},tempo:{value:0}},this.reflexo=new wb(e,t.pedras),this.nuvens=new db(e),this.poeira=new gb(e),this.cachoeira=new C6(e,t,this.texturas);let r=this.plantar(t);this.pedreiras=e4.map(e=>this.montar(e,t,r)),this.soDaqui.push(...this.cachoeira.quedas,...this.nuvens.alcancaveis);let i=rx();this.marcas=new Cs(i,new ao({color:`#a9d0c4`}),tx),this.marcas.frustumCulled=!1,e.add(this.marcas);for(let e=0;e<tx;e++)this.pontos.push({x:Math.random()*nx,z:Math.random()*nx,l:1.5+Math.random()*5});c4(this.nevoa,`A`)}mostrar(e){this.naBaia=e;for(let t of this.soDaqui)t.visible=e;e&&this.nuvens.centrar(0,0)}materialComSombra(e){let t=new ao;return this.sombra.aplicar(t,!1,e),t}set pedrasDaPista(e){this.reflexo.outras=e}set submersa(e){this.reflexo.submerso=e}aquecer(e,t,n,r){this.sombra.pedras.fotografar(e,[...this.pedreiras[0].perto,...this.comSombra],r),this.filme.manterNitido(n.grupo);let i=[];this.cena.traverse(e=>{i.push([e,e.visible,e.frustumCulled]),e.visible=!0,e.frustumCulled=!1}),this.filme.desenhar(e,this.cena,t,this.reflexo.sol);for(let[e,t,n]of i)[e.visible,e.frustumCulled]=[t,n]}get gotasNaLente(){return this.filme.gotas}set corre(e){this.filme.corre=e}set bordas(e){this.filme.bordas=e}manterNitido(e){this.filme.manterNitido(e)}desenhar(e,t,n,r,i){if(this.naBaia){this.cachoeira.olho=t.position.x;for(let e of this.pedreiras)e.atualizar(t.position);for(let e of this.canteiros)e.atualizar(t.position)}this.reflexo.atualizar(t,n.posicao,this.pixelado?r:r*.55,i),this.pixelado?(this.serrilhado??=new r3).desenhar(e,this.cena,t,this.tremorFormas):this.filme.desenhar(e,this.cena,t,this.reflexo.sol,r)}plantar(e){let t=new _v(e.pedras),n=iv(),r=e=>t.maisPerto(e,6,n).distancia>.9,i=[...e.rochas,...e.paredoes],a=C4(i,r),o=(e,t)=>Math.abs(Math.sin(e*91.7+t*47.3)*43758.5)%1,s=new et,c=new I(0,1,0),l=(e,t,n,r,i,a,o)=>new B().compose(new I(e,t,n),s.setFromAxisAngle(c,o),new I(r,i,a)),u=a.map((e,t)=>{let n=1.5+o(t,1)*1.9;return l(e.x,e.y-.3,e.z,n,1.1+o(t,2)*.7,n*(.8+o(t,3)*.4),o(t,4)*6)}),d=C4(i,r,40,2).map((e,t)=>{let n=3.4+o(t,5)*2.8;return l(e.x,e.y-.2,e.z,n,n,n,o(t,6)*6)}),f=C4(i,r,60,14).map((e,t)=>{let n=1.5+o(t,7)*.9;return l(e.x,e.y-.1,e.z,n*1.25,n,n*1.25,o(t,8)*6)});e.rochas.filter(e=>e.areia).forEach((e,t)=>{for(let n=0;n<3600;n++){let[r,i]=[o(n,11+t),o(n,13+t)],a=e.ponto(r,i),s=Math.sin(i*41+t)+Math.sin(i*17+2*t)+.6*Math.sin(i*97);if(a.y<.9||a.y>5||s<1.05)continue;let c=1.9+o(n,15)*1.5;f.push(l(a.x,a.y-.1,a.z,c*1.2,c,c*1.2,o(n,16)*6))}});let p=[],m=[],h=Math.atan2(yy.x,yy.z);return[-.62,-.4,-.23,.17,.33,.55,.9,-1,1.7,-1.8,2.5,-2.6].forEach((e,t)=>{let n=h+e,[r,i]=[Math.sin(n)*955,Math.cos(n)*955],a=55+o(t,9)*50;m.push(l(r,-1,i,a,9+o(t,8)*5,26,n));let s=8+Math.floor(o(t,7)*7);for(let e=0;e<s;e++){let s=(o(t*31+e,1)*2-1)*.85,c=(o(t*31+e,2)*2-1)*12,u=42+o(t*31+e,3)*26,[d,f]=[r+Math.cos(n)*s*a+Math.sin(n)*c,i-Math.sin(n)*s*a+Math.cos(n)*c];p.push(l(d,3+(1-s*s)*4,f,u,u,u,o(t*31+e,4)*6))}}),{moitas:u,cactos:d,tufos:f,ilhas:m,palmeiras:p}}montar(e,t,n){let r=new V,i=(e,t=!1,n={},r=!1)=>{let i=new ao(n);return this.sombra.aplicar(i,t,e,r),i},a=this.texturas,o=i(w8(e,!1,a)),s=i(w8(e,!0,a)),c=new pb(t,e,i(T8(e,a),!1,{vertexColors:!0}),s);r.add(c.grupo,new wo(x4(t.montes,...m4[e],!1),o));let l=(e,t,n)=>{let i=new Cs(e,n,t.length);return t.forEach((e,t)=>i.setMatrixAt(t,e)),i.computeBoundingSphere(),r.add(i),i},u=i(E8(e,a),!1,{vertexColors:!0,side:2},!0);for(let e of[new c8(h8(),u,n.moitas,380),new c8(g8(),u,n.cactos,420),new c8(_8(),u,n.tufos,300)])this.canteiros.push(e),r.add(e.malha);let d=i(E8(e,a),!1,{color:E2.carnauba,side:2});d.defines={SILHUETA:``},l(new Tu(1,2),n.ilhas,d),l(m8(!0),n.palmeiras,d);let f=l(m8(),s2.map((e,t)=>new B().makeRotationY(t).scale(new I(e.altura,e.altura,e.altura)).setPosition(e.x,e.y,e.z)),u);e===`A`&&this.comSombra.push(f);let p=new wo(new Eu(6e3,6e3),i(ex(e,a),!0));return p.rotation.x=-Math.PI/2,this.aguas.push(p),this.cena.add(r,p),this.soDaqui.push(r),c}atualizar(e,t,n,r){let i=t.posicao;this.texturas.tempo.value+=r,this.nevoa.color.b=(this.nevoa.color.b+r*.045)%(Math.PI*2),this.poeira.atualizar(e.domElement.height,this.reduzir?.35:1,r),T3(i,t.voltando?0:Math.min(1.3,t.velocidade/t.ajustes.velocidade)*(this.reduzir?.5:1),r),this.nuvens.atualizar(r),this.naBaia?this.cachoeira.atualizar(i):this.nuvens.centrar(i.x,i.z),this.filme.manterNitido(n.grupo);for(let e of this.aguas)e.position.set(i.x,0,i.z);this.solNoCorpo.intensity+=((this.solDaqui.em(i)?.9:3)-this.solNoCorpo.intensity)*(1-Math.exp(-r/.15)),this.sombra.atualizar(e,this.cena,t,n);let a=Math.max(0,1-i.y/140);if(this.marcas.visible=a>0,!this.marcas.visible)return;let o=nx/2;this.pontos.forEach((e,t)=>{let n=i.x-o+((e.x-i.x+o)%nx+nx)%nx,r=i.z-o+((e.z-i.z+o)%nx+nx)%nx,s=Math.max(0,1-Math.hypot(n-i.x,r-i.z)/o),c=a*Math.min(1,s*3);this.m.makeScale(e.l*c,1,.3*c).setPosition(n,.1,r),this.marcas.setMatrixAt(t,this.m)}),this.marcas.instanceMatrix.needsUpdate=!0}},ax=99,ox=class{ligados=!1;maiores=!1;atracao=!1;lista;tamanhoRota;ativa=!1;proximo=0;seguidos=0;aoAcontecer=()=>{};giroAutomatico=!1;brilho=0;sortear=null;espera=0;manobra=0;antes=null;batidas=0;constructor(e){this.lista=e.map(e=>({...e,feito:!1})),this.tamanhoRota=e.filter(e=>e.rota>=0).length}raio(e){return this.maiores?Math.min(e.raioMaximo,e.raio*1.5):e.raio}get esperado(){return this.lista.find(e=>e.rota===this.proximo)}reiniciar(){this.ativa=!1,this.proximo=this.seguidos=0;for(let e of this.lista)e.feito=!1}novaRota(e){this.espera=0,this.ativa=!1,this.proximo=this.seguidos=0;let t=this.sortear?.(e);this.lista.filter(e=>e.rota>=0).forEach((e,n)=>Object.assign(e,t?.[n],{feito:!1}))}passo(e,t,n){let r=e.posicao,i=this.antes;if(this.antes={...r},e.batidas!==this.batidas&&(this.batidas=e.batidas,this.seguidos=0),this.manobra=e.giro>0?.35:this.manobra-n,!this.ligados||!i||e.voltando)return;this.giroAutomatico&&e.giro===0&&this.girarNoMeio(e),this.lista.forEach((n,a)=>{let o=n.normal,s=i.x-n.centro.x,c=i.y-n.centro.y,l=i.z-n.centro.z,u=r.x-n.centro.x,d=r.y-n.centro.y,f=r.z-n.centro.z,p=Math.hypot(u,d,f);n.rota<0&&n.feito&&p>G.circuloVolta&&(n.feito=!1);let m=s*o.x+c*o.y+l*o.z,h=u*o.x+d*o.y+f*o.z;if(m===h||m*h>0)return;let g=m/(m-h),_=Math.hypot(s+(u-s)*g,c+(d-c)*g,l+(f-l)*g);_<=this.raio(n)+G.circuloPerdao?this.atravessar(n,a,e,t):this.ativa&&n.rota===this.proximo&&_<G.circuloPerdeu&&m<0&&this.perder(a)}),this.espera>0&&(this.espera-=n)<=0&&this.novaRota(e);let a=this.esperado;(this.ativa||this.sortear)&&a&&Math.hypot(r.x-a.centro.x,r.y-a.centro.y,r.z-a.centro.z)>G.rotaAbandono&&this.encerrarRota(1),this.atracao&&this.puxar(e,n)}vezes(e){return e?G.circuloManobra+G.circuloBrilho*this.brilho:1}naMira(e){if(!this.ligados)return!1;let t=e.posicao;return this.lista.some(n=>{if(n.feito||n.rota>=0&&n.rota!==this.proximo)return!1;let[r,i,a]=[n.centro.x-t.x,n.centro.y-t.y,n.centro.z-t.z],o=Math.hypot(r,i,a);return o<220&&-Math.sin(e.direcao)*r-Math.cos(e.direcao)*a>o*.8})}apontado(e){if(!this.ligados)return!1;let t=e.posicao,n=Math.cos(e.inclinacao);return this.lista.some(r=>{if(r.feito||r.rota>=0&&r.rota!==this.proximo)return!1;let[i,a,o]=[r.centro.x-t.x,r.centro.y-t.y,r.centro.z-t.z],s=Math.hypot(i,a,o);return s<150&&Math.sin(e.inclinacao)*a-(Math.sin(e.direcao)*i+Math.cos(e.direcao)*o)*n>s*.975})}encerrarRota(e=G.rotaEspera){this.ativa=!1,this.seguidos=0,this.proximo=this.sortear?ax:0,this.sortear&&(this.espera=e);for(let e of this.lista)e.rota>=0&&(e.feito=!1)}perder(e){this.seguidos=0,this.proximo++,this.aoAcontecer({tipo:`perdeu`,indice:e,numero:this.proximo,seguidos:0,pontos:0,manobra:!1,brilho:0}),this.proximo>=this.tamanhoRota&&this.encerrarRota()}atravessar(e,t,n,r){if(e.feito)return;let i=this.manobra>0,a=Math.round(G.circuloPontos*this.vezes(i)),o=i?this.brilho:0;if(e.rota<0){e.feito=!0,r.somar(a),this.aoAcontecer({tipo:`solto`,indice:t,numero:0,seguidos:1,pontos:a,manobra:i,brilho:o});return}if(!this.ativa){if(e.rota!==0||this.espera>0)return;this.ativa=!0}if(e.rota<this.proximo)return;this.seguidos=e.rota===this.proximo?this.seguidos+1:1,this.proximo=e.rota+1,e.feito=!0,n.impulso(G.circuloImpulso),r.somar(a*this.seguidos);let s=this.proximo>=this.tamanhoRota;s&&this.seguidos>=this.tamanhoRota&&r.somar(G.rotaBonus),this.aoAcontecer({tipo:s?`completa`:`rota`,indice:t,numero:e.rota+1,seguidos:this.seguidos,pontos:a*this.seguidos,manobra:i,brilho:o}),s&&this.encerrarRota()}girarNoMeio(e){let t=e.posicao,n=Math.cos(e.inclinacao),r={x:-Math.sin(e.direcao)*n,y:Math.sin(e.inclinacao),z:-Math.cos(e.direcao)*n};for(let n of this.lista){if(n.feito||n.rota>=0&&n.rota!==this.proximo)continue;let i=n.normal,[a,o,s]=[n.centro.x-t.x,n.centro.y-t.y,n.centro.z-t.z],c=r.x*i.x+r.y*i.y+r.z*i.z;if(Math.abs(c)<.4)continue;let l=(a*i.x+o*i.y+s*i.z)/c;if(!(l<0||l>e.velocidade*G.giroDuracao*.5)&&!(Math.hypot(r.x*l-a,r.y*l-o,r.z*l-s)>this.raio(n)*G.circuloMeio)){e.pedirGiro(e.intensidadeCurva,!0,this.brilho>=1?`fera`:`feraGuarda`);return}}}puxar(e,t){let n=e.posicao,r=Math.cos(e.inclinacao),i={x:-Math.sin(e.direcao)*r,y:Math.sin(e.inclinacao),z:-Math.cos(e.direcao)*r};for(let e of this.lista){if(e.feito||e.rota>=0&&e.rota!==this.proximo)continue;let r=e.centro.x-n.x,a=e.centro.y-n.y,o=e.centro.z-n.z,s=Math.hypot(r,a,o),c=r*i.x+a*i.y+o*i.z;if(s>G.atracaoAlcance||c<s*.75)continue;let l=r-i.x*c,u=a-i.y*c,d=o-i.z*c,f=Math.hypot(l,u,d);if(f<.5)continue;let p=Math.min(G.atracaoForca,f*1.5)*t;n.x+=l/f*p,n.y+=u/f*p,n.z+=d/f*p;return}}},sx=4,cx=5,lx=-5e3,ux=class extends ox{dona=[,,,,,].fill(-1);constructor(){super(Array.from({length:20},(e,t)=>({centro:{x:0,y:lx,z:0},normal:{x:0,y:0,z:1},raio:cx,raioMaximo:7,rota:-1,ouro:t%sx>0}))),this.ligados=!0}acompanhar(e){for(let t of e.trechos){if(!t.cena||this.dona.includes(t.vez))continue;let n=this.dona.findIndex(t=>!e.trechos.some(e=>e.vez===t));if(n<0)continue;this.dona[n]=t.vez;let r=this.lista.slice(n*sx,(n+1)*sx);for(let e of r)Object.assign(e,{centro:{x:0,y:lx,z:0},feito:!1});let i=[r.slice(0,1),r.slice(1)];for(let n of t.cena.premios){let r=i[+(n.tipo===`dourado`)].shift();r&&Object.assign(r,{centro:e.lugar(n.x,n.y,t.de+n.s),normal:e.frente})}}}posicao(e){return e%sx}},dx=5,fx=5,px=class{versao=0;aoPegar=()=>{};antes=0;passo(e,t,n){let{x:r,s:i}=e.onde(t),{antes:a}=this;if(this.antes=i,!(i<=a||i-a>20))for(let o of e.trechos)for(let e of o.fagulhas){let s=o.de+e.s;e.pega||s<=a||s>i||Math.hypot(e.x-r,e.y-t.y)>dx||(e.pega=!0,this.versao++,n.somar(fx),this.aoPegar(e))}}},mx=4,hx=.3,gx=8,_x={dentro:.9,fora:1.17,contorno:.02,miolo:.105,meiaEspessura:.05},vx=[6,10],yx=.54,bx=.065,xx=1.6,Sx={transparent:!0,depthWrite:!1,fog:!1,blending:5,blendSrc:204,blendDst:205,blendSrcAlpha:200,blendDstAlpha:205};function Cx(e){let t=document.createElement(`canvas`);t.width=t.height=128;let n=t.getContext(`2d`);if(n.beginPath(),n.roundRect(14,8,100,112,28),n.fillStyle=E2.couro,n.fill(),n.lineWidth=7,n.strokeStyle=E2.escuro,n.stroke(),n.strokeStyle=n.fillStyle=E2.dourado,e===`✓`)n.lineWidth=17,n.lineCap=n.lineJoin=`round`,n.beginPath(),n.moveTo(39,67),n.lineTo(57,86),n.lineTo(90,44),n.stroke();else{n.font=`800 92px system-ui, sans-serif`,n.textAlign=`center`,n.textBaseline=`alphabetic`;let t=n.measureText(e);n.fillText(e,64,64+(t.actualBoundingBoxAscent-t.actualBoundingBoxDescent)/2)}let r=new dc(t);return r.colorSpace=k,r.anisotropy=4,new Ta(new da({map:r,...Sx}))}var wx=class{pos=[];cores=[];indices=[];tira(e,t,n,r,i,a,o,s=!1,c=!1){let l=new H(o),u=this.pos.length/3,d=(e+t)/2,f=(t-e)/2,p=f/d,m=[];if(s)for(let e=0;e<5;e++)m.push([n+p*(1-Math.cos(e/5*(Math.PI/2))),Math.sin(e/5*(Math.PI/2))]);let[h,g]=s?[n+p,r-p]:[n,r];for(let e=0;e<=i;e++)m.push([h+(g-h)*e/i,1]);if(s)for(let e=4;e>=0;e--)m.push([r-p*(1-Math.cos(e/5*(Math.PI/2))),Math.sin(e/5*(Math.PI/2))]);for(let[e,t]of m)for(let[n,r]of[[d-f*t,a],[d+f*t,a],[d+f*t,-a],[d-f*t,-a]])this.pos.push(Math.cos(e)*n,Math.sin(e)*n,r),this.cores.push(l.r,l.g,l.b);for(let e=0;e<m.length-1;e++)for(let t=0;t<4;t+=c?1:2){let[n,r]=[u+e*4+t,u+e*4+(t+1)%4];this.indices.push(n,r,n+4,r,r+4,n+4)}}pronta(){let e=new ea;return e.setAttribute(`position`,new U(this.pos,3)),e.setAttribute(`color`,new U(this.cores,3)),e.setIndex(this.indices),e}};function Tx(e,t=0){let{contorno:n,meiaEspessura:r}=_x,[i,a,o]=[_x.dentro-.08*t,_x.fora+.1*t,_x.miolo+.14*t],s=Math.PI*2/gx,c=e?Array.from({length:gx},(e,t)=>[(t+.12)*s,(t+.88)*s]):[[0,Math.PI*2]],l=e?7:72,[u,d,f,p,m]=[new wx,new wx,new wx,new wx,new wx];for(let[t,s]of c){let c=e?n:0;u.tira(i,a,t,s,l,r,E2.escuro,e,!0),u.tira(i+n,a-n,t+c,s-c,l,r,E2.couro,e);let h=i+n+(e?.028:0),g=e?.09:0;d.tira(h,h+o,t+g,s-g,l,r,`#fff`,e),f.tira(h-.01,h+o+.05,t+g*.7,s-g*.7,l,r,`#fff`,e),p.tira(.79,h+o,t,s,l,r,`#fff`);let _=e?5:60,[v,y]=[t+g*1.3,s-g*1.3],b=(y-v)/_;for(let e=0;e<_;e++)m.tira(1.087,1.105,v+b*(e+.2),v+b*(e+.8),2,r,E2.costura)}return{couro:u.pronta(),miolo:d.pronta(),longe:f.pronta(),cheio:p.pronta(),costura:m.pronta()}}var Ex=class{raiz=new V;desenhos=[];porDistancia=[];tempo=0;alcance=1/0;circulos;ouro=new H(E2.dourado);formas={inteiro:Tx(!1),pedacos:Tx(!0)};longe=[.25,.5,.75,1].map(e=>Tx(!0,e));constructor(e,t){this.circulos=t;let n=new gc(1,48);for(let e of t.lista){let t=e.rota<0,r=t&&!!e.ouro,i=t&&!r?this.formas.pedacos:this.formas.inteiro,a=new V,o=(e,t)=>{let n=new wo(e,new ao({...Sx,vertexColors:t}));return a.add(n),n},s=o(i.couro,!0),c=o(i.miolo,!1),l=o(i.costura,!0),u=new ao({color:E2.dourado,transparent:!0,depthWrite:!1,fog:!1,side:2}),d=new wo(n,u);a.add(d),a.position.set(e.centro.x,e.centro.y,e.centro.z);let f=t?null:Cx(String(e.rota)),p=Cx(`✓`);this.raiz.add(a,p),f&&this.raiz.add(f);let m=new H(t&&!r?E2.verdeAgua:E2.dourado),h=[d,s,c,l,...f?[f]:[],p];this.desenhos.push({camadas:h,longe:0,grupo:a,couro:s,miolo:c,costura:l,disco:u,cor:m,livre:t,ouro:r,estouro:0,luz:0,pego:0,dourado:!1,numero:f,feito:p})}this.porDistancia=[...this.desenhos],e.add(this.raiz)}pegar(e){let t=this.desenhos[e];t.estouro=1,t.pego=t.livre&&!t.ouro?mx:hx}atualizar(e,t){let n=this.circulos;if(this.raiz.visible=n.ligados,!n.ligados)return;this.tempo+=t;let r=.5+.5*Math.sin(this.tempo*4.2),i=new I(0,0,1),a=new I,o=new I;n.lista.forEach((s,c)=>{let l=this.desenhos[c];(l.grupo.position.x!==s.centro.x||l.grupo.position.z!==s.centro.z)&&(l.grupo.position.set(s.centro.x,s.centro.y,s.centro.z),l.pego=l.luz=l.estouro=0),l.pego=s.feito&&l.livre&&!l.ouro?Math.max(l.pego,.5):Math.max(0,l.pego-t);let u=l.pego>0,d=!u&&s.rota===n.proximo,f=(u||l.livre&&!(l.ouro&&s.feito)||d)&&l.longe<this.alcance?1:0;l.luz+=(f-l.luz)*(1-Math.exp(-t/(f||l.livre||l.dourado?.2:.45))),l.luz<.02||d?l.dourado=!1:u&&(l.dourado=!0),l.estouro=Math.max(0,l.estouro-t/.7);let p=l.estouro;l.miolo.material.color.copy(u?this.ouro:l.cor);let m=n.raio(s),h=m*(1+(d?r*.07:0)+Math.sin(p*Math.PI)*.3);l.grupo.scale.setScalar(h),a.set(s.normal.x,s.normal.y,s.normal.z),l.grupo.quaternion.setFromUnitVectors(i,a),l.livre&&l.grupo.rotateZ(this.tempo*(u?1.2:.35)),l.grupo.visible=l.luz>.01;let g=l.longe=e.distanceTo(l.grupo.position),[_,v]=vx,y=Math.min(this.longe.length,Math.floor((g/m-v)/(v/this.longe.length))+1),b=!l.livre||l.ouro?this.formas.inteiro:y>0?this.longe[y-1]:this.formas.pedacos;l.couro.geometry=b.couro,l.miolo.geometry=g>v*m?b.longe:b.miolo,l.couro.material.opacity=l.miolo.material.opacity=l.luz,l.costura.material.opacity=l.luz*Math.min(1,Math.max(0,(v-g/m)/(v-_))),l.costura.visible=l.costura.material.opacity>.02,l.disco.opacity=l.livre?p*.3:p*.07;let x=Math.min(m*xx,Math.max(m*yx,g*bx));o.set(0,1,0).addScaledVector(a,-a.y),o.lengthSq()<.01&&o.set(0,1,0),o.normalize().multiplyScalar(h*1.05).add(l.grupo.position),o.y+=(x-m*yx)/2;for(let e of[l.numero,l.feito])e&&(e.visible=(e===l.feito?l.dourado:!l.dourado)&&l.luz>.02,e.material.opacity=l.luz,e.position.copy(o),e.scale.setScalar(x))}),this.porDistancia.sort((e,t)=>t.longe-e.longe),this.porDistancia.forEach((e,t)=>e.camadas.forEach((e,n)=>e.renderOrder=1+t+n*.1))}},e5=160,t5=.9,n5=class{pontos;lugares=new di(new Float32Array(480),3).setUsage(ie);vista=``;constructor(e){let t=new ea().setAttribute(`position`,this.lugares),n=new fd({...Sx,uniforms:{alto:{value:1}},vertexShader:`
uniform float alto;
varying float vLuz;
void main() {
  vec4 p = modelViewMatrix * vec4(position, 1.0);
  float longe = -p.z;
  vLuz = smoothstep(2.0, 7.0, longe) * (1.0 - smoothstep(170.0, 230.0, longe));
  gl_Position = projectionMatrix * p;
  gl_PointSize = vLuz <= 0.0 ? 0.0 : clamp(${t5.toFixed(1)} * projectionMatrix[1][1] * alto * 0.5 / longe, 4.0, 20.0);
}`,fragmentShader:`
varying float vLuz;
void main() {
  float r = length(gl_PointCoord - 0.5) * 2.0;
  if (r > 1.0 || vLuz <= 0.0) discard;
  vec3 cor = mix(vec3(1.0, 0.90, 0.70), vec3(0.12, 0.07, 0.10), smoothstep(0.62, 0.74, r));
  gl_FragColor = vec4(cor, vLuz * (1.0 - smoothstep(0.88, 1.0, r)));
  #include <colorspace_fragment>
}`});this.pontos=new cc(t,n),this.pontos.frustumCulled=!1,this.pontos.renderOrder=1;let r=new gt;this.pontos.onBeforeRender=e=>n.uniforms.alto.value=e.getCurrentViewport(r).w,e.add(this.pontos)}set visivel(e){this.pontos.visible=e}atualizar(e,t){let n=`${e.versao} ${t.versao}`;if(n===this.vista)return;this.vista=n;let r=0;for(let t of e.trechos)for(let n of t.fagulhas){if(n.pega||r>=e5)continue;let i=e.lugar(n.x,n.y,t.de+n.s);this.lugares.setXYZ(r++,i.x,i.y,i.z)}this.pontos.geometry.setDrawRange(0,r),this.lugares.needsUpdate=!0}},r5=13,i5=15,a5=6,o5=44,s5=170,c5=3,l5=34,u5=`
attribute vec3 rumo; // direção do vento
attribute vec4 fita; // metros desde o começo, comprimento do túnel, ângulo, distância do meio (metros)
attribute vec3 jeito; // lado da fita (-1 ou 1), tipo (0 dentro, 1 boca, 2 água), fase
uniform float tempo;
varying float lado, onde, forca;
void main() {
  float s = fita.x;
  float tipo = jeito.y;
  vec3 l = normalize(vec3(-rumo.z, 0.0, rumo.x));
  vec3 c = cross(l, rumo);
  vec3 p = position;
  vec3 anda = rumo;
  if (tipo < 1.5) {
    // Na boca o ar gira mais, como água entrando em um ralo
    float gira = tipo > 0.5 ? 0.05 : 0.011;
    float a = fita.z + s * gira + tempo * 0.3;
    vec3 fora = cos(a) * l + sin(a) * c;
    p += fora * fita.w;
    anda += (cos(a) * c - sin(a) * l) * fita.w * gira;
  }
  vec3 olha = p - cameraPosition;
  float longe = length(olha);
  bool boca = tipo > 0.5 && tipo < 1.5;
  float largura = boca ? max(0.2, longe * 0.0042) : tipo > 1.5 ? max(0.14, longe * 0.0022) : max(0.08, longe * 0.0024);
  p += normalize(cross(anda, olha) + vec3(1e-5)) * jeito.x * largura;
  if (tipo > 1.5) p.y = position.y;
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
  lado = jeito.x;
  float passo = boca ? 44.0 : 62.0;
  onde = s / passo - fract(tempo * (boca ? 1.0 : 0.95) + jeito.z);
  float pontas = boca ? smoothstep(-30.0, -8.0, s) * (1.0 - smoothstep(28.0, 62.0, s)) : smoothstep(0.0, 25.0, s) * (1.0 - smoothstep(fita.y - 24.0, fita.y, s));
  forca = pontas * smoothstep(2.5, 9.0, longe) * mix(1.0, 0.4, smoothstep(250.0, 950.0, longe)) * (tipo > 1.5 ? fita.w : 1.0);
}`,d5=`
varying float lado, onde, forca;
void main() {
  // Cada fita leva sopros em fila: cabeça viva e cauda que some
  float p = fract(onde);
  float sopro = smoothstep(0.0, 0.44, p) * (1.0 - smoothstep(0.44, 0.50, p));
  float a = forca * sopro * 0.44 * (1.0 - smoothstep(0.35, 1.0, abs(lado) / max(sopro, 0.05)));
  if (a < 0.004) discard;
  gl_FragColor = vec4(0.97, 0.99, 1.0, a);
}`,f5=class{correntes;fitas;folhas;soltas=[];perto=[];passam=[];medidas=[];tempo={value:0};m=new B;q=new et;e=new nn;p=new I;t=new I;lado=new I;cima=new I;tamanho=new I;constructor(e,t){this.correntes=t,this.fitas=new wo(new ea,new fd({uniforms:{tempo:this.tempo},vertexShader:u5,fragmentShader:d5,transparent:!0,depthWrite:!1,side:2})),this.fitas.frustumCulled=!1;let n=new ea;n.setAttribute(`position`,new U([0,0,-.5,-.22,.07,0,.22,.07,0,0,0,.5],3)),n.setIndex([0,1,3,0,3,2]),this.folhas=new Cs(n,new ao({side:2}),o5),this.folhas.frustumCulled=!1;let r=[`#7e8b4a`,`#5f8a45`,`#c98a3e`,`#a9572f`].map(e=>new H(e));for(let e=0;e<o5;e++)this.folhas.setColorAt(e,r[e%r.length]),this.soltas.push({onde:e/o5,ritmo:38+Math.random()*22,angulo:Math.random()*6.3,longe:.3+Math.random()*.6,gira:new I(Math.random()*6-3,Math.random()*6-3,Math.random()*6-3)});e.add(this.fitas,this.folhas);let i=p5();for(let t=0;t<c5;t++){let n=new wo(new Eu(.75,1.5),new ao({map:i,color:r[(t*2+1)%r.length],transparent:!0,depthWrite:!1}));n.visible=!1,n.frustumCulled=!1,this.perto.push(n),this.passam.push({passando:!1,espera:.8+t*1.7,onde:0,anda:0,x:0,y:0,gira:0}),e.add(n)}this.trocar()}trocar(){this.medidas=this.correntes.lista.map(({pontos:e})=>{let t=[0];for(let n=1;n<e.length;n++)t.push(t[n-1]+m5(e[n-1],e[n]));return t});let[e,t,n,r,i]=[[],[],[],[],[]];this.correntes.lista.forEach(({raio:a},o)=>{let s=this.medidas[o].at(-1),c=(c,l,u,d,f,p)=>{let m=Math.random(),h=Math.ceil((u-l)/d);for(let d=0;d<=h;d++){let g=l+(u-l)*d/h;this.lugar(o,g);let{p:_,t:v}=this,y=vv(a,g)*p*(1+.9*q(s-l5,s,g)),b=_.y;c===2&&(y=1-q(a,a+24,_.y),b=.16);let[x,S]=[-v.z,v.x].map(e=>e/Math.hypot(v.x,v.z)*(c===2?p*a:0));for(let i of[-1,1])e.push(_.x+x,b,_.z+S),t.push(v.x,c===2?0:v.y,v.z),n.push(g,s,f,y),r.push(i,c,m);if(d===0)continue;let C=e.length/3-4;i.push(C,C+1,C+2,C+1,C+3,C+2)}};for(let e=0;e<r5;e++)c(0,0,s,7,e/r5*Math.PI*2,.55+.42*(e*.618%1));for(let e=0;e<i5;e++)c(1,-30,62,4,e/i5*Math.PI*2,.62+.36*(e*.618%1));for(let e=0;e<a5;e++)c(2,0,s,9,0,(e+.5)/a5*2.2-1.1)});let a=new ea;a.setAttribute(`position`,new U(e,3)),a.setAttribute(`rumo`,new U(t,3)),a.setAttribute(`fita`,new U(n,4)),a.setAttribute(`jeito`,new U(r,3)),a.setIndex(i),this.fitas.geometry.dispose(),this.fitas.geometry=a}lugar(e,t){let n=this.medidas[e],{pontos:r}=this.correntes.lista[e],i=Math.min(n.length-2,Math.max(0,Math.floor(t/n.at(-1)*(n.length-1))));for(;i>0&&n[i]>t;)i--;for(;i<n.length-2&&n[i+1]<t;)i++;let[a,o]=[r[i],r[i+1]];this.t.set(o.x-a.x,o.y-a.y,o.z-a.z),this.p.set(a.x,a.y,a.z).addScaledVector(this.t,(t-n[i])/(n[i+1]-n[i])),this.t.normalize()}noFim(e){return this.correntes.lista.some(({pontos:t,raio:n})=>m5(e,t.at(-1))<n*2+12)}atualizar(e,t,n,r){this.desfocadas(e,t<1?0:r,n),this.voando(e.position,t,n,r)}voando(e,t,n,r){if(this.fitas.visible=this.correntes.ligadas,this.folhas.visible=!1,!this.correntes.ligadas)return;this.tempo.value=(this.tempo.value+n)%2e3;let[i,a,o]=[0,0,s5];if(this.correntes.lista.forEach(({pontos:t},n)=>t.forEach((t,r)=>{let s=m5(t,e);s<o&&([i,a,o]=[n,this.medidas[n][r],s])})),o>=s5)return;this.folhas.visible=!0,this.folhas.count=Math.round(o5*t),this.lugar(i,a),a+=this.t.dot(this.lado.copy(e).sub(this.p));let s=this.medidas[i].at(-1),{raio:c}=this.correntes.lista[i],[l,u]=[a-(r?22:50),130];for(let t=0;t<this.folhas.count;t++){let a=this.soltas[t];a.onde+=(r?r+5+(a.ritmo-38)*.6:a.ritmo)*n/u;let o=l+((a.onde*u-l)%u+u)%u;this.lugar(i,o);let{p:d,t:f,lado:p,cima:m}=this;p.set(-f.z,0,f.x).normalize(),m.crossVectors(p,f);let h=a.angulo+this.tempo.value*.6,g=Math.max(0,o-s),_=c*a.longe*(1+.15*Math.sin(this.tempo.value*2+t))+g*.35;d.addScaledVector(p,Math.cos(h)*_).addScaledVector(m,Math.sin(h)*_);let v=q(-12,10,o)*(1-q(s+20,s+60,o))*q(0,r?14:25,o-l)*(1-q(u-(r?50:40),u,o-l))*q(2,6,d.distanceTo(e));this.q.setFromEuler(this.e.set(a.gira.x*this.tempo.value,a.gira.y*this.tempo.value,a.gira.z*this.tempo.value)),this.folhas.setMatrixAt(t,this.m.compose(d,this.q,this.tamanho.setScalar((.5+.35*a.longe)*v)))}this.folhas.instanceMatrix.needsUpdate=!0}desfocadas(e,t,n){t&&e.updateMatrixWorld(),this.passam.forEach((r,i)=>{let a=this.perto[i];if(!r.passando){if(a.visible=!1,!t||(r.espera-=n)>0)return;let e=Math.random()<.5?-1:1;Object.assign(r,{passando:!0,onde:0,anda:9+Math.random()*5,x:e*(2.2+Math.random()*1.6),y:Math.random()*3-1.2,gira:Math.random()*6.3})}r.onde+=r.anda*n;let o=q(1.5,4,r.onde)*(1-q(9,17,r.onde));if(r.onde>17||!this.correntes.ligadas||!t){r.passando=!1,r.espera=2+Math.random()*4,a.visible=!1;return}r.gira+=n*2.2;let s=Math.sin(this.tempo.value*2+i*2)*.35;a.visible=o>.01,a.position.set(r.x+r.x*r.onde*.05,r.y+s,-r.onde).applyMatrix4(e.matrixWorld),a.quaternion.copy(e.quaternion).multiply(this.q.setFromEuler(this.e.set(Math.sin(r.gira)*.7,Math.cos(r.gira*.8)*.7,r.gira))),a.material.opacity=o*.62})}};function p5(){let e=new Uint8Array(4096);for(let t=0;t<32;t++)for(let n=0;n<32;n++){let[r,i]=[(n+.5)/32*2-1,(t+.5)/32*2-1],a=Math.abs(r)/Math.max(.05,1-i*i)+Math.abs(i)**3*.4;e.set([255,255,255,255*(1-q(.1,.95,a))],(t*32+n)*4)}let t=new ds(e,32,32);return t.magFilter=t.minFilter=a,t.needsUpdate=!0,t}var m5=(e,t)=>Math.hypot(e.x-t.x,e.y-t.y,e.z-t.z),h5=120,g5=70,_5=class{malha;antes=new I;u={rumo:{value:new I(0,0,-1)},comprimento:{value:0},opaco:{value:0},ouro:{value:0}};constructor(e){let[t,n,r]=[[],[],[]];for(let e=0;e<h5;e++){let i=[0,1,2].map(()=>Math.random()*g5);for(let e of[[0,0],[.5,-1],[.5,1],[1,0]])t.push(...i),n.push(...e);let a=e*4;r.push(a,a+1,a+2,a+1,a+3,a+2)}let i=new ea;i.setAttribute(`position`,new U(t,3)),i.setAttribute(`canto`,new U(n,2)),i.setIndex(r),this.malha=new wo(i,new fd({uniforms:this.u,transparent:!0,depthWrite:!1,side:2,vertexShader:`
attribute vec2 canto; // ao longo do risco (0 a 1) e para que lado
uniform vec3 rumo;
uniform float comprimento, opaco;
varying float v;
void main() {
  // Quem sai por um lado da caixa volta pelo outro
  vec3 meio = mod(position - cameraPosition, ${g5.toFixed(1)}) - ${(g5/2).toFixed(1)};
  float longe = length(meio);
  vec3 lado = normalize(cross(rumo, meio) + vec3(1e-5));
  vec3 p = meio + rumo * canto.x * comprimento + lado * canto.y * max(0.012, longe * 0.0011);
  gl_Position = projectionMatrix * vec4(mat3(viewMatrix) * p, 1.0);
  vec4 c = projectionMatrix * vec4(mat3(viewMatrix) * meio, 1.0);
  float doMeio = length(c.xy / max(c.w, 0.1));
  v = opaco * smoothstep(0.25, 0.9, doMeio) * smoothstep(2.0, 7.0, longe) * smoothstep(${(g5/2).toFixed(1)}, ${(g5*.3).toFixed(1)}, longe) * (canto.x == 0.5 ? 1.0 : 0.0);
}`,fragmentShader:`varying float v; uniform float ouro; void main() { gl_FragColor = vec4(mix(vec3(1.0, 0.97, 0.9), vec3(1.0, 0.76, 0.27), ouro), v); }`})),this.malha.frustumCulled=!1,e.add(this.malha)}atualizar(e,t,n,r=0,i=0){this.u.ouro.value=i;let a=e.posicao;if(n>0){let e=this.u.rumo.value.set(a.x,a.y,a.z).sub(this.antes);e.lengthSq()<1e-9&&e.set(0,0,-1),e.normalize()}this.antes.set(a.x,a.y,a.z);let o=Math.max(e.rapidez**.8,Math.min(.7,e.vento*2),r);this.malha.visible=t>0,this.malha.geometry.setDrawRange(0,Math.round(h5*Math.min(1,t))*6),this.u.opaco.value=(.05+o*.75)*t,this.u.comprimento.value=.8+o*11}},v5=.1,y5=.9,b5=class{abertura=8;forca=0;ouro=0;dourada=!1;t=y5;soprar(e=!1){this.dourada=e,this.t=this.forca*v5}atualizar(e){this.t=Math.min(y5,this.t+e);let t=1-Math.max(0,this.t-v5)/.8;this.forca=this.t<v5?this.t/v5:t*t,this.ouro=this.dourada?Math.sqrt(this.forca):0}},x5=[-999,999],S5=(e,[t,n])=>[{s:e,x:x5,y:[x5[0],t]},{s:e,x:x5,y:[n,x5[1]]}],C5=120,w5=[{x:[-32,-8],y:[62,C5],s:[150,162]},{x:[8,32],y:[62,C5],s:[205,217]}],T5={azul:{premios:[{tipo:`azul`,s:190,x:12,y:6}],pedras:[]},dourados:{premios:[156,183,211].map((e,t)=>({tipo:`dourado`,s:e,x:8+t*2,y:6})),pedras:[]}},E5={dourados:{premios:[{tipo:`dourado`,s:156,x:4,y:76},{tipo:`dourado`,s:183,x:0,y:78},{tipo:`dourado`,s:211,x:-4,y:76}],pedras:w5},azul:{premios:[{tipo:`azul`,s:183,x:0,y:78}],pedras:w5}},e7=e=>({s:[324,336],x:0,y:e,largura:26,altura:32}),t7={baixo:e7(24),meio:e7(42),alto:e7(62)},n7={aberta:[]},r7={s:[178,190],y:[30,52]},i7={x:[-2,12],s:[150,217]},a7=[[156,-19],[183,-13],[211,-19]].map(([e,t])=>({tipo:`dourado`,s:e,x:t,y:40})),o7=e=>({s:[324,336],x:e,y:40,largura:26,altura:44}),s7={largo:o7(-14),centro:o7(0),estreito:o7(14)};function c7(e){let[t,n]=[T5[e.baixo],E5[e.alto]],{s:r,y:i}=r7;return{tipo:`altura`,premios:[...t.premios,...n.premios],pedras:[...t.pedras,...n.pedras,...n7[e.ligacao]],barras:e.fechada?[{x:[-32,32],y:i,s:r}]:[],lisas:[],janela:t7[e.portao],passagens:e.fechada?S5(r,i):[],rotas:[t.premios,n.premios]}}function l7(e){let{x:t,s:n}=i7,r=[-4,C5],i=(t[1]+27)/2;return{tipo:`lado`,premios:a7,pedras:[],barras:[{x:t,y:r,s:n}],lisas:[{x:[27,32],y:r,s:n}],janela:s7[e.portao],passagens:[{s:n,x:[-30,t[0]],y:x5},{s:n,x:[t[1],27],y:x5}],rotas:[a7,[{s:n[0],x:i,y:40},{s:n[1],x:i,y:40}]]}}function u7(e,t){let n=e.tipo===`altura`?c7(e):l7(e),r=([e,n])=>t>0?[e,n]:[-n,-e],i=n.passagens.map(e=>({...e,x:e.x===x5?x5:r(e.x)})),a=e=>e.map(e=>({...e,x:r(e.x)})),o=e=>e.map(e=>({...e,x:e.x*t})),s={...n.janela,x:n.janela.x*t};return{tipo:n.tipo,premios:o(n.premios),pedras:a(n.pedras),barras:a(n.barras),lisas:a(n.lisas),janela:s,passagens:[...i,{s:s.s,x:[s.x-s.largura/2,s.x+s.largura/2],y:[s.y-s.altura/2,s.y+s.altura/2]}],rotas:[o(n.rotas[0]),o(n.rotas[1])]}}var d7=[!1,!0].flatMap(e=>[...[`baixo`,`meio`,`alto`].filter(t=>e||t!==`meio`).map(t=>({tipo:`altura`,fechada:e,baixo:`azul`,alto:`dourados`,portao:t,ligacao:`aberta`})),...[`baixo`,`meio`].filter(t=>e||t!==`meio`).map(t=>({tipo:`altura`,fechada:e,baixo:`dourados`,alto:`azul`,portao:t,ligacao:`aberta`}))]),f7=e=>e.tipo===`altura`&&e.alto===`azul`,p7=[`largo`,`centro`,`estreito`].map(e=>({tipo:`lado`,portao:e})),m7={parede:3,frestas:3,onda:2},h7=Object.keys(m7),g7={entreCenas:[1,2],respiros:[2,4],normaisAntes:2,naoRepete:4,grande:[1500,4200],dificilEm:8e3,vaos:[1.2,.95]};function _7(e=Math.floor(Math.random()*2**31)){let t=e>>>0,n=()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),(((e^=e+Math.imul(e^e>>>7,e|61))^e>>>14)>>>0)/2**32},r=[],i=[],a=``,o=[],s=0,c=0,l=0,u=0,d={altura:``,lado:``},f=g7.grande[0],p=g7,m=()=>n()<.5?1:-1,h=(e,t=0)=>{let n=Math.min(1,s/p.dificilEm);r.push({nome:e,lado:m(),arranjo:t,aperto:p.vaos[0]+(p.vaos[1]-p.vaos[0])*n,guia:m()}),s+=b7[e]},g=e=>e[Math.floor(n()*e.length)],_=(e,t=!1,o=e?2:3)=>{let c=e??g(h7.filter(e=>e!==a&&!(t&&e===`onda`)));for(a=c;;){if(h(c,Math.floor(n()*Math.min(o,m7[c]))),c===`onda`)return;let e=r[r.length-1],t=`${c}${e.arranjo}${c===`parede`&&e.arranjo===2?``:e.lado}`;if(i.includes(t))r.pop(),s-=b7[c];else{i.push(t),i.length>p.naoRepete&&i.shift();return}}},v=()=>{let e;if(c%2==0){let t=u>=p.normaisAntes&&n()<.5,{nome:i,arranjo:a}=r[r.length-1],o=l*2>u||i===`parede`||i===`frestas`&&a===2;o||l++;let s=d7.filter(e=>e.portao!==d.altura&&e.fechada===o),c=s.filter(e=>f7(e)===t);e=g(c.length?c:s.filter(e=>!f7(e))),u++}else e=g(p7.filter(e=>e.portao!==d.lado));d[e.tipo]=e.portao,h(`cena`),r[r.length-1].cena=e,c++},y=!1,b=()=>{if(s===0)_(`parede`),_(`frestas`);else for(let e=0,t=p.entreCenas[n()<.5?0:1];e<t;e++)_(void 0,y&&e===0);if(v(),!(y=s>=f)){p.respiros.includes((c-1)%5+1)&&h(`respiro`);return}h(`vento`,Math.floor(n()*3));let[e,t]=o.slice(-2),r=e===t&&e?e===`mar`?`borda`:`mar`:n()<.5?`mar`:`borda`;o.push(r),h(r),f=s+p.grande[1]-900};return()=>(r.length||b(),r.shift())}var v7=120,y7=70,b7={largada:160,parede:265,frestas:280,vento:360,borda:280,mar:1030,cena:390,onda:240,respiro:110},x7=[[{lado:-1,de:28,ate:108,rampa:26},{lado:1,de:165,ate:242,rampa:27}],[{lado:-1,de:28,ate:102,rampa:26},{lado:-1,de:172,ate:246,rampa:27}],[{lado:-1,de:85,ate:175,rampa:27},{lado:1,de:85,ate:175,rampa:27}]];x7[0];var S7=[138,124,220],C7=[31,52],w7={em:[40,120,200],muro:48,teto:34},T7=6,E7=15,e9=[[[50,-12,24],[140,12,20],[230,-8,16]],[[50,-13,20],[140,-2,16],[230,12,20]],[[50,7,20],[140,-9,18],[230,7,16]]];e9[0];var t9=15,n9=[e=>7*Math.sin(e*Math.PI*2),e=>9*Math.sin(e*Math.PI),e=>5*Math.sin(e*Math.PI*3)],r9=240,i9=220,a9={boca:150,fundo:375,curva:390,volta:640,sobe:830,chega:990,raio:14,meio:-35},o9=a9.meio+a9.raio;function s9(e){let t=K(e,0,200);return t<70?.3*t*t/140:t<130?.3*(t-35):39-.3*(200-t)**2/140}function c9(e,t=1){let n=t*(s9(e-a9.curva)-s9(e-a9.volta)),r=av(a9.meio,40,q(a9.sobe,a9.chega,e));if(e>=a9.fundo)return{x:n,y:r,rx:a9.raio,ry:a9.raio};let i=Math.max(o9,l9(e,325)),a=av(4,a9.meio-a9.raio,q(a9.boca,a9.boca+55,e));return{x:n,y:(i+a)/2,rx:av(24,a9.raio,q(200,a9.fundo,e)),ry:(i-a)/2}}var l9=(e,t=278)=>av(272,o9,(e-40)/t),[u9,d9]=[0,20].map(e=>{let t=a9.sobe;for(;c9(t).y<e;)t++;return t}),f9=Math.hypot(yy.x,yy.z),p9={x:yy.x/f9,z:yy.z/f9},m9={x:-p9.z,z:p9.x},h9=Math.atan2(-p9.x,-p9.z),g9=6e3,_9={x:m9.x*g9,z:m9.z*g9},v9=(e,t,n)=>({x:_9.x+m9.x*e+p9.x*n,y:t,z:_9.z+m9.z*e+p9.z*n}),y9=(e,t,n)=>({x:m9.x*e+p9.x*n,y:t,z:m9.z*e+p9.z*n}),b9=[1-2*m9.x*m9.x,-2*m9.x*m9.z,1-2*m9.z*m9.z],x9=e=>40+200*q(25,b7.vento-25,e),S9=e=>x9(e)-av(42,20,q(60,b7.vento-40,e));function C9(e,t,n,r,i,a,o,s=0,c=0,l=0){let[u,d,f,p,m,h]=[Math.cos(s),Math.sin(s),Math.cos(c),Math.sin(c),Math.cos(l),Math.sin(l)],g=(e,t,n)=>({x:m9.x*e+p9.x*n,y:t,z:m9.z*e+p9.z*n}),_=[u,0,-d],v=[-p*d,f,-p*u];return{tom:e,centro:v9(t,n,r),meio:{x:i/2,y:a/2,z:o/2},eixos:[g(_[0]*m+v[0]*h,_[1]*m+v[1]*h,_[2]*m+v[2]*h),g(v[0]*m-_[0]*h,v[1]*m-_[1]*h,v[2]*m-_[2]*h),g(-f*d,-p,-f*u)],raio:Math.hypot(i,a,o)/2}}var w9=(e,t,n,r,i,a,o)=>C9(e,(t+n)/2,(r+i)/2,(a+o)/2,n-t,i-r,o-a);function T9(e,t,n=75,r=60){return[w9(`parede`,-30-r,-30,-4,n,e,t),w9(`parede`,30,30+r,-4,n,e,t)]}function E9(e,t){let[n,r,i]=[20,45,14],a=Math.atan2(n,r);return[-1,1].map(o=>C9(`parede`,o*(20+Math.cos(a)*i/2),y7+r/2+Math.sin(a)*i/2,(e+t)/2,i,Math.hypot(n,r),t-e,0,0,o*a))}function eS(e,t,n,r,i,a,o){let s=Math.atan2(i-n,r-t);return C9(e,0,(n+i)/2-Math.cos(s)*o/2,(t+r)/2+Math.sin(s)*o/2,a,o,Math.hypot(r-t,i-n)+1,0,s)}var tS=(e,t,n)=>w9(`quebrada`,-32,32,t,n,e-T7,e+T7),nS=(e,t)=>(t+e)%2==0,rS={largada:()=>[...T9(0,b7.largada),...E9(0,b7.largada)],respiro:()=>[...T9(0,b7.respiro),...E9(0,b7.respiro)],onda:({arranjo:e})=>[...T9(0,b7.onda),...E9(0,b7.onda),...w7.em.map((t,n)=>nS(e,n)?tS(t,-4,w7.muro):tS(t,w7.teto,v7))],cena:({cena:e})=>{let{pedras:t,barras:n,lisas:r,janela:i}=e,[a,o,s,c]=[i.x-i.largura/2,i.x+i.largura/2,i.y-i.altura/2,i.y+i.altura/2],l=[[-32,a,-4,v7],[o,32,-4,v7],[a,o,-4,s],[a,o,c,v7]];return[...T9(0,b7.cena),...E9(0,b7.cena),...[...t,...n].map(({x:e,y:t,s:n})=>w9(`quebrada`,...e,...t,...n)),...r.map(({x:e,y:t,s:n})=>w9(`raspar`,...e,...t,...n)),...l.map(e=>w9(`quebrada`,...e,...i.s))]},parede:e=>{let t=b7.parede,n=e.lajes.flatMap(({lado:e,de:t,ate:n,rampa:r})=>{let i=-e*Math.atan2(E7,r),a=e*(22.5+Math.cos(i)*14/2),o=t-r/2+Math.abs(Math.sin(i))*14/2,[s,c]=e<0?[-32,-15]:[15,32];return[w9(`raspar`,s,c,-4,100,t,n),C9(`parede`,a,48,o,14,104,Math.hypot(E7,r),i)]});return[...T9(0,t),...E9(0,t),...n,tS(S7[e.arranjo],...C7)]},frestas:e=>{let t=b7.frestas,n=e.vaos.flatMap(([e,t,n])=>[w9(`quebrada`,-32,t-n/2,-4,v7,e-6,e+6),w9(`quebrada`,t+n/2,32,-4,v7,e-6,e+6)]);return[...T9(0,t),...E9(0,t),...n]},vento:()=>{let e=b7.vento,t=[...T9(0,45),...E9(0,45),...T9(45,220,v7,120)];for(let n=20;n<e;n+=20)t.push(eS(`chao`,n,S9(n),n+20,S9(n+20),S9(n)>105?300:64,40));return t},borda:()=>{let e=b7.borda;return[w9(`chao`,-150,150,-4,i9,0,60),eS(`parede`,60,i9,110,-4,64,40),...T9(60,130,i9,120),...T9(130,185,170,120),...T9(185,235,v7,120),...T9(235,e)]},mar:e=>[...rS.borda(e),...T9(b7.borda,a9.fundo)]};function iS(e,t,n){let r=e=>[e-T7,e+T7];return e===`frestas`?n.map(([e,t,n])=>({s:r(e),x:[t-n/2,t+n/2],y:x5})):e===`parede`?S5(r(S7[t]),C7):e===`onda`?w7.em.map((e,n)=>({s:r(e),x:x5,y:nS(t,n)?[w7.muro,x5[1]]:[x5[0],w7.teto]})):[]}function aS(e,t,n,r,i,a){return i?[...i.rotas[+(a>0)],{s:i.janela.s[0],x:i.janela.x,y:i.janela.y}]:e===`frestas`?r.map(([e,t])=>({s:e,x:t,y:40})):e===`parede`?[{s:S7[n],x:0,y:a>0?C7[1]+11:C7[0]-11}]:e===`onda`?w7.em.map((e,t)=>({s:e,x:0,y:nS(n,t)?w7.muro+11:w7.teto-11})):e===`respiro`?[{s:48,x:9*t,y:a>0?54:28}]:[]}function oS(e,t){return e===`vento`?{cima:av(100,x9(t)+32,q(0,60,t)),lado:av(40,30,q(100,180,t))}:e===`borda`?{cima:av(272,58,K((t-40)/215,0,1)),lado:av(30,22,q(0,60,t))}:e===`mar`?t>=d9?{cima:100,lado:22}:{cima:(t<a9.fundo?Math.min(272,Math.max(o9,l9(t))):c9(t).y+a9.raio)-4*q(200,a9.fundo,t),lado:t<a9.boca?av(30,20,q(0,60,t)):99}:{cima:100,lado:99}}function sS(e,t){if(e===`vento`&&t>=0){let e=Math.floor(t/20)*20;return av(S9(e),S9(e+20),(t-e)/20)}return e===`mar`&&t>=60?t<d9?c9(Math.max(t,a9.fundo)).y-a9.raio:-99:(e===`borda`||e===`mar`)&&t<60?i9:-99}var cS=6,lS=.9;function uS(e,t,n=0){let r=e.passagens.find(e=>t<e.s[1]+n);return r?e.passagens.filter(e=>e.s[0]===r.s[0]):[]}var dS=(e,[t,n])=>e<t?t-e:e>n?n-e:0;function fS(e,t,n){return e.reduce((e,r)=>!e||Math.hypot(dS(t,r.x),dS(n,r.y))<Math.hypot(dS(t,e.x),dS(n,e.y))?r:e,void 0)}function pS(e,t,n,r){let i=e.nome;if(i===`frestas`)return{x:e.vaos.find(([e])=>t<e+9)?.[1]??0,y:40};if(i===`vento`)return{x:0,y:x9(t)};let a=fS(uS(e,t,2),n,r);return a&&t>a.s[0]-60?{x:a.x===x5?K(n,-10,10):(a.x[0]+a.x[1])/2,y:K(K(r,a.y[0]+9,a.y[1]-9),14,86)}:e.passagens.length?{x:0,y:K(r,14,54)}:i===`mar`&&t>a9.fundo?c9(t,e.lado):i===`borda`||i===`mar`?{x:0,y:t<60?r9:r}:{x:0,y:40}}function mS(e,t,n,r){let i=e.cena?.pedras.find(e=>t<e.s[1]+2&&t>e.s[0]-40&&r>e.y[0]-2&&r<e.y[1]);if(i)return i.x[0]<-30?[i.x[1]+gS,27]:[-27,i.x[0]-gS];let a=fS(uS(e,t,2),n,r);if(a&&a.x!==x5&&(e.nome===`frestas`||t>a.s[0]-60))return[Math.max(-27,a.x[0]+gS),Math.min(27,a.x[1]-gS)];if(e.nome===`parede`){let n=e.lajes.find(e=>t<e.ate+2);if(!n)return[-27,27];let r=t=>e.lajes.some(e=>e.lado===t&&e.de===n.de);return[r(-1)?-12:-27,r(1)?12:27]}return[-27,27]}var hS={local:null,lado:1},gS=2.8,_S=3.6,vS=1.6,yS=1.7,bS=3,xS={descola:.5,comeca:.58,cheia:.72,fundo:8,forca:.4,ate:.5,solto:.02,empurra:.25,perdoa:.35},SS=2,CS=e=>Math.min(90,SS*e*e),wS={passo:10,menor:8,maior:12,depois:14,antes:18,entre:40};function TS(e,t,n,r){let i=[],{passo:a,menor:o,maior:s,entre:c}=wS,l=t.s-wS.antes-e.s-wS.depois,u=[];for(;;){let e=l-(u.length?c:0),t=Math.min(s,Math.floor(e/a)+1);if(t<o)break;u.push(t),l=e-(t-1)*a}let d=l/(u.length+1),f=e.s+wS.depois+d;for(let o of u){for(let s=0;s<o;s++)i.push({s:f-r,x:av(e.x,t.x,q(Math.max(e.s,n),t.s,f)),y:av(e.y,t.y,q(e.s,t.s,f)),fila:s,pega:!1}),f+=a;f+=c-a+d}return i}var ES=1500,eC=class{trechos=[];colisao=new _v([]);tuneis=[];versao=0;modulo=`largada`;trecho;s=0;distancia=0;silencio=0;submersa=!1;naAgua=!1;get deGraca(){return this.contorna>0||this.antes.valem&&this.antes.y-this.antes.chao<14}get semGrude(){let{cena:e,passagens:t,lado:n}=this.trecho;if(e?.tipo===`lado`&&this.antes.x*n<0&&this.s<217)return!0;let r=e=>this.s>e[0]-14&&this.s<e[1]+10;return t.some(e=>e.y!==x5&&r(e.s))||this.antes.y>50&&!!e?.pedras.some(e=>r(e.s))}raspa=0;quer={virar:0,subir:0,frear:0};forcou=0;rendeu=0;caiu=!1;contato=iv();batidas=0;contorna=0;gira=0;escorrega=0;rumoAntes=0;sAntes=0;marco=0;antes={x:0,y:0,chao:-99,cima:100,valem:!1};sopro=0;presa=0;montados=0;ultimo={s:0,x:0,y:40};ergue=0;sortear;novoSorteio;constructor(e=_7){this.novoSorteio=e,this.recomecar()}recomecar(){this.trechos=[],this.montados=this.ergue=0,this.ultimo={s:45,x:0,y:40},this.sortear=this.novoSorteio(),this.silencio=this.s=this.distancia=this.marco=this.presa=0,this.caiu=this.antes.valem=this.submersa=this.naAgua=!1,this.raspa=this.forcou=this.rendeu=0,this.sopro=this.batidas=this.contorna=this.gira=this.escorrega=0,this.modulo=`largada`,this.montar({nome:`largada`,lado:1,arranjo:0,aperto:1,guia:1},0),this.trecho=this.trechos[0],this.completar(),this.juntar()}largada(){return{posicao:v9(0,44,40),direcao:h9}}frente={x:p9.x,y:0,z:p9.z};lugar=v9;onde(e){let[t,n]=[e.x-_9.x,e.z-_9.z];return{x:t*m9.x+n*m9.z,s:t*p9.x+n*p9.z}}montar({nome:e,lado:t,arranjo:n,aperto:r,guia:i,cena:a},o){let[s,c]=[p9.x*o,p9.z*o],l=a?u7(a,t):null,u=x7[n].map(e=>({...e,lado:e.lado*t})),d=e===`frestas`?e9[n].map(([e,n,i])=>[e,n*t,Math.max(t9,i*r)]):[],f=rS[e]({lajes:u,vaos:d,cena:l,arranjo:n}),p=l?.passagens??iS(e,n,d);for(let e of f)e.centro.x+=s,e.centro.z+=c;let m=null;if(e===`vento`){let e=[],r=b7.vento-15;for(let i=15;i<=r;i+=15)e.push(v9(t*n9[n](K((i-25)/(r-35),0,1)),x9(i),o+i));m={pontos:e,raio:12}}this.trechos.push({nome:e,de:o,pedras:f,tunel:m,lado:t,arranjo:n,lajes:u,vaos:d,cena:l,passagens:p,fagulhas:this.semear(e,o,aS(e,t,n,d,l,i)),vez:this.montados++})}semear(e,t,n){if(e===`vento`||e===`borda`||e===`mar`)return this.ultimo={s:t+b7[e],x:0,y:40},[];let r=[],i=this.trechos.at(-1)?.nome===`parede`;return n.forEach((e,n)=>{let a={...e,s:e.s+t};n===0&&r.push(...TS(this.ultimo,a,i?t-10:0,t)),this.ultimo=a}),r}completar(){let e=this.trecho.de+b7[this.trecho.nome]+ES;for(;;){let t=this.trechos[this.trechos.length-1],n=t.de+b7[t.nome];if(n>=e)return;this.montar(this.sortear(),n)}}juntar(){this.colisao=new _v(this.trechos.flatMap(e=>e.pedras)),this.tuneis=this.trechos.flatMap(e=>e.tunel??[]),this.versao++}noMar(e){let t=this.trechos.find(t=>t.nome===`mar`&&e>=t.de&&e<t.de+b7.mar);return t?{local:e-t.de,lado:t.lado}:null}fundo(e,t){let{local:n}=this.noMar(this.onde({x:e,y:0,z:t}).s)??hS;return n!==null&&n>a9.boca&&n<d9?-99:0}faltaSair(e){return!this.naAgua||this.s<a9.volta?null:Math.max(0,u9-this.s)/Math.max(15,e.velocidade*.92)}descerCamera(e,t){let n=e.posicao,{x:r,s:i}=this.onde(n),{local:a,lado:o}=this.noMar(i)??hS;if(a===null||a<a9.boca||a>d9)return;let s=Math.hypot(n.x-t.posicao.x,n.z-t.posicao.z);n.y=Math.min(n.y,t.posicao.y-Math.tan(e.inclinacao)*s+2.2);let c=c9(a,o);if(a>a9.fundo&&c.y<0){let e=Math.hypot((r-c.x)/(c.rx-1.5),(n.y-c.y)/(c.ry-1.5));if(e>1){let t=(r-c.x)*(1/e-1);n.x+=m9.x*t,n.z+=m9.z*t,n.y=c.y+(n.y-c.y)/e}}}adiante(e){let t=this.trechos.find(t=>e<t.de+b7[t.nome])??this.trechos[this.trechos.length-1];return{cima:oS(t.nome,e-t.de).cima,chao:sS(t.nome,e-t.de)}}guiar(e,t){let{s:n}=this.onde(t.posicao);if(this.rumoAntes=t.direcao,this.sAntes=n,this.quer=e,t.voltando)return e;if(this.trecho.passagens.length&&this.modulo!==`frestas`&&this.presa>bS){let t=1-q(bS,4,this.presa);e={...e,subir:e.subir*t,virar:e.virar*t}}let{y:r}=t.posicao,i=Math.max(18,t.velocidade*lS),{local:a,lado:o}=this.noMar(n)??hS;if(a!==null&&a>60&&a<a9.chega)return this.levarNoMar(e,t,a,o,i,this.adiante(n+i));let s=this.adiante(n+i),c=e=>{let t=Math.atan2(e,i);return t>0?t/G.subidaMaxima:t/G.mergulhoMaximo},l=Math.min(e.subir,Math.max(-1,c(s.cima-r))),u=q(18,9,r-this.adiante(n).chao);return u>0&&(l=Math.max(l,av(-1,Math.min(.75,c(s.chao+cS-r)),u))),l===e.subir?e:{...e,subir:l}}levarNoMar(e,t,n,r,i,a){let[o,s]=[c9(Math.max(n,a9.fundo),r),c9(Math.max(n+i,a9.fundo),r)],{x:c}=this.onde(t.posicao),{y:l}=t.posicao,u=e=>{let t=Math.atan2(e,i);return t>0?t/G.subidaMaxima:t/G.mergulhoMaximo},d=e=>1-Math.min(1,Math.abs(e)*2.5),f=a9.raio-5,p=n<a9.fundo-20?Math.max(Math.min(e.subir,u(a.cima-l)),u(a.chao+a9.raio-3-l)):K(e.subir+d(e.subir)*u(s.y-l),u(s.y-f-l),Math.max(u(s.y+f-l),u(s.y-f-l))),m=h9-Math.atan2(s.x-o.x+(o.x-c)*.5,i),h=e.virar+d(e.virar)*K(-ov(t.direcao,m)*1.6,-.8,.8);return{...e,subir:K(p,-1,1),virar:h}}amparar(e,t,n){let r=e.posicao,i=this.s,[a,o]=mS(this.trecho,i,t,r.y),s=ov(e.direcao,h9),c=0,l=uS(this.trecho,i);if(l.length&&l[0].x!==x5){let n=Math.max(0,l[0].s[0]-2-i)/(e.velocidade*Math.max(.3,Math.cos(s))),a=t+Math.sin(s)*e.velocidade*n,[o,u]=mS(this.trecho,i,a,r.y),d=a<o?o-a:a>u?u-a:0;n<.7&&Math.abs(d)<_S&&(c=K(d/Math.max(.12,n*.7),-16,16))}let u=0;if(l.length&&l[0].y!==x5&&i>l[0].s[0]-60){let n=Math.max(0,l[0].s[0]-2-i)/(e.velocidade*Math.max(.3,Math.cos(e.inclinacao))),a=r.y+Math.sin(e.inclinacao)*e.velocidade*n,[o,s]=[fS(l,t,a).y[0]+2.4,fS(l,t,a).y[1]-2.4],c=a<o?o-a:a>s?s-a:0;if(n<.7&&Math.abs(c)<_S&&(u=K(c/Math.max(.12,n*.7),-16,16)),this.contorna>0){let[e,n]=fS(l,t,r.y).y;u=K((K(r.y,e+5.4,n-5.4)-r.y)*2.5,-14,14),Math.abs(u)>3&&(this.contorna=Math.max(this.contorna,.5))}}if(this.ergue+=(u-this.ergue)*(1-Math.exp(-n/.07)),Math.abs(this.ergue)>.01&&(r.y+=this.ergue*n),e.batidas!==this.batidas&&(e.batidas>this.batidas&&(this.contorna=vS),this.batidas=e.batidas),this.contorna>0){this.contorna-=n;let i=K(t,a,o)-t;this.colisao.maisPerto(r,6,this.contato);let{distancia:s,normal:l}=this.contato,u=s<5&&l.x*p9.x+l.z*p9.z<-.5;if(u){let e=Math.max(0,4-s)*7*n;r.x+=l.x*e,r.z+=l.z*e}Math.abs(i)>.2&&(c=K(i*2.5,-8,8)*(1-.7*Math.abs(e.intensidadeCurva)));let d=h9-Math.atan2(i,u?5:14);this.gira+=(K(ov(this.rumoAntes,d)*4,-1.7,yS)*(1-.7*Math.abs(e.intensidadeCurva))-this.gira)*(1-Math.exp(-n/.09));let f=q(0,.4,this.contorna),{intensidadeCurva:p}=e,m=s<6&&(l.x*Math.cos(e.direcao)-l.z*Math.sin(e.direcao))*p<-.05?0:-p*e.ajustes.forcaCurva*n;e.direcao=this.rumoAntes+(this.gira*n+m)*f+ov(this.rumoAntes,e.direcao)*(1-f),!u&&Math.abs(i)<.2&&Math.abs(ov(e.direcao,h9))<.15&&(this.contorna=Math.min(this.contorna,.5));let h=this.sAntes-this.onde(r).s;h>0&&(!u||s>3)&&(r.x+=p9.x*h*.7,r.z+=p9.z*h*.7)}else this.gira=0;this.escorrega+=(c-this.escorrega)*(1-Math.exp(-n/.07)),Math.abs(this.escorrega)>.01&&(r.x+=m9.x*this.escorrega*n,r.z+=m9.z*this.escorrega*n)}soprar(e,t){let n=e.posicao,{chao:r,cima:i}=this.adiante(this.onde(n).s),a=this.antes,o=0;if(a.valem&&Math.abs(n.y-a.y)<90*t&&Math.abs(r-a.chao)<90*t){let s=(n.y-a.y)/t,c=n.y-r;(o=Math.max(0,(r-a.chao)/t-s-(c-cS)*2.4))===0&&n.y>i&&(o=-Math.min(22,(n.y-i)*.8)),c<18&&this.modulo===`vento`&&e.velocidade<40&&(e.velocidade+=16*t),this.modulo===`mar`&&this.s>a9.boca&&e.velocidade<50&&(e.velocidade+=(20+Math.max(0,42-e.velocidade)*5)*t)}this.sopro+=(o-this.sopro)*(1-Math.exp(-t/(o>this.sopro?.05:o<0?.5:.2))),Math.abs(this.sopro)>.01&&(n.y+=this.sopro*t),this.antes={x:this.onde(n).x,y:n.y,chao:r,cima:i,valem:!0}}passo(e,t){let n=e.posicao,{x:r,s:i}=this.onde(n);this.distancia=Math.max(this.distancia,i);let a=this.trechos.findIndex(e=>i<e.de+b7[e.nome]);a<0&&(a=this.trechos.length-1);let o=this.trecho=this.trechos[a];this.modulo=o.nome,this.s=i-o.de,a>1&&(this.trechos.splice(0,a-1),this.completar(),this.juntar()),this.submersa=this.modulo===`mar`&&this.s>a9.boca&&this.s<d9&&n.y<0,this.submersa&&(this.caiu=!0),this.modulo===`mar`?this.s<a9.volta?this.naAgua||=this.submersa:this.naAgua&&=this.submersa:this.naAgua=!1;let s=(this.modulo===`borda`||this.modulo===`mar`)&&!this.caiu;if(this.modulo===`mar`?this.caiu||=this.s>a9.chega:this.modulo===`borda`?this.s>100&&n.y<90&&e.inclinacao>-.45&&(this.caiu=!0):this.caiu=!1,this.silencio=K(this.silencio+(s?t/.8:-t/.1),0,1),e.voltando){this.antes.valem=!1;return}this.soprar(e,t),this.amparar(e,r,t);let{lado:c}=oS(this.modulo,this.s),l=0;if(this.modulo===`mar`&&this.s>a9.boca&&this.s<d9){let e=c9(this.s,this.trecho.lado),i=(n.y-e.y)/e.ry;l=e.x,c=(e.rx-5)*Math.sqrt(Math.max(.1,1-i*i));let a=Math.hypot((r-l)/e.rx,i);if(a>.85&&n.y<0){let o=Math.min(40,400*(a-.85))*t/a;n.y-=i*o,n.x-=m9.x*((r-l)/e.rx)*o,n.z-=m9.z*((r-l)/e.rx)*o}}this.raspar(e,r,t);let u=Math.abs(r-l)-c;if(u>0){let e=-Math.sign(r-l)*Math.min(u,CS(u)*t);n.x+=m9.x*e,n.z+=m9.z*e}this.presa+=t,i>this.marco+15&&([this.marco,this.presa]=[i,0]);let d=q(bS,4,this.presa);if(d>0){let i=pS(this.trecho,this.s,r,n.y),a=K(i.x-r,-1,1)*16*d*t;n.x+=m9.x*a,n.z+=m9.z*a,n.y+=K((i.y-n.y)/4,-1,1)*14*d*t,e.direcao+=K(ov(e.direcao,h9-Math.atan2(i.x-r,8))*6,-4,4)*d*t}let f=this.modulo===`mar`&&this.s>a9.boca,p=f&&this.s<d9?h9-Math.atan2(c9(this.s+10,this.trecho.lado).x-c9(this.s,this.trecho.lado).x,10):h9,m=ov(e.direcao,p),h=d>0?0:f?1.6*q(.3,.75,Math.abs(m)):q(1.2,1.9,Math.abs(m));h>0&&(e.direcao+=Math.sign(m)*h*2*t)}raspar(e,t,n){if(this.raspa=0,this.modulo!==`mar`)return;let r=c9(this.s,this.trecho.lado),[i,a]=[(t-r.x)/r.rx,(e.posicao.y-r.y)/r.ry],o=Math.hypot(i,a);if(o<xS.descola&&(this.forcou=this.rendeu=0),this.s<a9.fundo||e.posicao.y>-xS.fundo||o<xS.descola)return;let s=(this.quer.virar*i+this.quer.subir*a)/o;o>xS.cheia&&(this.forcou+=s>xS.empurra?n:-Math.min(this.forcou,n*.25)),this.forcou>xS.perdoa&&(this.rendeu=xS.ate),s>xS.solto||this.quer.frear>.1||e.giro>0||this.rendeu>=xS.ate||(this.raspa=xS.forca*q(xS.comeca,xS.cheia,o)*Math.min(1,e.velocidade/50),this.rendeu+=this.raspa*n)}get clima(){let e=this.modulo===`vento`||this.s>b7[this.modulo]-60&&this.trechos[this.trechos.indexOf(this.trecho)+1]?.nome===`vento`;return{alto:e||this.modulo===`borda`||this.modulo===`mar`&&!this.caiu,tenso:(this.modulo===`frestas`||this.modulo===`onda`||this.modulo===`cena`&&this.s>130&&this.s<340)&&!e,silencio:this.silencio}}},tC=32,nC=6,rC=`
varying vec3 ponto; // lado, altura e metros desde o começo do módulo
varying float volta;
uniform float clara;
float risco(float v, float grossa) {
  float w = fwidth(v) + 1e-4;
  float d = abs(fract(v + 0.5) - 0.5);
  return (1.0 - smoothstep(grossa, grossa + w * 1.5, d)) * (1.0 - smoothstep(0.15, 0.5, w));
}
void main() {
  if (ponto.y > 0.0) discard;
  float longe = distance(cameraPosition, onde);
  float alto = smoothstep(-52.0, 0.0, ponto.y);
  float teto = 0.5 + 0.5 * sin(volta);
  vec3 cor = mix(vec3(0.010, 0.085, 0.170), vec3(0.050, 0.420, 0.480), clamp(alto * 0.75 + teto * 0.3, 0.0, 1.0));
  cor += vec3(0.05, 0.20, 0.22) * max(risco(ponto.z / 10.0, 0.012), 0.6 * risco(volta * 1.2732, 0.010)) * exp(-longe * 0.006);
  // Ao longe, tudo se junta em um azul só
  cor = mix(vec3(0.030, 0.270, 0.360), cor, exp(-longe * 0.0045));
  // A beira, onde o cano encontra a superfície
  cor = mix(cor, vec3(0.55, 0.85, 0.85), smoothstep(-1.6, 0.0, ponto.y));
  gl_FragColor = vec4(cor, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,iC=class{malhas=[];versao=-1;geometria;material;cena;constructor(e){this.cena=e;let[t,n,r,i]=[[],[],[],[]],a=Math.ceil((a9.chega-a9.boca)/nC)+1;for(let e=0;e<a;e++){let a=a9.boca+e*nC,o=c9(a);for(let s=0;s<=tC;s++){let c=s/tC*Math.PI*2,[l,u]=[o.x+Math.cos(c)*o.rx,o.y+Math.sin(c)*o.ry],d=y9(l,u,a);if(t.push(d.x,d.y,d.z),n.push(l,u,a),r.push(c),e&&s){let[t,n]=[e*33+s,(e-1)*33+s];i.push(n-1,n,t-1,n,t,t-1)}}}let o=this.geometria=new ea;o.setAttribute(`position`,new U(t,3)),o.setAttribute(`doCano`,new U(n,3)),o.setAttribute(`emVolta`,new U(r,1)),o.setIndex(i),this.material=new fd({side:2,vertexShader:`attribute vec3 doCano; attribute float emVolta; varying vec3 ponto, onde; varying float volta;
void main() {
  ponto = doCano;
  volta = emVolta;
  vec4 m = modelMatrix * vec4(position, 1.0);
  onde = m.xyz;
  gl_Position = projectionMatrix * viewMatrix * m;
}`,fragmentShader:`varying vec3 onde;
${rC.replace(`uniform float clara;
`,``)}`})}set visivel(e){for(let t of this.malhas)t.visible=e&&t.userData.usa}atualizar(e){if(e.versao===this.versao)return;this.versao=e.versao;let t=e.trechos.filter(e=>e.nome===`mar`);for(;this.malhas.length<t.length;){let e=new wo(this.geometria,this.material);e.matrixAutoUpdate=!1,e.frustumCulled=!1,this.cena.add(e),this.malhas.push(e)}this.malhas.forEach((n,r)=>{if(n.visible=n.userData.usa=r<t.length,!n.visible)return;let{x:i,z:a}=e.lugar(0,0,t[r].de),[o,s,c]=t[r].lado<0?b9:[1,0,1];n.matrix.set(o,0,s,i,0,1,0,0,s,0,c,a,0,0,0,1),n.matrixWorldNeedsUpdate=!0,n.updateMatrixWorld()})}},aC={parede:`#8d8a92`,raspar:`#d9c3a0`,quebrada:`#6d6878`,chao:`#7f8a78`},oC=160,sC=Math.hypot(yy.x,yy.z),cC=`vec2(${(yy.x/sC).toFixed(4)}, ${(yy.z/sC).toFixed(4)})`,lC={chave:`pista-cinza`,uniformes:{},macia:!0,declaracoes:`
float risco(float v) {
  float w = fwidth(v) + 1e-4;
  float d = abs(fract(v + 0.5) - 0.5);
  return (1.0 - smoothstep(0.012, 0.012 + w * 1.5, d)) * (1.0 - smoothstep(0.15, 0.5, w));
}`,cor:`{
  vec3 n = normalize(vFora);
  vec3 base = diffuseColor.rgb;
  float ao_longo = dot(vMundo.xz, ${cC});
  float lado = dot(vMundo.xz, vec2(-${cC}.y, ${cC}.x));
  float deitada = step(0.7, abs(n.y));
  float r = max(risco(ao_longo / 10.0) * step(abs(dot(n.xz, ${cC})), 0.9), risco(mix(vMundo.y, lado, deitada) / 10.0) * 0.6);
  base *= 1.0 - 0.34 * r;
  float luz = smoothstep(-0.8, 0.8, dot(n, DE_ONDE)) * mix(0.35, 1.0, solAqui);
  outgoingLight = base * mix(vec3(0.42, 0.40, 0.52), vec3(1.22, 1.10, 0.94), luz);
}`},uC=class{malha;versao=-1;m=new B;cores=Object.fromEntries(Object.entries(aC).map(([e,t])=>[e,new H(t)]));constructor(e,t){this.malha=new Cs(new hc(1,1,1),t.materialComSombra(lC),oC),this.malha.frustumCulled=!1,this.malha.setColorAt(0,this.cores.parede),e.add(this.malha)}set visivel(e){this.malha.visible=e}atualizar(e){if(e.versao===this.versao)return;this.versao=e.versao;let{m:t,malha:n}=this,r=0;for(let i of e.trechos)for(let e of i.pedras){if(r>=oC)break;let[i,a,o]=e.eixos,[s,c,l]=[e.meio.x*2,e.meio.y*2,e.meio.z*2];t.set(i.x*s,a.x*c,o.x*l,e.centro.x,i.y*s,a.y*c,o.y*l,e.centro.y,i.z*s,a.z*c,o.z*l,e.centro.z,0,0,0,1),n.setMatrixAt(r,t),n.setColorAt(r++,this.cores[e.tom])}n.count=r,n.instanceMatrix.needsUpdate=!0,n.instanceColor.needsUpdate=!0}},dC=`#e2593f`,fC=`#f2866a`,pC=`#2a2333`,mC=`#4a3438`;function hC(){let e=[],t=[],n=[],r=(r,...i)=>{let a=new H(r);for(let r of i)e.push(...r),t.push(Math.max(0,Math.abs(r[0])-.04)),n.push(a.r,a.g,a.b)},[i,a,o,s]=[[0,.01,-.24],[0,.01,.22],[0,.06,-.02],[0,-.05,-.02]];for(let e of[-1,1]){let t=[e*.055,.005,-.02];r(dC,i,t,o),r(dC,a,o,t),r(fC,i,s,t),r(fC,a,t,s),r(dC,[0,.025,-.4],[e*.022,.01,-.2],[0,.04,-.2]),r(mC,[0,-.01,-.52],[e*.014,.015,-.38],[0,.03,-.38]),r(dC,[0,.02,.16],[e*.085,.01,.35],[0,.015,.33]);let[n,c,l,u]=[[e*.04,.02,-.12],[e*.04,.015,.1],[e*.28,.03,-.15],[e*.27,.02,.07]],[d,f]=[[e*.41,.025,-.1],[e*.39,.02,.05]];r(dC,n,l,c),r(fC,c,l,u),r(dC,l,d,u),r(fC,u,d,f),r(pC,d,[e*.5,.02,.03],f)}let c=new ea;return c.setAttribute(`position`,new U(e,3)),c.setAttribute(`asa`,new U(t,1)),c.setAttribute(`color`,new U(n,3)),c.computeVertexNormals(),c}var gC=2.7,_C=class{grupo=new V;malha;jeito;tamanhos;m=new B;q=new et;giro=new nn(0,0,0,`YXZ`);p=new I;t=new I;constructor(e,t){let n=hC();this.jeito=new hs(new Float32Array(t*2),2),n.setAttribute(`jeito`,this.jeito);let r=new md({vertexColors:!0,side:2,emissive:dC,emissiveIntensity:.28});r.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`void main() {`,`attribute float asa;
attribute vec2 jeito;
void main() {`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
  float ang = jeito.x + jeito.y * smoothstep(0.2, 0.46, asa);
  transformed.y += sin(ang) * asa;
  transformed.x -= sign(position.x) * asa * (1.0 - cos(ang));`)},r.customProgramCacheKey=()=>`ave`,this.malha=new Cs(n,r,t),this.malha.frustumCulled=!1,this.tamanhos=Array(t).fill(0),this.grupo.add(this.malha),e.add(this.grupo)}atualizar(e,t){let n=!1;e.aves.forEach((e,r)=>{this.tamanhos[r]=e.espera>0?0:Math.min(1,this.tamanhos[r]+t*4);let i=this.tamanhos[r];n||=i>0;let a=Math.hypot(e.v.x,e.v.z);this.giro.set(Math.atan2(e.v.y,Math.max(6,a))*.8,Math.atan2(-e.v.x,-e.v.z),e.deitar*.9),this.m.compose(this.p.set(e.p.x,e.p.y,e.p.z),this.q.setFromEuler(this.giro),this.t.setScalar(gC*i)),this.malha.setMatrixAt(r,this.m);let o=.12+e.esforco*.75;this.jeito.setXY(r,.14+Math.sin(e.fase)*o,Math.sin(e.fase-1.1)*o*.6)}),this.malha.visible=n,this.malha.instanceMatrix.needsUpdate=!0,this.jeito.needsUpdate=!0}},vC=[[8,6,2,0],[10.8,8.5,2.9,.16],[9.4,2.5,1.6,.33],[13,5.5,2.4,.5]],yC=vC.length*2,bC=1,xC=2.6,SC=16,CC=5,wC=-1.2,TC=13,EC=.75,ew=class{peixes=[];olhar=0;aoRespingar=()=>{};colisao;contato=iv();rente=0;descanso=0;confere=0;batidas=0;direcao=0;curva=0;susto=!1;olhares=[];constructor(e){this.colisao=e,this.reiniciar()}reiniciar(){this.rente=this.descanso=this.confere=this.batidas=this.curva=this.olhar=0,this.olhares=[],this.susto=!1,this.peixes=[-1,1].flatMap(e=>vC.map((t,n)=>({p:{x:0,y:wC,z:0},v:{x:0,y:0,z:0},lado:e,vaga:n,estado:`fora`,t:0,abre:0,longe:[0,0]})))}get ativo(){return this.peixes.some(e=>e.estado!==`fora`)}passo(e,t,n,r=[0,0]){if(n<=0)return;this.curva=J(this.curva,K(ov(this.direcao,e.direcao)/n,-3,3),.08,n),this.direcao=e.direcao;let i=e.batidas!==this.batidas;this.batidas=e.batidas,this.rente=e.rasanteNaAgua>.15&&!(e.solo>0)&&!e.voltando?this.rente+n:0,this.ativo||(this.descanso-=n,this.descanso<=0&&this.rente>bC&&(this.confere-=n)<=0&&(this.confere=.25,this.tentar(e,t,r)));let a=this.susto||i||e.voltando||e.posicao.y>TC||Math.abs(this.curva)>EC;this.susto=!1;for(let t of this.peixes)t.estado!==`fora`&&this.mover(t,e,a,n);let o=this.olhares[0];this.olhar=J(this.olhar,o?.lado??0,.16,n),o&&(o.tempo-=n)<=0&&this.olhares.shift()}tentar(e,t,[n,r]){if(Math.abs(this.curva)>EC*.5)return;let i=e.posicao,a=e.velocidade*3.6+14,[o,s]=[Math.sin(e.direcao),Math.cos(e.direcao)];for(let e of[0,.5,1]){let[t,n]=[i.x-o*a*e,i.z-s*a*e];if(o2.some(([e,r,i])=>Math.hypot(t-e,n-r)<i))return}if(t.some(e=>{let[t,n]=[e.centro.x-i.x,e.centro.z-i.z],r=-t*o-n*s;return r>-10&&r<a+60&&Math.abs(t*s-n*o)<30+Math.max(0,r)*.7&&e.centro.y<60}))return;let c=n===r?[-1,1]:[n<r?-1:1];if(c.every(t=>this.cabe(e,t,a))){this.descanso=SC;for(let e of this.peixes)c.includes(e.lado)&&([e.estado,e.t,e.abre]=[`espera`,-vC[e.vaga][3]-(e.lado>0?.1:0),0]);for(let e of c)this.olhares.push({lado:e,tempo:c.length>1?1.1:1.8})}}cabe(e,t,n){return!this.colisao||[7,13.5].every(r=>{let[i,a]=[this.daFera(e,t*r,0,2),this.daFera(e,t*r,n,2)];return this.colisao.caminhoLivre(i,a,CC)>=1})}daFera(e,t,n,r){let[i,a]=[Math.sin(e.direcao),Math.cos(e.direcao)];return{x:e.posicao.x+a*t-i*n,y:r,z:e.posicao.z-i*t-a*n}}mover(e,t,n,r){e.t+=r;let[i,a,o]=vC[e.vaga];if(e.estado===`espera`){n?e.estado=`fora`:e.t>=0&&([e.estado,e.t,e.p]=[`plana`,0,this.lugar(t,e,i,a,o)]);return}let s={...e.p};if(e.estado===`plana`){let c=this.lugar(t,e,i,a,o);e.v={x:(c.x-s.x)/r,y:(c.y-s.y)/r,z:(c.z-s.z)/r},e.p=c,e.abre=q(.1,.4,e.t),s.y<0&&c.y>=0&&this.aoRespingar(c,e.v,e.lado,!0);let l=this.colisao?this.colisao.maisPerto(c,8,this.contato).distancia<1.5:!1;if(this.susto||=l,e.t>xC||n||l){[e.estado,e.t]=[`mergulha`,0];let[n,r]=[Math.sin(t.direcao),Math.cos(t.direcao)],[i,a]=[c.x-t.posicao.x,c.z-t.posicao.z];e.longe=[i*r-a*n,-i*n-a*r],e.v.y=K(e.v.y,-1,1)}return}let c=e.v.y-11*r,l=this.daFera(t,e.longe[0]+e.lado*4*e.t,e.longe[1]-5*e.t-5*e.t*e.t,s.y+c*r);e.v={x:(l.x-s.x)/r,y:c,z:(l.z-s.z)/r},e.p=l,e.abre=1-q(.15,.5,e.t),s.y>=0&&e.p.y<0&&this.aoRespingar(e.p,e.v,e.lado,!1),e.p.y<wC&&(e.estado=`fora`)}lugar(e,t,n,r,i){let a=t.t/xC,o=1-(1-Math.min(1,t.t/.7))**2,s=wC+(i-wC)*o-i*.3*q(.35,1,a)+Math.sin(t.t*3.1+t.vaga*2+t.lado)*.16*o;return this.daFera(e,t.lado*(n+(1-o)*1.5),r+4-a*7,s)}},tw={dorso:`#3f86c9`,risco:`#23466b`,nadadeira:`#c4ecf2`,contorno:`#1d2f52`,barriga:`#f8e8cb`,olho:`#2a2333`},nw=3,rw=144,iw=24,aw=.6,ow=.9;function sw(){let e=[],t=[],n=[],r=(r,i,...a)=>{let o=new H(r);for(let r of a)e.push(...r),t.push(i?Math.max(0,Math.abs(r[0])-.05):0),n.push(o.r,o.g,o.b)},i=(e,t)=>{let n=e.length,i=[0,1,2].map(t=>e.reduce((e,n)=>e+n[t],0)/n),a=e.map(e=>e.map((e,n)=>i[n]+(e-i[n])*t));for(let t=0;t<n;t++){let i=(t+1)%n;r(tw.contorno,!0,e[t],e[i],a[t]),r(tw.contorno,!0,a[t],e[i],a[i]),t>0&&t<n-1&&r(tw.nadadeira,!0,a[0],a[t],a[t+1])}},a=[[-.5,.004,.004],[-.4,.05,.055],[-.2,.078,.085],[.08,.068,.075],[.3,.032,.036],[.36,.02,.03]];for(let e=0;e+1<a.length;e++){let[[t,n,i],[o,s,c]]=[a[e],a[e+1]];for(let e of[-1,1]){let a=(a,l,u,d,f)=>{let[p,m,h,g]=[[e*n*l,i*u,t],[e*s*l,c*u,o],[e*n*d,i*f,t],[e*s*d,c*f,o]];r(a,!1,p,m,h),r(a,!1,h,m,g)};a(tw.dorso,0,1,.85,.5),a(tw.risco,.85,.5,1,.12),a(tw.barriga,1,.12,0,-1)}}for(let e of[-1,1])i([[e*.055,.03,-.24],[e*.36,.05,-.2],[e*.54,.06,-.04],[e*.5,.06,.03],[e*.06,.03,-.06]],.76),i([[e*.045,0,.1],[e*.21,.01,.2],[e*.19,.01,.25],[e*.04,0,.19]],.66),r(tw.olho,!1,[e*.054,.028,-.385],[e*.066,.03,-.345],[e*.06,0,-.36]);r(tw.dorso,!1,[0,.03,.33],[0,.16,.5],[0,0,.41]),r(tw.dorso,!1,[0,-.03,.33],[0,0,.41],[0,-.2,.54]);let o=new ea;return o.setAttribute(`position`,new U(e,3)),o.setAttribute(`asa`,new U(t,1)),o.setAttribute(`color`,new U(n,3)),o.computeVertexNormals(),o}var cw=class{grupo=new V;peixes;jeito;gotas;aneis;vivas=Array.from({length:rw},()=>({p:new I,v:new I,t:9,tamanho:1}));rodas=Array.from({length:iw},()=>({x:0,z:0,t:9,tamanho:1}));proxima=0;roda=0;tempo=0;m=new B;q=new et;giro=new nn(0,0,0,`YXZ`);p=new I;t=new I;constructor(e){let t=sw();this.jeito=new hs(new Float32Array(yC*2),2),t.setAttribute(`jeito`,this.jeito);let n=new md({vertexColors:!0,side:2});n.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`void main() {`,`attribute float asa;
attribute vec2 jeito;
void main() {`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
  float fecha = 1.0 - jeito.x;
  transformed.x -= sign(position.x) * asa * (fecha * 0.85 + (1.0 - cos(jeito.y)));
  transformed.z += asa * fecha * 0.8;
  transformed.y += asa * sin(jeito.y);`),e.fragmentShader=e.fragmentShader.replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
  totalEmissiveRadiance += diffuseColor.rgb * 0.34;`)},n.customProgramCacheKey=()=>`peixe`,this.peixes=new Cs(t,n,yC),this.gotas=new Cs(new Tu(.12,1),new ao({color:`#e6f7ff`,fog:!1}),rw);let r=new ed(.82,1,20);r.rotateX(-Math.PI/2),this.aneis=new Cs(r,new ao({color:`#d5ebe6`}),iw),this.grupo.add(this.peixes),e.add(this.grupo,this.gotas,this.aneis);for(let e of[this.peixes,this.gotas,this.aneis])e.frustumCulled=!1}respingar(e,t,n){let r=()=>Math.random()-.5;this.rodas[this.roda++%iw]={x:e.x,z:e.z,t:0,tamanho:n?1.5:1.9};for(let n=0;n<9;n++){let n=this.vivas[this.proxima++%rw];n.t=0,n.tamanho=.5+Math.random()*.8,n.p.set(e.x+r()*.6,.08,e.z+r()*.6);let i=.55+Math.random()*.35;n.v.set(t.x*i+r()*4,2.2+Math.random()*3,t.z*i+r()*4)}}mostrar(e){this.grupo.visible=this.gotas.visible=this.aneis.visible=e}atualizar(e,t){this.tempo+=t,this.peixes.visible=e.ativo,e.ativo&&(e.peixes.forEach((e,t)=>{let n=e.estado===`fora`||e.estado===`espera`,r=Math.max(8,Math.hypot(e.v.x,e.v.z)),i=Math.max(-.95,Math.min(.7,Math.atan2(e.v.y,r)*3.2));this.giro.set(i,Math.atan2(-e.v.x,-e.v.z),Math.sin(this.tempo*2.3+t)*.12-e.lado*.08),this.m.compose(this.p.set(e.p.x,e.p.y,e.p.z),this.q.setFromEuler(this.giro),this.t.setScalar(n?0:nw)),this.peixes.setMatrixAt(t,this.m),this.jeito.setXY(t,e.abre,.16+Math.sin(this.tempo*31+t*1.7)*.07)}),this.peixes.instanceMatrix.needsUpdate=this.jeito.needsUpdate=!0),this.gotas.visible=this.vivas.some(e=>e.t<aw),this.gotas.visible&&(this.vivas.forEach((e,n)=>{e.t+=t,e.v.y-=14*t,e.p.addScaledVector(e.v,t);let r=e.p.y<0?0:e.tamanho*Math.sqrt(Math.max(0,1-e.t/aw));this.gotas.setMatrixAt(n,this.m.makeScale(r,r*1.3,r).setPosition(e.p))}),this.gotas.instanceMatrix.needsUpdate=!0),this.aneis.visible=this.rodas.some(e=>e.t<ow),this.aneis.visible&&(this.rodas.forEach((e,n)=>{e.t+=t;let r=Math.min(1,e.t/ow),i=r<1?e.tamanho*(.3+r*.9):0;this.aneis.setMatrixAt(n,this.m.makeScale(i,1,i).setPosition(e.x,.09,e.z))}),this.aneis.instanceMatrix.needsUpdate=!0)}},lw=`jogo-voo:ventos`;function uw(e=Math.random){let t=-1;try{t=Number(localStorage.getItem(lw)??-1)}catch{}let n=f2.map((e,t)=>t).filter(e=>e!==t),r=n[Math.min(n.length-1,Math.floor(e()*n.length))];try{localStorage.setItem(lw,String(r))}catch{}return r}var dw=900,fw=170,pw=4,mw=55,hw=class{pontos;g=new ea;proximo=0;tempo=0;ultimo=-99;festa=0;resto=0;p=new I;q=new et;constructor(e){let t=(e,t)=>this.g.setAttribute(e,new di(new Float32Array(dw*t).fill(e===`vida`?-99:0),t).setUsage(ie));t(`position`,3),t(`vel`,3),t(`vida`,3),this.pontos=new cc(this.g,new fd({...Sx,uniforms:{tempo:{value:0},altura:{value:720},forte:{value:new H(E2.dourado)},claro:{value:new H(E2.costura)},azul:{value:new H(`#3cc4ff`)},azulClaro:{value:new H(`#d8fbff`)}},vertexShader:`attribute vec3 vel; attribute vec3 vida; uniform float tempo; uniform float altura; varying vec2 v; varying float vAzul;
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
}`})),this.pontos.frustumCulled=!1,this.pontos.renderOrder=60,this.pontos.onBeforeRender=e=>{this.pontos.material.uniforms.altura.value=e.getRenderTarget()?.height??e.domElement.height},e.add(this.pontos)}desfazer(e,t,n,r,i=!1){this.q.setFromUnitVectors(new I(0,0,1),this.p.set(t.x,t.y,t.z));let a=Math.cos(r.inclinacao);for(let t=0;t<fw;t++){let t=Math.random()*Math.PI*2,o=n*(.88+Math.random()*.28);this.p.set(Math.cos(t)*o,Math.sin(t)*o,0).applyQuaternion(this.q);let s=r.velocidade*(.45+Math.random()*.85),c=(Math.random()-.65)*5;this.nascer(e.x+this.p.x,e.y+this.p.y,e.z+this.p.z,-Math.sin(r.direcao)*a*s+this.p.x/o*c,Math.sin(r.inclinacao)*s+this.p.y/o*c+Math.random()*1.5,-Math.cos(r.direcao)*a*s+this.p.z/o*c,1.1+Math.random()*1.3,(.22+Math.random()*.3)*(i?-1:1))}this.marcar()}acompanhar(){this.festa=pw}soltar(e,t){let[n,r]=[Math.sin(e.direcao),Math.cos(e.direcao)],i=Math.cos(e.inclinacao);for(let a=0;a<t;a++){let t=Math.random()*Math.PI*2,[a,o]=[Math.cos(t),Math.sin(t)],s=1.2+Math.random()*3.6,c=3+Math.random()*5,l=(e.velocidade+14)*(.78+Math.random()*.24);this.nascer(e.posicao.x+r*a*s,e.posicao.y+o*s*.5,e.posicao.z-n*a*s,-n*i*l+r*a*c,Math.sin(e.inclinacao)*l+o*c,-r*i*l-n*a*c,.8+Math.random()*.9,.26+Math.random()*.34)}this.marcar()}parar(){this.festa=0,this.ultimo=-99,this.g.attributes.vida.array.fill(-99),this.marcar()}atualizar(e,t,n){if(this.tempo+=n,this.festa>0&&n>0){this.festa-=n,this.resto+=n*mw*Math.min(1,this.festa/1.2);let r=()=>Math.random()-.5,i=!1;for(;this.resto>=1;this.resto--)for(let n of[0,1]){t.pontaAsa(n,this.p);let a=e.velocidade*(.72+Math.random()*.2);this.nascer(this.p.x+r()*1.6,this.p.y+r()*.8,this.p.z+r()*1.6,-Math.sin(e.direcao)*a+r()*2,Math.sin(e.inclinacao)*a+r()*2,-Math.cos(e.direcao)*a+r()*2,.9+Math.random()*.9,.2+Math.random()*.25),i=!0}i&&this.marcar()}this.pontos.material.uniforms.tempo.value=this.tempo,this.pontos.visible=this.tempo<this.ultimo}nascer(e,t,n,r,i,a,o,s){let c=this.proximo++%dw;this.g.attributes.position.setXYZ(c,e,t,n),this.g.attributes.vel.setXYZ(c,r,i,a),this.g.attributes.vida.setXYZ(c,this.tempo,o,s),this.ultimo=Math.max(this.ultimo,this.tempo+o)}marcar(){for(let e of[`position`,`vel`,`vida`])this.g.attributes[e].needsUpdate=!0}},gw={longe:[170,250],curva:[0,.35],sobe:.25,desce:.4,gosto:`reto`},_w={longe:[140,190],curva:[0,.4],sobe:.22,desce:.3,gosto:`reto`},vw={longe:[130,200],curva:[.4,.95],sobe:.42,desce:.35,gosto:`curva`},yw={longe:[140,210],curva:[0,.7],sobe:.3,desce:.7,gosto:`mergulho`},bw={longe:[120,210],curva:[0,.95],sobe:.42,desce:.6,gosto:`fresta`},xw={longe:[110,145],curva:[0,.3],sobe:.18,desce:.25,gosto:`reto`},Sw=[22,210],Cw=600,ww=13,Tw=38,Ew=24;function eT(e,t=!1){return t?xw:e<=1?gw:e<=3?_w:e<=7?vw:e===9?bw:yw}var tT=(e,t,n,r)=>({x:e.x-Math.sin(t)*n,y:e.y+Math.tan(r)*n,z:e.z-Math.cos(t)*n});function*nT(e,t,n,r,i,a=!1,o=Math.random){let s=iv(),c=(t,n)=>e.maisPerto(t,n,s).distancia,l=e=>e.y>=Sw[0]&&e.y<=Sw[1]&&Math.hypot(e.x,e.z)<=Cw,u=(t,n,r)=>e.caminhoLivre(t,n,r)>=1;for(let e=0;e<14;e++){let s=e<3||a?eT(i,a):_w,f=Math.max(0,e-3)*.28,p=[];for(let e=0;e<Ew;e++){let a=s.longe[0]+o()*(s.longe[1]-s.longe[0]),u=(s.curva[0]+o()*(s.curva[1]+f-s.curva[0]))*(o()<.5?-1:1),d=-s.desce+o()*(s.desce+s.sobe);s.gosto===`mergulho`&&e%3&&(d=-.25-o()*(s.desce-.25)),n.y+Math.tan(d)*a<Sw[0]+5&&(d=Math.min(.42,Math.atan((Sw[0]+5+o()*15-n.y)/a))),n.y+Math.tan(d)*a>Sw[1]&&(d=Math.max(-.7,Math.atan((Sw[1]-5-o()*25-n.y)/a)));let m=tT(n,r+u,a,d);if(!l(m)||t.some(e=>Math.hypot(e.x-m.x,e.y-m.y,e.z-m.z)<70)||c(m,16)<16)continue;let h=o()*.6;s.gosto===`curva`&&(h+=Math.abs(u)*.35+(i>=6?d*3:0)),s.gosto===`mergulho`&&(h+=-d*2),s.gosto===`fresta`&&(h+=d*2.5),p.push({c:m,rumo:r+u,sobe:d,nota:h})}yield;for(let e of p){if(e.nota+=.5-c(e.c,40)/80,s.gosto!==`fresta`)continue;let t=[-1,1].filter(t=>!u(e.c,{x:e.c.x+Math.cos(e.rumo)*t*42,y:e.c.y,z:e.c.z-Math.sin(e.rumo)*t*42},.5)).length;e.nota+=[0,.5,2][t],yield}p.sort((e,t)=>t.nota-e.nota);for(let t of p){if(yield,!(i<=1&&e>10)&&!u(n,t.c,s.gosto===`fresta`?7:5)||(yield,!u(t.c,tT(t.c,t.rumo,e>10?Tw/2:s.gosto===`fresta`?Tw*1.6:Tw,0),4))||(yield,i<10&&e<12&&!(yield*d(t.c,t.rumo))))continue;let r={x:t.c.x-n.x,y:t.c.y-n.y,z:t.c.z-n.z},a=Math.hypot(r.x,r.y,r.z);return{centro:t.c,normal:{x:r.x/a,y:r.y/a,z:r.z/a},raio:ww,raioMaximo:Math.max(ww,Math.min(20,c(t.c,30)-1,t.c.y-2)),rumo:t.rumo,gosto:s.gosto===`mergulho`&&t.sobe>-.25?`reto`:s.gosto}}}return null;function*d(e,t){for(let n of[0,.45,-.45,.85,-.85])for(let r of[0,.35]){let i=tT(e,t+n,150,r);if(!(!l(i)||c(i,16)<16)&&(yield,u(e,i,5)))return!0}return!1}}function rT(...e){let t=nT(...e);for(;;){let e=t.next();if(e.done)return e.value}}var iT=110,aT=700,oT=.7,sT=40,cT=.5,lT=2,uT=-5e3,dT=class extends ox{perdoes=1;aoSequencia=()=>{};naHora=0;erros=0;falta=0;gosto=`reto`;pedras;sorte;primeiro;numero=0;voltou=!1;anterior=null;menor=1/0;andou=0;girou=0;batidasAntes=0;desdeBatida=99;conta=null;pronto=null;previsto={x:0,y:0,z:0,direcao:0};constructor(e,t,n=Math.random){super([...e,...Array.from({length:10},(e,t)=>({centro:{x:0,y:uT,z:0},normal:{x:0,y:0,z:1},raio:13,raioMaximo:13,rota:t+1}))]),this.primeiro=e.length,this.pedras=t,this.sorte=n,this.tamanhoRota=10,this.guardar()}get restam(){return this.perdoes===0?1/0:Math.max(0,this.perdoes-this.erros)}reiniciar(){super.reiniciar(),this.guardar()}novaRota(e){this.guardar(),this.numero=1,this.surgir(e)}passo(e,t,n){let r=this.anterior,i={...e.posicao};if(this.anterior=i,this.girou=e.giro>0?.35:this.girou-n,this.desdeBatida=e.batidas===this.batidasAntes?this.desdeBatida+n:0,this.batidasAntes=e.batidas,super.passo(e,t,n),!this.ligados||!r||e.voltando)return;if(this.falta>0){(this.falta-=n)<=0&&this.surgir(e);return}let a=this.esperado;if(!a)return;let o=a.normal,[s,c,l]=[r.x-a.centro.x,r.y-a.centro.y,r.z-a.centro.z],[u,d,f]=[i.x-a.centro.x,i.y-a.centro.y,i.z-a.centro.z],[p,m]=[s*o.x+c*o.y+l*o.z,u*o.x+d*o.y+f*o.z];if(p!==m&&p*m<=0){let n=p/(p-m),r=Math.hypot(s+(u-s)*n,c+(d-c)*n,l+(f-l)*n);if(r<=this.raio(a)+G.circuloPerdao)return this.pegar(e,t);if(this.numero>1&&p<0&&r<G.circuloPerdeu&&this.desdeBatida>lT)return this.errar()}let h=Math.hypot(u,d,f);if(this.menor=Math.min(this.menor,h),this.andou+=Math.hypot(i.x-r.x,i.y-r.y,i.z-r.z),this.andou>aT)return this.voltou=this.numero>1,this.esperar(this.numero,oT);h<this.menor+iT||(this.numero>1?this.errar():this.esperar(1,1))}preparar(e,t=1.5){if(!this.ligados||this.pronto||this.numero===0)return;if(this.falta>0){if(this.falta>1)return;let t=this.prever(e,this.falta);this.conta&&!this.serve(t)&&(this.conta=null),this.conta??=this.contar(t,this.numero,this.voltou)}else if(this.numero<10){let e=this.lista[this.primeiro+this.numero-1];this.conta??=this.contar({...e.centro,direcao:Math.atan2(-e.normal.x,-e.normal.z)},this.numero+1,!1)}if(!this.conta)return;let n=performance.now()+t;do{let e=this.conta.next();if(e.done){this.conta=null,this.pronto=e.value;return}}while(performance.now()<n)}contar(e,t,n){return this.previsto=e,nT(this.pedras,this.evitar(),{x:e.x,y:e.y,z:e.z},e.direcao,t,n,this.sorte)}evitar(){return this.lista.filter(e=>e.centro.y>0&&(e.rota<0||e.rota===this.numero&&!e.feito)).map(e=>e.centro)}prever(e,t){let[n,r]=[e.posicao,e.velocidade*t],i=r*Math.cos(e.inclinacao),a={x:n.x-Math.sin(e.direcao)*i,y:Math.max(3,n.y+Math.sin(e.inclinacao)*r),z:n.z-Math.cos(e.direcao)*i},o=r>1?this.pedras.caminhoLivre(n,a,6):1;return{x:n.x+(a.x-n.x)*o,y:n.y+(a.y-n.y)*o,z:n.z+(a.z-n.z)*o,direcao:e.direcao}}serve(e){let t=this.previsto;return Math.hypot(e.x-t.x,e.y-t.y,e.z-t.z)<sT&&Math.abs(ov(t.direcao,e.direcao))<cT}surgir(e){let t={...e.posicao,direcao:e.direcao},n=this.pronto&&this.serve(t)&&this.pedras.caminhoLivre(e.posicao,this.pronto.centro,4)>=1?this.pronto:null;if(this.pronto=this.conta=null,!(n||=(this.naHora++,rT(this.pedras,this.evitar(),e.posicao,e.direcao,this.numero,this.voltou,this.sorte))))return this.esperar(this.numero,.6);let r=this.lista[this.primeiro+this.numero-1];Object.assign(r,{centro:n.centro,normal:n.normal,raio:n.raio,raioMaximo:n.raioMaximo,feito:!1}),this.gosto=n.gosto,this.proximo=this.numero,this.falta=0,this.voltou=!1,this.menor=1/0,this.andou=0}pegar(e,t){let{numero:n}=this,r=this.primeiro+n-1,i=this.girou>0,a=Math.round(G.circuloPontos*n*this.vezes(i));this.lista[r].feito=!0,e.impulso(G.circuloImpulso),t.somar(a),n===10?(t.somar(G.rotaBonus),this.encerrar()):(this.numero++,this.surgir(e)),this.aoSequencia({tipo:n===10?`completa`:`pego`,indice:r,numero:n,pontos:a,manobra:i,brilho:i?this.brilho:0,restam:this.restam})}errar(){let{numero:e}=this,t=this.primeiro+e-1,n=this.restam>0;this.erros++,n?(this.voltou=!0,this.esperar(e,oT)):this.encerrar(),this.aoSequencia({tipo:n?`erro`:`fim`,indice:t,numero:e,pontos:0,manobra:!1,brilho:0,restam:this.restam})}esperar(e,t){this.numero=e,this.falta=t,this.proximo=0,this.pronto=this.conta=null;for(let e of this.lista)e.rota>0&&(e.feito=!0)}encerrar(){this.erros=0,this.voltou=!1,this.esperar(1,G.rotaEspera)}guardar(){this.erros=this.falta=0,this.voltou=!1,this.numero=this.proximo=0,this.pronto=this.conta=null;for(let e of this.lista)e.rota>0&&([e.feito,e.centro]=[!0,{x:0,y:uT,z:0}])}},fT=6,pT=class{malha;faixas;pos;cava;a=new I;b=new I;r=new I;descanso=null;constructor(e,t,n=0){this.cava=n,this.faixas=e;let r=e.length*2*fT,i=new ea;this.pos=new di(new Float32Array(r*3),3).setUsage(ie);let[a,o]=[[],[]],[s,c]=[new H,new H];e.forEach(({cores:[e,t]},n)=>{for(let n=0;n<2;n++)for(let n=0;n<fT;n++)s.set(e).lerp(c.set(t),Math.min(1,n/5*1.6)),a.push(s.r,s.g,s.b);for(let e=0;e+1<fT;e++){let t=n*2*fT+e;o.push(t,t+fT,t+1,t+1,t+fT,t+fT+1)}}),i.setAttribute(`position`,this.pos),i.setAttribute(`color`,new U(a,3)),i.setAttribute(`luz`,new U(new Float32Array(r*3),3)),i.setIndex(o),this.malha=new wo(i),this.malha.userData.tinta=`pele`,this.malha.frustumCulled=!1,t.add(this.malha)}esticar(e,t){e.updateMatrix(),t.updateMatrix();let n=0;for(let{corpo:r,asa:i,onde:a}of this.faixas)for(let o=0;o<2;o++){this.a.set(...r[o]),this.b.set(...i[o]).applyMatrix4(t.matrix).applyMatrix4(e.matrix),this.descanso&&this.b.lerp(this.r.set(...i[o]).applyMatrix4(this.descanso.lugar),this.descanso.quanto(a[o]));for(let e=0;e<fT;e++,n++){let t=e/5,r=Math.sin(t*Math.PI)*this.cava*a[o]**3;this.pos.setXYZ(n,this.a.x+(this.b.x-this.a.x)*t,this.a.y+(this.b.y-this.a.y)*t,this.a.z+(this.b.z-this.a.z)*t-r)}}this.pos.needsUpdate=!0,this.malha.geometry.computeVertexNormals()}};function mT(e,t,n,r){let i=[],a=0;for(let[o,s]of r){let r=Math.max(1,Math.round((o-a)/.12));for(let c=0;c<r;c++){let[l,u]=[a+(o-a)*c/r,a+(o-a)*(c+1)/r];i.push({corpo:[e(l),e(u)],asa:[t(l),t(u)],cores:[n,s],onde:[l,u]})}a=o}return i}var hT=class{pos=[];cor=[];luz=[];lamina=[];indices=[];solta=0;c=new H;por(e,t,n,r){return this.c.set(t),this.pos.push(e.x,e.y,e.z),this.cor.push(this.c.r,this.c.g,this.c.b),this.luz.push(n,r,this.solta),this.pos.length/3-1}pronto(){let e=new ea;return e.setAttribute(`position`,new U(this.pos,3)),e.setAttribute(`color`,new U(this.cor,3)),e.setAttribute(`luz`,new U(this.luz,3)),e.setIndex(this.indices),this.lamina.length&&(e.userData.lamina=this.lamina),e.computeVertexNormals(),e}};function gT(e,{lados:t=8,brilho:n=0,contorno:r=1,cima:i=[0,1,0]}={}){let a=new hT,o=e.map(e=>new I(...e[0])),s=new I(...i),c=new I;e.forEach(([,i,l,u,d],f)=>{let p=o[Math.min(f+1,e.length-1)].clone().sub(o[Math.max(f-1,0)]).normalize(),m=new I().crossVectors(s,p).normalize(),h=new I().crossVectors(p,m);for(let e=0;e<t;e++){let s=(e+.5)/t*Math.PI*2;if(c.copy(o[f]).addScaledVector(m,Math.cos(s)*i).addScaledVector(h,Math.sin(s)*l),a.por(c,d&&Math.sin(s)<-.2?d:u,n,r),f===0)continue;let[p,g]=[(f-1)*t,f*t],_=(e+1)%t;a.indices.push(p+e,g+e,p+_,p+_,g+e,g+_)}});for(let i of[0,e.length-1]){let s=a.por(o[i],e[i][3],n,r);for(let e=0;e<t;e++)a.indices.push(s,i*t+e,i*t+(e+1)%t)}return a.pronto()}function _T(e,t,n,[r,i]=[9,7]){let a=new rd(1,r,i);a.deleteAttribute(`uv`),a.scale(...t),a.translate(...e);let o=new H(n),s=a.attributes.position.count;return a.setAttribute(`color`,new U(Array.from({length:s},()=>[o.r,o.g,o.b]).flat(),3)),a.setAttribute(`luz`,new U(Array.from({length:s},()=>[0,1,0]).flat(),3)),a}function vT(e,t,n,r,i,{cima:a=[0,1,0],cai:o=.06,fina:s=0,brilho:c=.5,aguda:l=0,curva:u=0,vibra:d=[0,0],leve:f=!1}={}){let p=new hT,m=new I(...e),h=new I(...t).normalize(),g=new I().crossVectors(new I(...a),h).normalize(),_=new I().crossVectors(h,g),v=[...new Set([0,...f?[.62,.9]:[.14,.45,...l?[.66,.78,.88,.95]:[.76,.9]],1,...i.map(e=>e[0])])].filter(e=>e<=1).sort((e,t)=>e-t),y=e=>{let t=f?.8+.2*Math.min(1,e/.6):.5+.5*Math.min(1,e/.14),n=f?e>.95?.16:e>.8?.66:1:l?1-.92*Math.max(0,(e-.55)/.45)**l:e>.76?Math.sqrt(Math.max(.03,1-((e-.76)/.25)**2)):1;return r/2*t*n*(1-s*Math.max(0,e-.4))},b=new I,[x,S]=[new H(i[0][1]),new H(i[i.length-1][1])],C=e=>`#${x.clone().lerp(S,Math.max(0,(e-.35)/.65)**1.4).getHexString()}`;for(let e=0;e+1<v.length;e++){let t=(v[e]+v[e+1])/2,a=(i.find(e=>t<e[0])??i[i.length-1])[1],s=p.pos.length/3;for(let t of[v[e],v[e+1]]){p.solta=d[1]?d[0]+Math.max(0,(t-.35)/.65)**2*.99*d[1]:0;for(let e of[-1,0,1])b.copy(m).addScaledVector(h,t*n).addScaledVector(g,e*y(t)+u*t*t),b.addScaledVector(_,(e?0:r*.1)-t*t*o*n),p.por(b,f?C(t):a,t>.95?c:0,0),p.lamina.push(e,t)}let l=s;p.indices.push(l,l+3,l+1,l+1,l+3,l+4,l+1,l+4,l+2,l+2,l+4,l+5)}return p.pronto()}function yT(e,t){let n=new wo(h4(e));return n.userData.tinta=`pele`,n.frustumCulled=!1,t.add(n),n}var bT=.42;function xT(e,t,n,r){let[i,a]=[14,5],o=[],s=[],c=[];for(let r=0;r<=i;r++){let[l,u]=[e(r/i),t(r/i)];for(let e=0;e<=a;e++){let t=e/a,d=n[0]+(n[1]-n[0])*r/i,f=Math.min(1,Math.abs(d-bT)/.08)*Math.sin(t*Math.PI)*.07*Math.abs(u[2]-l[2]);if(o.push(l[0]+(u[0]-l[0])*t,l[1]+(u[1]-l[1])*t+f,l[2]+(u[2]-l[2])*t),s.push(d,t),r<i&&e<a){let t=r*(a+1)+e;c.push(t,t+1,t+a+1,t+1,t+a+2,t+a+1)}}}let l=new ea;l.setAttribute(`position`,new U(o,3)),l.setAttribute(`uv`,new U(s,2)),l.setIndex(c),l.computeVertexNormals();let u=new wo(l);return u.userData.tinta=`membrana`,u.frustumCulled=!1,r.add(u),u}var Y={pele:`#a9683f`,sombra:`#8f5433`,rosada:`#b9674a`,clara:`#b0703f`,camisa:`#d3cfa0`,barra:`#b7b184`,calcao:`#4c6250`,bainha:`#3e5143`,cabelo:`#2b1f20`,mecha:`#553a31`,clareada:`#5c4035`,sulco:`#1b1213`,sobrancelha:`#2a1b18`,risco:`#6f3324`,labio:`#a65c40`},ST=.21;function CT(e,t){let[n,r,i]=[Math.sin(e)*Math.cos(t),Math.sin(t),-Math.cos(e)*Math.cos(t)],a=q(.1,-.7,i),o=1+.07*q(0,-.55,r),s=.017*Math.exp(-(((Math.abs(e)-.75)/.45)**2)-((t+.46)/.32)**2),c=.03*q(-.3,-.72,r)*q(-1.02,-.8,r)*a,l=.2*q(.35,.85,i/Math.max(.05,Math.cos(t)))*q(.02,-.6,r)*(1-q(-.82,-1,r));return new I(n*(.196*o+s)*(1-l*.5),ST+r*(r>0?.222:.21),i*((i<0?.19+s:.205)*(i<0?1+1.1*(o-1):1-l))-c)}function wT(e,t){let n=CT(e,t),r=new I().crossVectors(CT(e,t+.05).sub(CT(e,t-.05)),CT(e+.05,t).sub(CT(e-.05,t))).normalize();return r.dot(new I(n.x,n.y-ST,n.z))<0&&r.negate(),{p:n,fora:r}}var TT=(e,t,n)=>{let{p:r,fora:i}=wT(e,t);return r.addScaledVector(i,n).toArray()};function ET(e,t,n,r,i){let[a,o,s,c]=[[],[],[],[]],l=new H;for(let u=0;u<=t;u++)for(let d=0;d<e;d++){let f=d/e*Math.PI*2-Math.PI,p=n(f),m=p+(Math.PI/2-p)*(u/t);if(a.push(...r(f,m).toArray()),i(f,m,l),o.push(l.r,l.g,l.b),s.push(0,1,0),u===0)continue;let[h,g,_]=[(u-1)*e,u*e,(d+1)%e];c.push(h+d,g+d,h+_,h+_,g+d,g+_)}return eE(a,o,s,c)}function eE(e,t,n,r,i){let a=new ea;return a.setAttribute(`position`,new U(e,3)),a.setAttribute(`color`,new U(t,3)),a.setAttribute(`luz`,new U(n,3)),a.setIndex(r),i?a.setAttribute(`normal`,new U(i,3)):a.computeVertexNormals(),a}function tE(e,t,n=14){let[r,i,a,o,s]=[[],[],[],[],[]],c=new H;return t.forEach(([l,u],d)=>{c.set(u);for(let u=0;u<n;u++){let f=u/n*Math.PI*2,p=[Math.sin(l)*Math.cos(f),Math.sin(l)*Math.sin(f),Math.cos(l)];if(r.push(...p.map(t=>t*e)),s.push(...p),i.push(c.r,c.g,c.b),a.push(0,0,0),d===0||t[d-1][0]===l)continue;let[m,h,g]=[(d-1)*n,d*n,(u+1)%n];o.push(m+u,h+u,m+g,m+g,h+u,h+g)}}),eE(r,i,a,o,s)}var nE=.048,rE=()=>tE(nE,[[0,`#0d0807`],[.42,`#0d0807`],[.42,`#3b2012`],[.78,`#6b3a1d`],[.86,`#2a170e`],[.86,`#f6ecda`],[1.55,`#f1e2cb`]]),iE=()=>[[.3,.36,.0105],[-.24,-.24,.005]].map(([e,t,n])=>{let r=_T(new I(e,t,1).normalize().multiplyScalar(nE*.96).toArray(),[n,n,n*.18],`#fffaf0`,[6,4]);return r.setAttribute(`luz`,new U(new Float32Array(r.attributes.position.count*3),3)),r}),[aE,oE]=[-.77,.42],sE=.3;function cE(e){let{p:t,olha:n}=function(e){let{p:t,fora:n}=wT(e*.43,-.1);return{p:t.addScaledVector(n,-.009),olha:n.add(new I(0,0,-.8)).normalize()}}(e),r=new V;return r.position.copy(t),r.quaternion.setFromRotationMatrix(new B().lookAt(n,new I,new I(0,1,0))),r.scale.set(.95,1.08,.5),r}function lE(e,t){let n=t===`baixo`?tE(nE*1.05,[[0,Y.pele],[.6,Y.pele],[1.16,Y.pele]]):t===`fixa`?tE(nE*1.13,[[0,Y.pele],[.5,Y.pele],[1,Y.pele],[1.4,Y.pele],[1.7,Y.pele]]):tE(nE*1.1,[[0,Y.pele],[.4,Y.pele],[.8,Y.pele],[1.15,Y.pele],[1.45,Y.pele],[1.74,Y.pele],[1.74,`#1f110d`],[1.9,`#1f110d`]]);if(t===`fixa`){let{position:e}=n.attributes;for(let t=e.count-28;t<e.count;t++){let n=t<e.count-14?.99:.978;e.setXYZ(t,e.getX(t)*n,e.getY(t)*n,e.getZ(t)*n)}}n.rotateX(t===`baixo`?Math.PI/2:-Math.PI/2);let r=cE(e),i=new V;i.rotation.x=t===`fixa`?aE:t===`movel`?oE:sE,r.add(i),r.updateMatrixWorld(!0);let[a,o]=[r.matrixWorld.clone().invert(),i.matrix.clone().invert()],s=r.scale.clone().multiply(r.scale),[c,l,u,d]=[n.attributes.position,n.attributes.normal,n.attributes.color,n.attributes.luz],[f,p]=[new I,new H];for(let e=0;e<c.count;e++){f.fromBufferAttribute(c,e).applyMatrix4(i.matrixWorld);let[n,r]=[Math.atan2(f.x,-f.z),Math.asin(Math.max(-1,Math.min(1,(f.y-ST)/(f.y>ST?.222:.21))))];u.getX(e)<.1||(sD(n,r,p),u.setXYZ(e,p.r,p.g,p.b),d.setY(e,.5)),f.copy(wT(n,r).fora).transformDirection(a),t===`movel`?f.transformDirection(o).multiply(s):f.multiply(s).transformDirection(o),f.normalize(),l.setXYZ(e,f.x,f.y,f.z)}return n}var uE=[[.215,.375,.0085],[.26,.39,.0135],[.39,.425,.0155],[.53,.41,.0135],[.63,.365,.0085]],dE=e=>gT(uE.map(([t,n,r])=>[TT(e*t,n,.002),r,r*.62,Y.sobrancelha]),{lados:7,contorno:0}),fE=e=>wT(e*.42,.41).p,pE=(e,t)=>wT(e*(t?.6:.25),.38).p,mE=[.3,-.5],hE={canto:e=>wT(e*mE[0],mE[1]).p,labio:()=>wT(0,-.61).p,bochecha:e=>wT(e*.72,-.44).p},gE=(e,t)=>.85*Math.exp(-((e.distanceTo(hE.bochecha(t))/.062)**2));function _E(){let e=[-1,-.62,0,.62,1].map(e=>[e*mE[0],-.6+.1*Math.abs(e)**1.7,1-Math.abs(e)**2.2]),t=(t,n,r,i)=>gT(e.map(([e,a,o])=>[TT(e,a-t*(.3+.7*o),n),r*(.45+.55*o),r*(.45+.55*o),i]),{lados:5,contorno:0});return{cima:[t(0,5e-4,.0046,Y.risco)],baixo:[t(.05,-.0035,.0085,Y.labio)]}}var vE=200,yE=.468,bE=e=>{let t=yE*(1-e)-ST;return Math.asin(Math.max(-.985,Math.min(.99,t/(t>0?.222:.21))))},xE=[[-.96,0,.22,.02],[-.6,.38,.22,.032],[-.27,.5,.18,.02],[.14,.47,.24,.024],[.46,.53,.17,.018],[.97,.36,.22,.03],[1.3,.03,.22,0]],SE={direita:[[1.04,.43,.5],[1.1,.53,.8],[1.17,.65,1],[1.24,.585,.8],[1.34,.535,.2],[1.52,.525,1],[1.7,.54,.3],[1.77,.62,.7],[1.81,.72,.8],[1.86,.81,.9],[1.95,.85,1],[2.1,.805,.15],[2.22,.855,.6],[2.34,.915,1],[2.52,.835,.15],[2.65,.89,.6],[2.76,.955,1],[2.93,.875,.15],[3.03,.92,.6]],esquerda:[[1.04,.43,.5],[1.1,.53,.8],[1.18,.65,1],[1.25,.585,.8],[1.34,.535,.2],[1.52,.525,1],[1.7,.54,.3],[1.77,.62,.7],[1.81,.72,.8],[1.86,.8,.9],[1.98,.84,1],[2.14,.8,.15],[2.28,.845,.6],[2.42,.9,1],[2.57,.825,.15],[2.69,.88,.6],[2.8,.94,1],[2.95,.87,.15],[3.04,.92,.6]]},CE=[[1.42,.43,.052,.024,!1],[2.02,.48,.052,.028,!0],[2.62,.57,.05,.018,!0],[-3.02,.555,.05,.014,!1],[-2.38,.5,.054,.026,!0],[-1.66,.4,.052,.034,!1]],wE=function(){let e=[{a:-Math.PI,e:bE(.97),ponta:1,franja:!1,vira:0,mecha:0}],t=e=>SE[e>0?`direita`:`esquerda`].map(([t,n,r])=>({a:t*e,e:bE(n),ponta:r,franja:!1,vira:0,mecha:0}));e.push(...t(-1).reverse());let n=e=>xE[e][1]+xE[e][2];for(let t=1;t<xE.length-1;t++){let[r,i]=[xE[t-1][0],xE[t][0]];for(let a=0;a<(t===xE.length-2?5:4);a++){let o=a/2-1,s=(n(t)+n(t+Math.sign(o)))/2,c=xE[t][1]+(s-xE[t][1])*Math.abs(o)**1.35;e.push({a:r+a/4*(i-r),e:c,ponta:1-Math.abs(o)**1.7,franja:!0,vira:xE[t][3],mecha:t+4})}}return e.push(...t(1)),e}();function TE(e){let t=Math.max(1,wE.findIndex(t=>t.a>=e)),[n,r]=e>wE[wE.length-1].a?[wE[wE.length-1],{...wE[0],a:Math.PI}]:[wE[t-1],wE[t]];return n.e+(r.e-n.e)*((e-n.a)/(r.a-n.a))}function EE(e,t,n=!1){let r=TE(e)-t;return n?q(.12,.3,-r):r<0?1:1-q(0,.2,r)}function eD(e,t){let{p:n,fora:r}=wT(e,t),i=q(1.75,2.3,Math.abs(e));if(t<-.4&&i>0){let r=CT(e,-.4+(t+.4)*.86);n.x+=(r.x-n.x)*i,n.z+=(r.z-n.z)*i}return{p:n,fora:r}}var tD=[0,.11,.23,.35,.46,.57,.67,.76,.84,.92,1];function nD(){let e=wE.length,[t,n,r,i]=[[],[],[],[]],[a,o]=[new H,new H];for(let s=0;s<=tD.length;s++){let c=s===tD.length,l=c?1:tD[s];wE.forEach((u,d)=>{let f=u.a-.75*(1-l)**1.3+.11*Math.sin(l*5+u.a*2)*Math.sin(l*Math.PI),{p,fora:m}=eD(f,1.5+(u.e-1.5)*l),h=q(.1,.48,l),g=.036-.014*q(.75,1,l)-.021*(1-u.ponta)*h+.02*Math.sin(Math.min(1,l/.8)*Math.PI)+.008*Math.sin(u.mecha*2.4)*h*u.ponta+u.vira*q(.7,1,l)*u.ponta;if(!u.franja){let e=Math.abs(Math.abs(u.a)-1.53)<.2?.011:.0015;g=(.036+.014*Math.sin(Math.min(1,l/.75)*Math.PI)-.022*(1-u.ponta)*q(.2,.5,l))*(1-q(.72,1,l))+e*q(.72,1,l)}c&&(g=u.franja?Math.min(g,.004+u.vira*.4*u.ponta):.001,u.franja||p.copy(wT(f,u.e).p)),p.addScaledVector(m,g),t.push(p.x,p.y,p.z);let _=u.franja?[.2,1,.5][u.mecha%3]*u.ponta*q(.1,.35,l):0;if(a.set(Y.cabelo).lerp(o.set(Y.mecha),_).lerp(o.set(Y.sulco),(u.franja?.8:.95)*(1-u.ponta)*h),c&&a.set(Y.sulco),n.push(a.r,a.g,a.b),r.push(0,c?0:.45,vE),s===0)return;let[v,y,b]=[(s-1)*e,s*e,(d+1)%e];i.push(v+d,v+b,y+d,v+b,y+b,y+d)})}return eE(t,n,r,i)}function rD([e,t,n,r,i]){let a=[0,.14,.3,.46,.6,.73,.84,.93,1],o=bE(t),s=t=>{let{p:n,fora:i}=eD(e-.7*(1-t)**1.2+.16*Math.sin(t*Math.PI*1.5)+.16*t**4,1.48+(o-1.48)*t);return{p:n.addScaledVector(i,.032+.014*q(0,.36,t)-.006*q(.6,.9,t)+r*q(.72,1,t)),fora:i}},[c,l,u,d]=[[],[],[],[]],[f,p]=[new H,new H];return a.forEach((e,t)=>{let{p:r,fora:a}=s(e),o=s(Math.min(1,e+.04)).p.sub(s(Math.max(0,e-.04)).p).normalize(),m=new I().crossVectors(o,a).normalize(),h=new I().crossVectors(m,o),g=(.35+.65*q(0,.5,e))*Math.sqrt(Math.max(.002,1-q(.5,1,e)**1.5));for(let a=0;a<8;a++){let o=a/8*Math.PI*2,[s,_]=[Math.cos(o),Math.sin(o)],v=r.clone().addScaledVector(m,s*n*g).addScaledVector(h,_*(.004+.026*g));if(c.push(v.x,v.y,v.z),f.set(Y.cabelo).lerp(p.set(Y.clareada),i?q(.12,.55,e)*(.25+.75*q(.1,.95,_)):0),f.lerp(p.set(Y.sulco),.75*q(.15,-.3,_)),l.push(f.r,f.g,f.b),u.push(0,.45,vE),t===0)continue;let[y,b,x]=[(t-1)*8,t*8,(a+1)%8];d.push(y+a,b+a,y+x,y+x,b+a,b+x)}}),eE(c,l,u,d)}function iD(){let e=CT(0,Math.PI/2),t=gT([[.004,.006,-.026,.06],[.005,.032,-.014,.046],[.002,.05,.006,.034],[-.008,.063,.032,.024],[-.022,.068,.06,.014],[-.036,.062,.084,.002]].map(([t,n,r,i])=>[[e.x+t,e.y+n,e.z+r],i,i*.9,Y.cabelo]),{lados:8,contorno:.45,cima:[0,0,1]}),n=t.attributes.luz;for(let e=0;e<n.count;e++)n.setZ(e,vE);return[nD(),...CE.map(rD),t]}var[aD,oD]=[new H,new H];function sD(e,t,n){aD.set(Y.pele).lerp(oD.set(Y.sombra),q(-.8,-1.3,t)*.8),aD.lerp(oD.set(Y.rosada),.7*Math.exp(-(((Math.abs(e)-.75)/.3)**2)-((t+.42)/.2)**2)),aD.lerp(oD.set(Y.sombra),.75*EE(e,t)),n.copy(aD.lerp(oD.set(Y.cabelo),EE(e,t,!0)))}var cD=()=>{let e=ET(24,15,()=>-Math.PI/2,CT,sD),{luz:t}=e.attributes;for(let e=0;e<t.count;e++)t.setY(e,.5);return e};function lD(){let e=_T(TT(0,-.27,.001),[.029,.02,.023],Y.pele,[12,8]),[t,n,r]=[e.attributes.normal,e.attributes.position,e.attributes.color],i=new I,[a,o]=[new H,new H(Y.clara)],s=TT(0,-.27,.001);for(let c=0;c<t.count;c++){i.fromBufferAttribute(t,c);let l=q(.2,.95,-i.z);a.set(Y.pele).lerp(o,.7*l),n.getY(c)<s[1]-.008&&a.lerp(new H(Y.sombra),.5*q(-.2,-.9,i.y)),r.setXYZ(c,a.r,a.g,a.b),i.lerp(new I(0,0,-1),.4).normalize(),t.setXYZ(c,i.x,i.y,i.z),e.attributes.luz.setY(c,0)}let c=[e,...iD()];for(let e of[-1,1]){let t=TT(e*1.56,-.185,.008);c.push(_T(t,[.026,.046,.036],Y.pele,[9,7]),_T([t[0]+e*.013,t[1]+.002,t[2]-.009],[.015,.029,.021],Y.sombra,[7,5]))}return c}function uD(e){let t=e.attributes.position;for(let e=0;e<t.count;e++){let[n,r,i]=[t.getX(e),t.getY(e),t.getZ(e)];if(r>=.28)continue;let a=q(.19,.03,i)*(1-.45*q(-.08,-.18,i));t.setXYZ(e,n*(1+.06*a*q(.28,0,r)),.28-(.28-r)*(1-.72*a),i)}return e.computeVertexNormals(),e}var dD=()=>[uD(gT([[[0,-.06,.012],.264,.198,Y.barra],[[0,-.02,.012],.258,.193,Y.camisa],[[0,.07,.01],.238,.178,Y.camisa],[[0,.28,0],.222,.158,Y.camisa],[[0,.44,0],.232,.148,Y.camisa],[[0,.53,0],.19,.12,Y.camisa],[[0,.575,0],.1,.092,Y.camisa],[[0,.59,0],.088,.082,Y.barra]],{lados:16,cima:[0,0,1]})),gT([[[0,.54,0],.076,.074,Y.sombra],[[0,.7,0],.074,.074,Y.pele]],{cima:[0,0,1]})],fD=e=>({coxa:new I(e*.1,.06,.02),joelho:new I(e*.36,.022,-.255),tornozelo:new I(e*.42,-.2,.15)}),pD=()=>[_T([0,.012,-.015],[.232,.158,.183],Y.calcao,[14,8])],mD=e=>[gT([[[e*.1,.02,.01],.125,.105,Y.calcao],[[e*.24,.035,-.12],.126,.115,Y.calcao],[[e*.33,.035,-.21],.122,.12,Y.calcao],[[e*.34,.03,-.225],.122,.12,Y.bainha]],{lados:8}),_T([e*.355,.022,-.25],[.08,.08,.08],Y.pele,[9,7])],hD=e=>[gT([[[e*.36,.02,-.262],.074,.076,Y.pele],[[e*.39,-.06,-.2],.074,.076,Y.pele],[[e*.41,-.13,-.02],.068,.07,Y.pele],[[e*.42,-.2,.15],.044,.044,Y.pele]],{lados:8}),gT([[[e*.42,-.19,.13],.043,.044,Y.pele],[[e*.42,-.215,.19],.045,.05,Y.pele],[[e*.425,-.245,.28],.05,.034,Y.clara],[[e*.425,-.26,.35],.046,.022,Y.clara],[[e*.42,-.262,.375],.03,.012,Y.clara]],{lados:8})],gD=e=>[gT([[[-e*.03,.07,0],.045,.05,Y.camisa],[[-e*.012,.045,0],.075,.08,Y.camisa],[[0,0,0],.09,.094,Y.camisa],[[0,-.12,0],.09,.09,Y.camisa],[[0,-.21,0],.096,.094,Y.camisa],[[0,-.23,0],.096,.094,Y.barra]],{lados:9,cima:[0,0,1]}),gT([[[0,-.17,0],.056,.056,Y.sombra],[[0,-.3,0],.052,.054,Y.pele],[[0,-.42,0],.05,.05,Y.pele],[[0,-.53,0],.036,.034,Y.pele]],{lados:8,cima:[0,0,1]}),gT([[[0,-.52,0],.036,.034,Y.pele],[[0,-.57,0],.052,.03,Y.pele],[[0,-.62,0],.05,.025,Y.clara],[[0,-.675,.008],.036,.016,Y.clara]],{lados:8,cima:[0,0,1]}),gT([[[-e*.03,-.555,0],.016,.016,Y.pele],[[-e*.066,-.6,-.004],.015,.014,Y.pele],[[-e*.074,-.635,-.004],.008,.008,Y.clara]],{lados:5,cima:[0,0,1]})];function _D(e,t,n){n.updateWorldMatrix(!0,!0);let r=n.matrixWorld.clone().invert(),i=t.map(e=>r.clone().multiply(e.matrixWorld)),a=new I;for(let[t,n]of e){typeof n==`number`&&t.applyMatrix4(i[n]);let{position:e}=t.attributes,[r,o]=[[],[]];for(let t=0;t<e.count;t++){let i=typeof n==`number`?[[n,1]]:n(a.fromBufferAttribute(e,t));for(let e=0;e<4;e++)r.push(i[e]?.[0]??0),o.push(i[e]?.[1]??0)}t.setAttribute(`skinIndex`,new fi(r,4)),t.setAttribute(`skinWeight`,new U(o,4))}let o=new ls(h4(e.map(([e])=>e)));return o.userData.tinta=`asa`,o.frustumCulled=!1,n.add(o),o.bind(new ms(t,i.map(e=>e.clone().invert())),new B),o}var vD=.17,yD=[new I,new I],[bD,xD]=[0,1].map(()=>[new et,new et]),SD=class{grupo=new V;tronco=new V;cabeca=new V;bracos=[];quadril=new V;pernas=[];voa=0;ritmo=0;olhos=[];palpebras=[];sobrancelhas=[];expressao={sobrancelhas:[],cantos:[],labios:[],bochechas:[]};toque=[0,0];tempo=0;abraca=0;pisca=1.4;constructor(){this.grupo.add(this.tronco),this.cabeca.position.set(0,.62,0),this.tronco.add(this.cabeca);let e=[],t=[],n=(n,r)=>{e.push(n);for(let n of r)t.push([n,e.length-1])},r=(t,n,r)=>{let i=new V;return i.position.copy(t),n.add(i),r.push(i),e.push(i),e.length-1},i=(e,n)=>{let{x:r,y:i,z:a}=this.cabeca.position;t.push([e.translate(r,i,a),e=>n(e.sub(this.cabeca.position))])};this.grupo.add(this.quadril),n(this.quadril,pD()),n(this.tronco,dD()),n(this.cabeca,lD());for(let e of[-1,1]){let t=new V;t.position.set(e*.215,.475,0),this.tronco.add(t),n(t,gD(e)),this.bracos.push(t);let a=fD(e),[o,s]=[new V,new V];o.position.copy(a.coxa),s.position.copy(a.joelho).sub(a.coxa),this.quadril.add(o.add(s));let c=(e,t)=>e.translate(-t.x,-t.y,-t.z);n(o,mD(e).map(e=>c(e,a.coxa))),n(s,hD(e).map(e=>c(e,a.joelho))),this.pernas.push({coxa:o,joelho:s,montada:[a.joelho.clone().sub(a.coxa).normalize(),a.tornozelo.clone().sub(a.joelho).normalize()]});let l=cE(e);this.cabeca.add(l);let[u,d,f,p,m]=Array.from({length:5},()=>new V);f.rotation.x=aE,p.rotation.x=sE,l.add(u,d,f,p),n(l,iE()),n(u,[rE()]),n(d,[lE(e,`movel`)]),n(f,[lE(e,`fixa`)]),n(p,[lE(e,`baixo`)]),this.olhos.push(u),this.palpebras.push(d);let h=fE(e);m.position.copy(h),this.cabeca.add(m);let[g,_]=[!1,!0].map(t=>r(pE(e,t).sub(h),m,this.expressao.sobrancelhas)),[v,y]=[pE(e,!1),pE(e,!0)].map(e=>Math.abs(e.x));i(dE(e),({x:e})=>{let t=q(v,y,Math.abs(e));return[[g,1-t],[_,t]]}),this.sobrancelhas.push({junta:m,altura:h.y})}let a=e.indexOf(this.cabeca),{cantos:o,labios:s,bochechas:c}=this.expressao,[l,u]=[o,c].map((e,t)=>[-1,1].map(n=>r(t?hE.bochecha(n):hE.canto(n),this.cabeca,e))),d=Math.abs(hE.canto(1).x);for(let e of Object.values(_E())){let t=r(hE.labio(),this.cabeca,s);for(let n of e)i(n,({x:e})=>{let n=q(d*.35,d,Math.abs(e));return[[t,1-n],[l[e<0?0:1],n]]})}i(cD(),e=>{let[t,n]=[gE(e,-1),gE(e,1)];return[[a,1-t-n],[u[0],t],[u[1],n]]}),_D(t,e,this.grupo)}atualizar(e,t,n,r,i,a,o){this.tempo+=o,this.abraca=J(this.abraca,i,i>this.abraca?.09:.4,o);let s=this.abraca;this.soltarPernas(a*(1-i),o);let c=this.voa;e*=1-a,this.toque[0]=J(this.toque[0],Math.max(0,-e)*(1-i),.22,o),this.toque[1]=J(this.toque[1],Math.max(0,e)*(1-i),.22,o);let l=this.toque[1]-this.toque[0],u=Math.max(this.toque[0],this.toque[1]);this.quadril.position.set(0,.34*c,.2*c),this.quadril.rotation.x=-.2*c,this.tronco.position.set(0,.12*s+.34*c,-.06*s+.2*c),this.tronco.rotation.set(-.85-c*.5-s*.42+u*.4+r*.15+Math.sin(this.tempo*2.1)*.015,0,-l*.18);let d=t*(1-u)*(1-s);this.cabeca.rotation.set(.45+c*.46-s*.2-u*.1+Math.abs(d)*.18,-n*.3*(1-s)-l*.75-d*1.15+s*.8,s*.25),this.bracos.forEach((e,t)=>{let n=t?1:-1,r=this.toque[t],i=Math.sin(this.tempo*5)*.16*r;e.rotation.set(1.25+c*.62-r*.95+s*.75,0,n*(.45+r*1.45+i+s*.4))}),this.rosto(d+l,n*(1-s),o)}soltarPernas(e,t){let n=Math.max(1,Math.ceil(t/.01));for(let r=0;r<n;r++)this.ritmo+=((e-this.voa)*70-this.ritmo*11)*(t/n),this.voa+=this.ritmo*(t/n),this.voa<0&&([this.voa,this.ritmo]=[-this.voa*.4,Math.abs(this.ritmo)*.4]);e===0&&this.voa<5e-4&&Math.abs(this.ritmo)<.01&&(this.voa=this.ritmo=0);let r=Math.min(1.08,this.voa);this.pernas.forEach(({coxa:e,joelho:t,montada:n},i)=>{let a=i?1:-1,o=this.tempo*8.5+i*2.3;yD[0].set(a*.58,.12+.17*Math.sin(o),1).normalize(),yD[1].set(a*(.42+.12*Math.sin(o*.7)),.36+.3*Math.sin(o-1.1),1).normalize();let[s,c]=xD.map((e,t)=>e.identity().slerp(bD[t].setFromUnitVectors(n[t],yD[t]),r));e.quaternion.copy(s),t.quaternion.copy(s).invert().multiply(c)})}rosto(e,t,n){let r=this.abraca;this.pisca-=n,this.pisca<-.17&&(this.pisca=1.8+Math.random()*3.4);let i=Math.max(this.pisca<0?Math.sin(-this.pisca/vD*Math.PI):0,r*.96),a=Math.min(1,Math.abs(e)),o=aE-a*.12;this.olhos.forEach((n,r)=>{let s=r?1:-1;n.rotation.set(-.1,-Math.max(-.32,Math.min(.32,e*.3+t*.22)),0),this.palpebras[r].rotation.x=o+(oE-o)*i;let{junta:c,altura:l}=this.sobrancelhas[r];c.position.y=l+a*.012-i*.006,c.rotation.z=s*-.06*a})}},CD=[[0,`#95652F`,`#D98F3A`,`#8F5A2A`,`#C07A2C`],[.13,`#A8702D`,`#E89A3C`,`#C98534`,`#E08A2E`],[.19,`#B5782C`,`#F2A03E`,`#E39A3C`,`#F0962F`],[.33,`#C08A3A`,`#FFB65A`,`#F2B45A`,`#FFB04A`],[.37,`#DCCBAB`,`#FFF0CC`,`#FFE9BE`,`#FFF6DC`],[.395,`#DCCBAB`,`#FFF0CC`,`#FFE9BE`,`#FFF6DC`],[.43,`#A34D24`,`#EE6A32`,`#D9632C`,`#EC5A24`],[.54,`#86301F`,`#DB4526`,`#B23F22`,`#CE3417`],[.6,`#5F4438`,`#A8432A`,`#7A3A26`,`#8C2F1C`],[.66,`#7A5A44`,`#C46A36`,`#8F5230`,`#A84A24`],[.69,`#A8733A`,`#FFB468`,`#D98F45`,`#F08A3A`],[.71,`#5A463D`,`#A04A2C`,`#5E382A`,`#6E2A1C`],[.86,`#40322D`,`#D9632F`,`#3A2723`,`#A83C1C`],[1,`#3A2D2A`,`#FFA057`,`#33211F`,`#E8682C`]],wD=[[0,`#665349`,`#665349`,`#4A3428`,`#4A3428`],[.42,`#665349`,`#6E5648`,`#5E3A2A`,`#5E3A2A`],[.49,`#7A6557`,`#C8843C`,`#8F5A34`,`#A86A34`],[.54,`#C08A3A`,`#FFB65A`,`#F2B45A`,`#FFB04A`],[.61,`#B5782C`,`#F2A03E`,`#E39A3C`,`#F0962F`],[.66,`#4A3A34`,`#A8432A`,`#6A3626`,`#8C2F1C`],[.7,`#86301F`,`#DB4526`,`#B23F22`,`#CE3417`],[.78,`#86301F`,`#DB4526`,`#B23F22`,`#CE3417`],[.84,`#4A3A34`,`#D9632F`,`#3A2723`,`#A83C1C`],[.93,`#4A3A34`,`#FFA057`,`#33211F`,`#E8682C`],[1,`#95806F`,`#FFA057`,`#5E4636`,`#E8682C`]],TD=.025,ED={escapa:.3,apaga:.6,bate:.08,segue:.1};function eO(){let e=new Uint8Array(8192);[CD,wD].forEach((t,n)=>{for(let r=0;r<4;r++)for(let i=0;i<256;i++){let a=i/255,o=Math.max(1,t.findIndex(e=>e[0]>=a)),s=(a-t[o-1][0])/(t[o][0]-t[o-1][0]),[c,l]=[t[o-1],t[o]].map(e=>parseInt(e[r+1].slice(1),16)),u=((n*4+r)*256+i)*4;[16,8,0].forEach((t,n)=>e[u+n]=(c>>t&255)*(1-s)+(l>>t&255)*s),e[u+3]=255}});let t=new ds(e,256,8);return t.colorSpace=k,t.magFilter=t.minFilter=a,t.needsUpdate=!0,t}var tO={carga:{value:new gt(0,-1,1,0)},tons:{value:null}},nO=e=>{tO.tons.value??=eO(),Object.assign(e.uniforms,{solCarga:tO.carga,solTons:tO.tons})};function rO(e,t,n){let r=e.attributes.position,i=n===void 0?-1:n===0?0:(Math.sin(n*127.1)*43758.5%1+1)%1*2*TD-TD;return e.setAttribute(`sol`,new U(Array.from({length:r.count},(e,n)=>[(t.x+r.getX(n))/6,(t.z+r.getZ(n)*.955+.5)/6,i]).flat(),3)),e}var iO=`
uniform vec4 solCarga;
uniform sampler2D solTons;
vec3 solTom(float r, float linha) { return texture2D(solTons, vec2(r * 0.996 + 0.002, (linha + 0.5) / 8.0)).rgb; }
float solAceso(float r) {
  float f = clamp((solCarga.x * 1.12 - r) / 0.13, 0.0, 1.0);
  return f * mix(1.0, solCarga.z, 1.0 - smoothstep(solCarga.y - 0.13, solCarga.y, r));
}
// 0 a 1: quanto o sol está atrás do que se vê
float solAtras(vec3 olho, vec3 sol) { return smoothstep(0.35, 0.95, dot(-olho, sol)); }`,aO={vertice:[`
attribute vec3 sol;
attribute vec3 lamina;
varying vec3 vSol;
varying vec2 vPena;`,`vSol = sol;
  vPena = lamina.xy;`],comum:iO+`
varying vec3 vSol;
varying vec2 vPena;`,cor:`
  bool ehPena = vSol.z > -0.5;
  float solR = min(length(vSol.xy) + vSol.z, 1.0);
  float solF = ehPena ? solAceso(solR) : 0.0;
  if (ehPena) diffuseColor.rgb = mix(solTom(solR, 0.0) * (0.96 + vSol.z * 3.0), solTom(solR, 1.0), solF);`,luz:`
  float solC = solAtras(normalize(vViewPosition), directionalLights[0].direction);
  if (ehPena) {
    outgoingLight = mix(outgoingLight, diffuseColor.rgb, solF * 0.55);
    outgoingLight = mix(outgoingLight, mix(solTom(solR, 2.0), solTom(solR, 3.0), solF), solC * (0.42 + 0.43 * solF)); // sem carga, a luz atravessa menos, para o aceso se ver
    float frente = (solR - solCarga.y) * 9.0;
    outgoingLight += vec3(1.0, 0.42, 0.12) * solCarga.w * exp(-frente * frente);
    // Haste e borda de cada pena, para o sol não virar uma mancha só. De longe, somem
    float ponto = fwidth(vPena.x) + 1e-4;
    float haste = (1.0 - smoothstep(0.03, 0.07 + ponto, abs(vPena.x))) * min(1.0, 0.1 / ponto) * smoothstep(0.0, 0.04, vPena.y);
    float borda = smoothstep(0.7, 1.0, abs(vPena.x));
    outgoingLight *= 1.0 - (haste * 0.2 + borda * 0.34) * (1.0 + solC * 0.5);
  } else outgoingLight *= 1.0 - 0.4 * solC;`},oO={vertice:[`
attribute float cauda;
varying float vCauda;`,`vCauda = cauda;`],comum:iO+`
varying float vCauda;`,cor:`
  bool ehCauda = vCauda > 0.99;
  float caudaR = clamp(vCauda - 1.0, 0.0, 1.0);
  float caudaF = smoothstep(0.6, 1.0, solCarga.x) * solCarga.z;
  if (ehCauda) diffuseColor.rgb = mix(solTom(caudaR, 4.0), solTom(caudaR, 5.0), caudaF);`,luz:`
  float solC = solAtras(normalize(vViewPosition), directionalLights[0].direction);
  if (ehCauda) {
    outgoingLight = mix(outgoingLight, diffuseColor.rgb, caudaF * 0.55);
    outgoingLight = mix(outgoingLight, mix(solTom(caudaR, 6.0), solTom(caudaR, 7.0), caudaF), solC * (0.4 + 0.4 * caudaF));
  } else outgoingLight *= 1.0 - 0.38 * solC;`},sO=class{ate=0;solturas=0;batidas=0;fuga=-1;atualizar(e,{carga:t,solturas:n,ultima:r},i,a){if(a<=0)return;n>this.solturas&&(this.fuga=0,this.ate=r);let o=e.batidas>this.batidas;this.solturas=n,this.batidas=e.batidas,o&&(this.fuga=-1);let[s,c,l]=[-1,1,0];if(this.fuga>=0){this.fuga+=a;let e=this.fuga/ED.escapa;s=e*1.2,c=Math.max(0,1-this.fuga/ED.apaga),l=i?0:Math.max(0,1-e*.75)*r*.5,this.fuga>=ED.apaga&&(this.fuga=-1,this.ate=0,[s,c,l]=[-1,1,0])}else this.ate=J(this.ate,t,t<this.ate?ED.bate:ED.segue,a),this.ate<.002&&(this.ate=0),t>=1&&this.ate>.995&&(this.ate=1);tO.carga.value.set(this.ate,s,c,l)}},[cO,lO]=[128,48];function uO(e){let t=new Uint8Array(cO*lO*4),n=Object.fromEntries(Object.entries({fundo:`#4b2320`,vinho:`#6f2e25`,laranja:`#cf6430`,creme:`#c99a72`,agua:`#5f9a94`,osso:`#33201d`}).map(([e,t])=>{let n=parseInt(t.slice(1),16);return[e,[n>>16,n>>8&255,n&255]]})),i=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)};for(let e=0;e<lO;e++)for(let r=0;r<cO;r++){let[a,o]=[(r+.5)/cO,(e+.5)/lO],s=n.fundo,c=(e,t)=>s=s.map((n,r)=>n+(e[r]-n)*t);c(n.vinho,i(.1,.5,o)*.9);let l=.56+.07*Math.sin(a*17)+.03*Math.sin(a*41);c(n.creme,(1-i(.1,.15,Math.abs(o-l-.1)))*i(.08,.16,a)*(1-i(.6,.7,a))*.85);let u=Math.sin(a*46+1.3)*Math.sin(o*15+a*9);c(n.laranja,i(.25,.5,u)*i(.28,.4,o)*(1-i(.86,.95,o))),c(n.agua,(1-i(.022,.045,Math.abs(o-.4-.055*Math.sin(a*31))))*i(.1,.14,a)*(1-i(.6,.64,a))),[[.7,.47,.06],[.81,.45,.05],[.9,.44,.036]].forEach(([e,t,r])=>{let s=Math.hypot(a-e,(o-t)*.32)/r;c(n.creme,1-i(.88,1,s)),c(n.agua,1-i(.62,.74,s)),c(n.laranja,1-i(.32,.44,s))}),c(n.fundo,i(.9,.97,o));for(let e of[.42,.63,.77])c(n.osso,(1-i(.004,.011,Math.abs(a-e-o*.03)))*.8);let d=(e*cO+r)*4;for(let e=0;e<3;e++)t[d+e]=s[e];t[d+3]=255}let s=new ds(t,cO,lO);return s.colorSpace=k,s.magFilter=e?r:a,s.minFilter=o,s.generateMipmaps=!0,s.anisotropy=4,s.needsUpdate=!0,s}var dO={tempo:{value:0},forca:{value:0},batida:{value:new F}},fO=`
uniform float vibraTempo, vibraForca;
uniform vec2 vibraBatida;
float flexao(float longe) {
  float cede = sin(vibraBatida.x - longe * 0.45) * vibraBatida.y * (0.16 + 0.05 * longe);
  return cede + sin(vibraTempo * 2.6 - longe * 1.5) * (0.035 + vibraForca * 0.5);
}`,pO=`
vec3 vento(float solto, float mecha, vec3 p, vec3 fora) {
  float t = vibraTempo;
  float rajada = 0.62 + 0.25 * sin(t * 1.1) + 0.13 * sin(t * 2.7 + 1.0);
  float forte = min(vibraForca, 0.11);
  float onda = sin(t * 6.2 - p.z * 13.0 - mecha * 0.55 - solto * 1.3);
  float miuda = sin(t * 10.7 - p.z * 17.0 + mecha * 2.1 - solto * 2.0);
  float quanto = solto * rajada * (0.012 + forte * 0.55);
  vec3 sopro = vec3(0.0, 0.35, 1.0) * solto * solto * forte * (0.18 + 0.14 * rajada);
  vec3 anda = sopro + quanto * (vec3(0.25, 0.75, 0.55) * onda + vec3(0.6, 0.2, 0.1) * miuda * 0.6);
  // Nunca para dentro da cabeça: o que entraria escorrega por cima dela
  return anda + fora * max(0.0, -dot(anda, fora));
}`,mO={forca:{value:new F},faixa:{value:new gt}},hO=`
uniform vec2 acesaForca;
varying vec2 vAcesa;
varying vec3 vFina;`,gO=`
uniform vec4 acesaFaixa;
varying vec2 vAcesa;
varying vec3 vFina;
// Risco de 1 (no meio) a 0. Some de longe, em vez de piscar
float risco(float d, float largura) {
  float ponto = fwidth(d);
  return (1.0 - smoothstep(largura * 0.5, largura + ponto, abs(d))) * min(1.0, largura * 1.6 / (ponto + 1e-5));
}
vec3 luzDaCarga(vec3 base, vec3 olho, vec3 lado, vec3 sol, float fina) {
  float s = vAcesa.x;
  float dentro = (1.0 - smoothstep(acesaFaixa.y - 0.12, acesaFaixa.y + 0.03, s)) * smoothstep(acesaFaixa.x - 0.15, acesaFaixa.x + 0.02, s);
  float onda = 0.5 + 0.5 * sin(s * 15.0 - acesaFaixa.z * 7.0);
  float frente = (s - acesaFaixa.y) * 15.0;
  float crista = exp(-frente * frente) * step(acesaFaixa.x, acesaFaixa.y);
  // Passa a cor do que está atrás, água embaixo e céu em cima. Acende contra o sol e quando ele bate na outra face
  float alto = dot(-olho, (viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz);
  vec3 atras = mix(vec3(0.05, 0.25, 0.27), vec3(1.0, 0.66, 0.36), smoothstep(-0.4, 0.05, alto));
  float contraluz = max(0.0, dot(-olho, sol));
  float outraFace = max(0.0, -dot(lado, sol));
  float deLado = 1.0 - abs(dot(lado, olho));
  vec3 vidro = mix(base * vec3(3.0, 2.2, 1.2), atras, 0.27) * vec3(1.15, 0.9, 0.52);
  vidro += vec3(1.0, 0.52, 0.1) * (0.1 + 0.14 * onda + 0.2 * contraluz * contraluz * contraluz + 0.25 * outraFace + 0.2 * deLado * deLado);
  vidro *= exp(-(1.0 - fina) * vec3(0.45, 1.5, 3.2));
  float quanto = min(1.0, vAcesa.y * dentro * 0.95) * smoothstep(0.0, 0.6, fina);
  vec3 clarao = vec3(1.0, 0.68, 0.24) * vAcesa.y * (dentro * 0.35 * acesaFaixa.w + crista * (0.35 + 0.5 * acesaFaixa.w));
  return (vidro - base) * quanto + clarao * (0.12 + 0.88 * fina);
}`,_O=`
  float lado = abs(vFina.x);
  float fina = vFina.z * smoothstep(0.34, 0.66, vFina.y);
  fina *= 1.0 - 0.85 * risco(vFina.x, 0.09);
  fina *= 0.8 + 0.2 * smoothstep(-0.3, 0.5, vFina.x * vLado); // metade de cada pena fica sob a vizinha
  float barba = (vFina.y * 26.0 - lado * 3.0);
  fina *= 1.0 - 0.2 * risco(fract(barba) - 0.5, 0.2) * step(0.02, lado);`,vO=`
  float u = vFina.x, v = vFina.y;
  float dedo = max(risco(u - 0.42 - v * 0.03, 0.013), max(risco(u - 0.63 - v * 0.03, 0.011), risco(u - 0.77 - v * 0.03, 0.009)));
  float torta = u * 21.0 + sin(v * 6.0 + u * 13.0) * 0.45;
  float veia = risco(fract(torta) - 0.5, 0.05) * (1.0 - smoothstep(0.55, 0.9, v));
  float ramo = risco(fract(torta * 2.0 + v * 1.7) - 0.5, 0.06) * smoothstep(0.35, 0.6, v) * (1.0 - smoothstep(0.86, 0.96, v));
  float fina = smoothstep(0.03, 0.4, v) * smoothstep(0.05, 0.26, u) * (1.0 - 0.45 * smoothstep(0.93, 1.0, v));
  fina *= (1.0 - 0.9 * dedo) * (1.0 - 0.42 * veia) * (1.0 - 0.3 * ramo);`,yO=e=>`if (vAcesa.y > 0.004) {${e}
    outgoingLight += luzDaCarga(outgoingLight, normalize(vViewPosition), normalize(normal), directionalLights[0].direction, fina);
  }`,bO=e=>Object.assign(e.uniforms,{acesaForca:mO.forca,acesaFaixa:mO.faixa});function xO(e,t=!1,n=null){let r=new md({vertexColors:!0,flatShading:e===`B`,side:2});return r.onBeforeCompile=e=>{e.uniforms.vibraTempo=dO.tempo,e.uniforms.vibraForca=dO.forca,e.uniforms.vibraBatida=dO.batida,t&&bO(e),n&&nO(e),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec3 luz;
varying vec2 vLuz;`+fO+pO+(t?hO+`
attribute vec3 lamina;
varying float vLado;`:``)+(n?.vertice[0]??``)).replace(`#include <begin_vertex>`,`#include <begin_vertex>
${n?.vertice[1]??``}
${t?`vAcesa = vec2(1.0 - abs(position.x) / 5.45, (position.x > 0.0 ? acesaForca.y : acesaForca.x) * smoothstep(0.35, 1.5, abs(position.x)));
  vFina = lamina;
  vLado = sign(position.x);`:``}
  vLuz = luz.xy;
  float qual = floor(luz.z); // cada pena treme no seu tempo
  if (qual > 199.5) transformed += vento(fract(luz.z), qual - 200.0, position, objectNormal);
  else transformed += objectNormal * fract(luz.z) * vibraForca * (sin(vibraTempo * 19.0 + qual * 1.9) + 0.6 * sin(vibraTempo * 31.0 + qual * 4.1));
  // Só nas penas das asas: a pena inteira se curva com o ar
  if (qual > 0.5 && qual < 55.0) transformed.y += fract(luz.z) * flexao(abs(position.x));`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec2 vLuz;`+(t?gO+`
varying float vLado;`:``)+(n?.comum??``)).replace(`#include <color_fragment>`,`#include <color_fragment>`+(n?.cor??``)).replace(`#include <opaque_fragment>`,`// Fio de luz: acende as bordas marcadas e o contorno do corpo virado para o sol
  float contorno = pow(1.0 - abs(dot(normalize(normal), normalize(vViewPosition))), 3.0) * (0.35 + 0.65 * max(0.0, dot(normal, directionalLights[0].direction)));
  outgoingLight += vec3(1.0, 0.62, 0.30) * (vLuz.x * ${n===aO?`(ehPena ? 0.0 : 0.6)`:`0.6`} + vLuz.y * contorno * 0.55);
  ${t?yO(_O):``}${n?.luz??``}
#include <opaque_fragment>`)},r.customProgramCacheKey=()=>n===aO?`asaSol`:n?`corpoSol`:t?`asa`:`pele`,r}var SO={pele:e=>xO(e),asa:e=>xO(e,!0),asaSol:e=>xO(e,!1,aO),corpoSol:e=>xO(e,!1,oO),membrana:function(e){let t=new md({map:uO(e===`B`),flatShading:e===`B`,side:2});return t.onBeforeCompile=e=>{e.uniforms.vibraTempo=dO.tempo,e.uniforms.vibraForca=dO.forca,e.uniforms.vibraBatida=dO.batida,bO(e),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>`+gO).replace(`#include <opaque_fragment>`,yO(vO)+`
#include <opaque_fragment>`),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>`+fO+hO).replace(`#include <begin_vertex>`,`#include <begin_vertex>
  vAcesa = vec2(1.0 - uv.x, (position.x > 0.0 ? acesaForca.y : acesaForca.x) * smoothstep(0.02, 0.16, uv.x));
  vFina = vec3(uv, 1.0);
  transformed.y += uv.y * uv.y * (0.45 * smoothstep(0.02, 0.35, uv.x) + 0.55 * smoothstep(0.45, 0.95, uv.x)) * vibraForca * sin(vibraTempo * 17.0 - uv.x * 34.0);
  transformed.y += uv.y * uv.y * smoothstep(0.02, 0.35, uv.x) * 0.6 * flexao(uv.x * 4.5);`)},t.customProgramCacheKey=()=>`membrana`,t}},CO=new Map;function wO(e,t){e.traverse(e=>{e.userData.tinta&&(e.material=function(e,t){let n=e+t;return CO.has(n)||CO.set(n,SO[e](t)),CO.get(n)}(e.userData.tinta,t))})}var TO=class{grupo=new V;olhar=0;apoio={nariz:0,sustenta:0,forca:0,afunda:0};abraco=0;mergulho=0;ventoDeita=0;pronta=!1;armada=0;chama=1;corpo=new V;pescoco=new V;cauda=[];asas=[];menino=new SD;tempo=0;abrir=0;recolher=0;flecha=0;leme=.2;antes={rolar:0,inclinacao:0};puxar=0;pernas=[];batida=0;boia=0;inclinada;aux=new I;constructor(e){this.grupo.rotation.order=`YXZ`,this.grupo.add(this.corpo),this.corpo.add(this.pescoco,this.menino.grupo),this.inclinada=e.inclinada;let{ombro:[t,n,r],junta:i,recuo:a,inclinada:o}=e;for(let e of[-1,1]){let s=new V;s.position.set(t*e,n,r);let c=new V;c.rotation.x=o;let l=new V;l.position.set(i[0]*e,0,i[1]);let u=new Sn;u.position.set((G.envergadura/2-t-i[0])*e,0,a),this.corpo.add(s.add(c.add(l.add(u)))),this.asas.push({ombro:s,braco:c,mao:l,ponta:u,lado:e,costura:null,fecha:0,verga:0,ritmo:0,toca:0})}}novaPerna(e,t,n=0){let[r,i,a]=[new V,new V,new Sn];r.position.set(...e);let o=n?new V:null;return o&&(o.position.z=t,r.add(o)),i.position.z=n||t,this.corpo.add(r),(o??r).add(i.add(a)),this.pernas.push({coxa:r,joelho:o,pe:i,sola:a,descer:0,estica:1-this.pernas.length%2}),{coxa:r,joelho:o??r,pe:i}}moverPernas(e,t){let n=e.giro>0?0:q(5.2,2.5,e.posicao.y-e.solo),r=e.inclinacao+this.corpo.rotation.x,i=Math.max(.5,Math.cos(e.deitar)),a=Math.abs(e.deitar)>.15?e.deitar>0?0:1:Math.floor(this.tempo/4.5)%2;this.grupo.updateMatrixWorld(!0),this.pernas.forEach((o,s)=>{let{coxa:c,joelho:l,pe:u}=o;o.estica=J(o.estica,+(s===a),.3,t),o.descer=J(o.descer,n,.26-o.estica*.1,t);let[d,f]=[o.descer,1-o.estica],p=Math.sin(this.tempo*2.1+s*2.4),m=Math.max(0,c.getWorldPosition(this.aux).y-(e.chao?.(this.aux.x,this.aux.z)??0)+.04+p*.04)/i;if(l){let[e,t]=[l.position.z,u.position.z],[n,i]=[.5,.25];for(let r=0;r<9;r++,i/=2)n+=e*Math.sin(.35+n*.9)+t*Math.sin(.8+n*.7)<m?i:-i;let a=Math.asin(Math.min(.8,Math.max(.08,(m-.5-e*.3)/t))),s=(e,t)=>e+(t-r-e)*d,[h,g,_]=[s(.06+this.abrir*.95,(.35+n*.9)*o.estica+(.3+p*.05)*f),s(3.12-this.abrir*.85,(.8+n*.7)*o.estica+(Math.PI-a+p*.06)*f),s(3.3-this.abrir*.7,2.6*o.estica+2.25*f)];c.rotation.x=h,l.rotation.x=g-h,u.rotation.x=_-g;return}let h=Math.asin(Math.min(.96-f*.36,m*(1-f*.45)/u.position.z))-r,g=.12+Math.sin(this.tempo*1.6+s*1.4)*.05+this.abrir*.7-this.recolher*.12;c.rotation.x=g+(h-g)*d,c.rotation.y=-e.intensidadeCurva*.2*(1-d),u.rotation.x=-c.rotation.x*.7*d})}alegrar(){}estilo=`A`;usarEstilo(e){this.estilo=e,wO(this.grupo,e)}atualizar(e,t,n){this.tempo+=t;let{x:r,y:i,z:a}=e.posicao;this.grupo.position.set(r,i+this.apoio.afunda,a);let o=q(0,1,e.giro)*Math.PI*2;this.grupo.rotation.set(e.inclinacao,e.direcao,e.deitar+this.ventoDeita-o*e.ladoGiro),this.corpo.rotation.z=Math.sin(this.tempo*26)*.35*e.sacudida,this.batida=J(this.batida,+!!e.batendo,.18,t),this.recolher=J(this.recolher,q(-.3,-.9,e.inclinacao),.16,t),this.flecha=J(this.flecha,q(-.75,-1.1,e.inclinacao),.2,t),this.abrir=J(this.abrir,e.freio,.15,t);let s=.14+Math.sin(this.tempo*1.3)*.03+this.abrir*.35,{nariz:c,sustenta:l}=this.apoio;this.boia=J(this.boia,this.apoio.forca*q(4.5,2.6,e.posicao.y-e.solo)*(e.giro>0?0:1),.4,t);let u=Math.sin(this.tempo*1.5)*this.boia;this.pronta&&this.armada<.02&&this.chama>=1&&(this.chama=0),this.chama=Math.min(1,this.chama+t/.9),this.armada=J(this.armada,+!!this.pronta,.25,t);let d=Math.sin(this.chama*Math.PI)*(e.giro>0?0:1);this.vento(e,t),this.procurarAgua(e,t);let f=this.recolher,p=e.faseAsa-Math.cos(e.faseAsa)*.5*f,[m,h]=[Math.cos(p),Math.cos(p-.9)],g=m*.75*(1-f)+(m-1)*.11*f,_=h*.6*(1-f)+(h-1)*.24*f,v=1-.3*f*this.batida*(.5+.5*Math.cos(p-.8))**2;for(let e of this.asas)e.ombro.rotation.z=e.lado*(s+g*this.batida+e.toca*.5+l*.16+this.boia*.05+u*.035+d*.3),e.braco.rotation.x=this.inclinada+this.recolher*.3+this.abrir*.3+l*.2,e.ombro.rotation.y=-e.lado*((this.recolher*.65+this.flecha*.3)*v+e.fecha*.55-this.abrir*.18),e.mao.rotation.z=e.lado*(-.12+_*this.batida+e.verga+e.toca*.6),e.mao.rotation.y=-e.lado*((this.recolher*.75+this.flecha*.3)*v+e.fecha*1.05),e.costura?.esticar(e.ombro,e.braco);this.corpo.position.y=-Math.cos(e.faseAsa)*.18*this.batida*(1-.65*f)-l*.16,this.corpo.rotation.x=this.abrir*.32+c+l*.14+Math.cos(this.tempo*1.5)*this.boia*.02+d*.16,this.corpo.rotation.z+=Math.sin(this.tempo*.9)*this.boia*.03;let y=e.intensidadeCurva;this.pescoco.rotation.y=-y*.35-this.olhar*.62,this.pescoco.rotation.x=-this.abrir*.2-l*.12+d*.12,this.cauda.forEach((n,r)=>{n.rotation.y=J(n.rotation.y,y*this.leme+Math.sin(this.tempo*1.8-r*.7)*.05,.1+r*.07,t),n.rotation.x=J(n.rotation.x,e.inclinacao*.12-(this.puxar+l*.8)*this.leme,.1+r*.07,t)}),this.menino.atualizar(n,this.olhar,y,this.abrir,this.abraco,this.mergulho,t),this.gestos(e,t),this.moverPernas(e,t),this.grupo.updateMatrixWorld(!0)}vento(e,t){if(t<=0)return;let{antes:n}=this,r=q(0,1,e.giro)*Math.PI*2*e.ladoGiro,i=e.deitar-r,a=i-n.rolar;a-=Math.round(a/(Math.PI*2))*Math.PI*2,a=K(a/t,-12,12),this.puxar=J(this.puxar,K((e.inclinacao-n.inclinacao)/t,-1,1),.12,t),n.rolar=i,n.inclinacao=e.inclinacao;let o=e.giro>0?q(0,.2,e.giro)*(1-q(.55,.85,e.giro)):0,s=K(e.velocidade/e.ajustes.velocidade-.6,0,1);dO.tempo.value=this.tempo%1e3,dO.batida.value.set(e.faseAsa%(Math.PI*2),this.batida),dO.forca.value=.008+s*.03+e.rapidez*.03+this.abrir*s*.05;for(let n of this.asas){let r=n.lado*e.ladoGiro>0,i=Math.max(0,e.intensidadeCurva*n.lado)*.22;n.fecha=J(n.fecha,Math.max(o*(r?.6:1),i,this.armada*(.16+.03*Math.sin(this.tempo*4))),.06,t);let s=K(-n.lado*a*.055,-.55,.55)+e.rapidez*.08+this.apoio.sustenta*.24+(e.ladoToque===n.lado?e.raspando*(.2+.05*Math.sin(this.tempo*9)+.03*Math.sin(this.tempo*15.7)):0),c=Math.ceil(t/.01);for(let e=0;e<c;e++)n.ritmo+=((s-n.verga)*190-n.ritmo*13)*(t/c),n.verga+=n.ritmo*(t/c)}}procurarAgua(e,t){if(t<=0)return;let n=G.envergadura/2*.75*Math.max(.4,Math.cos(e.deitar));this.asas.forEach((r,i)=>{let a=this.pontaAsa(i,this.aux).y-(e.chao?.(this.aux.x,this.aux.z)??0),o=a-r.toca*n,s=q(.12,.3,e.deitar*-r.lado),c=e.giro>0?0:o<0?1:s*q(1.5,.9,o),l=-.03+Math.sin(this.tempo*3.1+i)*.05,u=K(r.toca+(l-a)/n,-.5,.9)*c;r.toca=J(r.toca,u,c>0?.07:.16,t)})}pontaAsa(e,t){return this.asas[e].ponta.getWorldPosition(t)}pata(e,t){return this.pernas[e].sola.getWorldPosition(t)}},X={corpo:`#665349`,claro:`#95806f`,barriga:`#a8957d`,escuro:`#4a3a34`,medio:`#7a6557`,vermelho:`#86301f`,ocre:`#b5782c`,bico:`#3a3538`,creme:`#dccbab`,nuca:`#84705f`,amarelo:`#c9962f`,ouro:`#c08a35`,ouroClaro:`#d9b160`,brasa:`#a34d24`},EO=[[1.95,-.08,.1,.08],[1.5,-.06,.34,.25],[.9,-.06,.54,.45],[.3,-.05,.69,.6],[-.3,-.03,.81,.7],[-.85,.02,.88,.78],[-1.3,.16,.76,.74],[-1.62,.42,.59,.59],[-1.88,.7,.47,.48],[-2.13,.95,.5,.48],[-2.38,1.05,.53,.47],[-2.6,1.02,.45,.4],[-2.76,.96,.29,.28],[-2.84,.94,.17,.17]];function ek(e){let t=Math.min(EO.length-1,Math.max(1,EO.findIndex(t=>t[0]<=e))),n=e=>EO[Math.min(EO.length-1,Math.max(0,e))],[r,i,a,o]=[n(t-2),n(t-1),n(t),n(t+1)],s=Math.min(1,Math.max(0,(e-i[0])/(a[0]-i[0])));return[1,2,3].map(e=>.5*(2*i[e]+(a[e]-r[e])*s+(2*r[e]-5*i[e]+4*a[e]-o[e])*s*s+(3*i[e]-r[e]-3*a[e]+o[e])*s**3))}function tk(e,t){let[n,r,i]=ek(e),a=new I(0,ek(e+.06)[0]-ek(e-.06)[0],.12).normalize(),o=new I(0,a.z,-a.y),[s,c]=[Math.cos(t),Math.sin(t)];return{p:new I(s*r,n,e).addScaledVector(o,c*i),fora:new I(s/r,0,0).addScaledVector(o,c/i).normalize(),tras:a}}var nk=e=>q(-1.1,-1.95,e),rk=e=>q(.9,2.1,e)*.6;function ik(){let e=Array.from({length:19},(e,t)=>1.95-t/18*4.79),[t,n,r,i]=[[],[],[],[]],[a,o]=[new H,new H];e.forEach((e,s)=>{for(let c=0;c<12;c++){let l=(c+.5)/12*Math.PI*2,{p:u}=tk(e,l),d=Math.sin(l),f=q(-2.05,-2.3,e);if(a.set(X.barriga).lerp(o.set(X.creme),q(-.4,-1.5,e)),a.lerp(o.set(X.corpo),q(-.35,.1,d)*(1-f)),a.lerp(o.set(X.nuca),q(.7,.88,d)*f),a.lerp(o.set(`#f3e9d2`),q(.42,.2,Math.hypot(e+2.52,Math.abs(u.x)-.42,u.y-1.12))),t.push(u.x,u.y,u.z),n.push(a.r,a.g,a.b),r.push(0,1,0),s===0)continue;let[p,m]=[(s-1)*12,s*12],h=(c+1)%12;i.push(p+c,m+c,p+h,p+h,m+c,m+h)}});let[s,,c]=ek(1.95),l=t.length/3;t.push(0,s,1.95+c*.6),a.set(X.corpo),n.push(a.r,a.g,a.b),r.push(0,1,0);for(let e=0;e<12;e++)i.push(l,e,(e+1)%12);let u=new ea;return u.setAttribute(`position`,new U(t,3)),u.setAttribute(`color`,new U(n,3)),u.setAttribute(`luz`,new U(r,3)),u.setIndex(i),u.computeVertexNormals(),u}function ak(e){let t=e.attributes.position;for(let e=0;e<t.count;e++){let[n,r,i]=[t.getX(e),t.getY(e),t.getZ(e)],a=q(.85,.5,Math.abs(n))*q(-1.3,-.95,i)*q(.45,.15,i);if(a===0||r<0)continue;let[o,s,c]=ek(i),l=o+c*Math.sqrt(1-Math.min(.95,(n/s)**2))+.015;r>l&&t.setY(e,l+(r-l)*(1-.85*a))}return e}function ok(e,t,n,r,i,a,o,s=[0,0],c=.02){let{p:l,fora:u}=tk(e,t),d=tk(Math.min(1.9,e+.3),t).p.sub(l).normalize().addScaledVector(u,o);return l.addScaledVector(u,-c),vT(l.toArray(),d.toArray(),n,r,[[.62,i],[1,a]],{cima:u.toArray(),brilho:.03,cai:.03,vibra:s,leve:!0})}var sk=(e,t)=>Math.abs(Math.sin(e*91.7+t*47.3)*43758.5)%1;function ck(){let e=[ik()],t=0;for(let n=-2.24,r=0;n<1.45;r++){let i=(n+2.24)/3.84,a=.258+i*.23,[,o]=ek(n),s=.27+q(0,.5,i)*.15,c=.18+q(.3,.5,i)*.2,l=Math.max(4,Math.round((Math.PI-c*2)*o/(s*.88)));for(let o=0;o<l+r%2;o++){let[u,d]=[sk(r,o),sk(o+7,r)],f=c+(o+(r%2?0:.5))/l*(Math.PI-c*2)+(u-.5)*.06,p=[X.corpo,`#5d4b42`,`#6e5b4f`][Math.floor(d*3)],m=[`#84705f`,`#78655a`,`#93806c`][Math.floor(u*3)];e.push(ak(ok(n+(d-.5)*a*.55,f,a*(1.95+u*.6)+q(.75,1,i)*.25,s*(.92+d*.16),p,m,.07+u*.05,[56+t++%40,i<.3?.16:i>.8?.35:0])))}n+=a}return[-1.75,-1.4,-1,-.55].forEach((t,n)=>{for(let r=0;r<4;r++){let i=-Math.PI/2+((r+(n%2?.7:.3))/4-.5)*2.7;e.push(ok(t,i,.52,.44,(n+r)%2?`#b9a688`:`#b19e82`,`#dccdae`,.06))}}),[-2.02,-1.76,-1.48,-1.18].forEach((t,n)=>{for(let r of[-1,1])for(let[i,a,o]of[[.06,`#7d6a5a`,`#a8937a`],[-.3,`#97836d`,`#c3b192`]])e.push(ok(t+(i>0?0:.12),r>0?i:Math.PI-i,.42+n*.03,.34+n*.02,a,o,.08))}),e}function lk(e){let t=[];return[[.5,.62,.2],[.78,.58,.1],[1.04,.52,.06]].forEach(([n,r,i],a)=>{for(let o=0;o<5-a;o++){if(a===0&&o===1)continue;let s=e>0?n:Math.PI-n,c=ok(-1.34+a*.05+o*.27,s,r+o*.04,.42,(o+a)%2?X.medio:`#6f5c50`,(o+a)%2?X.claro:`#87725f`,i,[0,0],-.02-.02*a);t.push(ak(c))}}),t}function uk(e){let{p:t,fora:n}=tk(-2.56,e>0?.2:Math.PI-.2);return{p:t.addScaledVector(n,-.088),olha:n.add(new I(0,-.02,-.75)).normalize()}}var dk=.135;function fk(){let e=[gT([[[0,.98,-2.7],.22,.2,X.amarelo],[[0,.99,-2.83],.17,.165,`#d8aa48`],[[0,.97,-2.91],.135,.135,X.amarelo]],{lados:8}),gT([[[0,.97,-2.89],.137,.137,`#858186`,`#6b686d`],[[0,.94,-3],.115,.12,`#757176`,`#5c595e`],[[0,.87,-3.09],.082,.09,`#5f5c61`],[[0,.79,-3.12],.045,.05,X.bico],[[0,.72,-3.1],.012,.014,X.bico]],{lados:8}),gT([[[0,.8,-2.68],.17,.06,X.amarelo],[[0,.835,-2.86],.1,.04,X.amarelo],[[0,.845,-2.97],.05,.025,`#6b686d`]],{lados:6})];for(let t of[-1,1]){let n=(e,n,r)=>{let{p:i,fora:a}=tk(e,t>0?n:Math.PI-n);return i.addScaledVector(a,r).toArray()};e.push(gT([[[t*.12,.865,-2.9],.016,.016,`#a87a26`],[n(-2.72,-.42,.006),.018,.016,X.amarelo],[n(-2.56,-.46,.002),.016,.014,`#b98d3c`],[n(-2.44,-.33,.004),.007,.007,X.amarelo]],{lados:4})),e.push(_T([t*.135,1.03,-2.84],[.016,.02,.032],X.escuro,[5,3]));let{p:r,olha:i}=uk(t),a=new rd(dk,12,5,0,Math.PI*2,0,1.5);a.deleteAttribute(`uv`),a.applyQuaternion(new et().setFromUnitVectors(new I(0,1,0),i));let[o,s]=[[],[]],[c,l,u]=[new H,new I,new H(`#a4622c`)];for(let e=0;e<a.attributes.position.count;e++){let t=l.fromBufferAttribute(a.attributes.position,e).angleTo(i);c.set(t<.7?`#0f0a08`:t<1?`#3a2012`:`#17100d`),t>.7&&t<1&&c.lerp(u,.75*q(.02,-.09,l.y-i.y*.1)),o.push(c.r,c.g,c.b),s.push(0,0,0)}a.setAttribute(`color`,new U(o,3)),a.setAttribute(`luz`,new U(s,3)),e.push(a.translate(r.x,r.y,r.z));let d=(n,a,o)=>{let s=i.clone().add(new I(n*t,a,0)).normalize().multiplyScalar(dk*1.08-o).add(r);e.push(_T(s.toArray(),[o,o,o],`#ffffff`,o>.02?[6,4]:[5,3]))};d(.14,.32,.036),d(-.2,-.26,.017)}for(let[t,n,r,i,a]of[[-2.3,.34,.27,[`#cbb999`,`#c0ad8d`],0],[-2.12,.38,.29,[`#a8957c`,`#9b8770`],.5]])for(let o=0;o<9;o++){let s=-1.2+(o+a)/9*(Math.PI+2.4),c=Math.sin(s);if(c>.85)continue;let l=c>.4;e.push(ok(t+o%2*.05,s,n,r,l?a?`#6f5d50`:`#8f7c69`:i[o%2],l?`#a08b74`:a?`#c0ad8f`:`#e6d8ba`,.16,[96+o,.2]))}for(let[t,n]of[[-2.52,3],[-2.34,4]])for(let r=0;r<n;r++)e.push(ok(t,Math.PI/2+((r+.5)/n-.5)*1.15,.27,.2,r%2?`#8d7966`:`#7f6b5a`,`#b09b82`,.06));return e}function pk(e){let t=[[-2.59,.8,.12,.06],[-2.53,.71,.14,.08],[-2.46,.58,.14,.08],[-2.39,.43,.14,.06]],n=(t,n)=>tk(t,e>0?n:Math.PI-n);return t.map(([e,r,i,a],o)=>{let{p:s,fora:c}=n(e,r),[l,u]=t[o+1]??[-2.33,.28],d=n(l,u).p.sub(s);return vT(s.addScaledVector(c,.022).toArray(),d.toArray(),i,a,[[.62,`#8a6a4c`],[1,`#a98a68`]],{cima:c.toArray(),brilho:0,cai:.05,leve:!0})})}var mk=e=>tk(-2.49,e>0?.64:Math.PI-.64).p;function hk(e=!1){let t=new rd(dk*(e?1.15:1.19),10,3,0,Math.PI*2,e?Math.PI-1:0,e?1:1.9);t.deleteAttribute(`uv`);let n=t.attributes.position.count,r=new H(e?`#e2d3b3`:`#c4b08f`),i=new H(`#5a4334`);return t.setAttribute(`color`,new U(Array.from({length:n},(t,a)=>(!e&&a>=n-11?i:r).toArray()).flat(),3)),t.setAttribute(`luz`,new U(new Float32Array(n*3),3)),t}function gk(e){return[...[[.08,.62],[.36,.84],[.68,.78],[1.02,.62],[1.38,.46]].map(([t,n],r)=>vT([e*Math.sin(t)*.05,Math.cos(t)*.04,r*.025],[e*Math.sin(t),Math.cos(t),.45],n,.21,[[.45,X.ouroClaro],[.8,X.ouro],[1,X.brasa]],{cima:[e*.75,-.3,.8],cai:.14,brilho:.6,aguda:2,curva:e*-.05,vibra:[r+70+(e>0?5:0),.5]})),...[.25,.62,1].map((t,n)=>vT([e*Math.sin(t)*.05,Math.cos(t)*.04-.02,-.05],[e*Math.sin(t),Math.cos(t),.7],.34,.15,[[.6,X.ouro],[1,X.ouroClaro]],{cima:[0,-.4,1],cai:.1,brilho:.2,leve:!0,vibra:[n+82,.3]}))]}var _k={atual:`Atual`,organico:`Sol orgânico`,sol:`Sol guardado`,falesia:`Falésia viva`,vento:`Vento antigo`},vk=`#3a2d2a`,yk=(e,t,n)=>`#${new H(e).lerp(new H(t),n).getHexString()}`,bk=(e,t)=>Math.sin(e*12.9898+t*78.233)*43758.5453%1*.5+.5,xk=e=>{let t=.02;return e.map(([n,r],i)=>[t=i===e.length-1?1:Math.min(.985,Math.max(t+.012,n)),r])},Sk=[X.corpo,X.corpo,X.medio,X.medio],Ck={comeca:1.3,ocre:2.1,creme:.1,vermelho:.32},wk=yk(X.creme,X.ocre,.3),Tk={organico:{solar:!0,faixas:()=>[[1,X.corpo]],osso:X.corpo,fio:X.medio,cauda:[[1,X.corpo]]},sol:{faixas(e,{u:t,k:n,raio:r}){let i=(bk(n,e)-.5)*.14,a=bk(n,e+12)<.35?0:Ck.creme,o=bk(n,e+16)>.7?.2+.25*bk(n,e+17):0,[s,c]=[Ck.ocre+a,Ck.ocre+Ck.creme+Ck.vermelho+o],l=n=>{let a=r(n)+i;return(a<Ck.comeca||a>c?null:a<Ck.ocre?X.ocre:a<s?wk:X.vermelho)??(e===0&&n>.72-t*.12&&a>2?vk:Sk[e])},u=[];for(let e=1;e<=50;e++){let t=l((e-.5)/50);u.length&&u[u.length-1][1]===t?u[u.length-1][0]=e/50:u.push([e/50,t])}return u},osso:X.claro,fio:X.ocre,cauda:[[.5,X.corpo],[.68,X.vermelho],[.79,X.ocre],[1,vk]]},falesia:{faixas(e,{s:t,u:n}){let r=(t>.42&&t<.86?.07:0)-(t>1.38?.06:0),i=.035*Math.sin(t*5.2+.6)+.02*Math.sin(t*11.5)+r,a=1+.45*Math.sin(t*3.7+1.9);if(e===0){let e=.665-n*.12+i,t=e+.17*a;return xk([[e-.1,X.corpo],[e,X.vermelho],[t,X.ocre],[t+.035+.02*a,X.creme],[1,X.vermelho]])}return e===1?xk([[.8+i*1.4-.05*a,X.corpo],[1,X.creme]]):e===2?[[.72,X.medio],[1,X.corpo]]:[[.6,X.medio],[1,X.claro]]},osso:X.claro,fio:X.ocre,cauda:[[.5,X.corpo],[.68,X.ocre],[.88,X.vermelho],[1,vk]]},vento:{faixas(e,{s:t,u:n,k:r}){let i=bk(r,e)<.3?.08:.35+.3*bk(r,e+4),a=(bk(r,e+8)-.5)*.07;if(e===0){let e=.7-n*.17+a;return xk([[.55-n*.12+a,X.corpo],[e,yk(X.ocre,X.claro,i)],[e+.08,yk(X.vermelho,X.medio,i)],[.955,vk],[1,yk(X.creme,X.claro,.4)]])}if(e===1)return xk([[.66+a,X.corpo],[.9+a,yk(X.ocre,X.medio,.3+i*.7)],[1,X.medio]]);let o=.62*Math.exp(-(((t-1.02)/.27)**2))*(.75+.25*bk(r,e))+.06*bk(r,e+3);return[[e===2?.5:.35,X.medio],[1,yk(e===2?X.claro:X.nuca,X.creme,o)]]},longa:({u:e,k:t})=>[1+.17*Math.sin(Math.min(1,e*1.15)*Math.PI)+(bk(t,20)-.5)*.07,1-.2*Math.min(1,e*3),2.6-1.15*Math.min(1,e*3)],osso:X.creme,fio:X.creme,cauda:[[.62,X.corpo],[.68,yk(X.ocre,X.claro,.4)],[.79,yk(X.ocre,X.medio,.5)],[.95,vk],[1,X.claro]]}},Ek=.14;function eA(e){for(let[t,[n,r,i],a=0]of e){let e=t.attributes.position.count;t.setAttribute(`skinIndex`,new fi(Array.from({length:e},()=>[0,1,2,0]).flat(),4)),t.setAttribute(`skinWeight`,new U(Array.from({length:e},()=>[n,r,i,0]).flat(),4));let o=t.userData.lamina??[];t.setAttribute(`lamina`,new U(Array.from({length:e},(e,t)=>[o[t*2]??0,o[t*2+1]??0,a]).flat(),3)),t.userData={}}return h4(e.map(e=>e[0]))}function tA({ombro:e,braco:t,lado:n}){let r=e.rotation.z;e.rotation.z=n*Ek,e.updateMatrix(),t.updateMatrix();let i=e.matrix.clone().multiply(t.matrix);return e.rotation.z=r,e.updateMatrix(),i}function nA(e,t,n){let r=new ls(eA(e));r.userData.tinta=`asa`,r.frustumCulled=!1,t.add(r);let{braco:i,mao:a}=n,o=tA(n),{x:s,y:c,z:l}=a.position,u=[t,i,a];return r.bind(new ms(u,[o,new B,new B().makeTranslation(-s,-c,-l)]),new B),r}var rA=.26,iA=1.5,aA=class extends TO{penacho=[];leque=[];palpebras=[];deBaixo=[];sobrancelhas=[];animo=.4;pisca=2;aperta=0;alegre=0;curiosa=0;sorrindo=0;penas=[];pintada=`atual`;tronco;penasDaCauda=null;constructor(){super({ombro:[.55,.34,-.75],junta:[2.25,-.5],recuo:.75,inclinada:.3}),this.menino.grupo.position.set(0,.68,-.3),this.pescoco.position.set(0,.3,-1.45);let e=e=>e.sub(this.pescoco.position);for(let t of[-1,1]){let n=new V;n.position.copy(e(new I(t*.17,1.4,-2.2))),this.penacho.push(n);let{p:r,olha:i}=uk(t),a=new V;a.position.copy(e(r)),a.quaternion.setFromRotationMatrix(new B().lookAt(i,new I,new I(0,1,0)));let[o,s,c]=[new V,new V,new V],l=e(mk(t)).sub(a.position).applyQuaternion(a.quaternion.clone().invert());c.position.copy(l),a.add(o,s,c),this.palpebras.push(o),this.deBaixo.push(s),this.sobrancelhas.push({junta:c,lugar:l}),this.pescoco.add(n,a)}this.leme=.36;for(let e of this.asas){let t=nA(this.emplumar(e,`atual`),this.corpo,e);this.penas.push({asa:e,malha:t,prontas:{atual:t.geometry}}),e.costura=new pT(mT(t=>{let n=-.8+t*1.8,[r,i,a]=ek(n);return[e.lado*i*.86,r+a*(.2-.45*q(.3,.9,t)),n]},t=>[e.lado*.22,-.2-.1*q(.3,.9,t),.02+t*1.35],X.corpo,[[1,X.corpo]]),this.corpo,.25),e.costura.descanso={lugar:tA(e),quanto:e=>.68*q(0,.35,e)}}let t=new V;t.position.set(0,-.08,1.35),this.corpo.add(t),this.cauda.push(t);for(let e=-4;e<=4;e++){let n=new V;t.add(n),this.leque.push({junta:n,lugar:e})}let n=[this.corpo,this.pescoco,t,...this.asas.map(e=>e.braco)],r=[],i=(e,t)=>{n.includes(e)||n.push(e);for(let i of t)r.push([i,n.indexOf(e)])};for(let e of ck())r.push([e,({z:e})=>{let[t,n]=[nk(e),rk(e)];return[[0,1-t-n],[1,t],[2,n]]}]);for(let e of fk())r.push([e,()=>[[1,1]]]);this.asas.forEach((e,t)=>{for(let n of lk(e.lado))r.push([n,({x:e})=>{let n=.75*q(.45,1.05,Math.abs(e));return[[0,1-n],[3+t,n]]}])}),[-1,1].forEach((e,t)=>{i(this.penacho[t],gk(e)),i(this.palpebras[t],[hk()]),i(this.deBaixo[t],[hk(!0)]);let{junta:a}=this.sobrancelhas[t];n.push(a);let o=n.length-1;for(let t of pk(e))r.push([t,()=>[[o,1]]])});let a=r.reduce((e,[t])=>e+t.attributes.position.count,0),o=[];for(let{junta:e,lugar:t}of this.leque){i(e,[vT([0,-Math.abs(t)*.022,0],[0,-.3,1],2.5-Math.abs(t)*.12,.56,[[.44,X.corpo],[.5,X.medio],[.62,X.ocre],[.68,X.escuro],[.79,X.vermelho],[.92,X.escuro],[1,X.claro]],{brilho:.6,aguda:2.8,vibra:[t+64,.8]})]);let n=r[r.length-1][0].userData.lamina;for(let e=1;e<n.length;e+=2)o.push(n[e])}for(let e of[-1,1]){let{coxa:t,joelho:n,pe:r}=this.novaPerna([e*.27,-.36,.3],.72,.95);i(t,[gT([[[0,.06,-.12],.2,.22,X.corpo,X.barriga],[[0,.02,.3],.2,.2,X.medio,X.barriga],[[0,0,.68],.11,.11,X.barriga],[[0,0,.8],.03,.03,X.barriga]],{lados:7})]),i(n,[gT([[[0,0,-.1],.03,.03,X.barriga],[[0,0,0],.105,.105,X.barriga],[[0,0,.32],.085,.085,X.claro]],{lados:6}),gT([[[0,0,.26],.06,.06,X.ocre],[[0,0,.95],.052,.052,X.ocre]],{lados:6})]);let a=(e,t)=>gT([[[0,0,0],.058,.05,X.ocre],[[e*.6,-.02,t*.6],.045,.04,X.ocre],[[e*.85,0,t*.85],.04,.04,X.bico],[[e,.1,t],.008,.008,X.bico]],{lados:5});i(r,[a(-.13,.36),a(0,.43),a(.13,.36),a(0,-.17)])}for(let e of this.asas)e.ombro.rotation.z=e.lado*Ek;this.tronco=_D(r,n,this.corpo);let{geometry:s}=this.tronco,c=s.attributes.color,l=new Float32Array(c.count);o.forEach((e,t)=>l[a+t]=1+e),s.setAttribute(`cauda`,new di(l,1)),this.penasDaCauda={cor:c,inicio:a,altura:o,atual:c.array.slice()}}pintar(e){if(e===this.pintada||!(e in _k))return;this.pintada=e;for(let{asa:t,malha:n,prontas:r}of this.penas)n.geometry=r[e]??=eA(this.emplumar(t,e));let{cor:t,inicio:n,altura:r,atual:i}=this.penasDaCauda;if(t.array.set(i),e!==`atual`){let i=new H,{cauda:a}=Tk[e];r.forEach((e,o)=>{let s=o-o%6,c=(r[s]+r[s+3])/2;i.set(a.find(e=>c<e[0])[1]),t.setXYZ(n+o,i.r,i.g,i.b)})}t.needsUpdate=!0;let a=e!==`atual`&&!!Tk[e].solar;for(let{malha:e}of this.penas)e.userData.tinta=a?`asaSol`:`asa`;this.tronco.userData.tinta=a?`corpoSol`:`asa`,wO(this.corpo,this.estilo)}emplumar(e,t){let n=t===`atual`?null:Tk[t],r=e.lado,[i,,a]=e.mao.position.toArray(),o=[],s=(e,t,n)=>e+(t-e)*n,c=e=>1-q(-.18,.4,e),l=e=>{let t=.92*(1-q(-.2,.7,e)),n=q(.5,1.5,e);return[t,1-t-n,n]},u=(t,u,d,f,p,m,h,g,_=0)=>{let v=Math.max(0,u-1),y=u<=1?[i*u,f+d*.002,a*u]:[i+r*.98*v,f+d*.002,a+.02*v],b=.03+.07*Math.max(0,Math.min(1,u))+1.25*v**1.25-.3*c(u);if(n){let{x:r,z:i}=e.ombro.position,a={s:u,u:v,k:d,raio:e=>Math.hypot(Math.abs(r+y[0])+Math.sin(b)*p*e,i+(y[2]+Math.cos(b)*p*e)*.955+.5)};if(t===0&&n.longa){let[e,t,i]=n.longa(a),o=(6.05-Math.abs(r+y[0]))/Math.max(.01,Math.sin(b));p=Math.max(p,Math.min(o,p*e)),m*=t,g={...g,aguda:i}}h=n.faixas(t,a)}let x=vT(y,[r*Math.sin(b),0,Math.cos(b)],p,m,h,{cai:s(.06,-.03,q(.3,1.7,u))-(t===0?.17*(1-q(-.02,.3,u)):0),...g});n?.solar&&rO(x,e.ombro.position,t*40+d+1),o.push([x,l(u),_])},d=(e,t)=>[-.17,-.13,-.085,-.04,...Array.from({length:e},(t,n)=>(n+.2)/e),...Array.from({length:t},(e,n)=>1+(n+.3)/(t-.7))];d(13,9).forEach((e,t)=>{let[n,i]=[Math.max(0,Math.min(1,e)),Math.max(0,e-1)],a=[0,.05,.02,.07][t%4]*(1-i);u(0,e,t,-.08,s(2.2+Math.sin(n*Math.PI)*.2-n*n*.2+c(e)*.22,2.37,i)-a,.46-n*.04,[[s(.62,.5,i),X.corpo],[s(.7,.57,i),X.ocre],[s(.76,.62,i),X.vermelho],[1,X.escuro]],{brilho:.45,aguda:2.6-n*.9,fina:n*n*.45+i*.3,curva:r*(.05+n*.07-i*.32),vibra:[t+1+(r>0?26:0),(.7+n*.29)*(1-.8*(1-q(0,.3,e)))]},1)});let f=[[1.32,.42,.05,[[.7,X.corpo],[.93,X.ocre],[1,X.claro]],.1],[.86,.4,.1,[[.6,X.medio],[.95,X.vermelho],[1,X.claro]],0],[.6,.38,.15,[[.6,X.medio],[1,X.claro]],0]];for(let[e,[t,n,r,i,a]]of f.entries())d(9,9).forEach((o,s)=>u(e+1,o,s,r,t*(1-.12*Math.max(0,o-1)),n,i,{brilho:0,vibra:[s+1,a]},a?.3:.08));let[p,m]=[[0,1,0],[0,0,1]],[h,g]=n?[n.osso,n.fio]:[X.claro,X.ocre],_=(e,t,n)=>[i+r*e,t,a+n];if(o.push([gT([[[0,.02,.05],.3,.2,X.corpo],[[r*1.1,.06,-.2],.22,.16,h],[[r*2.3,.06,-.46],.17,.13,h]],{lados:7}),p],[gT([[[r*.1,.12,-.24],.035,.035,g],[[r*1.1,.16,-.42],.035,.035,g],[[r*2.25,.12,-.64],.035,.035,g]],{lados:4,brilho:1}),p],[gT([[_(0,.06,0),.17,.13,h],[_(.65,.05,-.02),.12,.1,h],[_(1.25,.02,.14),.04,.04,h]],{lados:7}),m],[gT([[_(0,.12,-.15),.035,.035,g],[_(.65,.1,-.14),.035,.035,g],[_(1.3,.04,.1),.02,.02,g]],{lados:4,brilho:1}),m]),n?.solar){let[t,n,r,i]=o.slice(-4).map(([e])=>e);for(let n of[t,r])rO(n,e.ombro.position,0);for(let t of[n,i])rO(t,e.ombro.position)}return o}alegrar(){this.sorrindo=iA}expressao(e,t){this.sorrindo=Math.max(0,this.sorrindo-t),this.alegre=J(this.alegre,+(this.sorrindo>0),.12,t),this.curiosa=J(this.curiosa,q(.08,.35,Math.abs(this.olhar))*(1-this.alegre),.18,t),this.aperta=J(this.aperta,Math.min(1,e.rapidez*1.2+e.sacudida)*(1-this.alegre),.2,t);let{alegre:n,curiosa:r,aperta:i}=this;this.pisca-=t;let a=rA-i*.09;this.pisca<-a&&(this.pisca=2.2+Math.random()*3.6);let o=this.pisca<0?Math.sin(-this.pisca/a*Math.PI):0,s=-1.12-r*.25+i*.24+n*.04,c=.36+r*.12-i*.12-n*.64;[-1,1].forEach((e,t)=>{this.palpebras[t].rotation.set(s+(.95-s)*o,0,e*.16*(1-o)),this.deBaixo[t].rotation.set(c+.1*o,0,e*-.16*n);let{junta:a,lugar:l}=this.sobrancelhas[t],u=r*.04+n*.028-i*.012-o*.01;a.position.set(e*.4,.8,-.45).multiplyScalar(u).add(l),a.rotation.z=e*(r*.12+n*.06-i*.05)})}gestos(e,t){let n=Math.min(1,.25+e.rapidez*.6+this.abrir*.7+Math.max(e.pertoAsas[0],e.pertoAsas[1])*.5);this.animo=J(this.animo,n,.3,t),this.penacho.forEach((e,t)=>{let n=t?1:-1;e.rotation.set(.75-this.animo*.75,0,n*(.3-this.animo*.42)+Math.sin(this.tempo*3+t)*.02)}),this.expressao(e,t);let r=.125+this.abrir*.11-this.recolher*.055+Math.abs(e.intensidadeCurva)*.02;for(let{junta:e,lugar:t}of this.leque)e.rotation.set(this.recolher*.55+this.abrir*.4,t*r,0);this.cauda[0].rotation.z=-e.intensidadeCurva*.5}},Z={corpo:`#4b2f27`,claro:`#6b4433`,barriga:`#8a6048`,escuro:`#2c1d1c`,laranja:`#cf6430`,vermelho:`#8e3423`,agua:`#5f9a94`,creme:`#c99a72`},oA=class extends TO{cabeca=new V;inclina=0;constructor(){super({ombro:[.5,.3,-.75],junta:[2.05,-.75],recuo:1.05,inclinada:.32}),this.menino.grupo.position.set(0,.58,-.2),yT([gT([[[0,.35,-1.45],.3,.3,Z.corpo,Z.barriga],[[0,.16,-.95],.66,.54,Z.corpo,Z.barriga],[[0,0,-.2],.68,.56,Z.corpo,Z.barriga],[[0,-.08,.6],.48,.42,Z.corpo,Z.barriga],[[0,-.1,1.2],.36,.3,Z.claro,Z.barriga],[[0,-.1,1.6],.16,.14,Z.claro]],{lados:9}),...Array.from({length:22},(e,t)=>{let n=Math.floor(t/4),r=.55+(t%4+n%2*.5)*.58,[i,a]=[Math.sin(r),Math.cos(r)],o=-.95+n*.4,s=.67-Math.max(0,n-2)*.1;return vT([a*s*.92,.1-n*.04+i*s*.76,o],[a*.15,.06,1],.55,.26,[[.6,Z.corpo],[1,t%3?Z.claro:Z.vermelho]],{cima:[a,i,0],fina:1,brilho:.1,vibra:[t+80,.3]})})],this.corpo),this.pescoco.position.set(0,.38,-1.3),this.pescoco.add(this.cabeca),yT([gT([[[0,-.05,.15],.34,.33,Z.corpo,Z.barriga],[[0,.35,-.3],.23,.25,Z.claro,Z.creme],[[0,.78,-.62],.21,.22,Z.claro,Z.creme]])],this.pescoco),this.cabeca.position.set(0,.8,-.65),yT([gT([[[0,0,.12],.17,.18,Z.claro],[[0,.04,-.25],.27,.27,Z.claro,Z.creme],[[0,0,-.65],.17,.18,Z.creme],[[0,-.1,-1.35],.03,.04,Z.escuro]]),(e=>gT(e.map(([e,t,n,r,i])=>[[0,e,t],r,n,i]),{lados:8,cima:[0,0,1]}))([[.12,-.2,.36,.13,Z.vermelho],[.5,-.14,.42,.12,Z.laranja],[.52,-.14,.42,.12,Z.agua],[.66,-.11,.44,.115,Z.agua],[.68,-.11,.44,.115,Z.laranja],[1.15,.02,.44,.09,Z.laranja],[1.17,.02,.44,.09,Z.vermelho],[1.55,.18,.28,.06,Z.vermelho],[1.85,.34,.06,.03,Z.escuro]]),gT([[[0,.2,.22],.045,.045,Z.creme],[[0,.68,.36],.04,.04,Z.creme],[[0,1.17,.48],.035,.035,Z.creme],[[0,1.85,.42],.02,.02,Z.creme]],{lados:4,brilho:.7,cima:[0,0,1]})],this.cabeca);for(let e of this.asas)this.esticar(e.braco,e.mao,e.lado),e.costura=new pT(mT(t=>[e.lado*(.58-t*t*.32),.16-t*.2,-.85+t*2.3],t=>[e.lado*(-.15-t*.05),0,t*2.35],Z.corpo,[[1,`#4b2320`]]),this.corpo,.45);for(let e of[-1,1]){let{coxa:t,pe:n}=this.novaPerna([e*.34,-.2,.95],1.75);yT([gT([[[0,0,0],.2,.22,Z.claro],[[e*.12,.08,.75],.13,.14,Z.claro],[[e*.04,.04,1.3],.065,.065,Z.escuro],[[0,0,1.75],.06,.06,Z.escuro]],{lados:6})],t),yT([gT([[[0,0,-.06],.07,.06,Z.escuro],[[0,0,.3],.1,.04,Z.escuro]],{lados:6}),...[-1,0,1].map(e=>gT([[[e*.06,0,.25],.035,.03,Z.escuro],[[e*.15,-.03,.55],.008,.008,Z.escuro]],{lados:4}))],n)}let e=this.corpo;for(let t=0;t<4;t++){let n=new V;n.position.set(0,t?-.03:-.1,t?.55:1.45),e.add(n),yT([gT([[[0,0,0],.13-t*.025,.13-t*.025,Z.claro],[[0,-.03,.57],.1-t*.022,.1-t*.022,Z.claro]],{lados:6})],n),this.cauda.push(n),e=n}yT([-2,-1,0,1,2].map(e=>vT([0,-.03,.4],[e*.2,-.12,1],.95-Math.abs(e)*.12,.22,[[.45,Z.vermelho],[.8,Z.laranja],[1,Z.creme]],{fina:.6,brilho:.4,aguda:1.7,vibra:[e+64,.9]})),e)}esticar(e,t,n){let[r,i]=[2.05,-.75],a=5.5-r,o=1.05,s=(e,t,r,i)=>[(t[0]+(r[0]-t[0])*e)*n,t[1]+(r[1]-t[1])*e,t[2]+(r[2]-t[2])*e-Math.sin(e*Math.PI)*i];xT(e=>s(e,[-.15,0,0],[r,0,i],0),e=>s(e,[-.2,0,2.35],[r,0,i+2.1],.22),[0,bT],e);let c=[0,.36,.6,1];xT(e=>s(e,[.002,0,0],[a,0,o],.12),e=>{let t=s(e,[.002,0,2.1],[a,0,1.09],.2),n=e>=c[2]?2:+(e>=c[1]),r=(e-c[n])/(c[n+1]-c[n]);return[t[0],t[1],t[2]-Math.sin(r*Math.PI)*[.2,.17,.12][n]]},[bT,1],t),yT([gT([[[-n*.1,.02,.05],.24,.22,Z.corpo],[[n*.9,.05,-.28],.16,.15,Z.claro],[[n*1.4,.05,-.5],.13,.13,Z.claro],[[n*r,.03,i],.12,.11,Z.claro]],{lados:7}),gT([[[n*.1,.1,-.2],.03,.03,Z.laranja],[[n*.9,.14,-.44],.035,.035,Z.laranja],[[n*r,.1,i-.12],.035,.035,Z.laranja]],{lados:4,brilho:1}),...[-.25,.1,.45].map(e=>gT([[[n*(r-.05),.05,i-.05],.05,.05,Z.claro],[[n*(r+e*.6),.08,i-.42],.035,.035,Z.escuro],[[n*(r+e*.8),-.02,i-.58],.008,.008,Z.escuro]],{lados:5}))],e);let l=(e,t,n)=>{let r=s(e,[0,0,0],[a,0,o],.12);return[r[0],t,r[2]+n]};yT([gT([[l(0,.03,0),.11,.1,Z.claro],[l(.35,.03,0),.075,.07,Z.claro],[l(.7,.02,0),.05,.045,Z.claro],[l(1,0,0),.012,.012,Z.escuro]],{lados:6}),gT([[l(0,.1,-.1),.035,.035,Z.laranja],[l(.35,.08,-.07),.032,.032,Z.laranja],[l(.7,.05,-.05),.028,.028,Z.laranja],[l(1,0,0),.01,.01,Z.laranja]],{lados:4,brilho:1})],t)}gestos(e,t){this.inclina=J(this.inclina,e.intensidadeCurva,.25,t),this.cabeca.rotation.set(-this.recolher*.35+this.abrir*.15,-this.inclina*.55,Math.sin(this.tempo*1.1)*.03)}},sA={harpia:`Harpia-sol`,pterossauro:`Pterossauro`},cA=class{grupo=new V;olhar=0;apoio={nariz:0,sustenta:0,forca:0,afunda:0};abraco=0;mergulho=0;ventoDeita=0;pronta=!1;lista={harpia:new aA,pterossauro:new oA};atual=this.lista.harpia;constructor(){this.grupo.add(this.lista.harpia.grupo,this.lista.pterossauro.grupo),this.usarEstilo(`A`),this.usar(`harpia`)}usar(e){this.atual=this.lista[e];for(let e of Object.values(this.lista))e.grupo.visible=e===this.atual}pintarAsas(e){this.lista.harpia.pintar(e)}usarEstilo(e){for(let t of Object.values(this.lista))t.usarEstilo(e)}atualizar(e,t,n){this.atual.olhar=this.olhar,this.atual.apoio=this.apoio,this.atual.abraco=this.abraco,this.atual.mergulho=this.mergulho,this.atual.ventoDeita=this.ventoDeita,this.atual.pronta=this.pronta,this.atual.atualizar(e,t,n)}alegrar(){this.atual.alegrar()}pontaAsa(e,t){return this.atual.pontaAsa(e,t)}pata(e,t){return this.atual.pata(e,t)}},lA=60,uA=.4,dA=class{malha;lista=Array.from({length:lA},()=>({p:new I,v:new I,t:uA}));proxima=0;resto=0;m=new B;q=new et;e=new I;frente=new I(0,0,1);constructor(e){this.malha=new Cs(new hc(.09,.09,1),new ao({color:`#fff0bf`,fog:!1}),lA),this.malha.frustumCulled=!1,e.add(this.malha)}atualizar(e,t,n){this.resto+=t>.15?n*(30+t*90):0;let r=Math.cos(e.inclinacao),i=()=>Math.random()-.5;for(;this.resto>=1;this.resto--){let t=this.lista[this.proxima++%lA];t.t=0,t.p.set(e.toqueAsa.x,e.toqueAsa.y,e.toqueAsa.z);let n=e.velocidade*(.55+Math.random()*.3);t.v.set(-Math.sin(e.direcao)*r*n+i()*9,Math.sin(e.inclinacao)*n+i()*9+2,-Math.cos(e.direcao)*r*n+i()*9)}let a=!1;this.lista.forEach((e,t)=>{e.t+=n;let r=Math.max(0,1-e.t/uA);r>0&&(a=!0),e.v.y-=14*n,e.p.addScaledVector(e.v,n),this.q.setFromUnitVectors(this.frente,this.e.copy(e.v).normalize()),this.m.compose(e.p,this.q,this.e.set(r,r,r)),this.malha.setMatrixAt(t,this.m)}),this.malha.visible=a,this.malha.instanceMatrix.needsUpdate=!0}},fA=520,pA=e=>e.solo>.05&&!e.voltando?Math.min(1,Math.max(0,(8-e.posicao.y+e.solo)/5))*Math.min(1.3,e.velocidade/e.ajustes.velocidade):0,mA=class{quanto=1;malha;lugar=new di(new Float32Array(fA*3),3).setUsage(ie);rumo=new di(new Float32Array(fA*3),3).setUsage(ie);jeito=new di(new Float32Array(fA*4).fill(-99),4).setUsage(ie);u={tempo:{value:0},altura:{value:700}};proximo=0;ultimo=-99;corpo=0;pontas=[0,0];toques=0;aux=new I;constructor(e){let t=new ea;t.setAttribute(`position`,this.lugar),t.setAttribute(`rumo`,this.rumo),t.setAttribute(`jeito`,this.jeito);let n=new I(yy.x,yy.y,yy.z).normalize().toArray().map(e=>e.toFixed(4)).join(`, `);this.malha=new cc(t,new fd({uniforms:this.u,transparent:!0,depthWrite:!1,vertexShader:`
uniform float tempo, altura;
attribute vec3 rumo;
attribute vec4 jeito;
varying vec3 cor;
varying vec2 f; // transparência, maciez
void main() {
  float t = tempo - jeito.x, k = t / jeito.y;
  if (k < 0.0 || k > 1.0) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); gl_PointSize = 0.0; return; }
  float grao = jeito.w;
  // O ar freia a areia; depois ela paira, levada pelo vento, e desce devagar
  float freia = mix(1.3, 0.8, grao);
  vec3 p = position + rumo * (1.0 - exp(-freia * t)) / freia;
  p += vec3(0.9, 0.0, 0.5) * t * t * (1.0 - grao);
  p.x += sin(t * 2.3 + position.z) * 0.3 * t;
  p.y -= mix(0.35, 3.4, grao) * t * t;
  vec4 v = viewMatrix * vec4(p, 1.0);
  float tamanho = jeito.z * mix(0.35 + 1.5 * sqrt(k), 1.0 - 0.5 * k, grao);
  gl_PointSize = clamp(altura * tamanho / max(-v.z, 0.5), 1.2, altura * 0.22);
  gl_Position = projectionMatrix * v;
  float contra = pow(max(0.0, dot(normalize(p - cameraPosition), vec3(${n}))), 3.0);
  cor = mix(vec3(0.98, 0.87, 0.66), vec3(1.0, 0.92, 0.70), contra);
  // Um grão em cada três é escuro: aparece contra a duna clara, e os outros, contra a sombra
  cor = mix(cor, fract(jeito.x * 91.7 + jeito.z * 57.0) < 0.34 ? vec3(0.60, 0.42, 0.27) : vec3(1.0, 0.95, 0.80), grao);
  float nasce = smoothstep(0.0, mix(0.16, 0.03, grao), k);
  f = vec2(nasce * (1.0 - k) * mix(0.42 * (1.0 - 0.6 * k) * (1.0 + contra * 0.5), 0.9, grao) * smoothstep(1.5, 5.0, -v.z), grao);
}`,fragmentShader:`varying vec3 cor; varying vec2 f;
void main() {
  float r = length(gl_PointCoord - 0.5) * 2.0;
  if (r > 1.0) discard;
  gl_FragColor = vec4(cor, f.x * mix((1.0 - r) * (1.0 - r) * (1.0 + 2.0 * r), 1.0 - smoothstep(0.4, 1.0, r), f.y));
}`})),this.malha.frustumCulled=!1,this.malha.visible=!1,e.add(this.malha)}soltar(e,t,n,r,i,a,o,s=1){let c=e.chao?.(t,n)??0;if(c<.05)return;let l=this.proximo++%fA,[u,d]=[Math.sin(e.direcao),Math.cos(e.direcao)];this.lugar.setXYZ(l,t,c+.1,n),this.rumo.setXYZ(l,-u*r+d*i,a,-d*r-u*i);let f=Math.random();o?this.jeito.setXYZW(l,this.u.tempo.value,.6+f*.6,.07+f*f*.11,1):this.jeito.setXYZW(l,this.u.tempo.value,1.3+f*1.1,(1.5+f*1.9)*s,0),this.ultimo=this.u.tempo.value;for(let e of[this.lugar,this.rumo,this.jeito])e.needsUpdate=!0}estourar(e,t){if(e.solo<=.05)return;let{x:n,z:r}=e.posicao,i=Math.round(46*t*this.quanto);for(let t=0;t<i;t++){let i=t%2?1:-1,a=i*Math.random()*2.5;this.soltar(e,n+Math.cos(e.direcao)*a,r-Math.sin(e.direcao)*a,e.velocidade*(.3+Math.random()*.6),i*(4+Math.random()*9),2+Math.random()*6,t%3>0,1.25)}}atualizar(e,t,n,r){this.u.tempo.value+=r,this.u.altura.value=n;let i=()=>Math.random()-.5,a=pA(e);e.toquesAgua>this.toques&&this.estourar(e,.8),this.toques=e.toquesAgua;let[o,s]=[Math.sin(e.direcao),Math.cos(e.direcao)];for(this.corpo=a>.03?this.corpo+r*170*a*this.quanto:0;this.corpo>=1;this.corpo--){let t=Math.random()<.5?-1:1,[n,r]=[t*(.8+Math.random()*2),1+Math.random()*3],i=Math.random()<.62;this.soltar(e,e.posicao.x+s*n+o*r,e.posicao.z-o*n+s*r,e.velocidade*(.62+Math.random()*.33),t*(2.5+Math.random()*5.5),1+a*(1.2+Math.random()*(i?4.5:2.2)),i,.7+a*.4)}for(let n of[0,1]){let o=t.pontaAsa(n,this.aux),s=a>0?Math.max(0,1-(o.y-(e.chao?.(o.x,o.z)??0))/2.6):0;for(this.pontas[n]=s>0?this.pontas[n]+r*60*Math.min(1,s)*this.quanto:0;this.pontas[n]>=1;this.pontas[n]--)this.soltar(e,o.x+i(),o.z+i(),e.velocidade*(.45+Math.random()*.3),(n?1:-1)*(1+Math.random()*3),1+Math.random()*3,Math.random()<.75,.6)}this.malha.visible=this.u.tempo.value-this.ultimo<2.5}},hA=24,gA=.5,_A=class{malha;lugar=new hs(new Float32Array(96),4).setUsage(ie);rumo=new hs(new Float32Array(72),3).setUsage(ie);lista=Array.from({length:hA},()=>({p:new I,v:new I,r:new I,t:gA,longo:1}));proximo=0;resto=0;ponta=new I;constructor(e){let t=new Eu(1,1,1,8),n=new tp;n.index=t.index,n.setAttribute(`position`,t.attributes.position),n.setAttribute(`lugar`,this.lugar),n.setAttribute(`rumo`,this.rumo),n.instanceCount=hA;let r=new fd({transparent:!0,depthWrite:!1,side:2,vertexShader:`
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
}`,fragmentShader:`varying vec2 u; varying float f; void main(){ gl_FragColor = vec4(1.0, 1.0, 1.0, f * (1.0 - u.y * u.y) * (1.0 - u.x * u.x * 0.6)); }`});this.malha=new wo(n,r),this.malha.frustumCulled=!1,this.malha.visible=!1,e.add(this.malha)}atualizar(e,t,n,r){let i=K((e.velocidade/e.ajustes.velocidade-.7)/.8,0,1),a=e.freio*i;this.resto=a>.15?this.resto+r*26*a*n:0;let o=Math.cos(e.inclinacao),[s,c,l]=[-Math.sin(e.direcao)*o,Math.sin(e.inclinacao),-Math.cos(e.direcao)*o];for(;this.resto>=1;this.resto--){let n=this.proximo++,r=this.lista[n%hA];t.pontaAsa(n%2,this.ponta).sub(e.posicao),r.p.copy(this.ponta).multiplyScalar(.5+Math.random()*.45).add(e.posicao),r.p.x-=s*1.6,r.p.y-=c*1.6,r.p.z-=l*1.6,r.v.copy(this.ponta).normalize().multiplyScalar(1.5);let i=e.velocidade*(.72+Math.random()*.12);r.v.x+=s*i,r.v.y+=c*i,r.v.z+=l*i,r.r.copy(this.ponta).normalize().multiplyScalar(-.25),r.r.x+=s,r.r.y+=c,r.r.z+=l,r.t=0,r.longo=1.2+Math.random()*1.4}let u=!1;this.lista.forEach((e,t)=>{e.t+=r;let n=e.t/gA;n<1&&(u=!0),e.p.addScaledVector(e.v,r);let i=e.longo*(.5+n*.7);this.lugar.setXYZW(t,e.p.x,e.p.y,e.p.z,n<1?Math.sin(Math.sqrt(n)*Math.PI)*.4:0),this.rumo.setXYZ(t,e.r.x*i,e.r.y*i,e.r.z*i)}),this.malha.visible=u,this.lugar.needsUpdate=this.rumo.needsUpdate=!0}},vA=520,yA=.65,bA=6.5,xA=e=>Math.min(1,Math.max(0,(.16-e)/.12)),SA=e=>Math.min(1,Math.max(0,(.24-e)/.2)),CA=e=>e.solo<-50&&e.posicao.y<-1,wA=e=>e.solo===0?Math.min(1,Math.max(0,(5.5-e.posicao.y)/3.7))*Math.min(1.2,e.velocidade/e.ajustes.velocidade):0,TA=new I(0,1,0),EA=class{malha;lista=Array.from({length:vA},()=>({p:new I,v:new I,t:yA*2,tamanho:1}));quanto=1;proxima=0;resto=[0,0];jato=[0,0];leque=[0,0];borrifo=0;chuva=0;ponta=new I;m=new B;rumo=new I;escala=new I;vira=new et;constructor(e){let t=new ao({fog:!1});t.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec2 vBorda;`).replace(`#include <project_vertex>`,`#include <project_vertex>
  vec3 naGota = normalize(mat3(instanceMatrix) * position);
  vBorda = vec2((viewMatrix * vec4(naGota, 0.0)).z, naGota.y);`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec2 vBorda;`).replace(`#include <opaque_fragment>`,`  outgoingLight = mix(vec3(0.36, 0.66, 0.70), vec3(0.88, 0.97, 1.0), smoothstep(0.15, 0.85, (1.0 - vBorda.x) * 0.8 + vBorda.y * 0.55 + 0.12));
#include <opaque_fragment>`)},this.malha=new Cs(new rd(.115,7,5),t,vA),this.malha.frustumCulled=!1,e.add(this.malha)}atualizar(e,t,n,r=0){let i=()=>Math.random()-.5;for(this.chuva=r>0?this.chuva+n*320*r:0;this.chuva>=1;this.chuva--){let t=this.lista[this.proxima++%vA],[n,r]=[i()*9,e.velocidade*(.75+Math.random()*.3)];t.t=0,t.tamanho=.7+Math.random()*.9,t.p.set(e.posicao.x+Math.cos(e.direcao)*n,e.posicao.y+.8,e.posicao.z-Math.sin(e.direcao)*n),t.v.set(-Math.sin(e.direcao)*r+i()*8,3+Math.random()*5,-Math.cos(e.direcao)*r+i()*8)}for(let r=0;r<2;r++){t.pontaAsa(r,this.ponta);let a=e.rasanteNaAgua>.05&&e.solo<=0?Math.min(1,Math.max(0,1-this.ponta.y/bA)):0;for(this.resto[r]=a>0?this.resto[r]+n*(16+a*72):0;this.resto[r]>=1;this.resto[r]--){let t=this.lista[this.proxima++%vA];t.t=0,t.tamanho=.3+Math.random()**2*.7,t.p.set(this.ponta.x+i()*1.2,.1,this.ponta.z+i()*1.2);let n=e.velocidade*(.5+Math.random()*.25);t.v.set(-Math.sin(e.direcao)*n+i()*3,2.5+a*2.5+Math.random()*2,-Math.cos(e.direcao)*n+i()*3)}}let[a,o]=[Math.sin(e.direcao),Math.cos(e.direcao)],s=(e,t,n,r,i,s)=>{let c=this.lista[this.proxima++%vA];c.t=0,c.tamanho=s,c.p.set(e,.1,t),c.v.set(-a*n+o*r,i,-o*n-a*r)};for(let r=0;r<2;r++){let a=CA(e)?0:xA(t.pata(r,this.ponta).y);for(this.jato[r]=a>0?this.jato[r]+n*275*a*this.quanto:0;this.jato[r]>=1;this.jato[r]--)s(this.ponta.x+i()*.3,this.ponta.z+i()*.3,e.velocidade*(.55+Math.random()*.35),i()*4+(r?1.2:-1.2),2.5+Math.random()*4,.3+Math.random()**2*.75)}for(let r=0;r<2;r++){let a=CA(e)?0:SA(t.pontaAsa(r,this.ponta).y),o=r?1:-1;for(this.leque[r]=a>0?this.leque[r]+n*225*a*this.quanto:0;this.leque[r]>=1;this.leque[r]--){let t=Math.random();s(this.ponta.x+i()*.5,this.ponta.z+i()*.5,e.velocidade*(.5+Math.random()*.35),o*(1.5+t*4)+i(),1.4+t*3.4,.25+Math.random()**3*.95)}}let c=wA(e);for(this.borrifo=c>0?this.borrifo+n*130*c*c*this.quanto:0;this.borrifo>=1;this.borrifo--){let t=Math.random()<.5?-1:1,n=t*(1+Math.random()*1.6);s(e.posicao.x+o*n,e.posicao.z-a*n,e.velocidade*(.5+Math.random()*.3),t*(3+Math.random()*5),1.2+c*1.5+Math.random()*1.8,.28+Math.random()**2*.75)}let l=0;for(let t of this.lista){t.t+=n,t.v.y-=14*n,t.p.addScaledVector(t.v,n);let r=t.p.y<0?0:Math.max(0,1-t.t/(yA*(.75+t.tamanho*.45)));if(r<=0)continue;let i=t.tamanho*Math.sqrt(r);this.rumo.set(t.v.x+a*e.velocidade*.62,t.v.y,t.v.z+o*e.velocidade*.62);let s=1+Math.min(.9,this.rumo.length()*.075);this.vira.setFromUnitVectors(TA,this.rumo.normalize()),this.escala.set(i/Math.sqrt(s),i*s,i/Math.sqrt(s)),this.malha.setMatrixAt(l++,this.m.compose(t.p,this.vira,this.escala))}this.malha.count=l,this.malha.visible=l>0,this.malha.instanceMatrix.needsUpdate=!0}},ej=56,tj=.03,nj=ej*tj,rj=6,ij=[.34,.24,.09],aj=class{antigo=!1;lista=Array.from({length:ej},()=>({p:Array.from({length:rj},()=>new I),forca:Array(rj).fill(0),lado:new I,idade:99,andou:0}));malha;desde=0;andou=0;constructor(e){let t=[];for(let e=0;e<rj;e++)for(let n=0;n+1<ej;n++){let r=(e*ej+n)*2;t.push(r,r+1,r+2,r+1,r+3,r+2)}let n=new ea,r=(e,t)=>n.setAttribute(e,new di(new Float32Array(672*t),t).setUsage(ie));r(`position`,3),r(`jeito`,4),r(`largura`,1),n.setIndex(t),this.malha=new wo(n,new fd({uniforms:{antigo:{value:0}},transparent:!0,depthWrite:!1,side:2,vertexShader:`attribute vec4 jeito; attribute float largura; varying vec4 j; varying float w;
void main() { j = jeito; w = largura; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`uniform float antigo; varying vec4 j; varying float w;
float acaso(vec2 p) { p = fract(p * vec2(0.1031, 0.1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
float flocos(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(acaso(i), acaso(i + vec2(1.0, 0.0)), f.x), mix(acaso(i + vec2(0.0, 1.0)), acaso(i + vec2(1.0, 1.0)), f.x), f.y);
}
void main() {
  vec2 p = vec2(mod(j.z, 400.0), j.y * w + 40.0);
  float n = flocos(p * vec2(0.8, 3.4)) * 0.55 + flocos(p * vec2(2.6, 7.5) + 9.0) * 0.45;
  // A beira ondula com os flocos, e o risco vai abrindo buracos até sumir
  float miolo = 1.0 - j.y * j.y;
  float cheia = miolo * (0.06 + 1.25 * n) + miolo * miolo * j.x * 0.12;
  float falta = mix(0.20, 1.0, sqrt(j.w));
  float a = smoothstep(falta, falta + 0.5, cheia) * (0.35 + 0.65 * j.x) * smoothstep(0.0, 0.12, j.x) * mix(1.0, 0.75, j.w);
  a = mix(a, floor(a * 3.0 + 0.5) / 3.0, antigo);
  if (a < 0.01) discard;
  gl_FragColor = vec4(mix(vec3(0.93, 0.98, 0.96), vec3(0.62, 0.84, 0.83), smoothstep(0.05, 0.75, j.w)), min(a, 0.92));
}`})),this.malha.frustumCulled=!1,e.add(this.malha)}atualizar(e,t,n){this.malha.material.uniforms.antigo.value=+!!this.antigo,this.andou+=e.velocidade*n,this.desde+=n;for(let e of this.lista)e.idade+=n;this.desde>=tj&&(this.desde%=tj,this.lista.unshift(this.lista.pop()));let r=this.lista[0];r.idade=0,r.andou=this.andou,r.lado.set(Math.cos(e.direcao),0,-Math.sin(e.direcao));let i=wA(e);for(let n of[0,1])r.p[n].set(e.posicao.x,0,e.posicao.z),r.forca[n]=i*.5,t.pata(n,r.p[n+2]),r.forca[n+2]=CA(e)?0:xA(r.p[n+2].y),t.pontaAsa(n,r.p[n+4]),r.forca[n+4]=CA(e)?0:SA(r.p[n+4].y);let{position:a,jeito:o,largura:s}=this.malha.geometry.attributes,c=!1;for(let e=0;e<rj;e++)for(let t=0;t<ej;t++){let n=this.lista[t],r=Math.min(1,n.idade/nj),i=1-r,l=0;for(let n=-2;n<=2;n++)l+=this.lista[Math.min(55,Math.max(0,t+n))].forca[e]*ij[Math.abs(n)];(l=Math.min(1,l)*Math.min(1,Math.max(0,i-.05)*2.3))>.01&&(c=!0);let u=1-Math.exp(-n.idade*4),d=Math.sin(n.andou*.37+e*2.1)*.55+Math.sin(n.andou*.83+e)*.45,f=Math.min(1,l*2.5),p=e%2?1:-1,[m,h]=[d*.16*u,.03+(.36*u+n.idade*.7)*f];e<2?(m=p*(.35+n.idade*8.5*(.5+i*.5))+d*.5*u,h=.015+(.62*u+n.idade*.9)*(1+d*.35)*f):e>3&&(m=p*n.idade*.9+d*.2*u,h=.02+(.34*u+n.idade*.9)*(1+d*.25)*f);let g=l*(e<2?.25+.75*u:1);for(let i of[-1,1]){let c=(e*ej+t)*2+ +(i>0);a.setXYZ(c,n.p[e].x+n.lado.x*(m+i*h),.07+e*.004,n.p[e].z+n.lado.z*(m+i*h)),o.setXYZW(c,g,i,n.andou+e*37,r),s.setX(c,h)}}this.malha.visible=c,a.needsUpdate=o.needsUpdate=s.needsUpdate=!0}},oj=64,sj=.8,cj=.07,lj=4.5,uj=class{fitas=[];forca=0;ouro=0;cor=new H(1,1,1);desde=0;t=new I;o=new I;constructor(e){let t=[];for(let e=0;e<63;e++){let n=e*2;t.push(n,n+1,n+2,n+1,n+3,n+2)}for(let n=0;n<2;n++){let n=new ea;n.setAttribute(`position`,new di(new Float32Array(384),3)),n.setAttribute(`forca`,new di(new Float32Array(128),1)),n.setAttribute(`lado`,new di(Float32Array.from({length:128},(e,t)=>t%2?-1:1),1)),n.setIndex(t);let r=new wo(n,new fd({uniforms:{cor:{value:this.cor}},transparent:!0,depthWrite:!1,side:2,vertexShader:`attribute float forca, lado; varying float f, l; void main(){ f = forca; l = lado; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`uniform vec3 cor; varying float f, l; void main(){ gl_FragColor = vec4(cor, f * (1.0 - smoothstep(0.45, 1.0, abs(l)))); }`}));r.frustumCulled=!1,e.add(r),this.fitas.push({malha:r,pos:Array.from({length:oj},()=>new I),forca:Array(oj).fill(0),idade:Array(oj).fill(99)})}}atualizar(e,t,n,r,i){this.ouro=J(this.ouro,r,.15,i),this.cor.setRGB(1,1-this.ouro*.2,1-this.ouro*.68);let a=q(.75,1,Math.abs(e.intensidadeCurva))*q(.7,1,e.velocidade/e.ajustes.velocidade),o=q(-.35,-.7,e.inclinacao),s=e.freio*.6*q(.7,1.4,e.velocidade/e.ajustes.velocidade);this.forca=J(this.forca,Math.max(a,o,+(e.giro>0),s,r),.12,i),this.desde+=i;let c=sj/50,l=this.desde>=c;l&&(this.desde%=c),this.fitas.forEach((e,r)=>{for(let t=0;t<oj;t++)e.idade[t]+=i;l&&(e.pos.unshift(e.pos.pop()),e.forca.unshift(e.forca.pop()),e.idade.unshift(e.idade.pop())),t.pontaAsa(r,e.pos[0]),e.forca[0]=this.forca,e.idade[0]=0;let a=e.malha.geometry.attributes.position,o=e.malha.geometry.attributes.forca,s=!1,c=0;for(let t=0;t<oj;t++){let r=e.pos[t],i=r.distanceTo(n);t&&(c+=r.distanceTo(e.pos[t-1]));let l=q(0,lj,c),u=(.28+.72*l)*(1-.65*Math.min(1,e.idade[t]/sj))*1.5;this.t.copy(e.pos[Math.max(0,t-1)]).sub(e.pos[Math.min(63,t+1)]),this.o.copy(n).sub(r).cross(this.t).normalize().multiplyScalar(u*Math.min(cj*(1+this.ouro*.9),i*(.0035+this.ouro*.003))),a.setXYZ(t*2,r.x+this.o.x,r.y+this.o.y,r.z+this.o.z),a.setXYZ(t*2+1,r.x-this.o.x,r.y-this.o.y,r.z-this.o.z);let d=e.forca[t]*Math.max(0,1-e.idade[t]/sj)*.75*(.7+.3*l)*q(1.5,7,i);d>.01&&(s=!0),o.setX(t*2,d),o.setX(t*2+1,d)}e.malha.visible=s,a.needsUpdate=o.needsUpdate=!0})}},dj=.55,fj=class{forca=[0,0];de=0;ate=0;soltando=-1;cheio=!1;crista=0;antes={solturas:0,cheia:!1};tempo=0;atualizar(e,t,{carga:n,solturas:r,ultima:i},a,o){if(o<=0)return;this.tempo+=o;let{antes:s}=this,c=t.rendendo>.05,l=n>=1;if(l&&!s.cheia&&(this.crista=1),r>s.solturas&&(this.soltando=0,this.ate=.16+.9*i,this.cheio=i>=1,this.crista=+!!this.cheio),Object.assign(s,{solturas:r,cheia:l}),this.crista=J(this.crista,0,this.soltando>=0?.7:.3,o),this.soltando>=0)this.soltando+=o,this.ate-=o/dj*1.25,this.forca=this.ate>0?this.cheio?[1,1]:[.35,.35]:[0,0],this.ate<=0&&(this.soltando=-1,this.ate=0);else{let t=n>0;t&&(this.ate=J(this.ate,.16+.9*n,.2,o));for(let n of[0,1]){let r=Math.max(q(.8,.9,e.pertoAsas[n]),+(e.ladoToque>0==(n===1))),i=l?.55+(a?0:.12*Math.sin(this.tempo*3.2)):.36,s=t?c?.45+.55*r:i:0;this.forca[n]=J(this.forca[n],s,t?.12:.05,o)}!t&&this.forca[0]<.01&&this.forca[1]<.01&&(this.ate=0)}mO.forca.value.set(...this.forca),mO.faixa.value.set(this.de,this.ate,a?0:this.tempo%1e3,a?0:this.crista)}},pj={asas:`<path d="M10.8 18.5C10.6 13.5 8.6 9.5 5.6 7.7C4.4 7 3 6.7 1.4 6.8M7.2 18.5C7 15.8 6 13.9 4.4 12.9C3.6 12.4 2.8 12.2 1.8 12.3"/><path d="M10.8 18.5C10.6 13.5 8.6 9.5 5.6 7.7C4.4 7 3 6.7 1.4 6.8M7.2 18.5C7 15.8 6 13.9 4.4 12.9C3.6 12.4 2.8 12.2 1.8 12.3" transform="matrix(-1 0 0 1 24 0)"/>`,voar:`<path d="M9.2 20.6L11.2 18.4Q12 17.6 12.8 18.4L14.8 20.6M6.4 14.8L10.9 10Q12 8.9 13.1 10L17.6 14.8M3.4 8.8L10.6 2.6Q12 1.5 13.4 2.6L20.6 8.8"/>`,freio:`<path d="M12 6.4A5.6 5.6 0 1 0 12 17.6A5.6 5.6 0 1 0 12 6.4M4.6 5.2Q.4 12 4.6 18.8M19.4 5.2Q23.6 12 19.4 18.8"/>`,giro:`<path d="M19.72 14.52A8.2 8.2 0 1 1 17.70 6.70M13.36 7.74Q20.28 10.12 20.15 2.8"/>`,fera:`<path d="M7.2 21.5C5.8 17 6.6 11 12 8.6C17 6.6 21.6 10 21.6 14.8C21.6 16.8 20.9 18.4 19.7 19.4C19.7 17.2 18.6 16.2 16.2 16.2C14.2 17 13.6 19.2 14.2 21.5M10.4 9.2C9.8 6.4 8.6 4 6.4 2M7.8 11.6C6.2 9.4 4.2 7.8 1.8 7M13.4 8C13.6 5.6 13.4 3.6 12.4 1.6"/><circle cx="15" cy="12.2" r="1.1" fill="currentColor"/>`,pausa:`<path d="M8 4C7 9 7 15 8 20M16 4C15 9 15 15 16 20"/>`,opcoes:`<path d="M3 6H21M3 12H21M3 18H21"/><circle cx="8" cy="6" r="2" fill="currentColor"/><circle cx="16" cy="12" r="2" fill="currentColor"/><circle cx="6" cy="18" r="2" fill="currentColor"/>`,recomecar:`<path d="M4 4V20M21 18C21 11 16.5 9 9.2 9M11 4.8Q5 9 11 13.2"/>`,modo:`<path d="M5 20C5 12 19 12 19 4M5 4V8M19 16V20"/>`,obstaculos:`<path d="M4 3V21M4 8H9M20 3V21M20 15H15M12 21C12 17 8 16 9 12.5C10 9.5 14.5 10 14 3"/>`,volta:`<path d="M20 12H5M11 5L4 12L11 19"/>`},mj=[[-82,-20],[-70,-6],[-52,1],[-34,3],[-17,9],[0,12],[17,9],[34,3],[52,1],[70,-6],[82,-20]],hj=`<path d="M7 9.5L12 14.5L17 9.5"/>`,gj=`<circle class="laco" cx="12" cy="12" r="9" pathLength="100" transform="rotate(-60 12 12)"/><circle class="no" cx="12" cy="12" r="3.5"/>`;function _j(e,t){let n=document.createElementNS(`http://www.w3.org/2000/svg`,`svg`);return n.setAttribute(`viewBox`,`0 0 24 24`),n.setAttribute(`class`,t),n.setAttribute(`aria-hidden`,`true`),n.innerHTML=e,n}var vj=e=>_j(pj[e],`sinal`),yj=()=>_j(hj,`sinal seta`),bj=()=>_j(gj,`sinal laco-caixa`),xj=()=>matchMedia(`(pointer: coarse)`).matches,Sj={girada:!1,largura:innerWidth,altura:innerHeight};function Cj(e){Sj.girada=e&&xj()&&innerHeight>innerWidth,Sj.largura=Sj.girada?innerHeight:innerWidth,Sj.altura=Sj.girada?innerWidth:innerHeight;let t=document.documentElement;t.style.setProperty(`--largura`,`${Sj.largura}px`),t.style.setProperty(`--altura`,`${Sj.altura}px`),t.classList.toggle(`girada`,Sj.girada),t.classList.toggle(`estreita`,Sj.largura<=480),t.classList.toggle(`baixa`,Sj.altura<=480)}function wj(e){return Sj.girada?{x:e.clientY,y:innerWidth-e.clientX}:{x:e.clientX,y:e.clientY}}async function Tj(e){if(!xj())return;let t=screen.orientation;try{if(!e){t?.unlock?.();return}document.fullscreenElement||await document.documentElement.requestFullscreen?.({navigationUI:`hide`}),await t?.lock?.(`landscape`)}catch{}}var Ej=60,eM=54;function tM(){let e=document.createElementNS(`http://www.w3.org/2000/svg`,`svg`);return e.setAttribute(`viewBox`,`0 0 100 100`),e.setAttribute(`class`,`anel`),e.setAttribute(`aria-hidden`,`true`),e.innerHTML=`<circle cx="50" cy="50" r="47" pathLength="1" transform="rotate(-90 50 50)"/>`,e}var nM=class{aoAgir=()=>{};aoLigarToque=()=>{};toque=!1;pausado=!0;teclas=new Set;olharX=0;olharY=0;direcional={id:-1,x0:0,y0:0,x:0,y:0};olhar={id:-1,x:0,y:0};botoes={asas:!1,freio:!1};mouse={asas:!1,freio:!1};roda=-1e9;giroRoda=-1e9;antes=[];base=document.createElement(`div`);bola=document.createElement(`div`);areaBotoes=document.createElement(`div`);avisos=document.createElement(`div`);aneis=[];estado=``;tela;pref;constructor(e,t,n){this.tela=e,this.pref=n,addEventListener(`keydown`,e=>this.tecla(e)),addEventListener(`keyup`,e=>this.teclas.delete(e.code)),addEventListener(`blur`,()=>this.soltar()),document.addEventListener(`visibilitychange`,()=>this.soltar()),e.addEventListener(`contextmenu`,e=>e.preventDefault()),e.addEventListener(`pointerdown`,e=>this.apertar(e)),e.addEventListener(`mousedown`,e=>this.clicar(e.button,!this.pausado)),addEventListener(`mouseup`,e=>this.clicar(e.button,!1)),addEventListener(`wheel`,e=>this.rodar(e),{passive:!1}),addEventListener(`pointermove`,e=>this.mover(e)),addEventListener(`pointerup`,e=>this.largar(e)),addEventListener(`pointercancel`,e=>this.largar(e)),this.base.className=`direcional`,this.bola.className=`bola`,this.base.append(this.bola),this.areaBotoes.className=`botoes-toque`,t.append(this.base,this.areaBotoes),this.botaoToque(`Giro`,`giro`),this.botaoToque(`Freio`,`freio`),this.botaoToque(`Asas`,`asas`),this.avisos.className=`sinais-voo`;for(let[e,t]of[[`Asas`,`asas`],[`Giro`,`giro`]]){let n=document.createElement(`div`),r=document.createElement(`i`);n.dataset.sinal=t,r.append(vj(t)),t===`asas`&&r.append(this.novoAnel()),n.append(r,e),this.avisos.append(n)}t.append(this.avisos),this.areaBotoes.querySelector(`[data-acao=asas]`).append(this.novoAnel()),matchMedia(`(pointer: coarse)`).matches&&this.ligarToque(),this.mostrarBotoes(n.ajudas)}novoAnel(){let e=tM();return this.aneis.push(e),e}mostrarEstado(e,t,n){let r=e>=1?1:Math.min(.995,Math.round(e*200)/200),i=`${r} ${t} ${n}`;if(i===this.estado)return;this.estado=i;for(let e of this.aneis)e.classList.toggle(`gasto`,r<1),e.classList.toggle(`cansado`,t),e.style.strokeDasharray=`${r} 2`;let[a,o]=this.avisos.children;a.classList.toggle(`visivel`,r<1),o.classList.toggle(`visivel`,n),this.areaBotoes.querySelector(`[data-acao=giro]`).classList.toggle(`pronto`,n)}mostrarBotoes(e){let t=e.asas&&e.freio&&e.camera&&e.giro,n={asas:e.asas,freio:e.freio,giro:t};for(let e of this.areaBotoes.querySelectorAll(`[data-acao]`))e.hidden=n[e.dataset.acao];let[r,i]=this.avisos.children;r.hidden=this.toque&&!n.asas,i.hidden=this.toque&&!n.giro,this.botoes.asas=this.botoes.freio=!1}rodar(e){if(e.ctrlKey||this.pausado||e.target.closest?.(`.painel`))return;e.preventDefault();let t=e.timeStamp-this.roda>180||e.timeStamp-this.giroRoda>950;this.roda=e.timeStamp,!t||e.deltaY===0&&e.deltaX===0||(this.giroRoda=e.timeStamp,this.aoAgir(`giro`))}clicar(e,t){e===0&&(this.mouse.asas=t),e===2&&(this.mouse.freio=t)}capturarMouse(){if(!(this.toque||this.pausado||this.pref.ajudas.camera||document.pointerLockElement))try{this.tela.requestPointerLock()?.catch?.(()=>{})}catch{}}ligarToque(){this.toque||(this.toque=!0,document.body.classList.add(`toque`),this.areaBotoes.prepend(this.avisos),this.mostrarBotoes(this.pref.ajudas),this.aoLigarToque())}botaoToque(e,t){let n=document.createElement(`button`);n.append(vj(t),e),n.dataset.acao=t;let r=e=>{n.classList.toggle(`apertado`,e),t!==`giro`&&(this.botoes[t]=e)};n.addEventListener(`pointerdown`,e=>{e.preventDefault(),n.setPointerCapture(e.pointerId),t===`giro`&&this.aoAgir(`giro`),r(!0)});for(let e of[`pointerup`,`pointercancel`,`lostpointercapture`])n.addEventListener(e,()=>r(!1));this.areaBotoes.append(n)}tecla(e){let t=e.target;if(e.ctrlKey||e.metaKey||e.altKey||t.tagName===`TEXTAREA`||t.closest?.(`input, button`)&&(e.code.startsWith(`Arrow`)||e.code===`Space`)||this.pausado)return;let n=Object.keys(this.pref.teclas).find(t=>this.pref.teclas[t].includes(e.code));n&&e.preventDefault(),e.repeat||(this.teclas.add(e.code),n===`giro`||n===`recentrar`?this.aoAgir(n):e.code===`Escape`?this.aoAgir(`menu`):!n&&e.code===`KeyP`?this.aoAgir(`pausa`):!n&&e.code===`KeyO`?this.aoAgir(`painel`):!n&&e.code===`KeyM`&&this.aoAgir(`modo`))}soltar(){this.teclas.clear(),this.antes=[],this.botoes.asas=this.botoes.freio=!1,this.mouse.asas=this.mouse.freio=!1,this.direcional.id=this.olhar.id=-1,this.olharX=this.olharY=0,this.direcional.x=this.direcional.y=0,this.descansar()}descansar(){this.bola.style.transform=this.base.style.left=this.base.style.top=``,this.base.classList.remove(`ativo`)}apertar(e){let{x:t,y:n}=wj(e);if(e.pointerType===`mouse`){this.capturarMouse(),this.olhar={id:e.pointerId,x:t,y:n};return}e.preventDefault(),this.ligarToque();let r=this.pref.ajudas.camera||t>Sj.largura/2===this.pref.direita;r&&this.direcional.id<0?(this.direcional={id:e.pointerId,x0:t,y0:n,x:0,y:0},this.base.style.left=`${t}px`,this.base.style.top=`${n}px`,this.bola.style.transform=``,this.base.classList.add(`ativo`)):!r&&this.olhar.id<0&&(this.olhar={id:e.pointerId,x:t,y:n})}mover(e){let t=wj(e),n=this.direcional;if(e.pointerId===n.id){let e=(t.x-n.x0)/Ej,r=(t.y-n.y0)/Ej,i=Math.hypot(e,r);i>1&&(e/=i,r/=i),n.x=e,n.y=-r,this.bola.style.transform=`translate(${e*eM}px, ${r*eM}px)`;return}let r=document.pointerLockElement===this.tela;e.pointerType===`mouse`&&r?(this.olharX+=e.movementX*.0025,this.olharY+=e.movementY*.0025):e.pointerId===this.olhar.id&&(this.olharX+=(t.x-this.olhar.x)*.005,this.olharY+=(t.y-this.olhar.y)*.005,this.olhar.x=t.x,this.olhar.y=t.y)}largar(e){e.pointerId===this.direcional.id&&(this.direcional.id=-1,this.direcional.x=this.direcional.y=0,this.descansar()),e.pointerId===this.olhar.id&&(this.olhar.id=-1)}ler(e){let t=e=>+!!this.pref.teclas[e].some(e=>this.teclas.has(e)),n=t(`direita`)-t(`esquerda`)+this.direcional.x,r=t(`cima`)-t(`baixo`)+this.direcional.y,i=t(`asas`)>0||this.botoes.asas||this.mouse.asas,a=Math.max(t(`freio`),this.botoes.freio||this.mouse.freio?1:0),o=[...navigator.getGamepads?.()??[]].find(e=>e?.connected);if(o){let t=e=>{let t=o.axes[e]??0,n=Math.abs(t);return n<.14?0:Math.sign(t)*(n-.14)/.86},s=e=>o.buttons[e]?.pressed??!1;n+=t(0)+ +!!s(15)-+!!s(14),r+=-t(1)+ +!!s(12)-+!!s(13);let c=this.pref.controle;i||=c.asas.some(s),a=Math.max(a,...c.freio.map(e=>o.buttons[e]?.value??0)),this.olharX+=t(2)*2.6*e,this.olharY+=t(3)*2*e;let l=o.buttons.map(e=>e.pressed),u=e=>l[e]&&this.antes.length>0&&!this.antes[e];c.giro.some(u)&&this.aoAgir(`giro`),c.recentrar.some(u)&&this.aoAgir(`recentrar`),u(9)&&this.aoAgir(`menu`),u(8)&&this.aoAgir(`painel`),this.antes=l}this.pref.cimaSobe||(r=-r);let s={comandos:{virar:K(n,-1,1),subir:K(r,-1,1),bater:i,frear:K(a,0,1)},olharX:this.olharX,olharY:this.olharY};return this.olharX=this.olharY=0,s}},rM={cima:`Para cima`,baixo:`Para baixo`,esquerda:`Esquerda`,direita:`Direita`,asas:`Bater asas`,freio:`Freio`,giro:`Giro`,recentrar:`Recentrar câmera`},iM={cima:[`KeyW`,`ArrowUp`],baixo:[`KeyS`,`ArrowDown`],esquerda:[`KeyA`,`ArrowLeft`],direita:[`KeyD`,`ArrowRight`],asas:[`Space`],freio:[`KeyQ`],giro:[`KeyE`],recentrar:[`KeyR`]},aM={asas:[0,7],freio:[2,6],giro:[1,5],recentrar:[11]},oM=new Set([8,9,12,13,14,15]),sM=new Set([`Escape`,`F5`,`F11`,`F12`,`Tab`,`ControlLeft`,`ControlRight`,`AltLeft`,`AltRight`,`MetaLeft`,`MetaRight`]),cM={Space:`Espaço`,ArrowUp:`↑`,ArrowDown:`↓`,ArrowLeft:`←`,ArrowRight:`→`,Enter:`Enter`,ShiftLeft:`Shift esquerdo`,ShiftRight:`Shift direito`,Comma:`,`,Period:`.`,Semicolon:`Ç`,Backspace:`Apagar`},lM=[`A`,`B`,`X`,`Y`,`LB`,`RB`,`LT`,`RT`,`Select`,`Start`,`Analógico esq.`,`Analógico dir.`],uM=e=>cM[e]??e.replace(/^(Key|Digit)/,``).replace(/^Numpad/,`Num `),dM=e=>lM[e]??`Botão ${e}`;function fM(e,t,n){let r=e[t][0];if(r!==n){for(let i of Object.keys(e))i!==t&&e[i].includes(n)&&(e[i]=e[i].filter(e=>e!==n),e[i].length||(e[i]=[r]));e[t]=[n,...e[t].slice(1).filter(e=>e!==n)]}}var pM=[`direcional`,`asas`,`raspar`,`soltar`,`circulo`,`curva`,`camera`],mM={asas:6,camera:25},hM=12,gM=.75,_M=2.5,vM=14,yM=2,bM=1.5,xM={direcional:.8,asas:.4,raspar:.25,soltar:0,circulo:0,curva:0,camera:.4},SM=class{atual=null;vistas=new Set;todas=!1;aoMudar=()=>{};voando=0;naTela=0;pausa=0;tentou=0;largada=null;feito=new Map;adiadas=new Set;recomecar(){this.atual=this.largada=null,this.voando=this.pausa=this.tentou=0,this.feito.clear(),this.adiadas.clear()}rever(){this.vistas.clear(),this.todas=!0,this.recomecar(),this.aoMudar()}espera(e){return!this.vistas.has(e)&&!this.adiadas.has(e)&&this.atual!==e}passo(e,t,n){this.voando+=n,this.largada??=e.altura;let r={direcional:e.dirigindo,asas:e.batendo,raspar:e.raspando,soltar:e.soltou,circulo:e.circulo>1,curva:e.fechou,camera:e.olhando};for(let e of pM)r[e]&&this.feito.set(e,(this.feito.get(e)??0)+n);let i=e=>(this.feito.get(e)??-1)>=xM[e];if(this.atual){if(e.ocupado||(this.naTela+=n),i(this.atual)&&this.naTela>=_M)this.aprender(this.atual);else if(this.atual===`soltar`&&!e.pronta&&this.naTela>=_M&&this.tentou<yM)this.tentou++;else if(this.naTela>=vM||this.atual===`soltar`&&!e.pronta&&this.naTela>=_M||!t(this.atual))this.adiadas.add(this.atual);else return;this.atual=null,this.pausa=bM;return}if((this.pausa-=n)>0||e.ocupado)return;let a={direcional:!0,asas:this.voando>mM.asas||e.altura<this.largada-hM,raspar:e.pedraPerto,soltar:e.pronta,circulo:e.circulo===1,curva:e.curva>gM,camera:this.voando>mM.camera};for(let e of pM)if(this.espera(e)&&t(e)){if(!this.todas&&e!==`direcional`&&i(e))this.aprender(e);else if(a[e]){this.atual=e,this.naTela=0,this.todas&&this.feito.delete(e);return}}}aprender(e){this.vistas.add(e),pM.every(e=>this.vistas.has(e))&&(this.todas=!1),this.aoMudar()}};function CM(e,t,n){let r=e=>n===`controle`?dM(t.controle[e][0]):uM(t.teclas[e][0]),i=(e,t)=>n===`toque`?t:`${t} (${r(e)})`,{teclas:a,ajudas:o}=t;if(e===`direcional`)return{sinais:[],texto:`${n===`toque`?`Arraste o dedo para dirigir`:n===`controle`?`Direcional ou analógico esquerdo dirige`:`${[a.cima,a.esquerda,a.baixo,a.direita].map(e=>uM(e[0])).join(` `)} ou setas dirigem`}. ${t.cimaSobe?`Para cima, sobe`:`Para baixo, sobe`}`};if(e===`asas`)return{sinais:[`asas`],texto:`${i(`asas`,`Asas`)} para ganhar altura e velocidade`};if(e===`raspar`)return{sinais:[],texto:`Passe a asa rente à pedra: dá pontos e carga`};if(e===`soltar`)return{sinais:[],texto:`Barra cheia: direcional para ${t.cimaSobe?`baixo`:`cima`}, e a fera dispara`};if(e===`circulo`)return{sinais:[],texto:`Atravesse o círculo 1. A sequência vai até o 10`};if(e===`camera`)return{sinais:[],texto:n===`toque`?`Arraste do lado ${t.direita?`esquerdo`:`direito`} para olhar em volta`:n===`controle`?`O analógico direito olha em volta`:`O mouse olha em volta`};let s=[`freio`,`giro`].filter(e=>!o[e]),c=s.map(e=>i(e,e===`freio`?`Freio`:`Giro`));return{sinais:s,texto:c.length>1?`${c.join(` e `)} fecham a curva`:`${c[0]??`Giro`} fecha a curva`}}var wM=.35,TM=(e,t,n=``)=>{let r=document.createElement(e);return r.className=t,r.textContent=n,r},EM=class{aoPedirPausa=()=>{};aoRecentrar=()=>{};numeros=TM(`div`,`numeros`);dica=TM(`div`,`dica`);pontos=TM(`div`,`pontos`);total=TM(`div`,`total`,`0`);sequencia=TM(`div`,`sequencia`);emJogo=TM(`div`,`em-jogo`);emJogoBarra=TM(`i`,``);guardadoResta=0;aviso=TM(`div`,`aviso`);recentrar=TM(`button`,`recentrar`,`Recentrar câmera`);raspa=TM(`div`,`raspa`);raspaVezes=TM(`b`,``);raspaPontos=TM(`span`,``);raspaResta=0;naSequencia=0;batidas=0;relogio=0;dicaAtual=null;arco=TM(`div`,`arco`);festaResta=0;chega={em:0,quantos:0};voa=TM(`div`,`voa`);aoGuardar=()=>{};reduzir=!1;avisoResta=0;multiplicador=1;toques=0;guardado=0;mostrado=0;constructor(e){let t=TM(`div`,`topo`),n=((e,n)=>{let r=TM(`button`,``,e);return r.addEventListener(`click`,()=>(n(),r.blur())),t.append(r),r})(``,()=>this.aoPedirPausa());n.className=`botao-pausa`,n.setAttribute(`aria-label`,`Pausar`),n.append(vj(`pausa`)),this.recentrar.addEventListener(`click`,()=>(this.aoRecentrar(),this.recentrar.blur())),this.emJogo.append(this.emJogoBarra),this.total.setAttribute(`aria-label`,`Pontos guardados`),this.pontos.append(this.total,this.sequencia,this.emJogo),this.raspa.append(this.raspaPontos,this.raspaVezes);let r=e=>[110+100*Math.sin(e),48-40*(Math.cos(e)-.1)].map(e=>e.toFixed(1)).join(` `),i=Array.from({length:10},(e,t)=>{let[n,i]=[t+.17,t+.83].map(e=>(e-5)/5*1.25);return`<path style="--i:${t}" d="M${r(n)}Q${r((n+i)/2)} ${r(i)}"/>`});this.arco.innerHTML=`<svg viewBox="0 0 220 54" aria-hidden="true">${i.join(``)}</svg>`,this.voa.setAttribute(`aria-hidden`,`true`),e.append(this.arco,this.voa,this.raspa,this.pontos,this.aviso,this.recentrar,t,this.numeros,this.dica)}mostrarNumeros(e){this.numeros.hidden=!e}mostrarDica(e,t,n){let r=e&&`${e} ${n}`;if(r===this.dicaAtual||(this.dicaAtual=r,this.dica.classList.toggle(`visivel`,!!e),!e))return;let{sinais:i,texto:a}=CM(e,t,n);this.dica.replaceChildren(...i.map(vj),TM(`span`,``,a))}get avisando(){return this.avisoResta>0}festejar(){this.festaResta=2,this.animar(this.arco,`fecha`)}avisar(e,t=1.8){this.aviso.textContent=e,this.avisoResta=t}voar(e,t){this.voa.textContent=String(this.chega.quantos);let n=[Sj.largura/2,this.pontos.offsetTop+this.total.offsetHeight/2],r=(e,t,n)=>`translate(${e.toFixed(1)}px, ${t.toFixed(1)}px) translate(-50%, -50%) scale(${n})`;this.voa.animate({transform:[r(e,t,1),r(n[0],n[1],.8)],opacity:[1,1,0],offset:[0,.8,1]},{duration:wM*1e3,easing:`cubic-bezier(0.4, 0, 0.3, 1)`})}animar(e,t){e.classList.remove(t),e.offsetWidth,e.classList.add(t)}mostrarRaspa(e,t,n,r){(e.rendendo>.05||e.planando)&&(this.raspaResta=.7),this.raspaResta=e.sequencia>0?this.raspaResta-r:0;let i=this.raspaResta>0;if(this.raspa.classList.toggle(`visivel`,i),!i)return;let a=Math.min(Sj.largura-70,Math.max(70,t)),o=Math.min(Sj.altura-30,Math.max(150,n));this.raspa.style.transform=`translate(${a.toFixed(1)}px, ${o.toFixed(1)}px) translate(-50%, -100%)`,this.raspaVezes.textContent=e.multiplicador>1?`×${e.multiplicador}`:``,this.raspaPontos.textContent=`${Math.round(e.sequencia)}`}atualizar(e,t,n,r,i,a){this.mostrarRaspa(t,r,i,a),e.batidas!==this.batidas&&(this.batidas=e.batidas,this.avisar(this.naSequencia>=1?`Bateu: perdeu os ${Math.round(this.naSequencia)} em jogo`:`Bateu`)),e.toquesAgua!==this.toques&&(this.toques=e.toquesAgua,this.naSequencia>=1&&this.avisar(`${e.solo>0?`Tocou a areia`:`Tocou a água`}: perdeu os ${Math.round(this.naSequencia)} em jogo`)),this.naSequencia=t.sequencia,this.recentrar.classList.toggle(`visivel`,n),this.festaResta-=a,this.avisoResta-=a,this.avisoResta<=0&&e.vento>.03&&this.avisar(`O vento te leva de volta`,.4),this.aviso.classList.toggle(`visivel`,this.avisando),this.dica.classList.toggle(`cede`,this.avisando),t.multiplicador>this.multiplicador&&this.animar(this.raspaVezes,`pulsar`),this.multiplicador=t.multiplicador,t.total<this.guardado&&(this.guardado=t.total,this.chega.em=this.guardadoResta=0),t.total>this.guardado&&(this.chega={em:this.reduzir?1e-6:wM,quantos:Math.round(t.total-this.guardado)},this.guardado=t.total,this.reduzir||this.voar(r,i),this.sequencia.classList.remove(`visivel`)),this.chega.em>0&&(this.chega.em-=a)<=0&&(this.sequencia.textContent=`✓ ${this.chega.quantos} guardados`,this.guardadoResta=1.6,this.animar(this.sequencia,`guardar`),this.animar(this.total,`receber`),this.aoGuardar()),this.chega.em<=0&&(this.mostrado+=(t.total-this.mostrado)*(1-Math.exp(-a/.25))),this.guardadoResta=t.sequencia>0?0:this.guardadoResta-a;let o=this.raspaResta<=0&&this.festaResta<=0&&this.chega.em<=0;if(this.emJogo.classList.toggle(`visivel`,o&&t.sequencia>=1),this.emJogoBarra.style.width=`${(t.restaGuardar*100).toFixed(1)}%`,this.relogio+=a,this.relogio<.08)return;this.relogio=0,this.total.textContent=Math.round(this.mostrado).toLocaleString(`pt-BR`);let s=Math.round(t.sequencia);s>0&&(this.sequencia.textContent=`${s} em jogo`),this.sequencia.classList.toggle(`visivel`,o&&(s>0||this.guardadoResta>0)),this.numeros.hidden||(this.numeros.textContent=`${Math.round(e.velocidade*3.6)} km/h   ${Math.round(e.posicao.y)} m`)}},eN=`http://www.w3.org/2000/svg`,tN=5.2,nN={une:.18,solta:.28,bate:.4,curto:.1},rN=e=>1-(1-e)**3,iN=(()=>{let e=[],t=mj.length;for(let n=0;n<t-1;n++){let[r,i,a,o]=[mj[Math.max(n-1,0)],mj[n],mj[n+1],mj[Math.min(n+2,t-1)]];for(let t=0;t<12;t++){let n=t/12,s=e=>.5*(2*i[e]+(a[e]-r[e])*n+(2*r[e]-5*i[e]+4*a[e]-o[e])*n*n+(3*i[e]-r[e]-3*a[e]+o[e])*n**3);e.push([s(0),s(1)])}}e.push(mj[t-1]);let n=0;return{p:e,ate:e.map((t,r)=>r?n+=Math.hypot(t[0]-e[r-1][0],t[1]-e[r-1][1]):0),total:n}})();function aN(e,t){let n=e=>{let t=Math.max(1,iN.ate.findIndex(t=>t>=e-1e-6)),n=(e-iN.ate[t-1])/(iN.ate[t]-iN.ate[t-1]),[r,i]=[iN.p[t-1],iN.p[t]];return[r[0]+(i[0]-r[0])*n,r[1]+(i[1]-r[1])*n]},r=iN.p.filter((n,r)=>iN.ate[r]>e&&iN.ate[r]<t);return`M${[n(e),...r,n(t)].map(([e,t])=>`${e.toFixed(1)} ${t.toFixed(1)}`).join(`L`)}`}var oN=iN.total/9,sN=Array.from({length:9},(e,t)=>aN(t*oN,(t+1)*oN)),cN=class{reduzir=!1;caixa=document.createElementNS(eN,`svg`);grupo=document.createElementNS(eN,`g`);pontos;valor=0;une=0;fim=null;batidas=0;solturas=0;lugar=null;desenhado=``;constructor(e){this.caixa.setAttribute(`class`,`medidor`),this.caixa.setAttribute(`viewBox`,`-90 -40 180 80`),this.caixa.setAttribute(`aria-hidden`,`true`);let t=(e,t)=>{let n=document.createElementNS(eN,`path`);return n.setAttribute(`class`,e),n.setAttribute(`d`,t),n.setAttribute(`pathLength`,`1`),this.grupo.append(n),n};t(`base`,aN(0,iN.total));for(let e of sN)this.riscarPonto(t(`vazio`,e),1,0);this.pontos=sN.map(e=>t(`ponto`,e)),this.caixa.append(this.grupo),e.append(this.caixa)}riscarPonto(e,t,n){let r=t*(1-(1-n)*2*tN/oN);e.style.visibility=t>.02?``:`hidden`,e.style.strokeDasharray=`${r.toFixed(3)} 2`,e.style.strokeDashoffset=`${(-(1-r)/2).toFixed(3)}`}atualizar(e,{carga:t,solturas:n},r,i){if(i<=0)return;this.valor>.02&&t<this.valor&&(n>this.solturas?this.fim={tipo:`solta`,valor:this.valor,t:0}:e.batidas>this.batidas&&(this.fim={tipo:`bate`,valor:this.valor,t:0})),this.batidas=e.batidas,this.solturas=n,this.valor=t;let a=0;this.fim&&(this.fim.t+=i,(a=Math.min(1,this.fim.t/(this.reduzir?nN.curto:nN[this.fim.tipo])))>=1&&(this.fim=null));let{fim:o}=this;o||(this.une=t>=1?Math.min(1,this.une+i/(this.reduzir?nN.curto:nN.une)):0);let s=!!o||t>.02;if(this.caixa.classList.toggle(`visivel`,s),!s){this.lugar=null;return}let c=o?o.valor:t,l=o?`${o.tipo}${a}`:`${c.toFixed(3)} ${this.une}`;l!==this.desenhado&&(this.desenhado=l,this.costurar(c,o?.tipo,a));let u=Math.min(1,Math.max(.8,Math.min(Sj.altura,Sj.largura)/700)),d={x:Math.min(Sj.largura-84,Math.max(84,r.x)),y:Math.min(Sj.altura-26,Math.max(90,r.y+30*u))},f=e.voltando?1:1-Math.exp(-i/.06);this.lugar??=d,this.lugar={x:this.lugar.x+(d.x-this.lugar.x)*f,y:this.lugar.y+(d.y-this.lugar.y)*f},this.caixa.style.transform=`translate(${this.lugar.x.toFixed(1)}px, ${this.lugar.y.toFixed(1)}px) translate(-50%, -50%) scale(${u.toFixed(3)})`}costurar(e,t,n){let r=e>=1;this.caixa.classList.toggle(`completo`,r),this.pontos.forEach((r,i)=>{let a=Math.abs(i-4),o=Math.max(0,Math.min(1,e*5-a));if(t&&!this.reduzir){let e=t===`solta`?rN(n)*5-a:a-(1-Math.max(0,n-.22)/.78)*5+1;o*=1-Math.max(0,Math.min(1,e))}this.riscarPonto(r,o,rN(this.une))});let i=t?this.reduzir||t===`solta`?1-n:1-Math.max(0,n-.7)/.3:1;this.grupo.style.opacity=i.toFixed(3);let a=t===`bate`&&!this.reduzir&&n<.3?Math.sin(n/.3*Math.PI*4)*4*(1-n/.3):0;this.grupo.style.transform=a?`translateX(${a.toFixed(1)}px)`:``}},lN=[{pontos:2,bordas:4},{pontos:1.2,bordas:4},{pontos:1,bordas:4},{pontos:.8,bordas:2}],uN=lN.length-1,dN=1.5,fN=2,pN=48,mN=57,hN=1.06,gN=class{modo=`auto`;nivel=0;aoMudar=()=>{};teto=2;tempo=0;quadros=0;folga=0;espera=14;teste=null;desiste=0;get atual(){return this.modo===`auto`?this.nivel:this.modo===`alta`?0:this.teto>1?2:uN}pontos(e,t){return this.teto=Math.min(e,t?dN:2),Math.min(this.teto,lN[this.atual].pontos)}get bordas(){return lN[this.atual].bordas}zerar(){this.tempo=this.quadros=this.folga=0}medir(e){if(this.modo!==`auto`||e<=0)return;if(e>.25)return this.zerar();if(this.desiste=Math.max(0,this.desiste-e),this.tempo+=e,this.quadros++,this.tempo<fN)return;let t=this.quadros/this.tempo;this.tempo=this.quadros=0;let{teste:n}=this;if(this.teste=null,n&&n.de<this.nivel){if(t<n.antes*hN&&t<pN)return this.desiste=60,this.ir(n.de)}else if(n&&t<mN)return this.espera*=2,this.ir(n.de);this.folga=t>=mN?this.folga+fN:0,t<pN&&this.nivel<uN&&this.desiste===0?(this.teste={de:this.nivel,antes:t},this.ir(this.vizinho(1))):this.folga>=this.espera&&this.nivel>0&&(this.teste={de:this.nivel,antes:t},this.ir(this.vizinho(-1)))}vizinho(e){let t=this.nivel+e;for(;t>0&&t<uN&&lN[t].pontos>=this.teto;)t+=e;return t}ir(e){this.nivel=e,this.folga=0,this.aoMudar()}},_N=`jogo-voo:1`,vN=[.5,.6,.7,.8,.9,1,1.1,1.2],yN=[1,.4,0],bN=[1,.4,0],xN=[.4,.7,1],SN=[1,.6,0],CN=[`auto`,`alta`,`leve`],wN=[1,3,0];function TN(e,t){Object.assign(e.ajudas,t);let n=t===xv;e.perdoes=n?3:1,e.circulosMaiores=n}function EN(e,t,n){if(t&&typeof t==`object`)for(let r of Object.keys(e)){let i=t[r];Array.isArray(i)&&i.length&&i.every(e=>typeof e===n)&&(e[r]=i)}}function eP(e){return Object.fromEntries(Object.entries(e).filter(([e,t])=>t!==ev[e]))}function tP(e){try{localStorage.setItem(_N,JSON.stringify({versao:3,...e,ajustes:eP(e.ajustes)}))}catch{}}var nP={asas:{tempos:[10],peso:1},raspar:{tempos:[8],peso:2},pena:{tempos:[7],peso:2},pata:{tempos:[15],peso:3},giroVolta:{tempos:[10],peso:3},giro:{tempos:[15],peso:4},carga:{tempos:[30,25,45],peso:6},cargaFraca:{tempos:[20],peso:6},livre:{tempos:[12,45,18],peso:5},numerado:{tempos:[20],peso:5},dez:{tempos:[25,60,35,60,70],peso:6},agua:{tempos:[40],peso:7},pedra:{tempos:[60],peso:8},pedraFirme:{tempos:[90],peso:8},guardar:{tempos:[12],peso:3},menuVoa:{tempos:[15],peso:4},menuPausa:{tempos:[12],peso:4},menuLaco:{tempos:[10],peso:1}},rP={devagar:.17,rapido:.07},iP=.13,aP=30,oP=.5,sP=()=>/Android/.test(navigator.userAgent)&&/Firefox/.test(navigator.userAgent),cP=class{quanto=1;vibrar;relogio;ate=0;peso=0;antes={batidas:0,toques:0,giro:0,meia:0};raspa=0;pena=0;seca=oP;constructor(e=e=>void navigator.vibrate?.(e),t=()=>performance.now()){this.vibrar=e,this.relogio=t}tocar({tempos:e,peso:t}){if(this.quanto===0)return;let n=this.relogio();if(n<this.ate&&t<=this.peso)return;let r=e.map((e,t)=>t%2?e:Math.max(5,Math.round(e*this.quanto)));this.peso=t,this.ate=n+r.reduce((e,t)=>e+t,0)+aP,this.vibrar(r)}numerado(e,t){if(t)return this.tocar(nP.dez);let n=Math.min(1,(e-1)/8);this.tocar({...nP.numerado,tempos:[Math.round(nP.numerado.tempos[0]+15*n)]})}livre(){this.tocar(nP.livre)}carga(e){this.tocar(e>=1?nP.carga:nP.cargaFraca)}parar(){this.relogio()<this.ate&&this.vibrar([0]),this.ate=this.raspa=0}atualizar(e,t,n,r,i=0){if(r<=0)return;let{antes:a}=this,o=e.batidas>a.batidas;if(o&&this.tocar(e.batidaFirme?nP.pedraFirme:nP.pedra),e.toquesAgua>a.toques&&this.tocar(nP.agua),e.giro>0&&a.giro===0&&this.tocar(nP.giro),e.giro===0&&a.giro>.8&&!o&&this.tocar(nP.giroVolta),n>.2&&this.seca>=oP&&this.tocar(nP.pata),this.seca=n>.2?0:this.seca+r,this.pena-=r,i>.3&&this.pena<=0&&(this.pena=iP,this.tocar(nP.pena)),this.raspa-=r,t.rendendo>.05&&this.raspa<=0){let e=(t.multiplicador-1)/Math.max(1,G.multiplicadorMaximo-1);this.raspa=rP.devagar+(rP.rapido-rP.devagar)*e,this.tocar(nP.raspar)}let s=Math.floor((e.faseAsa-Math.PI/2)/(Math.PI*2));e.batendo&&s>a.meia&&this.tocar(nP.asas),this.antes={batidas:e.batidas,toques:e.toquesAgua,giro:e.giro,meia:s}}},lP=`A fera`,uP=`${lP} me ajuda`;function dP(e){let t=Number(e.asas)+Number(e.freio)+Number(e.camera)+Number(e.giro);return t===0?`Eu conduzo`:t===4?uP:`Personalizado`}var fP={inicio:`Jogo de voo`,pausa:`Pausa`,modo:`Como voar`,opcoes:`Opções`,teclado:`Teclas`,controle:`Botões do controle`},pP={modo:[`Quem conduz`,`Ajustes`]};function mP(e,t,n,r,i){let[a,o]=[r-n,Math.min(i,t/2)-n],[s,c]=[e-n,t-n];return`M${n+a} ${n}H${s-o}A${o} ${o} 0 0 1 ${s} ${n+o}V${c-a}A${a} ${a} 0 0 1 ${s-a} ${c}H${n+a}A${a} ${a} 0 0 1 ${n} ${c-a}V${n+a}A${a} ${a} 0 0 1 ${n+a} ${n}Z`}var hP=class{aoFechar=()=>{};aoMudar=()=>{};aoRecomecar=()=>{};aoEntrarNaPista=()=>{};naPista=!1;aoVoltarAoInicio=()=>{};aoAbrirPainel=()=>{};aoReverDicas=()=>{};aoSoar=()=>{};aberto=!1;raiz=document.createElement(`section`);titulo=document.createElement(`h1`);lista=document.createElement(`div`);texto=document.createElement(`p`);costura=document.createElementNS(`http://www.w3.org/2000/svg`,`svg`);fio=document.createElementNS(`http://www.w3.org/2000/svg`,`path`);passa=document.createElementNS(`http://www.w3.org/2000/svg`,`path`);mascara=document.createElementNS(`http://www.w3.org/2000/svg`,`mask`);saida=0;origem=`inicio`;pagina=`inicio`;pilha=[];linhas=[];botoes=[];foco=0;secao=null;capturando=null;capturaControle=!1;espera=0;apertados=[];pref;constructor(e,t){this.pref=t,this.raiz.className=`menu`,this.raiz.setAttribute(`role`,`dialog`),this.raiz.setAttribute(`aria-label`,`Menu`),this.raiz.hidden=!0,this.texto.className=`menu-ajuda`,this.texto.setAttribute(`aria-live`,`polite`),this.lista.className=`menu-lista`,this.costura.setAttribute(`class`,`costura`),this.costura.setAttribute(`aria-hidden`,`true`),this.mascara.id=`costura-corre`,this.mascara.setAttribute(`maskUnits`,`userSpaceOnUse`),this.passa.setAttribute(`pathLength`,`1`),this.passa.setAttribute(`class`,`passa`),this.mascara.append(this.passa),this.fio.setAttribute(`mask`,`url(#costura-corre)`),this.costura.append(this.mascara,this.fio),this.raiz.append(this.titulo,this.lista,this.texto),this.raiz.addEventListener(`click`,e=>{this.pagina===`pausa`&&!e.target.closest(`button`)&&this.fechar()}),addEventListener(`resize`,()=>this.aberto&&this.costurar()),document.fonts?.ready.then(()=>this.aberto&&this.costurar()),e.append(this.raiz),addEventListener(`keydown`,e=>this.tecla(e),!0)}get inicial(){return this.aberto&&this.origem===`inicio`}abrir(e){this.aberto||(this.aberto=!0,this.origem=e,this.pilha=[],clearTimeout(this.saida),this.raiz.classList.remove(`saindo`),this.raiz.inert=!1,this.raiz.hidden=!1,this.raiz.parentElement?.classList.add(`com-menu`),this.apertados=[],this.espera=.3,this.mostrar(e,``,`entrando`),this.aoSoar(`pausa`),this.lerControle(performance.now()))}fechar(e=!1){this.aberto&&(this.aoSoar(`voa`),this.aberto=!1,this.capturando=null,this.raiz.inert=!0,this.raiz.classList.add(`saindo`),this.saida=window.setTimeout(()=>this.raiz.hidden=!0,this.pref.reduzir?100:this.origem===`inicio`?300:200),this.raiz.parentElement?.classList.remove(`com-menu`,`com-pausa`),document.activeElement?.blur?.(),this.aoFechar(e))}mudou(){let e=this.linhas[this.foco];this.aoSoar(e.ligado?e.ligado()?`liga`:`desliga`:`troca`),tP(this.pref),this.aoMudar(),this.atualizar()}entrar(e){this.aoSoar(`entra`),this.pilha.push({pagina:this.pagina,secao:this.secao,nome:this.linhas[this.foco].nome}),this.secao=null,this.mostrar(e,``,`passando`)}sair(){let e=this.pilha.pop();e&&(this.aoSoar(`volta`),this.secao=e.secao,this.mostrar(e.pagina,e.nome,`passando`))}mostrar(e,t=``,n=``){this.pagina=e,this.raiz.dataset.anima=n,this.capturando=null,this.titulo.textContent=fP[e],this.raiz.dataset.pagina=e,this.raiz.classList.toggle(`do-inicio`,this.origem===`inicio`),this.raiz.parentElement?.classList.toggle(`com-pausa`,e===`pausa`),this.linhas=this.recolher(this.criarLinhas(e)),this.botoes=this.linhas.map((e,t)=>this.criarBotao(e,t));let r=this.botoes.filter((e,t)=>this.linhas[t].cartao);if(r.length){let[t,n]=pP[e],i=e=>Object.assign(document.createElement(`h2`),{textContent:e}),a=document.createElement(`div`);a.className=`menu-cartoes`,a.append(...r),this.lista.replaceChildren(this.botoes[0],i(t),a,i(n),...this.botoes.slice(1+r.length))}else this.lista.replaceChildren(...this.botoes);[...this.lista.children].forEach((e,t)=>e.style.setProperty(`--i`,String(Math.min(t,6)))),this.lista.scrollTop=0,this.atualizar(),this.focar(Math.max(0,this.linhas.findIndex(e=>e.nome===t)))}criarBotao(e,t){let n=document.createElement(`button`);n.className=e.cartao?`menu-cartao`:`menu-linha${e.destaque?` destaque`:``}${e.secao?` secao`:``}${e.dentro?` dentro`:``}`,e.secao&&n.setAttribute(`aria-expanded`,String(this.secao===e.nome)),e.sinal&&n.append(vj(e.sinal));let r=document.createElement(`span`);if(r.textContent=e.nome,n.append(r),e.cartao){let t=document.createElement(`small`);t.textContent=e.cartao.texto,n.append(t)}return e.valor&&n.append(document.createElement(`output`)),e.ligado&&n.append(bj()),e.secao&&n.append(yj()),n.addEventListener(`click`,n=>{this.focar(t),n.detail===0&&this.afundar(),e.escolher?e.escolher():e.mudar(1)}),n.addEventListener(`focus`,()=>this.marcar(t)),n.addEventListener(`pointermove`,e=>{e.pointerType===`mouse`&&(e.movementX||e.movementY)&&this.foco!==t&&!this.capturando&&n.focus({preventScroll:!0})}),n}marcar(e){e!==this.foco&&this.aoSoar(`anda`),this.foco=e,this.botoes.forEach((t,n)=>t.classList.toggle(`escolhido`,n===e)),this.costurar(),this.atualizar()}afundar(){this.pref.reduzir||this.botoes[this.foco].animate({translate:[`0 0`,`0 3px`,`0 0`],offset:[0,.35,1]},140)}acionar(e){this.afundar(),this.linhas[this.foco].mudar(e)}costurar(){let e=this.botoes[this.foco];if(!e)return;this.costura.parentElement!==e&&e.append(this.costura);let{offsetWidth:t,offsetHeight:n}=e;if(!t)return;let r=parseFloat(getComputedStyle(e).borderTopLeftRadius)||14;this.costura.setAttribute(`viewBox`,`0 0 ${t} ${n}`);for(let[e,r]of Object.entries({x:0,y:0,width:t,height:n}))this.mascara.setAttribute(e,String(r));for(let e of[this.fio,this.passa])e.setAttribute(`d`,mP(t,n,5,r,r*34/14))}recolher(e){let t=[],n=null;for(let r of e){if(r.grupo){let e=n=r.grupo;t.push({nome:e,secao:!0,mudar:t=>{this.secao=t>0&&this.secao!==e?e:null,this.aoSoar(this.secao?`entra`:`volta`),this.mostrar(this.pagina,e),this.secao&&this.botoes[this.foco].scrollIntoView({block:`start`})},ajuda:()=>this.secao===e?`Esquerda fecha.`:`Direita ou toque abre as opções.`})}n?n===this.secao&&t.push({...r,dentro:!0}):t.push(r)}return t}andar(e){let t=this.linhas.length,n=!!this.linhas[this.foco].cartao,r=(this.foco+e+t)%t;if(n)for(;this.linhas[r].cartao;)r=(r+e+t)%t;else if(this.linhas[r].cartao){let e=this.linhas.findIndex(e=>e.cartao?.escolhido());r=e>=0?e:this.linhas.findIndex(e=>e.cartao)}this.focar(r)}focar(e){this.marcar((e+this.linhas.length)%this.linhas.length),this.botoes[this.foco].focus({preventScroll:!0}),this.botoes[this.foco].scrollIntoView({block:`nearest`})}atualizar(){this.linhas.forEach((e,t)=>{let n=this.botoes[t]?.querySelector(`output`);n&&e.valor&&(n.textContent=e.tipo===`troca`&&!e.ligado?`‹ ${e.valor()} ›`:e.tipo===`ir`?`${e.valor()} ›`.trim():e.valor()),e.ligado&&this.botoes[t].classList.toggle(`ligado`,e.ligado()),e.cartao&&this.botoes[t].setAttribute(`aria-pressed`,String(e.cartao.escolhido()))}),this.capturando||(this.texto.textContent=this.linhas[this.foco]?.ajuda?.()??``)}criarLinhas(e){let t=this.pref,n=(e,t,n,r)=>({nome:e,tipo:`troca`,ligado:t,valor:()=>t()?`Ligado`:`Desligado`,mudar:()=>(n(!t()),this.mudou()),ajuda:()=>r}),r=(e,t,n,r={})=>({nome:e,tipo:`ir`,valor:()=>``,mudar:e=>e>0&&this.entrar(t),ajuda:()=>n,...r}),i={nome:`Voltar`,sinal:`volta`,mudar:()=>this.sair(),ajuda:()=>this.pilha.length>1?`Volta para a tela anterior.`:this.origem===`inicio`?`Volta para a tela inicial.`:`Volta para a pausa.`},a=r(`Como voar`,`modo`,`Quem conduz o voo, ajudas, ritmo do jogo e conforto.`,{sinal:`modo`,valor:()=>dP(t.ajudas)}),o=r(`Opções`,`opcoes`,`Som, tela, controles, baía e testes.`,{sinal:`opcoes`}),s={nome:`Asas`,sinal:`fera`,tipo:`troca`,valor:()=>_k[t.asas],mudar:e=>{let n=Object.keys(_k);t.asas=n[(n.indexOf(t.asas)+e+n.length)%n.length],this.mudou()},ajuda:()=>`Pinturas da Harpia-sol, para comparar em voo. A Sol orgânico acende com a carga. O voo é o mesmo.`};if(e===`inicio`)return[{nome:`Voar`,sinal:`voar`,destaque:!0,mudar:e=>e>0&&this.fechar(),ajuda:()=>xj()?`Toque para começar o voo.`:`Direita, Enter ou A começa o voo.`},{nome:`Obstáculos`,sinal:`obstaculos`,mudar:e=>e>0&&(this.aoEntrarNaPista(),this.fechar()),ajuda:()=>`Em teste: um desfiladeiro sem fim, com paredes, frestas, vento e uma queda. Ainda sem cores.`},a,s,o];if(e===`pausa`)return[{nome:`Continuar`,sinal:`voar`,destaque:!0,mudar:e=>e>0&&this.fechar(),ajuda:()=>xj()?`Ou toque fora dos itens.`:`Ou P, Esc ou Start.`},{nome:`Recomeçar`,sinal:`recomecar`,mudar:e=>e>0&&(this.aoRecomecar(),this.fechar()),ajuda:()=>this.naPista?`Volta à largada da pista e zera os pontos.`:`Volta à largada, zera os pontos e sorteia outros ventos.`},a,s,o,{nome:`Voltar ao início`,sinal:`volta`,mudar:e=>{e<0||(this.aoVoltarAoInicio(),this.origem=`inicio`,this.pilha=[],this.aoSoar(`volta`),this.mostrar(`inicio`,``,`entrando`))},ajuda:()=>`Sai deste voo e zera os pontos.`}];if(e===`opcoes`)return[i,{grupo:`Som e vibração`,nome:`Som`,tipo:`troca`,valor:()=>t.som===0?`Desligado`:t.som<1?`Baixo`:`Normal`,mudar:e=>{t.som=bN[(bN.indexOf(t.som)+e+bN.length)%bN.length],this.mudou()},ajuda:()=>`Ar, água, pedra, batida, pontos e círculos. O que o som avisa também aparece na tela.`},n(`Música`,()=>t.musica,e=>t.musica=e,`Muda com o voo: calma na calmaria, forte no boost e no túnel de vento. É separada dos outros sons.`),{nome:`Volume da música`,tipo:`troca`,valor:()=>[`Baixo`,`Médio`,`Alto`][xN.indexOf(t.volumeMusica)],mudar:e=>{t.volumeMusica=xN[(xN.indexOf(t.volumeMusica)+e+xN.length)%xN.length],this.mudou()},ajuda:()=>`Só a música. Ar, água, asas e círculos ficam em Som.`},...xj()&&`vibrate`in navigator?[{nome:`Vibração`,tipo:`troca`,valor:()=>sP()?`Só no Chrome`:t.vibrar===0?`Desligada`:t.vibrar<1?`Leve`:`Normal`,mudar:e=>{t.vibrar=SN[(SN.indexOf(t.vibrar)+e+SN.length)%SN.length],this.mudou()},ajuda:()=>sP()?`O Firefox do Android não deixa nenhum site vibrar. Abra o jogo no Chrome para sentir.`:`O celular vibra ao raspar na pedra, pegar círculos, girar, bater asas, tocar a água e bater.`}]:[],{grupo:`Tela`,...n(`Minimapa`,()=>t.minimapa,e=>t.minimapa=e,`Mostra a baía vista de cima. A seta é a fera, e o que está à frente dela fica para cima.`)},n(`Velocidade e altura`,()=>t.numeros,e=>t.numeros=e,`Mostra os números no alto, durante o voo.`),{nome:`Qualidade`,tipo:`troca`,valor:()=>({auto:`Automática`,alta:`Alta`,leve:`Leve`})[t.qualidade],mudar:e=>{t.qualidade=CN[(CN.indexOf(t.qualidade)+e+CN.length)%CN.length],this.mudou()},ajuda:()=>`Nitidez da imagem. Automática: fica completa se o aparelho acompanha e baixa um pouco se ele travar. O voo é o mesmo.`},...xj()?[{tipo:`troca`,nome:`Tela no celular`,valor:()=>t.telaDeitada?`Deitada`:`Livre`,mudar:()=>(t.telaDeitada=!t.telaDeitada,this.mudou()),ajuda:()=>`Deitada: segure o celular de lado. Livre: o jogo segue a posição do aparelho, inclusive em pé.`}]:[],{grupo:`Controles`,...r(`Teclas`,`teclado`,`Trocar as teclas do teclado. No mouse, o botão esquerdo bate asas, o direito freia e a roda gira.`)},r(`Botões do controle`,`controle`,`Trocar os botões do controle.`),...xj()?[{tipo:`troca`,nome:`Direcional`,valor:()=>t.direita?`À direita`:`À esquerda`,mudar:()=>(t.direita=!t.direita,this.mudou()),ajuda:()=>`De que lado fica o direcional. Os botões vão para o outro lado. Com a câmera automática, dá para dirigir de qualquer parte da tela.`}]:[],{nome:`Rever dicas`,valor:()=>t.dicasTodas?`No próximo voo`:``,mudar:e=>{e<0||(this.aoReverDicas(),this.aoSoar(`liga`),this.atualizar())},ajuda:()=>`As dicas de comando voltam a aparecer em voo, uma por vez, na hora em que fazem falta.`},{grupo:`Baía`,...n(`Círculos`,()=>t.circulos,e=>t.circulos=t.vento=e,`Os numerados formam uma sequência sorteada, um por vez, até o 10. Cada um vale mais que o anterior. Os de anel em pedaços são livres. Passar girando vale mais.`)},n(`Túneis de vento`,()=>t.vento,e=>t.vento=e,`Entre pelo lado mais aberto, no sentido dos riscos brancos: o vento acelera e guia. Para sair, é só virar. Ligam junto com os círculos.`),{grupo:`Testes`,...n(`Contador de quadros`,()=>t.quadros,e=>t.quadros=e,`Mostra os quadros por segundo dos últimos 30 s de voo. Zera ao trocar de fera, para comparar no mesmo trecho. Em voo, um toque nele copia os números.`)},{nome:`Ajuste fino do voo`,tipo:`ir`,valor:()=>``,mudar:e=>{e<0||(this.fechar(),this.aoAbrirPainel())},ajuda:()=>`Velocidade, peso, curva e câmera, com o voo em andamento. Atalho: O.`},{nome:`Trocas da música`,tipo:`troca`,valor:()=>t.trocasNovas?`Novas`:`De antes`,mudar:()=>(t.trocasNovas=!t.trocasNovas,this.mudou()),ajuda:()=>`Novas: uma virada leva até o Frenesi, que entra e sai em cima do compasso. De antes: tudo sobe e desce aos poucos.`},n(`Mostrar momento da música`,()=>t.verMusica,e=>t.verMusica=e,`Escreve na tela o que a música está tocando, por que trocou e o que vem a seguir.`)];if(e===`modo`){let e=(e,n)=>{TN(t,e),this.focar(n),this.mudou()},r=(n,r,i,a)=>({nome:n,cartao:{texto:a,escolhido:()=>dP(t.ajudas)===n},escolher:()=>e(r,i),mudar:t=>t<0?e(bv,1):e(xv,2),ajuda:()=>dP(t.ajudas)===`Personalizado`?`Suas ajudas estão personalizadas. Escolher um modo refaz as quatro automáticas.`:`O modo liga ou desliga as ajudas automáticas e escolhe os perdões e o tamanho dos círculos. Abaixo, dá para mudar cada um.`}),a=(e,t,n)=>e[(e.indexOf(t)+n+e.length)%e.length];return[i,r(`Eu conduzo`,bv,1,`Você cuida das asas, do freio, do giro e da câmera.`),r(uP,xv,2,`Só um direcional. ${lP} cuida do resto.`),{...n(`Asas automáticas`,()=>t.ajudas.asas,e=>t.ajudas.asas=e,`${lP} bate as asas quando você sobe ou está lento.`),grupo:`Ajudas no voo`},n(`Freio automático`,()=>t.ajudas.freio,e=>t.ajudas.freio=e,`Freia sozinho em curvas fechadas e rápidas.`),n(`Câmera automática`,()=>t.ajudas.camera,e=>t.ajudas.camera=e,`A câmera acompanha o voo sem precisar de comando.`),n(`Giro automático`,()=>t.ajudas.giro,e=>t.ajudas.giro=e,`Gira sozinho em frestas, no meio dos círculos e, de vez em quando, em uma curva fechada bem longa.`),n(`Desvio assistido`,()=>t.desvio,e=>t.desvio=e,`Ajuda a virar quando há uma pedra à frente.`),n(`Grudar de leve na pedra`,()=>t.grudar,e=>t.grudar=e,`A asa encosta e acompanha a parede. Vire para fora para soltar.`),n(`Planar rente à água`,()=>t.colchao,e=>t.colchao=e,`O ar segura a fera perto da água. Insista para baixo para tocar.`),n(`Planar na areia`,()=>t.areia,e=>t.areia=e,`A fera acompanha as dunas e desliza ao encostar. Desligado, a areia é dura como pedra.`),{nome:`Ritmo do jogo`,tipo:`troca`,valor:()=>`${Math.round(t.ritmo*100)}%`,mudar:e=>(t.ritmo=a(vN,t.ritmo,e),this.mudou()),ajuda:()=>`Deixa tudo mais lento ou mais rápido, com o mesmo voo. Menos ritmo dá mais tempo para reagir.`},{nome:`Ao bater`,tipo:`troca`,valor:()=>t.batidaFirme?`Firme`:`Suave`,mudar:()=>(t.batidaFirme=!t.batidaFirme,this.mudou()),ajuda:()=>t.batidaFirme?`Também volta ao último ponto seguro.`:`Perde velocidade, altura e os pontos em jogo, e segue.`},{grupo:`Ajudas nos círculos`,nome:`Perdões na sequência`,tipo:`troca`,valor:()=>t.perdoes===0?`Sem limite`:String(t.perdoes),mudar:e=>(t.perdoes=a(wN,t.perdoes,e),this.mudou()),ajuda:()=>`Quantas vezes dá para errar um círculo numerado e seguir. Ele volta mais perto e mais fácil, valendo o mesmo.`},n(`Círculos maiores`,()=>t.circulosMaiores,e=>t.circulosMaiores=e,`Círculos até uma vez e meia maiores.`),n(`Atração até os círculos`,()=>t.atracao,e=>t.atracao=e,`Um empurrão leve para o centro do círculo à frente.`),{grupo:`Conforto`,...n(`Reduzir efeitos`,()=>t.reduzir,e=>t.reduzir=e,`Menos partículas e linhas, sem borda borrada, tremor nem abertura brusca da imagem. O voo e os pontos não mudam.`)},{nome:`Linhas de velocidade`,tipo:`troca`,valor:()=>({1:`Normais`,.4:`Reduzidas`,0:`Desligadas`})[t.linhas]??`Normais`,mudar:e=>(t.linhas=a(yN,t.linhas,e),this.mudou()),ajuda:()=>`Riscos de vento e borda da imagem borrada no rápido.`},n(`Reflexo do sol na lente`,()=>t.reflexo,e=>t.reflexo=e,`Raios, inclusive entre as pedras, e manchas de luz quando o sol está no quadro.`),n(`Tremor da câmera`,()=>t.tremor,e=>t.tremor=e,`A câmera treme ao bater e, de leve, nos mergulhos longos.`),n(`Câmera dinâmica`,()=>t.abertura,e=>t.abertura=e,`A câmera abre, recua e inclina com a velocidade. Desligue se causar enjoo.`),n(`Para cima sobe`,()=>t.cimaSobe,e=>t.cimaSobe=e,`Desligado: para cima mergulha e para baixo sobe.`)]}let c=e===`teclado`,l=c?t.teclas:t.controle,u=e=>c?uM(e):dM(e);return[i,...Object.keys(c?iM:aM).map(e=>({nome:rM[e],valor:()=>l[e].map(u).join(` ou `),mudar:t=>{t<0||(this.capturaControle=!c,this.texto.textContent=c?`Aperte a nova tecla para "${rM[e]}". Esc cancela.`:`Aperte o novo botão para "${rM[e]}". Start cancela.`,this.raiz.classList.add(`capturando`),this.capturando=t=>{fM(l,e,t),this.mudou()})},ajuda:()=>c?`Enter ou direita, depois a nova tecla.`:`A ou direita, depois o novo botão.`})),{nome:`Voltar ao padrão`,mudar:e=>{e<0||(Object.assign(l,structuredClone(c?iM:aM)),this.mudou())},ajuda:()=>`Todos voltam ao que eram.`}]}terminarCaptura(e){let t=this.capturando;this.capturando=null,this.raiz.classList.remove(`capturando`),e!==null&&t?.(e),this.atualizar()}voltarUm(){this.pilha.length?this.sair():this.origem===`pausa`&&this.fechar(!0)}tecla(e){if(!this.aberto||e.ctrlKey||e.metaKey||e.altKey)return;if(this.capturando){if(e.preventDefault(),e.stopPropagation(),e.repeat)return;e.code===`Escape`?this.terminarCaptura(null):!this.capturaControle&&!sM.has(e.code)&&this.terminarCaptura(e.code);return}let t={ArrowUp:()=>this.andar(-1),ArrowDown:()=>this.andar(1),ArrowLeft:()=>this.acionar(-1),ArrowRight:()=>this.acionar(1),Escape:()=>this.voltarUm()};Object.assign(t,{KeyW:t.ArrowUp,KeyS:t.ArrowDown,KeyA:t.ArrowLeft,KeyD:t.ArrowRight});let n=t[e.code];if(n){e.preventDefault();let r=n===t.ArrowUp||n===t.ArrowDown;(!e.repeat||r||e.code!==`Escape`&&this.linhas[this.foco].tipo===`troca`)&&n()}e.code===`KeyP`&&!e.repeat&&this.pagina===`pausa`&&this.fechar(),e.code!==`Tab`&&e.stopPropagation()}antes=0;lerControle=e=>{if(!this.aberto)return;let t=Math.min(.1,(e-this.antes)/1e3);this.antes=e,this.espera-=t;let n=[...navigator.getGamepads?.()??[]].find(e=>e?.connected);if(n){let e=!this.apertados.length,t=n.buttons.map((t,n)=>t.pressed&&!e&&!this.apertados[n]);this.apertados=n.buttons.map(e=>e.pressed);let r=Math.abs(n.axes[0])>.55?Math.sign(n.axes[0]):Number(n.buttons[15]?.pressed??0)-Number(n.buttons[14]?.pressed??0),i=Math.abs(n.axes[1])>.55?Math.sign(n.axes[1]):Number(n.buttons[13]?.pressed??0)-Number(n.buttons[12]?.pressed??0);if(this.capturando){if(t[9])this.terminarCaptura(null);else if(this.capturaControle){let e=t.findIndex((e,t)=>e&&!oM.has(t));e>=0&&this.terminarCaptura(e)}this.espera=.3}else t[0]?this.botoes[this.foco].click():t[1]||t[9]?this.voltarUm():!r&&!i?this.espera=Math.min(this.espera,e?.3:0):this.espera<=0&&(this.espera=.28,i?this.andar(i):(this.linhas[this.foco].tipo!==`troca`&&(this.espera=99),this.acionar(r)))}this.aberto&&requestAnimationFrame(this.lerControle)}},gP=class{raiz=document.createElement(`aside`);redesenhar=[];constructor(e,t){this.raiz.className=`painel`,this.raiz.hidden=!0,e.append(this.raiz);let n=this.elemento(`div`,`painel-topo`);n.append(this.elemento(`h2`,``,`Ajuste fino do voo`),this.botao(`Fechar`,()=>this.alternar()));let r=this.elemento(`div`,`lista`);for(let[e,n]of tv){let i=this.elemento(`label`,`linha`),a=this.elemento(`output`,``),o=document.createElement(`input`);Object.assign(o,{type:`range`,min:String(n.min),max:String(n.max),step:String(n.passo)}),o.addEventListener(`input`,()=>{t.ajustes[e]=Number(o.value),a.textContent=o.value,i.classList.toggle(`mudado`,t.ajustes[e]!==ev[e]),tP(t)}),o.addEventListener(`pointerup`,()=>o.blur()),i.append(this.elemento(`span`,``,n.nome),a,o),r.append(i),this.redesenhar.push(()=>{o.value=String(t.ajustes[e]),a.textContent=String(t.ajustes[e]),i.classList.toggle(`mudado`,t.ajustes[e]!==ev[e])})}let i=document.createElement(`textarea`);i.readOnly=!0,i.hidden=!0,i.setAttribute(`aria-label`,`Valores para copiar`);let a=this.elemento(`div`,`painel-rodape`),o=this.botao(`Copiar valores`,async()=>{i.value=JSON.stringify(t.ajustes,null,2);let e=!1;try{await navigator.clipboard.writeText(i.value),e=!0}catch{i.hidden=!1,i.select(),e=document.execCommand(`copy`)}o.textContent=e?`Copiado`:`Copie o texto abaixo`,setTimeout(()=>o.textContent=`Copiar valores`,1800)}),s=this.botao(`Voltar ao padrão`,()=>{Object.assign(t.ajustes,ev),tP(t),this.atualizar()});a.append(o,s),this.raiz.append(n,r,a,i),this.atualizar()}get aberto(){return!this.raiz.hidden}alternar(){this.raiz.hidden=!this.raiz.hidden,this.raiz.parentElement?.classList.toggle(`com-painel`,this.aberto)}atualizar(){for(let e of this.redesenhar)e()}elemento(e,t,n=``){let r=document.createElement(e);return t&&(r.className=t),r.textContent=n,r}botao(e,t){let n=document.createElement(`button`);return n.textContent=e,n.addEventListener(`click`,e=>{t(),e.detail>0&&n.blur()}),n}},_P={meia:.4,coroa:[0,740,880,1174.7,1480],coroaEntra:.36,coroaVolume:.1,corrida:[[0,440],[.07,587.3],[.14,659.3],[.21,740],[.28,880]],corridaVolume:.085,pronta:[[.5,587.3],[.68,880]],prontaVolume:.08},vP=60/140,yP=vP*4,bP={viola:{compassos:16},base:{compassos:16},flauta:{compassos:16,corte:2800},mao:{compassos:4},cordas:{compassos:16},grave:{compassos:16},zabumba:{compassos:4,corte:4300},caixa:{compassos:4,corte:4300},pifano:{compassos:16,corte:2800},altivez:{compassos:16},rajada:{compassos:4},galope:{compassos:16,sohNoFrenesi:!0},chamada:{compassos:16,sohNoFrenesi:!0},"triangulo-1":{compassos:4,sohNoFrenesi:!0},"triangulo-2":{compassos:4,sohNoFrenesi:!0},"triangulo-3":{compassos:4,sohNoFrenesi:!0},agua:{compassos:16,soNaPista:!0},"agua-com-vida":{compassos:16,soNaPista:!0}},xP=.5,SP={calmaria:{viola:.95,base:.35},planar:{base:.95,flauta:.8},alturas:{base:.45,flauta:.35,altivez:1},frenesi:{base:.3,altivez:.3,cordas:.85,mao:.4,caixa:.7,zabumba:1,pifano:.9,rajada:.8},frenesiMais:{altivez:.4,mao:.6,caixa:.75,zabumba:1,pifano:.9,galope:1,chamada:.9,rajada:.9,grave:.2,"triangulo-1":1,"triangulo-2":1,"triangulo-3":1}},CP={virada:.95,chegada:.95,fecho:.9,"mergulho-na-agua":.95,"saida-da-agua":.8,"triangulo-na-borda":.3},wP=[`mergulho-na-agua`,`saida-da-agua`,`triangulo-na-borda`],TP={entra:.5,resto:.3,some:1.6,cancela:.3,baseComVida:.85,abafa:[1500,5200],abre:5,virada:.7,chegada:1,minimo:.2,frenesiAcimaDe:56,ventoQueSobra:.1},EP={deUmaVez:[`zabumba`,`caixa`,`mao`,`cordas`,`galope`],viradaMinima:.2,antes:2,subir:{deUmaVez:.02,resto:.25},descer:{deUmaVez:.06,resto:.7,altivez:2.6,entra:1.7},calmas:{entra:1.5,sai:2.2},desiste:.5,mergulho:.5},eF={frenesi:{tunel:1,compassos:4,abaixoDe:45,por:3},frenesiMais:{compassos:8},alturas:{acimaDe:150,por:2,saiAbaixoDe:110},calmaria:{depoisDe:12,abaixoDe:35},minimo:2,sobe:.3,desce:1.8,raspar:{mao:.95,cordas:.85,naAgua:.5,some:1},risco:{grave:.6,multiplicador:3,circulo:8},mergulho:{grave:.6,resta:.08},batida:{hz:600,por:.4},agua:{hz:2200,por:.25},respiro:{depoisDe:180,dura:[20,30],some:4},ventoNoFrenesi:.7,geral:.6,menu:.6,espaco:{boostPouca:[.72,.35],boostMeia:[.6,.5],boostCheio:[.32,.8],circulo:[.6,.5],dezDeDez:[.35,2.6],azul:[.7,.4],barraDegrau:[.7,.25],barraCheia:[.65,.6]},taxa:24e3,espera:1.5},tF=56,nF=12,rF=[`anda`,`troca`,`desliga`,`liga`,`volta`,`entra`,`pausa`,`voa`];function iF(e){let t=12*Math.log2(e/293.66),n=Math.floor(t/12)*12;return 293.66*2**((n+[0,2,4,7,9,12].reduce((e,r)=>Math.abs(r-(t-n))<=Math.abs(e-(t-n))?r:e))/12)}var aF=class{ctx=null;geral;soprado;sopros=[];raspa;ar;doMenu;pedido=null;barraAntes={carga:0,batidas:0};desdeCheia=99;degrau=0;asa=0;leve;antigo=!1;limpo;velho;saida;corrente=0;emRe=!1;frenesi=0;submerso=0;aoLigar=()=>{};queda=0;ladoQueda=0;girando=!1;macio;arCalmo;arRapido=[];arCorpo;freava=!1;raspava=0;agua;risco=[0,0];riscos=[];molhado=[0,0];cachoeira;freio;pulsoFreio;multiplicador=1;batidas=0;guardados=0;toques=0;emJogo=0;constructor(){for(let e of[`pointerup`,`keydown`])addEventListener(e,()=>this.ligar(),!0)}ligar(){if(this.ctx){this.ctx.state===`suspended`&&this.ctx.resume().catch(()=>{});return}if(typeof AudioContext>`u`)return;let e=this.ctx=new AudioContext;this.geral=e.createGain(),this.geral.gain.value=0,this.limpo=e.createGain(),this.velho=e.createGain(),this.limpo.gain.value=+!this.antigo,this.velho.gain.value=+!!this.antigo,this.soprado=e.createGain(),this.soprado.gain.value=0,this.leve=e.createGain(),this.leve.gain.value=0,this.leve.connect(this.limpo),this.envelhecer(e,this.leve,this.velho,1100),this.saida=this.criarTrava(e);let t=e.createGain();t.gain.value=.5,this.limpo.connect(t),this.velho.connect(t),t.connect(this.saida).connect(e.destination),this.geral.connect(this.limpo),this.doMenu=e.createGain(),this.doMenu.gain.value=0,this.doMenu.connect(t),this.soprado.connect(this.limpo),this.envelhecer(e,this.geral,this.velho,2600),this.envelhecer(e,this.soprado,this.velho,850);let n=e.createBuffer(1,e.sampleRate*2,e.sampleRate),r=n.getChannelData(0);for(let e=0;e<r.length;e++)r[e]=Math.random()*2-1;let i=(t,r,i=this.soprado,a=n)=>{let o=e.createBufferSource();o.buffer=a,o.loop=!0;let s=e.createBiquadFilter();s.type=`bandpass`,s.Q.value=t;let c=e.createGain();c.gain.value=0;let l=e.createStereoPanner();return o.connect(s).connect(c).connect(l).connect(i),o.start(0,r),{filtro:s,ganho:c,lado:l}};this.ar=e.createGain(),this.ar.connect(this.soprado),this.macio=this.criarRuidoMacio(e),this.arCalmo=i(.3,.2,this.ar,this.macio),this.arRapido=[i(.5,2.7,this.ar,this.macio),i(.5,.9,this.ar,this.macio)],this.arCorpo=i(.4,3.9,this.ar,this.macio),this.agua=i(.4,1.3,this.leve,this.macio),this.riscos=[i(1.1,.7,this.leve,this.macio),i(1.1,2.1,this.leve,this.macio)],this.cachoeira=i(.35,4.1,this.soprado,this.macio);let a=e.createGain();a.gain.value=.54,a.connect(this.soprado);let o=e.createOscillator();o.frequency.value=12,this.pulsoFreio=o;let s=e.createGain();s.gain.value=.46,o.connect(s).connect(a.gain),o.start(),this.freio=i(.9,3.4,a,this.macio);let c=e.createBufferSource();c.buffer=this.criarPedra(e),c.loop=!0;let l=e.createGain();l.gain.value=0;let u=e.createStereoPanner(),d=t=>{let[n,r]=[0,1].map(()=>{let t=e.createBiquadFilter();return t.type=`lowpass`,t.frequency.value=800,t.Q.value=.5,t});return n.connect(r).connect(t),n},f=d(this.soprado);this.sopros=[i(.8,0,f,this.macio),i(.8,1,f,this.macio)],c.connect(d(l)),l.connect(u).connect(this.soprado),c.start(),this.raspa={fonte:c,ganho:l,lado:u},this.aoLigar(e,t)}get emSerie(){return this.degrau}get emSequencia(){return this.degrau>0}boost(e){if(this.ctx?.state!==`running`)return;let t=e>=1;t?this.cargaCheia():(this.lufada(),[220,293.7,440].forEach((t,n)=>this.nota(t,n*.05,(.1+.04*e)*(1-n*.2)))),_P.corrida.slice(0,t?5:e>_P.meia?3:1).forEach(([e,t],n,r)=>this.flauta(t,.02+e,_P.corridaVolume,n===r.length-1?1.1:.2)),t&&this.degrau&&this.sino(_P.coroa[this.degrau],_P.coroaEntra,_P.coroaVolume,1.3)}flauta(e,t,n,r){let i=this.ctx,a=i.currentTime+t,o=i.createGain();o.gain.setValueAtTime(0,a),o.gain.linearRampToValueAtTime(n,a+.03),o.gain.setValueAtTime(n,a+r*.45),o.gain.exponentialRampToValueAtTime(6e-4,a+r),o.connect(this.geral);let s=i.createOscillator(),c=i.createGain();s.frequency.value=5.2,c.gain.setValueAtTime(0,a),c.gain.linearRampToValueAtTime(11,a+Math.max(.3,r*.6)),s.connect(c),s.start(a),s.stop(a+r+.02);for(let[t,n]of[[1,1],[2,.32],[3,.1]]){let s=i.createOscillator(),l=i.createGain();s.frequency.value=e*t,c.connect(s.detune),l.gain.value=n,s.connect(l).connect(o),s.start(a),s.stop(a+r+.02)}let l=i.createBufferSource(),u=i.createBiquadFilter(),d=i.createGain();l.buffer=this.macio,u.type=`bandpass`,u.frequency.value=e*1.5,u.Q.value=2,d.gain.value=1.2,l.connect(u).connect(d).connect(o),l.start(a,Math.random()*3),l.stop(a+Math.min(r,.25))}criarTrava(e){let t=e.createWaveShaper(),n=new Float32Array(8193);for(let e=0;e<n.length;e++){let t=(e/(n.length-1)*2-1)*2,r=Math.abs(t);n[e]=Math.sign(t)*(r<.7?r:.7+.25*Math.tanh((r-.7)/.25))}return t.curve=n,t}envelhecer(e,t,n,r){let i=e.createGain();i.gain.value=.5;let a=e.createGain();a.gain.value=2;let o=t=>{let n=e.createBiquadFilter();return n.type=`lowpass`,n.frequency.value=t,n},s=e.createWaveShaper(),c=new Float32Array(16385);for(let e=0;e<c.length;e++){let t=e/(c.length-1)*2-1;c[e]=t*.35+Math.round(t*tF)/tF*.65}s.curve=c,t.connect(o(r*1.45)).connect(i).connect(s).connect(o(r)).connect(o(r*1.3)).connect(a).connect(n)}criarPedra(e){let t=e.sampleRate,n=t*3,r=e.createBuffer(1,n,t),i=r.getChannelData(0);for(let e=0;e<210;e++){let e=Math.floor(Math.random()*n),r=130+Math.random()**2*430,a=.012+Math.random()*.03,o=.1+Math.random()**3*.45,s=Math.floor(a*6*t);for(let c=0;c<s;c++){let s=c/t;i[(e+c)%n]+=o*Math.min(1,s/.005)*Math.exp(-s/a)*Math.sin(2*Math.PI*r*s)}}return r}atualizar(e,t,n,r,i){let a=this.ctx,o=t.multiplicador>this.multiplicador;this.multiplicador=t.multiplicador;let s=e.batidas>this.batidas;this.batidas=e.batidas;let c=e.toquesAgua>this.toques&&!(e.solo>0)&&this.emJogo>=1;this.toques=e.toquesAgua,this.emJogo=t.sequencia;let l=t.total>this.guardados;if(this.guardados=t.total,!a||a.state!==`running`)return;let u=a.currentTime,d=Math.cos(n)*.9;for(let e of[this.geral,this.soprado,this.leve])e.gain.setTargetAtTime(i?0:r*2,u,.05);this.doMenu.gain.setTargetAtTime(r*2,u,.05);let f=this.antigo?.6:1;this.limpo.gain.setTargetAtTime(+!this.antigo,u,.08),this.velho.gain.setTargetAtTime(+!!this.antigo,u,.08);let p=q(.02,.6,e.rapidez),m=.8+.13*Math.sin(u*.9)+.07*Math.sin(u*2.3),h=(e,t,n)=>{e.ganho.gain.setTargetAtTime(t,u,.12),e.filtro.frequency.setTargetAtTime(n,u,.12)},g=1-(1-TP.ventoQueSobra)*this.submerso;h(this.arCalmo,g*(.16-p*.05)*m,150+40*m);let _=this.corrente;this.arRapido.forEach((t,n)=>{let r=.76+.16*Math.sin(u*(1.7+n*.43)+n*2.1)+.08*Math.sin(u*(3.9-n*.7)),i=n?1:-1;h(t,g*(p*.31+_*.26)*(1-(1-eF.ventoNoFrenesi)*this.frenesi)*r*(1+i*e.intensidadeCurva*d*.35),(230+e.rapidez*330*r+_*110*Math.sin(u*5+n))*f),t.lado.pan.setTargetAtTime(i*.55,u,.2)});let v=q(.15,.8,-e.inclinacao);h(this.arCorpo,g*(p*.22+v*.2+_*.12)*m,120+e.rapidez*60),h(this.agua,e.rasanteNaAgua*(e.solo>0?.3:1)*(this.antigo?.32:.5)*(.84+.16*Math.sin(u*2.7)*Math.sin(u*1.1)),(1400+e.rapidez*500+180*Math.sin(u*1.9))*(this.antigo?.46:1)),this.riscos.forEach((t,n)=>{let r=this.risco[n],a=.8+.2*Math.sin(u*23+n*2)*Math.sin(u*9.7);t.ganho.gain.setTargetAtTime(r*.5*a,u,r>0?.03:.12),t.filtro.frequency.setTargetAtTime(620+e.rapidez*260+a*160,u,.05),t.lado.pan.setTargetAtTime((n?d:-d)*.7,u,.05),r>.3&&u-this.molhado[n]>.45&&!i&&this.toqueNaAgua((n?d:-d)*.7),r>.3&&(this.molhado[n]=u)}),h(this.cachoeira,this.queda*.62,190+this.queda*190),this.cachoeira.lado.pan.setTargetAtTime(this.ladoQueda*.6,u,.1);let y=q(.5,1.5,e.velocidade/e.ajustes.velocidade);h(this.freio,e.freio*(.25+y*.75)*.9,80+y*130),e.freio>.05?this.pulsoFreio.frequency.setTargetAtTime(3+10*y,u,.18):this.pulsoFreio.frequency.setTargetAtTime(3+10*y,u,.03),this.sopros.forEach((t,n)=>{let r=e.pertoAsas[n];t.ganho.gain.setTargetAtTime(r*r*.3,u,.04),t.filtro.frequency.setTargetAtTime(130+r*130,u,.05),t.lado.pan.setTargetAtTime(n===0?-d:d,u,.05)});let b=t.rendendo>0?e.raspando:0;if(this.raspa.ganho.gain.setTargetAtTime(b*.38,u,.04),this.raspa.fonte.playbackRate.setTargetAtTime(.85+e.rapidez*.45+.07*Math.sin(u*3.1),u,.1),this.ar.gain.setTargetAtTime(1-b*.6,u,.12),this.raspa.lado.pan.setTargetAtTime(e.ladoToque*d*.75,u,.05),i)return;e.freio>.3&&!this.freava&&this.sopro(420,130,.7*(.3+.7*y),.4,this.soprado),this.freava=e.freio>(this.freava?.1:.3),b>.1&&(u-this.raspava>.5&&this.encostar(e.ladoToque*d*.75),this.raspava=u);let x=Math.floor((e.faseAsa-.5)/(Math.PI*2));x!==this.asa&&e.batendo&&this.lufada(),this.asa=x,e.giro>0&&!this.girando&&this.giro(-e.ladoGiro*d,e.ladoGiro*d,.5+.5*e.empurraoGiro),this.girando=e.giro>0,s?this.batida(e.ladoToque*d*.35):c?(this.nota(220,0,.13),this.nota(165,.1,.13)):l&&(this.nota(220,0,.09),this.nota(330,.05,.05)),o&&this.nota((this.emRe?293.7:330)*2**([0,0,2,4,7][Math.min(4,t.multiplicador-1)]/12))}sino(e,t,n,r,i=this.geral){this.emRe&&(e=iF(e));let a=this.ctx,o=a.currentTime+t;for(let[t,s,c]of[[1,1,1],[2,.28,.55],[3,.1,.3]]){let l=a.createOscillator(),u=a.createGain(),d=o+r*c;l.frequency.value=e*t,u.gain.setValueAtTime(0,o),u.gain.linearRampToValueAtTime(n*s,o+.008),u.gain.exponentialRampToValueAtTime(6e-4,d),l.connect(u).connect(i),l.start(o),l.stop(d+.02)}}encostar(e){let t=this.ctx,n=t.currentTime,r=t.createStereoPanner();r.pan.value=e,r.connect(this.soprado);for(let[e,i,a]of[[240,.2,.12],[390,.08,.07]]){let o=t.createOscillator(),s=t.createGain();o.frequency.setValueAtTime(e,n),o.frequency.exponentialRampToValueAtTime(e*.6,n+a),s.gain.setValueAtTime(0,n),s.gain.linearRampToValueAtTime(i,n+.006),s.gain.exponentialRampToValueAtTime(.001,n+a),o.connect(s).connect(r),o.start(n),o.stop(n+a+.02)}}sopro(e,t,n,r,i){let a=this.ctx,o=a.currentTime,s=a.createBufferSource();s.buffer=this.macio;let c=a.createBiquadFilter();c.type=`bandpass`,c.Q.value=.9,c.frequency.setValueAtTime(e,o),c.frequency.exponentialRampToValueAtTime(t,o+r*.6);let l=a.createGain();l.gain.setValueAtTime(0,o),l.gain.linearRampToValueAtTime(n,o+r*.35),l.gain.exponentialRampToValueAtTime(.001,o+r),s.connect(c).connect(l).connect(i),s.start(o,Math.random()*3),s.stop(o+r+.02)}barra(e,t,n){let{carga:r,batidas:i}=this.barraAntes;if(this.barraAntes={carga:e,batidas:t},this.desdeCheia+=n,t!==i&&(this.desdeCheia=99),e>=1&&r<1&&(this.degrau=this.desdeCheia<=nF?Math.min(_P.coroa.length-1,this.degrau+1):0,this.desdeCheia=0),this.ctx?.state===`running`&&e!==r){if(e>r){let t=Math.floor(e*5+1e-6),n=this.emRe?[440,587.3,740,880,1174.7]:[440,660,880,1108.7,1318.5];e>=1?[.07,.08,.09,.08,.05].map((e,t)=>[n[t],e]).forEach(([e,t],n)=>this.sino(e,n*.055,t,1.3)):t>Math.floor(r*5+1e-6)&&this.sino((this.emRe?[293.7,370,440,587.3]:[330,440,554.4,660])[t-1],0,.075,.4)}else t>i&&r>=.2&&(this.emRe?[440,293.7,220]:[440,330,220]).forEach((e,t)=>this.sino(e,.05+t*.09,.09-t*.01,.5))}}pronta(){this.ctx?.state===`running`&&_P.pronta.forEach(([e,t],n)=>this.flauta(t,e,_P.prontaVolume,n?.5:.24))}azul(){let e=this.ctx;if(e?.state!==`running`)return;let t=e.currentTime;this.sopro(400,1300,.45,.5,this.soprado);let n=e.createOscillator(),r=e.createGain();n.frequency.setValueAtTime(330,t),n.frequency.exponentialRampToValueAtTime(880,t+.26),r.gain.setValueAtTime(0,t),r.gain.linearRampToValueAtTime(.13,t+.05),r.gain.exponentialRampToValueAtTime(.001,t+.42),n.connect(r).connect(this.geral),n.start(t),n.stop(t+.44),this.sino(880,.2,.09,.8),this.sino(1318.5,.28,.05,.7)}menu(e){this.pedido||queueMicrotask(()=>{let e=this.pedido;this.pedido=null,this.ctx?.state===`running`&&this.tocarMenu(e)}),(!this.pedido||rF.indexOf(e)>rF.indexOf(this.pedido))&&(this.pedido=e)}tocarMenu(e){let t=this.doMenu,n=(...e)=>e.forEach(([e,n,r,i])=>this.sino(e,n,r,i,t));e===`anda`?(this.sopro(500,300,.2,.06,t),n([330*(.98+Math.random()*.04),0,.05,.09])):e===`troca`?n([440,0,.09,.2]):e===`liga`?n([440,0,.08,.14],[660,.07,.1,.3]):e===`desliga`?n([440,0,.08,.14],[330,.07,.08,.22]):e===`entra`?n([440,0,.07,.2],[554.4,.05,.07,.35]):e===`volta`?n([440,0,.07,.16],[330,.05,.07,.28]):e===`pausa`?(this.sopro(420,170,.35,.4,t),n([330,0,.08,.5],[220,.08,.09,.6])):(this.sopro(180,800,.6,.8,t),n([220,0,.09,.8],[330,.06,.08,.8],[440,.12,.08,.9],[660,.18,.06,1]))}carga(e){this.ctx?.state===`running`&&(this.lufada(),(this.emRe?[0,5,12]:[0,7,12]).forEach((t,n)=>this.nota(220*2**(t/12),n*.05,(.1+.1*e)*(1-n*.2))))}cargaCheia(){let e=this.ctx,t=e.currentTime;this.lufada();for(let[n,r]of[[150,.28],[300,.14]]){let i=e.createOscillator(),a=e.createGain();i.frequency.setValueAtTime(n,t),i.frequency.exponentialRampToValueAtTime(n*.37,t+.5),a.gain.setValueAtTime(0,t),a.gain.linearRampToValueAtTime(r,t+.012),a.gain.exponentialRampToValueAtTime(.001,t+.6),i.connect(a).connect(this.geral),i.start(t),i.stop(t+.62)}for(let n of[-1,1]){let r=e.createBufferSource();r.buffer=this.macio;let i=e.createBiquadFilter();i.type=`bandpass`,i.Q.value=.8,i.frequency.setValueAtTime(180,t),i.frequency.exponentialRampToValueAtTime(900,t+.28),i.frequency.exponentialRampToValueAtTime(200,t+1.3);let a=e.createGain();a.gain.setValueAtTime(0,t),a.gain.linearRampToValueAtTime(.62,t+.22),a.gain.exponentialRampToValueAtTime(.001,t+1.35);let o=e.createStereoPanner();o.pan.setValueAtTime(0,t),o.pan.linearRampToValueAtTime(n*.8,t+.5),r.connect(i).connect(a).connect(o).connect(this.soprado),r.start(t,n>0?.4:2.4),r.stop(t+1.4)}let n=e.createBiquadFilter();n.type=`lowpass`,n.frequency.setValueAtTime(700,t),n.frequency.exponentialRampToValueAtTime(3200,t+.35),n.frequency.exponentialRampToValueAtTime(900,t+1.9),n.connect(this.geral);let r=e.createDelay(.5);r.delayTime.value=.21;let i=e.createGain();i.gain.value=.36;let a=e.createBiquadFilter();a.type=`lowpass`,a.frequency.value=1500,n.connect(r).connect(a).connect(i).connect(r),i.connect(this.geral);let o=[-7,0,5,9,12,17,21];[.13,.13,.1,.1,.065,.055,.04].forEach((r,i)=>{let a=o[i],s=t+.03+i*.045;for(let t of[-5,5]){let i=e.createOscillator(),o=e.createGain();i.type=`triangle`,i.frequency.value=220*2**(a/12),i.detune.value=t,o.gain.setValueAtTime(0,s),o.gain.linearRampToValueAtTime(r*.6,s+.03),o.gain.exponentialRampToValueAtTime(8e-4,s+1.5),i.connect(o).connect(n),i.start(s),i.stop(s+1.55)}}),setTimeout(()=>[n,r,a,i].forEach(e=>e.disconnect()),3500)}sequencia(e,t){if(this.ctx?.state!==`running`)return;let n=e=>(this.emRe?293.7:330)*2**([0,2,4,7,9,12,14,16,19,21,24][e]/12);this.sino(n(e-1),0,.15,.9),this.sino(n(e-1)/2,.01,.075,.7),this.sino(n(e-1)*1.5,.08,.05,.8),this.sopro(300,700+e*60,.3,.45,this.soprado),t&&([[10,.2],[8,.36],[7,.52],[5,.72],[3,.92],[5,1.2],[0,1.2]].forEach(([e,t])=>this.sino(n(e),t,.12,t>1?2.2:.8)),(this.emRe?[146.8,220,370]:[165,247,415]).forEach((e,t)=>this.sino(e,1.2+t*.03,.075,2.4)))}fagulha(e){if(this.ctx?.state!==`running`)return;let t=[0,2,4,7,9,12,14,16,19,21,24,26][e%12];this.sino((this.emRe?587.4:660)*2**(t/12),0,.035,.28)}respingo(e,t){let n=this.ctx;if(n?.state!==`running`)return;let r=n.currentTime,i=n.createStereoPanner();i.pan.value=e*.6,i.connect(this.geral);let a=(t?680:980)*(.88+Math.random()*.26),o=n.createOscillator();o.frequency.setValueAtTime(a,r),o.frequency.exponentialRampToValueAtTime(a*(t?1.9:.6),r+.1);let s=n.createGain();s.gain.setValueAtTime(0,r),s.gain.linearRampToValueAtTime(.11,r+.008),s.gain.exponentialRampToValueAtTime(.001,r+.24),o.connect(s).connect(i),o.start(r),o.stop(r+.26);let c=n.createBufferSource();c.buffer=this.macio;let l=n.createBiquadFilter();l.type=`lowpass`,l.frequency.value=700;let u=n.createGain();u.gain.setValueAtTime(0,r),u.gain.linearRampToValueAtTime(.3,r+.012),u.gain.exponentialRampToValueAtTime(.001,r+.2),c.connect(l).connect(u).connect(i),c.start(r,Math.random()*4),c.stop(r+.22)}chamado(e,t,n){let r=this.ctx;if(r?.state!==`running`)return;let i=r.currentTime,a=r.createStereoPanner();a.pan.value=e*.7;let o=r.createBiquadFilter();o.type=`lowpass`,o.frequency.value=1500+n*1500,o.connect(a).connect(this.geral);let s=(820+t*3%8*38)*(.97+Math.random()*.06),c=r.createOscillator();c.frequency.setValueAtTime(s,i),c.frequency.exponentialRampToValueAtTime(s*1.4,i+.1),c.frequency.exponentialRampToValueAtTime(s*.85,i+.3);let l=r.createGain();l.gain.setValueAtTime(0,i),l.gain.linearRampToValueAtTime(.085*n,i+.03),l.gain.exponentialRampToValueAtTime(8e-4,i+.3),c.connect(l).connect(o),c.start(i),c.stop(i+.32)}criarRuidoMacio(e){let t=e.sampleRate,n=t*5,r=Math.floor(t*.5),i=new Float32Array(n+r),[a,o,s]=[0,0,0];for(let e=0;e<i.length;e++){let t=Math.random()*2-1;a=.99765*a+t*.099,o=.963*o+t*.2965,s=.57*s+t*1.0527,i[e]=(a+o+s*.35)*.16}let c=e.createBuffer(1,n,t),l=c.getChannelData(0);for(let e=0;e<n;e++){let t=e<r?e/r:1;l[e]=e<r?i[e]*Math.sqrt(t)+i[n+e]*Math.sqrt(1-t):i[e]}return c}giro(e,t,n){let r=this.ctx,i=r.currentTime,a=.93+Math.random()*.14,o=r.createStereoPanner();o.pan.setValueAtTime(e,i),o.pan.linearRampToValueAtTime(t,i+.75),o.connect(this.soprado);let s=r.createOscillator(),c=r.createGain();s.frequency.setValueAtTime(100*a,i),s.frequency.exponentialRampToValueAtTime(185*a,i+.32),s.frequency.exponentialRampToValueAtTime(90*a,i+.75),c.gain.setValueAtTime(0,i),c.gain.linearRampToValueAtTime(.13*n,i+.25),c.gain.exponentialRampToValueAtTime(.001,i+.78),s.connect(c).connect(o),s.start(i),s.stop(i+.8);for(let[e,t,s,c,l]of[[0,720,.85,.15,.5],[.28,950,1,.15,.55],[.58,620,.35,.07,.34]]){let u=i+e,d=r.createBufferSource();d.buffer=this.macio;let f=r.createBiquadFilter();f.type=`bandpass`,f.Q.value=1.3,f.frequency.setValueAtTime(220*a,u),f.frequency.exponentialRampToValueAtTime(t*a,u+c),f.frequency.exponentialRampToValueAtTime(200*a,u+l);let p=r.createGain();p.gain.setValueAtTime(0,u),p.gain.linearRampToValueAtTime(s*n,u+c),p.gain.exponentialRampToValueAtTime(.001,u+l),d.connect(f).connect(p).connect(o),d.start(u,Math.random()*3),d.stop(u+l+.02)}}toqueNaAgua(e){let t=this.ctx,n=t.currentTime,r=t.createStereoPanner();r.pan.value=e,r.connect(this.leve);let i=t.createBufferSource();i.buffer=this.macio;let a=t.createBiquadFilter();a.type=`bandpass`,a.Q.value=.7,a.frequency.setValueAtTime(1100,n),a.frequency.exponentialRampToValueAtTime(420,n+.22);let o=t.createGain();o.gain.setValueAtTime(0,n),o.gain.linearRampToValueAtTime(.7,n+.012),o.gain.exponentialRampToValueAtTime(.001,n+.26),i.connect(a).connect(o).connect(r),i.start(n,Math.random()),i.stop(n+.28);let s=t.createOscillator(),c=t.createGain(),l=330+Math.random()*130;s.frequency.setValueAtTime(l,n),s.frequency.exponentialRampToValueAtTime(l*1.9,n+.07),c.gain.setValueAtTime(0,n),c.gain.linearRampToValueAtTime(.09,n+.008),c.gain.exponentialRampToValueAtTime(.001,n+.1),s.connect(c).connect(r),s.start(n),s.stop(n+.12)}lufada(e=1){let t=this.ctx,n=t.currentTime,r=e*(.88+Math.random()*.24),i=(this.antigo?1.3:1)*(.92+Math.random()*.16),a=.42+Math.random()*.06,o=t.createOscillator(),s=t.createGain();o.frequency.setValueAtTime(150*i,n),o.frequency.exponentialRampToValueAtTime(70*i,n+.26),s.gain.setValueAtTime(0,n),s.gain.linearRampToValueAtTime(.09*r,n+.05),s.gain.exponentialRampToValueAtTime(.001,n+.3),o.connect(s).connect(this.soprado),o.start(n),o.stop(n+.32);let c=(e,a,o,s,c,l,u)=>{let d=t.createBufferSource();d.buffer=this.macio;let f=t.createBiquadFilter();f.type=e,f.Q.value=a,f.frequency.setValueAtTime(o[0]*i,n),f.frequency.exponentialRampToValueAtTime(o[1]*i,n+c),f.frequency.exponentialRampToValueAtTime(o[2]*i,n+l);let p=t.createGain();p.gain.setValueAtTime(0,n),p.gain.linearRampToValueAtTime(s*r,n+c),p.gain.exponentialRampToValueAtTime(.001,n+l);let m=t.createStereoPanner();m.pan.value=u,d.connect(f).connect(p).connect(m).connect(this.soprado),d.start(n,Math.random()*4),d.stop(n+l+.02)};c(`lowpass`,1.2,[140,850,120],.46,.1,a,-.45),c(`lowpass`,1.2,[140,800,120],.46,.115,a+.03,.45),c(`bandpass`,1.4,[500,860,420],.42,.2,a+.12,0)}batida(e){let t=this.ctx,n=t.currentTime,r=.92+Math.random()*.16,i=t.createStereoPanner();i.pan.value=e,i.connect(this.geral);for(let[e,a,o,s]of[[150,52,.5,.34],[330,150,.2,.13]]){let c=t.createOscillator(),l=t.createGain();c.frequency.setValueAtTime(e*r,n),c.frequency.exponentialRampToValueAtTime(a*r,n+s*.7),l.gain.setValueAtTime(0,n),l.gain.linearRampToValueAtTime(o,n+.006),l.gain.exponentialRampToValueAtTime(.001,n+s),c.connect(l).connect(i),c.start(n),c.stop(n+s+.02)}for(let[e,a,o,s]of[[0,520,.75,.26],[.16,640,.26,.16],[.29,520,.18,.2]]){let c=n+e,l=t.createBufferSource();l.buffer=this.macio;let u=t.createBiquadFilter();u.type=`lowpass`,u.frequency.setValueAtTime(a*r,c),u.frequency.exponentialRampToValueAtTime(180,c+s);let d=t.createGain();d.gain.setValueAtTime(0,c),d.gain.linearRampToValueAtTime(o,c+.012),d.gain.exponentialRampToValueAtTime(.001,c+s),l.connect(u).connect(d).connect(i),l.start(c,Math.random()*3),l.stop(c+s+.02)}}nota(e,t=0,n=.18){this.sino(e,t,n,.6)}},oF=1800,sF=1024,cF=330,lF={agua:`#2c6873`,pedra:`#e2c3a6`,falesia:`#c2694a`,areia:`#f0dfae`,arco:`#f6e6d2`,contorno:`#2a2333`,circulo:`#ffc83d`},uF=class{raiz=document.createElement(`canvas`);tinta=this.raiz.getContext(`2d`);baia;constructor(e,t){this.raiz.className=`minimapa`,this.raiz.setAttribute(`role`,`img`),this.raiz.setAttribute(`aria-label`,`Minimapa`),e.prepend(this.raiz),this.baia=dF(t)}mostrar(e){this.raiz.hidden=!e}atualizar(e,t){if(this.raiz.hidden)return;let n=Math.round(this.raiz.clientWidth*Math.min(devicePixelRatio,2));if(!n)return;this.raiz.width!==n&&(this.raiz.width=this.raiz.height=n);let r=this.tinta,i=n/2,a=i/cF,{x:o,z:s}=e.posicao;if(r.setTransform(1,0,0,1,0,0),r.fillStyle=lF.agua,r.fillRect(0,0,n,n),r.translate(i,i),r.rotate(e.direcao),r.scale(a,a),r.drawImage(this.baia,-900-o,-900-s,oF,oF),r.setTransform(1,0,0,1,i,i),t.ligados){let n=t.esperado;for(let r of t.lista)!r.feito&&r!==n&&this.circulo(r.centro,e,a,i,!1);n&&this.circulo(n.centro,e,a,i,!0)}let c=n/150;r.beginPath(),r.moveTo(0,-9*c),r.lineTo(7*c,7*c),r.lineTo(0,3.5*c),r.lineTo(-7*c,7*c),r.closePath(),r.fillStyle=`#fff`,r.strokeStyle=lF.contorno,r.lineWidth=2*c,r.lineJoin=`round`,r.stroke(),r.fill()}circulo(e,t,n,r,i){let[a,o]=[(e.x-t.posicao.x)*n,(e.z-t.posicao.z)*n],[s,c]=[Math.cos(t.direcao),Math.sin(t.direcao)],[l,u]=[a*s-o*c,a*c+o*s],d=r*.86,f=Math.hypot(l,u);if(f>d){if(!i)return;[l,u]=[l/f*d,u/f*d]}let p=this.tinta;p.beginPath(),p.arc(l,u,r*(i?.09:.045),0,Math.PI*2),p.fillStyle=lF.circulo,p.strokeStyle=i?`#fff`:lF.contorno,p.lineWidth=r*(i?.035:.02),p.fill(),p.stroke()}};function dF(e){let t=document.createElement(`canvas`);t.width=t.height=sF;let n=t.getContext(`2d`);n.scale(sF/oF,sF/oF),n.translate(oF/2,oF/2),n.lineJoin=n.lineCap=`round`,n.strokeStyle=lF.contorno,n.lineWidth=5;let r=[...e.paredoes,...e.rochas].flatMap(t=>_y(t).map(n=>({pe:n,cor:t.areia?lF.areia:e.paredoes.includes(t)?lF.falesia:lF.pedra}))),i=e=>{n.beginPath(),e.forEach((e,t)=>t?n.lineTo(e.x,e.z):n.moveTo(e.x,e.z)),n.closePath()};for(let e of r)i(e.pe),n.stroke();for(let e of r)i(e.pe),n.fillStyle=e.cor,n.fill();for(let t of e.rochas){if(!t.nome.startsWith(`arco`))continue;let[e,r]=[t.meio(.12),t.meio(.88)];for(let[t,i]of[[lF.contorno,20],[lF.arco,12]])n.strokeStyle=t,n.lineWidth=i,n.beginPath(),n.moveTo(e.x,e.z),n.lineTo(r.x,r.z),n.stroke()}return t}var fF=class{afunda=0;nariz=0;sustenta=0;ritmo=0;ritmoNariz=0;antes={y:0,vy:0,inclinacao:0};passo(e,t){let{antes:n}=this,r=(e.posicao.y-n.y)/t,i=r-n.vy;e.tocouAgua<.06&&Math.abs(r)<90&&i>2&&e.solo<=0&&(this.ritmo=Math.max(-50,this.ritmo-i)),e.tocouAgua===0&&(this.nariz=Math.max(-.8,this.nariz+Math.min(0,n.inclinacao-e.inclinacao))),this.ritmo+=(-20*this.ritmo-100*this.afunda)*t,this.afunda=Math.min(0,this.afunda+this.ritmo*t),this.ritmoNariz+=(-16*this.ritmoNariz-64*this.nariz)*t,this.nariz=Math.min(0,this.nariz+this.ritmoNariz*t),this.sustenta=K(-this.afunda*.9,0,.9),n.y=e.posicao.y,n.vy=r,n.inclinacao=e.inclinacao}},[pF,mF]=[1.5,3],hF=class{segundos=0;forca=0;balanco={inclinacao:0,direcao:0,rolagem:0};tempos=[pF,mF];tempo=0;passo(e,t){let n=e.sacudida===0&&!e.voltando?q(-.4,-.65,e.inclinacao):0;this.segundos=n>.5?Math.min(this.tempos[1],this.segundos+t):Math.max(0,this.segundos-t*5);let r=n*q(this.tempos[0],this.tempos[1],this.segundos)*q(.1,.4,e.rapidez);this.forca=J(this.forca,r,r>this.forca?.12:.28,t),this.forca<.001&&r===0&&(this.forca=0);let i=this.tempo+=t,a=this.forca*(.65+.35*Math.sin(i*5.3)*Math.sin(i*2.1));this.balanco.inclinacao=a*(Math.sin(i*43)*.6+Math.sin(i*27.7)*.4),this.balanco.direcao=a*(Math.sin(i*37.3)*.6+Math.sin(i*23.1)*.4)*.8,this.balanco.rolagem=a*Math.sin(i*19.3)*.9}},gF=.015,_F={tempos:[.5,1.4],vezes:1.6},vF=6,yF=6,bF=13,xF=42,SF=.17,CF=class{aplicar(e,t){let{x:n,y:r,z:i}=t.posicao,[a,o]=[Math.sin(t.direcao),Math.cos(t.direcao)];e.position.set(n+o*vF+a*bF,r+yF,i-a*vF+o*bF),e.lookAt(n,r,i),e.fov=xF,e.rotation.y+=e.aspect>1?Math.atan(Math.tan(xF*Math.PI/360)*e.aspect*SF*2):0}},wF=new URL(`agua-com-vida-BiR3s-1c.mp3`,import.meta.url).href,TF=new URL(`agua-_5xo4ZIi.mp3`,import.meta.url).href,EF=new URL(`altivez-DzHkMR_z.mp3`,import.meta.url).href,eI=new URL(`base-B05MkhLk.mp3`,import.meta.url).href,tI=new URL(`caixa-BLNq1-ZD.mp3`,import.meta.url).href,nI=new URL(`chamada-OmP3e811.mp3`,import.meta.url).href,rI=new URL(`chegada-BeSf07_h.mp3`,import.meta.url).href,iI=new URL(`cordas-CNPNO_78.mp3`,import.meta.url).href,aI=new URL(`fecho-CwVRF5Ck.mp3`,import.meta.url).href,oI=new URL(`flauta-DmEPI1Tn.mp3`,import.meta.url).href,sI=new URL(`galope-Dfj6zvZG.mp3`,import.meta.url).href,cI=new URL(`grave-B_7pe_C_.mp3`,import.meta.url).href,lI=new URL(`mao-C9G55hAL.mp3`,import.meta.url).href,uI=new URL(`mergulho-na-agua-rarBPth9.mp3`,import.meta.url).href,dI=new URL(`pifano-Dwfn2ieY.mp3`,import.meta.url).href,fI=new URL(`rajada-Cc_MD5Ty.mp3`,import.meta.url).href,pI=new URL(`saida-da-agua-DkZ5hQD-.mp3`,import.meta.url).href,mI=new URL(`triangulo-1-C4y2qq9f.mp3`,import.meta.url).href,hI=new URL(`triangulo-2-BfzUMelH.mp3`,import.meta.url).href,gI=new URL(`triangulo-3-9l06clYf.mp3`,import.meta.url).href,_I=new URL(`triangulo-na-borda-CcPlVNH-.mp3`,import.meta.url).href,vI=new URL(`viola-CbNyLCf7.mp3`,import.meta.url).href,yI=new URL(`virada-C0Sc34R8.mp3`,import.meta.url).href,bI=new URL(`zabumba-B2317jc1.mp3`,import.meta.url).href,xI={calmaria:`Calmaria`,planar:`Planar`,alturas:`Alturas`,frenesi:`Frenesi`,frenesiMais:`Frenesi +`},SI=[`calmaria`,`planar`,`alturas`,`frenesi`,`frenesiMais`],CI=e=>e===`frenesi`||e===`frenesiMais`,wI=Object.keys(bP),TI=(e,t)=>e.dura>0&&t<e.desde+e.dura?e.de+(e.para-e.de)*Math.max(0,(t-e.desde)/e.dura):e.para,EI=class{novas=!0;momento=`calmaria`;motivo=`começo do voo`;proximo=null;feita=null;historia=[];respira=0;raspa=0;risco=0;recolhe=0;voo=0;volta=0;triangulos=0;somDoTriangulo=[0,0,0];desde=0;tunel=0;lento=0;alto=0;quieto=eF.calmaria.depoisDe;tocando=0;batidas=0;troca=eF.desce;pesos={calmaria:1,planar:0,alturas:0,frenesi:0,frenesiMais:0};rampas=Object.fromEntries(wI.map(e=>[e,{de:SP.calmaria[e]??0,para:SP.calmaria[e]??0,desde:0,dura:0}]));agora=0;menu=1;silencio=0;sorteio;constructor(e=Math.random){this.sorteio=e}passo(e,t,n){this.agora=t;let r=(e,t,r)=>e+Math.max(-n/r,Math.min(n/r,t-e));this.menu=r(this.menu,+!!e.parado,.8),this.silencio=r(this.silencio,+(this.respira>0&&!e.parado),this.respira>0?eF.respiro.some:.4);for(let e of SI)this.pesos[e]=r(this.pesos[e],+(e===this.momento),this.troca);if(e.parado){this.novas&&this.marcar(null);return}if(this.voo+=n,e.boostCheio&&(this.triangulos=Math.min(3,e.degrau??0)),this.somDoTriangulo=this.somDoTriangulo.map((e,t)=>r(e,+(t<this.triangulos),.3)),e.batidas!==this.batidas){let t=e.batidas<this.batidas;this.batidas=e.batidas,this.tunel=this.alto=0,t?this.ir(`calmaria`,`começo do voo`):(CI(this.momento)||this.proximo&&CI(this.proximo.para))&&this.ir(`planar`,`bateu`)}this.tunel=e.noTunel?this.tunel+n:0,this.lento=e.velocidade<eF.frenesi.abaixoDe?this.lento+n:0,this.alto=e.altura>eF.alturas.acimaDe?this.alto+n:0,this.quieto=e.raspando||e.naAgua||e.emJogo>0||e.velocidade>=eF.calmaria.abaixoDe?0:this.quieto+n;let[i,a]=this.querer(e);if(i===this.momento)this.marcar(null);else if(this.proximo?.para!==i){let e=CI(i)&&SI.indexOf(i)>SI.indexOf(this.momento),n=e&&!this.novas?vP:yP,r=(Math.floor(t/n+1e-6)+1)*n;this.novas&&!e&&r-t<EP.antes*.42857142857142855-.02&&(r+=yP),this.marcar({para:i,motivo:a,em:r,tipo:e?`sobe`:CI(this.momento)&&!CI(i)?`fecha`:`outra`})}if(this.proximo&&this.adiantar(this.proximo),this.proximo&&t>=this.proximo.em){let e=this.proximo;this.ir(e.para,e.motivo,e)}this.porCima(e,t,n),this.respirar(e,n)}pedido=null;querer(e){let t=this.momento,n=(this.voo-this.desde)/yP;if(e.boostCheio){let n=CI(t)||this.pedido||e.emSequencia;this.pedido=n?[`frenesiMais`,e.emSequencia&&!CI(t)?`boost cheio em sequência`:`boost cheio no Frenesi`]:[`frenesi`,`boost cheio`],t===`frenesiMais`&&(this.desde=this.voo,this.pedido=null)}if(this.pedido)return this.pedido;if(t===`frenesiMais`)return n<eF.frenesiMais.compassos?[t,``]:[`frenesi`,`passaram ${eF.frenesiMais.compassos} compassos`];if(t===`frenesi`)return n<eF.frenesi.compassos||this.lento<eF.frenesi.por?[t,``]:this.calmo(e,`${eF.frenesi.por} s abaixo de ${eF.frenesi.abaixoDe} m/s`);if(this.tunel>eF.frenesi.tunel){let e=[`frenesi`,`túnel de vento`];return this.novas&&(this.pedido=e),e}return n<eF.minimo?[t,``]:this.calmo(e)}calmo(e,t){let{alturas:n,calmaria:r}=eF;return this.alto>n.por||this.momento===`alturas`&&e.altura>=n.saiAbaixoDe?[`alturas`,`acima de ${n.acimaDe} m`]:this.quieto>=r.depoisDe?[`calmaria`,`${r.depoisDe} s de voo calmo`]:t?[`planar`,t]:this.momento===`alturas`?[`planar`,`abaixo de ${n.saiAbaixoDe} m`]:[`planar`,e.raspando?`raspou`:e.naAgua?`rente à água ou à areia`:e.emJogo>0?`pontos em jogo`:`ganhou velocidade`]}marcar(e){if(this.proximo&&this.adiantou)for(let e of wI)this.andar(e,SP[this.momento][e]??0,EP.desiste);this.adiantou=!1,this.proximo=e}adiantou=!1;andar(e,t,n,r=this.agora){let i=this.rampas[e];i.para!==t&&(this.rampas[e]={de:TI(i,this.agora),para:t,desde:r,dura:n})}adiantar({para:e,em:t,tipo:n}){if(!(!this.novas||this.adiantou||CI(e)||this.agora<t-EP.antes*.42857142857142855)){this.adiantou=!0;for(let t of wI){let r=SP[e][t]??0;r>(SP[this.momento][t]??0)&&!EP.deUmaVez.includes(t)&&this.andar(t,r,n===`fecha`?EP.descer.entra:EP.calmas.entra)}}}demora(e,t,n){if(!n)return eF.desce;let r=EP.deUmaVez.includes(e);return CI(t)?n.tipo===`sobe`?r?EP.subir.deUmaVez:EP.subir.resto:r?EP.descer.deUmaVez:EP.subir.resto:n.tipo===`outra`?(SP[t][e]??0)>(SP[this.momento][e]??0)?EP.calmas.entra:EP.calmas.sai:r?EP.descer.deUmaVez:e===`altivez`?EP.descer.altivez:EP.descer.resto}ir(e,t,n){for(let t of wI)this.andar(t,SP[e][t]??0,this.demora(t,e,n),n?.em);this.adiantou=!1,this.feita=n??null,this.novas&&CI(e)&&(this.silencio=0),this.proximo=this.pedido=null,e!==this.momento&&(this.troca=SI.indexOf(e)>SI.indexOf(this.momento)?eF.sobe:eF.desce),this.momento=e,this.motivo=t,this.desde=this.voo,CI(e)&&(this.respira=0),this.historia.unshift({para:e,motivo:t,quando:this.voo}),this.historia.length=Math.min(4,this.historia.length)}porCima(e,t,n){let r=(e,t,r,i)=>e+Math.max(-n/i,Math.min(n/r,t-e));this.raspa=r(this.raspa,e.raspando?e.carga:e.naAgua?e.carga*eF.raspar.naAgua:0,.15,eF.raspar.some);let i=e.emJogo>0&&e.multiplicador>=eF.risco.multiplicador||e.circulo>=eF.risco.circulo;this.risco=r(this.risco,+!!i,.8,1.5),e.mergulho>=this.recolhe?(this.recolhe=e.mergulho,this.volta=0):(e.mergulho<.5*this.recolhe||this.volta)&&(this.volta||=(Math.floor(t/vP)+1)*vP,t>=this.volta&&(this.recolhe=Math.max(e.mergulho,this.recolhe-n/.12)),this.recolhe<=e.mergulho&&(this.volta=0))}respirar(e,t){if(this.respira>0){if(this.respira-=t,this.respira>0)return;this.respira=this.tocando=0,this.quieto=eF.calmaria.depoisDe,this.ir(`calmaria`,`fim do respiro`);return}if(this.tocando+=t,this.tocando<eF.respiro.depoisDe||CI(this.momento)||this.proximo||e.raspando||e.naAgua||e.emJogo>0||e.circulo>=eF.risco.circulo)return;let[n,r]=eF.respiro.dura;this.tocando=0,this.respira=n+(r-n)*this.sorteio()}get frenesi(){return Math.max(this.pesos.frenesi,this.pesos.frenesiMais)*(1-this.menu)}volume(e,t){let{raspar:n,risco:r,mergulho:i}=eF,a=0,o=0;for(let t of SI)a+=this.pesos[t],o+=this.pesos[t]*(SP[t][e]??0);return o/=a||1,this.novas&&(o=t?SP[t][e]??0:TI(this.rampas[e],this.agora)),(e===`mao`||e===`cordas`)&&(o=Math.max(o,n[e]*this.raspa)),e.startsWith(`triangulo`)&&(o*=this.somDoTriangulo[Number(e.at(-1))-1]),e===`grave`&&(o=Math.max(o,r.grave*this.risco)),o*=1-(1-i.resta)*this.recolhe,e===`grave`&&(o=Math.max(o,i.grave*this.recolhe)),o*(1-this.menu)*(t&&CI(t)?1:1-this.silencio)+(SP.calmaria[e]??0)*eF.menu*this.menu}explicar(e,t){let n=[`${t?`Pausa: Calmaria baixa. Em voo:`:`Música:`} ${this.respira>0?`silêncio, faltam ${Math.ceil(this.respira)} s`:xI[this.momento]}`,`por quê: ${this.respira>0?`respiro depois de 3 minutos`:this.motivo}`],r=[this.raspa>.02&&`raspar ${Math.round(this.raspa*100)}%`,this.risco>.05&&`risco`,this.recolhe>.05&&`mergulho longo`].filter(Boolean);r.length&&n.push(`por cima: ${r.join(`, `)}`),this.proximo&&n.push(`vem aí: ${xI[this.proximo.para]} em ${Math.max(0,this.proximo.em-e).toFixed(1)} s`);let i=this.historia[1];return i&&n.push(`antes: ${xI[i.para]} (${i.motivo})`),n.join(`
`)}},eL=class{agua=0;vida=0;resto=1;estado=`fora`;chegada=0;desde=0;pausou=!1;espera=!1;calou=!1;passo(e,t,n,r){let i=[];if(e.dentro||(this.espera=!1),t)this.estado!==`fora`&&(this.pausou=this.estado===`dentro`,this.estado=`fora`,i.push({tipo:`cancela`,em:n}));else{if(this.estado===`fora`&&e.dentro&&!this.espera&&(this.estado=`dentro`,this.desde=n,i.push({tipo:this.pausou?`volta`:`entra`,em:n})),this.pausou=!1,this.estado===`dentro`){let t=e.dentro?e.falta===null?1/0:n+e.falta:n,a=Math.ceil(t/yP-1e-6)*yP;a-n<=1.7142857142857142+r/2&&(this.estado=`saindo`,this.chegada=a,i.push({tipo:`sai`,em:a}))}else this.estado===`saindo`&&n>=this.chegada&&(this.estado=`fora`,this.espera=e.dentro);e.silencio&&!this.calou&&i.push({tipo:`triangulo`,em:n+yP/2}),this.calou=e.silencio}let a=(e,t,n,i)=>e+Math.max(-r/i,Math.min(r/n,t-e)),o=this.estado!==`fora`,s=t?TP.cancela:TP.some,c=o&&n-this.desde>1.7142857142857142;return this.vida=a(this.vida,+!!c,yP,s),this.agua=a(this.agua,o?1-(1-TP.baseComVida)*!!c:0,o&&this.agua>TP.baseComVida?yP:TP.entra,s),this.resto=o?a(this.resto,0,1,TP.resto):t?a(this.resto,1,TP.cancela,1):1,i}},tL=Object.assign({"../sons/trilha/agua-com-vida.mp3":wF,"../sons/trilha/agua.mp3":TF,"../sons/trilha/altivez.mp3":EF,"../sons/trilha/base.mp3":eI,"../sons/trilha/caixa.mp3":tI,"../sons/trilha/chamada.mp3":nI,"../sons/trilha/chegada.mp3":rI,"../sons/trilha/cordas.mp3":iI,"../sons/trilha/fecho.mp3":aI,"../sons/trilha/flauta.mp3":oI,"../sons/trilha/galope.mp3":sI,"../sons/trilha/grave.mp3":cI,"../sons/trilha/mao.mp3":lI,"../sons/trilha/mergulho-na-agua.mp3":uI,"../sons/trilha/pifano.mp3":dI,"../sons/trilha/rajada.mp3":fI,"../sons/trilha/saida-da-agua.mp3":pI,"../sons/trilha/triangulo-1.mp3":mI,"../sons/trilha/triangulo-2.mp3":hI,"../sons/trilha/triangulo-3.mp3":gI,"../sons/trilha/triangulo-na-borda.mp3":_I,"../sons/trilha/viola.mp3":vI,"../sons/trilha/virada.mp3":yI,"../sons/trilha/zabumba.mp3":bI}),nL=Object.keys(bP),rL=.2,iL=class{momentos=new EI;agua=new eL;naPista=!1;daAgua=[];volume=1;ligou=!1;ctx=null;vozes=new Map;pedidas=new Set;toques=new Map;preparo=null;daVolta=null;fila=Promise.resolve();vez=0;inicio=0;relogio=0;soma;abafa;abre;saida;nivel=0;abriu={para:1,ate:0};antes={batidas:0,toques:0,carga:0};visor=document.createElement(`div`);constructor(e){this.visor.className=`visor-musica`,this.visor.hidden=!0,e.append(this.visor),document.addEventListener(`visibilitychange`,()=>this.nivelar())}set mostrar(e){this.visor.hidden=!e}get ligada(){return this.ligou&&this.volume>0}set ligada(e){if(e!==this.ligou){if(this.ligou=e,this.vez++,e)this.carregar();else{for(let e of this.vozes.values())e.fonte?.stop(),e.ganho.disconnect();this.vozes.clear(),this.toques.clear(),this.preparo=this.daVolta=null,this.pedidas.clear()}}}get memoria(){let e=0;for(let t of[...[...this.vozes.values()].map(e=>e.som),...this.toques.values()])e+=t.length*t.numberOfChannels*4;return e/1e6}conectar(e,t){this.ctx=e,this.soma=e.createGain(),this.abafa=e.createBiquadFilter(),this.abafa.type=`lowpass`,this.abafa.frequency.value=aL,this.abafa.Q.value=.3,this.abre=e.createGain(),this.saida=e.createGain(),this.saida.gain.value=0,this.soma.connect(this.abafa).connect(this.abre).connect(this.saida).connect(t),this.nivelar(),this.carregar()}nivelar(){let e=document.hidden?0:this.volume*eF.geral;this.ctx&&e!==this.nivel&&(this.nivel=e,this.saida.gain.setTargetAtTime(e,this.ctx.currentTime,.08))}carregar(){if(!this.ligou||!this.ctx)return;let e=this.vez;setTimeout(()=>{if(e===this.vez){for(let e of nL)!bP[e].sohNoFrenesi&&!bP[e].soNaPista&&this.pedir(e);for(let e of Object.keys(CP))wP.includes(e)||this.pedir(e);this.naPista&&this.carregarPista()}},eF.espera*1e3)}entrarNaPista(e){if(this.naPista=e,!e||!this.ligou||!this.ctx)return;let t=this.vez;setTimeout(()=>t===this.vez&&this.naPista&&this.carregarPista(),eF.espera*1e3)}carregarPista(){for(let e of wP)this.pedir(e);for(let e of nL)bP[e].soNaPista&&this.pedir(e)}pedir(e){if(this.pedidas.has(e))return;this.pedidas.add(e);let t=this.vez;this.fila=this.fila.then(async()=>{if(t!==this.vez)return;let n=await fetch(tL[`../sons/trilha/${e}.mp3`]);if(!n.ok)throw Error(e);let r=e in CP,i=await oL(await n.arrayBuffer(),this.ctx,r?void 0:bP[e].corte);t===this.vez&&(r?this.toques.set(e,i):this.receber(e,i))}).catch(()=>{})}receber(e,t){let n=this.ctx,r=n.createGain();r.gain.value=0,r.connect(this.soma),this.vozes.size||(this.inicio=n.currentTime-this.relogio),this.vozes.set(e,{som:t,ganho:r,fonte:null,calada:0,alvo:0,presa:0})}tocar(e,t){let n=this.ctx,r=bP[e].compassos*yP,i=n.currentTime+.03,a=n.createBufferSource();a.buffer=t.som,a.loop=!0,a.loopStart=xP,a.loopEnd=xP+r,a.connect(t.ganho),a.start(i,xP+(i-this.inicio)%r),t.fonte=a}soltar(e,t,n=0,r=CP[e],i=!1){let a=this.toques.get(e);if(!a)return null;let o=this.ctx,s=o.createGain(),c=o.createBufferSource();return c.buffer=a,s.gain.value=r,c.connect(s).connect(i?this.abre:this.soma),c.onended=()=>s.disconnect(),c.start(Math.max(o.currentTime,t),n),{fonte:c,ganho:s}}calar({fonte:e,ganho:t}){let n=this.ctx.currentTime;t.gain.setTargetAtTime(0,n,.03),e.stop(n+.15)}preparar(){let{momentos:e,relogio:t}=this,n=e.novas&&this.agua.estado===`fora`?e.proximo:null;if(this.preparo&&this.preparo.troca!==n){if(e.feita!==this.preparo.troca){this.preparo.tiros.forEach(e=>this.calar(e));let e=this.ctx.currentTime;for(let t of this.vozes.values())t.presa>e&&(t.ganho.gain.cancelScheduledValues(e),t.presa=0,t.alvo=NaN)}this.preparo=null}if(!n)return;let r=n.em-t;if(this.preparo||(this.preparo={troca:n,tiros:[],marcada:!1},n.tipo===`sobe`&&r>=EP.viradaMinima&&this.guardar(this.soltar(`virada`,0,yP-r))),this.preparo.marcada||r>rL||r<=0)return;this.preparo.marcada=!0;let i=this.inicio+n.em;if(n.tipo!==`outra`)this.guardar(this.soltar(n.tipo===`sobe`?`chegada`:`fecho`,i));else if(!n.para.startsWith(`frenesi`))return;let a=n.tipo===`sobe`?EP.subir.deUmaVez:EP.descer.deUmaVez;for(let t of EP.deUmaVez){let r=this.vozes.get(t);if(!r)continue;let o=e.volume(t,n.para);o>0&&!r.fonte&&this.tocar(t,r),r.calada=0,r.ganho.gain.setValueAtTime(r.alvo||0,i),r.ganho.gain.linearRampToValueAtTime(o,i+a),r.alvo=o,r.presa=i+a}}guardar(e){e&&this.preparo.tiros.push(e)}voltarDoMergulho(){let{volta:e,recolhe:t,novas:n,respira:r,proximo:i}=this.momentos;this.daVolta&&this.daVolta.em!==e&&((e||this.relogio<this.daVolta.em)&&this.daVolta.tiro&&this.calar(this.daVolta.tiro),this.daVolta=null),this.agua.estado===`fora`&&i?.tipo!==`sobe`&&(!n||!e||this.daVolta||t<EP.mergulho||r>0||this.relogio>e||(this.daVolta={em:e,tiro:this.soltar(`chegada`,this.inicio+e)}))}get frenesi(){return this.ligada&&this.vozes.size?this.momentos.frenesi:0}abrirEspaco(e){if(!this.ctx)return;let[t,n]=eF.espaco[e],r=this.ctx.currentTime;if(r<this.abriu.ate&&this.abriu.para<t)return;this.abriu={para:t,ate:r+n};let i=this.abre.gain;i.cancelScheduledValues(r),i.setTargetAtTime(t,r,.025),i.setTargetAtTime(1,r+n,.18)}abafar({hz:e,por:t}){if(!this.ctx)return;let n=this.ctx.currentTime,r=this.abafa.frequency;r.cancelScheduledValues(n),r.setValueAtTime(e,n),r.setValueAtTime(e,n+t),r.exponentialRampToValueAtTime(aL,n+t+yP)}molhar(e,t,n,r){let i=!1,{ctx:a,relogio:o}=this,s=this.agua.passo(e??{dentro:!1,falta:null,silencio:!1},t,o,r);for(let{tipo:e,em:t}of s){if(e===`sai`&&(i=n>TP.frenesiAcimaDe),!a||a.state!==`running`)continue;let r=a.currentTime,o=this.abafa.frequency,s=this.inicio+t,c=e=>e&&this.daAgua.push(e);if(e===`entra`||e===`volta`)this.daAgua=[],e===`entra`&&this.soltar(`mergulho-na-agua`,0,0,void 0,!0),o.cancelScheduledValues(r),o.setTargetAtTime(TP.abafa[0],r,.03),o.setValueAtTime(TP.abafa[0],r+.2),o.exponentialRampToValueAtTime(TP.abafa[1],r+TP.abre);else if(e===`sai`){let e=s-r;e>=TP.minimo&&(c(this.soltar(`virada`,0,Math.max(0,yP-e),TP.virada)),c(this.soltar(`saida-da-agua`,0,Math.max(0,yP-e)))),c(this.soltar(`chegada`,s,0,TP.chegada));let t=o.value;o.cancelScheduledValues(r),o.setValueAtTime(t,r),o.exponentialRampToValueAtTime(aL,Math.max(s,r+.05))}else e===`triangulo`?this.daAgua.push(...[this.soltar(`triangulo-na-borda`,s)].filter(e=>e!==null)):(this.daAgua.forEach(e=>this.calar(e)),this.daAgua=[],o.cancelScheduledValues(r),o.setTargetAtTime(aL,r,TP.cancela/3))}return i}passo(e,t){if(!this.ligou){this.visor.hidden||this.escrever(`Música desligada`);return}let{ctx:n,momentos:r,antes:i}=this,a=n?.state===`running`&&this.vozes.size>0;this.relogio=a?n.currentTime-this.inicio:this.relogio+t;let o=this.molhar(e.mar,e.parado,e.velocidade,t),s=this.agua.estado!==`fora`;if(r.passo(o?{...e,boostCheio:!0,degrau:0}:s?{...e,naAgua:!0}:e,this.relogio,t),e.batidas>i.batidas?this.abafar(eF.batida):e.toquesAgua>i.toques&&this.abafar(eF.agua),e.carga>=1&&i.carga<1?this.abrirEspaco(`barraCheia`):e.carga<1&&e.carga>i.carga&&Math.floor(e.carga*5)>Math.floor(i.carga*5)&&this.abrirEspaco(`barraDegrau`),i.batidas=e.batidas,i.toques=e.toquesAgua,i.carga=e.carga,this.visor.hidden||this.escrever((s?`Água por cima. Fora dela:
`:``)+r.explicar(this.relogio,e.parado)+(this.vozes.size?``:`
(carregando)`)),a){if(this.nivelar(),this.preparar(),this.voltarDoMergulho(),r.momento.startsWith(`frenesi`)||r.proximo?.para.startsWith(`frenesi`))for(let e of nL)bP[e].soNaPista||this.pedir(e);for(let[e,i]of this.vozes){if(i.presa>n.currentTime)continue;let a=r.volume(e),o=e===`agua`?this.agua.agua:e===`agua-com-vida`?this.agua.vida:a*this.agua.resto;o>.002||this.agua.estado===`saindo`&&a>.002?(i.calada=0,i.fonte||this.tocar(e,i)):i.fonte&&(i.calada+=t)>1&&(i.fonte.stop(),i.fonte.disconnect(),i.fonte=null),(!(Math.abs(o-i.alvo)<=.004)||o===0&&i.alvo!==0)&&(i.ganho.gain.setTargetAtTime(o,n.currentTime,.03),i.alvo=o)}}}escrever(e){this.visor.textContent!==e&&(this.visor.textContent=e)}},aL=11e3;async function oL(e,t,n){let r=await new OfflineAudioContext(1,1,eF.taxa).decodeAudioData(e.slice(0)).catch(()=>t.decodeAudioData(e));if(!n)return r;let i=new OfflineAudioContext(r.numberOfChannels,r.length,r.sampleRate),a=i.createBufferSource(),o=i.createBiquadFilter();return a.buffer=r,o.type=`lowpass`,o.frequency.value=n,o.Q.value=.5,a.connect(o).connect(i.destination),a.start(),i.startRendering()}var sL=class{raiz=document.createElement(`button`);texto=document.createElement(`span`);dica=document.createElement(`small`);medidas=new Map;volta=0;extra=()=>``;desde=0;antes=0;quantos=0;pior=0;segundos=[];nome=``;constructor(e){this.raiz.className=`quadros`,this.raiz.type=`button`,this.raiz.hidden=!0,this.dica.textContent=`toque para copiar`,this.raiz.append(this.texto,this.dica),this.raiz.addEventListener(`click`,()=>this.copiar()),e.append(this.raiz)}mostrar(e,t){(this.raiz.hidden===e||t!==this.nome)&&this.zerar(),this.raiz.hidden=!e,this.nome=t}zerar(){this.desde=this.antes=this.quantos=this.pior=0,this.segundos=[],this.texto.textContent=`medindo…`}async copiar(){this.raiz.blur();let e=`Tela ${innerWidth}x${innerHeight}, densidade ${Math.round(devicePixelRatio*100)/100}
${this.extra()}
${navigator.userAgent}`,t=this.medidas.size?[...this.medidas.values(),e].join(`

`):``,n=!1;if(t)try{await navigator.clipboard.writeText(t),n=!0}catch{let e=document.createElement(`textarea`);e.value=t,e.style.cssText=`position:fixed;opacity:0`,document.body.append(e),e.select(),n=document.execCommand(`copy`),e.remove()}this.dica.textContent=n?`✓ copiado`:t?`não deu para copiar`:`espere medir um pouco`,clearTimeout(this.volta),this.volta=window.setTimeout(()=>this.dica.textContent=`toque para copiar`,1800)}contar(e){if(this.raiz.hidden)return;if(!this.antes||e-this.antes>1e3){this.desde=this.antes=e,this.quantos=this.pior=0;return}this.quantos++,this.pior=Math.max(this.pior,e-this.antes),this.antes=e;let t=e-this.desde;if(t<1e3)return;this.segundos.push({media:this.quantos*1e3/t,pior:this.pior}),this.segundos.length>30&&this.segundos.shift(),this.desde=e,this.quantos=this.pior=0;let n=this.segundos,r=n.reduce((e,t)=>e+t.media,0)/n.length,i=Math.min(...n.map(e=>e.media)),a=`${this.nome}: ${Math.round(n[n.length-1].media)} quadros/s
média ${Math.round(r)}, menor ${Math.round(i)} (${n.length} s)
maior engasgo ${Math.round(Math.max(...n.map(e=>e.pior)))} ms`;this.texto.textContent=a,this.medidas.set(this.nome,a)}},cL=document.querySelector(`#cena`),lL=document.querySelector(`#interface`),uL=matchMedia(`(pointer: coarse)`).matches,dL=new E0({canvas:cL,antialias:!1,powerPreference:`high-performance`}),fL=new ir,pL=new wf(62,1,.5,3200);pL.rotation.order=`YXZ`;var Q=function(){let e={ajustes:{...ev},ajudas:{...bv},cimaSobe:!1,batidaFirme:!1,circulos:!0,vento:!0,circulosMaiores:!1,perdoes:1,atracao:!1,desvio:!1,grudar:!0,colchao:!0,areia:!0,ritmo:1,linhas:1,reduzir:!1,tremor:!0,abertura:!0,som:1,musica:!0,volumeMusica:.7,verMusica:!1,trocasNovas:!0,vibrar:1,qualidade:`auto`,nivel:0,telaDeitada:!0,fera:`harpia`,asas:`organico`,minimapa:!0,numeros:!1,direita:!0,quadros:!1,reflexo:!0,dicas:[],dicasTodas:!1,teclas:structuredClone(iM),controle:structuredClone(aM)};try{let t=JSON.parse(localStorage.getItem(_N)??`{}`);for(let n of Object.keys(ev))Number.isFinite(t.ajustes?.[n])&&(e.ajustes[n]=t.ajustes[n]);for(let n of[`asas`,`freio`,`camera`])e.ajudas[n]=t.ajudas?.[n]===!0;e.ajudas.giro=t.ajudas?.giro??(e.ajudas.asas&&e.ajudas.freio&&e.ajudas.camera);for(let n of[`cimaSobe`,`batidaFirme`,`circulosMaiores`,`atracao`,`desvio`,`grudar`,`colchao`,`areia`,`reduzir`,`tremor`,`abertura`,`telaDeitada`,`minimapa`,`numeros`,`direita`,`quadros`,`reflexo`,`musica`,`verMusica`,`trocasNovas`,`dicasTodas`])typeof t[n]==`boolean`&&(e[n]=t[n]);if(t.versao>=2)for(let n of[`circulos`,`vento`])typeof t[n]==`boolean`&&(e[n]=t[n]);typeof t.asas==`string`&&Object.hasOwn(_k,t.asas)&&(t.versao>=3||t.asas!==`atual`)&&(e.asas=t.asas),wN.includes(t.perdoes)?e.perdoes=t.perdoes:e.ajudas.asas&&e.ajudas.freio&&e.ajudas.camera&&e.ajudas.giro&&TN(e,xv),vN.includes(t.ritmo)&&(e.ritmo=t.ritmo),yN.includes(t.linhas)&&(e.linhas=t.linhas),bN.includes(t.som)&&(e.som=t.som),CN.includes(t.qualidade)&&(e.qualidade=t.qualidade),Number.isInteger(t.nivel)&&t.nivel>=0&&t.nivel<=uN&&(e.nivel=t.nivel),xN.includes(t.volumeMusica)&&(e.volumeMusica=t.volumeMusica),SN.includes(t.vibrar)&&(e.vibrar=t.vibrar),Array.isArray(t.dicas)&&(e.dicas=pM.filter(e=>t.dicas.includes(e))),EN(e.teclas,t.teclas,`string`),EN(e.controle,t.controle,`number`)}catch{}return e}(),mL=new gN;mL.nivel=Q.nivel;var hL=function(){let e=[],t=[],n=[],r=1,i=[],a=[];s2.length=0;let o=y2(),s=e=>o.map(([t,n,r],i)=>{let[a,s]=[o[Math.max(0,i-1)],o[Math.min(o.length-1,i+1)]],c=Math.hypot(s[0]-a[0],s[1]-a[1]),l=r/2+27;return{p:[t-(s[1]-a[1])/c*l*e,n+(s[0]-a[0])/c*l*e],z:n,i}}),[c,l]=[s(-1),s(1)],u=e=>e.filter((t,n)=>n%4==0||n===e.length-1).map(e=>e.p),d=e=>e.p[1];i.push(oy(`cânion oeste 1`,u(c.slice(2,21)),22,96,3),oy(`cânion oeste 2`,u(c.slice(20)),22,108,5),oy(`cânion leste 1`,u(l.filter(e=>d(e)>xy[1]+0&&e.i>1)),21,84,1),oy(`cânion leste 2`,u(l.filter(e=>d(e)<+xy[0])),21,92,7)),a.push(sy(`arco da boca`,...Cy,20,0,1.3)),i.push(oy(`anfiteatro sul`,[[-486,-218],[-552,-258],[-586,-318],[-590,-354]],28,128,2),oy(`anfiteatro norte`,[[-588,-415],[-562,-464],[-490,-494],[-420,-484],[-378,-430]],28,138,4),oy(`teto da caverna`,[[-582,-318],[-592,-362],[-592,-408],[-566,-454]],27,126,6,l2.altura-2,[.5,15,15]),oy(`caverna sul`,[[-566,-326],[-602,-324],[-634,-309]],23,104,8),oy(`caverna norte`,[[-560,-444],[-600,-432],[-634,-414]],24,114,9),oy(`teto do fundo`,[[-606,-300],[-616,-366],[-603,-440]],22,108,10,l2.altura)),[[-616,51,-336,17,16],[-615,52,-392,17,15],[-594,49,-404,16,12],[-590,50,-352,15,12]].forEach(([e,t,n,r,a],o)=>i.push({...iy({nome:`canto da caverna `+(o+1),centro:[e,t,n],meio:[r,a,r*.9],giro:o*1.4,tombo:[.2-o%3*.2,.15],quina:2.6,semente:o*2.7}),falesia:!0})),[...[[6,-1,9,11],[13,1,8,9],[23,-1,10,13],[27,1,8,9],[33,-1,9,12],[37,1,11,14]].map(([e,t,n,r])=>{let[i,a,s]=[o[e-1],o[e+1],o[e]],c=Math.hypot(a[0]-i[0],a[1]-i[1]),l=(s[2]/2+4)*t;return[s[0]-(a[1]-i[1])/c*l,s[1]+(a[0]-i[0])/c*l,n,r]}),[-306,47,10,9],[-298,10,12,12],[-283,27,7,6]].forEach(([e,t,n,r],a)=>i.push({...iy({nome:`bloco caído `+(a+1),centro:[e,r*.2,t],meio:[n,r*.8,n*.78],giro:a*2.3,tombo:[.14,-.2+a%3*.15],quina:3.4,semente:a*1.7}),falesia:!0})),a.push(ty({nome:`pedra-mãe corpo`,x:112,z:-240,largura:138,fundo:82,altura:204,giro:.04,semente:2.6,afina:.2,pende:[2,0],ombros:[[0,.62,.2],[3.1,.7,.16]],fendas:[[1.25,.1,.22],[1.75,.08,.16],[2.3,.1,.18],[.75,.1,.2],[4.3,.12,.2],[5.1,.1,.18]]}),ty({nome:`pedra-mãe pico alto`,x:30,z:-256,largura:82,fundo:74,altura:292,corte:[2.6,.55],giro:.1,semente:1.4,afina:.22,pende:[4,4],ombros:[[3,.78,.28],[1.5,.66,.3],[-1.5,.8,.26]],fendas:[[1.2,.14,.2],[2.3,.12,.18],[4.4,.16,.2]]}),ty({nome:`pedra-mãe pico baixo`,x:208,z:-226,largura:74,fundo:68,altura:256,corte:[.7,.6],giro:-.15,semente:4.1,afina:.24,pende:[2,-4],ombros:[[Math.PI,.9,.2],[.2,.74,.3],[1.6,.8,.24],[-1.5,.62,.3]],fendas:[[1.9,.15,.22],[.9,.12,.18],[5,.16,.2]]}),ty({nome:`pedra-mãe ombro`,x:-22,z:-206,largura:60,fundo:56,altura:142,corte:[2.8,.6],giro:.5,semente:6.3,afina:.26,pende:[-6,0],ombros:[[2.6,.66,.34]],fendas:[[1.5,.2,.22],[3.9,.16,.18]]}),sy(`arco entre os picos`,Ty.arco[0],Ty.arco[1],0,Ty.vao,Ty.livre,12,Ty.base,2.2)),Ey.forEach(([e,t,n,r],i)=>{a.push(...b2(`poente `+(i+1),e,t,n,r,11+i));for(let[r,[o,s,c,l]]of[[1.1+i*.5,.62,15,13],[1.75+i*.5,.7,10,8],[2.9-i*.3,.6,12,11]].entries())a.push(x2(`poente ${i+1} caída ${r+1}`,e+Math.cos(o)*n*s,t+Math.sin(o)*n*s,c,l,i*2.3+r))}),a.push(ty({nome:`poente 5 calço`,x:512,z:-590,largura:27,fundo:30,altura:96,giro:.8,semente:3.4,afina:.3,corte:[.4,.6],ombros:[[0,.6,.3]],fendas:[[1.4,.16,.2]]})),a.push(ty({nome:`poente 3 calço`,x:58,z:-583,largura:30,fundo:25,altura:104,giro:.3,semente:5.2,afina:.3,corte:[1.9,.6],ombros:[[1.2,.62,.3]],fendas:[[2.4,.16,.2]]})),e2.forEach(([e,t,n,r],i)=>a.push(...b2(`borda `+(i+1),e,t,n,r,23+i))),t2.forEach(([e,t,n,r],i)=>a.push(...ay(`empilhada `+`abcdef`[i],e,t,n/2,r,i*1.3))),Sy.forEach((e,t)=>{a.push(sy(`arco `+(t+1),...e,16,0,1+t*2,1));let n=-e[2]*p2;for(let[r,[i,o,s,c]]of[[-1,24,13,12],[-1.12,-20,9,8],[1,-23,11,10]].entries()){let l=i*(e[3]/2+38);a.push(x2(`pé do arco ${t+1} ${r+1}`,e[0]+l*Math.cos(n)+o*Math.sin(n),e[1]-l*Math.sin(n)+o*Math.cos(n),s,c,t*3+r))}}),a.push(sy(`arco das lajes`,...wy,8,0,3)),n2.forEach(([e,t,n,r],i)=>a.push(iy({nome:`baixa `+(i+1),centro:[e,r*.25,t],meio:[n/2,r*.78,n*.42],giro:i*1.9,tombo:[.06,-.08],quina:2.6,semente:i*2.1,verde:r>11}))),r2.forEach(([e,t,n,r],i)=>a.push(ny(`laje `+(i+1),e,t,n/2,n*.4,r,i*1.7,i))),a.push(ny(`mirante`,590,-130,65,58,62,2.4,.4),ny(`mirante degrau 1`,548,-84,42,34,37,.9,.7),ny(`mirante degrau 2`,520,-132,27,31,19,4.4,.2),x2(`mirante caída 1`,506,-84,12,11,1),x2(`mirante caída 2`,575,-52,10,8,4.2),x2(`mirante caída 3`,556,-190,14,13,6.1)),a.push(ny(`carnaúbas oeste`,-90,400,36,32,38,.7,.3),ny(`carnaúbas leste`,90,398,38,33,36,3.2,1.1));let f=ry(`dunas`,...i2);a.push(f);let p=ry(`enseada`,...a2);a.push(p),a.push(ty({nome:`fenda norte`,x:548,z:-450,largura:62,fundo:58,altura:150,giro:.8,semente:7,corte:[2.4,.6],ombros:[[2.4,.6,.35]],fendas:[[1,.2,.2],[3,.15,.2]]}),ty({nome:`fenda sul`,x:634,z:-308,largura:66,fundo:56,altura:172,giro:.6,semente:9,corte:[.4,.6],ombros:[[.3,.62,.35]],fendas:[[1.8,.2,.2],[4,.15,.2]]}),ty({nome:`fenda fundo`,x:652,z:-426,largura:74,fundo:70,altura:190,giro:0,semente:8,corte:[-1,.6],ombros:[[1.6,.55,.35]],fendas:[[2.6,.17,.4],[5,.15,.2]]}));let m=m2(77),h=(e,t,n,r,i,a)=>{for(let o=0;o<a;o++){let a=m()*6.28,o=Math.sqrt(m())*.72;s2.push({x:e+Math.cos(a)*n*o,z:t+Math.sin(a)*r*o,y:i,altura:19+m()*9})}};h(-86,392,26,22,36,7),h(86,390,27,23,34,7),h(546,-84,24,18,35,4);for(let[e,t,n]of[[.52,.31,6],[.5,.2,4],[.34,.63,3]])for(let r=0;r<n;r++){let n=f.ponto(e+(m()-.5)*.14,t+(m()-.5)*.09);n.y>.8&&s2.push({x:n.x,z:n.z,y:n.y-.8,altura:17+m()*10})}for(let e=0;e<11;e++){let e=p.ponto(.2+(m()-.5)*.12,.5+(m()-.5)*.36);e.y>1&&s2.push({x:e.x,z:e.z,y:e.y-.8,altura:17+m()*10})}for(let[e,t]of[[0,.22],[0,.26],[0,.6],[1,.4],[1,.44],[2,.5],[3,.3],[3,.7],[4,.45],[5,.3],[5,.34],[5,.72]]){let n=i[e].ponto(t,.25+(m()-.5)*.02);s2.push({x:n.x,z:n.z,y:n.y-1,altura:15+m()*6})}let g=[];for(let t of[...i,...a]){let n=e.length;if(gy(e,t),!t.areia)for(let t=n;t<e.length;t++)g.push(e[t])}let _=[f,p],v=(e,t)=>_.reduce((n,r)=>Math.max(n,r.altura(e,t)),0),y=Math.atan2(yy.x,yy.z);for(let[e,i,a,o]of[[38,1090,230,190],[30,1370,340,340]])for(let s=0;s<e;s++){let c=m2(9e3+r++),l=(s+c()*.4)/e*Math.PI*2,u=Math.min(1,Math.abs(Math.atan2(Math.sin(l-y),Math.cos(l-y)))/.7),d=o*(.7+c()*.7)*(.16+.84*u*u);g2(t,Math.sin(l)*i,Math.cos(l)*i,a,d,r,l),n.push({x:Math.sin(l)*i,z:Math.cos(l)*i,raio:a*(.5+c()*.12),altura:d,semente:r})}return{pedras:e,semAreia:g,chao:v,montanhas:t,paredoes:i,rochas:a,montes:n}}(),gL=new _v([...hL.pedras,...hL.montanhas]),_L=new _v([...hL.semAreia,...hL.montanhas]),$=new wv(Q.ajustes,gL),vL=()=>Object.assign($,wL?{colisao:yL.colisao,chao:(e,t)=>yL.fundo(e,t),solo:0}:Q.areia?{colisao:_L,chao:hL.chao}:{colisao:gL,chao:null,solo:0});$.posicao={...vy};var yL=null,bL=null,xL=null,SL=!1,CL=0,wL=!1,TL=-1,EL=new fv,eR=new cv,tR=new uv,nR=new lv,rR=new mv($),iR=new Sv,aR=uw(),oR=()=>new dT(S2(aR).filter(e=>e.rota<0),gL),sR=oR(),cR=new yv(T2(aR)),lR=new ix(fL,hL),uR=new Ex(fL,sR),dR=new ux,fR=null,pR=new px,mR=null,hR=()=>wL?dR:sR,gR=new hw(fL),_R=new f5(fL,cR),vR=new y3(gL),yR=new _C(fL,i3.length*4);lR.manterNitido(yR.grupo);var bR=new ew(gL),xR=new cw(fL);lR.manterNitido(xR.grupo);var SR=new _5(fL),CR=new b5,wR=new cA;fL.add(wR.grupo);var TR=new uj(fL),ER=new dA(fL),ez=new fj,tz=new sO,nz=new EA(fL),rz=new mA(fL),iz=0,az=new _A(fL),oz=new aj(fL),sz=new aF,cz=new I,lz=new nM(cL,lL,Q),uz=new EM(lL),dz=new cN(lL),fz=new SM;fz.vistas=new Set(Q.dicas),fz.todas=Q.dicasTodas;var pz=new gP(lL,Q),mz=new hP(lL,Q),hz=new sL(lL),gz=new iL(lL);sz.aoLigar=(e,t)=>gz.conectar(e,t);var _z=new CF,vz=new cP;vz.quanto=Q.vibrar;var yz=new I,bz={patas:[0,0],penas:[0,0]},xz=new uF(lL,hL),Sz=0,Cz=0;function wz(){$.batidaFirme=Q.batidaFirme,EL.desvioAssistido=Q.desvio,eR.ligada=Q.grudar,tR.ligado=Q.colchao,vL();let e=Q.circulos&&!wL;sR.ligados!==e&&(sR.reiniciar(),sR.novaRota($)),sR.ligados=e,wR.usar(Q.fera),wR.pintarAsas(Q.asas),xz.mostrar(Q.minimapa&&!wL),document.body.classList.toggle(`direita`,Q.direita),document.body.classList.toggle(`reduzido`,Q.reduzir),hz.mostrar(Q.quadros,sA[Q.fera]),cR.ligadas=Q.vento||wL,vz.quanto!==Q.vibrar&&(vz.quanto=Q.vibrar,vz.livre()),nz.quanto=Q.reduzir?.35:1,mL.modo=Q.qualidade,iB(),sR.perdoes=Q.perdoes,sR.maiores=dR.maiores=Q.circulosMaiores,sR.atracao=dR.atracao=Q.atracao,gz.volume=Q.volumeMusica,sz.emRe=gz.ligada=Q.musica,gz.mostrar=Q.verMusica,gz.momentos.novas=Q.trocasNovas,sR.giroAutomatico=dR.giroAutomatico=nR.automatica=Q.ajudas.giro,lz.mostrarBotoes(Q.ajudas),uz.mostrarNumeros(Q.numeros),uz.reduzir=Q.reduzir}function Tz(){mz.aberto||(lz.soltar(),lz.pausado=!0,pz.aberto&&pz.alternar(),vz.parar(),mz.abrir(`pausa`),document.pointerLockElement&&document.exitPointerLock())}document.addEventListener(`visibilitychange`,()=>{document.hidden&&Tz()}),mz.aoMudar=wz,mz.aoSoar=e=>{sz.menu(e),e===`voa`?vz.tocar(nP.menuVoa):e===`liga`||e===`desliga`?vz.tocar(nP.menuLaco):e===`pausa`&&!mz.inicial&&!document.hidden&&vz.tocar(nP.menuPausa)},mz.aoReverDicas=()=>fz.rever(),fz.aoMudar=()=>{Object.assign(Q,{dicas:[...fz.vistas],dicasTodas:fz.todas}),tP(Q)},uz.aoGuardar=()=>vz.tocar(nP.guardar),mz.aoAbrirPainel=()=>{document.pointerLockElement&&document.exitPointerLock(),pz.aberto||pz.alternar()},mz.aoFechar=e=>{lz.soltar(),lz.pausado=!1,e||lz.capturarMouse(),Tj(Q.telaDeitada)};function Ez(e){wL=mz.naPista=e,uB.tempos=e?_F.tempos:[pF,mF],e?(yL??=new eC,bL??=new uC(fL,lR),xL??=new iC(fL),fR??=Object.assign(new Ex(fL,dR),{alcance:420}),mR??=new n5(fL)):lR.pedrasDaPista=null,bL&&(bL.visivel=e),xL&&(xL.visivel=e),dR.ligados=e,mR&&(mR.visivel=e),fR?.atualizar(pL.position,0),lR.mostrar(!e),yR.grupo.visible=!e,xR.mostrar(!e),gz.entrarNaPista(e),tB()}function eB(){TL=yL.versao,$.colisao=yL.colisao,Object.assign(cR,new yv(yL.tuneis),{ligadas:!0,forca:cR.forca}),_R.trocar(),bL.atualizar(yL),xL.atualizar(yL),dR.acompanhar(yL),lR.pedrasDaPista=yL.colisao.blocos}function tB(e=uw()){aR=e;let{aoAcontecer:t,aoSequencia:n}=sR;if(wL&&yL.recomecar(),Object.assign($,new wv(Q.ajustes,gL),wL?yL.largada():{posicao:{...vy}},{semBorda:wL}),vL(),Object.assign(rR,new mv($)),Object.assign(iR,new Sv),Object.assign(nR,new lv),Object.assign(tR,new uv),Object.assign(dB,new fF),Object.assign(sR,oR(),{aoAcontecer:t,aoSequencia:n}),gR.parar(),lR.gotasNaLente.limpar(),wL){let{aoAcontecer:e}=dR;Object.assign(dR,new ux,{aoAcontecer:e}),eB()}else Object.assign(cR,new yv(T2(aR))),_R.trocar();vR.reiniciar(),bR.reiniciar(),fz.recomecar(),wz()}mz.aoRecomecar=()=>tB(),mz.aoEntrarNaPista=()=>Ez(!0),mz.aoVoltarAoInicio=()=>{wL?Ez(!1):tB(),tV=!0},uz.aoPedirPausa=Tz,uz.aoRecentrar=()=>rR.recentrar(),lz.aoAgir=e=>{(e===`menu`||e===`pausa`)&&Tz(),mz.aberto||(e===`giro`&&($.pedirGiro(Sz),mB=!0),e===`recentrar`&&rR.recentrar(),e===`painel`&&(pz.alternar(),pz.aberto&&document.pointerLockElement&&document.exitPointerLock()),e===`modo`&&(TN(Q,dP(Q.ajudas)===`A fera me ajuda`?bv:xv),tP(Q),wz(),uz.avisar(dP(Q.ajudas)),Q.ajudas.camera&&document.pointerLockElement&&document.exitPointerLock()))};var nB=!1;document.addEventListener(`pointerlockchange`,()=>{let e=document.pointerLockElement===cL;nB&&!e&&!mz.aberto&&!pz.aberto&&!Q.ajudas.camera&&document.hasFocus()&&Tz(),nB=e});var rB=(e,t,n)=>`+${Math.round(e)}${t?n>=.2?` com giro e brilho`:` com giro`:``}`;sR.aoAcontecer=e=>{uR.pegar(e.indice);let t=sR.lista[e.indice];gR.desfazer(t.centro,t.normal,sR.raio(t),$,!0),sz.azul(),gz.abrirEspaco(`azul`),wR.alegrar(),vz.livre(),uz.avisar(rB(e.pontos,e.manobra,e.brilho)),nR.receber(G.circuloCarga)},pR.aoPegar=e=>sz.fagulha(e.fila),dR.aoAcontecer=e=>{fR.pegar(e.indice);let t=dR.lista[e.indice],n=dR.posicao(e.indice);gR.desfazer(t.centro,t.normal,dR.raio(t),$,!n),n?sz.sequencia(n,!1):sz.azul(),gz.abrirEspaco(n?`circulo`:`azul`),wR.alegrar(),n?vz.numerado(n,!1):vz.livre(),uz.avisar(rB(e.pontos,e.manobra,e.brilho)),n||nR.receber(G.circuloCarga)},sR.aoSequencia=e=>{if(e.tipo===`fim`)return;if(e.tipo===`erro`){uz.avisar(`O ${e.numero} volta mais perto${e.restam===1/0?``:e.restam===0?`. Era o último perdão`:e.restam===1?`. Resta 1 perdão`:`. Restam ${e.restam} perdões`}`,2.4);return}let t=sR.lista[e.indice];if(uR.pegar(e.indice),gR.desfazer(t.centro,t.normal,sR.raio(t),$),sz.sequencia(e.numero,e.tipo===`completa`),gz.abrirEspaco(e.tipo===`completa`?`dezDeDez`:`circulo`),wR.alegrar(),vz.numerado(e.numero,e.tipo===`completa`),e.tipo===`pego`)return uz.avisar(`${e.numero} de 10   ${rB(e.pontos,e.manobra,e.brilho)}`);uz.avisar(`Dez de dez`,2),uz.festejar(),gR.acompanhar(),vR.chamar()},bR.aoRespingar=(e,t,n,r)=>{xR.respingar(e,t,r),sz.respingo(n,r),r&&vR.responder()},vR.aoChamar=(e,t,n)=>sz.chamado(e,t,n),wz(),lR.aquecer(dL,pL,wR,uL),document.body.classList.add(`carregando`),mz.abrir(`inicio`);function iB(){Cj(Q.telaDeitada),lR.bordas=mL.bordas;let e=mL.pontos(devicePixelRatio,uL);dL.getPixelRatio()!==e&&dL.setPixelRatio(e),dL.setSize(Sj.largura,Sj.altura,!1),pL.aspect=Sj.largura/Sj.altura}addEventListener(`resize`,iB),mL.aoMudar=()=>{Q.nivel=mL.nivel,tP(Q),iB()},hz.extra=()=>`Qualidade ${Q.qualidade}, nível ${mL.atual}, imagem ${dL.domElement.width}x${dL.domElement.height}`;var aB=1/120,oB=!1,sB=!1,cB=0,lB=0,uB=new hF,dB=new fF,fB=0;function pB(){let e={...Q.ajustes};return(!Q.tremor||Q.reduzir)&&(e.tremor=0),Q.abertura||(e.aberturaExtra=e.afastamentoExtra=e.inclinacaoCamera=0),e}var mB=!1,hB=!1,gB=!1,_B=0,vB=`teclas`,yB=iv(),bB=45,xB=e=>{let t=Q.ajudas;return e===`asas`||e===`camera`?!t[e]:e===`curva`?!t.freio||!t.giro:e===`soltar`?t.giro:e!==`circulo`||sR.ligados};function SB(e,t,n){(_B-=n)<=0&&(_B=.25,vB=lz.toque?`toque`:(navigator.getGamepads?.()??[]).some(e=>e?.connected)?`controle`:`teclas`,gB=fz.espera(`raspar`)&&!!$.colisao&&$.colisao.maisPerto($.posicao,bB,yB).distancia<bB),fz.passo({dirigindo:Math.hypot(e.virar,e.subir)>.3,batendo:e.bater,raspando:$.raspando>.05,pronta:nR.pronta,soltou:hB,fechou:mB||e.frear>.3,olhando:t,altura:$.posicao.y,pedraPerto:gB,circulo:sR.ligados&&sR.ativa?sR.proximo+1:0,curva:Math.abs($.intensidadeCurva),ocupado:uz.avisando},xB,n),mB=hB=!1,uz.mostrarDica(fz.atual,Q,vB)}function CB(e){let{comandos:t,olharX:n,olharY:r}=lz.ler(e);Sz=t.virar,mz.aberto||SB(t,Math.abs(n)+Math.abs(r)>.002,e);let i=e*Q.ritmo,a=Math.max(1,Math.ceil(i/aB)),o=i/a;for(let e=0;e<a;e++)$.passo(EL.aplicar(wL?yL.guiar(t,$):t,Q.ajudas,$,o),o),wL&&yL.deGraca&&($.raspando=0),eR.ligada=Q.grudar&&!(wL&&yL.semGrude),eR.passo($,t,o),tR.passo($,t,o),dB.passo($,o),nR.guardar=nR.pronta&&hR().naMira($),nR.apontado=nR.guardar&&hR().apontado($),nR.passo($,o,t.subir),cR.passo($,o),wL&&(yL.passo($,o),yL.versao!==TL&&eB(),yL.raspa>0&&nR.receber(yL.raspa*o)),iR.passo($,o),hR().brilho=nR.brilho,hR().passo($,iR,o),wL&&pR.passo(yL,$.posicao,iR);if(nR.avisos>lB&&(sz.pronta(),wR.alegrar()),lB=nR.avisos,nR.solturas>cB){hB=nR.por===`mergulho`||nR.por===`botao`;let e=nR.ultima>=1;sz.boost(nR.ultima),gz.abrirEspaco(e?`boostCheio`:nR.ultima>_P.meia?`boostMeia`:`boostPouca`),TB||=e,vz.carga(nR.ultima),rz.estourar($,nR.ultima*(e?1:.5)),fB=e?2:.8,e&&(CR.soprar(!0),wR.alegrar()),gR.soltar($,e?Q.reduzir?24:140:Q.reduzir?4:12)}cB=nR.solturas,fB=Math.max(0,fB-i),mz.aberto||vz.atualizar($,iR,Math.max(...bz.patas),i,Math.max(...bz.penas)),sR.preparar($),wL||(vR.passo($,i),bR.passo($,sR.ligados?sR.lista.filter(e=>!e.feito&&(e.rota<0||e.rota===sR.proximo)):[],i,vR.aoLado())),cR.forca>.3&&!oB&&uz.avisar(`Túnel de vento`);let s=oB;(oB=cR.forca>(oB?.05:.3))&&(sB=cR.forca>.3?_R.noFim($.posicao):sB),s&&!oB&&!$.voltando&&sB&&(CR.soprar(),sz.carga(.35),wR.alegrar()),uB.passo($,i),rR.passo($,pB(),n,r,Q.ajudas.camera,i,$.colisao),wL&&yL.descerCamera(rR,$);let c=wL&&yL.submersa;c!==SL&&!$.voltando&&(CL=.7),SL=c,CL=Math.max(0,CL-i)}function wB(e){var t;let n=e*Q.ritmo;pL.position.set(rR.posicao.x,rR.posicao.y+Math.max(dB.afunda,Math.min(0,.9-rR.posicao.y)),rR.posicao.z);let r=pB().tremor*gF*(wL?_F.vezes:1),{balanco:i}=uB;pL.rotation.set(rR.inclinacao+i.inclinacao*r,rR.direcao+i.direcao*r,rR.rolagem+i.rolagem*r),CR.atualizar(n);let a=rR.campoVisao+(Q.abertura&&!Q.reduzir?CR.forca*CR.abertura:0),o=Math.tan(a*Math.PI/360)/Math.min(1,Math.max(.65,pL.aspect));pL.fov=Math.atan(o)*360/Math.PI,mz.inicial&&_z.aplicar(pL,$),pL.updateProjectionMatrix();let s=eb($.posicao,$.direcao);s===0?Cz=0:Cz||=Math.sign(s),E3(vR.acordado,n),wL||(yR.atualizar(vR,n),xR.atualizar(bR,n)),wR.olhar=Math.abs(bR.olhar)>Math.abs(vR.olhar)?bR.olhar:vR.olhar,wR.apoio={nariz:tR.nariz+dB.nariz,sustenta:Math.min(1,tR.sustenta+dB.sustenta),forca:tR.forca,afunda:dB.afunda},wR.abraco=fB>0?1:oB?.85:0,wR.mergulho=uB.forca,wR.pronta=nR.pronta,wR.ventoDeita=Math.max(-.6,Math.min(.6,cR.vira*cR.forca*.9))*(1-Math.abs($.intensidadeCurva));let[c,l]=[Math.cos($.direcao)*5,-Math.sin($.direcao)*5],{x:u,z:d}=$.posicao,f=$.chao&&$.solo>0?Math.atan(($.chao(u+c,d+l)-$.chao(u-c,d-l))/10)*Math.min(1,pA($)*1.4):0;iz+=(Math.max(-.6,Math.min(.6,f))-iz)*(1-Math.exp(-n/.14)),wR.ventoDeita+=iz,wR.atualizar($,n,Math.abs(s)*Cz);for(let e of[0,1])bz.patas[e]=xA(wR.pata(e,yz).y-($.chao?.(yz.x,yz.z)??0)),bz.penas[e]=SA(wR.pontaAsa(e,yz).y-($.chao?.(yz.x,yz.z)??0));lR.atualizar(dL,$,wR,n),uR.atualizar(pL.position,n),wL&&(fR.atualizar(pL.position,n),mR.atualizar(yL,pR)),gR.atualizar($,wR,n),_R.atualizar(pL,Q.reduzir?.35:1,n,oB?$.velocidade:0),SR.atualizar($,Q.reduzir?Math.min(Q.linhas,.4):Q.linhas,n,CR.forca,CR.ouro),lR.reduzir=Q.reduzir,lR.corre=Q.reduzir?0:Q.linhas*Math.min(1,$.rapidez**1.5*.8+CR.forca*.5+cR.forca*.1),TR.atualizar($,wR,pL.position,Math.max(iR.rendendo,CR.ouro),n),ER.atualizar($,iR.rendendo,n),ez.atualizar($,iR,nR,Q.reduzir,n),tz.atualizar($,nR,Q.reduzir,n);let p=w6($.posicao);nz.atualizar($,wR,n,p.molha),rz.quanto=Q.reduzir?.35:1,rz.atualizar($,wR,dL.domElement.height,n),az.atualizar($,wR,Q.reduzir?.35:1,n),oz.atualizar($,wR,n);let{patas:m,penas:h}=bz,g=$.solo>0?0:Math.max(...h,Math.max(...m)*.45,+($.tocouAgua<.25),+(CL>0&&!SL),p.molha);lR.gotasNaLente.atualizar(Q.reduzir?0:g,h[1]-h[0],$.rapidez,n),sz.risco=[0,1].map(e=>$.solo>0?0:Math.max(h[e],m[e]*.7)),sz.queda=p.ouve;let[_,v]=[c2.x-$.posicao.x,c2.z-$.posicao.z];sz.ladoQueda=(_*Math.cos(rR.direcao)-v*Math.sin(rR.direcao))/Math.max(20,Math.hypot(_,v)),sz.corrente=cR.forca,sz.barra(nR.carga,$.batidas,n),sz.atualizar($,iR,rR.direcao-$.direcao,Q.som,mz.aberto||document.hidden),pL.updateMatrixWorld(),cz.set($.posicao.x,$.posicao.y+2.6,$.posicao.z).project(pL),uz.atualizar($,iR,rR.foraDoLugar&&!Q.ajudas.camera,(cz.x+1)/2*Sj.largura,(1-cz.y)/2*Sj.altura,e),dz.reduzir=Q.reduzir,dz.atualizar($,nR,((t=cz.set($.posicao.x,$.posicao.y-2,$.posicao.z)).project(pL),{x:(t.x+1)/2*Sj.largura,y:(1-t.y)/2*Sj.altura}),e),lz.mostrarEstado($.folego,$.cansado,nR.carga>=1),xz.atualizar($,sR),lR.submersa=SL,lR.desenhar(dL,pL,$,+!!Q.reflexo,e)}var TB=!1;function EB(e){let t=sR.ligados&&sR.ativa?sR.proximo+1:0,n=wL?yL.clima:null;gz.passo({parado:mz.aberto,boostCheio:TB,emSequencia:sz.emSequencia,degrau:sz.emSerie,mar:wL?{dentro:yL.naAgua,falta:yL.faltaSair($),silencio:yL.silencio>0}:void 0,noTunel:oB&&!wL,velocidade:$.velocidade,altura:n?.alto?200:n?Math.min($.posicao.y,100):$.posicao.y,raspando:$.raspando>.05,naAgua:iR.planando,carga:nR.carga,multiplicador:Math.max(iR.multiplicador,n?.tenso?3:0),emJogo:Math.max(iR.sequencia,+!!n?.tenso),circulo:t<=10?t:0,mergulho:Math.max(uB.forca,n?.silencio??0),batidas:$.batidas,toquesAgua:$.toquesAgua},e),sz.submerso=wL&&yL.submersa?1:0,sz.frenesi=gz.frenesi,TB=!1}var eV=performance.now();dL.setAnimationLoop(e=>{let t=(e-eV)/1e3,n=Math.min(Math.max(t,0),.05);eV=e,mz.aberto?(mL.zerar(),tV&&CB(aB),tV=!1,wB(0),EB(n),nV&&function(){let e=nV;nV=null,e.classList.add(`sai`),document.body.classList.remove(`carregando`),setTimeout(()=>e.remove(),250)}()):n===0||document.hidden||(mL.medir(t),CB(n),wB(n),EB(n),hz.contar(e))});var tV=!0,nV=document.querySelector(`#carregando`);