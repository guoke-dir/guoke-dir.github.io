(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e,t,n,r,i,a,o,s,c,l=1e3,u=1001,d=1002,f=1003,p=1004,m=1005,h=1006,g=1007,_=1008,v=1009,y=1010,b=1011,x=1012,S=1013,C=1014,w=1015,T=1016,E=1017,D=1018,O=1020,k=35902,A=35899,j=1021,ee=1022,M=1023,te=1026,N=1027,ne=1028,re=1029,ie=1030,ae=1031,oe=1033,se=33776,ce=33777,le=33778,P=33779,ue=35840,de=35841,fe=35842,pe=35843,me=36196,he=37492,ge=37496,_e=37488,ve=37489,ye=37490,be=37491,xe=37808,Se=37809,Ce=37810,we=37811,Te=37812,Ee=37813,De=37814,Oe=37815,ke=37816,Ae=37817,je=37818,Me=37819,Ne=37820,Pe=37821,F=36492,Fe=36494,Ie=36495,Le=36283,I=36284,Re=36285,L=36286,R=2300,ze=2301,Be=2302,Ve=2303,He=2400,Ue=2401,We=2402,Ge=3200,Ke=`srgb`,qe=`srgb-linear`,Je=`linear`,Ye=`srgb`,Xe=7680,Ze=35044,Qe=2e3;function $e(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function et(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function tt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function nt(){let e=tt(`canvas`);return e.style.display=`block`,e}var rt={};function it(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function at(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function z(...e){e=at(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function B(...e){e=at(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function ot(...e){let t=e.join(` `);t in rt||(rt[t]=!0,z(...e))}function st(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var ct={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},lt=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},ut=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),dt=Math.PI/180,ft=180/Math.PI;function pt(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(ut[e&255]+ut[e>>8&255]+ut[e>>16&255]+ut[e>>24&255]+`-`+ut[t&255]+ut[t>>8&255]+`-`+ut[t>>16&15|64]+ut[t>>24&255]+`-`+ut[n&63|128]+ut[n>>8&255]+`-`+ut[n>>16&255]+ut[n>>24&255]+ut[r&255]+ut[r>>8&255]+ut[r>>16&255]+ut[r>>24&255]).toLowerCase()}function V(e,t,n){return Math.max(t,Math.min(n,e))}function mt(e,t){return(e%t+t)%t}function ht(e,t,n){return(1-n)*e+n*t}function gt(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function _t(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function vt(e,t){if(t.constructor===Float32Array)return e;let n=_t(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function yt(e,t){if(t.constructor===Float32Array)return e;let n=_t(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}o=Symbol.iterator;var H=class{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=V(this.x,e.x,t.x),this.y=V(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=V(this.x,e,t),this.y=V(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(V(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(V(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[o](){yield this.x,yield this.y}};e=H,e.prototype.isVector2=!0;var bt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:z(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(V(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}};s=Symbol.iterator;var U=class{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(St.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(St.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=V(this.x,e.x,t.x),this.y=V(this.y,e.y,t.y),this.z=V(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=V(this.x,e,t),this.y=V(this.y,e,t),this.z=V(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(V(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return xt.copy(this).projectOnVector(e),this.sub(xt)}reflect(e){return this.sub(xt.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(V(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[s](){yield this.x,yield this.y,yield this.z}};t=U,t.prototype.isVector3=!0;var xt=new U,St=new bt,W=class{constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return ot(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Ct.makeScale(e,t)),this}rotate(e){return ot(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Ct.makeRotation(-e)),this}translate(e,t){return ot(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Ct.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};n=W,n.prototype.isMatrix3=!0;var Ct=new W,wt=new W().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Tt=new W().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Et(){let e={enabled:!0,workingColorSpace:qe,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Ot(e.r),e.g=Ot(e.g),e.b=Ot(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=kt(e.r),e.g=kt(e.g),e.b=kt(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Je:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[qe]:{primaries:t,whitePoint:r,transfer:Je,toXYZ:wt,fromXYZ:Tt,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Ke},outputColorSpaceConfig:{drawingBufferColorSpace:Ke}},[Ke]:{primaries:t,whitePoint:r,transfer:Ye,toXYZ:wt,fromXYZ:Tt,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Ke}}}),e}var Dt=Et();function Ot(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function kt(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var At,jt=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{At===void 0&&(At=tt(`canvas`)),At.width=e.width,At.height=e.height;let t=At.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=At}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=tt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Ot(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Ot(t[e]/255)*255):t[e]=Ot(t[e]);return{data:t,width:e.width,height:e.height}}return z(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Mt=0,Nt=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Mt++}),this.uuid=pt(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Pt(r[t].image)):e.push(Pt(r[t]))}else e=Pt(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Pt(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?jt.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(z(`Texture: Unable to serialize Texture.`),{})}var Ft=0,It=new U,Lt=class e extends lt{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=u,i=u,a=h,o=_,s=M,c=v,l=e.DEFAULT_ANISOTROPY,d=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ft++}),this.uuid=pt(),this.name=``,this.source=new Nt(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new H(0,0),this.repeat=new H(1,1),this.center=new H(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new W,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(It).x}get height(){return this.source.getSize(It).y}get depth(){return this.source.getSize(It).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){z(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?z(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case l:e.x-=Math.floor(e.x);break;case u:e.x=e.x<0?0:1;break;case d:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case l:e.y-=Math.floor(e.y);break;case u:e.y=e.y<0?0:1;break;case d:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Lt.DEFAULT_IMAGE=null,Lt.DEFAULT_MAPPING=300,Lt.DEFAULT_ANISOTROPY=1,c=Symbol.iterator;var Rt=class{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=V(this.x,e.x,t.x),this.y=V(this.y,e.y,t.y),this.z=V(this.z,e.z,t.z),this.w=V(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=V(this.x,e,t),this.y=V(this.y,e,t),this.z=V(this.z,e,t),this.w=V(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(V(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[c](){yield this.x,yield this.y,yield this.z,yield this.w}};r=Rt,r.prototype.isVector4=!0;var zt=class extends lt{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:h,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Rt(0,0,e,t),this.scissorTest=!1,this.viewport=new Rt(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new Lt({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:h,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Nt(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},Bt=class extends zt{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Vt=class extends Lt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=f,this.minFilter=f,this.wrapR=u,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Ht=class extends Lt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=f,this.minFilter=f,this.wrapR=u,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Ut=class e{constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Wt.setFromMatrixColumn(e,0).length(),i=1/Wt.setFromMatrixColumn(e,1).length(),a=1/Wt.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Kt,e,qt)}lookAt(e,t,n){let r=this.elements;return Xt.subVectors(e,t),Xt.lengthSq()===0&&(Xt.z=1),Xt.normalize(),Jt.crossVectors(n,Xt),Jt.lengthSq()===0&&(Math.abs(n.z)===1?Xt.x+=1e-4:Xt.z+=1e-4,Xt.normalize(),Jt.crossVectors(n,Xt)),Jt.normalize(),Yt.crossVectors(Xt,Jt),r[0]=Jt.x,r[4]=Yt.x,r[8]=Xt.x,r[1]=Jt.y,r[5]=Yt.y,r[9]=Xt.y,r[2]=Jt.z,r[6]=Yt.z,r[10]=Xt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],ee=r[14],M=r[3],te=r[7],N=r[11],ne=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*te,i[8]=a*C+o*D+s*j+c*N,i[12]=a*w+o*O+s*ee+c*ne,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*te,i[9]=l*C+u*D+d*j+f*N,i[13]=l*w+u*O+d*ee+f*ne,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*te,i[10]=p*C+m*D+h*j+g*N,i[14]=p*w+m*O+h*ee+g*ne,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*te,i[11]=_*C+v*D+y*j+b*N,i[15]=_*w+v*O+y*ee+b*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=Wt.set(r[0],r[1],r[2]).length(),o=Wt.set(r[4],r[5],r[6]).length(),s=Wt.set(r[8],r[9],r[10]).length();i<0&&(a=-a),Gt.copy(this);let c=1/a,l=1/o,u=1/s;return Gt.elements[0]*=c,Gt.elements[1]*=c,Gt.elements[2]*=c,Gt.elements[4]*=l,Gt.elements[5]*=l,Gt.elements[6]*=l,Gt.elements[8]*=u,Gt.elements[9]*=u,Gt.elements[10]*=u,t.setFromRotationMatrix(Gt),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=Qe,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Qe,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};i=Ut,i.prototype.isMatrix4=!0;var Wt=new U,Gt=new Ut,Kt=new U(0,0,0),qt=new U(1,1,1),Jt=new U,Yt=new U,Xt=new U,Zt=new Ut,Qt=new bt,$t=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(V(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-V(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(V(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-V(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(V(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-V(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:z(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Zt.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Zt,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Qt.setFromEuler(this),this.setFromQuaternion(Qt,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};$t.DEFAULT_ORDER=`XYZ`;var en=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},tn=0,nn=new U,rn=new bt,an=new Ut,on=new U,sn=new U,cn=new U,ln=new bt,un=new U(1,0,0),dn=new U(0,1,0),fn=new U(0,0,1),pn={type:`added`},mn={type:`removed`},hn={type:`childadded`,child:null},gn={type:`childremoved`,child:null},_n=class e extends lt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:tn++}),this.uuid=pt(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new U,n=new $t,r=new bt,i=new U(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ut},normalMatrix:{value:new W}}),this.matrix=new Ut,this.matrixWorld=new Ut,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new en,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return rn.setFromAxisAngle(e,t),this.quaternion.multiply(rn),this}rotateOnWorldAxis(e,t){return rn.setFromAxisAngle(e,t),this.quaternion.premultiply(rn),this}rotateX(e){return this.rotateOnAxis(un,e)}rotateY(e){return this.rotateOnAxis(dn,e)}rotateZ(e){return this.rotateOnAxis(fn,e)}translateOnAxis(e,t){return nn.copy(e).applyQuaternion(this.quaternion),this.position.add(nn.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(un,e)}translateY(e){return this.translateOnAxis(dn,e)}translateZ(e){return this.translateOnAxis(fn,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(an.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?on.copy(e):on.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),sn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?an.lookAt(sn,on,this.up):an.lookAt(on,sn,this.up),this.quaternion.setFromRotationMatrix(an),r&&(an.extractRotation(r.matrixWorld),rn.setFromRotationMatrix(an),this.quaternion.premultiply(rn.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(B(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(pn),hn.child=e,this.dispatchEvent(hn),hn.child=null):B(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(mn),gn.child=e,this.dispatchEvent(gn),gn.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),an.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),an.multiply(e.parent.matrixWorld)),e.applyMatrix4(an),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(pn),hn.child=e,this.dispatchEvent(hn),hn.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sn,e,cn),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sn,ln,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};_n.DEFAULT_UP=new U(0,1,0),_n.DEFAULT_MATRIX_AUTO_UPDATE=!0,_n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var G=class extends _n{constructor(){super(),this.isGroup=!0,this.type=`Group`}},vn={type:`move`},yn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new G,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new G,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new G,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(vn)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new G;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},bn={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xn={h:0,s:0,l:0},Sn={h:0,s:0,l:0};function Cn(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var K=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ke){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Dt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Dt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Dt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Dt.workingColorSpace){if(e=mt(e,1),t=V(t,0,1),n=V(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Cn(i,r,e+1/3),this.g=Cn(i,r,e),this.b=Cn(i,r,e-1/3)}return Dt.colorSpaceToWorking(this,r),this}setStyle(e,t=Ke){function n(t){t!==void 0&&parseFloat(t)<1&&z(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:z(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);z(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ke){let n=bn[e.toLowerCase()];return n===void 0?z(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ot(e.r),this.g=Ot(e.g),this.b=Ot(e.b),this}copyLinearToSRGB(e){return this.r=kt(e.r),this.g=kt(e.g),this.b=kt(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ke){return Dt.workingToColorSpace(wn.copy(this),e),Math.round(V(wn.r*255,0,255))*65536+Math.round(V(wn.g*255,0,255))*256+Math.round(V(wn.b*255,0,255))}getHexString(e=Ke){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Dt.workingColorSpace){Dt.workingToColorSpace(wn.copy(this),t);let n=wn.r,r=wn.g,i=wn.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Dt.workingColorSpace){return Dt.workingToColorSpace(wn.copy(this),t),e.r=wn.r,e.g=wn.g,e.b=wn.b,e}getStyle(e=Ke){Dt.workingToColorSpace(wn.copy(this),e);let t=wn.r,n=wn.g,r=wn.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(xn),this.setHSL(xn.h+e,xn.s+t,xn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(xn),e.getHSL(Sn);let n=ht(xn.h,Sn.h,t),r=ht(xn.s,Sn.s,t),i=ht(xn.l,Sn.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},wn=new K;K.NAMES=bn;var Tn=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new K(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},En=class extends _n{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $t,this.environmentIntensity=1,this.environmentRotation=new $t,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Dn=new U,On=new U,kn=new U,An=new U,jn=new U,Mn=new U,Nn=new U,Pn=new U,Fn=new U,In=new U,Ln=new Rt,Rn=new Rt,zn=new Rt,Bn=class e{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Dn.subVectors(e,t),r.cross(Dn);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Dn.subVectors(r,t),On.subVectors(n,t),kn.subVectors(e,t);let a=Dn.dot(Dn),o=Dn.dot(On),s=Dn.dot(kn),c=On.dot(On),l=On.dot(kn),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,An)!==null&&An.x>=0&&An.y>=0&&An.x+An.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,An)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,An.x),s.addScaledVector(a,An.y),s.addScaledVector(o,An.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Ln.setScalar(0),Rn.setScalar(0),zn.setScalar(0),Ln.fromBufferAttribute(e,t),Rn.fromBufferAttribute(e,n),zn.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Ln,i.x),a.addScaledVector(Rn,i.y),a.addScaledVector(zn,i.z),a}static isFrontFacing(e,t,n,r){return Dn.subVectors(n,t),On.subVectors(e,t),Dn.cross(On).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Dn.subVectors(this.c,this.b),On.subVectors(this.a,this.b),Dn.cross(On).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;jn.subVectors(r,n),Mn.subVectors(i,n),Pn.subVectors(e,n);let s=jn.dot(Pn),c=Mn.dot(Pn);if(s<=0&&c<=0)return t.copy(n);Fn.subVectors(e,r);let l=jn.dot(Fn),u=Mn.dot(Fn);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(jn,a);In.subVectors(e,i);let f=jn.dot(In),p=Mn.dot(In);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Mn,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Nn.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Nn,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(jn,a).addScaledVector(Mn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Vn=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Un.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Un.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Un.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,Un):Un.fromBufferAttribute(r,t),Un.applyMatrix4(e.matrixWorld),this.expandByPoint(Un);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),Wn.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),Wn.copy(e.boundingBox)),Wn.applyMatrix4(e.matrixWorld),this.union(Wn)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Un),Un.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Zn),Qn.subVectors(this.max,Zn),Gn.subVectors(e.a,Zn),Kn.subVectors(e.b,Zn),qn.subVectors(e.c,Zn),Jn.subVectors(Kn,Gn),Yn.subVectors(qn,Kn),Xn.subVectors(Gn,qn);let t=[0,-Jn.z,Jn.y,0,-Yn.z,Yn.y,0,-Xn.z,Xn.y,Jn.z,0,-Jn.x,Yn.z,0,-Yn.x,Xn.z,0,-Xn.x,-Jn.y,Jn.x,0,-Yn.y,Yn.x,0,-Xn.y,Xn.x,0];return!tr(t,Gn,Kn,qn,Qn)||(t=[1,0,0,0,1,0,0,0,1],!tr(t,Gn,Kn,qn,Qn))?!1:($n.crossVectors(Jn,Yn),t=[$n.x,$n.y,$n.z],tr(t,Gn,Kn,qn,Qn))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Un).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Un).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Hn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Hn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Hn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Hn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Hn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Hn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Hn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Hn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Hn)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Hn=[new U,new U,new U,new U,new U,new U,new U,new U],Un=new U,Wn=new Vn,Gn=new U,Kn=new U,qn=new U,Jn=new U,Yn=new U,Xn=new U,Zn=new U,Qn=new U,$n=new U,er=new U;function tr(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){er.fromArray(e,a);let o=i.x*Math.abs(er.x)+i.y*Math.abs(er.y)+i.z*Math.abs(er.z),s=t.dot(er),c=n.dot(er),l=r.dot(er);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var nr=new U,rr=new H,ir=0,ar=class extends lt{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ir++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Ze,this.updateRanges=[],this.gpuType=w,this.version=0,this._normalizationScale=e===void 0?void 0:_t(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)rr.fromBufferAttribute(this,t),rr.applyMatrix3(e),this.setXY(t,rr.x,rr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)nr.fromBufferAttribute(this,t),nr.applyMatrix3(e),this.setXYZ(t,nr.x,nr.y,nr.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)nr.fromBufferAttribute(this,t),nr.applyMatrix4(e),this.setXYZ(t,nr.x,nr.y,nr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)nr.fromBufferAttribute(this,t),nr.applyNormalMatrix(e),this.setXYZ(t,nr.x,nr.y,nr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)nr.fromBufferAttribute(this,t),nr.transformDirection(e),this.setXYZ(t,nr.x,nr.y,nr.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?vt(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?yt(e,this.array):Math.round(e*t)}},or=class extends ar{constructor(e,t,n){super(new Uint16Array(e),t,n)}},sr=class extends ar{constructor(e,t,n){super(new Uint32Array(e),t,n)}},cr=class extends ar{constructor(e,t,n){super(new Float32Array(e),t,n)}},lr=new Vn,ur=new U,dr=new U,fr=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?lr.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ur.subVectors(e,this.center);let t=ur.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(ur,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(dr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ur.copy(e.center).add(dr)),this.expandByPoint(ur.copy(e.center).sub(dr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},pr=0,mr=new Ut,hr=new _n,gr=new U,_r=new Vn,vr=new Vn,yr=new U,br=class e extends lt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:pr++}),this.uuid=pt(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new($e(e)?sr:or)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new W().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return mr.makeRotationFromQuaternion(e),this.applyMatrix4(mr),this}rotateX(e){return mr.makeRotationX(e),this.applyMatrix4(mr),this}rotateY(e){return mr.makeRotationY(e),this.applyMatrix4(mr),this}rotateZ(e){return mr.makeRotationZ(e),this.applyMatrix4(mr),this}translate(e,t,n){return mr.makeTranslation(e,t,n),this.applyMatrix4(mr),this}scale(e,t,n){return mr.makeScale(e,t,n),this.applyMatrix4(mr),this}lookAt(e){return hr.lookAt(e),hr.updateMatrix(),this.applyMatrix4(hr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gr).negate(),this.translate(gr.x,gr.y,gr.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new cr(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&z(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)B(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];_r.setFromBufferAttribute(n),this.morphTargetsRelative?(yr.addVectors(this.boundingBox.min,_r.min),this.boundingBox.expandByPoint(yr),yr.addVectors(this.boundingBox.max,_r.max),this.boundingBox.expandByPoint(yr)):(this.boundingBox.expandByPoint(_r.min),this.boundingBox.expandByPoint(_r.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&B(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)B(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new U,1/0);else if(e){let n=this.boundingSphere.center;if(_r.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];vr.setFromBufferAttribute(n),this.morphTargetsRelative?(yr.addVectors(_r.min,vr.min),_r.expandByPoint(yr),yr.addVectors(_r.max,vr.max),_r.expandByPoint(yr)):(_r.expandByPoint(vr.min),_r.expandByPoint(vr.max))}_r.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)yr.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(yr));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)yr.fromBufferAttribute(a,t),o&&(gr.fromBufferAttribute(e,t),yr.add(gr)),r=Math.max(r,n.distanceToSquared(yr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&B(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){B(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new ar(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new U,s[e]=new U;let l=new U,u=new U,d=new U,f=new H,p=new H,m=new H,h=new U,g=new U;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new U,b=new U,x=new U,S=new U;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new ar(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new U,i=new U,a=new U,o=new U,s=new U,c=new U,l=new U,u=new U;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)yr.fromBufferAttribute(e,t),yr.normalize(),e.setXYZ(t,yr.x,yr.y,yr.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new ar(a,r,i)}if(this.index===null)return z(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=i[e],o=t(a,r);n.setAttribute(e,o)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=o[e],a=t(n,r);i.push(a)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},xr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=Ze,this.updateRanges=[],this.version=0,this.uuid=pt()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Sr(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Sr(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Sr(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=pt()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var Cr=new U,wr=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:_t(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Cr.fromBufferAttribute(this,t),Cr.applyMatrix4(e),this.setXYZ(t,Cr.x,Cr.y,Cr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Cr.fromBufferAttribute(this,t),Cr.applyNormalMatrix(e),this.setXYZ(t,Cr.x,Cr.y,Cr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Cr.fromBufferAttribute(this,t),Cr.transformDirection(e),this.setXYZ(t,Cr.x,Cr.y,Cr.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){it(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new ar(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){it(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?vt(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?yt(e,this.data.array):Math.round(e*t)}},Tr=new U,Er=new U,Dr=new W,Or=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Tr.subVectors(n,t).cross(Er.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Tr),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Dr.getNormalMatrix(e),r=this.coplanarPoint(Tr).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},kr=0,Ar=class extends lt{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:kr++}),this.uuid=pt(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new K(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xe,this.stencilZFail=Xe,this.stencilZPass=Xe,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){z(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?z(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new K().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new Or().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new H().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new H().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},jr=class extends Ar{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new K(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Mr,Nr=new U,Pr=new U,Fr=new U,Ir=new H,Lr=new H,Rr=new Ut,zr=new U,Br=new U,Vr=new U,Hr=new H,Ur=new H,Wr=new H,Gr=class extends _n{constructor(e=new jr){if(super(),this.isSprite=!0,this.type=`Sprite`,Mr===void 0){Mr=new br;let e=new xr(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);Mr.setIndex([0,1,2,0,2,3]),Mr.setAttribute(`position`,new wr(e,3,0,!1)),Mr.setAttribute(`uv`,new wr(e,2,3,!1))}this.geometry=Mr,this.material=e,this.center=new H(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&B(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),Pr.setFromMatrixScale(this.matrixWorld),Rr.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Fr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Pr.multiplyScalar(-Fr.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;Kr(zr.set(-.5,-.5,0),Fr,a,Pr,r,i),Kr(Br.set(.5,-.5,0),Fr,a,Pr,r,i),Kr(Vr.set(.5,.5,0),Fr,a,Pr,r,i),Hr.set(0,0),Ur.set(1,0),Wr.set(1,1);let o=e.ray.intersectTriangle(zr,Br,Vr,!1,Nr);if(o===null&&(Kr(Br.set(-.5,.5,0),Fr,a,Pr,r,i),Ur.set(0,1),o=e.ray.intersectTriangle(zr,Vr,Br,!1,Nr),o===null))return;let s=e.ray.origin.distanceTo(Nr);s<e.near||s>e.far||t.push({distance:s,point:Nr.clone(),uv:Bn.getInterpolation(Nr,zr,Br,Vr,Hr,Ur,Wr,new H),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Kr(e,t,n,r,i,a){Ir.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?Lr.copy(Ir):(Lr.x=a*Ir.x-i*Ir.y,Lr.y=i*Ir.x+a*Ir.y),e.copy(t),e.x+=Lr.x,e.y+=Lr.y,e.applyMatrix4(Rr)}var qr=new U,Jr=new U,Yr=new U,Xr=new U,Zr=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,qr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=qr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(qr.copy(this.origin).addScaledVector(this.direction,t),qr.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Jr.copy(e).add(t).multiplyScalar(.5),Yr.copy(t).sub(e).normalize(),Xr.copy(this.origin).sub(Jr);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Yr),o=Xr.dot(this.direction),s=-Xr.dot(Yr),c=Xr.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Jr).addScaledVector(Yr,d),f}intersectSphere(e,t){if(e.radius<0)return null;qr.subVectors(e.center,this.origin);let n=qr.dot(this.direction),r=qr.dot(qr)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,qr)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,ee,M;if(y>=b&&y>=x?(w=s,D=u,A=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,ee=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,ee=_)):b>=x?(w=c,D=d,A=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,ee=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,ee=v)):(w=l,D=f,A=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,ee=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,ee=g)),w===0)return null;let te=S/w,N=C/w,ne=1/w,re=T-te*D,ie=E-N*D,ae=O-te*A,oe=k-N*A,se=j-te*M,ce=ee-N*M,le=se*oe-ce*ae,P=re*ce-ie*se,ue=ae*ie-oe*re;if(r){if(le<0||P<0||ue<0)return null}else if((le<0||P<0||ue<0)&&(le>0||P>0||ue>0))return null;let de=le+P+ue;if(de===0)return null;let fe=ne*(le*D+P*A+ue*M);return(de>0?fe<0:fe>0)?null:this.at(fe/de,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Qr=class extends Ar{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new K(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $t,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},$r=new Ut,ei=new Zr,ti=new fr,ni=new U,ri=new U,ii=new U,ai=new U,oi=new U,si=new U,ci=new U,li=new U,q=class extends _n{constructor(e=new br,t=new Qr){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){si.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(oi.fromBufferAttribute(s,e),a?si.addScaledVector(oi,r):si.addScaledVector(oi.sub(t),r))}t.add(si)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ti.copy(n.boundingSphere),ti.applyMatrix4(i),ei.copy(e.ray).recast(e.near),ti.containsPoint(ei.origin)===!1&&(ei.intersectSphere(ti,ni)===null||ei.origin.distanceToSquared(ni)>(e.far-e.near)**2)||($r.copy(i).invert(),ei.copy(e.ray).applyMatrix4($r),(n.boundingBox===null||ei.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,ei)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=di(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=di(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=di(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=di(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function ui(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;li.copy(s),li.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(li);return l<n.near||l>n.far?null:{distance:l,point:li.clone(),object:e}}function di(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,ri),e.getVertexPosition(c,ii),e.getVertexPosition(l,ai);let u=ui(e,t,n,r,ri,ii,ai,ci);if(u){let e=new U;Bn.getBarycoord(ci,ri,ii,ai,e),i&&(u.uv=Bn.getInterpolatedAttribute(i,s,c,l,e,new H)),a&&(u.uv1=Bn.getInterpolatedAttribute(a,s,c,l,e,new H)),o&&(u.normal=Bn.getInterpolatedAttribute(o,s,c,l,e,new U),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new U,materialIndex:0};Bn.getNormal(ri,ii,ai,t.normal),u.face=t,u.barycoord=e}return u}var fi=class extends Lt{constructor(e=null,t=1,n=1,r,i,a,o,s,c=f,l=f,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},pi=new fr,mi=new H(.5,.5),hi=new U,gi=class{constructor(e=new Or,t=new Or,n=new Or,r=new Or,i=new Or,a=new Or){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Qe,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),pi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),pi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(pi)}intersectsSprite(e){return pi.center.set(0,0,0),pi.radius=.7071067811865476+mi.distanceTo(e.center),pi.applyMatrix4(e.matrixWorld),this.intersectsSphere(pi)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(hi.x=r.normal.x>0?e.max.x:e.min.x,hi.y=r.normal.y>0?e.max.y:e.min.y,hi.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(hi)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},_i=new Ut,vi=class e{constructor(){this.coordinateSystem=Qe,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];_i.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new gi),n[e].setFromProjectionMatrix(_i,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new gi),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},yi=class extends Ar{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new K(16777215),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},bi=new U,xi=new U,Si=new Ut,Ci=new Zr,wi=new fr,Ti=new U,Ei=new U,Di=class extends _n{constructor(e=new br,t=new yi){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)bi.fromBufferAttribute(t,e-1),xi.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=bi.distanceTo(xi);e.setAttribute(`lineDistance`,new cr(n,1))}else z(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wi.copy(n.boundingSphere),wi.applyMatrix4(r),wi.radius+=i,e.ray.intersectsSphere(wi)===!1)return;Si.copy(r).invert(),Ci.copy(e.ray).applyMatrix4(Si);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=Oi(this,e,Ci,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=Oi(this,e,Ci,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=Oi(this,e,Ci,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=Oi(this,e,Ci,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Oi(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(bi.fromBufferAttribute(s,i),xi.fromBufferAttribute(s,a),n.distanceSqToSegment(bi,xi,Ti,Ei)>r)return;Ti.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(Ti);if(!(c<t.near||c>t.far))return{distance:c,point:Ei.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var ki=new U,Ai=new U,ji=class extends Di{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)ki.fromBufferAttribute(t,e),Ai.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+ki.distanceTo(Ai);e.setAttribute(`lineDistance`,new cr(n,1))}else z(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},Mi=class extends Ar{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new K(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ni=new Ut,Pi=new Zr,Fi=new fr,Ii=new U,Li=class extends _n{constructor(e=new br,t=new Mi){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Fi.copy(n.boundingSphere),Fi.applyMatrix4(r),Fi.radius+=i,e.ray.intersectsSphere(Fi)===!1)return;Ni.copy(r).invert(),Pi.copy(e.ray).applyMatrix4(Ni);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);Ii.fromBufferAttribute(l,n),Ri(Ii,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)Ii.fromBufferAttribute(l,a),Ri(Ii,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Ri(e,t,n,r,i,a,o){let s=Pi.distanceSqToPoint(e);if(s<n){let n=new U;Pi.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var zi=class extends Lt{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Bi=class extends Lt{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Vi=class extends Lt{constructor(e,t,n=C,r,i,a,o=f,s=f,c,l=te,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Nt(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Hi=class extends Vi{constructor(e,t=C,n=301,r,i,a=f,o=f,s,c=te){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ui=class extends Lt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},J=class e extends br{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new cr(c,3)),this.setAttribute(`normal`,new cr(l,3)),this.setAttribute(`uv`,new cr(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new U;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Wi=class e extends br{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new U,g=new U;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=.5/r:_===p&&(C=-.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new cr(o,3)),this.setAttribute(`normal`,new cr(s,3)),this.setAttribute(`uv`,new cr(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Gi=class e extends br{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new U,l=new H;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new cr(a,3)),this.setAttribute(`normal`,new cr(o,3)),this.setAttribute(`uv`,new cr(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ki=class e extends br{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new cr(u,3)),this.setAttribute(`normal`,new cr(d,3)),this.setAttribute(`uv`,new cr(f,2));function _(){let a=new U,_=new U,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new H,m=new U,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},qi=class e extends Ki{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ji=class e extends br{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new cr(i,3)),this.setAttribute(`normal`,new cr(i.slice(),3)),this.setAttribute(`uv`,new cr(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new U,r=new U,i=new U;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new U;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new U;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new U,t=new U,n=new U,r=new U,o=new H,s=new H,c=new H;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},Yi=class e extends Ji{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Xi=class e extends br{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new cr(p,3)),this.setAttribute(`normal`,new cr(m,3)),this.setAttribute(`uv`,new cr(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},Zi=class e extends br{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new U,p=new H;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new cr(s,3)),this.setAttribute(`normal`,new cr(c,3)),this.setAttribute(`uv`,new cr(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Qi=class e extends br{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new U,d=new U,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new cr(p,3)),this.setAttribute(`normal`,new cr(m,3)),this.setAttribute(`uv`,new cr(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},$i=class e extends br{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new U,f=new U,p=new U;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new cr(c,3)),this.setAttribute(`normal`,new cr(l,3)),this.setAttribute(`uv`,new cr(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function ea(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(na(i))i.isRenderTargetTexture?(z(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(na(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function ta(e){let t={};for(let n=0;n<e.length;n++){let r=ea(e[n]);for(let e in r)t[e]=r[e]}return t}function na(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function ra(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function ia(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Dt.workingColorSpace}var aa={clone:ea,merge:ta},oa=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,sa=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ca=class extends Ar{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=oa,this.fragmentShader=sa,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ea(e.uniforms),this.uniformsGroups=ra(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new K().setHex(r.value);break;case`v2`:this.uniforms[n].value=new H().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new U().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new Rt().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new W().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new Ut().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},la=class extends ca{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},ua=class extends Ar{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new K(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new K(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new H(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $t,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},da=class extends Ar{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Ge,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},fa=class extends Ar{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function pa(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function ma(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var ha=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];validate_interval:{seek:{let a;linear_scan:{forward_scan:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break forward_scan;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break seek}a=t.length;break linear_scan}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break seek}a=n,n=0;break linear_scan}break validate_interval}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},ga=class extends ha{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:He,endingEnd:He}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ue:i=e,o=2*t-n;break;case We:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Ue:a=e,s=2*n-t;break;case We:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},_a=class extends ha{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},va=class extends ha{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},ya=class extends ha{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=Sa(n,t,g,y,r);i[p]=ba(x,o,_,b,m)}return i}};function ba(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function xa(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Sa(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=ba(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=xa(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Ca=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=pa(t,this.TimeBufferType),this.values=pa(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:pa(e.times,Array),values:pa(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),ma(e.settings)&&(n.settings={inTangents:pa(e.settings.inTangents,Array),outTangents:pa(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new va(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new _a(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ga(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ya(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case R:t=this.InterpolantFactoryMethodDiscrete;break;case ze:t=this.InterpolantFactoryMethodLinear;break;case Be:t=this.InterpolantFactoryMethodSmooth;break;case Ve:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return z(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return R;case this.InterpolantFactoryMethodLinear:return ze;case this.InterpolantFactoryMethodSmooth:return Be;case this.InterpolantFactoryMethodBezier:return Ve}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;ma(this.settings)&&(wa(this.settings.inTangents,e),wa(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;ma(this.settings)&&(Ta(this.settings.inTangents,e),Ta(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(B(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(B(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){B(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){B(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&et(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){B(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Be,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,ma(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function wa(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function Ta(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Ca.prototype.ValueTypeName=``,Ca.prototype.TimeBufferType=Float32Array,Ca.prototype.ValueBufferType=Float32Array,Ca.prototype.DefaultInterpolation=ze;var Ea=class extends Ca{constructor(e,t,n){super(e,t,n)}};Ea.prototype.ValueTypeName=`bool`,Ea.prototype.ValueBufferType=Array,Ea.prototype.DefaultInterpolation=R,Ea.prototype.InterpolantFactoryMethodLinear=void 0,Ea.prototype.InterpolantFactoryMethodSmooth=void 0;var Da=class extends Ca{constructor(e,t,n,r){super(e,t,n,r)}};Da.prototype.ValueTypeName=`color`;var Oa=class extends Ca{constructor(e,t,n,r){super(e,t,n,r)}};Oa.prototype.ValueTypeName=`number`;var ka=class extends ha{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)bt.slerpFlat(i,0,a,c-o,a,c,s);return i}},Aa=class extends Ca{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new ka(this.times,this.values,this.getValueSize(),e)}};Aa.prototype.ValueTypeName=`quaternion`,Aa.prototype.InterpolantFactoryMethodSmooth=void 0;var ja=class extends Ca{constructor(e,t,n){super(e,t,n)}};ja.prototype.ValueTypeName=`string`,ja.prototype.ValueBufferType=Array,ja.prototype.DefaultInterpolation=R,ja.prototype.InterpolantFactoryMethodLinear=void 0,ja.prototype.InterpolantFactoryMethodSmooth=void 0;var Ma=class extends Ca{constructor(e,t,n,r){super(e,t,n,r)}};Ma.prototype.ValueTypeName=`vector`;var Na=class extends _n{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new K(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Pa=class extends Na{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(_n.DEFAULT_UP),this.updateMatrix(),this.groundColor=new K(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Fa=new Ut,Ia=new U,La=new U,Ra=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new H(512,512),this.mapType=v,this.map=null,this.mapPass=null,this.matrix=new Ut,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new gi,this._frameExtents=new H(1,1),this._viewportCount=1,this._viewports=[new Rt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Ia.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ia),La.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(La),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Fa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Fa,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Fa)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},za=new U,Ba=new bt,Va=new U,Ha=class extends _n{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new Ut,this.projectionMatrix=new Ut,this.projectionMatrixInverse=new Ut,this.coordinateSystem=Qe,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(za,Ba,Va),Va.x===1&&Va.y===1&&Va.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(za,Ba,Va.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(za,Ba,Va),Va.x===1&&Va.y===1&&Va.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(za,Ba,Va.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ua=new U,Wa=new H,Ga=new H,Ka=class extends Ha{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ft*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(dt*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ft*2*Math.atan(Math.tan(dt*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ua.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ua.x,Ua.y).multiplyScalar(-e/Ua.z),Ua.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ua.x,Ua.y).multiplyScalar(-e/Ua.z)}getViewSize(e,t){return this.getViewBounds(e,Wa,Ga),t.subVectors(Ga,Wa)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(dt*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},qa=class extends Ra{constructor(){super(new Ka(90,1,.5,500)),this.isPointLightShadow=!0}},Ja=class extends Na{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new qa}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ya=class extends Ha{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Xa=class extends Ra{constructor(){super(new Ya(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Za=class extends Na{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(_n.DEFAULT_UP),this.updateMatrix(),this.target=new _n,this.shadow=new Xa}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Qa=-90,$a=1,eo=class extends _n{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Ka(Qa,$a,e,t);r.layers=this.layers,this.add(r);let i=new Ka(Qa,$a,e,t);i.layers=this.layers,this.add(i);let a=new Ka(Qa,$a,e,t);a.layers=this.layers,this.add(a);let o=new Ka(Qa,$a,e,t);o.layers=this.layers,this.add(o);let s=new Ka(Qa,$a,e,t);s.layers=this.layers,this.add(s);let c=new Ka(Qa,$a,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},to=class extends Ka{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},no=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=ro.bind(this),e.addEventListener(`visibilitychange`,this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener(`visibilitychange`,this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e===void 0?performance.now():e)-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function ro(){this._document.hidden===!1&&this.reset()}var io=`\\[\\]\\.:\\/`,ao=RegExp(`[\\[\\]\\.:\\/]`,`g`),oo=`[^\\[\\]\\.:\\/]`,so=`[^`+io.replace(`\\.`,``)+`]`,co=`((?:WC+[\\/:])*)`.replace(`WC`,oo),lo=`(WCOD+)?`.replace(`WCOD`,so),uo=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,oo),fo=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,oo),po=RegExp(`^`+co+lo+uo+fo+`$`),mo=[`material`,`materials`,`bones`,`map`],ho=class{constructor(e,t,n){let r=n||go.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},go=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(ao,``)}static parseTrackName(e){let t=po.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);mo.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){z(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){B(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){B(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){B(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){B(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){B(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){B(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){B(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){let e=n.nodeName;B(`PropertyBinding: Trying to update property for track: `+e+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){B(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){B(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};go.Composite=ho,go.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},go.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},go.prototype.GetterByBindingType=[go.prototype._getValue_direct,go.prototype._getValue_array,go.prototype._getValue_arrayElement,go.prototype._getValue_toArray],go.prototype.SetterByBindingTypeAndVersioning=[[go.prototype._setValue_direct,go.prototype._setValue_direct_setNeedsUpdate,go.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[go.prototype._setValue_array,go.prototype._setValue_array_setNeedsUpdate,go.prototype._setValue_array_setMatrixWorldNeedsUpdate],[go.prototype._setValue_arrayElement,go.prototype._setValue_arrayElement_setNeedsUpdate,go.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[go.prototype._setValue_fromArray,go.prototype._setValue_fromArray_setNeedsUpdate,go.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],a=class{constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},a.prototype.isMatrix2=!0;function _o(e,t,n,r){let i=vo(r);switch(n){case j:return e*t;case ne:return e*t/i.components*i.byteLength;case re:return e*t/i.components*i.byteLength;case ie:return e*t*2/i.components*i.byteLength;case ae:return e*t*2/i.components*i.byteLength;case ee:return e*t*3/i.components*i.byteLength;case M:return e*t*4/i.components*i.byteLength;case oe:return e*t*4/i.components*i.byteLength;case se:case ce:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case le:case P:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case de:case pe:return Math.max(e,16)*Math.max(t,8)/4;case ue:case fe:return Math.max(e,8)*Math.max(t,8)/2;case me:case he:case _e:case ve:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ge:case ye:case be:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case xe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Se:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Ce:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case we:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Te:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Ee:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case De:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Oe:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case ke:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Ae:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case je:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Me:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Ne:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Pe:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case F:case Fe:case Ie:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Le:case I:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Re:case L:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function vo(e){switch(e){case v:case y:return{byteLength:1,components:1};case x:case b:case T:return{byteLength:2,components:1};case E:case D:return{byteLength:2,components:4};case C:case S:case w:return{byteLength:4,components:1};case k:case A:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?z(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function yo(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function bo(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var Y={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},X={common:{diffuse:{value:new K(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new W},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new W}},envmap:{envMap:{value:null},envMapRotation:{value:new W},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new W}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new W}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new W},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new W},normalScale:{value:new H(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new W},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new W}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new W}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new W}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new K(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new K(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0},uvTransform:{value:new W}},sprite:{diffuse:{value:new K(16777215)},opacity:{value:1},center:{value:new H(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new W},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0}}},xo={basic:{uniforms:ta([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.fog]),vertexShader:Y.meshbasic_vert,fragmentShader:Y.meshbasic_frag},lambert:{uniforms:ta([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new K(0)},envMapIntensity:{value:1}}]),vertexShader:Y.meshlambert_vert,fragmentShader:Y.meshlambert_frag},phong:{uniforms:ta([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new K(0)},specular:{value:new K(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Y.meshphong_vert,fragmentShader:Y.meshphong_frag},standard:{uniforms:ta([X.common,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.roughnessmap,X.metalnessmap,X.fog,X.lights,{emissive:{value:new K(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Y.meshphysical_vert,fragmentShader:Y.meshphysical_frag},toon:{uniforms:ta([X.common,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.gradientmap,X.fog,X.lights,{emissive:{value:new K(0)}}]),vertexShader:Y.meshtoon_vert,fragmentShader:Y.meshtoon_frag},matcap:{uniforms:ta([X.common,X.bumpmap,X.normalmap,X.displacementmap,X.fog,{matcap:{value:null}}]),vertexShader:Y.meshmatcap_vert,fragmentShader:Y.meshmatcap_frag},points:{uniforms:ta([X.points,X.fog]),vertexShader:Y.points_vert,fragmentShader:Y.points_frag},dashed:{uniforms:ta([X.common,X.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Y.linedashed_vert,fragmentShader:Y.linedashed_frag},depth:{uniforms:ta([X.common,X.displacementmap]),vertexShader:Y.depth_vert,fragmentShader:Y.depth_frag},normal:{uniforms:ta([X.common,X.bumpmap,X.normalmap,X.displacementmap,{opacity:{value:1}}]),vertexShader:Y.meshnormal_vert,fragmentShader:Y.meshnormal_frag},sprite:{uniforms:ta([X.sprite,X.fog]),vertexShader:Y.sprite_vert,fragmentShader:Y.sprite_frag},background:{uniforms:{uvTransform:{value:new W},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Y.background_vert,fragmentShader:Y.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new W}},vertexShader:Y.backgroundCube_vert,fragmentShader:Y.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Y.cube_vert,fragmentShader:Y.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Y.equirect_vert,fragmentShader:Y.equirect_frag},distance:{uniforms:ta([X.common,X.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Y.distance_vert,fragmentShader:Y.distance_frag},shadow:{uniforms:ta([X.lights,X.fog,{color:{value:new K(0)},opacity:{value:1}}]),vertexShader:Y.shadow_vert,fragmentShader:Y.shadow_frag}};xo.physical={uniforms:ta([xo.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new W},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new W},clearcoatNormalScale:{value:new H(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new W},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new W},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new W},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new W},sheen:{value:0},sheenColor:{value:new K(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new W},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new W},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new W},transmissionSamplerSize:{value:new H},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new W},attenuationDistance:{value:0},attenuationColor:{value:new K(0)},specularColor:{value:new K(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new W},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new W},anisotropyVector:{value:new H},anisotropyMap:{value:null},anisotropyMapTransform:{value:new W}}]),vertexShader:Y.meshphysical_vert,fragmentShader:Y.meshphysical_frag};var So={r:0,b:0,g:0},Co=new Ut,wo=new W;wo.set(-1,0,0,0,1,0,0,0,1);function To(e,t,n,r,i,a){let o=new K(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new q(new J(1,1,1),new ca({name:`BackgroundCubeMaterial`,uniforms:ea(xo.backgroundCube.uniforms),vertexShader:xo.backgroundCube.vertexShader,fragmentShader:xo.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Co.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(wo),l.material.toneMapped=Dt.getTransfer(i.colorSpace)!==Ye,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new q(new Xi(2,2),new ca({name:`BackgroundMaterial`,uniforms:ea(xo.background.uniforms),vertexShader:xo.background.vertexShader,fragmentShader:xo.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Dt.getTransfer(i.colorSpace)!==Ye,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(So,ia(e)),n.buffers.color.setClear(So.r,So.g,So.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function Eo(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function Do(e,t,n){let r;function i(e){r=e}function a(t,i){e.drawArrays(r,t,i),n.update(i,r,1)}function o(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}function s(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}this.setMode=i,this.render=a,this.renderInstances=o,this.renderMultiDraw=s}function Oo(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(z(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&z(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&z(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function ko(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Or,s=new W,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Ao=class extends Bt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new zi(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new J(5,5,5),i=new ca({name:`CubemapFromEquirect`,uniforms:ea(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new q(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=h),new eo(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},jo=256,Mo=3,No=20,Po=256,Fo=16,Io=3,Lo=new U,Ro=new K,zo=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new eo(1,10,null),this._boxMesh=new q(new J(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Lo}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(Ro));let h=new eo(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ko(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Go(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(jo,gt(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?jo:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Bo(e,!1,!1),n=Math.log2(e)-Mo;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Bo(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ko()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Go()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Ho(),this._integrationMaterial=Uo());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/Fo);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-Io)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(Po*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Wo());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function Bo(e,t,n){return new Ao(e,{minFilter:_,generateMipmaps:t,type:T,colorSpace:qe,depthBuffer:n})}function Vo(e,t,n){return new ca({name:e,uniforms:t,vertexShader:Y.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Ho(){return Vo(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Po}u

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
	`)}function Uo(){return Vo(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Fo}},`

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
	`)}function Wo(){return Vo(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${No}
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
	`)}function Go(){return Vo(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function Ko(){return Vo(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function qo(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n)){let e=t.get(n).texture;return s(e,n.mapping)}{let r=n.image;if(r&&r.height>0){let i=new Ao(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new zo(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new zo(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function Jo(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&ot(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Yo(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?sr:or)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function Xo(e,t,n){let r;function i(e){r=e}let a,o;function s(e){a=e.type,o=e.bytesPerElement}function c(t,i){e.drawElements(r,i,a,t*o),n.update(i,r,1)}function l(t,i,s){s!==0&&(e.drawElementsInstanced(r,i,a,t*o,s),n.update(i,r,s))}function u(e,i,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,i,0,a,e,0,o);let s=0;for(let e=0;e<o;e++)s+=i[e];n.update(s,r,1)}this.setMode=i,this.setIndex=s,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function Zo(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:B(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Qo(e,t,n){let r=new WeakMap,i=new Rt;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new Vt(h,p,m,u);g.type=w,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new H(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function $o(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var es={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function ts(e,t,n,r,i,a){let o=new Bt(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new br;u.setAttribute(`position`,new cr([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new cr([0,2,0,0,2,0],2));let d=new la({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new q(u,d),p=new Ya(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new Bt(t,n,{type:T,depthBuffer:!1,stencilBuffer:!1}),c=new Bt(t,n,{type:T,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new Vi(t,n),a===!0&&(l.format=N,l.type=O)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},Dt.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=es[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var ns=new Lt,rs=new Vi(1,1),is=new Hi(1),as=new Vt,os=new Ht,ss=new zi,cs=[],ls=[],us=new Float32Array(16),ds=new Float32Array(9),fs=new Float32Array(4);function ps(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=cs[i];if(a===void 0&&(a=new Float32Array(i),cs[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function ms(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function hs(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function gs(e,t){let n=ls[t];n===void 0&&(n=new Int32Array(t),ls[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function _s(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function vs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ms(n,t))return;e.uniform2fv(this.addr,t),hs(n,t)}}function ys(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(ms(n,t))return;e.uniform3fv(this.addr,t),hs(n,t)}}function bs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ms(n,t))return;e.uniform4fv(this.addr,t),hs(n,t)}}function xs(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ms(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),hs(n,t)}else{if(ms(n,r))return;fs.set(r),e.uniformMatrix2fv(this.addr,!1,fs),hs(n,r)}}function Ss(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ms(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),hs(n,t)}else{if(ms(n,r))return;ds.set(r),e.uniformMatrix3fv(this.addr,!1,ds),hs(n,r)}}function Cs(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ms(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),hs(n,t)}else{if(ms(n,r))return;us.set(r),e.uniformMatrix4fv(this.addr,!1,us),hs(n,r)}}function ws(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Ts(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ms(n,t))return;e.uniform2iv(this.addr,t),hs(n,t)}}function Es(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ms(n,t))return;e.uniform3iv(this.addr,t),hs(n,t)}}function Ds(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ms(n,t))return;e.uniform4iv(this.addr,t),hs(n,t)}}function Os(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function ks(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ms(n,t))return;e.uniform2uiv(this.addr,t),hs(n,t)}}function As(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ms(n,t))return;e.uniform3uiv(this.addr,t),hs(n,t)}}function js(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ms(n,t))return;e.uniform4uiv(this.addr,t),hs(n,t)}}function Ms(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Ns(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?Ms(rs):ns,n.setTexture2D(t||a,i)}function Ps(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||os,i)}function Fs(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?Ms(is):ss,n.setTextureCube(t||a,i)}function Is(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||as,i)}function Ls(e){switch(e){case 5126:return _s;case 35664:return vs;case 35665:return ys;case 35666:return bs;case 35674:return xs;case 35675:return Ss;case 35676:return Cs;case 5124:case 35670:return ws;case 35667:case 35671:return Ts;case 35668:case 35672:return Es;case 35669:case 35673:return Ds;case 5125:return Os;case 36294:return ks;case 36295:return As;case 36296:return js;case 35678:case 36198:case 36298:case 36306:case 35682:return Ns;case 35679:case 36299:case 36307:return Ps;case 35680:case 36300:case 36308:case 36293:return Fs;case 36289:case 36303:case 36311:case 36292:return Is}}function Rs(e,t){e.uniform1fv(this.addr,t)}function zs(e,t){let n=ps(t,this.size,2);e.uniform2fv(this.addr,n)}function Bs(e,t){let n=ps(t,this.size,3);e.uniform3fv(this.addr,n)}function Vs(e,t){let n=ps(t,this.size,4);e.uniform4fv(this.addr,n)}function Hs(e,t){let n=ps(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Us(e,t){let n=ps(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Ws(e,t){let n=ps(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Gs(e,t){e.uniform1iv(this.addr,t)}function Ks(e,t){e.uniform2iv(this.addr,t)}function qs(e,t){e.uniform3iv(this.addr,t)}function Js(e,t){e.uniform4iv(this.addr,t)}function Ys(e,t){e.uniform1uiv(this.addr,t)}function Xs(e,t){e.uniform2uiv(this.addr,t)}function Zs(e,t){e.uniform3uiv(this.addr,t)}function Qs(e,t){e.uniform4uiv(this.addr,t)}function $s(e,t,n){let r=this.cache,i=t.length,a=gs(n,i);ms(r,a)||(e.uniform1iv(this.addr,a),hs(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?Ms(rs):ns;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function ec(e,t,n){let r=this.cache,i=t.length,a=gs(n,i);ms(r,a)||(e.uniform1iv(this.addr,a),hs(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||os,a[e])}function tc(e,t,n){let r=this.cache,i=t.length,a=gs(n,i);ms(r,a)||(e.uniform1iv(this.addr,a),hs(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?Ms(is):ss;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function nc(e,t,n){let r=this.cache,i=t.length,a=gs(n,i);ms(r,a)||(e.uniform1iv(this.addr,a),hs(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||as,a[e])}function rc(e){switch(e){case 5126:return Rs;case 35664:return zs;case 35665:return Bs;case 35666:return Vs;case 35674:return Hs;case 35675:return Us;case 35676:return Ws;case 5124:case 35670:return Gs;case 35667:case 35671:return Ks;case 35668:case 35672:return qs;case 35669:case 35673:return Js;case 5125:return Ys;case 36294:return Xs;case 36295:return Zs;case 36296:return Qs;case 35678:case 36198:case 36298:case 36306:case 35682:return $s;case 35679:case 36299:case 36307:return ec;case 35680:case 36300:case 36308:case 36293:return tc;case 36289:case 36303:case 36311:case 36292:return nc}}var ic=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ls(t.type)}},ac=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=rc(t.type)}},oc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},sc=/(\w+)(\])?(\[|\.)?/g;function cc(e,t){e.seq.push(t),e.map[t.id]=t}function lc(e,t,n){let r=e.name,i=r.length;for(sc.lastIndex=0;;){let a=sc.exec(r),o=sc.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){cc(n,l===void 0?new ic(s,e,t):new ac(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new oc(s),cc(n,e)),n=e}}}var uc=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);lc(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function dc(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var fc=37297,pc=0;function mc(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var hc=new W;function gc(e){Dt._getMatrix(hc,Dt.workingColorSpace,e);let t=`mat3( ${hc.elements.map(e=>e.toFixed(4))} )`;switch(Dt.getTransfer(e)){case Je:return[t,`LinearTransferOETF`];case Ye:return[t,`sRGBTransferOETF`];default:return z(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function _c(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+mc(e.getShaderSource(t),r)}return i}function vc(e,t){let n=gc(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var yc={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function bc(e,t){let n=yc[t];return n===void 0?(z(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var xc=new U;function Sc(){return Dt.getLuminanceCoefficients(xc),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${xc.x.toFixed(4)}, ${xc.y.toFixed(4)}, ${xc.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Cc(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Ec).join(`
`)}function wc(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Tc(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Ec(e){return e!==``}function Dc(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Oc(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var kc=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ac(e){return e.replace(kc,jc)}function jc(e,t){let n=Y[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return Ac(n)}var Mc=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nc(e){return e.replace(Mc,Pc)}function Pc(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function Fc(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var Ic={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function Lc(e){return Ic[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var Rc={302:`ENVMAP_MODE_REFRACTION`};function zc(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:Rc[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var Bc={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function Vc(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:Bc[e.combine]||`ENVMAP_BLENDING_NONE`}function Hc(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=Lc(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=zc(n),d=Vc(n),f=Cc(n),p=wc(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Ec).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Ec).join(`
`),g.length>0&&(g+=`
`)):(h=[Fc(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Ec).join(`
`),g=[Fc(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Y.tonemapping_pars_fragment,n.toneMapping===0?``:bc(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Y.colorspace_pars_fragment,vc(`linearToOutputTexel`,n.outputColorSpace),Sc(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Ec).join(`
`)),o=Ac(o),o=Dc(o,n),o=Oc(o,n),s=Ac(s),s=Dc(s,n),s=Oc(s,n),o=Nc(o),s=Nc(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=dc(i,i.VERTEX_SHADER,v),x=dc(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=_c(i,b,`vertex`),n=_c(i,x,`fragment`);B(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):z(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new uc(i,m),w=Tc(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,fc)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=pc++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var Uc=0,Wc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Gc(e),t.set(e,n)),n}},Gc=class{constructor(e){this.id=Uc++,this.code=e,this.usedTimes=0}};function Kc(e){return e===1030||e===37490||e===36285}function qc(e,t,n,r,i,a){let o=new en,s=new Wc,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&z(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=xo[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),ee=m.isInstancedMesh===!0,M=m.isBatchedMesh===!0,te=!!i.map,N=!!i.matcap,ne=!!b,re=ne&&b.isPMREMTexture===!0,ie=!!i.aoMap,ae=!!i.lightMap,oe=!!i.bumpMap&&i.wireframe===!1,se=!!i.normalMap,ce=!!i.displacementMap,le=!!i.emissiveMap,P=!!i.metalnessMap,ue=!!i.roughnessMap,de=i.anisotropy>0,fe=i.clearcoat>0,pe=i.diffuseRoughness>0,me=i.dispersion>0,he=i.retroreflectivity>0,ge=i.iridescence>0,_e=i.sheen>0,ve=i.transmission>0,ye=de&&!!i.anisotropyMap,be=fe&&!!i.clearcoatMap,xe=fe&&!!i.clearcoatNormalMap,Se=fe&&!!i.clearcoatRoughnessMap,Ce=pe&&!!i.diffuseRoughnessMap,we=ge&&!!i.iridescenceMap,Te=ge&&!!i.iridescenceThicknessMap,Ee=_e&&!!i.sheenColorMap,De=_e&&!!i.sheenRoughnessMap,Oe=!!i.specularMap,ke=!!i.specularColorMap,Ae=!!i.specularIntensityMap,je=ve&&!!i.transmissionMap,Me=ve&&!!i.thicknessMap,Ne=!!i.gradientMap,Pe=!!i.alphaMap,F=i.alphaTest>0,Fe=!!i.alphaHash,Ie=!!i.extensions,Le=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Le=e.toneMapping);let I=re?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Re={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:M,batchingColor:M&&m._colorsTexture!==null,instancing:ee,instancingColor:ee&&m.instanceColor!==null,instancingMorph:ee&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Dt.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:te,matcap:N,envMap:ne,envMapMode:ne&&b.mapping,envMapPMREM:re,envMapMaxLod:re?I.length-1:null,envMapSize:re?I[0].width:null,aoMap:ie,lightMap:ae,bumpMap:oe,normalMap:se,displacementMap:ce,emissiveMap:le,normalMapObjectSpace:se&&i.normalMapType===1,normalMapTangentSpace:se&&i.normalMapType===0,packedNormalMap:se&&i.normalMapType===0&&Kc(i.normalMap.format),metalnessMap:P,roughnessMap:ue,anisotropy:de,anisotropyMap:ye,clearcoat:fe,clearcoatMap:be,clearcoatNormalMap:xe,clearcoatRoughnessMap:Se,diffuseRoughness:pe,diffuseRoughnessMap:Ce,dispersion:me,retroreflection:he,iridescence:ge,iridescenceMap:we,iridescenceThicknessMap:Te,sheen:_e,sheenColorMap:Ee,sheenRoughnessMap:De,specularMap:Oe,specularColorMap:ke,specularIntensityMap:Ae,transmission:ve,transmissionMap:je,thicknessMap:Me,gradientMap:Ne,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Pe,alphaTest:F,alphaHash:Fe,combine:i.combine,mapUv:te&&p(i.map.channel),aoMapUv:ie&&p(i.aoMap.channel),lightMapUv:ae&&p(i.lightMap.channel),bumpMapUv:oe&&p(i.bumpMap.channel),normalMapUv:se&&p(i.normalMap.channel),displacementMapUv:ce&&p(i.displacementMap.channel),emissiveMapUv:le&&p(i.emissiveMap.channel),metalnessMapUv:P&&p(i.metalnessMap.channel),roughnessMapUv:ue&&p(i.roughnessMap.channel),anisotropyMapUv:ye&&p(i.anisotropyMap.channel),clearcoatMapUv:be&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:xe&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ce&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:we&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:De&&p(i.sheenRoughnessMap.channel),specularMapUv:Oe&&p(i.specularMap.channel),specularColorMapUv:ke&&p(i.specularColorMap.channel),specularIntensityMapUv:Ae&&p(i.specularIntensityMap.channel),transmissionMapUv:je&&p(i.transmissionMap.channel),thicknessMapUv:Me&&p(i.thicknessMap.channel),alphaMapUv:Pe&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(se||de),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(te||Pe),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&se===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Le,decodeVideoTexture:te&&i.map.isVideoTexture===!0&&Dt.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:le&&i.emissiveMap.isVideoTexture===!0&&Dt.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Ie&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Ie&&i.extensions.multiDraw===!0||M)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Re.vertexUv1s=c.has(1),Re.vertexUv2s=c.has(2),Re.vertexUv3s=c.has(3),c.clear(),Re}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=xo[t];n=aa.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new Hc(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function Jc(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function Yc(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Xc(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Zc(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||Yc),r.length>1&&r.sort(t||Xc),i.length>1&&i.sort(t||Xc)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function Qc(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Zc,e.set(t,[i])):n>=r.length?(i=new Zc,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function $c(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new U,color:new K};break;case`SpotLight`:n={position:new U,direction:new U,color:new K,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new U,color:new K,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new U,skyColor:new K,groundColor:new K};break;case`RectAreaLight`:n={color:new K,position:new U,halfWidth:new U,halfHeight:new U}}return e[t.id]=n,n}}}function el(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H};break;case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var tl=0;function nl(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function rl(e){let t=new $c,n=el(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new U);let i=new U,a=new Ut,o=new Ut;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(nl);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=X.LTC_FLOAT_1,r.rectAreaLTC2=X.LTC_FLOAT_2):(r.rectAreaLTC1=X.LTC_HALF_1,r.rectAreaLTC2=X.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=tl++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function il(e){let t=new rl(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function al(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new il(e),t.set(n,[a])):r>=i.length?(a=new il(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var ol=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,sl=`uniform sampler2D shadow_pass;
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
}`,cl=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],ll=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],ul=new Ut,dl=new U,fl=new U;function pl(e,t,n){let r=new gi,i=new H,a=new H,o=new Rt,s=new da,c=new fa,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},p=new ca({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new H},radius:{value:4}},vertexShader:ol,fragmentShader:sl}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let g=new br;g.setAttribute(`position`,new ar(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new q(g,p),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let y=this.type;this.render=function(t,n,s){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||t.length===0)return;this.type===2&&(z(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.state;p.setBlending(0),p.buffers.depth.getReversed()===!0?p.buffers.color.setClear(0,0,0,0):p.buffers.color.setClear(1,1,1,1),p.buffers.depth.setTest(!0),p.setScissorTest(!1);let m=y!==this.type;m&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){z(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let g=d.getFrameExtents();i.multiply(g),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/g.x),i.x=a.x*g.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/g.y),i.y=a.y*g.y,d.mapSize.y=a.y));let _=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=_,d.map===null||m===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){z(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new Bt(i.x,i.y,{format:ie,type:T,minFilter:h,magFilter:h,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new Vi(i.x,i.y,w),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=te,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=f,d.map.depthTexture.magFilter=f}else l.isPointLight?(d.map=new Ao(i.x),d.map.depthTexture=new Hi(i.x,C)):(d.map=new Bt(i.x,i.y),d.map.depthTexture=new Vi(i.x,i.y,C)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=te,this.type===1?(d.map.depthTexture.compareFunction=_?518:515,d.map.depthTexture.minFilter=h,d.map.depthTexture.magFilter=h):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=f,d.map.depthTexture.magFilter=f);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let v=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let y=d.camera.layers.mask&4294967294?d.camera.layers:s.layers;for(let t=0;t<v;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),dl.setFromMatrixPosition(l.matrixWorld),e.position.copy(dl),fl.copy(e.position),fl.add(cl[t]),e.up.copy(ll[t]),e.lookAt(fl),e.updateMatrixWorld(),n.makeTranslation(-dl.x,-dl.y,-dl.z),ul.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(ul,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),p.viewport(o)}r=d.getFrustum(t),S(n,s,i,l,y,this.type)}d.isPointLightShadow!==!0&&this.type===3&&b(d,s),d.needsUpdate=!1}y=this.type,v.needsUpdate=!1,e.setRenderTarget(c,l,d)};function b(n,r){let a=t.update(_);p.defines.VSM_SAMPLES!==n.blurSamples&&(p.defines.VSM_SAMPLES=n.blurSamples,m.defines.VSM_SAMPLES=n.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),n.mapPass===null?n.mapPass=new Bt(i.x,i.y,{format:ie,type:T}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),p.uniforms.shadow_pass.value=n.map.depthTexture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,p,_,null),m.uniforms.shadow_pass.value=n.mapPass.texture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,m,_,null)}function x(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function S(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=x(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=x(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)S(l[e],i,a,o,s,c)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function ml(e,t){function n(){let t=!1,n=new Rt,r=null,i=new Rt(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?P(e.DEPTH_TEST):ue(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=ct[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?P(e.STENCIL_TEST):ue(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new K(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,ee=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),M=!1,te=0,N=e.getParameter(e.VERSION);N.indexOf(`WebGL`)===-1?N.indexOf(`OpenGL ES`)!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),M=te>=2):(te=parseFloat(/^WebGL (\d)/.exec(N)[1]),M=te>=1);let ne=null,re={},ie=e.getParameter(e.SCISSOR_BOX),ae=e.getParameter(e.VIEWPORT),oe=new Rt().fromArray(ie),se=new Rt().fromArray(ae);function ce(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let le={};le[e.TEXTURE_2D]=ce(e.TEXTURE_2D,e.TEXTURE_2D,1),le[e.TEXTURE_CUBE_MAP]=ce(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[e.TEXTURE_2D_ARRAY]=ce(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),le[e.TEXTURE_3D]=ce(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),P(e.DEPTH_TEST),o.setFunc(3),ve(!1),ye(1),P(e.CULL_FACE),ge(0);function P(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function ue(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function de(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function fe(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function pe(t){return h!==t&&(e.useProgram(t),h=t,!0)}let me={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};me[103]=e.MIN,me[104]=e.MAX;let he={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ge(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(ue(e.BLEND),g=!1);else if(g===!1&&(P(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:B(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:B(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:B(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:B(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a=a||n,o=o||r,s=s||i,(n!==v||a!==x)&&(e.blendEquationSeparate(me[n],me[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(he[r],he[i],he[o],he[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function _e(t,n){t.side===2?ue(e.CULL_FACE):P(e.CULL_FACE);let r=t.side===1;n&&(r=!r),ve(r),t.blending===1&&t.transparent===!1?ge(0):ge(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),xe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?P(e.SAMPLE_ALPHA_TO_COVERAGE):ue(e.SAMPLE_ALPHA_TO_COVERAGE)}function ve(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function ye(t){t===0?ue(e.CULL_FACE):(P(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function be(t){t!==k&&(M&&e.lineWidth(t),k=t)}function xe(t,n,r){t?(P(e.POLYGON_OFFSET_FILL),(A!==n||j!==r)&&(A=n,j=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):ue(e.POLYGON_OFFSET_FILL)}function Se(t){t?P(e.SCISSOR_TEST):ue(e.SCISSOR_TEST)}function Ce(t){t===void 0&&(t=e.TEXTURE0+ee-1),ne!==t&&(e.activeTexture(t),ne=t)}function we(t,n,r){r===void 0&&(r=ne===null?e.TEXTURE0+ee-1:ne);let i=re[r];i===void 0&&(i={type:void 0,texture:void 0},re[r]=i),(i.type!==t||i.texture!==n)&&(ne!==r&&(e.activeTexture(r),ne=r),e.bindTexture(t,n||le[t]),i.type=t,i.texture=n)}function Te(){let t=re[ne];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Ee(){try{e.compressedTexImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}}function De(){try{e.compressedTexImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Oe(){try{e.texSubImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}}function ke(){try{e.texSubImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Ae(){try{e.compressedTexSubImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}}function je(){try{e.compressedTexSubImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Me(){try{e.texStorage2D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Ne(){try{e.texStorage3D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Pe(){try{e.texImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}}function F(){try{e.texImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Fe(t){return d[t]===void 0?e.getParameter(t):d[t]}function Ie(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Le(t){oe.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),oe.copy(t))}function I(t){se.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),se.copy(t))}function Re(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function L(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function R(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},ne=null,re={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new K(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,oe.set(0,0,e.canvas.width,e.canvas.height),se.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:P,disable:ue,bindFramebuffer:de,drawBuffers:fe,useProgram:pe,setBlending:ge,setMaterial:_e,setFlipSided:ve,setCullFace:ye,setLineWidth:be,setPolygonOffset:xe,setScissorTest:Se,activeTexture:Ce,bindTexture:we,unbindTexture:Te,compressedTexImage2D:Ee,compressedTexImage3D:De,texImage2D:Pe,texImage3D:F,pixelStorei:Ie,getParameter:Fe,updateUBOMapping:Re,uniformBlockBinding:L,texStorage2D:Me,texStorage3D:Ne,texSubImage2D:Oe,texSubImage3D:ke,compressedTexSubImage2D:Ae,compressedTexSubImage3D:je,scissor:Le,viewport:I,reset:R}}function hl(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new H,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function E(e,t){return T?new OffscreenCanvas(e,t):tt(`canvas`)}function D(e,t,n){let r=1,i=R(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=E(n,a));let o=t?E(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),z(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&z(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function O(e){return e.generateMipmaps}function k(t){e.generateMipmap(t)}function A(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function j(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];z(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||z(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?Je:Dt.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function ee(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,z(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function M(e,t){return O(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function te(e){let t=new WeakRef(e);r.get(e).__ref=t,C.add(t),w.register(e,t,t)}function ne(e){let t=r.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function re(e){ae(e.target)}function ie(e){oe(e.target)}function ae(e){e.removeEventListener(`dispose`,re),ne(e),ce(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function oe(e){e.removeEventListener(`dispose`,ie),ne(e),P(e)}function se(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?oe(t):ae(t))}C.clear(),b.clear()}function ce(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=S.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&le(e),Object.keys(i).length===0&&S.delete(n)}r.remove(e)}function le(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=S.get(i);delete a[n.__cacheKey],o.memory.textures--}function P(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&ae(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let ue=0;function de(){ue=0}function fe(){return ue}function pe(e){ue=e}function me(){let e=ue;return e>=i.maxTextures&&z(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),ue+=1,e}function he(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ge(t,i){let a=r.get(t);if(t.isVideoTexture&&Re(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)z(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)z(`WebGLRenderer: Texture marked for update but image is incomplete`);else{De(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function _e(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?De(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))}function ve(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?De(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)}function ye(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?Oe(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let be={[l]:e.REPEAT,[u]:e.CLAMP_TO_EDGE,[d]:e.MIRRORED_REPEAT},xe={[f]:e.NEAREST,[p]:e.NEAREST_MIPMAP_NEAREST,[m]:e.NEAREST_MIPMAP_LINEAR,[h]:e.LINEAR,[g]:e.LINEAR_MIPMAP_NEAREST,[_]:e.LINEAR_MIPMAP_LINEAR},Se={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function Ce(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&z(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,be[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,be[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,be[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,xe[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,xe[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,Se[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function we(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,re),te(n));let i=n.source,a=S.get(i);a===void 0&&(a={},S.set(i,a));let s=he(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&le(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function Te(e,t,n){return Math.floor(Math.floor(e/n)/t)}function Ee(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=Te(n.start,r.width,4),c=Te(t.start,r.width,4);n.start<=i+1&&a===c&&Te(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function De(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=we(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let d=r.get(u);if(u.version!==d.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=Dt.getPrimaries(Dt.workingColorSpace),r=o.colorSpace===``?null:Dt.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=D(o.image,!1,i.maxTextureSize);t=L(o,t);let r=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=j(o.internalFormat,r,f,o.normalized,o.colorSpace,o.isVideoTexture);Ce(c,o);let m,h=o.mipmaps,g=o.isVideoTexture!==!0,_=d.__version===void 0||l===!0,v=u.dataReady,y=M(o,t);if(o.isDepthTexture)p=ee(o.format===N,o.type),_&&(g?n.texStorage2D(e.TEXTURE_2D,1,p,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,p,t.width,t.height,0,r,f,null));else if(o.isDataTexture){if(h.length>0){g&&_&&n.texStorage2D(e.TEXTURE_2D,y,p,h[0].width,h[0].height);for(let t=0,i=h.length;t<i;t++)m=h[t],g?v&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,f,m.data):n.texImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,r,f,m.data);o.generateMipmaps=!1}else g?(_&&n.texStorage2D(e.TEXTURE_2D,y,p,t.width,t.height),v&&Ee(o,t,r,f)):n.texImage2D(e.TEXTURE_2D,0,p,t.width,t.height,0,r,f,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){g&&_&&n.texStorage3D(e.TEXTURE_2D_ARRAY,y,p,h[0].width,h[0].height,t.depth);for(let i=0,a=h.length;i<a;i++)if(m=h[i],o.format!==1023){if(r!==null){if(g){if(v){if(o.layerUpdates.size>0){let t=_o(m.width,m.height,o.format,o.type);for(let a of o.layerUpdates){let o=m.data.subarray(a*t/m.data.BYTES_PER_ELEMENT,(a+1)*t/m.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,m.width,m.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,m.width,m.height,t.depth,r,m.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,p,m.width,m.height,t.depth,0,m.data,0,0)}else z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else g?v&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,m.width,m.height,t.depth,r,f,m.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,p,m.width,m.height,t.depth,0,r,f,m.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{g&&_&&n.texStorage2D(e.TEXTURE_2D,y,p,h[0].width,h[0].height);for(let t=0,i=h.length;t<i;t++)m=h[t],o.format===1023?g?v&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,f,m.data):n.texImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,r,f,m.data):r===null?z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?v&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,m.data):n.compressedTexImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,m.data)}}else if(o.isDataArrayTexture){if(g){if(_&&n.texStorage3D(e.TEXTURE_2D_ARRAY,y,p,t.width,t.height,t.depth),v){if(o.layerUpdates.size>0){let i=_o(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,f,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,f,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,p,t.width,t.height,t.depth,0,r,f,t.data)}else if(o.isData3DTexture)g?(_&&n.texStorage3D(e.TEXTURE_3D,y,p,t.width,t.height,t.depth),v&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,f,t.data)):n.texImage3D(e.TEXTURE_3D,0,p,t.width,t.height,t.depth,0,r,f,t.data);else if(o.isFramebufferTexture){if(_){if(g)n.texStorage2D(e.TEXTURE_2D,y,p,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<y;t++)n.texImage2D(e.TEXTURE_2D,t,p,i,a,0,r,f,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),b.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&_){let t=R(h[0]);n.texStorage2D(e.TEXTURE_2D,y,p,t.width,t.height)}for(let t=0,i=h.length;t<i;t++)m=h[t],g?v&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,f,m):n.texImage2D(e.TEXTURE_2D,t,p,r,f,m);o.generateMipmaps=!1}else if(g){if(_){let r=R(t);n.texStorage2D(e.TEXTURE_2D,y,p,r.width,r.height)}v&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,f,t)}else n.texImage2D(e.TEXTURE_2D,0,p,r,f,t);O(o)&&o.mipmapsAutoUpdate===!0&&k(c),d.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function Oe(t,o,s){if(o.image.length!==6)return;let c=we(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=Dt.getPrimaries(Dt.workingColorSpace),r=o.colorSpace===``?null:Dt.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=D(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=L(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),v=j(o.internalFormat,g,_,o.normalized,o.colorSpace),y=o.isVideoTexture!==!0,b=u.__version===void 0||c===!0,x=l.dataReady,S=M(o,h);Ce(e.TEXTURE_CUBE_MAP,o);let C;if(o.isDepthTexture){if(v=ee(o.format===N,o.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=m[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];o.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=o.mipmaps,y&&b){C.length>0&&S++;let t=R(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}O(o)&&o.mipmapsAutoUpdate===!0&&k(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ke(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=j(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),I(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,Le(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function Ae(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=ee(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;I(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Le(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Le(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=j(o.internalFormat,c,l,o.normalized,o.colorSpace);I(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Le(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Le(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function je(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?ye(i.depthTexture,0):ge(i.depthTexture,0);let u=c.__webglTexture,d=Le(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)I(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)I(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Me(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)je(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?je(i.__webglFramebuffer[0],t,0):je(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),Ae(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),Ae(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}function Ne(t,n,i){let a=r.get(t);n!==void 0&&ke(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&Me(t)}function Pe(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,ie),te(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&I(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=j(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=Le(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),Ae(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),Ce(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)ke(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else ke(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);O(i)?k(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),Ce(c,a),ke(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),O(a)&&k(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),Ce(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)ke(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else ke(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);O(i)?k(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&Me(t)}function F(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(O(a)&&a.mipmapsAutoUpdate===!0){let t=A(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),k(t),n.unbindTexture()}}}let Fe=[];function Ie(t){if(t.samples>0){if(I(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(Fe.length=0,Fe.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&Fe.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Fe))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}}function Le(e){return Math.min(i.maxSamples,e.samples)}function I(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Re(e){let t=o.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}function L(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Dt.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&z(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):B(`WebGLTextures: Unsupported texture color space:`,n)),t}function R(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=me,this.resetTextureUnits=de,this.getTextureUnits=fe,this.setTextureUnits=pe,this.setTexture2D=ge,this.setTexture2DArray=_e,this.setTexture3D=ve,this.setTextureCube=ye,this.rebindTextures=Ne,this.setupRenderTarget=Pe,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=Ie,this.setupDepthRenderbuffer=Me,this.setupFrameBufferTexture=ke,this.useMultisampledRTT=I,this.dispose=se}function gl(e,t){function n(n,r=``){let i,a=Dt.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var _l=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,vl=`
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

}`,yl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ui(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ca({vertexShader:_l,fragmentShader:vl,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new q(new Xi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},bl=class extends lt{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new yl,g={},_=t.getContextAttributes(),y=null,b=null,x=[],S=[],w=new H,T=null,E=null,D=new Ka;D.viewport=new Rt;let k=new Ka;k.viewport=new Rt;let A=[D,k],j=new to,ee=null,ne=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=x[e];return t===void 0&&(t=new yn,x[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=x[e];return t===void 0&&(t=new yn,x[e]=t),t.getGripSpace()},this.getHand=function(e){let t=x[e];return t===void 0&&(t=new yn,x[e]=t),t.getHandSpace()};function re(e){let t=S.indexOf(e.inputSource);if(t===-1)return;let n=x[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ie(){r.removeEventListener(`select`,re),r.removeEventListener(`selectstart`,re),r.removeEventListener(`selectend`,re),r.removeEventListener(`squeeze`,re),r.removeEventListener(`squeezestart`,re),r.removeEventListener(`squeezeend`,re),r.removeEventListener(`end`,ie),r.removeEventListener(`inputsourceschange`,ae);for(let e=0;e<x.length;e++){let t=S[e];t!==null&&(S[e]=null,x[e].disconnect(t))}ee=null,ne=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(y),f=null,d=null,u=null,r=null,b=null,P.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(w.width,w.height,!1),E!==null){let e=E.camera;e.fov=E.fov,e.zoom=E.zoom,e.updateProjectionMatrix(),E=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&z(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&z(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(y=e.getRenderTarget(),r.addEventListener(`select`,re),r.addEventListener(`selectstart`,re),r.addEventListener(`selectend`,re),r.addEventListener(`squeeze`,re),r.addEventListener(`squeezestart`,re),r.addEventListener(`squeezeend`,re),r.addEventListener(`end`,ie),r.addEventListener(`inputsourceschange`,ae),_.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(w),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?N:te,a=_.stencil?O:C);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new Bt(d.textureWidth,d.textureHeight,{format:M,type:v,depthTexture:new Vi(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new Bt(f.framebufferWidth,f.framebufferHeight,{format:M,type:v,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),P.setContext(r),P.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function ae(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=S.indexOf(n);r>=0&&(S[r]=null,x[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=S.indexOf(n);if(r===-1){for(let e=0;e<x.length;e++)if(e>=S.length){S.push(n),r=e;break}else if(S[e]===null){S[e]=n,r=e;break}if(r===-1)break}let i=x[r];i&&i.connect(n)}}function oe(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),j.near=k.near=D.near=t,j.far=k.far=D.far=n,(ee!==j.near||ne!==j.far)&&(r.updateRenderState({depthNear:j.near,depthFar:j.far}),ee=j.near,ne=j.far),j.layers.mask=e.layers.mask|6,D.layers.mask=j.layers.mask&-5,k.layers.mask=j.layers.mask&-3;let i=e.parent,a=j.cameras;oe(j,i);for(let e=0;e<a.length;e++)oe(a[e],i);j.projectionMatrix.copy(D.projectionMatrix),j.projectionMatrixInverse.copy(D.projectionMatrixInverse),E===null&&e.isPerspectiveCamera&&(E={camera:e,fov:e.fov,zoom:e.zoom}),se(e,j,i)};function se(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=ft*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return j},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(j)},this.getCameraTexture=function(e){return g[e]};let ce=null;function le(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let i=!1;t.length!==j.cameras.length&&(j.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(b,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(b))}let o=A[n];o===void 0&&(o=new Ka,o.layers.enable(n),o.viewport=new Rt,A[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(j.matrix.copy(o.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale)),i===!0&&j.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new Ui,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<x.length;e++){let t=S[e],n=x[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ce&&ce(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}let P=new yo;P.setAnimationLoop(le),this.setAnimationLoop=function(e){ce=e},this.dispose=function(){}}},xl=new Ut,Sl=new W;Sl.set(-1,0,0,0,1,0,0,0,1);function Cl(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,ia(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(xl.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Sl),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function wl(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=o[e],r=h(t,s),i=n%16,a=i%r.boundary,l=i+a;n+=a,l!==0&&16-l<r.storage&&(n+=16-l),e===0&&(c=n),n+=r.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?z(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):z(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var Tl=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),El=null;function Dl(){return El===null&&(El=new fi(Tl,16,16,ie,T),El.name=`DFG_LUT`,El.minFilter=h,El.magFilter=h,El.wrapS=u,El.wrapT=u,El.generateMipmaps=!1,El.needsUpdate=!0),El}var Ol=class{constructor(e={}){let{canvas:t=nt(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=v}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([oe,ae,re]),g=new Set([v,C,x,O,E,D]),y=new Uint32Array(4),b=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]},w=null,k=null,A=[],j=[],ee=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,te=!1,N=null,ne=null,ie=null,se=null;this._outputColorSpace=Ke;let ce=0,le=0,P=null,ue=-1,de=null,fe=new Rt,pe=new Rt,me=null,he=new K(0),ge=0,_e=t.width,ve=t.height,ye=1,be=null,xe=null,Se=new Rt(0,0,_e,ve),Ce=new Rt(0,0,_e,ve),we=!1,Te=new gi,Ee=new vi,De=!1,Oe=!1,ke=new Ut,Ae=new U,je=new Rt,Me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ne=!1;function Pe(){return P===null?ye:1}let F=n;function Fe(e,n){return t.getContext(e,n)}let Ie,Le,I,Re,L,R,ze,Be,Ve,He,Ue,We,Ge,qe,Je,Ye,Xe,Ze,$e,et,tt,rt,at;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,lt,!1),t.addEventListener(`webglcontextrestored`,ut,!1),t.addEventListener(`webglcontextcreationerror`,dt,!1),F===null){let t=`webgl2`;if(F=Fe(t,e),F===null)throw Fe(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}ot()}catch(e){throw t.removeEventListener(`webglcontextlost`,lt,!1),t.removeEventListener(`webglcontextrestored`,ut,!1),t.removeEventListener(`webglcontextcreationerror`,dt,!1),B(`WebGLRenderer: `+e.message),e}function ot(){Ie=new Jo(F),Ie.init(),tt=new gl(F,Ie),Le=new Oo(F,Ie,e,tt),I=new ml(F,Ie),Le.reversedDepthBuffer&&d&&I.buffers.depth.setReversed(!0),ne=F.createFramebuffer(),ie=F.createFramebuffer(),se=F.createFramebuffer(),Re=new Zo(F),L=new Jc,R=new hl(F,Ie,I,L,Le,tt,Re),ze=new qo(M),Be=new bo(F),rt=new Eo(F,Be),Ve=new Yo(F,Be,Re,rt),He=new $o(F,Ve,Be,rt,Re),Ze=new Qo(F,Le,R),Je=new ko(L),Ue=new qc(M,ze,Ie,Le,rt,Je),We=new Cl(M,L),Ge=new Qc,qe=new al(Ie),Xe=new To(M,ze,I,He,p,s),Ye=new pl(M,He,Le),at=new wl(F,Re,Le,I),$e=new Do(F,Ie,Re),et=new Xo(F,Ie,Re),Re.programs=Ue.programs,M.capabilities=Le,M.extensions=Ie,M.properties=L,M.renderLists=Ge,M.shadowMap=Ye,M.state=I,M.info=Re}m!==1009&&(ee=new ts(m,t.width,t.height,o,r,i));let ct=new bl(M,F);this.xr=ct,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let e=Ie.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Ie.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ye},this.setPixelRatio=function(e){e!==void 0&&(ye=e,this.setSize(_e,ve,!1))},this.getSize=function(e){return e.set(_e,ve)},this.setSize=function(e,n,r=!0){ct.isPresenting?z(`WebGLRenderer: Can't change size while VR device is presenting.`):(_e=e,ve=n,t.width=Math.floor(e*ye),t.height=Math.floor(n*ye),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ee!==null&&ee.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(_e*ye,ve*ye).floor()},this.setDrawingBufferSize=function(e,n,r){_e=e,ve=n,ye=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)B(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){z(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ee.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(fe)},this.getViewport=function(e){return e.copy(Se)},this.setViewport=function(e,t,n,r){e.isVector4?Se.set(e.x,e.y,e.z,e.w):Se.set(e,t,n,r),I.viewport(fe.copy(Se).multiplyScalar(Pe()).round())},this.getScissor=function(e){return e.copy(Ce)},this.setScissor=function(e,t,n,r){e.isVector4?Ce.set(e.x,e.y,e.z,e.w):Ce.set(e,t,n,r),I.scissor(pe.copy(Ce).multiplyScalar(Pe()).round())},this.getScissorTest=function(){return we},this.setScissorTest=function(e){I.setScissorTest(we=e)},this.setOpaqueSort=function(e){be=e},this.setTransparentSort=function(e){xe=e},this.getClearColor=function(e){return e.copy(Xe.getClearColor())},this.setClearColor=function(){Xe.setClearColor(...arguments)},this.getClearAlpha=function(){return Xe.getClearAlpha()},this.setClearAlpha=function(){Xe.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(P!==null){let t=P.texture.format;e=h.has(t)}if(e){let e=P.texture.type,t=g.has(e),n=Xe.getClearColor(),r=Xe.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(y[0]=i,y[1]=a,y[2]=o,y[3]=r,F.clearBufferuiv(F.COLOR,0,y)):(b[0]=i,b[1]=a,b[2]=o,b[3]=r,F.clearBufferiv(F.COLOR,0,b))}else r|=F.COLOR_BUFFER_BIT}t&&(r|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),r!==0&&F.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),N=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,lt,!1),t.removeEventListener(`webglcontextrestored`,ut,!1),t.removeEventListener(`webglcontextcreationerror`,dt,!1),Xe.dispose(),Ge.dispose(),qe.dispose(),R.dispose(),L.dispose(),ze.dispose(),He.dispose(),Ve.dispose(),rt.dispose(),at.dispose(),Ue.dispose(),ct.dispose(),ct.removeEventListener(`sessionstart`,_t),ct.removeEventListener(`sessionend`,vt),yt.stop()};function lt(e){e.preventDefault(),it(`WebGLRenderer: Context Lost.`),te=!0}function ut(){it(`WebGLRenderer: Context Restored.`),te=!1;let e=Re.autoReset,t=Ye.enabled,n=Ye.autoUpdate,r=Ye.needsUpdate,i=Ye.type;ot(),Re.autoReset=e,Ye.enabled=t,Ye.autoUpdate=n,Ye.needsUpdate=r,Ye.type=i}function dt(e){B(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function ft(e){let t=e.target;t.removeEventListener(`dispose`,ft),pt(t)}function pt(e){V(e),L.remove(e)}function V(e){let t=L.get(e).programs;t!==void 0&&(t.forEach(function(e){Ue.releaseProgram(e)}),e.isShaderMaterial&&Ue.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Me);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=kt(e,t,n,r,i);I.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Ve.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;rt.setup(i,r,s,n,c);let h,g=$e;if(c!==null&&(h=Be.get(c),g=et,g.setIndex(h)),i.isMesh)r.wireframe===!0?(I.setLineWidth(r.wireframeLinewidth*Pe()),g.setMode(F.LINES)):g.setMode(F.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),I.setLineWidth(e*Pe()),i.isLineSegments?g.setMode(F.LINES):i.isLineLoop?g.setMode(F.LINE_LOOP):g.setMode(F.LINE_STRIP)}else i.isPoints?g.setMode(F.POINTS):i.isSprite&&g.setMode(F.TRIANGLES);if(i.isBatchedMesh){if(Ie.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Be.get(c).bytesPerElement:1,o=L.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(F,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function mt(e,t,n,r){N!==null&&e.isNodeMaterial&&N.setObject(r,e),De===!0&&Je.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,wt(e,t,r),e.side=0,e.needsUpdate=!0,wt(e,t,r),e.side=2):wt(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),N!==null&&N.renderStart(e,t,n),k=qe.get(n),k.init(t),j.push(k),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),k.setupLights(),N!==null&&N.updateLights(k.state.lightsArray),Oe=this.localClippingEnabled,De=Je.init(this.clippingPlanes,Oe),De===!0&&Je.setGlobalState(this.clippingPlanes,t),N!==null&&Ye.render(k.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];mt(o,n,t,e),r.add(o)}else mt(i,n,t,e),r.add(i)}}),k=j.pop(),N!==null&&N.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=L.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Ie.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let ht=null;function gt(e){ht&&ht(e)}function _t(){yt.stop()}function vt(){yt.start()}let yt=new yo;yt.setAnimationLoop(gt),typeof self<`u`&&yt.setContext(self),this.setAnimationLoop=function(e){ht=e,ct.setAnimationLoop(e),e===null?yt.stop():yt.start()},ct.addEventListener(`sessionstart`,_t),ct.addEventListener(`sessionend`,vt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){B(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(te===!0)return;N!==null&&N.renderStart(e,t);let n=ct.enabled===!0&&ct.isPresenting===!0,r=ee!==null&&(P===null||n)&&ee.begin(M,P);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(ee===null||ee.isCompositing()===!1)&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(t),t=ct.getCamera()),e.isScene===!0&&e.onBeforeRender(M,e,t,P),k=qe.get(e,j.length),k.init(t),k.state.textureUnits=R.getTextureUnits(),j.push(k),ke.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Ee.setFromArrayCamera(t):Te.setFromProjectionMatrix(ke,Qe,t.reversedDepth),Oe=this.localClippingEnabled,De=Je.init(this.clippingPlanes,Oe),w=Ge.get(e,A.length),w.init(),A.push(w),this.info.render.frame++,ct.enabled===!0&&ct.isPresenting===!0){let e=M.xr.getDepthSensingMesh();e!==null&&H(e,t,-1/0,M.sortObjects)}H(e,t,0,M.sortObjects),w.finish(),N!==null&&N.updateLights(k.state.lightsArray),M.sortObjects===!0&&w.sort(be,xe),Ne=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,Ne&&Xe.addToRenderList(w,e),this.info.autoReset===!0&&this.info.reset(),De===!0&&Je.beginShadows();let i=k.state.shadowsArray;if(Ye.render(i,e,t),De===!0&&Je.endShadows(),(r&&ee.hasRenderPass())===!1){let n=w.opaque,r=w.transmissive;if(k.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++){let a=i[t];xt(n,r,e,a)}Ne&&Xe.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];bt(w,e,n,n.viewport)}}else r.length>0&&xt(n,r,e,t),Ne&&Xe.render(e),bt(w,e,t)}P!==null&&le===0&&(R.updateMultisampleRenderTarget(P),R.updateRenderTargetMipmap(P)),r&&ee.end(M),e.isScene===!0&&e.onAfterRender(M,e,t),rt.resetDefaultState(),ue=-1,de=null,j.pop(),j.length>0?(k=j[j.length-1],R.setTextureUnits(k.state.textureUnits),De===!0&&Je.setGlobalState(M.clippingPlanes,k.state.camera)):k=null,A.pop(),w=A.length>0?A[A.length-1]:null,N!==null&&N.renderEnd()};function H(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)k.pushLight(e),e.castShadow&&k.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Ee:Te;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&je.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ke);let i=He.update(e),a=e.material;a.visible&&w.push(e,i,a,n,je.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Ee:Te;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=He.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),je.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),je.copy(e.boundingSphere.center)),je.applyMatrix4(e.matrixWorld).applyMatrix4(ke)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&w.push(e,i,c,n,je.z,s,t)}}else a.visible&&w.push(e,i,a,n,je.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)H(i[e],t,n,r)}function bt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;k.setupLightsView(n),De===!0&&Je.setGlobalState(M.clippingPlanes,n),r&&I.viewport(fe.copy(r)),i.length>0&&St(i,t,n),a.length>0&&St(a,t,n),o.length>0&&St(o,t,n),I.buffers.depth.setTest(!0),I.buffers.depth.setMask(!0),I.buffers.color.setMask(!0),I.setPolygonOffset(!1)}function xt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(k.state.transmissionRenderTarget[r.id]===void 0){let e=Ie.has(`EXT_color_buffer_half_float`)||Ie.has(`EXT_color_buffer_float`);k.state.transmissionRenderTarget[r.id]=new Bt(1,1,{generateMipmaps:!0,type:e?T:v,minFilter:_,samples:Math.max(4,Le.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Dt.workingColorSpace})}let a=k.state.transmissionRenderTarget[r.id],o=r.viewport||fe;a.setSize(o.z*M.transmissionResolutionScale,o.w*M.transmissionResolutionScale);let s=M.getRenderTarget(),c=M.getActiveCubeFace(),l=M.getActiveMipmapLevel();M.setRenderTarget(a),M.getClearColor(he),ge=M.getClearAlpha(),ge<1&&M.setClearColor(16777215,.5),M.clear(),Ne&&Xe.render(n);let u=M.toneMapping;M.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),k.setupLightsView(r),De===!0&&Je.setGlobalState(M.clippingPlanes,r),St(e,n,r),R.updateMultisampleRenderTarget(a),R.updateRenderTargetMipmap(a),Ie.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,W(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(R.updateMultisampleRenderTarget(a),R.updateRenderTargetMipmap(a))}M.setRenderTarget(s,c,l),M.setClearColor(he,ge),d!==void 0&&(r.viewport=d),M.toneMapping=u}function St(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&W(o,t,n,s,l,c)}}function W(e,t,n,r,i,a){N!==null&&i.isNodeMaterial&&N.setObject(e,i),e.onBeforeRender(M,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(M,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,M.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,M.renderBufferDirect(n,t,r,i,e,a),i.side=2):M.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(M,t,n,r,i,a)}function Ct(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function wt(e,t,n){t.isScene!==!0&&(t=Me);let r=L.get(e),i=k.state.lights,a=k.state.shadowsArray,o=i.state.version,s=Ue.getParameters(e,i.state,a,t,n,k.state.lightProbeGridArray),c=Ue.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ze.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,ft),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Ot(e,s),d}else s.uniforms=Ue.getUniforms(e),N!==null&&e.isNodeMaterial&&N.build(e,n,s),e.onBeforeCompile(s,M),d=Ue.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Je.uniform),Ot(e,s),r.needsLights=jt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Ct(k.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Tt(e,t,n,r,i){let a=L.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=wt(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function Et(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=uc.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Ot(e,t){let n=L.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function kt(e,t,n,r,i){t.isScene!==!0&&(t=Me),R.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=P===null?M.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Dt.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=ze.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(h=M.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=L.get(r),y=k.state.lights;if(De===!0&&(Oe===!0||e!==de)){let t=e===de&&r.id===ue;Je.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Je.numPlanes||v.numIntersection!==Je.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===Ct(k.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let C=v.currentProgram;(b===!0||x===!0)&&(C=x===!0?Tt(r,t,i,s,h):wt(r,t,i),N&&r.isNodeMaterial&&N.onUpdateProgram(r,C,v));let w=!1,T=!1,E=!1,D=C.getUniforms(),O=v.uniforms;if(I.useProgram(C.program)&&(w=!0,T=!0,E=!0),r.id!==ue&&(ue=r.id,T=!0),w||de!==e){I.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),D.setValue(F,`projectionMatrix`,e.projectionMatrix),D.setValue(F,`viewMatrix`,e.matrixWorldInverse);let t=D.map.cameraPosition;t!==void 0&&t.setValue(F,Ae.setFromMatrixPosition(e.matrixWorld)),Le.logarithmicDepthBuffer&&D.setValue(F,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&D.setValue(F,`isOrthographic`,e.isOrthographicCamera===!0),de!==e&&(de=e,T=!0,E=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&D.setValue(F,`sunShadowMap`,y.state.sunShadowMap,R),y.state.directionalShadowMap.length>0&&D.setValue(F,`directionalShadowMap`,y.state.directionalShadowMap,R),y.state.spotShadowMap.length>0&&D.setValue(F,`spotShadowMap`,y.state.spotShadowMap,R),y.state.pointShadowMap.length>0&&D.setValue(F,`pointShadowMap`,y.state.pointShadowMap,R)),i.isSkinnedMesh){D.setOptional(F,i,`bindMatrix`),D.setOptional(F,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),D.setValue(F,`boneTexture`,e.boneTexture,R))}i.isBatchedMesh&&(D.setOptional(F,i,`batchingTexture`),D.setValue(F,`batchingTexture`,i._matricesTexture,R),D.setOptional(F,i,`batchingIdTexture`),D.setValue(F,`batchingIdTexture`,i._indirectTexture,R),D.setOptional(F,i,`batchingColorTexture`),i._colorsTexture!==null&&D.setValue(F,`batchingColorTexture`,i._colorsTexture,R));let A=n.morphAttributes;if((A.position!==void 0||A.normal!==void 0||A.color!==void 0)&&Ze.update(i,n,C),(T||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,D.setValue(F,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=Dl()),T){if(D.setValue(F,`toneMappingExposure`,M.toneMappingExposure),v.needsLights&&At(O,E),a&&r.fog===!0&&We.refreshFogUniforms(O,a),We.refreshMaterialUniforms(O,r,ye,ve,k.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=S,t=0;for(let n of k.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution}uc.upload(F,Et(v),O,R)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(uc.upload(F,Et(v),O,R),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&D.setValue(F,`center`,i.center),D.setValue(F,`modelViewMatrix`,i.modelViewMatrix),D.setValue(F,`normalMatrix`,i.normalMatrix),D.setValue(F,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];at.update(n,C),at.bind(n,C)}}return C}function At(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function jt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return ce},this.getActiveMipmapLevel=function(){return le},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(e,t,n){let r=L.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),L.get(e.texture).__webglTexture=t,L.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=L.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){P=e,ce=t,le=n;let r=null,i=!1,a=!1;if(e){let o=L.get(e);if(o.__useDefaultFramebuffer!==void 0){I.bindFramebuffer(F.FRAMEBUFFER,o.__webglFramebuffer),fe.copy(e.viewport),pe.copy(e.scissor),me=e.scissorTest,I.viewport(fe),I.scissor(pe),I.setScissorTest(me),ue=-1;return}if(o.__webglFramebuffer===void 0)R.setupRenderTarget(e);else if(o.__hasExternalTextures)R.rebindTextures(e,L.get(e.texture).__webglTexture,L.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&L.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);R.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=L.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&R.useMultisampledRTT(e)===!1?L.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,fe.copy(e.viewport),pe.copy(e.scissor),me=e.scissorTest}else fe.copy(Se).multiplyScalar(ye).floor(),pe.copy(Ce).multiplyScalar(ye).floor(),me=we;if(n!==0&&(r=ne),I.bindFramebuffer(F.FRAMEBUFFER,r)&&I.drawBuffers(e,r),I.viewport(fe),I.scissor(pe),I.setScissorTest(me),i){let r=L.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=L.get(e.textures[t]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=L.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,t.__webglTexture,n)}ue=-1};function Mt(e){let t=L.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Le.textureFormatReadable(e.format),t.__typeReadable=Le.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){I.bindFramebuffer(F.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let u=Mt(o);if(u.__formatReadable===!1){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&F.readPixels(t,n,r,i,tt.convert(c),tt.convert(l),a)}finally{let e=P===null?null:L.get(P).__webglFramebuffer;I.bindFramebuffer(F.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){I.bindFramebuffer(F.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let d=Mt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,f),F.bufferData(F.PIXEL_PACK_BUFFER,a.byteLength,F.STREAM_READ),F.readPixels(t,n,r,i,tt.convert(l),tt.convert(u),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let p=P===null?null:L.get(P).__webglFramebuffer;I.bindFramebuffer(F.FRAMEBUFFER,p);let m=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await st(F,m,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,f),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,a),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(f),F.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;R.setTexture2D(e,0),F.copyTexSubImage2D(F.TEXTURE_2D,n,0,0,o,s,i,a),I.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=tt.convert(t.format),_=tt.convert(t.type),v;t.isData3DTexture?(R.setTexture3D(t,0),v=F.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(R.setTexture2DArray(t,0),v=F.TEXTURE_2D_ARRAY):(R.setTexture2D(t,0),v=F.TEXTURE_2D),I.activeTexture(F.TEXTURE0),I.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,t.flipY),I.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),I.pixelStorei(F.UNPACK_ALIGNMENT,t.unpackAlignment);let y=I.getParameter(F.UNPACK_ROW_LENGTH),b=I.getParameter(F.UNPACK_IMAGE_HEIGHT),x=I.getParameter(F.UNPACK_SKIP_PIXELS),S=I.getParameter(F.UNPACK_SKIP_ROWS),C=I.getParameter(F.UNPACK_SKIP_IMAGES);I.pixelStorei(F.UNPACK_ROW_LENGTH,h.width),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,h.height),I.pixelStorei(F.UNPACK_SKIP_PIXELS,l),I.pixelStorei(F.UNPACK_SKIP_ROWS,u),I.pixelStorei(F.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=L.get(e),r=L.get(t),h=L.get(n.__renderTarget),g=L.get(r.__renderTarget);I.bindFramebuffer(F.READ_FRAMEBUFFER,h.__webglFramebuffer),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,L.get(e).__webglTexture,i,d+n),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,L.get(t).__webglTexture,a,m+n)),F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.DEPTH_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||L.has(e)){let n=L.get(e),r=L.get(t);I.bindFramebuffer(F.READ_FRAMEBUFFER,ie),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,se);for(let e=0;e<c;e++)w?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,n.__webglTexture,i),T?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,r.__webglTexture,a),i===0?T?F.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):F.copyTexSubImage2D(v,a,f,p,l,u,o,s):F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.COLOR_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?F.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h);I.pixelStorei(F.UNPACK_ROW_LENGTH,y),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,b),I.pixelStorei(F.UNPACK_SKIP_PIXELS,x),I.pixelStorei(F.UNPACK_SKIP_ROWS,S),I.pixelStorei(F.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&F.generateMipmap(v),I.unbindTexture()},this.initRenderTarget=function(e){L.get(e).__webglFramebuffer===void 0&&R.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?R.setTextureCube(e,0):e.isData3DTexture?R.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?R.setTexture2DArray(e,0):R.setTexture2D(e,0),I.unbindTexture()},this.resetState=function(){ce=0,le=0,P=null,I.reset(),rt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Qe}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Dt._getUnpackColorSpace()}},kl={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`},Al=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},jl=new Ya(-1,1,1,-1,0,1),Ml=new class extends br{constructor(){super(),this.setAttribute(`position`,new cr([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new cr([0,2,0,0,2,0],2))}},Nl=class{constructor(e){this._mesh=new q(Ml,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,jl)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},Pl=class extends Al{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof ca?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=aa.clone(e.uniforms),this.material=new ca({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Nl(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},Fl=class extends Al{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,4294967295),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,4294967295),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},Il=class extends Al{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},Ll=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new H);this._width=n.width,this._height=n.height,t=new Bt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:T}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Pl(kl),this.copyPass.material.blending=0,this.timer=new no}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,4294967295)}this.swapBuffers()}Fl!==void 0&&(r instanceof Fl?n=!0:r instanceof Il&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new H);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},Rl=class extends Al{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new K}render(e,t,n){let r=e.autoClear;e.autoClear=!1;let i,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},zl={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new K(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`},Bl=class e extends Al{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new H(256,256):new H(e.x,e.y),this.clearColor=new K(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Bt(i,a,{type:T,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new Bt(i,a,{type:T,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new Bt(i,a,{type:T,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=zl;this.highPassUniforms=aa.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ca({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new H(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=aa.clone(kl.uniforms),this.blendMaterial=new ca({uniforms:this.copyUniforms,vertexShader:kl.vertexShader,fragmentShader:kl.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new K,this._oldClearAlpha=1,this._basic=new Qr,this._fsQuad=new Nl(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new H(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(r),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new ca({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new H(.5,.5)},direction:{value:new H(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new ca({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Bl.BlurDirectionX=new H(1,0),Bl.BlurDirectionY=new H(0,1);var Vl={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`},Hl=class extends Al{constructor(){super(),this.isOutputPass=!0,this.uniforms=aa.clone(Vl.uniforms),this.material=new la({name:Vl.name,uniforms:this.uniforms,vertexShader:Vl.vertexShader,fragmentShader:Vl.fragmentShader}),this._fsQuad=new Nl(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Dt.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},Ul=class{constructor(){this.handlers=new Map}on(e,t){let n=this.handlers.get(e);return n||(n=[],this.handlers.set(e,n)),n.push(t),()=>{let e=n.indexOf(t);e>=0&&n.splice(e,1)}}onAny(e){return this.on(`*`,e)}emit(e,t={}){let n=this.handlers.get(e);if(n)for(let r=0;r<n.length;r++)n[r](t,e);let r=this.handlers.get(`*`);if(r)for(let n=0;n<r.length;n++)r[n](t,e)}clear(){this.handlers.clear()}},Wl=Math.PI*2,Gl=(e,t,n)=>e<t?t:e>n?n:e;function Kl(e){return e=(e+Math.PI)%Wl,e<0&&(e+=Wl),e-Math.PI}var ql=(e,t)=>Kl(t-e);function Jl(e,t,n){let r=ql(e,t);return Kl(Math.abs(r)<=n?t:e+Math.sign(r)*n)}var Yl=(e,t)=>Math.atan2(e,t),Xl=class{constructor(e=1){this.seed(e)}seed(e){this.a=e>>>0||2654435769}next(){let e=this.a=this.a+1831565813|0,t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}range(e,t){return e+(t-e)*this.next()}int(e,t){return Math.floor(e+(t-e+1)*this.next())}chance(e){return this.next()<e}sign(){return this.next()<.5?-1:1}pick(e){return e[Math.floor(this.next()*e.length)]}shuffle(e){for(let t=e.length-1;t>0;t--){let n=Math.floor(this.next()*(t+1)),r=e[t];e[t]=e[n],e[n]=r}return e}weighted(e,t){let n=0;for(let r of e)n+=t(r);let r=this.next()*n;for(let n of e)if(r-=t(n),r<=0)return n;return e[e.length-1]}},Zl={x:0,z:7.5},Ql={radius:.45,maxHp:120,moveSpeed:7.4,accel:80,decel:55,attackMoveMul:.28,dashSpeed:30,dashTime:.17,dashIframes:.32,dashCooldown:.8,dashCharges:1,perfectWindow:.24,hurtIframes:.86,skillCooldown:8.5,skillRange:7.5,skillRadius:6,skillDamage:72,skillAirTime:.4,skillRecover:.22,magnetRadius:3.8,critChance:.06,critMul:1.8},$l=[{windup:.075,active:.09,recover:.2,damage:15,range:3,arc:155,lunge:9.5,knockback:5.5,stagger:.25,hitstop:.045},{windup:.075,active:.09,recover:.22,damage:17,range:3.15,arc:165,lunge:9.5,knockback:6.5,stagger:.25,hitstop:.05},{windup:.12,active:.15,recover:.3,damage:32,range:3.75,arc:360,lunge:6,knockback:13,stagger:.45,hitstop:.085}],eu=.55,tu={max:100,hitGain:2.35,killGain:4.5,perfectGain:18,hurtLoss:12,damageMul:1.85,radiusMul:1.38};function nu(e){return 10+(e-1)*8}var ru={hound:{name:`裂隙猎犬`,hp:42,radius:.62,speed:5.3,mass:1,xp:3,damage:9,kbResist:0,height:1.1},sentinel:{name:`虚空哨兵`,hp:34,radius:.55,speed:4.6,mass:.8,xp:4,damage:7,kbResist:.15,height:2.2},bulwark:{name:`重装守卫`,hp:160,radius:.95,speed:2.4,mass:4,xp:9,damage:15,kbResist:.85,height:2.6},mite:{name:`爆裂虫`,hp:14,radius:.42,speed:7,mass:.5,xp:2,damage:15,kbResist:0,height:.6},wraith:{name:`裂隙游魂`,hp:120,radius:.6,speed:6.5,mass:1,xp:40,damage:0,kbResist:.7,height:2},weaver:{name:`裂隙织法者`,hp:96,radius:.66,speed:4.1,mass:1.2,xp:18,damage:11,kbResist:.35,height:2}},iu={hpMul:4.5,sizeMul:1.35,dmgMul:1.3,speedMul:1.12,xpMul:6},au={name:`烬隙主君 · 烛渊`,title:`CINDER SOVEREIGN · OMEGA`,hp:1950,radius:2.4},ou=[`pillar`,`pillar`,`obelisk`,`broken`],su=[{target:[8,10],radius:[13.2,17.1],size:[.7,1.08],spacing:3.2},{target:[10,12],radius:[7.8,16.6],size:[.68,1.02],spacing:2.8},{target:[6,8],radius:[9.2,16.2],size:[1,1.45],spacing:3.4},{target:[5,7],radius:[12.2,17],size:[.86,1.24],spacing:3.8},{target:[4,6],radius:[13.5,17.4],size:[.78,1.12],spacing:4.2}],cu=class{constructor(){this.radius=21,this.obstacles=[],this._id=1,this.version=0}generate(e,t=0,n=[]){this.obstacles.length=0;let r=su[Math.min(su.length-1,Math.max(0,t))],i=e.int(r.target[0],r.target[1]),a=[{x:Zl.x,z:Zl.z,r:3},...n],o=0;for(;this.obstacles.length<i&&o++<800;){let t=this._candidate(e,r);t&&this.isPlacementFree(t.x,t.z,t.r,a,r.spacing)&&this.obstacles.push(this._make(e,t.x,t.z,t.r,1))}this.stageIndex=t,this.version++}_candidate(e,t=su[0]){let n=e.range(0,Math.PI*2),r=e.range(t.radius[0],t.radius[1]);return{x:Math.sin(n)*r,z:Math.cos(n)*r,r:e.range(t.size[0],t.size[1])}}_make(e,t,n,r,i){return{id:this._id++,x:t,z:n,r,h:i,target:1,kind:e.pick(ou),rot:e.range(0,Math.PI*2),seed:e.int(1,999999),height:e.range(2.8,5.2)}}isPlacementFree(e,t,n,r=[],i=3.2){if(Math.hypot(e,t)+n>this.radius-2.6)return!1;for(let r of this.obstacles)if(Math.hypot(r.x-e,r.z-t)<r.r+n+i)return!1;for(let i of r)if(Math.hypot(i.x-e,i.z-t)<i.r+n)return!1;return!0}shift(e,t){let n=this.obstacles.filter(e=>e.target===1);e.shuffle(n);let r=Math.min(n.length,e.int(3,4));for(let e=0;e<r;e++)n[e].target=0;let i=0,a=0,o=su[Math.min(su.length-1,Math.max(0,this.stageIndex||0))];for(;i<r&&a++<500;){let n=this._candidate(e,o);n&&this.isPlacementFree(n.x,n.z,n.r,t,o.spacing-.2)&&(this.obstacles.push(this._make(e,n.x,n.z,n.r,0)),i++)}return this.version++,{sunk:r,raised:i}}update(e){for(let t=this.obstacles.length-1;t>=0;t--){let n=this.obstacles[t];n.target>n.h?n.h=Math.min(1,n.h+e*.8):n.target<n.h&&(n.h=Math.max(0,n.h-e*.9)),n.target===0&&n.h<=0&&(this.obstacles.splice(t,1),this.version++)}}solid(e){return e.h>.4}resolveCircle(e,t){let n=null;for(let r of this.obstacles){if(!this.solid(r))continue;let i=e.x-r.x,a=e.z-r.z,o=Math.hypot(i,a),s=r.r+t;if(o<s){if(o<1e-4)e.x=r.x+s;else{let t=(s-o)/o;e.x+=i*t,e.z+=a*t}n=r}}return n}clamp(e,t){let n=Math.hypot(e.x,e.z),r=this.radius-t;return n>r&&(e.x*=r/n,e.z*=r/n,!0)}segmentBlocked(e,t,n,r,i=0){let a=n-e,o=r-t,s=a*a+o*o||1e-6;for(let n of this.obstacles){if(!this.solid(n))continue;let r=((n.x-e)*a+(n.z-t)*o)/s;r=r<0?0:r>1?1:r;let c=e+a*r-n.x,l=t+o*r-n.z,u=n.r+i;if(c*c+l*l<u*u)return!0}return!1}pointBlocked(e,t,n=0){for(let r of this.obstacles)if(this.solid(r)&&Math.hypot(e-r.x,t-r.z)<r.r+n)return r;return null}randomPoint(e,t,n,r=[],i=60){let a=null,o=-1/0;for(let s=0;s<i;s++){let i=e.range(0,Math.PI*2),s=e.range(t,n),c=Math.sin(i)*s,l=Math.cos(i)*s;if(this.pointBlocked(c,l,1.2))continue;let u=!0,d=0;for(let e of r){let t=Math.hypot(e.x-c,e.z-l);t<e.r&&(u=!1),d+=Math.min(t,20)}if(u)return{x:c,z:l};d>o&&(o=d,a={x:c,z:l})}return a||{x:0,z:-t}}},lu={common:{label:`普通`,weight:62,rank:0},rare:{label:`稀有`,weight:30,rank:1},epic:{label:`史诗`,weight:12,rank:2}},uu=[{id:`overclock`,name:`超频核心`,rarity:`common`,max:5,desc:()=>`攻击速度 +18%`,apply:e=>{e.stats.attackSpeed+=.18}},{id:`edge`,name:`相位刃锋`,rarity:`common`,max:5,desc:()=>`所有伤害 +20%`,apply:e=>{e.stats.damageMul+=.2}},{id:`crit`,name:`弱点解析`,rarity:`common`,max:4,desc:()=>`暴击率 +12%，暴击伤害 +25%`,apply:e=>{e.stats.critChance+=.12,e.stats.critMul+=.25}},{id:`phase`,name:`相位步`,rarity:`common`,max:3,desc:()=>`闪避冷却 -25%，闪避充能 +1`,apply:e=>{e.stats.dashCdMul*=.75,e.dash.max+=1,e.dash.charges+=1}},{id:`siphon`,name:`能量虹吸`,rarity:`common`,max:3,desc:()=>`每次击杀回复 2 点生命`,apply:e=>{e.stats.lifeOnKill+=2}},{id:`battery`,name:`裂隙电池`,rarity:`common`,max:3,desc:()=>`裂隙跃击冷却 -20%，伤害 +30%，范围 +10%`,apply:e=>{e.stats.skillCdMul*=.8,e.stats.skillDmgMul+=.3,e.stats.skillRadiusMul+=.1}},{id:`armor`,name:`纳米装甲`,rarity:`common`,max:4,desc:()=>`生命上限 +25，并立即回复 40 生命`,apply:e=>{e.maxHp+=25,e.hp=Math.min(e.maxHp,e.hp+40)}},{id:`emberedge`,name:`烬火刃`,rarity:`rare`,max:3,desc:e=>`近战命中 ${28+e*28}% 几率点燃，燃烧造成持续伤害`,apply:e=>{e.stats.burnChance=Math.min(.84,(e.stats.burnChance||0)+.28),e.stats.burnDps=(e.stats.burnDps||0)+5}},{id:`shockcore`,name:`感电核心`,rarity:`rare`,max:2,desc:e=>`电弧或弹反命中 ${35+e*30}% 几率感电，感电目标受到额外伤害`,apply:e=>{e.stats.shockChance=Math.min(.8,(e.stats.shockChance||0)+.35)}},{id:`froststep`,name:`霜痕步`,rarity:`rare`,max:2,desc:e=>`闪避穿过敌人时施加 ${e===0?1.6:2.2} 秒减速，减速目标受到额外伤害`,apply:e=>{e.stats.chillOnDash=(e.stats.chillOnDash||0)+1}},{id:`execution`,name:`处决协议`,rarity:`rare`,max:2,desc:e=>`对生命低于 35% 的敌人造成 +${e===0?20:40}% 伤害`,apply:e=>{e.stats.executeBonus=(e.stats.executeBonus||0)+.2}},{id:`surge`,name:`余烬导流`,rarity:`common`,max:3,desc:()=>`命中、击杀与完美闪避获得的超载 +20%`,apply:e=>{e.stats.overdriveGainMul=(e.stats.overdriveGainMul||1)+.2}},{id:`guardian`,name:`守势回收`,rarity:`common`,max:2,desc:()=>`弹反冷却 -15%，生命上限 +18`,apply:e=>{e.stats.parryCdMul=(e.stats.parryCdMul||1)*.85,e.maxHp+=18,e.hp=Math.min(e.maxHp,e.hp+18)}},{id:`chain`,name:`连锁电弧`,rarity:`rare`,max:3,desc:e=>e===0?`斩击命中时 25% 几率释放电弧，在敌人之间弹射 3 次`:`电弧触发几率 +12%，弹射 +1 次，伤害 +30%`,apply:()=>{}},{id:`volatile`,name:`湮灭爆破`,rarity:`rare`,max:3,desc:e=>e===0?`击杀敌人时引发能量爆炸，可连锁引爆`:`爆炸范围 +20%，伤害 +50%`,apply:()=>{}},{id:`bladewave`,name:`裂空剑气`,rarity:`rare`,max:3,desc:e=>e===0?`连击第三段释放一道穿透剑气`:e===1?`剑气伤害 +50%，体积更大`:`终结技改为释放三道扇形剑气`,apply:()=>{}},{id:`afterimage`,name:`残影斩`,rarity:`rare`,max:2,desc:e=>e===0?`闪避穿过敌人时留下残影斩击，造成 30 点伤害`:`残影伤害 +60%，并使敌人眩晕`,apply:()=>{}},{id:`static`,name:`静电力场`,rarity:`rare`,max:3,desc:e=>e===0?`每 1.4 秒对身边敌人放电`:`放电范围与伤害提升`,apply:e=>{e.staticTimer=.4}},{id:`timewarp`,name:`时滞领域`,rarity:`rare`,max:1,desc:()=>`完美闪避的时缓更久，并使裂隙跃击冷却减半`,apply:()=>{}},{id:`drone`,name:`浮游炮`,rarity:`epic`,max:3,desc:e=>e===0?`召唤一台自动射击的浮游无人机`:`再增加一台浮游无人机`,apply:()=>{}},{id:`aftershock`,name:`余震`,rarity:`epic`,max:1,desc:()=>`裂隙跃击落地后再引发两次余震冲击`,apply:()=>{}},{id:`barrier`,name:`相位护盾`,rarity:`epic`,max:1,desc:()=>`每 12 秒生成一层护盾，抵挡一次伤害`,apply:e=>{e.shield=1,e.barrierTimer=0}}],du=[{id:`stormfield`,name:`雷暴领域`,rarity:`epic`,max:1,evolution:!0,components:[`chain`,`static`],desc:()=>`静电力场升级为雷暴领域，范围与伤害提高，连锁电弧额外弹射 2 个目标。`,apply:()=>{}},{id:`phantomblade`,name:`幻刃`,rarity:`epic`,max:1,evolution:!0,components:[`bladewave`,`afterimage`],desc:()=>`终结技释放五道扇形幻刃，闪避首次穿敌时追加一道幻影剑气。`,apply:()=>{}},{id:`pyroclasm`,name:`焚城`,rarity:`epic`,max:1,evolution:!0,components:[`emberedge`,`volatile`],desc:()=>`燃烧目标死亡时留下火焰核心，灼烧周围敌人；烬火刃几率提高。`,apply:e=>{e.stats.burnChance=Math.min(.9,(e.stats.burnChance||0)+.1)}}],fu=[...uu,...du],pu={id:`restore`,name:`应急修复`,rarity:`common`,max:1/0,desc:()=>`立即回复 50 生命`,apply:e=>{e.hp=Math.min(e.maxHp,e.hp+50)}},mu=Object.fromEntries([...fu,pu].map(e=>[e.id,e]));function hu(e){return du.filter(t=>!e.upgrades[t.id]&&t.components.every(t=>(e.upgrades[t]||0)>0))}function gu(e,t,n=3,r=`common`,i=[]){let a=lu[r].rank,o=e=>t.upgrades[e.id]||0,s=new Set(i),c=uu.filter(e=>o(e)<e.max&&lu[e.rarity].rank>=a&&!s.has(e.id));if(c.length<n){let e=uu.filter(e=>o(e)<e.max&&!c.includes(e)&&!s.has(e.id));c=c.concat(e)}let l=[],u=hu(t).filter(e=>!s.has(e.id));for(let e of u){if(l.length>=n)break;l.push(e)}for(;l.length<n&&c.length>0;){let t=e.weighted(c,e=>lu[e.rarity].weight);l.push(t),c=c.filter(e=>e!==t)}for(;l.length<n;)l.push(pu);return l.map(e=>({id:e.id,name:e.name,rarity:e.rarity,rarityLabel:lu[e.rarity].label,desc:e.desc(o(e)),stacks:o(e),max:e.max,evolution:!!e.evolution,components:e.components||[]}))}function _u(e,t,n){let r=mu[n];if(!r||r.evolution&&t.upgrades[n])return;let i=(t.upgrades[n]||0)+1;return n!==`restore`&&(t.upgrades[n]=i),r.apply(t,e,i),r}var vu=[{id:`blade`,name:`裂锋协议`,short:`裂锋`,code:`EDGE`,tagline:`稳定推进 · 终结强化`,desc:`连击终结技伤害 +30%，移动速度 +4%。`,accent:`#7ef8e4`,apply(e){e.stats.finisherMul=1.3,e.stats.moveSpeedMul*=1.04}},{id:`wraith`,name:`影袭协议`,short:`影袭`,code:`WRAITH`,tagline:`连续闪避 · 极限蓄能`,desc:`闪避充能 2 次、冷却 -25%；生命上限 -12，完美闪避额外积累超载。`,accent:`#8fc8ff`,apply(e){e.maxHp=Math.max(1,e.maxHp-12),e.hp=e.maxHp,e.dash.max=2,e.dash.charges=2,e.stats.dashCdMul*=.75,e.stats.perfectSurgeMul=1.5}},{id:`warden`,name:`守烬协议`,short:`守烬`,code:`WARDEN`,tagline:`高容错 · 持续回复`,desc:`生命上限 +40，受到伤害 -18%，击杀回复 1 生命；移动速度 -6%。`,accent:`#ffca7d`,apply(e){e.maxHp+=40,e.hp=e.maxHp,e.stats.damageTakenMul=.82,e.stats.lifeOnKill+=1,e.stats.moveSpeedMul*=.94}}],yu=Object.fromEntries(vu.map(e=>[e.id,e]));function bu(e){return yu[e]||vu[0]}var xu=[{id:`standard`,name:`标准协议`,short:`标准`,desc:`标准难度，不附加额外限制。`,scoreMul:1,enemySpeed:1,enemyDamage:1,bossHp:1,stageHeal:1,summonBonus:0,accent:`#7ef8e4`},{id:`rush`,name:`疾潮协议`,short:`疾潮`,desc:`敌人移动速度 +15%，阶段回复 -20%。`,scoreMul:1.15,enemySpeed:1.15,enemyDamage:1.05,bossHp:1,stageHeal:.8,summonBonus:0,accent:`#8fc8ff`},{id:`frenzy`,name:`狂怒协议`,short:`狂怒`,desc:`敌人伤害 +18%，主君生命 +15%，阶段回复 -30%。`,scoreMul:1.25,enemySpeed:1.08,enemyDamage:1.18,bossHp:1.15,stageHeal:.7,summonBonus:1,accent:`#ffbd75`},{id:`void`,name:`绝境协议`,short:`绝境`,desc:`敌人更强，阶段回复关闭，主君召唤额外增援。`,scoreMul:1.4,enemySpeed:1.12,enemyDamage:1.22,bossHp:1.1,stageHeal:0,summonBonus:1,accent:`#ff7564`}],Su=Object.fromEntries(xu.map(e=>[e.id,e]));function Cu(e){return Su[e]||xu[0]}var wu=[{id:`volatile`,name:`炽核`,color:`#ff6a3b`,desc:`死亡后延迟引爆余烬，留下可读的爆炸范围。`,warning:`死亡时核心进入红色过载，随后爆炸。`,counter:`击破后立刻离开尸体，或闪避穿过爆炸边缘。`},{id:`frenzied`,name:`狂化`,color:`#ff3f4f`,desc:`生命低于一半后进入狂化，移动与追击更快。`,warning:`半血时红色光环爆闪，行动节奏加快。`,counter:`保留闪避，在狂化瞬间拉开距离再反击。`},{id:`splitting`,name:`裂变`,color:`#b77bff`,desc:`死亡时分裂为两只爆裂虫，压缩安全空间。`,warning:`死亡时紫色裂片向两侧弹开。`,counter:`预留技能或闪避，优先清理新生的爆裂虫。`}],Tu=Object.fromEntries(wu.map(e=>[e.id,e])),Eu=[{id:`hunt`,name:`猎杀誓约`,kicker:`RISK // RARE`,tone:`danger`,desc:`下一区域敌人移速 +10%，追加 1 名契约精英；击破精英必得一项稀有强化。`,effects:{speedMul:1.1,elite:1}},{id:`supply`,name:`守火誓约`,kicker:`RECOVER // SAFE`,tone:`safe`,desc:`立即恢复 26 生命并获得 1 次强化刷新；下一区域减少 2 名普通敌人。`,effects:{heal:26,reroll:1,removeSpawns:2}},{id:`tempo`,name:`疾行誓约`,kicker:`TEMPO // EDGE`,tone:`tempo`,desc:`下一区域攻速 +12%、技能冷却 -15%，并额外出现 1 名敌人。`,effects:{attackSpeedMul:1.12,skillCdMul:.85,extraSpawns:1}}];Object.fromEntries(Eu.map(e=>[e.id,e]));function Du(e,t=2,n=[]){let r=new Set(n),i=Eu.filter(e=>!r.has(e.id));i.length<t&&(i=[...Eu]);let a=[];for(;a.length<t&&i.length>0;){let t=e.pick(i);a.push({...t,effects:{...t.effects}}),i=i.filter(e=>e.id!==t.id)}return a}var Ou=Math.PI*2,ku=au.hp,Au={light:{stop:.014,stagger:.1,shake:.03,flash:.08,kb:1.2},normal:{stop:.034,stagger:.18,shake:.07,flash:.11,kb:2.6},heavy:{stop:.06,stagger:.34,shake:.18,flash:.16,kb:5.2}},ju={attack:`normal`,skill:`heavy`,bladewave:`normal`,afterimage:`normal`,aftershock:`heavy`,volatile:`heavy`,chain:`light`,static:`light`,drone:`light`,parry:`heavy`},Mu=[{id:`I`,name:`裂潮`,title:`灰烬猎场`,objective:`清除裂礁猎犬`,hint:`猎犬扑击前会压低头部，向侧面闪避。`,theme:{fog:`#071014`,skyTop:`#020509`,skyHorizon:`#182a2e`,skyEmber:`#612820`,ground:`#9aa9a3`,accent:`#ff6a42`},spawns:[`hound`,`hound`,`hound`,`hound`,`hound`,`hound`,`hound`],maxAlive:4,interval:1.05,hpScale:1},{id:`II`,name:`阵列`,title:`失落中庭`,objective:`击溃哨兵阵列`,hint:`哨兵射击前会亮起瞄准线；爆裂虫贴身前的红圈必须离开。`,theme:{fog:`#07131b`,skyTop:`#020812`,skyHorizon:`#16334b`,skyEmber:`#3d356c`,ground:`#91a9b1`,accent:`#65d7ff`},environment:{interval:8.5,delay:1.1,radius:2.4,damage:8,color:`#62cfff`},spawns:[`hound`,`sentinel`,`mite`,`hound`,`sentinel`,`hound`,`mite`,`sentinel`,`hound`,`sentinel`,`hound`,`sentinel`],maxAlive:6,interval:.95,hpScale:1.08},{id:`III`,name:`重装`,title:`断裂回廊`,objective:`突破重装防线`,hint:`盾卫正面会减伤；游魂会闪避并逃逸，尽快在它消失前击破。`,theme:{fog:`#160d09`,skyTop:`#0a0503`,skyHorizon:`#402116`,skyEmber:`#8b3c1d`,ground:`#b19a86`,accent:`#ffb05a`},environment:{interval:7.2,delay:.95,radius:2.9,damage:10,color:`#ff9a43`},spawns:[`bulwark`,`hound`,`sentinel`,`mite`,`wraith`,`weaver`,`bulwark`,`sentinel`,`hound`,`mite`,`sentinel`,`weaver`,`hound`,`hound`],maxAlive:7,interval:.92,hpScale:1.18},{id:`IV`,name:`风暴`,title:`深渊门扉`,objective:`守住最后的裂隙`,hint:`主君即将苏醒。保留技能，清理自爆虫并截杀游魂。`,theme:{fog:`#16060b`,skyTop:`#080107`,skyHorizon:`#3a1420`,skyEmber:`#a12639`,ground:`#b38e94`,accent:`#ff526e`},environment:{interval:5.8,delay:.8,radius:3.3,damage:12,color:`#ff5d76`},midboss:{kind:`bulwark`,title:`裂潮监军 · 铁颚`,hpScale:2.1,affix:`volatile`},spawns:[`bulwark`,`hound`,`mite`,`sentinel`,`wraith`,`weaver`,`bulwark`,`hound`,`mite`,`sentinel`,`weaver`,`hound`,`sentinel`,`mite`,`hound`],maxAlive:8,interval:.82,hpScale:1.25}],Nu=[{id:`cache`,name:`裂隙补给`,desc:`击破场上的补给核心，获取一项稀有强化。`,short:`稀有强化 + 生命恢复`},{id:`storm`,name:`余烬风暴`,desc:`风暴中的攻击速度提升 22%，技能冷却加速。`,short:`30 秒攻击与技能超载`},{id:`elite`,name:`精英入侵`,desc:`击杀死兆精英，必得一项稀有强化。`,short:`高危目标 · 稀有强化`},{id:`wraith`,name:`裂隙游魂`,desc:`游魂正在汲取余烬，会在 18 秒后逃逸。截杀它可获得大量经验。`,short:`限时追猎 · 大量经验`},{id:`well`,name:`余烬之井`,desc:`触碰井心可回复生命、刷新升级次数，并立刻重置裂界冷却。`,short:`生命与刷新补给`},{id:`bounty`,name:`悬赏猎杀`,desc:`一名强化精英已入场。击败悬赏目标必得一项稀有强化。`,short:`精英悬赏 · 稀有强化`}];function Pu(){return{x:Zl.x,z:Zl.z,vx:0,vz:0,facing:Math.PI,radius:Ql.radius,hp:Ql.maxHp,maxHp:Ql.maxHp,level:1,xp:0,kills:0,damageDone:0,upgrades:{},stats:{attackSpeed:1,damageMul:1,critChance:Ql.critChance,critMul:Ql.critMul,dashCdMul:1,skillCdMul:1,skillDmgMul:1,skillRadiusMul:1,lifeOnKill:0,moveSpeedMul:1,damageTakenMul:1,finisherMul:1,perfectSurgeMul:1,executeBonus:0,overdriveGainMul:1,parryCdMul:1,burnChance:0,burnDps:0,shockChance:0,chillOnDash:0},dash:{charges:Ql.dashCharges,max:Ql.dashCharges,recharge:0,active:!1,t:0,dirX:0,dirZ:-1,trailT:0,cutIds:new Set},attack:null,comboIndex:0,comboReset:0,attackBuffer:0,dashBuffer:0,skillBuffer:0,guardBuffer:0,attackHeld:!1,skill:null,skillCd:0,parry:{cooldown:0,active:0,window:0,used:!1},perfectParries:0,invuln:0,hurtFlash:0,shield:0,barrierTimer:0,staticTimer:0,droneTimer:0,perfectDodges:0,combo:0,comboTimer:0,maxCombo:0,overdrive:0,overdriveMax:tu.max,overdriveUses:0,rerolls:1,skips:1}}var Fu=class{constructor({seed:e=Date.now(),events:t=new Ul}={}){this.rng=new Xl(e),this.events=t,this.arena=new cu,this.state=`menu`,this.reset(e)}reset(e=this.rng.a){this.rng.seed(e),this.arena.generate(this.rng),this.player=Pu(),this.enemies=[],this.projectiles=[],this.shockwaves=[],this.hazards=[],this.playerHazards=[],this.cache=null,this.boss=null,this.enemyId=1,this.gameTime=0,this.stageTime=0,this.stageIndex=0,this.stage=null,this.spawnQueue=[],this.spawnTimer=0,this.intermission=0,this.introTimer=0,this.stageKills=0,this.stageTarget=0,this.upgradeChoices=null,this.pendingLevels=0,this.event=null,this.eventTimer=0,this.eventLog=[],this.environmentTimer=0,this.runEventRolled=!1,this.midbossSpawned=!1,this.eliteReward=!1,this.pactOffers=null,this.lastPactId=null,this.endless=!1,this.endlessWave=1,this.endlessScore=0,this.endlessNextWave=null,this.reactionCount=0,this.shake=0,this.slowMoTimer=0,this.combatFocus=null,this.manualFocusId=null,this.manualFocusT=0,this.godMode=!1,this.sandbox=!1,this.protocol=null,this.danger=Cu(`standard`),this.state=`menu`}start(e,t=`blade`,n=`standard`,r={}){this.reset(e??Math.random()*4294967295>>>0),this.protocol=bu(t),this.danger=Cu(n),this.protocol.apply(this.player),this.state=`playing`,this.endless=!!r.endless,this.endlessWave=1,this.endlessScore=0,this.introTimer=1.4,this.endless?this.beginEndlessWave(1):this.beginStage(0),this.events.emit(`runStart`,{seed:this.rng.a,arena:this.arena,endless:this.endless})}pause(){this.state===`playing`&&(this.state=`paused`,this.events.emit(`pause`))}resume(){this.state===`paused`&&(this.state=`playing`,this.events.emit(`resume`))}serializeRun(){if(![`playing`,`paused`,`upgrade`,`pact`].includes(this.state))return null;let e=this.player,t={...e,attack:null,skill:null,dash:{...e.dash,active:!1,cutIds:[]}};return{version:1,state:this.state,protocolId:this.protocol?.id||`blade`,dangerId:this.danger?.id||`standard`,rng:this.rng.a,arena:{obstacles:JSON.parse(JSON.stringify(this.arena.obstacles)),nextId:this.arena._id,version:this.arena.version},player:t,enemies:JSON.parse(JSON.stringify(this.enemies.filter(e=>!e.dead))),boss:this.boss&&!this.boss.dead?JSON.parse(JSON.stringify({...this.boss,attack:null,state:`idle`,stateT:0,spawnT:0})):null,cache:this.cache?{...this.cache}:null,enemyId:this.enemyId,gameTime:this.gameTime,stageTime:this.stageTime,stageIndex:this.stageIndex,stage:this.stage?JSON.parse(JSON.stringify(this.stage)):null,spawnQueue:[...this.spawnQueue],spawnTimer:this.spawnTimer,intermission:this.intermission,introTimer:this.introTimer,stageKills:this.stageKills,stageTarget:this.stageTarget,pendingLevels:this.pendingLevels,upgradeChoices:this.upgradeChoices?JSON.parse(JSON.stringify(this.upgradeChoices)):null,event:this.event?{...this.event}:null,eventTimer:this.eventTimer,eventLog:[...this.eventLog||[]],environmentTimer:this.environmentTimer,runEventRolled:this.runEventRolled,midbossSpawned:this.midbossSpawned,eliteReward:this.eliteReward,pactOffers:this.pactOffers?JSON.parse(JSON.stringify(this.pactOffers)):null,lastPactId:this.lastPactId,endless:this.endless,endlessWave:this.endlessWave,endlessScore:this.endlessScore,endlessNextWave:this.endlessNextWave,reactionCount:this.reactionCount}}restoreRun(e){if(!e||e.version!==1||!e.player||!e.stage)return!1;this.rng.seed(Number(e.rng)||1),this.arena.obstacles=(e.arena?.obstacles||[]).map(e=>({...e})),this.arena._id=Math.max(1,Number(e.arena?.nextId)||1),this.arena.version=Math.max(0,Number(e.arena?.version)||0),this.protocol=bu(e.protocolId),this.danger=Cu(e.dangerId);let t=Pu();return this.player={...t,...e.player,stats:{...t.stats,...e.player.stats||{}},upgrades:{...e.player.upgrades||{}},dash:{...t.dash,...e.player.dash||{},active:!1,t:0,cutIds:new Set},attack:null,skill:null,dashBuffer:0,skillBuffer:0,guardBuffer:0,parry:{cooldown:0,active:0,window:0,used:!1},invuln:Math.max(1,Number(e.player.invuln)||0)},this.player.maxHp=Math.max(1,Number(this.player.maxHp)||1),this.player.hp=Gl(Number(this.player.hp)||1,1,this.player.maxHp),this.enemies=JSON.parse(JSON.stringify(e.enemies||[])).filter(e=>e&&typeof e==`object`&&ru[e.kind]&&Number.isFinite(Number(e.id))&&Number.isFinite(Number(e.hp))),this.boss=e.boss?{...JSON.parse(JSON.stringify(e.boss)),attack:null,state:`idle`,stateT:0,spawnT:0}:null,this.boss&&(this.boss.maxHp=Math.max(1,Number(this.boss.maxHp)||ku),this.boss.hp=Gl(Number(this.boss.hp)||this.boss.maxHp,0,this.boss.maxHp)),this.projectiles=[],this.shockwaves=[],this.hazards=[],this.playerHazards=[],this.cache=e.cache?{...e.cache}:null,this.enemyId=Math.max(1,Number(e.enemyId)||1),this.gameTime=Math.max(0,Number(e.gameTime)||0),this.stageTime=Math.max(0,Number(e.stageTime)||0),this.stageIndex=Gl(Math.round(Number(e.stageIndex)||0),0,Mu.length),this.stage=JSON.parse(JSON.stringify(e.stage)),this.spawnQueue=Array.isArray(e.spawnQueue)?[...e.spawnQueue]:[],this.spawnTimer=Math.max(0,Number(e.spawnTimer)||0),this.intermission=Math.max(0,Number(e.intermission)||0),this.introTimer=.8,this.stageKills=Math.max(0,Number(e.stageKills)||0),this.stageTarget=Math.max(1,Number(e.stageTarget)||1),this.pendingLevels=Math.max(0,Number(e.pendingLevels)||0),this.upgradeChoices=Array.isArray(e.upgradeChoices)?JSON.parse(JSON.stringify(e.upgradeChoices)):null,this.event=e.event?{...e.event}:null,this.eventTimer=Math.max(0,Number(e.eventTimer)||0),this.eventLog=Array.isArray(e.eventLog)?e.eventLog.slice(0,12):[],this.environmentTimer=Math.max(0,Number(e.environmentTimer)||0),this.runEventRolled=!!e.runEventRolled,this.midbossSpawned=!!e.midbossSpawned,this.eliteReward=!!e.eliteReward,this.pactOffers=Array.isArray(e.pactOffers)?JSON.parse(JSON.stringify(e.pactOffers)):null,this.lastPactId=typeof e.lastPactId==`string`?e.lastPactId:null,this.endless=!!e.endless,this.endlessWave=Math.max(1,Math.round(Number(e.endlessWave)||1)),this.endlessScore=Math.max(0,Number(e.endlessScore)||0),this.endlessNextWave=Number.isFinite(Number(e.endlessNextWave))?Math.max(2,Math.round(Number(e.endlessNextWave))):null,this.reactionCount=Math.max(0,Number(e.reactionCount)||0),this.shake=0,this.slowMoTimer=0,this.combatFocus=null,this.manualFocusId=null,this.manualFocusT=0,this.godMode=!1,this.sandbox=!1,this.state=e.state===`upgrade`&&this.upgradeChoices?`upgrade`:e.state===`pact`&&this.pactOffers?`pact`:`playing`,this.events.emit(`runRestored`,{stage:this.stageIndex,upgrade:this.state===`upgrade`,pact:this.state===`pact`}),!0}beginStage(e,t=null){if(this.stageIndex=e,this.stageKills=0,this.stageTime=0,this.spawnTimer=.5,this.intermission=0,this.pactOffers=null,this.introTimer=Math.max(this.introTimer,1.3),this.projectiles.length=0,this.shockwaves.length=0,this.hazards.length=0,this.cache=null,this.midbossSpawned=!1,this.arena.generate(this.rng,e,[{x:this.player.x,z:this.player.z,r:2.6}]),e>=Mu.length){this.environmentTimer=0,this.stage={index:e,id:`Ω`,name:`主君`,title:`烬隙王座`,objective:`击败烬隙主君 · 烛渊`,hint:`红色预警出现后立即闪避。护盾可以抵挡一次伤害。`,target:1,isBoss:!0,pact:null},this.spawnQueue=[`boss`],this.stageTarget=1,this.introTimer=2.3,this.events.emit(`stageStart`,{stage:this.stage,boss:!0});return}let n=Mu[e],r=t?.effects||{},i=this.rng.shuffle([...n.spawns]);if(r.removeSpawns&&(i=i.slice(0,Math.max(4,i.length-r.removeSpawns))),r.extraSpawns)for(let e=0;e<r.extraSpawns;e++)i.push(this.rng.pick([`hound`,`sentinel`,`mite`]));if(r.elite)for(let e=0;e<r.elite;e++)i.push(`elite:hound`);this.stage={...n,index:e,isBoss:!1,pact:t?{...t,effects:{...r}}:null},this.spawnQueue=i,this.stageTarget=this.spawnQueue.length,this.environmentTimer=n.environment?n.environment.interval*.65:0,this.events.emit(`stageStart`,{stage:this.stage,boss:!1}),e===1&&!this.runEventRolled&&(this.runEventRolled=!0,this.triggerRandomEvent())}beginEndlessWave(e=1){this.endless=!0,this.endlessWave=Math.max(1,Math.round(Number(e)||1));let t=(this.endlessWave-1)%Mu.length,n=Mu[t],r=Math.min(18,5+Math.floor(this.endlessWave*1.15)),i=n.spawns.length?n.spawns:[`hound`],a=Array.from({length:r},()=>this.rng.pick(i));this.endlessWave%3==0&&a.push(this.rng.pick([`elite:hound`,`elite:sentinel`,`elite:bulwark`]));let o=this.endlessWave%4==0,s=1+(this.endlessWave-1)*.13;this.stageIndex=t,this.stageKills=0,this.stageTime=0,this.spawnTimer=.55,this.intermission=0,this.pactOffers=null,this.projectiles.length=0,this.shockwaves.length=0,this.hazards.length=0,this.cache=null,this.midbossSpawned=!1,this.boss=null,this.arena.generate(this.rng,t,[{x:this.player.x,z:this.player.z,r:2.6}]);let c=o?{kind:n.midboss?.kind||`bulwark`,title:`深渊监军 · 第 ${this.endlessWave} 波`,hpScale:(n.midboss?.hpScale||2.1)*(1+this.endlessWave*.07),affix:n.midboss?.affix||`volatile`}:null;this.stage={...n,index:t,id:`W${String(this.endlessWave).padStart(2,`0`)}`,name:`深渊回廊`,title:`${n.title} · 第 ${this.endlessWave} 波`,objective:o?`击破深渊监军，继续下潜`:`清除本波 ${r+ +(this.endlessWave%3==0)} 个目标`,hint:o?`监军会在半血后强化。保留闪避，利用场地边缘绕开重砸。`:n.hint,isBoss:!1,isEndless:!0,wave:this.endlessWave,hpScale:s,maxAlive:Math.min(12,n.maxAlive+Math.floor(this.endlessWave/3)),interval:Math.max(.42,n.interval-this.endlessWave*.025),environment:n.environment?{...n.environment,interval:Math.max(4,n.environment.interval-this.endlessWave*.08),damage:Math.round(n.environment.damage*(1+this.endlessWave*.055))}:null,midboss:c},this.spawnQueue=a,this.stageTarget=a.length,this.environmentTimer=this.stage.environment?this.stage.environment.interval*.65:0,this.introTimer=1.25,this.state=`playing`,this.events.emit(`stageStart`,{stage:this.stage,boss:!1,endless:!0}),this.endlessWave>=2&&this.endlessWave%2==0&&this.rng.chance(.42)&&this.triggerRandomEvent()}triggerRandomEvent(e=null){let t=e&&Nu.find(t=>t.id===e)||this.rng.pick(Nu);if(this.eventLog.push({id:t.id,name:t.name}),this.eventLog.length>12&&this.eventLog.shift(),this.event={...t,time:0},this.eventTimer=t.id===`storm`?30:0,this.events.emit(`worldEvent`,this.event),t.id===`cache`){let e=this.arena.randomPoint(this.rng,4,15,[{x:this.player.x,z:this.player.z,r:4}]);this.cache={x:e.x,z:e.z,r:1.1,hp:1,t:0,alive:!0}}else if(t.id===`well`){let e=this.arena.randomPoint(this.rng,4,15,[{x:this.player.x,z:this.player.z,r:4}]);this.cache={x:e.x,z:e.z,r:1.1,hp:1,t:0,alive:!0,kind:`well`}}else if(t.id===`elite`){let e=this.arena.randomPoint(this.rng,8,15,[{x:this.player.x,z:this.player.z,r:5}]);this.spawnEnemy(`hound`,{x:e.x,z:e.z,elite:!0,eliteTitle:`死兆 · 赤牙`,hpScale:1.2}),this.eliteReward=!0}else if(t.id===`bounty`){let e=this.arena.randomPoint(this.rng,8,15,[{x:this.player.x,z:this.player.z,r:5}]);this.spawnEnemy(`bulwark`,{x:e.x,z:e.z,elite:!0,eliteTitle:`悬赏 · 熔铸监工`,hpScale:1.35}),this.eliteReward=!0}else if(t.id===`wraith`){let e=this.arena.randomPoint(this.rng,10,16,[{x:this.player.x,z:this.player.z,r:8}]);this.spawnEnemy(`wraith`,{x:e.x,z:e.z})}}spawnEnemy(e,t={}){let n=ru[e];if(!n)return null;let r=t.x==null?this.arena.randomPoint(this.rng,8,16,[{x:this.player.x,z:this.player.z,r:6.5}]):{x:t.x,z:t.z},i=!!t.elite,a=t.hpScale??this.stage?.hpScale??1,o=n.hp*a*(i?iu.hpMul:1),s=this.danger||Cu(`standard`),c=i?Tu[t.affix]||this.rng.pick(wu):null,l=t.eliteTitle||(i?`精英 · ${n.name}`:n.name),u=n.speed*(i?iu.speedMul:1)*s.enemySpeed*(this.stage?.pact?.effects?.speedMul||1),d={id:this.enemyId++,kind:e,name:c?`${l} · ${c.name}`:l,x:r.x,z:r.z,vx:0,vz:0,facing:0,radius:n.radius*(i?iu.sizeMul:1),hp:o,maxHp:o,speed:u,baseSpeed:u,damage:n.damage*(i?iu.dmgMul:1),xp:n.xp*(i?iu.xpMul:1),height:n.height*(i?iu.sizeMul:1),elite:i,midboss:!!t.midboss,affix:c?.id||null,affixName:c?.name||``,affixColor:c?.color||``,enraged:!1,bossPhase:+!!t.midboss,phaseChanged:!1,midbossMove:null,midbossAttackIndex:0,spawnT:.6,flash:0,state:`chase`,stateT:0,cooldown:this.rng.range(.4,1.4),attackHit:!1,strafeDir:this.rng.sign(),knockX:0,knockZ:0,slow:0,life:0,dead:!1,burnT:0,burnDps:0,burnTick:0,shockT:0,chillT:0,overloadCd:0};return this.enemies.push(d),this.events.emit(`enemySpawn`,{enemy:d}),d}spawnBoss(){let e={x:0,z:-8.5};this.boss={id:0,isBoss:!0,kind:`boss`,name:au.name,x:e.x,z:e.z,vx:0,vz:0,facing:0,radius:au.radius,hp:ku*(this.danger?.bossHp||1),maxHp:ku*(this.danger?.bossHp||1),spawnT:1.6,flash:0,state:`spawn`,stateT:0,cooldown:2.2,attack:null,phase:1,phaseChanged:!1,attackIndex:0,attackHit:!1,hitCooldown:0,dead:!1,burnT:0,burnDps:0,burnTick:0,shockT:0,chillT:0,overloadCd:0},this.events.emit(`bossSpawn`,{boss:this.boss}),this.shake=1}update(e,t={}){if(this.state!==`playing`)return;e=Math.min(e,.05),this.gameTime+=e,this.stageTime+=e,this.arena.update(e);let n=this.player;n.invuln=Math.max(0,n.invuln-e),n.hurtFlash=Math.max(0,n.hurtFlash-e),n.skillCd=Math.max(0,n.skillCd-e*(this.event?.id===`storm`?1.35:1)),n.attackBuffer=Math.max(0,n.attackBuffer-e),n.dashBuffer=Math.max(0,n.dashBuffer-e),n.skillBuffer=Math.max(0,n.skillBuffer-e),n.guardBuffer=Math.max(0,n.guardBuffer-e),n.parry.cooldown=Math.max(0,n.parry.cooldown-e),n.parry.active=Math.max(0,n.parry.active-e),n.parry.window=Math.max(0,n.parry.window-e),n.comboReset=Math.max(0,n.comboReset-e),n.comboTimer=Math.max(0,n.comboTimer-e),n.comboTimer<=0&&(n.combo=0),this.slowMoTimer=Math.max(0,this.slowMoTimer-e),this.manualFocusT=Math.max(0,this.manualFocusT-e),this.manualFocusT<=0&&(this.manualFocusId=null),this.shake*=Math.exp(-e*9),this.event?.id===`storm`&&(this.eventTimer=Math.max(0,this.eventTimer-e),this.eventTimer<=0&&(this.events.emit(`eventEnd`,this.event),this.event=null)),t.attackPressed&&(n.attackBuffer=.17),t.dashPressed&&(n.dashBuffer=.16),t.skillPressed&&(n.skillBuffer=.2),t.guardPressed&&(n.guardBuffer=.12),n.attackHeld=!!t.attack,n.dashBuffer>0&&this.tryDash(t)&&(n.dashBuffer=0),n.skillBuffer>0&&this.trySkill()&&(n.skillBuffer=0),n.guardBuffer>0&&this.tryParry()&&(n.guardBuffer=0),this.updatePlayer(e,t),this.updateEnemies(e),this.updateBoss(e),this.updateProjectiles(e),this.updateShockwaves(e),this.updateHazards(e),this.updatePlayerHazards(e),this.updateArenaTreasure(e),this.updatePassives(e),this.intermission>0?(this.intermission-=e,this.intermission<=0&&this.beginStage(this.stageIndex+1)):this.stage&&(this.introTimer=Math.max(0,this.introTimer-e),this.updateSpawning(e),this.updateEnvironmentHazard(e),this.checkStageClear())}updateEnvironmentHazard(e){let t=this.stage?.environment;if(!t||this.introTimer>0||this.intermission>0||(this.environmentTimer-=e,this.environmentTimer>0))return;this.environmentTimer=t.interval;let n=this.arena.randomPoint(this.rng,3.5,13,[{x:this.player.x,z:this.player.z,r:3.2}]);this.hazards.push({x:n.x,z:n.z,radius:t.radius,delay:t.delay,t:0,damage:t.damage*(this.danger?.enemyDamage||1),color:t.color,hit:!1}),this.events.emit(`stageHazard`,{stage:this.stageIndex,x:n.x,z:n.z,radius:t.radius,color:t.color})}updatePlayer(e,t){let n=this.player,r=Gl(Number(t.moveX)||0,-1,1),i=Gl(Number(t.moveZ)||0,-1,1),a=Math.hypot(r,i),o=a>1?r/a:r,s=a>1?i/a:i,c=a>.12;if(c&&!n.skill&&(n.facing=Jl(n.facing,Yl(o,s),e*12)),n.dash.recharge=Math.max(0,n.dash.recharge-e),n.dash.charges<n.dash.max&&n.dash.recharge<=0&&(n.dash.charges++,n.dash.recharge=n.dash.charges<n.dash.max?Ql.dashCooldown*n.stats.dashCdMul:0,this.events.emit(`dashCharge`,{charges:n.dash.charges,max:n.dash.max})),n.dash.active)n.dash.t-=e,n.x+=n.dash.dirX*Ql.dashSpeed*e,n.z+=n.dash.dirZ*Ql.dashSpeed*e,n.vx=n.dash.dirX*Ql.dashSpeed*.42,n.vz=n.dash.dirZ*Ql.dashSpeed*.42,n.dash.trailT-=e,n.dash.trailT<=0&&(n.dash.trailT=.035,this.events.emit(`dashTrail`,{x:n.x,z:n.z,facing:n.facing})),(n.upgrades.afterimage||n.stats.chillOnDash>0)&&this.dashCut(),n.dash.t<=0&&(n.dash.active=!1,n.vx*=.25,n.vz*=.25);else if(n.skill)n.vx*=Math.exp(-e*18),n.vz*=Math.exp(-e*18);else{let t=n.attack?Ql.attackMoveMul:1,r=this.event?.id===`storm`?1.12:1,i=Ql.moveSpeed*n.stats.moveSpeedMul*t*r,a=o*i,l=s*i,u=c?Ql.accel:Ql.decel;n.vx+=Gl(a-n.vx,-u*e,u*e),n.vz+=Gl(l-n.vz,-u*e,u*e),n.x+=n.vx*e,n.z+=n.vz*e}n.attack?this.updateAttack(e):(n.attackBuffer>0||n.attackHeld)&&!n.skill&&!n.dash.active&&this.startAttack(),n.skill&&this.updateSkill(e),this.arena.resolveCircle(n,n.radius)&&n.dash.active&&n.dash.t>.01&&(n.dash.active=!1,n.vx*=-.15,n.vz*=-.15,this.events.emit(`dashBlocked`,{x:n.x,z:n.z})),this.arena.clamp(n,n.radius),n.x=Gl(n.x,-20,20),n.z=Gl(n.z,-20,20);for(let e of[...this.enemies,this.boss]){if(!e||e.dead)continue;let t=n.radius+e.radius*.74,r=n.x-e.x,i=n.z-e.z,a=Math.hypot(r,i);if(a>.001&&a<t){let e=(t-a)*.55;n.x+=r/a*e,n.z+=i/a*e}}}tryDash(e){let t=this.player;if(t.dash.active||t.skill||t.dash.charges<=0)return!1;let n=Number(e.moveX)||0,r=Number(e.moveZ)||0;if(Math.hypot(n,r)<.15)n=Math.sin(t.facing),r=Math.cos(t.facing);else{let e=Math.hypot(n,r);n/=e,r/=e}return t.facing=Yl(n,r),t.attack=null,t.comboIndex=0,t.dash.charges--,t.dash.charges<t.dash.max&&t.dash.recharge<=0&&(t.dash.recharge=Ql.dashCooldown*t.stats.dashCdMul),t.dash.active=!0,t.dash.t=Ql.dashTime,t.dash.dirX=n,t.dash.dirZ=r,t.dash.trailT=0,t.dash.cutIds.clear(),t.invuln=Math.max(t.invuln,Ql.dashIframes),this.events.emit(`dash`,{x:t.x,z:t.z,dirX:n,dirZ:r,charges:t.dash.charges,max:t.dash.max}),this.shake=Math.max(this.shake,.16),!0}tryParry(){let e=this.player;return this.state!==`playing`||e.parry.cooldown>0||e.parry.active>0||e.dash.active||e.skill?!1:(e.attack=null,e.comboIndex=0,e.parry.active=.3,e.parry.window=.16,e.parry.cooldown=2.6*(e.stats.parryCdMul||1),e.parry.used=!1,this.events.emit(`parryStart`,{x:e.x,z:e.z,window:e.parry.window}),this.shake=Math.max(this.shake,.12),!0)}trySkill(){let e=this.player,t=e.overdrive>=e.overdriveMax-.01;if(!t&&e.skillCd>0||e.skill||e.dash.active||this.state!==`playing`)return!1;let n=this.pickTarget(13,!0),r=n?n.x:e.x+Math.sin(e.facing)*5,i=n?n.z:e.z+Math.cos(e.facing)*5,a=(Ql.skillRadius*e.stats.skillRadiusMul+(e.upgrades.battery||0)*.3)*(t?tu.radiusMul:1);return e.facing=Yl(r-e.x,i-e.z),e.skill={t:0,targetX:r,targetZ:i,radius:a,impacted:!1,aftershock:!1,overdrive:t},e.attack=null,e.comboIndex=0,e.skillCd=Ql.skillCooldown*e.stats.skillCdMul*(this.stage?.pact?.effects?.skillCdMul||1),e.invuln=Math.max(e.invuln,t?1:.72),t&&(e.overdrive=0,e.overdriveUses++,this.events.emit(`overdriveBurst`,{x:e.x,z:e.z})),this.events.emit(`skillCast`,{x:e.x,z:e.z,targetX:r,targetZ:i,radius:a,overdrive:t}),this.shake=Math.max(this.shake,t?.92:.3),!0}updateSkill(e){let t=this.player,n=t.skill;if(n.t+=e,n.t>=.31&&!n.impacted){n.impacted=!0;let e=[...this.enemies,this.boss].filter(Boolean);for(let r of e){if(r.dead)continue;let e=Math.hypot(r.x-n.targetX,r.z-n.targetZ);if(e<=n.radius+r.radius){let i=1-.22*Gl(e/n.radius,0,1),a=n.overdrive?tu.damageMul:1;this.damageEnemy(r,Ql.skillDamage*t.stats.skillDmgMul*t.stats.damageMul*i*a,{source:`skill`,crit:!1,kb:8,breakShield:!0,impact:`heavy`})}}this.events.emit(`skillImpact`,{x:n.targetX,z:n.targetZ,radius:n.radius,overdrive:n.overdrive}),n.overdrive&&(t.hp=Math.min(t.maxHp,t.hp+8),this.events.emit(`overdriveImpact`,{x:n.targetX,z:n.targetZ,radius:n.radius})),this.shake=Math.max(this.shake,n.overdrive?1.15:.72),t.upgrades.aftershock&&this.playerHazards.push({x:n.targetX,z:n.targetZ,radius:n.radius*.8,delay:.34,t:0,damage:28*t.stats.damageMul,hit:!1})}n.t>=.68&&(t.skill=null)}startAttack(){let e=this.player;if(e.dash.active||e.skill)return;let t=this.pickTarget(e.comboIndex===2?6.2:5.4),n=e.comboReset>0?e.comboIndex%$l.length:0,r=$l[n],i=Math.sin(e.facing),a=Math.cos(e.facing);if(t){let n=Math.hypot(t.x-e.x,t.z-e.z)||1;i=(t.x-e.x)/n,a=(t.z-e.z)/n,e.facing=Yl(i,a)}e.attackBuffer=0,e.attack={index:n,t:0,phase:`windup`,hit:!1,chained:!1,dirX:i,dirZ:a,cfg:r,hitTargets:new Set},e.comboIndex=(n+1)%$l.length,e.comboReset=eu,n===2&&(e.vx+=i*3.2,e.vz+=a*3.2),this.events.emit(`attackWindup`,{combo:n,x:e.x,z:e.z,facing:e.facing,duration:r.windup})}updateAttack(e){let t=this.player,n=t.attack,r=t.stats.attackSpeed*(this.event?.id===`storm`?1.22:1)*(this.stage?.pact?.effects?.attackSpeedMul||1);n.t+=e*r;let i=n.cfg.windup,a=i+n.cfg.active,o=a+n.cfg.recover;n.t>=i&&!n.hit?(n.hit=!0,n.phase=`active`,this.resolvePlayerHit(n)):n.phase=n.t<i?`windup`:n.t<a?`active`:`recover`;let s=n.t<a?n.cfg.lunge:0;s>0&&(t.vx+=n.dirX*s*e*4,t.vz+=n.dirZ*s*e*4),n.phase===`recover`&&n.t>=a+n.cfg.recover*.45&&(t.attackHeld||t.attackBuffer>0)&&!n.chained?(n.chained=!0,t.attack=null,this.startAttack()):n.t>=o&&(t.attack=null)}resolvePlayerHit(e){let t=this.player,n=e.cfg,r=[...this.enemies,this.boss].filter(Boolean),i=!1;for(let a of r){if(a.dead)continue;let r=a.x-t.x,o=a.z-t.z,s=Math.hypot(r,o);if(s>n.range+a.radius||this.arena.segmentBlocked(t.x,t.z,a.x,a.z,.18)||n.arc<359&&Math.abs(ql(t.facing,Math.atan2(r,o)))>n.arc*Math.PI/360+Math.min(.28,a.radius*.08))continue;i=!0;let c=this.rng.chance(t.stats.critChance),l=n.damage*t.stats.damageMul*(c?t.stats.critMul:1);e.index===2&&(l*=t.stats.finisherMul||1);let u=!1;if(a.kind===`bulwark`&&!a.dead){let t=Math.sin(a.facing),n=Math.cos(a.facing);-r/(s||1)*t+-o/(s||1)*n>.1&&!e.cfg.breakShield&&(l*=.34,u=!0)}this.damageEnemy(a,l,{source:`attack`,crit:c,kb:n.knockback,shielded:u,dirX:e.dirX,dirZ:e.dirZ,combo:e.index,impact:e.index===2?`heavy`:`normal`}),t.upgrades.chain&&this.rng.chance(.25+(t.upgrades.chain-1)*.12)&&this.triggerChain(a)}if(i&&(this.shake=Math.max(this.shake,e.index===2?.38:.2),this.events.emit(`attackStrike`,{combo:e.index,x:t.x,z:t.z,facing:t.facing,arc:n.arc,range:n.range})),e.index===2&&t.upgrades.bladewave){let n=24*t.stats.damageMul*(1+(t.upgrades.bladewave-1)*.5);if(this.spawnPlayerWave(e.dirX,e.dirZ,n),t.upgrades.phantomblade){let t=Math.atan2(e.dirX,e.dirZ);for(let e of[-.58,-.29,.29,.58])this.spawnPlayerWave(Math.sin(t+e),Math.cos(t+e),n*.72)}else if(t.upgrades.bladewave>=3){let t=Math.atan2(e.dirX,e.dirZ);this.spawnPlayerWave(Math.sin(t-.34),Math.cos(t-.34),n*.75),this.spawnPlayerWave(Math.sin(t+.34),Math.cos(t+.34),n*.75)}}}spawnPlayerWave(e,t,n){let r=this.player;this.projectiles.push({kind:`bladewave`,owner:`player`,x:r.x+e*.9,z:r.z+t*.9,vx:e*17,vz:t*17,radius:.9,life:.72,damage:n,hit:new Set,color:r.upgrades.phantomblade?`#ffb07d`:`#65f4ff`}),this.events.emit(`bladeWave`,{x:r.x,z:r.z,dirX:e,dirZ:t})}triggerChain(e){let t=this.player,n=2+(t.upgrades.chain||1)+(t.upgrades.stormfield?2:0),r=e,i=new Set([e.id]),a=[{x:e.x,z:e.z}];for(let e=0;e<n;e++){let e=null,n=5.2;for(let t of[...this.enemies,this.boss]){if(!t||t.dead||i.has(t.id))continue;let a=Math.hypot(t.x-r.x,t.z-r.z);a<n&&(n=a,e=t)}if(!e)break;i.add(e.id),a.push({x:e.x,z:e.z}),this.damageEnemy(e,(15+5*(t.upgrades.chain-1))*t.stats.damageMul,{source:`chain`,crit:!1,kb:1.5,originX:r.x,originZ:r.z,impact:`light`}),r=e}a.length>1&&this.events.emit(`chainLightning`,{points:a})}dashCut(){let e=this.player,t=e.upgrades.afterimage?30*(1+(e.upgrades.afterimage-1)*.6)*e.stats.damageMul:0,n=!1;for(let r of[...this.enemies,this.boss])!r||r.dead||e.dash.cutIds.has(r.id)||Math.hypot(r.x-e.x,r.z-e.z)<r.radius+1.15&&(e.dash.cutIds.add(r.id),n=!0,t>0&&this.damageEnemy(r,t,{source:`afterimage`,crit:!1,kb:2,impact:`normal`}),e.stats.chillOnDash>0&&!r.dead&&(r.chillT=Math.max(r.chillT||0,1.6+(e.stats.chillOnDash-1)*.6),this.events.emit(`enemyStatus`,{type:`chill`,x:r.x,z:r.z,enemyId:r.id})),t>0&&this.events.emit(`afterimage`,{x:r.x,z:r.z,facing:e.facing,evolved:!!e.upgrades.phantomblade}));n&&e.upgrades.phantomblade&&this.spawnPlayerWave(Math.sin(e.facing),Math.cos(e.facing),t*.65)}damageEnemy(e,t,n={}){if(!e||e.dead)return;let r=n.impact||ju[n.source]||`normal`,i=Au[r]||Au.normal,a=Math.max(1,Math.round(t)),o=(e.shockT>0&&n.source!==`shock`?1.1:1)*(e.chillT>0&&n.source!==`chill`?1.12:1);o>1&&(a=Math.max(1,Math.round(a*o)));let s=Number(this.player.stats.executeBonus)||0;if(s>0&&e.hp/Math.max(1,e.maxHp)<=.35&&(a=Math.max(1,Math.round(a*(1+s)))),e.kind===`bulwark`&&n.source===`skill`&&(a=Math.round(a*1.45)),e.hp-=a,e.flash=Math.max(e.flash,i.flash),this.player.damageDone+=a,this.registerPlayerHit(n),this.applyOnHitStatus(e,n),!n.dot&&n.source!==`overload`&&e.burnT>0&&e.shockT>0&&(e.overloadCd||0)<=0&&this.triggerOverload(e),e.kind!==`boss`){let t=ru[e.kind]?.kbResist||0,r=Number.isFinite(n.originX)?n.originX:this.player.x,a=Number.isFinite(n.originZ)?n.originZ:this.player.z,o=Number(n.dirX)||0,s=Number(n.dirZ)||0;Math.hypot(o,s)<.001&&(o=e.x-r,s=e.z-a);let c=Math.hypot(o,s)||1;o/=c,s/=c;let l=(n.kb??i.kb)*(1-t);l>0&&(e.knockX+=o*l*(e.elite?.5:1),e.knockZ+=s*l*(e.elite?.5:1)),e.hitDirX=o,e.hitDirZ=s,e.hitReactMax=Math.max(.12,i.stagger),e.hitReact=e.hitReactMax,e.state=`stagger`,e.stateT=Math.max(e.stateT,i.stagger)}let c=e.kind===`boss`?.45:1;this.shake=Math.max(this.shake,i.shake*(n.crit?1.15:1)*c*(n.dot?.2:1)),n.dot||this.events.emit(`hitStop`,{duration:i.stop*(n.crit?1.15:1),impact:r,source:n.source}),this.events.emit(`enemyHit`,{x:e.x,z:e.z,y:e.isBoss?3.6:e.height*.68,damage:a,crit:!!n.crit,shielded:!!n.shielded,source:n.source,combo:n.combo,enemyId:e.id,kind:e.kind,isBoss:!!e.isBoss,impact:r,dot:!!n.dot,dirX:e.hitDirX||0,dirZ:e.hitDirZ||0}),e.hp<=0&&this.killEnemy(e)}applyOnHitStatus(e,t={}){let n=this.player;if(t.source===`attack`&&n.stats.burnChance>0&&this.rng.chance(n.stats.burnChance)){let t=!(e.burnT>0);e.burnT=Math.max(e.burnT||0,3.2),e.burnDps=Math.max(e.burnDps||0,n.stats.burnDps),e.burnTick=Math.min(e.burnTick||.4,.4),t&&this.events.emit(`enemyStatus`,{type:`burn`,x:e.x,z:e.z,enemyId:e.id})}if((t.source===`chain`||t.source===`parry`||t.source===`reflected`)&&n.stats.shockChance>0&&this.rng.chance(n.stats.shockChance)){let t=!(e.shockT>0);e.shockT=Math.max(e.shockT||0,2.4),t&&this.events.emit(`enemyStatus`,{type:`shock`,x:e.x,z:e.z,enemyId:e.id})}}triggerOverload(e){if(!e||e.dead)return;let t=this.player,n=2.9+Math.min(.5,(t.upgrades.static||0)*.12),r=(20+(t.upgrades.emberedge||0)*4+(t.upgrades.shockcore||0)*5)*(t.stats.damageMul||1);e.overloadCd=2.4,e.burnT=0,e.shockT=0,this.reactionCount++,this.events.emit(`elementReaction`,{type:`overload`,x:e.x,z:e.z,radius:n,damage:Math.round(r)}),this.shake=Math.max(this.shake,.2);for(let t of[...this.enemies,this.boss])t&&!t.dead&&t!==e&&(Math.hypot(t.x-e.x,t.z-e.z)>n+t.radius||this.damageEnemy(t,r,{source:`overload`,crit:!1,kb:5,originX:e.x,originZ:e.z,impact:`heavy`}))}registerPlayerHit(e={}){if(e.dot)return;let t=this.player;t.combo++,t.comboTimer=1.85,t.maxCombo=Math.max(t.maxCombo,t.combo);let n=Math.min(1.35,t.combo*.028);this.gainOverdrive(tu.hitGain+n+(e.crit?.8:0))}gainOverdrive(e){let t=this.player;t.overdrive>=t.overdriveMax||(t.overdrive=Gl(t.overdrive+e*(t.stats.overdriveGainMul||1),0,t.overdriveMax),t.overdrive>=t.overdriveMax&&this.events.emit(`overdriveReady`,{x:t.x,z:t.z,uses:t.overdriveUses}))}killEnemy(e){if(e.dead)return;e.dead=!0,e.hp=0;let t=this.player;if(t.kills++,this.stageKills++,this.gainOverdrive(tu.killGain+(e.elite?8:0)),this.events.emit(`enemyKill`,{x:e.x,z:e.z,kind:e.kind,elite:e.elite,isBoss:!!e.isBoss,size:e.radius}),t.stats.lifeOnKill>0&&(t.hp=Math.min(t.maxHp,t.hp+t.stats.lifeOnKill),this.events.emit(`heal`,{amount:t.stats.lifeOnKill,x:t.x,z:t.z})),t.upgrades.volatile){let n=2.1+.4*t.upgrades.volatile,r=(22+12*(t.upgrades.volatile-1))*t.stats.damageMul;this.events.emit(`explosion`,{x:e.x,z:e.z,radius:n});for(let t of[...this.enemies,this.boss])t&&!t.dead&&t!==e&&Math.hypot(t.x-e.x,t.z-e.z)<=n+t.radius&&this.damageEnemy(t,r,{source:`volatile`,crit:!1,kb:4,originX:e.x,originZ:e.z,impact:`heavy`})}if(t.upgrades.pyroclasm&&e.burnT>0&&(this.playerHazards.push({x:e.x,z:e.z,radius:2.6,delay:.22,t:0,damage:32*t.stats.damageMul,hit:!1,kind:`fire`}),this.events.emit(`pyroclasm`,{x:e.x,z:e.z,radius:2.6})),e.elite&&e.affix&&this.triggerEliteAffix(e),e.midboss&&(t.hp=Math.min(t.maxHp,t.hp+18),t.rerolls+=1,this.events.emit(`midbossDefeat`,{x:e.x,z:e.z,name:e.name})),this.boss&&e.id===this.boss.id){this.state=`victory`,this.events.emit(`bossDefeat`,{x:e.x,z:e.z}),this.events.emit(`victory`,{time:this.gameTime});return}if(this.enemies=this.enemies.filter(t=>t.id!==e.id),e.elite&&this.eliteReward){this.eliteReward=!1;let e=gu(this.rng,t,1,`rare`)[0];e&&(_u(this,t,e.id),this.events.emit(`eliteReward`,{upgrade:e}))}if(e.contractReward){let n=gu(this.rng,t,1,`rare`)[0];n&&(_u(this,t,n.id),this.events.emit(`contractReward`,{upgrade:n,x:e.x,z:e.z}))}let n=Math.round(e.xp*(this.event?.id===`storm`?2:1));this.gainXp(n)}triggerEliteAffix(e){if(e.affix===`volatile`)this.hazards.push({x:e.x,z:e.z,radius:3.2,delay:.55,t:0,damage:14*(this.danger?.enemyDamage||1),color:`#ff623e`,hit:!1});else if(e.affix===`splitting`)for(let t of[-.8,.8]){let n={x:e.x+t,z:e.z-Math.abs(t)*.4};this.arena.clamp(n,.8),this.arena.resolveCircle(n,.6);let r=this.spawnEnemy(`mite`,{x:n.x,z:n.z,hpScale:.9});r&&(r.spawnT=.35)}let t=Tu[e.affix];t&&this.events.emit(`affixTrigger`,{type:e.affix,name:t.name,color:t.color,x:e.x,z:e.z})}gainXp(e){let t=this.player;if(this.sandbox){t.xp=0;return}t.xp+=e;let n=0,r=nu(t.level);for(;t.xp>=r;)t.xp-=r,t.level++,n++,t.maxHp+=6,t.hp=Math.min(t.maxHp,t.hp+8),t.stats.damageMul+=.03,r=nu(t.level);n>0&&(this.pendingLevels+=n,this.events.emit(`levelUp`,{level:t.level,pending:this.pendingLevels}),this.state===`playing`&&this.openUpgrade())}openUpgrade(){this.pendingLevels<=0||(this.upgradeChoices=gu(this.rng,this.player,3),this.state=`upgrade`,this.events.emit(`upgradeOpen`,{choices:this.upgradeChoices,level:this.player.level}))}chooseUpgrade(e){if(this.state!==`upgrade`)return!1;let t=this.upgradeChoices?.find(t=>t.id===e);if(!t)return!1;let n=_u(this,this.player,e);this.pendingLevels=Math.max(0,this.pendingLevels-1),this.player.hp=Math.min(this.player.maxHp,this.player.hp+8);let r=du.find(t=>t.id===e)||null;return this.events.emit(`upgradeChosen`,{choice:t,applied:n,evolution:r}),this.upgradeChoices=null,this.resumeAfterUpgrade(),!0}rerollUpgrades(){if(this.state!==`upgrade`||this.player.rerolls<=0)return!1;let e=this.upgradeChoices.map(e=>e.id);return this.player.rerolls--,this.upgradeChoices=gu(this.rng,this.player,3,`common`,e),this.events.emit(`upgradeRerolled`,{choices:this.upgradeChoices,rerolls:this.player.rerolls}),!0}skipUpgrade(){if(this.state!==`upgrade`)return!1;let e=this.player.skips>0;e&&this.player.skips--,this.pendingLevels=Math.max(0,this.pendingLevels-1);let t=e?4:25;return this.player.hp=Math.min(this.player.maxHp,this.player.hp+t),this.upgradeChoices=null,this.events.emit(`upgradeSkipped`,{hadSkip:e,skips:this.player.skips}),this.resumeAfterUpgrade(),!0}resumeAfterUpgrade(){if(this.pendingLevels>0)this.openUpgrade();else if(this.endless&&this.endlessNextWave){let e=this.endlessNextWave;this.endlessNextWave=null,this.beginEndlessWave(e)}else this.state=`playing`}updateSpawning(e){if(this.introTimer>0||this.intermission>0||!this.stage)return;if(this.stage.isBoss){this.spawnQueue.includes(`boss`)&&this.enemies.length===0&&(this.spawnQueue=[],this.spawnBoss());return}let t=this.stage.midboss;if(t&&!this.midbossSpawned&&this.stageKills>=Math.floor(this.stageTarget*.55)){this.midbossSpawned=!0;let e=this.spawnEnemy(t.kind,{elite:!0,midboss:!0,eliteTitle:t.title,hpScale:t.hpScale,affix:t.affix});e&&(e.spawnT=.9,this.stageTarget++,this.events.emit(`midbossSpawn`,{enemy:e}))}if(!(this.spawnQueue.length===0||this.enemies.length>=this.stage.maxAlive)&&(this.spawnTimer-=e,this.spawnTimer<=0)){let e=this.spawnQueue.shift();if(e.startsWith(`elite:`)){let t=this.spawnEnemy(e.slice(6),{elite:!0,eliteTitle:`契约猎杀者`,hpScale:this.stage.hpScale});t&&(t.contractReward=!0,t.spawnT=.8)}else this.spawnEnemy(e);this.spawnTimer=this.stage.interval}}checkStageClear(){if(this.sandbox||this.state!==`playing`||!this.stage||this.stage.isBoss||this.intermission>0||this.spawnQueue.length>0||this.enemies.length>0||this.cache?.alive)return;if(this.endless){this.intermission=0;let e=Math.min(12+Math.floor(this.endlessWave/2),this.player.maxHp-this.player.hp);this.player.hp+=e,this.player.skillCd=0;let t=+(this.endlessWave%3==0),n=+(this.endlessWave%4==0);this.player.rerolls+=t,this.player.skips+=n,this.endlessScore+=Math.round(120+this.endlessWave*45+this.stageKills*18),this.pendingLevels+=1,this.endlessNextWave=this.endlessWave+1,this.events.emit(`endlessWaveClear`,{wave:this.endlessWave,next:this.endlessNextWave,heal:e,score:this.endlessScore,reroll:t,skip:n}),this.openUpgrade();return}this.intermission=3.2;let e=Math.round(Math.min(18,this.player.maxHp-this.player.hp)*(this.danger?.stageHeal??1));this.player.hp+=e,this.player.skillCd=Math.max(0,this.player.skillCd-2),this.events.emit(`stageClear`,{stage:this.stage,heal:e,next:this.stageIndex+1}),this.stageIndex<2?(this.pactOffers=Du(this.rng,2,this.lastPactId?[this.lastPactId]:[]),this.state=`pact`,this.intermission=0,this.events.emit(`pactOpen`,{offers:this.pactOffers,stage:this.stage,next:this.stageIndex+1})):this.stageIndex>=Mu.length-1&&(this.introTimer=0)}choosePact(e){if(this.state!==`pact`||!Array.isArray(this.pactOffers))return!1;let t=this.pactOffers.find(t=>t.id===e);if(!t)return!1;let n=t.effects||{};return n.heal&&(this.player.hp=Math.min(this.player.maxHp,this.player.hp+n.heal)),n.reroll&&(this.player.rerolls+=n.reroll),this.lastPactId=t.id,this.eventLog.push({id:`pact-${t.id}`,name:`誓约 · ${t.name}`}),this.eventLog.length>12&&this.eventLog.shift(),this.pactOffers=null,this.state=`playing`,this.beginStage(this.stageIndex+1,t),this.events.emit(`pactChosen`,{pact:t,stage:this.stage}),!0}updateArenaTreasure(e){if(!this.cache?.alive)return;this.cache.t+=e;let t=this.player;if(Math.hypot(t.x-this.cache.x,t.z-this.cache.z)<1.9){if(this.cache.alive=!1,this.cache.kind===`well`){t.hp=Math.min(t.maxHp,t.hp+36),t.skillCd=0,t.rerolls+=1,t.skips+=1,this.events.emit(`cacheWell`,{x:this.cache.x,z:this.cache.z});return}let e=gu(this.rng,t,1,`rare`)[0];e&&(_u(this,t,e.id),this.events.emit(`cacheReward`,{upgrade:e})),t.hp=Math.min(t.maxHp,t.hp+30),t.skillCd=0,this.events.emit(`cachePickup`,{x:this.cache.x,z:this.cache.z})}}updateEnemies(e){let t=this.player;for(let n of this.enemies){if(n.dead||(n.spawnT=Math.max(0,n.spawnT-e),n.flash=Math.max(0,n.flash-e),n.hitReact=Math.max(0,(n.hitReact||0)-e),n.slow=Math.max(0,n.slow-e),n.stateT=Math.max(0,n.stateT-e),n.life+=e,this.updateEnemyStatus(n,e),n.dead))continue;if(n.affix===`frenzied`&&n.baseSpeed){let e=n.hp<=n.maxHp*.5;e&&!n.enraged&&(n.enraged=!0,this.events.emit(`eliteEnrage`,{id:n.id,x:n.x,z:n.z,name:n.name}),this.shake=Math.max(this.shake,.28)),n.speed=n.baseSpeed*(e?1.32:1)}let r=(n.slow>0?.52:1)*(n.chillT>0?.74:1);n.x+=n.knockX*e,n.z+=n.knockZ*e,n.knockX*=Math.exp(-e*11),n.knockZ*=Math.exp(-e*11);let i=t.x-n.x,a=t.z-n.z,o=Math.hypot(i,a)||1,s=i/o,c=a/o;n.state!==`stagger`&&n.spawnT<=0&&(n.facing=Jl(n.facing,Math.atan2(s,c),e*6)),n.spawnT>0||n.state===`stagger`||(n.kind===`hound`?this.updateHound(n,e,o,s,c,r):n.kind===`sentinel`?this.updateSentinel(n,e,o,s,c,r):n.kind===`bulwark`?n.midboss?this.updateMidboss(n,e,o,s,c,r):this.updateBulwark(n,e,o,s,c,r):n.kind===`mite`?this.updateMite(n,e,o,s,c,r):n.kind===`wraith`?this.updateWraith(n,e,o,s,c,r):n.kind===`weaver`&&this.updateWeaver(n,e,o,s,c,r));let l=this.arena.resolveCircle(n,n.radius);l&&(n.knockX+=(n.x-l.x)*.4,n.knockZ+=(n.z-l.z)*.4),this.arena.clamp(n,n.radius)}this.enemies=this.enemies.filter(e=>!e.dead),this.separateEnemies()}canStartEnemyAttack(e){let t=0;for(let n of this.enemies)n&&n!==e&&!n.dead&&(n.state===`telegraph`||n.state===`fuse`||n.state===`midTelegraph`||n.state===`midCharge`)&&t++;return t<3}updateEnemyStatus(e,t){e.burnT=Math.max(0,(e.burnT||0)-t),e.shockT=Math.max(0,(e.shockT||0)-t),e.chillT=Math.max(0,(e.chillT||0)-t),e.overloadCd=Math.max(0,(e.overloadCd||0)-t),e.burnT<=0||e.dead||(e.burnTick=(e.burnTick||0)-t,e.burnTick>0||(e.burnTick=.55,this.damageEnemy(e,Math.max(2,(e.burnDps||0)*.55),{source:`burn`,crit:!1,kb:0,impact:`light`,dot:!0})))}moveEnemy(e,t,n,r,i){let a=Math.hypot(t,n)||1;t/=a,n/=a;let o=1.05+e.radius,s=this.arena.pointBlocked(e.x+t*o,e.z+n*o,e.radius+.14);if(s){let r=e.x-s.x,i=e.z-s.z,a=t*i-n*r>=0?1:-1,c=-n*a,l=t*a,u=e.x+c*o,d=e.z+l*o;this.arena.pointBlocked(u,d,e.radius+.14)&&(a*=-1,c=-n*a,l=t*a),t=t*.28+c*.92,n=n*.28+l*.92;let f=Math.hypot(t,n)||1;t/=f,n/=f,e.steerT=.18}else e.steerT=Math.max(0,(e.steerT||0)-i);e.x+=t*r*i,e.z+=n*r*i}updateHound(e,t,n,r,i,a){let o=this.player;if(e.cooldown=Math.max(0,e.cooldown-t),e.state===`telegraph`)e.stateT-=t,e.stateT<=0&&(e.state=`lunge`,e.stateT=.28,e.attackHit=!1,e.lungeX=r,e.lungeZ=i,this.events.emit(`enemyAttack`,{kind:`houndLunge`,id:e.id,x:e.x,z:e.z,dirX:r,dirZ:i}));else if(e.state===`lunge`)e.stateT-=t,e.x+=e.lungeX*15*a*t,e.z+=e.lungeZ*15*a*t,!e.attackHit&&n<o.radius+e.radius+.55&&(e.attackHit=!0,this.damagePlayer(e.damage,{source:`hound`,x:e.x,z:e.z})),e.stateT<=0&&(e.state=`chase`,e.cooldown=1.15);else if(n>2.05){let n=e.speed*a;this.moveEnemy(e,r,i,n,t)}else e.cooldown<=0&&this.canStartEnemyAttack(e)&&(e.state=`telegraph`,e.stateT=.42,this.events.emit(`enemyTelegraph`,{kind:`hound`,id:e.id,x:e.x,z:e.z,duration:.42}))}updateSentinel(e,t,n,r,i,a){if(this.player,e.cooldown=Math.max(0,e.cooldown-t),e.state===`telegraph`){if(e.stateT-=t,e.stateT<=0){e.state=`chase`,e.cooldown=2.55+this.rng.range(0,.7);let t=(this.rng.next()-.5)*.18,n=Math.atan2(r,i)+t;for(let t=-1;t<=1;t+=2){let r=n+t*.055;this.projectiles.push({kind:`sentinelBolt`,owner:`enemy`,x:e.x+Math.sin(r)*.7,z:e.z+Math.cos(r)*.7,vx:Math.sin(r)*9.5,vz:Math.cos(r)*9.5,radius:.22,life:2.6,damage:e.damage,color:`#ff5a76`})}this.events.emit(`sentinelFire`,{id:e.id,x:e.x,z:e.z,dirX:r,dirZ:i})}return}let o=0,s=0;n<5.2?(o=-r,s=-i):n>9.5&&(o=r,s=i),o+=-i*e.strafeDir*.72,s+=r*e.strafeDir*.72,this.rng.chance(t*.14)&&(e.strafeDir*=-1);let c=Math.hypot(o,s)||1;this.moveEnemy(e,o/c,s/c,e.speed*a,t),e.cooldown<=0&&n<14&&n>3&&this.canStartEnemyAttack(e)&&(e.state=`telegraph`,e.stateT=.68,this.events.emit(`enemyTelegraph`,{kind:`sentinel`,id:e.id,x:e.x,z:e.z,duration:.68}))}updateBulwark(e,t,n,r,i,a){this.player;let o=e.midboss?4.8:3.6;e.cooldown=Math.max(0,e.cooldown-t),e.state===`telegraph`?(e.stateT-=t,e.stateT<=0&&(e.state=`slam`,e.stateT=.22,e.attackHit=!1,this.events.emit(`bulwarkSlam`,{id:e.id,x:e.x,z:e.z,radius:o,midboss:!!e.midboss}),n<o+.3&&this.damagePlayer(e.damage,{source:e.midboss?`midboss`:`bulwark`,x:e.x,z:e.z}),this.hazards.push({x:e.x,z:e.z,radius:o,delay:.02,t:0,damage:e.damage*.72,color:`#ff8a4a`,hit:!1,visual:`slam`}),e.midboss&&(this.shockwaves.push({x:e.x,z:e.z,radius:1.1,speed:8.5,maxRadius:13.5,thickness:.42,damage:e.damage*.62,hit:!1,color:`#ff6f55`}),this.shake=Math.max(this.shake,.42)))):e.state===`slam`?(e.stateT-=t,e.stateT<=0&&(e.state=`chase`,e.cooldown=2.4)):n>2.35?this.moveEnemy(e,r,i,e.speed*a,t):e.cooldown<=0&&this.canStartEnemyAttack(e)&&(e.state=`telegraph`,e.stateT=e.midboss?.56:.68,this.events.emit(`enemyTelegraph`,{kind:e.midboss?`midboss`:`bulwark`,id:e.id,x:e.x,z:e.z,duration:e.midboss?.56:.68,radius:o}))}updateMidboss(e,t,n,r,i,a){let o=this.player;if(e.cooldown=Math.max(0,e.cooldown-t),!e.phaseChanged&&e.hp<=e.maxHp*.5)e.phaseChanged=!0,e.bossPhase=2,e.state=`midPhase`,e.stateT=1.15,e.attack=null,e.midbossMove=null,this.events.emit(`midbossPhase`,{phase:2,x:e.x,z:e.z,name:e.name}),this.hazards.push({x:e.x,z:e.z,radius:5.2,delay:.6,t:0,damage:e.damage*1.25,color:`#ff4c52`,hit:!1}),this.events.emit(`enemyTelegraph`,{kind:`midboss`,id:e.id,x:e.x,z:e.z,duration:.6,radius:5.2}),this.shake=Math.max(this.shake,.55);else if(e.state===`midPhase`)e.stateT-=t,e.stateT<=0&&(e.state=`chase`,e.cooldown=.25,e.midbossAttackIndex=0);else if(e.state===`midTelegraph`){e.stateT-=t;let a=e.midbossMove||`slam`;if(a===`charge`&&(e.lungeX=r,e.lungeZ=i,e.facing=Math.atan2(r,i)),e.stateT<=0){if(a===`slam`){e.state=`midSlam`,e.stateT=.32,e.attackHit=!1;let t=e.bossPhase===2?5.4:4.8;this.events.emit(`midbossAttack`,{type:`slam`,id:e.id,x:e.x,z:e.z,radius:t,phase:e.bossPhase}),n<t+.35&&this.damagePlayer(e.damage*1.1,{source:`midbossSlam`,x:e.x,z:e.z}),this.hazards.push({x:e.x,z:e.z,radius:t,delay:.04,t:0,damage:e.damage*.74,color:`#ff7046`,hit:!1,visual:`slam`}),this.shockwaves.push({x:e.x,z:e.z,radius:1,speed:e.bossPhase===2?10.2:8.4,maxRadius:e.bossPhase===2?15.5:12.5,thickness:.46,damage:e.damage*.58,hit:!1,color:`#ff7350`}),this.shake=Math.max(this.shake,.5)}else if(a===`charge`)e.state=`midCharge`,e.stateT=.42,e.attackHit=!1,this.events.emit(`midbossAttack`,{type:`charge`,id:e.id,x:e.x,z:e.z,dirX:e.lungeX,dirZ:e.lungeZ,phase:e.bossPhase});else if(a===`volley`){e.state=`midVolley`,e.stateT=e.bossPhase===2?.7:.55,e.attackHit=!1;let t=e.bossPhase===2?3:2;this.events.emit(`midbossAttack`,{type:`volley`,id:e.id,x:e.x,z:e.z,count:t,phase:e.bossPhase})}}}else if(e.state===`midSlam`)e.stateT-=t,e.stateT<=0&&(e.state=`chase`,e.cooldown=e.bossPhase===2?1.25:1.7);else if(e.state===`midCharge`)e.stateT-=t,e.x+=e.lungeX*18*a*t,e.z+=e.lungeZ*18*a*t,!e.attackHit&&n<e.radius+o.radius+.55&&(e.attackHit=!0,this.damagePlayer(e.damage*1.15,{source:`midbossCharge`,x:e.x,z:e.z})),e.stateT<=0&&(e.state=`chase`,e.cooldown=e.bossPhase===2?1.3:1.8,this.shake=Math.max(this.shake,.32));else if(e.state===`midVolley`){if(e.stateT-=t,!e.attackHit){e.attackHit=!0;let t=e.bossPhase===2?3:2,n=Math.atan2(o.x-e.x,o.z-e.z);for(let r=0;r<t;r++){let i=n+(r-(t-1)/2)*.2;this.hazards.push({x:o.x+Math.sin(i)*(1.6+r*.35),z:o.z+Math.cos(i)*(1.6+r*.35),radius:1.55,delay:.55,t:0,damage:e.damage*.9,color:`#ff5b4c`,hit:!1})}this.events.emit(`midbossVolley`,{x:e.x,z:e.z,targetX:o.x,targetZ:o.z,count:t}),this.shake=Math.max(this.shake,.32)}e.stateT<=0&&(e.state=`chase`,e.cooldown=e.bossPhase===2?1.15:1.6)}else if(e.bossPhase===2&&e.midbossAttackIndex>=2)e.midbossAttackIndex=0,e.cooldown=1.25,this.spawnMidbossEscorts(e);else if(e.cooldown<=0&&n<16){let t=e.bossPhase===2?[`slam`,`charge`,`volley`,`slam`,`volley`]:[`slam`,`charge`,`slam`,`volley`],n=t[e.midbossAttackIndex%t.length];e.midbossAttackIndex++,e.midbossMove=n,e.state=`midTelegraph`,e.stateT=n===`charge`?.82:n===`volley`?.95:.72,this.events.emit(`enemyTelegraph`,{kind:`midboss`,id:e.id,x:e.x,z:e.z,duration:e.stateT,radius:n===`slam`?e.bossPhase===2?5.4:4.8:1.8,move:n,phase:e.bossPhase}),this.events.emit(`midbossTelegraph`,{id:e.id,x:e.x,z:e.z,move:n,duration:e.stateT,phase:e.bossPhase})}else n>2.7&&this.moveEnemy(e,r,i,e.speed*a,t)}spawnMidbossEscorts(e){if(e.escortsSpawned)return;e.escortsSpawned=!0;let t=[`sentinel`,`sentinel`],n=0;for(let r=0;r<t.length;r++){let i=r/t.length*Ou+.45,a={x:e.x+Math.sin(i)*3.4,z:e.z+Math.cos(i)*3.4};this.arena.clamp(a,1),this.arena.resolveCircle(a,.8);let o=this.spawnEnemy(t[r],{x:a.x,z:a.z,hpScale:.9});o&&(o.spawnT=.35,n++)}n&&(this.stageTarget+=n,this.events.emit(`midbossSummon`,{x:e.x,z:e.z,count:n}),this.events.emit(`enemyTelegraph`,{kind:`midboss`,id:e.id,x:e.x,z:e.z,duration:.7,radius:4.2}),this.shake=Math.max(this.shake,.36))}updateMite(e,t,n,r,i,a){if(e.state===`fuse`){e.vx=0,e.vz=0,e.stateT<=0&&(e.dead=!0,this.events.emit(`miteExplode`,{id:e.id,x:e.x,z:e.z}),this.hazards.push({x:e.x,z:e.z,radius:2.7,delay:.02,t:0,damage:e.damage,color:`#ff6b45`,hit:!1}),this.shake=Math.max(this.shake,.2));return}let o=e.speed*a;this.moveEnemy(e,r,i,o,t),n<2.25&&this.canStartEnemyAttack(e)&&(e.state=`fuse`,e.stateT=.68,this.events.emit(`enemyTelegraph`,{kind:`mite`,id:e.id,x:e.x,z:e.z,duration:.68,radius:2.7}))}updateWraith(e,t,n,r,i,a){e.cooldown=Math.max(0,e.cooldown-t);let o=Math.sin(e.life*2.4+e.id)*.45,s=-r*.9-i*o,c=-i*.9+r*o,l=Math.hypot(e.x,e.z);if(l>16.5){let t=-e.x/l,n=-e.z/l;s+=t*1.8,c+=n*1.8}let u=Math.hypot(s,c)||1;if(this.moveEnemy(e,s/u,c/u,e.speed*a,t),n<3.2&&e.cooldown<=0){let t=e.x,n=e.z,r=this.arena.randomPoint(this.rng,7,16,[{x:this.player.x,z:this.player.z,r:6}]);e.x=r.x,e.z=r.z,e.cooldown=2.2,this.events.emit(`wraithBlink`,{id:e.id,fromX:t,fromZ:n,toX:e.x,toZ:e.z})}e.life>=18&&(e.dead=!0,this.events.emit(`wraithEscape`,{id:e.id,x:e.x,z:e.z}))}updateWeaver(e,t,n,r,i,a){if(e.cooldown=Math.max(0,e.cooldown-t),e.state===`telegraph`)e.stateT-=t,e.stateT<=0&&(e.state=`chase`,e.cooldown=3.2,this.hazards.push({x:e.castX,z:e.castZ,radius:2.4,delay:.46,t:0,damage:e.damage,color:`#9b7bff`,hit:!1}),this.events.emit(`weaverCast`,{id:e.id,x:e.x,z:e.z,targetX:e.castX,targetZ:e.castZ}));else if(n<3.6&&e.cooldown<=1.3){let t=e.x,n=e.z,r=this.arena.randomPoint(this.rng,8,15,[{x:this.player.x,z:this.player.z,r:5.5}]);e.x=r.x,e.z=r.z,e.cooldown=2.8,this.events.emit(`weaverBlink`,{id:e.id,fromX:t,fromZ:n,toX:e.x,toZ:e.z})}else n<6?this.moveEnemy(e,-r,-i,e.speed*a,t):n>10.5?this.moveEnemy(e,r,i,e.speed*a,t):this.moveEnemy(e,-i*e.strafeDir,r*e.strafeDir,e.speed*.55*a,t),e.cooldown<=0&&n<15&&this.canStartEnemyAttack(e)&&(e.state=`telegraph`,e.stateT=.88,e.castX=this.player.x,e.castZ=this.player.z,this.events.emit(`enemyTelegraph`,{kind:`weaver`,id:e.id,x:e.x,z:e.z,targetX:e.castX,targetZ:e.castZ,duration:.88,radius:2.4}))}separateEnemies(){for(let e=0;e<this.enemies.length;e++){let t=this.enemies[e];if(!t.dead)for(let n=e+1;n<this.enemies.length;n++){let e=this.enemies[n];if(e.dead)continue;let r=e.x-t.x,i=e.z-t.z,a=Math.hypot(r,i),o=(t.radius+e.radius)*.82;if(a>.001&&a<o){let n=(o-a)*.5;t.x-=r/a*n,t.z-=i/a*n,e.x+=r/a*n,e.z+=i/a*n}}}}updateProjectiles(e){let t=this.player;for(let n=this.projectiles.length-1;n>=0;n--){let r=this.projectiles[n];r.life-=e,r.x+=r.vx*e,r.z+=r.vz*e;let i=r.life<=0||Math.hypot(r.x,r.z)>23;if(!i&&this.arena.pointBlocked(r.x,r.z,r.radius)&&(i=!0),!i&&r.owner===`enemy`)Math.hypot(t.x-r.x,t.z-r.z)<t.radius+r.radius&&(this.tryParryProjectile(r)||(this.damagePlayer(r.damage,{source:`projectile`,x:r.x,z:r.z}),i=!0));else if(!i&&r.owner===`player`){for(let e of[...this.enemies,this.boss])if(!(!e||e.dead||r.hit.has(e.id))&&Math.hypot(e.x-r.x,e.z-r.z)<e.radius+r.radius){r.hit.add(e.id),this.damageEnemy(e,r.damage,{source:r.kind===`reflected`?`reflected`:`bladewave`,crit:!1,kb:5,dirX:r.vx,dirZ:r.vz,impact:`normal`}),r.kind===`bladewave`&&this.events.emit(`waveHit`,{x:e.x,z:e.z}),i=!0;break}}i&&(this.events.emit(`projectileEnd`,{x:r.x,z:r.z,kind:r.kind}),this.projectiles.splice(n,1))}}tryParryProjectile(e){let t=this.player;if(!(t.parry.active>0&&!t.parry.used&&t.parry.window>0))return!1;t.parry.used=!0,t.parry.active=0,t.parry.window=0,t.perfectParries++,t.invuln=Math.max(t.invuln,.42),this.gainOverdrive(16);let n=this.pickAnyNearest(18),r=-e.vx,i=-e.vz;n&&(r=n.x-e.x,i=n.z-e.z);let a=Math.hypot(r,i)||1;return e.owner=`player`,e.vx=r/a*20,e.vz=i/a*20,e.damage*=2.2,e.life=1.8,e.hit=new Set,e.kind=`reflected`,e.color=`#ffd07a`,this.events.emit(`parryReflect`,{x:e.x,z:e.z,targetX:n?.x??e.x+r,targetZ:n?.z??e.z+i}),this.shake=Math.max(this.shake,.34),!0}updateShockwaves(e){let t=this.player;for(let n=this.shockwaves.length-1;n>=0;n--){let r=this.shockwaves[n];r.radius+=r.speed*e;let i=Math.hypot(t.x-r.x,t.z-r.z);!r.hit&&Math.abs(i-r.radius)<r.thickness+t.radius&&(r.hit=!0,this.damagePlayer(r.damage,{source:`shockwave`,x:r.x,z:r.z})),r.radius>=r.maxRadius&&(this.events.emit(`shockwaveEnd`,{x:r.x,z:r.z}),this.shockwaves.splice(n,1))}}updateHazards(e){let t=this.player;for(let n=this.hazards.length-1;n>=0;n--){let r=this.hazards[n];r.t+=e,!r.hit&&r.t>=r.delay&&(r.hit=!0,this.events.emit(`hazardImpact`,{x:r.x,z:r.z,radius:r.radius,color:r.color,visual:r.visual}),Math.hypot(t.x-r.x,t.z-r.z)<=r.radius+t.radius*.6&&this.damagePlayer(r.damage,{source:`hazard`,x:r.x,z:r.z})),r.t>=r.delay+(r.visual===`slam`?.15:.4)&&this.hazards.splice(n,1)}}updatePlayerHazards(e){for(let t=this.playerHazards.length-1;t>=0;t--){let n=this.playerHazards[t];if(n.t+=e,!n.hit&&n.t>=n.delay){n.hit=!0,this.events.emit(`playerAftershock`,{x:n.x,z:n.z,radius:n.radius,kind:n.kind||`aftershock`});for(let e of[...this.enemies,this.boss])e&&!e.dead&&Math.hypot(e.x-n.x,e.z-n.z)<n.radius+e.radius&&this.damageEnemy(e,n.damage,{source:`aftershock`,crit:!1,kb:5,originX:n.x,originZ:n.z,impact:`heavy`})}n.t>=n.delay+.35&&this.playerHazards.splice(t,1)}}updateBoss(e){let t=this.boss;if(!t||t.dead)return;let n=this.player;if(t.spawnT=Math.max(0,t.spawnT-e),t.flash=Math.max(0,t.flash-e),t.hitCooldown=Math.max(0,t.hitCooldown-e),t.stateT+=e,this.updateEnemyStatus(t,e),t.dead)return;let r=n.x-t.x,i=n.z-t.z,a=Math.hypot(r,i)||1,o=r/a,s=i/a;!t.phaseChanged&&t.hp<=t.maxHp*.55?(t.phaseChanged=!0,t.phase=2,t.state=`roar`,t.stateT=0,t.attack=null,this.events.emit(`bossPhase`,{phase:2,x:t.x,z:t.z}),this.shake=.9,this.hazards.push({x:t.x,z:t.z,radius:5.2,delay:.75,t:0,damage:18,color:`#ff4a6a`,hit:!1})):t.spawnT>0||(t.state===`roar`?t.stateT>1.4&&(t.state=`idle`,t.stateT=0,t.cooldown=.5):(t.facing=Jl(t.facing,Math.atan2(o,s),e*3.2),t.attack?this.updateBossAttack(e,a,o,s):t.state===`charging`?(t.x+=t.chargeX*23*e,t.z+=t.chargeZ*23*e,!t.attackHit&&a<t.radius+n.radius+.55&&(t.attackHit=!0,this.damagePlayer(24+t.phase*3,{source:`bossCharge`,x:t.x,z:t.z})),t.stateT+=e,t.stateT>.55&&(t.state=`idle`,t.stateT=0,t.cooldown=t.phase===2?.8:1.4,this.hazards.push({x:t.x,z:t.z,radius:3.4,delay:.35,t:0,damage:12,color:`#ff6a3d`,hit:!1}))):(t.cooldown=Math.max(0,t.cooldown-e),a>6.5?(t.x+=o*2.4*e,t.z+=s*2.4*e):a<3.8&&(t.x-=o*1.2*e,t.z-=s*1.2*e),t.hitCooldown<=0&&a<t.radius+n.radius+.3&&(t.hitCooldown=.8,this.damagePlayer(11,{source:`bossTouch`,x:t.x,z:t.z})),t.cooldown<=0&&this.startBossAttack(a))))}startBossAttack(e){let t=this.boss,n=t.phase===2?[`barrage`,`beam`,`meteor`,`summon`,`ring`,`charge`,`beam`,`barrage`]:[`ring`,`beam`,`charge`,`barrage`,`ring`,`beam`,`charge`],r=n[t.attackIndex%n.length];e>8&&r===`ring`&&(r=`beam`),e<4&&r===`beam`&&(r=`ring`);let i={ring:1.05,charge:.9,meteor:1.1,beam:1,barrage:.85,summon:.95},a=Math.atan2(this.player.x-t.x,this.player.z-t.z);t.attackIndex++,t.attack={type:r,t:0,telegraph:i[r]||1,hit:!1,dirX:Math.sin(a),dirZ:Math.cos(a),angle:a,targetX:this.player.x,targetZ:this.player.z,impacts:0,bursts:0,next:0,base:this.rng.range(0,Ou)},t.state=`telegraph`,this.events.emit(`bossTelegraph`,{type:r,x:t.x,z:t.z,dirX:t.attack.dirX,dirZ:t.attack.dirZ,angle:t.attack.angle,duration:t.attack.telegraph,phase:t.phase})}updateBossAttack(e,t,n,r){let i=this.boss,a=i.attack;if(a.t+=e,a.type===`ring`)a.t>=a.telegraph&&a.impacts===0&&(a.impacts=1,this.events.emit(`bossAttackRelease`,{type:`ring`,x:i.x,z:i.z}),this.shockwaves.push({x:i.x,z:i.z,radius:i.radius*.7,speed:10.5,maxRadius:14.5,thickness:.5,damage:17+i.phase*4,hit:!1,color:`#ff5f72`}),i.phase===2&&this.hazards.push({x:i.x,z:i.z,radius:4.8,delay:.18,t:0,damage:12,color:`#ff5f72`,hit:!1}),this.shake=.75),a.t>=a.telegraph+.95&&(i.attack=null,i.state=`idle`,i.stateT=0,i.cooldown=i.phase===2?.8:1.5);else if(a.type===`charge`)a.t<a.telegraph&&(a.dirX=n,a.dirZ=r,a.targetX=this.player.x,a.targetZ=this.player.z,i.facing=Math.atan2(a.dirX,a.dirZ)),a.t>=a.telegraph&&a.impacts===0&&(a.impacts=1,i.attack=null,i.state=`charging`,i.stateT=0,i.chargeX=a.dirX,i.chargeZ=a.dirZ,i.attackHit=!1,this.events.emit(`bossAttackRelease`,{type:`charge`,x:i.x,z:i.z,dirX:a.dirX,dirZ:a.dirZ}));else if(a.type===`meteor`){if(a.t>=a.telegraph&&a.impacts===0){a.impacts=1,this.events.emit(`bossAttackRelease`,{type:`meteor`,x:i.x,z:i.z});for(let e=0;e<4;e++){let t=this.rng.range(0,Ou),n=e===0?0:this.rng.range(1.8,5.4);this.hazards.push({x:this.player.x+Math.sin(t)*n,z:this.player.z+Math.cos(t)*n,radius:1.65,delay:.75+e*.08,t:0,damage:15,color:`#ff8450`,hit:!1})}this.shake=.5}a.t>=a.telegraph+1.9&&(i.attack=null,i.state=`idle`,i.stateT=0,i.cooldown=.85)}else if(a.type===`beam`){if(a.t<a.telegraph&&(i.facing=a.angle),a.t>=a.telegraph&&a.impacts===0){a.impacts=1;let e=this.player.x-i.x,t=this.player.z-i.z,n=e*Math.sin(a.angle)+t*Math.cos(a.angle),r=Math.abs(e*Math.cos(a.angle)-t*Math.sin(a.angle)),o=1.35;n>.2&&n<28&&r<o*.5+this.player.radius&&this.damagePlayer(18+i.phase*4,{source:`bossBeam`,x:i.x,z:i.z}),this.events.emit(`bossAttackRelease`,{type:`beam`,x:i.x,z:i.z,angle:a.angle,duration:.78,width:o,range:28}),this.shake=.62}a.t>=a.telegraph+.9&&(i.attack=null,i.state=`idle`,i.stateT=0,i.cooldown=i.phase===2?.8:1.25)}else if(a.type===`barrage`){i.facing=Jl(i.facing,Math.atan2(n,r),e*2.2);let t=i.phase===2?3:2,o=i.phase===2?16:12;if(a.next=Math.max(a.next,a.telegraph),a.bursts<t&&a.t>=a.next){let e=a.base+a.bursts*(Math.PI/o)*.55;for(let t=0;t<o;t++){let n=e+t/o*Ou;this.projectiles.push({kind:`bossOrb`,owner:`enemy`,x:i.x+Math.sin(n)*2.2,z:i.z+Math.cos(n)*2.2,vx:Math.sin(n)*(i.phase===2?7.8:6.8),vz:Math.cos(n)*(i.phase===2?7.8:6.8),radius:.3,life:4.2,damage:i.phase===2?12:9,color:`#ff7458`})}a.bursts++,a.next+=.36,this.events.emit(`bossBarrage`,{x:i.x,z:i.z,burst:a.bursts,count:o}),this.shake=Math.max(this.shake,.34)}a.bursts>=t&&a.t>=a.next+.55&&(i.attack=null,i.state=`idle`,i.stateT=0,i.cooldown=i.phase===2?.8:1.2)}else if(a.type===`summon`){if(i.facing=Jl(i.facing,Math.atan2(n,r),e*2),a.t>=a.telegraph&&a.impacts===0){a.impacts=1;let e=(i.phase===2?[`hound`,`mite`,`weaver`,`sentinel`]:[`hound`,`mite`]).concat(Array(Math.min(2,this.danger?.summonBonus||0)).fill(`mite`));e.forEach((t,n)=>{let r=n/e.length*Ou+a.base,o={x:i.x+Math.sin(r)*4.3,z:i.z+Math.cos(r)*4.3};this.arena.clamp(o,1.2),this.arena.resolveCircle(o,.8),this.spawnEnemy(t,{x:o.x,z:o.z,hpScale:i.phase===2?1.05:.9})}),this.events.emit(`bossAttackRelease`,{type:`summon`,x:i.x,z:i.z}),this.events.emit(`bossSummon`,{x:i.x,z:i.z,types:e}),this.shake=.55}a.t>=a.telegraph+1.3&&(i.attack=null,i.state=`idle`,i.stateT=0,i.cooldown=.95)}}updatePassives(e){let t=this.player;if(t.upgrades.static&&(t.staticTimer=Math.max(0,t.staticTimer-e),t.staticTimer<=0)){let e=!!t.upgrades.stormfield;t.staticTimer=e?1.05:1.35;let n=2.7+.35*t.upgrades.static+(e?1.25:0),r=!1;for(let i of[...this.enemies,this.boss])i&&!i.dead&&Math.hypot(i.x-t.x,i.z-t.z)<n+i.radius&&(r=!0,this.damageEnemy(i,(10+4*t.upgrades.static)*(e?1.4:1)*t.stats.damageMul,{source:`static`,crit:!1,kb:1,originX:t.x,originZ:t.z,impact:`light`}));(r||e)&&this.events.emit(`staticField`,{x:t.x,z:t.z,radius:n,evolved:e})}if(t.upgrades.drone&&(t.droneTimer=Math.max(0,t.droneTimer-e),t.droneTimer<=0)){let e=this.pickAnyNearest(10);e&&(t.droneTimer=1.25,this.damageEnemy(e,(12+5*t.upgrades.drone)*t.stats.damageMul,{source:`drone`,crit:!1,kb:1.5,originX:t.x,originZ:t.z,impact:`light`}),this.events.emit(`droneShot`,{x:t.x,z:t.z,targetX:e.x,targetZ:e.z}))}t.upgrades.barrier&&(t.barrierTimer=Math.max(0,t.barrierTimer-e),t.shield<=0&&t.barrierTimer<=0&&(t.shield=1,t.barrierTimer=12,this.events.emit(`shieldReady`,{x:t.x,z:t.z})))}damagePlayer(e,t={}){if(this.state!==`playing`||this.godMode)return!1;let n=this.player;if(n.invuln>0){if(n.dash.active&&n.dash.t>.02){if(n.perfectDodges++,this.gainOverdrive(tu.perfectGain*(n.stats.perfectSurgeMul||1)),n.upgrades.timewarp){this.slowMoTimer=1.7;for(let e of this.enemies)e.slow=Math.max(e.slow,1.8)}this.events.emit(`perfectDodge`,{x:n.x,z:n.z})}return!1}if(n.parry.active>0&&!n.parry.used){let r=n.parry.window>0;if(n.parry.used=!0,n.parry.active=0,r){n.perfectParries++,n.invuln=.42,this.gainOverdrive(16);let e=[...this.enemies,this.boss].filter(Boolean),r=0;for(let t of e)t.dead||Math.hypot(t.x-n.x,t.z-n.z)>4.4+t.radius||this.arena.segmentBlocked(n.x,n.z,t.x,t.z,.15)||(this.damageEnemy(t,22*n.stats.damageMul,{source:`parry`,crit:!1,kb:7,impact:`heavy`}),r++);return this.events.emit(`parry`,{x:n.x,z:n.z,perfect:!0,struck:r,source:t.source}),this.shake=Math.max(this.shake,.52),!1}e*=.42,this.events.emit(`parry`,{x:n.x,z:n.z,perfect:!1,struck:0,source:t.source})}if(n.shield>0)return n.shield--,n.invuln=.32,n.barrierTimer=12,this.events.emit(`shieldBlock`,{x:n.x,z:n.z}),this.shake=Math.max(this.shake,.24),!1;let r=Math.max(1,e*(n.stats.damageTakenMul||1)*(this.danger?.enemyDamage||1));return n.hp=Math.max(0,n.hp-r),n.invuln=Ql.hurtIframes,n.hurtFlash=.3,n.combo=0,n.comboTimer=0,n.overdrive=Math.max(0,n.overdrive-tu.hurtLoss),n.vx+=(n.x-(t.x??n.x))*.4,n.vz+=(n.z-(t.z??n.z))*.4,this.events.emit(`playerHurt`,{amount:Math.round(r),hp:n.hp,maxHp:n.maxHp,x:n.x,z:n.z,source:t.source}),this.shake=Math.max(this.shake,.46),n.hp<=0&&(this.state=`defeat`,this.events.emit(`defeat`,{time:this.gameTime,kills:n.kills,level:n.level,stage:this.stage,protocol:this.protocol})),!0}pickTarget(e=6,t=!0){let n=this.player,r=null,i=1/0,a=[...this.enemies,t?this.boss:null].filter(Boolean);if(this.manualFocusT>0&&this.manualFocusId!=null){let t=a.find(e=>e.id===this.manualFocusId&&!e.dead);if(t&&Math.hypot(t.x-n.x,t.z-n.z)<=e+t.radius)return this.combatFocus=t,t;this.manualFocusId=null,this.manualFocusT=0}for(let t of a){if(t.dead)continue;let a=t.x-n.x,o=t.z-n.z,s=Math.hypot(a,o);if(s>e+t.radius)continue;let c=a/(s||1)*Math.sin(n.facing)+o/(s||1)*Math.cos(n.facing);if(s>2.2&&c<-.16)continue;let l=this.targetScore(t,s,c);l<i&&(i=l,r=t)}if(r&&this.combatFocus&&this.combatFocus!==r&&!this.combatFocus.dead){let t=this.combatFocus,a=t.x-n.x,o=t.z-n.z,s=Math.hypot(a,o),c=a/(s||1)*Math.sin(n.facing)+o/(s||1)*Math.cos(n.facing),l=this.targetScore(t,s,c);s<=e+t.radius&&(s<=2.2||c>=-.16)&&l<=i+.8&&(r=t,i=l)}return this.combatFocus=r,r}cycleTarget(e=12,t=!0){let n=this.player,r=[...this.enemies,t?this.boss:null].filter(e=>e&&!e.dead).filter(t=>Math.hypot(t.x-n.x,t.z-n.z)<=e+t.radius).sort((e,t)=>Math.hypot(e.x-n.x,e.z-n.z)-Math.hypot(t.x-n.x,t.z-n.z));if(r.length===0)return null;let i=r[(r.findIndex(e=>e.id===this.combatFocus?.id)+1)%r.length];return this.combatFocus=i,this.manualFocusId=i.id,this.manualFocusT=3.2,i}targetScore(e,t,n){let r=t-n*1.4;return e.midboss?r-=.9:e.elite&&(r-=.55),e.kind===`boss`&&t<5.6&&(r-=.35),(e.state===`telegraph`||e.state===`fuse`)&&(r-=.28),r}pickAnyNearest(e=12){let t=this.player,n=null,r=e;for(let e of[...this.enemies,this.boss]){if(!e||e.dead)continue;let i=Math.hypot(e.x-t.x,e.z-t.z);i<r&&(r=i,n=e)}return n}getSnapshot(){let e=this.player,t=this.boss;return{state:this.state,protocol:this.protocol?{id:this.protocol.id,name:this.protocol.name}:null,danger:this.danger?{id:this.danger.id,name:this.danger.name}:null,time:this.gameTime,stageIndex:this.stageIndex,stage:this.stage,stageKills:this.stageKills,stageTarget:this.stageTarget,player:{hp:e.hp,maxHp:e.maxHp,level:e.level,xp:e.xp,xpNeed:nu(e.level),skillCd:e.skillCd,skillMax:Ql.skillCooldown,dashCharges:e.dash.charges,dashMax:e.dash.max,attackIndex:e.attack?.index??-1,attackPhase:e.attack?.phase??null,shield:e.shield,kills:e.kills,combo:e.combo,maxCombo:e.maxCombo,overdrive:e.overdrive,overdriveMax:e.overdriveMax,overdriveReady:e.overdrive>=e.overdriveMax-.01,overdriveUses:e.overdriveUses,damageDone:e.damageDone,perfectDodges:e.perfectDodges,x:e.x,z:e.z,facing:e.facing},enemies:this.enemies.map(e=>({id:e.id,kind:e.kind,name:e.name,x:e.x,z:e.z,hp:e.hp,maxHp:e.maxHp,elite:e.elite,state:e.state})),boss:t?{x:t.x,z:t.z,hp:t.hp,maxHp:t.maxHp,phase:t.phase,state:t.state,attack:t.attack?.type??null}:null,event:this.event,eventTimer:this.eventTimer}}},Iu={audio:`cinder-rift-audio`,protocol:`cinder-rift-protocol`,bestRecord:`cinder-rift-best-record`,settings:`cinder-rift-settings`,victory:`cinder-rift-victory`,history:`cinder-rift-history`,checkpoint:`cinder-rift-checkpoint`,meta:`cinder-rift-meta`,daily:`cinder-rift-daily`,endless:`cinder-rift-endless`,onboarded:`cinder-rift-onboarded`},Lu={"cinder-rift-audio":`rift-audio`,"cinder-rift-protocol":`rift-protocol`,"cinder-rift-best-record":`rift-best-record`,"cinder-rift-settings":`rift-settings`,"cinder-rift-victory":`rift-victory`,"cinder-rift-history":`rift-history`,"cinder-rift-checkpoint":`rift-checkpoint`,"cinder-rift-meta":`rift-meta`,"cinder-rift-daily":`rift-daily`,"cinder-rift-endless":`rift-endless`};function Ru(){try{return globalThis.localStorage||null}catch{return null}}function zu(e){let t=Ru();if(!t)return null;try{let n=t.getItem(e);if(n!==null)return n;let r=Lu[e];if(!r)return null;let i=t.getItem(r);return i===null?null:(t.setItem(e,i),i)}catch{return null}}function Bu(e,t){let n=Ru();if(!n)return!1;try{return n.setItem(e,t),!0}catch{return!1}}var Vu=[{id:`hound`,name:`裂隙猎犬`,role:`突进`,threat:`中`,color:`#ff8b62`,warning:`压低身体后直线扑击`,counter:`在扑击前向侧后方闪避，或三连斩终结打断。`},{id:`sentinel`,name:`虚空哨兵`,role:`远程`,threat:`中`,color:`#9dc0ff`,warning:`蓄力时出现瞄准线`,counter:`贴近可打断蓄力，保持横向移动躲开双发弹。`},{id:`bulwark`,name:`重装守卫`,role:`重装`,threat:`高`,color:`#ffca7b`,warning:`举盾后原地重砸`,counter:`绕到背后攻击；裂界技能可以正面破盾。`},{id:`mite`,name:`爆裂虫`,role:`自爆`,threat:`高`,color:`#ff6a43`,warning:`贴身时闪烁并展开红色爆炸圈`,counter:`在引爆前击杀，或立刻离开红色范围。`},{id:`wraith`,name:`裂隙游魂`,role:`逃逸`,threat:`中`,color:`#79fbe8`,warning:`不会攻击，但会闪现拉开距离并逃逸`,counter:`使用闪避或远程剑气追击，在 18 秒内击破。`},{id:`weaver`,name:`裂隙织法者`,role:`控场`,threat:`高`,color:`#b092ff`,warning:`高举法环后在玩家脚下织出紫色裂隙，靠近时会瞬移拉开距离。`,counter:`看到紫色落点立即离开，或用闪避穿过织法者打断其节奏。`},{id:`boss`,name:`烬隙主君 · 烛渊`,role:`两阶段首领`,threat:`极高`,color:`#ff5a45`,warning:`震波、光束、环状弹幕、陨星与召唤`,counter:`观察地面预警；光束侧闪，弹幕找缺口，召唤后先清理爆裂虫。`},{id:`midboss`,name:`裂潮监军 · 铁颚`,role:`中场首领`,threat:`高`,color:`#ff8a55`,warning:`裂地重砸、横向冲锋与火线落点会随阶段轮换；半血后召来哨兵。`,counter:`重砸时离开红圈，冲锋时横向闪避；半血后先清理哨兵再继续输出。`},...wu.map(e=>({id:`affix-${e.id}`,name:`精英词缀 · ${e.name}`,role:`精英变体`,threat:`高`,color:e.color,warning:e.warning,counter:e.counter}))];Object.fromEntries(Vu.map(e=>[e.id,e]));function Hu(e,t=0){let n=Number(e);return Number.isFinite(n)?n:t}function Uu(e){if(!e)return[];try{let t=JSON.parse(e);return Array.isArray(t)?t.filter(e=>e&&typeof e==`object`).map(e=>({victory:!!e.victory,score:Hu(e.score),grade:typeof e.grade==`string`?e.grade.slice(0,2):`--`,time:Math.max(0,Hu(e.time)),kills:Math.max(0,Math.round(Hu(e.kills))),level:Math.max(1,Math.round(Hu(e.level,1))),maxCombo:Math.max(0,Math.round(Hu(e.maxCombo))),perfectDodges:Math.max(0,Math.round(Hu(e.perfectDodges))),overdriveUses:Math.max(0,Math.round(Hu(e.overdriveUses))),reactions:Math.max(0,Math.round(Hu(e.reactions))),pacts:Math.max(0,Math.round(Hu(e.pacts))),wave:Math.max(0,Math.round(Hu(e.wave))),damage:Math.max(0,Math.round(Hu(e.damage))),protocol:typeof e.protocol==`string`?e.protocol.slice(0,24):`未知协议`,danger:typeof e.danger==`string`?e.danger.slice(0,24):`标准协议`,mode:[`standard`,`daily`,`training`,`endless`].includes(e.mode)?e.mode:`standard`,timestamp:Math.max(0,Hu(e.timestamp))})).sort((e,t)=>t.timestamp-e.timestamp).slice(0,5):[]}catch{return[]}}function Wu(e,t,n=5){let r=Uu(JSON.stringify([t]))[0];return r?[r,...e].slice(0,n):e.slice(0,n)}var Gu=[{id:`vitality`,name:`生命铭刻`,tag:`SURVIVAL`,desc:`每级生命上限 +12，并在开局补满生命。`,max:3,costs:[120,240,420],apply:e=>{e.maxHp+=12,e.hp+=12}},{id:`edge`,name:`锋度铭刻`,tag:`OFFENSE`,desc:`每级所有伤害 +5%。`,max:3,costs:[160,320,520],apply:e=>{e.stats.damageMul+=.05}},{id:`phase`,name:`相位铭刻`,tag:`MOBILITY`,desc:`每级闪避冷却 -7%。`,max:2,costs:[220,460],apply:e=>{e.stats.dashCdMul*=.93}},{id:`fortune`,name:`烬运铭刻`,tag:`UTILITY`,desc:`每级开局额外获得 1 次强化刷新。`,max:2,costs:[180,380],apply:e=>{e.rerolls+=1}},{id:`aegis`,name:`初火护盾`,tag:`SURVIVAL`,desc:`每局开局获得一层可抵挡一次伤害的护盾。`,max:1,costs:[600],apply:e=>{e.shield=Math.max(1,e.shield),e.barrierTimer=0}},{id:`tempo`,name:`疾刃铭刻`,tag:`OFFENSE`,desc:`每级攻击速度 +6%。`,max:2,costs:[300,600],requires:{edge:1},apply:e=>{e.stats.attackSpeed+=.06}},{id:`siphon`,name:`汲烬铭刻`,tag:`SUSTAIN`,desc:`每级击杀回复 1 点生命。`,max:2,costs:[260,520],requires:{vitality:1},apply:e=>{e.stats.lifeOnKill+=1}},{id:`reserve`,name:`余火铭刻`,tag:`UTILITY`,desc:`每局开局获得 30% 超载充能。`,max:1,costs:[450],requires:{fortune:1},apply:e=>{e.overdrive=Math.max(e.overdrive,e.overdriveMax*.3)}}],Ku=Object.fromEntries(Gu.map(e=>[e.id,e]));function qu(){return{version:1,embers:0,nodes:{}}}function Ju(e,t){let n=Math.floor(Number(t)||0);return Math.max(0,Math.min(e.max,n))}function Yu(e){let t=e&&typeof e==`object`?e:{},n={};for(let e of Gu)n[e.id]=Ju(e,t.nodes?.[e.id]);return{version:1,embers:Math.max(0,Math.floor(Number(t.embers)||0)),nodes:n}}function Xu(e){if(!e)return qu();try{let t=JSON.parse(e);return!t||typeof t!=`object`?qu():Yu(t)}catch{return qu()}}function Zu(e,t){let n=Ku[e];return n?n.costs[t]??null:null}function Qu(e,t){let n=Yu(e),r=Ku[t];if(!r)return{ok:!1,reason:`unknown`,meta:n};for(let[e,t]of Object.entries(r.requires||{}))if((n.nodes[e]||0)<t)return{ok:!1,reason:`requires`,meta:n,requiredId:e,requiredRank:t};let i=n.nodes[t]||0;if(i>=r.max)return{ok:!1,reason:`maxed`,meta:n};let a=r.costs[i];return n.embers<a?{ok:!1,reason:`embers`,cost:a,meta:n}:{ok:!0,cost:a,meta:{...n,embers:n.embers-a,nodes:{...n.nodes,[t]:i+1}}}}function $u(e,t){let n=Yu(t);for(let t of Gu){let r=n.nodes[t.id]||0;for(let n=0;n<r;n++)t.apply(e.player)}e.player.hp=Math.min(e.player.maxHp,e.player.hp)}function ed({victory:e=!1,score:t=0,grade:n=`C`}={}){let r={S:60,A:30,B:10,C:0}[n]||0,i=Math.floor(Math.max(0,Number(t)||0)/150);return Math.max(8,i+(e?120:40)+r)}function td(e=new Date){return`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,`0`)}-${String(e.getDate()).padStart(2,`0`)}`}function nd(e){let t=2166136261;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return t>>>0}function rd(e=new Date){return nd(`cinder-rift-daily:${td(e)}`)}var id=[{id:`swift`,name:`疾行日`,desc:`移动速度 +8%。`,apply(e){e.player.stats.moveSpeedMul*=1.08}},{id:`ember`,name:`余烬日`,desc:`超载获取 +20%。`,apply(e){e.player.stats.overdriveGainMul*=1.2}},{id:`steady`,name:`坚壁日`,desc:`生命上限 +15，并立即回复。`,apply(e){e.player.maxHp+=15,e.player.hp=e.player.maxHp}},{id:`edge`,name:`锋刃日`,desc:`所有伤害 +10%。`,apply(e){e.player.stats.damageMul*=1.1}}];function ad(e=new Date){return id[nd(`cinder-rift-modifier:${td(e)}`)%id.length]}function od(e){return typeof btoa==`function`?btoa(unescape(encodeURIComponent(e))).replace(/\+/g,`-`).replace(/\//g,`_`).replace(/=+$/g,``):``}function sd(e){try{let t=e.replace(/-/g,`+`).replace(/_/g,`/`).padEnd(Math.ceil(e.length/4)*4,`=`);if(typeof atob==`function`)return decodeURIComponent(escape(atob(t)))}catch{return``}return``}function cd(e){return od(JSON.stringify({v:1,seed:Number(e.seed)>>>0,protocol:String(e.protocol||`blade`).slice(0,16),danger:String(e.danger||`standard`).slice(0,16)}))}function ld(e){let t=sd(String(e||``).trim());if(!t)return null;try{let e=JSON.parse(t);return!e||e.v!==1||!Number.isFinite(Number(e.seed))?null:{seed:Number(e.seed)>>>0,protocol:[`blade`,`wraith`,`warden`].includes(e.protocol)?e.protocol:`blade`,danger:[`standard`,`rush`,`frenzy`,`void`].includes(e.danger)?e.danger:`standard`}}catch{return null}}var ud=new Set([`playing`,`paused`,`upgrade`,`pact`]),dd=6048e5;function fd(e){return!!e&&typeof e==`object`&&!Array.isArray(e)}function pd(e,t=0){let n=Number(e);return Number.isFinite(n)?n:t}function md(e,t,n=Date.now()){if(!fd(e))return{ok:!1,reason:`empty`};if(e.version!==t)return{ok:!1,reason:`version`};if(!ud.has(e.state))return{ok:!1,reason:`state`};if(!fd(e.player)||!fd(e.stage))return{ok:!1,reason:`payload`};if(!Array.isArray(e.enemies)||!Array.isArray(e.spawnQueue))return{ok:!1,reason:`entities`};let r=pd(e.player.hp,NaN),i=pd(e.player.maxHp,NaN),a=pd(e.stageIndex,NaN);if(!Number.isFinite(r)||!Number.isFinite(i)||r<=0||i<=0)return{ok:!1,reason:`health`};if(!Number.isFinite(a)||a<0||a>8)return{ok:!1,reason:`stage`};if(e.state===`upgrade`&&!Array.isArray(e.upgradeChoices))return{ok:!1,reason:`upgrade`};if(e.state===`pact`&&!Array.isArray(e.pactOffers))return{ok:!1,reason:`pact`};if(e.savedAt!=null){let t=pd(e.savedAt,NaN);if(!Number.isFinite(t)||t<=0)return{ok:!1,reason:`timestamp`};if(n-t>dd)return{ok:!1,reason:`expired`}}return{ok:!0,reason:`ok`}}function hd(e,t=e=>String(e)){if(!fd(e))return`没有可恢复的战斗`;let n=e.stage?.title||`区域 ${pd(e.stageIndex)+1}`,r=e.state===`upgrade`?`强化待选`:e.state===`pact`?`誓约待选`:`战斗中断`,i=Math.max(0,Math.ceil(pd(e.player?.hp))),a=Math.max(1,Math.ceil(pd(e.player?.maxHp,1)));return`${r} · ${e.mode?.endless?`深渊回廊 · 第 ${Math.max(1,Math.round(pd(e.endlessWave,1)))} 波`:e.mode?.daily?`每日裂隙`:`标准战斗`} · ${n} · ${t(pd(e.gameTime))} · HP ${i}/${a}`}function gd(e){return e===`expired`?`中途存档已超过 7 天，已清理`:e===`version`?`旧版中途存档格式不兼容，已清理`:`中途存档已损坏，已安全清理`}function _d(e,{sticky:t=!1,updateWorker:n=null}={}){let r=document.getElementById(`pwa-toast`),i=document.getElementById(`pwa-toast-text`),a=document.getElementById(`pwa-update-btn`);r&&i&&a&&(i.textContent=e,a.classList.toggle(`hidden`,!n),r.classList.remove(`hidden`),clearTimeout(_d.timer),t||(_d.timer=setTimeout(()=>r.classList.add(`hidden`),3200)),a.onclick=n?()=>{n.postMessage({type:`SKIP_WAITING`}),a.disabled=!0}:null)}function vd(){if(!(`serviceWorker`in navigator))return;let e=!1;navigator.serviceWorker.addEventListener(`controllerchange`,()=>{e||(e=!0,window.location.reload())});let t=navigator.serviceWorker.register(`/cinder-rift/sw.js`,{scope:`/cinder-rift/`}).catch(()=>null),n=async()=>{let e=await t;if(!e)return;let n=e.active||(await navigator.serviceWorker.ready).active;if(!n)return;let r=performance.getEntriesByType(`resource`).map(e=>e.name).filter(e=>e.startsWith(window.location.origin));r.push(window.location.href),n.postMessage({type:`CACHE_RESOURCES`,urls:[...new Set(r)]})};t.then(e=>{e&&(e.addEventListener(`updatefound`,()=>{let t=e.installing;t&&t.addEventListener(`statechange`,()=>{t.state===`installed`&&navigator.serviceWorker.controller&&_d(`新版本已就绪`,{sticky:!0,updateWorker:t})})}),e.update().catch(()=>{}))}),window.addEventListener(`offline`,()=>_d(`已进入离线模式 · 继续使用本地缓存`)),window.addEventListener(`online`,()=>_d(`网络已恢复`)),window.addEventListener(`load`,()=>{n(),setTimeout(n,2500)})}var yd={low:{label:`低`,rendererDpr:1.35,composerDpr:1.35,bloom:.26,shadows:!1,particleScale:.55,maxPixels:19e5,sharpness:.06},balanced:{label:`均衡`,rendererDpr:1.75,composerDpr:1.75,bloom:.46,shadows:!0,particleScale:.82,maxPixels:36e5,sharpness:.09},high:{label:`高`,rendererDpr:2.2,composerDpr:2.2,bloom:.62,shadows:!0,particleScale:1,maxPixels:58e5,sharpness:.12}},bd=[`low`,`balanced`,`high`],xd={performance:.85,standard:1,sharp:1.18};function Sd(e){return yd[bd[Math.max(0,Math.min(2,Math.round(e)))]]}function Cd({coarse:e=!1,dpr:t=1,memory:n=4,cores:r=4,minSide:i=800}={}){return e?n<=2||r<=2||i<340?0:1:n>=8&&r>=8&&t<=2.1?2:+(n>=4&&r>=4&&i>=700)}function wd(e){let t=Number(e);return Number.isFinite(t)?Math.max(xd.performance,Math.min(xd.sharp,t)):xd.standard}function Td({deviceDpr:e=1,preset:t=yd.balanced,resolutionScale:n=1,adaptiveScale:r=1,width:i=390,height:a=844}={}){let o=Math.max(.75,Number(e)||1),s=Math.max(.75,Math.min(1,Number(r)||1)),c=Math.max(1,Number(t?.rendererDpr)||1)*wd(n)*s,l=Math.max(1,Number(i)||1)*Math.max(1,Number(a)||1),u=Math.sqrt(Math.max(1,Number(t?.maxPixels)||3e6)/l);return Math.round(Math.max(.75,Math.min(o,c,u))*100)/100}function Ed(e,t,n,r){return t<45&&n>=2&&e>0?e-1:t>58&&r>=3&&e<2?e+1:e}function Dd(e,t,n,r){let i=Math.max(.75,Math.min(1,Number(e)||1));return t<45&&n>=1&&i>.75?Math.round(Math.max(.75,i-.1)*100)/100:t>58&&r>=2&&i<1?Math.round(Math.min(1,i+.05)*100)/100:i}var Od=class{constructor(){this.ctx=null,this.master=null,this.musicBus=null,this.sfxBus=null,this.enabled=zu(Iu.audio)!==`off`,this.musicMode=`menu`,this.step=0,this.timer=0,this.intensity=0,this.noiseBuffer=null,this.musicGain=.7,this.sfxGain=.78}init(){if(this.ctx){this.ctx.state===`suspended`&&this.ctx.resume();return}let e=window.AudioContext||window.webkitAudioContext;if(!e){this.enabled=!1;return}this.ctx=new e,this.master=this.ctx.createGain(),this.master.gain.value=this.enabled?.72:0;let t=this.ctx.createDynamicsCompressor();t.threshold.value=-12,t.knee.value=12,t.ratio.value=8,t.attack.value=.003,t.release.value=.22,this.master.connect(t).connect(this.ctx.destination),this.musicBus=this.ctx.createGain(),this.musicBus.gain.value=.22*this.musicGain,this.musicBus.connect(this.master),this.sfxBus=this.ctx.createGain(),this.sfxBus.gain.value=.72*this.sfxGain,this.sfxBus.connect(this.master),this.noiseBuffer=this.makeNoise(),this.startDrone()}setEnabled(e){this.enabled=e,Bu(Iu.audio,e?`on`:`off`),this.master&&this.ctx&&(this.master.gain.cancelScheduledValues(this.ctx.currentTime),this.master.gain.setTargetAtTime(e?.72:0,this.ctx.currentTime,.04))}setGains(e,t){if(this.musicGain=Math.max(0,Math.min(1,e)),this.sfxGain=Math.max(0,Math.min(1,t)),!this.ctx)return;let n=this.ctx.currentTime;this.musicBus.gain.setTargetAtTime(.22*this.musicGain,n,.03),this.sfxBus.gain.setTargetAtTime(.72*this.sfxGain,n,.03)}setMode(e){this.musicMode=e,e===`combat`&&(this.intensity=Math.max(this.intensity,.25))}resume(){this.ctx?.state===`suspended`&&this.ctx.resume().catch(()=>{})}suspend(){this.ctx?.state===`running`&&this.ctx.suspend().catch(()=>{})}makeNoise(){let e=this.ctx.sampleRate*1.5,t=this.ctx.createBuffer(1,e,this.ctx.sampleRate),n=t.getChannelData(0);for(let t=0;t<e;t++)n[t]=Math.random()*2-1;return t}startDrone(){let e=[55,82.41,110];for(let t=0;t<e.length;t++){let n=this.ctx.createOscillator(),r=this.ctx.createGain(),i=this.ctx.createBiquadFilter();n.type=t===0?`sawtooth`:`sine`,n.frequency.value=e[t],n.detune.value=t===1?-7:5,i.type=`lowpass`,i.frequency.value=320,i.Q.value=1.2,r.gain.value=t===0?.026:.016,n.connect(i).connect(r).connect(this.musicBus),n.start(),t===0&&(this.drone={osc:n,filter:i,gain:r})}}update(e){if(!this.ctx||!this.enabled)return;this.timer-=e;let t=60/(this.musicMode===`boss`?132:this.musicMode===`combat`?104:72)/2;if(this.timer<=0&&(this.timer+=t,this.playStep(this.step++)),this.drone){let e=this.musicMode===`menu`?270:this.musicMode===`boss`?600:430;this.drone.filter.frequency.setTargetAtTime(e,this.ctx.currentTime,.35)}}playStep(e){let t=e%16,n=this.musicMode===`boss`,r=this.musicMode===`combat`||n,i=n?[82.41,98,110,123.47,138.59,164.81,185]:[73.42,87.31,98,116.54,130.81,146.83,174.61];r&&t%2==0&&t%4!=0&&this.pluck(i[(t/2+e)%i.length]*2,.034,.34),r&&(t===0||t===3||t===6||t===10||t===14)&&this.kick(.16+(n?.1:0)),r&&t%2==0&&this.hat(t===12?.05:.025,.025),n&&t%4==2&&this.pluck(i[(t+2)%i.length]*4,.024,.22),!r&&t===0&&this.pluck(i[e%4]*2,.026,1.2),this.musicMode===`menu`&&t===8&&this.noiseSweep(.045,.9,400)}pluck(e,t,n=.3){let r=this.ctx.currentTime,i=this.ctx.createOscillator(),a=this.ctx.createGain(),o=this.ctx.createBiquadFilter();i.type=`triangle`,i.frequency.value=e,o.type=`bandpass`,o.frequency.value=e*2,o.Q.value=3,a.gain.setValueAtTime(1e-4,r),a.gain.exponentialRampToValueAtTime(t,r+.012),a.gain.exponentialRampToValueAtTime(1e-4,r+n),i.connect(o).connect(a).connect(this.musicBus),i.start(r),i.stop(r+n+.03)}kick(e){let t=this.ctx.currentTime,n=this.ctx.createOscillator(),r=this.ctx.createGain();n.type=`sine`,n.frequency.setValueAtTime(115,t),n.frequency.exponentialRampToValueAtTime(42,t+.14),r.gain.setValueAtTime(e,t),r.gain.exponentialRampToValueAtTime(1e-4,t+.25),n.connect(r).connect(this.musicBus),n.start(t),n.stop(t+.27)}hat(e,t){let n=this.ctx.currentTime,r=this.ctx.createBufferSource(),i=this.ctx.createBiquadFilter(),a=this.ctx.createGain();r.buffer=this.noiseBuffer,i.type=`highpass`,i.frequency.value=6500,a.gain.setValueAtTime(e,n),a.gain.exponentialRampToValueAtTime(1e-4,n+t),r.connect(i).connect(a).connect(this.musicBus),r.start(n),r.stop(n+t+.01)}tone(e,t,n=.08,r=`sine`,i=null,a=0){if(!this.ctx||!this.enabled)return;let o=this.ctx.currentTime+a,s=this.ctx.createOscillator(),c=this.ctx.createGain();s.type=r,s.frequency.setValueAtTime(e,o),i&&s.frequency.exponentialRampToValueAtTime(Math.max(20,i),o+t),c.gain.setValueAtTime(1e-4,o),c.gain.exponentialRampToValueAtTime(n,o+.008),c.gain.exponentialRampToValueAtTime(1e-4,o+t),s.connect(c).connect(this.sfxBus),s.start(o),s.stop(o+t+.02)}noise(e,t,n,r=null,i=0){if(!this.ctx||!this.enabled)return;let a=this.ctx.currentTime+i,o=this.ctx.createBufferSource(),s=this.ctx.createGain(),c=this.ctx.createBiquadFilter();if(o.buffer=this.noiseBuffer,c.type=`lowpass`,c.frequency.setValueAtTime(n,a),c.frequency.exponentialRampToValueAtTime(Math.max(120,n*.14),a+e),c.Q.value=.7,s.gain.setValueAtTime(1e-4,a),s.gain.exponentialRampToValueAtTime(t,a+.008),s.gain.exponentialRampToValueAtTime(1e-4,a+e),o.connect(c),r){let e=this.ctx.createBiquadFilter();e.type=`highpass`,e.frequency.value=r,c.connect(e),e.connect(s)}else c.connect(s);s.connect(this.sfxBus),o.start(a),o.stop(a+e+.02)}noiseSweep(e,t,n){if(!this.ctx||!this.enabled)return;let r=this.ctx.currentTime,i=this.ctx.createBufferSource(),a=this.ctx.createBiquadFilter(),o=this.ctx.createGain();i.buffer=this.noiseBuffer,a.type=`bandpass`,a.frequency.setValueAtTime(n,r),a.frequency.exponentialRampToValueAtTime(n*5,r+t),a.Q.value=4,o.gain.setValueAtTime(1e-4,r),o.gain.exponentialRampToValueAtTime(e,r+t*.3),o.gain.exponentialRampToValueAtTime(1e-4,r+t),i.connect(a).connect(o).connect(this.sfxBus),i.start(r),i.stop(r+t+.02)}play(e,t={}){if(this.ctx&&this.enabled)switch(e){case`swing`:this.noise(.16,.14,t.combo===2?4200:2600,450),this.tone(t.combo===2?220:310,.13,.04,`sawtooth`,90);break;case`hit`:this.noise(t.impact===`heavy`?.16:t.impact===`light`?.065:.11,t.impact===`heavy`?.24:t.impact===`light`?.12:.2,t.isBoss?2600:4800,300),this.tone(t.isBoss?82:t.impact===`heavy`?76:t.impact===`light`?146:118,t.impact===`heavy`?.22:t.impact===`light`?.09:.16,t.impact===`heavy`?.18:t.impact===`light`?.07:.12,`square`,t.impact===`heavy`?38:t.impact===`light`?80:48),t.crit&&this.tone(860,.2,.08,`triangle`,240);break;case`bossWarning`:this.tone(74,.7,.14,`sawtooth`,118),this.tone(196,.32,.07,`square`,146,.08),this.noiseSweep(.1,.55,230);break;case`shield`:this.tone(210,.18,.13,`square`,96),this.tone(730,.13,.04,`triangle`,440);break;case`dash`:this.noiseSweep(.12,.23,720),this.tone(150,.24,.045,`sine`,50);break;case`perfect`:this.tone(660,.28,.1,`sine`,990),this.tone(990,.35,.055,`sine`,1320,.04);break;case`skillCast`:this.tone(92,.5,.12,`sawtooth`,230),this.noiseSweep(.08,.4,300);break;case`skillImpact`:this.tone(48,1.1,.34,`sine`,24),this.noise(.7,.28,2300,80),this.tone(196,.8,.1,`triangle`,49);break;case`overdriveReady`:[330,494,659,988].forEach((e,t)=>this.tone(e,.55,.055,`triangle`,null,t*.045)),this.noiseSweep(.08,.45,500);break;case`overdrive`:this.tone(72,.72,.18,`sawtooth`,290),this.tone(146,.8,.08,`triangle`,392,.04),this.noiseSweep(.17,.58,280);break;case`overdriveImpact`:this.tone(42,1.3,.36,`sine`,22),this.tone(82,1.05,.22,`sawtooth`,31),this.noise(.85,.3,3200,70),[330,440,660,880].forEach((e,t)=>this.tone(e,.7,.045,`triangle`,e*1.5,.04+t*.045));break;case`beam`:this.tone(52,.9,.24,`sawtooth`,46),this.noiseSweep(.22,.7,520),this.tone(310,.55,.07,`square`,120,.03);break;case`barrage`:this.tone(96,.34,.16,`sawtooth`,54),this.noise(.3,.15,1800,180);break;case`summon`:[147,220,330,440].forEach((e,t)=>this.tone(e,.6,.06,`triangle`,e*.75,t*.055)),this.noiseSweep(.12,.5,260);break;case`hurt`:this.tone(110,.22,.14,`sawtooth`,55),this.noise(.16,.12,1400,100);break;case`levelUp`:[440,554,659,880].forEach((e,t)=>this.tone(e,.55,.07,`triangle`,null,t*.065));break;case`pickup`:[523,659,784].forEach((e,t)=>this.tone(e,.34,.07,`sine`,null,t*.055));break;case`boss`:this.tone(46,1.8,.28,`sawtooth`,34),this.noise(1.1,.15,520,45);break;case`alarm`:this.tone(460,.15,.07,`square`,320);break;case`charge`:this.noiseSweep(.2,.48,170),this.tone(70,.48,.16,`sawtooth`,140);break;case`explosion`:this.tone(58,.65,.2,`sine`,26),this.noise(.55,.18,1800,70);break;case`cache`:[392,523,659,784,1047].forEach((e,t)=>this.tone(e,.6,.06,`sine`,null,t*.07));break;case`stage`:this.tone(110,1.2,.08,`sine`,220),this.tone(330,1,.05,`triangle`,null,.12);break;case`ui`:this.tone(420,.08,.035,`triangle`,560);break;case`victory`:[220,277,330,440,554,660].forEach((e,t)=>this.tone(e,1.4,.06,`triangle`,null,t*.11));break;case`defeat`:[220,185,147,110].forEach((e,t)=>this.tone(e,1.2,.07,`sawtooth`,e*.75,t*.2))}}},kd=Math.PI*2;function Ad(e,t){let n=document.createElement(`canvas`);n.width=n.height=e,t(n.getContext(`2d`),e);let r=new Bi(n);return r.colorSpace=Ke,r.anisotropy=4,r}function jd(e=`rgba(255,255,255,1)`,t=`rgba(255,255,255,0)`){return Ad(128,(n,r)=>{let i=n.createRadialGradient(r/2,r/2,0,r/2,r/2,r/2);i.addColorStop(0,e),i.addColorStop(.12,e),i.addColorStop(.42,t.replace(/[\d.]+\)$/,`0.28)`)),i.addColorStop(1,t),n.fillStyle=i,n.fillRect(0,0,r,r)})}function Md(){return Ad(1024,(e,t)=>{let n=t/2;e.fillStyle=`#0a1014`,e.fillRect(0,0,t,t);let r=e.createRadialGradient(n,n,10,n,n,n);r.addColorStop(0,`#182125`),r.addColorStop(.56,`#11191c`),r.addColorStop(.82,`#0b1215`),r.addColorStop(1,`#05090b`),e.fillStyle=r,e.fillRect(0,0,t,t),e.translate(n,n);for(let t=0;t<7;t++){let r=n*(.135+t*.112);e.beginPath(),e.arc(0,0,r,0,kd),e.strokeStyle=t===2?`rgba(89,240,219,.32)`:`rgba(127,164,162,.11)`,e.lineWidth=t===2?5:2,e.stroke()}for(let t=0;t<32;t++){let r=t/32*kd;e.beginPath(),e.moveTo(Math.sin(r)*n*.46,Math.cos(r)*n*.46),e.lineTo(Math.sin(r)*n*.88,Math.cos(r)*n*.88),e.strokeStyle=t%4==0?`rgba(88,236,217,.17)`:`rgba(142,166,161,.055)`,e.lineWidth=t%4==0?2:1,e.stroke()}for(let t=0;t<16;t++){let r=t/16*kd+.1,i=n*.63;e.save(),e.rotate(-r),e.fillStyle=t%3==0?`rgba(255,122,78,.32)`:`rgba(89,237,215,.21)`,e.fillRect(i-17,-3,34,6),e.restore()}for(let t=0;t<90;t++){let t=Math.random()*kd,r=Math.sqrt(Math.random())*n*.94,i=10+Math.random()*70;e.beginPath(),e.moveTo(Math.sin(t)*r,Math.cos(t)*r),e.lineTo(Math.sin(t+.05)*(r+i),Math.cos(t+.05)*(r+i)),e.strokeStyle=`rgba(${Math.random()>.65?`255,111,74`:`126,186,179`},${.06+Math.random()*.11})`,e.lineWidth=Math.random()<.15?2:1,e.stroke()}e.beginPath(),e.arc(0,0,n*.145,0,kd),e.strokeStyle=`rgba(255,105,65,.44)`,e.lineWidth=4,e.stroke(),e.beginPath();for(let t=0;t<6;t++){let r=t/6*kd,i=n*.1;t===0?e.moveTo(Math.sin(r)*i,Math.cos(r)*i):e.lineTo(Math.sin(r)*i,Math.cos(r)*i)}e.closePath(),e.strokeStyle=`rgba(86,245,220,.42)`,e.lineWidth=3,e.stroke()})}function Nd(){return Ad(512,(e,t)=>{let n=t/2,r=e.createRadialGradient(n,n,5,n,n,n);r.addColorStop(0,`rgba(255,245,220,1)`),r.addColorStop(.08,`rgba(255,152,92,.95)`),r.addColorStop(.26,`rgba(224,73,88,.44)`),r.addColorStop(.55,`rgba(57,231,211,.14)`),r.addColorStop(1,`rgba(5,10,14,0)`),e.fillStyle=r,e.fillRect(0,0,t,t),e.translate(n,n);for(let t=0;t<84;t++){let n=Math.random()*kd,r=Math.random()*40,i=r+35+Math.random()*180;e.beginPath(),e.moveTo(Math.cos(n)*r,Math.sin(n)*r),e.quadraticCurveTo(Math.cos(n+.24)*(r+i)*.5,Math.sin(n+.24)*(r+i)*.5,Math.cos(n+.08)*i,Math.sin(n+.08)*i),e.strokeStyle=`rgba(${t%3?`255,125,82`:`94,255,227`},${.06+Math.random()*.17})`,e.lineWidth=Math.random()*2.2,e.stroke()}})}var Pd=class{constructor(e,t,n){this.scene=e,this.renderer=t,this.arena=n,this.time=0,this.obstacleRigs=[],this.root=new G,this.scene.add(this.root),this.mats=this.createMaterials(),this.buildSky(),this.buildArena(),this.buildRuins(),this.buildBackdrop(),this.buildParticles(),this.buildLights(),this.setStage(0)}createMaterials(){return{black:new ua({color:1120283,roughness:.78,metalness:.48}),stone:new ua({color:2503478,roughness:.9,metalness:.15}),stoneEdge:new ua({color:5268575,emissive:1322026,emissiveIntensity:.35,roughness:.58,metalness:.4}),teal:new Qr({color:5961181}),tealDim:new Qr({color:1798505}),ember:new Qr({color:16741448}),emberDim:new ua({color:7217947,emissive:14170913,emissiveIntensity:.55,roughness:.52})}}buildSky(){let e=new q(new Qi(130,32,20),new ca({side:1,depthWrite:!1,uniforms:{topColor:{value:new K(132361)},horizonColor:{value:new K(1583662)},emberColor:{value:new K(6367264)}},vertexShader:`
          varying vec3 vWorld;
          void main() {
            vec4 world = modelMatrix * vec4(position, 1.0);
            vWorld = normalize(world.xyz);
            gl_Position = projectionMatrix * viewMatrix * world;
          }
        `,fragmentShader:`
          uniform vec3 topColor;
          uniform vec3 horizonColor;
          uniform vec3 emberColor;
          varying vec3 vWorld;
          void main() {
            float h = clamp(vWorld.y * 0.5 + 0.5, 0.0, 1.0);
            vec3 col = mix(horizonColor, topColor, smoothstep(0.36, 0.92, h));
            float glow = pow(max(0.0, dot(normalize(vWorld), normalize(vec3(-0.4, 0.08, -1.0)))), 8.0);
            col += emberColor * glow * 0.5;
            gl_FragColor = vec4(col, 1.0);
          }
        `}));this.root.add(e),this.sky=e;let t=new br,n=new Float32Array(2550),r=new Float32Array(850);for(let e=0;e<850;e++){let t=Math.random()*kd,i=Math.random()*.9-.1,a=90+Math.random()*25;n[e*3]=Math.sin(t)*a,n[e*3+1]=i*a,n[e*3+2]=Math.cos(t)*a,r[e]=Math.random()}t.setAttribute(`position`,new ar(n,3)),t.setAttribute(`aSize`,new ar(r,1));let i=new Li(t,new ca({transparent:!0,depthWrite:!1,blending:2,uniforms:{time:{value:0}},vertexShader:`
          attribute float aSize;
          uniform float time;
          varying float vAlpha;
          void main(){
            vec3 p = position;
            p.y += sin(time * 0.12 + p.x) * 0.4;
            vec4 mv = modelViewMatrix * vec4(p, 1.0);
            gl_PointSize = (1.0 + aSize * 2.3) * (280.0 / -mv.z);
            gl_Position = projectionMatrix * mv;
            vAlpha = 0.24 + aSize * 0.6;
          }
        `,fragmentShader:`
          varying float vAlpha;
          void main(){
            vec2 p = gl_PointCoord - 0.5;
            float d = length(p);
            if (d > 0.5) discard;
            gl_FragColor = vec4(vec3(0.68,0.9,0.88), vAlpha * smoothstep(0.5,0.0,d));
          }
        `}));this.stars=i,this.root.add(i)}buildArena(){let e=Md(),t=new q(new Gi(22.2,96),new ua({map:e,color:10135971,roughness:.64,metalness:.28,polygonOffset:!0,polygonOffsetFactor:-1}));t.rotation.x=-Math.PI/2,t.position.y=.02,t.receiveShadow=!0,this.root.add(t),this.groundMat=t.material;let n=new q(new Ki(22.3,20.2,3.6,96,5),new ua({color:923417,roughness:.7,metalness:.52}));n.position.y=-1.82,n.castShadow=!0,n.receiveShadow=!0,this.root.add(n);let r=new q(new qi(20.5,14,10,1,!0),new ua({color:659731,roughness:.85,metalness:.35,side:2}));r.position.y=-10.8,r.rotation.y=.2,this.root.add(r);for(let e=0;e<3;e++){let t=new q(new $i(21.8+e*.34,.045+e*.025,6,120),e===1?this.mats.tealDim:this.mats.stoneEdge);t.rotation.x=Math.PI/2,t.position.y=-.15-e*.34,this.root.add(t)}let i=new q(new Zi(4.4,4.58,96),new Qr({color:16738882,transparent:!0,opacity:.25,blending:2,depthWrite:!1}));i.rotation.x=-Math.PI/2,i.position.y=.025,this.innerGlow=i,this.root.add(i);let a=new Qr({color:16734774,transparent:!0,opacity:.5,blending:2,depthWrite:!1});for(let e=0;e<6;e++){let t=e/6*kd+.16,n=4+e%3*2.4,r=new q(new Xi(.035+e%2*.03,n),a);r.rotation.x=-Math.PI/2,r.rotation.z=-t,r.position.set(Math.sin(t)*(6.2+n*.4),.035,Math.cos(t)*(6.2+n*.4)),this.root.add(r)}this.crackMat=a}buildRuins(){this.buildObstacles();let e=new ua({color:1055004,roughness:.72,metalness:.56,emissive:861991,emissiveIntensity:.2});for(let t=0;t<22;t++){let n=t/22*kd+Math.random()*.08,r=22.2+Math.random()*4.6,i=3+Math.random()*9,a=new q(new qi(.7+Math.random()*1.7,i,5,1),e);a.position.set(Math.sin(n)*r,-i*.48+Math.random()*2,Math.cos(n)*r),a.rotation.set((Math.random()-.5)*.7,Math.random()*kd,(Math.random()-.5)*.6),a.castShadow=!0,this.root.add(a)}}buildObstacles(){for(let e of this.arena.obstacles){let t=this.makePillar(e);this.root.add(t.group),this.obstacleRigs.push({o:e,...t})}}rebuildObstacles(){for(let e of this.obstacleRigs)this.root.remove(e.group),e.group.traverse(e=>{e.geometry&&!e.geometry.userData.shared&&e.geometry.dispose()});this.obstacleRigs.length=0,this.buildObstacles()}makePillar(e){let t=new G;t.position.set(e.x,0,e.z);let n=e.height;if(e.kind===`obelisk`){let r=new q(new Ki(e.r*.46,e.r,n,4),this.mats.stone);r.position.y=n/2,r.rotation.y=Math.PI/4,r.castShadow=r.receiveShadow=!0,t.add(r);for(let n=0;n<3;n++){let r=new q(new $i(e.r*.62-n*.1,.035,4,4),n===1?this.mats.ember:this.mats.tealDim);r.rotation.x=Math.PI/2,r.rotation.z=Math.PI/4,r.position.y=.55+n*1.1,t.add(r)}let i=new q(new Yi(e.r*.62,0),this.mats.ember);i.position.y=n+e.r*.4,i.scale.y=1.8,t.add(i)}else if(e.kind===`broken`){let r=new q(new Ki(e.r*.8,e.r,n*.62,7),this.mats.stone);r.position.y=n*.31,r.castShadow=!0,r.receiveShadow=!0,t.add(r);let i=new q(new Ki(e.r*.56,e.r*.8,n*.34,7),this.mats.stone);i.position.set(e.r*.3,n*.76,-e.r*.18),i.rotation.z=.34,i.castShadow=!0,t.add(i);let a=new q(new Yi(e.r*.28,0),this.mats.teal);a.position.set(0,n*.64,0),t.add(a)}else{let r=new q(new Ki(e.r*.7,e.r*.94,n,7),this.mats.stone);r.position.y=n/2,r.castShadow=r.receiveShadow=!0,t.add(r);let i=new q(new Ki(e.r*.95,e.r*.64,.32,7),this.mats.stoneEdge);i.position.y=n-.1,t.add(i);let a=new q(new J(.06,n*.45,e.r*.2),this.mats.tealDim);a.position.set(0,n*.62,e.r*.82),t.add(a)}return t.rotation.y=e.rot,t.scale.y=Math.max(.02,e.h),{group:t,o:e}}buildBackdrop(){let e=new Gr(new jr({map:Nd(),color:16756873,transparent:!0,depthWrite:!1,blending:2,opacity:.82}));e.position.set(-1,13.5,-36),e.scale.set(31,31,1),this.portal=e,this.root.add(e);let t=new ua({color:1384483,roughness:.36,metalness:.74,emissive:7417886,emissiveIntensity:.34});for(let e=0;e<3;e++){let n=new q(new $i(8.4+e*1.15,.34-e*.06,8,64),t);n.position.set(-1,13.2,-37),n.rotation.set(e*.12,(e-1)*.15,.26+e*.2),this.root.add(n)}let n=new q(new Qi(12,32,20),new ua({color:1252128,roughness:1,metalness:0,emissive:725270,emissiveIntensity:.6}));n.position.set(38,39,-72),this.root.add(n);let r=new Gr(new jr({map:jd(`rgba(100,201,200,1)`,`rgba(19,73,86,0)`),color:6014658,transparent:!0,opacity:.18,depthWrite:!1,blending:2}));r.scale.set(40,40,1),r.position.copy(n.position),this.root.add(r),this.floatingIslands=[];for(let e=0;e<13;e++){let t=e/13*kd+Math.random()*.3,n=31+Math.random()*25,r=new G,i=new q(new qi(2.5+Math.random()*4,8+Math.random()*16,6,1),new ua({color:791575,roughness:.9,metalness:.2}));i.rotation.z=Math.PI,r.add(i);let a=new q(new Ki(2.8+Math.random()*3.6,2.5,.7,7),this.mats.stone);a.position.y=4.2,r.add(a),r.position.set(Math.sin(t)*n,-8+Math.random()*13,Math.cos(t)*n),r.userData.baseY=r.position.y,r.userData.speed=.2+Math.random()*.35,r.userData.phase=Math.random()*kd,this.root.add(r),this.floatingIslands.push(r)}let i=new Qr({color:16739131,transparent:!0,opacity:.055,depthWrite:!1,blending:2,side:2});for(let e=0;e<5;e++){let t=new q(new qi(1.5+e*.7,30,5,1,!0),i);t.position.set(-9+e*5.2,15,-25-e%2*4),t.rotation.z=.08*(e-2),this.root.add(t)}}buildParticles(){let e=new br,t=new Float32Array(750),n=new Float32Array(250),r=new Float32Array(250);for(let e=0;e<250;e++){let i=Math.random()*kd,a=Math.sqrt(Math.random())*29;t[e*3]=Math.sin(i)*a,t[e*3+1]=Math.random()*15-1,t[e*3+2]=Math.cos(i)*a,n[e]=.15+Math.random()*.65,r[e]=Math.random()}e.setAttribute(`position`,new ar(t,3)),e.setAttribute(`aSpeed`,new ar(n,1)),e.setAttribute(`aSize`,new ar(r,1)),this.ash=new Li(e,new ca({transparent:!0,depthWrite:!1,blending:2,uniforms:{time:{value:0},pixelRatio:{value:Math.min(devicePixelRatio,2)}},vertexShader:`
          attribute float aSpeed;
          attribute float aSize;
          uniform float time;
          uniform float pixelRatio;
          varying float vAlpha;
          void main(){
            vec3 p = position;
            p.y = mod(p.y + time * aSpeed, 16.0) - 1.0;
            p.x += sin(time * 0.2 + p.z * 0.12) * 0.8;
            vec4 mv = modelViewMatrix * vec4(p, 1.0);
            gl_PointSize = (0.55 + aSize * 1.55) * pixelRatio * (190.0 / -mv.z);
            gl_Position = projectionMatrix * mv;
            vAlpha = 0.09 + aSize * 0.24;
          }
        `,fragmentShader:`
          varying float vAlpha;
          void main(){
            vec2 p = gl_PointCoord - 0.5;
            float d = length(p);
            if(d > .5) discard;
            gl_FragColor = vec4(1.0, .57, .3, vAlpha * smoothstep(.5, .0, d));
          }
        `})),this.root.add(this.ash);let i=jd(`rgba(110,190,185,.42)`,`rgba(0,12,18,0)`);this.mist=[];for(let e=0;e<10;e++){let t=new Gr(new jr({map:i,transparent:!0,opacity:.11+Math.random()*.09,depthWrite:!1,color:e%3==0?16743509:6732725})),n=e/10*kd,r=13+Math.random()*15;t.position.set(Math.sin(n)*r,.8+Math.random()*2.4,Math.cos(n)*r),t.scale.set(11+Math.random()*10,5+Math.random()*4,1),t.userData.base=t.position.clone(),t.userData.phase=Math.random()*kd,this.mist.push(t),this.root.add(t)}}buildLights(){let e=new Pa(8632497,1839376,1.7);this.scene.add(e);let t=new Za(12708063,2.8);t.position.set(-8,17,8),t.castShadow=!0,t.shadow.mapSize.set(1024,1024),t.shadow.camera.left=-25,t.shadow.camera.right=25,t.shadow.camera.top=25,t.shadow.camera.bottom=-25,t.shadow.camera.near=1,t.shadow.camera.far=55,t.shadow.bias=-4e-4,this.scene.add(t);let n=new Za(16747366,1.45);n.position.set(10,8,-14),this.scene.add(n);let r=new Ja(5564114,23,22,2);r.position.set(-7,2.6,2),this.scene.add(r);let i=new Ja(16741200,15,20,2);i.position.set(7,3.4,-8),this.scene.add(i),this.arenaLight=new Ja(16742994,13,17,2),this.arenaLight.position.set(0,2.2,0),this.scene.add(this.arenaLight),this.lights={hemi:e,key:t,rim:n,cool:r,warm:i}}setStage(e=0,t=null){let n=[{fog:`#071014`,skyTop:`#020509`,skyHorizon:`#182a2e`,skyEmber:`#612820`,ground:`#9aa9a3`,accent:`#ff6a42`},{fog:`#07131b`,skyTop:`#020812`,skyHorizon:`#16334b`,skyEmber:`#3d356c`,ground:`#91a9b1`,accent:`#65d7ff`},{fog:`#160d09`,skyTop:`#0a0503`,skyHorizon:`#402116`,skyEmber:`#8b3c1d`,ground:`#b19a86`,accent:`#ffb05a`},{fog:`#16060b`,skyTop:`#080107`,skyHorizon:`#3a1420`,skyEmber:`#a12639`,ground:`#b38e94`,accent:`#ff526e`},{fog:`#11040a`,skyTop:`#060106`,skyHorizon:`#2d0b18`,skyEmber:`#a51d2f`,ground:`#9a7b85`,accent:`#ff3f5f`}],r=t||n[Math.min(n.length-1,Math.max(0,e))];this.stageIndex=e,this.scene.fog&&(this.scene.fog.color.set(r.fog),this.scene.fog.density=.0135+e*8e-4),this.sky.material.uniforms.topColor.value.set(r.skyTop),this.sky.material.uniforms.horizonColor.value.set(r.skyHorizon),this.sky.material.uniforms.emberColor.value.set(r.skyEmber),this.groundMat.color.set(r.ground),this.crackMat.color.set(r.accent),this.innerGlow.material.color.set(r.accent),this.arenaLight.color.set(r.accent),this.lights.rim.color.set(r.accent),this.lights.cool&&this.lights.cool.color.set(r.accent)}update(e,t,n,r){this.time+=e,this.stars.material.uniforms.time.value=this.time,this.ash.material.uniforms.time.value=this.time,this.portal.material.rotation=Math.sin(this.time*.08)*.08,this.portal.material.opacity=.76+Math.sin(this.time*1.1)*.04,this.innerGlow.material.opacity=.18+Math.sin(this.time*1.7)*.07,this.arenaLight.intensity=10+Math.sin(this.time*2.2)*2;for(let t of this.floatingIslands)t.position.y=t.userData.baseY+Math.sin(this.time*t.userData.speed+t.userData.phase)*.8,t.rotation.y+=e*.008;for(let e of this.mist)e.position.x=e.userData.base.x+Math.sin(this.time*.16+e.userData.phase)*1.2,e.position.y=e.userData.base.y+Math.cos(this.time*.2+e.userData.phase)*.25;for(let e of this.obstacleRigs)!e.o||e.o.h<=.01?e.group.visible=!1:(e.group.visible=!0,e.group.scale.y=e.o.h)}dispose(){this.scene.remove(this.root),this.root.traverse(e=>{if(e.geometry&&e.geometry.dispose(),e.material){let t=Array.isArray(e.material)?e.material:[e.material];for(let e of t)e.map&&e.map.dispose(),e.dispose()}})}},Fd=Math.PI*2;function Id(e,t,n,r=1){return new q(new Zi(t,n,48),new Qr({color:e,transparent:!0,opacity:r,side:2,depthWrite:!1,blending:2}))}function Ld(e,t){return new Qr({color:e,transparent:!0,opacity:t,depthWrite:!1,blending:2,side:2})}function Rd(e,t,n){if(!Rd.tex){let e=document.createElement(`canvas`);e.width=e.height=128;let t=e.getContext(`2d`),n=t.createRadialGradient(64,64,0,64,64,64);n.addColorStop(0,`rgba(255,255,255,1)`),n.addColorStop(.16,`rgba(255,255,255,.55)`),n.addColorStop(.48,`rgba(255,255,255,.08)`),n.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=n,t.fillRect(0,0,128,128),Rd.tex=new Bi(e)}let r=new Gr(new jr({map:Rd.tex,color:e,transparent:!0,opacity:n,depthWrite:!1,blending:2}));return r.scale.set(t,t,1),r}var zd=class{constructor(e){this.scene=e,this.layer=new G,this.scene.add(this.layer),this.entries=[],this.hazardMeshes=new Map,this.shockMeshes=new Map,this.time=0,this.particleScale=1,this.reduceFlash=!1}addEntry(e,t,n){return e.userData.fxLife=0,e.userData.fxMax=t,e.userData.fxUpdate=n,this.layer.add(e),this.entries.push(e),e}update(e){this.time+=e;for(let t=this.entries.length-1;t>=0;t--){let n=this.entries[t];n.userData.fxLife+=e;let r=Math.min(1,n.userData.fxLife/n.userData.fxMax);n.userData.fxUpdate&&n.userData.fxUpdate(n,r,e),r>=1&&(this.layer.remove(n),n.traverse?.(e=>{if(e.geometry&&e.geometry.dispose(),e.material){let t=Array.isArray(e.material)?e.material:[e.material];for(let e of t)e.dispose()}}),this.entries.splice(t,1))}}burst(e,t,n,r=6881262,i=22,a=4.5,o=.09){i=Math.max(4,Math.round(i*this.particleScale));let s=new Float32Array(i*3),c=[];for(let r=0;r<i;r++){s[r*3]=e,s[r*3+1]=t,s[r*3+2]=n;let i=Math.random()*Fd,o=Math.random()*Math.PI-Math.PI*.12,l=a*(.28+Math.random()*.85);c.push({x:Math.sin(i)*Math.cos(o)*l,y:Math.sin(o)*l,z:Math.cos(i)*Math.cos(o)*l})}let l=new br;l.setAttribute(`position`,new ar(s,3));let u=new Li(l,new Mi({color:r,size:o,transparent:!0,opacity:1,depthWrite:!1,blending:2,sizeAttenuation:!0})),d=l.attributes.position.array;return this.addEntry(u,.56,(e,t,n)=>{for(let e=0;e<i;e++){let r=c[e];d[e*3]+=r.x*n,d[e*3+1]+=(r.y-4.5*t)*n,d[e*3+2]+=r.z*n}l.attributes.position.needsUpdate=!0,e.material.opacity=1-t,e.material.size=o*(1-t*.5)}),u}ringPulse(e,t,n=6553573,r=.4,i=4.5,a=.42,o=.08){let s=Id(n,.86,1,.9);s.rotation.x=-Math.PI/2,s.position.set(e,o,t),this.addEntry(s,a,(e,t)=>{let n=r+(i-r)*Bd(t);e.scale.setScalar(n),e.material.opacity=.9*(1-t)**1.4})}flash(e,t,n,r=9240558,i=2.4,a=.2){let o=this.reduceFlash?.45:1,s=i*o,c=Rd(r,s,.75*o);c.position.set(e,t,n),this.addEntry(c,a,(e,t)=>{let n=s*(.5+t*1.1);e.scale.set(n,n,1),e.material.opacity=(1-t)*.8*o})}slash(e,t,n,r,i=150,a=3){let o=new G;o.position.set(e,1.08,t),o.rotation.y=n;let s=Math.min(Math.PI*1.85,i*Math.PI/180),c=new q(new Zi(a*.46,a*.96,36,1,Math.PI/2-s/2,s),Ld(r===2?16769725:8454128,.9));c.rotation.x=-Math.PI/2,c.scale.set(.7,.7,1),o.add(c);let l=new q(new Zi(a*.9,a*.99,36,1,Math.PI/2-s/2,s),Ld(16777215,.95));if(l.rotation.x=-Math.PI/2,l.scale.set(.7,.7,1),o.add(l),r===2){let e=new q(new Zi(a*.4,a,48),Ld(16747348,.2));e.rotation.x=-Math.PI/2,o.add(e)}o.scale.set(.25,.25,.25),this.addEntry(o,.24,(e,t)=>{let n=.28+Bd(Math.min(1,t*2.3))*.82;e.scale.set(n,n,n),e.rotation.z=(r===0?-1:1)*t*.25,e.children.forEach(e=>{e.material&&(e.material.opacity*=1-t*.22)})})}hitSpark(e,t,n,r=16760970,i=!1,a=`normal`){let o=a===`heavy`?1.55:a===`light`?.62:1;this.burst(e,t,n,r,Math.round((i?34:18)*o),(i?7.5:4.5)*(a===`heavy`?1.22:1),a===`heavy`?.15:a===`light`?.07:.09),this.flash(e,t,n,i?16756839:11141108,(i?1.9:1)*(a===`heavy`?1.35:1),.14);let s=Rd(i?16758098:7340010,i?2.1:1.25,.85);s.position.set(e,t,n),this.addEntry(s,.24,(e,t)=>{e.scale.multiplyScalar(1+t*.04),e.material.opacity=(1-t)*.7})}chain(e){if(!e||e.length<2)return;let t=[];for(let n=0;n<e.length-1;n++){let r=e[n],i=e[n+1];for(let e=0;e<5;e++){let n=e/5,a=(e+1)/5,o=e===0?0:(Math.random()-.5)*.35,s=e===4?0:(Math.random()-.5)*.35;t.push(r.x+(i.x-r.x)*n,1.2+o,r.z+(i.z-r.z)*n,r.x+(i.x-r.x)*a,1.2+s,r.z+(i.z-r.z)*a)}}let n=new br;n.setAttribute(`position`,new cr(t,3));let r=new ji(n,new yi({color:8191999,transparent:!0,opacity:.95,depthWrite:!1,blending:2}));this.addEntry(r,.24,(e,t)=>{e.material.opacity=1-t}),e.forEach((e,t)=>{t>0&&this.burst(e.x,1.2,e.z,7733247,7,2.2,.06)})}beam(e,t,n,r,i=6815716,a=.08,o=.14){let s=n-e,c=r-t,l=Math.hypot(s,c),u=new q(new Ki(a,a*.2,l,5),Ld(i,.95));u.position.set((e+n)/2,1.2,(t+r)/2),u.rotation.z=Math.PI/2,u.rotation.y=-Math.atan2(c,s),this.addEntry(u,o,(e,t)=>{e.material.opacity=1-t})}bossBeam(e,t,n,r=.78,i=1.35,a=28){let o=new G;o.position.set(e,.08,t),o.rotation.y=n;let s=new q(new Xi(i,a),Ld(16727851,.16));s.rotation.x=-Math.PI/2,s.position.z=a/2-1,o.add(s);let c=new q(new J(i*.62,.16,a),Ld(16738632,.22));c.position.set(0,.64,a/2-1),o.add(c);let l=new q(new J(i*.24,.18,a),Ld(16769984,.96));l.position.set(0,.72,a/2-1),o.add(l),this.flash(e+Math.sin(n)*1.2,1.2,t+Math.cos(n)*1.2,16768944,3.2,r*.7),this.addEntry(o,r,(e,t)=>{let n=.72+Math.sin(t*Math.PI*12)*.18;s.material.opacity=.12+(1-t)*.15,c.material.opacity=(1-t*.55)*.24*n,l.material.opacity=(1-t)*.95,l.scale.x=.72+n*.35})}dashTrail(e,t,n){let r=new G;r.position.set(e,1.1,t),r.rotation.y=n;let i=new q(new Wi(.36,1.2,4,8),new Qr({color:6553573,transparent:!0,opacity:.2,depthWrite:!1,blending:2}));r.add(i),this.addEntry(r,.26,(e,t)=>{i.material.opacity=(1-t)*.22,e.scale.set(1+t*.4,1,1+t*.4)})}skillSeal(e,t,n){let r=new G;r.position.set(e,.09,t);let i=Id(16741448,n*.92,n,.85);i.rotation.x=-Math.PI/2,r.add(i);let a=Id(7208936,n*.32,n*.36,.7);a.rotation.x=-Math.PI/2,r.add(a);for(let e=0;e<6;e++){let t=new q(new Xi(.08,n*.7),Ld(16756861,.8));t.rotation.x=-Math.PI/2,t.rotation.z=e/6*Fd,t.position.set(Math.sin(e/6*Fd)*n*.52,0,Math.cos(e/6*Fd)*n*.52),r.add(t)}this.addEntry(r,.34,(e,t)=>{e.rotation.y=t*1.8,e.scale.setScalar(.5+t*.6),e.children.forEach(e=>e.material.opacity=(1-t*.6)*.8)})}skillImpact(e,t,n){this.flash(e,.7,t,16769712,n*1.1,.48),this.ringPulse(e,t,16752990,.4,n*1.3,.55),this.ringPulse(e,t,7536624,.5,n*1.05,.4),this.burst(e,.5,t,16761214,52,12,.15),this.burst(e,.9,t,8191984,34,9,.1);for(let r=0;r<7;r++){let i=r/7*Fd+Math.random()*.2,a=new q(new Ki(.2+Math.random()*.18,.55,4+Math.random()*4,5),Ld(r%2?16745298:6351062,.22));a.position.set(e+Math.sin(i)*n*.52,2,t+Math.cos(i)*n*.52),this.addEntry(a,.45,(e,t)=>{e.position.y=2+t*3,e.material.opacity=(1-t)*.3})}}warningRing(e,t,n,r,i=16731704){let a=new G;a.position.set(e,.075,t);let o=Id(i,n*.96,n,.35);o.rotation.x=-Math.PI/2;let s=new q(new Gi(n,40),new Qr({color:i,transparent:!0,opacity:.08,depthWrite:!1,blending:2,side:2}));s.rotation.x=-Math.PI/2,a.add(s),a.add(o),this.addEntry(a,r,(e,t)=>{s.material.opacity=.05+t*.17,o.material.opacity=.35+Math.sin(t*Math.PI*8)*.15+t*.3,o.scale.setScalar(.85+t*.15)})}warningLane(e,t,n,r,i,a=16,o=2.7){let s=new G;s.position.set(e,.07,t),s.rotation.y=Math.atan2(n,r);let c=new q(new Xi(o,a),new Qr({color:16726833,transparent:!0,opacity:.14,depthWrite:!1,blending:2,side:2}));c.rotation.x=-Math.PI/2,c.position.z=a/2-1,s.add(c);for(let e of[-1,1]){let t=new q(new Xi(.07,a),Ld(16743e3,.8));t.rotation.x=-Math.PI/2,t.position.set(e*o/2,.02,a/2-1),s.add(t)}this.addEntry(s,i,(e,t)=>{c.material.opacity=.1+Math.sin(t*30)*.05+t*.16,s.children.slice(1).forEach(e=>e.material.opacity=.5+Math.sin(t*30)*.3)})}bossThreat(e,t,n=1,r=16730933){let i=new G;i.position.set(e,.08,t);let a=Id(r,2.25,2.48,.7);a.rotation.x=-Math.PI/2;let o=Id(16764826,.58,.7,.55);o.rotation.x=-Math.PI/2,i.add(a,o);let s=[];for(let e=0;e<6;e++){let t=e/6*Fd,n=new q(new qi(.1,1.9,4),Ld(e%2?16753772:16731445,.38));n.position.set(Math.sin(t)*2.45,.8,Math.cos(t)*2.45),n.rotation.z=Math.sin(t)*.22,s.push(n),i.add(n)}this.addEntry(i,n+.16,(e,t)=>{let n=.65+Math.sin(t*Math.PI*16)*.28;a.material.opacity=(1-t)*.65*n,a.scale.setScalar(.9+t*.18),o.rotation.z=t*2.4,o.material.opacity=.42+n*.28,s.forEach((e,r)=>{e.position.y=.7+Math.sin(t*12+r)*.18,e.material.opacity=(1-t)*.34*n})}),this.burst(e,1.3,t,r,22,5.8,.1)}explosion(e,t,n,r=16743230){this.flash(e,.6,t,r,n*1.6,.45),this.ringPulse(e,t,r,.35,n,.5),this.burst(e,.6,t,r,36,8,.12)}syncHazards(e,t,n){let r=new Set(e);for(let[e,t]of this.hazardMeshes)r.has(e)||(this.layer.remove(t),t.traverse(e=>{e.geometry&&e.geometry.dispose(),e.material&&e.material.dispose()}),this.hazardMeshes.delete(e));for(let t of e){let e=this.hazardMeshes.get(t);e||(e=Id(t.color||16734013,.9,1,.75),e.rotation.x=-Math.PI/2,e.position.set(t.x,.06,t.z),this.layer.add(e),this.hazardMeshes.set(t,e));let n=Math.min(1,t.t/Math.max(t.delay,.001));e.scale.setScalar(t.radius*(.72+n*.28)),e.material.opacity=t.hit?Math.max(0,.8-(t.t-t.delay)*2):.2+Math.sin(this.time*18)*.12+n*.35}let i=new Set(n);for(let[e,t]of this.shockMeshes)i.has(e)||(this.layer.remove(t),t.geometry.dispose(),t.material.dispose(),this.shockMeshes.delete(e));for(let e of n){let t=this.shockMeshes.get(e);t||(t=Id(e.color||16734805,.92,1,.85),t.rotation.x=-Math.PI/2,t.position.set(e.x,.09,e.z),this.layer.add(t),this.shockMeshes.set(e,t)),t.scale.setScalar(e.radius),t.material.opacity=Math.max(0,1-e.radius/e.maxRadius)*.9}for(let e of t){if(e.t<e.delay||e.fxDone)continue;e.fxDone=!0;let t=e.kind===`fire`;this.ringPulse(e.x,e.z,t?16743237:7536615,.4,e.radius,.42),this.burst(e.x,.5,e.z,t?16753247:8060906,t?30:22,7,.1)}}clear(){for(let e of this.entries)this.layer.remove(e),e.traverse?.(e=>{if(e.geometry?.dispose?.(),!e.material)return;let t=Array.isArray(e.material)?e.material:[e.material];for(let e of t)e.dispose?.()});this.entries.length=0;for(let[,e]of this.hazardMeshes)this.layer.remove(e),e.geometry?.dispose?.(),e.material?.dispose?.();for(let[,e]of this.shockMeshes)this.layer.remove(e),e.geometry?.dispose?.(),e.material?.dispose?.();this.hazardMeshes.clear(),this.shockMeshes.clear()}};function Bd(e){return 1-(1-Math.max(0,Math.min(1,e)))**3}var Vd=Math.PI*2,Z={dark:new ua({color:1054491,metalness:.72,roughness:.38}),darkSoft:new ua({color:1845291,metalness:.3,roughness:.72}),ivory:new ua({color:13095626,metalness:.28,roughness:.34}),gunmetal:new ua({color:4872795,metalness:.85,roughness:.27}),teal:new Qr({color:6356974}),tealDim:new ua({color:1197119,emissive:3795157,emissiveIntensity:1.4,metalness:.5,roughness:.25}),ember:new Qr({color:16736053}),emberDim:new ua({color:5314318,emissive:16731428,emissiveIntensity:1.3,roughness:.3,metalness:.4}),scarf:new ua({color:13909024,emissive:6165256,emissiveIntensity:.5,roughness:.76,metalness:.04}),eye:new Qr({color:8323055}),eyeRed:new Qr({color:16728109}),shield:new ua({color:3887698,emissive:1805697,emissiveIntensity:.58,metalness:.7,roughness:.25,transparent:!0,opacity:.84})};function Q(e,t,n=[0,0,0],r=[0,0,0],i=!0){let a=new q(e,t);return a.position.set(...n),a.rotation.set(...r),a.castShadow=i,a.receiveShadow=i,a}function Hd(e,t,n,r,i=0){let a=new G,o=Q(new Ki(t*.82,t,n,6),r,[0,-n/2,0]);return a.add(o),a.position.y=i,e.add(a),a}function Ud(e=5439458,t=2.2,n=.6){let r=document.createElement(`canvas`);r.width=r.height=128;let i=r.getContext(`2d`),a=i.createRadialGradient(64,64,0,64,64,64);a.addColorStop(0,`rgba(255,255,255,.8)`),a.addColorStop(.12,`rgba(255,255,255,.45)`),a.addColorStop(.46,`rgba(255,255,255,.08)`),a.addColorStop(1,`rgba(255,255,255,0)`),i.fillStyle=a,i.fillRect(0,0,128,128);let o=new Gr(new jr({map:new Bi(r),color:e,transparent:!0,opacity:n,depthWrite:!1,blending:2}));return o.scale.set(t,t,1),o}function Wd(){let e=new G,t=new G;e.add(t);let n=new G;t.add(n);let r=Q(new J(.48,.26,.32),Z.darkSoft,[0,1.02,0]);r.geometry.translate(0,0,0),n.add(r);let i=[];for(let e of[-1,1]){let t=Hd(n,.12,.82,Z.dark,1);t.position.x=e*.18;let r=Q(new J(.25,.37,.23),Z.ivory,[0,-.22,.025]);t.add(r);let a=Q(new Yi(.12,0),Z.tealDim,[0,-.44,.06]);t.add(a);let o=Q(new J(.2,.42,.19),Z.dark,[0,-.64,0]);t.add(o);let s=Q(new J(.24,.12,.38),Z.ivory,[0,-.87,.08]);t.add(s),i.push(t)}let a=new G;a.position.y=1.34,n.add(a),a.add(Q(new J(.55,.6,.3),Z.darkSoft,[0,.05,0])),a.add(Q(new J(.42,.43,.085),Z.ivory,[0,.1,.17],[-.08,0,0])),a.add(Q(new J(.48,.09,.36),Z.emberDim,[0,-.2,0])),a.add(Q(new J(.35,.045,.02),Z.teal,[0,.07,.22])),a.add(Q(new J(.19,.25,.04),Z.tealDim,[-.14,-.03,.221]));let o=Q(new Ki(.1,.12,.16,8),Z.gunmetal,[0,.42,0]);a.add(o);let s=new G;s.position.y=.62,a.add(s),s.add(Q(new Qi(.22,16,10),Z.dark,[0,0,0])),s.add(Q(new J(.32,.11,.15),Z.ivory,[0,.05,.14])),s.add(Q(new J(.25,.035,.012),Z.eye,[0,.055,.224])),s.add(Q(new qi(.13,.35,4),Z.darkSoft,[0,.22,-.07],[.25,0,0])),s.add(Q(new J(.04,.28,.12),Z.ember,[.15,.09,-.08],[0,0,-.28])),s.add(Q(new J(.04,.22,.1),Z.ember,[.18,.03,-.13],[0,0,-.5]));let c=[];for(let e of[-1,1]){let t=new G;t.position.set(e*.37,1.72,0),n.add(t);let r=Q(new Qi(.19,8,6),Z.ivory,[0,0,0]);r.scale.set(1.1,.72,1.1),t.add(r),t.add(Q(new Ki(.08,.1,.45,6),Z.dark,[0,-.28,0])),t.add(Q(new J(.14,.28,.15),Z.ivory,[0,-.16,.03])),t.add(Q(new J(.13,.12,.15),Z.gunmetal,[0,-.52,0])),c.push(t)}let l=new G;l.position.set(0,-.55,.05),c[0].add(l),l.add(Q(new Ki(.035,.04,.28,8),Z.dark,[0,0,0],[Math.PI/2,0,0])),l.add(Q(new J(.32,.055,.07),Z.ivory,[0,0,-.13]));let u=Q(new J(.08,.028,1.9),Z.ivory,[0,0,.95]);l.add(u),l.add(Q(new J(.018,.044,1.76),Z.teal,[0,0,.98])),l.add(Q(new qi(.1,.36,4),Z.ivory,[0,0,2.06],[Math.PI/2,0,0]));let d=[],f=a;for(let e=0;e<4;e++){let t=new G;t.position.set(e===0?-.14:0,e===0?.32:0,e===0?-.18:-.38),f.add(t);let n=Q(new J(.24-e*.035,.035,.42),Z.scarf,[0,0,-.2],[e===0?.18:0,0,0]);t.add(n),d.push(t),f=t}let p=Ud(4915167,2.1,.22);p.position.y=1.25,e.add(p);let m=Q(new Zi(.58,.68,32),new Qr({color:5439463,transparent:!0,opacity:.42,depthWrite:!1,side:2,blending:2}),[0,.04,0],[-Math.PI/2,0,0],!1);e.add(m);let h=new Ja(9437168,2.8,5.5,2);return h.position.set(0,1.7,.6),e.add(h),{root:e,model:t,body:n,torso:a,head:s,arms:c,legs:i,sword:l,scarf:d,aura:p,groundRing:m,bodyLight:h,materials:Z}}function Gd(e,t,n,r,i){let a=t;e.root.position.set(a.x,0,a.z),e.root.rotation.y=a.facing;let o=Math.hypot(a.vx,a.vz),s=Math.min(1,o/5.5);e.aura.material.opacity=.12+s*.1+(a.shield?.16:0),a.shield?e.aura.material.color.setHex(16762721):e.aura.material.color.setHex(4915167),e.groundRing.material.opacity=.22+Math.sin(r*2.5)*.08+(a.shield?.15:0);let c=Math.sin(r*10)*.025,l=0,u=0,d=Math.sin(r*13)*.7*s;if(e.legs[0].rotation.x=d,e.legs[1].rotation.x=-d,e.legs[0].rotation.z=.03,e.legs[1].rotation.z=-.03,e.arms[1].rotation.x=-d*.65,e.arms[1].rotation.z=-.12,e.arms[0].rotation.set(.1,0,.15),e.body.rotation.set(0,0,0),e.model.rotation.set(0,0,0),e.model.position.y=0,a.dash.active?(l=-.52,e.model.position.y=.22,e.legs[0].rotation.x=.85,e.legs[1].rotation.x=-.45,e.arms[0].rotation.x=1.7,e.arms[1].rotation.x=-.55):s>.1&&(l=-.12*s,c=Math.abs(Math.sin(r*13))*.07*s,e.torso.rotation.z=Math.sin(r*6.5)*.035*s),a.attack){let t=a.attack,n=t.cfg.windup+t.cfg.active+t.cfg.recover,r=Math.min(1,t.t/n),i=Kd(r,t.cfg.windup/n);t.index===0?(e.arms[0].rotation.set(-.3+i*.8,-1.1+i*2.05,.25-i*.6),e.body.rotation.y=-.35+i*.7,l=-.07):t.index===1?(e.arms[0].rotation.set(-.15+i*.45,1.15-i*2.15,-.35+i*.6),e.body.rotation.y=.4-i*.8,l=-.1):(u=Math.PI*2*qd(Math.min(1,r/.72)),e.arms[0].rotation.set(.4,.2,1.46-i*.35),e.arms[1].rotation.set(-.7,0,-1.2),e.legs[0].rotation.x=.35,e.legs[1].rotation.x=-.35,e.model.position.y=Math.sin(r*Math.PI)*.42),e.torso.rotation.x=-.12}else if(a.skill){let t=a.skill;if(t.t<.31){let n=Math.min(1,t.t/.31);e.model.position.y=Math.sin(n*Math.PI*.7)*2.4,e.model.rotation.x=-.32,l=.3,e.arms[0].rotation.set(-2.2,0,.35),e.arms[1].rotation.set(-1.7,0,-.35),e.legs[0].rotation.x=.5,e.legs[1].rotation.x=.2}else{let n=Math.min(1,(t.t-.31)/.37);e.model.position.y=Math.max(0,(1-n*4)*.25),e.body.rotation.x=.32,e.arms[0].rotation.set(-.5,0,1.1),e.arms[1].rotation.set(-.4,0,-1.1)}}e.body.rotation.x=l+e.body.rotation.x,e.model.rotation.y=u,e.torso.position.y=1.34+c,e.head.rotation.y=Math.sin(r*.8)*.08;let f=Math.sin(r*5.5)*.13+s*.12;for(let t=0;t<e.scarf.length;t++)e.scarf[t].rotation.x=(t===0?-.15:.1)+f*(.45+t*.15),e.scarf[t].rotation.y=Math.sin(r*4.2-t*.55)*.12*(1+s)}function Kd(e,t){if(e<t)return e/Math.max(t,.001)*.08;let n=Math.min(1,(e-t)/.34);return n<.55?qd(n/.55):1-(n-.55)*.12}function qd(e){return 1-(1-Math.max(0,Math.min(1,e)))**3}function Jd(e,t,n){return Q(new Zi(t,n,32),new Qr({color:e,transparent:!0,opacity:0,depthWrite:!1,side:2,blending:2}),[0,.05,0],[-Math.PI/2,0,0],!1)}function Yd(e,t=!1){let n=new G,r=new G;n.add(r);let i={root:n,model:r,kind:e,elite:t,parts:{}};return e===`hound`?Xd(n,r,i):e===`sentinel`?ef(n,r,i):e===`bulwark`?tf(n,r,i):e===`mite`?Zd(n,r,i):e===`wraith`?Qd(n,r,i):e===`weaver`&&$d(n,r,i),t&&(i.aura=Ud(16733242,e===`bulwark`?4.3:2.9,.4),i.aura.position.y=e===`bulwark`?1.5:.8,n.add(i.aura),i.model.scale.multiplyScalar(1.15)),i.telegraph=Jd(e===`sentinel`?16735049:16742981,1,1.8),n.add(i.telegraph),n.scale.setScalar(.01),i}function Xd(e,t,n){let r=new G;r.position.y=.78,t.add(r);let i=Q(new Qi(.52,12,8),Z.dark,[0,0,0]);i.scale.set(.85,.72,1.6),r.add(i),r.add(Q(new J(.52,.07,.82),Z.emberDim,[0,.24,-.08],[-.1,0,0]));for(let e=0;e<5;e++){let t=Q(new qi(.1,.45-e*.03,4),Z.ivory,[0,.36,.3-e*.18],[-.32,0,0]);r.add(t)}let a=Q(new Ki(.28,.38,.52,7),Z.darkSoft,[0,.24,.66],[.68,0,0]);r.add(a);let o=new G;o.position.set(0,.36,.9),r.add(o),o.add(Q(new J(.48,.38,.62),Z.dark,[0,0,.18],[.15,0,0])),o.add(Q(new qi(.2,.47,5),Z.ivory,[0,-.02,.57],[Math.PI/2,0,0])),o.add(Q(new J(.08,.055,.03),Z.eyeRed,[-.12,.06,.48])),o.add(Q(new J(.08,.055,.03),Z.eyeRed,[.12,.06,.48])),o.add(Q(new qi(.09,.32,4),Z.ivory,[-.21,.28,.05],[-.2,0,-.22])),o.add(Q(new qi(.09,.32,4),Z.ivory,[.21,.28,.05],[-.2,0,.22])),n.parts.legs=[];for(let[e,t,i]of[[-.32,.42,0],[.32,.42,1],[-.32,-.42,1],[.32,-.42,0]]){let a=Hd(r,.09,.72,Z.dark,-.1);a.position.x=e,a.position.z=t,a.userData.phase=i;let o=Q(new J(.17,.11,.32),Z.ivory,[0,-.72,.06]);a.add(o),n.parts.legs.push(a)}let s=new G;s.position.set(0,.15,-.72),r.add(s),s.add(Q(new Ki(.035,.09,.85,5),Z.dark,[0,0,-.4],[Math.PI/2,0,0])),s.add(Q(new qi(.08,.25,4),Z.ember,[0,0,-.85],[Math.PI/2,0,0])),n.parts.body=r,n.parts.head=o,n.parts.tail=s}function Zd(e,t,n){let r=new G;r.position.y=.44,t.add(r);let i=Q(new Qi(.42,10,7),Z.dark,[0,0,0]);i.scale.set(1,.76,1.08),r.add(i);let a=Q(new Yi(.2,0),Z.ember,[0,.28,.16]);r.add(a);for(let e of[-1,1]){for(let t=0;t<3;t++){let n=Q(new qi(.055,.42,4),Z.ivory,[e*.35,-.12,-.24+t*.24],[.42,0,e*.7]);r.add(n)}r.add(Q(new qi(.08,.3,4),Z.ember,[e*.22,.35,-.1],[-.2,0,e*.45]))}let o=Ud(16739138,1.65,.2);o.position.y=.35,r.add(o),n.parts.body=r,n.parts.core=a,n.parts.glow=o}function Qd(e,t,n){let r=new G;r.position.y=1.25,t.add(r),r.add(Q(new Ki(.12,.62,1.55,7,1,!0),Z.darkSoft,[0,-.1,0])),r.add(Q(new Qi(.34,10,7),Z.dark,[0,.75,.02])),r.add(Q(new J(.34,.06,.04),Z.eye,[0,.77,.35]));let i=Q(new Yi(.18,0),Z.teal,[0,.02,.4]);r.add(i);let a=Q(new $i(.62,.018,4,28),Z.tealDim,[0,.28,0],[Math.PI/2,0,0],!1);r.add(a);let o=[];for(let e=0;e<5;e++){let t=e/5*Math.PI*2,n=Q(new Yi(.12,0),e%2?Z.emberDim:Z.tealDim,[Math.sin(t)*.72,-.15+Math.sin(e)*.22,Math.cos(t)*.72]);r.add(n),o.push(n)}let s=Ud(6553576,2.6,.18);s.position.y=.35,r.add(s),n.parts.body=r,n.parts.core=i,n.parts.halo=a,n.parts.wisps=o,n.parts.aura=s}function $d(e,t,n){let r=new G;r.position.y=1.5,t.add(r),r.add(Q(new Yi(.46,0),Z.dark,[0,0,0])),r.add(Q(new Yi(.22,0),Z.teal,[0,.08,.34],[0,0,0],!1));let i=new G;r.add(i),i.add(Q(new $i(.9,.03,4,32),Z.emberDim,[0,0,0],[Math.PI/2,0,0],!1)),i.add(Q(new $i(.65,.025,4,28),Z.tealDim,[0,.28,0],[Math.PI/2.4,0,0],!1));let a=[];for(let e=0;e<4;e++){let t=e/4*Vd,n=new G;n.position.set(Math.sin(t)*.82,0,Math.cos(t)*.82),n.rotation.y=t,n.add(Q(new qi(.08,.72,4),Z.ivory,[0,.1,.22],[.7,0,0])),n.add(Q(new Yi(.09,0),e%2?Z.ember:Z.teal,[0,.25,.58],[0,0,0],!1)),r.add(n),a.push(n)}let o=Ud(10189823,3,.16);o.position.y=.1,r.add(o),n.parts.body=r,n.parts.core=r.children[1],n.parts.halo=i,n.parts.arms=a,n.parts.glow=o}function ef(e,t,n){let r=new G;r.position.y=1.25,t.add(r),r.add(Q(new Yi(.48,0),Z.dark,[0,.25,0])),r.add(Q(new qi(.3,.8,5),Z.gunmetal,[0,-.22,0],[Math.PI,0,0]));let i=new G;i.position.y=.62,r.add(i),i.add(Q(new Yi(.24,0),Z.ivory,[0,0,0])),i.add(Q(new Qi(.09,10,8),Z.eyeRed,[0,0,.22]));let a=new G;a.position.y=.05,r.add(a);for(let e=0;e<2;e++){let t=Q(new $i(.75+e*.18,.028,4,32),e===0?Z.tealDim:Z.emberDim,[0,e*.22,0],[Math.PI/2,0,0],!1);a.add(t)}for(let e=0;e<4;e++){let t=e/4*Vd,n=Q(new Yi(.11,0),e%2?Z.tealDim:Z.ivory,[Math.sin(t)*.85,.2+e%2*.2,Math.cos(t)*.85]);a.add(n)}n.parts.body=r,n.parts.head=i,n.parts.halo=a}function tf(e,t,n){let r=new G;t.add(r),r.add(Q(new J(1.1,.32,.6),Z.dark,[0,1,0]));let i=new G;i.position.y=1.55,r.add(i),i.add(Q(new J(1.16,1.1,.62),Z.darkSoft,[0,0,0])),i.add(Q(new J(.92,.72,.2),Z.ivory,[0,.12,.38])),i.add(Q(new J(.55,.14,.06),Z.teal,[0,.18,.49])),i.add(Q(new J(.22,.34,.08),Z.emberDim,[0,-.15,.48]));let a=new G;a.position.set(0,.76,.05),i.add(a),a.add(Q(new J(.5,.42,.48),Z.dark,[0,0,0])),a.add(Q(new J(.43,.11,.05),Z.ivory,[0,.02,.26])),a.add(Q(new J(.3,.045,.03),Z.eyeRed,[0,.02,.29])),a.add(Q(new qi(.08,.42,4),Z.ember,[-.18,.33,0],[0,0,-.28])),a.add(Q(new qi(.08,.42,4),Z.ember,[.18,.33,0],[0,0,.28]));for(let e of[-1,1]){let t=Hd(r,.2,1.15,Z.dark,1);t.position.x=e*.32,t.add(Q(new J(.42,.22,.62),Z.ivory,[0,-1.04,.12])),t.add(Q(new J(.31,.46,.24),Z.ivory,[0,-.34,.09])),n.parts[e<0?`legL`:`legR`]=t}let o=new G;o.position.set(-.66,1.95,0),r.add(o),o.add(Q(new Qi(.29,8,6),Z.ivory,[0,0,0])),o.add(Q(new Ki(.13,.16,.72,6),Z.dark,[0,-.4,0])),o.add(Q(new J(.22,.22,.25),Z.gunmetal,[0,-.82,0]));let s=new G;s.position.set(.66,1.95,0),r.add(s),s.add(Q(new Qi(.32,8,6),Z.ivory,[0,0,0])),s.add(Q(new Ki(.15,.18,.7,6),Z.dark,[0,-.4,0]));let c=new G;c.position.set(0,-.82,.16),s.add(c),c.add(Q(new Ki(.06,.08,1.3,6),Z.dark,[0,.45,0])),c.add(Q(new J(.75,.58,.45),Z.ivory,[0,1.15,0])),c.add(Q(new J(.63,.08,.48),Z.emberDim,[0,1.15,0]));let l=new G;l.position.set(-.74,1.72,.55),l.rotation.y=.08,r.add(l),l.add(Q(new J(.16,1.85,1.14),Z.gunmetal,[0,0,.05])),l.add(Q(new J(.22,1.55,.86),Z.shield,[0,0,.18]));for(let e=-1;e<=1;e++)l.add(Q(new J(.24,.055,.8),Z.ivory,[0,e*.44,.18]));l.add(Q(new Yi(.18,0),Z.ember,[0,0,.64])),n.parts.body=r,n.parts.torso=i,n.parts.head=a,n.parts.armL=o,n.parts.armR=s,n.parts.hammer=c,n.parts.shield=l}function nf(e,t,n){let r=1-Math.min(1,t.spawnT/.6);e.root.position.set(t.x,0,t.z),e.root.rotation.y=t.facing;let i=t.spawnT>0?qd(r):1;e.root.scale.setScalar(Math.max(.01,i)),e.telegraph.material.opacity=0,e.telegraph.scale.setScalar(1);let a=Math.hypot(t.vx||0,t.vz||0)>.2||t.state===`chase`,o=n*7;if(t.kind===`hound`){let r=a?Math.sin(o*2.2)*.7:0;e.parts.legs.forEach((e,t)=>{e.rotation.x=r*(e.userData.phase?-1:1)}),e.parts.body.position.y=.78+Math.sin(o*2.2)*.035*(a?1:.2),e.parts.tail.rotation.y=Math.sin(n*5)*.35,t.state===`telegraph`?(e.parts.body.rotation.x=.28,e.parts.head.position.y=.15,e.telegraph.material.opacity=.45+Math.sin(n*18)*.2,e.telegraph.material.color.setHex(16732213),e.telegraph.scale.setScalar(1.7)):(e.parts.body.rotation.x=0,e.parts.head.position.y=.36),t.state===`lunge`?(e.parts.body.rotation.x=-.1,e.parts.body.position.z=.25):e.parts.body.position.z=0}else if(t.kind===`sentinel`)e.parts.body.position.y=1.25+Math.sin(n*2.3+t.id)*.14,e.parts.halo.rotation.y+=.018,e.parts.halo.rotation.x=Math.sin(n*.7)*.1,e.parts.head.rotation.y=Math.sin(n*1.2+t.id)*.3,t.state===`telegraph`?(e.telegraph.material.opacity=.5,e.telegraph.material.color.setHex(16727118),e.telegraph.scale.setScalar(.7+(.68-Math.max(0,t.stateT))*1.2),e.parts.head.scale.setScalar(1.25+Math.sin(n*30)*.08)):e.parts.head.scale.setScalar(1);else if(t.kind===`bulwark`){let r=a?Math.sin(n*4.2)*.28:0;e.parts.legL.rotation.x=r,e.parts.legR.rotation.x=-r,e.parts.body.position.y=Math.abs(Math.sin(n*4.2))*.025,t.state===`telegraph`?(e.parts.armR.rotation.x=-1.5,e.parts.armR.rotation.z=.25,e.parts.shield.material?.emissiveIntensity,e.telegraph.material.opacity=.42,e.telegraph.material.color.setHex(16738866),e.telegraph.scale.setScalar(2),e.parts.shield.children[1].material.emissiveIntensity=1.4):t.state===`slam`?(e.parts.armR.rotation.x=.5,e.parts.shield.children[1].material.emissiveIntensity=.6):(e.parts.armR.rotation.x=0,e.parts.armR.rotation.z=0,e.parts.shield.children[1].material.emissiveIntensity=.58)}else if(t.kind===`mite`){let r=Math.sin(n*11+t.id);e.parts.body.position.y=.44+Math.abs(r)*.08,e.parts.core.rotation.y=n*5,e.parts.core.scale.setScalar(1+Math.max(0,r)*.25),t.state===`fuse`?(e.telegraph.material.opacity=.45+Math.sin(n*24)*.25,e.telegraph.material.color.setHex(16731439),e.telegraph.scale.setScalar(1.65+Math.sin(n*20)*.12),e.parts.glow.material.opacity=.35+Math.sin(n*20)*.18,e.parts.body.scale.setScalar(1.08+Math.sin(n*18)*.08)):(e.parts.body.scale.setScalar(1),e.parts.glow.material.opacity=.18)}else t.kind===`wraith`?(e.parts.body.position.y=1.25+Math.sin(n*2.6+t.id)*.16,e.parts.halo.rotation.z=n*1.4,e.parts.core.rotation.y=n*2.5,e.parts.wisps.forEach((e,t)=>{e.position.y=-.15+Math.sin(n*2.2+t)*.25,e.rotation.y=n*(1.1+t*.08)}),e.parts.aura.material.opacity=.14+Math.sin(n*3.2)*.04):t.kind===`weaver`&&(e.parts.body.position.y=1.5+Math.sin(n*2.4+t.id)*.16,e.parts.halo.rotation.y=n*1.6,e.parts.halo.rotation.z=Math.sin(n*.8)*.2,e.parts.core.rotation.y=n*2.2,e.parts.arms.forEach((e,t)=>{e.rotation.z=Math.sin(n*2.6+t)*.18}),e.parts.glow.material.opacity=.12+Math.sin(n*3.4)*.05,t.state===`telegraph`?(e.telegraph.material.opacity=.48,e.telegraph.material.color.setHex(10189823),e.telegraph.scale.setScalar(2+Math.sin(n*18)*.12),e.parts.core.scale.setScalar(1.25+Math.sin(n*20)*.1)):e.parts.core.scale.setScalar(1));if(e.aura&&t.elite){t.affixColor&&e.aura.material.color.set(t.affixColor);let r=t.affix===`frenzied`&&t.enraged;e.aura.material.opacity=r?.55+Math.sin(n*15)*.18:.3+Math.sin(n*(t.affix===`volatile`?9:3.4))*.09,t.affix===`volatile`&&e.aura.scale.setScalar(1+Math.sin(n*11)*.08)}t.elite&&t.affixColor&&t.state===`telegraph`&&e.telegraph.material.color.set(t.affixColor);let s=Math.max(0,Math.min(1,(t.hitReact||0)/Math.max(.001,t.hitReactMax||.18)));s>0?(e.model.position.x=(t.hitDirX||0)*.14*s,e.model.position.z=(t.hitDirZ||0)*.14*s,e.model.rotation.x=-.12*s,e.model.rotation.z=Math.sin(n*80)*.045*s+(t.hitDirX||0)*.08*s):t.flash>0?(e.model.position.x=0,e.model.position.z=0,e.model.rotation.x=0,e.model.rotation.z=Math.sin(n*80)*.035):(e.model.position.x=0,e.model.position.z=0,e.model.rotation.x=0,e.model.rotation.z=0)}function rf(){let e=new G,t=new G;e.add(t);let n=new G;t.add(n);for(let e of[-1,1]){let t=new G;t.position.set(e*.8,1.55,0),n.add(t),t.add(Q(new Ki(.35,.54,1.6,7),Z.dark,[0,-.7,0])),t.add(Q(new J(.72,.34,1.1),Z.ivory,[0,-1.52,.25])),t.add(Q(new J(.58,.9,.28),Z.ivory,[0,-.9,.3])),t.add(Q(new Yi(.16,0),Z.ember,[0,-.18,.42])),n.userData[e<0?`legL`:`legR`]=t}let r=Q(new J(1.7,.55,.75),Z.dark,[0,1.75,0]);n.add(r);let i=new G;i.position.y=2.75,n.add(i),i.add(Q(new J(2.1,1.75,.9),Z.darkSoft,[0,0,0])),i.add(Q(new J(1.7,1.25,.22),Z.ivory,[0,.12,.53])),i.add(Q(new J(.72,1.15,.15),Z.gunmetal,[0,.05,.66])),i.add(Q(new J(.15,.95,.2),Z.teal,[0,.05,.68])),i.add(Q(new J(1.2,.12,.6),Z.ember,[0,-.82,0]));let a=Q(new Yi(.38,0),Z.emberDim,[0,-.1,.78]);i.add(a);let o=new Ja(16731690,18,8,2);o.position.set(0,-.1,.9),i.add(o);let s=new G;s.position.set(0,1.28,.05),i.add(s),s.add(Q(new Qi(.52,12,8),Z.dark,[0,0,0])),s.add(Q(new J(.86,.22,.58),Z.ivory,[0,.13,.08])),s.add(Q(new J(.63,.075,.05),Z.eyeRed,[0,.12,.39])),s.add(Q(new qi(.18,1,5),Z.ivory,[-.48,.4,-.04],[0,0,-.62])),s.add(Q(new qi(.18,1,5),Z.ivory,[.48,.4,-.04],[0,0,.62])),s.add(Q(new $i(.55,.04,4,28),Z.ember,[0,.2,0],[Math.PI/2,0,0],!1));let c=[];for(let e of[-1,1]){let t=new G;t.position.set(e*1.15,3.35,0),n.add(t);let r=Q(new Yi(.48,0),Z.ivory,[0,0,0]);r.scale.set(1.15,.85,1),t.add(r),t.add(Q(new Ki(.24,.34,1.45,7),Z.dark,[0,-.72,0])),t.add(Q(new J(.44,.3,.44),Z.gunmetal,[0,-1.45,0])),c.push(t)}let l=new G;l.position.set(0,-1.5,.25),c[1].add(l),l.add(Q(new Ki(.09,.11,1.1,8),Z.dark,[0,.1,0],[Math.PI/2,0,0])),l.add(Q(new J(1.2,.14,.26),Z.ivory,[0,0,-.42]));let u=Q(new J(.2,.07,4.2),Z.ivory,[0,0,1.8]);l.add(u),l.add(Q(new J(.07,.13,4),Z.ember,[0,0,1.8])),l.add(Q(new qi(.2,.8,4),Z.ivory,[0,0,4.2],[Math.PI/2,0,0]));let d=new G;d.position.y=2.9,n.add(d);for(let e=0;e<7;e++){let t=e/7*Vd,n=Q(new Yi(.22+e%3*.05,0),e%2?Z.emberDim:Z.tealDim,[Math.sin(t)*2.3,1+Math.sin(e*2.2)*.7,Math.cos(t)*2.3]);n.rotation.set(t,t*1.7,0),d.add(n)}let f=[],p=n;for(let e=0;e<4;e++){let t=new G;t.position.set(0,e===0?3.15:0,e===0?-.5:-.9),p.add(t);let n=Q(new J(1.8-e*.18,.08,1),Z.scarf,[0,0,-.5],[.1,0,0]);t.add(n),f.push(t),p=t}let m=Ud(16730666,9,.18);m.position.y=3.2,e.add(m);let h=Jd(16731186,2.5,4.6);return h.material.opacity=.18,e.add(h),e.scale.setScalar(.01),{root:e,model:t,body:n,torso:i,head:s,arms:c,sword:l,shards:d,cape:f,core:a,coreLight:o,aura:m,ring:h}}function af(e,t,n){e.root.position.set(t.x,0,t.z),e.root.rotation.y=t.facing;let r=Math.max(0,t.spawnT||0),i=Math.min(1,(1.6-r)/1.6);e.root.scale.setScalar(Math.max(.01,qd(Math.max(0,i)))),e.aura.material.opacity=.12+Math.sin(n*1.8)*.04+(t.phase===2?.13:0),e.ring.material.opacity=.12+Math.sin(n*2.3)*.05+(t.phase===2?.1:0),e.shards.rotation.y=n*.35,e.shards.position.y=2.9+Math.sin(n*1.2)*.15,e.core.rotation.y=n*1.2,e.core.scale.setScalar(1+Math.sin(n*3)*.08),e.coreLight.intensity=12+Math.sin(n*3.2)*4+(t.phase===2?9:0),e.torso.position.y=2.75+Math.sin(n*1.5)*.035,e.head.rotation.y=Math.sin(n*.85)*.06;for(let t=0;t<e.cape.length;t++)e.cape[t].rotation.x=Math.sin(n*1.7-t*.4)*.055,e.cape[t].rotation.y=Math.sin(n*1.2-t*.3)*.06;e.arms[0].rotation.set(.12,0,.1),e.arms[1].rotation.set(.16,0,-.1),e.model.position.y=0,e.model.rotation.z=0,t.state===`roar`&&(e.arms[0].rotation.x=-2.1,e.arms[1].rotation.x=-2.1,e.head.rotation.x=-.25,e.model.position.y=Math.sin(n*22)*.045),t.attack?.type===`ring`?(e.arms[0].rotation.set(-2.3,0,.5),e.arms[1].rotation.set(-2.3,0,-.5),e.model.position.y=Math.sin(t.attack.t*18)*.035):t.attack?.type===`charge`?(e.model.rotation.z=-.08,e.model.position.y=.12,e.arms[1].rotation.x=1.2):t.attack?.type===`meteor`?(e.arms[0].rotation.set(-1.2,0,.9),e.arms[1].rotation.set(-1.2,0,-.9)):t.attack?.type===`beam`?(e.arms[0].rotation.set(-1.55,0,.78),e.arms[1].rotation.set(-1.55,0,-.78),e.core.scale.setScalar(1.18+Math.sin(n*12)*.12),e.coreLight.intensity+=10):t.attack?.type===`barrage`?(e.arms[0].rotation.set(-1.9,0,.5),e.arms[1].rotation.set(-1.9,0,-.5),e.shards.rotation.y=n*1.6):t.attack?.type===`summon`&&(e.arms[0].rotation.set(-2.4,0,1.1),e.arms[1].rotation.set(-2.4,0,-1.1),e.model.position.y=.18+Math.sin(n*8)*.04),t.state===`charging`&&(e.model.rotation.z=-.16,e.model.position.y=.2,e.arms[1].rotation.x=.8),t.flash>0&&(e.model.rotation.z+=Math.sin(n*90)*.02)}var $=e=>document.getElementById(e),of=(e,t,n)=>Math.max(t,Math.min(n,e)),sf={overclock:`⌁`,edge:`◈`,crit:`⌖`,phase:`»`,siphon:`♨`,battery:`ϟ`,armor:`⬡`,chain:`ϟ`,volatile:`✹`,bladewave:`⌇`,afterimage:`〙`,static:`◎`,timewarp:`◷`,drone:`✧`,aftershock:`≋`,barrier:`◇`,stormfield:`☈`,phantomblade:`⟁`,emberedge:`♨`,shockcore:`ϟ`,froststep:`❄`,pyroclasm:`✹`,execution:`⌖`,surge:`↯`,guardian:`⛨`,restore:`+`},cf={ring:{name:`裂界震波`,tip:`在冲击抵达前闪避穿环`},charge:{name:`裂潮冲锋`,tip:`横向闪避，避开冲锋路径`},meteor:{name:`恒星陨落`,tip:`保持移动，离开红色落点`},beam:{name:`烬光裁决`,tip:`立即离开光束轴线`},barrage:{name:`环状弹幕`,tip:`寻找弹幕间隙，避免贴脸`},summon:{name:`主君征召`,tip:`优先清理增援，保留闪避`}},lf={uniforms:{tDiffuse:{value:null},texelSize:{value:new H(1/390,1/844)},strength:{value:.09}},vertexShader:`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform vec2 texelSize;
    uniform float strength;
    varying vec2 vUv;

    void main() {
      vec4 center = texture2D(tDiffuse, vUv);
      vec3 neighbors =
        texture2D(tDiffuse, vUv + vec2(texelSize.x, 0.0)).rgb +
        texture2D(tDiffuse, vUv - vec2(texelSize.x, 0.0)).rgb +
        texture2D(tDiffuse, vUv + vec2(0.0, texelSize.y)).rgb +
        texture2D(tDiffuse, vUv - vec2(0.0, texelSize.y)).rgb;
      vec3 detail = max(center.rgb * 4.0 - neighbors, vec3(0.0));
      gl_FragColor = vec4(clamp(center.rgb + detail * strength, 0.0, 1.0), center.a);
    }
  `},uf=class{constructor(){this.canvas=$(`game-canvas`),this.coarse=window.matchMedia(`(pointer: coarse)`).matches,this.time=0,this.uiTime=0,this.resizeScheduled=!1,this.hitStop=0,this.cinematicSlow=0,this.cameraPunch=0,this.lastHitAudioAt=0,this.lastHitImpact=-1,this.combo=0,this.comboTimer=0,this.input={moveX:0,moveZ:0,attack:!1,attackPressed:!1,dashPressed:!1,skillPressed:!1,guardPressed:!1},this.keys={},this.touchAttack=!1,this.joystick={x:0,y:0,pointer:null,cx:0,cy:0,radius:45},this.enemyRigs=new Map,this.dyingRigs=[],this.projectileRigs=new Map,this.cacheRig=null,this.bossRig=null,this.resultTimer=null,this.toastTimer=null,this.damagePool=[],this.lastHaptic=0,this.selectedProtocol=this.loadPreferredProtocol(),this.settings=this.loadSettings(),this.victoryUnlocked=zu(Iu.victory)===`true`,this.runHistory=Uu(zu(Iu.history)),this.meta=Xu(zu(Iu.meta)),this.dailyBest=this.loadDailyBest(),this.endlessBest=this.loadEndlessBest(),this.onboarded=zu(Iu.onboarded)===`true`,this.onboardingTimers=[],this.tutorial={active:!1,distance:0,move:!1,attack:!1,dash:!1,skill:!1,lastX:0,lastZ:0,complete:!1},this.dailyMode=!1,this.endlessMode=!1,this.dailyModifier=null,this.trainingMode=!1,this.runSeed=0,this.trainingRespawnTimer=0,this.challengeLink=this.loadChallengeLink(),this.lastRating=null,this.checkpointIssue=null,this.checkpoint=this.loadCheckpoint(),this.checkpointTimer=0,this.isStarting=!1,this.installPrompt=null,this.wakeLock=null,this.selectedDanger=this.settings.danger||`standard`,this.victoryUnlocked||(this.selectedDanger=`standard`),this.cameraSnap=!0,this.qualityLevel=Cd({coarse:this.coarse,dpr:window.devicePixelRatio||1,memory:Number(navigator.deviceMemory)||4,cores:Number(navigator.hardwareConcurrency)||4,minSide:Math.min(window.innerWidth,window.innerHeight)}),this.autoBaseLevel=this.qualityLevel,this.lowFpsStreak=0,this.highFpsStreak=0,this.adaptiveResolution=1,this.renderPixelRatio=1,this.rasterWidth=1,this.rasterHeight=1,this.perfTimer=0,this.perfFrames=0,this.perfHudTimer=0,this.perfHudFrames=0,this.liveFps=0,this.frameCount=0,this.audio=new Od,this.sim=new Fu({seed:1369948382}),this.bestRecord=this.loadBestRecord(),this.sim.events.onAny((e,t)=>this.onSimEvent(e,t)),this.setupRenderer(),this.setupScene(),this.setupUi(),this.applyChallengeLink(),this.updateMetaLabels(),this.updateDailyLabel(),this.updateEndlessLabel(),this.applySettings(),this.refreshDangerCards(),this.selectProtocol(this.selectedProtocol),this.selectDanger(this.selectedDanger),this.refreshCheckpointUi(),this.setupInput(),this.bindEvents(),this.updateHud(),this.audio.setMode(`menu`),this.lastFrame=performance.now(),this.renderer.setAnimationLoop(()=>this.frame()),setTimeout(()=>$(`loading-label`).classList.add(`done`),450),this.updateAudioLabels()}setupQaRoute(){let e=new URLSearchParams(window.location.search).get(`qa`);e&&setTimeout(()=>{if(e===`training`)this.startRun(this.selectedProtocol,{training:!0});else if(e===`daily`)this.startRun(this.selectedProtocol,{daily:!0});else if(e===`endless`||e===`endless5`)this.startRun(this.selectedProtocol,{endless:!0}),e===`endless5`&&this.sim.beginEndlessWave(5);else if(this.startRun(),e===`boss`||e===`boss2`)this.sim.enemies.length=0,this.sim.spawnQueue.length=0,this.sim.beginStage(Mu.length),this.sim.spawnQueue.length=0,this.sim.introTimer=0,this.sim.spawnBoss(),this.sim.boss.spawnT=0,e===`boss2`&&(this.sim.boss.hp=this.sim.boss.maxHp*.54);else if(e===`stage3`)this.sim.enemies.length=0,this.sim.spawnQueue.length=0,this.sim.beginStage(2),this.sim.introTimer=0;else if(e===`midboss`||e===`midboss2`){if(this.sim.enemies.length=0,this.sim.spawnQueue.length=0,this.sim.beginStage(3),this.sim.introTimer=0,this.sim.spawnTimer=99,this.sim.stageKills=Math.ceil(this.sim.stageTarget*.55),this.sim.updateSpawning(.01),e===`midboss2`){let e=this.sim.enemies.find(e=>e.midboss);e&&(e.spawnT=0,e.hp=e.maxHp*.49)}}else if(e===`event-well`)this.sim.enemies.length=0,this.sim.spawnQueue.length=0,this.sim.runEventRolled=!0,this.sim.beginStage(1),this.sim.introTimer=0,this.sim.triggerRandomEvent(`well`);else if(e===`event-bounty`)this.sim.enemies.length=0,this.sim.spawnQueue.length=0,this.sim.runEventRolled=!0,this.sim.beginStage(1),this.sim.introTimer=0,this.sim.triggerRandomEvent(`bounty`);else if(e===`status`){this.sim.enemies.length=0,this.sim.spawnQueue.length=0,this.sim.runEventRolled=!0,this.sim.beginStage(1),this.sim.introTimer=0,this.sim.player.upgrades.emberedge=3,this.sim.player.upgrades.shockcore=2,this.sim.player.upgrades.froststep=2,this.sim.player.upgrades.volatile=1,this.sim.player.upgrades.pyroclasm=1,this.sim.player.stats.burnChance=.84,this.sim.player.stats.burnDps=15,this.sim.player.stats.shockChance=.65,this.sim.player.stats.chillOnDash=2;for(let[e,t,n,r]of[[`hound`,-2.5,-1,`burn`],[`hound`,2.5,-1,`shock`],[`hound`,0,-3.5,`chill`]]){let i=this.sim.spawnEnemy(e,{x:t,z:n});i.spawnT=0,r===`burn`?(i.burnT=4,i.burnDps=15):r===`shock`?i.shockT=4:i.chillT=4}this.el.bossPanel.classList.add(`hidden`),this.showHint(`状态流派试验 · 灼烧 / 感电 / 迟缓`)}else if(e===`reaction`){this.sim.enemies.length=0,this.sim.spawnQueue.length=0,this.sim.hazards.length=0,this.sim.introTimer=0;let e=this.sim.spawnEnemy(`hound`,{x:this.sim.player.x,z:this.sim.player.z-2.2});e.spawnT=0,e.hp=e.maxHp=180,e.burnT=4,e.shockT=4,e.overloadCd=0;let t=this.sim.spawnEnemy(`hound`,{x:this.sim.player.x+1.5,z:this.sim.player.z-2.8});t.spawnT=0,this.sim.damageEnemy(e,1,{source:`attack`,kb:0}),this.el.bossPanel.classList.add(`hidden`),this.showHint(`元素反应试验 · 燃烧 + 感电触发超载爆发`)}else if(e===`pact`)this.sim.enemies.length=0,this.sim.spawnQueue.length=0,this.sim.cache=null,this.sim.introTimer=0,this.sim.checkStageClear();else if(e===`upgrade`)this.sim.gainXp(10);else if(e===`enemies`){this.sim.introTimer=0,this.sim.spawnQueue.length=0,this.sim.stageTarget=12;for(let[e,t,n]of[[`hound`,-2.6,-1.2],[`sentinel`,2.2,-2.5],[`bulwark`,0,-5],[`hound`,3.6,1.2]]){let r=this.sim.spawnEnemy(e,{x:t,z:n});r.spawnT=0}this.el.bossPanel.classList.add(`hidden`)}else if(e===`new-enemies`){this.sim.introTimer=0,this.sim.spawnQueue.length=0,this.sim.stageTarget=7;let e=this.sim.player.x,t=this.sim.player.z;for(let[n,r,i]of[[`mite`,e-2.2,t-1.5],[`mite`,e+2.4,t-2],[`wraith`,e-4.5,t-3.5],[`wraith`,e+4.2,t-2.8],[`weaver`,e,t-4.2]]){let e=this.sim.spawnEnemy(n,{x:r,z:i});e.spawnT=0,e.life=0}this.el.bossPanel.classList.add(`hidden`),this.showHint(`新增敌人试验 · 爆裂虫会自爆，游魂会逃逸，织法者会锁定落点`)}else if(e===`affixes`){this.sim.introTimer=0,this.sim.spawnQueue.length=0,this.sim.stageTarget=6;for(let[e,t,n]of[[`volatile`,-3,-1.5],[`frenzied`,3,-2.5],[`splitting`,0,-5]]){let r=this.sim.spawnEnemy(`hound`,{x:t,z:n,elite:!0,affix:e,hpScale:1.2});r.spawnT=0}this.el.bossPanel.classList.add(`hidden`),this.showHint(`精英词缀试验 · 炽核 / 狂化 / 裂变`)}},500)}setupRenderer(){let e=Sd(this.qualityLevel);this.renderPixelRatio=this.getRenderPixelRatio(),this.renderer=new Ol({canvas:this.canvas,antialias:!this.coarse,alpha:!1,powerPreference:`high-performance`,stencil:!1}),this.renderer.setPixelRatio(this.renderPixelRatio),this.renderer.setSize(window.innerWidth,window.innerHeight,!1),this.renderer.outputColorSpace=Ke,this.renderer.toneMapping=4,this.renderer.toneMappingExposure=1.18,this.renderer.shadowMap.enabled=e.shadows,this.renderer.shadowMap.type=1,this.renderer.setClearColor(198666,1)}setupScene(){let e=Sd(this.qualityLevel);this.scene=new En,this.scene.fog=new Tn(462868,.0145),this.camera=new Ka(52,window.innerWidth/window.innerHeight,.1,180),this.camera.position.set(0,5.5,17),this.camera.lookAt(0,1.2,7.5),this.world=new Pd(this.scene,this.renderer,this.sim.arena),this.effects=new zd(this.scene),this.playerRig=Wd(),this.scene.add(this.playerRig.root),this.composer=new Ll(this.renderer),this.composer.setPixelRatio(this.renderPixelRatio),this.renderPass=new Rl(this.scene,this.camera),this.composer.addPass(this.renderPass),this.bloom=new Bl(new H(window.innerWidth,window.innerHeight),e.bloom,.4,.74),this.composer.addPass(this.bloom),this.clarityPass=new Pl(lf),this.clarityPass.uniforms.strength.value=e.sharpness,this.composer.addPass(this.clarityPass),this.composer.addPass(new Hl),this.composer.setSize(window.innerWidth,window.innerHeight)}getRenderPixelRatio(e=window.innerWidth,t=window.innerHeight){return Td({deviceDpr:window.devicePixelRatio||1,preset:Sd(this.qualityLevel),resolutionScale:this.settings?.resolution||1,adaptiveScale:this.adaptiveResolution,width:e,height:t})}updateResolutionStatus(){if(!this.el?.qualityStatus||!this.el?.resolutionStatus)return;let e=Sd(this.qualityLevel),t=this.settings?.resolution||1,n=t<=.9?`流畅`:t>=1.1?`锐利`:`标准`;this.el.qualityStatus.textContent=`${this.settings.quality===`auto`?`自动 · `:``}${e.label} ${this.renderPixelRatio.toFixed(2)}x`,this.el.resolutionStatus.textContent=`${n} · ${this.rasterWidth}×${this.rasterHeight}`}setupUi(){this.el={start:$(`start-screen`),archiveBtn:$(`archive-btn`),metaStartBtn:$(`meta-start-btn`),dailyBtn:$(`daily-btn`),endlessBtn:$(`endless-btn`),endlessBest:$(`endless-best`),trainingBtn:$(`training-btn`),runModeBadge:$(`run-mode-badge`),challengeNote:$(`challenge-note`),emberBalance:$(`ember-balance`),installBtn:$(`install-btn`),archiveScreen:$(`archive-screen`),archiveClose:$(`archive-close`),archiveTabs:[...document.querySelectorAll(`.archive-tabs button`)],archiveHistory:$(`archive-history`),archiveBestiary:$(`archive-bestiary`),archiveMeta:$(`archive-meta`),gameUi:$(`game-ui`),startBtn:$(`start-btn`),continueBtn:$(`continue-btn`),continueSummary:$(`continue-summary`),startAudio:$(`start-audio-btn`),audio:$(`audio-btn`),pause:$(`pause-btn`),resume:$(`resume-btn`),quit:$(`quit-btn`),resetSettings:$(`reset-settings-btn`),fullscreen:$(`fullscreen-btn`),replay:$(`replay-btn`),retry:$(`retry-btn`),menu:$(`menu-btn`),pauseScreen:$(`pause-screen`),pauseRunInfo:$(`pause-run-info`),upgradeScreen:$(`upgrade-screen`),upgradeCards:$(`upgrade-cards`),upgradeKicker:$(`upgrade-kicker`),upgradeTitle:$(`upgrade-title`),upgradeSub:$(`upgrade-sub`),upgradeLevel:$(`upgrade-level`),rerollBtn:$(`reroll-btn`),rerollCount:$(`reroll-count`),skipBtn:$(`skip-btn`),skipCount:$(`skip-count`),pactScreen:$(`pact-screen`),pactCards:$(`pact-cards`),resultScreen:$(`result-screen`),playerLevel:$(`player-level`),protocolBadge:$(`protocol-badge`),protocolDetail:$(`protocol-detail`),dangerCards:[...document.querySelectorAll(`.danger-card`)],dangerDetail:$(`danger-detail`),dangerUnlockNote:$(`danger-unlock-note`),musicVolume:$(`music-volume`),musicVolumeValue:$(`music-volume-value`),sfxVolume:$(`sfx-volume`),sfxVolumeValue:$(`sfx-volume-value`),shakeToggle:$(`shake-toggle`),hapticsToggle:$(`haptics-toggle`),leftHandToggle:$(`left-hand-toggle`),controlScale:$(`control-scale`),controlScaleValue:$(`control-scale-value`),flashToggle:$(`flash-toggle`),perfToggle:$(`perf-toggle`),perfCopy:$(`perf-copy`),perfPanel:$(`perf-panel`),perfFps:$(`perf-fps`),perfFrame:$(`perf-frame`),perfDraw:$(`perf-draw`),perfRes:$(`perf-res`),perfQuality:$(`perf-quality`),perfActors:$(`perf-actors`),qualityButtons:[...document.querySelectorAll(`.quality-options:not(.resolution-options) button`)],qualityStatus:$(`quality-status`),resolutionButtons:[...document.querySelectorAll(`.resolution-options button`)],resolutionStatus:$(`resolution-status`),hpText:$(`hp-text`),hpFill:$(`hp-fill`),hpTrack:document.querySelector(`.hp-track`),xpFill:$(`xp-fill`),xpText:$(`xp-text`),surgeLine:document.querySelector(`.surge-line`),surgeFill:$(`surge-fill`),surgeValue:$(`surge-value`),stageId:$(`stage-id`),stageName:$(`stage-name`),stageTitle:$(`stage-title`),stageObjective:$(`stage-objective`),stageFill:$(`stage-fill`),stageCount:$(`stage-count`),bossPanel:$(`boss-panel`),bossName:$(`boss-name`),bossPhase:$(`boss-phase`),bossFill:$(`boss-fill`),bossHpText:$(`boss-hp-text`),bossPattern:$(`boss-pattern`),bossAlert:$(`boss-alert`),bossWarning:$(`boss-warning`),bossWarningName:$(`boss-warning-name`),bossWarningTip:$(`boss-warning-tip`),bossWarningKicker:$(`boss-warning-kicker`),bossWarningFill:$(`boss-warning-fill`),bossWarningTime:$(`boss-warning-time`),midbossPanel:$(`midboss-panel`),midbossName:$(`midboss-name`),midbossPhase:$(`midboss-phase`),midbossFill:$(`midboss-fill`),midbossPattern:$(`midboss-pattern`),midbossHpText:$(`midboss-hp-text`),targetPanel:$(`target-panel`),targetName:$(`target-name`),targetKicker:$(`target-kicker`),targetCycle:$(`target-cycle-btn`),targetFill:$(`target-fill`),reticle:$(`lock-reticle`),enemyBars:$(`enemy-bars`),combo:$(`combo-display`),comboNum:$(`combo-num`),comboRank:$(`combo-rank`),eventToast:$(`event-toast`),eventTag:$(`event-tag`),eventName:$(`event-name`),eventDesc:$(`event-desc`),stageBanner:$(`stage-banner`),bannerKicker:$(`banner-kicker`),bannerTitle:$(`banner-title`),bannerSub:$(`banner-sub`),bossIntro:$(`boss-intro`),bossIntroKicker:$(`boss-intro-kicker`),bossIntroTitle:$(`boss-intro-title`),bossIntroSub:$(`boss-intro-sub`),hint:$(`hint-toast`),hintText:$(`hint-text`),tutorialPanel:$(`tutorial-panel`),tutorialSteps:[...document.querySelectorAll(`#tutorial-steps li`)],joystickZone:$(`joystick-zone`),joystickKnob:$(`joystick-knob`),attack:$(`attack-btn`),dash:$(`dash-btn`),skill:$(`skill-btn`),guard:$(`guard-btn`),guardCd:$(`guard-cd`),skillCd:$(`skill-cd`),skillIcon:$(`skill-icon`),skillLabel:$(`skill-label`),skillCharge:$(`skill-charge`),dashCharges:$(`dash-charges`),threatMarkers:$(`threat-markers`),flash:$(`hit-flash`),damageLayer:$(`damage-number-layer`),resultKicker:$(`result-kicker`),resultTitle:$(`result-title`),resultSub:$(`result-sub`),resultTime:$(`result-time`),resultKills:$(`result-kills`),resultLevel:$(`result-level`),resultDodges:$(`result-dodges`),resultCombo:$(`result-combo`),resultOverdrive:$(`result-overdrive`),resultGrade:$(`result-grade`),resultBest:$(`result-best`),resultProtocol:$(`result-protocol`),resultDanger:$(`result-danger`),resultEvents:$(`result-events`),resultEmbers:$(`result-embers`),resultEmberTotal:$(`result-ember-total`),shareBtn:$(`share-btn`),resultChallenge:$(`result-challenge`),resultUpgrades:$(`result-upgrade-list`),rotateHint:$(`rotate-hint`),challengeCodeBtn:$(`challenge-code-btn`),challengeCodePanel:$(`challenge-code-panel`),challengeCodeInput:$(`challenge-code-input`),challengeCodeApply:$(`challenge-code-apply`),challengeCodeClose:$(`challenge-code-close`),themeMeta:document.querySelector(`meta[name="theme-color"]`),protocolCards:[...document.querySelectorAll(`.protocol-card`)]},this.enemyBarMap=new Map,this.threatNodes=Array.from({length:6},()=>{let e=document.createElement(`div`);return e.className=`threat-marker hidden`,e.innerHTML=`<i></i><span></span>`,this.el.threatMarkers.appendChild(e),{node:e,arrow:e.querySelector(`i`),label:e.querySelector(`span`)}})}setupInput(){let e=this.el.joystickZone,t=this.el.joystickKnob,n=e=>{let n=e.clientX-this.joystick.cx,r=e.clientY-this.joystick.cy,i=Math.hypot(n,r),a=this.joystick.radius,o=i>a?a/i:1,s=n*o,c=r*o,l=s/a,u=c/a;this.joystick.x=Math.abs(l)<.1?0:l,this.joystick.y=Math.abs(u)<.1?0:u,t.style.transform=`translate(calc(-50% + ${s}px), calc(-50% + ${c}px))`},r=()=>{this.joystick.pointer=null,this.joystick.x=0,this.joystick.y=0,t.style.transform=`translate(-50%, -50%)`,t.classList.remove(`active`)};e.addEventListener(`pointerdown`,r=>{if(this.sim.state!==`playing`||this.joystick.pointer!==null)return;r.preventDefault();let i=e.getBoundingClientRect();this.joystick.cx=i.left+i.width/2,this.joystick.cy=i.top+i.height/2,this.joystick.radius=i.width*.32,this.joystick.pointer=r.pointerId,t.classList.add(`active`),e.setPointerCapture(r.pointerId),n(r)}),e.addEventListener(`pointermove`,e=>{e.pointerId===this.joystick.pointer&&(e.preventDefault(),n(e))}),e.addEventListener(`pointerup`,r),e.addEventListener(`pointercancel`,r),e.addEventListener(`lostpointercapture`,r);let i=e=>{this.sim.state===`playing`&&(e.preventDefault(),this.touchAttack=!0,this.input.attackPressed=!0,this.el.attack.classList.add(`pressed`),this.el.attack.setPointerCapture?.(e.pointerId),this.audio.play(`ui`))},a=()=>{this.touchAttack=!1,this.el.attack.classList.remove(`pressed`)};this.el.attack.addEventListener(`pointerdown`,i),this.el.attack.addEventListener(`pointerup`,a),this.el.attack.addEventListener(`pointercancel`,a),this.el.attack.addEventListener(`lostpointercapture`,a),this.el.attack.addEventListener(`contextmenu`,e=>e.preventDefault()),this.el.attack.addEventListener(`click`,e=>e.preventDefault());let o=(e,t)=>{let n=null;e.addEventListener(`pointerdown`,r=>{this.sim.state===`playing`&&(r.preventDefault(),n=r.pointerId,e.setPointerCapture?.(r.pointerId),e.classList.add(`pressed`),t(),this.audio.play(`ui`))});let r=t=>{(t?.pointerId==null||t.pointerId===n)&&(n=null,e.classList.remove(`pressed`))};e.addEventListener(`pointerup`,r),e.addEventListener(`pointercancel`,r),e.addEventListener(`lostpointercapture`,r),e.addEventListener(`contextmenu`,e=>e.preventDefault()),e.addEventListener(`click`,e=>e.preventDefault())};o(this.el.dash,()=>{this.input.dashPressed=!0}),o(this.el.skill,()=>{this.input.skillPressed=!0}),o(this.el.guard,()=>{this.input.guardPressed=!0}),this.el.targetCycle.addEventListener(`click`,e=>{e.preventDefault(),e.stopPropagation(),this.cycleLockedTarget()}),window.addEventListener(`keydown`,e=>{if(e.repeat)return;let t=e.key.toLowerCase();this.el.archiveScreen.classList.contains(`hidden`)?(this.keys[t]=!0,t===`j`&&(this.input.attackPressed=!0),(t===`k`||t===` `)&&(this.input.dashPressed=!0),t===`l`&&(this.input.skillPressed=!0),t===`u`&&(this.input.guardPressed=!0),t===`tab`&&(e.preventDefault(),this.cycleLockedTarget()),(t===`p`||t===`escape`)&&(this.sim.state===`playing`?this.pauseGame():this.sim.state===`paused`&&this.resumeGame()),[` `,`arrowup`,`arrowdown`,`arrowleft`,`arrowright`].includes(t)&&e.preventDefault()):t===`escape`&&this.closeArchive()}),window.addEventListener(`keyup`,e=>{this.keys[e.key.toLowerCase()]=!1}),window.addEventListener(`blur`,()=>{this.clearHeldInput(),this.sim.state===`playing`&&this.pauseGame()}),document.addEventListener(`visibilitychange`,()=>{document.hidden&&this.sim.state===`playing`&&this.pauseGame(),document.hidden?this.audio.suspend?.():(this.audio.resume?.(),this.sim.state===`playing`&&this.requestWakeLock())}),window.addEventListener(`contextmenu`,e=>{e.target.closest(`.touch-layer`)&&e.preventDefault()})}bindEvents(){for(let e of this.el.protocolCards)e.addEventListener(`click`,()=>this.selectProtocol(e.dataset.protocol));for(let e of this.el.dangerCards)e.addEventListener(`click`,()=>this.selectDanger(e.dataset.danger));this.el.archiveBtn.addEventListener(`click`,()=>this.openArchive()),this.el.metaStartBtn.addEventListener(`click`,()=>this.openArchive(`meta`)),this.el.dailyBtn.addEventListener(`click`,()=>this.startRun(this.selectedProtocol,{daily:!0})),this.el.endlessBtn.addEventListener(`click`,()=>this.startRun(this.selectedProtocol,{endless:!0})),this.el.trainingBtn.addEventListener(`click`,()=>this.startRun(this.selectedProtocol,{training:!0})),this.el.challengeCodeBtn.addEventListener(`click`,()=>{this.el.challengeCodePanel.classList.remove(`hidden`),this.el.challengeCodeInput.focus()}),this.el.challengeCodeClose.addEventListener(`click`,()=>{this.el.challengeCodePanel.classList.add(`hidden`)}),this.el.challengeCodeApply.addEventListener(`click`,()=>this.loadChallengeCode()),this.el.challengeCodeInput.addEventListener(`keydown`,e=>{e.key===`Enter`&&this.loadChallengeCode(),e.key===`Escape`&&this.el.challengeCodePanel.classList.add(`hidden`)}),this.el.installBtn.addEventListener(`click`,async()=>{this.installPrompt&&(this.installPrompt.prompt(),await this.installPrompt.userChoice,this.installPrompt=null,this.el.installBtn.classList.add(`hidden`))}),this.el.archiveClose.addEventListener(`click`,()=>this.closeArchive());for(let e of this.el.archiveTabs)e.addEventListener(`click`,()=>this.setArchiveTab(e.dataset.tab));this.el.startBtn.addEventListener(`click`,()=>this.startPrimaryRun()),this.el.continueBtn.addEventListener(`click`,()=>this.resumeCheckpoint()),this.el.startAudio.addEventListener(`click`,e=>{e.stopPropagation(),this.audio.init(),this.audio.setEnabled(!this.audio.enabled),this.updateAudioLabels(),this.audio.play(`ui`)}),this.el.audio.addEventListener(`click`,()=>{this.audio.init(),this.audio.setEnabled(!this.audio.enabled),this.updateAudioLabels(),this.audio.play(`ui`)}),this.el.musicVolume.addEventListener(`input`,()=>{this.settings.music=Number(this.el.musicVolume.value)/100,this.audio.setGains(this.settings.music,this.settings.sfx),this.syncSettingsUi(),this.persistSettings()}),this.el.sfxVolume.addEventListener(`input`,()=>{this.settings.sfx=Number(this.el.sfxVolume.value)/100,this.audio.setGains(this.settings.music,this.settings.sfx),this.audio.play(`ui`),this.syncSettingsUi(),this.persistSettings()}),this.el.shakeToggle.addEventListener(`click`,()=>{this.settings.shake=!this.settings.shake,this.syncSettingsUi(),this.persistSettings()}),this.el.hapticsToggle.addEventListener(`click`,()=>{this.settings.haptics=!this.settings.haptics,this.syncSettingsUi(),this.persistSettings()}),this.el.leftHandToggle.addEventListener(`click`,()=>{this.settings.leftHanded=!this.settings.leftHanded,this.syncSettingsUi(),this.persistSettings()}),this.el.flashToggle.addEventListener(`click`,()=>{this.settings.reducedFlash=!this.settings.reducedFlash,this.syncSettingsUi(),this.persistSettings()}),this.el.controlScale.addEventListener(`input`,()=>{this.settings.controlScale=of(Number(this.el.controlScale.value)/100,.85,1.15),this.syncSettingsUi(),this.persistSettings()}),this.el.perfToggle.addEventListener(`click`,()=>{this.settings.perf=!this.settings.perf,this.syncSettingsUi(),this.settings.perf&&this.renderPerfPanel(),this.persistSettings(),this.audio.play(`ui`)}),this.el.perfCopy.addEventListener(`click`,()=>this.copyPerfReport());for(let e of this.el.qualityButtons)e.addEventListener(`click`,()=>this.setQuality(e.dataset.quality));for(let e of this.el.resolutionButtons)e.addEventListener(`click`,()=>this.setResolution(Number(e.dataset.resolution)));this.el.rerollBtn.addEventListener(`click`,()=>{this.sim.rerollUpgrades()&&(this.audio.play(`ui`),this.showUpgrade())}),this.el.skipBtn.addEventListener(`click`,()=>{this.sim.skipUpgrade()&&(this.audio.play(`ui`),this.sim.state===`upgrade`?this.showUpgrade():this.el.upgradeScreen.classList.add(`hidden`),this.updateHud())}),this.el.pause.addEventListener(`click`,()=>this.pauseGame()),this.el.resume.addEventListener(`click`,()=>this.resumeGame()),this.el.quit.addEventListener(`click`,()=>this.returnToMenu()),this.el.resetSettings.addEventListener(`click`,()=>this.resetSettings()),this.el.fullscreen.addEventListener(`click`,()=>this.toggleFullscreen()),this.el.replay.addEventListener(`click`,()=>this.startRun(this.sim.protocol?.id||this.selectedProtocol,{daily:this.dailyMode,endless:this.endlessMode})),this.el.retry.addEventListener(`click`,()=>this.startRun(this.sim.protocol?.id||this.selectedProtocol,{seed:this.runSeed,dangerId:this.sim.danger?.id||this.selectedDanger,daily:this.dailyMode,endless:this.endlessMode})),this.el.shareBtn.addEventListener(`click`,()=>this.shareRun()),this.el.resultChallenge.addEventListener(`click`,async()=>{this.lastChallengeCode&&(await this.copyText(this.lastChallengeCode)?this.showHint(`挑战码已复制`):this.showHint(`挑战码：${this.lastChallengeCode}`))}),this.el.menu.addEventListener(`click`,()=>this.returnToMenu()),window.addEventListener(`resize`,()=>this.onResize()),window.visualViewport&&(window.visualViewport.addEventListener(`resize`,()=>this.onResize()),window.visualViewport.addEventListener(`scroll`,()=>this.onResize())),this.onResize(),window.addEventListener(`beforeunload`,()=>this.saveCheckpoint(`unload`)),window.addEventListener(`pagehide`,()=>this.saveCheckpoint(`pagehide`)),window.addEventListener(`beforeinstallprompt`,e=>{e.preventDefault(),this.installPrompt=e,this.el.installBtn.classList.remove(`hidden`)}),window.addEventListener(`appinstalled`,()=>{this.installPrompt=null,this.el.installBtn.classList.add(`hidden`)})}selectProtocol(e){let t=vu.find(t=>t.id===e);if(t){this.selectedProtocol=e,Bu(Iu.protocol,e);for(let t of this.el.protocolCards){let n=t.dataset.protocol===e;t.classList.toggle(`selected`,n),t.setAttribute(`aria-pressed`,n?`true`:`false`)}this.el.protocolDetail.textContent=t.desc}}selectDanger(e){let t=xu.find(t=>t.id===e);if(t&&(t.id===`standard`||this.victoryUnlocked)){this.selectedDanger=e,this.settings.danger=e,this.persistSettings();for(let t of this.el.dangerCards){let n=t.dataset.danger===e;t.classList.toggle(`selected`,n),t.setAttribute(`aria-pressed`,n?`true`:`false`)}this.el.dangerDetail.textContent=t.desc}}refreshDangerCards(){for(let e of this.el.dangerCards){let t=e.dataset.danger!==`standard`&&!this.victoryUnlocked;e.classList.toggle(`locked`,t),e.disabled=t,e.title=t?`完成一次标准协议后解锁`:``}this.el.dangerUnlockNote.textContent=this.victoryUnlocked?`已解锁全部协议`:`通关一次解锁`}openArchive(e=`history`){this.renderRunHistory(),this.renderBestiary(),this.renderMeta(),this.setArchiveTab(e),this.el.archiveScreen.classList.remove(`hidden`)}closeArchive(){this.el.archiveScreen.classList.add(`hidden`)}setArchiveTab(e){let t=[`history`,`bestiary`,`meta`].includes(e)?e:`history`;for(let e of this.el.archiveTabs){let n=e.dataset.tab===t;e.classList.toggle(`selected`,n),e.setAttribute(`aria-selected`,n?`true`:`false`)}this.el.archiveHistory.classList.toggle(`hidden`,t!==`history`),this.el.archiveBestiary.classList.toggle(`hidden`,t!==`bestiary`),this.el.archiveMeta.classList.toggle(`hidden`,t!==`meta`)}renderRunHistory(){if(this.el.archiveHistory.innerHTML=``,this.runHistory.length===0){this.el.archiveHistory.innerHTML=`<div class="archive-empty">还没有战斗记录。完成一局后，这里会保留最近 5 次战绩。</div>`;return}let e=document.createElement(`div`);e.className=`history-list`;for(let t of this.runHistory){let n=document.createElement(`article`);n.className=`history-row${t.victory?``:` lost`}`;let r=document.createElement(`span`);r.className=`history-grade`,r.textContent=t.grade;let i=document.createElement(`div`),a=document.createElement(`div`);a.className=`history-result`,a.textContent=t.victory?`裂隙已净化`:`余烬熄灭`;let o=document.createElement(`div`);o.className=`history-meta`;let s=new Date(t.timestamp);o.textContent=`${Number.isFinite(s.getTime())?`${String(s.getMonth()+1).padStart(2,`0`)}-${String(s.getDate()).padStart(2,`0`)} ${String(s.getHours()).padStart(2,`0`)}:${String(s.getMinutes()).padStart(2,`0`)}`:`--`} · ${t.mode===`daily`?`每日`:t.mode===`training`?`训练`:t.mode===`endless`?`深潜`:`标准`} · ${t.protocol} · ${t.danger} · ${this.formatTime(t.time)}`,i.append(a,o);let c=document.createElement(`div`);c.className=`history-stats`,c.textContent=`击破 ${t.kills} · LV ${String(t.level).padStart(2,`0`)} · 连击 ${t.maxCombo}${t.mode===`endless`&&t.wave>0?` · 第 ${t.wave} 波`:``}${t.reactions?` · 反应 ${t.reactions}`:``}`;let l=document.createElement(`div`);l.className=`history-score`,l.textContent=String(t.score),n.append(r,i,c,l),e.appendChild(n)}this.el.archiveHistory.appendChild(e)}renderBestiary(){if(!(this.el.archiveBestiary.childElementCount>0))for(let e of Vu){let t=document.createElement(`article`);t.className=`bestiary-card`,t.style.setProperty(`--entry-color`,e.color);let n=document.createElement(`div`);n.className=`bestiary-top`;let r=document.createElement(`strong`);r.textContent=e.name;let i=document.createElement(`small`);i.textContent=`${e.role} · 威胁 ${e.threat}`,n.append(r,i);let a=document.createElement(`p`);a.innerHTML=`<b>预警：</b>`,a.append(e.warning);let o=document.createElement(`em`);o.textContent=`应对：${e.counter}`,t.append(n,a,o),this.el.archiveBestiary.appendChild(t)}}renderMeta(){this.updateMetaLabels(),this.el.archiveMeta.innerHTML=``;let e=document.createElement(`div`);e.className=`meta-balance`;let t=document.createElement(`div`);t.innerHTML=`<span>EMBER ENGRAVING</span><strong>余烬铭刻</strong>`;let n=document.createElement(`b`);n.className=`mono`,n.textContent=`◇ ${this.meta.embers}`,e.append(t,n);let r=document.createElement(`p`);r.textContent=`每局结算都会获得余烬。铭刻永久生效，并在每一局新战斗开始时应用。`,e.appendChild(r),this.el.archiveMeta.appendChild(e);let i=document.createElement(`div`);i.className=`meta-grid`;for(let e of Gu){let t=this.meta.nodes[e.id]||0,n=Zu(e.id,t),r=t>=e.max,a=Object.entries(e.requires||{}).find(([e,t])=>(this.meta.nodes[e]||0)<t),o=!a,s=!r&&this.meta.embers>=n,c=document.createElement(`article`);c.className=`meta-card${o?``:` locked`}`;let l=document.createElement(`div`);l.className=`meta-card-top`;let u=document.createElement(`div`);u.innerHTML=`<small>${e.tag}</small><strong>${e.name}</strong>`;let d=document.createElement(`em`);d.textContent=`${t} / ${e.max}`,l.append(u,d);let f=document.createElement(`p`);f.textContent=e.desc;let p=document.createElement(`button`);p.type=`button`,p.className=`meta-buy`,p.disabled=r||!s||!o,p.textContent=r?`已铭刻至上限`:o?`铭刻 ◇ ${n}`:`需要「${Gu.find(e=>e.id===a[0])?.name||a[0]}」`,p.addEventListener(`click`,()=>{let t=Qu(this.meta,e.id);t.ok&&(this.meta=t.meta,Bu(Iu.meta,JSON.stringify(this.meta)),this.audio.init(),this.audio.play(`pickup`),this.renderMeta())}),c.append(l,f,p),i.appendChild(c)}this.el.archiveMeta.appendChild(i)}updateMetaLabels(){this.el?.emberBalance&&(this.el.emberBalance.textContent=String(this.meta.embers))}loadDailyBest(){try{let e=JSON.parse(zu(Iu.daily)||`null`),t=td();if(e&&e.date===t)return{date:t,score:Math.max(0,Math.round(Number(e.score)||0)),grade:typeof e.grade==`string`?e.grade.slice(0,2):`--`}}catch{}return{date:td(),score:0,grade:`--`}}updateDailyLabel(){if(!this.el?.dailyBtn)return;let e=ad();this.el.dailyBtn.title=`${e.name} · ${e.desc}`,this.el.dailyBtn.textContent=this.dailyBest.score>0?`每日裂隙 · ${this.dailyBest.grade} ${this.dailyBest.score}`:`每日裂隙 · ${e.name}`}loadEndlessBest(){try{let e=JSON.parse(zu(Iu.endless)||`null`);if(e&&typeof e==`object`)return{wave:Math.max(0,Math.round(Number(e.wave)||0)),score:Math.max(0,Math.round(Number(e.score)||0)),grade:typeof e.grade==`string`?e.grade.slice(0,2):`--`}}catch{}return{wave:0,score:0,grade:`--`}}updateEndlessLabel(){if(!this.el?.endlessBtn)return;let e=this.endlessBest?.wave||0;this.el.endlessBtn.title=e>0?`深渊回廊 · 最佳第 ${e} 波`:`进入深渊回廊`,this.el.endlessBest&&(this.el.endlessBest.textContent=String(e))}loadPreferredProtocol(){let e=zu(Iu.protocol);return vu.some(t=>t.id===e)?e:`blade`}loadCheckpoint(){try{let e=JSON.parse(zu(Iu.checkpoint)||`null`),t=md(e,1);return t.ok?e:(t.reason!==`empty`&&(this.checkpointIssue=gd(t.reason),Bu(Iu.checkpoint,``)),null)}catch{return this.checkpointIssue=gd(`payload`),Bu(Iu.checkpoint,``),null}}saveCheckpoint(e=`auto`){if(!this.trainingMode)try{let t=this.sim.serializeRun();if(!t)return;t.mode={daily:this.dailyMode,endless:this.endlessMode,modifier:this.dailyModifier?.id||null},t.runSeed=this.runSeed,t.savedAt=Date.now(),t.reason=e,this.checkpoint=t,Bu(Iu.checkpoint,JSON.stringify(t)),this.refreshCheckpointUi()}catch{this.checkpointIssue=`无法写入中途存档；本局仍可继续游玩`}}clearCheckpoint(){this.checkpoint=null,Bu(Iu.checkpoint,``),this.refreshCheckpointUi()}refreshCheckpointUi(){let e=this.checkpoint&&this.checkpoint.version===1;this.el.continueBtn.classList.toggle(`hidden`,!e),e&&(this.el.continueSummary.textContent=hd(this.checkpoint,e=>this.formatTime(e)))}resumeCheckpoint(){let e=this.loadCheckpoint();e?this.startRun(e.protocolId||this.selectedProtocol,{resumeSnapshot:e,keepCheckpoint:!0}):(this.clearCheckpoint(),this.showHint(this.checkpointIssue||`没有可恢复的战斗`))}loadSettings(){let e={music:.7,sfx:.78,shake:!window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,haptics:!0,leftHanded:!1,controlScale:1,reducedFlash:!1,perf:!1,quality:`auto`,resolution:1,danger:`standard`};try{let t=JSON.parse(zu(Iu.settings)||`null`);if(!t||typeof t!=`object`)return e;let n=(e,t)=>{let n=Number(e);return Number.isFinite(n)?of(n,0,1):t};return{...e,...t,music:n(t.music,e.music),sfx:n(t.sfx,e.sfx),leftHanded:!!t.leftHanded,controlScale:of(Number(t.controlScale)||1,.85,1.15),resolution:of(Number(t.resolution)||1,.85,1.18),reducedFlash:!!t.reducedFlash}}catch{return e}}persistSettings(){Bu(Iu.settings,JSON.stringify(this.settings))}resetSettings(){this.settings={music:.7,sfx:.78,shake:!window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,haptics:!0,leftHanded:!1,controlScale:1,reducedFlash:!1,perf:!1,quality:`auto`,resolution:1,danger:this.settings?.danger||`standard`},this.persistSettings(),this.applySettings(),this.showHint(`已恢复声音、触控与画质默认设置`),this.audio.play(`ui`)}async toggleFullscreen(){try{if(document.fullscreenElement){await document.exitFullscreen();return}await document.documentElement.requestFullscreen?.({navigationUI:`hide`}),await screen.orientation?.lock?.(`landscape`).catch(()=>{})}catch{this.showHint(`当前浏览器不允许全屏，请使用浏览器菜单进入全屏`)}}async requestWakeLock(){if(`wakeLock`in navigator&&!this.wakeLock)try{this.wakeLock=await navigator.wakeLock.request(`screen`),this.wakeLock.addEventListener(`release`,()=>{this.wakeLock=null})}catch{this.wakeLock=null}}releaseWakeLock(){(this.wakeLock?.release?.())?.catch?.(()=>{}),this.wakeLock=null}applySettings(){this.audio.setGains(this.settings.music,this.settings.sfx),this.setQuality(this.settings.quality,!1),this.syncSettingsUi()}syncSettingsUi(){this.el.musicVolume.value=String(Math.round(this.settings.music*100)),this.el.musicVolumeValue.textContent=String(Math.round(this.settings.music*100)),this.el.sfxVolume.value=String(Math.round(this.settings.sfx*100)),this.el.sfxVolumeValue.textContent=String(Math.round(this.settings.sfx*100)),this.el.shakeToggle.textContent=this.settings.shake?`开启`:`关闭`,this.el.shakeToggle.setAttribute(`aria-pressed`,this.settings.shake?`true`:`false`),this.el.hapticsToggle.textContent=this.settings.haptics?`开启`:`关闭`,this.el.hapticsToggle.setAttribute(`aria-pressed`,this.settings.haptics?`true`:`false`),this.el.leftHandToggle.textContent=this.settings.leftHanded?`开启`:`关闭`,this.el.leftHandToggle.setAttribute(`aria-pressed`,this.settings.leftHanded?`true`:`false`),this.el.controlScale.value=String(Math.round(this.settings.controlScale*100)),this.el.controlScaleValue.textContent=`${Math.round(this.settings.controlScale*100)}%`,this.el.flashToggle.textContent=this.settings.reducedFlash?`开启`:`关闭`,this.el.flashToggle.setAttribute(`aria-pressed`,this.settings.reducedFlash?`true`:`false`),this.el.gameUi.classList.toggle(`left-handed`,this.settings.leftHanded),this.el.gameUi.classList.toggle(`reduce-flash`,this.settings.reducedFlash),this.el.gameUi.style.setProperty(`--control-scale`,String(this.settings.controlScale)),this.effects&&(this.effects.reduceFlash=this.settings.reducedFlash),this.el.perfToggle.textContent=this.settings.perf?`开启`:`关闭`,this.el.perfToggle.setAttribute(`aria-pressed`,this.settings.perf?`true`:`false`),this.el.perfPanel.classList.toggle(`hidden`,!this.settings.perf),this.el.perfCopy.classList.toggle(`hidden`,!this.settings.perf);for(let e of this.el.qualityButtons)e.setAttribute(`aria-pressed`,e.dataset.quality===this.settings.quality?`true`:`false`);for(let e of this.el.resolutionButtons)e.setAttribute(`aria-pressed`,Math.abs(Number(e.dataset.resolution)-this.settings.resolution)<.01?`true`:`false`);this.updateResolutionStatus()}setQuality(e,t=!0){[`low`,`balanced`,`high`,`auto`].includes(e)&&(this.settings.quality=e,this.lowFpsStreak=0,this.highFpsStreak=0,this.adaptiveResolution=1,e===`auto`?this.setQualityLevel(this.autoBaseLevel):this.setQualityLevel(e===`high`?2:+(e===`balanced`)),t&&this.persistSettings(),this.syncSettingsUi())}setQualityLevel(e){this.qualityLevel=of(e,0,2);let t=Sd(this.qualityLevel);this.bloom.strength=t.bloom,this.renderer.shadowMap.enabled=t.shadows,this.effects.particleScale=t.particleScale,this.clarityPass&&(this.clarityPass.uniforms.strength.value=t.sharpness),this.composer?this.applyResize():this.onResize()}setResolution(e,t=!0){this.settings.resolution=of(Number(e)||1,.85,1.18),this.composer?this.applyResize():this.onResize(),t&&this.persistSettings(),this.syncSettingsUi()}loadChallengeLink(){let e=new URLSearchParams(window.location.search);if(!e.has(`seed`))return null;let t=Number(e.get(`seed`));if(!Number.isFinite(t))return null;let n=[`blade`,`wraith`,`warden`].includes(e.get(`protocol`))?e.get(`protocol`):`blade`,r=[`standard`,`rush`,`frenzy`,`void`].includes(e.get(`danger`))?e.get(`danger`):`standard`,i=e.get(`mode`)===`endless`?`endless`:`campaign`;return{seed:t>>>0,protocol:n,danger:r,mode:i}}applyChallengeLink(){if(!this.challengeLink)return;this.selectProtocol(this.challengeLink.protocol),(this.challengeLink.danger===`standard`||this.victoryUnlocked)&&this.selectDanger(this.challengeLink.danger);let e=this.challengeLink.danger===`standard`||this.victoryUnlocked?this.challengeLink.danger:`standard`,t=vu.find(e=>e.id===this.challengeLink.protocol)?.short||`裂锋`,n=xu.find(t=>t.id===e)?.short||`标准`,r=e===this.challengeLink.danger?``:` · 危险协议未解锁，按标准运行`,i=this.challengeLink.mode===`endless`?`深渊回廊`:`标准战役`;this.el.challengeNote.textContent=`${i}链接已载入 · 种子 ${this.challengeLink.seed} · ${t}/${n}${r} · 点击开始进入同一局`,this.el.challengeNote.classList.remove(`hidden`)}loadChallengeCode(){let e=ld(this.el.challengeCodeInput.value);e?(this.el.challengeCodeInput.classList.remove(`invalid`),this.challengeLink=e,this.applyChallengeLink(),this.el.challengeCodePanel.classList.add(`hidden`),this.showHint(`挑战码已载入 · 种子 ${e.seed}`)):(this.el.challengeCodeInput.classList.add(`invalid`),this.showHint(`挑战码无效，请检查是否完整复制`))}startPrimaryRun(){if(!this.challengeLink){this.startRun();return}let e=this.challengeLink.danger===`standard`||this.victoryUnlocked?this.challengeLink.danger:`standard`;this.startRun(this.challengeLink.protocol,{seed:this.challengeLink.seed,dangerId:e,endless:this.challengeLink.mode===`endless`})}async shareRun(){if(!this.lastRating)return;let e=this.sim.endless,t=e?null:cd({seed:this.runSeed,protocol:this.sim.protocol?.id||`blade`,danger:this.sim.danger?.id||`standard`}),n=new URL(window.location.href);n.search=``,e&&n.searchParams.set(`mode`,`endless`),n.searchParams.set(`seed`,String(this.runSeed)),n.searchParams.set(`protocol`,this.sim.protocol?.id||`blade`),n.searchParams.set(`danger`,this.sim.danger?.id||`standard`);let r=[`烬隙：刃潮 · ${this.lastRating.grade} ${this.lastRating.score}`,e?`深渊回廊 · 第 ${this.sim.endlessWave} 波 · ${this.formatTime(this.sim.gameTime)} · 击破 ${this.sim.player.kills}`:`${this.formatTime(this.sim.gameTime)} · 击破 ${this.sim.player.kills} · ${this.sim.protocol?.name||`裂锋协议`}`,...t?[`挑战码：${t}`]:[],`挑战链接：${n.toString()}`].join(`
`);try{navigator.share?await navigator.share({title:`烬隙：刃潮`,text:r,url:n.toString()}):await this.copyText(r)?this.showHint(`战绩与挑战码已复制`):this.showHint(`当前浏览器不允许分享或复制`)}catch(e){e?.name!==`AbortError`&&(await this.copyText(r)?this.showHint(`战绩与挑战码已复制`):this.showHint(`当前浏览器不允许分享或复制`))}}startRun(e=this.selectedProtocol,t={}){if(this.isStarting)return;this.isStarting=!0,this.audio.init(),this.audio.setEnabled(this.audio.enabled),this.audio.play(`stage`),this.requestWakeLock(),this.el.start.classList.add(`hidden`),this.el.archiveScreen.classList.add(`hidden`),this.el.gameUi.classList.remove(`hidden`),this.el.pauseScreen.classList.add(`hidden`),this.el.upgradeScreen.classList.add(`hidden`),this.el.resultScreen.classList.add(`hidden`),this.el.resultScreen.classList.remove(`lost`),this.el.bossPanel.classList.add(`hidden`),this.el.bossPanel.classList.remove(`burning`,`shocked`,`chilled`),this.el.bossIntro.classList.add(`hidden`),this.el.bossAlert.classList.add(`hidden`),this.el.bossWarning.classList.add(`hidden`),this.el.gameUi.classList.remove(`boss-phase-two`),this.el.stageBanner.classList.add(`hidden`),this.el.eventToast.classList.add(`hidden`),this.el.eventToast.style.animation=``,this.el.rotateHint.classList.add(`hidden`),this.el.hint.classList.remove(`fade`),this.clearCombatVisuals(),this.clearOnboardingTimers(),this.dailyMode=t.resumeSnapshot?!!t.resumeSnapshot.mode?.daily:!!t.daily,this.endlessMode=t.resumeSnapshot?!!t.resumeSnapshot.mode?.endless:!!t.endless,this.endlessMode&&(this.dailyMode=!1),this.dailyModifier=this.dailyMode&&id.find(e=>e.id===t.resumeSnapshot?.mode?.modifier)||null,this.trainingMode=!!t.training&&!this.endlessMode,t.resumeSnapshot&&(this.runSeed=Number(t.resumeSnapshot.runSeed)||0),this.el.runModeBadge.classList.add(`hidden`);let n=!1;if(t.resumeSnapshot)try{n=this.sim.restoreRun(t.resumeSnapshot)}catch{n=!1,this.checkpointIssue=`中途存档无法恢复，已开始一局新战斗`}if(n&&this.dailyMode&&(this.dailyBest=this.loadDailyBest(),this.updateDailyLabel(),this.el.runModeBadge.textContent=`每日裂隙 · ${this.dailyModifier?.name||td()}`,this.el.runModeBadge.classList.remove(`training`),this.el.runModeBadge.classList.remove(`hidden`)),n&&this.endlessMode&&(this.endlessBest=this.loadEndlessBest(),this.updateEndlessLabel(),this.el.runModeBadge.textContent=`深渊回廊 · 第 ${this.sim.endlessWave} 波`,this.el.runModeBadge.classList.remove(`training`),this.el.runModeBadge.classList.remove(`hidden`)),n||(this.clearCheckpoint(),this.runSeed=t.seed==null?this.dailyMode?rd():Math.random()*4294967295>>>0:Number(t.seed)>>>0,this.sim.start(this.runSeed,e,t.dangerId||this.selectedDanger,{endless:this.endlessMode}),this.sim.sandbox=this.trainingMode,$u(this.sim,this.meta),this.dailyMode?(this.dailyModifier=ad(),this.dailyModifier.apply(this.sim),this.dailyBest=this.loadDailyBest(),this.updateDailyLabel(),this.el.runModeBadge.textContent=`每日裂隙 · ${this.dailyModifier.name}`,this.el.runModeBadge.classList.remove(`training`),this.el.runModeBadge.classList.remove(`hidden`)):this.trainingMode?(this.el.runModeBadge.textContent=`训练场 · 无死亡`,this.el.runModeBadge.classList.add(`training`),this.el.runModeBadge.classList.remove(`hidden`),this.setupTraining()):this.endlessMode&&(this.el.runModeBadge.textContent=`深渊回廊 · 第 ${this.sim.endlessWave} 波`,this.el.runModeBadge.classList.remove(`training`),this.el.runModeBadge.classList.remove(`hidden`))),this.world.rebuildObstacles(),this.world.setStage(this.sim.stageIndex,this.sim.stage?.theme||null),this.audio.setMode(this.sim.boss?`boss`:`combat`),this.el.pactScreen.classList.add(`hidden`),this.el.tutorialPanel.classList.add(`hidden`),this.cameraSnap=!0,this.combo=0,this.comboTimer=0,this.hitStop=0,this.cinematicSlow=0,this.cameraPunch=0,this.lastHitAudioAt=0,this.lastHitImpact=-1,this.checkpointTimer=0,this.updateHud(),this.isStarting=!1,setTimeout(()=>{this.sim.state===`playing`&&this.isPortrait()&&this.el.rotateHint.classList.remove(`hidden`),setTimeout(()=>this.el.rotateHint.classList.add(`hidden`),5200)},900),n){this.showHint(`战斗中断点已恢复 · ${this.sim.stage?.title||`烬隙`} · 继续推进`),this.sim.state===`upgrade`&&this.showUpgrade(),this.sim.state===`pact`&&this.showPact(this.sim.pactOffers,this.sim.stage),t.keepCheckpoint&&this.refreshCheckpointUi();return}if(this.checkpointIssue){this.showHint(this.checkpointIssue),this.checkpointIssue=null,this.isStarting=!1;return}if(this.trainingMode){this.showHint(`训练场 · 闪避、弹反和技能无消耗压力，可在暂停中返回标题`);return}let r=Mu[0].hint;this.showHint(this.endlessMode?`深渊回廊 · 每波结束三选一强化 · 当前第 ${this.sim.endlessWave} 波`:this.dailyMode?`每日裂隙 · 固定种子挑战 · ${r}`:`${this.sim.protocol?.short||`裂锋`}协议已接入 · ${r}`),this.startTutorial(),this.saveCheckpoint(`run-start`),this.isStarting=!1}setupTraining(){this.sim.enemies.length=0,this.sim.spawnQueue=[],this.sim.stageTarget=999,this.sim.introTimer=0,this.sim.godMode=!0,this.trainingRespawnTimer=0,this.spawnTrainingWave(),this.clearCheckpoint()}spawnTrainingWave(){let e=this.sim.player;for(let[t,n,r]of[[`hound`,-3,-2.5],[`sentinel`,3.2,-3.8],[`bulwark`,0,-5.2],[`mite`,-2.4,1.4],[`wraith`,4.2,.8]]){let i=this.sim.spawnEnemy(t,{x:e.x+n,z:e.z+r});i&&(i.spawnT=0)}this.showHint(`训练场 · 敌人会轮换重生，可练习闪避、完美弹反与超载`)}returnToMenu(){this.saveCheckpoint(`menu`),this.sim.reset(),this.releaseWakeLock(),this.sim.state=`menu`,this.dailyMode=!1,this.endlessMode=!1,this.trainingMode=!1,this.el.runModeBadge.classList.add(`hidden`),this.clearHeldInput(),this.clearOnboardingTimers(),this.clearCombatVisuals(),this.audio.setMode(`menu`),this.el.pauseScreen.classList.add(`hidden`),this.el.upgradeScreen.classList.add(`hidden`),this.el.resultScreen.classList.add(`hidden`),this.el.gameUi.classList.add(`hidden`),this.el.archiveScreen.classList.add(`hidden`),this.el.start.classList.remove(`hidden`),this.el.bossPanel.classList.add(`hidden`),this.el.bossPanel.classList.remove(`burning`,`shocked`,`chilled`),this.el.bossIntro.classList.add(`hidden`),this.el.bossAlert.classList.add(`hidden`),this.el.bossWarning.classList.add(`hidden`),this.el.gameUi.classList.remove(`boss-phase-two`),this.el.stageBanner.classList.add(`hidden`),this.el.eventToast.classList.add(`hidden`),this.el.rotateHint.classList.add(`hidden`),this.combo=0,this.comboTimer=0,this.cinematicSlow=0,this.cameraSnap=!0,this.world.rebuildObstacles(),this.world.setStage(0),this.el.themeMeta?.setAttribute(`content`,`#071014`),this.clearEnemyBars()}pauseGame(){this.sim.state===`playing`&&(this.sim.pause(),this.releaseWakeLock(),this.saveCheckpoint(`pause`),this.audio.setMode(`menu`),this.audio.play(`ui`),this.clearHeldInput(),this.syncSettingsUi(),this.el.rotateHint.classList.add(`hidden`),this.el.pauseRunInfo.textContent=[this.trainingMode?`训练场`:this.dailyMode?`每日裂隙 · ${this.dailyModifier?.name||`今日协议`}`:`标准战斗`,this.sim.stage?.title||`烬隙`,this.formatTime(this.sim.gameTime),`种子 ${this.runSeed}`].join(` · `),this.el.pauseScreen.classList.remove(`hidden`))}resumeGame(){this.sim.state===`paused`&&(this.sim.resume(),this.audio.resume(),this.requestWakeLock(),this.audio.setMode(this.sim.boss?`boss`:`combat`),this.audio.play(`ui`),this.el.pauseScreen.classList.add(`hidden`))}clearHeldInput(){this.keys={},this.touchAttack=!1,this.joystick.x=0,this.joystick.y=0,this.joystick.pointer=null,this.el.joystickKnob.style.transform=`translate(-50%, -50%)`,this.el.attack.classList.remove(`pressed`),this.el.dash.classList.remove(`pressed`),this.el.skill.classList.remove(`pressed`),this.el.guard.classList.remove(`pressed`)}startTutorial(){let e=this.tutorial;e.active=!1,e.distance=0,e.move=!1,e.attack=!1,e.dash=!1,e.skill=!1,e.complete=!1,this.el.tutorialPanel.classList.add(`hidden`),this.el.tutorialPanel.classList.remove(`complete`);for(let e of this.el.tutorialSteps)e.classList.remove(`done`),e.querySelector(`i`).textContent=`○`;this.onboarded||this.trainingMode||new URLSearchParams(window.location.search).has(`qa`)||(e.active=!0,e.lastX=this.sim.player.x,e.lastZ=this.sim.player.z,this.el.tutorialPanel.classList.remove(`hidden`))}markTutorial(e){this.tutorial.active&&!this.tutorial[e]&&(this.tutorial[e]=!0,this.renderTutorial())}renderTutorial(){let e=this.tutorial;if(e.active){for(let t of this.el.tutorialSteps){let n=!!e[t.dataset.step];t.classList.toggle(`done`,n),t.querySelector(`i`).textContent=n?`◆`:`○`}e.complete||(e.complete=e.move&&e.attack&&e.dash&&e.skill,e.complete&&(this.el.tutorialPanel.classList.add(`complete`),this.onboarded=!0,Bu(Iu.onboarded,`true`),this.showHint(`四步已掌握 · 点目标卡 ⇄ 或按 Tab 可手动切换锁定`),setTimeout(()=>{this.tutorial.complete&&this.el.tutorialPanel.classList.add(`hidden`)},1800)))}}updateTutorial(){let e=this.tutorial;if(!e.active||this.sim.state!==`playing`)return;let t=this.sim.player;e.distance+=Math.hypot(t.x-e.lastX,t.z-e.lastZ),e.lastX=t.x,e.lastZ=t.z,e.distance>=6&&(e.move=!0),t.damageDone>0&&(e.attack=!0),this.renderTutorial()}clearOnboardingTimers(){for(let e of this.onboardingTimers||[])clearTimeout(e);this.onboardingTimers&&(this.onboardingTimers.length=0)}clearCombatVisuals(){for(let[,e]of this.enemyRigs)this.scene.remove(e.root),this.disposeRig(e.root);this.enemyRigs.clear();for(let e of this.dyingRigs)this.scene.remove(e.rig.root),this.disposeRig(e.rig.root);this.dyingRigs.length=0,this.bossRig&&(this.scene.remove(this.bossRig.root),this.disposeRig(this.bossRig.root),this.bossRig=null),this.cacheRig&&(this.scene.remove(this.cacheRig.group),this.disposeRig(this.cacheRig.group,!0),this.cacheRig=null);for(let[,e]of this.projectileRigs)this.scene.remove(e.root),this.disposeRig(e.root,!0);this.projectileRigs.clear(),this.effects.clear(),this.clearEnemyBars(),this.clearThreatMarkers()}disposeRig(e,t=!1){e?.traverse?.(e=>{if(e.geometry?.dispose?.(),!t||!e.material)return;let n=Array.isArray(e.material)?e.material:[e.material];for(let e of n)e.map?.dispose?.(),e.dispose?.()})}onResize(){this.resizeScheduled||(this.resizeScheduled=!0,requestAnimationFrame(()=>{this.resizeScheduled=!1,this.applyResize()}))}applyResize(){let e=window.visualViewport,t=Math.round(e?.width||window.innerWidth),n=Math.round(e?.height||window.innerHeight);document.documentElement.style.setProperty(`--app-height`,`${n}px`),this.renderPixelRatio=this.getRenderPixelRatio(t,n),this.rasterWidth=Math.max(1,Math.round(t*this.renderPixelRatio)),this.rasterHeight=Math.max(1,Math.round(n*this.renderPixelRatio)),this.camera.aspect=t/n,this.camera.updateProjectionMatrix(),this.renderer.setPixelRatio(this.renderPixelRatio),this.renderer.setSize(t,n,!1),this.composer&&(this.composer.setPixelRatio(this.renderPixelRatio),this.composer.setSize(t,n)),this.clarityPass&&this.clarityPass.uniforms.texelSize.value.set(1/this.rasterWidth,1/this.rasterHeight),this.updateResolutionStatus()}isPortrait(){return window.innerHeight>window.innerWidth*1.06}frame(){if(document.hidden){this.lastFrame=performance.now();return}let e=performance.now(),t=of((e-this.lastFrame)/1e3,.001,.05);this.lastFrame=e,this.time+=t,this.cameraPunch=Math.max(0,this.cameraPunch-t*2.8),this.frameCount++;let n=this.input.attackPressed;this.input.moveX=this.joystick.x+(this.keys.d||this.keys.arrowright?1:0)-(this.keys.a||this.keys.arrowleft?1:0),this.input.moveZ=this.joystick.y+(this.keys.s||this.keys.arrowdown?1:0)-(this.keys.w||this.keys.arrowup?1:0);let r=Math.hypot(this.input.moveX,this.input.moveZ);if(r>1&&(this.input.moveX/=r,this.input.moveZ/=r),this.input.attack=n||this.touchAttack||!!this.keys.j,this.sim.state===`playing`){let e=t;this.cinematicSlow>0&&(this.cinematicSlow=Math.max(0,this.cinematicSlow-t),e*=.34),this.hitStop>0?(this.hitStop-=t,this.sim.update(e*.08,this.input)):this.sim.update(e,this.input)}this.trainingMode&&this.sim.state===`playing`&&(this.sim.enemies.length===0?(this.trainingRespawnTimer+=t,this.trainingRespawnTimer>=1.2&&(this.trainingRespawnTimer=0,this.spawnTrainingWave())):this.trainingRespawnTimer=0),this.input.attackPressed=!1,this.input.dashPressed=!1,this.input.skillPressed=!1,this.input.guardPressed=!1,this.comboTimer=Math.max(0,this.comboTimer-t),this.comboTimer<=0&&this.combo>0&&(this.combo=0,this.el.combo.classList.remove(`visible`)),this.syncEnemies(t),this.syncBoss(),this.syncCache(t),this.syncProjectiles(t),this.effects.syncHazards(this.sim.hazards,this.sim.playerHazards,this.sim.shockwaves),this.effects.update(t),this.world.update(t,this.time,this.sim.player,this.sim.boss),Gd(this.playerRig,this.sim.player,this.sim,this.time,t),this.updateDyingRigs(t),this.updateCamera(t),this.updateEnemyBarProjection(),this.audio.update(t),this.uiTime+=t,this.uiTime>=.055&&(this.uiTime=0,this.updateHud(),this.updateThreatMarkers()),this.sim.state===`playing`&&!this.trainingMode?(this.checkpointTimer+=t,this.checkpointTimer>=8&&(this.checkpointTimer=0,this.saveCheckpoint(`auto`))):this.checkpointTimer=0,this.updatePerf(t),this.composer.render(),this.frameCount===3&&$(`loading-label`).classList.add(`done`)}syncEnemies(e){let t=new Set;for(let e of this.sim.enemies){t.add(e.id);let n=this.enemyRigs.get(e.id);n||(n=Yd(e.kind,e.elite),n.root.position.set(e.x,0,e.z),this.scene.add(n.root),this.enemyRigs.set(e.id,n)),nf(n,e,this.time)}for(let[e,n]of this.enemyRigs)t.has(e)||(this.enemyRigs.delete(e),this.dyingRigs.push({rig:n,life:.55,max:.55}))}syncBoss(){this.sim.boss&&!this.bossRig&&(this.bossRig=rf(),this.scene.add(this.bossRig.root),this.bossRig.root.position.set(this.sim.boss.x,0,this.sim.boss.z)),this.bossRig&&(this.sim.boss&&!this.sim.boss.dead?af(this.bossRig,this.sim.boss,this.time):this.sim.state===`victory`&&this.sim.boss?.dead&&(this.bossRig.root.rotation.z+=.004,this.bossRig.root.position.y=Math.max(-4,this.bossRig.root.position.y-.012)))}syncProjectiles(e){let t=new Set(this.sim.projectiles);for(let[e,n]of this.projectileRigs)t.has(e)||(this.scene.remove(n.root),this.disposeRig(n.root,!0),this.projectileRigs.delete(e));for(let t of this.sim.projectiles){let n=this.projectileRigs.get(t);if(!n){let e=new G;if(t.kind===`bladewave`){let n=new q(new Zi(.6,1.35,20,1,-1.1,2.2),new Qr({color:t.color,transparent:!0,opacity:.8,side:2,depthWrite:!1,blending:2}));n.rotation.x=-Math.PI/2,n.rotation.z=Math.PI/2,e.add(n)}else{let n=new q(new Yi(.23,0),new Qr({color:t.color})),r=new q(new Qi(.42,8,6),new Qr({color:t.color,transparent:!0,opacity:.16,depthWrite:!1,blending:2}));e.add(n,r)}e.position.set(t.x,t.kind===`bladewave`?.35:1.1,t.z),this.scene.add(e),n={root:e},this.projectileRigs.set(t,n)}n.root.position.x=t.x,n.root.position.z=t.z,n.root.rotation.y=Math.atan2(t.vx,t.vz),n.root.rotation.x+=e*4}}syncCache(e){if(this.sim.cache?.alive&&!this.cacheRig){let e=new G,t=this.sim.cache.kind===`well`,n=new q(new Yi(.44,0),new ua({color:2243898,metalness:.6,roughness:.25,emissive:t?16757086:3137740,emissiveIntensity:1.7}));n.position.y=1.15,n.castShadow=!0,e.add(n);let r=new Qr({color:t?16765066:7536614,transparent:!0,opacity:.7,depthWrite:!1,blending:2}),i=new q(new $i(.83,.025,4,32),r);i.position.y=1.15,i.rotation.x=Math.PI/2,e.add(i);let a=new q(new $i(1.12,.015,4,32),r);a.position.y=1.15,a.rotation.set(Math.PI/2,.4,.2),e.add(a);let o=new q(new Zi(1.02,1.46,36),new Qr({color:t?16763257:7403490,transparent:!0,opacity:.28,depthWrite:!1,blending:2,side:2}));o.rotation.x=-Math.PI/2,o.position.y=.06,e.add(o);let s=new q(new Ki(.04,.35,4.2,6,1,!0),new Qr({color:6288861,transparent:!0,opacity:.08,side:2,depthWrite:!1,blending:2}));s.position.y=2.4,e.add(s),e.position.set(this.sim.cache.x,0,this.sim.cache.z),this.scene.add(e),this.cacheRig={group:e,core:n,ring:i,ring2:a,halo:o}}if(this.cacheRig){if(!this.sim.cache?.alive)this.scene.remove(this.cacheRig.group),this.disposeRig(this.cacheRig.group,!0),this.cacheRig=null;else{let e=this.time;this.cacheRig.core.rotation.y=e*1.15,this.cacheRig.core.rotation.x=e*.35,this.cacheRig.core.position.y=1.15+Math.sin(e*2.1)*.13,this.cacheRig.ring.rotation.z=e*.9,this.cacheRig.ring2.rotation.z=-e*.55,this.cacheRig.halo.material.opacity=.18+Math.sin(e*2.5)*.08,this.cacheRig.halo.scale.setScalar(1+Math.sin(e*1.8)*.06)}}}updateDyingRigs(e){for(let t=this.dyingRigs.length-1;t>=0;t--){let n=this.dyingRigs[t];n.life-=e;let r=of(1-n.life/n.max,0,1);n.rig.root.position.y=-r*1.1,n.rig.root.rotation.z=r*.65,Math.max(.01,1-r*.8),n.rig.root.scale.setScalar(Math.max(.01,1-r*.8)),n.life<=0&&(this.scene.remove(n.rig.root),this.disposeRig(n.rig.root),this.dyingRigs.splice(t,1))}}updateCamera(e){let t=this.isPortrait();if(this.sim.state===`menu`||this.el.start.classList.contains(`hidden`)===!1){let n=this.sim.player,r=this.time*.1+.4,i=t?9.2:9.8,a=new U(n.x,1.25,n.z),o=new U(n.x+Math.sin(r)*i,4.7+Math.sin(this.time*.17)*.35,n.z+Math.cos(r)*i);this.camera.position.lerp(o,this.cameraSnap?1:1-Math.exp(-e*2.1)),this.camera.lookAt(a)}else{let n=this.sim.player,r=this.sim.boss,i=r&&!r.dead&&r.phase===2&&(r.attack||r.state===`charging`),a=t?15.3:11.5,o=t?11.6:8.2,s=of(n.vx*.09,-1.1,1.1),c=of(n.vz*.07,-.8,.8),l=i?of((r.x-n.x)*.16,-1.8,1.8):0,u=i?of((r.z-n.z)*.1,-1.6,1.6):0,d=new U(n.x+s+l,o+(r?.6:0)+Math.sin(this.time*.55)*.05,n.z+a+c+u+(r?1.2:0)),f=this.cameraSnap?1:1-Math.exp(-e*5.8);this.camera.position.lerp(d,f);let p=new U(n.x+s*.55+l*.65,1.05,n.z-(t?2.2:1.7)+c*.2+u*.65);this.camera.lookAt(p)}this.cameraSnap=!1;let n=52+(this.settings?.shake?this.cameraPunch:0)*2.4;Math.abs(this.camera.fov-n)>.01&&(this.camera.fov+=(n-this.camera.fov)*Math.min(1,e*10),this.camera.updateProjectionMatrix());let r=this.settings?.shake?this.sim.shake:0;r>.015&&(this.camera.position.x+=Math.sin(this.time*91)*r*.18,this.camera.position.y+=Math.cos(this.time*73)*r*.12),this.updateOccluders()}updateOccluders(){let e=this.sim.player;for(let t of this.world.obstacleRigs){let n=t.o,r=this.camera.position.x-e.x,i=this.camera.position.z-e.z,a=n.x-e.x,o=n.z-e.z,s=of((a*r+o*i)/(r*r+i*i||1),0,1),c=e.x+r*s,l=e.z+i*s,u=s>.05&&s<.98&&Math.hypot(n.x-c,n.z-l)<n.r+1.6,d=Math.hypot(n.x-this.camera.position.x,n.z-this.camera.position.z)<3;t.group.visible=n.h>.01&&!u&&!d}}cycleLockedTarget(){if(this.sim.state!==`playing`)return!1;let e=this.sim.cycleTarget(12.5,!0);return e?(this.audio.play(`ui`),this.haptic(10),this.showHint(`已手动锁定 · ${e.name||`烬隙主君`}`),this.updateHud(),!0):(this.showHint(`附近没有可锁定的目标`),!1)}updateHud(){if(this.el.gameUi.classList.contains(`hidden`))return;let e=this.sim.player;this.el.gameUi.dataset.time=this.sim.gameTime.toFixed(2),this.el.gameUi.dataset.state=this.sim.state,this.updateTutorial(),this.el.protocolBadge.textContent=this.sim.protocol?.code||`EDGE`,this.el.protocolBadge.title=this.sim.protocol?.name||`裂锋协议`;let t=of(e.hp/e.maxHp*100,0,100);this.el.hpFill.style.width=`${t}%`,this.el.hpText.textContent=`${Math.ceil(e.hp)} / ${Math.ceil(e.maxHp)}`,this.el.hpTrack.classList.toggle(`low`,t<30),this.el.gameUi.classList.toggle(`low-hp`,t<30&&this.sim.state===`playing`),this.el.playerLevel.textContent=String(e.level).padStart(2,`0`),this.el.xpFill.style.width=`${of(e.xp/Math.max(1,nu(e.level))*100,0,100)}%`,this.el.xpText.textContent=`${Math.floor(e.xp)} XP`;let n=of(e.overdrive/Math.max(1,e.overdriveMax)*100,0,100),r=e.overdrive>=e.overdriveMax-.01;this.el.surgeFill.style.width=`${n}%`,this.el.surgeValue.textContent=r?`超载`:`${Math.floor(n)}%`,this.el.surgeLine.classList.toggle(`ready`,r);let i=this.sim.stage;if(i){if(this.el.stageId.textContent=i.id,this.el.stageName.textContent=i.isBoss?`终局`:i.name,this.el.stageTitle.textContent=i.title,this.el.stageObjective.textContent=i.objective,i.isBoss&&this.sim.boss){let e=this.sim.boss.hp/this.sim.boss.maxHp;this.el.stageFill.style.width=`${e*100}%`,this.el.stageCount.textContent=`${Math.ceil(e*100)}%`}else this.el.stageFill.style.width=`${of(this.sim.stageKills/Math.max(1,this.sim.stageTarget)*100,0,100)}%`,this.el.stageCount.textContent=`${this.sim.stageKills} / ${this.sim.stageTarget}`}let a=Math.max(0,e.skillCd),o=8.5*e.stats.skillCdMul,s=of(a/Math.max(o,.01),0,1);this.el.skill.style.setProperty(`--cd`,`${s*360}deg`),this.el.skill.style.setProperty(`--surge`,`${n*3.6}deg`),this.el.skill.classList.toggle(`cooling`,a>.03),this.el.skill.classList.toggle(`ready`,r||a<=.03),this.el.skill.classList.toggle(`overdrive-ready`,r),this.el.skillLabel.textContent=r?`超载`:`裂界`,this.el.skillIcon.textContent=r?`✹`:`✦`,this.el.skillCharge.textContent=r?`FULL`:`充 ${Math.floor(n)}%`,this.el.skillCd.textContent=r?`爆发`:a>.03?`${a.toFixed(1)}s`:`就绪`,this.el.skill.dataset.charge=String(Math.floor(n)),this.el.skill.dataset.cooldown=a.toFixed(2),this.el.skill.setAttribute(`aria-label`,`${r?`裂隙超载`:`裂界跃击`}，${a>.03?`冷却 ${a.toFixed(1)} 秒`:`冷却就绪`}，超载充能 ${Math.floor(n)}%`);let c=Math.max(0,e.parry?.cooldown||0);this.el.guard.classList.toggle(`cooling`,c>.03),this.el.guard.classList.toggle(`ready`,c<=.03),this.el.guardCd.textContent=c>.03?c.toFixed(1):`就绪`,this.el.guard.setAttribute(`aria-label`,`余烬弹反，${c>.03?`冷却 ${c.toFixed(1)} 秒`:`就绪`}`),this.el.comboNum.textContent=String(this.combo);let l=this.combo>=20?`S`:this.combo>=10?`A`:this.combo>=5?`B`:`C`;this.el.comboRank.textContent=`${l} · 连击`;let u=e.dash.max;this.el.dashCharges.childElementCount!==u&&(this.el.dashCharges.innerHTML=Array.from({length:u},()=>`<i></i>`).join(``)),[...this.el.dashCharges.children].forEach((t,n)=>{t.style.opacity=n<e.dash.charges?`1`:`0.18`,t.style.boxShadow=n<e.dash.charges?`0 0 5px var(--teal)`:`none`});let d=this.sim.boss;if(this.el.bossPanel.classList.toggle(`hidden`,!d||d.dead),d&&!d.dead){let e=d.phase===2;this.el.bossPanel.classList.toggle(`burning`,d.burnT>0),this.el.bossPanel.classList.toggle(`shocked`,d.shockT>0),this.el.bossPanel.classList.toggle(`chilled`,d.chillT>0);let t=!!(d.attack||d.state===`charging`),n=d.attack?Math.max(0,d.attack.telegraph-d.attack.t):0;if(this.el.gameUi.classList.toggle(`boss-phase-two`,e),this.el.bossAlert.classList.toggle(`hidden`,!t),this.el.bossWarning.classList.toggle(`hidden`,!t),t){let t=d.attack?cf[d.attack.type]||{name:`危险协议`,tip:`保持移动并准备闪避`}:cf.charge;this.el.bossWarningName.textContent=t.name,this.el.bossWarningTip.textContent=t.tip,this.el.bossWarningKicker.textContent=e?`PHASE II // INCOMING`:`PHASE I // INCOMING`;let r=d.attack?of(1-n/Math.max(.01,d.attack.telegraph),0,1):1;this.el.bossWarningFill.style.width=`${r*100}%`,this.el.bossWarningTime.textContent=d.attack?n.toFixed(1):`NOW`}this.el.bossFill.style.width=`${of(d.hp/d.maxHp*100,0,100)}%`,this.el.bossPhase.textContent=e?`PHASE II`:`PHASE I`,this.el.bossHpText.textContent=`${Math.ceil(d.hp)} / ${d.maxHp}`;let r={ring:`裂隙震波 · 跳跃或闪避`,charge:`追猎彗星 · 横向闪避`,meteor:`星坠弹幕 · 保持移动`,beam:`余烬光束 · 离开光路`,barrage:`环状弹幕 · 寻找缺口`,summon:`唤骸仪式 · 清理增援`};this.el.bossPattern.textContent=d.attack?`${r[d.attack.type]||`攻击预警`}${e?` · ${n.toFixed(1)}s`:``}`:d.state===`charging`?`冲锋执行 · 立即闪避`:e?`狂暴协议`:`正在锁定`}else this.el.gameUi.classList.remove(`boss-phase-two`),this.el.bossAlert.classList.add(`hidden`),this.el.bossWarning.classList.add(`hidden`);let f=this.sim.enemies.find(e=>e.midboss&&!e.dead);if(this.el.midbossPanel.classList.toggle(`hidden`,!f),f){let e=f.bossPhase===2,t={slam:`裂地重砸 · 离开红圈`,charge:`铁颚冲锋 · 横向闪避`,volley:`火线封锁 · 连续落点`,midSlam:`重砸落地 · 冲击扩散`,midCharge:`冲锋执行 · 立即闪避`,midVolley:`火线点燃 · 离开落点`,midPhase:`狂暴协议 · 场地震爆`};this.el.midbossPanel.classList.toggle(`phase-two`,e),this.el.midbossName.textContent=f.name,this.el.midbossPhase.textContent=e?`PHASE II`:`PHASE I`,this.el.midbossFill.style.width=`${of(f.hp/f.maxHp*100,0,100)}%`,this.el.midbossHpText.textContent=`${Math.ceil(f.hp)} / ${f.maxHp}`,this.el.midbossPattern.textContent=f.midbossMove&&f.state===`midTelegraph`?t[f.midbossMove]||`攻击预警`:t[f.state]||(f.state===`chase`?`正在逼近`:`监军警戒`)}let p=this.sim.manualFocusT>0&&this.sim.manualFocusId!=null,m=this.sim.pickTarget(p?12.5:7.5,!0);if(m&&!m.dead){this.el.targetPanel.classList.remove(`hidden`),this.el.targetPanel.classList.toggle(`manual`,p),this.el.targetName.textContent=m.name||`烬隙主君`;let e=Math.hypot(m.x-this.sim.player.x,m.z-this.sim.player.z),t=[m.burnT>0?`灼烧`:``,m.shockT>0?`感电`:``,m.chillT>0?`迟缓`:``].filter(Boolean);this.el.targetKicker.textContent=`${p?`MANUAL LOCK`:`AUTO LOCK`} · ${e.toFixed(1)}m${t.length?` · ${t.join(`/`)}`:``}`,this.el.targetFill.style.width=`${of(m.hp/m.maxHp*100,0,100)}%`;let n=this.projectWorld(m.x,m.isBoss?4.7:m.height*1.12+.8,m.z);n&&n.visible?(this.el.reticle.classList.remove(`hidden`),this.el.reticle.style.left=`${n.x}px`,this.el.reticle.style.top=`${n.y}px`):this.el.reticle.classList.add(`hidden`)}else this.el.targetPanel.classList.add(`hidden`),this.el.targetPanel.classList.remove(`manual`),this.el.reticle.classList.add(`hidden`)}updateEnemyBarProjection(){if(this.el.gameUi.classList.contains(`hidden`))return;let e=new Set;for(let t of this.sim.enemies){e.add(t.id);let n=this.enemyBarMap.get(t.id);if(!n){let e=document.createElement(`div`);e.className=`enemy-bar${t.elite?` elite`:``}${t.midboss?` midboss`:``}`,e.innerHTML=`<strong></strong><div class="mini-track"><i></i></div>`,this.el.enemyBars.appendChild(e),n={el:e,name:e.querySelector(`strong`),fill:e.querySelector(`i`),ratio:-1},this.enemyBarMap.set(t.id,n)}n.name.textContent!==t.name&&(n.name.textContent=t.name),n.el.classList.toggle(`burning`,t.burnT>0),n.el.classList.toggle(`shocked`,t.shockT>0),n.el.classList.toggle(`chilled`,t.chillT>0);let r=of(t.hp/t.maxHp,0,1);Math.abs(n.ratio-r)>.002&&(n.fill.style.width=`${r*100}%`,n.ratio=r);let i=this.projectWorld(t.x,t.height*1.13+.7,t.z);i&&i.visible?(n.el.style.display=`block`,n.el.style.left=`${i.x}px`,n.el.style.top=`${i.y}px`,n.el.style.opacity=`1`):n.el.style.display=`none`}for(let[t,n]of this.enemyBarMap)e.has(t)||(n.el.remove(),this.enemyBarMap.delete(t))}clearEnemyBars(){for(let[,e]of this.enemyBarMap||[])e.el.remove();this.enemyBarMap&&this.enemyBarMap.clear(),this.el?.enemyBars&&(this.el.enemyBars.innerHTML=``)}clearThreatMarkers(){for(let e of this.threatNodes||[])e.node.classList.add(`hidden`)}updateThreatMarkers(){if(!this.threatNodes||this.el.gameUi.classList.contains(`hidden`)||this.sim.state!==`playing`){this.clearThreatMarkers();return}let e=[],t={hound:`扑击`,sentinel:`射击`,bulwark:`震地`,midboss:`监军震地`,mite:`自爆`,wraith:`游魂`,weaver:`织法`};for(let n of this.sim.enemies){if(n.spawnT>0||n.dead||n.state!==`telegraph`&&n.state!==`fuse`)continue;let r=n.midboss?{slam:`监军重砸`,charge:`监军冲锋`,volley:`监军火线`}[n.midbossMove]||`监军攻击`:t[n.kind]||`攻击`;e.push({x:n.x,z:n.z,y:1.2,label:r,elite:n.elite})}let n=this.sim.boss;n&&!n.dead&&(n.attack||n.state===`charging`)&&e.push({x:n.x,z:n.z,y:2.4,label:n.state===`charging`?`冲锋`:{ring:`震波`,charge:`冲锋`,meteor:`星坠`,beam:`光束`,barrage:`弹幕`,summon:`召唤`}[n.attack?.type]||`危险`,boss:!0});let r=window.innerWidth,i=window.innerHeight,a=r*.5,o=i*.5,s={left:48,right:r-48,top:92,bottom:i-(this.isPortrait()?172:126)},c=0;for(let t of e){if(c>=this.threatNodes.length)break;let e=this.projectWorld(t.x,t.y,t.z);if(e.visible)continue;let n=new U(t.x,t.y,t.z).project(this.camera),r=e.x-a,i=e.y-o;n.z>=1&&(r*=-1,i*=-1),Math.hypot(r,i)<.01&&(i=1);let l=Math.atan2(i,r),u=Math.cos(l),d=Math.sin(l),f=Math.abs(u)>1e-4?(u>0?s.right-a:s.left-a)/u:1/0,p=Math.abs(d)>1e-4?(d>0?s.bottom-o:s.top-o)/d:1/0,m=Math.min(f,p),h=this.threatNodes[c++];h.node.classList.remove(`hidden`),h.node.classList.toggle(`boss`,!!t.boss),h.node.classList.toggle(`elite`,!!t.elite),h.node.style.left=`${a+u*m}px`,h.node.style.top=`${o+d*m}px`,h.arrow.style.transform=`rotate(${l}rad)`,h.label.textContent=t.label}for(let e=c;e<this.threatNodes.length;e++)this.threatNodes[e].node.classList.add(`hidden`)}projectWorld(e,t,n){let r=new U(e,t,n);r.project(this.camera);let i=r.z<1&&r.x>-1.12&&r.x<1.12&&r.y>-1.12&&r.y<1.12;return{x:(r.x*.5+.5)*window.innerWidth,y:(-r.y*.5+.5)*window.innerHeight,visible:i}}onSimEvent(e,t){switch(t){case`attackWindup`:this.audio.play(`swing`,{combo:e.combo});break;case`attackStrike`:this.effects.slash(e.x,e.z,e.facing,e.combo,e.arc,e.range),this.markTutorial(`attack`);break;case`hitStop`:this.hitStop=Math.max(this.hitStop,e.duration);break;case`enemyHit`:{if(e.dot){this.spawnDamageNumber(e);break}this.effects.hitSpark(e.x,e.y||1.2,e.z,e.crit?16760939:16763040,e.crit,e.impact);let t=e.impact===`heavy`?2:e.impact===`light`?0:1,n=performance.now();(n-this.lastHitAudioAt>34||t>this.lastHitImpact)&&(this.audio.play(e.shielded?`shield`:`hit`,{crit:e.crit,impact:e.impact,kind:e.kind,isBoss:e.isBoss}),this.lastHitAudioAt=n,this.lastHitImpact=t),this.combo=this.sim.player.combo,this.comboTimer=1.85,this.el.combo.classList.add(`visible`),this.el.combo.classList.remove(`pop`),this.el.combo.offsetWidth,this.el.combo.classList.add(`pop`),this.el.comboNum.textContent=String(this.combo),this.spawnDamageNumber(e),this.haptic(8);break}case`enemySpawn`:{let t=e.enemy,n=Tu[t?.affix];t?.elite&&n&&this.showHint(`精英词缀 · ${n.name} · ${n.counter}`);break}case`eliteEnrage`:this.effects.ringPulse(e.x,e.z,16727618,.6,3.4,.45),this.effects.burst(e.x,1.1,e.z,16741200,26,7,.12),this.audio.play(`alarm`),this.haptic(26),this.showHint(`精英进入狂化 · 追击速度与攻击节奏提升`);break;case`midbossSpawn`:this.effects.ringPulse(e.enemy.x,e.enemy.z,16736830,.9,5.4,.7),this.effects.burst(e.enemy.x,1.6,e.enemy.z,16747868,44,9,.16),this.audio.play(`boss`),this.haptic(40),this.showHint(`中场首领出现 · ${e.enemy.name} · 击破后继续推进`);break;case`midbossPhase`:this.showBossIntro(`PHASE II // WARDEN BREAK`,`裂潮监军 · 铁颚`,`护甲崩解 · 火线与援军已上线`,2200,!0),this.effects.ringPulse(e.x,e.z,16724298,1,8.2,.8),this.effects.burst(e.x,1.7,e.z,16743252,42,9,.18),this.audio.play(`bossWarning`),this.cinematicSlow=Math.max(this.cinematicSlow,.16),this.shake=Math.max(this.shake,.55),this.haptic(48);break;case`midbossAttack`:this.effects.ringPulse(e.x,e.z,16741448,.3,e.type===`slam`?5:2.4,.38),this.audio.play(e.type===`volley`?`alarm`:`boss`),this.haptic(22);break;case`midbossVolley`:this.effects.warningRing(e.targetX,e.targetZ,2.4,.5,16735052),this.showHint(`监军火线封锁 · 连续落点会追向当前位置`);break;case`midbossSummon`:this.effects.ringPulse(e.x,e.z,16749406,.5,5.2,.55),this.showHint(`监军召来哨兵 · 优先打断远程火力`);break;case`midbossDefeat`:this.effects.skillImpact(e.x,e.z,5.5),this.effects.ringPulse(e.x,e.z,16761994,.5,7.8,.7),this.audio.play(`levelUp`),this.showHint(`裂潮监军已击破 · 生命 +18 · 强化刷新 +1`),this.haptic(32);break;case`affixTrigger`:{let t=e.type===`splitting`?12024831:16736830;this.effects.burst(e.x,1,e.z,t,30,7,.12),this.effects.ringPulse(e.x,e.z,t,.5,3.2,.42),this.audio.play(e.type===`splitting`?`summon`:`explosion`),this.showHint(`精英词缀触发 · ${e.name}`);break}case`enemyKill`:this.effects.burst(e.x,1,e.z,e.elite?16757852:8781801,e.elite?38:24,e.elite?8:4.8,.12),this.effects.ringPulse(e.x,e.z,e.elite?16754763:6881254,.3,e.elite?4:2.4,.35),e.elite&&(this.audio.play(`explosion`),this.showHint(`精英已击破 · 获得稀有强化`));break;case`enemyStatus`:{let t={burn:16747084,shock:8379647,chill:11073023}[e.type]||10485736;this.effects.ringPulse(e.x,e.z,t,.18,.75,.28),this.effects.burst(e.x,1,e.z,t,8,2.8,.06);break}case`pyroclasm`:this.effects.explosion(e.x,e.z,e.radius||2.6,16741448),this.audio.play(`explosion`);break;case`playerHurt`:this.audio.play(`hurt`),this.combo=0,this.el.combo.classList.remove(`visible`),this.el.flash.classList.remove(`active`),this.el.flash.offsetWidth,this.el.flash.classList.add(`active`),this.haptic(28);break;case`dash`:this.markTutorial(`dash`),this.audio.play(`dash`),this.effects.ringPulse(e.x,e.z,6619108,.2,1.5,.26);break;case`dashTrail`:this.effects.dashTrail(e.x,e.z,e.facing);break;case`dashBlocked`:this.effects.burst(e.x,1.1,e.z,7471079,16,3.6,.08);break;case`perfectDodge`:this.effects.flash(e.x,1.2,e.z,16777215,3.2,.3),this.effects.ringPulse(e.x,e.z,16777215,.3,3.4,.4),this.audio.play(`perfect`),this.cinematicSlow=Math.max(this.cinematicSlow,.24),this.showHint(`完美闪避 · 时间凝滞`);break;case`parryStart`:this.effects.ringPulse(e.x,e.z,16768155,.24,1.6,.28),this.audio.play(`shield`);break;case`parry`:e.perfect?(this.effects.flash(e.x,1.2,e.z,16773832,4.2,.34),this.effects.ringPulse(e.x,e.z,16763001,.35,4.2,.45),this.audio.play(`perfect`),this.cinematicSlow=Math.max(this.cinematicSlow,.16),this.haptic(36),this.showHint(`完美弹反 · 反击 ${e.struck} 个目标`)):(this.effects.ringPulse(e.x,e.z,16751206,.25,2.2,.28),this.audio.play(`shield`),this.haptic(18),this.showHint(`弹反迟滞 · 仅减免部分伤害`));break;case`parryReflect`:this.effects.flash(e.x,1.2,e.z,16773300,3.6,.28),this.effects.beam(e.x,e.z,e.targetX,e.targetZ,16765050,.14,.2),this.audio.play(`perfect`),this.cinematicSlow=Math.max(this.cinematicSlow,.12),this.haptic(32),this.showHint(`完美弹反 · 敌方弹幕已反射`);break;case`skillCast`:this.markTutorial(`skill`),this.audio.play(e.overdrive?`overdrive`:`skillCast`),this.effects.skillSeal(e.targetX,e.targetZ,e.radius),this.effects.flash(e.x,1.3,e.z,e.overdrive?16762235:7536616,e.overdrive?4.2:2.3,.25),this.haptic(e.overdrive?45:18);break;case`skillImpact`:this.audio.play(e.overdrive?`overdriveImpact`:`skillImpact`),this.effects.skillImpact(e.x,e.z,e.radius),e.overdrive&&(this.effects.flash(e.x,1.1,e.z,16765834,7.5,.42),this.effects.ringPulse(e.x,e.z,16757335,.65,e.radius*1.25,.5),this.cinematicSlow=Math.max(this.cinematicSlow,.18)),this.haptic(35);break;case`overdriveReady`:this.audio.play(`overdriveReady`),this.effects.ringPulse(e.x,e.z,16760171,.5,2.7,.45),this.el.skill.classList.remove(`surge-pop`),this.el.skill.offsetWidth,this.el.skill.classList.add(`surge-pop`),setTimeout(()=>this.el.skill.classList.remove(`surge-pop`),620),this.haptic(24),this.showHint(`裂隙超载已充能 · 点按「超载」无视冷却释放强化裂界`);break;case`bladeWave`:this.effects.beam(e.x,e.z,e.x+e.dirX*2.2,e.z+e.dirZ*2.2,8650736,.16,.18);break;case`chainLightning`:this.effects.chain(e.points);break;case`explosion`:this.effects.explosion(e.x,e.z,e.radius),this.audio.play(`explosion`);break;case`droneShot`:this.effects.beam(e.x,e.z,e.targetX,e.targetZ,16760691,.055,.16);break;case`staticField`:this.effects.ringPulse(e.x,e.z,e.evolved?16757343:6612991,.3,e.radius,.35),e.evolved&&this.effects.ringPulse(e.x,e.z,8191999,.8,e.radius*.72,.42);break;case`afterimage`:this.effects.slash(e.x,e.z,e.facing,e.evolved?2:1,140,2.6),e.evolved&&this.effects.flash(e.x,1,e.z,16758652,1.9,.18);break;case`enemyTelegraph`:e.kind===`sentinel`?(this.effects.warningRing(e.x,e.z,1.4,e.duration,16730953),this.effects.warningLane(e.x,e.z,this.sim.player.x-e.x,this.sim.player.z-e.z,e.duration,Math.hypot(this.sim.player.x-e.x,this.sim.player.z-e.z)+2,.8)):e.kind===`bulwark`?this.effects.warningRing(e.x,e.z,e.radius||3.6,e.duration,16738870):e.kind===`weaver`?(this.effects.warningRing(e.targetX??e.x,e.targetZ??e.z,e.radius||2.4,e.duration,10189823),this.showHint(`织法者正在锁定落点 · 立即离开紫色裂隙`)):this.effects.warningRing(e.x,e.z,e.radius||2.2,e.duration,16733503),e.kind===`midboss`&&this.showHint(`裂潮监军正在蓄力震地 · 立刻拉开距离或闪避`),this.audio.play(`alarm`);break;case`miteExplode`:this.effects.explosion(e.x,e.z,2.7,16738625),this.audio.play(`explosion`),this.haptic(22);break;case`weaverCast`:this.effects.ringPulse(e.targetX,e.targetZ,10189823,.3,2.8,.45),this.audio.play(`alarm`);break;case`weaverBlink`:this.effects.ringPulse(e.fromX,e.fromZ,10189823,.3,2.5,.38),this.effects.ringPulse(e.toX,e.toZ,11836159,.3,2.2,.38),this.audio.play(`dash`);break;case`wraithBlink`:this.effects.ringPulse(e.fromX,e.fromZ,8322030,.3,2.3,.38),this.effects.ringPulse(e.toX,e.toZ,16747110,.3,2,.38),this.audio.play(`dash`);break;case`wraithEscape`:this.effects.burst(e.x,1.1,e.z,10289129,24,5,.1),this.showHint(`游魂已逃回裂隙 · 下次要更快截杀`);break;case`sentinelFire`:this.effects.flash(e.x,1.35,e.z,16735067,1.4,.18),this.audio.tone(170,.24,.06,`sawtooth`,70);break;case`bulwarkSlam`:this.effects.ringPulse(e.x,e.z,16747082,.4,e.radius,.44),this.audio.play(`explosion`),this.haptic(25);break;case`hazardImpact`:this.effects.explosion(e.x,e.z,e.radius,e.color||16738108),this.audio.play(`explosion`);break;case`playerAftershock`:this.effects.ringPulse(e.x,e.z,e.kind===`fire`?16743237:7471081,.5,e.radius,.4);break;case`cachePickup`:this.audio.play(`cache`),this.effects.ringPulse(e.x,e.z,7667687,.5,4.2,.65),this.effects.burst(e.x,1.2,e.z,16764028,36,7,.12);break;case`cacheReward`:this.showHint(`裂隙补给 · 获得「${e.upgrade.name}」`);break;case`cacheWell`:this.audio.play(`cache`),this.effects.ringPulse(e.x,e.z,16762991,.5,5.2,.8),this.effects.burst(e.x,1.2,e.z,16766348,42,8,.14),this.showHint(`余烬之井 · 生命回复，升级刷新与跳过次数 +1`);break;case`eliteReward`:this.showHint(`精英战利品 · 获得「${e.upgrade.name}」`);break;case`bossSpawn`:this.audio.play(`boss`),this.audio.setMode(`boss`),this.effects.ringPulse(0,-8.5,16734781,1,16,1.2),this.effects.burst(0,2,-8.5,16748125,50,9,.2),this.showBossIntro(`WARNING // SOVEREIGN CLASS`,`烬隙主君 · 烛渊`,`主君正在苏醒`,2900);break;case`bossTelegraph`:e.type===`ring`?this.effects.warningRing(e.x,e.z,14.5,e.duration,16729656):e.type===`charge`?this.effects.warningLane(e.x,e.z,e.dirX,e.dirZ,e.duration,22,3.4):e.type===`beam`?this.effects.warningLane(e.x,e.z,e.dirX,e.dirZ,e.duration,28,1.5):e.type===`barrage`?this.effects.warningRing(e.x,e.z,7.2,e.duration,16737607):e.type===`summon`?this.effects.warningRing(e.x,e.z,4.4,e.duration,16756829):this.effects.warningRing(e.x,e.z,5.3,e.duration,16740423),e.phase===2&&(this.effects.bossThreat(e.x,e.z,e.duration),this.audio.play(`bossWarning`),this.cameraPunch=Math.max(this.cameraPunch,.5),this.haptic(18)),this.audio.play(`alarm`);break;case`bossAttackRelease`:e.type===`charge`?(this.audio.play(`charge`),this.effects.burst(e.x,1.4,e.z,16738628,30,8,.14)):e.type===`beam`?(this.audio.play(`beam`),this.effects.bossBeam(e.x,e.z,e.angle,e.duration,e.width,e.range),this.haptic(32)):e.type===`barrage`?(this.audio.play(`barrage`),this.effects.ringPulse(e.x,e.z,16740944,1.2,7.5,.5)):e.type===`summon`?(this.audio.play(`summon`),this.effects.ringPulse(e.x,e.z,16757599,.8,5.2,.6)):this.audio.play(`explosion`),this.sim.boss?.phase===2&&(this.cameraPunch=Math.max(this.cameraPunch,.72));break;case`bossBarrage`:this.effects.flash(e.x,2.1,e.z,16738892,2.8,.2);break;case`bossSummon`:this.effects.burst(e.x,1.3,e.z,16751199,38,7,.13),this.showHint(`主君召唤了增援 · 先清理爆裂虫与猎犬`);break;case`bossPhase`:this.audio.play(`bossWarning`),this.effects.ringPulse(e.x,e.z,16731699,2,18,1),this.effects.bossThreat(e.x,e.z,1.7,16727340),this.cameraPunch=1,this.cinematicSlow=Math.max(this.cinematicSlow,.42),this.showBossIntro(`PHASE II // OVERRIDE`,`狂潮形态`,`环状弹幕与增援已解锁 · 注意技能预警`,2400,!0),this.showHint(`主君进入第二阶段 · 攻击频率提升，预警时间缩短`);break;case`shieldBlock`:this.audio.play(`shield`),this.effects.ringPulse(e.x,e.z,16763243,.4,2.4,.35);break;case`shieldReady`:this.effects.ringPulse(e.x,e.z,16765293,.3,1.7,.35);break;case`levelUp`:this.audio.play(`levelUp`);break;case`upgradeOpen`:this.showUpgrade(),this.saveCheckpoint(`upgrade-open`);break;case`upgradeChosen`:this.audio.play(e.evolution?`levelUp`:`pickup`),e.evolution&&this.showHint(`强化进化 · 「${e.evolution.name}」已激活`),this.sim.state===`upgrade`?this.showUpgrade():this.el.upgradeScreen.classList.add(`hidden`),setTimeout(()=>this.saveCheckpoint(`upgrade-chosen`),0);break;case`upgradeRerolled`:this.saveCheckpoint(`upgrade-reroll`);break;case`upgradeSkipped`:setTimeout(()=>this.saveCheckpoint(`upgrade-skip`),0);break;case`stageStart`:this.showStage(e.stage),this.sim.endless&&(this.el.runModeBadge.textContent=`深渊回廊 · 第 ${this.sim.endlessWave} 波`,this.el.runModeBadge.classList.remove(`training`),this.el.runModeBadge.classList.remove(`hidden`)),e.stage?.theme?.fog&&this.el.themeMeta?.setAttribute(`content`,e.stage.theme.fog),this.world.setStage(e.stage.index??this.sim.stageIndex,e.stage.theme||null),this.world.rebuildObstacles(),this.saveCheckpoint(`stage-start`);break;case`stageHazard`:this.audio.play(`alarm`);break;case`stageClear`:this.audio.play(`stage`),this.showBanner(`区域 ${e.stage.id} 净化`,e.stage.title,`生命恢复 +${e.heal}`),this.saveCheckpoint(`stage-clear`);break;case`endlessWaveClear`:this.audio.play(`levelUp`),this.showBanner(`深渊回廊 · 第 ${e.wave} 波`,`波次稳定`,`${e.heal>0?`生命 +${e.heal} · `:``}获得一次强化选择`),this.showHint(`第 ${e.wave} 波完成 · 强化后继续下潜 · 当前得分 ${e.score}`);break;case`pactOpen`:this.showPact(e.offers,e.stage),this.saveCheckpoint(`pact-open`);break;case`pactChosen`:this.el.pactScreen.classList.add(`hidden`),this.audio.play(`pickup`),this.showHint(`誓约生效 · ${e.pact.name}`),this.updateHud(),this.saveCheckpoint(`pact-chosen`);break;case`contractReward`:this.audio.play(`levelUp`),this.showHint(`契约猎杀完成 · 获得「${e.upgrade.name}」`);break;case`elementReaction`:this.effects.explosion(e.x,e.z,e.radius,16756813),this.effects.ringPulse(e.x,e.z,8322047,.3,e.radius*1.2,.42),this.effects.flash(e.x,1.2,e.z,16765562,3.2,.22),this.audio.play(`explosion`),this.showHint(`超载反应 · 燃烧与感电引发范围爆发`),this.haptic(24);break;case`worldEvent`:this.showWorldEvent(e);break;case`eventEnd`:this.showHint(`余烬风暴正在消退`);break;case`victory`:this.audio.setMode(`menu`),this.audio.play(`victory`),this.clearCheckpoint(),this.victoryUnlocked||(this.victoryUnlocked=!0,Bu(Iu.victory,`true`),this.refreshDangerCards()),this.triggerResult(!0);break;case`defeat`:this.audio.setMode(`menu`),this.audio.play(`defeat`),this.clearCheckpoint(),this.triggerResult(!1);break;case`bossDefeat`:this.effects.skillImpact(e.x,e.z,8),this.effects.ringPulse(e.x,e.z,16761994,2,20,1.3)}}showStage(e){e.isBoss?(this.el.stageBanner.classList.add(`hidden`),this.showHint(e.hint)):(this.showBanner(e.isEndless?`深渊回廊 · 第 ${e.wave} 波`:`区域 ${e.id} · ${e.name}`,e.title,e.objective),this.showHint(e.hint),e.index===1&&setTimeout(()=>this.showHint(`自动锁定会优先选择前方敌人`),5200))}showBanner(e,t,n){this.el.bannerKicker.textContent=e,this.el.bannerTitle.textContent=t,this.el.bannerSub.textContent=n,this.el.stageBanner.classList.remove(`hidden`),this.el.stageBanner.style.animation=`none`,this.el.stageBanner.offsetWidth,this.el.stageBanner.style.animation=``,clearTimeout(this.bannerTimer),this.bannerTimer=setTimeout(()=>this.el.stageBanner.classList.add(`hidden`),2350)}showBossIntro(e,t,n,r=2900,i=!1){this.el.bossIntroKicker.textContent=e,this.el.bossIntroTitle.textContent=t,this.el.bossIntroSub.textContent=n,this.el.bossIntro.classList.toggle(`phase-two`,i),this.el.bossIntro.classList.remove(`hidden`),this.el.bossIntro.style.animation=`none`,this.el.bossIntro.offsetWidth,this.el.bossIntro.style.animation=``,clearTimeout(this.bossIntroTimer),this.bossIntroTimer=setTimeout(()=>this.el.bossIntro.classList.add(`hidden`),r)}showWorldEvent(e){this.el.eventTag.textContent=`随机世界事件`,this.el.eventName.textContent=e.name,this.el.eventDesc.textContent=e.desc,this.el.eventToast.classList.remove(`hidden`),this.el.eventToast.style.animation=`none`,this.el.eventToast.offsetWidth,this.el.eventToast.style.animation=``,clearTimeout(this.toastTimer),this.toastTimer=setTimeout(()=>this.el.eventToast.classList.add(`hidden`),5600),this.audio.play(`alarm`)}showHint(e){this.el.hintText.textContent=e,this.el.hint.classList.remove(`fade`),clearTimeout(this.hintTimer),this.hintTimer=setTimeout(()=>this.el.hint.classList.add(`fade`),6e3)}showPact(e,t=null){if(Array.isArray(e)&&e.length!==0){this.clearHeldInput(),this.el.pactCards.innerHTML=``;for(let t of e){let e=document.createElement(`button`);e.type=`button`,e.className=`pact-choice ${t.tone||`safe`}`,e.innerHTML=`
        <small>${t.kicker||`CINDER PACT`}</small>
        <strong>${t.name}</strong>
        <p>${t.desc}</p>
        <em>选择此誓约 →</em>
      `,e.addEventListener(`click`,()=>{this.sim.choosePact(t.id)&&this.audio.play(`ui`)}),this.el.pactCards.appendChild(e)}this.el.pactScreen.classList.remove(`hidden`),this.el.gameUi.dataset.state=`pact`,this.showBanner(t?`区域 ${t.id} 净化`:`区域净化`,`余烬誓约`,`选择下一区域的战斗条件`),this.audio.play(`stage`)}}showUpgrade(){if(!this.sim.upgradeChoices)return;this.clearHeldInput();let e=this.sim.endless&&this.sim.endlessNextWave;this.el.upgradeKicker.innerHTML=e?`<span>◇</span> ABYSS REWARD`:`<span>+</span> LEVEL UP`,this.el.upgradeTitle.textContent=e?`第 ${this.sim.endlessWave} 波稳定 · 选择强化`:`选择一项余烬强化`,this.el.upgradeSub.textContent=e?`下一波敌人会更强。选择适合当前构筑的强化后再继续下潜。`:`每次升级暂停战斗。选定的能力会保留至本局结束。`,this.el.upgradeLevel.textContent=e?`WAVE ${String(this.sim.endlessWave).padStart(2,`0`)}`:`LV.${String(this.sim.player.level).padStart(2,`0`)}`,this.el.rerollCount.textContent=String(this.sim.player.rerolls),this.el.rerollBtn.disabled=this.sim.player.rerolls<=0,this.el.skipCount.textContent=this.sim.player.skips>0?String(this.sim.player.skips):`恢复`,this.el.skipBtn.disabled=!1,this.el.upgradeCards.innerHTML=``,this.sim.upgradeChoices.forEach(e=>{let t=document.createElement(`button`);t.type=`button`,t.className=`upgrade-card ${e.rarity}${e.evolution?` evolution`:``}`;let n=e.evolution?`强化进化`:e.rarity===`epic`?`史诗`:e.rarity===`rare`?`稀有`:`通用`,r=e.evolution?`组件合成完成`:e.id===`restore`?`即时修复`:`已持有 ${e.stacks} / ${e.max}`;t.innerHTML=`
        <span class="card-rarity">${n} // ${e.evolution?`EVOLVED`:`CINDER`}</span>
        <span class="card-icon"><span>${sf[e.id]||`◇`}</span></span>
        <h3>${e.name}</h3>
        <p>${e.desc}</p>
        <span class="card-stacks">${r}</span>
      `,t.addEventListener(`click`,()=>{this.audio.play(`ui`),this.sim.chooseUpgrade(e.id)&&(this.sim.state!==`upgrade`&&this.el.upgradeScreen.classList.add(`hidden`),this.updateHud())}),this.el.upgradeCards.appendChild(t)}),this.el.upgradeScreen.classList.remove(`hidden`)}loadBestRecord(){try{let e=JSON.parse(zu(Iu.bestRecord)||`null`);if(e&&Number.isFinite(e.score))return e}catch{}return{score:0,grade:`--`}}calculateRating(e){let t=this.sim.player,n=e?Math.max(0,420-this.sim.gameTime)*7:0,r=Math.max(0,Math.round(t.kills*60+t.maxCombo*42+t.perfectDodges*150+(t.perfectParries||0)*120+t.overdriveUses*320+t.damageDone*.42+(this.sim.endless?this.sim.endlessScore+this.sim.endlessWave*180:0)+(e?2800:0)+n)),i=Math.round(r*(this.sim.danger?.scoreMul||1)),a=i>=8600?`S`:i>=6100?`A`:i>=3800?`B`:`C`;return!e&&a===`S`&&(a=`A`),{score:i,grade:a}}triggerResult(e){clearTimeout(this.resultTimer),this.resultTimer=setTimeout(()=>{let t=this.sim.player;t.invuln=Math.max(t.invuln,.9);let n=this.calculateRating(e);this.lastRating=n;let r=ed({victory:e,score:n.score,grade:n.grade});this.meta={...this.meta,embers:this.meta.embers+r},Bu(Iu.meta,JSON.stringify(this.meta)),this.updateMetaLabels();let i=!1;this.dailyMode&&n.score>this.dailyBest.score&&(this.dailyBest={date:td(),score:n.score,grade:n.grade},Bu(Iu.daily,JSON.stringify(this.dailyBest)),this.updateDailyLabel(),i=!0);let a=!1,o=this.sim.endless?this.sim.endlessWave:0;this.sim.endless&&o>this.endlessBest.wave&&(this.endlessBest={wave:o,score:n.score,grade:n.grade},Bu(Iu.endless,JSON.stringify(this.endlessBest)),this.updateEndlessLabel(),a=!0),this.runHistory=Wu(this.runHistory,{victory:e,score:n.score,grade:n.grade,time:this.sim.gameTime,kills:t.kills,level:t.level,maxCombo:t.maxCombo,perfectDodges:t.perfectDodges,overdriveUses:t.overdriveUses,reactions:this.sim.reactionCount,pacts:(this.sim.eventLog||[]).filter(e=>String(e?.id||``).startsWith(`pact-`)).length,wave:o,damage:t.damageDone,protocol:this.sim.protocol?.name||`裂锋协议`,danger:this.sim.danger?.name||`标准协议`,mode:this.dailyMode?`daily`:this.trainingMode?`training`:this.sim.endless?`endless`:`standard`,timestamp:Date.now()}),Bu(Iu.history,JSON.stringify(this.runHistory));let s=!1;n.score>this.bestRecord.score&&(this.bestRecord={score:n.score,grade:n.grade},s=!0,Bu(Iu.bestRecord,JSON.stringify(this.bestRecord))),this.el.resultScreen.classList.toggle(`lost`,!e&&!this.sim.endless),this.el.resultKicker.innerHTML=this.sim.endless?`<span>◈</span> ABYSS DEPTH`:e?`<span>◇</span> CINDER SECURED`:`<span>×</span> SIGNAL LOST`,this.el.resultTitle.textContent=this.sim.endless?`深潜至第 ${o} 波`:e?`裂隙已净化`:`余烬熄灭`,this.el.resultSub.textContent=this.sim.endless?a?`刷新深渊最佳纪录。已抵达第 ${o} 波，下一次可以尝试更深的层数。`:`已抵达第 ${o} 波。当前最佳为第 ${this.endlessBest.wave} 波。`:e?`你守住了最后的余烬。疾潮、狂怒与绝境协议已可在开局选择。`:`主君仍盘踞在裂隙深处。`,this.dailyMode&&(this.el.resultSub.textContent+=i?` 今日挑战刷新最佳。`:` 每日挑战成绩已记录。`),this.el.resultTime.textContent=this.formatTime(this.sim.gameTime),this.el.resultKills.textContent=String(t.kills),this.el.resultLevel.textContent=String(t.level).padStart(2,`0`),this.el.resultDodges.textContent=`${t.perfectDodges} / ${t.perfectParries||0}`,this.el.resultCombo.textContent=String(t.maxCombo),this.el.resultOverdrive.textContent=`${t.overdriveUses} / ${this.sim.reactionCount}`;let c=this.sim.endless?null:cd({seed:this.runSeed,protocol:this.sim.protocol?.id||`blade`,danger:this.sim.danger?.id||`standard`});this.lastChallengeCode=c,this.el.resultChallenge.classList.toggle(`hidden`,!c),c&&(this.el.resultChallenge.textContent=`挑战码 ${c} · 点击复制`),this.el.resultProtocol.textContent=this.sim.protocol?.name||`裂锋协议`,this.el.resultDanger.textContent=this.sim.endless?`深渊回廊 · 第 ${o} 波`:this.sim.danger?.name||`标准协议`;let l=(this.sim.eventLog||[]).map(e=>e?.name||e).filter(Boolean);this.el.resultEvents.textContent=l.length?l.join(` / `):`未触发`,this.el.shareBtn.textContent=this.sim.endless?`分享深渊战绩`:`分享战绩 / 挑战码`,this.el.resultEmbers.textContent=`+${r}`,this.el.resultEmberTotal.textContent=`持有 ◇ ${this.meta.embers}`,this.el.resultGrade.textContent=n.grade;let u=this.sim.endless?`BEST WAVE ${this.endlessBest.wave}${a?` · NEW`:``}`:this.bestRecord.score>0?`${s?`NEW BEST`:`BEST`} ${this.bestRecord.grade} · ${this.bestRecord.score}`:`BEST --`;this.el.resultBest.textContent=u,this.el.resultBest.classList.toggle(`new-best`,s),this.el.resultUpgrades.innerHTML=``;let d=Object.entries(t.upgrades).filter(([,e])=>e>0);d.length===0?this.el.resultUpgrades.innerHTML=`<i>尚未获得强化</i>`:d.slice(0,8).forEach(([e,t])=>{let n=mu[e];if(!n)return;let r=document.createElement(`i`);r.textContent=`${n.name}${t>1?` ×${t}`:``}`,this.el.resultUpgrades.appendChild(r)}),this.el.resultScreen.classList.remove(`hidden`),this.clearHeldInput()},e?1100:850)}formatTime(e){let t=Math.floor(e/60),n=Math.floor(e%60);return`${String(t).padStart(2,`0`)}:${String(n).padStart(2,`0`)}`}spawnDamageNumber({x:e,y:t,z:n,damage:r,crit:i,shielded:a,dot:o}){let s=this.projectWorld(e,t||1.2,n);if(!s||!s.visible)return;let c=this.damagePool.pop()||document.createElement(`div`);c.className=`damage-number${i?` crit`:``}${a?` shield`:``}${o?` dot`:``}`,c.textContent=a?`${r} 格挡`:`-${r}`,c.style.left=`${s.x+(Math.random()-.5)*20}px`,c.style.top=`${s.y}px`,c.isConnected||c.addEventListener(`animationend`,()=>{c.remove(),this.damagePool.length<32&&this.damagePool.push(c)},{once:!0}),this.el.damageLayer.appendChild(c)}haptic(e){if(!this.settings?.haptics||navigator.userActivation&&navigator.userActivation.hasBeenActive===!1)return;let t=performance.now();t-this.lastHaptic<70||(this.lastHaptic=t,navigator.vibrate&&navigator.vibrate(e))}async copyText(e){try{if(navigator.clipboard?.writeText)return await navigator.clipboard.writeText(e),!0}catch{}try{let t=document.createElement(`textarea`);t.value=e,t.setAttribute(`readonly`,``),t.style.position=`fixed`,t.style.opacity=`0`,document.body.appendChild(t),t.select();let n=document.execCommand(`copy`);return t.remove(),n}catch{return!1}}updateAudioLabels(){let e=this.audio.enabled?`声音：开`:`声音：关`;this.el.startAudio.textContent=e,this.el.audio.querySelector(`span`).textContent=this.audio.enabled?`♪`:`×`}updatePerf(e){if(this.perfTimer+=e,this.perfFrames++,this.perfHudTimer+=e,this.perfHudFrames++,this.perfHudTimer>=.5&&(this.liveFps=this.perfHudFrames/this.perfHudTimer,this.perfHudTimer=0,this.perfHudFrames=0,this.settings?.perf&&this.renderPerfPanel()),this.perfTimer<4)return;let t=this.perfFrames/this.perfTimer;if(this.perfTimer=0,this.perfFrames=0,this.settings?.quality!==`auto`){this.lowFpsStreak=0,this.highFpsStreak=0;return}this.lowFpsStreak=t<45?this.lowFpsStreak+1:0,this.highFpsStreak=t>58?this.highFpsStreak+1:0;let n=Dd(this.adaptiveResolution,t,this.lowFpsStreak,this.highFpsStreak);if(n!==this.adaptiveResolution){this.adaptiveResolution=n,this.lowFpsStreak=0,this.highFpsStreak=0,this.applyResize(),this.syncSettingsUi();return}let r=Ed(this.qualityLevel,t,this.lowFpsStreak,this.highFpsStreak);r!==this.qualityLevel&&(this.setQualityLevel(r),this.adaptiveResolution=1,this.lowFpsStreak=0,this.highFpsStreak=0,this.syncSettingsUi())}renderPerfPanel(){let e=this.renderer?.info?.render,t=Sd(this.qualityLevel),n=this.sim.enemies.length+(this.sim.boss&&!this.sim.boss.dead?1:0)+this.sim.projectiles.length+this.sim.hazards.length+this.sim.shockwaves.length;this.el.perfFps.textContent=String(Math.round(this.liveFps)),this.el.perfFrame.textContent=this.liveFps>0?`${(1e3/this.liveFps).toFixed(1)}ms`:`--`,this.el.perfDraw.textContent=String(e?.calls??`--`),this.el.perfRes.textContent=`${this.rasterWidth}×${this.rasterHeight}`,this.el.perfQuality.textContent=`${t.label} ${this.renderPixelRatio.toFixed(2)}x`,this.el.perfActors.textContent=String(n)}getRenderStats(){let e=this.renderer?.getContext?.();return{qualityLevel:this.qualityLevel,quality:Sd(this.qualityLevel).label,qualityMode:this.settings.quality,resolutionScale:this.settings.resolution,renderPixelRatio:this.renderPixelRatio,adaptiveScale:this.adaptiveResolution,cssWidth:window.innerWidth,cssHeight:window.innerHeight,rasterWidth:this.rasterWidth,rasterHeight:this.rasterHeight,drawingBufferWidth:e?.drawingBufferWidth||this.canvas?.width||0,drawingBufferHeight:e?.drawingBufferHeight||this.canvas?.height||0,composerPixelRatio:this.composer?._pixelRatio||0,sharpening:this.clarityPass?.uniforms?.strength?.value||0}}async copyPerfReport(){let e=Sd(this.qualityLevel),t={game:`cinder-rift`,version:`2.7.0`,time:new Date().toISOString(),viewport:`${window.innerWidth}x${window.innerHeight}`,dpr:window.devicePixelRatio||1,fps:Number(this.liveFps.toFixed(1)),frameMs:this.liveFps>0?Number((1e3/this.liveFps).toFixed(2)):null,drawCalls:this.renderer?.info?.render?.calls??null,triangles:this.renderer?.info?.render?.triangles??null,quality:e.label,qualityLevel:this.qualityLevel,resolution:`${this.rasterWidth}x${this.rasterHeight}`,renderPixelRatio:this.renderPixelRatio,resolutionScale:this.settings.resolution,adaptiveScale:this.adaptiveResolution,canvas:`${this.canvas.width}x${this.canvas.height}`,sharpening:this.clarityPass?.uniforms?.strength?.value??0,mode:this.endlessMode?`endless`:this.trainingMode?`training`:this.dailyMode?`daily`:`standard`,stage:this.sim.stage?.title||null,runSeed:this.runSeed,enemies:this.sim.enemies.length,projectiles:this.sim.projectiles.length,hazards:this.sim.hazards.length,hardwareConcurrency:navigator.hardwareConcurrency||0,deviceMemory:navigator.deviceMemory||0,userAgent:navigator.userAgent},n=JSON.stringify(t,null,2);try{if(!await this.copyText(n))throw Error(`COPY_UNAVAILABLE`);this.showHint(`性能报告已复制 · 可直接发送给开发调试`)}catch{this.showHint(`浏览器未允许剪贴板，请通过性能面板截图反馈`)}}};vd();try{window.game=new uf}catch(e){console.error(e);let t=document.getElementById(`loading-label`);t&&(t.classList.remove(`done`),t.innerHTML=`<span style="border-color:#ff7047;animation:none"></span>无法启动 3D 场景，请使用支持 WebGL 的浏览器`)}