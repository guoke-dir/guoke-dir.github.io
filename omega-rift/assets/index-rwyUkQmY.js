(function(){let t=document.createElement(`link`).relList;if(t&&t.supports&&t.supports(`modulepreload`))return;for(let t of document.querySelectorAll(`link[rel="modulepreload"]`))r(t);new MutationObserver(t=>{for(let n of t)if(n.type===`childList`)for(let t of n.addedNodes)t.tagName===`LINK`&&t.rel===`modulepreload`&&r(t)}).observe(document,{childList:!0,subtree:!0});function n(t){let n={};return t.integrity&&(n.integrity=t.integrity),t.referrerPolicy&&(n.referrerPolicy=t.referrerPolicy),n.credentials=t.crossOrigin===`use-credentials`?`include`:t.crossOrigin===`anonymous`?`omit`:`same-origin`,n}function r(t){if(t.ep)return;t.ep=!0;let r=n(t);fetch(t.href,r)}})();var t,n,r,i,a,o,s,c,l,u=1e3,d=1001,f=1002,p=1003,m=1004,h=1005,g=1006,_=1007,v=1008,y=1009,b=1010,x=1011,S=1012,C=1013,w=1014,T=1015,E=1016,D=1017,O=1018,k=1020,A=35902,j=35899,M=1021,ee=1022,N=1023,te=1026,ne=1027,re=1028,ie=1029,ae=1030,oe=1031,se=1033,ce=33776,le=33777,ue=33778,P=33779,de=35840,fe=35841,pe=35842,me=35843,he=36196,ge=37492,_e=37496,ve=37488,ye=37489,be=37490,xe=37491,Se=37808,Ce=37809,we=37810,Te=37811,Ee=37812,De=37813,Oe=37814,ke=37815,Ae=37816,je=37817,Me=37818,Ne=37819,Pe=37820,Fe=37821,F=36492,Ie=36494,Le=36495,Re=36283,I=36284,ze=36285,L=36286,R=2300,Be=2301,Ve=2302,He=2303,Ue=2400,We=2401,Ge=2402,Ke=3200,qe=`srgb`,Je=`srgb-linear`,Ye=`linear`,Xe=`srgb`,Ze=7680,Qe=35044,$e=2e3;function et(t){for(let n=t.length-1;n>=0;--n)if(t[n]>=65535)return!0;return!1}function tt(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}function nt(t){return document.createElementNS(`http://www.w3.org/1999/xhtml`,t)}function rt(){let t=nt(`canvas`);return t.style.display=`block`,t}var it={};function at(...t){let n=`THREE.`+t.shift();console.log(n,...t)}function ot(t){let n=t[0];if(typeof n==`string`&&n.startsWith(`TSL:`)){let n=t[1];n&&n.isStackTrace?t[0]+=` `+n.getLocation():t[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return t}function z(...t){t=ot(t);let n=`THREE.`+t.shift();{let r=t[0];r&&r.isStackTrace?console.warn(r.getError(n)):console.warn(n,...t)}}function B(...t){t=ot(t);let n=`THREE.`+t.shift();{let r=t[0];r&&r.isStackTrace?console.error(r.getError(n)):console.error(n,...t)}}function st(...t){let n=t.join(` `);n in it||(it[n]=!0,z(...t))}function ct(t,n,r){return new Promise(function(i,a){function o(){switch(t.clientWaitSync(n,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:a();break;case t.TIMEOUT_EXPIRED:setTimeout(o,r);break;default:i()}}setTimeout(o,r)})}var lt={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},ut=class{addEventListener(t,n){this._listeners===void 0&&(this._listeners={});let r=this._listeners;r[t]===void 0&&(r[t]=[]),r[t].indexOf(n)===-1&&r[t].push(n)}hasEventListener(t,n){let r=this._listeners;return r!==void 0&&r[t]!==void 0&&r[t].indexOf(n)!==-1}removeEventListener(t,n){let r=this._listeners;if(r===void 0)return;let i=r[t];if(i!==void 0){let t=i.indexOf(n);t!==-1&&i.splice(t,1)}}dispatchEvent(t){let n=this._listeners;if(n===void 0)return;let r=n[t.type];if(r!==void 0){t.target=this;let n=r.slice(0);for(let r=0,i=n.length;r<i;r++)n[r].call(this,t);t.target=null}}},dt=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),ft=Math.PI/180,pt=180/Math.PI;function mt(){let t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,r=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(dt[t&255]+dt[t>>8&255]+dt[t>>16&255]+dt[t>>24&255]+`-`+dt[n&255]+dt[n>>8&255]+`-`+dt[n>>16&15|64]+dt[n>>24&255]+`-`+dt[r&63|128]+dt[r>>8&255]+`-`+dt[r>>16&255]+dt[r>>24&255]+dt[i&255]+dt[i>>8&255]+dt[i>>16&255]+dt[i>>24&255]).toLowerCase()}function ht(t,n,r){return Math.max(n,Math.min(r,t))}function gt(t,n){return(t%n+n)%n}function _t(t,n,r){return(1-r)*t+r*n}function vt(t){return 2**Math.floor(Math.log(t)/Math.LN2)}function yt(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function bt(t,n){if(n.constructor===Float32Array)return t;let r=yt(n);if(r===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(t/r,-1)}function xt(t,n){if(n.constructor===Float32Array)return t;let r=yt(n);if(r===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(t*r)}s=Symbol.iterator;var V=class{constructor(t=0,n=0){this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw Error(`THREE.Vector2: index is out of range: `+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let n=this.x,r=this.y,i=t.elements;return this.x=i[0]*n+i[3]*r+i[6],this.y=i[1]*n+i[4]*r+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=ht(this.x,t.x,n.x),this.y=ht(this.y,t.y,n.y),this}clampScalar(t,n){return this.x=ht(this.x,t,n),this.y=ht(this.y,t,n),this}clampLength(t,n){let r=this.length();return this.divideScalar(r||1).multiplyScalar(ht(r,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let r=this.dot(t)/n;return Math.acos(ht(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,r=this.y-t.y;return n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,r){return this.x=t.x+(n.x-t.x)*r,this.y=t.y+(n.y-t.y)*r,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){let r=Math.cos(n),i=Math.sin(n),a=this.x-t.x,o=this.y-t.y;return this.x=a*r-o*i+t.x,this.y=a*i+o*r+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[s](){yield this.x,yield this.y}};t=V,t.prototype.isVector2=!0;var St=class{constructor(t=0,n=0,r=0,i=1){this.isQuaternion=!0,this._x=t,this._y=n,this._z=r,this._w=i}static slerpFlat(t,n,r,i,a,o,s){let c=r[i+0],l=r[i+1],u=r[i+2],d=r[i+3],f=a[o+0],p=a[o+1],m=a[o+2],h=a[o+3];if(d!==h||c!==f||l!==p||u!==m){let t=c*f+l*p+u*m+d*h;t<0&&(f=-f,p=-p,m=-m,h=-h,t=-t);let n=1-s;if(t<.9995){let r=Math.acos(t),i=Math.sin(r);n=Math.sin(n*r)/i,s=Math.sin(s*r)/i,c=c*n+f*s,l=l*n+p*s,u=u*n+m*s,d=d*n+h*s}else{c=c*n+f*s,l=l*n+p*s,u=u*n+m*s,d=d*n+h*s;let t=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=t,l*=t,u*=t,d*=t}}t[n]=c,t[n+1]=l,t[n+2]=u,t[n+3]=d}static multiplyQuaternionsFlat(t,n,r,i,a,o){let s=r[i],c=r[i+1],l=r[i+2],u=r[i+3],d=a[o],f=a[o+1],p=a[o+2],m=a[o+3];return t[n]=s*m+u*d+c*p-l*f,t[n+1]=c*m+u*f+l*d-s*p,t[n+2]=l*m+u*p+s*f-c*d,t[n+3]=u*m-s*d-c*f-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,n,r,i){return this._x=t,this._y=n,this._z=r,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,n=!0){let r=t._x,i=t._y,a=t._z,o=t._order,s=Math.cos,c=Math.sin,l=s(r/2),u=s(i/2),d=s(a/2),f=c(r/2),p=c(i/2),m=c(a/2);switch(o){case`XYZ`:this._x=f*u*d+l*p*m,this._y=l*p*d-f*u*m,this._z=l*u*m+f*p*d,this._w=l*u*d-f*p*m;break;case`YXZ`:this._x=f*u*d+l*p*m,this._y=l*p*d-f*u*m,this._z=l*u*m-f*p*d,this._w=l*u*d+f*p*m;break;case`ZXY`:this._x=f*u*d-l*p*m,this._y=l*p*d+f*u*m,this._z=l*u*m+f*p*d,this._w=l*u*d-f*p*m;break;case`ZYX`:this._x=f*u*d-l*p*m,this._y=l*p*d+f*u*m,this._z=l*u*m-f*p*d,this._w=l*u*d+f*p*m;break;case`YZX`:this._x=f*u*d+l*p*m,this._y=l*p*d+f*u*m,this._z=l*u*m-f*p*d,this._w=l*u*d-f*p*m;break;case`XZY`:this._x=f*u*d-l*p*m,this._y=l*p*d-f*u*m,this._z=l*u*m+f*p*d,this._w=l*u*d+f*p*m;break;default:z(`Quaternion: .setFromEuler() encountered an unknown order: `+o)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,n){let r=n/2,i=Math.sin(r);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(t){let n=t.elements,r=n[0],i=n[4],a=n[8],o=n[1],s=n[5],c=n[9],l=n[2],u=n[6],d=n[10],f=r+s+d;if(f>0){let t=.5/Math.sqrt(f+1);this._w=.25/t,this._x=(u-c)*t,this._y=(a-l)*t,this._z=(o-i)*t}else if(r>s&&r>d){let t=2*Math.sqrt(1+r-s-d);this._w=(u-c)/t,this._x=.25*t,this._y=(i+o)/t,this._z=(a+l)/t}else if(s>d){let t=2*Math.sqrt(1+s-r-d);this._w=(a-l)/t,this._x=(i+o)/t,this._y=.25*t,this._z=(c+u)/t}else{let t=2*Math.sqrt(1+d-r-s);this._w=(o-i)/t,this._x=(a+l)/t,this._y=(c+u)/t,this._z=.25*t}return this._onChangeCallback(),this}setFromUnitVectors(t,n){let r=t.dot(n)+1;return r<1e-8?(r=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=r):(this._x=0,this._y=-t.z,this._z=t.y,this._w=r)):(this._x=t.y*n.z-t.z*n.y,this._y=t.z*n.x-t.x*n.z,this._z=t.x*n.y-t.y*n.x,this._w=r),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ht(this.dot(t),-1,1)))}rotateTowards(t,n){let r=this.angleTo(t);if(r===0)return this;let i=Math.min(1,n/r);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x*=t,this._y*=t,this._z*=t,this._w*=t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,n){let r=t._x,i=t._y,a=t._z,o=t._w,s=n._x,c=n._y,l=n._z,u=n._w;return this._x=r*u+o*s+i*l-a*c,this._y=i*u+o*c+a*s-r*l,this._z=a*u+o*l+r*c-i*s,this._w=o*u-r*s-i*c-a*l,this._onChangeCallback(),this}slerp(t,n){let r=t._x,i=t._y,a=t._z,o=t._w,s=this.dot(t);s<0&&(r=-r,i=-i,a=-a,o=-o,s=-s);let c=1-n;if(s<.9995){let t=Math.acos(s),l=Math.sin(t);c=Math.sin(c*t)/l,n=Math.sin(n*t)/l,this._x=this._x*c+r*n,this._y=this._y*c+i*n,this._z=this._z*c+a*n,this._w=this._w*c+o*n,this._onChangeCallback()}else this._x=this._x*c+r*n,this._y=this._y*c+i*n,this._z=this._z*c+a*n,this._w=this._w*c+o*n,this.normalize();return this}slerpQuaternions(t,n,r){return this.copy(t).slerp(n,r)}random(){let t=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),r=Math.random(),i=Math.sqrt(1-r),a=Math.sqrt(r);return this.set(i*Math.sin(t),i*Math.cos(t),a*Math.sin(n),a*Math.cos(n))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,n=0){return this._x=t[n],this._y=t[n+1],this._z=t[n+2],this._w=t[n+3],this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._w,t}fromBufferAttribute(t,n){return this._x=t.getX(n),this._y=t.getY(n),this._z=t.getZ(n),this._w=t.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}};c=Symbol.iterator;var H=class{constructor(t=0,n=0,r=0){this.x=t,this.y=n,this.z=r}set(t,n,r){return r===void 0&&(r=this.z),this.x=t,this.y=n,this.z=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw Error(`THREE.Vector3: index is out of range: `+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(wt.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(wt.setFromAxisAngle(t,n))}applyMatrix3(t){let n=this.x,r=this.y,i=this.z,a=t.elements;return this.x=a[0]*n+a[3]*r+a[6]*i,this.y=a[1]*n+a[4]*r+a[7]*i,this.z=a[2]*n+a[5]*r+a[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let n=this.x,r=this.y,i=this.z,a=t.elements,o=1/(a[3]*n+a[7]*r+a[11]*i+a[15]);return this.x=(a[0]*n+a[4]*r+a[8]*i+a[12])*o,this.y=(a[1]*n+a[5]*r+a[9]*i+a[13])*o,this.z=(a[2]*n+a[6]*r+a[10]*i+a[14])*o,this}applyQuaternion(t){let n=this.x,r=this.y,i=this.z,a=t.x,o=t.y,s=t.z,c=t.w,l=2*(o*i-s*r),u=2*(s*n-a*i),d=2*(a*r-o*n);return this.x=n+c*l+o*d-s*u,this.y=r+c*u+s*l-a*d,this.z=i+c*d+a*u-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let n=this.x,r=this.y,i=this.z,a=t.elements;return this.x=a[0]*n+a[4]*r+a[8]*i,this.y=a[1]*n+a[5]*r+a[9]*i,this.z=a[2]*n+a[6]*r+a[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=ht(this.x,t.x,n.x),this.y=ht(this.y,t.y,n.y),this.z=ht(this.z,t.z,n.z),this}clampScalar(t,n){return this.x=ht(this.x,t,n),this.y=ht(this.y,t,n),this.z=ht(this.z,t,n),this}clampLength(t,n){let r=this.length();return this.divideScalar(r||1).multiplyScalar(ht(r,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,r){return this.x=t.x+(n.x-t.x)*r,this.y=t.y+(n.y-t.y)*r,this.z=t.z+(n.z-t.z)*r,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){let r=t.x,i=t.y,a=t.z,o=n.x,s=n.y,c=n.z;return this.x=i*c-a*s,this.y=a*o-r*c,this.z=r*s-i*o,this}projectOnVector(t){let n=t.lengthSq();if(n===0)return this.set(0,0,0);let r=t.dot(this)/n;return this.copy(t).multiplyScalar(r)}projectOnPlane(t){return Ct.copy(this).projectOnVector(t),this.sub(Ct)}reflect(t){return this.sub(Ct.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let r=this.dot(t)/n;return Math.acos(ht(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,r=this.y-t.y,i=this.z-t.z;return n*n+r*r+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,r){let i=Math.sin(n)*t;return this.x=i*Math.sin(r),this.y=Math.cos(n)*t,this.z=i*Math.cos(r),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,r){return this.x=t*Math.sin(n),this.y=r,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){let n=this.setFromMatrixColumn(t,0).length(),r=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=r,this.z=i,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,n*4)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,n*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,n=Math.random()*2-1,r=Math.sqrt(1-n*n);return this.x=r*Math.cos(t),this.y=n,this.z=r*Math.sin(t),this}*[c](){yield this.x,yield this.y,yield this.z}};n=H,n.prototype.isVector3=!0;var Ct=new H,wt=new St,U=class{constructor(t,n,r,i,a,o,s,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,r,i,a,o,s,c,l)}set(t,n,r,i,a,o,s,c,l){let u=this.elements;return u[0]=t,u[1]=i,u[2]=s,u[3]=n,u[4]=a,u[5]=c,u[6]=r,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let n=this.elements,r=t.elements;return n[0]=r[0],n[1]=r[1],n[2]=r[2],n[3]=r[3],n[4]=r[4],n[5]=r[5],n[6]=r[6],n[7]=r[7],n[8]=r[8],this}extractBasis(t,n,r){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let r=t.elements,i=n.elements,a=this.elements,o=r[0],s=r[3],c=r[6],l=r[1],u=r[4],d=r[7],f=r[2],p=r[5],m=r[8],h=i[0],g=i[3],_=i[6],v=i[1],y=i[4],b=i[7],x=i[2],S=i[5],C=i[8];return a[0]=o*h+s*v+c*x,a[3]=o*g+s*y+c*S,a[6]=o*_+s*b+c*C,a[1]=l*h+u*v+d*x,a[4]=l*g+u*y+d*S,a[7]=l*_+u*b+d*C,a[2]=f*h+p*v+m*x,a[5]=f*g+p*y+m*S,a[8]=f*_+p*b+m*C,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){let t=this.elements,n=t[0],r=t[1],i=t[2],a=t[3],o=t[4],s=t[5],c=t[6],l=t[7],u=t[8];return n*o*u-n*s*l-r*a*u+r*s*c+i*a*l-i*o*c}invert(){let t=this.elements,n=t[0],r=t[1],i=t[2],a=t[3],o=t[4],s=t[5],c=t[6],l=t[7],u=t[8],d=u*o-s*l,f=s*c-u*a,p=l*a-o*c,m=n*d+r*f+i*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let h=1/m;return t[0]=d*h,t[1]=(i*l-u*r)*h,t[2]=(s*r-i*o)*h,t[3]=f*h,t[4]=(u*n-i*c)*h,t[5]=(i*a-s*n)*h,t[6]=p*h,t[7]=(r*c-l*n)*h,t[8]=(o*n-r*a)*h,this}transpose(){let t,n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,r,i,a,o,s){let c=Math.cos(a),l=Math.sin(a);return this.set(r*c,r*l,-r*(c*o+l*s)+o+t,-i*l,i*c,-i*(-l*o+c*s)+s+n,0,0,1),this}scale(t,n){return st(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Tt.makeScale(t,n)),this}rotate(t){return st(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Tt.makeRotation(-t)),this}translate(t,n){return st(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Tt.makeTranslation(t,n)),this}makeTranslation(t,n){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,n,0,0,1),this}makeRotation(t){let n=Math.cos(t),r=Math.sin(t);return this.set(n,-r,0,r,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){let n=this.elements,r=t.elements;for(let t=0;t<9;t++)if(n[t]!==r[t])return!1;return!0}fromArray(t,n=0){for(let r=0;r<9;r++)this.elements[r]=t[r+n];return this}toArray(t=[],n=0){let r=this.elements;return t[n]=r[0],t[n+1]=r[1],t[n+2]=r[2],t[n+3]=r[3],t[n+4]=r[4],t[n+5]=r[5],t[n+6]=r[6],t[n+7]=r[7],t[n+8]=r[8],t}clone(){return new this.constructor().fromArray(this.elements)}};r=U,r.prototype.isMatrix3=!0;var Tt=new U,Et=new U().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Dt=new U().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ot(){let t={enabled:!0,workingColorSpace:Je,spaces:{},convert:function(t,n,r){return this.enabled===!1||n===r||!n||!r||(this.spaces[n].transfer===`srgb`&&(t.r=At(t.r),t.g=At(t.g),t.b=At(t.b)),this.spaces[n].primaries!==this.spaces[r].primaries&&(t.applyMatrix3(this.spaces[n].toXYZ),t.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===`srgb`&&(t.r=jt(t.r),t.g=jt(t.g),t.b=jt(t.b))),t},workingToColorSpace:function(t,n){return this.convert(t,this.workingColorSpace,n)},colorSpaceToWorking:function(t,n){return this.convert(t,n,this.workingColorSpace)},getPrimaries:function(t){return this.spaces[t].primaries},getTransfer:function(t){return t===``?Ye:this.spaces[t].transfer},getToneMappingMode:function(t){return this.spaces[t].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(t,n=this.workingColorSpace){return t.fromArray(this.spaces[n].luminanceCoefficients)},define:function(t){Object.assign(this.spaces,t)},_getMatrix:function(t,n,r){return t.copy(this.spaces[r].fromXYZ).multiply(this.spaces[n].toXYZ)},_getDrawingBufferColorSpace:function(t){return this.spaces[t].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(t=this.workingColorSpace){return this.spaces[t].workingColorSpaceConfig.unpackColorSpace}},n=[.64,.33,.3,.6,.15,.06],r=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[Je]:{primaries:n,whitePoint:i,transfer:Ye,toXYZ:Et,fromXYZ:Dt,luminanceCoefficients:r,workingColorSpaceConfig:{unpackColorSpace:qe},outputColorSpaceConfig:{drawingBufferColorSpace:qe}},[qe]:{primaries:n,whitePoint:i,transfer:Xe,toXYZ:Et,fromXYZ:Dt,luminanceCoefficients:r,outputColorSpaceConfig:{drawingBufferColorSpace:qe}}}),t}var kt=Ot();function At(t){return t<.04045?t*.0773993808:(t*.9478672986+.0521327014)**2.4}function jt(t){return t<.0031308?t*12.92:1.055*t**.41666-.055}var Mt,Nt=class{static getDataURL(t,n=`image/png`){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>`u`)return t.src;let r;if(t instanceof HTMLCanvasElement)r=t;else{Mt===void 0&&(Mt=nt(`canvas`)),Mt.width=t.width,Mt.height=t.height;let n=Mt.getContext(`2d`);t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),r=Mt}return r.toDataURL(n)}static sRGBToLinear(t){if(typeof HTMLImageElement<`u`&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&t instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&t instanceof ImageBitmap){let n=nt(`canvas`);n.width=t.width,n.height=t.height;let r=n.getContext(`2d`);r.drawImage(t,0,0,t.width,t.height);let i=r.getImageData(0,0,t.width,t.height),a=i.data;for(let t=0;t<a.length;t++)a[t]=At(a[t]/255)*255;return r.putImageData(i,0,0),n}if(t.data){let n=t.data.slice(0);for(let t=0;t<n.length;t++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[t]=Math.floor(At(n[t]/255)*255):n[t]=At(n[t]);return{data:n,width:t.width,height:t.height}}return z(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),t}},Pt=0,Ft=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Pt++}),this.uuid=mt(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let n=this.data;return typeof HTMLVideoElement<`u`&&n instanceof HTMLVideoElement?t.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<`u`&&n instanceof VideoFrame?t.set(n.displayWidth,n.displayHeight,0):n===null?t.set(0,0,0):t.set(n.width||0,n.height||0,n.depth||0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let n=t===void 0||typeof t==`string`;if(!n&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let r={uuid:this.uuid,url:``},i=this.data;if(i!==null){let t;if(Array.isArray(i)){t=[];for(let n=0,r=i.length;n<r;n++)i[n].isDataTexture?t.push(It(i[n].image)):t.push(It(i[n]))}else t=It(i);r.url=t}return n||(t.images[this.uuid]=r),r}};function It(t){return typeof HTMLImageElement<`u`&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&t instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&t instanceof ImageBitmap?Nt.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(z(`Texture: Unable to serialize Texture.`),{})}var Lt=0,Rt=new H,zt=class t extends ut{constructor(n=t.DEFAULT_IMAGE,r=t.DEFAULT_MAPPING,i=d,a=d,o=g,s=v,c=N,l=y,u=t.DEFAULT_ANISOTROPY,f=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Lt++}),this.uuid=mt(),this.name=``,this.source=new Ft(n),this.mipmaps=[],this.mapping=r,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=o,this.minFilter=s,this.anisotropy=u,this.format=c,this.internalFormat=null,this.type=l,this.offset=new V(0,0),this.repeat=new V(1,1),this.center=new V(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new U,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(n&&n.depth&&n.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Rt).x}get height(){return this.source.getSize(Rt).y}get depth(){return this.source.getSize(Rt).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let n in t){let r=t[n];if(r===void 0){z(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}let i=this[n];i===void 0?z(`Texture.setValues(): property '${n}' does not exist.`):i&&r&&i.isVector2&&r.isVector2||i&&r&&i.isVector3&&r.isVector3||i&&r&&i.isMatrix3&&r.isMatrix3?i.copy(r):this[n]=r}}toJSON(t){let n=t===void 0||typeof t==`string`;if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let r={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),n||(t.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(t){if(this.mapping!==300)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case u:t.x-=Math.floor(t.x);break;case d:t.x=t.x<0?0:1;break;case f:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x-=Math.floor(t.x)}if(t.y<0||t.y>1)switch(this.wrapT){case u:t.y-=Math.floor(t.y);break;case d:t.y=t.y<0?0:1;break;case f:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y-=Math.floor(t.y)}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};zt.DEFAULT_IMAGE=null,zt.DEFAULT_MAPPING=300,zt.DEFAULT_ANISOTROPY=1,l=Symbol.iterator;var Bt=class{constructor(t=0,n=0,r=0,i=1){this.x=t,this.y=n,this.z=r,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,n,r,i){return this.x=t,this.y=n,this.z=r,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw Error(`THREE.Vector4: index is out of range: `+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w===void 0?1:t.w,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this.w=t.w+n.w,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this.w+=t.w*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this.w=t.w-n.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let n=this.x,r=this.y,i=this.z,a=this.w,o=t.elements;return this.x=o[0]*n+o[4]*r+o[8]*i+o[12]*a,this.y=o[1]*n+o[5]*r+o[9]*i+o[13]*a,this.z=o[2]*n+o[6]*r+o[10]*i+o[14]*a,this.w=o[3]*n+o[7]*r+o[11]*i+o[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let n=Math.sqrt(1-t.w*t.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let n,r,i,a,o=.01,s=.1,c=t.elements,l=c[0],u=c[4],d=c[8],f=c[1],p=c[5],m=c[9],h=c[2],g=c[6],_=c[10];if(Math.abs(u-f)<o&&Math.abs(d-h)<o&&Math.abs(m-g)<o){if(Math.abs(u+f)<s&&Math.abs(d+h)<s&&Math.abs(m+g)<s&&Math.abs(l+p+_-3)<s)return this.set(1,0,0,0),this;n=Math.PI;let t=(l+1)/2,c=(p+1)/2,v=(_+1)/2,y=(u+f)/4,b=(d+h)/4,x=(m+g)/4;return t>c&&t>v?t<o?(r=0,i=.707106781,a=.707106781):(r=Math.sqrt(t),i=y/r,a=b/r):c>v?c<o?(r=.707106781,i=0,a=.707106781):(i=Math.sqrt(c),r=y/i,a=x/i):v<o?(r=.707106781,i=.707106781,a=0):(a=Math.sqrt(v),r=b/a,i=x/a),this.set(r,i,a,n),this}let v=Math.sqrt((g-m)*(g-m)+(d-h)*(d-h)+(f-u)*(f-u));return Math.abs(v)<.001&&(v=1),this.x=(g-m)/v,this.y=(d-h)/v,this.z=(f-u)/v,this.w=Math.acos((l+p+_-1)/2),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,n){return this.x=ht(this.x,t.x,n.x),this.y=ht(this.y,t.y,n.y),this.z=ht(this.z,t.z,n.z),this.w=ht(this.w,t.w,n.w),this}clampScalar(t,n){return this.x=ht(this.x,t,n),this.y=ht(this.y,t,n),this.z=ht(this.z,t,n),this.w=ht(this.w,t,n),this}clampLength(t,n){let r=this.length();return this.divideScalar(r||1).multiplyScalar(ht(r,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this.w+=(t.w-this.w)*n,this}lerpVectors(t,n,r){return this.x=t.x+(n.x-t.x)*r,this.y=t.y+(n.y-t.y)*r,this.z=t.z+(n.z-t.z)*r,this.w=t.w+(n.w-t.w)*r,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this.w=t[n+3],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t[n+3]=this.w,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this.w=t.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[l](){yield this.x,yield this.y,yield this.z,yield this.w}};i=Bt,i.prototype.isVector4=!0;var Vt=class extends ut{constructor(t=1,n=1,r={}){super(),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:g,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},r),this.isRenderTarget=!0,this.width=t,this.height=n,this.depth=r.depth,this.scissor=new Bt(0,0,t,n),this.scissorTest=!1,this.viewport=new Bt(0,0,t,n),this.textures=[];let i=r.count;for(let a=0;a<i;a++)this.textures[a]=new zt({width:t,height:n,depth:r.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(r),this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveColorBuffer=r.resolveColorBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.storeMultisampledColorBuffer=r.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=r.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=r.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples,this.multiview=r.multiview,this.useArrayDepthTexture=r.useArrayDepthTexture}_setTextureOptions(t={}){let n={minFilter:g,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(n.mapping=t.mapping),t.wrapS!==void 0&&(n.wrapS=t.wrapS),t.wrapT!==void 0&&(n.wrapT=t.wrapT),t.wrapR!==void 0&&(n.wrapR=t.wrapR),t.magFilter!==void 0&&(n.magFilter=t.magFilter),t.minFilter!==void 0&&(n.minFilter=t.minFilter),t.format!==void 0&&(n.format=t.format),t.type!==void 0&&(n.type=t.type),t.anisotropy!==void 0&&(n.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(n.colorSpace=t.colorSpace),t.flipY!==void 0&&(n.flipY=t.flipY),t.generateMipmaps!==void 0&&(n.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(n.internalFormat=t.internalFormat);for(let t=0;t<this.textures.length;t++)this.textures[t].setValues(n)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,n,r=1){if(this.width!==t||this.height!==n||this.depth!==r){this.width=t,this.height=n,this.depth=r;for(let i=0,a=this.textures.length;i<a;i++)this.textures[i].image.width=t,this.textures[i].image.height=n,this.textures[i].image.depth=r,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,t,n),this.scissor.set(0,0,t,n)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,r=t.textures.length;n<r;n++){this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;let r=Object.assign({},t.textures[n].image);this.textures[n].source=new Ft(r)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null){if(t.depthTexture.renderTarget===t){let n=t.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=t.depthTexture}else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},Ht=class extends Vt{constructor(t=1,n=1,r={}){super(t,n,r),this.isWebGLRenderTarget=!0}},Ut=class extends zt{constructor(t=null,n=1,r=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:n,height:r,depth:i},this.magFilter=p,this.minFilter=p,this.wrapR=d,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},Wt=class extends zt{constructor(t=null,n=1,r=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:n,height:r,depth:i},this.magFilter=p,this.minFilter=p,this.wrapR=d,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},Gt=class t{constructor(t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g)}set(t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g){let _=this.elements;return _[0]=t,_[4]=n,_[8]=r,_[12]=i,_[1]=a,_[5]=o,_[9]=s,_[13]=c,_[2]=l,_[6]=u,_[10]=d,_[14]=f,_[3]=p,_[7]=m,_[11]=h,_[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new t().fromArray(this.elements)}copy(t){let n=this.elements,r=t.elements;return n[0]=r[0],n[1]=r[1],n[2]=r[2],n[3]=r[3],n[4]=r[4],n[5]=r[5],n[6]=r[6],n[7]=r[7],n[8]=r[8],n[9]=r[9],n[10]=r[10],n[11]=r[11],n[12]=r[12],n[13]=r[13],n[14]=r[14],n[15]=r[15],this}copyPosition(t){let n=this.elements,r=t.elements;return n[12]=r[12],n[13]=r[13],n[14]=r[14],this}setFromMatrix3(t){let n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,r){return this.determinantAffine()===0?(t.set(1,0,0),n.set(0,1,0),r.set(0,0,1),this):(t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this)}makeBasis(t,n,r){return this.set(t.x,n.x,r.x,0,t.y,n.y,r.y,0,t.z,n.z,r.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let n=this.elements,r=t.elements,i=1/Kt.setFromMatrixColumn(t,0).length(),a=1/Kt.setFromMatrixColumn(t,1).length(),o=1/Kt.setFromMatrixColumn(t,2).length();return n[0]=r[0]*i,n[1]=r[1]*i,n[2]=r[2]*i,n[3]=0,n[4]=r[4]*a,n[5]=r[5]*a,n[6]=r[6]*a,n[7]=0,n[8]=r[8]*o,n[9]=r[9]*o,n[10]=r[10]*o,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){let n=this.elements,r=t.x,i=t.y,a=t.z,o=Math.cos(r),s=Math.sin(r),c=Math.cos(i),l=Math.sin(i),u=Math.cos(a),d=Math.sin(a);if(t.order===`XYZ`){let t=o*u,r=o*d,i=s*u,a=s*d;n[0]=c*u,n[4]=-c*d,n[8]=l,n[1]=r+i*l,n[5]=t-a*l,n[9]=-s*c,n[2]=a-t*l,n[6]=i+r*l,n[10]=o*c}else if(t.order===`YXZ`){let t=c*u,r=c*d,i=l*u,a=l*d;n[0]=t+a*s,n[4]=i*s-r,n[8]=o*l,n[1]=o*d,n[5]=o*u,n[9]=-s,n[2]=r*s-i,n[6]=a+t*s,n[10]=o*c}else if(t.order===`ZXY`){let t=c*u,r=c*d,i=l*u,a=l*d;n[0]=t-a*s,n[4]=-o*d,n[8]=i+r*s,n[1]=r+i*s,n[5]=o*u,n[9]=a-t*s,n[2]=-o*l,n[6]=s,n[10]=o*c}else if(t.order===`ZYX`){let t=o*u,r=o*d,i=s*u,a=s*d;n[0]=c*u,n[4]=i*l-r,n[8]=t*l+a,n[1]=c*d,n[5]=a*l+t,n[9]=r*l-i,n[2]=-l,n[6]=s*c,n[10]=o*c}else if(t.order===`YZX`){let t=o*c,r=o*l,i=s*c,a=s*l;n[0]=c*u,n[4]=a-t*d,n[8]=i*d+r,n[1]=d,n[5]=o*u,n[9]=-s*u,n[2]=-l*u,n[6]=r*d+i,n[10]=t-a*d}else if(t.order===`XZY`){let t=o*c,r=o*l,i=s*c,a=s*l;n[0]=c*u,n[4]=-d,n[8]=l*u,n[1]=t*d+a,n[5]=o*u,n[9]=r*d-i,n[2]=i*d-r,n[6]=s*u,n[10]=a*d+t}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Jt,t,Yt)}lookAt(t,n,r){let i=this.elements;return Qt.subVectors(t,n),Qt.lengthSq()===0&&(Qt.z=1),Qt.normalize(),Xt.crossVectors(r,Qt),Xt.lengthSq()===0&&(Math.abs(r.z)===1?Qt.x+=1e-4:Qt.z+=1e-4,Qt.normalize(),Xt.crossVectors(r,Qt)),Xt.normalize(),Zt.crossVectors(Qt,Xt),i[0]=Xt.x,i[4]=Zt.x,i[8]=Qt.x,i[1]=Xt.y,i[5]=Zt.y,i[9]=Qt.y,i[2]=Xt.z,i[6]=Zt.z,i[10]=Qt.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let r=t.elements,i=n.elements,a=this.elements,o=r[0],s=r[4],c=r[8],l=r[12],u=r[1],d=r[5],f=r[9],p=r[13],m=r[2],h=r[6],g=r[10],_=r[14],v=r[3],y=r[7],b=r[11],x=r[15],S=i[0],C=i[4],w=i[8],T=i[12],E=i[1],D=i[5],O=i[9],k=i[13],A=i[2],j=i[6],M=i[10],ee=i[14],N=i[3],te=i[7],ne=i[11],re=i[15];return a[0]=o*S+s*E+c*A+l*N,a[4]=o*C+s*D+c*j+l*te,a[8]=o*w+s*O+c*M+l*ne,a[12]=o*T+s*k+c*ee+l*re,a[1]=u*S+d*E+f*A+p*N,a[5]=u*C+d*D+f*j+p*te,a[9]=u*w+d*O+f*M+p*ne,a[13]=u*T+d*k+f*ee+p*re,a[2]=m*S+h*E+g*A+_*N,a[6]=m*C+h*D+g*j+_*te,a[10]=m*w+h*O+g*M+_*ne,a[14]=m*T+h*k+g*ee+_*re,a[3]=v*S+y*E+b*A+x*N,a[7]=v*C+y*D+b*j+x*te,a[11]=v*w+y*O+b*M+x*ne,a[15]=v*T+y*k+b*ee+x*re,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){let t=this.elements,n=t[0],r=t[4],i=t[8],a=t[12],o=t[1],s=t[5],c=t[9],l=t[13],u=t[2],d=t[6],f=t[10],p=t[14],m=t[3],h=t[7],g=t[11],_=t[15],v=c*p-l*f,y=s*p-l*d,b=s*f-c*d,x=o*p-l*u,S=o*f-c*u,C=o*d-s*u;return n*(h*v-g*y+_*b)-r*(m*v-g*x+_*S)+i*(m*y-h*x+_*C)-a*(m*b-h*S+g*C)}determinantAffine(){let t=this.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10];return n*(o*u-s*l)-r*(a*u-s*c)+i*(a*l-o*c)}transpose(){let t=this.elements,n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,r){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=n,i[14]=r),this}invert(){let t=this.elements,n=t[0],r=t[1],i=t[2],a=t[3],o=t[4],s=t[5],c=t[6],l=t[7],u=t[8],d=t[9],f=t[10],p=t[11],m=t[12],h=t[13],g=t[14],_=t[15],v=n*s-r*o,y=n*c-i*o,b=n*l-a*o,x=r*c-i*s,S=r*l-a*s,C=i*l-a*c,w=u*h-d*m,T=u*g-f*m,E=u*_-p*m,D=d*g-f*h,O=d*_-p*h,k=f*_-p*g,A=v*k-y*O+b*D+x*E-S*T+C*w;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let j=1/A;return t[0]=(s*k-c*O+l*D)*j,t[1]=(i*O-r*k-a*D)*j,t[2]=(h*C-g*S+_*x)*j,t[3]=(f*S-d*C-p*x)*j,t[4]=(c*E-o*k-l*T)*j,t[5]=(n*k-i*E+a*T)*j,t[6]=(g*b-m*C-_*y)*j,t[7]=(u*C-f*b+p*y)*j,t[8]=(o*O-s*E+l*w)*j,t[9]=(r*E-n*O-a*w)*j,t[10]=(m*S-h*b+_*v)*j,t[11]=(d*b-u*S-p*v)*j,t[12]=(s*T-o*D-c*w)*j,t[13]=(n*D-r*T+i*w)*j,t[14]=(h*y-m*x-g*v)*j,t[15]=(u*x-d*y+f*v)*j,this}scale(t){let n=this.elements,r=t.x,i=t.y,a=t.z;return n[0]*=r,n[4]*=i,n[8]*=a,n[1]*=r,n[5]*=i,n[9]*=a,n[2]*=r,n[6]*=i,n[10]*=a,n[3]*=r,n[7]*=i,n[11]*=a,this}getMaxScaleOnAxis(){let t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],r=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,r,i))}makeTranslation(t,n,r){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,n,0,0,1,r,0,0,0,1),this}makeRotationX(t){let n=Math.cos(t),r=Math.sin(t);return this.set(1,0,0,0,0,n,-r,0,0,r,n,0,0,0,0,1),this}makeRotationY(t){let n=Math.cos(t),r=Math.sin(t);return this.set(n,0,r,0,0,1,0,0,-r,0,n,0,0,0,0,1),this}makeRotationZ(t){let n=Math.cos(t),r=Math.sin(t);return this.set(n,-r,0,0,r,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){let r=Math.cos(n),i=Math.sin(n),a=1-r,o=t.x,s=t.y,c=t.z,l=a*o,u=a*s;return this.set(l*o+r,l*s-i*c,l*c+i*s,0,l*s+i*c,u*s+r,u*c-i*o,0,l*c-i*s,u*c+i*o,a*c*c+r,0,0,0,0,1),this}makeScale(t,n,r){return this.set(t,0,0,0,0,n,0,0,0,0,r,0,0,0,0,1),this}makeShear(t,n,r,i,a,o){return this.set(1,r,a,0,t,1,o,0,n,i,1,0,0,0,0,1),this}compose(t,n,r){let i=this.elements,a=n._x,o=n._y,s=n._z,c=n._w,l=a+a,u=o+o,d=s+s,f=a*l,p=a*u,m=a*d,h=o*u,g=o*d,_=s*d,v=c*l,y=c*u,b=c*d,x=r.x,S=r.y,C=r.z;return i[0]=(1-(h+_))*x,i[1]=(p+b)*x,i[2]=(m-y)*x,i[3]=0,i[4]=(p-b)*S,i[5]=(1-(f+_))*S,i[6]=(g+v)*S,i[7]=0,i[8]=(m+y)*C,i[9]=(g-v)*C,i[10]=(1-(f+h))*C,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,n,r){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let a=this.determinantAffine();if(a===0)return r.set(1,1,1),n.identity(),this;let o=Kt.set(i[0],i[1],i[2]).length(),s=Kt.set(i[4],i[5],i[6]).length(),c=Kt.set(i[8],i[9],i[10]).length();a<0&&(o=-o),qt.copy(this);let l=1/o,u=1/s,d=1/c;return qt.elements[0]*=l,qt.elements[1]*=l,qt.elements[2]*=l,qt.elements[4]*=u,qt.elements[5]*=u,qt.elements[6]*=u,qt.elements[8]*=d,qt.elements[9]*=d,qt.elements[10]*=d,n.setFromRotationMatrix(qt),r.x=o,r.y=s,r.z=c,this}makePerspective(t,n,r,i,a,o,s=$e,c=!1){let l=this.elements,u=2*a/(n-t),d=2*a/(r-i),f=(n+t)/(n-t),p=(r+i)/(r-i),m,h;if(c)m=a/(o-a),h=o*a/(o-a);else if(s===2e3)m=-(o+a)/(o-a),h=-2*o*a/(o-a);else if(s===2001)m=-o/(o-a),h=-o*a/(o-a);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+s);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=d,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=h,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,n,r,i,a,o,s=$e,c=!1){let l=this.elements,u=2/(n-t),d=2/(r-i),f=-(n+t)/(n-t),p=-(r+i)/(r-i),m,h;if(c)m=1/(o-a),h=o/(o-a);else if(s===2e3)m=-2/(o-a),h=-(o+a)/(o-a);else if(s===2001)m=-1/(o-a),h=-a/(o-a);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+s);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=d,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=m,l[14]=h,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let n=this.elements,r=t.elements;for(let t=0;t<16;t++)if(n[t]!==r[t])return!1;return!0}fromArray(t,n=0){for(let r=0;r<16;r++)this.elements[r]=t[r+n];return this}toArray(t=[],n=0){let r=this.elements;return t[n]=r[0],t[n+1]=r[1],t[n+2]=r[2],t[n+3]=r[3],t[n+4]=r[4],t[n+5]=r[5],t[n+6]=r[6],t[n+7]=r[7],t[n+8]=r[8],t[n+9]=r[9],t[n+10]=r[10],t[n+11]=r[11],t[n+12]=r[12],t[n+13]=r[13],t[n+14]=r[14],t[n+15]=r[15],t}};a=Gt,a.prototype.isMatrix4=!0;var Kt=new H,qt=new Gt,Jt=new H(0,0,0),Yt=new H(1,1,1),Xt=new H,Zt=new H,Qt=new H,$t=new Gt,en=new St,tn=class t{constructor(n=0,r=0,i=0,a=t.DEFAULT_ORDER){this.isEuler=!0,this._x=n,this._y=r,this._z=i,this._order=a}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,r,i=this._order){return this._x=t,this._y=n,this._z=r,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,r=!0){let i=t.elements,a=i[0],o=i[4],s=i[8],c=i[1],l=i[5],u=i[9],d=i[2],f=i[6],p=i[10];switch(n){case`XYZ`:this._y=Math.asin(ht(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,a)):(this._x=Math.atan2(f,l),this._z=0);break;case`YXZ`:this._x=Math.asin(-ht(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(s,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,a),this._z=0);break;case`ZXY`:this._x=Math.asin(ht(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,a));break;case`ZYX`:this._y=Math.asin(-ht(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,a)):(this._x=0,this._z=Math.atan2(-o,l));break;case`YZX`:this._z=Math.asin(ht(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,a)):(this._x=0,this._y=Math.atan2(s,p));break;case`XZY`:this._z=Math.asin(-ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(s,a)):(this._x=Math.atan2(-u,p),this._y=0);break;default:z(`Euler: .setFromRotationMatrix() encountered an unknown order: `+n)}return this._order=n,r===!0&&this._onChangeCallback(),this}setFromQuaternion(t,n,r){return $t.makeRotationFromQuaternion(t),this.setFromRotationMatrix($t,n,r)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return en.setFromEuler(this),this.setFromQuaternion(en,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};tn.DEFAULT_ORDER=`XYZ`;var nn=class{constructor(){this.mask=1}set(t){this.mask=1<<t>>>0}enable(t){this.mask|=1<<t}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t}disable(t){this.mask&=~(1<<t)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return!!(this.mask&1<<t)}},rn=0,an=new H,on=new St,sn=new Gt,cn=new H,ln=new H,un=new H,dn=new St,fn=new H(1,0,0),pn=new H(0,1,0),mn=new H(0,0,1),hn={type:`added`},gn={type:`removed`},_n={type:`childadded`,child:null},vn={type:`childremoved`,child:null},yn=class t extends ut{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rn++}),this.uuid=mt(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=t.DEFAULT_UP.clone();let n=new H,r=new tn,i=new St,a=new H(1,1,1);function o(){i.setFromEuler(r,!1)}function s(){r.setFromQuaternion(i,void 0,!1)}r._onChange(o),i._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:n},rotation:{configurable:!0,enumerable:!0,value:r},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new Gt},normalMatrix:{value:new U}}),this.matrix=new Gt,this.matrixWorld=new Gt,this.matrixAutoUpdate=t.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new nn,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return on.setFromAxisAngle(t,n),this.quaternion.multiply(on),this}rotateOnWorldAxis(t,n){return on.setFromAxisAngle(t,n),this.quaternion.premultiply(on),this}rotateX(t){return this.rotateOnAxis(fn,t)}rotateY(t){return this.rotateOnAxis(pn,t)}rotateZ(t){return this.rotateOnAxis(mn,t)}translateOnAxis(t,n){return an.copy(t).applyQuaternion(this.quaternion),this.position.add(an.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis(fn,t)}translateY(t){return this.translateOnAxis(pn,t)}translateZ(t){return this.translateOnAxis(mn,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(sn.copy(this.matrixWorld).invert())}lookAt(t,n,r){t.isVector3?cn.copy(t):cn.set(t,n,r);let i=this.parent;this.updateWorldMatrix(!0,!1),ln.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?sn.lookAt(ln,cn,this.up):sn.lookAt(cn,ln,this.up),this.quaternion.setFromRotationMatrix(sn),i&&(sn.extractRotation(i.matrixWorld),on.setFromRotationMatrix(sn),this.quaternion.premultiply(on.invert()))}add(t){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return t===this?(B(`Object3D.add: object can't be added as a child of itself.`,t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(hn),_n.child=t,this.dispatchEvent(_n),_n.child=null):B(`Object3D.add: object not an instance of THREE.Object3D.`,t),this)}remove(t){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.remove(arguments[t]);return this}let n=this.children.indexOf(t);return n!==-1&&(t.parent=null,this.children.splice(n,1),t.dispatchEvent(gn),vn.child=t,this.dispatchEvent(vn),vn.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),sn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),sn.multiply(t.parent.matrixWorld)),t.applyMatrix4(sn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(hn),_n.child=t,this.dispatchEvent(_n),_n.child=null,this}getObjectById(t){return this.getObjectByProperty(`id`,t)}getObjectByName(t){return this.getObjectByProperty(`name`,t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let r=0,i=this.children.length;r<i;r++){let i=this.children[r].getObjectByProperty(t,n);if(i!==void 0)return i}}getObjectsByProperty(t,n,r=[]){this[t]===n&&r.push(this);let i=this.children;for(let a=0,o=i.length;a<o;a++)i[a].getObjectsByProperty(t,n,r);return r}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ln,t,un),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ln,dn,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let n=this.children;for(let r=0,i=n.length;r<i;r++)n[r].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let n=this.children;for(let r=0,i=n.length;r<i;r++)n[r].traverseVisible(t)}traverseAncestors(t){let n=this.parent;n!==null&&(t(n),n.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let n=t.x,r=t.y,i=t.z,a=this.matrix.elements;a[12]+=n-a[0]*n-a[4]*r-a[8]*i,a[13]+=r-a[1]*n-a[5]*r-a[9]*i,a[14]+=i-a[2]*n-a[6]*r-a[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let n=this.children;for(let r=0,i=n.length;r<i;r++)n[r].updateMatrixWorld(t)}updateWorldMatrix(t,n,r=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||r)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,r=!0),n===!0){let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateWorldMatrix(!1,!0,r)}}toJSON(t){let n=t===void 0||typeof t==`string`,r={};n&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type=`InstancedMesh`,i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type=`BatchedMesh`,i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(t=>({...t,boundingBox:t.boundingBox?t.boundingBox.toJSON():void 0,boundingSphere:t.boundingSphere?t.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(t=>({...t})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function a(n,r){return n[r.uuid]===void 0&&(n[r.uuid]=r.toJSON(t)),r.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=a(t.geometries,this.geometry);let n=this.geometry.parameters;if(n!==void 0&&n.shapes!==void 0){let r=n.shapes;if(Array.isArray(r))for(let n=0,i=r.length;n<i;n++){let i=r[n];a(t.shapes,i)}else a(t.shapes,r)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let n=[];for(let r=0,i=this.material.length;r<i;r++)n.push(a(t.materials,this.material[r]));i.material=n}else i.material=a(t.materials,this.material)}if(this.children.length>0){i.children=[];for(let n=0;n<this.children.length;n++)i.children.push(this.children[n].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let n=0;n<this.animations.length;n++){let r=this.animations[n];i.animations.push(a(t.animations,r))}}if(n){let n=o(t.geometries),i=o(t.materials),a=o(t.textures),s=o(t.images),c=o(t.shapes),l=o(t.skeletons),u=o(t.animations),d=o(t.nodes);n.length>0&&(r.geometries=n),i.length>0&&(r.materials=i),a.length>0&&(r.textures=a),s.length>0&&(r.images=s),c.length>0&&(r.shapes=c),l.length>0&&(r.skeletons=l),u.length>0&&(r.animations=u),d.length>0&&(r.nodes=d)}return r.object=i,r;function o(t){let n=[];for(let r in t){let i=t[r];delete i.metadata,n.push(i)}return n}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot===null?null:t.pivot.clone(),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let n=0;n<t.children.length;n++){let r=t.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};yn.DEFAULT_UP=new H(0,1,0),yn.DEFAULT_MATRIX_AUTO_UPDATE=!0,yn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var W=class extends yn{constructor(){super(),this.isGroup=!0,this.type=`Group`}},bn={type:`move`},xn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new W,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new W,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new W,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let n=this._hand;if(n)for(let r of t.hand.values())this._getHandJoint(n,r)}return this.dispatchEvent({type:`connected`,data:t}),this}disconnect(t){return this.dispatchEvent({type:`disconnected`,data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,n,r){let i=null,a=null,o=null,s=this._targetRay,c=this._grip,l=this._hand;if(t&&n.session.visibilityState!==`visible-blurred`){if(l&&t.hand){o=!0;for(let i of t.hand.values()){let t=n.getJointPose(i,r),a=this._getHandJoint(l,i);t!==null&&(a.matrix.fromArray(t.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,a.jointRadius=t.radius),a.visible=t!==null}let i=l.joints[`index-finger-tip`],a=l.joints[`thumb-tip`],s=i.position.distanceTo(a.position);l.inputState.pinching&&s>.025?(l.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:t.handedness,target:this})):!l.inputState.pinching&&s<=.015&&(l.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(a=n.getPose(t.gripSpace,r),a!==null&&(c.matrix.fromArray(a.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,a.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(a.linearVelocity)):c.hasLinearVelocity=!1,a.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(a.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:`gripUpdated`,data:t,target:this})));s!==null&&(i=n.getPose(t.targetRaySpace,r),i===null&&a!==null&&(i=a),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,this.dispatchEvent(bn)))}return s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,n){if(t.joints[n.jointName]===void 0){let r=new W;r.matrixAutoUpdate=!1,r.visible=!1,t.joints[n.jointName]=r,t.add(r)}return t.joints[n.jointName]}},Sn={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Cn={h:0,s:0,l:0},wn={h:0,s:0,l:0};function Tn(t,n,r){return r<0&&(r+=1),r>1&&--r,r<1/6?t+(n-t)*6*r:r<1/2?n:r<2/3?t+(n-t)*6*(2/3-r):t}var G=class{constructor(t,n,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,n,r)}set(t,n,r){if(n===void 0&&r===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n==`number`?this.setHex(n):typeof n==`string`&&this.setStyle(n)}else this.setRGB(t,n,r);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,n=qe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,kt.colorSpaceToWorking(this,n),this}setRGB(t,n,r,i=kt.workingColorSpace){return this.r=t,this.g=n,this.b=r,kt.colorSpaceToWorking(this,i),this}setHSL(t,n,r,i=kt.workingColorSpace){if(t=gt(t,1),n=ht(n,0,1),r=ht(r,0,1),n===0)this.r=this.g=this.b=r;else{let i=r<=.5?r*(1+n):r+n-r*n,a=2*r-i;this.r=Tn(a,i,t+1/3),this.g=Tn(a,i,t),this.b=Tn(a,i,t-1/3)}return kt.colorSpaceToWorking(this,i),this}setStyle(t,n=qe){function r(n){n!==void 0&&parseFloat(n)<1&&z(`Color: Alpha component of `+t+` will be ignored.`)}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let a,o=i[1],s=i[2];switch(o){case`rgb`:case`rgba`:if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return r(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,n);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return r(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,n);break;case`hsl`:case`hsla`:if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return r(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,n);break;default:z(`Color: Unknown color model `+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,n);if(a===6)return this.setHex(parseInt(r,16),n);z(`Color: Invalid hex color `+t)}else if(t&&t.length>0)return this.setColorName(t,n);return this}setColorName(t,n=qe){let r=Sn[t.toLowerCase()];return r===void 0?z(`Color: Unknown color `+t):this.setHex(r,n),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=At(t.r),this.g=At(t.g),this.b=At(t.b),this}copyLinearToSRGB(t){return this.r=jt(t.r),this.g=jt(t.g),this.b=jt(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=qe){return kt.workingToColorSpace(En.copy(this),t),Math.round(ht(En.r*255,0,255))*65536+Math.round(ht(En.g*255,0,255))*256+Math.round(ht(En.b*255,0,255))}getHexString(t=qe){return(`000000`+this.getHex(t).toString(16)).slice(-6)}getHSL(t,n=kt.workingColorSpace){kt.workingToColorSpace(En.copy(this),n);let r=En.r,i=En.g,a=En.b,o=Math.max(r,i,a),s=Math.min(r,i,a),c,l,u=(s+o)/2;if(s===o)c=0,l=0;else{let t=o-s;switch(l=u<=.5?t/(o+s):t/(2-o-s),o){case r:c=(i-a)/t+(i<a?6:0);break;case i:c=(a-r)/t+2;break;case a:c=(r-i)/t+4}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,n=kt.workingColorSpace){return kt.workingToColorSpace(En.copy(this),n),t.r=En.r,t.g=En.g,t.b=En.b,t}getStyle(t=qe){kt.workingToColorSpace(En.copy(this),t);let n=En.r,r=En.g,i=En.b;return t===`srgb`?`rgb(${Math.round(n*255)},${Math.round(r*255)},${Math.round(i*255)})`:`color(${t} ${n.toFixed(3)} ${r.toFixed(3)} ${i.toFixed(3)})`}offsetHSL(t,n,r){return this.getHSL(Cn),this.setHSL(Cn.h+t,Cn.s+n,Cn.l+r)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,n){return this.r=t.r+n.r,this.g=t.g+n.g,this.b=t.b+n.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,n){return this.r+=(t.r-this.r)*n,this.g+=(t.g-this.g)*n,this.b+=(t.b-this.b)*n,this}lerpColors(t,n,r){return this.r=t.r+(n.r-t.r)*r,this.g=t.g+(n.g-t.g)*r,this.b=t.b+(n.b-t.b)*r,this}lerpHSL(t,n){this.getHSL(Cn),t.getHSL(wn);let r=_t(Cn.h,wn.h,n),i=_t(Cn.s,wn.s,n),a=_t(Cn.l,wn.l,n);return this.setHSL(r,i,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let n=this.r,r=this.g,i=this.b,a=t.elements;return this.r=a[0]*n+a[3]*r+a[6]*i,this.g=a[1]*n+a[4]*r+a[7]*i,this.b=a[2]*n+a[5]*r+a[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,n=0){return this.r=t[n],this.g=t[n+1],this.b=t[n+2],this}toArray(t=[],n=0){return t[n]=this.r,t[n+1]=this.g,t[n+2]=this.b,t}fromBufferAttribute(t,n){return this.r=t.getX(n),this.g=t.getY(n),this.b=t.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},En=new G;G.NAMES=Sn;var Dn=class t{constructor(t,n=25e-5){this.isFogExp2=!0,this.name=``,this.color=new G(t),this.density=n}clone(){return new t(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},On=class extends yn{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new tn,this.environmentIntensity=1,this.environmentRotation=new tn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(t,n){return super.copy(t,n),this.background=t.background===null?null:t.background.clone(),this.environment=t.environment===null?null:t.environment.clone(),this.fog=t.fog===null?null:t.fog.clone(),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial===null?null:t.overrideMaterial.clone(),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let n=super.toJSON(t);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}},kn=new H,An=new H,jn=new H,Mn=new H,Nn=new H,Pn=new H,Fn=new H,In=new H,Ln=new H,Rn=new H,zn=new Bt,Bn=new Bt,Vn=new Bt,Hn=class t{constructor(t=new H,n=new H,r=new H){this.a=t,this.b=n,this.c=r}static getNormal(t,n,r,i){i.subVectors(r,n),kn.subVectors(t,n),i.cross(kn);let a=i.lengthSq();return a>0?i.multiplyScalar(1/Math.sqrt(a)):i.set(0,0,0)}static getBarycoord(t,n,r,i,a){kn.subVectors(i,n),An.subVectors(r,n),jn.subVectors(t,n);let o=kn.dot(kn),s=kn.dot(An),c=kn.dot(jn),l=An.dot(An),u=An.dot(jn),d=o*l-s*s;if(d===0)return a.set(0,0,0),null;let f=1/d,p=(l*c-s*u)*f,m=(o*u-s*c)*f;return a.set(1-p-m,m,p)}static containsPoint(t,n,r,i){return this.getBarycoord(t,n,r,i,Mn)!==null&&Mn.x>=0&&Mn.y>=0&&Mn.x+Mn.y<=1}static getInterpolation(t,n,r,i,a,o,s,c){return this.getBarycoord(t,n,r,i,Mn)===null?(c.x=0,c.y=0,`z`in c&&(c.z=0),`w`in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(a,Mn.x),c.addScaledVector(o,Mn.y),c.addScaledVector(s,Mn.z),c)}static getInterpolatedAttribute(t,n,r,i,a,o){return zn.setScalar(0),Bn.setScalar(0),Vn.setScalar(0),zn.fromBufferAttribute(t,n),Bn.fromBufferAttribute(t,r),Vn.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(zn,a.x),o.addScaledVector(Bn,a.y),o.addScaledVector(Vn,a.z),o}static isFrontFacing(t,n,r,i){return kn.subVectors(r,n),An.subVectors(t,n),kn.cross(An).dot(i)<0}set(t,n,r){return this.a.copy(t),this.b.copy(n),this.c.copy(r),this}setFromPointsAndIndices(t,n,r,i){return this.a.copy(t[n]),this.b.copy(t[r]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,n,r,i){return this.a.fromBufferAttribute(t,n),this.b.fromBufferAttribute(t,r),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return kn.subVectors(this.c,this.b),An.subVectors(this.a,this.b),kn.cross(An).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(n){return t.getNormal(this.a,this.b,this.c,n)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(n,r){return t.getBarycoord(n,this.a,this.b,this.c,r)}getInterpolation(n,r,i,a,o){return t.getInterpolation(n,this.a,this.b,this.c,r,i,a,o)}containsPoint(n){return t.containsPoint(n,this.a,this.b,this.c)}isFrontFacing(n){return t.isFrontFacing(this.a,this.b,this.c,n)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,n){let r=this.a,i=this.b,a=this.c,o,s;Nn.subVectors(i,r),Pn.subVectors(a,r),In.subVectors(t,r);let c=Nn.dot(In),l=Pn.dot(In);if(c<=0&&l<=0)return n.copy(r);Ln.subVectors(t,i);let u=Nn.dot(Ln),d=Pn.dot(Ln);if(u>=0&&d<=u)return n.copy(i);let f=c*d-u*l;if(f<=0&&c>=0&&u<=0&&c-u>0)return o=c/(c-u),n.copy(r).addScaledVector(Nn,o);Rn.subVectors(t,a);let p=Nn.dot(Rn),m=Pn.dot(Rn);if(m>=0&&p<=m)return n.copy(a);let h=p*l-c*m;if(h<=0&&l>=0&&m<=0)return s=l/(l-m),n.copy(r).addScaledVector(Pn,s);let g=u*m-p*d;if(g<=0&&d-u>=0&&p-m>=0)return Fn.subVectors(a,i),s=(d-u)/(d-u+(p-m)),n.copy(i).addScaledVector(Fn,s);let _=1/(g+h+f);return o=h*_,s=f*_,n.copy(r).addScaledVector(Nn,o).addScaledVector(Pn,s)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Un=class{constructor(t=new H(1/0,1/0,1/0),n=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=n}set(t,n){return this.min.copy(t),this.max.copy(n),this}setFromArray(t){this.makeEmpty();for(let n=0,r=t.length;n<r;n+=3)this.expandByPoint(Gn.fromArray(t,n));return this}setFromBufferAttribute(t){this.makeEmpty();for(let n=0,r=t.count;n<r;n++)this.expandByPoint(Gn.fromBufferAttribute(t,n));return this}setFromPoints(t){this.makeEmpty();for(let n=0,r=t.length;n<r;n++)this.expandByPoint(t[n]);return this}setFromCenterAndSize(t,n){let r=Gn.copy(n).multiplyScalar(.5);return this.min.copy(t).sub(r),this.max.copy(t).add(r),this}setFromObject(t,n=!1){return this.makeEmpty(),this.expandByObject(t,n)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,n=!1){t.updateWorldMatrix(!1,!1);let r=t.geometry;if(r!==void 0){let i=r.getAttribute(`position`);if(n===!0&&i!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let n=0,r=i.count;n<r;n++)t.isMesh===!0?t.getVertexPosition(n,Gn):Gn.fromBufferAttribute(i,n),Gn.applyMatrix4(t.matrixWorld),this.expandByPoint(Gn);else t.boundingBox===void 0?(r.boundingBox===null&&r.computeBoundingBox(),Kn.copy(r.boundingBox)):(t.boundingBox===null&&t.computeBoundingBox(),Kn.copy(t.boundingBox)),Kn.applyMatrix4(t.matrixWorld),this.union(Kn)}let i=t.children;for(let t=0,r=i.length;t<r;t++)this.expandByObject(i[t],n);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,n){return n.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Gn),Gn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let n,r;return t.normal.x>0?(n=t.normal.x*this.min.x,r=t.normal.x*this.max.x):(n=t.normal.x*this.max.x,r=t.normal.x*this.min.x),t.normal.y>0?(n+=t.normal.y*this.min.y,r+=t.normal.y*this.max.y):(n+=t.normal.y*this.max.y,r+=t.normal.y*this.min.y),t.normal.z>0?(n+=t.normal.z*this.min.z,r+=t.normal.z*this.max.z):(n+=t.normal.z*this.max.z,r+=t.normal.z*this.min.z),n<=-t.constant&&r>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter($n),er.subVectors(this.max,$n),qn.subVectors(t.a,$n),Jn.subVectors(t.b,$n),Yn.subVectors(t.c,$n),Xn.subVectors(Jn,qn),Zn.subVectors(Yn,Jn),Qn.subVectors(qn,Yn);let n=[0,-Xn.z,Xn.y,0,-Zn.z,Zn.y,0,-Qn.z,Qn.y,Xn.z,0,-Xn.x,Zn.z,0,-Zn.x,Qn.z,0,-Qn.x,-Xn.y,Xn.x,0,-Zn.y,Zn.x,0,-Qn.y,Qn.x,0];return!rr(n,qn,Jn,Yn,er)||(n=[1,0,0,0,1,0,0,0,1],!rr(n,qn,Jn,Yn,er))?!1:(tr.crossVectors(Xn,Zn),n=[tr.x,tr.y,tr.z],rr(n,qn,Jn,Yn,er))}clampPoint(t,n){return n.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Gn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Gn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()||(Wn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Wn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Wn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Wn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Wn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Wn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Wn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Wn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Wn)),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Wn=[new H,new H,new H,new H,new H,new H,new H,new H],Gn=new H,Kn=new Un,qn=new H,Jn=new H,Yn=new H,Xn=new H,Zn=new H,Qn=new H,$n=new H,er=new H,tr=new H,nr=new H;function rr(t,n,r,i,a){for(let o=0,s=t.length-3;o<=s;o+=3){nr.fromArray(t,o);let s=a.x*Math.abs(nr.x)+a.y*Math.abs(nr.y)+a.z*Math.abs(nr.z),c=n.dot(nr),l=r.dot(nr),u=i.dot(nr);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>s)return!1}return!0}var ir=new H,ar=new V,or=0,sr=class extends ut{constructor(t,n,r=!1){if(super(),Array.isArray(t))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:or++}),this.name=``,this.array=t,this.itemSize=n,this.count=t===void 0?0:t.length/n,this.normalized=r,this.usage=Qe,this.updateRanges=[],this.gpuType=T,this.version=0,this._normalizationScale=t===void 0?void 0:yt(t)}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,n,r){t*=this.itemSize,r*=n.itemSize;for(let i=0,a=this.itemSize;i<a;i++)this.array[t+i]=n.array[r+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let n=0,r=this.count;n<r;n++)ar.fromBufferAttribute(this,n),ar.applyMatrix3(t),this.setXY(n,ar.x,ar.y);else if(this.itemSize===3)for(let n=0,r=this.count;n<r;n++)ir.fromBufferAttribute(this,n),ir.applyMatrix3(t),this.setXYZ(n,ir.x,ir.y,ir.z);return this}applyMatrix4(t){for(let n=0,r=this.count;n<r;n++)ir.fromBufferAttribute(this,n),ir.applyMatrix4(t),this.setXYZ(n,ir.x,ir.y,ir.z);return this}applyNormalMatrix(t){for(let n=0,r=this.count;n<r;n++)ir.fromBufferAttribute(this,n),ir.applyNormalMatrix(t),this.setXYZ(n,ir.x,ir.y,ir.z);return this}transformDirection(t){for(let n=0,r=this.count;n<r;n++)ir.fromBufferAttribute(this,n),ir.transformDirection(t),this.setXYZ(n,ir.x,ir.y,ir.z);return this}set(t,n=0){return this.array.set(t,n),this}getComponent(t,n){let r=this.array[t*this.itemSize+n];return this.normalized&&(r=this._denormalize(r)),r}setComponent(t,n,r){return this.normalized&&(r=this._normalize(r)),this.array[t*this.itemSize+n]=r,this}getX(t){let n=this.array[t*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize]=n,this}getY(t){let n=this.array[t*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+1]=n,this}getZ(t){let n=this.array[t*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+2]=n,this}getW(t){let n=this.array[t*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+3]=n,this}setXY(t,n,r){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=n,this.array[t+1]=r,this}setXYZ(t,n,r,i){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[t+0]=n,this.array[t+1]=r,this.array[t+2]=i,this}setXYZW(t,n,r,i,a){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),r=this._normalize(r),i=this._normalize(i),a=this._normalize(a)),this.array[t+0]=n,this.array[t+1]=r,this.array[t+2]=i,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(t){let n=this._normalizationScale;return n===void 0?bt(t,this.array):Math.max(t/n,-1)}_normalize(t){let n=this._normalizationScale;return n===void 0?xt(t,this.array):Math.round(t*n)}},cr=class extends sr{constructor(t,n,r){super(new Uint16Array(t),n,r)}},lr=class extends sr{constructor(t,n,r){super(new Uint32Array(t),n,r)}},ur=class extends sr{constructor(t,n,r){super(new Float32Array(t),n,r)}},dr=new Un,fr=new H,pr=new H,mr=class{constructor(t=new H,n=-1){this.isSphere=!0,this.center=t,this.radius=n}set(t,n){return this.center.copy(t),this.radius=n,this}setFromPoints(t,n){let r=this.center;n===void 0?dr.setFromPoints(t).getCenter(r):r.copy(n);let i=0;for(let n=0,a=t.length;n<a;n++)i=Math.max(i,r.distanceToSquared(t[n]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let n=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=n*n}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,n){let r=this.center.distanceToSquared(t);return n.copy(t),r>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius*=t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;fr.subVectors(t,this.center);let n=fr.lengthSq();if(n>this.radius*this.radius){let t=Math.sqrt(n),r=(t-this.radius)*.5;this.center.addScaledVector(fr,r/t),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(pr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(fr.copy(t.center).add(pr)),this.expandByPoint(fr.copy(t.center).sub(pr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},hr=0,gr=new Gt,_r=new yn,vr=new H,yr=new Un,br=new Un,xr=new H,Sr=class t extends ut{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hr++}),this.uuid=mt(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return this.index=Array.isArray(t)?new(et(t)?lr:cr)(t,1):t,this}setIndirect(t,n=0){return this.indirect=t,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,n){return this.attributes[t]=n,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,n,r=0){this.groups.push({start:t,count:n,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(t,n){this.drawRange.start=t,this.drawRange.count=n}applyMatrix4(t){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(t),n.needsUpdate=!0);let r=this.attributes.normal;if(r!==void 0){let n=new U().getNormalMatrix(t);r.applyNormalMatrix(n),r.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return gr.makeRotationFromQuaternion(t),this.applyMatrix4(gr),this}rotateX(t){return gr.makeRotationX(t),this.applyMatrix4(gr),this}rotateY(t){return gr.makeRotationY(t),this.applyMatrix4(gr),this}rotateZ(t){return gr.makeRotationZ(t),this.applyMatrix4(gr),this}translate(t,n,r){return gr.makeTranslation(t,n,r),this.applyMatrix4(gr),this}scale(t,n,r){return gr.makeScale(t,n,r),this.applyMatrix4(gr),this}lookAt(t){return _r.lookAt(t),_r.updateMatrix(),this.applyMatrix4(_r.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vr).negate(),this.translate(vr.x,vr.y,vr.z),this}setFromPoints(t){let n=this.getAttribute(`position`);if(n===void 0){let n=[];for(let r=0,i=t.length;r<i;r++){let i=t[r];n.push(i.x,i.y,i.z||0)}this.setAttribute(`position`,new ur(n,3))}else{let r=Math.min(t.length,n.count);for(let i=0;i<r;i++){let r=t[i];n.setXYZ(i,r.x,r.y,r.z||0)}t.length>n.count&&z(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Un);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute)B(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));else{if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),n)for(let t=0,r=n.length;t<r;t++){let r=n[t];yr.setFromBufferAttribute(r),this.morphTargetsRelative?(xr.addVectors(this.boundingBox.min,yr.min),this.boundingBox.expandByPoint(xr),xr.addVectors(this.boundingBox.max,yr.max),this.boundingBox.expandByPoint(xr)):(this.boundingBox.expandByPoint(yr.min),this.boundingBox.expandByPoint(yr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&B(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mr);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute)B(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new H,1/0);else if(t){let r=this.boundingSphere.center;if(yr.setFromBufferAttribute(t),n)for(let t=0,r=n.length;t<r;t++){let r=n[t];br.setFromBufferAttribute(r),this.morphTargetsRelative?(xr.addVectors(yr.min,br.min),yr.expandByPoint(xr),xr.addVectors(yr.max,br.max),yr.expandByPoint(xr)):(yr.expandByPoint(br.min),yr.expandByPoint(br.max))}yr.getCenter(r);let i=0;for(let n=0,a=t.count;n<a;n++)xr.fromBufferAttribute(t,n),i=Math.max(i,r.distanceToSquared(xr));if(n)for(let a=0,o=n.length;a<o;a++){let o=n[a],s=this.morphTargetsRelative;for(let n=0,a=o.count;n<a;n++)xr.fromBufferAttribute(o,n),s&&(vr.fromBufferAttribute(t,n),xr.add(vr)),i=Math.max(i,r.distanceToSquared(xr))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&B(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let t=this.index,n=this.attributes;if(t===null||n.position===void 0||n.normal===void 0||n.uv===void 0){B(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let r=n.position,i=n.normal,a=n.uv,o=this.getAttribute(`tangent`);(o===void 0||o.count!==r.count)&&(o=new sr(new Float32Array(4*r.count),4),this.setAttribute(`tangent`,o));let s=[],c=[],l=new Uint8Array(r.count);for(let t=0;t<r.count;t++)s[t]=new H,c[t]=new H;let u=new H,d=new H,f=new H,p=new V,m=new V,h=new V,g=new H,_=new H;function v(t,n,i){l[t]=l[n]=l[i]=1,u.fromBufferAttribute(r,t),d.fromBufferAttribute(r,n),f.fromBufferAttribute(r,i),p.fromBufferAttribute(a,t),m.fromBufferAttribute(a,n),h.fromBufferAttribute(a,i),d.sub(u),f.sub(u),m.sub(p),h.sub(p);let o=1/(m.x*h.y-h.x*m.y);isFinite(o)&&(g.copy(d).multiplyScalar(h.y).addScaledVector(f,-m.y).multiplyScalar(o),_.copy(f).multiplyScalar(m.x).addScaledVector(d,-h.x).multiplyScalar(o),s[t].add(g),s[n].add(g),s[i].add(g),c[t].add(_),c[n].add(_),c[i].add(_))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let n=0,r=y.length;n<r;++n){let r=y[n],i=r.start,a=r.count;for(let n=i,r=i+a;n<r;n+=3)v(t.getX(n+0),t.getX(n+1),t.getX(n+2))}let b=new H,x=new H,S=new H,C=new H;function w(t){S.fromBufferAttribute(i,t),C.copy(S);let n=s[t];b.copy(n),b.sub(S.multiplyScalar(S.dot(n))).normalize(),x.crossVectors(C,n);let r=x.dot(c[t])<0?-1:1;o.setXYZW(t,b.x,b.y,b.z,r)}for(let t=0,n=r.count;t<n;++t)l[t]&&w(t);this._transformed=!0}computeVertexNormals(){let t=this.index,n=this.getAttribute(`position`);if(n!==void 0){let r=this.getAttribute(`normal`);if(r===void 0||r.count!==n.count)r=new sr(new Float32Array(n.count*3),3),this.setAttribute(`normal`,r);else for(let t=0,n=r.count;t<n;t++)r.setXYZ(t,0,0,0);let i=new H,a=new H,o=new H,s=new H,c=new H,l=new H,u=new H,d=new H;if(t)for(let f=0,p=t.count;f<p;f+=3){let p=t.getX(f+0),m=t.getX(f+1),h=t.getX(f+2);i.fromBufferAttribute(n,p),a.fromBufferAttribute(n,m),o.fromBufferAttribute(n,h),u.subVectors(o,a),d.subVectors(i,a),u.cross(d),s.fromBufferAttribute(r,p),c.fromBufferAttribute(r,m),l.fromBufferAttribute(r,h),s.add(u),c.add(u),l.add(u),r.setXYZ(p,s.x,s.y,s.z),r.setXYZ(m,c.x,c.y,c.z),r.setXYZ(h,l.x,l.y,l.z)}else for(let t=0,s=n.count;t<s;t+=3)i.fromBufferAttribute(n,t+0),a.fromBufferAttribute(n,t+1),o.fromBufferAttribute(n,t+2),u.subVectors(o,a),d.subVectors(i,a),u.cross(d),r.setXYZ(t+0,u.x,u.y,u.z),r.setXYZ(t+1,u.x,u.y,u.z),r.setXYZ(t+2,u.x,u.y,u.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let n=0,r=t.count;n<r;n++)xr.fromBufferAttribute(t,n),xr.normalize(),t.setXYZ(n,xr.x,xr.y,xr.z)}toNonIndexed(){function n(t,n){let r=t.array,i=t.itemSize,a=t.normalized,o=new r.constructor(n.length*i),s=0,c=0;for(let a=0,l=n.length;a<l;a++){s=t.isInterleavedBufferAttribute?n[a]*t.data.stride+t.offset:n[a]*i;for(let t=0;t<i;t++)o[c++]=r[s++]}return new sr(o,i,a)}if(this.index===null)return z(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let r=new t,i=this.index.array,a=this.attributes;for(let t in a){let o=a[t],s=n(o,i);r.setAttribute(t,s)}let o=this.morphAttributes;for(let t in o){let a=[],s=o[t];for(let t=0,r=s.length;t<r;t++){let r=s[t],o=n(r,i);a.push(o)}r.morphAttributes[t]=a}r.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let t=0,n=s.length;t<n;t++){let n=s[t];r.addGroup(n.start,n.count,n.materialIndex)}return r}toJSON(){let t={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let n=this.parameters;for(let r in n)n[r]!==void 0&&(t[r]=n[r]);return t}t.data={attributes:{}};let n=this.index;n!==null&&(t.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let r=this.attributes;for(let n in r){let i=r[n];t.data.attributes[n]=i.toJSON(t.data)}let i={},a=!1;for(let n in this.morphAttributes){let r=this.morphAttributes[n],o=[];for(let n=0,i=r.length;n<i;n++){let i=r[n];o.push(i.toJSON(t.data))}o.length>0&&(i[n]=o,a=!0)}a&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let s=this.boundingSphere;return s!==null&&(t.data.boundingSphere=s.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=t.name;let r=t.index;r!==null&&this.setIndex(r.clone());let i=t.attributes;for(let t in i){let r=i[t];this.setAttribute(t,r.clone(n))}let a=t.morphAttributes;for(let t in a){let r=[],i=a[t];for(let t=0,a=i.length;t<a;t++)r.push(i[t].clone(n));this.morphAttributes[t]=r}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let t=0,n=o.length;t<n;t++){let n=o[t];this.addGroup(n.start,n.count,n.materialIndex)}let s=t.boundingBox;s!==null&&(this.boundingBox=s.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Cr=new H,wr=new H,Tr=new U,Er=class{constructor(t=new H(1,0,0),n=0){this.isPlane=!0,this.normal=t,this.constant=n}set(t,n){return this.normal.copy(t),this.constant=n,this}setComponents(t,n,r,i){return this.normal.set(t,n,r),this.constant=i,this}setFromNormalAndCoplanarPoint(t,n){return this.normal.copy(t),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(t,n,r){let i=Cr.subVectors(r,n).cross(wr.subVectors(t,n)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,n){return n.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,n,r=!0){let i=t.delta(Cr),a=this.normal.dot(i);if(a===0)return this.distanceToPoint(t.start)===0?n.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/a;return r===!0&&(o<0||o>1)?null:n.copy(t.start).addScaledVector(i,o)}intersectsLine(t){let n=this.distanceToPoint(t.start),r=this.distanceToPoint(t.end);return n<0&&r>0||r<0&&n>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,n){let r=n||Tr.getNormalMatrix(t),i=this.coplanarPoint(Cr).applyMatrix4(t),a=this.normal.applyMatrix3(r).normalize();return this.constant=-i.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Dr=0,Or=class extends ut{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Dr++}),this.uuid=mt(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new G(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ze,this.stencilZFail=Ze,this.stencilZPass=Ze,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let n in t){let r=t[n];if(r===void 0){z(`Material: parameter '${n}' has value of undefined.`);continue}let i=this[n];i===void 0?z(`Material: '${n}' is not a property of THREE.${this.type}.`):i&&i.isColor?i.set(r):i&&i.isVector2&&r&&r.isVector2||i&&i.isEuler&&r&&r.isEuler||i&&i.isVector3&&r&&r.isVector3?i.copy(r):this[n]=r}}toJSON(t){let n=t===void 0||typeof t==`string`;n&&(t={textures:{},images:{}});let r={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};r.uuid=this.uuid,r.type=this.type,r.blending=this.blending,r.side=this.side,r.shadowSide=this.shadowSide,r.vertexColors=this.vertexColors,r.opacity=this.opacity,r.transparent=this.transparent,r.blendSrc=this.blendSrc,r.blendDst=this.blendDst,r.blendEquation=this.blendEquation,r.blendSrcAlpha=this.blendSrcAlpha,r.blendDstAlpha=this.blendDstAlpha,r.blendEquationAlpha=this.blendEquationAlpha,r.blendColor=this.blendColor.getHex(),r.blendAlpha=this.blendAlpha,r.depthFunc=this.depthFunc,r.depthTest=this.depthTest,r.depthWrite=this.depthWrite,r.colorWrite=this.colorWrite,r.clipIntersection=this.clipIntersection,r.clipShadows=this.clipShadows,r.stencilWriteMask=this.stencilWriteMask,r.stencilFunc=this.stencilFunc,r.stencilRef=this.stencilRef,r.stencilFuncMask=this.stencilFuncMask,r.stencilFail=this.stencilFail,r.stencilZFail=this.stencilZFail,r.stencilZPass=this.stencilZPass,r.stencilWrite=this.stencilWrite,r.polygonOffset=this.polygonOffset,r.polygonOffsetFactor=this.polygonOffsetFactor,r.polygonOffsetUnits=this.polygonOffsetUnits,r.dithering=this.dithering,r.alphaTest=this.alphaTest,r.alphaHash=this.alphaHash,r.alphaToCoverage=this.alphaToCoverage,r.premultipliedAlpha=this.premultipliedAlpha,r.forceSinglePass=this.forceSinglePass,r.allowOverride=this.allowOverride,r.visible=this.visible,r.toneMapped=this.toneMapped,r.name=this.name,this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(r.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(r.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(r.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(r.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(r.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(r.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(r.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(t).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(t).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(t).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(t).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(t).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(r.clippingPlanes=this.clippingPlanes.map(t=>t.toJSON())),this.rotation!==void 0&&(r.rotation=this.rotation),this.depthPacking!==void 0&&(r.depthPacking=this.depthPacking),this.linewidth!==void 0&&(r.linewidth=this.linewidth),this.linecap!==void 0&&(r.linecap=this.linecap),this.linejoin!==void 0&&(r.linejoin=this.linejoin),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.wireframe!==void 0&&(r.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(r.flatShading=this.flatShading),this.fog!==void 0&&(r.fog=this.fog),Object.keys(this.userData).length>0&&(r.userData=this.userData);function i(t){let n=[];for(let r in t){let i=t[r];delete i.metadata,n.push(i)}return n}if(n){let n=i(t.textures),a=i(t.images);n.length>0&&(r.textures=n),a.length>0&&(r.images=a)}return r}fromJSON(t,n){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new G().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(t=>new Er().fromJSON(t))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(this.vertexColors=typeof t.vertexColors==`number`?t.vertexColors>0:t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=n[t.map]||null),t.matcap!==void 0&&(this.matcap=n[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=n[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=n[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=n[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new V().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=n[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=n[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=n[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=n[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=n[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=n[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=n[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=n[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=n[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=n[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=n[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new V().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=n[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=n[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=n[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=n[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=n[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let n=t.clippingPlanes,r=null;if(n!==null){let t=n.length;r=Array(t);for(let i=0;i!==t;++i)r[i]=n[i].clone()}return this.clippingPlanes=r,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(t){t===!0&&this.version++}},kr=new H,Ar=new H,jr=new H,Mr=new H,Nr=class{constructor(t=new H,n=new H(0,0,-1)){this.origin=t,this.direction=n}set(t,n){return this.origin.copy(t),this.direction.copy(n),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,n){return n.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,kr)),this}closestPointToPoint(t,n){n.subVectors(t,this.origin);let r=n.dot(this.direction);return r<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let n=kr.subVectors(t,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(t):(kr.copy(this.origin).addScaledVector(this.direction,n),kr.distanceToSquared(t))}distanceSqToSegment(t,n,r,i){Ar.copy(t).add(n).multiplyScalar(.5),jr.copy(n).sub(t).normalize(),Mr.copy(this.origin).sub(Ar);let a=t.distanceTo(n)*.5,o=-this.direction.dot(jr),s=Mr.dot(this.direction),c=-Mr.dot(jr),l=Mr.lengthSq(),u=Math.abs(1-o*o),d,f,p,m;if(u>0){if(d=o*c-s,f=o*s-c,m=a*u,d>=0){if(f>=-m){if(f<=m){let t=1/u;d*=t,f*=t,p=d*(d+o*f+2*s)+f*(o*d+f+2*c)+l}else f=a,d=Math.max(0,-(o*f+s)),p=-d*d+f*(f+2*c)+l}else f=-a,d=Math.max(0,-(o*f+s)),p=-d*d+f*(f+2*c)+l}else f<=-m?(d=Math.max(0,-(-o*a+s)),f=d>0?-a:Math.min(Math.max(-a,-c),a),p=-d*d+f*(f+2*c)+l):f<=m?(d=0,f=Math.min(Math.max(-a,-c),a),p=f*(f+2*c)+l):(d=Math.max(0,-(o*a+s)),f=d>0?a:Math.min(Math.max(-a,-c),a),p=-d*d+f*(f+2*c)+l)}else f=o>0?-a:a,d=Math.max(0,-(o*f+s)),p=-d*d+f*(f+2*c)+l;return r&&r.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Ar).addScaledVector(jr,f),p}intersectSphere(t,n){if(t.radius<0)return null;kr.subVectors(t.center,this.origin);let r=kr.dot(this.direction),i=kr.dot(kr)-r*r,a=t.radius*t.radius;if(i>a)return null;let o=Math.sqrt(a-i),s=r-o,c=r+o;return c<0?null:s<0?this.at(c,n):this.at(s,n)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let n=t.normal.dot(this.direction);if(n===0)return t.distanceToPoint(this.origin)===0?0:null;let r=-(this.origin.dot(t.normal)+t.constant)/n;return r>=0?r:null}intersectPlane(t,n){let r=this.distanceToPlane(t);return r===null?null:this.at(r,n)}intersectsPlane(t){let n=t.distanceToPoint(this.origin);return n===0||t.normal.dot(this.direction)*n<0}intersectBox(t,n){let r,i,a,o,s,c,l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return l>=0?(r=(t.min.x-f.x)*l,i=(t.max.x-f.x)*l):(r=(t.max.x-f.x)*l,i=(t.min.x-f.x)*l),u>=0?(a=(t.min.y-f.y)*u,o=(t.max.y-f.y)*u):(a=(t.max.y-f.y)*u,o=(t.min.y-f.y)*u),r>o||a>i||((a>r||isNaN(r))&&(r=a),(o<i||isNaN(i))&&(i=o),d>=0?(s=(t.min.z-f.z)*d,c=(t.max.z-f.z)*d):(s=(t.max.z-f.z)*d,c=(t.min.z-f.z)*d),r>c||s>i)||((s>r||r!==r)&&(r=s),(c<i||i!==i)&&(i=c),i<0)?null:this.at(r>=0?r:i,n)}intersectsBox(t){return this.intersectBox(t,kr)!==null}intersectTriangle(t,n,r,i,a){let o=this.origin,s=this.direction,c=s.x,l=s.y,u=s.z,d=t.x-o.x,f=t.y-o.y,p=t.z-o.z,m=n.x-o.x,h=n.y-o.y,g=n.z-o.z,_=r.x-o.x,v=r.y-o.y,y=r.z-o.z,b=Math.abs(c),x=Math.abs(l),S=Math.abs(u),C,w,T,E,D,O,k,A,j,M,ee,N;if(b>=x&&b>=S?(T=c,O=d,j=m,N=_,c>=0?(C=l,w=u,E=f,D=p,k=h,A=g,M=v,ee=y):(C=u,w=l,E=p,D=f,k=g,A=h,M=y,ee=v)):x>=S?(T=l,O=f,j=h,N=v,l>=0?(C=u,w=c,E=p,D=d,k=g,A=m,M=y,ee=_):(C=c,w=u,E=d,D=p,k=m,A=g,M=_,ee=y)):(T=u,O=p,j=g,N=y,u>=0?(C=c,w=l,E=d,D=f,k=m,A=h,M=_,ee=v):(C=l,w=c,E=f,D=d,k=h,A=m,M=v,ee=_)),T===0)return null;let te=C/T,ne=w/T,re=1/T,ie=E-te*O,ae=D-ne*O,oe=k-te*j,se=A-ne*j,ce=M-te*N,le=ee-ne*N,ue=ce*se-le*oe,P=ie*le-ae*ce,de=oe*ae-se*ie;if(i){if(ue<0||P<0||de<0)return null}else if((ue<0||P<0||de<0)&&(ue>0||P>0||de>0))return null;let fe=ue+P+de;if(fe===0)return null;let pe=re*(ue*O+P*j+de*N);return(fe>0?pe<0:pe>0)?null:this.at(pe/fe,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Pr=class extends Or{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new G(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new tn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Fr=new Gt,Ir=new Nr,Lr=new mr,Rr=new H,zr=new H,Br=new H,Vr=new H,Hr=new H,Ur=new H,Wr=new H,Gr=new H,K=class extends yn{constructor(t=new Sr,n=new Pr){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),this.morphTargetInfluences=t.morphTargetInfluences===void 0?void 0:t.morphTargetInfluences.slice(),this.morphTargetDictionary=t.morphTargetDictionary===void 0?void 0:Object.assign({},t.morphTargetDictionary),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let t=0,n=r.length;t<n;t++){let n=r[t].name||String(t);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=t}}}}getVertexPosition(t,n){let r=this.geometry,i=r.attributes.position,a=r.morphAttributes.position,o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){Ur.set(0,0,0);for(let r=0,i=a.length;r<i;r++){let i=s[r],c=a[r];i!==0&&(Hr.fromBufferAttribute(c,t),o?Ur.addScaledVector(Hr,i):Ur.addScaledVector(Hr.sub(n),i))}n.add(Ur)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,n){let r=this.geometry,i=this.material,a=this.matrixWorld;i!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),Lr.copy(r.boundingSphere),Lr.applyMatrix4(a),Ir.copy(t.ray).recast(t.near),Lr.containsPoint(Ir.origin)===!1&&(Ir.intersectSphere(Lr,Rr)===null||Ir.origin.distanceToSquared(Rr)>(t.far-t.near)**2)||(Fr.copy(a).invert(),Ir.copy(t.ray).applyMatrix4(Fr),(r.boundingBox===null||Ir.intersectsBox(r.boundingBox)!==!1)&&this._computeIntersections(t,n,Ir)))}_computeIntersections(t,n,r){let i,a=this.geometry,o=this.material,s=a.index,c=a.attributes.position,l=a.attributes.uv,u=a.attributes.uv1,d=a.attributes.normal,f=a.groups,p=a.drawRange;if(s!==null){if(Array.isArray(o))for(let a=0,c=f.length;a<c;a++){let c=f[a],m=o[c.materialIndex],h=Math.max(c.start,p.start),g=Math.min(s.count,Math.min(c.start+c.count,p.start+p.count));for(let a=h,o=g;a<o;a+=3){let o=s.getX(a),f=s.getX(a+1),p=s.getX(a+2);i=qr(this,m,t,r,l,u,d,o,f,p),i&&(i.faceIndex=Math.floor(a/3),i.face.materialIndex=c.materialIndex,n.push(i))}}else{let a=Math.max(0,p.start),c=Math.min(s.count,p.start+p.count);for(let f=a,p=c;f<p;f+=3){let a=s.getX(f),c=s.getX(f+1),p=s.getX(f+2);i=qr(this,o,t,r,l,u,d,a,c,p),i&&(i.faceIndex=Math.floor(f/3),n.push(i))}}}else if(c!==void 0){if(Array.isArray(o))for(let a=0,s=f.length;a<s;a++){let s=f[a],m=o[s.materialIndex],h=Math.max(s.start,p.start),g=Math.min(c.count,Math.min(s.start+s.count,p.start+p.count));for(let a=h,o=g;a<o;a+=3){let o=a,c=a+1,f=a+2;i=qr(this,m,t,r,l,u,d,o,c,f),i&&(i.faceIndex=Math.floor(a/3),i.face.materialIndex=s.materialIndex,n.push(i))}}else{let a=Math.max(0,p.start),s=Math.min(c.count,p.start+p.count);for(let c=a,f=s;c<f;c+=3){let a=c,s=c+1,f=c+2;i=qr(this,o,t,r,l,u,d,a,s,f),i&&(i.faceIndex=Math.floor(c/3),n.push(i))}}}}};function Kr(t,n,r,i,a,o,s,c){let l;if(l=n.side===1?i.intersectTriangle(s,o,a,!0,c):i.intersectTriangle(a,o,s,n.side===0,c),l===null)return null;Gr.copy(c),Gr.applyMatrix4(t.matrixWorld);let u=r.ray.origin.distanceTo(Gr);return u<r.near||u>r.far?null:{distance:u,point:Gr.clone(),object:t}}function qr(t,n,r,i,a,o,s,c,l,u){t.getVertexPosition(c,zr),t.getVertexPosition(l,Br),t.getVertexPosition(u,Vr);let d=Kr(t,n,r,i,zr,Br,Vr,Wr);if(d){let t=new H;Hn.getBarycoord(Wr,zr,Br,Vr,t),a&&(d.uv=Hn.getInterpolatedAttribute(a,c,l,u,t,new V)),o&&(d.uv1=Hn.getInterpolatedAttribute(o,c,l,u,t,new V)),s&&(d.normal=Hn.getInterpolatedAttribute(s,c,l,u,t,new H),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));let n={a:c,b:l,c:u,normal:new H,materialIndex:0};Hn.getNormal(zr,Br,Vr,n.normal),d.face=n,d.barycoord=t}return d}var Jr=class extends zt{constructor(t=null,n=1,r=1,i,a,o,s,c,l=p,u=p,d,f){super(null,o,s,c,l,u,i,a,d,f),this.isDataTexture=!0,this.image={data:t,width:n,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Yr=class extends sr{constructor(t,n,r,i=1){super(t,n,r),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Xr=new Gt,Zr=new Gt,Qr=[],$r=new Un,ei=new Gt,ti=new K,ni=new mr,ri=class extends K{constructor(t,n,r){super(t,n),this.isInstancedMesh=!0,this.instanceMatrix=new Yr(new Float32Array(r*16),16),this.instanceColor=null,this.morphTexture=null,this.count=r,this.boundingBox=null,this.boundingSphere=null;for(let t=0;t<r;t++)this.setMatrixAt(t,ei)}computeBoundingBox(){let t=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new Un),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let r=0;r<n;r++)this.getMatrixAt(r,Xr),$r.copy(t.boundingBox).applyMatrix4(Xr),this.boundingBox.union($r)}computeBoundingSphere(){let t=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new mr),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let r=0;r<n;r++)this.getMatrixAt(r,Xr),ni.copy(t.boundingSphere).applyMatrix4(Xr),this.boundingSphere.union(ni)}copy(t,n){return super.copy(t,n),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture===null?null:t.morphTexture.clone(),this.instanceColor=t.instanceColor===null?null:t.instanceColor.clone(),this.count=t.count,this.boundingBox=t.boundingBox===null?null:t.boundingBox.clone(),this.boundingSphere=t.boundingSphere===null?null:t.boundingSphere.clone(),this}getColorAt(t,n){return this.instanceColor===null?n.setRGB(1,1,1):n.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,n){return n.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,n){let r=n.morphTargetInfluences,i=this.morphTexture.source.data.data,a=t*(r.length+1)+1;for(let t=0;t<r.length;t++)r[t]=i[a+t]}raycast(t,n){let r=this.matrixWorld,i=this.count;if(ti.geometry=this.geometry,ti.material=this.material,ti.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ni.copy(this.boundingSphere),ni.applyMatrix4(r),t.ray.intersectsSphere(ni)!==!1))for(let a=0;a<i;a++){this.getMatrixAt(a,Xr),Zr.multiplyMatrices(r,Xr),ti.matrixWorld=Zr,ti.raycast(t,Qr);for(let t=0,r=Qr.length;t<r;t++){let r=Qr[t];r.instanceId=a,r.object=this,n.push(r)}Qr.length=0}}setColorAt(t,n){return this.instanceColor===null&&(this.instanceColor=new Yr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,n){return n.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,n){let r=n.morphTargetInfluences,i=r.length+1;this.morphTexture===null&&(this.morphTexture=new Jr(new Float32Array(i*this.count),i,this.count,re,T));let a=this.morphTexture.source.data.data,o=0;for(let t=0;t<r.length;t++)o+=r[t];let s=this.geometry.morphTargetsRelative?1:1-o,c=i*t;return a[c]=s,a.set(r,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ii=new mr,ai=new V(.5,.5),oi=new H,si=class{constructor(t=new Er,n=new Er,r=new Er,i=new Er,a=new Er,o=new Er){this.planes=[t,n,r,i,a,o]}set(t,n,r,i,a,o){let s=this.planes;return s[0].copy(t),s[1].copy(n),s[2].copy(r),s[3].copy(i),s[4].copy(a),s[5].copy(o),this}copy(t){let n=this.planes;for(let r=0;r<6;r++)n[r].copy(t.planes[r]);return this}setFromProjectionMatrix(t,n=$e,r=!1){let i=this.planes,a=t.elements,o=a[0],s=a[1],c=a[2],l=a[3],u=a[4],d=a[5],f=a[6],p=a[7],m=a[8],h=a[9],g=a[10],_=a[11],v=a[12],y=a[13],b=a[14],x=a[15];if(i[0].setComponents(l-o,p-u,_-m,x-v).normalize(),i[1].setComponents(l+o,p+u,_+m,x+v).normalize(),i[2].setComponents(l+s,p+d,_+h,x+y).normalize(),i[3].setComponents(l-s,p-d,_-h,x-y).normalize(),r)i[4].setComponents(c,f,g,b).normalize(),i[5].setComponents(l-c,p-f,_-g,x-b).normalize();else if(i[4].setComponents(l-c,p-f,_-g,x-b).normalize(),n===2e3)i[5].setComponents(l+c,p+f,_+g,x+b).normalize();else if(n===2001)i[5].setComponents(c,f,g,b).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+n);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ii.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let n=t.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),ii.copy(n.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ii)}intersectsSprite(t){return ii.center.set(0,0,0),ii.radius=.7071067811865476+ai.distanceTo(t.center),ii.applyMatrix4(t.matrixWorld),this.intersectsSphere(ii)}intersectsSphere(t){let n=this.planes,r=t.center,i=-t.radius;for(let t=0;t<6;t++)if(n[t].distanceToPoint(r)<i)return!1;return!0}intersectsBox(t){let n=this.planes;for(let r=0;r<6;r++){let i=n[r];if(oi.x=i.normal.x>0?t.max.x:t.min.x,oi.y=i.normal.y>0?t.max.y:t.min.y,oi.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(oi)<0)return!1}return!0}containsPoint(t){let n=this.planes;for(let r=0;r<6;r++)if(n[r].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ci=new Gt,li=class t{constructor(){this.coordinateSystem=$e,this._frustums=[],this._count=0}setFromArrayCamera(t){let n=t.cameras,r=this._frustums;for(let t=0;t<n.length;t++){let i=n[t];ci.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),r[t]===void 0&&(r[t]=new si),r[t].setFromProjectionMatrix(ci,i.coordinateSystem,i.reversedDepth)}return this._count=n.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let n=this._frustums;for(let r=0;r<this._count;r++)if(n[r].intersectsObject(t))return!0;return!1}intersectsSprite(t){let n=this._frustums;for(let r=0;r<this._count;r++)if(n[r].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let n=this._frustums;for(let r=0;r<this._count;r++)if(n[r].intersectsSphere(t))return!0;return!1}intersectsBox(t){let n=this._frustums;for(let r=0;r<this._count;r++)if(n[r].intersectsBox(t))return!0;return!1}containsPoint(t){let n=this._frustums;for(let r=0;r<this._count;r++)if(n[r].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let n=this._frustums,r=t._frustums;for(let i=0;i<t._count;i++)n[i]===void 0&&(n[i]=new si),n[i].copy(r[i]);return this._count=t._count,this}clone(){return new t().copy(this)}},ui=class extends Or{constructor(t){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new G(16777215),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},di=new H,fi=new H,pi=new Gt,mi=new Nr,hi=new mr,gi=new H,_i=new H,vi=class extends yn{constructor(t=new Sr,n=new ui){super(),this.isLine=!0,this.type=`Line`,this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),this.morphTargetInfluences=t.morphTargetInfluences===void 0?void 0:t.morphTargetInfluences.slice(),this.morphTargetDictionary=t.morphTargetDictionary===void 0?void 0:Object.assign({},t.morphTargetDictionary),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let n=t.attributes.position,r=[0];for(let t=1,i=n.count;t<i;t++)di.fromBufferAttribute(n,t-1),fi.fromBufferAttribute(n,t),r[t]=r[t-1],r[t]+=di.distanceTo(fi);t.setAttribute(`lineDistance`,new ur(r,1))}else z(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,n){let r=this.geometry,i=this.matrixWorld,a=t.params.Line.threshold,o=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),hi.copy(r.boundingSphere),hi.applyMatrix4(i),hi.radius+=a,t.ray.intersectsSphere(hi)===!1)return;pi.copy(i).invert(),mi.copy(t.ray).applyMatrix4(pi);let s=a/((this.scale.x+this.scale.y+this.scale.z)/3),c=s*s,l=this.isLineSegments?2:1,u=r.index,d=r.attributes.position;if(u!==null){let r=Math.max(0,o.start),i=Math.min(u.count,o.start+o.count);for(let a=r,o=i-1;a<o;a+=l){let r=u.getX(a),i=u.getX(a+1),o=yi(this,t,mi,c,r,i,a);o&&n.push(o)}if(this.isLineLoop){let a=u.getX(i-1),o=u.getX(r),s=yi(this,t,mi,c,a,o,i-1);s&&n.push(s)}}else{let r=Math.max(0,o.start),i=Math.min(d.count,o.start+o.count);for(let a=r,o=i-1;a<o;a+=l){let r=yi(this,t,mi,c,a,a+1,a);r&&n.push(r)}if(this.isLineLoop){let a=yi(this,t,mi,c,i-1,r,i-1);a&&n.push(a)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let t=0,n=r.length;t<n;t++){let n=r[t].name||String(t);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=t}}}}};function yi(t,n,r,i,a,o,s){let c=t.geometry.attributes.position;if(di.fromBufferAttribute(c,a),fi.fromBufferAttribute(c,o),r.distanceSqToSegment(di,fi,gi,_i)>i)return;gi.applyMatrix4(t.matrixWorld);let l=n.ray.origin.distanceTo(gi);if(!(l<n.near||l>n.far))return{distance:l,point:_i.clone().applyMatrix4(t.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:t}}var bi=class extends Or{constructor(t){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new G(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},xi=new Gt,Si=new Nr,Ci=new mr,wi=new H,Ti=class extends yn{constructor(t=new Sr,n=new bi){super(),this.isPoints=!0,this.type=`Points`,this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),this.morphTargetInfluences=t.morphTargetInfluences===void 0?void 0:t.morphTargetInfluences.slice(),this.morphTargetDictionary=t.morphTargetDictionary===void 0?void 0:Object.assign({},t.morphTargetDictionary),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,n){let r=this.geometry,i=this.matrixWorld,a=t.params.Points.threshold,o=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),Ci.copy(r.boundingSphere),Ci.applyMatrix4(i),Ci.radius+=a,t.ray.intersectsSphere(Ci)===!1)return;xi.copy(i).invert(),Si.copy(t.ray).applyMatrix4(xi);let s=a/((this.scale.x+this.scale.y+this.scale.z)/3),c=s*s,l=r.index,u=r.attributes.position;if(l!==null){let r=Math.max(0,o.start),a=Math.min(l.count,o.start+o.count);for(let o=r,s=a;o<s;o++){let r=l.getX(o);wi.fromBufferAttribute(u,r),Ei(wi,r,c,i,t,n,this)}}else{let r=Math.max(0,o.start),a=Math.min(u.count,o.start+o.count);for(let o=r,s=a;o<s;o++)wi.fromBufferAttribute(u,o),Ei(wi,o,c,i,t,n,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let t=0,n=r.length;t<n;t++){let n=r[t].name||String(t);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=t}}}}};function Ei(t,n,r,i,a,o,s){let c=Si.distanceSqToPoint(t);if(c<r){let r=new H;Si.closestPointToPoint(t,r),r.applyMatrix4(i);let l=a.ray.origin.distanceTo(r);if(l<a.near||l>a.far)return;o.push({distance:l,distanceToRay:Math.sqrt(c),point:r,index:n,face:null,faceIndex:null,barycoord:null,object:s})}}var Di=class extends zt{constructor(t=[],n=301,r,i,a,o,s,c,l,u){super(t,n,r,i,a,o,s,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Oi=class extends zt{constructor(t,n,r=w,i,a,o,s=p,c=p,l,u=te,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:t,height:n,depth:d},i,a,o,s,c,u,r,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ft(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let n=super.toJSON(t);return n.compareFunction=this.compareFunction,n}},ki=class extends Oi{constructor(t,n=w,r=301,i,a,o=p,s=p,c,l=te){let u={width:t,height:t,depth:1},d=[u,u,u,u,u,u];super(t,t,n,r,i,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ai=class extends zt{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ji=class t extends Sr{constructor(t=1,n=1,r=1,i=1,a=1,o=1){super(),this.type=`BoxGeometry`,this.parameters={width:t,height:n,depth:r,widthSegments:i,heightSegments:a,depthSegments:o};let s=this;i=Math.floor(i),a=Math.floor(a),o=Math.floor(o);let c=[],l=[],u=[],d=[],f=0,p=0;m(`z`,`y`,`x`,-1,-1,r,n,t,o,a,0),m(`z`,`y`,`x`,1,-1,r,n,-t,o,a,1),m(`x`,`z`,`y`,1,1,t,r,n,i,o,2),m(`x`,`z`,`y`,1,-1,t,r,-n,i,o,3),m(`x`,`y`,`z`,1,-1,t,n,r,i,a,4),m(`x`,`y`,`z`,-1,-1,t,n,-r,i,a,5),this.setIndex(c),this.setAttribute(`position`,new ur(l,3)),this.setAttribute(`normal`,new ur(u,3)),this.setAttribute(`uv`,new ur(d,2));function m(t,n,r,i,a,o,m,h,g,_,v){let y=o/g,b=m/_,x=o/2,S=m/2,C=h/2,w=g+1,T=_+1,E=0,D=0,O=new H;for(let o=0;o<T;o++){let s=o*b-S;for(let c=0;c<w;c++)O[t]=(c*y-x)*i,O[n]=s*a,O[r]=C,l.push(O.x,O.y,O.z),O[t]=0,O[n]=0,O[r]=h>0?1:-1,u.push(O.x,O.y,O.z),d.push(c/g),d.push(1-o/_),E+=1}for(let t=0;t<_;t++)for(let n=0;n<g;n++){let r=f+n+w*t,i=f+n+w*(t+1),a=f+(n+1)+w*(t+1),o=f+(n+1)+w*t;c.push(r,i,o),c.push(i,a,o),D+=6}s.addGroup(p,D,v),p+=D,f+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(n){return new t(n.width,n.height,n.depth,n.widthSegments,n.heightSegments,n.depthSegments)}},Mi=class t extends Sr{constructor(t=1,n=32,r=0,i=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:t,segments:n,thetaStart:r,thetaLength:i},n=Math.max(3,n);let a=[],o=[],s=[],c=[],l=new H,u=new V;o.push(0,0,0),s.push(0,0,1),c.push(.5,.5);for(let a=0,d=3;a<=n;a++,d+=3){let f=r+a/n*i;l.x=t*Math.cos(f),l.y=t*Math.sin(f),o.push(l.x,l.y,l.z),s.push(0,0,1),u.x=(o[d]/t+1)/2,u.y=(o[d+1]/t+1)/2,c.push(u.x,u.y)}for(let t=1;t<=n;t++)a.push(t,t+1,0);this.setIndex(a),this.setAttribute(`position`,new ur(o,3)),this.setAttribute(`normal`,new ur(s,3)),this.setAttribute(`uv`,new ur(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(n){return new t(n.radius,n.segments,n.thetaStart,n.thetaLength)}},Ni=class t extends Sr{constructor(t=1,n=1,r=1,i=32,a=1,o=!1,s=0,c=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:t,radiusBottom:n,height:r,radialSegments:i,heightSegments:a,openEnded:o,thetaStart:s,thetaLength:c};let l=this;i=Math.floor(i),a=Math.floor(a);let u=[],d=[],f=[],p=[],m=0,h=[],g=r/2,_=0;v(),o===!1&&(t>0&&y(!0),n>0&&y(!1)),this.setIndex(u),this.setAttribute(`position`,new ur(d,3)),this.setAttribute(`normal`,new ur(f,3)),this.setAttribute(`uv`,new ur(p,2));function v(){let o=new H,v=new H,y=0,b=(n-t)/r;for(let l=0;l<=a;l++){let u=[],_=l/a,y=_*(n-t)+t;for(let t=0;t<=i;t++){let n=t/i,a=n*c+s,l=Math.sin(a),h=Math.cos(a);v.x=y*l,v.y=-_*r+g,v.z=y*h,d.push(v.x,v.y,v.z),o.set(l,b,h).normalize(),f.push(o.x,o.y,o.z),p.push(n,1-_),u.push(m++)}h.push(u)}for(let r=0;r<i;r++)for(let i=0;i<a;i++){let o=h[i][r],s=h[i+1][r],c=h[i+1][r+1],l=h[i][r+1];(t>0||i!==0)&&(u.push(o,s,l),y+=3),(n>0||i!==a-1)&&(u.push(s,c,l),y+=3)}l.addGroup(_,y,0),_+=y}function y(r){let a=m,o=new V,h=new H,v=0,y=r===!0?t:n,b=r===!0?1:-1;for(let t=1;t<=i;t++)d.push(0,g*b,0),f.push(0,b,0),p.push(.5,.5),m++;let x=m;for(let t=0;t<=i;t++){let n=t/i*c+s,r=Math.cos(n),a=Math.sin(n);h.x=y*a,h.y=g*b,h.z=y*r,d.push(h.x,h.y,h.z),f.push(0,b,0),o.x=r*.5+.5,o.y=a*.5*b+.5,p.push(o.x,o.y),m++}for(let t=0;t<i;t++){let n=a+t,i=x+t;r===!0?u.push(i,i+1,n):u.push(i+1,i,n),v+=3}l.addGroup(_,v,r===!0?1:2),_+=v}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(n){return new t(n.radiusTop,n.radiusBottom,n.height,n.radialSegments,n.heightSegments,n.openEnded,n.thetaStart,n.thetaLength)}},Pi=class t extends Ni{constructor(t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(0,t,n,r,i,a,o,s),this.type=`ConeGeometry`,this.parameters={radius:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s}}static fromJSON(n){return new t(n.radius,n.height,n.radialSegments,n.heightSegments,n.openEnded,n.thetaStart,n.thetaLength)}},Fi=class t extends Sr{constructor(t=[],n=[],r=1,i=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:t,indices:n,radius:r,detail:i};let a=[],o=[];s(i),l(r),u(),this.setAttribute(`position`,new ur(a,3)),this.setAttribute(`normal`,new ur(a.slice(),3)),this.setAttribute(`uv`,new ur(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function s(t){let r=new H,i=new H,a=new H;for(let o=0;o<n.length;o+=3)p(n[o+0],r),p(n[o+1],i),p(n[o+2],a),c(r,i,a,t)}function c(t,n,r,i){let a=i+1,o=[];for(let i=0;i<=a;i++){o[i]=[];let s=t.clone().lerp(r,i/a),c=n.clone().lerp(r,i/a),l=a-i;for(let t=0;t<=l;t++)t===0&&i===a?o[i][t]=s:o[i][t]=s.clone().lerp(c,t/l)}for(let t=0;t<a;t++)for(let n=0;n<2*(a-t)-1;n++){let r=Math.floor(n/2);n%2==0?(f(o[t][r+1]),f(o[t+1][r]),f(o[t][r])):(f(o[t][r+1]),f(o[t+1][r+1]),f(o[t+1][r]))}}function l(t){let n=new H;for(let r=0;r<a.length;r+=3)n.x=a[r+0],n.y=a[r+1],n.z=a[r+2],n.normalize().multiplyScalar(t),a[r+0]=n.x,a[r+1]=n.y,a[r+2]=n.z}function u(){let t=new H;for(let n=0;n<a.length;n+=3){t.x=a[n+0],t.y=a[n+1],t.z=a[n+2];let r=g(t)/2/Math.PI+.5,i=_(t)/Math.PI+.5;o.push(r,1-i)}m(),d()}function d(){for(let t=0;t<o.length;t+=6){let n=o[t+0],r=o[t+2],i=o[t+4];Math.max(n,r,i)>.9&&Math.min(n,r,i)<.1&&(n<.2&&(o[t+0]+=1),r<.2&&(o[t+2]+=1),i<.2&&(o[t+4]+=1))}}function f(t){a.push(t.x,t.y,t.z)}function p(n,r){let i=n*3;r.x=t[i+0],r.y=t[i+1],r.z=t[i+2]}function m(){let t=new H,n=new H,r=new H,i=new H,s=new V,c=new V,l=new V;for(let u=0,d=0;u<a.length;u+=9,d+=6){t.set(a[u+0],a[u+1],a[u+2]),n.set(a[u+3],a[u+4],a[u+5]),r.set(a[u+6],a[u+7],a[u+8]),s.set(o[d+0],o[d+1]),c.set(o[d+2],o[d+3]),l.set(o[d+4],o[d+5]),i.copy(t).add(n).add(r).divideScalar(3);let f=g(i);h(s,d+0,t,f),h(c,d+2,n,f),h(l,d+4,r,f)}}function h(t,n,r,i){i<0&&t.x===1&&(o[n]=t.x-1),r.x===0&&r.z===0&&(o[n]=i/2/Math.PI+.5)}function g(t){return Math.atan2(t.z,-t.x)}function _(t){return Math.atan2(-t.y,Math.sqrt(t.x*t.x+t.z*t.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(n){return new t(n.vertices,n.indices,n.radius,n.detail)}},Ii=class t extends Fi{constructor(t=1,n=0){let r=(1+Math.sqrt(5))/2,i=1/r,a=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-r,0,-i,r,0,i,-r,0,i,r,-i,-r,0,-i,r,0,i,-r,0,i,r,0,-r,0,-i,r,0,-i,-r,0,i,r,0,i];super(a,[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],t,n),this.type=`DodecahedronGeometry`,this.parameters={radius:t,detail:n}}static fromJSON(n){return new t(n.radius,n.detail)}},Li=class t extends Fi{constructor(t=1,n=0){let r=(1+Math.sqrt(5))/2,i=[-1,r,0,1,r,0,-1,-r,0,1,-r,0,0,-1,r,0,1,r,0,-1,-r,0,1,-r,r,0,-1,r,0,1,-r,0,-1,-r,0,1];super(i,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],t,n),this.type=`IcosahedronGeometry`,this.parameters={radius:t,detail:n}}static fromJSON(n){return new t(n.radius,n.detail)}},Ri=class t extends Fi{constructor(t=1,n=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],t,n),this.type=`OctahedronGeometry`,this.parameters={radius:t,detail:n}}static fromJSON(n){return new t(n.radius,n.detail)}},zi=class t extends Sr{constructor(t=1,n=1,r=1,i=1){super(),this.type=`PlaneGeometry`,this.parameters={width:t,height:n,widthSegments:r,heightSegments:i};let a=t/2,o=n/2,s=Math.floor(r),c=Math.floor(i),l=s+1,u=c+1,d=t/s,f=n/c,p=[],m=[],h=[],g=[];for(let t=0;t<u;t++){let n=t*f-o;for(let r=0;r<l;r++){let i=r*d-a;m.push(i,-n,0),h.push(0,0,1),g.push(r/s),g.push(1-t/c)}}for(let t=0;t<c;t++)for(let n=0;n<s;n++){let r=n+l*t,i=n+l*(t+1),a=n+1+l*(t+1),o=n+1+l*t;p.push(r,i,o),p.push(i,a,o)}this.setIndex(p),this.setAttribute(`position`,new ur(m,3)),this.setAttribute(`normal`,new ur(h,3)),this.setAttribute(`uv`,new ur(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(n){return new t(n.width,n.height,n.widthSegments,n.heightSegments)}},Bi=class t extends Sr{constructor(t=.5,n=1,r=32,i=1,a=0,o=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:t,outerRadius:n,thetaSegments:r,phiSegments:i,thetaStart:a,thetaLength:o},r=Math.max(3,r),i=Math.max(1,i);let s=[],c=[],l=[],u=[],d=t,f=(n-t)/i,p=new H,m=new V;for(let t=0;t<=i;t++){for(let t=0;t<=r;t++){let i=a+t/r*o;p.x=d*Math.cos(i),p.y=d*Math.sin(i),c.push(p.x,p.y,p.z),l.push(0,0,1),m.x=(p.x/n+1)/2,m.y=(p.y/n+1)/2,u.push(m.x,m.y)}d+=f}for(let t=0;t<i;t++){let n=t*(r+1);for(let t=0;t<r;t++){let i=t+n,a=i,o=i+r+1,c=i+r+2,l=i+1;s.push(a,o,l),s.push(o,c,l)}}this.setIndex(s),this.setAttribute(`position`,new ur(c,3)),this.setAttribute(`normal`,new ur(l,3)),this.setAttribute(`uv`,new ur(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(n){return new t(n.innerRadius,n.outerRadius,n.thetaSegments,n.phiSegments,n.thetaStart,n.thetaLength)}},Vi=class t extends Sr{constructor(t=1,n=32,r=16,i=0,a=Math.PI*2,o=0,s=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:t,widthSegments:n,heightSegments:r,phiStart:i,phiLength:a,thetaStart:o,thetaLength:s},n=Math.max(3,Math.floor(n)),r=Math.max(2,Math.floor(r));let c=Math.min(o+s,Math.PI),l=0,u=[],d=new H,f=new H,p=[],m=[],h=[],g=[];for(let p=0;p<=r;p++){let _=[],v=p/r,y=o+v*s,b=t*Math.cos(y),x=Math.sqrt(t*t-b*b),S=0;p===0&&o===0?S=.5/n:p===r&&c===Math.PI&&(S=-.5/n);for(let t=0;t<=n;t++){let r=t/n,o=i+r*a;d.x=-x*Math.cos(o),d.y=b,d.z=x*Math.sin(o),m.push(d.x,d.y,d.z),f.copy(d).normalize(),h.push(f.x,f.y,f.z),g.push(r+S,1-v),_.push(l++)}u.push(_)}for(let t=0;t<r;t++)for(let i=0;i<n;i++){let n=u[t][i+1],a=u[t][i],s=u[t+1][i],l=u[t+1][i+1];(t!==0||o>0)&&p.push(n,a,l),(t!==r-1||c<Math.PI)&&p.push(a,s,l)}this.setIndex(p),this.setAttribute(`position`,new ur(m,3)),this.setAttribute(`normal`,new ur(h,3)),this.setAttribute(`uv`,new ur(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(n){return new t(n.radius,n.widthSegments,n.heightSegments,n.phiStart,n.phiLength,n.thetaStart,n.thetaLength)}},Hi=class t extends Sr{constructor(t=1,n=.4,r=12,i=48,a=Math.PI*2,o=0,s=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:t,tube:n,radialSegments:r,tubularSegments:i,arc:a,thetaStart:o,thetaLength:s},r=Math.floor(r),i=Math.floor(i);let c=[],l=[],u=[],d=[],f=new H,p=new H,m=new H;for(let c=0;c<=r;c++){let h=o+c/r*s;for(let o=0;o<=i;o++){let s=o/i*a;p.x=(t+n*Math.cos(h))*Math.cos(s),p.y=(t+n*Math.cos(h))*Math.sin(s),p.z=n*Math.sin(h),l.push(p.x,p.y,p.z),f.x=t*Math.cos(s),f.y=t*Math.sin(s),m.subVectors(p,f).normalize(),u.push(m.x,m.y,m.z),d.push(o/i),d.push(c/r)}}for(let t=1;t<=r;t++)for(let n=1;n<=i;n++){let r=(i+1)*t+n-1,a=(i+1)*(t-1)+n-1,o=(i+1)*(t-1)+n,s=(i+1)*t+n;c.push(r,a,s),c.push(a,o,s)}this.setIndex(c),this.setAttribute(`position`,new ur(l,3)),this.setAttribute(`normal`,new ur(u,3)),this.setAttribute(`uv`,new ur(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(n){return new t(n.radius,n.tube,n.radialSegments,n.tubularSegments,n.arc,n.thetaStart,n.thetaLength)}};function Ui(t){let n={};for(let r in t){n[r]={};for(let i in t[r]){let a=t[r][i];if(Gi(a))a.isRenderTargetTexture?(z(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),n[r][i]=null):n[r][i]=a.clone();else if(Array.isArray(a)){if(Gi(a[0])){let t=[];for(let n=0,r=a.length;n<r;n++)t[n]=a[n].clone();n[r][i]=t}else n[r][i]=a.slice()}else n[r][i]=a}}return n}function Wi(t){let n={};for(let r=0;r<t.length;r++){let i=Ui(t[r]);for(let t in i)n[t]=i[t]}return n}function Gi(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function Ki(t){let n=[];for(let r=0;r<t.length;r++)n.push(t[r].clone());return n}function qi(t){let n=t.getRenderTarget();return n===null?t.outputColorSpace:n.isXRRenderTarget===!0?n.texture.colorSpace:kt.workingColorSpace}var Ji={clone:Ui,merge:Wi},Yi=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Xi=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Zi=class extends Or{constructor(t){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Yi,this.fragmentShader=Xi,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ui(t.uniforms),this.uniformsGroups=Ki(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let n=super.toJSON(t);n.glslVersion=this.glslVersion,n.uniforms={};for(let r in this.uniforms){let i=this.uniforms[r].value;i&&i.isTexture?n.uniforms[r]={type:`t`,value:i.toJSON(t).uuid}:i&&i.isColor?n.uniforms[r]={type:`c`,value:i.getHex()}:i&&i.isVector2?n.uniforms[r]={type:`v2`,value:i.toArray()}:i&&i.isVector3?n.uniforms[r]={type:`v3`,value:i.toArray()}:i&&i.isVector4?n.uniforms[r]={type:`v4`,value:i.toArray()}:i&&i.isMatrix3?n.uniforms[r]={type:`m3`,value:i.toArray()}:i&&i.isMatrix4?n.uniforms[r]={type:`m4`,value:i.toArray()}:n.uniforms[r]={value:i}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let r={};for(let t in this.extensions)this.extensions[t]===!0&&(r[t]=!0);return Object.keys(r).length>0&&(n.extensions=r),n}fromJSON(t,n){if(super.fromJSON(t,n),t.uniforms!==void 0)for(let r in t.uniforms){let i=t.uniforms[r];switch(this.uniforms[r]={},i.type){case`t`:this.uniforms[r].value=n[i.value]||null;break;case`c`:this.uniforms[r].value=new G().setHex(i.value);break;case`v2`:this.uniforms[r].value=new V().fromArray(i.value);break;case`v3`:this.uniforms[r].value=new H().fromArray(i.value);break;case`v4`:this.uniforms[r].value=new Bt().fromArray(i.value);break;case`m3`:this.uniforms[r].value=new U().fromArray(i.value);break;case`m4`:this.uniforms[r].value=new Gt().fromArray(i.value);break;default:this.uniforms[r].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Qi=class extends Zi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},$i=class extends Or{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new G(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new G(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new V(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new tn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:``},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ea=class extends Or{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Ke,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ta=class extends Or{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function na(t,n){return!t||t.constructor===n?t:typeof n.BYTES_PER_ELEMENT==`number`?new n(t):Array.prototype.slice.call(t)}function ra(t){return t!==void 0&&t.inTangents!==void 0&&t.outTangents!==void 0}var ia=class{constructor(t,n,r,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i===void 0?new n.constructor(r):i,this.sampleValues=n,this.valueSize=r,this.settings=null,this.DefaultSettings_={}}evaluate(t){let n=this.parameterPositions,r=this._cachedIndex,i=n[r],a=n[r-1];validate_interval:{seek:{let o;linear_scan:{forward_scan:if(!(t<i)){for(let o=r+2;;){if(i===void 0){if(t<a)break forward_scan;return r=n.length,this._cachedIndex=r,this.copySampleValue_(r-1)}if(r===o)break;if(a=i,i=n[++r],t<i)break seek}o=n.length;break linear_scan}if(!(t>=a)){let s=n[1];t<s&&(r=2,a=s);for(let o=r-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===o)break;if(i=a,a=n[--r-1],t>=a)break seek}o=r,r=0;break linear_scan}break validate_interval}for(;r<o;){let i=r+o>>>1;t<n[i]?o=i:r=i+1}if(i=n[r],a=n[r-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return r=n.length,this._cachedIndex=r,this.copySampleValue_(r-1)}this._cachedIndex=r,this.intervalChanged_(r,a,i)}return this.interpolate_(r,a,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let n=this.resultBuffer,r=this.sampleValues,i=this.valueSize,a=t*i;for(let t=0;t!==i;++t)n[t]=r[a+t];return n}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},aa=class extends ia{constructor(t,n,r,i){super(t,n,r,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ue,endingEnd:Ue}}intervalChanged_(t,n,r){let i=this.parameterPositions,a=t-2,o=t+1,s=i[a],c=i[o];if(s===void 0)switch(this.getSettings_().endingStart){case We:a=t,s=2*n-r;break;case Ge:a=i.length-2,s=n+i[a]-i[a+1];break;default:a=t,s=r}if(c===void 0)switch(this.getSettings_().endingEnd){case We:o=t,c=2*r-n;break;case Ge:o=1,c=r+i[1]-i[0];break;default:o=t-1,c=n}let l=(r-n)*.5,u=this.valueSize;this._weightPrev=l/(n-s),this._weightNext=l/(c-r),this._offsetPrev=a*u,this._offsetNext=o*u}interpolate_(t,n,r,i){let a=this.resultBuffer,o=this.sampleValues,s=this.valueSize,c=t*s,l=c-s,u=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,p=this._weightNext,m=(r-n)/(i-n),h=m*m,g=h*m,_=-f*g+2*f*h-f*m,v=(1+f)*g+(-1.5-2*f)*h+(-.5+f)*m+1,y=(-1-p)*g+(1.5+p)*h+.5*m,b=p*g-p*h;for(let t=0;t!==s;++t)a[t]=_*o[u+t]+v*o[l+t]+y*o[c+t]+b*o[d+t];return a}},oa=class extends ia{constructor(t,n,r,i){super(t,n,r,i)}interpolate_(t,n,r,i){let a=this.resultBuffer,o=this.sampleValues,s=this.valueSize,c=t*s,l=c-s,u=(r-n)/(i-n),d=1-u;for(let t=0;t!==s;++t)a[t]=o[l+t]*d+o[c+t]*u;return a}},sa=class extends ia{constructor(t,n,r,i){super(t,n,r,i)}interpolate_(t){return this.copySampleValue_(t-1)}},ca=class extends ia{interpolate_(t,n,r,i){let a=this.resultBuffer,o=this.sampleValues,s=this.valueSize,c=t*s,l=c-s,u=this.inTangents,d=this.outTangents;if(!u||!d){let t=(r-n)/(i-n),u=1-t;for(let n=0;n!==s;++n)a[n]=o[l+n]*u+o[c+n]*t;return a}let f=s*2,p=t-1;for(let m=0;m!==s;++m){let s=o[l+m],h=o[c+m],g=p*f+m*2,_=d[g],v=d[g+1],y=t*f+m*2,b=u[y],x=u[y+1],S=da(r,n,_,b,i);a[m]=la(S,s,v,x,h)}return a}};function la(t,n,r,i,a){let o=1-t;return o*o*o*n+3*o*o*t*r+3*o*t*t*i+t*t*t*a}function ua(t,n,r,i,a){let o=1-t;return 3*o*o*(r-n)+6*o*t*(i-r)+3*t*t*(a-i)}function da(t,n,r,i,a){let o=(t-n)/(a-n);for(let s=0;s<8;s++){let s=la(o,n,r,i,a)-t;if(Math.abs(s)<1e-10)break;let c=ua(o,n,r,i,a);if(Math.abs(c)<1e-10)break;o=Math.max(0,Math.min(1,o-s/c))}return o}var fa=class{constructor(t,n,r,i){if(t===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(n===void 0||n.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+t);this.name=t,this.times=na(n,this.TimeBufferType),this.values=na(r,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let n=t.constructor,r;if(n.toJSON!==this.toJSON)r=n.toJSON(t);else{r={name:t.name,times:na(t.times,Array),values:na(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(r.interpolation=n),ra(t.settings)&&(r.settings={inTangents:na(t.settings.inTangents,Array),outTangents:na(t.settings.outTangents,Array)})}return r.type=t.ValueTypeName,r}InterpolantFactoryMethodDiscrete(t){return new sa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new oa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new aa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let n=new ca(this.times,this.values,this.getValueSize(),t);return this.settings&&(n.inTangents=this.settings.inTangents,n.outTangents=this.settings.outTangents),n}setInterpolation(t){let n;switch(t){case R:n=this.InterpolantFactoryMethodDiscrete;break;case Be:n=this.InterpolantFactoryMethodLinear;break;case Ve:n=this.InterpolantFactoryMethodSmooth;break;case He:n=this.InterpolantFactoryMethodBezier}if(n===void 0){let n=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(n)}return z(`KeyframeTrack:`,n),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return R;case this.InterpolantFactoryMethodLinear:return Be;case this.InterpolantFactoryMethodSmooth:return Ve;case this.InterpolantFactoryMethodBezier:return He}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let n=this.times;for(let r=0,i=n.length;r!==i;++r)n[r]+=t;ra(this.settings)&&(pa(this.settings.inTangents,t),pa(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let n=this.times;for(let r=0,i=n.length;r!==i;++r)n[r]*=t;ra(this.settings)&&(ma(this.settings.inTangents,t),ma(this.settings.outTangents,t))}return this}trim(t,n){let r=this.times,i=r.length,a=0,o=i-1;for(;a!==i&&r[a]<t;)++a;for(;o!==-1&&r[o]>n;)--o;if(++o,a!==0||o!==i){a>=o&&(o=Math.max(o,1),a=o-1);let t=this.getValueSize();this.times=r.slice(a,o),this.values=this.values.slice(a*t,o*t)}return this}validate(){let t=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(B(`KeyframeTrack: Invalid value size in track.`,this),t=!1);let r=this.times,i=this.values,a=r.length;a===0&&(B(`KeyframeTrack: Track is empty.`,this),t=!1);let o=null;for(let n=0;n!==a;n++){let i=r[n];if(typeof i==`number`&&isNaN(i)){B(`KeyframeTrack: Time is not a valid number.`,this,n,i),t=!1;break}if(o!==null&&o>i){B(`KeyframeTrack: Out of order keys.`,this,n,i,o),t=!1;break}o=i}if(i!==void 0&&tt(i))for(let n=0,r=i.length;n!==r;++n){let r=i[n];if(isNaN(r)){B(`KeyframeTrack: Value is not a valid number.`,this,n,r),t=!1;break}}return t}optimize(){let t=this.times.slice(),n=this.values.slice(),r=this.getValueSize(),i=this.getInterpolation()===Ve,a=t.length-1,o=1;for(let s=1;s<a;++s){let a=!1,c=t[s];if(c!==t[s+1]&&(s!==1||c!==t[0])){if(i)a=!0;else{let t=s*r,i=t-r,o=t+r;for(let s=0;s!==r;++s){let r=n[t+s];if(r!==n[i+s]||r!==n[o+s]){a=!0;break}}}}if(a){if(s!==o){t[o]=t[s];let i=s*r,a=o*r;for(let t=0;t!==r;++t)n[a+t]=n[i+t]}++o}}if(a>0){t[o]=t[a];for(let t=a*r,i=o*r,s=0;s!==r;++s)n[i+s]=n[t+s];++o}return o===t.length?(this.times=t,this.values=n):(this.times=t.slice(0,o),this.values=n.slice(0,o*r)),this}clone(){let t=this.times.slice(),n=this.values.slice(),r=this.constructor,i=new r(this.name,t,n);return i.createInterpolant=this.createInterpolant,ra(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function pa(t,n){for(let r=0,i=t.length;r!==i;r+=2)t[r]+=n}function ma(t,n){for(let r=0,i=t.length;r!==i;r+=2)t[r]*=n}fa.prototype.ValueTypeName=``,fa.prototype.TimeBufferType=Float32Array,fa.prototype.ValueBufferType=Float32Array,fa.prototype.DefaultInterpolation=Be;var ha=class extends fa{constructor(t,n,r){super(t,n,r)}};ha.prototype.ValueTypeName=`bool`,ha.prototype.ValueBufferType=Array,ha.prototype.DefaultInterpolation=R,ha.prototype.InterpolantFactoryMethodLinear=void 0,ha.prototype.InterpolantFactoryMethodSmooth=void 0;var ga=class extends fa{constructor(t,n,r,i){super(t,n,r,i)}};ga.prototype.ValueTypeName=`color`;var _a=class extends fa{constructor(t,n,r,i){super(t,n,r,i)}};_a.prototype.ValueTypeName=`number`;var va=class extends ia{constructor(t,n,r,i){super(t,n,r,i)}interpolate_(t,n,r,i){let a=this.resultBuffer,o=this.sampleValues,s=this.valueSize,c=(r-n)/(i-n),l=t*s;for(let t=l+s;l!==t;l+=4)St.slerpFlat(a,0,o,l-s,o,l,c);return a}},ya=class extends fa{constructor(t,n,r,i){super(t,n,r,i)}InterpolantFactoryMethodLinear(t){return new va(this.times,this.values,this.getValueSize(),t)}};ya.prototype.ValueTypeName=`quaternion`,ya.prototype.InterpolantFactoryMethodSmooth=void 0;var ba=class extends fa{constructor(t,n,r){super(t,n,r)}};ba.prototype.ValueTypeName=`string`,ba.prototype.ValueBufferType=Array,ba.prototype.DefaultInterpolation=R,ba.prototype.InterpolantFactoryMethodLinear=void 0,ba.prototype.InterpolantFactoryMethodSmooth=void 0;var xa=class extends fa{constructor(t,n,r,i){super(t,n,r,i)}};xa.prototype.ValueTypeName=`vector`;var Sa=class extends yn{static registerNode(t){this.prototype._lightNode=t}constructor(t,n=1){super(),this.isLight=!0,this.type=`Light`,this.color=new G(t),this.intensity=n}copy(t,n){return super.copy(t,n),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let n=super.toJSON(t);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,n}},Ca=class extends Sa{constructor(t,n,r){super(t,r),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(yn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new G(n)}copy(t,n){return super.copy(t,n),this.groundColor.copy(t.groundColor),this}toJSON(t){let n=super.toJSON(t);return n.object.groundColor=this.groundColor.getHex(),n}},wa=new Gt,Ta=new H,Ea=new H,Da=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new V(512,512),this.mapType=y,this.map=null,this.mapPass=null,this.matrix=new Gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new si,this._frameExtents=new V(1,1),this._viewportCount=1,this._viewports=[new Bt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let n=this.camera;Ta.setFromMatrixPosition(t.matrixWorld),n.position.copy(Ta),Ea.setFromMatrixPosition(t.target.matrixWorld),n.lookAt(Ea),n.updateMatrixWorld(),this._updateMatrix(n,this.matrix,this._frustum)}_updateMatrix(t,n,r,i){wa.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),r.setFromProjectionMatrix(wa,t.coordinateSystem,t.reversedDepth);let a=this._frameExtents,o=i?i.z/a.x:1,s=i?i.w/a.y:1,c=i?i.x/a.x:0,l=i?i.y/a.y:0;t.coordinateSystem===2001||t.reversedDepth?n.set(.5*o,0,0,.5*o+c,0,.5*s,0,.5*s+l,0,0,1,0,0,0,0,1):n.set(.5*o,0,0,.5*o+c,0,.5*s,0,.5*s+l,0,0,.5,.5,0,0,0,1),n.multiply(wa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Oa=new H,ka=new St,Aa=new H,ja=class extends yn{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new Gt,this.projectionMatrix=new Gt,this.projectionMatrixInverse=new Gt,this.coordinateSystem=$e,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,n){return super.copy(t,n),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Oa,ka,Aa),Aa.x===1&&Aa.y===1&&Aa.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Oa,ka,Aa.set(1,1,1)).invert()}updateWorldMatrix(t,n,r=!1){super.updateWorldMatrix(t,n,r),this.matrixWorld.decompose(Oa,ka,Aa),Aa.x===1&&Aa.y===1&&Aa.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Oa,ka,Aa.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ma=new H,Na=new V,Pa=new V,Fa=class extends ja{constructor(t=50,n=1,r=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=t,this.zoom=1,this.near=r,this.far=i,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let n=.5*this.getFilmHeight()/t;this.fov=pt*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ft*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return pt*2*Math.atan(Math.tan(ft*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,n,r){Ma.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ma.x,Ma.y).multiplyScalar(-t/Ma.z),Ma.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(Ma.x,Ma.y).multiplyScalar(-t/Ma.z)}getViewSize(t,n){return this.getViewBounds(t,Na,Pa),n.subVectors(Pa,Na)}setViewOffset(t,n,r,i,a,o){this.aspect=t/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=r,this.view.offsetY=i,this.view.width=a,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,n=t*Math.tan(ft*.5*this.fov)/this.zoom,r=2*n,i=this.aspect*r,a=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let t=o.fullWidth,s=o.fullHeight;a+=o.offsetX*i/t,n-=o.offsetY*r/s,i*=o.width/t,r*=o.height/s}let s=this.filmOffset;s!==0&&(a+=t*s/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+i,n,n-r,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}},Ia=class extends Da{constructor(){super(new Fa(90,1,.5,500)),this.isPointLightShadow=!0}},La=class extends Sa{constructor(t,n,r=0,i=2){super(t,n),this.isPointLight=!0,this.type=`PointLight`,this.distance=r,this.decay=i,this.shadow=new Ia}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,n){return super.copy(t,n),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let n=super.toJSON(t);return n.object.distance=this.distance,n.object.decay=this.decay,n.object.shadow=this.shadow.toJSON(),n}},Ra=class extends ja{constructor(t=-1,n=1,r=1,i=-1,a=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=t,this.right=n,this.top=r,this.bottom=i,this.near=a,this.far=o,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,n,r,i,a,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=r,this.view.offsetY=i,this.view.width=a,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,i=(this.top+this.bottom)/2,a=r-t,o=r+t,s=i+n,c=i-n;if(this.view!==null&&this.view.enabled){let t=(this.right-this.left)/this.view.fullWidth/this.zoom,n=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=t*this.view.offsetX,o=a+t*this.view.width,s-=n*this.view.offsetY,c=s-n*this.view.height}this.projectionMatrix.makeOrthographic(a,o,s,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}},za=class extends Da{constructor(){super(new Ra(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ba=class extends Sa{constructor(t,n){super(t,n),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(yn.DEFAULT_UP),this.updateMatrix(),this.target=new yn,this.shadow=new za}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let n=super.toJSON(t);return n.object.shadow=this.shadow.toJSON(),n.object.target=this.target.uuid,n}},Va=-90,Ha=1,Ua=class extends yn{constructor(t,n,r){super(),this.type=`CubeCamera`,this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Fa(Va,Ha,t,n);i.layers=this.layers,this.add(i);let a=new Fa(Va,Ha,t,n);a.layers=this.layers,this.add(a);let o=new Fa(Va,Ha,t,n);o.layers=this.layers,this.add(o);let s=new Fa(Va,Ha,t,n);s.layers=this.layers,this.add(s);let c=new Fa(Va,Ha,t,n);c.layers=this.layers,this.add(c);let l=new Fa(Va,Ha,t,n);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,n=this.children.concat(),[r,i,a,o,s,c]=n;for(let t of n)this.remove(t);if(t===2e3)r.up.set(0,1,0),r.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),s.up.set(0,1,0),s.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===2001)r.up.set(0,-1,0),r.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),s.up.set(0,-1,0),s.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+t);for(let t of n)this.add(t),t.updateMatrixWorld()}update(t,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:r,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[a,o,s,c,l,u]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let h=r.texture.mipmapsAutoUpdate;r.texture.mipmapsAutoUpdate=!1;let g=!1;g=t.isWebGLRenderer===!0?t.state.buffers.depth.getReversed():t.reversedDepthBuffer,t.setRenderTarget(r,0,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,a),t.setRenderTarget(r,1,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,o),t.setRenderTarget(r,2,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,s),t.setRenderTarget(r,3,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,c),t.setRenderTarget(r,4,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,l),r.texture.mipmapsAutoUpdate=h,t.setRenderTarget(r,5,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,u),t.setRenderTarget(d,f,p),t.xr.enabled=m,r.texture.needsPMREMUpdate=!0}},Wa=class extends Fa{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Ga=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=Ka.bind(this),t.addEventListener(`visibilitychange`,this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener(`visibilitychange`,this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t===void 0?performance.now():t)-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Ka(){this._document.hidden===!1&&this.reset()}var qa=`\\[\\]\\.:\\/`,Ja=RegExp(`[\\[\\]\\.:\\/]`,`g`),Ya=`[^\\[\\]\\.:\\/]`,Xa=`[^`+qa.replace(`\\.`,``)+`]`,Za=`((?:WC+[\\/:])*)`.replace(`WC`,Ya),Qa=`(WCOD+)?`.replace(`WCOD`,Xa),$a=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Ya),eo=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Ya),to=RegExp(`^`+Za+Qa+$a+eo+`$`),no=[`material`,`materials`,`bones`,`map`],ro=class{constructor(t,n,r){let i=r||io.parseTrackName(n);this._targetGroup=t,this._bindings=t.subscribe_(n,i)}getValue(t,n){this.bind();let r=this._targetGroup.nCachedObjects_,i=this._bindings[r];i!==void 0&&i.getValue(t,n)}setValue(t,n){let r=this._bindings;for(let i=this._targetGroup.nCachedObjects_,a=r.length;i!==a;++i)r[i].setValue(t,n)}bind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=t.length;n!==r;++n)t[n].bind()}unbind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=t.length;n!==r;++n)t[n].unbind()}},io=class t{constructor(n,r,i){this.path=r,this.parsedPath=i||t.parseTrackName(r),this.node=t.findNode(n,this.parsedPath.nodeName),this.rootNode=n,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(n,r,i){return n&&n.isAnimationObjectGroup?new t.Composite(n,r,i):new t(n,r,i)}static sanitizeNodeName(t){return t.replace(/\s/g,`_`).replace(Ja,``)}static parseTrackName(t){let n=to.exec(t);if(n===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+t);let r={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},i=r.nodeName&&r.nodeName.lastIndexOf(`.`);if(i!==void 0&&i!==-1){let t=r.nodeName.substring(i+1);no.indexOf(t)!==-1&&(r.nodeName=r.nodeName.substring(0,i),r.objectName=t)}if(r.propertyName===null||r.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+t);return r}static findNode(t,n){if(n===void 0||n===``||n===`.`||n===-1||n===t.name||n===t.uuid)return t;if(t.skeleton){let r=t.skeleton.getBoneByName(n);if(r!==void 0)return r}if(t.children){let r=function(t){for(let i=0;i<t.length;i++){let a=t[i];if(a.name===n||a.uuid===n)return a;let o=r(a.children);if(o)return o}return null},i=r(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,n){t[n]=this.targetObject[this.propertyName]}_getValue_array(t,n){let r=this.resolvedProperty;for(let i=0,a=r.length;i!==a;++i)t[n++]=r[i]}_getValue_arrayElement(t,n){t[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,n){this.resolvedProperty.toArray(t,n)}_setValue_direct(t,n){this.targetObject[this.propertyName]=t[n]}_setValue_direct_setNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,n){let r=this.resolvedProperty;for(let i=0,a=r.length;i!==a;++i)r[i]=t[n++]}_setValue_array_setNeedsUpdate(t,n){let r=this.resolvedProperty;for(let i=0,a=r.length;i!==a;++i)r[i]=t[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,n){let r=this.resolvedProperty;for(let i=0,a=r.length;i!==a;++i)r[i]=t[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,n){this.resolvedProperty[this.propertyIndex]=t[n]}_setValue_arrayElement_setNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,n){this.resolvedProperty.fromArray(t,n)}_setValue_fromArray_setNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,n){this.bind(),this.getValue(t,n)}_setValue_unbound(t,n){this.bind(),this.setValue(t,n)}bind(){let n=this.node,r=this.parsedPath,i=r.objectName,a=r.propertyName,o=r.propertyIndex;if(n||(n=t.findNode(this.rootNode,r.nodeName),this.node=n),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!n){z(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(i){let t=r.objectIndex;switch(i){case`materials`:if(!n.material){B(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!n.material.materials){B(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}n=n.material.materials;break;case`bones`:if(!n.skeleton){B(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}n=n.skeleton.bones;for(let r=0;r<n.length;r++)if(n[r].name===t){t=r;break}break;case`map`:if(`map`in n){n=n.map;break}if(!n.material){B(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!n.material.map){B(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}n=n.material.map;break;default:if(n[i]===void 0){B(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}n=n[i]}if(t!==void 0){if(n[t]===void 0){B(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,n);return}n=n[t]}}let s=n[a];if(s===void 0){let t=r.nodeName;B(`PropertyBinding: Trying to update property for track: `+t+`.`+a+` but it wasn't found.`,n);return}let c=this.Versioning.None;this.targetObject=n,n.isMaterial===!0?c=this.Versioning.NeedsUpdate:n.isObject3D===!0&&(c=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(o!==void 0){if(a===`morphTargetInfluences`){if(!n.geometry){B(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!n.geometry.morphAttributes){B(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}n.morphTargetDictionary[o]!==void 0&&(o=n.morphTargetDictionary[o])}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=o}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=a;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};io.Composite=ro,io.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},io.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},io.prototype.GetterByBindingType=[io.prototype._getValue_direct,io.prototype._getValue_array,io.prototype._getValue_arrayElement,io.prototype._getValue_toArray],io.prototype.SetterByBindingTypeAndVersioning=[[io.prototype._setValue_direct,io.prototype._setValue_direct_setNeedsUpdate,io.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[io.prototype._setValue_array,io.prototype._setValue_array_setNeedsUpdate,io.prototype._setValue_array_setMatrixWorldNeedsUpdate],[io.prototype._setValue_arrayElement,io.prototype._setValue_arrayElement_setNeedsUpdate,io.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[io.prototype._setValue_fromArray,io.prototype._setValue_fromArray_setNeedsUpdate,io.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ao=new Gt,oo=class{constructor(t,n,r=0,i=1/0){this.ray=new Nr(t,n),this.near=r,this.far=i,this.camera=null,this.layers=new nn,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,n){this.ray.set(t,n)}setFromCamera(t,n){n.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(n.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(n).sub(this.ray.origin).normalize(),this.camera=n):n.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,n.projectionMatrix.elements[14]).unproject(n),this.ray.direction.set(0,0,-1).transformDirection(n.matrixWorld),this.camera=n):B(`Raycaster: Unsupported camera type: `+n.type)}setFromXRController(t){return ao.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ao),this}intersectObject(t,n=!0,r=[]){return co(t,this,r,n),r.sort(so),r}intersectObjects(t,n=!0,r=[]){for(let i=0,a=t.length;i<a;i++)co(t[i],this,r,n);return r.sort(so),r}};function so(t,n){return t.distance-n.distance}function co(t,n,r,i){let a=!0;if(t.layers.test(n.layers)&&t.raycast(n,r)===!1&&(a=!1),a===!0&&i===!0){let i=t.children;for(let t=0,a=i.length;t<a;t++)co(i[t],n,r,!0)}}o=class{constructor(t,n,r,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,n,r,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,n=0){for(let r=0;r<4;r++)this.elements[r]=t[r+n];return this}set(t,n,r,i){let a=this.elements;return a[0]=t,a[2]=n,a[1]=r,a[3]=i,this}},o.prototype.isMatrix2=!0;function lo(t,n,r,i){let a=uo(i);switch(r){case M:return t*n;case re:return t*n/a.components*a.byteLength;case ie:return t*n/a.components*a.byteLength;case ae:return t*n*2/a.components*a.byteLength;case oe:return t*n*2/a.components*a.byteLength;case ee:return t*n*3/a.components*a.byteLength;case N:return t*n*4/a.components*a.byteLength;case se:return t*n*4/a.components*a.byteLength;case ce:case le:return Math.floor((t+3)/4)*Math.floor((n+3)/4)*8;case ue:case P:return Math.floor((t+3)/4)*Math.floor((n+3)/4)*16;case fe:case me:return Math.max(t,16)*Math.max(n,8)/4;case de:case pe:return Math.max(t,8)*Math.max(n,8)/2;case he:case ge:case ve:case ye:return Math.floor((t+3)/4)*Math.floor((n+3)/4)*8;case _e:case be:case xe:return Math.floor((t+3)/4)*Math.floor((n+3)/4)*16;case Se:return Math.floor((t+3)/4)*Math.floor((n+3)/4)*16;case Ce:return Math.floor((t+4)/5)*Math.floor((n+3)/4)*16;case we:return Math.floor((t+4)/5)*Math.floor((n+4)/5)*16;case Te:return Math.floor((t+5)/6)*Math.floor((n+4)/5)*16;case Ee:return Math.floor((t+5)/6)*Math.floor((n+5)/6)*16;case De:return Math.floor((t+7)/8)*Math.floor((n+4)/5)*16;case Oe:return Math.floor((t+7)/8)*Math.floor((n+5)/6)*16;case ke:return Math.floor((t+7)/8)*Math.floor((n+7)/8)*16;case Ae:return Math.floor((t+9)/10)*Math.floor((n+4)/5)*16;case je:return Math.floor((t+9)/10)*Math.floor((n+5)/6)*16;case Me:return Math.floor((t+9)/10)*Math.floor((n+7)/8)*16;case Ne:return Math.floor((t+9)/10)*Math.floor((n+9)/10)*16;case Pe:return Math.floor((t+11)/12)*Math.floor((n+9)/10)*16;case Fe:return Math.floor((t+11)/12)*Math.floor((n+11)/12)*16;case F:case Ie:case Le:return Math.ceil(t/4)*Math.ceil(n/4)*16;case Re:case I:return Math.ceil(t/4)*Math.ceil(n/4)*8;case ze:case L:return Math.ceil(t/4)*Math.ceil(n/4)*16}throw Error(`Unable to determine texture byte length for ${r} format.`)}function uo(t){switch(t){case y:case b:return{byteLength:1,components:1};case S:case x:case E:return{byteLength:2,components:1};case D:case O:return{byteLength:2,components:4};case w:case C:case T:return{byteLength:4,components:1};case A:case j:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?z(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function fo(){let t=null,n=!1,r=null,i=null;function a(n,o){i=t.requestAnimationFrame(a),r(n,o)}return{start:function(){n!==!0&&r!==null&&t!==null&&(i=t.requestAnimationFrame(a),n=!0)},stop:function(){t!==null&&t.cancelAnimationFrame(i),n=!1},setAnimationLoop:function(t){r=t},setContext:function(n){t=n}}}function po(t){let n=new WeakMap;function r(n,r){let i=n.array,a=n.usage,o=i.byteLength,s=t.createBuffer();t.bindBuffer(r,s),t.bufferData(r,i,a),n.onUploadCallback();let c;if(i instanceof Float32Array)c=t.FLOAT;else if(typeof Float16Array<`u`&&i instanceof Float16Array)c=t.HALF_FLOAT;else if(i instanceof Uint16Array)c=n.isFloat16BufferAttribute?t.HALF_FLOAT:t.UNSIGNED_SHORT;else if(i instanceof Int16Array)c=t.SHORT;else if(i instanceof Uint32Array)c=t.UNSIGNED_INT;else if(i instanceof Int32Array)c=t.INT;else if(i instanceof Int8Array)c=t.BYTE;else if(i instanceof Uint8Array)c=t.UNSIGNED_BYTE;else if(i instanceof Uint8ClampedArray)c=t.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+i);return{buffer:s,type:c,bytesPerElement:i.BYTES_PER_ELEMENT,version:n.version,size:o}}function i(n,r,i){let a=r.array,o=r.updateRanges;if(t.bindBuffer(i,n),o.length===0)t.bufferSubData(i,0,a);else{o.sort((t,n)=>t.start-n.start);let n=0;for(let t=1;t<o.length;t++){let r=o[n],i=o[t];i.start<=r.start+r.count+1?r.count=Math.max(r.count,i.start+i.count-r.start):(++n,o[n]=i)}o.length=n+1;for(let n=0,r=o.length;n<r;n++){let r=o[n];t.bufferSubData(i,r.start*a.BYTES_PER_ELEMENT,a,r.start,r.count)}r.clearUpdateRanges()}r.onUploadCallback()}function a(t){return t.isInterleavedBufferAttribute&&(t=t.data),n.get(t)}function o(r){r.isInterleavedBufferAttribute&&(r=r.data);let i=n.get(r);i&&(t.deleteBuffer(i.buffer),n.delete(r))}function s(t,a){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let r=n.get(t);(!r||r.version<t.version)&&n.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version});return}let o=n.get(t);if(o===void 0)n.set(t,r(t,a));else if(o.version<t.version){if(o.size!==t.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);i(o.buffer,t,a),o.version=t.version}}return{get:a,remove:o,update:s}}var q={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},J={common:{diffuse:{value:new G(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new U},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new U}},envmap:{envMap:{value:null},envMapRotation:{value:new U},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new U}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new U}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new U},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new U},normalScale:{value:new V(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new U},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new U}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new U}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new U}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new G(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new G(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0},uvTransform:{value:new U}},sprite:{diffuse:{value:new G(16777215)},opacity:{value:1},center:{value:new V(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new U},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0}}},mo={basic:{uniforms:Wi([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.fog]),vertexShader:q.meshbasic_vert,fragmentShader:q.meshbasic_frag},lambert:{uniforms:Wi([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new G(0)},envMapIntensity:{value:1}}]),vertexShader:q.meshlambert_vert,fragmentShader:q.meshlambert_frag},phong:{uniforms:Wi([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new G(0)},specular:{value:new G(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:q.meshphong_vert,fragmentShader:q.meshphong_frag},standard:{uniforms:Wi([J.common,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.roughnessmap,J.metalnessmap,J.fog,J.lights,{emissive:{value:new G(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:q.meshphysical_vert,fragmentShader:q.meshphysical_frag},toon:{uniforms:Wi([J.common,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.gradientmap,J.fog,J.lights,{emissive:{value:new G(0)}}]),vertexShader:q.meshtoon_vert,fragmentShader:q.meshtoon_frag},matcap:{uniforms:Wi([J.common,J.bumpmap,J.normalmap,J.displacementmap,J.fog,{matcap:{value:null}}]),vertexShader:q.meshmatcap_vert,fragmentShader:q.meshmatcap_frag},points:{uniforms:Wi([J.points,J.fog]),vertexShader:q.points_vert,fragmentShader:q.points_frag},dashed:{uniforms:Wi([J.common,J.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:q.linedashed_vert,fragmentShader:q.linedashed_frag},depth:{uniforms:Wi([J.common,J.displacementmap]),vertexShader:q.depth_vert,fragmentShader:q.depth_frag},normal:{uniforms:Wi([J.common,J.bumpmap,J.normalmap,J.displacementmap,{opacity:{value:1}}]),vertexShader:q.meshnormal_vert,fragmentShader:q.meshnormal_frag},sprite:{uniforms:Wi([J.sprite,J.fog]),vertexShader:q.sprite_vert,fragmentShader:q.sprite_frag},background:{uniforms:{uvTransform:{value:new U},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:q.background_vert,fragmentShader:q.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new U}},vertexShader:q.backgroundCube_vert,fragmentShader:q.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:q.cube_vert,fragmentShader:q.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:q.equirect_vert,fragmentShader:q.equirect_frag},distance:{uniforms:Wi([J.common,J.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:q.distance_vert,fragmentShader:q.distance_frag},shadow:{uniforms:Wi([J.lights,J.fog,{color:{value:new G(0)},opacity:{value:1}}]),vertexShader:q.shadow_vert,fragmentShader:q.shadow_frag}};mo.physical={uniforms:Wi([mo.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new U},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new U},clearcoatNormalScale:{value:new V(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new U},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new U},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new U},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new U},sheen:{value:0},sheenColor:{value:new G(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new U},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new U},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new U},transmissionSamplerSize:{value:new V},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new U},attenuationDistance:{value:0},attenuationColor:{value:new G(0)},specularColor:{value:new G(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new U},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new U},anisotropyVector:{value:new V},anisotropyMap:{value:null},anisotropyMapTransform:{value:new U}}]),vertexShader:q.meshphysical_vert,fragmentShader:q.meshphysical_frag};var ho={r:0,b:0,g:0},go=new Gt,_o=new U;_o.set(-1,0,0,0,1,0,0,0,1);function vo(t,n,r,i,a,o){let s=new G(0),c=a===!0?0:1,l,u,d=null,f=0,p=null;function m(t){let r=t.isScene===!0?t.background:null;if(r&&r.isTexture){let i=t.backgroundBlurriness>0;r=n.get(r,i)}return r}function h(n){let i=!1,a=m(n);a===null?_(s,c):a&&a.isColor&&(_(a,1),i=!0);let l=t.xr.getEnvironmentBlendMode();l===`additive`?r.buffers.color.setClear(0,0,0,1,o):l===`alpha-blend`&&r.buffers.color.setClear(0,0,0,0,o),(t.autoClear||i)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function g(n,r){let a=m(r);a&&a.isCubeTexture?(u===void 0&&(u=new K(new ji(1,1,1),new Zi({name:`BackgroundCubeMaterial`,uniforms:Ui(mo.backgroundCube.uniforms),vertexShader:mo.backgroundCube.vertexShader,fragmentShader:mo.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute(`normal`),u.geometry.deleteAttribute(`uv`),u.onBeforeRender=function(t,n,r){this.matrixWorld.copyPosition(r.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=a,u.material.uniforms.backgroundBlurriness.value=r.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=r.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(go.makeRotationFromEuler(r.backgroundRotation)).transpose(),a.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(_o),u.material.toneMapped=kt.getTransfer(a.colorSpace)!==Xe,(d!==a||f!==a.version||p!==t.toneMapping)&&(u.material.needsUpdate=!0,d=a,f=a.version,p=t.toneMapping),u.layers.enableAll(),n.unshift(u,u.geometry,u.material,0,0,null)):a&&a.isTexture&&(l===void 0&&(l=new K(new zi(2,2),new Zi({name:`BackgroundMaterial`,uniforms:Ui(mo.background.uniforms),vertexShader:mo.background.vertexShader,fragmentShader:mo.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=a,l.material.uniforms.backgroundIntensity.value=r.backgroundIntensity,l.material.toneMapped=kt.getTransfer(a.colorSpace)!==Xe,a.matrixAutoUpdate===!0&&a.updateMatrix(),l.material.uniforms.uvTransform.value.copy(a.matrix),(d!==a||f!==a.version||p!==t.toneMapping)&&(l.material.needsUpdate=!0,d=a,f=a.version,p=t.toneMapping),l.layers.enableAll(),n.unshift(l,l.geometry,l.material,0,0,null))}function _(n,i){n.getRGB(ho,qi(t)),r.buffers.color.setClear(ho.r,ho.g,ho.b,i,o)}function v(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return s},setClearColor:function(t,n=1){s.set(t),c=n,_(s,c)},getClearAlpha:function(){return c},setClearAlpha:function(t){c=t,_(s,c)},render:h,addToRenderList:g,dispose:v}}function yo(t,n){let r=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},a=p(null),o=a,s=!1;function c(r,i,a,c,l){let d=!1,p=f(r,c,a,i);o!==p&&(o=p,u(o.object)),d=m(r,c,a,l),d&&h(r,c,a,l),l!==null&&n.update(l,t.ELEMENT_ARRAY_BUFFER),(d||s)&&(s=!1,x(r,i,a,c),l!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,n.get(l).buffer))}function l(){return t.createVertexArray()}function u(n){return t.bindVertexArray(n)}function d(n){return t.deleteVertexArray(n)}function f(t,n,r,a){let o=a.wireframe===!0,s=i[n.id];s===void 0&&(s={},i[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[r.id];d===void 0&&(d={},u[r.id]=d);let f=d[o];return f===void 0&&(f=p(l()),d[o]=f),f}function p(t){let n=[],i=[],a=[];for(let t=0;t<r;t++)n[t]=0,i[t]=0,a[t]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:n,enabledAttributes:i,attributeDivisors:a,object:t,attributes:{},index:null}}function m(t,n,r,i){let a=o.attributes,s=n.attributes,c=0,l=r.getAttributes();for(let n in l)if(l[n].location>=0){let r=a[n],i=s[n];if(i===void 0&&(n===`instanceMatrix`&&t.instanceMatrix&&(i=t.instanceMatrix),n===`instanceColor`&&t.instanceColor&&(i=t.instanceColor)),r===void 0||r.attribute!==i||i&&r.data!==i.data)return!0;c++}return o.attributesNum!==c||o.index!==i}function h(t,n,r,i){let a={},s=n.attributes,c=0,l=r.getAttributes();for(let n in l)if(l[n].location>=0){let r=s[n];r===void 0&&(n===`instanceMatrix`&&t.instanceMatrix&&(r=t.instanceMatrix),n===`instanceColor`&&t.instanceColor&&(r=t.instanceColor));let i={};i.attribute=r,r&&r.data&&(i.data=r.data),a[n]=i,c++}o.attributes=a,o.attributesNum=c,o.index=i}function g(){let t=o.newAttributes;for(let n=0,r=t.length;n<r;n++)t[n]=0}function _(t){v(t,0)}function v(n,r){let i=o.newAttributes,a=o.enabledAttributes,s=o.attributeDivisors;i[n]=1,a[n]===0&&(t.enableVertexAttribArray(n),a[n]=1),s[n]!==r&&(t.vertexAttribDivisor(n,r),s[n]=r)}function y(){let n=o.newAttributes,r=o.enabledAttributes;for(let i=0,a=r.length;i<a;i++)r[i]!==n[i]&&(t.disableVertexAttribArray(i),r[i]=0)}function b(n,r,i,a,o,s,c){c===!0?t.vertexAttribIPointer(n,r,i,o,s):t.vertexAttribPointer(n,r,i,a,o,s)}function x(r,i,a,o){g();let s=o.attributes,c=a.getAttributes(),l=i.defaultAttributeValues;for(let i in c){let a=c[i];if(a.location>=0){let c=s[i];if(c===void 0&&(i===`instanceMatrix`&&r.instanceMatrix&&(c=r.instanceMatrix),i===`instanceColor`&&r.instanceColor&&(c=r.instanceColor)),c!==void 0){let i=c.normalized,s=c.itemSize,l=n.get(c);if(l===void 0)continue;let u=l.buffer,d=l.type,f=l.bytesPerElement,p=d===t.INT||d===t.UNSIGNED_INT||c.gpuType===1013;if(c.isInterleavedBufferAttribute){let n=c.data,l=n.isInterleavedBuffer===!0?n.stride:n.itemSize,m=c.offset;if(n.isInstancedInterleavedBuffer||n.isInstancedBufferAttribute){for(let t=0;t<a.locationSize;t++)v(a.location+t,n.meshPerAttribute);r.isInstancedMesh!==!0&&o._maxInstanceCount===void 0&&(o._maxInstanceCount=n.meshPerAttribute*n.count)}else for(let t=0;t<a.locationSize;t++)_(a.location+t);t.bindBuffer(t.ARRAY_BUFFER,u);for(let t=0;t<a.locationSize;t++)b(a.location+t,s/a.locationSize,d,i,l*f,(m+s/a.locationSize*t)*f,p)}else{if(c.isInstancedBufferAttribute){for(let t=0;t<a.locationSize;t++)v(a.location+t,c.meshPerAttribute);r.isInstancedMesh!==!0&&o._maxInstanceCount===void 0&&(o._maxInstanceCount=c.meshPerAttribute*c.count)}else for(let t=0;t<a.locationSize;t++)_(a.location+t);t.bindBuffer(t.ARRAY_BUFFER,u);for(let t=0;t<a.locationSize;t++)b(a.location+t,s/a.locationSize,d,i,s*f,s/a.locationSize*t*f,p)}}else if(l!==void 0){let n=l[i];if(n!==void 0)switch(n.length){case 2:t.vertexAttrib2fv(a.location,n);break;case 3:t.vertexAttrib3fv(a.location,n);break;case 4:t.vertexAttrib4fv(a.location,n);break;default:t.vertexAttrib1fv(a.location,n)}}}}y()}function S(){E();for(let t in i){let n=i[t];for(let t in n){let r=n[t];for(let t in r){let n=r[t];for(let t in n)d(n[t].object),delete n[t];delete r[t]}}delete i[t]}}function C(t){if(i[t.id]===void 0)return;let n=i[t.id];for(let t in n){let r=n[t];for(let t in r){let n=r[t];for(let t in n)d(n[t].object),delete n[t];delete r[t]}}delete i[t.id]}function w(t){for(let n in i){let r=i[n];for(let n in r){let i=r[n];if(i[t.id]===void 0)continue;let a=i[t.id];for(let t in a)d(a[t].object),delete a[t];delete i[t.id]}}}function T(t){for(let n in i){let r=i[n],a=t.isInstancedMesh===!0?t.id:0,o=r[a];if(o!==void 0){for(let t in o){let n=o[t];for(let t in n)d(n[t].object),delete n[t];delete o[t]}delete r[a],Object.keys(r).length===0&&delete i[n]}}}function E(){D(),s=!0,o!==a&&(o=a,u(o.object))}function D(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:c,reset:E,resetDefaultState:D,dispose:S,releaseStatesOfGeometry:C,releaseStatesOfObject:T,releaseStatesOfProgram:w,initAttributes:g,enableAttribute:_,disableUnusedAttributes:y}}function bo(t,n,r){let i;function a(t){i=t}function o(n,a){t.drawArrays(i,n,a),r.update(a,i,1)}function s(n,a,o){o!==0&&(t.drawArraysInstanced(i,n,a,o),r.update(a,i,o))}function c(t,a,o){if(o===0)return;n.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(i,t,0,a,0,o);let s=0;for(let t=0;t<o;t++)s+=a[t];r.update(s,i,1)}this.setMode=a,this.render=o,this.renderInstances=s,this.renderMultiDraw=c}function xo(t,n,r,i){let a;function o(){if(a!==void 0)return a;if(n.has(`EXT_texture_filter_anisotropic`)===!0){let r=n.get(`EXT_texture_filter_anisotropic`);a=t.getParameter(r.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function s(n){return n===1023||i.convert(n)===t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT)}function c(r){let a=r===1016&&(n.has(`EXT_color_buffer_half_float`)||n.has(`EXT_color_buffer_float`));return!(r!==1009&&r!==1015&&!a&&i.convert(r)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))}function l(n){if(n===`highp`){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return`highp`;n=`mediump`}return n===`mediump`&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let u=r.precision===void 0?`highp`:r.precision,d=l(u);d!==u&&(z(`WebGLRenderer:`,u,`not supported, using`,d,`instead.`),u=d);let f=r.reversedDepthBuffer===!0&&n.has(`EXT_clip_control`),p=r.logarithmicDepthBuffer===!0&&f===!1;r.reversedDepthBuffer===!0&&f===!1&&z(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),r.logarithmicDepthBuffer===!0&&f===!0&&z(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let m=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),h=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=t.getParameter(t.MAX_TEXTURE_SIZE),_=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),v=t.getParameter(t.MAX_VERTEX_ATTRIBS),y=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),b=t.getParameter(t.MAX_VARYING_VECTORS),x=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),S=t.getParameter(t.MAX_SAMPLES),C=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:c,precision:u,logarithmicDepthBuffer:p,reversedDepthBuffer:f,maxTextures:m,maxVertexTextures:h,maxTextureSize:g,maxCubemapSize:_,maxAttributes:v,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:x,maxSamples:S,samples:C}}function So(t){let n=this,r=null,i=0,a=!1,o=!1,s=new Er,c=new U,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(t,n){let r=t.length!==0||n||i!==0||a;return a=n,i=t.length,r},this.beginShadows=function(){o=!0,d(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(t,n){r=d(t,n,0)},this.setState=function(n,s,c){let f=n.clippingPlanes,p=n.clipIntersection,m=n.clipShadows,h=t.get(n);if(!a||f===null||f.length===0||o&&!m)o?d(null):u();else{let t=o?0:i,n=t*4,a=h.clippingState||null;l.value=a,a=d(f,s,n,c);for(let t=0;t!==n;++t)a[t]=r[t];h.clippingState=a,this.numIntersection=p?this.numPlanes:0,this.numPlanes+=t}};function u(){l.value!==r&&(l.value=r,l.needsUpdate=i>0),n.numPlanes=i,n.numIntersection=0}function d(t,r,i,a){let o=t===null?0:t.length,u=null;if(o!==0){if(u=l.value,a!==!0||u===null){let n=i+o*4,a=r.matrixWorldInverse;c.getNormalMatrix(a),(u===null||u.length<n)&&(u=new Float32Array(n));for(let n=0,r=i;n!==o;++n,r+=4)s.copy(t[n]).applyMatrix4(a,c),s.normal.toArray(u,r),u[r+3]=s.constant}l.value=u,l.needsUpdate=!0}return n.numPlanes=o,n.numIntersection=0,u}}var Co=class extends Ht{constructor(t=1,n={}){super(t,t,n),this.isWebGLCubeRenderTarget=!0;let r={width:t,height:t,depth:1},i=[r,r,r,r,r,r];this.texture=new Di(i),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ji(5,5,5),a=new Zi({name:`CubemapFromEquirect`,uniforms:Ui(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:1,blending:0});a.uniforms.tEquirect.value=n;let o=new K(i,a),s=n.minFilter;return n.minFilter===1008&&(n.minFilter=g),new Ua(1,10,this).update(t,o),n.minFilter=s,o.geometry.dispose(),o.material.dispose(),this}clear(t,n=!0,r=!0,i=!0){let a=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(n,r,i);t.setRenderTarget(a)}},wo=256,To=3,Eo=20,Do=256,Oo=16,ko=3,Ao=new H,jo=new G,Mo=class t{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ua(1,10,null),this._boxMesh=new K(new ji(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,n=0,r=.1,i=100,a={}){let{size:o=256,position:s=Ao}=a,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),u=this._getSourceTarget(!0);n>0&&(u.texture.mipmapsAutoUpdate=!1);let d=c.autoClear,f=c.autoClearColor,p=c.autoClearDepth,m=c.autoClearStencil,h=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,h===null&&(t.background=c.getClearColor(jo));let g=new Ua(r,i,u);return g.position.copy(s),g.update(c,t),c.autoClear=d,c.autoClearColor=f,c.autoClearDepth=p,c.autoClearStencil=m,t.background=h,n>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,n)),this._applyPMREM(l),l}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zo(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ro(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,n){return n>0?1-Math.sqrt(1-t/n):0}_setSize(t){this._cubeSize=Math.max(wo,vt(t))}_fromTexture(t,n){t.mapping===301||t.mapping===302?this._setSize(t.image.length===0?wo:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let r=n||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(r),r}_allocateTarget(){let t=this._cubeSize,n=No(t,!1,!1),r=Math.log2(t)-To;for(let i=0;i<=r;i++)n.texture.mipmaps.push({width:t>>i,height:t>>i});return n.texture.name=`PMREM`,n.texture.isPMREMTexture=!0,n}_getSourceTarget(t=!1){let n=this._cubeSize,r=this._sourceTarget;return(r===null||r.width!==n||t&&r.depthBuffer===!1)&&(r!==null&&r.dispose(),this._sourceTarget=No(n,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,n,r){let i=this._boxMesh,a=this._cubeCamera;i.material=r,a.renderTarget=t,a.activeMipmapLevel=n;let o=t.width>>n;t.viewport.set(0,0,o,o),a.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let n;t.mapping===301||t.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=zo()),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ro()),n=this._equirectMaterial),n.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,n)}_applyPMREM(n){this._ggxMaterial===null&&(this._ggxMaterial=Fo(),this._integrationMaterial=Io());let r=this._cubeSize,i=n.texture.mipmaps.length-1,a=this._ggxMaterial.uniforms;a.envMap.value=this._sourceTarget.texture;let o=this._integrationMaterial.uniforms;o.envMap.value=this._sourceTarget.texture,o.sourceLod.value=Math.log2(r/Oo);for(let s=0;s<=i;s++){let c=t.lodToRoughness(s,i);if(s>i-ko)o.roughness.value=c,this._renderCube(n,s,this._integrationMaterial);else{let t=c>0?Math.log2(r)+.5*Math.log2(6/(Do*c**4))+.5:0;a.roughness.value=c,a.lodBias.value=t,this._renderCube(n,s,this._ggxMaterial)}}}_blur(t,n){this._blurMaterial===null&&(this._blurMaterial=Lo());let r=this._blurMaterial,i=r.uniforms,a=this._sourceTarget;i.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,i.envMap.value=a.texture,this._renderCube(t,0,r),i.envMap.value=t.texture,this._renderCube(a,0,r)}};function No(t,n,r){return new Co(t,{minFilter:v,generateMipmaps:n,type:E,colorSpace:Je,depthBuffer:r})}function Po(t,n,r){return new Zi({name:t,uniforms:n,vertexShader:q.cube_vert,fragmentShader:r,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Fo(){return Po(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Do}u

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
	`)}function Io(){return Po(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Oo}},`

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
	`)}function Lo(){return Po(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Eo}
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
	`)}function Ro(){return Po(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function zo(){return Po(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Bo(t){let n=new WeakMap,r=new WeakMap,i=null;function a(t,n=!1){return t==null?null:n?s(t):o(t)}function o(r){if(r&&r.isTexture){let i=r.mapping;if(i===303||i===304){if(n.has(r)){let t=n.get(r).texture;return c(t,r.mapping)}{let i=r.image;if(i&&i.height>0){let a=new Co(i.height);return a.fromEquirectangularTexture(t,r),n.set(r,a),r.addEventListener(`dispose`,u),c(a.texture,r.mapping)}return null}}}return r}function s(n){if(n&&n.isTexture&&n.isPMREMTexture!==!0){let a=n.mapping,o=a===303||a===304,s=a===301||a===302;if(o||s){let a=r.get(n),c=a===void 0?0:a.texture.pmremVersion;if(n.isRenderTargetTexture&&n.pmremVersion!==c)return i===null&&(i=new Mo(t)),a=o?i.fromEquirectangular(n,a):i.fromCubemap(n,a),a.texture.pmremVersion=n.pmremVersion,r.set(n,a),a.texture;if(a!==void 0)return a.texture;{let c=n.image;return o&&c&&c.height>0||s&&c&&l(c)?(i===null&&(i=new Mo(t)),a=o?i.fromEquirectangular(n):i.fromCubemap(n),a.texture.pmremVersion=n.pmremVersion,r.set(n,a),n.addEventListener(`dispose`,d),a.texture):null}}}return n}function c(t,n){return n===303?t.mapping=301:n===304&&(t.mapping=302),t}function l(t){let n=0;for(let r=0;r<6;r++)t[r]!==void 0&&n++;return n===6}function u(t){let r=t.target;r.removeEventListener(`dispose`,u);let i=n.get(r);i!==void 0&&(n.delete(r),i.dispose())}function d(t){let n=t.target;n.removeEventListener(`dispose`,d);let i=r.get(n);i!==void 0&&(r.delete(n),i.dispose())}function f(){n=new WeakMap,r=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:a,dispose:f}}function Vo(t){let n={};function r(r){if(n[r]!==void 0)return n[r];let i=t.getExtension(r);return n[r]=i,i}return{has:function(t){return r(t)!==null},init:function(){r(`EXT_color_buffer_float`),r(`WEBGL_clip_cull_distance`),r(`OES_texture_float_linear`),r(`EXT_color_buffer_half_float`),r(`WEBGL_multisampled_render_to_texture`),r(`WEBGL_render_shared_exponent`)},get:function(t){let n=r(t);return n===null&&st(`WebGLRenderer: `+t+` extension not supported.`),n}}}function Ho(t,n,r,i){let a={},o=new WeakMap,s=new FinalizationRegistry(t=>delete a[t]);function c(t){l(t.target)}function l(t){t.index!==null&&n.remove(t.index);for(let r in t.attributes)n.remove(t.attributes[r]);t.removeEventListener(`dispose`,c),delete a[t.id],s.unregister(t);let l=o.get(t);l&&(n.remove(l),o.delete(t)),i.releaseStatesOfGeometry(t),t.isInstancedBufferGeometry===!0&&delete t._maxInstanceCount,r.memory.geometries--}function u(t,n){return a[n.id]===void 0&&(n.addEventListener(`dispose`,c),a[n.id]=new WeakRef(n),s.register(n,n.id,n),r.memory.geometries++),n}function d(r){let i=r.attributes;for(let r in i)n.update(i[r],t.ARRAY_BUFFER)}function f(t){let r=t.index,i=t.attributes.position,a=0;if(i===void 0)return;let s=r===null?i.array.length/3-1:r.array.length,c=new(i.count>=65535?lr:cr)(Math.ceil(s/3)*6,1),l=c.array;if(r!==null){let t=r.array;a=r.version;for(let n=0,r=0;n<s;n+=3){let i=t[n+0],a=t[n+1],o=t[n+2];l[r++]=i,l[r++]=a,l[r++]=a,l[r++]=o,l[r++]=o,l[r++]=i}}else{a=i.version;for(let t=0,n=0;t<s;t+=3){let r=t+0,i=t+1,a=t+2;l[n++]=r,l[n++]=i,l[n++]=i,l[n++]=a,l[n++]=a,l[n++]=r}}c.version=a;let u=o.get(t);u&&n.remove(u),o.set(t,c)}function p(t){let n=o.get(t);if(n){let r=t.index;r!==null&&n.version<r.version&&f(t)}else f(t);return o.get(t)}function m(){for(let t in a){let n=a[t].deref();n!==void 0&&l(n)}}return{get:u,update:d,getWireframeAttribute:p,dispose:m}}function Uo(t,n,r){let i;function a(t){i=t}let o,s;function c(t){o=t.type,s=t.bytesPerElement}function l(n,a){t.drawElements(i,a,o,n*s),r.update(a,i,1)}function u(n,a,c){c!==0&&(t.drawElementsInstanced(i,a,o,n*s,c),r.update(a,i,c))}function d(t,a,s){if(s===0)return;n.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(i,a,0,o,t,0,s);let c=0;for(let t=0;t<s;t++)c+=a[t];r.update(c,i,1)}this.setMode=a,this.setIndex=c,this.render=l,this.renderInstances=u,this.renderMultiDraw=d}function Wo(t){let n={geometries:0,textures:0},r={frame:0,calls:0,triangles:0,points:0,lines:0};function i(n,i,a){switch(r.calls++,i){case t.TRIANGLES:r.triangles+=n/3*a;break;case t.LINES:r.lines+=n/2*a;break;case t.LINE_STRIP:r.lines+=a*(n-1);break;case t.LINE_LOOP:r.lines+=a*n;break;case t.POINTS:r.points+=a*n;break;default:B(`WebGLInfo: Unknown draw mode:`,i)}}function a(){r.calls=0,r.triangles=0,r.points=0,r.lines=0}return{memory:n,render:r,programs:null,autoReset:!0,reset:a,update:i}}function Go(t,n,r){let i=new WeakMap,a=new Bt;function o(o,s,c){let l=o.morphTargetInfluences,u=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,d=u===void 0?0:u.length,f=i.get(s);if(f===void 0||f.count!==d){f!==void 0&&f.texture.dispose();let t=s.morphAttributes.position!==void 0,r=s.morphAttributes.normal!==void 0,o=s.morphAttributes.color!==void 0,c=s.morphAttributes.position||[],l=s.morphAttributes.normal||[],u=s.morphAttributes.color||[],p=0;t===!0&&(p=1),r===!0&&(p=2),o===!0&&(p=3);let m=s.attributes.position.count*p,h=1;m>n.maxTextureSize&&(h=Math.ceil(m/n.maxTextureSize),m=n.maxTextureSize);let g=new Float32Array(m*h*4*d),_=new Ut(g,m,h,d);_.type=T,_.needsUpdate=!0;let v=p*4;for(let n=0;n<d;n++){let i=c[n],s=l[n],d=u[n],f=m*h*4*n;for(let n=0;n<i.count;n++){let c=n*v;t===!0&&(a.fromBufferAttribute(i,n),g[f+c+0]=a.x,g[f+c+1]=a.y,g[f+c+2]=a.z,g[f+c+3]=0),r===!0&&(a.fromBufferAttribute(s,n),g[f+c+4]=a.x,g[f+c+5]=a.y,g[f+c+6]=a.z,g[f+c+7]=0),o===!0&&(a.fromBufferAttribute(d,n),g[f+c+8]=a.x,g[f+c+9]=a.y,g[f+c+10]=a.z,g[f+c+11]=d.itemSize===4?a.w:1)}}f={count:d,texture:_,size:new V(m,h)},i.set(s,f);function y(){_.dispose(),i.delete(s),s.removeEventListener(`dispose`,y)}s.addEventListener(`dispose`,y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(t,`morphTexture`,o.morphTexture,r);else{let n=0;for(let t=0;t<l.length;t++)n+=l[t];let r=s.morphTargetsRelative?1:1-n;c.getUniforms().setValue(t,`morphTargetBaseInfluence`,r),c.getUniforms().setValue(t,`morphTargetInfluences`,l)}c.getUniforms().setValue(t,`morphTargetsTexture`,f.texture,r),c.getUniforms().setValue(t,`morphTargetsTextureSize`,f.size)}return{update:o}}function Ko(t,n,r,i,a){let o=new WeakMap;function s(i){let s=a.render.frame,c=i.geometry,u=n.get(i,c);if(o.get(u)!==s&&(n.update(u),o.set(u,s)),i.isInstancedMesh&&(i.hasEventListener(`dispose`,l)===!1&&i.addEventListener(`dispose`,l),o.get(i)!==s&&(r.update(i.instanceMatrix,t.ARRAY_BUFFER),i.instanceColor!==null&&r.update(i.instanceColor,t.ARRAY_BUFFER),o.set(i,s))),i.isSkinnedMesh){let t=i.skeleton;o.get(t)!==s&&(t.update(),o.set(t,s))}return u}function c(){o=new WeakMap}function l(t){let n=t.target;n.removeEventListener(`dispose`,l),i.releaseStatesOfObject(n),r.remove(n.instanceMatrix),n.instanceColor!==null&&r.remove(n.instanceColor)}return{update:s,dispose:c}}var qo={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Jo(t,n,r,i,a,o){let s=new Ht(n,r,{type:t,depthBuffer:a,stencilBuffer:o,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),c=null,l=null,u=null,d=new Sr;d.setAttribute(`position`,new ur([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute(`uv`,new ur([0,2,0,0,2,0],2));let f=new Qi({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new K(d,f),m=new Ra(-1,1,1,-1,0,1),h=null,g=null,_=!1,v,y=null,b=[],x=!1;this.setSize=function(t,n){s.setSize(t,n),c!==null&&c.setSize(t,n),l!==null&&l.setSize(t,n);for(let r=0;r<b.length;r++){let i=b[r];i.setSize&&i.setSize(t,n)}},this.setEffects=function(t){b=t,x=b.length>0&&b[0].isRenderPass===!0;let n=s.width,r=s.height;b.length>0&&c===null&&(c=new Ht(n,r,{type:E,depthBuffer:!1,stencilBuffer:!1}),l=new Ht(n,r,{type:E,depthBuffer:!1,stencilBuffer:!1}));let i=a===!0&&b.some(t=>t.needsDepthTexture===!0);i!==(s.depthTexture!==null)&&(i===!0&&u===null&&(u=new Oi(n,r),o===!0&&(u.format=ne,u.type=k)),s.dispose(),s.depthTexture=i?u:null,s.resolveDepthBuffer=i,s.storeMultisampledDepthBuffer=i);for(let t=0;t<b.length;t++){let a=b[t];a.setSize&&a.setSize(n,r),i&&a.needsDepthTexture===!0&&a.setDepthTexture&&a.setDepthTexture(u)}},this.begin=function(t,n){if(_||t.toneMapping===0&&b.length===0)return!1;if(y=n,n!==null){let t=n.width,r=n.height;(s.width!==t||s.height!==r)&&this.setSize(t,r)}return x===!1&&t.setRenderTarget(s),v=t.toneMapping,t.toneMapping=0,!0},this.hasRenderPass=function(){return x},this.end=function(t,n){t.toneMapping=v,_=!0;let r=s,i=c;for(let a=0;a<b.length;a++){let o=b[a];o.enabled!==!1&&(o.render(t,i,r,n),o.needsSwap!==!1&&(r=i,i=i===c?l:c))}if(h!==t.outputColorSpace||g!==t.toneMapping){h=t.outputColorSpace,g=t.toneMapping,f.defines={},kt.getTransfer(h)===`srgb`&&(f.defines.SRGB_TRANSFER=``);let n=qo[g];n&&(f.defines[n]=``),f.needsUpdate=!0}f.uniforms.tDiffuse.value=r.texture,t.setRenderTarget(y),t.render(p,m),y=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),d.dispose(),f.dispose()}}var Yo=new zt,Xo=new Oi(1,1),Zo=new ki(1),Qo=new Ut,$o=new Wt,es=new Di,ts=[],ns=[],rs=new Float32Array(16),is=new Float32Array(9),as=new Float32Array(4);function os(t,n,r){let i=t[0];if(i<=0||i>0)return t;let a=n*r,o=ts[a];if(o===void 0&&(o=new Float32Array(a),ts[a]=o),n!==0){i.toArray(o,0);for(let i=1,a=0;i!==n;++i)a+=r,t[i].toArray(o,a)}return o}function ss(t,n){if(t.length!==n.length)return!1;for(let r=0,i=t.length;r<i;r++)if(t[r]!==n[r])return!1;return!0}function cs(t,n){for(let r=0,i=n.length;r<i;r++)t[r]=n[r]}function ls(t,n){let r=ns[n];r===void 0&&(r=new Int32Array(n),ns[n]=r);for(let i=0;i!==n;++i)r[i]=t.allocateTextureUnit();return r}function us(t,n){let r=this.cache;r[0]!==n&&(t.uniform1f(this.addr,n),r[0]=n)}function ds(t,n){let r=this.cache;if(n.x!==void 0)(r[0]!==n.x||r[1]!==n.y)&&(t.uniform2f(this.addr,n.x,n.y),r[0]=n.x,r[1]=n.y);else{if(ss(r,n))return;t.uniform2fv(this.addr,n),cs(r,n)}}function fs(t,n){let r=this.cache;if(n.x!==void 0)(r[0]!==n.x||r[1]!==n.y||r[2]!==n.z)&&(t.uniform3f(this.addr,n.x,n.y,n.z),r[0]=n.x,r[1]=n.y,r[2]=n.z);else if(n.r!==void 0)(r[0]!==n.r||r[1]!==n.g||r[2]!==n.b)&&(t.uniform3f(this.addr,n.r,n.g,n.b),r[0]=n.r,r[1]=n.g,r[2]=n.b);else{if(ss(r,n))return;t.uniform3fv(this.addr,n),cs(r,n)}}function ps(t,n){let r=this.cache;if(n.x!==void 0)(r[0]!==n.x||r[1]!==n.y||r[2]!==n.z||r[3]!==n.w)&&(t.uniform4f(this.addr,n.x,n.y,n.z,n.w),r[0]=n.x,r[1]=n.y,r[2]=n.z,r[3]=n.w);else{if(ss(r,n))return;t.uniform4fv(this.addr,n),cs(r,n)}}function ms(t,n){let r=this.cache,i=n.elements;if(i===void 0){if(ss(r,n))return;t.uniformMatrix2fv(this.addr,!1,n),cs(r,n)}else{if(ss(r,i))return;as.set(i),t.uniformMatrix2fv(this.addr,!1,as),cs(r,i)}}function hs(t,n){let r=this.cache,i=n.elements;if(i===void 0){if(ss(r,n))return;t.uniformMatrix3fv(this.addr,!1,n),cs(r,n)}else{if(ss(r,i))return;is.set(i),t.uniformMatrix3fv(this.addr,!1,is),cs(r,i)}}function gs(t,n){let r=this.cache,i=n.elements;if(i===void 0){if(ss(r,n))return;t.uniformMatrix4fv(this.addr,!1,n),cs(r,n)}else{if(ss(r,i))return;rs.set(i),t.uniformMatrix4fv(this.addr,!1,rs),cs(r,i)}}function _s(t,n){let r=this.cache;r[0]!==n&&(t.uniform1i(this.addr,n),r[0]=n)}function vs(t,n){let r=this.cache;if(n.x!==void 0)(r[0]!==n.x||r[1]!==n.y)&&(t.uniform2i(this.addr,n.x,n.y),r[0]=n.x,r[1]=n.y);else{if(ss(r,n))return;t.uniform2iv(this.addr,n),cs(r,n)}}function ys(t,n){let r=this.cache;if(n.x!==void 0)(r[0]!==n.x||r[1]!==n.y||r[2]!==n.z)&&(t.uniform3i(this.addr,n.x,n.y,n.z),r[0]=n.x,r[1]=n.y,r[2]=n.z);else{if(ss(r,n))return;t.uniform3iv(this.addr,n),cs(r,n)}}function bs(t,n){let r=this.cache;if(n.x!==void 0)(r[0]!==n.x||r[1]!==n.y||r[2]!==n.z||r[3]!==n.w)&&(t.uniform4i(this.addr,n.x,n.y,n.z,n.w),r[0]=n.x,r[1]=n.y,r[2]=n.z,r[3]=n.w);else{if(ss(r,n))return;t.uniform4iv(this.addr,n),cs(r,n)}}function xs(t,n){let r=this.cache;r[0]!==n&&(t.uniform1ui(this.addr,n),r[0]=n)}function Ss(t,n){let r=this.cache;if(n.x!==void 0)(r[0]!==n.x||r[1]!==n.y)&&(t.uniform2ui(this.addr,n.x,n.y),r[0]=n.x,r[1]=n.y);else{if(ss(r,n))return;t.uniform2uiv(this.addr,n),cs(r,n)}}function Cs(t,n){let r=this.cache;if(n.x!==void 0)(r[0]!==n.x||r[1]!==n.y||r[2]!==n.z)&&(t.uniform3ui(this.addr,n.x,n.y,n.z),r[0]=n.x,r[1]=n.y,r[2]=n.z);else{if(ss(r,n))return;t.uniform3uiv(this.addr,n),cs(r,n)}}function ws(t,n){let r=this.cache;if(n.x!==void 0)(r[0]!==n.x||r[1]!==n.y||r[2]!==n.z||r[3]!==n.w)&&(t.uniform4ui(this.addr,n.x,n.y,n.z,n.w),r[0]=n.x,r[1]=n.y,r[2]=n.z,r[3]=n.w);else{if(ss(r,n))return;t.uniform4uiv(this.addr,n),cs(r,n)}}function Ts(t){return t.version===0&&(t.compareFunction=519,t.needsUpdate=!0),t}function Es(t,n,r){let i=this.cache,a=r.allocateTextureUnit();i[0]!==a&&(t.uniform1i(this.addr,a),i[0]=a);let o;o=this.type===t.SAMPLER_2D_SHADOW?Ts(Xo):Yo,r.setTexture2D(n||o,a)}function Ds(t,n,r){let i=this.cache,a=r.allocateTextureUnit();i[0]!==a&&(t.uniform1i(this.addr,a),i[0]=a),r.setTexture3D(n||$o,a)}function Os(t,n,r){let i=this.cache,a=r.allocateTextureUnit();i[0]!==a&&(t.uniform1i(this.addr,a),i[0]=a);let o;o=this.type===t.SAMPLER_CUBE_SHADOW?Ts(Zo):es,r.setTextureCube(n||o,a)}function ks(t,n,r){let i=this.cache,a=r.allocateTextureUnit();i[0]!==a&&(t.uniform1i(this.addr,a),i[0]=a),r.setTexture2DArray(n||Qo,a)}function As(t){switch(t){case 5126:return us;case 35664:return ds;case 35665:return fs;case 35666:return ps;case 35674:return ms;case 35675:return hs;case 35676:return gs;case 5124:case 35670:return _s;case 35667:case 35671:return vs;case 35668:case 35672:return ys;case 35669:case 35673:return bs;case 5125:return xs;case 36294:return Ss;case 36295:return Cs;case 36296:return ws;case 35678:case 36198:case 36298:case 36306:case 35682:return Es;case 35679:case 36299:case 36307:return Ds;case 35680:case 36300:case 36308:case 36293:return Os;case 36289:case 36303:case 36311:case 36292:return ks}}function js(t,n){t.uniform1fv(this.addr,n)}function Ms(t,n){let r=os(n,this.size,2);t.uniform2fv(this.addr,r)}function Ns(t,n){let r=os(n,this.size,3);t.uniform3fv(this.addr,r)}function Ps(t,n){let r=os(n,this.size,4);t.uniform4fv(this.addr,r)}function Fs(t,n){let r=os(n,this.size,4);t.uniformMatrix2fv(this.addr,!1,r)}function Is(t,n){let r=os(n,this.size,9);t.uniformMatrix3fv(this.addr,!1,r)}function Ls(t,n){let r=os(n,this.size,16);t.uniformMatrix4fv(this.addr,!1,r)}function Rs(t,n){t.uniform1iv(this.addr,n)}function zs(t,n){t.uniform2iv(this.addr,n)}function Bs(t,n){t.uniform3iv(this.addr,n)}function Vs(t,n){t.uniform4iv(this.addr,n)}function Hs(t,n){t.uniform1uiv(this.addr,n)}function Us(t,n){t.uniform2uiv(this.addr,n)}function Ws(t,n){t.uniform3uiv(this.addr,n)}function Gs(t,n){t.uniform4uiv(this.addr,n)}function Ks(t,n,r){let i=this.cache,a=n.length,o=ls(r,a);ss(i,o)||(t.uniform1iv(this.addr,o),cs(i,o));let s;s=this.type===t.SAMPLER_2D_SHADOW?Ts(Xo):Yo;for(let t=0;t!==a;++t)r.setTexture2D(n[t]||s,o[t])}function qs(t,n,r){let i=this.cache,a=n.length,o=ls(r,a);ss(i,o)||(t.uniform1iv(this.addr,o),cs(i,o));for(let t=0;t!==a;++t)r.setTexture3D(n[t]||$o,o[t])}function Js(t,n,r){let i=this.cache,a=n.length,o=ls(r,a);ss(i,o)||(t.uniform1iv(this.addr,o),cs(i,o));let s;s=this.type===t.SAMPLER_CUBE_SHADOW?Ts(Zo):es;for(let t=0;t!==a;++t)r.setTextureCube(n[t]||s,o[t])}function Ys(t,n,r){let i=this.cache,a=n.length,o=ls(r,a);ss(i,o)||(t.uniform1iv(this.addr,o),cs(i,o));for(let t=0;t!==a;++t)r.setTexture2DArray(n[t]||Qo,o[t])}function Xs(t){switch(t){case 5126:return js;case 35664:return Ms;case 35665:return Ns;case 35666:return Ps;case 35674:return Fs;case 35675:return Is;case 35676:return Ls;case 5124:case 35670:return Rs;case 35667:case 35671:return zs;case 35668:case 35672:return Bs;case 35669:case 35673:return Vs;case 5125:return Hs;case 36294:return Us;case 36295:return Ws;case 36296:return Gs;case 35678:case 36198:case 36298:case 36306:case 35682:return Ks;case 35679:case 36299:case 36307:return qs;case 35680:case 36300:case 36308:case 36293:return Js;case 36289:case 36303:case 36311:case 36292:return Ys}}var Zs=class{constructor(t,n,r){this.id=t,this.addr=r,this.cache=[],this.type=n.type,this.setValue=As(n.type)}},Qs=class{constructor(t,n,r){this.id=t,this.addr=r,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=Xs(n.type)}},$s=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,r){let i=this.seq;for(let a=0,o=i.length;a!==o;++a){let o=i[a];o.setValue(t,n[o.id],r)}}},ec=/(\w+)(\])?(\[|\.)?/g;function tc(t,n){t.seq.push(n),t.map[n.id]=n}function nc(t,n,r){let i=t.name,a=i.length;for(ec.lastIndex=0;;){let o=ec.exec(i),s=ec.lastIndex,c=o[1],l=o[2]===`]`,u=o[3];if(l&&(c|=0),u===void 0||u===`[`&&s+2===a){tc(r,u===void 0?new Zs(c,t,n):new Qs(c,t,n));break}{let t=r.map[c];t===void 0&&(t=new $s(c),tc(r,t)),r=t}}}var rc=class{constructor(t,n){this.seq=[],this.map={};let r=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let i=0;i<r;++i){let r=t.getActiveUniform(n,i);nc(r,t.getUniformLocation(n,r.name),this)}let i=[],a=[];for(let n of this.seq)n.type===t.SAMPLER_2D_SHADOW||n.type===t.SAMPLER_CUBE_SHADOW||n.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(n):a.push(n);i.length>0&&(this.seq=i.concat(a))}setValue(t,n,r,i){let a=this.map[n];a!==void 0&&a.setValue(t,r,i)}setOptional(t,n,r){let i=n[r];i!==void 0&&this.setValue(t,r,i)}static upload(t,n,r,i){for(let a=0,o=n.length;a!==o;++a){let o=n[a],s=r[o.id];s.needsUpdate!==!1&&o.setValue(t,s.value,i)}}static seqWithValue(t,n){let r=[];for(let i=0,a=t.length;i!==a;++i){let a=t[i];a.id in n&&r.push(a)}return r}};function ic(t,n,r){let i=t.createShader(n);return t.shaderSource(i,r),t.compileShader(i),i}var ac=37297,oc=0;function sc(t,n){let r=t.split(`
`),i=[],a=Math.max(n-6,0),o=Math.min(n+6,r.length);for(let t=a;t<o;t++){let a=t+1;i.push(`${a===n?`>`:` `} ${a}: ${r[t]}`)}return i.join(`
`)}var cc=new U;function lc(t){kt._getMatrix(cc,kt.workingColorSpace,t);let n=`mat3( ${cc.elements.map(t=>t.toFixed(4))} )`;switch(kt.getTransfer(t)){case Ye:return[n,`LinearTransferOETF`];case Xe:return[n,`sRGBTransferOETF`];default:return z(`WebGLProgram: Unsupported color space: `,t),[n,`LinearTransferOETF`]}}function uc(t,n,r){let i=t.getShaderParameter(n,t.COMPILE_STATUS),a=(t.getShaderInfoLog(n)||``).trim();if(i&&a===``)return``;let o=/ERROR: 0:(\d+)/.exec(a);if(o){let i=parseInt(o[1]);return r.toUpperCase()+`

`+a+`

`+sc(t.getShaderSource(n),i)}return a}function dc(t,n){let r=lc(n);return[`vec4 ${t}( vec4 value ) {`,`	return ${r[1]}( vec4( ${r[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var fc={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function pc(t,n){let r=fc[n];return r===void 0?(z(`WebGLProgram: Unsupported toneMapping:`,n),`vec3 `+t+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+t+`( vec3 color ) { return `+r+`ToneMapping( color ); }`}var mc=new H;function hc(){return kt.getLuminanceCoefficients(mc),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${mc.x.toFixed(4)}, ${mc.y.toFixed(4)}, ${mc.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function gc(t){return[t.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,t.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(yc).join(`
`)}function _c(t){let n=[];for(let r in t){let i=t[r];i!==!1&&n.push(`#define `+r+` `+i)}return n.join(`
`)}function vc(t,n){let r={},i=t.getProgramParameter(n,t.ACTIVE_ATTRIBUTES);for(let a=0;a<i;a++){let i=t.getActiveAttrib(n,a),o=i.name,s=1;i.type===t.FLOAT_MAT2&&(s=2),i.type===t.FLOAT_MAT3&&(s=3),i.type===t.FLOAT_MAT4&&(s=4),r[o]={type:i.type,location:t.getAttribLocation(n,o),locationSize:s}}return r}function yc(t){return t!==``}function bc(t,n){let r=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,n.numSunLights).replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,r).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,n.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,n.numLightProbeGrids)}function xc(t,n){return t.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}var Sc=/^[ \t]*#include +<([\w\d./]+)>/gm;function Cc(t){return t.replace(Sc,wc)}function wc(t,n){let r=q[n];if(r===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+n+`>`);return Cc(r)}var Tc=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ec(t){return t.replace(Tc,Dc)}function Dc(t,n,r,i){let a=``;for(let t=parseInt(n);t<parseInt(r);t++)a+=i.replace(/\[\s*i\s*\]/g,`[ `+t+` ]`).replace(/UNROLLED_LOOP_INDEX/g,t);return a}function Oc(t){let n=`precision ${t.precision} float;
	precision ${t.precision} int;
	precision ${t.precision} sampler2D;
	precision ${t.precision} samplerCube;
	precision ${t.precision} sampler3D;
	precision ${t.precision} sampler2DArray;
	precision ${t.precision} sampler2DShadow;
	precision ${t.precision} samplerCubeShadow;
	precision ${t.precision} sampler2DArrayShadow;
	precision ${t.precision} isampler2D;
	precision ${t.precision} isampler3D;
	precision ${t.precision} isamplerCube;
	precision ${t.precision} isampler2DArray;
	precision ${t.precision} usampler2D;
	precision ${t.precision} usampler3D;
	precision ${t.precision} usamplerCube;
	precision ${t.precision} usampler2DArray;
	`;return t.precision===`highp`?n+=`
#define HIGH_PRECISION`:t.precision===`mediump`?n+=`
#define MEDIUM_PRECISION`:t.precision===`lowp`&&(n+=`
#define LOW_PRECISION`),n}var kc={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function Ac(t){return kc[t.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var jc={302:`ENVMAP_MODE_REFRACTION`};function Mc(t){return t.envMap===!1?`ENVMAP_MODE_REFLECTION`:jc[t.envMapMode]||`ENVMAP_MODE_REFLECTION`}var Nc={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function Pc(t){return t.envMap===!1?`ENVMAP_BLENDING_NONE`:Nc[t.combine]||`ENVMAP_BLENDING_NONE`}function Fc(t,n,r,i){let a=t.getContext(),o=r.defines,s=r.vertexShader,c=r.fragmentShader,l=Ac(r),u=r.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,d=Mc(r),f=Pc(r),p=gc(r),m=_c(o),h=a.createProgram(),g,_,v=r.glslVersion?`#version `+r.glslVersion+`
`:``;r.isRawShaderMaterial?(g=[`#define SHADER_TYPE `+r.shaderType,`#define SHADER_NAME `+r.shaderName,m].filter(yc).join(`
`),g.length>0&&(g+=`
`),_=[`#define SHADER_TYPE `+r.shaderType,`#define SHADER_NAME `+r.shaderName,m].filter(yc).join(`
`),_.length>0&&(_+=`
`)):(g=[Oc(r),`#define SHADER_TYPE `+r.shaderType,`#define SHADER_NAME `+r.shaderName,m,r.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,r.batching?`#define USE_BATCHING`:``,r.batchingColor?`#define USE_BATCHING_COLOR`:``,r.instancing?`#define USE_INSTANCING`:``,r.instancingColor?`#define USE_INSTANCING_COLOR`:``,r.instancingMorph?`#define USE_INSTANCING_MORPH`:``,r.useFog&&r.fog?`#define USE_FOG`:``,r.useFog&&r.fogExp2?`#define FOG_EXP2`:``,r.map?`#define USE_MAP`:``,r.envMap?`#define USE_ENVMAP`:``,r.envMap?`#define `+d:``,r.lightMap?`#define USE_LIGHTMAP`:``,r.aoMap?`#define USE_AOMAP`:``,r.bumpMap?`#define USE_BUMPMAP`:``,r.normalMap?`#define USE_NORMALMAP`:``,r.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,r.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,r.displacementMap?`#define USE_DISPLACEMENTMAP`:``,r.emissiveMap?`#define USE_EMISSIVEMAP`:``,r.anisotropy?`#define USE_ANISOTROPY`:``,r.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,r.clearcoatMap?`#define USE_CLEARCOATMAP`:``,r.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,r.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,r.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,r.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,r.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,r.specularMap?`#define USE_SPECULARMAP`:``,r.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,r.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,r.roughnessMap?`#define USE_ROUGHNESSMAP`:``,r.metalnessMap?`#define USE_METALNESSMAP`:``,r.alphaMap?`#define USE_ALPHAMAP`:``,r.alphaHash?`#define USE_ALPHAHASH`:``,r.transmission?`#define USE_TRANSMISSION`:``,r.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,r.thicknessMap?`#define USE_THICKNESSMAP`:``,r.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,r.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,r.mapUv?`#define MAP_UV `+r.mapUv:``,r.alphaMapUv?`#define ALPHAMAP_UV `+r.alphaMapUv:``,r.lightMapUv?`#define LIGHTMAP_UV `+r.lightMapUv:``,r.aoMapUv?`#define AOMAP_UV `+r.aoMapUv:``,r.emissiveMapUv?`#define EMISSIVEMAP_UV `+r.emissiveMapUv:``,r.bumpMapUv?`#define BUMPMAP_UV `+r.bumpMapUv:``,r.normalMapUv?`#define NORMALMAP_UV `+r.normalMapUv:``,r.displacementMapUv?`#define DISPLACEMENTMAP_UV `+r.displacementMapUv:``,r.metalnessMapUv?`#define METALNESSMAP_UV `+r.metalnessMapUv:``,r.roughnessMapUv?`#define ROUGHNESSMAP_UV `+r.roughnessMapUv:``,r.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+r.anisotropyMapUv:``,r.clearcoatMapUv?`#define CLEARCOATMAP_UV `+r.clearcoatMapUv:``,r.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+r.clearcoatNormalMapUv:``,r.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+r.clearcoatRoughnessMapUv:``,r.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+r.diffuseRoughnessMapUv:``,r.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+r.iridescenceMapUv:``,r.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+r.iridescenceThicknessMapUv:``,r.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+r.sheenColorMapUv:``,r.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+r.sheenRoughnessMapUv:``,r.specularMapUv?`#define SPECULARMAP_UV `+r.specularMapUv:``,r.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+r.specularColorMapUv:``,r.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+r.specularIntensityMapUv:``,r.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+r.transmissionMapUv:``,r.thicknessMapUv?`#define THICKNESSMAP_UV `+r.thicknessMapUv:``,r.vertexTangents&&r.flatShading===!1?`#define USE_TANGENT`:``,r.vertexNormals?`#define HAS_NORMAL`:``,r.vertexColors?`#define USE_COLOR`:``,r.vertexAlphas?`#define USE_COLOR_ALPHA`:``,r.vertexUv1s?`#define USE_UV1`:``,r.vertexUv2s?`#define USE_UV2`:``,r.vertexUv3s?`#define USE_UV3`:``,r.pointsUvs?`#define USE_POINTS_UV`:``,r.flatShading?`#define FLAT_SHADED`:``,r.skinning?`#define USE_SKINNING`:``,r.morphTargets?`#define USE_MORPHTARGETS`:``,r.morphNormals&&r.flatShading===!1?`#define USE_MORPHNORMALS`:``,r.morphColors?`#define USE_MORPHCOLORS`:``,r.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+r.morphTextureStride:``,r.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+r.morphTargetsCount:``,r.doubleSided?`#define DOUBLE_SIDED`:``,r.flipSided?`#define FLIP_SIDED`:``,r.shadowMapEnabled?`#define USE_SHADOWMAP`:``,r.shadowMapEnabled?`#define `+l:``,r.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,r.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,r.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,r.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(yc).join(`
`),_=[Oc(r),`#define SHADER_TYPE `+r.shaderType,`#define SHADER_NAME `+r.shaderName,m,r.useFog&&r.fog?`#define USE_FOG`:``,r.useFog&&r.fogExp2?`#define FOG_EXP2`:``,r.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,r.map?`#define USE_MAP`:``,r.matcap?`#define USE_MATCAP`:``,r.envMap?`#define USE_ENVMAP`:``,r.envMap?`#define `+u:``,r.envMap?`#define `+d:``,r.envMap?`#define `+f:``,r.envMapPMREM?`#define ENVMAP_MAX_LOD `+r.envMapMaxLod+`.0`:``,r.envMapPMREM?`#define ENVMAP_SIZE `+r.envMapSize+`.0`:``,r.lightMap?`#define USE_LIGHTMAP`:``,r.aoMap?`#define USE_AOMAP`:``,r.bumpMap?`#define USE_BUMPMAP`:``,r.normalMap?`#define USE_NORMALMAP`:``,r.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,r.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,r.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,r.emissiveMap?`#define USE_EMISSIVEMAP`:``,r.anisotropy?`#define USE_ANISOTROPY`:``,r.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,r.clearcoat?`#define USE_CLEARCOAT`:``,r.clearcoatMap?`#define USE_CLEARCOATMAP`:``,r.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,r.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,r.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,r.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,r.dispersion?`#define USE_DISPERSION`:``,r.retroreflection?`#define USE_RETROREFLECTION`:``,r.iridescence?`#define USE_IRIDESCENCE`:``,r.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,r.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,r.specularMap?`#define USE_SPECULARMAP`:``,r.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,r.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,r.roughnessMap?`#define USE_ROUGHNESSMAP`:``,r.metalnessMap?`#define USE_METALNESSMAP`:``,r.alphaMap?`#define USE_ALPHAMAP`:``,r.alphaTest?`#define USE_ALPHATEST`:``,r.alphaHash?`#define USE_ALPHAHASH`:``,r.sheen?`#define USE_SHEEN`:``,r.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,r.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,r.transmission?`#define USE_TRANSMISSION`:``,r.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,r.thicknessMap?`#define USE_THICKNESSMAP`:``,r.vertexTangents&&r.flatShading===!1?`#define USE_TANGENT`:``,r.vertexColors||r.instancingColor?`#define USE_COLOR`:``,r.vertexAlphas||r.batchingColor?`#define USE_COLOR_ALPHA`:``,r.vertexUv1s?`#define USE_UV1`:``,r.vertexUv2s?`#define USE_UV2`:``,r.vertexUv3s?`#define USE_UV3`:``,r.pointsUvs?`#define USE_POINTS_UV`:``,r.gradientMap?`#define USE_GRADIENTMAP`:``,r.flatShading?`#define FLAT_SHADED`:``,r.doubleSided?`#define DOUBLE_SIDED`:``,r.flipSided?`#define FLIP_SIDED`:``,r.shadowMapEnabled?`#define USE_SHADOWMAP`:``,r.shadowMapEnabled?`#define `+l:``,r.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,r.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,r.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,r.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,r.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,r.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,r.toneMapping===0?``:`#define TONE_MAPPING`,r.toneMapping===0?``:q.tonemapping_pars_fragment,r.toneMapping===0?``:pc(`toneMapping`,r.toneMapping),r.dithering?`#define DITHERING`:``,r.opaque?`#define OPAQUE`:``,q.colorspace_pars_fragment,dc(`linearToOutputTexel`,r.outputColorSpace),hc(),r.useDepthPacking?`#define DEPTH_PACKING `+r.depthPacking:``,`
`].filter(yc).join(`
`)),s=Cc(s),s=bc(s,r),s=xc(s,r),c=Cc(c),c=bc(c,r),c=xc(c,r),s=Ec(s),c=Ec(c),r.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[p,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+g,_=[`#define varying in`,r.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,r.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+_);let y=v+g+s,b=v+_+c,x=ic(a,a.VERTEX_SHADER,y),S=ic(a,a.FRAGMENT_SHADER,b);a.attachShader(h,x),a.attachShader(h,S),r.index0AttributeName===void 0?r.hasPositionAttribute===!0&&a.bindAttribLocation(h,0,`position`):a.bindAttribLocation(h,0,r.index0AttributeName),a.linkProgram(h);function C(n){if(t.debug.checkShaderErrors){let r=a.getProgramInfoLog(h)||``,i=a.getShaderInfoLog(x)||``,o=a.getShaderInfoLog(S)||``,s=r.trim(),c=i.trim(),l=o.trim(),u=!0,d=!0;if(a.getProgramParameter(h,a.LINK_STATUS)===!1){if(u=!1,typeof t.debug.onShaderError==`function`)t.debug.onShaderError(a,h,x,S);else{let t=uc(a,x,`vertex`),r=uc(a,S,`fragment`);B(`WebGLProgram: Shader Error `+a.getError()+` - VALIDATE_STATUS `+a.getProgramParameter(h,a.VALIDATE_STATUS)+`

Material Name: `+n.name+`
Material Type: `+n.type+`

Program Info Log: `+s+`
`+t+`
`+r)}}else s===``?(c===``||l===``)&&(d=!1):z(`WebGLProgram: Program Info Log:`,s);d&&(n.diagnostics={runnable:u,programLog:s,vertexShader:{log:c,prefix:g},fragmentShader:{log:l,prefix:_}})}a.deleteShader(x),a.deleteShader(S),w=new rc(a,h),T=vc(a,h)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let E=r.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=a.getProgramParameter(h,ac)),E},this.destroy=function(){i.releaseStatesOfProgram(this),a.deleteProgram(h),this.program=void 0},this.type=r.shaderType,this.name=r.shaderName,this.id=oc++,this.cacheKey=n,this.usedTimes=1,this.program=h,this.vertexShader=x,this.fragmentShader=S,this}var Ic=0,Lc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,n,r){let i=this._getShaderCacheForMaterial(t);return i.has(n)===!1&&(i.add(n),n.usedTimes++),i.has(r)===!1&&(i.add(r),r.usedTimes++),this}remove(t){let n=this.materialCache.get(t);for(let t of n)t.usedTimes--,t.usedTimes===0&&this.shaderCache.delete(t.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let n=this.materialCache,r=n.get(t);return r===void 0&&(r=new Set,n.set(t,r)),r}_getShaderStage(t){let n=this.shaderCache,r=n.get(t);return r===void 0&&(r=new Rc(t),n.set(t,r)),r}},Rc=class{constructor(t){this.id=Ic++,this.code=t,this.usedTimes=0}};function zc(t){return t===1030||t===37490||t===36285}function Bc(t,n,r,i,a,o){let s=new nn,c=new Lc,l=new Set,u=[],d=new Map,f=i.logarithmicDepthBuffer,p={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function m(t){return l.add(t),t===0?`uv`:`uv${t}`}function h(a,s,u,d,h,g){let _=d.fog,v=h.geometry,y=a.isMeshStandardMaterial||a.isMeshLambertMaterial||a.isMeshPhongMaterial?d.environment:null,b=a.isMeshStandardMaterial||a.isMeshLambertMaterial&&!a.envMap||a.isMeshPhongMaterial&&!a.envMap,x=n.get(a.envMap||y,b),S=p[a.type],C=i.precision;a.precision!==null&&(C=i.getMaxPrecision(a.precision),C!==a.precision&&z(`WebGLProgram.getParameters:`,a.precision,`not supported, using`,C,`instead.`));let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0;v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3);let D,O,k,A;if(S){let t=mo[S];D=t.vertexShader,O=t.fragmentShader}else{D=a.vertexShader,O=a.fragmentShader;let t=c.getVertexShaderStage(a),n=c.getFragmentShaderStage(a);c.update(a,t,n),k=t.id,A=n.id}let j=t.getRenderTarget(),M=t.state.buffers.depth.getReversed(),ee=h.isInstancedMesh===!0,N=h.isBatchedMesh===!0,te=!!a.map,ne=!!a.matcap,re=!!x,ie=re&&x.isPMREMTexture===!0,ae=!!a.aoMap,oe=!!a.lightMap,se=!!a.bumpMap&&a.wireframe===!1,ce=!!a.normalMap,le=!!a.displacementMap,ue=!!a.emissiveMap,P=!!a.metalnessMap,de=!!a.roughnessMap,fe=a.anisotropy>0,pe=a.clearcoat>0,me=a.diffuseRoughness>0,he=a.dispersion>0,ge=a.retroreflectivity>0,_e=a.iridescence>0,ve=a.sheen>0,ye=a.transmission>0,be=fe&&!!a.anisotropyMap,xe=pe&&!!a.clearcoatMap,Se=pe&&!!a.clearcoatNormalMap,Ce=pe&&!!a.clearcoatRoughnessMap,we=me&&!!a.diffuseRoughnessMap,Te=_e&&!!a.iridescenceMap,Ee=_e&&!!a.iridescenceThicknessMap,De=ve&&!!a.sheenColorMap,Oe=ve&&!!a.sheenRoughnessMap,ke=!!a.specularMap,Ae=!!a.specularColorMap,je=!!a.specularIntensityMap,Me=ye&&!!a.transmissionMap,Ne=ye&&!!a.thicknessMap,Pe=!!a.gradientMap,Fe=!!a.alphaMap,F=a.alphaTest>0,Ie=!!a.alphaHash,Le=!!a.extensions,Re=0;a.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Re=t.toneMapping);let I=ie?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,ze={shaderID:S,shaderType:a.type,shaderName:a.name,vertexShader:D,fragmentShader:O,defines:a.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:a.isRawShaderMaterial===!0,glslVersion:a.glslVersion,precision:C,batching:N,batchingColor:N&&h._colorsTexture!==null,instancing:ee,instancingColor:ee&&h.instanceColor!==null,instancingMorph:ee&&h.morphTexture!==null,outputColorSpace:j===null?t.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:kt.workingColorSpace,alphaToCoverage:!!a.alphaToCoverage,map:te,matcap:ne,envMap:re,envMapMode:re&&x.mapping,envMapPMREM:ie,envMapMaxLod:ie?I.length-1:null,envMapSize:ie?I[0].width:null,aoMap:ae,lightMap:oe,bumpMap:se,normalMap:ce,displacementMap:le,emissiveMap:ue,normalMapObjectSpace:ce&&a.normalMapType===1,normalMapTangentSpace:ce&&a.normalMapType===0,packedNormalMap:ce&&a.normalMapType===0&&zc(a.normalMap.format),metalnessMap:P,roughnessMap:de,anisotropy:fe,anisotropyMap:be,clearcoat:pe,clearcoatMap:xe,clearcoatNormalMap:Se,clearcoatRoughnessMap:Ce,diffuseRoughness:me,diffuseRoughnessMap:we,dispersion:he,retroreflection:ge,iridescence:_e,iridescenceMap:Te,iridescenceThicknessMap:Ee,sheen:ve,sheenColorMap:De,sheenRoughnessMap:Oe,specularMap:ke,specularColorMap:Ae,specularIntensityMap:je,transmission:ye,transmissionMap:Me,thicknessMap:Ne,gradientMap:Pe,opaque:a.transparent===!1&&a.blending===1&&a.alphaToCoverage===!1,alphaMap:Fe,alphaTest:F,alphaHash:Ie,combine:a.combine,mapUv:te&&m(a.map.channel),aoMapUv:ae&&m(a.aoMap.channel),lightMapUv:oe&&m(a.lightMap.channel),bumpMapUv:se&&m(a.bumpMap.channel),normalMapUv:ce&&m(a.normalMap.channel),displacementMapUv:le&&m(a.displacementMap.channel),emissiveMapUv:ue&&m(a.emissiveMap.channel),metalnessMapUv:P&&m(a.metalnessMap.channel),roughnessMapUv:de&&m(a.roughnessMap.channel),anisotropyMapUv:be&&m(a.anisotropyMap.channel),clearcoatMapUv:xe&&m(a.clearcoatMap.channel),clearcoatNormalMapUv:Se&&m(a.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&m(a.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:we&&m(a.diffuseRoughnessMap.channel),iridescenceMapUv:Te&&m(a.iridescenceMap.channel),iridescenceThicknessMapUv:Ee&&m(a.iridescenceThicknessMap.channel),sheenColorMapUv:De&&m(a.sheenColorMap.channel),sheenRoughnessMapUv:Oe&&m(a.sheenRoughnessMap.channel),specularMapUv:ke&&m(a.specularMap.channel),specularColorMapUv:Ae&&m(a.specularColorMap.channel),specularIntensityMapUv:je&&m(a.specularIntensityMap.channel),transmissionMapUv:Me&&m(a.transmissionMap.channel),thicknessMapUv:Ne&&m(a.thicknessMap.channel),alphaMapUv:Fe&&m(a.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ce||fe),vertexNormals:!!v.attributes.normal,vertexColors:a.vertexColors,vertexAlphas:a.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:h.isPoints===!0&&!!v.attributes.uv&&(te||Fe),fog:!!_,useFog:a.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:a.wireframe===!1&&(a.flatShading===!0||v.attributes.normal===void 0&&ce===!1&&(a.isMeshLambertMaterial||a.isMeshPhongMaterial||a.isMeshStandardMaterial||a.isMeshPhysicalMaterial)),sizeAttenuation:a.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:M,skinning:h.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:s.sun.length,numDirLights:s.directional.length,numPointLights:s.point.length,numSpotLights:s.spot.length,numSpotLightMaps:s.spotLightMap.length,numRectAreaLights:s.rectArea.length,numHemiLights:s.hemi.length,numSunLightShadows:s.sunShadowMap.length,numDirLightShadows:s.directionalShadowMap.length,numPointLightShadows:s.pointShadowMap.length,numSpotLightShadows:s.spotShadowMap.length,numSpotLightShadowsWithMaps:s.numSpotLightShadowsWithMaps,numLightProbes:s.numLightProbes,numLightProbeGrids:g.filter(t=>t.texture!==null).length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:a.dithering,shadowMapEnabled:t.shadowMap.enabled&&u.length>0,shadowMapType:t.shadowMap.type,toneMapping:Re,decodeVideoTexture:te&&a.map.isVideoTexture===!0&&kt.getTransfer(a.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ue&&a.emissiveMap.isVideoTexture===!0&&kt.getTransfer(a.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:a.premultipliedAlpha,doubleSided:a.side===2,flipSided:a.side===1,useDepthPacking:a.depthPacking>=0,depthPacking:a.depthPacking||0,index0AttributeName:a.index0AttributeName,extensionClipCullDistance:Le&&a.extensions.clipCullDistance===!0&&r.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Le&&a.extensions.multiDraw===!0||N)&&r.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:r.has(`KHR_parallel_shader_compile`),customProgramCacheKey:a.customProgramCacheKey()};return ze.vertexUv1s=l.has(1),ze.vertexUv2s=l.has(2),ze.vertexUv3s=l.has(3),l.clear(),ze}function g(n){let r=[];if(n.shaderID?r.push(n.shaderID):(r.push(n.customVertexShaderID),r.push(n.customFragmentShaderID)),n.defines!==void 0)for(let t in n.defines)r.push(t),r.push(n.defines[t]);return n.isRawShaderMaterial===!1&&(_(r,n),v(r,n),r.push(t.outputColorSpace)),r.push(n.customProgramCacheKey),r.join()}function _(t,n){t.push(n.precision),t.push(n.outputColorSpace),t.push(n.envMapMode),t.push(n.envMapPMREM),t.push(n.envMapMaxLod),t.push(n.envMapSize),t.push(n.mapUv),t.push(n.alphaMapUv),t.push(n.lightMapUv),t.push(n.aoMapUv),t.push(n.bumpMapUv),t.push(n.normalMapUv),t.push(n.displacementMapUv),t.push(n.emissiveMapUv),t.push(n.metalnessMapUv),t.push(n.roughnessMapUv),t.push(n.anisotropyMapUv),t.push(n.clearcoatMapUv),t.push(n.clearcoatNormalMapUv),t.push(n.clearcoatRoughnessMapUv),t.push(n.diffuseRoughnessMapUv),t.push(n.iridescenceMapUv),t.push(n.iridescenceThicknessMapUv),t.push(n.sheenColorMapUv),t.push(n.sheenRoughnessMapUv),t.push(n.specularMapUv),t.push(n.specularColorMapUv),t.push(n.specularIntensityMapUv),t.push(n.transmissionMapUv),t.push(n.thicknessMapUv),t.push(n.combine),t.push(n.fogExp2),t.push(n.sizeAttenuation),t.push(n.morphTargetsCount),t.push(n.numSunLights),t.push(n.numDirLights),t.push(n.numPointLights),t.push(n.numSpotLights),t.push(n.numSpotLightMaps),t.push(n.numHemiLights),t.push(n.numRectAreaLights),t.push(n.numSunLightShadows),t.push(n.numDirLightShadows),t.push(n.numPointLightShadows),t.push(n.numSpotLightShadows),t.push(n.numSpotLightShadowsWithMaps),t.push(n.numLightProbes),t.push(n.numLightProbeGrids),t.push(n.shadowMapType),t.push(n.toneMapping),t.push(n.numClippingPlanes),t.push(n.numClipIntersection),t.push(n.depthPacking)}function v(t,n){s.disableAll(),n.instancing&&s.enable(0),n.instancingColor&&s.enable(1),n.instancingMorph&&s.enable(2),n.matcap&&s.enable(3),n.envMap&&s.enable(4),n.normalMapObjectSpace&&s.enable(5),n.normalMapTangentSpace&&s.enable(6),n.clearcoat&&s.enable(7),n.iridescence&&s.enable(8),n.alphaTest&&s.enable(9),n.vertexColors&&s.enable(10),n.vertexAlphas&&s.enable(11),n.vertexUv1s&&s.enable(12),n.vertexUv2s&&s.enable(13),n.vertexUv3s&&s.enable(14),n.vertexTangents&&s.enable(15),n.anisotropy&&s.enable(16),n.alphaHash&&s.enable(17),n.batching&&s.enable(18),n.dispersion&&s.enable(19),n.retroreflection&&s.enable(24),n.diffuseRoughness&&s.enable(25),n.batchingColor&&s.enable(20),n.gradientMap&&s.enable(21),n.packedNormalMap&&s.enable(22),n.vertexNormals&&s.enable(23),t.push(s.mask),s.disableAll(),n.fog&&s.enable(0),n.useFog&&s.enable(1),n.flatShading&&s.enable(2),n.logarithmicDepthBuffer&&s.enable(3),n.reversedDepthBuffer&&s.enable(4),n.skinning&&s.enable(5),n.morphTargets&&s.enable(6),n.morphNormals&&s.enable(7),n.morphColors&&s.enable(8),n.premultipliedAlpha&&s.enable(9),n.shadowMapEnabled&&s.enable(10),n.doubleSided&&s.enable(11),n.flipSided&&s.enable(12),n.useDepthPacking&&s.enable(13),n.dithering&&s.enable(14),n.transmission&&s.enable(15),n.sheen&&s.enable(16),n.opaque&&s.enable(17),n.pointsUvs&&s.enable(18),n.decodeVideoTexture&&s.enable(19),n.decodeVideoTextureEmissive&&s.enable(20),n.alphaToCoverage&&s.enable(21),n.numLightProbeGrids>0&&s.enable(22),n.hasPositionAttribute&&s.enable(23),t.push(s.mask)}function y(t){let n=p[t.type],r;if(n){let t=mo[n];r=Ji.clone(t.uniforms)}else r=t.uniforms;return r}function b(n,r){let i=d.get(r);return i===void 0?(i=new Fc(t,r,n,a),u.push(i),d.set(r,i)):++i.usedTimes,i}function x(t){if(--t.usedTimes===0){let n=u.indexOf(t);u[n]=u[u.length-1],u.pop(),d.delete(t.cacheKey),t.destroy()}}function S(t){c.remove(t)}function C(){c.dispose()}return{getParameters:h,getProgramCacheKey:g,getUniforms:y,acquireProgram:b,releaseProgram:x,releaseShaderCache:S,programs:u,dispose:C}}function Vc(){let t=new WeakMap;function n(n){return t.has(n)}function r(n){let r=t.get(n);return r===void 0&&(r={},t.set(n,r)),r}function i(n){t.delete(n)}function a(n,r,i){t.get(n)[r]=i}function o(){t=new WeakMap}return{has:n,get:r,remove:i,update:a,dispose:o}}function Hc(t,n){return t.groupOrder===n.groupOrder?t.renderOrder===n.renderOrder?t.material.id===n.material.id?t.materialVariant===n.materialVariant?t.z===n.z?t.id-n.id:t.z-n.z:t.materialVariant-n.materialVariant:t.material.id-n.material.id:t.renderOrder-n.renderOrder:t.groupOrder-n.groupOrder}function Uc(t,n){return t.groupOrder===n.groupOrder?t.renderOrder===n.renderOrder?t.z===n.z?t.id-n.id:n.z-t.z:t.renderOrder-n.renderOrder:t.groupOrder-n.groupOrder}function Wc(){let t=[],n=0,r=[],i=[],a=[];function o(){n=0,r.length=0,i.length=0,a.length=0}function s(t){let n=0;return t.isInstancedMesh&&(n+=2),t.isSkinnedMesh&&(n+=1),n}function c(r,i,a,o,c,l){let u=t[n];return u===void 0?(u={id:r.id,object:r,geometry:i,material:a,materialVariant:s(r),groupOrder:o,renderOrder:r.renderOrder,z:c,group:l},t[n]=u):(u.id=r.id,u.object=r,u.geometry=i,u.material=a,u.materialVariant=s(r),u.groupOrder=o,u.renderOrder=r.renderOrder,u.z=c,u.group=l),n++,u}function l(t,n,o,s,l,u,d){d.reversedDepth===!0&&(l=-l);let f=c(t,n,o,s,l,u);o.transmission>0?i.push(f):o.transparent===!0?a.push(f):r.push(f)}function u(t,n,o,s,l,u){let d=c(t,n,o,s,l,u);o.transmission>0?i.unshift(d):o.transparent===!0?a.unshift(d):r.unshift(d)}function d(t,n){r.length>1&&r.sort(t||Hc),i.length>1&&i.sort(n||Uc),a.length>1&&a.sort(n||Uc)}function f(){for(let r=n,i=t.length;r<i;r++){let n=t[r];if(n.id===null)break;n.id=null,n.object=null,n.geometry=null,n.material=null,n.group=null}}return{opaque:r,transmissive:i,transparent:a,init:o,push:l,unshift:u,finish:f,sort:d}}function Gc(){let t=new WeakMap;function n(n,r){let i=t.get(n),a;return i===void 0?(a=new Wc,t.set(n,[a])):r>=i.length?(a=new Wc,i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}function Kc(){let t={};return{get:function(n){if(t[n.id]!==void 0)return t[n.id];let r;switch(n.type){case`SunLight`:case`DirectionalLight`:r={direction:new H,color:new G};break;case`SpotLight`:r={position:new H,direction:new H,color:new G,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:r={position:new H,color:new G,distance:0,decay:0};break;case`HemisphereLight`:r={direction:new H,skyColor:new G,groundColor:new G};break;case`RectAreaLight`:r={color:new G,position:new H,halfWidth:new H,halfHeight:new H}}return t[n.id]=r,r}}}function qc(){let t={};return{get:function(n){if(t[n.id]!==void 0)return t[n.id];let r;switch(n.type){case`SunLight`:case`DirectionalLight`:r={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V};break;case`SpotLight`:r={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V};break;case`PointLight`:r={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V,shadowCameraNear:1,shadowCameraFar:1e3}}return t[n.id]=r,r}}}var Jc=0;function Yc(t,n){return(n.castShadow?2:0)-(t.castShadow?2:0)+ +!!n.map-!!t.map}function Xc(t){let n=new Kc,r=qc(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let t=0;t<9;t++)i.probe.push(new H);let a=new H,o=new Gt,s=new Gt;function c(a){let o=0,s=0,c=0;for(let t=0;t<9;t++)i.probe[t].set(0,0,0);let l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0,S=0;a.sort(Yc);for(let t=0,C=a.length;t<C;t++){let C=a[t],w=C.color,T=C.intensity,E=C.distance,D=null;if(C.shadow&&C.shadow.map&&(D=C.shadow.map.texture.format===1030?C.shadow.map.texture:C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)o+=w.r*T,s+=w.g*T,c+=w.b*T;else if(C.isLightProbe){for(let t=0;t<9;t++)i.probe[t].addScaledVector(C.sh.coefficients[t],T);S++}else if(C.isSunLight){let t=n.get(C);if(t.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let t=C.shadow,n=r.get(C);n.shadowIntensity=t.intensity,n.shadowBias=t.bias,n.shadowNormalBias=t.normalBias,n.shadowRadius=t.radius,n.shadowMapSize.copy(t.mapSize).multiply(t.getFrameExtents()),i.sunShadow[u]=n,i.sunShadowMap[u]=D;let a=t.getViewportCount();for(let n=0;n<a;n++)i.sunShadowMatrix[d+n]=t.getMatrix(n),i.sunShadowCascade[d+n]=t._cascadeData[n];d+=a,u++}i.sun[l]=t,l++}else if(C.isDirectionalLight){let t=n.get(C);if(t.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let t=C.shadow,n=r.get(C);n.shadowIntensity=t.intensity,n.shadowBias=t.bias,n.shadowNormalBias=t.normalBias,n.shadowRadius=t.radius,n.shadowMapSize=t.mapSize,i.directionalShadow[f]=n,i.directionalShadowMap[f]=D,i.directionalShadowMatrix[f]=C.shadow.matrix,_++}i.directional[f]=t,f++}else if(C.isSpotLight){let t=n.get(C);t.position.setFromMatrixPosition(C.matrixWorld),t.color.copy(w).multiplyScalar(T),t.distance=E,t.coneCos=Math.cos(C.angle),t.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),t.decay=C.decay,i.spot[m]=t;let a=C.shadow;if(C.map&&(i.spotLightMap[b]=C.map,b++,a.updateMatrices(C),C.castShadow&&x++),i.spotLightMatrix[m]=a.matrix,C.castShadow){let t=r.get(C);t.shadowIntensity=a.intensity,t.shadowBias=a.bias,t.shadowNormalBias=a.normalBias,t.shadowRadius=a.radius,t.shadowMapSize=a.mapSize,i.spotShadow[m]=t,i.spotShadowMap[m]=D,y++}m++}else if(C.isRectAreaLight){let t=n.get(C);t.color.copy(w).multiplyScalar(T),t.halfWidth.set(C.width*.5,0,0),t.halfHeight.set(0,C.height*.5,0),i.rectArea[h]=t,h++}else if(C.isPointLight){let t=n.get(C);if(t.color.copy(C.color).multiplyScalar(C.intensity),t.distance=C.distance,t.decay=C.decay,C.castShadow){let t=C.shadow,n=r.get(C);n.shadowIntensity=t.intensity,n.shadowBias=t.bias,n.shadowNormalBias=t.normalBias,n.shadowRadius=t.radius,n.shadowMapSize=t.mapSize,n.shadowCameraNear=t.camera.near,n.shadowCameraFar=t.camera.far,i.pointShadow[p]=n,i.pointShadowMap[p]=D,i.pointShadowMatrix[p]=C.shadow.matrix,v++}i.point[p]=t,p++}else if(C.isHemisphereLight){let t=n.get(C);t.skyColor.copy(C.color).multiplyScalar(T),t.groundColor.copy(C.groundColor).multiplyScalar(T),i.hemi[g]=t,g++}}h>0&&(t.has(`OES_texture_float_linear`)===!0?(i.rectAreaLTC1=J.LTC_FLOAT_1,i.rectAreaLTC2=J.LTC_FLOAT_2):(i.rectAreaLTC1=J.LTC_HALF_1,i.rectAreaLTC2=J.LTC_HALF_2)),i.ambient[0]=o,i.ambient[1]=s,i.ambient[2]=c;let C=i.hash;(C.sunLength!==l||C.directionalLength!==f||C.pointLength!==p||C.spotLength!==m||C.rectAreaLength!==h||C.hemiLength!==g||C.numSunShadows!==u||C.numDirectionalShadows!==_||C.numPointShadows!==v||C.numSpotShadows!==y||C.numSpotMaps!==b||C.numLightProbes!==S)&&(i.sun.length=l,i.directional.length=f,i.spot.length=m,i.rectArea.length=h,i.point.length=p,i.hemi.length=g,i.sunShadow.length=u,i.sunShadowMap.length=u,i.sunShadowMatrix.length=d,i.sunShadowCascade.length=d,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.directionalShadowMatrix.length=_,i.pointShadow.length=v,i.pointShadowMap.length=v,i.pointShadowMatrix.length=v,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+b-x,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=x,i.numLightProbes=S,C.sunLength=l,C.directionalLength=f,C.pointLength=p,C.spotLength=m,C.rectAreaLength=h,C.hemiLength=g,C.numSunShadows=u,C.numDirectionalShadows=_,C.numPointShadows=v,C.numSpotShadows=y,C.numSpotMaps=b,C.numLightProbes=S,i.version=Jc++)}function l(t,n){let r=0,c=0,l=0,u=0,d=0,f=0,p=n.matrixWorldInverse;for(let n=0,m=t.length;n<m;n++){let m=t[n];if(m.isSunLight){let t=i.sun[r];t.direction.setFromMatrixPosition(m.matrixWorld),t.direction.transformDirection(p),r++}else if(m.isDirectionalLight){let t=i.directional[c];t.direction.setFromMatrixPosition(m.matrixWorld),a.setFromMatrixPosition(m.target.matrixWorld),t.direction.sub(a),t.direction.transformDirection(p),c++}else if(m.isSpotLight){let t=i.spot[u];t.position.setFromMatrixPosition(m.matrixWorld),t.position.applyMatrix4(p),t.direction.setFromMatrixPosition(m.matrixWorld),a.setFromMatrixPosition(m.target.matrixWorld),t.direction.sub(a),t.direction.transformDirection(p),u++}else if(m.isRectAreaLight){let t=i.rectArea[d];t.position.setFromMatrixPosition(m.matrixWorld),t.position.applyMatrix4(p),s.identity(),o.copy(m.matrixWorld),o.premultiply(p),s.extractRotation(o),t.halfWidth.set(m.width*.5,0,0),t.halfHeight.set(0,m.height*.5,0),t.halfWidth.applyMatrix4(s),t.halfHeight.applyMatrix4(s),d++}else if(m.isPointLight){let t=i.point[l];t.position.setFromMatrixPosition(m.matrixWorld),t.position.applyMatrix4(p),l++}else if(m.isHemisphereLight){let t=i.hemi[f];t.direction.setFromMatrixPosition(m.matrixWorld),t.direction.transformDirection(p),f++}}}return{setup:c,setupView:l,state:i}}function Zc(t){let n=new Xc(t),r=[],i=[],a=[];function o(t){d.camera=t,r.length=0,i.length=0,a.length=0}function s(t){t.isLightProbeGrid?a.push(t):r.push(t)}function c(t){i.push(t)}function l(){n.setup(r),a.sort((t,n)=>t.priority-n.priority||t.id-n.id)}function u(t){n.setupView(r,t)}let d={lightsArray:r,shadowsArray:i,lightProbeGridArray:a,camera:null,lights:n,transmissionRenderTarget:{},textureUnits:0};return{init:o,state:d,setupLights:l,setupLightsView:u,pushLight:s,pushShadow:c}}function Qc(t){let n=new WeakMap;function r(r,i=0){let a=n.get(r),o;return a===void 0?(o=new Zc(t),n.set(r,[o])):i>=a.length?(o=new Zc(t),a.push(o)):o=a[i],o}function i(){n=new WeakMap}return{get:r,dispose:i}}var $c=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,el=`uniform sampler2D shadow_pass;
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
}`,tl=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],nl=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],rl=new Gt,il=new H,al=new H;function ol(t,n,r){let i=new si,a=new V,o=new V,s=new Bt,c=new ea,l=new ta,u={},d=r.maxTextureSize,f={0:1,1:0,2:2},m=new Zi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new V},radius:{value:4}},vertexShader:$c,fragmentShader:el}),h=m.clone();h.defines.HORIZONTAL_PASS=1;let _=new Sr;_.setAttribute(`position`,new sr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new K(_,m),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let b=this.type;this.render=function(n,r,c){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||n.length===0)return;this.type===2&&(z(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let l=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let h=b!==this.type;h&&r.traverse(function(t){t.material&&(Array.isArray(t.material)?t.material.forEach(t=>t.needsUpdate=!0):t.material.needsUpdate=!0)});for(let l=0,u=n.length;l<u;l++){let u=n[l],f=u.shadow;if(f===void 0){z(`WebGLShadowMap:`,u,`has no shadow.`);continue}if(f.autoUpdate===!1&&f.needsUpdate===!1)continue;a.copy(f.mapSize);let _=f.getFrameExtents();a.multiply(_),o.copy(f.mapSize),(a.x>d||a.y>d)&&(a.x>d&&(o.x=Math.floor(d/_.x),a.x=o.x*_.x,f.mapSize.x=o.x),a.y>d&&(o.y=Math.floor(d/_.y),a.y=o.y*_.y,f.mapSize.y=o.y));let v=t.state.buffers.depth.getReversed();if(f.camera._reversedDepth=v,f.map===null||h===!0){if(f.map!==null&&(f.map.depthTexture!==null&&(f.map.depthTexture.dispose(),f.map.depthTexture=null),f.map.dispose()),this.type===3){if(u.isPointLight){z(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}f.map=new Ht(a.x,a.y,{format:ae,type:E,minFilter:g,magFilter:g,generateMipmaps:!1}),f.map.texture.name=u.name+`.shadowMap`,f.map.depthTexture=new Oi(a.x,a.y,T),f.map.depthTexture.name=u.name+`.shadowMapDepth`,f.map.depthTexture.format=te,f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=p,f.map.depthTexture.magFilter=p}else u.isPointLight?(f.map=new Co(a.x),f.map.depthTexture=new ki(a.x,w)):(f.map=new Ht(a.x,a.y),f.map.depthTexture=new Oi(a.x,a.y,w)),f.map.depthTexture.name=u.name+`.shadowMap`,f.map.depthTexture.format=te,this.type===1?(f.map.depthTexture.compareFunction=v?518:515,f.map.depthTexture.minFilter=g,f.map.depthTexture.magFilter=g):(f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=p,f.map.depthTexture.magFilter=p);f.camera.updateProjectionMatrix()}f.map.isWebGLCubeRenderTarget!==!0&&(f.map.width!==a.x||f.map.height!==a.y)&&f.map.setSize(a.x,a.y);let y=f.map.isWebGLCubeRenderTarget?6:f.getViewportCount();u.isPointLight!==!0&&f.updateMatrices(u,c);let b=f.camera.layers.mask&4294967294?f.camera.layers:c.layers;for(let n=0;n<y;n++){let a=f.getCamera(n);if(u.isPointLight){let t=f.camera,r=f.matrix,i=u.distance||t.far;i!==t.far&&(t.far=i,t.updateProjectionMatrix()),il.setFromMatrixPosition(u.matrixWorld),t.position.copy(il),al.copy(t.position),al.add(tl[n]),t.up.copy(nl[n]),t.lookAt(al),t.updateMatrixWorld(),r.makeTranslation(-il.x,-il.y,-il.z),rl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),f._frustum.setFromProjectionMatrix(rl,t.coordinateSystem,t.reversedDepth)}if(f.map.isWebGLCubeRenderTarget)t.setRenderTarget(f.map,n),t.clear();else{n===0&&(t.setRenderTarget(f.map),t.clear());let r=f.getViewport(n);s.set(o.x*r.x,o.y*r.y,o.x*r.z,o.y*r.w),m.viewport(s)}i=f.getFrustum(n),C(r,c,a,u,b,this.type)}f.isPointLightShadow!==!0&&this.type===3&&x(f,c),f.needsUpdate=!1}b=this.type,y.needsUpdate=!1,t.setRenderTarget(l,u,f)};function x(r,i){let o=n.update(v);m.defines.VSM_SAMPLES!==r.blurSamples&&(m.defines.VSM_SAMPLES=r.blurSamples,h.defines.VSM_SAMPLES=r.blurSamples,m.needsUpdate=!0,h.needsUpdate=!0),r.mapPass===null?r.mapPass=new Ht(a.x,a.y,{format:ae,type:E}):(r.mapPass.width!==r.map.width||r.mapPass.height!==r.map.height)&&r.mapPass.setSize(r.map.width,r.map.height),m.uniforms.shadow_pass.value=r.map.depthTexture,m.uniforms.resolution.value.set(r.map.width,r.map.height),m.uniforms.radius.value=r.radius,t.setRenderTarget(r.mapPass),t.clear(),t.renderBufferDirect(i,null,o,m,v,null),h.uniforms.shadow_pass.value=r.mapPass.texture,h.uniforms.resolution.value.set(r.map.width,r.map.height),h.uniforms.radius.value=r.radius,t.setRenderTarget(r.map),t.clear(),t.renderBufferDirect(i,null,o,h,v,null)}function S(n,r,i,a){let o=null,s=i.isPointLight===!0?n.customDistanceMaterial:n.customDepthMaterial;if(s!==void 0)o=s;else if(o=i.isPointLight===!0?l:c,t.localClippingEnabled&&r.clipShadows===!0&&Array.isArray(r.clippingPlanes)&&r.clippingPlanes.length!==0||r.displacementMap&&r.displacementScale!==0||r.alphaMap&&r.alphaTest>0||r.map&&r.alphaTest>0||r.alphaToCoverage===!0){let t=o.uuid,n=r.uuid,i=u[t];i===void 0&&(i={},u[t]=i);let a=i[n];a===void 0&&(a=o.clone(),i[n]=a,r.addEventListener(`dispose`,D)),o=a}if(o.visible=r.visible,o.wireframe=r.wireframe,a===3?o.side=r.shadowSide===null?r.side:r.shadowSide:o.side=r.shadowSide===null?f[r.side]:r.shadowSide,o.alphaMap=r.alphaMap,o.alphaTest=r.alphaToCoverage===!0?.5:r.alphaTest,o.map=r.map,o.clipShadows=r.clipShadows,o.clippingPlanes=r.clippingPlanes,o.clipIntersection=r.clipIntersection,o.displacementMap=r.displacementMap,o.displacementScale=r.displacementScale,o.displacementBias=r.displacementBias,o.wireframeLinewidth=r.wireframeLinewidth,o.linewidth=r.linewidth,i.isPointLight===!0&&o.isMeshDistanceMaterial===!0){let n=t.properties.get(o);n.light=i}return o}function C(r,a,o,s,c,l){if(r.visible===!1)return;if(r.layers.test(c)&&(r.isMesh||r.isLine||r.isPoints)&&(r.castShadow||r.receiveShadow&&l===3)&&(!r.frustumCulled||r.intersectsFrustum(i))){r.modelViewMatrix.multiplyMatrices(o.matrixWorldInverse,r.matrixWorld);let i=n.update(r),c=r.material;if(Array.isArray(c)){let n=i.groups;for(let u=0,d=n.length;u<d;u++){let d=n[u],f=c[d.materialIndex];if(f&&f.visible){let n=S(r,f,s,l);r.onBeforeShadow(t,r,a,o,i,n,d),t.renderBufferDirect(o,null,i,n,r,d),r.onAfterShadow(t,r,a,o,i,n,d)}}}else if(c.visible){let n=S(r,c,s,l);r.onBeforeShadow(t,r,a,o,i,n,null),t.renderBufferDirect(o,null,i,n,r,null),r.onAfterShadow(t,r,a,o,i,n,null)}}let u=r.children;for(let t=0,n=u.length;t<n;t++)C(u[t],a,o,s,c,l)}function D(t){t.target.removeEventListener(`dispose`,D);for(let n in u){let r=u[n],i=t.target.uuid;i in r&&(r[i].dispose(),delete r[i])}}}function sl(t,n){function r(){let n=!1,r=new Bt,i=null,a=new Bt(0,0,0,0);return{setMask:function(r){i!==r&&!n&&(t.colorMask(r,r,r,r),i=r)},setLocked:function(t){n=t},setClear:function(n,i,o,s,c){c===!0&&(n*=s,i*=s,o*=s),r.set(n,i,o,s),a.equals(r)===!1&&(t.clearColor(n,i,o,s),a.copy(r))},reset:function(){n=!1,i=null,a.set(-1,0,0,0)}}}function i(){let r=!1,i=!1,a=null,o=null,s=null;return{setReversed:function(t){if(i!==t){let r=n.get(`EXT_clip_control`);t?r.clipControlEXT(r.LOWER_LEFT_EXT,r.ZERO_TO_ONE_EXT):r.clipControlEXT(r.LOWER_LEFT_EXT,r.NEGATIVE_ONE_TO_ONE_EXT),i=t;let a=s;s=null,this.setClear(a)}},getReversed:function(){return i},setTest:function(n){n?P(t.DEPTH_TEST):de(t.DEPTH_TEST)},setMask:function(n){a!==n&&!r&&(t.depthMask(n),a=n)},setFunc:function(n){if(i&&(n=lt[n]),o!==n){switch(n){case 0:t.depthFunc(t.NEVER);break;case 1:t.depthFunc(t.ALWAYS);break;case 2:t.depthFunc(t.LESS);break;case 3:t.depthFunc(t.LEQUAL);break;case 4:t.depthFunc(t.EQUAL);break;case 5:t.depthFunc(t.GEQUAL);break;case 6:t.depthFunc(t.GREATER);break;case 7:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}o=n}},setLocked:function(t){r=t},setClear:function(n){s!==n&&(s=n,i&&(n=1-n),t.clearDepth(n))},reset:function(){r=!1,a=null,o=null,s=null,i=!1}}}function a(){let n=!1,r=null,i=null,a=null,o=null,s=null,c=null,l=null,u=null;return{setTest:function(r){n||(r?P(t.STENCIL_TEST):de(t.STENCIL_TEST))},setMask:function(i){r!==i&&!n&&(t.stencilMask(i),r=i)},setFunc:function(n,r,s){(i!==n||a!==r||o!==s)&&(t.stencilFunc(n,r,s),i=n,a=r,o=s)},setOp:function(n,r,i){(s!==n||c!==r||l!==i)&&(t.stencilOp(n,r,i),s=n,c=r,l=i)},setLocked:function(t){n=t},setClear:function(n){u!==n&&(t.clearStencil(n),u=n)},reset:function(){n=!1,r=null,i=null,a=null,o=null,s=null,c=null,l=null,u=null}}}let o=new r,s=new i,c=new a,l={},u=new WeakMap,d={},f={},p={},m=new WeakMap,h=[],g=null,_=!1,v=null,y=null,b=null,x=null,S=null,C=null,w=null,T=new G(0,0,0),E=0,D=!1,O=null,k=null,A=null,j=null,M=null,ee=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,te=0,ne=t.getParameter(t.VERSION);ne.indexOf(`WebGL`)===-1?ne.indexOf(`OpenGL ES`)!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),N=te>=2):(te=parseFloat(/^WebGL (\d)/.exec(ne)[1]),N=te>=1);let re=null,ie={},ae=t.getParameter(t.SCISSOR_BOX),oe=t.getParameter(t.VIEWPORT),se=new Bt().fromArray(ae),ce=new Bt().fromArray(oe);function le(n,r,i,a){let o=new Uint8Array(4),s=t.createTexture();t.bindTexture(n,s),t.texParameteri(n,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(n,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let s=0;s<i;s++)n===t.TEXTURE_3D||n===t.TEXTURE_2D_ARRAY?t.texImage3D(r,0,t.RGBA,1,1,a,0,t.RGBA,t.UNSIGNED_BYTE,o):t.texImage2D(r+s,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,o);return s}let ue={};ue[t.TEXTURE_2D]=le(t.TEXTURE_2D,t.TEXTURE_2D,1),ue[t.TEXTURE_CUBE_MAP]=le(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),ue[t.TEXTURE_2D_ARRAY]=le(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),ue[t.TEXTURE_3D]=le(t.TEXTURE_3D,t.TEXTURE_3D,1,1),o.setClear(0,0,0,1),s.setClear(1),c.setClear(0),P(t.DEPTH_TEST),s.setFunc(3),ye(!1),be(1),P(t.CULL_FACE),_e(0);function P(n){d[n]!==!0&&(t.enable(n),d[n]=!0)}function de(n){d[n]!==!1&&(t.disable(n),d[n]=!1)}function fe(n,r){return p[n]!==r&&(t.bindFramebuffer(n,r),p[n]=r,n===t.DRAW_FRAMEBUFFER&&(p[t.FRAMEBUFFER]=r),n===t.FRAMEBUFFER&&(p[t.DRAW_FRAMEBUFFER]=r),!0)}function pe(n,r){let i=h,a=!1;if(n){i=m.get(r),i===void 0&&(i=[],m.set(r,i));let o=n.textures;if(i.length!==o.length||i[0]!==t.COLOR_ATTACHMENT0){for(let n=0,r=o.length;n<r;n++)i[n]=t.COLOR_ATTACHMENT0+n;i.length=o.length,a=!0}}else i[0]!==t.BACK&&(i[0]=t.BACK,a=!0);a&&t.drawBuffers(i)}function me(n){return g!==n&&(t.useProgram(n),g=n,!0)}let he={100:t.FUNC_ADD,101:t.FUNC_SUBTRACT,102:t.FUNC_REVERSE_SUBTRACT};he[103]=t.MIN,he[104]=t.MAX;let ge={200:t.ZERO,201:t.ONE,202:t.SRC_COLOR,204:t.SRC_ALPHA,210:t.SRC_ALPHA_SATURATE,208:t.DST_COLOR,206:t.DST_ALPHA,203:t.ONE_MINUS_SRC_COLOR,205:t.ONE_MINUS_SRC_ALPHA,209:t.ONE_MINUS_DST_COLOR,207:t.ONE_MINUS_DST_ALPHA,211:t.CONSTANT_COLOR,212:t.ONE_MINUS_CONSTANT_COLOR,213:t.CONSTANT_ALPHA,214:t.ONE_MINUS_CONSTANT_ALPHA};function _e(n,r,i,a,o,s,c,l,u,d){if(n===0)_===!0&&(de(t.BLEND),_=!1);else if(_===!1&&(P(t.BLEND),_=!0),n!==5){if(n!==v||d!==D){if((y!==100||S!==100)&&(t.blendEquation(t.FUNC_ADD),y=100,S=100),d)switch(n){case 1:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case 2:t.blendFunc(t.ONE,t.ONE);break;case 3:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case 4:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:B(`WebGLState: Invalid blending: `,n)}else switch(n){case 1:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case 2:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case 3:B(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:B(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:B(`WebGLState: Invalid blending: `,n)}b=null,x=null,C=null,w=null,T.set(0,0,0),E=0,v=n,D=d}}else o=o||r,s=s||i,c=c||a,(r!==y||o!==S)&&(t.blendEquationSeparate(he[r],he[o]),y=r,S=o),(i!==b||a!==x||s!==C||c!==w)&&(t.blendFuncSeparate(ge[i],ge[a],ge[s],ge[c]),b=i,x=a,C=s,w=c),(l.equals(T)===!1||u!==E)&&(t.blendColor(l.r,l.g,l.b,u),T.copy(l),E=u),v=n,D=!1}function ve(n,r){n.side===2?de(t.CULL_FACE):P(t.CULL_FACE);let i=n.side===1;r&&(i=!i),ye(i),n.blending===1&&n.transparent===!1?_e(0):_e(n.blending,n.blendEquation,n.blendSrc,n.blendDst,n.blendEquationAlpha,n.blendSrcAlpha,n.blendDstAlpha,n.blendColor,n.blendAlpha,n.premultipliedAlpha),s.setFunc(n.depthFunc),s.setTest(n.depthTest),s.setMask(n.depthWrite),o.setMask(n.colorWrite);let a=n.stencilWrite;c.setTest(a),a&&(c.setMask(n.stencilWriteMask),c.setFunc(n.stencilFunc,n.stencilRef,n.stencilFuncMask),c.setOp(n.stencilFail,n.stencilZFail,n.stencilZPass)),Se(n.polygonOffset,n.polygonOffsetFactor,n.polygonOffsetUnits),n.alphaToCoverage===!0?P(t.SAMPLE_ALPHA_TO_COVERAGE):de(t.SAMPLE_ALPHA_TO_COVERAGE)}function ye(n){O!==n&&(n?t.frontFace(t.CW):t.frontFace(t.CCW),O=n)}function be(n){n===0?de(t.CULL_FACE):(P(t.CULL_FACE),n!==k&&(n===1?t.cullFace(t.BACK):n===2?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))),k=n}function xe(n){n!==A&&(N&&t.lineWidth(n),A=n)}function Se(n,r,i){n?(P(t.POLYGON_OFFSET_FILL),(j!==r||M!==i)&&(j=r,M=i,s.getReversed()&&(r=-r,i=-i),t.polygonOffset(r,i))):de(t.POLYGON_OFFSET_FILL)}function Ce(n){n?P(t.SCISSOR_TEST):de(t.SCISSOR_TEST)}function we(n){n===void 0&&(n=t.TEXTURE0+ee-1),re!==n&&(t.activeTexture(n),re=n)}function Te(n,r,i){i===void 0&&(i=re===null?t.TEXTURE0+ee-1:re);let a=ie[i];a===void 0&&(a={type:void 0,texture:void 0},ie[i]=a),(a.type!==n||a.texture!==r)&&(re!==i&&(t.activeTexture(i),re=i),t.bindTexture(n,r||ue[n]),a.type=n,a.texture=r)}function Ee(){let n=ie[re];n!==void 0&&n.type!==void 0&&(t.bindTexture(n.type,null),n.type=void 0,n.texture=void 0)}function De(){try{t.compressedTexImage2D(...arguments)}catch(t){B(`WebGLState:`,t)}}function Oe(){try{t.compressedTexImage3D(...arguments)}catch(t){B(`WebGLState:`,t)}}function ke(){try{t.texSubImage2D(...arguments)}catch(t){B(`WebGLState:`,t)}}function Ae(){try{t.texSubImage3D(...arguments)}catch(t){B(`WebGLState:`,t)}}function je(){try{t.compressedTexSubImage2D(...arguments)}catch(t){B(`WebGLState:`,t)}}function Me(){try{t.compressedTexSubImage3D(...arguments)}catch(t){B(`WebGLState:`,t)}}function Ne(){try{t.texStorage2D(...arguments)}catch(t){B(`WebGLState:`,t)}}function Pe(){try{t.texStorage3D(...arguments)}catch(t){B(`WebGLState:`,t)}}function Fe(){try{t.texImage2D(...arguments)}catch(t){B(`WebGLState:`,t)}}function F(){try{t.texImage3D(...arguments)}catch(t){B(`WebGLState:`,t)}}function Ie(n){return f[n]===void 0?t.getParameter(n):f[n]}function Le(n,r){f[n]!==r&&(t.pixelStorei(n,r),f[n]=r)}function Re(n){se.equals(n)===!1&&(t.scissor(n.x,n.y,n.z,n.w),se.copy(n))}function I(n){ce.equals(n)===!1&&(t.viewport(n.x,n.y,n.z,n.w),ce.copy(n))}function ze(n,r){let i=u.get(r);i===void 0&&(i=new WeakMap,u.set(r,i));let a=i.get(n);a===void 0&&(a=t.getUniformBlockIndex(r,n.name),t.uniformBlockBinding(r,a,a),i.set(n,a))}function L(n,r,i){let a=u.get(r).get(n);l[a]!==i&&(t.bindBufferBase(t.UNIFORM_BUFFER,a,i),l[a]=i)}function R(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),s.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),d={},f={},re=null,ie={},p={},l={},m=new WeakMap,h=[],g=null,_=!1,v=null,y=null,b=null,x=null,S=null,C=null,w=null,T=new G(0,0,0),E=0,D=!1,O=null,k=null,A=null,j=null,M=null,se.set(0,0,t.canvas.width,t.canvas.height),ce.set(0,0,t.canvas.width,t.canvas.height),o.reset(),s.reset(),c.reset()}return{buffers:{color:o,depth:s,stencil:c},enable:P,disable:de,bindFramebuffer:fe,drawBuffers:pe,useProgram:me,setBlending:_e,setMaterial:ve,setFlipSided:ye,setCullFace:be,setLineWidth:xe,setPolygonOffset:Se,setScissorTest:Ce,activeTexture:we,bindTexture:Te,unbindTexture:Ee,compressedTexImage2D:De,compressedTexImage3D:Oe,texImage2D:Fe,texImage3D:F,pixelStorei:Le,getParameter:Ie,updateUBOMapping:ze,uniformBlockBinding:L,texStorage2D:Ne,texStorage3D:Pe,texSubImage2D:ke,texSubImage3D:Ae,compressedTexSubImage2D:je,compressedTexSubImage3D:Me,scissor:Re,viewport:I,reset:R}}function cl(t,n,r,i,a,o,s){let c=n.has(`WEBGL_multisampled_render_to_texture`)?n.get(`WEBGL_multisampled_render_to_texture`):null,l=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),y=new V,b=new WeakMap,x=new Set,S,C=new WeakMap,w=new Set,T=new FinalizationRegistry(t=>w.delete(t)),E=!1;try{E=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function D(t,n){return E?new OffscreenCanvas(t,n):nt(`canvas`)}function O(t,n,r){let i=1,a=R(t);if((a.width>r||a.height>r)&&(i=r/Math.max(a.width,a.height)),i<1){if(typeof HTMLImageElement<`u`&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&t instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&t instanceof ImageBitmap||typeof VideoFrame<`u`&&t instanceof VideoFrame){let r=Math.floor(i*a.width),o=Math.floor(i*a.height);S===void 0&&(S=D(r,o));let s=n?D(r,o):S;return s.width=r,s.height=o,s.getContext(`2d`).drawImage(t,0,0,r,o),z(`WebGLRenderer: Texture has been resized from (`+a.width+`x`+a.height+`) to (`+r+`x`+o+`).`),s}return`data`in t&&z(`WebGLRenderer: Image in DataTexture is too big (`+a.width+`x`+a.height+`).`),t}return t}function k(t){return t.generateMipmaps}function A(n){t.generateMipmap(n)}function j(n){return n.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:n.isWebGL3DRenderTarget?t.TEXTURE_3D:n.isWebGLArrayRenderTarget||n.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function M(r,i,a,o,s,c=!1){if(r!==null){if(t[r]!==void 0)return t[r];z(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+r+`'`)}let l;o&&(l=n.get(`EXT_texture_norm16`),l||z(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let u=i;if(i===t.RED&&(a===t.FLOAT&&(u=t.R32F),a===t.HALF_FLOAT&&(u=t.R16F),a===t.UNSIGNED_BYTE&&(u=t.R8),a===t.UNSIGNED_SHORT&&l&&(u=l.R16_EXT),a===t.SHORT&&l&&(u=l.R16_SNORM_EXT)),i===t.RED_INTEGER&&(a===t.UNSIGNED_BYTE&&(u=t.R8UI),a===t.UNSIGNED_SHORT&&(u=t.R16UI),a===t.UNSIGNED_INT&&(u=t.R32UI),a===t.BYTE&&(u=t.R8I),a===t.SHORT&&(u=t.R16I),a===t.INT&&(u=t.R32I)),i===t.RG&&(a===t.FLOAT&&(u=t.RG32F),a===t.HALF_FLOAT&&(u=t.RG16F),a===t.UNSIGNED_BYTE&&(u=t.RG8),a===t.UNSIGNED_SHORT&&l&&(u=l.RG16_EXT),a===t.SHORT&&l&&(u=l.RG16_SNORM_EXT)),i===t.RG_INTEGER&&(a===t.UNSIGNED_BYTE&&(u=t.RG8UI),a===t.UNSIGNED_SHORT&&(u=t.RG16UI),a===t.UNSIGNED_INT&&(u=t.RG32UI),a===t.BYTE&&(u=t.RG8I),a===t.SHORT&&(u=t.RG16I),a===t.INT&&(u=t.RG32I)),i===t.RGB_INTEGER&&(a===t.UNSIGNED_BYTE&&(u=t.RGB8UI),a===t.UNSIGNED_SHORT&&(u=t.RGB16UI),a===t.UNSIGNED_INT&&(u=t.RGB32UI),a===t.BYTE&&(u=t.RGB8I),a===t.SHORT&&(u=t.RGB16I),a===t.INT&&(u=t.RGB32I)),i===t.RGBA_INTEGER&&(a===t.UNSIGNED_BYTE&&(u=t.RGBA8UI),a===t.UNSIGNED_SHORT&&(u=t.RGBA16UI),a===t.UNSIGNED_INT&&(u=t.RGBA32UI),a===t.BYTE&&(u=t.RGBA8I),a===t.SHORT&&(u=t.RGBA16I),a===t.INT&&(u=t.RGBA32I)),i===t.RGB&&(a===t.UNSIGNED_SHORT&&l&&(u=l.RGB16_EXT),a===t.SHORT&&l&&(u=l.RGB16_SNORM_EXT),a===t.UNSIGNED_INT_5_9_9_9_REV&&(u=t.RGB9_E5),a===t.UNSIGNED_INT_10F_11F_11F_REV&&(u=t.R11F_G11F_B10F)),i===t.RGBA){let n=c?Ye:kt.getTransfer(s);a===t.FLOAT&&(u=t.RGBA32F),a===t.HALF_FLOAT&&(u=t.RGBA16F),a===t.UNSIGNED_BYTE&&(u=n===`srgb`?t.SRGB8_ALPHA8:t.RGBA8),a===t.UNSIGNED_SHORT&&l&&(u=l.RGBA16_EXT),a===t.SHORT&&l&&(u=l.RGBA16_SNORM_EXT),a===t.UNSIGNED_SHORT_4_4_4_4&&(u=t.RGBA4),a===t.UNSIGNED_SHORT_5_5_5_1&&(u=t.RGB5_A1)}return(u===t.R16F||u===t.R32F||u===t.RG16F||u===t.RG32F||u===t.RGBA16F||u===t.RGBA32F)&&n.get(`EXT_color_buffer_float`),u}function ee(n,r){let i;return n?r===null||r===1014||r===1020?i=t.DEPTH24_STENCIL8:r===1015?i=t.DEPTH32F_STENCIL8:r===1012&&(i=t.DEPTH24_STENCIL8,z(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):r===null||r===1014||r===1020?i=t.DEPTH_COMPONENT24:r===1015?i=t.DEPTH_COMPONENT32F:r===1012&&(i=t.DEPTH_COMPONENT16),i}function N(t,n){return k(t)===!0||t.isFramebufferTexture&&t.minFilter!==1003&&t.minFilter!==1006?Math.log2(Math.max(n.width,n.height))+1:t.mipmaps.length>0?t.mipmaps.length:t.isCompressedTexture&&Array.isArray(t.image)?n.mipmaps.length:1}function te(t){let n=new WeakRef(t);i.get(t).__ref=n,w.add(n),T.register(t,n,n)}function re(t){let n=i.get(t).__ref;n!==void 0&&(w.delete(n),T.unregister(n))}function ie(t){oe(t.target)}function ae(t){se(t.target)}function oe(t){t.removeEventListener(`dispose`,ie),re(t),le(t),t.isVideoTexture&&b.delete(t),t.isHTMLTexture&&x.delete(t)}function se(t){t.removeEventListener(`dispose`,ae),re(t),P(t)}function ce(){for(let t of w){let n=t.deref();n!==void 0&&(n.isRenderTarget===!0?se(n):oe(n))}w.clear(),x.clear()}function le(t){let n=i.get(t);if(n.__webglInit===void 0)return;let r=t.source,a=C.get(r);if(a){let i=a[n.__cacheKey];i.usedTimes--,i.usedTimes===0&&ue(t),Object.keys(a).length===0&&C.delete(r)}i.remove(t)}function ue(n){let r=i.get(n);t.deleteTexture(r.__webglTexture);let a=n.source,o=C.get(a);delete o[r.__cacheKey],s.memory.textures--}function P(n){let r=i.get(n);r.__depthDisposeCallback&&r.__depthDisposeCallback();let a=n.depthTexture;if(a&&a.renderTarget===n&&oe(a),n.isWebGLCubeRenderTarget)for(let n=0;n<6;n++){if(Array.isArray(r.__webglFramebuffer[n]))for(let i=0;i<r.__webglFramebuffer[n].length;i++)t.deleteFramebuffer(r.__webglFramebuffer[n][i]);else t.deleteFramebuffer(r.__webglFramebuffer[n]);r.__webglDepthbuffer&&t.deleteRenderbuffer(r.__webglDepthbuffer[n])}else{if(Array.isArray(r.__webglFramebuffer))for(let n=0;n<r.__webglFramebuffer.length;n++)t.deleteFramebuffer(r.__webglFramebuffer[n]);else t.deleteFramebuffer(r.__webglFramebuffer);if(r.__webglDepthbuffer&&t.deleteRenderbuffer(r.__webglDepthbuffer),r.__webglMultisampledFramebuffer&&t.deleteFramebuffer(r.__webglMultisampledFramebuffer),r.__webglColorRenderbuffer)for(let n=0;n<r.__webglColorRenderbuffer.length;n++)r.__webglColorRenderbuffer[n]&&t.deleteRenderbuffer(r.__webglColorRenderbuffer[n]);r.__webglDepthRenderbuffer&&t.deleteRenderbuffer(r.__webglDepthRenderbuffer)}let o=n.textures;for(let n=0,r=o.length;n<r;n++){let r=i.get(o[n]);r.__webglTexture&&(t.deleteTexture(r.__webglTexture),s.memory.textures--),i.remove(o[n])}i.remove(n)}let de=0;function fe(){de=0}function pe(){return de}function me(t){de=t}function he(){let t=de;return t>=a.maxTextures&&z(`WebGLTextures: Trying to use `+(t+1)+` texture units while this GPU supports only `+a.maxTextures),de+=1,t}function ge(t){let n=[];return n.push(t.wrapS),n.push(t.wrapT),n.push(t.wrapR||0),n.push(t.magFilter),n.push(t.minFilter),n.push(t.anisotropy),n.push(t.internalFormat),n.push(t.format),n.push(t.type),n.push(t.generateMipmaps),n.push(t.mipmapsAutoUpdate),n.push(t.premultiplyAlpha),n.push(t.flipY),n.push(t.unpackAlignment),n.push(t.colorSpace),n.join()}function _e(n,a){let o=i.get(n);if(n.isVideoTexture&&ze(n),n.isRenderTargetTexture===!1&&n.isExternalTexture!==!0&&n.version>0&&o.__version!==n.version){let t=n.image;if(t===null)z(`WebGLRenderer: Texture marked for update but no image data found.`);else if(t.complete===!1)z(`WebGLRenderer: Texture marked for update but image is incomplete`);else{Oe(o,n,a);return}}else n.isExternalTexture&&(o.__webglTexture=n.sourceTexture?n.sourceTexture:null);r.bindTexture(t.TEXTURE_2D,o.__webglTexture,t.TEXTURE0+a)}function ve(n,a){let o=i.get(n);n.isRenderTargetTexture===!1&&n.version>0&&o.__version!==n.version?Oe(o,n,a):(n.isExternalTexture&&(o.__webglTexture=n.sourceTexture?n.sourceTexture:null),r.bindTexture(t.TEXTURE_2D_ARRAY,o.__webglTexture,t.TEXTURE0+a))}function ye(n,a){let o=i.get(n);n.isRenderTargetTexture===!1&&n.version>0&&o.__version!==n.version?Oe(o,n,a):r.bindTexture(t.TEXTURE_3D,o.__webglTexture,t.TEXTURE0+a)}function be(n,a){let o=i.get(n);n.version>0&&o.__version!==n.version?ke(o,n,a):r.bindTexture(t.TEXTURE_CUBE_MAP,o.__webglTexture,t.TEXTURE0+a)}let xe={[u]:t.REPEAT,[d]:t.CLAMP_TO_EDGE,[f]:t.MIRRORED_REPEAT},Se={[p]:t.NEAREST,[m]:t.NEAREST_MIPMAP_NEAREST,[h]:t.NEAREST_MIPMAP_LINEAR,[g]:t.LINEAR,[_]:t.LINEAR_MIPMAP_NEAREST,[v]:t.LINEAR_MIPMAP_LINEAR},Ce={512:t.NEVER,519:t.ALWAYS,513:t.LESS,515:t.LEQUAL,514:t.EQUAL,518:t.GEQUAL,516:t.GREATER,517:t.NOTEQUAL};function we(r,o){if(o.type===1015&&n.has(`OES_texture_float_linear`)===!1&&(o.magFilter===1006||o.magFilter===1007||o.magFilter===1005||o.magFilter===1008||o.minFilter===1006||o.minFilter===1007||o.minFilter===1005||o.minFilter===1008)&&z(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),t.texParameteri(r,t.TEXTURE_WRAP_S,xe[o.wrapS]),t.texParameteri(r,t.TEXTURE_WRAP_T,xe[o.wrapT]),(r===t.TEXTURE_3D||r===t.TEXTURE_2D_ARRAY)&&t.texParameteri(r,t.TEXTURE_WRAP_R,xe[o.wrapR]),t.texParameteri(r,t.TEXTURE_MAG_FILTER,Se[o.magFilter]),t.texParameteri(r,t.TEXTURE_MIN_FILTER,Se[o.minFilter]),o.compareFunction&&(t.texParameteri(r,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(r,t.TEXTURE_COMPARE_FUNC,Ce[o.compareFunction])),n.has(`EXT_texture_filter_anisotropic`)===!0){if(o.magFilter===1003||o.minFilter!==1005&&o.minFilter!==1008||o.type===1015&&n.has(`OES_texture_float_linear`)===!1)return;if(o.anisotropy>1||i.get(o).__currentAnisotropy){let s=n.get(`EXT_texture_filter_anisotropic`);t.texParameterf(r,s.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(o.anisotropy,a.getMaxAnisotropy())),i.get(o).__currentAnisotropy=o.anisotropy}}}function Te(n,r){let i=!1;n.__webglInit===void 0&&(n.__webglInit=!0,r.addEventListener(`dispose`,ie),te(r));let a=r.source,o=C.get(a);o===void 0&&(o={},C.set(a,o));let c=ge(r);if(c!==n.__cacheKey){o[c]===void 0&&(o[c]={texture:t.createTexture(),usedTimes:0},s.memory.textures++,i=!0),o[c].usedTimes++;let a=o[n.__cacheKey];a!==void 0&&(o[n.__cacheKey].usedTimes--,a.usedTimes===0&&ue(r)),n.__cacheKey=c,n.__webglTexture=o[c].texture}return i}function Ee(t,n,r){return Math.floor(Math.floor(t/r)/n)}function De(n,i,a,o){let s=n.updateRanges;if(s.length===0)r.texSubImage2D(t.TEXTURE_2D,0,0,0,i.width,i.height,a,o,i.data);else{s.sort((t,n)=>t.start-n.start);let c=0;for(let t=1;t<s.length;t++){let n=s[c],r=s[t],a=n.start+n.count,o=Ee(r.start,i.width,4),l=Ee(n.start,i.width,4);r.start<=a+1&&o===l&&Ee(r.start+r.count-1,i.width,4)===o?n.count=Math.max(n.count,r.start+r.count-n.start):(++c,s[c]=r)}s.length=c+1;let l=r.getParameter(t.UNPACK_ROW_LENGTH),u=r.getParameter(t.UNPACK_SKIP_PIXELS),d=r.getParameter(t.UNPACK_SKIP_ROWS);r.pixelStorei(t.UNPACK_ROW_LENGTH,i.width);for(let n=0,c=s.length;n<c;n++){let c=s[n],l=Math.floor(c.start/4),u=Math.ceil(c.count/4),d=l%i.width,f=Math.floor(l/i.width),p=u;r.pixelStorei(t.UNPACK_SKIP_PIXELS,d),r.pixelStorei(t.UNPACK_SKIP_ROWS,f),r.texSubImage2D(t.TEXTURE_2D,0,d,f,p,1,a,o,i.data)}n.clearUpdateRanges(),r.pixelStorei(t.UNPACK_ROW_LENGTH,l),r.pixelStorei(t.UNPACK_SKIP_PIXELS,u),r.pixelStorei(t.UNPACK_SKIP_ROWS,d)}}function Oe(n,s,c){let l=t.TEXTURE_2D;(s.isDataArrayTexture||s.isCompressedArrayTexture)&&(l=t.TEXTURE_2D_ARRAY),s.isData3DTexture&&(l=t.TEXTURE_3D);let u=Te(n,s),d=s.source;r.bindTexture(l,n.__webglTexture,t.TEXTURE0+c);let f=i.get(d);if(d.version!==f.__version||u===!0){if(r.activeTexture(t.TEXTURE0+c),!(typeof ImageBitmap<`u`&&s.image instanceof ImageBitmap)){let n=kt.getPrimaries(kt.workingColorSpace),i=s.colorSpace===``?null:kt.getPrimaries(s.colorSpace),a=s.colorSpace===``||n===i?t.NONE:t.BROWSER_DEFAULT_WEBGL;r.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,s.flipY),r.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,s.premultiplyAlpha),r.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}r.pixelStorei(t.UNPACK_ALIGNMENT,s.unpackAlignment);let n=O(s.image,!1,a.maxTextureSize);n=L(s,n);let i=o.convert(s.format,s.colorSpace),p=o.convert(s.type),m=M(s.internalFormat,i,p,s.normalized,s.colorSpace,s.isVideoTexture);we(l,s);let h,g=s.mipmaps,_=s.isVideoTexture!==!0,v=f.__version===void 0||u===!0,y=d.dataReady,b=N(s,n);if(s.isDepthTexture)m=ee(s.format===ne,s.type),v&&(_?r.texStorage2D(t.TEXTURE_2D,1,m,n.width,n.height):r.texImage2D(t.TEXTURE_2D,0,m,n.width,n.height,0,i,p,null));else if(s.isDataTexture){if(g.length>0){_&&v&&r.texStorage2D(t.TEXTURE_2D,b,m,g[0].width,g[0].height);for(let n=0,a=g.length;n<a;n++)h=g[n],_?y&&r.texSubImage2D(t.TEXTURE_2D,n,0,0,h.width,h.height,i,p,h.data):r.texImage2D(t.TEXTURE_2D,n,m,h.width,h.height,0,i,p,h.data);s.generateMipmaps=!1}else _?(v&&r.texStorage2D(t.TEXTURE_2D,b,m,n.width,n.height),y&&De(s,n,i,p)):r.texImage2D(t.TEXTURE_2D,0,m,n.width,n.height,0,i,p,n.data)}else if(s.isCompressedTexture){if(s.isCompressedArrayTexture){_&&v&&r.texStorage3D(t.TEXTURE_2D_ARRAY,b,m,g[0].width,g[0].height,n.depth);for(let a=0,o=g.length;a<o;a++)if(h=g[a],s.format!==1023){if(i!==null){if(_){if(y){if(s.layerUpdates.size>0){let n=lo(h.width,h.height,s.format,s.type);for(let o of s.layerUpdates){let s=h.data.subarray(o*n/h.data.BYTES_PER_ELEMENT,(o+1)*n/h.data.BYTES_PER_ELEMENT);r.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,a,0,0,o,h.width,h.height,1,i,s)}}else r.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,a,0,0,0,h.width,h.height,n.depth,i,h.data)}}else r.compressedTexImage3D(t.TEXTURE_2D_ARRAY,a,m,h.width,h.height,n.depth,0,h.data,0,0)}else z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?y&&r.texSubImage3D(t.TEXTURE_2D_ARRAY,a,0,0,0,h.width,h.height,n.depth,i,p,h.data):r.texImage3D(t.TEXTURE_2D_ARRAY,a,m,h.width,h.height,n.depth,0,i,p,h.data);s.layerUpdates.size>0&&s.clearLayerUpdates()}else{_&&v&&r.texStorage2D(t.TEXTURE_2D,b,m,g[0].width,g[0].height);for(let n=0,a=g.length;n<a;n++)h=g[n],s.format===1023?_?y&&r.texSubImage2D(t.TEXTURE_2D,n,0,0,h.width,h.height,i,p,h.data):r.texImage2D(t.TEXTURE_2D,n,m,h.width,h.height,0,i,p,h.data):i===null?z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?y&&r.compressedTexSubImage2D(t.TEXTURE_2D,n,0,0,h.width,h.height,i,h.data):r.compressedTexImage2D(t.TEXTURE_2D,n,m,h.width,h.height,0,h.data)}}else if(s.isDataArrayTexture){if(_){if(v&&r.texStorage3D(t.TEXTURE_2D_ARRAY,b,m,n.width,n.height,n.depth),y){if(s.layerUpdates.size>0){let a=lo(n.width,n.height,s.format,s.type);for(let o of s.layerUpdates){let s=n.data.subarray(o*a/n.data.BYTES_PER_ELEMENT,(o+1)*a/n.data.BYTES_PER_ELEMENT);r.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,o,n.width,n.height,1,i,p,s)}s.clearLayerUpdates()}else r.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,n.width,n.height,n.depth,i,p,n.data)}}else r.texImage3D(t.TEXTURE_2D_ARRAY,0,m,n.width,n.height,n.depth,0,i,p,n.data)}else if(s.isData3DTexture)_?(v&&r.texStorage3D(t.TEXTURE_3D,b,m,n.width,n.height,n.depth),y&&r.texSubImage3D(t.TEXTURE_3D,0,0,0,0,n.width,n.height,n.depth,i,p,n.data)):r.texImage3D(t.TEXTURE_3D,0,m,n.width,n.height,n.depth,0,i,p,n.data);else if(s.isFramebufferTexture){if(v){if(_)r.texStorage2D(t.TEXTURE_2D,b,m,n.width,n.height);else{let a=n.width,o=n.height;for(let n=0;n<b;n++)r.texImage2D(t.TEXTURE_2D,n,m,a,o,0,i,p,null),a>>=1,o>>=1}}}else if(s.isHTMLTexture){if(`texElementImage2D`in t){let r=t.canvas;if(r.hasAttribute(`layoutsubtree`)||r.setAttribute(`layoutsubtree`,`true`),n.parentNode!==r){r.appendChild(n),x.add(s),r.onpaint=t=>{let n=t.changedElements;for(let t of x)n.includes(t.image)&&(t.needsUpdate=!0)},r.requestPaint();return}if(t.texElementImage2D.length===3)t.texElementImage2D(t.TEXTURE_2D,t.RGBA8,n);else{let r=t.RGBA,i=t.RGBA,a=t.UNSIGNED_BYTE;t.texElementImage2D(t.TEXTURE_2D,0,r,i,a,n)}t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&v){let n=R(g[0]);r.texStorage2D(t.TEXTURE_2D,b,m,n.width,n.height)}for(let n=0,a=g.length;n<a;n++)h=g[n],_?y&&r.texSubImage2D(t.TEXTURE_2D,n,0,0,i,p,h):r.texImage2D(t.TEXTURE_2D,n,m,i,p,h);s.generateMipmaps=!1}else if(_){if(v){let i=R(n);r.texStorage2D(t.TEXTURE_2D,b,m,i.width,i.height)}y&&r.texSubImage2D(t.TEXTURE_2D,0,0,0,i,p,n)}else r.texImage2D(t.TEXTURE_2D,0,m,i,p,n);k(s)&&s.mipmapsAutoUpdate===!0&&A(l),f.__version=d.version,s.onUpdate&&s.onUpdate(s)}n.__version=s.version}function ke(n,s,c){if(s.image.length!==6)return;let l=Te(n,s),u=s.source;r.bindTexture(t.TEXTURE_CUBE_MAP,n.__webglTexture,t.TEXTURE0+c);let d=i.get(u);if(u.version!==d.__version||l===!0){r.activeTexture(t.TEXTURE0+c);let n=kt.getPrimaries(kt.workingColorSpace),i=s.colorSpace===``?null:kt.getPrimaries(s.colorSpace),f=s.colorSpace===``||n===i?t.NONE:t.BROWSER_DEFAULT_WEBGL;r.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,s.flipY),r.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,s.premultiplyAlpha),r.pixelStorei(t.UNPACK_ALIGNMENT,s.unpackAlignment),r.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,f);let p=s.isCompressedTexture||s.image[0].isCompressedTexture,m=s.image[0]&&s.image[0].isDataTexture,h=[];for(let t=0;t<6;t++)!p&&!m?h[t]=O(s.image[t],!0,a.maxCubemapSize):h[t]=m?s.image[t].image:s.image[t],h[t]=L(s,h[t]);let g=h[0],_=o.convert(s.format,s.colorSpace),v=o.convert(s.type),y=M(s.internalFormat,_,v,s.normalized,s.colorSpace),b=s.isVideoTexture!==!0,x=d.__version===void 0||l===!0,S=u.dataReady,C=N(s,g);we(t.TEXTURE_CUBE_MAP,s);let w;if(s.isDepthTexture){if(y=ee(s.format===ne,s.type),x){if(b)r.texStorage2D(t.TEXTURE_CUBE_MAP,1,y,g.width,g.height);else for(let n=0;n<6;n++)r.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+n,0,y,g.width,g.height,0,_,v,null)}}else if(p){b&&x&&r.texStorage2D(t.TEXTURE_CUBE_MAP,C,y,g.width,g.height);for(let n=0;n<6;n++){w=h[n].mipmaps;for(let i=0;i<w.length;i++){let a=w[i];s.format===1023?b?S&&r.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+n,i,0,0,a.width,a.height,_,v,a.data):r.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+n,i,y,a.width,a.height,0,_,v,a.data):_===null?z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):b?S&&r.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+n,i,0,0,a.width,a.height,_,a.data):r.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+n,i,y,a.width,a.height,0,a.data)}}}else{if(w=s.mipmaps,b&&x){w.length>0&&C++;let n=R(h[0]);r.texStorage2D(t.TEXTURE_CUBE_MAP,C,y,n.width,n.height)}for(let n=0;n<6;n++)if(m){b?S&&r.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+n,0,0,0,h[n].width,h[n].height,_,v,h[n].data):r.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+n,0,y,h[n].width,h[n].height,0,_,v,h[n].data);for(let i=0;i<w.length;i++){let a=w[i].image[n].image;b?S&&r.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+n,i+1,0,0,a.width,a.height,_,v,a.data):r.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+n,i+1,y,a.width,a.height,0,_,v,a.data)}}else{b?S&&r.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+n,0,0,0,_,v,h[n]):r.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+n,0,y,_,v,h[n]);for(let i=0;i<w.length;i++){let a=w[i];b?S&&r.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+n,i+1,0,0,_,v,a.image[n]):r.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+n,i+1,y,_,v,a.image[n])}}}k(s)&&s.mipmapsAutoUpdate===!0&&A(t.TEXTURE_CUBE_MAP),d.__version=u.version,s.onUpdate&&s.onUpdate(s)}n.__version=s.version}function Ae(n,a,s,l,u,d){let f=o.convert(s.format,s.colorSpace),p=o.convert(s.type),m=M(s.internalFormat,f,p,s.normalized,s.colorSpace),h=i.get(a),g=i.get(s);if(g.__renderTarget=a,!h.__hasExternalTextures){let n=Math.max(1,a.width>>d),i=Math.max(1,a.height>>d);u===t.TEXTURE_3D||u===t.TEXTURE_2D_ARRAY?r.texImage3D(u,d,m,n,i,a.depth,0,f,p,null):r.texImage2D(u,d,m,n,i,0,f,p,null)}r.bindFramebuffer(t.FRAMEBUFFER,n),I(a)?c.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,l,u,g.__webglTexture,0,Re(a)):(u===t.TEXTURE_2D||u>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&u<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,l,u,g.__webglTexture,d),r.bindFramebuffer(t.FRAMEBUFFER,null)}function je(n,r,i){if(t.bindRenderbuffer(t.RENDERBUFFER,n),r.depthBuffer){let a=r.depthTexture,o=a&&a.isDepthTexture?a.type:null,s=ee(r.stencilBuffer,o),l=r.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;I(r)?c.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Re(r),s,r.width,r.height):i?t.renderbufferStorageMultisample(t.RENDERBUFFER,Re(r),s,r.width,r.height):t.renderbufferStorage(t.RENDERBUFFER,s,r.width,r.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,l,t.RENDERBUFFER,n)}else{let n=r.textures;for(let a=0;a<n.length;a++){let s=n[a],l=o.convert(s.format,s.colorSpace),u=o.convert(s.type),d=M(s.internalFormat,l,u,s.normalized,s.colorSpace);I(r)?c.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Re(r),d,r.width,r.height):i?t.renderbufferStorageMultisample(t.RENDERBUFFER,Re(r),d,r.width,r.height):t.renderbufferStorage(t.RENDERBUFFER,d,r.width,r.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function Me(n,a,o){let s=a.isWebGLCubeRenderTarget===!0;if(r.bindFramebuffer(t.FRAMEBUFFER,n),!(a.depthTexture&&a.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let l=i.get(a.depthTexture);l.__renderTarget=a;let u=s?a.depthTexture.image[0]:a.depthTexture.image;l.__webglTexture&&u.width===a.width&&u.height===a.height||(u.width=a.width,u.height=a.height,a.depthTexture.needsUpdate=!0),s?be(a.depthTexture,0):_e(a.depthTexture,0);let d=l.__webglTexture,f=Re(a),p=s?t.TEXTURE_CUBE_MAP_POSITIVE_X+o:t.TEXTURE_2D,m=a.depthTexture.format===1027?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(a.depthTexture.format===1026)I(a)?c.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,m,p,d,0,f):t.framebufferTexture2D(t.FRAMEBUFFER,m,p,d,0);else if(a.depthTexture.format===1027)I(a)?c.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,m,p,d,0,f):t.framebufferTexture2D(t.FRAMEBUFFER,m,p,d,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Ne(n){let a=i.get(n),o=n.isWebGLCubeRenderTarget===!0;if(a.__boundDepthTexture!==n.depthTexture){let t=n.depthTexture;if(a.__depthDisposeCallback&&a.__depthDisposeCallback(),t){let n=()=>{delete a.__boundDepthTexture,delete a.__depthDisposeCallback,t.removeEventListener(`dispose`,n)};t.addEventListener(`dispose`,n),a.__depthDisposeCallback=n}a.__boundDepthTexture=t}if(n.depthTexture&&!a.__autoAllocateDepthBuffer){if(o)for(let t=0;t<6;t++)Me(a.__webglFramebuffer[t],n,t);else n.texture.mipmaps.length>0?Me(a.__webglFramebuffer[0],n,0):Me(a.__webglFramebuffer,n,0)}else if(o){a.__webglDepthbuffer=[];for(let i=0;i<6;i++)if(r.bindFramebuffer(t.FRAMEBUFFER,a.__webglFramebuffer[i]),a.__webglDepthbuffer[i]===void 0)a.__webglDepthbuffer[i]=t.createRenderbuffer(),je(a.__webglDepthbuffer[i],n,!1);else{let r=n.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,o=a.__webglDepthbuffer[i];t.bindRenderbuffer(t.RENDERBUFFER,o),t.framebufferRenderbuffer(t.FRAMEBUFFER,r,t.RENDERBUFFER,o)}}else if(n.texture.mipmaps.length>0?r.bindFramebuffer(t.FRAMEBUFFER,a.__webglFramebuffer[0]):r.bindFramebuffer(t.FRAMEBUFFER,a.__webglFramebuffer),a.__webglDepthbuffer===void 0)a.__webglDepthbuffer=t.createRenderbuffer(),je(a.__webglDepthbuffer,n,!1);else{let r=n.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,i=a.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,i),t.framebufferRenderbuffer(t.FRAMEBUFFER,r,t.RENDERBUFFER,i)}r.bindFramebuffer(t.FRAMEBUFFER,null)}function Pe(n,r,a){let o=i.get(n);r!==void 0&&Ae(o.__webglFramebuffer,n,n.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),a!==void 0&&Ne(n)}function Fe(n){let a=n.texture,c=i.get(n),l=i.get(a);n.addEventListener(`dispose`,ae),te(n);let u=n.textures,d=n.isWebGLCubeRenderTarget===!0,f=u.length>1;if(f||(l.__webglTexture===void 0&&(l.__webglTexture=t.createTexture()),l.__version=a.version,s.memory.textures++),d){c.__webglFramebuffer=[];for(let n=0;n<6;n++)if(a.mipmaps.length>0){c.__webglFramebuffer[n]=[];for(let r=0;r<a.mipmaps.length;r++)c.__webglFramebuffer[n][r]=t.createFramebuffer()}else c.__webglFramebuffer[n]=t.createFramebuffer()}else{if(a.mipmaps.length>0){c.__webglFramebuffer=[];for(let n=0;n<a.mipmaps.length;n++)c.__webglFramebuffer[n]=t.createFramebuffer()}else c.__webglFramebuffer=t.createFramebuffer();if(f)for(let n=0,r=u.length;n<r;n++){let r=i.get(u[n]);r.__webglTexture===void 0&&(r.__webglTexture=t.createTexture(),s.memory.textures++)}if(n.samples>0&&I(n)===!1){c.__webglMultisampledFramebuffer=t.createFramebuffer(),c.__webglColorRenderbuffer=[],r.bindFramebuffer(t.FRAMEBUFFER,c.__webglMultisampledFramebuffer);for(let r=0;r<u.length;r++){let i=u[r];c.__webglColorRenderbuffer[r]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,c.__webglColorRenderbuffer[r]);let a=o.convert(i.format,i.colorSpace),s=o.convert(i.type),l=M(i.internalFormat,a,s,i.normalized,i.colorSpace,n.isXRRenderTarget===!0),d=Re(n);t.renderbufferStorageMultisample(t.RENDERBUFFER,d,l,n.width,n.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+r,t.RENDERBUFFER,c.__webglColorRenderbuffer[r])}t.bindRenderbuffer(t.RENDERBUFFER,null),n.depthBuffer&&(c.__webglDepthRenderbuffer=t.createRenderbuffer(),je(c.__webglDepthRenderbuffer,n,!0)),r.bindFramebuffer(t.FRAMEBUFFER,null)}}if(d){r.bindTexture(t.TEXTURE_CUBE_MAP,l.__webglTexture),we(t.TEXTURE_CUBE_MAP,a);for(let r=0;r<6;r++)if(a.mipmaps.length>0)for(let i=0;i<a.mipmaps.length;i++)Ae(c.__webglFramebuffer[r][i],n,a,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+r,i);else Ae(c.__webglFramebuffer[r],n,a,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+r,0);k(a)?A(t.TEXTURE_CUBE_MAP):a.mipmaps.length>0&&t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,a.mipmaps.length-1),r.unbindTexture()}else if(f){for(let a=0,o=u.length;a<o;a++){let o=u[a],s=i.get(o),l=t.TEXTURE_2D;(n.isWebGL3DRenderTarget||n.isWebGLArrayRenderTarget)&&(l=n.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),r.bindTexture(l,s.__webglTexture),we(l,o),Ae(c.__webglFramebuffer,n,o,t.COLOR_ATTACHMENT0+a,l,0),k(o)&&A(l)}r.unbindTexture()}else{let i=t.TEXTURE_2D;if((n.isWebGL3DRenderTarget||n.isWebGLArrayRenderTarget)&&(i=n.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),r.bindTexture(i,l.__webglTexture),we(i,a),a.mipmaps.length>0)for(let r=0;r<a.mipmaps.length;r++)Ae(c.__webglFramebuffer[r],n,a,t.COLOR_ATTACHMENT0,i,r);else Ae(c.__webglFramebuffer,n,a,t.COLOR_ATTACHMENT0,i,0);k(a)?A(i):a.mipmaps.length>0&&t.texParameteri(i,t.TEXTURE_MAX_LEVEL,a.mipmaps.length-1),r.unbindTexture()}n.depthBuffer&&Ne(n)}function F(t){let n=t.textures;for(let a=0,o=n.length;a<o;a++){let o=n[a];if(k(o)&&o.mipmapsAutoUpdate===!0){let n=j(t),a=i.get(o).__webglTexture;r.bindTexture(n,a),A(n),r.unbindTexture()}}}let Ie=[];function Le(n){if(n.samples>0){if(I(n)===!1){let a=n.textures,o=n.width,s=n.height,c=t.COLOR_BUFFER_BIT,u=n.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,d=i.get(n),f=a.length>1;if(f)for(let n=0;n<a.length;n++)r.bindFramebuffer(t.FRAMEBUFFER,d.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+n,t.RENDERBUFFER,null),r.bindFramebuffer(t.FRAMEBUFFER,d.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+n,t.TEXTURE_2D,null,0);r.bindFramebuffer(t.READ_FRAMEBUFFER,d.__webglMultisampledFramebuffer),n.texture.mipmaps.length>0?r.bindFramebuffer(t.DRAW_FRAMEBUFFER,d.__webglFramebuffer[0]):r.bindFramebuffer(t.DRAW_FRAMEBUFFER,d.__webglFramebuffer);for(let r=0;r<a.length;r++){if(n.resolveDepthBuffer&&(n.depthBuffer&&(c|=t.DEPTH_BUFFER_BIT),n.stencilBuffer&&n.resolveStencilBuffer&&(c|=t.STENCIL_BUFFER_BIT)),f){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,d.__webglColorRenderbuffer[r]);let n=i.get(a[r]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,n,0)}t.blitFramebuffer(0,0,o,s,0,0,o,s,c,t.NEAREST),l===!0&&(Ie.length=0,Ie.push(t.COLOR_ATTACHMENT0+r),n.depthBuffer&&n.storeMultisampledDepthBuffer===!1&&Ie.push(u),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,Ie))}if(r.bindFramebuffer(t.READ_FRAMEBUFFER,null),r.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),f)for(let n=0;n<a.length;n++){r.bindFramebuffer(t.FRAMEBUFFER,d.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+n,t.RENDERBUFFER,d.__webglColorRenderbuffer[n]);let o=i.get(a[n]).__webglTexture;r.bindFramebuffer(t.FRAMEBUFFER,d.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+n,t.TEXTURE_2D,o,0)}r.bindFramebuffer(t.DRAW_FRAMEBUFFER,d.__webglMultisampledFramebuffer)}else if(n.depthBuffer&&n.storeMultisampledDepthBuffer===!1&&l){let r=n.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[r])}}}function Re(t){return Math.min(a.maxSamples,t.samples)}function I(t){let r=i.get(t);return t.samples>0&&n.has(`WEBGL_multisampled_render_to_texture`)===!0&&r.__useRenderToTexture!==!1}function ze(t){let n=s.render.frame;b.get(t)!==n&&(b.set(t,n),t.update())}function L(t,n){let r=t.colorSpace,i=t.format,a=t.type;return t.isCompressedTexture===!0||t.isVideoTexture===!0||r!==`srgb-linear`&&r!==``&&(kt.getTransfer(r)===`srgb`?(i!==1023||a!==1009)&&z(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):B(`WebGLTextures: Unsupported texture color space:`,r)),n}function R(t){return typeof HTMLImageElement<`u`&&t instanceof HTMLImageElement?(y.width=t.naturalWidth||t.width,y.height=t.naturalHeight||t.height):typeof VideoFrame<`u`&&t instanceof VideoFrame?(y.width=t.displayWidth,y.height=t.displayHeight):(y.width=t.width,y.height=t.height),y}this.allocateTextureUnit=he,this.resetTextureUnits=fe,this.getTextureUnits=pe,this.setTextureUnits=me,this.setTexture2D=_e,this.setTexture2DArray=ve,this.setTexture3D=ye,this.setTextureCube=be,this.rebindTextures=Pe,this.setupRenderTarget=Fe,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=Le,this.setupDepthRenderbuffer=Ne,this.setupFrameBufferTexture=Ae,this.useMultisampledRTT=I,this.dispose=ce}function ll(t,n){function r(r,i=``){let a,o=kt.getTransfer(i);if(r===1009)return t.UNSIGNED_BYTE;if(r===1017)return t.UNSIGNED_SHORT_4_4_4_4;if(r===1018)return t.UNSIGNED_SHORT_5_5_5_1;if(r===35902)return t.UNSIGNED_INT_5_9_9_9_REV;if(r===35899)return t.UNSIGNED_INT_10F_11F_11F_REV;if(r===1010)return t.BYTE;if(r===1011)return t.SHORT;if(r===1012)return t.UNSIGNED_SHORT;if(r===1013)return t.INT;if(r===1014)return t.UNSIGNED_INT;if(r===1015)return t.FLOAT;if(r===1016)return t.HALF_FLOAT;if(r===1021)return t.ALPHA;if(r===1022)return t.RGB;if(r===1023)return t.RGBA;if(r===1026)return t.DEPTH_COMPONENT;if(r===1027)return t.DEPTH_STENCIL;if(r===1028)return t.RED;if(r===1029)return t.RED_INTEGER;if(r===1030)return t.RG;if(r===1031)return t.RG_INTEGER;if(r===1033)return t.RGBA_INTEGER;if(r===33776||r===33777||r===33778||r===33779){if(o===`srgb`){if(a=n.get(`WEBGL_compressed_texture_s3tc_srgb`),a!==null){if(r===33776)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===33777)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===33778)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===33779)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(a=n.get(`WEBGL_compressed_texture_s3tc`),a!==null){if(r===33776)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===33777)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===33778)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===33779)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(r===35840||r===35841||r===35842||r===35843){if(a=n.get(`WEBGL_compressed_texture_pvrtc`),a!==null){if(r===35840)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===35841)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===35842)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===35843)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(r===36196||r===37492||r===37496||r===37488||r===37489||r===37490||r===37491){if(a=n.get(`WEBGL_compressed_texture_etc`),a!==null){if(r===36196||r===37492)return o===`srgb`?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===37496)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(r===37488)return a.COMPRESSED_R11_EAC;if(r===37489)return a.COMPRESSED_SIGNED_R11_EAC;if(r===37490)return a.COMPRESSED_RG11_EAC;if(r===37491)return a.COMPRESSED_SIGNED_RG11_EAC}else return null}if(r===37808||r===37809||r===37810||r===37811||r===37812||r===37813||r===37814||r===37815||r===37816||r===37817||r===37818||r===37819||r===37820||r===37821){if(a=n.get(`WEBGL_compressed_texture_astc`),a!==null){if(r===37808)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===37809)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===37810)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===37811)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===37812)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===37813)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===37814)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===37815)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===37816)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===37817)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===37818)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===37819)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===37820)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===37821)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(r===36492||r===36494||r===36495){if(a=n.get(`EXT_texture_compression_bptc`),a!==null){if(r===36492)return o===`srgb`?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===36494)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===36495)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(r===36283||r===36284||r===36285||r===36286){if(a=n.get(`EXT_texture_compression_rgtc`),a!==null){if(r===36283)return a.COMPRESSED_RED_RGTC1_EXT;if(r===36284)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===36285)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===36286)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return r===1020?t.UNSIGNED_INT_24_8:t[r]===void 0?null:t[r]}return{convert:r}}var ul=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,dl=`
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

}`,fl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n){if(this.texture===null){let r=new Ai(t.texture);(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(t){if(this.texture!==null&&this.mesh===null){let n=t.cameras[0].viewport,r=new Zi({vertexShader:ul,fragmentShader:dl,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new K(new zi(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},pl=class extends ut{constructor(t,n){super();let r=this,i=null,a=1,o=null,s=`local-floor`,c=1,l=null,u=null,d=null,f=null,p=null,m=null,h=typeof XRWebGLBinding<`u`,g=new fl,_={},v=n.getContextAttributes(),b=null,x=null,S=[],C=[],T=new V,E=null,D=null,O=new Fa;O.viewport=new Bt;let A=new Fa;A.viewport=new Bt;let j=[O,A],M=new Wa,ee=null,re=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(t){let n=S[t];return n===void 0&&(n=new xn,S[t]=n),n.getTargetRaySpace()},this.getControllerGrip=function(t){let n=S[t];return n===void 0&&(n=new xn,S[t]=n),n.getGripSpace()},this.getHand=function(t){let n=S[t];return n===void 0&&(n=new xn,S[t]=n),n.getHandSpace()};function ie(t){let n=C.indexOf(t.inputSource);if(n===-1)return;let r=S[n];r!==void 0&&(r.update(t.inputSource,t.frame,l||o),r.dispatchEvent({type:t.type,data:t.inputSource}))}function ae(){i.removeEventListener(`select`,ie),i.removeEventListener(`selectstart`,ie),i.removeEventListener(`selectend`,ie),i.removeEventListener(`squeeze`,ie),i.removeEventListener(`squeezestart`,ie),i.removeEventListener(`squeezeend`,ie),i.removeEventListener(`end`,ae),i.removeEventListener(`inputsourceschange`,oe);for(let t=0;t<S.length;t++){let n=C[t];n!==null&&(C[t]=null,S[t].disconnect(n))}ee=null,re=null,g.reset();for(let t in _)delete _[t];if(t.setRenderTarget(b),p=null,f=null,d=null,i=null,x=null,P.stop(),r.isPresenting=!1,t.setPixelRatio(E),t.setSize(T.width,T.height,!1),D!==null){let t=D.camera;t.fov=D.fov,t.zoom=D.zoom,t.updateProjectionMatrix(),D=null}r.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(t){a=t,r.isPresenting===!0&&z(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(t){s=t,r.isPresenting===!0&&z(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(t){l=t},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&h&&(d=new XRWebGLBinding(i,n)),d},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(u){if(i=u,i!==null){if(b=t.getRenderTarget(),i.addEventListener(`select`,ie),i.addEventListener(`selectstart`,ie),i.addEventListener(`selectend`,ie),i.addEventListener(`squeeze`,ie),i.addEventListener(`squeezestart`,ie),i.addEventListener(`squeezeend`,ie),i.addEventListener(`end`,ae),i.addEventListener(`inputsourceschange`,oe),v.xrCompatible!==!0&&await n.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(T),h&&`createProjectionLayer`in XRWebGLBinding.prototype){let r=null,o=null,s=null;v.depth&&(s=v.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,r=v.stencil?ne:te,o=v.stencil?k:w);let c={colorFormat:n.RGBA8,depthFormat:s,scaleFactor:a};d=this.getBinding(),f=d.createProjectionLayer(c),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),x=new Ht(f.textureWidth,f.textureHeight,{format:N,type:y,depthTexture:new Oi(f.textureWidth,f.textureHeight,o,void 0,void 0,void 0,void 0,void 0,void 0,r),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let r={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(i,n,r),i.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new Ht(p.framebufferWidth,p.framebufferHeight,{format:N,type:y,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(s),P.setContext(i),P.start(),r.isPresenting=!0,r.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function oe(t){for(let n=0;n<t.removed.length;n++){let r=t.removed[n],i=C.indexOf(r);i>=0&&(C[i]=null,S[i].disconnect(r))}for(let n=0;n<t.added.length;n++){let r=t.added[n],i=C.indexOf(r);if(i===-1){for(let t=0;t<S.length;t++)if(t>=C.length){C.push(r),i=t;break}else if(C[t]===null){C[t]=r,i=t;break}if(i===-1)break}let a=S[i];a&&a.connect(r)}}function se(t,n){n===null?t.matrixWorld.copy(t.matrix):t.matrixWorld.multiplyMatrices(n.matrixWorld,t.matrix),t.matrixWorldInverse.copy(t.matrixWorld).invert()}this.updateCamera=function(t){if(i===null)return;let n=t.near,r=t.far;g.texture!==null&&(g.depthNear>0&&(n=g.depthNear),g.depthFar>0&&(r=g.depthFar)),M.near=A.near=O.near=n,M.far=A.far=O.far=r,(ee!==M.near||re!==M.far)&&(i.updateRenderState({depthNear:M.near,depthFar:M.far}),ee=M.near,re=M.far),M.layers.mask=t.layers.mask|6,O.layers.mask=M.layers.mask&-5,A.layers.mask=M.layers.mask&-3;let a=t.parent,o=M.cameras;se(M,a);for(let t=0;t<o.length;t++)se(o[t],a);M.projectionMatrix.copy(O.projectionMatrix),M.projectionMatrixInverse.copy(O.projectionMatrixInverse),D===null&&t.isPerspectiveCamera&&(D={camera:t,fov:t.fov,zoom:t.zoom}),ce(t,M,a)};function ce(t,n,r){r===null?t.matrix.copy(n.matrixWorld):(t.matrix.copy(r.matrixWorld),t.matrix.invert(),t.matrix.multiply(n.matrixWorld)),t.matrix.decompose(t.position,t.quaternion,t.scale),t.updateMatrixWorld(!0),t.projectionMatrix.copy(n.projectionMatrix),t.projectionMatrixInverse.copy(n.projectionMatrixInverse),t.isPerspectiveCamera&&(t.fov=pt*2*Math.atan(1/t.projectionMatrix.elements[5]),t.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(f!==null||p!==null)return c},this.setFoveation=function(t){c=t,f!==null&&(f.fixedFoveation=t),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=t)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(M)},this.getCameraTexture=function(t){return _[t]};let le=null;function ue(n,a){if(u=a.getViewerPose(l||o),m=a,u!==null){let n=u.views;p!==null&&(t.setRenderTargetFramebuffer(x,p.framebuffer),t.setRenderTarget(x));let a=!1;n.length!==M.cameras.length&&(M.cameras.length=0,a=!0);for(let r=0;r<n.length;r++){let i=n[r],o=null;if(p!==null)o=p.getViewport(i);else{let n=d.getViewSubImage(f,i);o=n.viewport,r===0&&(t.setRenderTargetTextures(x,n.colorTexture,n.depthStencilTexture),t.setRenderTarget(x))}let s=j[r];s===void 0&&(s=new Fa,s.layers.enable(r),s.viewport=new Bt,j[r]=s),s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.projectionMatrix.fromArray(i.projectionMatrix),s.projectionMatrixInverse.copy(s.projectionMatrix).invert(),s.viewport.set(o.x,o.y,o.width,o.height),r===0&&(M.matrix.copy(s.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),a===!0&&M.cameras.push(s)}let o=i.enabledFeatures;if(o&&o.includes(`depth-sensing`)&&i.depthUsage==`gpu-optimized`&&h){d=r.getBinding();let t=d.getDepthInformation(n[0]);t&&t.isValid&&t.texture&&g.init(t,i.renderState)}if(o&&o.includes(`camera-access`)&&h){t.state.unbindTexture(),d=r.getBinding();for(let t=0;t<n.length;t++){let r=n[t].camera;if(r){let t=_[r];t||(t=new Ai,_[r]=t);let n=d.getCameraImage(r);t.sourceTexture=n}}}}for(let t=0;t<S.length;t++){let n=C[t],r=S[t];n!==null&&r!==void 0&&r.update(n,a,l||o)}le&&le(n,a),a.detectedPlanes&&r.dispatchEvent({type:`planesdetected`,data:a}),m=null}let P=new fo;P.setAnimationLoop(ue),this.setAnimationLoop=function(t){le=t},this.dispose=function(){}}},ml=new Gt,hl=new U;hl.set(-1,0,0,0,1,0,0,0,1);function gl(t,n){function r(t,n){t.matrixAutoUpdate===!0&&t.updateMatrix(),n.value.copy(t.matrix)}function i(n,r){r.color.getRGB(n.fogColor.value,qi(t)),r.isFog?(n.fogNear.value=r.near,n.fogFar.value=r.far):r.isFogExp2&&(n.fogDensity.value=r.density)}function a(t,n,r,i,a){n.isNodeMaterial?n.uniformsNeedUpdate=!1:n.isMeshBasicMaterial?o(t,n):n.isMeshLambertMaterial?(o(t,n),n.envMap&&(t.envMapIntensity.value=n.envMapIntensity)):n.isMeshToonMaterial?(o(t,n),f(t,n)):n.isMeshPhongMaterial?(o(t,n),d(t,n),n.envMap&&(t.envMapIntensity.value=n.envMapIntensity)):n.isMeshStandardMaterial?(o(t,n),p(t,n),n.isMeshPhysicalMaterial&&m(t,n,a)):n.isMeshMatcapMaterial?(o(t,n),h(t,n)):n.isMeshDepthMaterial?o(t,n):n.isMeshDistanceMaterial?(o(t,n),g(t,n)):n.isMeshNormalMaterial?o(t,n):n.isLineBasicMaterial?(s(t,n),n.isLineDashedMaterial&&c(t,n)):n.isPointsMaterial?l(t,n,r,i):n.isSpriteMaterial?u(t,n):n.isShadowMaterial?(t.color.value.copy(n.color),t.opacity.value=n.opacity):n.isShaderMaterial&&(n.uniformsNeedUpdate=!1)}function o(t,i){t.opacity.value=i.opacity,i.color&&t.diffuse.value.copy(i.color),i.emissive&&t.emissive.value.copy(i.emissive).multiplyScalar(i.emissiveIntensity),i.map&&(t.map.value=i.map,r(i.map,t.mapTransform)),i.alphaMap&&(t.alphaMap.value=i.alphaMap,r(i.alphaMap,t.alphaMapTransform)),i.bumpMap&&(t.bumpMap.value=i.bumpMap,r(i.bumpMap,t.bumpMapTransform),t.bumpScale.value=i.bumpScale,i.side===1&&(t.bumpScale.value*=-1)),i.normalMap&&(t.normalMap.value=i.normalMap,r(i.normalMap,t.normalMapTransform),t.normalScale.value.copy(i.normalScale),i.side===1&&t.normalScale.value.negate()),i.displacementMap&&(t.displacementMap.value=i.displacementMap,r(i.displacementMap,t.displacementMapTransform),t.displacementScale.value=i.displacementScale,t.displacementBias.value=i.displacementBias),i.emissiveMap&&(t.emissiveMap.value=i.emissiveMap,r(i.emissiveMap,t.emissiveMapTransform)),i.specularMap&&(t.specularMap.value=i.specularMap,r(i.specularMap,t.specularMapTransform)),i.alphaTest>0&&(t.alphaTest.value=i.alphaTest);let a=n.get(i),o=a.envMap,s=a.envMapRotation;o&&(t.envMap.value=o,t.envMapRotation.value.setFromMatrix4(ml.makeRotationFromEuler(s)).transpose(),o.isCubeTexture&&o.isRenderTargetTexture===!1&&t.envMapRotation.value.premultiply(hl),t.reflectivity.value=i.reflectivity,t.ior.value=i.ior,t.refractionRatio.value=i.refractionRatio),i.lightMap&&(t.lightMap.value=i.lightMap,t.lightMapIntensity.value=i.lightMapIntensity,r(i.lightMap,t.lightMapTransform)),i.aoMap&&(t.aoMap.value=i.aoMap,t.aoMapIntensity.value=i.aoMapIntensity,r(i.aoMap,t.aoMapTransform))}function s(t,n){t.diffuse.value.copy(n.color),t.opacity.value=n.opacity,n.map&&(t.map.value=n.map,r(n.map,t.mapTransform))}function c(t,n){t.dashSize.value=n.dashSize,t.totalSize.value=n.dashSize+n.gapSize,t.scale.value=n.scale}function l(t,n,i,a){t.diffuse.value.copy(n.color),t.opacity.value=n.opacity,t.size.value=n.size*i,t.scale.value=a*.5,n.map&&(t.map.value=n.map,r(n.map,t.uvTransform)),n.alphaMap&&(t.alphaMap.value=n.alphaMap,r(n.alphaMap,t.alphaMapTransform)),n.alphaTest>0&&(t.alphaTest.value=n.alphaTest)}function u(t,n){t.diffuse.value.copy(n.color),t.opacity.value=n.opacity,t.rotation.value=n.rotation,n.map&&(t.map.value=n.map,r(n.map,t.mapTransform)),n.alphaMap&&(t.alphaMap.value=n.alphaMap,r(n.alphaMap,t.alphaMapTransform)),n.alphaTest>0&&(t.alphaTest.value=n.alphaTest)}function d(t,n){t.specular.value.copy(n.specular),t.shininess.value=Math.max(n.shininess,1e-4)}function f(t,n){n.gradientMap&&(t.gradientMap.value=n.gradientMap)}function p(t,n){t.metalness.value=n.metalness,n.metalnessMap&&(t.metalnessMap.value=n.metalnessMap,r(n.metalnessMap,t.metalnessMapTransform)),t.roughness.value=n.roughness,n.roughnessMap&&(t.roughnessMap.value=n.roughnessMap,r(n.roughnessMap,t.roughnessMapTransform)),n.envMap&&(t.envMapIntensity.value=n.envMapIntensity)}function m(t,n,i){t.ior.value=n.ior,n.diffuseRoughness>0&&(t.diffuseRoughness.value=n.diffuseRoughness,n.diffuseRoughnessMap&&(t.diffuseRoughnessMap.value=n.diffuseRoughnessMap,r(n.diffuseRoughnessMap,t.diffuseRoughnessMapTransform))),n.sheen>0&&(t.sheenColor.value.copy(n.sheenColor).multiplyScalar(n.sheen),t.sheenRoughness.value=n.sheenRoughness,n.sheenColorMap&&(t.sheenColorMap.value=n.sheenColorMap,r(n.sheenColorMap,t.sheenColorMapTransform)),n.sheenRoughnessMap&&(t.sheenRoughnessMap.value=n.sheenRoughnessMap,r(n.sheenRoughnessMap,t.sheenRoughnessMapTransform))),n.clearcoat>0&&(t.clearcoat.value=n.clearcoat,t.clearcoatRoughness.value=n.clearcoatRoughness,n.clearcoatMap&&(t.clearcoatMap.value=n.clearcoatMap,r(n.clearcoatMap,t.clearcoatMapTransform)),n.clearcoatRoughnessMap&&(t.clearcoatRoughnessMap.value=n.clearcoatRoughnessMap,r(n.clearcoatRoughnessMap,t.clearcoatRoughnessMapTransform)),n.clearcoatNormalMap&&(t.clearcoatNormalMap.value=n.clearcoatNormalMap,r(n.clearcoatNormalMap,t.clearcoatNormalMapTransform),t.clearcoatNormalScale.value.copy(n.clearcoatNormalScale),n.side===1&&t.clearcoatNormalScale.value.negate())),n.dispersion>0&&(t.dispersion.value=n.dispersion),n.retroreflectivity>0&&(t.retroreflectivity.value=n.retroreflectivity),n.iridescence>0&&(t.iridescence.value=n.iridescence,t.iridescenceIOR.value=n.iridescenceIOR,t.iridescenceThicknessMinimum.value=n.iridescenceThicknessMinimum,t.iridescenceThicknessMaximum.value=n.iridescenceThicknessMaximum,n.iridescenceMap&&(t.iridescenceMap.value=n.iridescenceMap,r(n.iridescenceMap,t.iridescenceMapTransform)),n.iridescenceThicknessMap&&(t.iridescenceThicknessMap.value=n.iridescenceThicknessMap,r(n.iridescenceThicknessMap,t.iridescenceThicknessMapTransform))),n.transmission>0&&(t.transmission.value=n.transmission,t.transmissionSamplerMap.value=i.texture,t.transmissionSamplerSize.value.set(i.width,i.height),n.transmissionMap&&(t.transmissionMap.value=n.transmissionMap,r(n.transmissionMap,t.transmissionMapTransform)),t.thickness.value=n.thickness,n.thicknessMap&&(t.thicknessMap.value=n.thicknessMap,r(n.thicknessMap,t.thicknessMapTransform)),t.attenuationDistance.value=n.attenuationDistance,t.attenuationColor.value.copy(n.attenuationColor)),n.anisotropy>0&&(t.anisotropyVector.value.set(n.anisotropy*Math.cos(n.anisotropyRotation),n.anisotropy*Math.sin(n.anisotropyRotation)),n.anisotropyMap&&(t.anisotropyMap.value=n.anisotropyMap,r(n.anisotropyMap,t.anisotropyMapTransform))),t.specularIntensity.value=n.specularIntensity,t.specularColor.value.copy(n.specularColor),n.specularColorMap&&(t.specularColorMap.value=n.specularColorMap,r(n.specularColorMap,t.specularColorMapTransform)),n.specularIntensityMap&&(t.specularIntensityMap.value=n.specularIntensityMap,r(n.specularIntensityMap,t.specularIntensityMapTransform))}function h(t,n){n.matcap&&(t.matcap.value=n.matcap)}function g(t,r){let i=n.get(r).light;t.referencePosition.value.setFromMatrixPosition(i.matrixWorld),t.nearDistance.value=i.shadow.camera.near,t.farDistance.value=i.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:a}}function _l(t,n,r,i){let a={},o={};function s(t,n){let r=n.program;i.uniformBlockBinding(t,r,a[t.id])}function c(t,r){let s=a[t.id];s===void 0&&(h(t),s=l(t),a[t.id]=s,t.addEventListener(`dispose`,_));let c=r.program;i.updateUBOMapping(t,c);let d=n.render.frame;o[t.id]!==d&&(u(t),o[t.id]=d)}function l(n){let r=t.createBuffer(),i=n.__size,a=n.usage;return t.bindBuffer(t.UNIFORM_BUFFER,r),t.bufferData(t.UNIFORM_BUFFER,i,a),t.bindBuffer(t.UNIFORM_BUFFER,null),r}function u(n){let r=a[n.id],i=n.uniforms,o=n.__cache;t.bindBuffer(t.UNIFORM_BUFFER,r);for(let t=0,n=i.length;t<n;t++){let n=i[t];if(Array.isArray(n))for(let r=0,i=n.length;r<i;r++)d(n[r],t,r,o);else d(n,t,0,o)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function d(n,r,i,a){if(p(n,r,i,a)===!0){let r=n.__offset,i=n.value;if(Array.isArray(i)){let t=0;for(let r=0;r<i.length;r++){let a=i[r],o=g(a,!0);f(a,n.__data,t),t+=o.storage/Float32Array.BYTES_PER_ELEMENT}}else f(i,n.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,r,n.__data)}}function f(t,n,r){typeof t==`number`||typeof t==`boolean`?n[r]=t:t.isMatrix3?(n[r]=t.elements[0],n[r+1]=t.elements[1],n[r+2]=t.elements[2],n[r+3]=0,n[r+4]=t.elements[3],n[r+5]=t.elements[4],n[r+6]=t.elements[5],n[r+7]=0,n[r+8]=t.elements[6],n[r+9]=t.elements[7],n[r+10]=t.elements[8],n[r+11]=0):ArrayBuffer.isView(t)?n.set(t.subarray(0,n.length-r),r):t.toArray(n,r)}function p(t,n,r,i){let a=t.value,o=n+`_`+r;if(Array.isArray(a)){i[o]===void 0&&(i[o]=[]);let t=i[o],n=!1;for(let r=0;r<a.length;r++)m(a[r],t,r)===!0&&(n=!0);return n}return m(a,i,o)}function m(t,n,r){if(n[r]===void 0)return n[r]=typeof t==`number`||typeof t==`boolean`?t:ArrayBuffer.isView(t)?t.slice():t.clone(),!0;{let i=n[r];if(typeof t==`number`||typeof t==`boolean`){if(i!==t)return n[r]=t,!0}else if(ArrayBuffer.isView(t))return!0;else if(i.equals(t)===!1)return i.copy(t),!0}return!1}function h(t){let n=t.uniforms,r=0;for(let t=0,i=n.length;t<i;t++){let i=Array.isArray(n[t])?n[t]:[n[t]];for(let a=0,o=i.length;a<o;a++){let o=i[a],s=Array.isArray(o.value)?o.value:[o.value],c=Array.isArray(n[t])||Array.isArray(o.value),l=r;for(let t=0,n=s.length;t<n;t++){let n=s[t],i=g(n,c),a=r%16,o=a%i.boundary,u=a+o;r+=o,u!==0&&16-u<i.storage&&(r+=16-u),t===0&&(l=r),r+=i.storage}o.__data=new(o.type===`int`?Int32Array:o.type===`uint`?Uint32Array:Float32Array)((r-l)/Float32Array.BYTES_PER_ELEMENT),o.__offset=l}}let i=r%16;return i>0&&(r+=16-i),t.__size=r,t.__cache={},this}function g(t,n){let r={boundary:0,storage:0};return typeof t==`number`||typeof t==`boolean`?(r.boundary=4,r.storage=4):t.isVector2?(r.boundary=8,r.storage=8):t.isVector3||t.isColor?(r.boundary=16,r.storage=12):t.isVector4?(r.boundary=16,r.storage=16):t.isMatrix3?(r.boundary=16,r.storage=48):t.isMatrix4?(r.boundary=16,r.storage=64):t.isTexture?z(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(t)?(r.boundary=16,r.storage=t.byteLength):z(`WebGLRenderer: Unsupported uniform value type.`,t),n===!0&&(r.boundary=16,r.storage=Math.ceil(r.storage/16)*16),r}function _(n){let r=n.target;r.removeEventListener(`dispose`,_),t.deleteBuffer(a[r.id]),delete a[r.id],delete o[r.id]}function v(){for(let n in a)t.deleteBuffer(a[n]);a={},o={}}return{bind:s,update:c,dispose:v}}var vl=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),yl=null;function bl(){return yl===null&&(yl=new Jr(vl,16,16,ae,E),yl.name=`DFG_LUT`,yl.minFilter=g,yl.magFilter=g,yl.wrapS=d,yl.wrapT=d,yl.generateMipmaps=!1,yl.needsUpdate=!0),yl}var xl=class{constructor(t={}){let{canvas:n=rt(),context:r=null,depth:i=!0,stencil:a=!1,alpha:o=!1,antialias:s=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u=`default`,failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:p=y}=t;this.isWebGLRenderer=!0;let m;if(r!==null){if(typeof WebGLRenderingContext<`u`&&r instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);m=r.getContextAttributes().alpha}else m=o;let h=p,g=new Set([se,oe,ie]),_=new Set([y,w,S,k,D,O]),b=new Uint32Array(4),x=new Int32Array(4),C={textures:[],min:[],max:[],resolution:[]},T=null,A=null,j=[],M=[],ee=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,te=!1,ne=null,re=null,ae=null,ce=null;this._outputColorSpace=qe;let le=0,ue=0,P=null,de=-1,fe=null,pe=new Bt,me=new Bt,he=null,ge=new G(0),_e=0,ve=n.width,ye=n.height,be=1,xe=null,Se=null,Ce=new Bt(0,0,ve,ye),we=new Bt(0,0,ve,ye),Te=!1,Ee=new si,De=new li,Oe=!1,ke=!1,Ae=new Gt,je=new H,Me=new Bt,Ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Pe=!1;function Fe(){return P===null?be:1}let F=r;function Ie(t,r){return n.getContext(t,r)}let Le,Re,I,ze,L,R,Be,Ve,He,Ue,We,Ge,Ke,Je,Ye,Xe,Ze,Qe,et,tt,nt,it,ot;try{let t={alpha:!0,depth:i,stencil:a,antialias:s,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if(`setAttribute`in n&&n.setAttribute(`data-engine`,`three.js r187`),n.addEventListener(`webglcontextlost`,ut,!1),n.addEventListener(`webglcontextrestored`,dt,!1),n.addEventListener(`webglcontextcreationerror`,ft,!1),F===null){let n=`webgl2`;if(F=Ie(n,t),F===null)throw Ie(n)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}st()}catch(t){throw n.removeEventListener(`webglcontextlost`,ut,!1),n.removeEventListener(`webglcontextrestored`,dt,!1),n.removeEventListener(`webglcontextcreationerror`,ft,!1),B(`WebGLRenderer: `+t.message),t}function st(){Le=new Vo(F),Le.init(),nt=new ll(F,Le),Re=new xo(F,Le,t,nt),I=new sl(F,Le),Re.reversedDepthBuffer&&f&&I.buffers.depth.setReversed(!0),re=F.createFramebuffer(),ae=F.createFramebuffer(),ce=F.createFramebuffer(),ze=new Wo(F),L=new Vc,R=new cl(F,Le,I,L,Re,nt,ze),Be=new Bo(N),Ve=new po(F),it=new yo(F,Ve),He=new Ho(F,Ve,ze,it),Ue=new Ko(F,He,Ve,it,ze),Qe=new Go(F,Re,R),Ye=new So(L),We=new Bc(N,Be,Le,Re,it,Ye),Ge=new gl(N,L),Ke=new Gc,Je=new Qc(Le),Ze=new vo(N,Be,I,Ue,m,c),Xe=new ol(N,Ue,Re),ot=new _l(F,ze,Re,I),et=new bo(F,Le,ze),tt=new Uo(F,Le,ze),ze.programs=We.programs,N.capabilities=Re,N.extensions=Le,N.properties=L,N.renderLists=Ke,N.shadowMap=Xe,N.state=I,N.info=ze}h!==1009&&(ee=new Jo(h,n.width,n.height,s,i,a));let lt=new pl(N,F);this.xr=lt,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let t=Le.get(`WEBGL_lose_context`);t&&t.loseContext()},this.forceContextRestore=function(){let t=Le.get(`WEBGL_lose_context`);t&&t.restoreContext()},this.getPixelRatio=function(){return be},this.setPixelRatio=function(t){t!==void 0&&(be=t,this.setSize(ve,ye,!1))},this.getSize=function(t){return t.set(ve,ye)},this.setSize=function(t,r,i=!0){lt.isPresenting?z(`WebGLRenderer: Can't change size while VR device is presenting.`):(ve=t,ye=r,n.width=Math.floor(t*be),n.height=Math.floor(r*be),i===!0&&(n.style.width=t+`px`,n.style.height=r+`px`),ee!==null&&ee.setSize(n.width,n.height),this.setViewport(0,0,t,r))},this.getDrawingBufferSize=function(t){return t.set(ve*be,ye*be).floor()},this.setDrawingBufferSize=function(t,r,i){ve=t,ye=r,be=i,n.width=Math.floor(t*i),n.height=Math.floor(r*i),this.setViewport(0,0,t,r)},this.setEffects=function(t){if(h===1009)B(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(t){for(let n=0;n<t.length;n++)if(t[n].isOutputPass===!0){z(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ee.setEffects(t||[])}},this.getCurrentViewport=function(t){return t.copy(pe)},this.getViewport=function(t){return t.copy(Ce)},this.setViewport=function(t,n,r,i){t.isVector4?Ce.set(t.x,t.y,t.z,t.w):Ce.set(t,n,r,i),I.viewport(pe.copy(Ce).multiplyScalar(Fe()).round())},this.getScissor=function(t){return t.copy(we)},this.setScissor=function(t,n,r,i){t.isVector4?we.set(t.x,t.y,t.z,t.w):we.set(t,n,r,i),I.scissor(me.copy(we).multiplyScalar(Fe()).round())},this.getScissorTest=function(){return Te},this.setScissorTest=function(t){I.setScissorTest(Te=t)},this.setOpaqueSort=function(t){xe=t},this.setTransparentSort=function(t){Se=t},this.getClearColor=function(t){return t.copy(Ze.getClearColor())},this.setClearColor=function(){Ze.setClearColor(...arguments)},this.getClearAlpha=function(){return Ze.getClearAlpha()},this.setClearAlpha=function(){Ze.setClearAlpha(...arguments)},this.clear=function(t=!0,n=!0,r=!0){let i=0;if(t){let t=!1;if(P!==null){let n=P.texture.format;t=g.has(n)}if(t){let t=P.texture.type,n=_.has(t),r=Ze.getClearColor(),i=Ze.getClearAlpha(),a=r.r,o=r.g,s=r.b;n?(b[0]=a,b[1]=o,b[2]=s,b[3]=i,F.clearBufferuiv(F.COLOR,0,b)):(x[0]=a,x[1]=o,x[2]=s,x[3]=i,F.clearBufferiv(F.COLOR,0,x))}else i|=F.COLOR_BUFFER_BIT}n&&(i|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),r&&(i|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),i!==0&&F.clear(i)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(t){t.setRenderer(this),ne=t},this.dispose=function(){n.removeEventListener(`webglcontextlost`,ut,!1),n.removeEventListener(`webglcontextrestored`,dt,!1),n.removeEventListener(`webglcontextcreationerror`,ft,!1),Ze.dispose(),Ke.dispose(),Je.dispose(),R.dispose(),L.dispose(),Be.dispose(),Ue.dispose(),He.dispose(),it.dispose(),ot.dispose(),We.dispose(),lt.dispose(),lt.removeEventListener(`sessionstart`,yt),lt.removeEventListener(`sessionend`,bt),xt.stop()};function ut(t){t.preventDefault(),at(`WebGLRenderer: Context Lost.`),te=!0}function dt(){at(`WebGLRenderer: Context Restored.`),te=!1;let t=ze.autoReset,n=Xe.enabled,r=Xe.autoUpdate,i=Xe.needsUpdate,a=Xe.type;st(),ze.autoReset=t,Xe.enabled=n,Xe.autoUpdate=r,Xe.needsUpdate=i,Xe.type=a}function ft(t){B(`WebGLRenderer: A WebGL context could not be created. Reason: `,t.statusMessage)}function pt(t){let n=t.target;n.removeEventListener(`dispose`,pt),mt(n)}function mt(t){ht(t),L.remove(t)}function ht(t){let n=L.get(t).programs;n!==void 0&&(n.forEach(function(t){We.releaseProgram(t)}),t.isShaderMaterial&&We.releaseShaderCache(t))}this.renderBufferDirect=function(t,n,r,i,a,o){n===null&&(n=Ne);let s=a.isMesh&&a.matrixWorld.determinantAffine()<0,c=jt(t,n,r,i,a);I.setMaterial(i,s);let l=r.index,u=1;if(i.wireframe===!0){if(l=He.getWireframeAttribute(r),l===void 0)return;u=2}let d=r.drawRange,f=r.attributes.position,p=d.start*u,m=(d.start+d.count)*u;o!==null&&(p=Math.max(p,o.start*u),m=Math.min(m,(o.start+o.count)*u)),l===null?f!=null&&(p=Math.max(p,0),m=Math.min(m,f.count)):(p=Math.max(p,0),m=Math.min(m,l.count));let h=m-p;if(h<0||h===1/0)return;it.setup(a,i,c,r,l);let g,_=et;if(l!==null&&(g=Ve.get(l),_=tt,_.setIndex(g)),a.isMesh)i.wireframe===!0?(I.setLineWidth(i.wireframeLinewidth*Fe()),_.setMode(F.LINES)):_.setMode(F.TRIANGLES);else if(a.isLine){let t=i.linewidth;t===void 0&&(t=1),I.setLineWidth(t*Fe()),a.isLineSegments?_.setMode(F.LINES):a.isLineLoop?_.setMode(F.LINE_LOOP):_.setMode(F.LINE_STRIP)}else a.isPoints?_.setMode(F.POINTS):a.isSprite&&_.setMode(F.TRIANGLES);if(a.isBatchedMesh){if(Le.get(`WEBGL_multi_draw`))_.renderMultiDraw(a._multiDrawStarts,a._multiDrawCounts,a._multiDrawCount);else{let t=a._multiDrawStarts,n=a._multiDrawCounts,r=a._multiDrawCount,o=l?Ve.get(l).bytesPerElement:1,s=L.get(i).currentProgram.getUniforms();for(let i=0;i<r;i++)s.setValue(F,`_gl_DrawID`,i),_.render(t[i]/o,n[i])}}else if(a.isInstancedMesh)_.renderInstances(p,h,a.count);else if(r.isInstancedBufferGeometry){let t=r._maxInstanceCount===void 0?1/0:r._maxInstanceCount,n=Math.min(r.instanceCount,t);_.renderInstances(p,h,n)}else _.render(p,h)};function gt(t,n,r,i){ne!==null&&t.isNodeMaterial&&ne.setObject(i,t),Oe===!0&&Ye.setState(t,r,!1),t.transparent===!0&&t.side===2&&t.forceSinglePass===!1?(t.side=1,t.needsUpdate=!0,Et(t,n,i),t.side=0,t.needsUpdate=!0,Et(t,n,i),t.side=2):Et(t,n,i)}this.compile=function(t,n,r=null){r===null&&(r=t),ne!==null&&ne.renderStart(t,n,r),A=Je.get(r),A.init(n),M.push(A),r.traverseVisible(function(t){t.isLight&&t.layers.test(n.layers)&&(A.pushLight(t),t.castShadow&&A.pushShadow(t))}),t!==r&&t.traverseVisible(function(t){t.isLight&&t.layers.test(n.layers)&&(A.pushLight(t),t.castShadow&&A.pushShadow(t))}),A.setupLights(),ne!==null&&ne.updateLights(A.state.lightsArray),ke=this.localClippingEnabled,Oe=Ye.init(this.clippingPlanes,ke),Oe===!0&&Ye.setGlobalState(this.clippingPlanes,n),ne!==null&&Xe.render(A.state.shadowsArray,r,n);let i=new Set;return t.traverse(function(t){if(!(t.isMesh||t.isPoints||t.isLine||t.isSprite))return;let a=t.material;if(a){if(Array.isArray(a))for(let o=0;o<a.length;o++){let s=a[o];gt(s,r,n,t),i.add(s)}else gt(a,r,n,t),i.add(a)}}),A=M.pop(),ne!==null&&ne.renderEnd(),i},this.compileAsync=function(t,n,r=null){let i=this.compile(t,n,r);return new Promise(n=>{function r(){i.forEach(function(t){let n=L.get(t).currentProgram;(n===void 0||n.isReady())&&i.delete(t)}),i.size===0?n(t):setTimeout(r,10)}Le.get(`KHR_parallel_shader_compile`)===null?setTimeout(r,10):r()})};let _t=null;function vt(t){_t&&_t(t)}function yt(){xt.stop()}function bt(){xt.start()}let xt=new fo;xt.setAnimationLoop(vt),typeof self<`u`&&xt.setContext(self),this.setAnimationLoop=function(t){_t=t,lt.setAnimationLoop(t),t===null?xt.stop():xt.start()},lt.addEventListener(`sessionstart`,yt),lt.addEventListener(`sessionend`,bt),this.render=function(t,n){if(n!==void 0&&n.isCamera!==!0){B(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(te===!0)return;ne!==null&&ne.renderStart(t,n);let r=lt.enabled===!0&&lt.isPresenting===!0,i=ee!==null&&(P===null||r)&&ee.begin(N,P);if(t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),n.parent===null&&n.matrixWorldAutoUpdate===!0&&n.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(ee===null||ee.isCompositing()===!1)&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(n),n=lt.getCamera()),t.isScene===!0&&t.onBeforeRender(N,t,n,P),A=Je.get(t,M.length),A.init(n),A.state.textureUnits=R.getTextureUnits(),M.push(A),Ae.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),n.isArrayCamera?De.setFromArrayCamera(n):Ee.setFromProjectionMatrix(Ae,$e,n.reversedDepth),ke=this.localClippingEnabled,Oe=Ye.init(this.clippingPlanes,ke),T=Ke.get(t,j.length),T.init(),j.push(T),this.info.render.frame++,lt.enabled===!0&&lt.isPresenting===!0){let t=N.xr.getDepthSensingMesh();t!==null&&V(t,n,-1/0,N.sortObjects)}V(t,n,0,N.sortObjects),T.finish(),ne!==null&&ne.updateLights(A.state.lightsArray),N.sortObjects===!0&&T.sort(xe,Se),Pe=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,Pe&&Ze.addToRenderList(T,t),this.info.autoReset===!0&&this.info.reset(),Oe===!0&&Ye.beginShadows();let a=A.state.shadowsArray;if(Xe.render(a,t,n),Oe===!0&&Ye.endShadows(),(i&&ee.hasRenderPass())===!1){let r=T.opaque,i=T.transmissive;if(A.setupLights(),n.isArrayCamera){let a=n.cameras;if(i.length>0)for(let n=0,o=a.length;n<o;n++){let o=a[n];Ct(r,i,t,o)}Pe&&Ze.render(t);for(let n=0,r=a.length;n<r;n++){let r=a[n];St(T,t,r,r.viewport)}}else i.length>0&&Ct(r,i,t,n),Pe&&Ze.render(t),St(T,t,n)}P!==null&&ue===0&&(R.updateMultisampleRenderTarget(P),R.updateRenderTargetMipmap(P)),i&&ee.end(N),t.isScene===!0&&t.onAfterRender(N,t,n),it.resetDefaultState(),de=-1,fe=null,M.pop(),M.length>0?(A=M[M.length-1],R.setTextureUnits(A.state.textureUnits),Oe===!0&&Ye.setGlobalState(N.clippingPlanes,A.state.camera)):A=null,j.pop(),T=j.length>0?j[j.length-1]:null,ne!==null&&ne.renderEnd()};function V(t,n,r,i){if(t.visible===!1)return;if(t.layers.test(n.layers)){if(t.isGroup)r=t.renderOrder;else if(t.isLOD)t.autoUpdate===!0&&t.update(n);else if(t.isLight)A.pushLight(t),t.castShadow&&A.pushShadow(t);else if(t.isSprite){let a=n.isArrayCamera?De:Ee;if(!t.frustumCulled||t.intersectsFrustum(a)){i&&Me.setFromMatrixPosition(t.matrixWorld).applyMatrix4(Ae);let a=Ue.update(t),o=t.material;o.visible&&T.push(t,a,o,r,Me.z,null,n)}}else if(t.isMesh||t.isLine||t.isPoints){let a=n.isArrayCamera?De:Ee;if(!t.frustumCulled||t.intersectsFrustum(a)){let a=Ue.update(t),o=t.material;if(i&&(t.boundingSphere===void 0?(a.boundingSphere===null&&a.computeBoundingSphere(),Me.copy(a.boundingSphere.center)):(t.boundingSphere===null&&t.computeBoundingSphere(),Me.copy(t.boundingSphere.center)),Me.applyMatrix4(t.matrixWorld).applyMatrix4(Ae)),Array.isArray(o)){let i=a.groups;for(let s=0,c=i.length;s<c;s++){let c=i[s],l=o[c.materialIndex];l&&l.visible&&T.push(t,a,l,r,Me.z,c,n)}}else o.visible&&T.push(t,a,o,r,Me.z,null,n)}}}let a=t.children;for(let t=0,o=a.length;t<o;t++)V(a[t],n,r,i)}function St(t,n,r,i){let{opaque:a,transmissive:o,transparent:s}=t;A.setupLightsView(r),Oe===!0&&Ye.setGlobalState(N.clippingPlanes,r),i&&I.viewport(pe.copy(i)),a.length>0&&wt(a,n,r),o.length>0&&wt(o,n,r),s.length>0&&wt(s,n,r),I.buffers.depth.setTest(!0),I.buffers.depth.setMask(!0),I.buffers.color.setMask(!0),I.setPolygonOffset(!1)}function Ct(t,n,r,i){if((r.isScene===!0?r.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[i.id]===void 0){let t=Le.has(`EXT_color_buffer_half_float`)||Le.has(`EXT_color_buffer_float`);A.state.transmissionRenderTarget[i.id]=new Ht(1,1,{generateMipmaps:!0,type:t?E:y,minFilter:v,samples:Math.max(4,Re.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:kt.workingColorSpace})}let o=A.state.transmissionRenderTarget[i.id],s=i.viewport||pe;o.setSize(s.z*N.transmissionResolutionScale,s.w*N.transmissionResolutionScale);let c=N.getRenderTarget(),l=N.getActiveCubeFace(),u=N.getActiveMipmapLevel();N.setRenderTarget(o),N.getClearColor(ge),_e=N.getClearAlpha(),_e<1&&N.setClearColor(16777215,.5),N.clear(),Pe&&Ze.render(r);let d=N.toneMapping;N.toneMapping=0;let f=i.viewport;if(i.viewport!==void 0&&(i.viewport=void 0),A.setupLightsView(i),Oe===!0&&Ye.setGlobalState(N.clippingPlanes,i),wt(t,r,i),R.updateMultisampleRenderTarget(o),R.updateRenderTargetMipmap(o),Le.has(`WEBGL_multisampled_render_to_texture`)===!1){let t=!1;for(let a=0,o=n.length;a<o;a++){let{object:o,geometry:s,material:c,group:l}=n[a];if(c.side===2&&o.layers.test(i.layers)){let n=c.side;c.side=1,c.needsUpdate=!0,U(o,r,i,s,c,l),c.side=n,c.needsUpdate=!0,t=!0}}t===!0&&(R.updateMultisampleRenderTarget(o),R.updateRenderTargetMipmap(o))}N.setRenderTarget(c,l,u),N.setClearColor(ge,_e),f!==void 0&&(i.viewport=f),N.toneMapping=d}function wt(t,n,r){let i=n.isScene===!0?n.overrideMaterial:null;for(let a=0,o=t.length;a<o;a++){let o=t[a],{object:s,geometry:c,group:l}=o,u=o.material;u.allowOverride===!0&&i!==null&&(u=i),s.layers.test(r.layers)&&U(s,n,r,c,u,l)}}function U(t,n,r,i,a,o){ne!==null&&a.isNodeMaterial&&ne.setObject(t,a),t.onBeforeRender(N,n,r,i,a,o),t.modelViewMatrix.multiplyMatrices(r.matrixWorldInverse,t.matrixWorld),t.normalMatrix.getNormalMatrix(t.modelViewMatrix),a.onBeforeRender(N,n,r,i,t,o),a.transparent===!0&&a.side===2&&a.forceSinglePass===!1?(a.side=1,a.needsUpdate=!0,N.renderBufferDirect(r,n,i,a,t,o),a.side=0,a.needsUpdate=!0,N.renderBufferDirect(r,n,i,a,t,o),a.side=2):N.renderBufferDirect(r,n,i,a,t,o),t.onAfterRender(N,n,r,i,a,o)}function Tt(t){let n=0;for(let r of t)r.texture!==null&&n++;return n}function Et(t,n,r){n.isScene!==!0&&(n=Ne);let i=L.get(t),a=A.state.lights,o=A.state.shadowsArray,s=a.state.version,c=We.getParameters(t,a.state,o,n,r,A.state.lightProbeGridArray),l=We.getProgramCacheKey(c),u=i.programs;i.environment=t.isMeshStandardMaterial||t.isMeshLambertMaterial||t.isMeshPhongMaterial?n.environment:null,i.fog=n.fog;let d=t.isMeshStandardMaterial||t.isMeshLambertMaterial&&!t.envMap||t.isMeshPhongMaterial&&!t.envMap;i.envMap=Be.get(t.envMap||i.environment,d),i.envMapRotation=i.environment!==null&&t.envMap===null?n.environmentRotation:t.envMapRotation,u===void 0&&(t.addEventListener(`dispose`,pt),u=new Map,i.programs=u,i.programVariants=new Map);let f=u.get(l);if(f!==void 0){if(i.currentProgram===f&&i.lightsStateVersion===s)return At(t,c),f}else c.uniforms=We.getUniforms(t),ne!==null&&t.isNodeMaterial&&ne.build(t,r,c),t.onBeforeCompile(c,N),f=We.acquireProgram(c,l),u.set(l,f),i.uniforms=c.uniforms;let p=i.uniforms;return(!t.isShaderMaterial&&!t.isRawShaderMaterial||t.clipping===!0)&&(p.clippingPlanes=Ye.uniform),At(t,c),i.needsLights=Nt(t),i.lightsStateVersion=s,i.needsLights&&(p.ambientLightColor.value=a.state.ambient,p.lightProbe.value=a.state.probe,p.sunLights.value=a.state.sun,p.sunLightShadows.value=a.state.sunShadow,p.directionalLights.value=a.state.directional,p.directionalLightShadows.value=a.state.directionalShadow,p.spotLights.value=a.state.spot,p.spotLightShadows.value=a.state.spotShadow,p.rectAreaLights.value=a.state.rectArea,p.ltc_1.value=a.state.rectAreaLTC1,p.ltc_2.value=a.state.rectAreaLTC2,p.pointLights.value=a.state.point,p.pointLightShadows.value=a.state.pointShadow,p.hemisphereLights.value=a.state.hemi,p.sunShadowMatrix.value=a.state.sunShadowMatrix,p.sunShadowCascade.value=a.state.sunShadowCascade,p.directionalShadowMatrix.value=a.state.directionalShadowMatrix,p.spotLightMatrix.value=a.state.spotLightMatrix,p.spotLightMap.value=a.state.spotLightMap,p.pointShadowMatrix.value=a.state.pointShadowMatrix),i.numLightProbeGrids=Tt(A.state.lightProbeGridArray),i.currentProgram=f,i.uniformsList=null,f}function Dt(t,n,r,i,a){let o=L.get(t),s=o.currentProgram.id+`,`+i+`,`+a,c=o.programVariants.get(s);return c===void 0?(c=Et(t,n,r),o.programVariants.set(s,c)):(o.currentProgram=c,o.uniformsList=null,o.outputColorSpace=i,o.toneMapping=a),c}function Ot(t){if(t.uniformsList===null){let n=t.currentProgram.getUniforms();t.uniformsList=rc.seqWithValue(n.seq,t.uniforms)}return t.uniformsList}function At(t,n){let r=L.get(t);r.outputColorSpace=n.outputColorSpace,r.batching=n.batching,r.batchingColor=n.batchingColor,r.instancing=n.instancing,r.instancingColor=n.instancingColor,r.instancingMorph=n.instancingMorph,r.skinning=n.skinning,r.morphTargets=n.morphTargets,r.morphNormals=n.morphNormals,r.morphColors=n.morphColors,r.morphTargetsCount=n.morphTargetsCount,r.numClippingPlanes=n.numClippingPlanes,r.numIntersection=n.numClipIntersection,r.vertexAlphas=n.vertexAlphas,r.vertexTangents=n.vertexTangents,r.toneMapping=n.toneMapping}function jt(t,n,r,i,a){n.isScene!==!0&&(n=Ne),R.resetTextureUnits();let o=n.fog,s=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?n.environment:null,c=P===null?N.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:kt.workingColorSpace,l=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,u=Be.get(i.envMap||s,l),d=i.vertexColors===!0&&!!r.attributes.color&&r.attributes.color.itemSize===4,f=!!r.attributes.tangent&&(!!i.normalMap||i.anisotropy>0),p=!!r.morphAttributes.position,m=!!r.morphAttributes.normal,h=!!r.morphAttributes.color,g=0;i.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(g=N.toneMapping);let _=r.morphAttributes.position||r.morphAttributes.normal||r.morphAttributes.color,v=_===void 0?0:_.length,y=L.get(i),b=A.state.lights;if(Oe===!0&&(ke===!0||t!==fe)){let n=t===fe&&i.id===de;Ye.setState(i,t,n)}let x=!1,S=!1;i.version===y.__version?y.needsLights&&y.lightsStateVersion!==b.state.version||a.isBatchedMesh&&y.batching===!1||!a.isBatchedMesh&&y.batching===!0||a.isBatchedMesh&&y.batchingColor===!0&&a._colorsTexture===null||a.isBatchedMesh&&y.batchingColor===!1&&a._colorsTexture!==null||a.isInstancedMesh&&y.instancing===!1||!a.isInstancedMesh&&y.instancing===!0||a.isSkinnedMesh&&y.skinning===!1||!a.isSkinnedMesh&&y.skinning===!0||a.isInstancedMesh&&y.instancingColor===!0&&a.instanceColor===null||a.isInstancedMesh&&y.instancingColor===!1&&a.instanceColor!==null||a.isInstancedMesh&&y.instancingMorph===!0&&a.morphTexture===null||a.isInstancedMesh&&y.instancingMorph===!1&&a.morphTexture!==null?x=!0:y.envMap===u?i.fog===!0&&y.fog!==o||y.numClippingPlanes!==void 0&&(y.numClippingPlanes!==Ye.numPlanes||y.numIntersection!==Ye.numIntersection)?x=!0:y.vertexAlphas===d&&y.vertexTangents===f&&y.morphTargets===p&&y.morphNormals===m&&y.morphColors===h&&y.morphTargetsCount===v&&y.numLightProbeGrids===Tt(A.state.lightProbeGridArray)?(y.outputColorSpace!==c||y.toneMapping!==g)&&(S=!0):x=!0:x=!0:(x=!0,y.__version=i.version);let w=y.currentProgram;(x===!0||S===!0)&&(w=S===!0?Dt(i,n,a,c,g):Et(i,n,a),ne&&i.isNodeMaterial&&ne.onUpdateProgram(i,w,y));let T=!1,E=!1,D=!1,O=w.getUniforms(),k=y.uniforms;if(I.useProgram(w.program)&&(T=!0,E=!0,D=!0),i.id!==de&&(de=i.id,E=!0),T||fe!==t){I.buffers.depth.getReversed()&&t.reversedDepth!==!0&&(t._reversedDepth=!0,t.updateProjectionMatrix()),O.setValue(F,`projectionMatrix`,t.projectionMatrix),O.setValue(F,`viewMatrix`,t.matrixWorldInverse);let n=O.map.cameraPosition;n!==void 0&&n.setValue(F,je.setFromMatrixPosition(t.matrixWorld)),Re.logarithmicDepthBuffer&&O.setValue(F,`logDepthBufFC`,2/(Math.log(t.far+1)/Math.LN2)),(i.isMeshPhongMaterial||i.isMeshToonMaterial||i.isMeshLambertMaterial||i.isMeshBasicMaterial||i.isMeshStandardMaterial||i.isShaderMaterial)&&O.setValue(F,`isOrthographic`,t.isOrthographicCamera===!0),fe!==t&&(fe=t,E=!0,D=!0)}if(y.needsLights&&(b.state.sunShadowMap.length>0&&O.setValue(F,`sunShadowMap`,b.state.sunShadowMap,R),b.state.directionalShadowMap.length>0&&O.setValue(F,`directionalShadowMap`,b.state.directionalShadowMap,R),b.state.spotShadowMap.length>0&&O.setValue(F,`spotShadowMap`,b.state.spotShadowMap,R),b.state.pointShadowMap.length>0&&O.setValue(F,`pointShadowMap`,b.state.pointShadowMap,R)),a.isSkinnedMesh){O.setOptional(F,a,`bindMatrix`),O.setOptional(F,a,`bindMatrixInverse`);let t=a.skeleton;t&&(t.boneTexture===null&&t.computeBoneTexture(),O.setValue(F,`boneTexture`,t.boneTexture,R))}a.isBatchedMesh&&(O.setOptional(F,a,`batchingTexture`),O.setValue(F,`batchingTexture`,a._matricesTexture,R),O.setOptional(F,a,`batchingIdTexture`),O.setValue(F,`batchingIdTexture`,a._indirectTexture,R),O.setOptional(F,a,`batchingColorTexture`),a._colorsTexture!==null&&O.setValue(F,`batchingColorTexture`,a._colorsTexture,R));let j=r.morphAttributes;if((j.position!==void 0||j.normal!==void 0||j.color!==void 0)&&Qe.update(a,r,w),(E||y.receiveShadow!==a.receiveShadow)&&(y.receiveShadow=a.receiveShadow,O.setValue(F,`receiveShadow`,a.receiveShadow)),(i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial)&&i.envMap===null&&n.environment!==null&&(k.envMapIntensity.value=n.environmentIntensity),k.dfgLUT!==void 0&&(k.dfgLUT.value=bl()),E){if(O.setValue(F,`toneMappingExposure`,N.toneMappingExposure),y.needsLights&&Mt(k,D),o&&i.fog===!0&&Ge.refreshFogUniforms(k,o),Ge.refreshMaterialUniforms(k,i,be,ye,A.state.transmissionRenderTarget[t.id]),y.needsLights&&y.numLightProbeGrids>0){let t=C,n=0;for(let r of A.state.lightProbeGridArray)r.texture!==null&&(t.textures[n]=r.texture,t.min[n]=r.boundingBox.min,t.max[n]=r.boundingBox.max,t.resolution[n]=r.resolution,n++);for(let r in t)t[r].length=n;k.probesSH.value=t.textures,k.probesMin.value=t.min,k.probesMax.value=t.max,k.probesResolution.value=t.resolution}rc.upload(F,Ot(y),k,R)}if(i.isShaderMaterial&&i.uniformsNeedUpdate===!0&&(rc.upload(F,Ot(y),k,R),i.uniformsNeedUpdate=!1),i.isSpriteMaterial&&O.setValue(F,`center`,a.center),O.setValue(F,`modelViewMatrix`,a.modelViewMatrix),O.setValue(F,`normalMatrix`,a.normalMatrix),O.setValue(F,`modelMatrix`,a.matrixWorld),i.uniformsGroups!==void 0){let t=i.uniformsGroups;for(let n=0,r=t.length;n<r;n++){let r=t[n];ot.update(r,w),ot.bind(r,w)}}return w}function Mt(t,n){t.ambientLightColor.needsUpdate=n,t.lightProbe.needsUpdate=n,t.sunLights.needsUpdate=n,t.sunLightShadows.needsUpdate=n,t.directionalLights.needsUpdate=n,t.directionalLightShadows.needsUpdate=n,t.pointLights.needsUpdate=n,t.pointLightShadows.needsUpdate=n,t.spotLights.needsUpdate=n,t.spotLightShadows.needsUpdate=n,t.rectAreaLights.needsUpdate=n,t.hemisphereLights.needsUpdate=n}function Nt(t){return t.isMeshLambertMaterial||t.isMeshToonMaterial||t.isMeshPhongMaterial||t.isMeshStandardMaterial||t.isShadowMaterial||t.isShaderMaterial&&t.lights===!0}this.getActiveCubeFace=function(){return le},this.getActiveMipmapLevel=function(){return ue},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(t,n,r){let i=L.get(t);i.__autoAllocateDepthBuffer=t.resolveDepthBuffer===!1,i.__autoAllocateDepthBuffer===!1&&(i.__useRenderToTexture=!1),L.get(t.texture).__webglTexture=n,L.get(t.depthTexture).__webglTexture=i.__autoAllocateDepthBuffer?void 0:r,i.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(t,n){let r=L.get(t);r.__webglFramebuffer=n,r.__useDefaultFramebuffer=n===void 0},this.setRenderTarget=function(t,n=0,r=0){P=t,le=n,ue=r;let i=null,a=!1,o=!1;if(t){let s=L.get(t);if(s.__useDefaultFramebuffer!==void 0){I.bindFramebuffer(F.FRAMEBUFFER,s.__webglFramebuffer),pe.copy(t.viewport),me.copy(t.scissor),he=t.scissorTest,I.viewport(pe),I.scissor(me),I.setScissorTest(he),de=-1;return}if(s.__webglFramebuffer===void 0)R.setupRenderTarget(t);else if(s.__hasExternalTextures)R.rebindTextures(t,L.get(t.texture).__webglTexture,L.get(t.depthTexture).__webglTexture);else if(t.depthBuffer){let n=t.depthTexture;if(s.__boundDepthTexture!==n){if(n!==null&&L.has(n)&&(t.width!==n.image.width||t.height!==n.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);R.setupDepthRenderbuffer(t)}}let c=t.texture;(c.isData3DTexture||c.isDataArrayTexture||c.isCompressedArrayTexture)&&(o=!0);let l=L.get(t).__webglFramebuffer;t.isWebGLCubeRenderTarget?(i=Array.isArray(l[n])?l[n][r]:l[n],a=!0):i=t.samples>0&&R.useMultisampledRTT(t)===!1?L.get(t).__webglMultisampledFramebuffer:Array.isArray(l)?l[r]:l,pe.copy(t.viewport),me.copy(t.scissor),he=t.scissorTest}else pe.copy(Ce).multiplyScalar(be).floor(),me.copy(we).multiplyScalar(be).floor(),he=Te;if(r!==0&&(i=re),I.bindFramebuffer(F.FRAMEBUFFER,i)&&I.drawBuffers(t,i),I.viewport(pe),I.scissor(me),I.setScissorTest(he),a){let i=L.get(t.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+n,i.__webglTexture,r)}else if(o){let i=n;for(let n=0;n<t.textures.length;n++){let a=L.get(t.textures[n]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+n,a.__webglTexture,r,i)}}else if(t!==null&&r!==0){let n=L.get(t.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,n.__webglTexture,r)}de=-1};function Pt(t){let n=L.get(t);return(n.__readFormat!==t.format||n.__readType!==t.type)&&(n.__readFormat=t.format,n.__readType=t.type,n.__formatReadable=Re.textureFormatReadable(t.format),n.__typeReadable=Re.textureTypeReadable(t.type)),n}this.readRenderTargetPixels=function(t,n,r,i,a,o,s,c=0){if(!(t&&t.isWebGLRenderTarget)){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let l=L.get(t).__webglFramebuffer;if(t.isWebGLCubeRenderTarget&&s!==void 0&&(l=l[s],Array.isArray(l)&&(l=l[0])),l){I.bindFramebuffer(F.FRAMEBUFFER,l);try{let s=t.textures[c],l=s.format,u=s.type;t.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+c);let d=Pt(s);if(d.__formatReadable===!1){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(d.__typeReadable===!1){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}n>=0&&n<=t.width-i&&r>=0&&r<=t.height-a&&F.readPixels(n,r,i,a,nt.convert(l),nt.convert(u),o)}finally{let t=P===null?null:L.get(P).__webglFramebuffer;I.bindFramebuffer(F.FRAMEBUFFER,t)}}},this.readRenderTargetPixelsAsync=async function(t,n,r,i,a,o,s,c=0){if(!(t&&t.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let l=L.get(t).__webglFramebuffer;if(t.isWebGLCubeRenderTarget&&s!==void 0&&(l=l[s],Array.isArray(l)&&(l=l[0])),l){if(n>=0&&n<=t.width-i&&r>=0&&r<=t.height-a){I.bindFramebuffer(F.FRAMEBUFFER,l);let s=t.textures[c],u=s.format,d=s.type;t.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+c);let f=Pt(s);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,p),F.bufferData(F.PIXEL_PACK_BUFFER,o.byteLength,F.STREAM_READ),F.readPixels(n,r,i,a,nt.convert(u),nt.convert(d),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let m=P===null?null:L.get(P).__webglFramebuffer;I.bindFramebuffer(F.FRAMEBUFFER,m);let h=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await ct(F,h,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,p),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,o),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(p),F.deleteSync(h),o}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(t,n=null,r=0){let i=2**-r,a=Math.floor(t.image.width*i),o=Math.floor(t.image.height*i),s=n===null?0:n.x,c=n===null?0:n.y;R.setTexture2D(t,0),F.copyTexSubImage2D(F.TEXTURE_2D,r,0,0,s,c,a,o),I.unbindTexture()},this.copyTextureToTexture=function(t,n,r=null,i=null,a=0,o=0){let s,c,l,u,d,f,p,m,h,g=t.isCompressedTexture?t.mipmaps[o]:t.image;if(r!==null)s=r.max.x-r.min.x,c=r.max.y-r.min.y,l=r.isBox3?r.max.z-r.min.z:1,u=r.min.x,d=r.min.y,f=r.isBox3?r.min.z:0;else{let n=2**-a;s=Math.floor(g.width*n),c=Math.floor(g.height*n),l=t.isDataArrayTexture?g.depth:t.isData3DTexture?Math.floor(g.depth*n):1,u=0,d=0,f=0}i===null?(p=0,m=0,h=0):(p=i.x,m=i.y,h=i.z);let _=nt.convert(n.format),v=nt.convert(n.type),y;n.isData3DTexture?(R.setTexture3D(n,0),y=F.TEXTURE_3D):n.isDataArrayTexture||n.isCompressedArrayTexture?(R.setTexture2DArray(n,0),y=F.TEXTURE_2D_ARRAY):(R.setTexture2D(n,0),y=F.TEXTURE_2D),I.activeTexture(F.TEXTURE0),I.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,n.flipY),I.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),I.pixelStorei(F.UNPACK_ALIGNMENT,n.unpackAlignment);let b=I.getParameter(F.UNPACK_ROW_LENGTH),x=I.getParameter(F.UNPACK_IMAGE_HEIGHT),S=I.getParameter(F.UNPACK_SKIP_PIXELS),C=I.getParameter(F.UNPACK_SKIP_ROWS),w=I.getParameter(F.UNPACK_SKIP_IMAGES);I.pixelStorei(F.UNPACK_ROW_LENGTH,g.width),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,g.height),I.pixelStorei(F.UNPACK_SKIP_PIXELS,u),I.pixelStorei(F.UNPACK_SKIP_ROWS,d),I.pixelStorei(F.UNPACK_SKIP_IMAGES,f);let T=t.isDataArrayTexture||t.isData3DTexture,E=n.isDataArrayTexture||n.isData3DTexture;if(t.isDepthTexture){let r=L.get(t),i=L.get(n),g=L.get(r.__renderTarget),_=L.get(i.__renderTarget);I.bindFramebuffer(F.READ_FRAMEBUFFER,g.__webglFramebuffer),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,_.__webglFramebuffer);for(let r=0;r<l;r++)T&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,L.get(t).__webglTexture,a,f+r),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,L.get(n).__webglTexture,o,h+r)),F.blitFramebuffer(u,d,u+s,d+c,p,m,p+s,m+c,F.DEPTH_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(a!==0||t.isRenderTargetTexture||L.has(t)){let r=L.get(t),i=L.get(n);I.bindFramebuffer(F.READ_FRAMEBUFFER,ae),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,ce);for(let t=0;t<l;t++)T?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,r.__webglTexture,a,f+t):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,r.__webglTexture,a),E?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,i.__webglTexture,o,h+t):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,i.__webglTexture,o),a===0?E?F.copyTexSubImage3D(y,o,p,m,h+t,u,d,s,c):F.copyTexSubImage2D(y,o,p,m,u,d,s,c):F.blitFramebuffer(u,d,u+s,d+c,p,m,p+s,m+c,F.COLOR_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else E?t.isDataTexture||t.isData3DTexture?F.texSubImage3D(y,o,p,m,h,s,c,l,_,v,g.data):n.isCompressedArrayTexture?F.compressedTexSubImage3D(y,o,p,m,h,s,c,l,_,g.data):F.texSubImage3D(y,o,p,m,h,s,c,l,_,v,g):t.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,o,p,m,s,c,_,v,g.data):t.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,o,p,m,g.width,g.height,_,g.data):F.texSubImage2D(F.TEXTURE_2D,o,p,m,s,c,_,v,g);I.pixelStorei(F.UNPACK_ROW_LENGTH,b),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,x),I.pixelStorei(F.UNPACK_SKIP_PIXELS,S),I.pixelStorei(F.UNPACK_SKIP_ROWS,C),I.pixelStorei(F.UNPACK_SKIP_IMAGES,w),o===0&&n.generateMipmaps===!0&&n.mipmapsAutoUpdate===!0&&F.generateMipmap(y),I.unbindTexture()},this.initRenderTarget=function(t){L.get(t).__webglFramebuffer===void 0&&R.setupRenderTarget(t)},this.initTexture=function(t){t.isCubeTexture?R.setTextureCube(t,0):t.isData3DTexture?R.setTexture3D(t,0):t.isDataArrayTexture||t.isCompressedArrayTexture?R.setTexture2DArray(t,0):R.setTexture2D(t,0),I.unbindTexture()},this.resetState=function(){le=0,ue=0,P=null,I.reset(),it.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return $e}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let n=this.getContext();n.drawingBufferColorSpace=kt._getDrawingBufferColorSpace(t),n.unpackColorSpace=kt._getUnpackColorSpace()}},Sl={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`},Cl=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},wl=new Ra(-1,1,1,-1,0,1),Tl=new class extends Sr{constructor(){super(),this.setAttribute(`position`,new ur([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new ur([0,2,0,0,2,0],2))}},El=class{constructor(t){this._mesh=new K(Tl,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,wl)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}},Dl=class extends Cl{constructor(t,n=`tDiffuse`){super(),this.textureID=n,this.uniforms=null,this.material=null,t instanceof Zi?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Ji.clone(t.uniforms),this.material=new Zi({name:t.name===void 0?`unspecified`:t.name,defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new El(this.material)}render(t,n,r){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=r.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},Ol=class extends Cl{constructor(t,n){super(),this.scene=t,this.camera=n,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,n,r){let i=t.getContext(),a=t.state;a.buffers.color.setMask(!1),a.buffers.depth.setMask(!1),a.buffers.color.setLocked(!0),a.buffers.depth.setLocked(!0);let o,s;this.inverse?(o=0,s=1):(o=1,s=0),a.buffers.stencil.setTest(!0),a.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),a.buffers.stencil.setFunc(i.ALWAYS,o,4294967295),a.buffers.stencil.setClear(s),a.buffers.stencil.setLocked(!0),t.setRenderTarget(r),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),a.buffers.color.setLocked(!1),a.buffers.depth.setLocked(!1),a.buffers.color.setMask(!0),a.buffers.depth.setMask(!0),a.buffers.stencil.setLocked(!1),a.buffers.stencil.setFunc(i.EQUAL,1,4294967295),a.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),a.buffers.stencil.setLocked(!0)}},kl=class extends Cl{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}},Al=class{constructor(t,n){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),n===void 0){let r=t.getSize(new V);this._width=r.width,this._height=r.height,n=new Ht(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:E}),n.texture.name=`EffectComposer.rt1`}else this._width=n.width,this._height=n.height;this.renderTarget1=n,this.renderTarget2=n.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Dl(Sl),this.copyPass.material.blending=0,this.timer=new Ga}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,n){this.passes.splice(n,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let n=this.passes.indexOf(t);n!==-1&&this.passes.splice(n,1)}isLastEnabledPass(t){for(let n=t+1;n<this.passes.length;n++)if(this.passes[n].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let n=this.renderer.getRenderTarget(),r=!1;for(let n=0,i=this.passes.length;n<i;n++){let i=this.passes[n];if(i.enabled!==!1){if(i.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(n),i.render(this.renderer,this.writeBuffer,this.readBuffer,t,r),i.needsSwap){if(r){let n=this.renderer.getContext(),r=this.renderer.state.buffers.stencil;r.setFunc(n.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),r.setFunc(n.EQUAL,1,4294967295)}this.swapBuffers()}Ol!==void 0&&(i instanceof Ol?r=!0:i instanceof kl&&(r=!1))}}this.renderer.setRenderTarget(n)}reset(t){if(t===void 0){let n=this.renderer.getSize(new V);this._pixelRatio=this.renderer.getPixelRatio(),this._width=n.width,this._height=n.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,n){this._width=t,this._height=n;let r=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(r,i),this.renderTarget2.setSize(r,i);for(let t=0;t<this.passes.length;t++)this.passes[t].setSize(r,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},jl=class extends Cl{constructor(t,n,r=null,i=null,a=null){super(),this.scene=t,this.camera=n,this.overrideMaterial=r,this.clearColor=i,this.clearAlpha=a,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new G}render(t,n,r){let i=t.autoClear;t.autoClear=!1;let a,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(a=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:r),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(a),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=i}},Ml={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new G(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`},Nl=class t extends Cl{constructor(t,n=1,r,i){super(),this.strength=n,this.radius=r,this.threshold=i,this.resolution=t===void 0?new V(256,256):new V(t.x,t.y),this.clearColor=new G(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let a=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Ht(a,o,{type:E,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let t=0;t<this.nMips;t++){let n=new Ht(a,o,{type:E,depthBuffer:!1});n.texture.name=`UnrealBloomPass.h`+t,n.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(n);let r=new Ht(a,o,{type:E,depthBuffer:!1});r.texture.name=`UnrealBloomPass.v`+t,r.texture.generateMipmaps=!1,this.renderTargetsVertical.push(r),a=Math.round(a/2),o=Math.round(o/2)}let s=Ml;this.highPassUniforms=Ji.clone(s.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Zi({uniforms:this.highPassUniforms,vertexShader:s.vertexShader,fragmentShader:s.fragmentShader}),this.separableBlurMaterials=[];let c=[6,10,14,18,22];a=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let t=0;t<this.nMips;t++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[t])),this.separableBlurMaterials[t].uniforms.invSize.value=new V(1/a,1/o),a=Math.round(a/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=n,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new H(1,1,1),new H(1,1,1),new H(1,1,1),new H(1,1,1),new H(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ji.clone(Sl.uniforms),this.blendMaterial=new Zi({uniforms:this.copyUniforms,vertexShader:Sl.vertexShader,fragmentShader:Sl.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new G,this._oldClearAlpha=1,this._basic=new Pr,this._fsQuad=new El(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,n){let r=Math.round(t/2),i=Math.round(n/2);this.renderTargetBright.setSize(r,i);for(let t=0;t<this.nMips;t++)this.renderTargetsHorizontal[t].setSize(r,i),this.renderTargetsVertical[t].setSize(r,i),this.separableBlurMaterials[t].uniforms.invSize.value=new V(1/r,1/i),r=Math.round(r/2),i=Math.round(i/2)}render(n,r,i,a,o){n.getClearColor(this._oldClearColor),this._oldClearAlpha=n.getClearAlpha();let s=n.autoClear;n.autoClear=!1,n.setClearColor(this.clearColor,0),o&&n.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,n.setRenderTarget(null),n.clear(),this._fsQuad.render(n)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,n.setRenderTarget(this.renderTargetBright),n.clear(),this._fsQuad.render(n);let c=this.renderTargetBright;for(let r=0;r<this.nMips;r++)this._fsQuad.material=this.separableBlurMaterials[r],this.separableBlurMaterials[r].uniforms.colorTexture.value=c.texture,this.separableBlurMaterials[r].uniforms.direction.value=t.BlurDirectionX,n.setRenderTarget(this.renderTargetsHorizontal[r]),n.clear(),this._fsQuad.render(n),this.separableBlurMaterials[r].uniforms.colorTexture.value=this.renderTargetsHorizontal[r].texture,this.separableBlurMaterials[r].uniforms.direction.value=t.BlurDirectionY,n.setRenderTarget(this.renderTargetsVertical[r]),n.clear(),this._fsQuad.render(n),c=this.renderTargetsVertical[r];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,n.setRenderTarget(this.renderTargetsHorizontal[0]),n.clear(),this._fsQuad.render(n),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,o&&n.state.buffers.stencil.setTest(!0),this.renderToScreen?(n.setRenderTarget(null),this._fsQuad.render(n)):(n.setRenderTarget(i),this._fsQuad.render(n)),n.setClearColor(this._oldClearColor,this._oldClearAlpha),n.autoClear=s}_getSeparableBlurMaterial(t){let n=[],r=t/3;for(let i=0;i<t;i++)n.push(.39894*Math.exp(-.5*i*i/(r*r))/r);let i=[],a=[];for(let r=1;r<t;r+=2){let o=n[r],s=r+1<t?n[r+1]:0,c=o+s;i.push((r*o+(r+1)*s)/c),a.push(c)}return new Zi({defines:{KERNEL_PAIRS:i.length},uniforms:{colorTexture:{value:null},invSize:{value:new V(.5,.5)},direction:{value:new V(.5,.5)},centerWeight:{value:n[0]},gaussianOffsets:{value:i},gaussianWeights:{value:a}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new Zi({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Nl.BlurDirectionX=new V(1,0),Nl.BlurDirectionY=new V(0,1);var Pl=class{constructor(){this.map=new Map}on(t,n){let r=this.map.get(t)||[];return r.push(n),this.map.set(t,r),()=>{let t=r.indexOf(n);t>=0&&r.splice(t,1)}}onAny(t){return this.on(`*`,t)}emit(t,n={}){let r=this.map.get(t);if(r)for(let i of r)i(n,t);let i=this.map.get(`*`);if(i)for(let r of i)r(n,t)}},Fl=class{constructor(t=1){this.seed(t)}seed(t){this.a=t>>>0||2654435769}next(){let t=this.a=this.a+1831565813|0,n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}range(t,n){return t+(n-t)*this.next()}int(t,n){return Math.floor(t+(n-t+1)*this.next())}chance(t){return this.next()<t}sign(){return this.next()<.5?-1:1}pick(t){return t[Math.floor(this.next()*t.length)]}shuffle(t){for(let n=t.length-1;n>0;n--){let r=Math.floor(this.next()*(n+1)),i=t[n];t[n]=t[r],t[r]=i}return t}weighted(t,n){let r=0;for(let i of t)r+=n(i);let i=this.next()*r;for(let r of t)if(i-=n(r),i<=0)return r;return t[t.length-1]}},Il=Math.PI*2,Y=(t,n,r)=>t<n?n:t>r?r:t,Ll=(t,n,r)=>t+(n-t)*r,X=(t,n,r,i)=>t+(n-t)*(1-Math.exp(-r*i)),Rl=t=>(t=(t+Math.PI)%Il,t<0&&(t+=Il),t-Math.PI),zl=(t,n)=>Rl(n-t),Bl=(t,n,r)=>{let i=zl(t,n);return Rl(Math.abs(i)<=r?n:t+Math.sign(i)*r)},Vl=t=>1-(1-t)**3,Hl=t=>1-(1-t)*(1-t),Ul=t=>-(Math.cos(Math.PI*t)-1)/2,Wl=1/60,Gl={x:0,z:7.5},Kl={radius:.42,maxHp:100,speed:7.4,accel:85,decel:60,attackSlow:.3,dashSpeed:30,dashTime:.17,dashIframes:.34,dashCd:.78,perfectWindow:.26,hurtIframes:.68,skillCd:8.6,skillRange:7.4,skillRadius:6,skillAir:.4,crit:.06,critMul:1.8},ql=[{windup:.08,active:.09,recover:.21,dmg:15,range:2.9,arc:150,lunge:9,kb:5.5,stagger:.25,stop:.045},{windup:.08,active:.09,recover:.23,dmg:17,range:3,arc:165,lunge:9,kb:6.5,stagger:.25,stop:.05},{windup:.13,active:.16,recover:.3,dmg:33,range:3.45,arc:360,lunge:6,kb:13,stagger:.45,stop:.085}],Jl=.6,Yl={hound:{name:`裂隙猎犬`,hp:42,radius:.62,speed:5.2,mass:1,xp:3,dmg:13,kb:0,height:1.15},sentinel:{name:`虚空哨兵`,hp:34,radius:.55,speed:4.6,mass:.8,xp:4,dmg:10,kb:.15,height:2.2},weaver:{name:`虚空织法者`,hp:56,radius:.6,speed:3.9,mass:.9,xp:5,dmg:12,kb:.15,height:2.2},splitter:{name:`裂隙母巢`,hp:105,radius:.88,speed:2.7,mass:2.6,xp:8,dmg:17,kb:.55,height:1.3},bulwark:{name:`重装守卫`,hp:160,radius:.95,speed:2.4,mass:4,xp:9,dmg:22,kb:.85,height:2.6},mite:{name:`爆裂虫`,hp:14,radius:.42,speed:7,mass:.5,xp:2,dmg:15,kb:0,height:.62},wraith:{name:`裂隙游魂`,hp:150,radius:.62,speed:6.4,mass:1,xp:40,dmg:0,kb:.7,height:2}},Xl={hound:`精英 · 暴怒猎犬`,sentinel:`精英 · 棱镜哨兵`,weaver:`精英 · 织网祭司`,splitter:`精英 · 增殖母巢`,bulwark:`精英 · 钢铁巨像`},Zl={name:`裂隙主宰 · 奥米伽`,title:`RIFT SOVEREIGN · OMEGA`,hp:2250,radius:2.35},Ql=[{id:`rift`,name:`裂隙回廊`,kicker:`VOID RELIQUARY`,desc:`标准遗迹 · 均衡战场`,fog:395282,hemiSky:4872834,hemiGround:1182224,key:13031167,fill:9681151,rim:16734870,rift:16727930,accent:`#4be3ff`,accentHex:4973567,obstacles:10,inner:6,attackSpeedMul:1,dashCdMul:1},{id:`ember`,name:`灰烬熔城`,kicker:`ASHEN FOUNDRY`,desc:`熔火余温 · 攻速 +5%，立柱更稀疏`,fog:1575432,hemiSky:8014642,hemiGround:2164997,key:16764826,fill:16742986,rim:16738866,rift:16731946,accent:`#ff9b65`,accentHex:16751461,obstacles:8,inner:5.2,attackSpeedMul:1.05,dashCdMul:1},{id:`prism`,name:`晶棱圣所`,kicker:`PRISM SANCTUM`,desc:`晶棱折射 · 闪避冷却 -10%，立柱更多`,fog:461592,hemiSky:4938394,hemiGround:854560,key:13887487,fill:9084159,rim:10444031,rift:8078847,accent:`#b58cff`,accentHex:11898111,obstacles:12,inner:6.4,attackSpeedMul:1,dashCdMul:.9}],$l=[{id:`blade`,name:`裂刃`,kicker:`BALANCED BLADE`,desc:`均衡剑式 · 连击稳定，暴击率 +2%`,color:`#4be3ff`,hex:4973567,attackSpeed:1,damage:1,range:1,speed:1,dashCd:1,crit:.02,dr:0},{id:`tempest`,name:`疾风`,kicker:`TEMPEST EDGE`,desc:`高速连斩 · 攻速 +16%，闪避冷却 -12%`,color:`#ffcf5a`,hex:16764762,attackSpeed:1.16,damage:.9,range:.96,speed:1.05,dashCd:.88,crit:.03,dr:0},{id:`colossus`,name:`重铸`,kicker:`COLOSSUS FRAME`,desc:`重装斩击 · 伤害 +32%、范围 +10%、减伤 6%`,color:`#ff6f61`,hex:16740193,attackSpeed:.84,damage:1.32,range:1.1,speed:.96,dashCd:1.05,crit:0,dr:.06}],eu=t=>$l.find(n=>n.id===t)||$l[0],tu=[{id:`frenzy`,name:`狂化潮汐`,desc:`敌人移速 +15%，伤害 +10%`,hp:1,dmg:1.1,speed:1.15,xp:1.2},{id:`fortress`,name:`堡垒潮汐`,desc:`敌人生命 +20%，移速 -6%`,hp:1.2,dmg:1,speed:.94,xp:1.15},{id:`overload`,name:`过载潮汐`,desc:`敌人伤害 +18%，能量奖励 +30%`,hp:1.05,dmg:1.18,speed:1.05,xp:1.3}],nu=[{id:`normal`,name:`标准`,hp:1,dmg:1,xp:1,heal:.45},{id:`veteran`,name:`老兵`,hp:1.2,dmg:1.15,xp:1.15,heal:.38},{id:`nightmare`,name:`噩梦`,hp:1.45,dmg:1.32,xp:1.3,heal:.3}],ru=t=>nu.find(n=>n.id===t)||nu[0],iu=[{name:`第一波 · 裂隙苏醒`,hint:`左键连斩 · 空格闪避 · Q 裂隙跃击`,spawns:{hound:7},maxAlive:5,interval:1,hp:1},{name:`第二波 · 哨兵阵列`,hint:`斩击可以击碎飞来的能量弹`,spawns:{hound:5,sentinel:4,mite:3},maxAlive:7,interval:1,hp:1.05},{name:`第三波 · 重装推进`,hint:`重装守卫正面有护盾；击杀母巢后小心分裂体`,spawns:{bulwark:2,hound:4,sentinel:2,weaver:1,splitter:1,mite:5},maxAlive:9,interval:.9,hp:1.12},{name:`第四波 · 裂隙洪流`,hint:`撑过最后的冲击，主宰正在苏醒`,spawns:{bulwark:2,hound:5,sentinel:3,weaver:2,splitter:2,mite:7},maxAlive:11,interval:.8,hp:1.2}],au={cache:{name:`隐藏补给`,desc:`击破裂隙补给舱，获得稀有强化`},storm:{name:`场景异变 · 裂隙风暴`,desc:`雷暴随机落下，敌人掉落双倍能量，技能充能加速`},elite:{name:`精英入侵`,desc:`精英敌人闯入战场，击败它获得稀有强化`},wraith:{name:`裂隙游魂`,desc:`在它逃回裂隙前击败它，获取大量能量`},surge:{name:`裂隙过载`,desc:`攻速提升，但裂隙会持续吐出增援；击败它们获取额外能量`}},ou=t=>10+(t-1)*8,su={common:{label:`普通`,weight:62,rank:0},rare:{label:`稀有`,weight:30,rank:1},epic:{label:`史诗`,weight:12,rank:2}},cu=[{id:`overclock`,name:`超频核心`,rarity:`common`,max:5,desc:()=>`攻击速度 +18%`,apply:t=>t.st.attackSpeed+=.18},{id:`edge`,name:`相位刃锋`,rarity:`common`,max:5,desc:()=>`所有伤害 +20%`,apply:t=>t.st.dmgMul+=.2},{id:`crit`,name:`弱点解析`,rarity:`common`,max:4,desc:()=>`暴击率 +12%，暴击伤害 +25%`,apply:t=>{t.st.crit+=.12,t.st.critMul+=.25}},{id:`phase`,name:`相位步`,rarity:`common`,max:3,desc:()=>`闪避冷却 -25%，闪避充能 +1`,apply:t=>{t.st.dashCdMul*=.75,t.dash.max+=1,t.dash.charges+=1}},{id:`siphon`,name:`能量虹吸`,rarity:`common`,max:3,desc:()=>`每次击杀回复 2 点生命`,apply:t=>t.st.lifeOnKill+=2},{id:`battery`,name:`裂隙电池`,rarity:`common`,max:3,desc:()=>`裂隙跃击冷却 -20%，伤害 +30%，范围 +10%`,apply:t=>{t.st.skillCdMul*=.8,t.st.skillDmgMul+=.3,t.st.skillRadiusMul+=.1}},{id:`armor`,name:`纳米装甲`,rarity:`common`,max:4,desc:()=>`生命上限 +25，立即回复 40 生命`,apply:t=>{t.maxHp+=25,t.hp=Math.min(t.maxHp,t.hp+40)}},{id:`chain`,name:`连锁电弧`,rarity:`rare`,max:3,desc:t=>t===0?`斩击命中时有 25% 几率释放电弧，在敌人之间弹射 3 次`:`触发几率 +12%，弹射 +1 次，伤害 +30%`,apply:()=>{}},{id:`volatile`,name:`湮灭爆破`,rarity:`rare`,max:3,desc:t=>t===0?`击杀敌人时引发能量爆炸，可连锁引爆`:`爆炸范围 +20%，伤害 +50%`,apply:()=>{}},{id:`bladewave`,name:`裂空剑气`,rarity:`rare`,max:3,desc:t=>t===0?`连击第三段释放一道穿透剑气`:t===1?`剑气伤害 +50%，体积更大`:`终结技释放三道扇形剑气`,apply:()=>{}},{id:`afterimage`,name:`残影斩`,rarity:`rare`,max:2,desc:t=>t===0?`闪避穿过敌人时留下残影斩击，造成 30 点伤害`:`残影伤害 +60%，并使敌人眩晕`,apply:()=>{}},{id:`static`,name:`静电力场`,rarity:`rare`,max:3,desc:t=>t===0?`每 1.4 秒对身边敌人放电`:`放电范围与伤害提升`,apply:t=>t.staticTimer=.4},{id:`timewarp`,name:`时滞领域`,rarity:`rare`,max:1,desc:()=>`完美闪避的时缓更久，并使裂隙跃击冷却减半`,apply:()=>{}},{id:`drone`,name:`浮游炮`,rarity:`epic`,max:3,desc:t=>t===0?`召唤一台自动射击的浮游无人机`:`再增加一台浮游无人机`,apply:()=>{}},{id:`aftershock`,name:`余震`,rarity:`epic`,max:1,desc:()=>`裂隙跃击落地后再引发两次余震冲击`,apply:()=>{}},{id:`barrier`,name:`相位护盾`,rarity:`epic`,max:1,desc:()=>`每 12 秒生成一层护盾，抵挡一次伤害`,apply:t=>{t.shield=1,t.barrierTimer=0}},{id:`counter`,name:`反击协议`,rarity:`rare`,max:2,desc:t=>`完美闪避时释放反击冲击波（${20+14*(t+1)} 伤害）`,apply:()=>{}},{id:`reflect`,name:`弹反回路`,rarity:`rare`,max:2,desc:t=>`弹反伤害 +${60*(t+1)}%，成功弹反返还一次闪避`,apply:()=>{}},{id:`capacitor`,name:`击杀电容`,rarity:`common`,max:3,desc:()=>`每次击杀为裂隙跃击充能 0.28 秒`,apply:()=>{}},{id:`mark`,name:`脆弱印记`,rarity:`rare`,max:3,desc:t=>`暴击标记目标 2.5 秒，期间受到伤害 +${12*(t+1)}%`,apply:()=>{}},{id:`executioner`,name:`处决协议`,rarity:`epic`,max:1,desc:()=>`对生命低于 30% 的敌人造成 +45% 伤害`,apply:()=>{}},{id:`vampire`,name:`相位虹吸`,rarity:`common`,max:3,desc:()=>`完美闪避回复 5 点生命`,apply:()=>{}},{id:`ricochet`,name:`折射弹道`,rarity:`rare`,max:2,desc:()=>`弹反弹体额外穿透 2 个目标`,apply:()=>{}},{id:`apex`,name:`律动增幅`,rarity:`epic`,max:1,desc:()=>`连击律动延长 1.5 秒，额外回复生命`,apply:()=>{}},{id:`swift`,name:`疾行伺服`,rarity:`common`,max:3,desc:()=>`移动速度 +6%`,apply:t=>t.st.speed*=1.06},{id:`magnet`,name:`拾取线圈`,rarity:`common`,max:2,desc:()=>`拾取范围 +2.5 米，能量获取 +10%`,apply:t=>{t.st.magnet+=2.5,t.st.xpMul*=1.1}},{id:`armorcore`,name:`装甲核心`,rarity:`common`,max:3,desc:()=>`受到的伤害 -6%`,apply:t=>t.st.damageReduction=Math.min(.42,t.st.damageReduction+.06)},{id:`reach`,name:`长距刃场`,rarity:`rare`,max:3,desc:()=>`斩击范围 +12%`,apply:t=>t.st.rangeMul+=.12},{id:`dashblast`,name:`相位爆裂`,rarity:`rare`,max:2,desc:()=>`闪避结束时在落点引发范围爆炸`,apply:()=>{}},{id:`reaper`,name:`精英收割`,rarity:`epic`,max:2,desc:()=>`击杀精英或标记目标回复 6 生命并缩短跃击冷却`,apply:()=>{}},{id:`reflectburst`,name:`折射爆裂`,rarity:`rare`,max:2,desc:()=>`弹反弹体命中时引发小型爆炸`,apply:()=>{}},{id:`loop`,name:`超载循环`,rarity:`epic`,max:1,desc:()=>`裂隙超载持续时间 +2 秒`,apply:()=>{}},{id:`rail`,name:`贯星轨道`,rarity:`rare`,max:2,desc:()=>`裂空射击伤害 +15%，穿透 +1`,apply:()=>{}},{id:`volley`,name:`三段齐射`,rarity:`rare`,max:2,desc:t=>t===0?`每第 6 发裂空射击变为三连扇形`:`每第 4 发触发三连扇形，伤害 +20%`,apply:()=>{}},{id:`marksman`,name:`稳定枪架`,rarity:`common`,max:3,desc:()=>`裂空射击速度 +10%，射程 +8%`,apply:()=>{}},{id:`siphonround`,name:`汲能弹头`,rarity:`common`,max:3,desc:()=>`裂空射击命中回复 0.7 生命`,apply:()=>{}}],lu={id:`restore`,name:`应急修复`,rarity:`common`,max:1/0,desc:()=>`立即回复 50 生命`,apply:t=>t.hp=Math.min(t.maxHp,t.hp+50)},uu=Object.fromEntries([...cu,lu].map(t=>[t.id,t]));function du(t,n,r=3,i=`common`){let a=su[i].rank,o=t=>n.upgrades[t.id]||0,s=cu.filter(t=>o(t)<t.max&&su[t.rarity].rank>=a);s.length<r&&(s=s.concat(cu.filter(t=>o(t)<t.max&&!s.includes(t))));let c=[];for(;c.length<r&&s.length;){let n=t.weighted(s,t=>su[t.rarity].weight);c.push(n),s=s.filter(t=>t!==n)}for(;c.length<r;)c.push(lu);if(n.level>=6&&!c.some(t=>t.id!==`restore`&&su[t.rarity].rank>0)){let n=cu.filter(t=>su[t.rarity].rank>0&&o(t)<t.max&&!c.includes(t));n.length&&(c[Math.min(1,c.length-1)]=t.weighted(n,t=>su[t.rarity].weight))}return c.map(t=>({id:t.id,name:t.name,rarity:t.rarity,rarityLabel:su[t.rarity].label,desc:t.desc(o(t)),stacks:o(t),max:t.max}))}function fu(t,n){let r=uu[n];if(!r)return;let i=(t.upgrades[n]||0)+1;n!==`restore`&&(t.upgrades[n]=i),r.apply(t,i)}var pu=[`pillar`,`pillar`,`obelisk`,`broken`],mu=class{constructor(){this.radius=21,this.obstacles=[],this.nextId=1,this.version=0}generate(t,n=null){this.obstacles.length=0;let r=n?.obstacles??t.int(9,11),i=n?.inner??6,a=0;for(;this.obstacles.length<r&&a++<900;){let n=t.range(0,Math.PI*2),r=Math.sqrt(t.range(.1,1))*16.6;if(r<i)continue;let a=t.range(.85,1.28),o=Math.sin(n)*r,s=Math.cos(n)*r;this.free(o,s,a,[{x:Gl.x,z:Gl.z,r:3.2}],3.1)&&this.obstacles.push(this.make(t,o,s,a,1))}this.version++}make(t,n,r,i,a){return{id:this.nextId++,x:n,z:r,r:i,h:a,target:1,kind:t.pick(pu),rot:t.range(0,Math.PI*2),seed:t.int(1,999999),height:t.range(3.4,6.8)}}free(t,n,r,i=[],a=3.2){if(Math.hypot(t,n)+r>this.radius-2.6)return!1;for(let i of this.obstacles)if(Math.hypot(i.x-t,i.z-n)<i.r+r+a)return!1;for(let a of i)if(Math.hypot(a.x-t,a.z-n)<a.r+r)return!1;return!0}shift(t,n){let r=this.obstacles.filter(t=>t.target===1);t.shuffle(r);let i=Math.min(r.length,t.int(3,4));for(let t=0;t<i;t++)r[t].target=0;let a=0,o=0;for(;a<i&&o++<600;){let r=t.range(0,Math.PI*2),i=Math.sqrt(t.range(.08,1))*16.6;if(i<6)continue;let o=t.range(.85,1.28),s=Math.sin(r)*i,c=Math.cos(r)*i;this.free(s,c,o,n,2.9)&&(this.obstacles.push(this.make(t,s,c,o,0)),a++)}return this.version++,{sunk:i,raised:a}}update(t){for(let n=this.obstacles.length-1;n>=0;n--){let r=this.obstacles[n];r.h=r.h<r.target?Math.min(1,r.h+t*.75):Math.max(0,r.h-t*.9),r.target===0&&r.h<=0&&(this.obstacles.splice(n,1),this.version++)}}solid(t){return t.h>.4}push(t,n){let r=null;for(let i of this.obstacles){if(!this.solid(i))continue;let a=t.x-i.x,o=t.z-i.z,s=Math.hypot(a,o),c=i.r+n;s>=c||(s<1e-4?t.x=i.x+c:(t.x+=a/s*(c-s),t.z+=o/s*(c-s)),r=i)}return r}clamp(t,n){let r=Math.hypot(t.x,t.z),i=this.radius-n;return r>i&&(t.x*=i/r,t.z*=i/r,!0)}blocked(t,n,r,i,a=0){let o=r-t,s=i-n,c=o*o+s*s||1e-6;for(let r of this.obstacles){if(!this.solid(r))continue;let i=((r.x-t)*o+(r.z-n)*s)/c;i=i<0?0:i>1?1:i;let l=t+o*i-r.x,u=n+s*i-r.z,d=r.r+a;if(l*l+u*u<d*d)return!0}return!1}at(t,n,r=0){for(let i of this.obstacles)if(this.solid(i)&&Math.hypot(t-i.x,n-i.z)<i.r+r)return i;return null}point(t,n,r,i=[],a=70){let o={x:0,z:-n},s=-1/0;for(let c=0;c<a;c++){let a=t.range(0,Math.PI*2),c=t.range(n,r),l=Math.sin(a)*c,u=Math.cos(a)*c;if(this.at(l,u,1.2))continue;let d=!0,f=0;for(let t of i){let n=Math.hypot(t.x-l,t.z-u);n<t.r&&(d=!1),f+=Math.min(n,20)}if(d)return{x:l,z:u};f>s&&(s=f,o={x:l,z:u})}return o}},hu=class{constructor(){this.reset(0,0)}reset(t,n){this.id=1,this.x=t,this.z=n,this.y=0,this.vx=0,this.vz=0,this.facing=Math.PI,this.radius=Kl.radius,this.styleId=`blade`,this.styleName=`裂刃`,this.styleAtkMul=1,this.styleCritBonus=0,this.mode=`blade`,this.shotCd=0,this.shotCount=0,this.shotHeat=0,this.heatLock=0,this.maxHp=Kl.maxHp,this.hp=this.maxHp,this.alive=!0,this.state=`move`,this.stateTime=0,this.deathT=0,this.comboStep=0,this.comboTimer=0,this.atk={step:0,phase:`windup`,t:0,dirX:0,dirZ:-1,hit:new Set,lunge:0,id:0},this.dash={charges:1,max:1,recharge:0,t:0,dirX:0,dirZ:-1,perfectUsed:!1,hit:new Set,start:-10,blasted:!1},this.skill={cd:0,t:0,fromX:0,fromZ:0,toX:0,toZ:0,impacted:!1},this.invuln=0,this.dashIframes=0,this.hurtFlash=0,this.empowered=0,this.shield=0,this.barrierTimer=0,this.momentumT=0,this.staticTimer=1.2,this.buffer={attack:0,dash:0,skill:0,overdrive:0},this.overdriveEnergy=0,this.overdriveT=0,this.overdriveMax=6,this.aimX=0,this.aimZ=-1,this.aimDist=5,this.moveX=0,this.moveZ=0,this.st={dmgMul:1,attackSpeed:1,crit:Kl.crit,critMul:Kl.critMul,perfectWindow:Kl.perfectWindow,speed:Kl.speed,dashCdMul:1,skillCdMul:1,skillDmgMul:1,skillRadiusMul:1,magnet:3.8,xpMul:1,damageReduction:0,lifeOnKill:0,rangeMul:1},this.upgrades={},this.level=1,this.xp=0,this.xpNext=ou(1)}get skillCdMax(){return Kl.skillCd*this.st.skillCdMul}applyStyle(t){let n=eu(t);this.styleId=n.id,this.styleName=n.name,this.st.attackSpeed*=n.attackSpeed,this.st.dmgMul*=n.damage,this.st.rangeMul*=n.range,this.st.speed*=n.speed,this.st.dashCdMul*=n.dashCd,this.st.crit+=n.crit,this.st.damageReduction=Math.min(.42,this.st.damageReduction+n.dr),n.id===`blade`&&(this.st.perfectWindow+=.03),n.id===`tempest`&&(this.dash.max+=1,this.dash.charges+=1)}respawn(t,n,r=.55){this.x=t,this.z=n,this.y=0,this.vx=0,this.vz=0,this.hp=Math.min(this.maxHp,this.hp+this.maxHp*r),this.alive=!0,this.state=`move`,this.stateTime=0,this.comboStep=0,this.comboTimer=0,this.invuln=1.2,this.dashIframes=0,this.hurtFlash=0,this.empowered=0,this.momentumT=0,this.overdriveT=0,this.dash.charges=this.dash.max,this.dash.recharge=0,this.skill.cd=0,this.skill.t=0,this.buffer.attack=0,this.buffer.dash=0,this.buffer.skill=0,this.buffer.overdrive=0,this.atk.hit.clear(),this.dash.hit.clear()}};function gu(t,n){n.attackPressed&&(t.buffer.attack=.24),n.dashPressed&&(t.buffer.dash=.16),n.skillPressed&&(t.buffer.skill=.2),n.overdrivePressed&&(t.buffer.overdrive=.24)}function _u(t,n,r,i){let a=n-t.vx,o=r-t.vz,s=Math.hypot(a,o);s<=i||s<1e-6?(t.vx=n,t.vz=r):(t.vx+=a/s*i,t.vz+=o/s*i)}function vu(t,n,r,i){n.stateTime+=r,n.invuln=Math.max(0,n.invuln-r),n.dashIframes=Math.max(0,n.dashIframes-r),n.hurtFlash=Math.max(0,n.hurtFlash-r),n.momentumT=Math.max(0,n.momentumT-r),n.empowered=Math.max(0,n.empowered-r),n.buffer.attack=Math.max(0,n.buffer.attack-r),n.buffer.dash=Math.max(0,n.buffer.dash-r),n.buffer.skill=Math.max(0,n.buffer.skill-r),n.buffer.overdrive=Math.max(0,n.buffer.overdrive-r),n.overdriveT=Math.max(0,n.overdriveT-r),n.shotCd=Math.max(0,n.shotCd-r),n.heatLock=Math.max(0,n.heatLock-r),n.shotHeat=Math.max(0,n.shotHeat-r*(n.mode===`rift`?13:28)),n.comboTimer>0&&(n.comboTimer-=r,n.comboTimer<=0&&n.state!==`attack`&&(n.comboStep=0));let a=n.dash;if(a.charges<a.max?(a.recharge+=r/(Kl.dashCd*n.st.dashCdMul),a.recharge>=1&&(a.charges++,a.recharge=a.charges<a.max?a.recharge-1:0,t.events.emit(`dashReady`,{charges:a.charges}))):a.recharge=0,n.skill.cd>0&&(n.skill.cd=Math.max(0,n.skill.cd-r*(t.storm?2:1)),n.skill.cd===0&&t.events.emit(`skillReady`,{})),!n.alive){n.deathT+=r;let t=Math.exp(-6*r);n.vx*=t,n.vz*=t,n.x+=n.vx*r,n.z+=n.vz*r;return}i.modePressed&&(n.mode=n.mode===`rift`?`blade`:`rift`,n.buffer.attack=0,n.state===`attack`&&(n.state=`move`),t.events.emit(`modeSwitch`,{mode:n.mode}));let o=i.moveX||0,s=i.moveZ||0,c=Math.hypot(o,s);if(c>1&&(o/=c,s/=c),n.moveX=o,n.moveZ=s,i.aimX!==void 0&&i.aimZ!==void 0){let t=i.aimX-n.x,r=i.aimZ-n.z,a=Math.hypot(t,r);a>.05&&(n.aimX=t/a,n.aimZ=r/a,n.aimDist=a)}n.state===`move`?yu(t,n,r,i):n.state===`attack`?Cu(t,n,r,i):n.state===`dash`?ku(t,n,r):n.state===`skill`&&ju(t,n,r),n.state!==`skill`&&(n.x+=n.vx*r,n.z+=n.vz*r)}function yu(t,n,r,i){if(n.buffer.overdrive>0&&n.overdriveEnergy>=100)return Ou(t,n);if(n.buffer.skill>0&&n.skill.cd<=0)return Au(t,n);if(n.buffer.dash>0&&n.dash.charges>=1)return Du(t,n);if(n.mode===`rift`&&(n.buffer.attack>0||i.attackHeld))n.buffer.attack=0,n.shotCd<=0&&n.heatLock<=0&&(bu(t,n),n.shotCd=.23/(1+.1*(n.upgrades.marksman||0)));else if(n.buffer.attack>0||i.attackHeld)return n.buffer.attack=0,Su(t,n,n.comboTimer>0?n.comboStep:0);let a=n.moveX!==0||n.moveZ!==0;_u(n,n.moveX*n.st.speed,n.moveZ*n.st.speed,(a?Kl.accel:Kl.decel)*r),a&&(n.facing=Bl(n.facing,Math.atan2(n.moveX,n.moveZ),16*r))}function bu(t,n){let r=n.aimX,i=n.aimZ,a=n.upgrades.rail||0,o=n.upgrades.volley||0,s=n.upgrades.marksman||0,c=13*n.st.dmgMul*(n.styleId===`tempest`?1.08:n.styleId===`colossus`?1.18:1)*(1+.15*a+.08*s+(o>=2?.2:0)),l=29+2*s;n.shotCount++,n.shotHeat=Math.min(110,n.shotHeat+10);let u=o&&n.shotCount%(o>=2?4:6)==0?[-.14,0,.14]:[0],d=Math.atan2(r,i);for(let r of u){let i=d+r;t.spawnProjectile({team:`player`,kind:`riftShot`,x:n.x+Math.sin(i)*.55,z:n.z+Math.cos(i)*.55,y:1.25,vx:Math.sin(i)*l,vz:Math.cos(i)*l,radius:.28,size:.85,damage:c,life:.95+.08*s,pierce:1+a})}n.facing=Math.atan2(r,i),t.events.emit(`riftShot`,{x:n.x,z:n.z,dirX:r,dirZ:i}),n.shotHeat>=100&&n.heatLock<=0&&(n.heatLock=1.15,t.events.emit(`riftOverheat`,{x:n.x,z:n.z}))}function xu(t,n,r,i,a,o){let s=null,c=1/0,l=(t,l,u)=>{let d=t-n.x,f=l-n.z,p=Math.hypot(d,f);if(p-u>a||p<.001)return;let m=Math.acos(Y((d*r+f*i)/p,-1,1));if(m>o)return;let h=p*.6+m*3.2;h<c&&(c=h,s={dx:d/p,dz:f/p,dist:p,radius:u})};for(let n of t.enemies)!n.dead&&n.spawnT<=0&&l(n.x,n.z,n.radius);return t.boss&&t.boss.targetable&&l(t.boss.x,t.boss.z,t.boss.radius),t.cache&&l(t.cache.x,t.cache.z,t.cache.radius),s}function Su(t,n,r){let i=ql[r];n.state=`attack`,n.stateTime=0;let a=n.atk;a.step=r,a.t=0,a.phase=`windup`,a.hit.clear(),a.id++;let o=n.aimX,s=n.aimZ,c=i.lunge*.26,l=xu(t,n,o,s,5.6,.95);l&&(o=l.dx,s=l.dz,c=Y((l.dist-l.radius-n.radius)*5.5,0,i.lunge)),a.dirX=o,a.dirZ=s,a.lunge=c,n.facing=Math.atan2(o,s),n.comboStep=r,t.events.emit(`attackStart`,{step:r,x:n.x,z:n.z,dirX:o,dirZ:s,facing:n.facing,speed:n.st.attackSpeed})}function Cu(t,n,r,i){let a=n.atk,o=ql[a.step];a.t+=r*n.st.attackSpeed*(n.styleAtkMul||1)*(n.momentumT>0?1.22:1)*(t.overdrive?1.35:1)*(n.overdriveT>0?1.3:1);let s=o.windup,c=o.active,l=o.recover,u=Kl.attackSlow*n.st.speed,d=n.moveX*u,f=n.moveZ*u;a.t<s+c&&(d+=a.dirX*a.lunge,f+=a.dirZ*a.lunge),_u(n,d,f,95*r);let p=a.phase;if(a.phase=a.t<s?`windup`:a.t<s+c?`active`:`recover`,p===`windup`&&a.phase!==`windup`&&(t.events.emit(`attackActive`,{step:a.step,x:n.x,z:n.z,dirX:a.dirX,dirZ:a.dirZ}),a.step===2)){if(Eu(t,n),n.styleId===`colossus`)t.spawnHazard({kind:`blast`,style:`colossus`,x:n.x+a.dirX*1.5,z:n.z+a.dirZ*1.5,radius:3.4,delay:.12,damage:0,enemyDamage:34*n.st.dmgMul,hitsPlayer:!1,enemyHit:!0,hitsBoss:!0,fromPlayer:!0,kb:10}),t.events.emit(`colossusImpact`,{x:n.x,z:n.z});else if(n.styleId===`tempest`){let r=Math.atan2(a.dirX,a.dirZ);for(let i of[-.18,.18]){let a=r+i;t.spawnProjectile({team:`player`,kind:`styleWave`,x:n.x+Math.sin(a)*.7,z:n.z+Math.cos(a)*.7,y:1.05,vx:Math.sin(a)*23,vz:Math.cos(a)*23,radius:.75,size:.9,damage:22*n.st.dmgMul,life:.72,pierce:4})}t.events.emit(`tempestWave`,{x:n.x,z:n.z,facing:n.facing})}}if((a.phase===`active`||p!==`recover`&&a.phase===`recover`)&&Tu(t,n,o),n.buffer.overdrive>0&&n.overdriveEnergy>=100)return Ou(t,n);if(n.buffer.dash>0&&n.dash.charges>=1)return Du(t,n);if(n.buffer.skill>0&&n.skill.cd<=0)return Au(t,n);if(a.phase===`recover`){if((n.buffer.attack>0||i.attackHeld)&&a.step<2&&a.t>=s+c+l*.42)return n.buffer.attack=0,Su(t,n,a.step+1);a.t>=s+c+l&&(n.state=`move`,n.stateTime=0,n.comboStep=a.step<2?a.step+1:0,n.comboTimer=a.step<2?Jl:0)}}function wu(t,n,r,i,a,o,s){let c=r-t.x,l=i-t.z,u=Math.hypot(c,l);return u-a>o?!1:s>=Math.PI-.001||u<.001||Math.acos(Y((c*n.dirX+l*n.dirZ)/u,-1,1))<=s+Math.atan2(a,u)}function Tu(t,n,r){let i=n.atk,a=r.range*n.st.rangeMul,o=r.arc>=360?Math.PI:r.arc*Math.PI/360,s=0,c=!1,l=()=>{let r=n.empowered>0||t.rng.chance((n.st.crit+(n.styleCritBonus||0))*(n.momentumT>0?1.5:1));return r&&(c=!0),r};for(let c of t.enemies){if(c.dead||c.spawnT>0||i.hit.has(c.id)||!wu(n,i,c.x,c.z,c.radius,a,o))continue;i.hit.add(c.id);let u=l(),d=r.dmg*n.st.dmgMul*(u?n.st.critMul:1)*(n.overdriveT>0?1.3:1)*t.rng.range(.92,1.08),f=c.x-n.x,p=c.z-n.z,m=Math.hypot(f,p)||1;t.hitEnemy(c,d,{source:`melee`,step:i.step,crit:u,dirX:f/m,dirZ:p/m,kb:r.kb,stagger:r.stagger}),s++}let u=t.boss;if(u&&u.targetable&&!i.hit.has(u.id)&&wu(n,i,u.x,u.z,u.radius,a,o)){i.hit.add(u.id);let a=l(),o=r.dmg*n.st.dmgMul*(a?n.st.critMul:1)*(n.overdriveT>0?1.3:1)*t.rng.range(.92,1.08),c=u.x-n.x,d=u.z-n.z,f=Math.hypot(c,d)||1;t.hitBoss(o,{source:`melee`,crit:a,dirX:c/f,dirZ:d/f,step:i.step}),s++}let d=t.cache;d&&!i.hit.has(d.id)&&wu(n,i,d.x,d.z,d.radius,a,o)&&(i.hit.add(d.id),t.hitCache(),s++);for(let r of t.projectiles)if(!(r.dead||r.team!==`enemy`)&&wu(n,i,r.x,r.z,r.radius+.3,a+.3,o)){let i=Math.hypot(r.vx,r.vz)||12,a=n.upgrades.reflect||0;r.team=`player`,r.kind=`reflected`,r.damage=Math.max(18,(r.damage||10)*1.9)*(1+.6*a)*n.st.dmgMul,r.vx=-r.vx/i*24,r.vz=-r.vz/i*24,r.hit.clear(),r.radius=Math.max(.36,r.radius),r.pierce=1+2*(n.upgrades.ricochet||0),r.life=Math.max(r.life,1.2),r.homing=0,a&&n.dash.charges<n.dash.max&&n.dash.charges++,t.events.emit(`reflect`,{x:r.x,y:r.y,z:r.z,dirX:r.vx/24,dirZ:r.vz/24})}s>0&&(t.hitstop(r.stop*(c?1.35:1)),c&&n.empowered>0&&(n.empowered=0))}function Eu(t,n){let r=n.upgrades.bladewave||0;if(!r)return;let i=r>=3?[-.34,0,.34]:[0],a=26*(r>=2?1.5:1)*n.st.dmgMul,o=r>=2?1.35:1,s=Math.atan2(n.atk.dirX,n.atk.dirZ);for(let r of i){let i=s+r;t.spawnProjectile({team:`player`,kind:`wave`,x:n.x+Math.sin(i)*.8,z:n.z+Math.cos(i)*.8,y:1.05,vx:Math.sin(i)*18,vz:Math.cos(i)*18,radius:1*o,size:o,damage:a,life:.75,pierce:99})}}function Du(t,n){n.buffer.dash=0;let r=n.dash;r.charges--;let i=n.moveX,a=n.moveZ;i*i+a*a<.01&&(i=n.aimX,a=n.aimZ);let o=Math.hypot(i,a)||1;i/=o,a/=o,r.dirX=i,r.dirZ=a,r.t=0,r.start=t.time,r.perfectUsed=!1,r.blasted=!1,r.hit.clear(),n.state=`dash`,n.stateTime=0,n.dashIframes=Kl.dashIframes,n.facing=Math.atan2(i,a),n.comboStep=0,n.comboTimer=0,t.events.emit(`dash`,{x:n.x,z:n.z,dirX:i,dirZ:a})}function Ou(t,n){n.buffer.overdrive=0,n.overdriveEnergy=0,n.overdriveMax=6+(n.upgrades.loop?2:0),n.overdriveT=n.overdriveMax,n.invuln=Math.max(n.invuln,.55);for(let r of t.projectiles)!r.dead&&r.team===`enemy`&&Math.hypot(r.x-n.x,r.z-n.z)<7&&(r.dead=!0,t.events.emit(`deflect`,{x:r.x,y:r.y,z:r.z}));for(let r of t.enemies){if(r.dead||r.spawnT>0)continue;let i=r.x-n.x,a=r.z-n.z,o=Math.hypot(i,a);o<5.2&&t.hitEnemy(r,42*n.st.dmgMul,{source:`overdrive`,dirX:o>.001?i/o:0,dirZ:o>.001?a/o:1,kb:13,stun:.9,noProc:!0})}t.slowmo(.42,.3),t.events.emit(`overdriveStart`,{x:n.x,z:n.z})}function ku(t,n,r){let i=n.dash;i.t+=r;let a=i.t/Kl.dashTime,o=Kl.dashSpeed*(a<.72?1:Ll(1,.4,Y((a-.72)/.28,0,1)));n.vx=i.dirX*o,n.vz=i.dirZ*o;let s=n.upgrades.afterimage||0;if(s>0){let r=30*(s>=2?1.6:1)*n.st.dmgMul;for(let a of t.enemies)a.dead||a.spawnT>0||i.hit.has(a.id)||Math.hypot(a.x-n.x,a.z-n.z)<a.radius+1.05&&(i.hit.add(a.id),t.hitEnemy(a,r,{source:`afterimage`,dirX:i.dirZ,dirZ:-i.dirX,kb:4,stagger:.3,stun:s>=2?.9:0,noProc:!0}));let a=t.boss;a&&a.targetable&&!i.hit.has(a.id)&&Math.hypot(a.x-n.x,a.z-n.z)<a.radius+1.05&&(i.hit.add(a.id),t.hitBoss(r,{source:`afterimage`}))}i.t>=Kl.dashTime&&(!i.blasted&&n.upgrades.dashblast&&(i.blasted=!0,t.spawnHazard({kind:`blast`,style:`phase`,x:n.x,z:n.z,radius:2.2+.45*n.upgrades.dashblast,delay:.03,damage:0,enemyDamage:(16+10*n.upgrades.dashblast)*n.st.dmgMul,hitsPlayer:!1,enemyHit:!0,fromPlayer:!0,kb:5}),t.events.emit(`dashBlast`,{x:n.x,z:n.z})),n.state=`move`,n.stateTime=0,n.vx=i.dirX*n.st.speed,n.vz=i.dirZ*n.st.speed)}function Au(t,n){n.buffer.skill=0;let r=n.skill,i=Y(n.aimDist,0,Kl.skillRange),a={x:n.x+n.aimX*i,z:n.z+n.aimZ*i};t.arena.clamp(a,1),t.arena.push(a,n.radius+.15);let o=t.boss;if(o&&!o.dead&&o.state!==`intro`){let t=a.x-o.x,r=a.z-o.z,i=Math.hypot(t,r),s=o.radius+n.radius+.3;i<s&&(a.x=o.x+(i>.001?t/i*s:s),a.z=o.z+(i>.001?r/i*s:0))}r.fromX=n.x,r.fromZ=n.z,r.toX=a.x,r.toZ=a.z,r.t=0,r.impacted=!1,r.cd=n.skillCdMax,n.state=`skill`,n.stateTime=0,n.vx=0,n.vz=0;let s=r.toX-r.fromX,c=r.toZ-r.fromZ;Math.hypot(s,c)>.2&&(n.facing=Math.atan2(s,c)),n.comboStep=0,n.comboTimer=0,t.events.emit(`skillStart`,{x:n.x,z:n.z,toX:r.toX,toZ:r.toZ})}function ju(t,n,r){let i=n.skill;i.t+=r;let a=Kl.skillAir;if(i.t<a){let t=Hl(i.t/a);n.x=Ll(i.fromX,i.toX,t),n.z=Ll(i.fromZ,i.toZ,t),n.y=Math.sin(Math.min(1,i.t/a*1.12)*Math.PI)*2.6}else i.impacted?i.t>=a+.22&&(n.state=`move`,n.stateTime=0,n.y=0):(i.impacted=!0,n.x=i.toX,n.z=i.toZ,n.y=0,Mu(t,n))}function Mu(t,n){let r=Kl.skillRadius*n.st.skillRadiusMul,i=72*n.st.skillDmgMul*n.st.dmgMul*(n.overdriveT>0?1.3:1);for(let a of t.enemies){if(a.dead||a.spawnT>0)continue;let o=a.x-n.x,s=a.z-n.z,c=Math.hypot(o,s);if(c-a.radius>r)continue;let l=1-.35*Y(c/r,0,1);t.hitEnemy(a,i*l,{source:`skill`,dirX:c>.001?o/c:0,dirZ:c>.001?s/c:1,kb:15,stun:1.1,shieldBreak:!0,noProc:!0})}let a=t.boss;a&&a.targetable&&Math.hypot(a.x-n.x,a.z-n.z)-a.radius<=r&&t.hitBoss(i,{source:`skill`}),t.cache&&Math.hypot(t.cache.x-n.x,t.cache.z-n.z)<=r+t.cache.radius&&t.hitCache();for(let i of t.projectiles)!i.dead&&i.team===`enemy`&&Math.hypot(i.x-n.x,i.z-n.z)<r&&(i.dead=!0,t.events.emit(`deflect`,{x:i.x,y:i.y,z:i.z}));if(t.hitstop(.11),t.events.emit(`skillImpact`,{x:n.x,z:n.z,radius:r}),n.upgrades.aftershock)for(let a=0;a<2;a++)t.spawnHazard({kind:`blast`,style:`aftershock`,x:n.x,z:n.z,radius:r*(.8+a*.15),delay:.38+a*.36,damage:0,enemyDamage:i*.42,hitsPlayer:!1,enemyHit:!0,fromPlayer:!0})}var Nu={hp:4.5,size:1.35,dmg:1.3,speed:1.12,xp:6},Pu={hound:`chase`,sentinel:`move`,weaver:`orbit`,splitter:`advance`,bulwark:`advance`,mite:`rush`,wraith:`flee`},Fu=[{id:`volatile`,name:`爆裂`,label:`爆裂`},{id:`swift`,name:`迅捷`,label:`迅捷`},{id:`aegis`,name:`壁垒`,label:`壁垒`}];function Iu(t,n,r,i,a={}){let o=Yl[n],s=!!a.elite,c=s?t.rng.pick(Fu):null,l=s&&Xl[n]||o.name,u=(a.hpScale??1)*(s?Nu.hp:1),d=t.player;return{id:t.nextId(),type:n,elite:s,name:c?`${l} · ${c.name}`:l,affix:c,x:r,z:i,y:n===`sentinel`||n===`weaver`?1.7:0,vx:0,vz:0,facing:Math.atan2(d.x-r,d.z-i),radius:o.radius*(s?Nu.size:1),mass:o.mass*(s?2:1),hp:o.hp*u*(a.hpAnomaly||1)*(t.difficulty?.hp||1),maxHp:o.hp*u*(a.hpAnomaly||1)*(t.difficulty?.hp||1),speed:o.speed*(s?Nu.speed:1)*(c?.id===`swift`?1.3:1)*(a.speedAnomaly||1),damage:o.dmg*(s?Nu.dmg:1)*(t.depthDamageMul||1)*(a.damageAnomaly||1),kbResist:s?Math.min(.92,o.kb+.5):o.kb,xp:o.xp*(s?Nu.xp:1)*(t.depthXpMul||1)*(a.xpAnomaly||1)*(t.difficulty?.xp||1),height:o.height*(s?Nu.size:1),state:`spawn`,stateTime:0,spawnT:a.spawnDelay??.9,flash:0,blockFlash:0,stun:0,staggerT:0,shieldBreak:0,guardMax:n===`bulwark`?s?170:120:0,guard:n===`bulwark`?s?170:120:0,guardRegen:n===`bulwark`?s?9:12:0,guardWarned:!1,markT:0,markPower:0,cd:t.rng.range(.5,1.4),dead:!1,exploded:!1,escaped:!1,tag:a.tag||null,dirX:0,dirZ:1,strafe:t.rng.sign(),strafeT:t.rng.range(1.5,3),flank:t.rng.sign(),seq:0,hitPlayer:!1,chargeDist:0,life:0,hazardId:0,windup:0,blastPlayer:!1,affixHardened:!1}}function Lu(t,n){t.state=n,t.stateTime=0}function Ru(t){return t.type===`hound`?t.state!==`charge`:t.type===`mite`?t.state!==`fuse`:t.type===`sentinel`||t.type===`weaver`||t.type===`splitter`}function zu(t,n,r){Ru(n)&&(n.staggerT=Math.max(n.staggerT,r*(n.elite?.4:1)),n.type===`hound`&&n.state===`windup`?(Lu(n,`chase`),n.cd=.6):(n.type===`sentinel`||n.type===`weaver`)&&n.state===`aim`&&(Lu(n,`move`),n.cd=.9))}function Bu(t,n,r){n.type!==`wraith`&&(n.stun=Math.max(n.stun,r),n.hazardId&&(t.cancelHazard(n.hazardId),n.hazardId=0),n.seq=0,(n.type!==`mite`||n.state!==`fuse`)&&Lu(n,Pu[n.type]),n.cd=Math.max(n.cd,.6))}function Vu(t,n,r){let i=Math.exp(-r*n);t.vx*=i,t.vz*=i}function Hu(t,n,r,i,a){let o=n-t.vx,s=r-t.vz,c=Math.hypot(o,s),l=i*a;c<=l||c<1e-6?(t.vx=n,t.vz=r):(t.vx+=o/c*l,t.vz+=s/c*l)}function Uu(t,n,r){n.flash=Math.max(0,n.flash-r),n.blockFlash=Math.max(0,n.blockFlash-r),n.shieldBreak=Math.max(0,n.shieldBreak-r),n.guardMax&&(n.shieldBreak<=0&&n.guard<n.guardMax&&(n.guard=Math.min(n.guardMax,n.guard+n.guardRegen*r)),n.guard/n.guardMax>.4&&(n.guardWarned=!1)),n.markT=Math.max(0,n.markT-r),n.markT<=0&&(n.markPower=0),n.life+=r,n.spawnT>0?(n.spawnT-=r,n.spawnT<=0&&(n.spawnT=0,Lu(n,Pu[n.type]),t.events.emit(`enemyActive`,{id:n.id,type:n.type}))):(n.stateTime+=r,n.affix?.id===`aegis`&&!n.affixHardened&&n.hp<=n.maxHp*.55&&(n.affixHardened=!0,n.kbResist=Math.min(.95,n.kbResist+.4),t.events.emit(`affixProc`,{id:n.id,x:n.x,z:n.z,y:n.y,affix:`aegis`})),(n.type===`sentinel`||n.type===`weaver`)&&(n.y=1.7+Math.sin(n.life*2.2+n.id)*.18),n.type===`wraith`&&(n.y=.35+Math.sin(n.life*3.1)*.15),n.stun>0?(n.stun-=r,Vu(n,r,7)):n.staggerT>0?(n.staggerT-=r,Vu(n,r,7)):n.type===`hound`?Ku(t,n,r):n.type===`sentinel`?qu(t,n,r):n.type===`weaver`?Ju(t,n,r):n.type===`splitter`?Yu(t,n,r):n.type===`bulwark`?Xu(t,n,r):n.type===`mite`?Qu(t,n,r):n.type===`wraith`&&$u(t,n,r),n.dead||(n.x+=n.vx*r,n.z+=n.vz*r))}function Wu(t,n,r){let i=0;for(let a of t.enemies)a.dead||a.id===n.id||a.type===n.type&&r.includes(a.state)&&i++;return i}function Gu(t,n){let r=t.player,i=r.x-n.x,a=r.z-n.z,o=Math.hypot(i,a)||.001;return{p:r,dx:i,dz:a,d:o,ux:i/o,uz:a/o}}function Ku(t,n,r){let{p:i,d:a,ux:o,uz:s}=Gu(t,n);switch(n.state){case`chase`:{n.cd-=r;let c=o,l=s;if(a>3.5){let t=Y((a-3.5)/6,0,.55);c+=-s*n.flank*t,l+=o*n.flank*t;let r=Math.hypot(c,l);c/=r,l/=r}let u=n.speed*(i.alive?1:.35);Hu(n,c*u,l*u,24,r),Math.hypot(n.vx,n.vz)>.3&&(n.facing=Bl(n.facing,Math.atan2(n.vx,n.vz),9*r));let d=Wu(t,n,[`windup`,`charge`])>=(n.elite?3:2);i.alive&&n.cd<=0&&a<8.5&&!d&&!t.arena.blocked(n.x,n.z,i.x,i.z,.35)&&(n.state=`windup`,n.stateTime=0,n.windup=n.elite?.48:.62,n.dirX=o,n.dirZ=s,n.facing=Math.atan2(o,s),t.events.emit(`houndWindup`,{id:n.id,x:n.x,z:n.z,elite:n.elite,dur:n.windup}));break}case`windup`:Vu(n,r,10),n.stateTime<n.windup*.72&&(n.facing=Bl(n.facing,Math.atan2(o,s),10*r),n.dirX=Math.sin(n.facing),n.dirZ=Math.cos(n.facing)),n.stateTime>=n.windup&&(Lu(n,`charge`),n.chargeDist=0,n.hitPlayer=!1,t.events.emit(`houndCharge`,{id:n.id,x:n.x,z:n.z,dirX:n.dirX,dirZ:n.dirZ,elite:n.elite}));break;case`charge`:{let o=n.elite?22:19;if(n.vx=n.dirX*o,n.vz=n.dirZ*o,n.chargeDist+=o*r,!n.hitPlayer&&i.alive&&a<n.radius+i.radius+.25){n.hitPlayer=!0;let r=t.hurtPlayer(n.damage,n.x,n.z,`charge`);if(r===`hit`||r===`blocked`){n.vx*=.2,n.vz*=.2,Lu(n,`recover`);break}}(n.chargeDist>=10.5||n.stateTime>.75)&&Lu(n,`recover`);break}case`recover`:Vu(n,r,6),n.elite&&n.seq<2&&n.stateTime>.22&&i.alive?(n.seq++,n.state=`windup`,n.stateTime=0,n.windup=.34,n.dirX=o,n.dirZ=s,t.events.emit(`houndWindup`,{id:n.id,x:n.x,z:n.z,elite:!0,dur:.34})):n.stateTime>=.62&&(n.seq=0,Lu(n,`chase`),n.cd=t.rng.range(1.1,1.9));break;default:Lu(n,`chase`)}}function qu(t,n,r){let{p:i,dx:a,dz:o,d:s,ux:c,uz:l}=Gu(t,n);if(n.state===`aim`){if(Hu(n,0,0,10,r),n.facing=Bl(n.facing,Math.atan2(a,o),8*r),n.stateTime>=n.windup){let r=11.5,a=s/r,o=i.x+i.vx*a*.45,c=i.z+i.vz*a*.45,l=Math.atan2(o-n.x,c-n.z);for(let i of n.elite?[-.5,-.25,0,.25,.5]:[0]){let a=l+i;t.spawnProjectile({team:`enemy`,kind:`orb`,x:n.x+Math.sin(a)*.6,z:n.z+Math.cos(a)*.6,y:n.y,vx:Math.sin(a)*r,vz:Math.cos(a)*r,radius:.32,damage:n.damage,life:3.2})}n.elite&&n.seq++%2==1&&t.spawnProjectile({team:`enemy`,kind:`homing`,x:n.x,z:n.z,y:n.y,vx:Math.sin(l)*6.5,vz:Math.cos(l)*6.5,radius:.42,damage:12,life:5,homing:2.2}),t.events.emit(`enemyShoot`,{id:n.id,x:n.x,z:n.z,y:n.y,elite:n.elite,angle:l}),Lu(n,`move`),n.cd=n.elite?t.rng.range(1.5,1.9):t.rng.range(2.1,2.9)}return}n.cd-=r,n.strafeT-=r,n.strafeT<=0&&(n.strafe*=-1,n.strafeT=t.rng.range(1.6,3.2));let u=Y((s-(n.elite?10.5:9.5))/3,-1,1);s<5&&(u=-1.4);let d=c*u+-l*n.strafe*.65,f=l*u+c*n.strafe*.65,p=Math.hypot(n.x,n.z);p>t.arena.radius-3.2&&(d-=n.x/p*1.3,f-=n.z/p*1.3);let m=Math.hypot(d,f);m>1&&(d/=m,f/=m),Hu(n,d*n.speed,f*n.speed,14,r),n.facing=Bl(n.facing,Math.atan2(a,o),7*r);let h=Wu(t,n,[`aim`])>=2;i.alive&&n.cd<=0&&s<17&&!h&&!t.arena.blocked(n.x,n.z,i.x,i.z,.2)&&(n.state=`aim`,n.stateTime=0,n.windup=n.elite?.5:.6,t.events.emit(`sentinelCharge`,{id:n.id,x:n.x,z:n.z,y:n.y,elite:n.elite,dur:n.windup}))}function Ju(t,n,r){let{p:i,dx:a,dz:o,d:s,ux:c,uz:l}=Gu(t,n);if(n.state===`aim`){if(Hu(n,0,0,11,r),n.facing=Bl(n.facing,Math.atan2(a,o),6*r),n.stateTime>=n.windup){let r=.75,a=i.x+i.vx*r,o=i.z+i.vz*r;for(let r=0;r<3;r++){let i=r-1,s={x:a-l*i*2.5+c*Math.abs(i)*.6,z:o+c*i*2.5+l*Math.abs(i)*.6};t.arena.clamp(s,1),t.spawnHazard({kind:`circle`,style:`weave`,x:s.x,z:s.z,radius:i===0?1.6:1.25,delay:1.02+r*.09,damage:n.damage,hitsPlayer:!0,ownerId:n.id})}t.events.emit(`weaverCast`,{id:n.id,x:n.x,z:n.z,y:n.y}),Lu(n,`orbit`),n.cd=t.rng.range(3.1,4.2)}return}n.cd-=r,n.strafeT-=r,n.strafeT<=0&&(n.strafe*=-1,n.strafeT=t.rng.range(2,3.4));let u=Y((s-12)/3.5,-1,1);s<6.5&&(u=-1.5);let d=c*u-l*n.strafe*.8,f=l*u+c*n.strafe*.8,p=Math.hypot(n.x,n.z);p>t.arena.radius-3.5&&(d-=n.x/p*1.4,f-=n.z/p*1.4);let m=Math.hypot(d,f);m>1&&(d/=m,f/=m),Hu(n,d*n.speed,f*n.speed,12,r),n.facing=Bl(n.facing,Math.atan2(a,o),5*r);let h=Wu(t,n,[`aim`]);i.alive&&n.cd<=0&&s<19&&h<1&&!t.arena.blocked(n.x,n.z,i.x,i.z,.2)&&(n.state=`aim`,n.stateTime=0,n.windup=n.elite?.58:.78,t.events.emit(`weaverCharge`,{id:n.id,x:n.x,z:n.z,y:n.y,dur:n.windup}))}function Yu(t,n,r){let{p:i,dx:a,dz:o,d:s}=Gu(t,n);switch(n.state){case`advance`:{n.cd-=r;let c=Math.atan2(a,o);n.facing=Bl(n.facing,c,2.4*r);let l=n.speed*+(s>2.5);Hu(n,Math.sin(n.facing)*l,Math.cos(n.facing)*l,6,r),i.alive&&n.cd<=0&&s<4.2&&(n.state=`windup`,n.stateTime=0,n.windup=n.elite?.72:.95,t.spawnHazard({kind:`circle`,style:`splitterSlam`,x:n.x,z:n.z,radius:4.1,delay:n.windup,damage:n.damage,hitsPlayer:!0,ownerId:n.id}),t.events.emit(`splitterWindup`,{id:n.id,x:n.x,z:n.z,dur:n.windup,elite:n.elite}));break}case`windup`:Hu(n,0,0,12,r),n.stateTime>=n.windup&&(Lu(n,`slam`),t.events.emit(`splitterSlam`,{id:n.id,x:n.x,z:n.z}));break;case`slam`:Hu(n,0,0,12,r),n.stateTime>=.24&&Lu(n,`recover`);break;case`recover`:Hu(n,0,0,10,r),n.stateTime>=1.1&&(Lu(n,`advance`),n.cd=t.rng.range(1.8,2.7));break;default:Lu(n,`advance`)}}function Xu(t,n,r){let{p:i,dx:a,dz:o,d:s}=Gu(t,n),c=n.elite?2.1:1.7;switch(n.state){case`advance`:{n.cd-=r;let l=Math.atan2(a,o);n.facing=Bl(n.facing,l,c*r);let u=Math.cos(zl(n.facing,l)),d=n.speed*Y(u,.2,1)*+(s>2.2);Hu(n,Math.sin(n.facing)*d,Math.cos(n.facing)*d,8,r),i.alive&&n.cd<=0&&s<3.8&&Zu(t,n,1);break}case`windup`:Hu(n,0,0,12,r),n.stateTime>=n.windup&&(Lu(n,`slam`),n.hazardId=0,t.events.emit(`bulwarkSlam`,{id:n.id,x:n.x,z:n.z,elite:n.elite}));break;case`slam`:if(Hu(n,0,0,12,r),n.elite&&n.seq===0&&n.stateTime>.18){n.seq=1,n.facing=Math.atan2(a,o),Zu(t,n,2);break}n.stateTime>=.18&&Lu(n,`recover`);break;case`recover`:Hu(n,0,0,12,r),n.stateTime>=1.05&&(Lu(n,`advance`),n.cd=t.rng.range(1.3,2),n.seq=0);break;default:Lu(n,`advance`)}}function Zu(t,n,r){n.state=`windup`,n.stateTime=0;let i=Math.sin(n.facing),a=Math.cos(n.facing);n.windup=r===2?.7:n.elite?.8:.95,n.hazardId=t.spawnHazard({kind:`circle`,style:`slam`,x:n.x+i*1.4,z:n.z+a*1.4,radius:r===2?4.6:3.5,delay:n.windup,damage:n.damage,hitsPlayer:!0,ownerId:n.id}).id,t.events.emit(`bulwarkWindup`,{id:n.id,x:n.x,z:n.z,elite:n.elite,dur:n.windup})}function Qu(t,n,r){let{p:i,dx:a,dz:o,d:s}=Gu(t,n);if(n.state===`fuse`){Vu(n,r,9),n.stateTime>=.62&&(n.dead=!0,n.exploded=!0,t.spawnHazard({kind:`blast`,style:`mite`,x:n.x,z:n.z,radius:2.6,delay:0,damage:n.damage,enemyDamage:20,hitsPlayer:!0,enemyHit:!0,ownerId:n.id}),t.events.emit(`miteExplode`,{id:n.id,x:n.x,z:n.z}));return}let c=Math.atan2(a,o)+Math.sin(n.life*7+n.id*1.7)*.55*Y(s/6,0,1),l=n.speed*(i.alive?1:.3);Hu(n,Math.sin(c)*l,Math.cos(c)*l,30,r),Math.hypot(n.vx,n.vz)>.3&&(n.facing=Bl(n.facing,Math.atan2(n.vx,n.vz),14*r));let u=Wu(t,n,[`fuse`])>=2;i.alive&&s<2.3&&!u&&(Lu(n,`fuse`),t.events.emit(`miteFuse`,{id:n.id,x:n.x,z:n.z}))}function $u(t,n,r){let{p:i,d:a,ux:o,uz:s}=Gu(t,n);n.cd-=r;let c=-o+Math.sin(n.life*1.7)*.4,l=-s+Math.cos(n.life*1.3)*.4,u=Math.hypot(n.x,n.z);if(u>t.arena.radius-4.5){let t=n.x/u,r=n.z/u,i=-r,a=t,o=i*c+a*l>=0?1:-1;c=i*o-t*.6,l=a*o-r*.6}let d=Math.hypot(c,l)||1;if(Hu(n,c/d*n.speed,l/d*n.speed,16,r),n.facing=Bl(n.facing,Math.atan2(n.vx,n.vz),8*r),(a<2.6&&n.cd<=0||n.stateTime>4.2)&&i.alive){let r=t.arena.point(t.rng,4,t.arena.radius-4,[{x:i.x,z:i.z,r:9}]);t.events.emit(`wraithBlink`,{id:n.id,fromX:n.x,fromZ:n.z,toX:r.x,toZ:r.z}),n.x=r.x,n.z=r.z,n.vx=0,n.vz=0,n.cd=1.6,n.stateTime=0}n.life>18&&(n.dead=!0,n.escaped=!0,t.events.emit(`wraithEscape`,{id:n.id,x:n.x,z:n.z}))}var ed={slam:[1.1,.9],beamCharge:[1.3,1.05],beamFire:[1.8,2.3],sweep:[1.9,2.6]},td=class{constructor(t){this.id=t.nextId(),this.type=`boss`,this.name=Zl.name,this.x=0,this.z=0,this.y=-9,this.yTarget=-9,this.yLambda=4,this.vx=0,this.vz=0,this.radius=Zl.radius,this.maxHp=Zl.hp*(t.depthHpMul||1)*(t.difficulty?.hp||1),this.hp=this.maxHp,this.phase=1,this.state=`intro`,this.stateTime=0,this.life=0,this.facing=0,this.flash=0,this.dead=!1,this.invuln=!0,this.hover=2.8,this.last=null,this.count=0,this.summonCd=6,this.enraged=!1,this.orbit=t.rng.sign(),this.atk={}}get targetable(){return!this.dead&&!this.invuln&&this.state!==`intro`&&this.state!==`dying`}},nd=t=>t.phase===1?0:1;function rd(t,n){t.state=n,t.stateTime=0,t.atk={},t.yLambda=4}function id(t,n,r,i,a){let o=n-t.vx,s=r-t.vz,c=Math.hypot(o,s),l=i*a;c<=l||c<1e-6?(t.vx=n,t.vz=r):(t.vx+=o/c*l,t.vz+=s/c*l)}function ad(t,n,r){if(n.dead||(n.flash=Math.max(0,n.flash-r),n.stateTime+=r,n.life+=r,n.summonCd-=r,!n.enraged&&n.phase===2&&n.life>70&&(n.enraged=!0,n.summonCd=Math.min(n.summonCd,4),t.events.emit(`bossEnrage`,{x:n.x,z:n.z,y:n.y})),n.state===`intro`))return;let i=t.player,a=i.x-n.x,o=i.z-n.z,s=Math.hypot(a,o)||.001;switch(n.yTarget=n.hover+Math.sin(n.life*1.3)*.25,n.state){case`idle`:{let c=a/s,l=o/s,u=Y((s-6.8)/4,-1,1);id(n,c*u*2.8-l*.9*n.orbit,l*u*2.8+c*.9*n.orbit,3,r),n.facing=Bl(n.facing,Math.atan2(a,o),2*r);let d=n.phase>=3?.55:n.phase===1?1.45:n.enraged?.68:.9;n.stateTime>=d&&i.alive&&od(t,n);break}case`slam`:{let i=n.atk,a=ed.slam[nd(n)];id(n,0,0,8,r),n.stateTime<a?(n.yTarget=n.hover+2.4,n.yLambda=3):(i.slammed||(i.slammed=!0,t.spawnHazard({kind:`shockwave`,style:`boss`,x:n.x,z:n.z,r:1.8,speed:10.5,maxR:25,width:1.1,damage:18}),t.events.emit(`bossSlam`,{x:n.x,z:n.z})),n.yTarget=.9,n.yLambda=30,n.phase===2&&!i.second&&n.stateTime>=a+.55&&(i.second=!0,t.spawnHazard({kind:`shockwave`,style:`boss`,x:n.x,z:n.z,r:1.8,speed:8.5,maxR:25,width:1.1,damage:18}),t.events.emit(`bossSlamEcho`,{x:n.x,z:n.z})),n.stateTime>=a+(n.phase===1?1.1:1.5)&&rd(n,`idle`));break}case`beam`:{id(n,0,0,5,r);let t=n.atk.hazard;t&&!t.dead?n.facing=t.phase===`charge`?Bl(n.facing,t.lock,5*r):t.angle:(n.atk.endT===void 0&&(n.atk.endT=n.stateTime),n.stateTime-n.atk.endT>.45&&rd(n,`idle`));break}case`cross`:{id(n,0,0,5,r);let t=n.atk.beams||[];t.some(t=>t&&!t.dead)?t[0]&&!t[0].dead&&(n.facing=Bl(n.facing,t[0].angle,3*r)):(n.atk.endT===void 0&&(n.atk.endT=n.stateTime),n.stateTime-n.atk.endT>.35&&rd(n,`idle`));break}case`barrage`:{let i=n.atk;id(n,0,0,4,r),n.facing=Bl(n.facing,Math.atan2(a,o),1.5*r);let s=n.phase===1?3:5,c=n.phase===1?12:15;if(i.bursts<s&&n.stateTime>=i.next){let r=i.base+i.bursts*(Math.PI/c)*(n.phase===2?1.5:1);for(let i=0;i<c;i++){let a=r+i*Il/c;t.spawnProjectile({team:`enemy`,kind:`bossorb`,x:n.x+Math.sin(a)*3,z:n.z+Math.cos(a)*3,y:1.2,vx:Math.sin(a)*8.5,vz:Math.cos(a)*8.5,radius:.3,damage:11,life:4.2})}if(n.phase===2&&i.bursts%2==1){let r=Math.atan2(a,o);for(let i of[-.16,0,.16])t.spawnProjectile({team:`enemy`,kind:`orb`,x:n.x+Math.sin(r+i)*2.2,z:n.z+Math.cos(r+i)*2.2,y:1.4,vx:Math.sin(r+i)*11,vz:Math.cos(r+i)*11,radius:.32,damage:10,life:3.5})}i.bursts++,i.next+=.42,t.events.emit(`bossBarrage`,{x:n.x,z:n.z,y:n.y,burst:i.bursts})}i.bursts>=s&&n.stateTime>=i.next+.3&&rd(n,`idle`);break}case`meteor`:id(n,0,0,4,r),n.yTarget=n.hover+1,n.facing=Bl(n.facing,Math.atan2(a,o),1.5*r),n.stateTime>=2.1&&rd(n,`idle`);break;case`nova`:{let i=n.atk;if(id(n,0,0,5,r),n.yTarget=n.hover+2.2,n.facing=Bl(n.facing,Math.atan2(a,o),2*r),!i.fired&&n.stateTime>=.95){i.fired=!0;for(let r=0;r<30;r++){let i=r/30*Il+n.stateTime*.3;t.spawnProjectile({team:`enemy`,kind:`bossorb`,x:n.x+Math.sin(i)*2.4,z:n.z+Math.cos(i)*2.4,y:1.2,vx:Math.sin(i)*9,vz:Math.cos(i)*9,radius:.3,damage:12,life:4})}t.spawnHazard({kind:`shockwave`,style:`boss`,x:n.x,z:n.z,r:1.8,speed:9.5,maxR:24,width:.9,damage:17}),t.events.emit(`bossNova`,{x:n.x,z:n.z,y:n.y})}n.stateTime>=1.7&&rd(n,`idle`);break}case`blink`:{let a=n.atk;if(id(n,0,0,7,r),!a.done&&n.stateTime>=.72){a.done=!0;let r=t.rng.range(0,Il),o={x:i.x+Math.sin(r)*5.2,z:i.z+Math.cos(r)*5.2};t.arena.clamp(o,2.4),t.arena.push(o,2.4),t.events.emit(`bossBlink`,{fromX:n.x,fromZ:n.z,x:o.x,z:o.z,y:n.y}),n.x=o.x,n.z=o.z,n.vx=0,n.vz=0,t.spawnHazard({kind:`circle`,style:`bossSlam`,x:n.x,z:n.z,radius:5,delay:.9,damage:25,hitsPlayer:!0,ownerId:n.id})}n.stateTime>=2&&rd(n,`idle`);break}case`summon`:id(n,0,0,4,r),n.yTarget=n.hover+.8,n.stateTime>=1.3&&rd(n,`idle`);break;case`transition`:id(n,0,0,6,r),n.yTarget=n.hover+1.6,!n.atk.burst&&n.stateTime>=1.3&&(n.atk.burst=!0,n.phase=2,s<10&&i.alive&&(i.vx+=a/s*16,i.vz+=o/s*16),t.events.emit(`bossPhase2`,{x:n.x,z:n.z,y:n.y})),n.stateTime>=2.6&&(n.invuln=!1,rd(n,`idle`));break;case`finalTransition`:id(n,0,0,6,r),n.yTarget=n.hover+2.2,!n.atk.burst&&n.stateTime>=1.15&&(n.atk.burst=!0,n.phase=3,s<12&&i.alive&&(i.vx+=a/s*20,i.vz+=o/s*20),t.events.emit(`bossPhase3`,{x:n.x,z:n.z,y:n.y})),n.stateTime>=2.4&&(n.invuln=!1,rd(n,`idle`));break;case`dying`:id(n,0,0,4,r),n.yTarget=1.6+Math.sin(n.stateTime*9)*.15,n.atk.next===void 0&&(n.atk.next=.15),n.stateTime>=n.atk.next&&(n.atk.next+=.26,t.events.emit(`bossBurst`,{x:n.x+t.rng.range(-2.2,2.2),y:n.y+t.rng.range(.2,3.2),z:n.z+t.rng.range(-2.2,2.2)})),n.stateTime>=3.4&&(n.dead=!0,t.events.emit(`bossDefeated`,{x:n.x,z:n.z,y:n.y}),t.onBossDefeated());break;default:rd(n,`idle`)}n.y=X(n.y,n.yTarget,n.yLambda,r),n.x+=n.vx*r,n.z+=n.vz*r;let c=Math.hypot(n.x,n.z);c>15&&(n.x*=15/c,n.z*=15/c)}function od(t,n){let r=t.player,i=Math.hypot(r.x-n.x,r.z-n.z),a=t.theme?.id===`ember`,o=t.theme?.id===`prism`,s=t.theme?.id===`rift`,c;if(n.count===0)c=i<9?`slam`:`beam`;else{let r=[],l=(t,i)=>i>0&&t!==n.last&&r.push({id:t,w:i});l(`slam`,(i<7?1.8:.7)+(a?.55:0)),l(`beam`,(i>5?1.3:.8)+(o?.5:0)),l(`barrage`,1+(s?.25:0)),n.phase>=2&&(l(`meteor`,1.3+(a?.45:0)),l(`vortex`,1.15+(o?.5:0)),n.summonCd<=0&&t.hostiles()<3&&l(`summon`,1)),n.phase>=3&&(l(`nova`,1.4),l(`blink`,1.2),l(`cross`,1.15)),c=t.rng.weighted(r,t=>t.w).id}n.last=c,n.count++,rd(n,c);let l=nd(n);if(c===`slam`){let r=ed.slam[l];t.spawnHazard({kind:`circle`,style:`bossSlam`,x:n.x,z:n.z,radius:5.2,delay:r,damage:24,hitsPlayer:!0,ownerId:n.id}),t.events.emit(`bossSlamWindup`,{x:n.x,z:n.z,dur:r})}else if(c===`beam`){let i=Math.atan2(r.x-n.x,r.z-n.z),a=t.rng.sign();n.atk.hazard=t.spawnHazard({kind:`beam`,style:`bossBeam`,phase:`charge`,x:n.x,z:n.z,lock:i,angle:i-a*ed.sweep[l]*.5,dir:a,sweep:ed.sweep[l],length:30,curLength:30,width:1.15,chargeTime:ed.beamCharge[l],fireTime:ed.beamFire[l],damage:14,tick:0,ownerId:n.id}),t.events.emit(`bossBeamCharge`,{x:n.x,z:n.z,dur:ed.beamCharge[l]})}else if(c===`cross`){let i=Math.atan2(r.x-n.x,r.z-n.z);n.atk.beams=[0,1].map(r=>t.spawnHazard({kind:`beam`,style:`bossBeam`,phase:`charge`,x:n.x,z:n.z,lock:i+r*Math.PI*.5,angle:i+r*Math.PI*.5,dir:0,sweep:0,length:30,curLength:30,width:.9,chargeTime:.9,fireTime:.9,damage:16,tick:0,ownerId:n.id})),t.events.emit(`bossCrossCharge`,{x:n.x,z:n.z,dur:.9})}else if(c===`barrage`)n.atk.bursts=0,n.atk.next=.75,n.atk.base=t.rng.range(0,Il),t.events.emit(`bossBarrageCharge`,{x:n.x,z:n.z,dur:.75});else if(c===`meteor`){let i=[{x:r.x,z:r.z}];for(let n=0;n<2;n++){let n=t.rng.range(0,Il);i.push({x:r.x+Math.sin(n)*2.8,z:r.z+Math.cos(n)*2.8})}for(let n=0;n<4;n++)i.push(t.arena.point(t.rng,2,15,[]));i.forEach((r,i)=>{let a={x:r.x,z:r.z};t.arena.clamp(a,1),t.spawnHazard({kind:`circle`,style:`meteor`,x:a.x,z:a.z,radius:2.3,delay:1.15+i*.12,damage:18,enemyDamage:40,hitsPlayer:!0,enemyHit:!0,ownerId:n.id})}),t.events.emit(`bossMeteorCall`,{x:n.x,z:n.z})}else if(c===`vortex`){let i={x:r.x+r.vx*.45,z:r.z+r.vz*.45};t.arena.clamp(i,1),t.spawnHazard({kind:`vortex`,style:`vortex`,x:i.x,z:i.z,radius:4.6,delay:2.2,damage:23,pull:7,hitsPlayer:!0,ownerId:n.id}),t.events.emit(`bossVortex`,{x:i.x,z:i.z,dur:2.2})}else c===`summon`&&(n.summonCd=16,(a?[`hound`,`mite`,`mite`,`hound`]:o?[`weaver`,`sentinel`,`weaver`,`sentinel`]:[`hound`,`weaver`,`mite`,`sentinel`]).forEach((r,i)=>{let a=i/4*Il+t.rng.range(-.3,.3),o={x:n.x+Math.sin(a)*4.5,z:n.z+Math.cos(a)*4.5};t.arena.clamp(o,1.2),t.arena.push(o,.8),t.spawnEnemy(r,o.x,o.z,{spawnDelay:1+i*.1,hpScale:1.2})}),t.events.emit(`bossSummon`,{x:n.x,z:n.z}))}function sd(t,n){for(let r of t.hazards)r.ownerId===n.id&&(r.dead=!0);for(let r=0;r<2;r++)t.spawnHazard({kind:`shockwave`,style:`phase`,x:n.x,z:n.z,r:1.4+r*2.2,speed:8+r*1.5,maxR:22,width:.8,damage:0,hitsPlayer:!1,ownerId:n.id});rd(n,`transition`),n.invuln=!0,t.slowmo(.35,.7),t.events.emit(`bossPhase2Start`,{x:n.x,z:n.z,y:n.y})}function cd(t,n){for(let r of t.hazards)r.ownerId===n.id&&(r.dead=!0);for(let n of t.projectiles)n.team===`enemy`&&(n.dead=!0);rd(n,`finalTransition`),n.invuln=!0,t.slowmo(.3,.85),t.events.emit(`bossPhase3Start`,{x:n.x,z:n.z,y:n.y})}function ld(t,n){rd(n,`dying`),n.invuln=!0,n.hp=0;for(let n of t.enemies)n.dead||(n.dead=!0,t.events.emit(`enemyBanished`,{id:n.id,type:n.type,x:n.x,z:n.z}));for(let n of t.projectiles)n.team===`enemy`&&(n.dead=!0);for(let n of t.hazards)n.dead=!0;t.slowmo(.25,1.8),t.events.emit(`bossDying`,{x:n.x,z:n.z,y:n.y})}function ud(t,n){let r=t.player;for(let i of t.projectiles){if(i.dead)continue;if(i.t+=n,i.life-=n,i.homing>0&&i.team===`enemy`&&r.alive&&i.t>.25){let t=Math.hypot(i.vx,i.vz),a=Bl(Math.atan2(i.vx,i.vz),Math.atan2(r.x-i.x,r.z-i.z),i.homing*n);i.vx=Math.sin(a)*t,i.vz=Math.cos(a)*t}if(i.x+=i.vx*n,i.z+=i.vz*n,i.life<=0){i.dead=!0,t.events.emit(`projectileExpire`,{x:i.x,y:i.y,z:i.z,team:i.team});continue}if(Math.hypot(i.x,i.z)>t.arena.radius+1.5){i.dead=!0;continue}if(i.kind!==`wave`&&t.arena.at(i.x,i.z,i.radius*.5)){i.dead=!0,t.events.emit(`projectileImpact`,{x:i.x,y:i.y,z:i.z,team:i.team});continue}if(i.team===`enemy`){if(r.alive&&r.state!==`skill`&&Math.hypot(r.x-i.x,r.z-i.z)<r.radius+i.radius){let n=t.hurtPlayer(i.damage,i.x-i.vx*.05,i.z-i.vz*.05,`projectile`);(n===`hit`||n===`blocked`)&&(i.dead=!0,t.events.emit(`projectileImpact`,{x:i.x,y:i.y,z:i.z,team:i.team}))}continue}let a=Math.hypot(i.vx,i.vz)||1,o=i.vx/a,s=i.vz/a;for(let n of t.enemies)if(!(n.dead||n.spawnT>0||i.hit.has(n.id))&&Math.hypot(n.x-i.x,n.z-i.z)<n.radius+i.radius&&(i.hit.add(n.id),t.hitEnemy(n,i.damage,{source:i.kind,dirX:o,dirZ:s,kb:i.kind===`wave`?7:2.5,stagger:.2,noProc:!0}),i.kind===`riftShot`&&r.upgrades.siphonround&&t.heal(.7*r.upgrades.siphonround,`siphonround`),i.kind===`reflected`&&r.upgrades.reflectburst&&t.spawnHazard({kind:`blast`,style:`reflectBurst`,x:n.x,z:n.z,radius:1.5+.35*r.upgrades.reflectburst,delay:.03,damage:0,enemyDamage:(14+10*r.upgrades.reflectburst)*r.st.dmgMul,hitsPlayer:!1,enemyHit:!0,fromPlayer:!0}),i.pierce--,i.pierce<=0)){i.dead=!0;break}let c=t.boss;!i.dead&&c&&c.targetable&&!i.hit.has(c.id)&&Math.hypot(c.x-i.x,c.z-i.z)<c.radius+i.radius&&(i.hit.add(c.id),t.hitBoss(i.damage,{source:i.kind,dirX:o,dirZ:s}),i.pierce--,i.pierce<=0&&(i.dead=!0));let l=t.cache;!i.dead&&l&&!i.hit.has(l.id)&&Math.hypot(l.x-i.x,l.z-i.z)<l.radius+i.radius&&(i.hit.add(l.id),t.hitCache(),i.pierce--,i.pierce<=0&&(i.dead=!0)),i.dead&&t.events.emit(`projectileImpact`,{x:i.x,y:i.y,z:i.z,team:i.team})}}function dd(t,n){let r=t.player;for(let i=0;i<t.hazards.length;i++){let a=t.hazards[i];if(!a.dead){if(a.t+=n,a.kind===`circle`||a.kind===`blast`)a.t>=a.delay&&(a.dead=!0,fd(t,a));else if(a.kind===`shockwave`){if(a.r+=a.speed*n,!a.hitPlayer&&r.alive&&r.y<.6){let n=Math.hypot(r.x-a.x,r.z-a.z);Math.abs(n-a.r)<a.width*.5+r.radius&&(a.hitPlayer=!0,t.hurtPlayer(a.damage,a.x,a.z,`shockwave`))}a.r>=a.maxR&&(a.dead=!0)}else if(a.kind===`vortex`){if(a.t<a.delay&&r.alive&&r.state!==`dash`&&r.state!==`skill`){let t=a.x-r.x,i=a.z-r.z,o=Math.hypot(t,i);if(o>.55){let s=.55+.45*Y(a.t/a.delay,0,1);r.x+=t/o*a.pull*s*n,r.z+=i/o*a.pull*s*n}}a.t>=a.delay&&(a.dead=!0,fd(t,a))}else a.kind===`beam`?md(t,a,n):a.dead=!0}}}function fd(t,n){let r=t.player;if(n.hitsPlayer&&r.alive&&Math.hypot(r.x-n.x,r.z-n.z)<n.radius+r.radius*.5&&t.hurtPlayer(n.damage,n.x,n.z,n.style),n.enemyHit){let r=n.enemyDamage??n.damage;for(let i of t.enemies){if(i.dead||i.spawnT>0||i.id===n.ownerId)continue;let a=i.x-n.x,o=i.z-n.z,s=Math.hypot(a,o);s<n.radius+i.radius&&t.hitEnemy(i,r,{source:n.style,dirX:s>.001?a/s:0,dirZ:s>.001?o/s:1,kb:n.kb??6,stagger:.3,noProc:!0,fromPlayer:n.fromPlayer!==!1})}let i=t.boss;n.hitsBoss&&i&&i.targetable&&Math.hypot(i.x-n.x,i.z-n.z)<n.radius+i.radius&&t.hitBoss(n.enemyDamage??n.damage,{source:n.style})}t.events.emit(`hazardBurst`,{x:n.x,z:n.z,radius:n.radius,style:n.style})}function pd(t,n,r,i){let a=n.length;for(let o of t.arena.obstacles){if(!t.arena.solid(o))continue;let s=o.x-n.x,c=o.z-n.z,l=s*r+c*i;if(l<=0)continue;let u=s*s+c*c-l*l,d=o.r*o.r;if(u>d)continue;let f=l-Math.sqrt(d-u);f>0&&f<a&&(a=f)}return a}function md(t,n,r){let i=t.boss,a=t.player;if(!i||i.dead||i.state!==`beam`&&i.state!==`cross`){n.dead=!0;return}if(n.x=i.x,n.z=i.z,n.phase===`charge`){n.t<n.chargeTime-.3&&a.alive&&(n.lock=Bl(n.lock,Math.atan2(a.x-i.x,a.z-i.z),3.5*r)),n.angle=n.lock-n.dir*n.sweep*.5,n.curLength=pd(t,n,Math.sin(n.angle),Math.cos(n.angle)),n.t>=n.chargeTime&&(n.phase=`fire`,n.t=0,t.events.emit(`bossBeamFire`,{x:n.x,z:n.z,angle:n.angle}));return}let o=Y(n.t/n.fireTime,0,1);n.angle=n.lock+n.dir*n.sweep*(Ul(o)-.5);let s=Math.sin(n.angle),c=Math.cos(n.angle);if(n.curLength=pd(t,n,s,c),n.tick-=r,n.tick<=0&&a.alive){let r=a.x-n.x,i=a.z-n.z,o=r*s+i*c,l=Math.abs(r*c-i*s);o>0&&o<n.curLength&&l<n.width*.5+a.radius&&(t.hurtPlayer(n.damage,n.x,n.z,`beam`),n.tick=.15)}n.t>=n.fireTime&&(n.dead=!0,t.events.emit(`bossBeamEnd`,{}))}var hd=class{constructor(t){this.sim=t,this.state=`intro`,this.t=0,this.wave=-1,this.waveT=0,this.queue=[],this.spawnT=0,this.total=0,this.anomaly=t.rng.pick(tu),t.stats&&(t.stats.anomaly=this.anomaly.name);let n=t.rng.shuffle([`cache`,`storm`,`elite`,`wraith`,`surge`]);this.plan=[{wave:1,at:t.rng.range(4,7),id:n[0],fired:!1},{wave:3,at:t.rng.range(3,5),id:n[1],fired:!1}],this.active=[]}get waveDef(){return iu[this.wave]}update(t){this.t+=t,this.state===`intro`?this.t>=2.4&&this.startWave(0):this.state===`wave`?this.updateWave(t):this.state===`interlude`&&this.t>=3.4?this.startWave(this.wave+1):this.state===`preBoss`&&this.t>=4&&(this.state=`boss`,this.sim.beginBossIntro()),this.updateEvents(t)}startWave(t){let n=this.sim,r=iu[t];this.state=`wave`,this.wave=t,this.t=0,this.waveT=0;let i=[];for(let[t,n]of Object.entries(r.spawns))for(let r=0;r<n;r++)i.push(t);n.rng.shuffle(i);let a=i.filter(t=>t===`bulwark`),o=i.filter(t=>t!==`bulwark`);a.forEach((t,n)=>{o.splice(Math.min(o.length,3+Math.floor((n+1)*o.length/(a.length+1))),0,t)}),this.queue=o,this.total=o.length,this.spawnT=.35,n.events.emit(`waveStart`,{index:t,name:r.name,hint:`${r.hint} · ${this.anomaly.name}`,total:this.total,count:iu.length,anomaly:this.anomaly.name})}updateWave(t){let n=this.sim,r=this.waveDef;this.waveT+=t;for(let t of this.plan)!t.fired&&t.wave===this.wave&&this.waveT>=t.at&&(t.fired=!0,this.startEvent(t.id));this.spawnT-=t;let i=n.hostiles();if(this.queue.length&&this.spawnT<=0&&i<r.maxAlive&&(this.spawnGroup(i),this.spawnT=r.interval*n.rng.range(.8,1.3)),!this.queue.length&&i===0&&this.waveT>1){for(let t of this.plan)if(!t.fired&&t.wave===this.wave){t.fired=!0,this.startEvent(t.id);return}if(this.active.some(t=>t.id===`elite`))return;this.cleared()}}spawnGroup(t){let n=this.sim,r=this.waveDef,i=n.player,a=Math.min(r.maxAlive-t,this.queue.length,n.rng.int(1,3)),o=n.arena.point(n.rng,6,18.5,[{x:i.x,z:i.z,r:9}]);for(let t=0;t<a;t++){let i=this.queue.shift(),a=n.rng.range(0,Il),s=t===0?0:n.rng.range(1.3,2.1),c={x:o.x+Math.sin(a)*s,z:o.z+Math.cos(a)*s};n.arena.clamp(c,1.2),n.arena.push(c,1),n.spawnEnemy(i,c.x,c.z,{hpScale:r.hp*(n.depthHpMul||1),hpAnomaly:this.anomaly.hp,damageAnomaly:this.anomaly.dmg,speedAnomaly:this.anomaly.speed,xpAnomaly:this.anomaly.xp,spawnDelay:.85+t*.12})}}cleared(){let t=this.sim;if(t.magnetAll=2.5,t.events.emit(`waveCleared`,{index:this.wave,last:this.wave>=iu.length-1}),this.wave>=iu.length-1)this.state=`preBoss`,this.t=0,t.heal(t.player.maxHp*(t.difficulty?.heal??.45),`supply`),t.events.emit(`bossWarning`,{name:Zl.name});else{this.state=`interlude`,this.t=0;let n=t.player,r=[{x:n.x,z:n.z,r:3.5}];for(let n of t.pickups)r.push({x:n.x,z:n.z,r:1.5});t.events.emit(`arenaShift`,t.arena.shift(t.rng,r))}}startEvent(t){let n=this.sim,r=n.player,i=n.rng,a=au[t];n.stats.events.push(a.name);let o=this.waveDef?this.waveDef.hp:1,s=null;if(t===`cache`)s=n.arena.point(i,4,16.5,[{x:r.x,z:r.z,r:10}]),n.cache={id:n.nextId(),x:s.x,z:s.z,radius:.95,hits:0,maxHits:3,flash:0,t:0},this.active.push({id:t,t:0,dur:45});else if(t===`storm`)n.storm=!0,this.active.push({id:t,t:0,dur:18,timer:1});else if(t===`surge`)n.overdrive=!0,this.active.push({id:t,t:0,dur:10,timer:.3,spawned:0});else if(t===`elite`){let a=i.pick([`hound`,`sentinel`,`bulwark`]);s=n.arena.point(i,5,17,[{x:r.x,z:r.z,r:9}]);let c=n.spawnEnemy(a,s.x,s.z,{elite:!0,hpScale:o,spawnDelay:1.4,tag:`elite`});this.active.push({id:t,t:0,enemyId:c.id})}else if(t===`wraith`){s=n.arena.point(i,5,16,[{x:r.x,z:r.z,r:8}]);let a=n.spawnEnemy(`wraith`,s.x,s.z,{spawnDelay:.9,tag:`wraith`});this.active.push({id:t,t:0,enemyId:a.id})}n.events.emit(`eventStart`,{id:t,name:a.name,desc:a.desc,x:s?.x,z:s?.z})}updateEvents(t){if(!this.active.length)return;let n=this.sim,r=n.player,i=n.rng;for(let a of this.active)if(a.t+=t,a.id===`storm`){if(a.timer-=t,a.timer<=0&&a.t<a.dur){a.timer=i.range(.32,.55);let t=0,o=0,s=n.enemies.filter(t=>!t.dead&&t.spawnT<=0),c=i.next();if(c<.35&&r.alive)t=r.x+i.range(-2.5,2.5),o=r.z+i.range(-2.5,2.5);else if(c<.75&&s.length){let n=i.pick(s);t=n.x+i.range(-1,1),o=n.z+i.range(-1,1)}else{let r=n.arena.point(i,0,n.arena.radius-2,[]);t=r.x,o=r.z}let l={x:t,z:o};n.arena.clamp(l,1),n.spawnHazard({kind:`circle`,style:`lightning`,x:l.x,z:l.z,radius:1.9,delay:1,damage:12,enemyDamage:45,hitsPlayer:!0,enemyHit:!0})}a.t>=a.dur&&(a.done=!0,n.storm=!1,n.events.emit(`eventEnd`,{id:a.id}))}else if(a.id===`surge`){if(a.timer-=t,a.timer<=0&&a.t<a.dur){a.timer=1.45;let t=i.pick([`hound`,`hound`,`sentinel`,`mite`]),o=n.arena.point(i,6,17,[{x:r.x,z:r.z,r:7}]),s=n.spawnEnemy(t,o.x,o.z,{spawnDelay:.5,hpScale:.9});s.xp*=1.5,a.spawned++}a.t>=a.dur&&(a.done=!0,n.overdrive=!1,n.events.emit(`eventEnd`,{id:a.id}))}else if(a.id===`cache`)n.cache?a.t>=a.dur&&(n.events.emit(`cacheVanish`,{x:n.cache.x,z:n.cache.z}),n.cache=null,a.done=!0):a.done=!0;else{let t=n.enemies.find(t=>t.id===a.enemyId);(!t||t.dead)&&(a.done=!0)}this.active=this.active.filter(t=>!t.done)}clearEvents(){this.active.length=0,this.sim.storm=!1,this.sim.overdrive=!1}remaining(){return this.queue.length+this.sim.hostiles()}objective(){let t=this.sim;return t.phase===`outro`?{title:`裂隙之门已开启`,text:`进入光门，逃离裂隙`}:t.phase===`bossIntro`||t.phase===`boss`?{title:Zl.name,text:`击败裂隙主宰`}:this.state===`wave`?{title:this.waveDef.name,text:`${this.anomaly.name} · 剩余敌人 ${this.remaining()}`,progress:1-this.remaining()/Math.max(1,this.total)}:this.state===`interlude`?{title:`战场重构中`,text:`遗迹石柱正在移动`}:this.state===`preBoss`?{title:`警告`,text:`侦测到巨大能量反应`}:{title:`裂隙突围`,text:`准备战斗`}}},gd=[{id:`vital`,name:`生命回路`,desc:`每级永久增加 10 点生命上限`,max:3,costs:[20,35,50]},{id:`edge`,name:`刃锋记忆`,desc:`每级永久增加 4% 全部伤害`,max:3,costs:[20,35,50]},{id:`battery`,name:`余烬电池`,desc:`每级开局获得 20 点超载能量`,max:2,costs:[30,55]}],_d={shards:0,runs:0,wins:0,nodes:{}};function vd(t){let n={..._d,nodes:{}};if(!t||typeof t!=`object`)return n;n.shards=Math.max(0,Math.floor(t.shards||0)),n.runs=Math.max(0,Math.floor(t.runs||0)),n.wins=Math.max(0,Math.floor(t.wins||0));for(let r of gd)n.nodes[r.id]=Math.min(r.max,Math.max(0,Math.floor(t.nodes?.[r.id]||0)));return n}function yd(t){try{return vd(JSON.parse(t?.getItem(`rift.meta`)||`null`))}catch{return vd(null)}}function bd(t,n){try{n?.setItem(`rift.meta`,JSON.stringify(vd(t)))}catch{}}function xd(t,n){return gd.find(n=>n.id===t)?.costs[n]??null}function Sd(t,n){let r=vd(t),i=gd.find(t=>t.id===n),a=r.nodes[n]||0,o=xd(n,a);return!i||o==null||r.shards<o?!1:(r.shards-=o,r.nodes[n]=a+1,Object.assign(t,r),!0)}function Cd(t,n,r){let i=vd(t),a=n.difficulty===`噩梦`?1.5:n.difficulty===`老兵`?1.25:1,o=Math.max(1,Math.floor((n.kills*.4+n.level*2+(r?30:0))*a));return i.shards+=o,i.runs++,r&&i.wins++,Object.assign(t,i),o}function wd(t,n){let r=vd(n),i=r.nodes.vital||0,a=r.nodes.edge||0,o=r.nodes.battery||0;i&&(t.maxHp+=10*i,t.hp=t.maxHp),t.st.dmgMul+=.04*a,t.overdriveEnergy=Math.min(100,t.overdriveEnergy+20*o)}var Td=Object.freeze({moveX:0,moveZ:0,attackHeld:!1,attackPressed:!1,dashPressed:!1,skillPressed:!1}),Ed=class{constructor({seed:t=Date.now()>>>0}={}){this.events=new Pl,this.baseSeed=t>>>0,this.runs=0,this.rng=new Fl(t),this.arena=new mu,this.player=new hu,this.debug={god:!1},this.state=`idle`,this.phase=`waves`,this._id=10,this.director=null,this.stats=null,this.time=0,this.resetWorld()}nextId(){return this._id++}resetWorld(){this.enemies=[],this.projectiles=[],this.hazards=[],this.pickups=[],this.boss=null,this.cache=null,this.portal=null,this.drones=[]}start(t,n=null,r=`blade`,i=`normal`){this.runs++,this.depth=1,this.depthHpMul=1,this.depthDamageMul=1,this.depthXpMul=1,this.seed=t??this.baseSeed+this.runs*7919>>>0,this.rng.seed(this.seed),this._id=10,this.resetWorld(),this.player.reset(Gl.x,Gl.z),this.player.applyStyle(r),this.difficulty=ru(i),this.theme=this.rng.pick(Ql),this.arena.generate(this.rng,this.theme),this.player.st.attackSpeed*=this.theme.attackSpeedMul,this.player.st.dashCdMul*=this.theme.dashCdMul,n&&wd(this.player,n),this.director=new hd(this),this.state=`running`,this.phase=`waves`,this.time=0,this.hitstopT=0,this.slowT=0,this.slowScale=1,this.timeScale=1,this.lastDt=0,this.storm=!1,this.overdrive=!1,this.themeHazardT=8,this.themeSeq=0,this.magnetAll=0,this.droneOrbit=0,this.combo={count:0,timer:0},this.milestones=new Set,this.styleState={score:0,timer:0,moves:new Set,rank:`D`,maxRank:`D`},this.offerQueue=[],this.pendingChoices=null,this.introT=0,this.roared=!1,this.endT=0,this.outroT=0,this.stats={kills:0,dealt:0,taken:0,bestHit:0,eliteKills:0,maxCombo:0,perfect:0,upgrades:[],events:[],time:0,level:1,bossTime:0,seed:this.seed,theme:this.theme.name,depth:1,style:this.player.styleName,styleRank:`D`,difficulty:this.difficulty.name},this.director&&(this.stats.anomaly=this.director.anomaly?.name||``),this.events.emit(`runStart`,{seed:this.seed})}update(t,n=Td){if(this.lastDt=0,this.state!==`running`||this.pendingChoices)return 0;if(t=Y(t,0,.1),gu(this.player,n),!this.player.alive&&(this.endT-=t,this.endT<=0))return this.finish(`defeat`),0;if(this.hitstopT>0)return this.hitstopT=Math.max(0,this.hitstopT-t),0;let r=1;this.slowT>0&&(this.slowT-=t,r=this.slowT>.18?this.slowScale:Ll(1,this.slowScale,Y(this.slowT/.18,0,1)),this.slowT<=0&&(this.slowScale=1)),this.timeScale=r;let i=t*r,a=Math.max(1,Math.ceil(i/Wl-1e-6)),o=i/a;for(let t=0;t<a&&(this.step(o,n),!(this.pendingChoices||this.state!==`running`));t++);return this.lastDt=i,i}step(t,n){this.time+=t;let r=this.player,i=this.phase===`bossIntro`||this.bossDying();vu(this,r,t,i?Td:n),this.extras(t),this.phase===`waves`?this.director.update(t):this.phase===`bossIntro`?this.bossIntro(t):this.phase===`outro`&&this.outro(t),this.phase===`boss`&&(this.stats.bossTime+=t);for(let n of this.enemies)n.dead||Uu(this,n,t);this.boss&&ad(this,this.boss,t),ud(this,t),dd(this,t),this.pickupUpdate(t),this.arena.update(t),this.separate(),this.cleanup(),this.combo.timer>0&&(this.combo.timer-=t,this.combo.timer<=0&&(this.combo.count>=5&&this.events.emit(`comboEnd`,{count:this.combo.count}),this.combo.count=0)),this.styleState&&(this.styleState.timer-=t,this.styleState.timer<=0&&(this.styleState.score=Math.max(0,this.styleState.score-t*9),this.styleState.moves.size&&this.styleState.moves.clear(),this.updateStyleRank())),this.cache&&(this.cache.flash=Math.max(0,this.cache.flash-t),this.cache.t+=t),this.magnetAll>0&&(this.magnetAll-=t),this.offers()}bossDying(){return!(!this.boss||this.boss.dead||this.boss.state!==`dying`)}hitstop(t){this.hitstopT=Math.max(this.hitstopT,Math.min(t,.13))}slowmo(t,n){this.slowT>0?(this.slowScale=Math.min(this.slowScale,t),this.slowT=Math.max(this.slowT,n)):(this.slowScale=t,this.slowT=n)}spawnEnemy(t,n,r,i={}){let a=Iu(this,t,n,r,i);return this.enemies.push(a),this.events.emit(`enemySpawn`,{id:a.id,type:t,x:n,z:r,elite:a.elite,spawnT:a.spawnT,tag:a.tag,name:a.name}),a}spawnProjectile(t){let n={id:this.nextId(),team:t.team,kind:t.kind,x:t.x,z:t.z,y:t.y??1.2,vx:t.vx,vz:t.vz,radius:t.radius??.3,size:t.size??1,damage:t.damage??10,life:t.life??3,pierce:t.pierce??1,homing:t.homing??0,hit:new Set,t:0,dead:!1};return this.projectiles.push(n),this.events.emit(`projectileSpawn`,{id:n.id,kind:n.kind,team:n.team,x:n.x,y:n.y,z:n.z}),n}spawnHazard(t){let n={id:this.nextId(),t:0,dead:!1,hitPlayer:!1,...t};return this.hazards.push(n),this.events.emit(`hazardSpawn`,{id:n.id,kind:n.kind,style:n.style,x:n.x,z:n.z,radius:n.radius,delay:n.delay,r:n.r}),n}cancelHazard(t){let n=this.hazards.find(n=>n.id===t);n&&!n.dead&&(n.dead=!0,this.events.emit(`hazardCancel`,{id:t}))}spawnPickup(t,n,r,i){let a=this.rng.range(0,Il),o=this.rng.range(2,5.5);this.pickups.push({id:this.nextId(),kind:t,x:n,z:r,y:.8,vx:Math.sin(a)*o,vz:Math.cos(a)*o,vy:this.rng.range(3.5,6),value:i,t:0,magnet:!1,dead:!1})}spawnXP(t,n,r){let i=Math.round(r),a=Math.min(7,Math.max(1,Math.ceil(i/3)));for(let r=0;r<a&&i>0;r++){let o=r===a-1?i:Math.max(1,Math.round(i/(a-r)));i-=o,this.spawnPickup(`xp`,t,n,o)}}hostiles(){let t=0;for(let n of this.enemies)!n.dead&&n.type!==`wraith`&&t++;return t}registerHit(t=`hit`){this.combo.count++,this.combo.timer=2.6,this.combo.count>this.stats.maxCombo&&(this.stats.maxCombo=this.combo.count);let n=this.styleState;if(n){let r=!n.moves.has(t);n.moves.add(t),n.score=Math.min(999,n.score+(r?4:1.5)),n.timer=2.8,this.updateStyleRank()}this.player.overdriveT<=0&&(this.player.overdriveEnergy=Math.min(100,this.player.overdriveEnergy+.25));for(let t of[10,25,50])if(this.combo.count>=t&&!this.milestones.has(t)){this.milestones.add(t);let n=+!!this.player.upgrades.apex;this.player.momentumT=4.2+n*1.5,this.heal(3+t*.08+n*5,`momentum`),this.events.emit(`comboMilestone`,{count:t,x:this.player.x,z:this.player.z})}}updateStyleRank(){let t=this.styleState;if(!t)return;let n=t.rank,r=t.score>=180?`S`:t.score>=100?`A`:t.score>=55?`B`:t.score>=25?`C`:`D`;t.rank=r;let i=this.player;if(i){let t={S:[1.08,.06],A:[1.05,.04],B:[1.03,.02],C:[1.01,.01],D:[1,0]}[r];i.styleAtkMul=t[0],i.styleCritBonus=t[1]}[`S`,`A`,`B`,`C`,`D`].indexOf(r)<[`S`,`A`,`B`,`C`,`D`].indexOf(t.maxRank)&&(t.maxRank=r,this.stats&&(this.stats.styleRank=r)),r!==n&&this.events.emit(`styleRank`,{rank:r,old:n,score:t.score})}hitEnemy(t,n,r={}){if(t.dead||t.spawnT>0)return 0;let i=n;t.markT>0&&(i*=1+(t.markPower||0)),this.player.upgrades.executioner&&t.hp/t.maxHp<.3&&(i*=1.45),t.affixHardened&&(i*=.82);let a=!1,o=!1,s=r.dirX??0,c=r.dirZ??0;if(t.type===`bulwark`&&(s||c)){let l=-(s*Math.sin(t.facing)+c*Math.cos(t.facing));if(t.guard>0&&t.shieldBreak<=0&&t.state!==`recover`&&t.stun<=0&&!r.shieldBreak&&l>.42){i*=.15,a=!0,t.blockFlash=.15;let o=r.guardDamage??(r.step===2?2.8:1);t.guard=Math.max(0,t.guard-n*o),t.guard<=0?this.breakGuard(t,t.elite?`elite-pressure`:`pressure`):!t.guardWarned&&t.guard/t.guardMax<=.35&&(t.guardWarned=!0,this.events.emit(`guardCritical`,{id:t.id,x:t.x,z:t.z,guard:t.guard,max:t.guardMax}))}else l<-.3&&(i*=1.3,o=!0)}if(r.shieldBreak&&t.type===`bulwark`&&this.breakGuard(t,r.source||`impact`),t.hp-=i,t.flash=.11,r.crit&&this.player.upgrades.mark&&(t.markT=2.5,t.markPower=.12*this.player.upgrades.mark),!a){let n=(r.kb||0)*(1-t.kbResist);n>0&&(t.vx+=s*n,t.vz+=c*n),r.stun?Bu(this,t,r.stun*(t.elite?.5:1)):r.stagger&&zu(this,t,r.stagger)}return r.fromPlayer!==!1&&(this.stats.dealt+=i,this.stats.bestHit=Math.max(this.stats.bestHit,i),this.registerHit(r.source||`hit`)),this.events.emit(`enemyHit`,{id:t.id,type:t.type,x:t.x,z:t.z,y:t.y+t.height*.6,amount:i,crit:!!r.crit,blocked:a,back:o,source:r.source,dirX:s,dirZ:c,step:r.step,elite:t.elite,guard:t.guard,guardMax:t.guardMax}),t.hp<=0&&this.killEnemy(t,r),!r.noProc&&r.source===`melee`&&this.procOnHit(t),i}breakGuard(t,n=`impact`){return t.type!==`bulwark`||t.dead||t.shieldBreak>0?!1:(t.guard=0,t.shieldBreak=6,t.guardWarned=!1,t.blockFlash=.32,Bu(this,t,1.15),this.events.emit(`shieldBreak`,{id:t.id,x:t.x,z:t.z,source:n,elite:t.elite}),!0)}killEnemy(t,n={}){if(t.dead)return;t.dead=!0,t.hp=0;let r=this.player;if(this.stats.kills++,r.overdriveT<=0&&(r.overdriveEnergy=Math.min(100,r.overdriveEnergy+3)),(t.elite||t.tag===`elite`)&&this.stats.eliteKills++,this.events.emit(`enemyKilled`,{id:t.id,type:t.type,elite:t.elite,x:t.x,y:t.y,z:t.z,dirX:n.dirX||0,dirZ:n.dirZ||0,source:n.source,tag:t.tag}),this.spawnXP(t.x,t.z,t.xp*(this.storm?2:1)),t.type===`splitter`&&this.phase===`waves`){let n=this.rng.range(0,Il);for(let r=0;r<2;r++){let i=n+r*Math.PI,a={x:t.x+Math.sin(i)*1.2,z:t.z+Math.cos(i)*1.2};this.arena.clamp(a,.8),this.arena.push(a,.6),this.spawnEnemy(`mite`,a.x,a.z,{spawnDelay:.3,hpScale:1})}this.events.emit(`splitterSplit`,{x:t.x,z:t.z})}t.affix?.id===`volatile`&&this.spawnHazard({kind:`circle`,style:`affixBlast`,x:t.x,z:t.z,radius:3.1,delay:.42,damage:16,enemyDamage:26,hitsPlayer:!0,enemyHit:!0,ownerId:t.id}),t.elite?(this.spawnPickup(`heal`,t.x,t.z,25),this.spawnPickup(`heal`,t.x,t.z,25)):this.rng.chance(.07)&&this.spawnPickup(`heal`,t.x,t.z,15),r.st.lifeOnKill>0&&this.heal(r.st.lifeOnKill,`siphon`),r.upgrades.capacitor&&(r.skill.cd=Math.max(0,r.skill.cd-.28*r.upgrades.capacitor)),r.upgrades.reaper&&(t.elite||t.markT>0)&&(this.heal(6*r.upgrades.reaper,`reaper`),r.skill.cd=Math.max(0,r.skill.cd-.5*r.upgrades.reaper));let i=r.upgrades.volatile||0;i>0&&this.spawnHazard({kind:`blast`,style:`volatile`,x:t.x,z:t.z,radius:2.7*(1+.2*(i-1)),delay:.09,damage:0,enemyDamage:20*(1+.5*(i-1))*r.st.dmgMul,hitsPlayer:!1,enemyHit:!0,hitsBoss:!0,fromPlayer:!0,ownerId:t.id}),t.type===`mite`&&!t.exploded&&this.spawnHazard({kind:`blast`,style:`miteBurst`,x:t.x,z:t.z,radius:2.6,delay:.05,damage:0,enemyDamage:26,hitsPlayer:!1,enemyHit:!0,fromPlayer:!0,ownerId:t.id}),t.hazardId&&(this.cancelHazard(t.hazardId),t.hazardId=0),t.tag===`elite`?(this.queueOffer(`elite`,`rare`),this.events.emit(`eliteKilled`,{id:t.id,x:t.x,z:t.z,name:t.name})):t.tag===`wraith`&&(this.spawnXP(t.x,t.z,36),this.spawnPickup(`heal`,t.x,t.z,25),this.events.emit(`wraithKilled`,{id:t.id,x:t.x,z:t.z}))}procOnHit(t){let n=this.player,r=n.upgrades.chain||0;if(!r||!this.rng.chance(.25+.12*(r-1)))return;let i=3+(r-1),a=13*(1+.3*(r-1))*n.st.dmgMul,o=[{x:t.x,z:t.z,y:(t.y||0)+(t.height||1.5)*.6}],s=new Set([t.id]),c=t;for(let t=0;t<i;t++){let t=null,n=7;for(let r of this.enemies){if(r.dead||r.spawnT>0||s.has(r.id))continue;let i=Math.hypot(r.x-c.x,r.z-c.z);i<n&&(n=i,t=r)}if(!t)break;s.add(t.id),o.push({x:t.x,z:t.z,y:t.y+t.height*.6});let r=t.x-c.x,i=t.z-c.z,l=Math.hypot(r,i)||1;this.hitEnemy(t,a,{source:`chain`,noProc:!0,dirX:r/l,dirZ:i/l,kb:2,stagger:.2}),c=t}o.length>1&&this.events.emit(`chainLightning`,{points:o})}hitBoss(t,n={}){let r=this.boss;if(!r||!r.targetable)return 0;let i=t;return r.phase===1&&r.hp-i<=r.maxHp*.5&&(i=Math.max(0,r.hp-r.maxHp*.5)),r.hp-=i,r.flash=.1,this.stats.dealt+=i,this.stats.bestHit=Math.max(this.stats.bestHit,i),this.registerHit(n.source||`hit`),this.events.emit(`bossHit`,{amount:i,crit:!!n.crit,x:r.x,y:r.y+1.6,z:r.z,source:n.source,dirX:n.dirX||0,dirZ:n.dirZ||0,step:n.step}),r.hp<=0?ld(this,r):r.phase===1&&r.hp<=r.maxHp*.5+1e-6?sd(this,r):r.phase===2&&r.hp<=r.maxHp*.2+1e-6?cd(this,r):n.source===`melee`&&this.procOnHit(r),i}hitCache(){let t=this.cache;t&&(t.hits++,t.flash=.14,this.registerHit(`cache`),this.events.emit(`cacheHit`,{x:t.x,z:t.z,hits:t.hits,max:t.maxHits}),t.hits>=t.maxHits&&(this.events.emit(`cacheOpen`,{x:t.x,z:t.z}),this.spawnPickup(`heal`,t.x,t.z,25),this.spawnPickup(`heal`,t.x,t.z,25),this.spawnXP(t.x,t.z,14),this.queueOffer(`cache`,`rare`),this.cache=null))}hurtPlayer(t,n,r,i=`hit`){let a=this.player;if(!a.alive||this.phase===`bossIntro`||this.phase===`outro`)return`none`;if(a.state===`dash`||a.dashIframes>0)return!a.dash.perfectUsed&&this.time-a.dash.start<=(a.st.perfectWindow||Kl.perfectWindow)&&this.perfectDodge(i),`dodged`;if(a.state===`skill`||a.invuln>0)return`immune`;if(a.shield>0)return a.shield--,a.barrierTimer=0,a.invuln=.45,this.events.emit(`shieldBlock`,{x:a.x,z:a.z}),`blocked`;let o=a.x-n,s=a.z-r,c=Math.hypot(o,s)||1;o/=c,s/=c;let l=Math.max(1,Math.round(t*(1-(a.st.damageReduction||0))*(this.difficulty?.dmg||1)));return this.debug.god||(a.hp-=l),a.invuln=.68,a.hurtFlash=.35,a.vx+=o*9,a.vz+=s*9,this.stats.taken+=l,this.combo.count=0,this.combo.timer=0,this.styleState&&(this.styleState.score=0,this.styleState.timer=0,this.styleState.moves.clear(),this.updateStyleRank()),this.hitstop(.06),this.events.emit(`playerHurt`,{amount:l,x:a.x,z:a.z,hp:a.hp,maxHp:a.maxHp,kind:i,dirX:o,dirZ:s}),a.hp<=0&&this.killPlayer(),`hit`}perfectDodge(t){let n=this.player;n.dash.perfectUsed=!0;let r=!!n.upgrades.timewarp;this.slowmo(.3,r?1.1:.65),n.empowered=2,n.dashIframes=Math.max(n.dashIframes,.25),n.skill.cd=r?n.skill.cd*.5:Math.max(0,n.skill.cd-1.5),this.stats.perfect++,this.events.emit(`perfectDodge`,{x:n.x,z:n.z,kind:t});let i=n.upgrades.counter||0;i&&this.spawnHazard({kind:`blast`,style:`counter`,x:n.x,z:n.z,radius:4.2+.35*i,delay:.02,damage:0,enemyDamage:(20+14*i)*n.st.dmgMul,hitsPlayer:!1,enemyHit:!0,hitsBoss:!0,fromPlayer:!0,kb:8}),n.upgrades.vampire&&this.heal(5*n.upgrades.vampire,`perfect`);let a=0;for(let t of this.enemies)!t.dead&&t.type===`bulwark`&&Math.hypot(t.x-n.x,t.z-n.z)<5.5&&this.breakGuard(t,`perfect-dodge`)&&a++;a&&this.events.emit(`guardCounter`,{x:n.x,z:n.z,count:a})}heal(t,n=`pickup`){let r=this.player;if(!r.alive)return;let i=r.hp;r.hp=Math.min(r.maxHp,r.hp+t),r.hp>i&&this.events.emit(`heal`,{amount:r.hp-i,source:n,x:r.x,z:r.z})}killPlayer(){let t=this.player;t.hp=0,t.alive=!1,t.state=`dead`,t.stateTime=0,t.deathT=0,this.endT=2.4,this.slowmo(.3,1.2),this.events.emit(`playerDeath`,{x:t.x,z:t.z})}addXP(t){let n=this.player;for(n.xp+=t*(n.st.xpMul||1);n.xp>=n.xpNext;)n.xp-=n.xpNext,n.level++,n.xpNext=ou(n.level),this.queueOffer(`level`),this.events.emit(`levelUp`,{level:n.level})}queueOffer(t,n=`common`){this.offerQueue.push({reason:t,minRarity:n})}offers(){if(this.pendingChoices||!this.offerQueue.length||this.state!==`running`||!this.player.alive||this.phase===`bossIntro`||this.bossDying())return;let t=this.offerQueue.shift();this.pendingChoices={reason:t.reason,choices:du(this.rng,this.player,3,t.minRarity)},this.events.emit(`upgradeOffer`,this.pendingChoices)}chooseUpgrade(t){if(!this.pendingChoices)return!1;let n=this.pendingChoices.choices[Y(t|0,0,2)],r=this.player;fu(r,n.id),this.stats.upgrades.push(n.name),this.pendingChoices=null,r.invuln=Math.max(r.invuln,.8);for(let t of this.enemies){if(t.dead)continue;let n=t.x-r.x,i=t.z-r.z,a=Math.hypot(n,i);if(a<4.5&&a>.001){let r=9*(1-t.kbResist);t.vx+=n/a*r,t.vz+=i/a*r}}return this.events.emit(`upgradeChosen`,{id:n.id,name:n.name,rarity:n.rarity,stacks:r.upgrades[n.id]||0,x:r.x,z:r.z}),!0}extras(t){let n=this.player;if(!n.alive)return;if(this.phase===`waves`&&(this.themeHazardT-=t,this.themeHazardT<=0)){if(this.themeHazardT=9+this.rng.range(0,4),this.theme.id===`ember`){for(let t=0;t<2;t++){let r=this.rng.range(0,Il),i=this.rng.range(2.5,7),a={x:n.x+Math.sin(r)*i,z:n.z+Math.cos(r)*i};this.arena.clamp(a,1.2),this.spawnHazard({kind:`circle`,style:`themeFire`,x:a.x,z:a.z,radius:2,delay:1.05+t*.15,damage:13,hitsPlayer:!0})}this.events.emit(`themeHazard`,{id:`ember`,name:`熔火喷发`,x:n.x,z:n.z})}else if(this.theme.id===`prism`){let t=this.arena.point(this.rng,3,16,[{x:n.x,z:n.z,r:4}]);for(let n=0;n<3;n++){let r=n/3*Il+this.themeSeq*.4,i={x:t.x+Math.sin(r)*2.5,z:t.z+Math.cos(r)*2.5};this.arena.clamp(i,1),this.spawnHazard({kind:`circle`,style:`themePrism`,x:i.x,z:i.z,radius:1.15,delay:1.15,damage:9,hitsPlayer:!0})}this.events.emit(`themeHazard`,{id:`prism`,name:`晶棱坠落`,x:t.x,z:t.z})}this.themeSeq++}let r=n.upgrades.drone||0;for(;this.drones.length<r;)this.drones.push({cd:.4,x:n.x,z:n.z,y:1.9});this.droneOrbit+=t*1.7;let i=this.drones.length;for(let r=0;r<i;r++){let a=this.drones[r],o=this.droneOrbit+r*Il/i;if(a.x=n.x+Math.sin(o)*1.5,a.z=n.z+Math.cos(o)*1.5,a.y=1.9+Math.sin(this.time*3+r*2)*.12,a.cd-=t,a.cd>0||this.phase===`bossIntro`)continue;let s=null,c=11;for(let t of this.enemies){if(t.dead||t.spawnT>0)continue;let n=Math.hypot(t.x-a.x,t.z-a.z);n<c&&(c=n,s=t)}let l=this.boss;if(!s&&l&&l.targetable&&Math.hypot(l.x-a.x,l.z-a.z)<14&&(s=l),!s){a.cd=.15;continue}let u=Math.atan2(s.x-a.x,s.z-a.z);this.spawnProjectile({team:`player`,kind:`drone`,x:a.x,z:a.z,y:a.y,vx:Math.sin(u)*24,vz:Math.cos(u)*24,radius:.28,damage:8*n.st.dmgMul,life:.8}),a.cd=.7}let a=n.upgrades.static||0;if(a&&(n.staticTimer-=t,n.staticTimer<=0)){let t=3.6+.45*(a-1),r=(10+6*(a-1))*n.st.dmgMul,i=[];for(let r of this.enemies){if(r.dead||r.spawnT>0)continue;let a=r.x-n.x,o=r.z-n.z,s=Math.hypot(a,o);s<t+r.radius&&i.push({e:r,dx:a,dz:o,d:s})}let o=this.boss,s=o&&o.targetable&&Math.hypot(o.x-n.x,o.z-n.z)<t+o.radius;if(i.length||s){n.staticTimer=1.4;let a=[];for(let t of i)a.push({x:t.e.x,z:t.e.z,y:t.e.y+t.e.height*.6}),this.hitEnemy(t.e,r,{source:`static`,noProc:!0,dirX:t.d>.001?t.dx/t.d:0,dirZ:t.d>.001?t.dz/t.d:1,kb:1.5,stagger:.12});s&&(a.push({x:o.x,z:o.z,y:o.y+1.5}),this.hitBoss(r,{source:`static`})),this.events.emit(`staticPulse`,{x:n.x,z:n.z,radius:t,targets:a})}else n.staticTimer=0}n.upgrades.barrier&&n.shield<1&&(n.barrierTimer+=t,n.barrierTimer>=12&&(n.barrierTimer=0,n.shield=1,this.events.emit(`shieldUp`,{x:n.x,z:n.z})))}pickupUpdate(t){let n=this.player;for(let r of this.pickups){if(r.dead)continue;r.t+=t;let i=n.x-r.x,a=n.z-r.z,o=Math.hypot(i,a);if(!r.magnet&&n.alive&&r.t>.35&&(o<n.st.magnet||this.magnetAll>0||this.phase===`outro`)&&(r.magnet=!0),r.magnet&&n.alive){let n=9+r.t*8,s=i/(o||1),c=a/(o||1);if(r.vx+=(s*n-r.vx)*Math.min(1,t*10),r.vz+=(c*n-r.vz)*Math.min(1,t*10),r.y+=(1-r.y)*Math.min(1,t*8),o<.65){r.dead=!0,r.kind===`xp`?this.addXP(r.value):this.heal(r.value,`pickup`),this.events.emit(`pickup`,{kind:r.kind,value:r.value,x:r.x,z:r.z});continue}}else{r.vy-=20*t,r.y+=r.vy*t,r.y<.45&&(r.y=.45,r.vy=Math.abs(r.vy)*.35);let n=Math.exp(-3.5*t);r.vx*=n,r.vz*=n}r.x+=r.vx*t,r.z+=r.vz*t,r.magnet||this.arena.clamp(r,.5)}}separate(){let t=this.player,n=this.enemies;for(let t=0;t<n.length;t++){let r=n[t];if(!r.dead)for(let i=t+1;i<n.length;i++){let t=n[i];if(t.dead)continue;let a=t.x-r.x,o=t.z-r.z,s=r.radius+t.radius,c=a*a+o*o;if(c>=s*s)continue;let l=Math.sqrt(c),u=l>1e-4?a/l:1,d=l>1e-4?o/l:0,f=s-l,p=t.mass/(r.mass+t.mass),m=r.mass/(r.mass+t.mass);r.x-=u*f*p,r.z-=d*f*p,t.x+=u*f*m,t.z+=d*f*m}}let r=t.alive&&t.state!==`dash`&&t.state!==`skill`;if(r)for(let r of n){if(r.dead||r.spawnT>0||r.type===`hound`&&r.state===`charge`)continue;let n=r.x-t.x,i=r.z-t.z,a=r.radius+t.radius,o=n*n+i*i;if(o>=a*a)continue;let s=Math.sqrt(o),c=s>1e-4?n/s:1,l=s>1e-4?i/s:0,u=a-s,d=2/(2+r.mass),f=r.mass/(2+r.mass);r.x+=c*u*d,r.z+=l*u*d,t.x-=c*u*f,t.z-=l*u*f}let i=this.boss;if(i&&!i.dead&&i.state!==`intro`&&t.state!==`skill`&&t.state!==`dash`){let n=t.x-i.x,r=t.z-i.z,a=Math.hypot(n,r),o=i.radius+t.radius;a<o&&(t.x=i.x+(a>1e-4?n/a*o:0),t.z=i.z+(a>1e-4?r/a*o:o))}let a=this.cache;if(a){let i=r?[t,...n]:n;for(let t of i){if(t.dead)continue;let n=t.x-a.x,r=t.z-a.z,i=Math.hypot(n,r),o=a.radius+t.radius;i<o&&i>1e-4&&(t.x=a.x+n/i*o,t.z=a.z+r/i*o)}}t.state!==`skill`&&(this.arena.push(t,t.radius),this.arena.clamp(t,t.radius));for(let t of n){if(t.dead)continue;let n=this.arena.push(t,t.radius),r=this.arena.clamp(t,t.radius);(n||r)&&t.type===`hound`&&t.state===`charge`&&(Bu(this,t,.9),this.events.emit(`houndCrash`,{id:t.id,x:t.x,z:t.z}))}}cleanup(){this.enemies.some(t=>t.dead)&&(this.enemies=this.enemies.filter(t=>!t.dead)),this.projectiles.some(t=>t.dead)&&(this.projectiles=this.projectiles.filter(t=>!t.dead)),this.hazards.some(t=>t.dead)&&(this.hazards=this.hazards.filter(t=>!t.dead)),this.pickups.some(t=>t.dead)&&(this.pickups=this.pickups.filter(t=>!t.dead))}beginBossIntro(){this.phase=`bossIntro`,this.introT=0,this.roared=!1;for(let t of this.enemies)t.dead||(t.dead=!0,this.events.emit(`enemyBanished`,{id:t.id,type:t.type,x:t.x,z:t.z}));for(let t of this.projectiles)t.dead=!0;for(let t of this.hazards)t.dead=!0;this.cache=null,this.director.clearEvents(),this.magnetAll=3,this.boss=new td(this),this.events.emit(`bossIntro`,{name:Zl.name,title:Zl.title})}bossIntro(t){this.introT+=t;let n=this.introT,r=this.boss,i=this.player,a=Math.hypot(i.x,i.z);a<9&&(i.vx=(a>.01?i.x/a:0)*7,i.vz=(a>.01?i.z/a:1)*7),r.y=n<1.7?-9:-9+(r.hover+9)*Vl(Y((n-1.7)/1.5,0,1)),r.yTarget=r.y,r.facing=Math.atan2(i.x-r.x,i.z-r.z),!this.roared&&n>=3.3&&(this.roared=!0,this.events.emit(`bossRoar`,{x:r.x,z:r.z,y:r.y})),n>=6&&(this.phase=`boss`,r.state=`idle`,r.stateTime=0,r.invuln=!1,this.events.emit(`bossFightStart`,{name:Zl.name}))}onBossDefeated(){this.phase=`outro`,this.outroT=0;let t=this.boss,n={x:t.x,z:t.z},r=Math.hypot(n.x,n.z);r>14&&(n.x*=14/r,n.z*=14/r),this.portal={id:this.nextId(),x:n.x,z:n.z,radius:1.6,t:0},this.magnetAll=3,this.events.emit(`portalOpen`,{x:n.x,z:n.z})}descend(){if(!this.stats||this.state!==`victory`&&this.phase!==`outro`)return!1;this.depth=(this.depth||1)+1,this.depthHpMul=1+.3*(this.depth-1),this.depthDamageMul=1+.12*(this.depth-1),this.depthXpMul=1+.4*(this.depth-1),this.resetWorld(),this.player.respawn(Gl.x,Gl.z,.55);let t=Ql.filter(t=>t.id!==this.theme.id);return this.theme=this.rng.pick(t),this.arena.generate(this.rng,this.theme),this.director=new hd(this),this.state=`running`,this.phase=`waves`,this.time=0,this.hitstopT=0,this.slowT=0,this.slowScale=1,this.timeScale=1,this.storm=!1,this.overdrive=!1,this.magnetAll=0,this.offerQueue=[],this.pendingChoices=null,this.introT=0,this.combo={count:0,timer:0},this.milestones=new Set,this.styleState={score:0,timer:0,moves:new Set,rank:`D`,maxRank:`D`},this.stats.depth=this.depth,this.stats.theme=this.theme.name,this.stats.styleRank=`D`,this.stats.bossTime=0,this.stats.events=[],this.events.emit(`descendStart`,{depth:this.depth,theme:this.theme.name}),!0}outro(t){this.outroT+=t;let n=this.portal;if(!n)return;n.t+=t;let r=this.player;r.alive&&n.t>1&&Math.hypot(r.x-n.x,r.z-n.z)<n.radius+.3&&this.finish(`victory`)}finish(t){this.state===`running`&&(this.state=t,this.stats.time=this.time,this.stats.level=this.player.level,this.events.emit(t,{stats:this.stats}),this.events.emit(`runEnd`,{result:t,stats:this.stats}))}};function Dd(t,n=!1){let r=t[0].index!==null,i=new Set(Object.keys(t[0].attributes)),a=new Set(Object.keys(t[0].morphAttributes)),o={},s={},c=t[0].morphTargetsRelative,l=new Sr;l.morphTargetsRelative=c;let u=0;for(let d=0;d<t.length;++d){let f=t[d],p=0,m=0;if(r!==(f.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+d+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let t in f.attributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+d+`. All geometries must have compatible attributes; make sure "`+t+`" attribute exists among all geometries, or in none of them.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(f.attributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+d+`. Make sure all geometries have the same number of attributes.`),null;if(c!==f.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+d+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let n in f.morphAttributes){if(!a.has(n))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+d+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(f.morphAttributes[n].length!==t[0].morphAttributes[n].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+d+`. All geometries must have the same number of morph targets for the "`+n+`" morph attribute.`),null;s[n]===void 0&&(s[n]=[]),s[n].push(f.morphAttributes[n]),m++}if(m!==a.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+d+`. Make sure all geometries have the same number of morph attributes.`),null;if(n){let t;if(r)t=f.index.count;else if(f.attributes.position!==void 0)t=f.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+d+`. The geometry must have either an index or a position attribute`),null;l.addGroup(u,t,d),u+=t}}if(r){let n=0,r=[];for(let i=0;i<t.length;++i){let a=t[i].index;for(let t=0;t<a.count;++t)r.push(a.getX(t)+n);n+=t[i].attributes.position.count}l.setIndex(r)}for(let t in o){let n=Od(o[t]);if(!n)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+t+` attribute.`),null;l.setAttribute(t,n)}for(let t in s){let n=s[t][0].length;if(n!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[t]=[];for(let r=0;r<n;++r){let n=[];for(let i=0;i<s[t].length;++i)n.push(s[t][i][r]);let i=Od(n);if(!i)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+t+` morphAttribute.`),null;l.morphAttributes[t].push(i)}}}return l}function Od(t){let n,r,i,a=-1,o=0;for(let s=0;s<t.length;++s){let c=t[s];if(n===void 0&&(n=c.array.constructor),n!==c.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(r===void 0&&(r=c.itemSize),r!==c.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(i===void 0&&(i=c.normalized),i!==c.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(a===-1&&(a=c.gpuType),a!==c.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;o+=c.count*r}let s=new n(o),c=new sr(s,r,i),l=0;for(let n=0;n<t.length;++n){let i=t[n];if(i.isInterleavedBufferAttribute){let t=l/r;for(let n=0,a=i.count;n<a;n++)for(let a=0;a<r;a++){let r=i.getComponent(n,a);c.setComponent(n+t,a,r)}}else s.set(i.array,l);l+=i.count*r}return a!==void 0&&(c.gpuType=a),c}var kd=`
float rb_hash12(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
float rb_hash13(vec3 p3){ p3 = fract(p3 * 0.1031); p3 += dot(p3, p3.zyx + 31.32); return fract((p3.x + p3.y) * p3.z); }
vec2 rb_hash22(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973)); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.xx + p3.yz) * p3.zy); }
float rb_noise(vec2 p){ vec2 i = floor(p); vec2 f = fract(p); vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(rb_hash12(i), rb_hash12(i + vec2(1.0, 0.0)), u.x), mix(rb_hash12(i + vec2(0.0, 1.0)), rb_hash12(i + vec2(1.0, 1.0)), u.x), u.y); }
float rb_noise3(vec3 p){ vec3 i = floor(p); vec3 f = fract(p); vec3 u = f * f * (3.0 - 2.0 * f);
  float a = rb_hash13(i); float b = rb_hash13(i + vec3(1.0, 0.0, 0.0)); float c = rb_hash13(i + vec3(0.0, 1.0, 0.0)); float d = rb_hash13(i + vec3(1.0, 1.0, 0.0));
  float e = rb_hash13(i + vec3(0.0, 0.0, 1.0)); float f1 = rb_hash13(i + vec3(1.0, 0.0, 1.0)); float g = rb_hash13(i + vec3(0.0, 1.0, 1.0)); float h = rb_hash13(i + vec3(1.0, 1.0, 1.0));
  return mix(mix(mix(a, b, u.x), mix(c, d, u.x), u.y), mix(mix(e, f1, u.x), mix(g, h, u.x), u.y), u.z); }
float rb_fbm(vec2 p){ float v = 0.0; float a = 0.5; for (int i = 0; i < 5; i++) { v += a * rb_noise(p); p = p * 2.03 + vec2(17.1, 9.2); a *= 0.5; } return v; }
float rb_fbm3(vec3 p){ float v = 0.0; float a = 0.5; for (int i = 0; i < 4; i++) { v += a * rb_noise3(p); p = p * 2.02 + vec3(11.7, 5.3, 2.9); a *= 0.5; } return v; }
float rb_voronoiEdge(vec2 x){
  vec2 n = floor(x); vec2 f = fract(x); vec2 mg = vec2(0.0); vec2 mr = vec2(0.0); float md = 8.0;
  for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) {
    vec2 g = vec2(float(i), float(j)); vec2 o = rb_hash22(n + g); vec2 r = g + o - f; float d = dot(r, r);
    if (d < md) { md = d; mr = r; mg = g; }
  }
  md = 8.0;
  for (int j = -2; j <= 2; j++) for (int i = -2; i <= 2; i++) {
    vec2 g = mg + vec2(float(i), float(j)); vec2 o = rb_hash22(n + g); vec2 r = g + o - f;
    if (dot(mr - r, mr - r) > 0.00001) md = min(md, dot(0.5 * (mr + r), normalize(r - mr)));
  }
  return md;
}`,Ad=`
vec3 rb_bump(vec3 surf_pos, vec3 surf_norm, float h, float scale){
  vec2 dH = vec2(dFdx(h), dFdy(h)) * scale;
  vec3 sx = normalize(dFdx(surf_pos)); vec3 sy = normalize(dFdy(surf_pos));
  vec3 R1 = cross(sy, surf_norm); vec3 R2 = cross(surf_norm, sx);
  float det = dot(sx, R1);
  vec3 grad = sign(det) * (dH.x * R1 + dH.y * R2);
  return normalize(abs(det) * surf_norm - grad);
}`,jd={uniforms:{tDiffuse:{value:null},uTime:{value:0},uRes:{value:null},uExposure:{value:.78},uSat:{value:1.04},uContrast:{value:1.2},uVignette:{value:.7},uCA:{value:0},uGrain:{value:.03},uFlash:{value:0},uFlashColor:{value:null},uDamage:{value:0},uLowHp:{value:0},uDesat:{value:0},uTint:{value:null}},vertexShader:`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`
    uniform sampler2D tDiffuse; uniform float uTime; uniform vec2 uRes; uniform float uExposure; uniform float uSat;
    uniform float uContrast; uniform float uVignette; uniform float uCA; uniform float uGrain; uniform float uFlash;
    uniform vec3 uFlashColor; uniform float uDamage; uniform float uLowHp; uniform float uDesat; uniform vec3 uTint;
    varying vec2 vUv;
    vec3 fit(vec3 v){ vec3 a = v * (v + 0.0245786) - 0.000090537; vec3 b = v * (0.983729 * v + 0.4329510) + 0.238081; return a / b; }
    vec3 aces(vec3 c){
      const mat3 IN = mat3(vec3(0.59719, 0.07600, 0.02840), vec3(0.35458, 0.90834, 0.13383), vec3(0.04823, 0.01566, 0.83777));
      const mat3 OUT = mat3(vec3(1.60475, -0.10208, -0.00327), vec3(-0.53108, 1.10813, -0.07276), vec3(-0.07367, -0.00605, 1.07602));
      c = IN * (c / 0.6); c = fit(c); c = OUT * c; return clamp(c, 0.0, 1.0);
    }
    vec3 sRGB(vec3 c){ return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c)); }
    float hash(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
    void main(){
      vec2 dc = vUv - 0.5;
      float aspect = uRes.x / max(uRes.y, 1.0);
      vec2 dca = dc * vec2(aspect, 1.0);
      float r2 = dot(dca, dca);
      vec2 off = dc * (0.0022 + uCA * 0.03) * (0.4 + r2 * 2.2);
      vec3 col;
      col.r = texture2D(tDiffuse, vUv + off).r;
      col.g = texture2D(tDiffuse, vUv).g;
      col.b = texture2D(tDiffuse, vUv - off).b;
      col *= uExposure;
      col = aces(col);
      col = sRGB(col);
      float l = dot(col, vec3(0.2126, 0.7152, 0.0722));
      col += vec3(-0.012, 0.004, 0.03) * (1.0 - l) * (1.0 - l);
      col += vec3(0.03, 0.012, -0.02) * l * l;
      col = mix(vec3(l), col, uSat * (1.0 - uDesat * 0.85));
      col = (col - 0.5) * uContrast + 0.5;
      col = mix(col, col * vec3(0.72, 0.9, 1.25), uDesat * 0.6);
      col *= uTint;
      float vig = smoothstep(1.1, 0.22, length(dca));
      col *= mix(1.0, vig, uVignette);
      float edge = smoothstep(0.35, 0.95, length(dca));
      float pulse = 0.65 + 0.35 * sin(uTime * 7.0);
      col = mix(col, vec3(0.55, 0.02, 0.06), clamp(uDamage * edge + uLowHp * edge * pulse * 0.5, 0.0, 0.8));
      col += uFlashColor * uFlash;
      col += (hash(vUv * uRes + fract(uTime * 13.7) * 100.0) - 0.5) * uGrain;
      gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
    }`},Md=new G(1,.14,.42),Nd=new G(.25,.85,1),Pd=t=>t.index?t.toNonIndexed():t;function Fd(t){t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vW;
varying vec3 vNw;`).replace(`#include <worldpos_vertex>`,`#include <worldpos_vertex>
      vec4 rbWp = vec4(transformed, 1.0);
      vec3 rbNo = objectNormal;
      #ifdef USE_INSTANCING
        rbWp = instanceMatrix * rbWp;
        rbNo = mat3(instanceMatrix) * rbNo;
      #endif
      vW = (modelMatrix * rbWp).xyz;
      vNw = normalize(mat3(modelMatrix) * rbNo);`)}function Id(t,{tint:n=[.055,.06,.075],rough:r=.8,key:i=`stone`}={}){let a=new $i({color:16777215,roughness:r,metalness:.05});return a.onBeforeCompile=r=>{r.uniforms.uTime=t.uTime,Fd(r),r.fragmentShader=r.fragmentShader.replace(`#include <common>`,`#include <common>\nvarying vec3 vW;\nvarying vec3 vNw;\nuniform float uTime;\n${kd}\n${Ad}`).replace(`#include <color_fragment>`,`#include <color_fragment>
        vec3 an = abs(vNw);
        vec3 wp = vW * 0.9;
        float n = rb_fbm(wp.xz + wp.y * 0.7) * an.y + rb_fbm(wp.xy * vec2(1.0, 2.2)) * an.z + rb_fbm(wp.zy * vec2(1.0, 2.2)) * an.x;
        float fine = rb_noise3(vW * 6.0);
        diffuseColor.rgb = vec3(${n.join(`,`)}) * (0.6 + 0.85 * n) * (0.88 + 0.24 * fine);
        float streak = smoothstep(0.62, 0.8, rb_noise(vec2(vW.x * 0.8 + vW.z * 0.8, vW.y * 3.0)));
        diffuseColor.rgb *= 1.0 - streak * 0.3 * (1.0 - an.y);
        float rbH = n * 0.7 + fine * 0.3;`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
        roughnessFactor = clamp(roughnessFactor * (0.85 + 0.3 * fine), 0.2, 1.0);`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
        normal = rb_bump(-vViewPosition, normal, rbH, 0.9);`)},a.customProgramCacheKey=()=>`wr-`+i,a}var Ld=class{constructor(t,n,r){this.scene=t,this.renderer=n,this.quality=r,this.u={uTime:{value:0},uRift:{value:.32},uStorm:{value:0},uLightning:{value:0},uPlayer:{value:new H}},this.group=new W,t.add(this.group),this.rng=new Fl(1337),this.accentColor=Nd.clone(),this.riftColor=Md.clone(),this.focus=new H,this.lightning=0,this.thunderIn=7,this.onThunder=null,this.riftBoost=0,this.stone=Id(this.u,{key:`pillar`}),this.rock=Id(this.u,{tint:[.045,.04,.05],rough:.92,key:`rock`}),this.metal=new $i({color:1711396,metalness:.85,roughness:.32}),this.cyan=new Pr({color:Nd.clone().multiplyScalar(1.25)}),this.rift=new Pr({color:Md.clone().multiplyScalar(1.6)}),this.lights(),this.envMap(),this.sky(),this.floor(),this.rim(),this.barrier(),this.pylons(),this.abyss(),this.rocks(),this.ruins(),this.crack(),this.motes(),this.fog(),this.pillars=new Rd(this)}lights(){let t=this.scene;this.hemi=new Ca(4872834,1182224,.5),t.add(this.hemi);let n=new Ba(13031167,2.2);n.castShadow=this.quality.shadows,n.shadow.mapSize.set(this.quality.shadowSize,this.quality.shadowSize);let r=n.shadow.camera;r.left=-24,r.right=24,r.top=24,r.bottom=-24,r.near=1,r.far=110,n.shadow.bias=-6e-4,n.shadow.normalBias=.035,n.shadow.radius=2.2,this.keyOffset=new H(-16,34,14),t.add(n,n.target),this.key=n,this.rimLight=new Ba(16734870,.7),this.rimLight.position.set(8,14,-34),t.add(this.rimLight,this.rimLight.target),this.fillLight=new Ba(9681151,1.1),this.fillLight.position.set(14,9,10),t.add(this.fillLight,this.fillLight.target),this.riftLight=new La(16727930,2.5,18,1.9),this.riftLight.position.set(0,1.2,0),t.add(this.riftLight)}applyTheme(t){t&&(this.theme=t,this.scene.fog?.color?.setHex(t.fog),this.hemi.color.setHex(t.hemiSky),this.hemi.groundColor.setHex(t.hemiGround),this.key.color.setHex(t.key),this.fillLight.color.setHex(t.fill),this.rimLight.color.setHex(t.rim),this.riftLight.color.setHex(t.rift),this.accentColor.setHex(t.accentHex),this.riftColor.setHex(t.rift),this.cyan.color.copy(this.accentColor).multiplyScalar(1.2),this.rift.color.copy(this.riftColor).multiplyScalar(1.5))}envMap(){let t=new On,n=new Zi({side:1,vertexShader:`varying vec3 vD; void main(){ vD = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,fragmentShader:`varying vec3 vD; void main(){
        vec3 d = normalize(vD);
          vec3 top = vec3(0.03, 0.05, 0.13); vec3 hor = vec3(0.12, 0.06, 0.17); vec3 bot = vec3(0.02, 0.015, 0.028);
        vec3 c = mix(hor, top, smoothstep(0.0, 0.65, d.y)); c = mix(c, bot, smoothstep(0.0, -0.45, d.y));
        c += vec3(1.1, 0.25, 0.5) * pow(max(0.0, dot(d, normalize(vec3(0.0, 0.22, -1.0)))), 14.0);
        c += vec3(0.7, 0.8, 1.2) * pow(max(0.0, dot(d, normalize(vec3(-0.45, 0.8, 0.35)))), 24.0) * 2.0;
        c += vec3(0.2, 0.7, 1.0) * pow(max(0.0, dot(d, normalize(vec3(0.9, 0.1, 0.4)))), 40.0) * 1.5;
        gl_FragColor = vec4(c, 1.0); }`});t.add(new K(new Vi(50,48,24),n));let r=new Mo(this.renderer);this.scene.environment=r.fromScene(t,.03).texture,this.scene.environmentIntensity=.35,r.dispose(),n.dispose()}sky(){let t=this.u,n=new Zi({side:1,depthWrite:!1,uniforms:{uTime:t.uTime,uRift:t.uRift,uLightning:t.uLightning,uStorm:t.uStorm},vertexShader:`varying vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0); gl_Position = p.xyww; }`,fragmentShader:`
        uniform float uTime; uniform float uRift; uniform float uLightning; uniform float uStorm;
        varying vec3 vD;
        ${kd}
        void main(){
          vec3 d = normalize(vD); float h = d.y;
          vec3 col = mix(vec3(0.055, 0.03, 0.075), vec3(0.016, 0.018, 0.042), smoothstep(-0.05, 0.25, h));
          col = mix(col, vec3(0.006, 0.008, 0.022), smoothstep(0.25, 0.9, h));
          col = mix(col, vec3(0.022, 0.008, 0.02), smoothstep(0.0, -0.35, h));
          vec2 sp = d.xz / (abs(d.y) + 0.35);
          float n = rb_fbm(sp * 1.4 + vec2(uTime * 0.004, 0.0));
          float n2 = rb_fbm(sp * 3.2 - vec2(0.0, uTime * 0.006));
          vec3 neb = mix(vec3(0.38, 0.06, 0.26), vec3(0.06, 0.2, 0.42), n2);
          col += neb * smoothstep(0.42, 0.85, n) * 0.32 * smoothstep(-0.08, 0.3, h);
          vec2 suv = vec2(atan(d.z, d.x), asin(clamp(d.y, -1.0, 1.0))) * 110.0;
          vec2 cell = floor(suv); vec2 f = fract(suv) - 0.5;
          float rnd = rb_hash12(cell); vec2 o = (rb_hash22(cell) - 0.5) * 0.6;
          float star = smoothstep(0.13, 0.0, length(f - o)) * step(0.982, rnd);
          star *= 0.55 + 0.45 * sin(uTime * 2.3 + rnd * 90.0);
          col += vec3(0.8, 0.86, 1.0) * star * smoothstep(0.03, 0.35, h) * (1.0 - smoothstep(0.5, 0.9, n) * 0.7);
          float ax = atan(d.x, -d.z);
          float ay = asin(clamp(d.y, -1.0, 1.0)) - 0.36;
          float wob = sin(ay * 9.0 + rb_noise(vec2(ay * 5.0, uTime * 0.12)) * 2.2) * 0.1 + (rb_noise(vec2(ay * 22.0, 3.0)) - 0.5) * 0.07;
          float tear = abs(ax * 2.6 + wob);
          float mask = smoothstep(0.62, 0.0, abs(ay));
          float core = smoothstep(0.05, 0.0, tear) * mask;
          float glow = exp(-tear * 7.0) * mask;
          float rift = 0.6 + uRift * 0.9;
          col += vec3(1.0, 0.22, 0.52) * glow * 0.5 * rift + vec3(1.0, 0.85, 0.95) * core * 2.2 * rift;
          col += vec3(0.5, 0.55, 1.0) * uLightning * smoothstep(0.35, 0.8, n) * 1.6 * smoothstep(-0.1, 0.2, h);
          col += vec3(0.04, 0.06, 0.12) * uStorm;
          gl_FragColor = vec4(col, 1.0);
        }`});this.skyMesh=new K(new Vi(420,64,32),n),this.skyMesh.frustumCulled=!1,this.skyMesh.renderOrder=-10,this.scene.add(this.skyMesh)}floor(){let t=this.u,n=new $i({color:16777215,roughness:.82,metalness:.06});n.onBeforeCompile=n=>{Object.assign(n.uniforms,{uTime:t.uTime,uRift:t.uRift,uStorm:t.uStorm,uPlayer:t.uPlayer}),Fd(n),n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`#include <common>\nvarying vec3 vW;\nvarying vec3 vNw;\nuniform float uTime; uniform float uRift; uniform float uStorm; uniform vec3 uPlayer;\n${kd}\n${Ad}`).replace(`#include <color_fragment>`,`#include <color_fragment>
          vec2 fp = vW.xz; float fr = length(fp); float fang = atan(fp.y, fp.x);
          float ringW = 2.7; float ringF = fr / ringW; float ringI = floor(ringF); float ringFr = fract(ringF);
          float segCount = max(8.0, floor(6.2831853 * (ringI + 0.5) * ringW / 3.0));
          float segOff = rb_hash12(vec2(ringI, 4.7));
          float segF = (fang / 6.2831853 + 0.5 + segOff) * segCount;
          float segI = mod(floor(segF), segCount); float segFr = fract(segF);
          float dRing = min(ringFr, 1.0 - ringFr) * ringW;
          float arc = 6.2831853 * max(fr, 0.5) / segCount;
          float dSeg = min(segFr, 1.0 - segFr) * arc;
          float dEdge = min(dRing, dSeg);
          float aaw = fwidth(fr) * 1.3 + 0.002; float gw = 0.045;
          float groove = 1.0 - smoothstep(gw, gw + aaw, dEdge);
          float bevel = smoothstep(gw, gw + 0.2, dEdge);
          vec2 tid = vec2(ringI, segI);
          float tr = rb_hash12(tid * 1.37 + 0.5); float tr2 = rb_hash12(tid * 2.11 + 7.0);
          float grime = rb_fbm(fp * 0.33); float fine = rb_noise(fp * 7.0);
          vec3 st = mix(vec3(0.020, 0.022, 0.030), vec3(0.048, 0.050, 0.064), tr);
          st *= 0.74 + 0.5 * grime; st *= 0.9 + 0.2 * fine;
          st += vec3(0.022, 0.023, 0.026) * (1.0 - smoothstep(gw + 0.01, gw + 0.12, dEdge)) * (1.0 - groove);
          float crackN = abs(rb_noise(fp * 1.3 + tr * 17.0) * 2.0 - 1.0);
          float crack = (1.0 - smoothstep(0.0, 0.035 + aaw * 0.6, crackN)) * step(0.7, tr2);
          st *= 1.0 - crack * 0.65;
          float wet = smoothstep(0.6, 0.68, rb_fbm(fp * 0.085 + 13.0)) * (1.0 - groove);
          st *= 1.0 - wet * 0.28;
          diffuseColor.rgb = mix(st, vec3(0.011, 0.011, 0.015), groove);
          float rbR = mix(0.72 + tr * 0.24, 0.97, groove); rbR = mix(rbR, 0.22, wet);
          float rbH = bevel * 0.7 + grime * 0.22 + fine * 0.05 - crack * 0.35;
          float ringEdge = 1.0 - smoothstep(gw * 0.55, gw * 0.55 + aaw, dRing);
          float segEdge = 1.0 - smoothstep(gw * 0.55, gw * 0.55 + aaw, dSeg);
          float nearRing = floor(fr / ringW + 0.5);
          float veinRing = ringEdge * step(0.5, nearRing) * step(nearRing, 2.5);
          float veinSeg = segEdge * step(ringI, 1.5) * step(0.4, rb_hash12(tid + 3.3));
          float pulse = 0.55 + 0.45 * sin(fr * 1.4 - uTime * 2.6);
          vec3 rc = vec3(1.0, 0.12, 0.38);
          vec3 rbEm = rc * (veinRing + veinSeg) * pulse * (0.3 + uRift * 0.9) * exp(-fr * 0.16);
          float outer = ringEdge * step(6.5, nearRing) * step(nearRing, 7.5);
          rbEm += vec3(0.15, 0.7, 1.0) * outer * (0.4 + 0.2 * sin(uTime * 1.5 + fang * 6.0));
          rbEm += rc * groove * smoothstep(0.78, 1.0, rb_noise(fp * 0.22 + uTime * 0.04)) * (0.22 + uStorm * 0.4);
          float pd = length(fp - uPlayer.xz);
          rbEm += vec3(0.2, 0.75, 1.0) * groove * exp(-pd * 1.6) * 0.18;`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
roughnessFactor = rbR;`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
normal = rb_bump(-vViewPosition, normal, rbH, 0.06);`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
totalEmissiveRadiance += rbEm;`)},n.customProgramCacheKey=()=>`wr-floor`,this.floorMesh=new K(new Mi(21.65,160),n),this.floorMesh.rotation.x=-Math.PI/2,this.floorMesh.receiveShadow=!0,this.group.add(this.floorMesh)}rim(){let t=this.group,n=new K(new Bi(21.6,22.7,160,1),this.metal);n.rotation.x=-Math.PI/2,n.position.y=.01,n.receiveShadow=!0,t.add(n);let r=new K(new Bi(21.56,21.7,160,1),this.cyan);r.rotation.x=-Math.PI/2,r.position.y=.02,t.add(r);let i=new K(new Bi(22.6,22.68,160,1),this.rift);i.rotation.x=-Math.PI/2,i.position.y=.025,t.add(i);let a=new K(new Ni(22.7,22.7,1.4,160,1,!0),this.metal);a.position.y=-.7,t.add(a);let o=new Ni(22.7,5,22,72,10,!0),s=o.attributes.position,c=new H;for(let t=0;t<s.count;t++){c.fromBufferAttribute(s,t);let n=(c.y+11)/22,r=Math.atan2(c.z,c.x),i=1+(Math.sin(r*7+c.y*.6)*.5+Math.sin(r*13-c.y*1.3)*.35+(this.rng.next()-.5)*1.4)*.07*(1-n*.6);n<.98&&(c.x*=i,c.z*=i,c.y+=(this.rng.next()-.5)*.8),s.setXYZ(t,c.x,c.y,c.z)}o.computeVertexNormals();let l=new K(o,this.rock);l.position.y=-12.4,t.add(l);let u=new Zi({transparent:!0,blending:2,depthWrite:!1,uniforms:{uTime:this.u.uTime},vertexShader:`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,fragmentShader:`uniform float uTime; varying vec2 vUv; void main(){ float a = pow(vUv.y, 3.0) * (0.6 + 0.4 * sin(vUv.x * 60.0 + uTime)); gl_FragColor = vec4(vec3(1.0, 0.15, 0.4) * a * 0.9, a); }`}),d=new K(new Ni(22.75,18,6,96,1,!0),u);d.position.y=-4.4,t.add(d)}barrier(){let t=new Zi({transparent:!0,blending:2,depthWrite:!1,side:2,uniforms:{uTime:this.u.uTime,uPlayer:this.u.uPlayer},vertexShader:`varying vec2 vUv; varying vec3 vW; void main(){ vUv = uv; vW = (modelMatrix * vec4(position,1.0)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vW,1.0); }`,fragmentShader:`
        uniform float uTime; uniform vec3 uPlayer; varying vec2 vUv; varying vec3 vW;
        void main(){
          float fade = pow(1.0 - vUv.y, 2.4);
          float a = vUv.x * 220.0;
          float lines = smoothstep(0.86, 1.0, abs(fract(a) - 0.5) * 2.0);
          float hz = smoothstep(0.82, 1.0, abs(fract(vUv.y * 9.0 - uTime * 0.4) - 0.5) * 2.0);
          float scan = smoothstep(0.92, 1.0, sin(vUv.y * 30.0 - uTime * 2.5)) * 0.6;
          float prox = exp(-max(0.0, distance(vW.xz, uPlayer.xz) - 1.0) * 0.5);
          float i = fade * (0.05 + lines * 0.06 + scan * 0.05) + prox * fade * (0.35 + lines * 0.9 + hz * 0.6);
          gl_FragColor = vec4(vec3(0.25, 0.8, 1.0) * i, i);
        }`}),n=new K(new Ni(21.62,21.62,2.8,160,1,!0),t);n.position.y=1.4,n.renderOrder=5,this.group.add(n)}pylons(){let t=[],n=new Ni(.75,.95,.6,6);n.translate(0,.3,0),t.push(n);let r=new Ni(.32,.5,2.6,6);r.translate(0,1.9,0),t.push(r);let i=new Ni(.55,.55,.22,6);i.translate(0,3.05,0),t.push(i);let a=new ri(Dd(t.map(t=>{if(!t.index)return t;let n=t.toNonIndexed();return t.dispose(),n})),this.stone,16),o=new Ri(.32,0);o.scale(1,1.8,1),this.caps=new ri(o,this.cyan,16);let s=new Gt,c=new St,l=new H(1,1,1);for(let t=0;t<16;t++){let n=t/16*Math.PI*2+.1,r=Math.sin(n)*22.15,i=Math.cos(n)*22.15;c.setFromAxisAngle(new H(0,1,0),n),s.compose(new H(r,0,i),c,new H(1,1,1)),a.setMatrixAt(t,s),c.setFromAxisAngle(new H(0,1,0),n+Math.PI/4),s.compose(new H(r,3.75,i),c,l),this.caps.setMatrixAt(t,s)}this.caps.instanceMatrix.needsUpdate=!0,a.castShadow=!0,a.receiveShadow=!0,this.group.add(a,this.caps)}abyss(){let t=this.u,n=new Zi({uniforms:{uTime:t.uTime,uRift:t.uRift},fog:!1,vertexShader:`varying vec3 vW; void main(){ vW = (modelMatrix * vec4(position,1.0)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vW,1.0); }`,fragmentShader:`
        uniform float uTime; uniform float uRift; varying vec3 vW;
        ${kd}
        void main(){
          vec2 p = vW.xz; float r = length(p);
          float n = rb_fbm(p * 0.018 + vec2(uTime * 0.008, 0.0));
          float n2 = rb_fbm(p * 0.045 + n * 2.5 - uTime * 0.012);
          float veins = smoothstep(0.075, 0.0, abs(n2 - 0.5));
          vec3 gc = mix(vec3(1.0, 0.12, 0.42), vec3(0.18, 0.4, 1.0), smoothstep(0.35, 0.65, n));
          vec3 col = vec3(0.012, 0.008, 0.022) + gc * veins * 0.85;
          col += vec3(0.8, 0.06, 0.3) * exp(-r / 30.0) * (0.8 + uRift * 0.8);
          col += gc * smoothstep(0.55, 0.9, n) * 0.08;
          col *= exp(-r / 210.0);
          gl_FragColor = vec4(col, 1.0);
        }`}),r=new K(new Mi(420,64),n);r.rotation.x=-Math.PI/2,r.position.y=-44,this.group.add(r);let i=(n,r,i)=>new Zi({transparent:!0,depthWrite:!1,uniforms:{uTime:t.uTime},vertexShader:`varying vec3 vW; void main(){ vW = (modelMatrix * vec4(position,1.0)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vW,1.0); }`,fragmentShader:`
          uniform float uTime; varying vec3 vW;
          ${kd}
          void main(){
            vec2 p = vW.xz * ${r.toFixed(3)};
            float n = rb_fbm(p + vec2(uTime * 0.02, uTime * 0.013));
            float r = length(vW.xz);
            float a = smoothstep(0.35, 0.8, n) * smoothstep(22.0, 30.0, r) * (1.0 - smoothstep(110.0, 160.0, r));
            gl_FragColor = vec4(vec3(${i.join(`,`)}), a * 0.55);
          }`});for(let[t,n,r]of[[-7,.05,[.09,.05,.12]],[-19,.035,[.12,.04,.12]]]){let a=new K(new Mi(170,48),i(t,n,r));a.rotation.x=-Math.PI/2,a.position.y=t,a.renderOrder=2,this.group.add(a)}}rocks(){let t=new Li(1,1),n=t.attributes.position,r=new H;for(let t=0;t<n.count;t++)r.fromBufferAttribute(n,t),r.multiplyScalar(1+Math.sin(r.x*5.1+r.y*3.3)*.12+Math.sin(r.z*4.7-r.x*2.1)*.1),r.y>.35&&(r.y=.35+(r.y-.35)*.3),n.setXYZ(t,r.x,r.y,r.z);let i=Pd(t);i.computeVertexNormals(),this.rockMesh=new ri(i,this.rock,44);let a=new Ri(.5,0);a.scale(.6,1.6,.6),this.crystals=new ri(a,this.rift,44),this.rockData=[];for(let t=0;t<44;t++){let t=this.rng.range(0,Math.PI*2),n=this.rng.range(27,78),r=this.rng.range(.8,4.8)*(n>50?1.6:1);this.rockData.push({x:Math.sin(t)*n,z:Math.cos(t)*n,y:this.rng.range(-30,1.5),s:r,sy:r*this.rng.range(.7,1.4),rot:this.rng.range(0,Math.PI*2),spin:this.rng.range(-.05,.05),bob:this.rng.range(0,Math.PI*2),crystal:this.rng.chance(.45)})}this.group.add(this.rockMesh,this.crystals),this.animateRocks(0)}animateRocks(t){let n=new Gt,r=new St,i=new tn,a=new H,o=new H,s=0;for(let c=0;c<this.rockData.length;c++){let l=this.rockData[c],u=l.y+Math.sin(t*.35+l.bob)*.6;if(i.set(.2*Math.sin(l.bob),l.rot+t*l.spin,.15*Math.cos(l.bob)),r.setFromEuler(i),a.set(l.x,u,l.z),o.set(l.s,l.sy,l.s),n.compose(a,r,o),this.rockMesh.setMatrixAt(c,n),l.crystal){a.set(l.x,u+l.sy*.55+.5,l.z),i.set(0,t*.6+l.bob,.25),r.setFromEuler(i);let c=Math.min(1.8,l.s*.45);o.set(c,c,c),n.compose(a,r,o),this.crystals.setMatrixAt(s++,n)}}this.crystals.count=s,this.rockMesh.instanceMatrix.needsUpdate=!0,this.crystals.instanceMatrix.needsUpdate=!0}ruins(){let t=this.rng,n=[],r=[];for(let i=0;i<13;i++){let a=i/13*Math.PI*2+t.range(-.15,.15),o=t.range(95,150),s=Math.sin(a)*o,c=Math.cos(a)*o,l=t.range(-34,-10),u=t.range(30,78),d=t.range(4,9),f=new Li(d*1.8,1);f.scale(1,.7,1),f.translate(s,l-d*.6,c),n.push(Pd(f));let p=l,m=t.int(3,6);for(let i=0;i<m;i++){let i=u/m*t.range(.8,1.2),o=new ji(d,i,d*t.range(.8,1.1));if(o.rotateY(t.range(-.1,.1)+a),o.translate(s+t.range(-.4,.4),p+i/2,c+t.range(-.4,.4)),n.push(o.toNonIndexed()),t.chance(.7)){let n=new ji(d*1.02,.35,d*1.02);n.rotateY(a),n.translate(s,p+i*t.range(.3,.9),c),r.push(n.toNonIndexed())}p+=i,d*=t.range(.72,.92)}let h=new Pi(d*.7,t.range(6,16),4);h.rotateY(a),h.translate(s,p+4,c),n.push(h.toNonIndexed())}let i=new Hi(46,2.6,10,120,Math.PI*1.62);i.rotateZ(Math.PI*.69),i.translate(0,20,-165),n.push(i.toNonIndexed());let a=new Hi(43.2,.35,6,120,Math.PI*1.6);a.rotateZ(Math.PI*.695),a.translate(0,20,-163.5),r.push(a.toNonIndexed());for(let r=0;r<7;r++){let r=new ji(t.range(2,5),t.range(4,9),t.range(2,4));r.rotateZ(t.range(0,3)),r.rotateX(t.range(0,3)),r.translate(t.range(-30,40),t.range(-10,50),-160+t.range(-8,8)),n.push(r.toNonIndexed())}this.group.add(new K(Dd(n),new $i({color:1381918,roughness:.9,metalness:.1}))),this.group.add(new K(Dd(r),new Pr({color:new G(.9,.15,.4).multiplyScalar(2.2)})))}crack(){let t=this.u,n=new Zi({transparent:!0,blending:2,depthWrite:!1,uniforms:{uTime:t.uTime,uRift:t.uRift},vertexShader:`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,fragmentShader:`
        uniform float uTime; uniform float uRift; varying vec2 vUv;
        ${kd}
        void main(){
          vec2 p = (vUv - 0.5) * 13.0; float r = length(p);
          vec2 q = p * 0.6 + vec2(rb_fbm(p * 0.45 + 3.0), rb_fbm(p * 0.45 - 2.0)) * 1.3;
          float e = rb_voronoiEdge(q);
          float sel = smoothstep(0.3, 0.6, rb_noise(q * 0.7 + 4.0));
          float reach = 1.7 + uRift * 2.6;
          float fall = smoothstep(reach, reach * 0.25, r);
          float crack = smoothstep(0.09, 0.0, e) * sel * fall;
          float core = smoothstep(0.03, 0.0, e) * sel * fall;
          float pulse = 0.7 + 0.3 * sin(uTime * 2.2 - r * 1.6);
          float center = exp(-r * 2.2) * (0.35 + uRift * 0.35);
          vec3 col = vec3(1.0, 0.13, 0.4) * (crack * 0.34 + center * 0.05) * pulse + vec3(1.0, 0.8, 0.9) * core * 0.22 * pulse;
          float a = clamp(crack * 0.5 + core * 0.24 + center * 0.06, 0.0, 1.0);
          gl_FragColor = vec4(col * (0.35 + uRift * 0.6), a);
        }`}),r=new K(new zi(13,13),n);r.rotation.x=-Math.PI/2,r.position.y=.03,r.renderOrder=3,this.group.add(r)}motes(){let t=Math.round(700*this.quality.particles),n=new Sr,r=new Float32Array(t*3),i=new Float32Array(t);for(let n=0;n<t;n++)r[n*3]=this.rng.next(),r[n*3+1]=this.rng.next(),r[n*3+2]=this.rng.next(),i[n]=this.rng.next();n.setAttribute(`position`,new sr(r,3)),n.setAttribute(`aSeed`,new sr(i,1)),this.motesGeo=n;let a=new Zi({transparent:!0,blending:2,depthWrite:!1,uniforms:{uTime:this.u.uTime,uCenter:{value:this.focus},uScale:{value:1}},vertexShader:`
        attribute float aSeed; uniform float uTime; uniform vec3 uCenter; uniform float uScale;
        varying float vA; varying float vEmber;
        void main(){
          vec3 p = position * vec3(48.0, 10.0, 48.0);
          p.x += sin(uTime * 0.13 + aSeed * 6.28) * 1.6 + uTime * 0.3;
          p.z += cos(uTime * 0.11 + aSeed * 4.0) * 1.6 + uTime * 0.12;
          p.y = mod(p.y + uTime * (0.12 + aSeed * 0.3), 10.0) - 0.5;
          vec2 rel = mod(p.xz - uCenter.xz + 24.0, 48.0) - 24.0;
          p.xz = uCenter.xz + rel;
          vEmber = step(0.86, aSeed);
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          gl_PointSize = (1.2 + aSeed * 1.8 + vEmber * 1.2) * uScale * (22.0 / -mv.z);
          gl_Position = projectionMatrix * mv;
          float tw = 0.5 + 0.5 * sin(uTime * (1.0 + aSeed * 3.0) + aSeed * 40.0);
          vA = tw * smoothstep(-0.5, 1.5, p.y) * (1.0 - smoothstep(7.0, 9.5, p.y));
        }`,fragmentShader:`
        varying float vA; varying float vEmber;
        void main(){
          float d = length(gl_PointCoord - 0.5) * 2.0;
          float a = smoothstep(1.0, 0.0, d);
          vec3 c = mix(vec3(0.6, 0.75, 1.0) * 0.6, vec3(1.0, 0.3, 0.55) * 1.8, vEmber);
          gl_FragColor = vec4(c * a * vA, a * vA);
        }`});this.moteMesh=new Ti(n,a),this.moteMesh.frustumCulled=!1,this.group.add(this.moteMesh);let o=Math.round(260*this.quality.particles),s=new Sr,c=new Float32Array(o*3);for(let t=0;t<o*3;t++)c[t]=this.rng.next();s.setAttribute(`position`,new sr(c,3));let l=new Zi({transparent:!0,blending:2,depthWrite:!1,uniforms:{uTime:this.u.uTime,uRift:this.u.uRift,uScale:{value:1}},vertexShader:`
        uniform float uTime; uniform float uRift; uniform float uScale; varying float vA;
        void main(){
          float H = 9.0; float sp = 0.5 + position.y * 0.9;
          float y = mod(uTime * sp + position.z * H, H);
          float r0 = sqrt(position.x) * (2.4 + uRift * 2.0);
          float ang = position.z * 50.0 + y * 0.45 + uTime * 0.2;
          float r = r0 + y * 0.18;
          vec3 p = vec3(cos(ang) * r, y, sin(ang) * r);
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          float life = y / H;
          gl_PointSize = (1.1 + 1.2 * (1.0 - life)) * uScale * (18.0 / -mv.z) * (0.6 + uRift * 0.6);
          gl_Position = projectionMatrix * mv;
          vA = smoothstep(0.0, 0.08, life) * (1.0 - life) * (0.22 + uRift * 0.45);
        }`,fragmentShader:`
        varying float vA;
        void main(){ float d = length(gl_PointCoord - 0.5) * 2.0; float a = smoothstep(1.0, 0.0, d); gl_FragColor = vec4(vec3(1.0, 0.28, 0.5) * 2.2 * a * vA, a * vA); }`});this.embers=new Ti(s,l),this.embers.frustumCulled=!1,this.group.add(this.embers)}fog(){let t=new Zi({transparent:!0,depthWrite:!1,uniforms:{uTime:this.u.uTime},vertexShader:`varying vec2 vUv; varying float vSeed; attribute float aSeed; void main(){ vUv = uv; vSeed = aSeed; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,fragmentShader:`
        uniform float uTime; varying vec2 vUv; varying float vSeed;
        ${kd}
        void main(){
          vec2 p = vUv - 0.5; float r = length(p) * 2.0;
          float n = rb_fbm(vUv * 3.0 + vec2(uTime * 0.03 + vSeed * 10.0, vSeed * 7.0));
          float a = smoothstep(1.0, 0.2, r) * smoothstep(0.3, 0.75, n) * 0.5;
          gl_FragColor = vec4(vec3(0.11, 0.06, 0.14), a);
        }`}),n=[];for(let t=0;t<22;t++){let r=t/22*Math.PI*2+this.rng.range(-.1,.1),i=this.rng.range(25,33),a=this.rng.range(14,22),o=new zi(a,a*.55);o.rotateX(-Math.PI/2+.25),o.rotateY(-r),o.translate(Math.sin(r)*i,this.rng.range(-3.5,-.8),Math.cos(r)*i),o.setAttribute(`aSeed`,new sr(new Float32Array(o.attributes.position.count).fill(this.rng.next()),1)),n.push(o)}let r=new K(Dd(n),t);r.renderOrder=4,this.group.add(r)}flashLightning(t=1){this.lightning=Math.max(this.lightning,t)}update(t,n,r,i,a){let o=this.u;o.uTime.value=n,this.focus.copy(r),o.uRift.value+=((a.rift??.32)+this.riftBoost-o.uRift.value)*Math.min(1,t*2.5),this.riftBoost=Math.max(0,this.riftBoost-t*1.5),o.uStorm.value+=(+!!a.storm-o.uStorm.value)*Math.min(1,t*2),a.player&&o.uPlayer.value.copy(a.player),this.key.position.copy(r).add(this.keyOffset),this.key.target.position.copy(r),this.rimLight.target.position.copy(r),this.fillLight.position.set(r.x+14,r.y+9,r.z+10),this.fillLight.target.position.copy(r),this.skyMesh.position.copy(i.position);let s=o.uRift.value;if(this.riftLight.intensity=1.5+s*5+Math.sin(n*2.2)*.8,this.thunderIn-=t,this.thunderIn<=0){let t=o.uStorm.value>.5;this.thunderIn=t?1.2+Math.random()*2.5:7+Math.random()*10,this.flashLightning(t?1:.6),this.onThunder&&this.onThunder(t)}if(this.lightning>0){this.lightning=Math.max(0,this.lightning-t*3.2);let r=this.lightning*(.6+.4*Math.sin(n*60));o.uLightning.value=r,this.hemi.intensity=.5+r*1.1}else o.uLightning.value=0,this.hemi.intensity=.5+o.uStorm.value*.16;this.cyan.color.copy(this.accentColor).multiplyScalar(1.1+Math.sin(n*2)*.18),this.animateRocks(n)}},Rd=class{constructor(t){this.env=t,this.group=new W,t.group.add(this.group),this.views=new Map,this.version=-1,this.cyan=new Pr({color:Nd.clone().multiplyScalar(1.15)}),this.rift=new Pr({color:Md.clone().multiplyScalar(1.35)}),this.onMove=null}build(t){let n=new Fl(t.seed),r=[],i=[],a=t.r,o=t.kind===`broken`?t.height*.5:t.height,s=(t,n=r)=>n.push(t.index?t.toNonIndexed():t);if(t.kind===`obelisk`){let t=new Ni(a*1.2,a*1.35,.5,4);t.rotateY(Math.PI/4),t.translate(0,.25,0),s(t);let n=new Ni(a*.5,a*.92,o,4,1);n.rotateY(Math.PI/4),n.translate(0,.5+o/2,0),s(n);for(let t=0;t<4;t++){let n=new ji(.07,o*.7,.07),r=t/4*Math.PI*2;n.rotateZ(.05),n.translate(Math.sin(r)*a*.66,.5+o*.45,Math.cos(r)*a*.66),s(n,i)}}else{let r=new Ni(a*1.12,a*1.25,.55,8);r.translate(0,.27,0),s(r);let c=t.kind===`broken`?2:n.int(3,4),l=.55,u=(o-1)/c;for(let t=0;t<c;t++){let r=a*n.range(.8,.9),o=new Ni(r,r*1.02,u-.06,8);if(o.rotateY(n.range(0,.4)),o.translate(n.range(-.03,.03),l+u/2,n.range(-.03,.03)),s(o),t===1||c===2){let t=new Ni(r*1.015,r*1.015,.12,8,1,!0);t.translate(0,l+u*.5,0),s(t,i)}l+=u}if(t.kind===`broken`){let t=new Ni(a*.35,a*.85,.9,7),r=t.attributes.position;for(let t=0;t<r.count;t++)r.getY(t)>0&&r.setY(t,r.getY(t)+n.range(-.4,.5));t.translate(0,l+.45,0),s(t);for(let t=0;t<3;t++){let t=new Ii(n.range(.2,.42),0),r=n.range(0,Math.PI*2);t.translate(Math.sin(r)*a*1.45,.15,Math.cos(r)*a*1.45),s(t)}}else{let t=new Ni(a*1.08,a*.92,.45,8);t.translate(0,l+.22,0),s(t);let n=new Ni(a*.95,a*1.08,.25,8);n.translate(0,l+.57,0),s(n)}for(let t=0;t<2;t++){let t=new ji(.06,o*.32,.06),r=n.range(0,Math.PI*2);t.translate(Math.sin(r)*a*.86,1.2+o*.2,Math.cos(r)*a*.86),s(t,i)}}let c=new W,l=this.env.stone.clone();l.transparent=!0,l.opacity=1,l.onBeforeCompile=this.env.stone.onBeforeCompile,l.customProgramCacheKey=this.env.stone.customProgramCacheKey;let u=(t.h<.5?this.rift:this.cyan).clone();u.transparent=!0;let d=new K(Dd(r),l);d.castShadow=!0,d.receiveShadow=!0,c.add(d),i.length&&c.add(new K(Dd(i),u));let f=null;if(t.kind===`obelisk`){let t=new Ri(a*.42,0);t.scale(1,1.7,1),f=new K(t,u),f.position.y=o+1.6,c.add(f)}return c.position.set(t.x,0,t.z),c.rotation.y=t.rot,this.group.add(c),{group:c,height:o+1.2,crystal:f,lastH:t.h,dust:0,seed:t.seed,fadeMat:l,glowMat:u}}update(t,n,r,i,a){if(r.version!==this.version){this.version=r.version;let t=new Set;for(let n of r.obstacles)t.add(n.id),this.views.has(n.id)||this.views.set(n.id,this.build(n));for(let[n,r]of this.views)t.has(n)||(this.group.remove(r.group),r.group.traverse(t=>t.geometry&&t.geometry.dispose()),this.views.delete(n))}for(let o of r.obstacles){let r=this.views.get(o.id);if(!r)continue;let s=o.h*o.h*(3-2*o.h),c=Math.abs(o.h-r.lastH)>1e-5;r.lastH=o.h;let l=c?Math.sin(n*60+r.seed)*.04:0;if(r.group.position.set(o.x+l,-(1-s)*(r.height+.3),o.z),r.group.visible=o.h>.001,r.crystal&&(r.crystal.rotation.y=n*.8,r.crystal.position.y=r.height+.4+Math.sin(n*1.6+r.seed)*.25),c&&this.onMove&&(r.dust-=t,r.dust<=0&&(r.dust=.07,this.onMove(o))),i&&a&&r.fadeMat){let n=o.x-a.x,s=o.z-a.z,c=i.position.x-a.x,l=i.position.z-a.z,u=c*c+l*l||1,d=Math.max(0,Math.min(1,(n*c+s*l)/u)),f=a.x+c*d,p=a.z+l*d,m=d<.97&&Math.hypot(o.x-f,o.z-p)<o.r+.55,h=Math.hypot(i.position.x-o.x,i.position.z-o.z)<o.r+2.4,g=m||h?.12:1,_=r.fadeMat.opacity,v=_+(g-_)*Math.min(1,t*10);r.fadeMat.opacity=v,r.glowMat.opacity=v*.35,r.group.visible=o.h>.001&&v>.08}}}},zd=new G(.4,.92,1),Bd=new G(1,.25,.45),Vd=new G(1,.72,.3);function Hd(t,n={}){return new Pr({color:t,transparent:!0,blending:2,depthWrite:!1,side:2,toneMapped:!1,...n})}var Ud=class{constructor(t,n){this.scene=t,this.quality=n,this.root=new W,t.add(this.root),this.rig=null,this.playerTrailT=0,this.particles(n.particles),this.slashes(),this.slashColor=zd.clone(),this.shockRings(),this.projectilePool(),this.pickupPool(),this.hazardPool(),this.beamMesh(),this.cacheMesh(),this.portalMesh(),this.bossAura()}particles(t){this.max=Math.round(2200*t);let n=new Sr;this.pos=new Float32Array(this.max*3),this.col=new Float32Array(this.max*3),this.size=new Float32Array(this.max),this.life=new Float32Array(this.max),this.maxLife=new Float32Array(this.max),this.vel=new Float32Array(this.max*3),this.grav=new Float32Array(this.max),this.drag=new Float32Array(this.max),this.baseSize=new Float32Array(this.max),this.cursor=0;for(let t=0;t<this.max;t++)this.pos[t*3+1]=-999;n.setAttribute(`position`,new sr(this.pos,3)),n.setAttribute(`aColor`,new sr(this.col,3)),n.setAttribute(`aSize`,new sr(this.size,1)),n.setAttribute(`aAlpha`,new sr(this.life,1)),this.pgeo=n,this.pmat=null;let r=new Zi({transparent:!0,blending:2,depthWrite:!1,uniforms:{uScale:{value:1}},vertexShader:`
        attribute vec3 aColor; attribute float aSize; attribute float aAlpha;
        uniform float uScale;
        varying vec3 vC; varying float vA;
        void main(){
          vC = aColor; vA = aAlpha;
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = aSize * uScale * (60.0 / max(0.4, -mv.z));
          gl_Position = projectionMatrix * mv;
        }`,fragmentShader:`
        varying vec3 vC; varying float vA;
        void main(){
          vec2 q = gl_PointCoord - 0.5;
          float d = length(q) * 2.0;
          if (d > 1.0) discard;
          float a = smoothstep(1.0, 0.0, d);
          a = a * a;
          gl_FragColor = vec4(vC * (1.0 + (1.0 - d) * 1.4), a * vA);
        }`});this.pmat=r,this.points=new Ti(n,r),this.points.frustumCulled=!1,this.points.renderOrder=12,this.root.add(this.points)}spawn(t,n,r,i,a,o,s,c,l,{gravity:u=-9,drag:d=1.5}={}){let f=this.cursor;this.cursor=(this.cursor+1)%this.max,this.pos[f*3]=t,this.pos[f*3+1]=n,this.pos[f*3+2]=r,this.vel[f*3]=i,this.vel[f*3+1]=a,this.vel[f*3+2]=o,this.col[f*3]=s.r,this.col[f*3+1]=s.g,this.col[f*3+2]=s.b,this.baseSize[f]=c,this.size[f]=c,this.life[f]=1,this.maxLife[f]=l,this.grav[f]=u,this.drag[f]=d}burst(t,n,r,{count:i=14,color:a=zd,speed:o=7,size:s=.07,life:c=.5,up:l=3,gravity:u=-14,spread:d=1,dir:f=null}={}){let p=Math.round(i*this.quality.particles);for(let i=0;i<p;i++){let i=Math.random()*Il,p=Math.random(),m=Math.cos(i)*o*p*d,h=Math.sin(i)*o*p*d,g=(Math.random()*1.3-.2)*l;f&&(m=f.x*o*(.5+p)+(Math.random()-.5)*o*.5,h=f.z*o*(.5+p)+(Math.random()-.5)*o*.5),this.spawn(t,n,r,m,g,h,a,s*(.6+Math.random()*.9),c*(.6+Math.random()*.7),{gravity:u})}}updateParticles(t){for(let n=0;n<this.max;n++){if(this.life[n]<=0)continue;if(this.life[n]-=t/this.maxLife[n],this.life[n]<=0){this.life[n]=0,this.pos[n*3+1]=-999,this.size[n]=0;continue}let r=Math.exp(-this.drag[n]*t);this.vel[n*3]*=r,this.vel[n*3+2]*=r,this.vel[n*3+1]+=this.grav[n]*t,this.pos[n*3]+=this.vel[n*3]*t,this.pos[n*3+1]+=this.vel[n*3+1]*t,this.pos[n*3+2]+=this.vel[n*3+2]*t,this.pos[n*3+1]<.02&&(this.pos[n*3+1]=.02,this.vel[n*3+1]*=-.3,this.vel[n*3]*=.6,this.vel[n*3+2]*=.6),this.size[n]=this.baseSize[n]*(.4+this.life[n]*.8)}this.pgeo.attributes.position.needsUpdate=!0,this.pgeo.attributes.aColor.needsUpdate=!0,this.pgeo.attributes.aSize.needsUpdate=!0,this.pgeo.attributes.aAlpha.needsUpdate=!0}slashes(){this.slashPool=[];let t=new Bi(.58,1,48,1,-.9,1.8);t.rotateX(-Math.PI/2),this.arcGeo=t;let n=new Bi(.35,1,64,1);n.rotateX(-Math.PI/2),this.fullArcGeo=n;for(let n=0;n<8;n++){let n=new K(t,new Zi({transparent:!0,blending:2,depthWrite:!1,side:2,uniforms:{uT:{value:1},uColor:{value:zd.clone()}},vertexShader:`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,fragmentShader:`
          uniform float uT; uniform vec3 uColor; varying vec2 vUv;
          void main(){
            float r = vUv.y;
            float e = sin(vUv.x * 3.14159);
            float a = pow(1.0 - uT, 1.6) * smoothstep(0.0, 0.35, r) * (1.0 - smoothstep(0.75, 1.0, r));
            a *= 0.55 + e * 0.9;
            vec3 c = mix(uColor, vec3(1.0), pow(1.0 - uT, 3.0) * 0.6);
            gl_FragColor = vec4(c * (1.4 + e * 1.6), a);
          }`}));n.visible=!1,n.renderOrder=10,this.root.add(n),this.slashPool.push({mesh:n,t:0,dur:.22,active:!1})}this.slashIdx=0}slash(t,n,r,i,a,o){let s=this.slashPool[this.slashIdx++%this.slashPool.length];s.active=!0,s.t=0,s.dur=i===2?.32:.2,s.mesh.visible=!0,s.mesh.position.set(t,1.05,n),s.mesh.rotation.set(0,r+Math.PI/2,0),s.mesh.geometry=i===2?this.fullArcGeo:this.arcGeo,i===2?(s.mesh.scale.setScalar(3.4),s.mesh.material.uniforms.uColor.value=this.slashColor.clone().lerp(Vd,i===2?.35:0)):(s.mesh.scale.setScalar(i===1?3.1:2.9),s.mesh.material.uniforms.uColor.value=this.slashColor.clone(),s.mesh.rotation.z=i===1?.5:-.4)}setSlashColor(t){this.slashColor.setHex(t)}shockRings(){this.ringPool=[];let t=new Bi(.82,1,64,1);t.rotateX(-Math.PI/2);for(let n=0;n<10;n++){let n=new K(t,new Zi({transparent:!0,blending:2,depthWrite:!1,side:2,uniforms:{uA:{value:1},uColor:{value:zd.clone()}},vertexShader:`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,fragmentShader:`uniform float uA; uniform vec3 uColor; varying vec2 vUv; void main(){ float r = vUv.y; float a = uA * smoothstep(0.2, 0.75, r) * (1.0 - smoothstep(0.86, 1.0, r)); gl_FragColor = vec4(uColor * (1.0 + a), a); }`}));n.visible=!1,n.renderOrder=9,this.root.add(n),this.ringPool.push({mesh:n,t:0,dur:.5,from:1,to:4,active:!1})}this.ringIdx=0}ring(t,n,r,i,a,o=zd){let s=this.ringPool[this.ringIdx++%this.ringPool.length];s.active=!0,s.t=0,s.dur=a,s.from=r,s.to=i,s.mesh.position.set(t,.06,n),s.mesh.visible=!0,s.mesh.material.uniforms.uColor.value=o.clone(),s.mesh.scale.setScalar(r)}projectilePool(){this.projPool=[];let t=new Vi(.24,10,8),n=new Vi(.12,8,6),r=new zi(1.8,1.2);for(let i=0;i<90;i++){let i=new W,a=new K(t,Hd(new G(1,.4,.5))),o=new K(n,Hd(new G(1,.95,.95))),s=new K(r,Hd(zd.clone(),{map:null}));s.visible=!1,i.add(a,o,s),i.visible=!1,i.userData={a,b:o,w:s},this.root.add(i),this.projPool.push(i)}}syncProjectiles(t,n,r){let i=0;for(let n of t.projectiles){if(i>=this.projPool.length)break;let t=this.projPool[i++];t.visible=!0,t.position.set(n.x,n.y,n.z);let a=t.userData,o=n.kind===`wave`||n.kind===`styleWave`;if(a.a.visible=!o,a.b.visible=!o,a.w.visible=o,o){t.rotation.set(0,Math.atan2(n.vx,n.vz),0);let r=n.size||1;t.scale.set(r*1.1,r*1.1,r*1.1),a.w.material.color.copy(n.kind===`styleWave`?new G(1,.78,.32):zd).multiplyScalar(1.6),a.w.material.opacity=.9}else if(n.team===`enemy`){let i=n.kind===`bossorb`,o=n.kind===`reflected`?new G(.55,.95,1):n.kind===`homing`?new G(1,.4,.9):new G(1,.25,.4);t.scale.setScalar((i?1.35:1)*(1+Math.sin(r*18+n.x)*.06)),a.a.material.color.copy(o).multiplyScalar(1),a.b.material.color.setRGB(.75,.7,.7),t.rotation.set(0,0,0)}else t.scale.setScalar(n.kind===`drone`?.7:n.kind===`reflected`?1.55:n.kind===`riftShot`?.9:1.2),a.a.material.color.copy(n.kind===`riftShot`?new G(.55,.95,1):zd).multiplyScalar(1.5),a.b.material.color.setRGB(.9,1,1),t.rotation.set(0,0,0)}for(;i<this.projPool.length;i++)this.projPool[i].visible=!1}pickupPool(){this.pkPool=[];let t=new Ri(.16,0);t.scale(1,1.6,1);let n=new ji(.12,.4,.12),r=new ji(.34,.12,.12);for(let i=0;i<70;i++){let i=new W,a=new K(t,Hd(new G(.5,.4,1))),o=new K(n,Hd(new G(.35,1,.65))),s=new K(r,Hd(new G(.35,1,.65))),c=new K(new Bi(.22,.3,16),Hd(new G(.4,1,.7)));c.rotation.x=-Math.PI/2,c.position.y=-.35,o.visible=s.visible=!1,i.add(a,o,s,c),i.visible=!1,this.root.add(i),this.pkPool.push({g:i,xp:a,h1:o,h2:s,ring:c})}}syncPickups(t,n){let r=0;for(let i of t.pickups){if(r>=this.pkPool.length)break;let t=this.pkPool[r++];t.g.visible=!0,t.g.position.set(i.x,i.y+Math.sin(n*4+i.id)*.1,i.z);let a=i.kind===`xp`;t.xp.visible=a,t.h1.visible=t.h2.visible=!a,t.ring.visible=!a,t.g.rotation.y=n*2+i.id,t.xp.material.color.setRGB(.55,.45,1).multiplyScalar(1.6+Math.sin(n*6+i.id)*.4);let o=1+(i.magnet?.5:0)+Math.sin(n*5+i.id)*.06;t.g.scale.setScalar(o)}for(;r<this.pkPool.length;r++)this.pkPool[r].g.visible=!1}hazardPool(){this.hzPool=[];for(let t=0;t<26;t++){let t=new Zi({transparent:!0,depthWrite:!1,side:2,uniforms:{uP:{value:0},uColor:{value:Bd.clone()},uAlpha:{value:0}},vertexShader:`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,fragmentShader:`
          uniform float uP; uniform vec3 uColor; uniform float uAlpha; varying vec2 vUv;
          void main(){
            vec2 p = vUv * 2.0 - 1.0;
            float r = length(p);
            float edge = smoothstep(0.86, 1.0, r) * (1.0 - smoothstep(1.0, 1.02, r));
            float inner = smoothstep(0.9, 0.0, r) * 0.18;
            float fill = smoothstep(uP + 0.03, 0.0, r) * 0.30;
            float scan = smoothstep(0.92, 1.0, sin(r * 26.0 - uP * 20.0)) * 0.1;
            float a = (edge * 0.9 + inner + fill + scan) * uAlpha;
            gl_FragColor = vec4(uColor * (1.3 + uP * 1.6), a);
          }`}),n=new K(new Mi(1,48),t);n.rotation.x=-Math.PI/2,n.visible=!1,n.renderOrder=8,this.root.add(n),this.hzPool.push(n)}this.hzIdx=0}syncHazards(t){let n=0;for(let r of t.hazards){if(r.kind===`shockwave`||r.kind===`beam`)continue;if(n>=this.hzPool.length)break;let t=this.hzPool[n++];t.visible=!0,t.position.set(r.x,.24,r.z);let i=r.radius||2;t.scale.setScalar(i);let a=r.delay>0?Y(r.t/r.delay,0,1):1;t.material.uniforms.uP.value=a,t.material.uniforms.uAlpha.value=r.style===`lightning`?.8:.7;let o=r.style===`weave`?new G(.72,.42,1):r.style===`themeFire`?new G(1,.34,.12):r.style===`themePrism`?new G(.56,.68,1):r.style===`vortex`?new G(.45,.35,1):r.style===`meteor`||r.style===`affixBlast`?new G(1,.5,.2):r.style===`lightning`?new G(.55,.75,1):r.style===`slam`?new G(1,.25,.45):Bd;t.material.uniforms.uColor.value.copy(o)}for(;n<this.hzPool.length;n++)this.hzPool[n].visible=!1;let r=0;for(let n of t.hazards){if(n.kind!==`shockwave`)continue;if(r>=this.shockRingPool.length)break;let t=this.shockRingPool[r++];t.visible=!0,t.position.set(n.x,.1,n.z),t.scale.setScalar(n.r+.9),t.material.uniforms.uA.value=Y(1-n.r/n.maxR,0,1)*1.2,t.material.uniforms.uColor.value.copy(Bd).multiplyScalar(1.6)}for(;r<this.shockRingPool.length;r++)this.shockRingPool[r].visible=!1}initShockPool(){this.shockRingPool=[];let t=new Bi(.86,1,64,1);t.rotateX(-Math.PI/2);for(let n=0;n<6;n++){let n=new K(t,new Zi({transparent:!0,blending:2,depthWrite:!1,side:2,uniforms:{uA:{value:1},uColor:{value:Bd.clone()}},vertexShader:`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,fragmentShader:`uniform float uA; uniform vec3 uColor; varying vec2 vUv; void main(){ float r = vUv.y; float a = uA * smoothstep(0.1, 0.5, r) * (1.0 - smoothstep(0.8, 1.0, r)); gl_FragColor = vec4(uColor * a * 1.5, a); }`}));n.visible=!1,n.renderOrder=9,this.root.add(n),this.shockRingPool.push(n)}}beamMesh(){this.initShockPool(),this.beam=new K(new zi(1,1),new Zi({transparent:!0,blending:2,depthWrite:!1,side:2,uniforms:{uTime:{value:0},uP:{value:0},uFire:{value:0}},vertexShader:`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,fragmentShader:`
          uniform float uTime; uniform float uP; uniform float uFire; varying vec2 vUv;
          ${kd}
          void main(){
            float y = abs(vUv.y - 0.5) * 2.0;
            float core = smoothstep(1.0, 0.0, y);
            float edge = smoothstep(1.0, 0.55, y);
            float streak = rb_noise(vec2(vUv.x * 26.0 - uTime * 6.0, vUv.y * 4.0 + uTime)) * 0.5 + 0.5;
            vec3 col = mix(vec3(1.0, 0.15, 0.4), vec3(1.0, 0.9, 0.85), core);
            float a = (core * 0.9 + edge * 0.35) * (0.25 + uP * 0.9) * (0.7 + streak * 0.5);
            if (uFire < 0.5) a *= 0.55;
            gl_FragColor = vec4(col * (1.2 + uFire * 2.2), a);
          }`})),this.beam.visible=!1,this.beam.renderOrder=11,this.root.add(this.beam),this.beam2=new K(this.beam.geometry,this.beam.material.clone()),this.beam2.visible=!1,this.beam2.renderOrder=11,this.root.add(this.beam2)}updateBeam(t,n){let r=t.hazards.filter(t=>t.kind===`beam`&&!t.dead);for(let t=0;t<2;t++){let i=t===0?this.beam:this.beam2,a=r[t];if(!a){i.visible=!1;continue}i.visible=!0,i.position.set(a.x,.9,a.z),i.rotation.set(0,a.angle,0);let o=a.curLength||30;i.scale.set(o,a.width*3.2,1),i.position.x+=Math.sin(a.angle)*o*.5,i.position.z+=Math.cos(a.angle)*o*.5,i.material.uniforms.uTime.value=n,i.material.uniforms.uP.value=a.phase===`charge`?.35:1,i.material.uniforms.uFire.value=+(a.phase===`fire`)}}cacheMesh(){let t=new W,n=new $i({color:2765378,metalness:.9,roughness:.3}),r=new K(new Ii(.8,0),n);r.castShadow=!0,t.add(r);let i=new K(new Ri(.45,0),new Pr({color:16767370,toneMapped:!1}));t.add(i);let a=new K(new Hi(1.05,.05,6,32),Hd(new G(1,.85,.5)));a.rotation.x=Math.PI/2,t.add(a);for(let r=0;r<3;r++){let i=new K(new ji(.1,.7,.1),n),a=r/3*Il;i.position.set(Math.sin(a)*.95,0,Math.cos(a)*.95),i.rotation.z=.3,t.add(i)}t.visible=!1,this.cache={g:t,glow:i,ring:a,body:r},this.root.add(t)}portalMesh(){let t=new W,n=new K(new Hi(1.5,.12,8,48),Hd(new G(.9,.5,1)));n.rotation.x=Math.PI/2,t.add(n);let r=new K(new Mi(1.45,48),new Zi({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:{uTime:{value:0}},vertexShader:`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,fragmentShader:`
          uniform float uTime; varying vec2 vUv;
          ${kd}
          void main(){
            vec2 p = vUv * 2.0 - 1.0; float r = length(p);
            float a = atan(p.y, p.x);
            float sw = rb_fbm(vec2(a * 2.0 + r * 3.0, uTime * 1.2));
            float m = smoothstep(1.0, 0.2, r) * (0.35 + sw * 1.1);
            vec3 c = mix(vec3(0.4, 0.2, 1.0), vec3(1.0, 0.7, 1.0), sw);
            gl_FragColor = vec4(c * (1.2 + sw), m * (1.0 - smoothstep(0.85, 1.0, r)));
          }`}));r.rotation.x=-Math.PI/2,t.add(r);let i=new K(new Ni(1.1,1.4,9,32,1,!0),new Zi({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:{uTime:{value:0}},vertexShader:`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,fragmentShader:`
          uniform float uTime; varying vec2 vUv;
          ${kd}
          void main(){
            float n = rb_noise(vec2(vUv.x * 30.0 + uTime * 2.0, vUv.y * 4.0 - uTime));
            float a = pow(1.0 - vUv.y, 2.0) * (0.25 + n * 0.5);
            gl_FragColor = vec4(vec3(0.8, 0.5, 1.4) * a * 1.6, a);
          }`}));i.position.y=4.4,t.add(i),t.visible=!1,this.portal={g:t,ring:n,disc:r,pillar:i},this.root.add(t)}bossAura(){this.aura=new K(new Mi(7,48),new Zi({transparent:!0,depthWrite:!1,blending:2,uniforms:{uTime:{value:0},uA:{value:0},uColor:{value:Bd.clone()}},vertexShader:`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,fragmentShader:`
          uniform float uTime; uniform float uA; uniform vec3 uColor; varying vec2 vUv;
          ${kd}
          void main(){
            vec2 p = vUv * 2.0 - 1.0; float r = length(p);
            float n = rb_fbm(p * 2.2 + uTime * 0.35);
            float rings = smoothstep(0.03, 0.0, abs(fract(r * 4.0 - uTime * 0.6) - 0.5) - 0.44);
            float a = (smoothstep(1.0, 0.0, r) * 0.18 + rings * 0.10 + smoothstep(0.62, 0.8, n) * 0.12) * uA * (1.0 - smoothstep(0.95, 1.0, r));
            gl_FragColor = vec4(uColor * (1.0 + n), a);
          }`})),this.aura.rotation.x=-Math.PI/2,this.aura.position.y=.08,this.aura.visible=!1,this.aura.renderOrder=7,this.root.add(this.aura)}update(t,n,r,i,a){this.pmat.uniforms.uScale.value=1,this.updateParticles(t);for(let n of this.slashPool){if(!n.active)continue;n.t+=t;let r=Y(n.t/n.dur,0,1);n.mesh.material.uniforms.uT.value=r,n.mesh.scale.multiplyScalar(1+t*2.2),r>=1&&(n.active=!1,n.mesh.visible=!1,n.mesh.geometry=this.arcGeo)}for(let n of this.ringPool){if(!n.active)continue;n.t+=t;let r=Y(n.t/n.dur,0,1);n.mesh.scale.setScalar(Ll(n.from,n.to,1-(1-r)**2)),n.mesh.material.uniforms.uA.value=(1-r)*1.3,r>=1&&(n.active=!1,n.mesh.visible=!1)}if(this.syncProjectiles(i,t,n),this.syncPickups(i,n),this.syncHazards(i),this.updateBeam(i,n),i.cache){let t=i.cache;this.cache.g.visible=!0,this.cache.g.position.set(t.x,1.05+Math.sin(n*2.2)*.12,t.z),this.cache.g.rotation.y=n*.7,this.cache.ring.rotation.z=n*1.6,this.cache.glow.scale.setScalar(1+Math.sin(n*4)*.12+t.flash*1.5),this.cache.glow.material.color.setHex(16767370).multiplyScalar(1.6+t.flash*6),this.cache.body.material.emissive?.setRGB(t.flash*4,t.flash*2,t.flash)}else this.cache.g.visible=!1;if(i.portal){let t=i.portal;this.portal.g.visible=!0,this.portal.g.position.set(t.x,.02,t.z),this.portal.ring.rotation.z=n*.8,this.portal.disc.material.uniforms.uTime.value=n,this.portal.pillar.material.uniforms.uTime.value=n;let r=Y(t.t/.8,.1,1);this.portal.g.scale.setScalar(r),this.portal.ring.scale.setScalar(1+Math.sin(n*3)*.04)}else this.portal.g.visible=!1;if(i.boss&&!i.boss.dead){let t=i.boss;this.aura.visible=!0,this.aura.position.set(t.x,.08,t.z),this.aura.scale.setScalar(t.phase===2?1.25:1),this.aura.material.uniforms.uTime.value=n,this.aura.material.uniforms.uA.value=(t.state===`intro`?.4:.9)+Math.sin(n*3)*.1,this.aura.material.uniforms.uColor.value.copy(t.phase===2?Vd:Bd).multiplyScalar(.7)}else this.aura.visible=!1}},Wd=new G(1,.26,.34),Gd=new G(1,.56,.24),Kd=new G(1,.4,.16),qd=new G(1,.22,.55),Jd=new G(.72,.42,1),Yd=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,Xd=`
  uniform float uP;
  uniform float uTime;
  uniform float uAlpha;
  uniform vec3 uColor;
  varying vec2 vUv;
  void main() {
    float across = abs(vUv.x - 0.5) * 2.0;
    float inside = step(vUv.y, uP);
    float border = smoothstep(0.78, 0.94, across) * (1.0 - smoothstep(1.0, 1.05, across));
    float fill = inside * 0.15;
    float chev = inside * smoothstep(0.34, 0.5, abs(fract(vUv.y * 9.0 - uTime * 2.2) - 0.5)) * 0.2;
    float head = inside * smoothstep(0.06, 0.0, abs(vUv.y - uP)) * 1.1;
    float a = (border * 0.85 + fill + chev + head) * uAlpha;
    vec3 col = uColor * (1.1 + head * 1.8);
    gl_FragColor = vec4(col, a);
  }
`,Zd=`
  uniform float uP;
  uniform float uTime;
  uniform float uAlpha;
  uniform vec3 uColor;
  varying vec2 vUv;
  void main() {
    vec2 p = vUv * 2.0 - 1.0;
    float r = length(p);
    float edge = smoothstep(0.8, 0.95, r) * (1.0 - smoothstep(1.0, 1.04, r));
    float fill = smoothstep(uP, 0.0, r) * 0.26;
    float pulse = 0.5 + 0.5 * sin(uTime * 12.0);
    float a = (edge * (0.7 + pulse * 0.4) + fill) * uAlpha;
    gl_FragColor = vec4(uColor * (1.25 + pulse * 0.3), a);
  }
`,Qd=class{constructor(t){this.root=new W,t.add(this.root),this.lanes=[],this.circles=[];let n=new zi(1,1);n.rotateX(Math.PI/2);for(let t=0;t<12;t++){let t=new K(n,new Zi({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:{uP:{value:0},uTime:{value:0},uAlpha:{value:0},uColor:{value:Wd.clone()}},vertexShader:Yd,fragmentShader:Xd}));t.visible=!1,t.renderOrder=9,this.root.add(t),this.lanes.push(t)}let r=new Mi(1,40);r.rotateX(-Math.PI/2);for(let t=0;t<12;t++){let t=new K(r,new Zi({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:{uP:{value:0},uTime:{value:0},uAlpha:{value:0},uColor:{value:Kd.clone()}},vertexShader:Yd,fragmentShader:Zd}));t.visible=!1,t.renderOrder=9,this.root.add(t),this.circles.push(t)}this.activeLanes=0,this.activeCircles=0,this.contrast=1,this.aimRing=new K(new Bi(.9,1,72),new Pr({color:6287615,transparent:!0,opacity:.46,depthWrite:!1,blending:2,side:2})),this.aimRing.rotation.x=-Math.PI/2,this.aimRing.position.y=.17,this.aimRing.renderOrder=8,this.aimRing.visible=!1,this.root.add(this.aimRing),this.aimFill=new K(new Mi(1,48),new Pr({color:3066879,transparent:!0,opacity:.055,depthWrite:!1,blending:2,side:2})),this.aimFill.rotation.x=-Math.PI/2,this.aimFill.position.y=.16,this.aimFill.renderOrder=7,this.aimFill.visible=!1,this.root.add(this.aimFill);let i=new Sr;i.setAttribute(`position`,new sr(new Float32Array(6),3)),this.aimLine=new vi(i,new ui({color:6287615,transparent:!0,opacity:.45,blending:2,depthWrite:!1})),this.aimLine.visible=!1,this.aimLine.renderOrder=8,this.root.add(this.aimLine)}addLane(t,n,r,i,a,o,s,c,l=.9){if(this.activeLanes>=this.lanes.length)return;let u=this.lanes[this.activeLanes++];u.visible=!0,u.position.set(t+Math.sin(r)*i*.5,.22,n+Math.cos(r)*i*.5),u.rotation.set(0,r,0),u.scale.set(a,1,i);let d=u.material.uniforms;d.uP.value=Y(o,0,1),d.uTime.value=c,d.uAlpha.value=Math.min(1,l*this.contrast),d.uColor.value.copy(s)}addCircle(t,n,r,i,a,o,s=.85){if(this.activeCircles>=this.circles.length)return;let c=this.circles[this.activeCircles++];c.visible=!0,c.position.set(t,.2,n),c.scale.setScalar(r);let l=c.material.uniforms;l.uP.value=Y(i,0,1),l.uTime.value=o,l.uAlpha.value=Math.min(1,s*this.contrast),l.uColor.value.copy(a)}setHighContrast(t){this.contrast=t?1.5:1}update(t,n){this.activeLanes=0,this.activeCircles=0;let r=t.player,i=r.alive&&r.skill.cd<=0&&r.state!==`skill`&&t.state===`running`&&!t.pendingChoices;if(this.aimRing.visible=i,this.aimFill.visible=i,i){let t=Y(r.aimDist,0,Kl.skillRange),i=r.x+r.aimX*t,a=r.z+r.aimZ*t,o=Kl.skillRadius*r.st.skillRadiusMul,s=1+Math.sin(n*3.2)*.025;this.aimRing.position.set(i,.17,a),this.aimRing.scale.setScalar(o*s),this.aimRing.material.opacity=.3+Math.sin(n*3.2)*.08,this.aimFill.position.set(i,.16,a),this.aimFill.scale.setScalar(o)}let a=r.alive&&r.mode===`rift`&&t.state===`running`;if(this.aimLine.visible=a,a){let t=Math.min(18,Math.max(4,r.aimDist||8)),i=this.aimLine.geometry.attributes.position;i.setXYZ(0,r.x+r.aimX*.8,1.15,r.z+r.aimZ*.8),i.setXYZ(1,r.x+r.aimX*t,1.15,r.z+r.aimZ*t),i.needsUpdate=!0,this.aimLine.material.opacity=.22+Math.sin(n*7)*.08}for(let i of t.enemies)if(!(i.dead||i.spawnT>0)){if(i.type===`hound`&&i.state===`windup`&&i.windup>0){let t=Y(i.stateTime/i.windup,0,1),r=10.6+i.radius,a=i.elite?2.9:2.4;this.addLane(i.x,i.z,Math.atan2(i.dirX,i.dirZ),r,a,t,Wd,n,.65),this.addCircle(i.x,i.z,1.35,t,Wd,n,.55)}else if(i.type===`sentinel`&&i.state===`aim`&&i.windup>0&&r.alive){let t=Y(i.stateTime/i.windup,0,1),a=Math.hypot(r.x-i.x,r.z-i.z)/11.5,o=r.x+r.vx*a*.45,s=r.z+r.vz*a*.45,c=Math.atan2(o-i.x,s-i.z);this.addLane(i.x,i.z,c,Math.min(19,Math.hypot(o-i.x,s-i.z)+1.6),i.elite?1:.7,t,Gd,n,.55),this.addCircle(o,s,.95+(1-t)*.25,t,Gd,n,.5)}else if(i.type===`mite`&&i.state===`fuse`){let t=Y(i.stateTime/.62,0,1);this.addCircle(i.x,i.z,2.6,t,Kd,n,.7)}else if(i.type===`weaver`&&i.state===`aim`&&i.windup>0&&r.alive){let t=Y(i.stateTime/i.windup,0,1),a=r.x+r.vx*.75,o=r.z+r.vz*.75;this.addCircle(a,o,2.2,t,new G(.72,.42,1),n,.46)}}let o=t.boss;o&&t.phase===`boss`&&!o.dead&&(o.state===`barrage`&&(o.atk.bursts||0)===0?this.addCircle(o.x,o.z,5.2,Y(o.stateTime/.75,0,1),qd,n,.68):o.state===`summon`?this.addCircle(o.x,o.z,6.4,Y(o.stateTime/1.3,0,1),Jd,n,.6):o.state===`nova`&&!o.atk.fired&&this.addCircle(o.x,o.z,7.2,Y(o.stateTime/.95,0,1),new G(1,.78,.35),n,.62));for(let t=this.activeLanes;t<this.lanes.length;t++)this.lanes[t].visible=!1;for(let t=this.activeCircles;t<this.circles.length;t++)this.circles[t].visible=!1}},$d=6287615,ef=16723821,tf=16758090,Z={box:new ji(1,1,1),cyl:new Ni(.5,.5,1,8),cyl6:new Ni(.5,.5,1,6),sph:new Vi(.5,12,8),ico:new Li(.5,0),oct:new Ri(.5,0),cone:new Pi(.5,1,6)};for(let t of Object.values(Z))t.userData.shared=!0;function nf(t,{rough:n=.4,metal:r=.75,emissive:i=0,glow:a=0}={}){if(a)return new Pr({color:t,toneMapped:!1});let o=new $i({color:t,roughness:n,metalness:r,flatShading:!0});return i&&(o.emissive=new G(i),o.emissiveIntensity=1),o}function Q(t,n,r,i=[0,0,0],a=[0,0,0],o=[1,1,1]){let s=new K(n,r);return s.position.set(i[0],i[1],i[2]),s.rotation.set(a[0],a[1],a[2]),s.scale.set(o[0],o[1],o[2]),s.castShadow=!0,s.receiveShadow=!0,t.add(s),s}function rf(t){let n=[];return t.traverse(t=>{t.isMesh&&t.material&&t.material.emissive&&n.push({m:t.material,base:t.material.emissive.clone(),v:t.material.emissiveIntensity})}),n}function af(t,n){if(t.flashMats)for(let r of t.flashMats)n>0?(r.m.emissive.setRGB(1,.25,.3).multiplyScalar(.3+Math.min(1,n)*1.1),r.m.emissiveIntensity=1):(r.m.emissive.copy(r.base),r.m.emissiveIntensity=r.v)}function of(){let t=new W,n=new W;t.add(n);let r=nf(5070461,{rough:.48,metal:.34,emissive:858150}),i=nf(2765894,{rough:.58,metal:.3,emissive:396310}),a=nf(1844792,{rough:.9,metal:.1}),o=nf(6980262,{rough:.36,metal:.62}),s=nf($d,{glow:1}),c=nf(12582143,{glow:1}),l=nf(8386815,{glow:1}),u=nf(10483455,{glow:1}),d=nf(ef,{glow:1}),f=new W;f.position.y=.94,n.add(f),Q(f,Z.box,i,[0,.02,0],[0,0,0],[.3,.14,.22]),Q(f,Z.box,o,[0,-.06,0],[0,0,0],[.34,.06,.25]);let p=Q(f,Z.box,s,[-.15,.03,.115],[0,0,0],[.03,.1,.008]);Q(f,Z.box,s,[.15,.03,.115],[0,0,0],[.03,.1,.008]);let m=new W;m.position.y=.09,f.add(m),Q(m,Z.box,r,[0,.26,0],[0,0,0],[.46,.36,.28]),Q(m,Z.box,i,[0,.36,.02],[0,0,0],[.4,.14,.3]),Q(m,Z.box,o,[0,.16,.14],[0,0,0],[.3,.18,.06]),Q(m,Z.box,r,[-.13,.29,.12],[0,0,-.28],[.2,.2,.07]),Q(m,Z.box,r,[.13,.29,.12],[0,0,.28],[.2,.2,.07]);let h=Q(m,Z.oct,l,[0,.25,.165],[0,0,0],[.11,.11,.05]);Q(m,Z.box,s,[0,.34,.155],[0,0,0],[.16,.012,.01]),Q(m,Z.box,s,[-.12,.18,.155],[0,0,-.3],[.06,.012,.01]),Q(m,Z.box,s,[.12,.18,.155],[0,0,.3],[.06,.012,.01]),Q(m,Z.box,r,[-.32,.39,0],[0,0,.3],[.24,.14,.3]),Q(m,Z.box,r,[.32,.39,0],[0,0,-.3],[.24,.14,.3]),Q(m,Z.box,o,[-.4,.31,0],[0,0,.5],[.11,.12,.22]),Q(m,Z.box,o,[.4,.31,0],[0,0,-.5],[.11,.12,.22]),Q(m,Z.box,s,[-.36,.45,.1],[0,.3,.3],[.075,.012,.02]),Q(m,Z.box,s,[.36,.45,.1],[0,-.3,-.3],[.075,.012,.02]);let g=new W;g.position.set(0,.25,-.18),m.add(g),Q(g,Z.box,i,[0,0,0],[0,0,0],[.32,.3,.1]),Q(g,Z.cyl,o,[-.1,-.02,.01],[.18,0,0],[.075,.26,.075]),Q(g,Z.cyl,o,[.1,-.02,.01],[-.18,0,0],[.075,.26,.075]),Q(g,Z.box,s,[0,.03,-.055],[0,0,0],[.2,.02,.01]),Q(g,Z.sph,l,[-.1,-.16,.02],[0,0,0],[.05,.05,.03]),Q(g,Z.sph,l,[.1,-.16,.02],[0,0,0],[.05,.05,.03]);let _=new W;_.position.set(0,.56,.01),m.add(_),Q(_,Z.box,r,[0,.03,0],[0,0,0],[.165,.18,.19]),Q(_,Z.box,i,[0,.105,-.01],[0,0,0],[.13,.05,.15]),Q(_,Z.box,c,[0,.025,.096],[0,0,0],[.125,.028,.012]),Q(_,Z.box,i,[0,-.065,.035],[.18,0,0],[.115,.05,.14]),Q(_,Z.box,o,[0,.1,.03],[-.25,0,0],[.14,.04,.18]),Q(_,Z.cone,o,[0,.155,-.03],[0,.785,0],[.04,.085,.04]),Q(_,Z.box,s,[0,-.06,.08],[0,0,0],[.06,.01,.01]);let v=Q(_,Z.box,o,[.06,.145,-.02],[0,0,-.18],[.012,.1,.012]),y=t=>{let n=t,a=new W;a.position.set(.3*n,.4,0),m.add(a),Q(a,Z.cyl,r,[0,-.13,0],[0,0,0],[.13,.28,.13]),Q(a,Z.box,o,[.02*n,-.06,.06],[0,0,.2*n],[.11,.14,.1]);let c=new W;c.position.y=-.27,a.add(c),Q(c,Z.cyl,i,[0,-.13,0],[0,0,0],[.105,.26,.105]),Q(c,Z.box,r,[0,-.1,.035],[0,0,0],[.115,.18,.1]),Q(c,Z.box,s,[0,-.06,.06],[0,0,0],[.02,.08,.008]);let l=new W;return l.position.y=-.28,c.add(l),Q(l,Z.box,r,[0,-.03,0],[0,0,0],[.11,.12,.12]),{shoulder:a,elbow:c,hand:l}},b=y(-1),x=y(1),S=new W;S.rotation.set(Math.PI/2-.25,0,.22),S.position.set(0,-.06,0),x.hand.add(S),Q(S,Z.box,i,[0,.06,0],[0,0,0],[.05,.16,.05]),Q(S,Z.box,o,[0,.17,0],[0,0,0],[.2,.035,.05]);let C=Q(S,Z.box,nf(15267583,{rough:.18,metal:.95,emissive:2775664}),[0,.86,0],[0,0,0],[.075,1.34,.018]);Q(S,Z.box,u,[0,.87,.018],[0,0,0],[.018,1.3,.006]),Q(S,Z.box,u,[0,.87,-.018],[0,0,0],[.018,1.3,.006]),Q(S,Z.cone,nf(15267583,{rough:.2,metal:.95}),[0,1.6,0],[0,0,0],[.075,.16,.018]);let w=t=>{let n=t,a=new W;a.position.set(.14*n,-.08,0),f.add(a),Q(a,Z.cyl,r,[0,-.21,0],[0,0,0],[.13,.42,.13]),Q(a,Z.box,o,[.02*n,-.14,.09],[0,0,0],[.09,.12,.02]);let c=new W;c.position.y=-.42,a.add(c),Q(c,Z.box,i,[0,-.19,0],[0,0,0],[.11,.38,.12]),Q(c,Z.box,s,[0,-.1,.062],[0,0,0],[.018,.14,.006]);let l=new W;return l.position.set(0,-.38,.02),c.add(l),Q(l,Z.box,r,[0,.02,.05],[0,0,0],[.13,.09,.24]),{thigh:a,knee:c,foot:l}},T=w(-1),E=w(1),D=new W;D.position.set(0,.4,-.2),D.rotation.x=-.1,m.add(D);let O=[],k=D;for(let t=0;t<4;t++){let n=new W;n.position.y=t===0?0:-.24,k.add(n);let r=.46-t*.055,i=.26,o=new K(new ji(r,i,.018),a);o.position.y=-.26/2,o.castShadow=!0,n.add(o);let c=new K(new ji(.012,i,.022),s);c.position.set(-r/2+.008,-.26/2,.004);let l=c.clone();l.position.x=r/2-.008,n.add(c,l),O.push(n),k=n}return Q(D,Z.box,s,[0,.02,0],[0,0,0],[.1,.02,.02]),t.traverse(t=>{t.isMesh&&(t.castShadow=!0)}),{root:t,body:n,hips:f,torso:m,head:_,armL:b,armR:x,sword:S,blade:C,legL:T,legR:E,cape:O,core:h,hipGlow:p,antenna:v,flashMats:rf(t),glow:{coreMat:l,trim:s,visorMat:c,bladeMat:u,riftMat:d},walk:0,spin:0}}function sf(t,n,r,i,a={}){let o=t.root;o.position.set(n.x,n.y,n.z),t.sword.visible=n.mode!==`rift`,o.rotation.y=n.facing;let s=0,c=0,l=0,u=0,d=.1,f=.12,p=.1,m=-.12,h=-.25,g=-.3,_=0,v=0,y=.05,b=.05,x=0,S=0,C=0,w=Math.hypot(n.vx,n.vz),T=Y(w/7.4,0,1);if(n.state===`move`&&n.alive){t.walk+=i*(5+w*.9);let n=Math.sin(t.walk),r=Math.cos(t.walk);_=n*.75*T,v=-n*.75*T,y=Math.max(0,-n)*.9*T+.05,b=Math.max(0,n)*.9*T+.05,d=-n*.6*T+.12,p=n*.55*T+.12,h=-.3-Math.max(0,n)*.5*T,g=-.35-Math.max(0,-n)*.5*T,s=Math.abs(r)*.045*T,c=.1*T,C=-.22*T,t.hips.position.y=X(t.hips.position.y,.94+s,18,i)}else t.walk+=i*1.2,t.hips.position.y=X(t.hips.position.y,.94+Math.sin(r*2)*.008,8,i);if(n.state===`attack`){let t=n.atk.step,r=ql[t],i=r.windup+r.active+r.recover,a=Y(n.atk.t/i,0,1),o=r.windup/i,s=(r.windup+r.active)/i,x;x=a<o?-1-a/o*.4:a<s?-1+2*((a-o)/(s-o)):1*(1-(a-s)/(1-s)),l=x*(t===1?-1:1)*.85,c=.08+Math.max(0,Math.sin(a*Math.PI))*.2,t===2?(u=Vl(Y((a-.05)/.75,0,1))*Il,p=1.15,m=-1.35,g=-.1,d=.9,f=1.3,h=-.15):(p=.4+x*.9,m=-.9-x*.5,g=-.15-Math.max(0,x)*.4,d=-.3+x*.5,f=.7,h=-.5),_=.35,v=-.3,y=.35,b=.3,S=.04*(1-Math.abs(x)),C=.5}else n.state===`dash`?(c=.55,_=.9,v=-.75,y=.4,b=1.1,d=1.1,p=-.6,f=.5,m=-.45,h=-1.3,g=-.7,C=1.1,s=-.1):n.state===`skill`?n.skill.t<.06?(S=.18,c=.3,y=1.2,b=1.2):(c=-.15,p=2.6,d=2.6,m=-.35,f=.35,g=-.1,h=-.1,_=-.5,v=.5,y=.6,b=.2,C=1.3):n.alive||(c=-1.15,d=-1.2,p=-1.2,f=.8,m=-.8,_=-.3,v=.2,y=.5,b=.2,o.rotation.x=X(o.rotation.x,-1.15,4,i));if(n.alive&&(o.rotation.x=X(o.rotation.x,0,10,i)),n.hurtFlash>.2){let t=(n.hurtFlash-.2)/.15;c-=.35*t,x=-.3*t}t.body.rotation.y=X(t.body.rotation.y,u,30,i),t.hips.rotation.y=X(t.hips.rotation.y,l*.3,26,i),t.torso.rotation.y=X(t.torso.rotation.y,l*.7,26,i),t.torso.rotation.x=X(t.torso.rotation.x,c,22,i),t.torso.rotation.z=X(t.torso.rotation.z,(n.state===`attack`?.12:0)+Math.sin(r*1.6)*.015,12,i),t.hips.position.y-=S,t.head.rotation.x=X(t.head.rotation.x,x-c*.35,14,i),t.head.rotation.y=X(t.head.rotation.y,-l*.25,10,i),t.armL.shoulder.rotation.x=X(t.armL.shoulder.rotation.x,d,24,i),t.armL.shoulder.rotation.z=X(t.armL.shoulder.rotation.z,f,24,i),t.armL.elbow.rotation.x=X(t.armL.elbow.rotation.x,h,24,i),t.armR.shoulder.rotation.x=X(t.armR.shoulder.rotation.x,p,30,i),t.armR.shoulder.rotation.z=X(t.armR.shoulder.rotation.z,m,30,i),t.armR.elbow.rotation.x=X(t.armR.elbow.rotation.x,g,30,i),t.legL.thigh.rotation.x=X(t.legL.thigh.rotation.x,_,26,i),t.legR.thigh.rotation.x=X(t.legR.thigh.rotation.x,v,26,i),t.legL.knee.rotation.x=X(t.legL.knee.rotation.x,y,26,i),t.legR.knee.rotation.x=X(t.legR.knee.rotation.x,b,26,i);for(let n=0;n<t.cape.length;n++){let a=t.cape[n],o=-C*(.55+n*.22)-.08+Math.sin(r*2.2+n)*.05;a.rotation.x=X(a.rotation.x,o,8,i),a.rotation.z=Math.sin(r*3+n*.8)*.05*(1+T)}t.core.rotation.y=r*1.6,t.core.rotation.z=r*.9;let E=1+Math.sin(r*4)*.08+(n.empowered>0?.4:0);return t.core.scale.setScalar(.11*E),t.glow.coreMat.color.setHex(n.empowered>0?16765562:8386815),t.glow.trim.color.setHex(n.empowered>0?tf:$d),t.antenna.rotation.z=-.2+Math.sin(r*2.4)*.06,af(t,n.hurtFlash*1.2),t}function cf(t,n,r=null){let i=new W,a=nf(n?4859960:2568255,{rough:.45,metal:.7,emissive:787983}),o=nf(856346,{rough:.7,metal:.4}),s=n?16758344:t===`wraith`||t===`weaver`||t===`splitter`?10251263:t===`mite`?16742972:16723821,c=nf(s,{glow:1}),l=nf(10483455,{glow:1}),u={root:i,type:t,flashMats:[]},d=new Pr({color:s,transparent:!0,opacity:.55,blending:2,depthWrite:!1,side:2,toneMapped:!1}),f=new K(new Bi(.62,.78,24),d);if(f.rotation.x=-Math.PI/2,f.position.y=.03,f.renderOrder=6,i.add(f),u.marker=f,u.markerMat=d,t===`hound`){let t=new W;i.add(t),Q(t,Z.sph,a,[0,.62,0],[0,0,0],[.62,.42,.95]),Q(t,Z.ico,a,[0,.72,-.32],[.2,.4,0],[.55,.38,.55]);let n=new W;n.position.set(0,.72,.42),t.add(n),Q(n,Z.box,a,[0,.02,.12],[.25,0,0],[.34,.28,.42]),Q(n,Z.cone,a,[0,.06,.42],[Math.PI/2,0,0],[.3,.42,.26]),Q(n,Z.box,o,[0,-.1,.36],[.15,0,0],[.26,.1,.3]);let r=Q(n,Z.box,c,[-.11,.08,.33],[0,0,0],[.07,.035,.02]),s=Q(n,Z.box,c,[.11,.08,.33],[0,0,0],[.07,.035,.02]);for(let n=0;n<4;n++)Q(t,Z.cone,o,[0,.92-n*.03,-.42+n*.22],[-.3,0,0],[.1,.3-n*.04,.1]);let l=new W;l.position.set(0,.7,-.5),t.add(l),Q(l,Z.cyl6,o,[0,0,-.25],[Math.PI/2,0,0],[.07,.5,.07]),Q(l,Z.cone,c,[0,0,-.52],[-Math.PI/2,0,0],[.09,.22,.09]);let d=[];for(let[n,r]of[[-.26,.32],[.26,.32],[-.26,-.3],[.26,-.3]]){let i=new W;i.position.set(n,.55,r),t.add(i),Q(i,Z.box,o,[0,-.16,.02],[0,0,0],[.1,.34,.12]);let a=new W;a.position.y=-.32,i.add(a),Q(a,Z.box,o,[0,-.13,0],[0,0,0],[.08,.28,.09]),Q(a,Z.box,c,[0,-.24,.05],[0,0,0],[.09,.02,.13]),d.push({hip:i,knee:a})}Q(t,Z.box,c,[0,.6,.3],[0,0,0],[.06,.1,.02]),u.body=t,u.neck=n,u.legs=d,u.tail=l,u.eyes=[r,s],u.height=1.1}else if(t===`sentinel`||t===`weaver`){let t=new W;i.add(t),Q(t,Z.oct,a,[0,0,0],[0,0,0],[.55,.8,.55]),Q(t,Z.oct,o,[0,0,0],[0,Math.PI/4,0],[.72,.5,.72]);let n=Q(t,Z.sph,c,[0,.04,.34],[0,0,0],[.16,.16,.1]),r=new W;t.add(r);let s=new K(new Hi(.62,.035,6,24),l);s.rotation.x=Math.PI/2,s.castShadow=!0,r.add(s);let d=new W;t.add(d);let f=new K(new Hi(.5,.025,6,20),c);f.rotation.y=Math.PI/2,f.rotation.x=.4,d.add(f);let p=[];for(let n=0;n<3;n++){let r=n/3*Il,i=new W;i.position.set(Math.sin(r)*.75,0,Math.cos(r)*.75),i.rotation.y=r,t.add(i),Q(i,Z.oct,a,[0,0,0],[0,0,0],[.13,.3,.13]),Q(i,Z.box,c,[0,.05,.08],[0,0,0],[.02,.14,.012]),p.push(i)}let m=new W;t.add(m);for(let t=0;t<3;t++){let n=t/3*Il;Q(m,Z.cone,o,[Math.sin(n)*.22,-.62,Math.cos(n)*.22],[Math.PI,0,0],[.1,.5,.1])}Q(m,Z.oct,c,[0,-.55,0],[0,0,0],[.12,.2,.12]),u.body=t,u.ring1=r,u.ring2=d,u.shards=p,u.lens=n,u.height=2}else if(t===`bulwark`){let t=new W;i.add(t),Q(t,Z.box,a,[0,1.55,0],[0,0,0],[.95,.85,.6]),Q(t,Z.box,o,[0,1.55,.24],[0,0,0],[.7,.6,.16]),Q(t,Z.box,c,[0,1.6,.33],[0,0,0],[.42,.1,.02]),Q(t,Z.box,c,[0,1.42,.33],[0,0,0],[.22,.03,.02]);let n=new W;n.position.set(0,2.05,.1),t.add(n),Q(n,Z.box,o,[0,0,0],[0,0,0],[.34,.26,.3]),Q(n,Z.box,c,[0,.01,.16],[0,0,0],[.22,.04,.02]),Q(n,Z.cone,o,[0,.18,-.02],[0,0,0],[.12,.22,.12]);let r=[];for(let n of[-1,1]){let i=new W;i.position.set(.32*n,1.18,0),t.add(i),Q(i,Z.box,a,[0,-.3,0],[0,0,0],[.3,.62,.32]);let s=new W;s.position.y=-.6,i.add(s),Q(s,Z.box,o,[0,-.28,0],[0,0,0],[.26,.56,.3]),Q(s,Z.box,a,[0,-.54,.08],[0,0,0],[.36,.14,.5]),r.push({hip:i,knee:s})}let s=new W;s.position.set(-.62,1.5,.22),s.rotation.y=.15,t.add(s),Q(s,Z.box,nf(2764864,{rough:.35,metal:.85}),[0,0,0],[0,0,0],[.16,1.15,.85]),Q(s,Z.box,a,[0,0,.1],[0,0,0],[.24,1,.7]);let l=Q(s,Z.box,c,[0,0,.46],[0,0,0],[.3,.7,.02]);for(let t=0;t<3;t++)Q(s,Z.box,o,[0,-.34+t*.34,.48],[0,0,0],[.36,.04,.03]);let d=new W;d.position.set(.6,1.8,.05),t.add(d),Q(d,Z.box,a,[0,-.28,0],[0,0,0],[.3,.6,.3]);let f=Q(d,Z.box,o,[0,-.66,.08],[0,0,0],[.42,.32,.42]);Q(d,Z.box,c,[0,-.66,.3],[0,0,0],[.2,.04,.02]),Q(t,Z.box,o,[0,1.2,-.32],[0,0,0],[.7,.3,.2]),u.body=t,u.legs=r,u.shield=s,u.shieldGlow=l,u.armR=d,u.fist=f,u.head=n,u.height=2.6}else if(t===`mite`||t===`splitter`){let n=new W;t===`splitter`&&n.scale.setScalar(1.6),i.add(n),Q(n,Z.sph,a,[0,.3,0],[0,0,0],[.5,.42,.55]);let r=Q(n,Z.sph,nf(s,{glow:1}),[0,.36,0],[0,0,0],[.3,.26,.3]);Q(n,Z.oct,o,[0,.3,.3],[0,0,0],[.2,.2,.2]),Q(n,Z.box,l,[0,.31,.42],[0,0,0],[.14,.03,.02]);let c=[];for(let t=0;t<6;t++){let r=t/6*Il,i=new W;i.position.set(Math.sin(r)*.28,.22,Math.cos(r)*.28),i.rotation.y=r,n.add(i),Q(i,Z.box,o,[0,.02,.1],[.5,0,0],[.05,.36,.05]),c.push(i)}u.body=n,u.sac=r,u.legs=c,u.height=.6}else{let t=new W;i.add(t);let n=new W;t.add(n);for(let t=0;t<4;t++){let r=new K(new Pi(.3+t*.12,.55,7,1,!0),new $i({color:t%2?2364728:1576742,roughness:.85,metalness:.2,transparent:!0,opacity:.92,flatShading:!0}));r.position.y=.4-t*.26,r.rotation.y=t*.8,r.castShadow=!0,n.add(r)}Q(t,Z.oct,o,[0,.62,0],[0,0,0],[.3,.36,.3]);let r=Q(t,Z.sph,nf(14208255,{rough:.3,metal:.3,emissive:2758472}),[0,.68,.16],[0,0,0],[.18,.22,.12]);Q(r,Z.box,c,[0,0,.1],[0,0,0],[.05,.09,.02]),Q(r,Z.box,c,[-.08,.02,.06],[0,0,0],[.04,.02,.02]),Q(r,Z.box,c,[.08,.02,.06],[0,0,0],[.04,.02,.02]);let a=[];for(let n of[-1,1]){let r=new W;r.position.set(.34*n,.5,.1),t.add(r),Q(r,Z.oct,c,[0,0,0],[0,0,0],[.08,.12,.08]),a.push(r)}let s=[];for(let n=0;n<3;n++){let r=Q(t,Z.box,c,[0,.1-n*.16,.1],[.3,n,.5],[.03,.14,.03]);s.push(r)}u.body=t,u.cloak=n,u.mask=r,u.hands=a,u.chains=s,u.height=2}if(n&&(u.root.scale.setScalar(1.28),Q(u.root,Z.oct,nf(16758344,{glow:1}),[0,2.4,0],[0,0,0],[.15,.2,.15]),Q(u.root,new Hi(1.2,.03,4,30),nf(16758344,{glow:1}),[0,.02,0],[Math.PI/2,0,0],[1,1,1])),r){if(u.affix=r.id,r.id===`aegis`){let t=new K(new Vi(1.35,20,12),new Pr({color:8382975,transparent:!0,opacity:.12,blending:2,depthWrite:!1,side:2}));t.position.y=1.15,u.root.add(t),u.affixMesh=t}else if(r.id===`swift`)for(let t of[-1,1])Q(u.root,Z.cone,nf(6681855,{glow:1}),[.42*t,1.4,-.42],[Math.PI/2,0,0],[.12,.48,.12]);else{let t=new K(new Hi(.95,.045,5,28),nf(16730936,{glow:1}));t.rotation.x=Math.PI/2,t.position.y=1.2,u.root.add(t),u.affixMesh=t}}return u.flashMats=rf(i),u}function lf(t){if(!t)return;let n=new Set,r=new Set;t.traverse(t=>{if(t.geometry&&!t.geometry.userData?.shared&&n.add(t.geometry),t.material)for(let n of Array.isArray(t.material)?t.material:[t.material])r.add(n)});for(let t of n)t.dispose();for(let t of r){for(let n of[`map`,`alphaMap`,`emissiveMap`,`normalMap`,`roughnessMap`,`metalnessMap`])t[n]?.dispose?.();t.dispose()}}function uf(t,n,r,i){let a=t.root,o=!n.dead,s=n.spawnT>0?1-n.spawnT/.9:1;a.position.set(n.x,n.y,n.z),a.rotation.y=n.facing;let c=Y(s,0,1);if(t.type,a.scale.setScalar(1*(n.elite?1.28:1)*(.4+.6*Vl(c))),a.rotation.z=0,t.marker){let i=n.state===`windup`||n.state===`fuse`||n.state===`aim`,a=(n.radius+.25)*(i?1.15+Math.sin(r*14)*.08:1);t.marker.scale.setScalar(a),t.markerMat.opacity=n.dead?0:i?.85:.38,t.markerMat.color.setHex(i||n.elite?16758344:16723821)}if(t.affixMesh&&(t.affixMesh.rotation.z=r*2.4,t.affixMesh.rotation.y=r*1.3,t.affixMesh.material.opacity=t.affix===`aegis`?.1+(n.affixHardened?.16:.06)+Math.sin(r*5)*.03:1),t.type===`hound`){let a=+(n.state===`chase`||n.state===`windup`),o=n.life*(n.state===`charge`?22:11);t.legs.forEach((t,r)=>{let i=Math.sin(o+(r<2?0:Math.PI)+r%2*Math.PI);t.hip.rotation.x=a?i*.8:n.state===`windup`?-.5:.1,t.knee.rotation.x=a?Math.max(0,-i)*1.2:.6}),t.tail.rotation.y=Math.sin(r*5)*.35,n.state===`windup`?(t.body.rotation.x=-.2,t.body.position.y=-.12,t.body.position.z=-.1):n.state===`charge`?(t.body.rotation.x=.12,t.body.position.z=.16,t.body.position.y=0):(t.body.rotation.x=X(t.body.rotation.x,0,10,i),t.body.position.z=X(t.body.position.z,0,10,i),t.body.position.y=X(t.body.position.y,Math.sin(r*8)*.02,10,i)),t.neck.rotation.x=X(t.neck.rotation.x,n.state===`charge`?.25:-.1,10,i);let s=n.state===`windup`?2.5:1;t.eyes.forEach(t=>t.material.color.setHex(n.state===`windup`?16765034:16723821).multiplyScalar(s))}else if(t.type===`sentinel`||t.type===`weaver`)t.ring1.rotation.y=r*1.2,t.ring1.rotation.x=.4+Math.sin(r*.8)*.2,t.ring2.rotation.z=-r*.9,t.shards.forEach((t,i)=>{let a=r*1.4+i/3*Il,o=n.state===`aim`?.55:1;t.position.set(Math.sin(a)*.75*o,Math.sin(r*2+i)*.1,Math.cos(a)*.75*o),t.rotation.y=-a,t.rotation.x=r*2}),t.lens.scale.setScalar(n.state===`aim`?1.4+Math.sin(r*30)*.15:1),t.lens.material.color.setHex(n.state===`aim`?16773296:n.elite?16758344:16723821).multiplyScalar(n.state===`aim`?2.4:1.4),t.body.rotation.y=X(t.body.rotation.y,-n.facing*0,4,i);else if(t.type===`bulwark`){let a=+(n.state===`advance`),o=n.life*3.4;t.legs.forEach((t,n)=>{let r=Math.sin(o+n*Math.PI);t.hip.rotation.x=a?r*.32:0,t.knee.rotation.x=a?Math.max(0,r)*.45:.08}),t.body.position.y=a?Math.abs(Math.sin(o))*.04:0,n.state===`windup`?(t.armR.rotation.x=X(t.armR.rotation.x,-2.3,10,i),t.armR.rotation.z=X(t.armR.rotation.z,-.2,10,i),t.body.rotation.x=X(t.body.rotation.x,-.12,8,i),t.fist.material.color.setHex(16734778)):n.state===`slam`?(t.armR.rotation.x=X(t.armR.rotation.x,.7,26,i),t.body.rotation.x=X(t.body.rotation.x,.2,20,i)):(t.armR.rotation.x=X(t.armR.rotation.x,-.15,8,i),t.armR.rotation.z=X(t.armR.rotation.z,0,8,i),t.body.rotation.x=X(t.body.rotation.x,.04,8,i)),t.shield.rotation.x=X(t.shield.rotation.x,n.shieldBreak>0?-.5:0,8,i);let s=n.shieldBreak>0,c=n.guardMax?Y(n.guard/n.guardMax,0,1):0;t.shieldGlow.material.color.setHex(s?3357253:c<.35?16758344:16723821).multiplyScalar(s?.7:.9+c*1.1+Math.sin(r*3)*.25),t.shieldGlow.scale.y=.15+c*.55,t.head.rotation.y=Math.sin(r*1.3)*.08}else if(t.type===`mite`||t.type===`splitter`){let i=n.state===`fuse`,a=i?1:20;t.legs.forEach((t,n)=>t.rotation.x=Math.sin(r*a+n)*.6);let o=i?1+Math.sin(r*40)*.35:1+Math.sin(r*6)*.1;t.sac.scale.set(.3*o,.26*o,.3*o),t.sac.material.color.setHex(i?16769146:t.type===`splitter`?14181887:16742972).multiplyScalar(i?2.6:1.3)}else t.body.position.y=Math.sin(r*3)*.08,t.cloak.rotation.y=Math.sin(r*1.4)*.2,t.hands.forEach((t,n)=>{t.position.y=.5+Math.sin(r*2.4+n*2)*.12,t.position.x=(n===0?-1:1)*(.34+Math.sin(r*1.8+n)*.04)}),t.chains.forEach((t,n)=>t.rotation.y=r*(1+n*.3));return n.blockFlash>0&&(t.root.rotation.z=Math.sin(r*90)*.05),(n.stun>0||n.staggerT>0)&&(t.root.rotation.z=Math.sin(r*22)*.08),o||(a.rotation.z=X(a.rotation.z,1.5,6,i),a.position.y=Math.max(-.4,n.y-.2)),af(t,Math.max(n.flash*6,n.blockFlash*4)),t}function df(){let t=new W,n=new W;t.add(n);let r=nf(1514020,{rough:.35,metal:.9,emissive:524807});nf(724243,{rough:.6,metal:.6});let i=nf(3811874,{rough:.4,metal:.9}),a=nf(16723821,{glow:1}),o=nf(10483455,{glow:1}),s=new W;n.add(s);let c=Q(s,new Li(.62,0),a,[0,0,0],[0,0,0],[1,1,1]),l=Q(s,new Li(.95,1),r,[0,0,0],[0,0,0],[1,1,1]);l.material=new $i({color:1316383,roughness:.4,metalness:.9,transparent:!0,opacity:.45,flatShading:!0}),l.castShadow=!1;let u=Q(n,new Vi(.26,16,12),nf(16769258,{glow:1}),[0,.05,.85],[0,0,0],[1,.7,.5]),d=Q(n,new Hi(.36,.05,6,24),i,[0,.05,.82],[0,0,0],[1,.75,1]),f=[];for(let t=0;t<3;t++){let s=new W;n.add(s);let c=new K(new Hi(1.85+t*.28,.07,6,48),t===1?o:i);if(c.castShadow=!0,s.add(c),t===0)for(let t=0;t<6;t++){let n=t/6*Il;Q(s,Z.box,r,[Math.cos(n)*1.85,Math.sin(n)*1.85,0],[0,0,n],[.2,.34,.12]),Q(s,Z.box,a,[Math.cos(n)*1.85,Math.sin(n)*1.85,.07],[0,0,n],[.06,.16,.02])}s.rotation.set(t*.9,t*.6,t*.3),f.push(s)}let p=[];for(let t=0;t<4;t++){let i=t/4*Il+Math.PI/4,o=new W;o.position.set(Math.cos(i)*2.3,Math.sin(i)*2.3,0),n.add(o),Q(o,Z.cone,r,[0,0,0],[0,0,i+Math.PI/2],[.3,1.6,.3]),Q(o,Z.box,a,[0,0,.14],[0,0,i+Math.PI/2],[.06,.9,.02]),p.push(o)}let m=[];for(let t=0;t<8;t++){let i=t/8*Il,o=new W;o.position.set(Math.cos(i)*3.4,Math.sin(i)*3.4,Math.sin(t)*.8),n.add(o),Q(o,Z.oct,r,[0,0,0],[0,0,0],[.22,.7,.22]),Q(o,Z.oct,a,[0,0,0],[0,0,0],[.1,.42,.1]),m.push(o)}let h=new W;n.add(h);for(let t=0;t<5;t++){let n=t/5*Il;Q(h,Z.cone,i,[Math.cos(n)*.8,Math.sin(n)*.8+.2,0],[0,0,n+Math.PI/2],[.12,1.3,.12])}Q(h,new Hi(.82,.04,6,32),o,[0,.2,0],[0,0,0],[1,1,1]);let g=[];for(let t of[-1,1]){let i=new W;i.position.set(1.55*t,.2,.1),n.add(i),Q(i,Z.box,r,[.5*t,0,0],[0,0,0],[1.1,.34,.34]);let o=new W;o.position.set(1.35*t,0,0),i.add(o),Q(o,Z.ico,r,[0,0,0],[0,0,0],[.9,.9,.9]),Q(o,Z.oct,a,[0,0,.4],[0,0,0],[.3,.3,.12]),g.push({arm:i,fist:o,side:t})}let _=Q(n,Z.sph,nf(16773878,{glow:1}),[0,0,.9],[0,0,0],[.2,.2,.2]);return _.visible=!1,t.traverse(t=>{t.isMesh&&(t.castShadow=!0)}),{root:t,body:n,core:s,coreMesh:c,coreShell:l,eye:u,eyeRing:d,rings:f,prongs:p,shards:m,crown:h,arms:g,beamOrigin:_,flashMats:rf(t)}}function ff(t,n,r,i){let a=t.root;a.position.set(n.x,n.y,n.z),a.rotation.y=n.facing+Math.PI,a.scale.setScalar(1.32);let o=n.state===`dying`,s=n.phase>=3,c=n.phase>=2,l=n.targetable,u=o?.4:s?2.5:c?1.6:.8;t.rings[0].rotation.z+=i*u,t.rings[1].rotation.y+=i*u*.7,t.rings[2].rotation.x-=i*u*.55,t.core.rotation.y+=i*2.2,t.core.rotation.x+=i*.9,t.coreMesh.scale.setScalar(1+Math.sin(r*4)*.06+(n.flash>0?.25:0)),t.shards.forEach((t,n)=>{let i=r*(c?.9:.5)+n/8*Il,a=3.4+Math.sin(r*1.2+n)*.15;t.position.set(Math.cos(i)*a,Math.sin(i)*a,Math.sin(r*.9+n)*.8),t.rotation.z=-i+r*.4,t.rotation.x=r*.6+n});let d=0,f=0;if(n.state===`slam`){let r=n.phase===1?1.1:.9,i=Y((n.stateTime-r)/.25,0,1);f=i*1,t.arms.forEach(t=>t.arm.rotation.z=t.side*(.3+i*1.2)),d=.5+Math.sin(n.stateTime*20)*.2}else n.state===`beam`?d=n.atk?.hazard?.phase===`fire`?1:Y(n.stateTime,0,1):n.state===`barrage`?d=.4+Math.sin(n.stateTime*18)*.2:n.state===`transition`||n.state===`finalTransition`?d=Math.sin(r*30)*.4+.8:n.state===`nova`?d=.9+Math.sin(n.stateTime*24)*.35:o&&(d=Math.sin(r*40)*.6,a.position.x+=Math.sin(r*60)*.05,a.position.y+=Math.sin(r*50)*.03);t.body.position.y=Math.sin(r*1.2)*.12-f*.4,t.coreMesh.material.color.setHex(s?16770216:c?16742972:16723821).multiplyScalar(.9+d*1.2),t.eye.scale.setScalar(1+d*.4),t.eye.material.color.setHex(l?s?16777215:c?16757610:16769258:6974066).multiplyScalar(l?1.1+d*.8:.8),t.beamOrigin.visible=n.state===`beam`,n.state===`beam`&&t.beamOrigin.scale.setScalar(.2+d*.5),n.state===`summon`||n.state===`meteor`?t.arms.forEach((t,n)=>{t.arm.rotation.z=t.side*(.4+Math.sin(r*6+n)*.2),t.arm.rotation.y=Math.sin(r*4+n)*.3}):n.state!==`slam`&&t.arms.forEach(t=>{t.arm.rotation.z=X(t.arm.rotation.z,Math.sin(r*1.5+t.side)*.12,3,i),t.arm.rotation.y=X(t.arm.rotation.y,0,3,i)}),pf(t,n.flash*5)}function pf(t,n){for(let r of t.flashMats)n>0?(r.m.emissive.setRGB(1,.3,.35).multiplyScalar(n*.7),r.m.emissiveIntensity=1.2):(r.m.emissive.copy(r.base),r.m.emissiveIntensity=r.v)}var mf=class{constructor(){this.ctx=null,this.ready=!1,this.muted=!1,this.sfxOn=!0,this.volume=.85,this.musicOn=!0,this.mode=`menu`,this.intensity=.2,this.timer=0,this.step=0,this.nextNote=0,this.nodes={},this.noise=null,this.last={}}init(){if(this.ctx){this.ctx.state===`suspended`&&this.ctx.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;try{this.ctx=new t}catch{return}let n=this.ctx;this.master=n.createGain(),this.master.gain.value=this.muted?0:this.volume;let r=n.createDynamicsCompressor();r.threshold.value=-16,r.knee.value=18,r.ratio.value=5,r.attack.value=.004,r.release.value=.22,this.master.connect(r).connect(n.destination),this.sfxBus=n.createGain(),this.sfxBus.gain.value=.9,this.sfxBus.connect(this.master),this.musicBus=n.createGain(),this.musicBus.gain.value=.5,this.musicBus.connect(this.master),this.reverb=n.createConvolver(),this.reverb.buffer=this.impulse(2.6,2.2),this.reverbGain=n.createGain(),this.reverbGain.gain.value=.28,this.reverb.connect(this.reverbGain).connect(this.master),this.noise=this.noiseBuffer(2),this.startMusic(),this.ready=!0}impulse(t,n){let r=this.ctx,i=Math.floor(r.sampleRate*t),a=r.createBuffer(2,i,r.sampleRate);for(let t=0;t<2;t++){let r=a.getChannelData(t);for(let t=0;t<i;t++){let a=t/i;r[t]=(Math.random()*2-1)*(1-a)**n*(1-Math.exp(-a*80))}}return a}noiseBuffer(t){let n=this.ctx,r=Math.floor(n.sampleRate*t),i=n.createBuffer(1,r,n.sampleRate),a=i.getChannelData(0);for(let t=0;t<r;t++)a[t]=Math.random()*2-1;return i}setMuted(t){this.muted=t,this.master&&this.master.gain.setTargetAtTime(t?0:this.volume,this.ctx.currentTime,.05)}toggleMute(){return this.setMuted(!this.muted),this.muted}setVolume(t){this.volume=t,this.master&&!this.muted&&this.master.gain.setTargetAtTime(t,this.ctx.currentTime,.05)}setMusic(t){this.musicOn=t,this.musicBus&&this.musicBus.gain.setTargetAtTime(t?.5:0,this.ctx.currentTime,.15)}setSfx(t){this.sfxOn=t,this.sfxBus&&this.sfxBus.gain.setTargetAtTime(t?.9:0,this.ctx.currentTime,.05)}now(){return this.ctx?this.ctx.currentTime:0}tone({freq:t=220,freq2:n=null,type:r=`sine`,dur:i=.3,gain:a=.3,attack:o=.004,filter:s=0,q:c=1,dest:l=null,detune:u=0,slide:d=0}){let f=this.ctx,p=f.currentTime,m=f.createOscillator();m.type=r,m.frequency.setValueAtTime(t,p),m.detune.value=u,d&&m.frequency.exponentialRampToValueAtTime(Math.max(20,t*d),p+i);let h=f.createGain();h.gain.setValueAtTime(1e-4,p),h.gain.exponentialRampToValueAtTime(a,p+o),h.gain.exponentialRampToValueAtTime(1e-4,p+i);let g=m,_=null;if(s){let t=f.createBiquadFilter();t.type=`lowpass`,t.frequency.value=s,t.Q.value=c,m.connect(t),g=t,_=t}if(n){let t=f.createOscillator();t.type=r,t.frequency.setValueAtTime(n,p),t.detune.value=-u,t.connect(_||h),t.start(p),t.stop(p+i+.05)}return g.connect(h),h.connect(l||this.sfxBus),l!==this.musicBus&&h.connect(this.reverb),m.start(p),m.stop(p+i+.05),h}noiseBurst({dur:t=.25,gain:n=.3,type:r=`bandpass`,f0:i=1200,f1:a=300,q:o=1.2,attack:s=.002,dest:c=null}){let l=this.ctx,u=l.currentTime,d=l.createBufferSource();d.buffer=this.noise,d.playbackRate.value=1;let f=l.createBiquadFilter();f.type=r,f.frequency.setValueAtTime(i,u),f.frequency.exponentialRampToValueAtTime(Math.max(60,a),u+t),f.Q.value=o;let p=l.createGain();return p.gain.setValueAtTime(1e-4,u),p.gain.exponentialRampToValueAtTime(n,u+s),p.gain.exponentialRampToValueAtTime(1e-4,u+t),d.connect(f).connect(p),p.connect(c||this.sfxBus),c!==this.musicBus&&p.connect(this.reverb),d.start(u,Math.random()*1.2),d.stop(u+t+.02),p}thump(t=90,n=.5,r=.28){this.tone({freq:t,freq2:t*.55,type:`sine`,dur:r,gain:n,slide:.55}),this.noiseBurst({dur:.09,gain:n*.35,type:`lowpass`,f0:800,f1:200,q:.8})}play(t,n={}){if(this.ready&&!this.muted&&this.sfxOn)try{this.playUnsafe(t,n)}catch(t){console.warn(`audio disabled:`,t?.message||t),this.sfxOn=!1}}playUnsafe(t,n={}){if(!this.ready||this.muted||!this.sfxOn)return;let r=this.now();if(this.last[t]&&r-this.last[t]<.035)return;this.last[t]=r;let i=n.pitch??1;switch(t){case`swing`:this.noiseBurst({dur:.16,gain:.16,type:`bandpass`,f0:900*i,f1:2600*i,q:1.6}),this.tone({freq:340*i,freq2:620*i,type:`triangle`,dur:.12,gain:.06});break;case`hit`:this.thump(110*i,.32,.16),this.noiseBurst({dur:.09,gain:.2,type:`highpass`,f0:2200,f1:900,q:.7});break;case`crit`:this.thump(140,.42,.2),this.tone({freq:1400,freq2:2400,type:`square`,dur:.18,gain:.1,filter:4e3}),this.noiseBurst({dur:.12,gain:.22,type:`highpass`,f0:3e3,f1:1200});break;case`block`:this.tone({freq:260,type:`square`,dur:.12,gain:.12,filter:1200}),this.noiseBurst({dur:.14,gain:.12,type:`bandpass`,f0:3200,f1:1800,q:3});break;case`kill`:this.noiseBurst({dur:.3,gain:.2,type:`lowpass`,f0:2400,f1:180}),this.tone({freq:180,freq2:60,type:`sawtooth`,dur:.32,gain:.16,filter:900});break;case`dash`:this.noiseBurst({dur:.24,gain:.22,type:`bandpass`,f0:450,f1:1800,q:.9}),this.tone({freq:130,freq2:340,type:`sine`,dur:.2,gain:.12});break;case`perfect`:this.tone({freq:880,freq2:1760,type:`sine`,dur:.5,gain:.12}),this.tone({freq:1320,freq2:2640,type:`sine`,dur:.7,gain:.07}),this.noiseBurst({dur:.5,gain:.1,type:`bandpass`,f0:3e3,f1:6e3,q:2});break;case`skill`:this.tone({freq:90,freq2:40,type:`sine`,dur:.9,gain:.45}),this.noiseBurst({dur:.7,gain:.3,type:`lowpass`,f0:1800,f1:90}),this.tone({freq:420,freq2:120,type:`sawtooth`,dur:.5,gain:.1,filter:2e3});break;case`overdrive`:this.tone({freq:180,freq2:720,type:`sawtooth`,dur:.55,gain:.16,filter:2400}),this.tone({freq:90,freq2:44,type:`sine`,dur:.8,gain:.26}),this.noiseBurst({dur:.5,gain:.2,type:`highpass`,f0:600,f1:4200});break;case`skillCharge`:this.tone({freq:200,freq2:900,type:`triangle`,dur:.3,gain:.08});break;case`hurt`:this.thump(70,.4,.3),this.noiseBurst({dur:.3,gain:.2,type:`lowpass`,f0:1200,f1:150}),this.tone({freq:160,freq2:90,type:`sawtooth`,dur:.25,gain:.1,filter:700});break;case`heartbeat`:this.thump(44,.14,.16),setTimeout(()=>this.thump(40,.09,.13),150);break;case`pickup`:this.tone({freq:880,type:`sine`,dur:.1,gain:.08}),this.tone({freq:1320,type:`sine`,dur:.12,gain:.05,detune:6});break;case`heal`:this.tone({freq:520,freq2:780,type:`sine`,dur:.35,gain:.1});break;case`levelUp`:[523,659,784,1046].forEach((t,n)=>{setTimeout(()=>{this.ready&&!this.muted&&this.tone({freq:t,type:`triangle`,dur:.4,gain:.1,filter:3600})},n*80)});break;case`upgrade`:this.tone({freq:220,freq2:440,type:`triangle`,dur:.5,gain:.14}),this.tone({freq:660,type:`sine`,dur:.4,gain:.06,detune:9});break;case`shoot`:this.tone({freq:620*i,freq2:240*i,type:`square`,dur:.12,gain:.07,filter:2400});break;case`orb`:this.tone({freq:320*i,freq2:520*i,type:`triangle`,dur:.18,gain:.07});break;case`deflect`:this.tone({freq:1200,freq2:2200,type:`square`,dur:.1,gain:.06,filter:5e3});break;case`explode`:this.thump(60,.4,.5),this.noiseBurst({dur:.6,gain:.32,type:`lowpass`,f0:2e3,f1:80});break;case`thunder`:this.noiseBurst({dur:1.4,gain:.3,type:`lowpass`,f0:600,f1:60}),this.tone({freq:48,freq2:30,type:`sine`,dur:1.6,gain:.2});break;case`slam`:this.thump(55,.45,.6),this.noiseBurst({dur:.5,gain:.25,type:`lowpass`,f0:1200,f1:100});break;case`beamCharge`:this.tone({freq:120,freq2:900,type:`sawtooth`,dur:1.1,gain:.14,filter:2400}),this.noiseBurst({dur:1.1,gain:.08,type:`bandpass`,f0:500,f1:4e3,q:3});break;case`beam`:this.noiseBurst({dur:1.2,gain:.22,type:`bandpass`,f0:1600,f1:400,q:2}),this.tone({freq:90,type:`sawtooth`,dur:1.2,gain:.12,filter:600});break;case`roar`:this.tone({freq:60,freq2:38,type:`sawtooth`,dur:1.6,gain:.34,filter:420}),this.tone({freq:90,freq2:62,type:`square`,dur:1.5,gain:.12,filter:500,detune:8}),this.noiseBurst({dur:1.5,gain:.22,type:`lowpass`,f0:900,f1:120});break;case`portal`:[220,330,440,660].forEach((t,n)=>this.tone({freq:t,freq2:t*1.5,type:`sine`,dur:1.2,gain:.06,detune:n*4}));break;case`victory`:[392,523,659,784,1046].forEach((t,n)=>setTimeout(()=>this.ready&&!this.muted&&this.tone({freq:t,type:`triangle`,dur:1,gain:.1,filter:3e3}),n*120));break;case`defeat`:[330,262,208,156].forEach((t,n)=>setTimeout(()=>this.ready&&!this.muted&&this.tone({freq:t,type:`triangle`,dur:1.1,gain:.1,filter:1600}),n*160));break;case`ui`:this.tone({freq:720,type:`sine`,dur:.06,gain:.05})}}startMusic(){let t=this.ctx,n=t.createGain();n.gain.value=.13;let r=t.createBiquadFilter();r.type=`lowpass`,r.frequency.value=340,r.Q.value=4,n.connect(r).connect(this.musicBus);let i=[];for(let[r,a,o]of[[55,`sawtooth`,.5],[55.4,`sawtooth`,.4],[82.4,`triangle`,.3],[110,`sine`,.25]]){let s=t.createOscillator();s.type=a,s.frequency.value=r;let c=t.createGain();c.gain.value=o,s.connect(c).connect(n),s.start(),i.push(s)}let a=t.createOscillator();a.frequency.value=.07;let o=t.createGain();o.gain.value=140,a.connect(o).connect(r.frequency),a.start(),this.nodes.drone={droneGain:n,lp:r,oscs:i,lfo:a},this.nextNote=t.currentTime+.2}setMode(t,n=.5){this.mode=t,this.intensity=n}update(){if(!this.ready||!this.musicOn||this.ctx.state!==`running`)return;let t=this.ctx.currentTime,n=60/(this.mode===`boss`?132:100)/4;for(;this.nextNote<t+.12;)this.scheduleStep(this.step,this.nextNote,n),this.step=(this.step+1)%32,this.nextNote+=n;let r=this.mode===`boss`?.62:this.mode===`combat`?.34+this.intensity*.25:.18;if(this.musicBus.gain.setTargetAtTime(this.musicOn?r:0,t,.4),this.nodes.drone){let n=this.nodes.drone;n.lp.frequency.setTargetAtTime(this.mode===`boss`?620:340,t,.5),n.oscs[0].detune.setTargetAtTime(this.mode===`boss`?-8:0,t,.5)}}scheduleStep(t,n,r){let i=this.ctx,a=this.mode===`boss`,o=this.mode===`combat`,s=a?49:55,c=[0,3,5,7,10,12,15,19],l=t=>s*2**(t/12),u=(t,r,a,o=`triangle`)=>{let s=i.createOscillator();s.type=o,s.frequency.value=t;let c=i.createBiquadFilter();c.type=`lowpass`,c.frequency.setValueAtTime(t*6,n),c.frequency.exponentialRampToValueAtTime(t*1.6,n+a),c.Q.value=2;let l=i.createGain();l.gain.setValueAtTime(1e-4,n),l.gain.exponentialRampToValueAtTime(r,n+.01),l.gain.exponentialRampToValueAtTime(1e-4,n+a),s.connect(c).connect(l).connect(this.musicBus),s.start(n),s.stop(n+a+.02)};t%4==0&&u(l(-12),a?.3:.2,r*3.2,`sine`),a&&t%2==0&&u(l(-12),.12,r*1.2,`square`),o&&t%8==4&&u(l(-5),.1,r*2,`triangle`);let d=a?[0,2,4,6,4,3,2,1]:[0,4,2,6,3,5,1,4];if((o||a)&&t%2==0&&u(l(c[d[t/2%8]%c.length]+12),a?.075:.05,r*1.4,`triangle`),t%8==(a?6:7)&&u(l(24+t%3*2),.03,r*3,`sine`),(o||a)&&t%8==0){let t=i.createOscillator();t.type=`sine`,t.frequency.setValueAtTime(120,n),t.frequency.exponentialRampToValueAtTime(45,n+.2);let r=i.createGain();r.gain.setValueAtTime(.22,n),r.gain.exponentialRampToValueAtTime(1e-4,n+.24),t.connect(r).connect(this.musicBus),t.start(n),t.stop(n+.26)}if((o||a)&&t%4==2){let t=i.createBufferSource();t.buffer=this.noise;let r=i.createBiquadFilter();r.type=`highpass`,r.frequency.value=6e3;let a=i.createGain();a.gain.setValueAtTime(.05,n),a.gain.exponentialRampToValueAtTime(1e-4,n+.06),t.connect(r).connect(a).connect(this.musicBus),t.start(n,Math.random()),t.stop(n+.08)}}},hf={KeyW:[0,-1],ArrowUp:[0,-1],KeyS:[0,1],ArrowDown:[0,1],KeyA:[-1,0],ArrowLeft:[-1,0],KeyD:[1,0],ArrowRight:[1,0]},gf=new Set([`Space`,`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`,`Tab`]),_f=class{constructor(t){this.target=t,this.keys=new Set,this.edges=new Set,this.wheel=0,this.mouse={x:window.innerWidth/2,y:window.innerHeight/2,left:!1,right:!1,mid:!1},this.onKey=null,this.onGamepad=null,this.padPrev=new Set,this.listeners=[];let n=(t,n,r,i)=>{t.addEventListener(n,r,i),this.listeners.push(()=>t.removeEventListener(n,r,i))};n(window,`keydown`,t=>{gf.has(t.code)&&t.preventDefault(),t.repeat||(this.keys.add(t.code),this.edges.add(t.code),this.onKey&&this.onKey(t.code,t))}),n(window,`keyup`,t=>this.keys.delete(t.code)),n(window,`blur`,()=>this.release()),n(document,`visibilitychange`,()=>{document.hidden&&this.release()}),n(window,`mousemove`,t=>{this.mouse.x=t.clientX,this.mouse.y=t.clientY}),n(t,`mousedown`,t=>{t.button===0?(this.mouse.left=!0,this.edges.add(`Mouse0`)):t.button===1?(this.mouse.mid=!0,this.edges.add(`Mouse1`),t.preventDefault()):t.button===2&&(this.mouse.right=!0,this.edges.add(`Mouse2`))}),n(window,`mouseup`,t=>{t.button===0&&(this.mouse.left=!1),t.button===1&&(this.mouse.mid=!1),t.button===2&&(this.mouse.right=!1)}),n(window,`wheel`,t=>{Math.abs(t.deltaY)<1||(this.wheel+=Math.sign(t.deltaY))},{passive:!0}),n(t,`contextmenu`,t=>t.preventDefault()),n(window,`gamepadconnected`,t=>this.onGamepad?.(!0,t.gamepad?.id||`手柄`)),n(window,`gamepaddisconnected`,()=>this.onGamepad?.(!1,``))}release(){this.keys.clear(),this.mouse.left=!1,this.mouse.right=!1,this.mouse.mid=!1,this.padPrev.clear()}readPad(){let t=[...navigator.getGamepads?.()||[]].find(t=>t&&t.connected);if(!t)return this.padPrev.clear(),null;let n=.18,r=t=>Math.abs(t)<n?0:Math.sign(t)*((Math.abs(t)-n)/.8200000000000001),i=r(t.axes[0]||0),a=r(t.axes[1]||0),o=Math.hypot(i,a);o>1&&(i/=o,a/=o);let s=new Set;t.buttons.forEach((t,n)=>t?.pressed&&s.add(n));let c=t=>s.has(t)&&!this.padPrev.has(t),l={mx:i,mz:a,lookX:r(t.axes[2]||0),lookY:r(t.axes[3]||0),attack:s.has(0),attackPressed:c(0),dashPressed:c(1)||c(7),skillPressed:c(2)||c(3),overdrivePressed:c(6)||e.has(`KeyF`),modePressed:c(11)||e.has(`KeyV`),lockPressed:c(4),cyclePressed:+!!c(5),pausePressed:c(9)};return this.padPrev=s,l}rumble(t=.25,n=80){let r=navigator.getGamepads?.()||[];for(let i of r){let r=i?.vibrationActuator;r?.playEffect&&r.playEffect(`dual-rumble`,{duration:n,strongMagnitude:t,weakMagnitude:t*.6}).catch?.(()=>{})}}consume(){let t=0,n=0;for(let r of this.keys){let i=hf[r];i&&(t+=i[0],n+=i[1])}t=Math.max(-1,Math.min(1,t)),n=Math.max(-1,Math.min(1,n));let r=this.edges,i=this.readPad();if(i){t=Math.max(-1,Math.min(1,t+i.mx)),n=Math.max(-1,Math.min(1,n+i.mz));let r=Math.hypot(t,n);r>1&&(t/=r,n/=r)}let a={moveX:t,moveZ:n,attackHeld:this.mouse.left||!!i?.attack,attackPressed:r.has(`Mouse0`)||!!i?.attackPressed,dashPressed:r.has(`Space`)||r.has(`Mouse2`)||r.has(`ShiftLeft`)||!!i?.dashPressed,skillPressed:r.has(`KeyQ`)||r.has(`KeyE`)||!!i?.skillPressed,overdrivePressed:r.has(`KeyF`)||!!i?.overdrivePressed,modePressed:r.has(`KeyV`)||!!i?.modePressed,pausePressed:r.has(`Escape`)||!!i?.pausePressed,lockPressed:r.has(`Tab`)||r.has(`Mouse1`)||!!i?.lockPressed,cyclePressed:r.has(`KeyR`)?r.has(`ShiftLeft`)?-1:1:Math.sign(this.wheel)+(i?.cyclePressed||0),lookX:i?.lookX||0,lookY:i?.lookY||0,mouse:this.mouse};return r.clear(),this.wheel=0,a}dispose(){for(let t of this.listeners)t();this.listeners.length=0}},vf=t=>`<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">${t}</svg>`,yf={attack:vf(`<path d="M34 6 L42 6 L42 14 L18 38 L10 30 Z"/><path d="M8 34 L14 40"/><path d="M6 42 L10 38"/><path d="M22 26 L30 18" opacity=".55"/>`),dash:vf(`<path d="M6 14 L18 24 L6 34"/><path d="M18 14 L30 24 L18 34"/><path d="M30 14 L42 24 L30 34"/>`),skill:vf(`<path d="M24 4 L24 25"/><path d="M16 17 L24 25 L32 17"/><path d="M6 40 Q24 28 42 40"/><path d="M10 33 L4 30"/><path d="M38 33 L44 30"/><circle cx="24" cy="38" r="3"/>`),overclock:vf(`<circle cx="24" cy="26" r="15"/><path d="M24 4 L24 9"/><path d="M26 16 L20 27 L27 27 L22 37"/>`),edge:vf(`<path d="M24 4 L30 30 L24 40 L18 30 Z"/><path d="M14 34 L34 34"/><path d="M24 40 L24 46"/>`),crit:vf(`<circle cx="24" cy="24" r="14"/><circle cx="24" cy="24" r="5"/><path d="M24 4 L24 12"/><path d="M24 36 L24 44"/><path d="M4 24 L12 24"/><path d="M36 24 L44 24"/>`),phase:vf(`<path d="M8 12 L20 24 L8 36"/><path d="M22 12 L34 24 L22 36"/><path d="M36 14 L42 14" opacity=".55"/><path d="M38 24 L44 24" opacity=".55"/><path d="M36 34 L42 34" opacity=".55"/>`),siphon:vf(`<path d="M24 40 C10 30 6 22 10 15 C14 9 21 10 24 16 C27 10 34 9 38 15 C42 22 38 30 24 40 Z"/><path d="M24 22 L24 30"/><path d="M20 26 L28 26"/>`),battery:vf(`<rect x="8" y="14" width="30" height="20" rx="3"/><path d="M38 20 L42 20 L42 28 L38 28"/><path d="M25 17 L18 25 L24 25 L21 31"/>`),armor:vf(`<path d="M24 4 L40 10 L40 24 C40 34 32 41 24 44 C16 41 8 34 8 24 L8 10 Z"/><path d="M24 16 L24 32"/><path d="M16 24 L32 24"/>`),chain:vf(`<circle cx="9" cy="12" r="4"/><circle cx="39" cy="20" r="4"/><circle cx="14" cy="38" r="4"/><path d="M13 13 L22 16 L19 22 L35 19"/><path d="M36 24 L28 28 L30 32 L18 36"/>`),volatile:vf(`<path d="M24 4 L28 16 L40 10 L33 21 L44 26 L32 29 L36 42 L25 33 L16 44 L17 31 L4 30 L14 22 L6 12 L19 16 Z"/>`),bladewave:vf(`<path d="M10 40 C30 34 38 22 38 6"/><path d="M4 30 C20 26 28 18 30 8" opacity=".7"/><path d="M18 44 C34 40 44 30 44 18" opacity=".5"/>`),afterimage:vf(`<circle cx="30" cy="10" r="4"/><path d="M30 14 L30 28 L36 40"/><path d="M30 28 L24 40"/><path d="M24 20 L36 20"/><circle cx="16" cy="12" r="4" opacity=".4"/><path d="M16 16 L16 30 L10 42" opacity=".4"/>`),static:vf(`<circle cx="24" cy="24" r="7"/><path d="M24 4 L22 10 L26 12 L24 17"/><path d="M44 24 L38 22 L36 26 L31 24"/><path d="M24 44 L26 38 L22 36 L24 31"/><path d="M4 24 L10 26 L12 22 L17 24"/>`),timewarp:vf(`<path d="M12 4 L36 4"/><path d="M12 44 L36 44"/><path d="M14 4 C14 16 34 20 34 24 C34 28 14 32 14 44"/><path d="M34 4 C34 16 14 20 14 24 C14 28 34 32 34 44"/><path d="M20 40 L28 40"/>`),drone:vf(`<ellipse cx="24" cy="24" rx="9" ry="6"/><circle cx="24" cy="24" r="2"/><path d="M15 22 L6 16"/><path d="M33 22 L42 16"/><path d="M4 14 L10 14"/><path d="M38 14 L44 14"/><path d="M24 30 L24 38"/><path d="M20 42 L24 38 L28 42"/>`),aftershock:vf(`<path d="M4 34 L14 34 L18 24 L24 40 L29 18 L33 34 L44 34"/><path d="M10 10 Q24 2 38 10" opacity=".55"/>`),barrier:vf(`<path d="M24 4 L41 14 L41 34 L24 44 L7 34 L7 14 Z"/><path d="M24 12 L34 18 L34 30 L24 36 L14 30 L14 18 Z" opacity=".55"/>`),counter:vf(`<path d="M24 5 L40 13 L40 31 C40 38 32 43 24 45 C16 43 8 38 8 31 L8 13 Z"/><path d="M24 12 L24 30"/><path d="M17 19 L31 19"/><path d="M12 36 L18 30 L22 35 L30 25 L37 31"/>`),reflect:vf(`<path d="M9 18 L26 18 L34 10"/><path d="M34 10 L42 18 L34 26"/><path d="M39 30 L22 30 L14 38"/><path d="M14 38 L6 30 L14 22"/>`),capacitor:vf(`<rect x="7" y="11" width="27" height="26" rx="4"/><path d="M34 18 L42 18 L42 30 L34 30"/><path d="M23 14 L16 24 L22 24 L19 34 L28 22 L22 22 Z"/>`),mark:vf(`<circle cx="24" cy="24" r="14"/><path d="M24 4 L24 12"/><path d="M24 36 L24 44"/><path d="M4 24 L12 24"/><path d="M36 24 L44 24"/><circle cx="24" cy="24" r="3"/>`),executioner:vf(`<path d="M11 6 L35 30 L40 39 L31 34 L7 10 Z"/><path d="M13 35 L31 17" opacity=".55"/><path d="M8 40 L16 32"/>`),vampire:vf(`<path d="M24 42 C12 32 8 24 12 17 C16 10 22 12 24 18 C26 12 32 10 36 17 C40 24 36 32 24 42 Z"/><path d="M24 22 L24 30 M20 26 L28 26"/>`),ricochet:vf(`<path d="M4 36 L16 16 L28 34 L44 8"/><path d="M12 40 L24 22 L36 38" opacity=".5"/><circle cx="4" cy="36" r="2"/><circle cx="44" cy="8" r="2"/>`),apex:vf(`<path d="M4 26 L12 26 L17 14 L24 38 L31 10 L36 26 L44 26"/><path d="M7 6 Q24 -2 41 6" opacity=".5"/><path d="M7 45 Q24 52 41 45" opacity=".5"/>`),swift:vf(`<path d="M8 12 L20 12 L14 20 L24 20 L12 34 L15 24 L6 24 Z"/><path d="M28 12 L40 12 L34 20 L44 20 L32 34 L35 24 L26 24 Z" opacity=".6"/>`),magnet:vf(`<path d="M12 8 L12 26 C12 36 36 36 36 26 L36 8"/><path d="M12 8 L18 8 L18 26 C18 30 30 30 30 26 L30 8 L36 8" opacity=".6"/><path d="M8 38 L16 34 M32 34 L40 38"/>`),armorcore:vf(`<path d="M24 5 L40 12 L38 28 C36 37 30 42 24 44 C18 42 12 37 10 28 L8 12 Z"/><path d="M16 24 L24 18 L32 24 L24 30 Z"/>`),reach:vf(`<path d="M8 38 L34 12"/><path d="M26 12 L34 12 L34 20"/><path d="M6 26 L18 26 M4 32 L20 32" opacity=".5"/><path d="M28 40 L42 40" opacity=".5"/>`),dashblast:vf(`<path d="M6 14 L18 24 L6 34"/><path d="M16 14 L28 24 L16 34"/><circle cx="34" cy="24" r="8"/><path d="M34 12 L34 18 M34 30 L34 36 M22 24 L28 24 M40 24 L46 24"/>`),reaper:vf(`<path d="M9 40 C10 21 20 9 37 7 C36 24 27 35 9 40 Z"/><path d="M13 36 L31 18"/><path d="M30 35 L40 45" opacity=".55"/>`),reflectburst:vf(`<path d="M8 12 L20 24 L8 36"/><path d="M20 12 L32 24 L20 36"/><path d="M36 24 L44 18 M36 24 L44 30 M36 24 L46 24"/>`),loop:vf(`<circle cx="24" cy="24" r="15"/><path d="M24 9 L24 15 L30 12"/><path d="M32 14 L38 14 L38 20"/><path d="M22 18 L17 26 L23 26 L20 33 L29 23 L24 23 Z"/>`),rail:vf(`<path d="M6 36 L34 8"/><path d="M28 8 L34 8 L34 14"/><path d="M4 28 L14 28"/><path d="M10 34 L20 34"/><path d="M33 30 L42 30"/><path d="M37 25 L43 30 L37 35"/>`),volley:vf(`<path d="M8 34 L24 10 L40 34"/><path d="M8 42 L24 18 L40 42" opacity=".6"/><path d="M16 30 L24 16 L32 30" opacity=".4"/>`),marksman:vf(`<circle cx="24" cy="24" r="14"/><path d="M24 2 L24 13 M24 35 L24 46 M2 24 L13 24 M35 24 L46 24"/><circle cx="24" cy="24" r="4"/><path d="M8 38 L15 31"/>`),siphonround:vf(`<path d="M8 26 L28 26"/><path d="M22 20 L28 26 L22 32"/><path d="M32 12 L34 18 L40 20 L34 22 L32 28 L30 22 L24 20 L30 18 Z"/>`),restore:vf(`<path d="M24 8 L24 40"/><path d="M8 24 L40 24"/><circle cx="24" cy="24" r="18" opacity=".4"/>`)},bf=`<svg viewBox="0 0 30 30" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="15" cy="15" r="8.5" opacity=".7"/><path d="M15 1 L15 7 M15 23 L15 29 M1 15 L7 15 M23 15 L29 15"/><circle cx="15" cy="15" r="1.3" fill="currentColor" stroke="none"/></svg>`;function xf(t){return yf[t]||yf.restore}var $=(t,n=document)=>n.querySelector(t),Sf=(t,n=document)=>[...n.querySelectorAll(t)],Cf={common:`#6fe9ff`,rare:`#5aa8ff`,epic:`#c77dff`},wf=typeof window<`u`&&window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches,Tf={music:!0,sfx:!0,quality:`high`,sensitivity:1,invertY:!1,camDist:1,camFollow:1,fov:1,shake:wf?.35:1,flash:wf?.35:1,damageNumbers:!0,autoQuality:!0,showFps:!1,highContrast:!1},Ef=class{constructor(t,n){this.root=t,this.cb=n,this.settings={...Tf},this.loadSettings(),this.loadBest(),this.loadDeepest(),this.meta=yd(localStorage);try{this.style=localStorage.getItem(`rift.style`)||`blade`,this.difficulty=localStorage.getItem(`rift.difficulty`)||`normal`}catch{this.style=`blade`,this.difficulty=`normal`}this.build(),this.screen=`loading`,this.bannerTimer=null,this.toastTimer=null,this.indicatorEls=[],this.lastHud={}}loadSettings(){try{let t=JSON.parse(localStorage.getItem(`rift.settings`)||`null`);t&&typeof t==`object`&&(this.settings={...this.settings,...t})}catch{}}saveSettings(){try{localStorage.setItem(`rift.settings`,JSON.stringify(this.settings))}catch{}}loadBest(){try{this.best=JSON.parse(localStorage.getItem(`rift.best`)||`null`)}catch{this.best=null}}loadDeepest(){try{this.deepest=Math.max(1,Number(localStorage.getItem(`rift.deepest`))||1)}catch{this.deepest=1}}recordRun(t,n){let r=Cd(this.meta,n,t===`victory`);if(bd(this.meta,localStorage),this.lastShardGain=r,(n.depth||1)>(this.deepest||1)){this.deepest=n.depth;try{localStorage.setItem(`rift.deepest`,String(this.deepest))}catch{}}if(this.updateMenuBest(),t!==`victory`||(n.depth||1)>1)return!1;let i=this.best;if(i&&i.time<=n.time)return!1;this.best={time:n.time,kills:n.kills,level:n.level,combo:n.maxCombo,seed:n.seed};try{localStorage.setItem(`rift.best`,JSON.stringify(this.best))}catch{}return!0}updateMenuBest(){let t=this.el?.menuBest;if(!t)return;if(!this.best)t.textContent=`最佳纪录 · 尚未突围`;else{let n=Math.floor(this.best.time/60),r=Math.floor(this.best.time%60);t.textContent=`最佳突围 ${n}:${String(r).padStart(2,`0`)} · ${this.best.combo} 连击`}let n=this.el.menuShards;n&&(n.textContent=`裂隙碎片 ${this.meta.shards} · 最深 D${this.deepest||1}`)}renderArchive(){this.el.archiveGrid&&(this.el.archiveShards.textContent=this.meta.shards,this.el.archiveGrid.innerHTML=gd.map(t=>{let n=this.meta.nodes[t.id]||0,r=xd(t.id,n),i=n>=t.max;return`
        <div class="archive-node ${i?`maxed`:``}">
          <div class="archive-node-name">${t.name} <b>${n}/${t.max}</b></div>
          <div class="archive-node-desc">${t.desc}</div>
          <button class="btn small" data-node="${t.id}" ${i||this.meta.shards<r?`disabled`:``}>
            ${i?`已满级`:`${r} 碎片`}
          </button>
        </div>`}).join(``))}build(){let t=this.root;t.innerHTML=`
      <div class="hud" id="hud">
        <div class="hud-vitals panel" id="vitals">
          <div class="portrait"><span class="lvl" id="lvl">1</span><span class="lvl-label">LV</span></div>
          <div class="vitals-main">
            <div class="vitals-row">
              <span class="vitals-name">裂隙行者 · 代号 NX-07</span>
              <span class="style-badge" id="styleBadge">裂刃</span>
              <span class="hp-text"><span id="hp">100</span><small> / <span id="hpMax">100</span></small></span>
            </div>
            <div class="bar hp-bar" id="hpBar">
              <div class="ghost" id="hpGhost"></div>
              <div class="fill" id="hpFill"></div>
              <div class="ticks"></div>
            </div>
            <div class="xp-bar"><div class="fill" id="xpFill"></div></div>
            <div class="vitals-row">
              <span class="shield-pip" id="shield">相位护盾 · 就绪</span>
              <span class="hp-text" style="font-size:.75em;color:#8ea3bd">能量 <span id="xp">0</span>/<span id="xpNext">10</span></span>
            </div>
          </div>
        </div>

        <div class="hud-objective panel" id="objective">
          <div class="obj-title" id="objTitle">裂隙突围</div>
          <div class="obj-text" id="objText">准备战斗</div>
          <div class="obj-progress"><div class="fill" id="objFill"></div></div>
        </div>

        <div class="hud-stats">
          <div class="stat-timer" id="timer">00:00</div>
          <div class="fps-tag" id="fpsTag"></div>
          <div class="stat-line">击杀 <b id="kills">0</b></div>
          <div class="combo" id="combo">
            <div class="combo-num" id="comboNum">0</div>
            <div class="combo-label">连击</div>
            <div class="combo-timer"><div class="fill" id="comboFill"></div></div>
          </div>
          <div class="style-rank" id="styleRank"><b id="rankLetter">D</b><span>评价</span></div>
        </div>

        <div class="hud-upgrades" id="upgList"></div>

        <div class="hud-skills">
          <div class="skill-wrap">
            <div class="skill" id="skAttack">${xf(`attack`)}<span class="key k">LMB</span></div>
            <span class="skill-name">连斩</span>
          </div>
          <div class="skill-wrap">
            <div class="skill" id="skDash">${xf(`dash`)}<div class="pips" id="pips"></div><span class="key k">SPC</span></div>
            <span class="skill-name">闪避</span>
          </div>
          <div class="skill-wrap big">
            <div class="skill big" id="skSkill">${xf(`skill`)}<div class="cd" id="skCd"></div><span class="cd-text" id="skCdText"></span><span class="key k">Q</span></div>
            <span class="skill-name">裂隙跃击</span>
          </div>
        </div>
        <div class="od-wrap" id="odWrap">
          <div class="od-top"><span><b>F</b> 超载</span><span id="odText">0%</span></div>
          <div class="od-bar"><div id="odFill"></div></div>
        </div>

        <div class="hud-hint panel" id="hint">
          <span class="key">TAB</span><span>锁定 / 切换</span>
          <span class="key">WASD</span><span>移动</span>
          <span class="key">鼠标</span><span>视角 / 瞄准</span>
          <span class="key">LMB</span><span>连斩 / 剑气</span>
          <span class="key">SPC</span><span>闪避（短时无敌）</span>
          <span class="key">Q</span><span>裂隙跃击</span>
          <span class="key">F</span><span>裂隙超载（连击充能）</span>
          <span class="key">V</span><span>切换近战 / 裂空射击</span>
          <span class="key">ESC</span><span>暂停</span>
        </div>

        <div class="boss-bar" id="bossBar">
          <div class="boss-name" id="bossName">裂隙主宰 · 奥米伽</div>
          <div class="boss-sub">RIFT SOVEREIGN · OMEGA</div>
          <div class="boss-hp">
            <div class="ghost" id="bossGhost"></div>
            <div class="fill" id="bossFill"></div>
            <div class="mark"></div>
            <div class="mark low"></div>
          </div>
          <div class="boss-phase" id="bossPhase">阶段 I</div>
          <div class="boss-intent" id="bossIntent"></div>
        </div>

        <div class="banner" id="banner">
          <div class="k" id="bKicker"></div>
          <div class="t" id="bTitle"></div>
          <div class="s" id="bSub"></div>
          <div class="line"></div>
        </div>
        <div class="toast" id="toast"></div>

        <div class="dmg-layer" id="dmgLayer"></div>
        <div class="ind-layer" id="indLayer"></div>
        <div class="hurt-dir" id="hurtDir"><i></i></div>

        <div class="reticle" id="reticle">${bf}</div>
        <div class="lock-tag" id="lockTag"><i></i><i></i><i></i><i></i><b id="lockName"></b><span class="lock-hp"><span id="lockHp"></span></span></div>
        <div class="letterbox top" id="lbTop"></div>
        <div class="letterbox bottom" id="lbBottom"></div>
        <div class="boss-title" id="bossTitle">
          <div class="sub">RIFT SOVEREIGN</div>
          <div class="name">奥米伽</div>
          <div class="tag">裂隙主宰 · 深渊守门人</div>
        </div>
      </div>

      <div class="screen loading active" id="scrLoading">
        <div class="l-title">裂隙突围</div>
        <div class="l-bar"><div class="fill" id="loadFill"></div></div>
        <div class="l-text" id="loadText">正在同步裂隙坐标…</div>
      </div>

      <div class="screen menu" id="scrMenu">
        <div class="menu-inner">
          <div class="logo-kicker">OMEGA PROTOCOL</div>
          <h1 class="logo">裂隙突围</h1>
          <div class="logo-en">RIFT BREAKOUT</div>
          <p class="tagline">你被放逐在不断坍缩的裂隙战场。连斩、闪避、跃击，收集碎片强化自身，击穿守门人，从裂隙之门逃离。</p>
          <div class="menu-buttons">
            <button class="btn primary" id="btnStart">进入裂隙</button>
            <button class="btn" id="btnSettings">设置</button>
            <button class="btn" id="btnArchive">裂隙档案</button>
            <div class="seed-row">
              <input id="seedInput" class="seed-input" maxlength="8" placeholder="种子码（可选）" aria-label="种子码" />
              <button class="btn small" id="btnSeed">使用种子</button>
              <button class="btn small" id="btnDaily">每日裂隙</button>
            </div>
            <div class="style-row" id="styleRow">
              <button class="style-opt" data-style="blade"><b>裂刃</b><span>均衡</span></button>
              <button class="style-opt" data-style="tempest"><b>疾风</b><span>高速</span></button>
              <button class="style-opt" data-style="colossus"><b>重铸</b><span>重击</span></button>
            </div>
            <div class="difficulty-row" id="difficultyRow">
              <button class="diff-opt" data-diff="normal">标准</button>
              <button class="diff-opt" data-diff="veteran">老兵</button>
              <button class="diff-opt" data-diff="nightmare">噩梦</button>
            </div>
          </div>
        </div>
        <div class="controls-card panel">
          <h3>作战指令</h3>
          <div class="controls-grid">
            <span>锁定 / 切换</span><span class="keys"><span class="key">TAB</span><span class="key">R</span><span class="key">滚轮</span></span>
            <span>视角</span><span class="keys"><span class="key">鼠标</span></span>
            <span>移动</span><span class="keys"><span class="key">W</span><span class="key">A</span><span class="key">S</span><span class="key">D</span></span>
            <span>连斩</span><span class="keys"><span class="key">鼠标左键</span></span>
            <span>闪避（无敌）</span><span class="keys"><span class="key">空格</span><span class="key">右键</span></span>
            <span>裂隙跃击</span><span class="keys"><span class="key">Q</span></span>
            <span>裂隙超载</span><span class="keys"><span class="key">F</span><span class="key">手柄 Y</span></span>
            <span>切换攻击模式</span><span class="keys"><span class="key">V</span><span class="key">手柄 LT</span></span>
            <span>暂停 / 设置</span><span class="keys"><span class="key">ESC</span></span>
          </div>
          <div class="controls-note">第三段连击会自动释放终结斩。被攻击前 0.26 秒内闪避会触发完美闪避，进入短暂子弹时间。</div>
        </div>
        <div class="menu-foot"><span>单局约 3–5 分钟 · 键鼠 / 手柄 · 关闭声音也可正常游玩</span><span id="menuShards"></span><b id="menuBest"></b></div>
      </div>

      <div class="screen dim" id="scrSettings">
        <div class="settings-card panel">
          <h2>设置</h2>
          <div class="setting"><span>反转视角 Y 轴</span><div class="seg" data-key="invertY"><button data-v="0">关</button><button data-v="1">开</button></div></div>
          <div class="setting"><span>镜头距离</span><div class="slider-wrap"><input type="range" data-range="camDist" min="0.75" max="1.8" step="0.05" aria-label="镜头距离"><b class="val" data-val="camDist">100%</b></div></div>
          <div class="setting"><span>跟随强度</span><div class="slider-wrap"><input type="range" data-range="camFollow" min="0.5" max="1.6" step="0.05" aria-label="跟随强度"><b class="val" data-val="camFollow">100%</b></div></div>
          <div class="setting"><span>战斗震屏</span><div class="slider-wrap"><input type="range" data-range="shake" min="0" max="1.5" step="0.05" aria-label="战斗震屏强度"><b class="val" data-val="shake">100%</b></div></div>
          <div class="setting"><span>视野范围</span><div class="slider-wrap"><input type="range" data-range="fov" min="0.9" max="1.2" step="0.02" aria-label="视野范围"><b class="val" data-val="fov">100%</b></div></div>
          <div class="setting"><span>闪光强度</span><div class="slider-wrap"><input type="range" data-range="flash" min="0" max="1.5" step="0.05" aria-label="闪光强度"><b class="val" data-val="flash">100%</b></div></div>
          <div class="settings-note">镜头距离越大视野越广；跟随强度越高，镜头越贴身、转向越紧跟。</div>
          <div class="setting"><span>伤害数字</span><div class="seg" data-key="damageNumbers"><button data-v="1">开</button><button data-v="0">关</button></div></div>
          <div class="setting"><span>自动降画质</span><div class="seg" data-key="autoQuality"><button data-v="1">开</button><button data-v="0">关</button></div></div>
          <div class="setting"><span>显示帧率</span><div class="seg" data-key="showFps"><button data-v="1">开</button><button data-v="0">关</button></div></div>
          <div class="setting"><span>高对比预警</span><div class="seg" data-key="highContrast"><button data-v="1">开</button><button data-v="0">关</button></div></div>
          <div class="setting"><span>音乐</span><div class="seg" data-key="music"><button data-v="1">开</button><button data-v="0">关</button></div></div>
          <div class="setting"><span>音效</span><div class="seg" data-key="sfx"><button data-v="1">开</button><button data-v="0">关</button></div></div>
          <div class="setting"><span>画面质量</span><div class="seg" data-key="quality"><button data-v="high">高</button><button data-v="medium">中</button><button data-v="low">低</button></div></div>
          <div class="setting"><span>鼠标灵敏度</span><div class="seg" data-key="sensitivity"><button data-v="0.7">低</button><button data-v="1">中</button><button data-v="1.4">高</button></div></div>
          <div class="r-actions" style="margin-top:22px"><button class="btn small" id="btnResetSettings">恢复默认</button><button class="btn primary small" id="btnSettingsBack">返回</button></div>
        </div>
      </div>

      <div class="screen dim" id="scrArchive">
        <div class="archive-card panel">
          <div class="archive-kicker">RIFT ARCHIVE</div>
          <h2>裂隙档案</h2>
          <div class="archive-wallet">持有碎片 <b id="archiveShards">0</b></div>
          <div class="archive-grid" id="archiveGrid"></div>
          <div class="r-actions" style="margin-top:18px"><button class="btn primary small" id="btnArchiveBack">返回</button></div>
        </div>
      </div>

      <div class="screen dim" id="scrPause">
        <div class="pause-card panel">
          <h2>已暂停</h2>
          <div class="r-flavor">裂隙在等待。</div>
          <div class="pause-summary" id="pauseSummary"></div>
          <button class="btn primary" id="btnResume">继续战斗</button>
          <button class="btn" id="btnPauseSettings">设置</button>
          <button class="btn" id="btnRestart">重新开始</button>
          <button class="btn" id="btnQuit">返回主菜单</button>
          <div class="pause-hint"><span class="key">TAB</span> 锁定目标 <span class="key">ESC</span> 继续</div>
        </div>
      </div>

      <div class="screen dim levelup" id="scrLevelUp">
        <div class="lu-kicker" id="luKicker">RIFT AMPLIFICATION</div>
        <div class="lu-title" id="luTitle">选择强化</div>
        <div class="cards" id="cards"></div>
        <div class="lu-foot">按 <span class="key">1</span> <span class="key">2</span> <span class="key">3</span> 或点击卡片选择 · 战斗已暂停</div>
      </div>

      <div class="screen dim" id="scrResults">
        <div class="results-card panel" id="resultsCard">
          <div class="r-kicker" id="rKicker">RIFT BREAKOUT</div>
          <h2 id="rTitle">突围成功</h2>
          <div class="r-flavor" id="rFlavor"></div>
          <div class="r-stats" id="rStats"></div>
          <div class="r-list" id="rList"></div>
          <div class="r-actions">
            <button class="btn primary" id="btnAgain">再次突围</button>
            <button class="btn" id="btnDescend">深入裂隙</button>
            <button class="btn" id="btnMenu">主菜单</button>
          </div>
        </div>
      </div>
    `,this.el={hud:$(`#hud`),vitals:$(`#vitals`),hp:$(`#hp`),hpMax:$(`#hpMax`),hpFill:$(`#hpFill`),hpGhost:$(`#hpGhost`),hpBar:$(`#hpBar`),xpFill:$(`#xpFill`),xp:$(`#xp`),xpNext:$(`#xpNext`),lvl:$(`#lvl`),styleBadge:$(`#styleBadge`),shield:$(`#shield`),objTitle:$(`#objTitle`),objText:$(`#objText`),objFill:$(`#objFill`),timer:$(`#timer`),fpsTag:$(`#fpsTag`),kills:$(`#kills`),combo:$(`#combo`),comboNum:$(`#comboNum`),comboFill:$(`#comboFill`),styleRank:$(`#styleRank`),rankLetter:$(`#rankLetter`),upgList:$(`#upgList`),skAttack:$(`#skAttack`),skDash:$(`#skDash`),skSkill:$(`#skSkill`),skCd:$(`#skCd`),skCdText:$(`#skCdText`),odWrap:$(`#odWrap`),odFill:$(`#odFill`),odText:$(`#odText`),pips:$(`#pips`),hint:$(`#hint`),bossBar:$(`#bossBar`),bossFill:$(`#bossFill`),bossGhost:$(`#bossGhost`),bossPhase:$(`#bossPhase`),bossIntent:$(`#bossIntent`),bossName:$(`#bossName`),banner:$(`#banner`),bKicker:$(`#bKicker`),bTitle:$(`#bTitle`),bSub:$(`#bSub`),toast:$(`#toast`),dmgLayer:$(`#dmgLayer`),indLayer:$(`#indLayer`),hurtDir:$(`#hurtDir`),reticle:$(`#reticle`),lockTag:$(`#lockTag`),lockName:$(`#lockName`),lockHp:$(`#lockHp`),lbTop:$(`#lbTop`),lbBottom:$(`#lbBottom`),bossTitle:$(`#bossTitle`),loadFill:$(`#loadFill`),loadText:$(`#loadText`),menuBest:$(`#menuBest`),menuShards:$(`#menuShards`),cards:$(`#cards`),resultsCard:$(`#resultsCard`),pauseSummary:$(`#pauseSummary`),archiveShards:$(`#archiveShards`),archiveGrid:$(`#archiveGrid`)},this.bind(),this.applySettingsUI(),this.updateMenuBest()}bind(){$(`#btnStart`).addEventListener(`click`,()=>this.cb.start()),$(`#btnArchive`).addEventListener(`click`,()=>this.cb.openArchive()),$(`#btnArchiveBack`).addEventListener(`click`,()=>this.setScreen(`menu`)),$(`#archiveGrid`).addEventListener(`click`,t=>{let n=t.target.closest(`button[data-node]`);if(!n)return;let r=n.dataset.node;Sd(this.meta,r)?(bd(this.meta,localStorage),this.renderArchive(),this.updateMenuBest(),this.cb.ui(`upgrade`)):this.toast(`碎片不足或节点已满级`,`var(--gold)`)}),$(`#btnDaily`).addEventListener(`click`,()=>this.cb.daily()),Sf(`.style-opt`).forEach(t=>t.addEventListener(`click`,()=>{this.style=t.dataset.style;try{localStorage.setItem(`rift.style`,this.style)}catch{}this.applyStyleUI(),this.cb.ui(`ui`)})),Sf(`.diff-opt`).forEach(t=>t.addEventListener(`click`,()=>{this.difficulty=t.dataset.diff;try{localStorage.setItem(`rift.difficulty`,this.difficulty)}catch{}this.applyDifficultyUI(),this.cb.ui(`ui`)})),$(`#btnSeed`).addEventListener(`click`,()=>{let t=($(`#seedInput`).value||``).trim();if(!t){this.toast(`请输入 1–8 位十六进制种子码`,`var(--gold)`),$(`#seedInput`).focus();return}let n=parseInt(t,16);Number.isFinite(n)?this.cb.seed(n>>>0):this.toast(`种子码格式无效`,`var(--red)`)}),$(`#btnSettings`).addEventListener(`click`,()=>this.cb.openSettings(`menu`)),$(`#btnSettingsBack`).addEventListener(`click`,()=>this.cb.closeSettings()),$(`#btnResetSettings`).addEventListener(`click`,()=>{this.settings={...Tf},this.saveSettings(),this.applySettingsUI(),this.applyStyleUI(),this.applyDifficultyUI(),this.cb.settingsChanged(this.settings),this.cb.ui(`ui`),this.toast(`设置已恢复默认`)}),$(`#btnResume`).addEventListener(`click`,()=>this.cb.resume()),$(`#btnPauseSettings`).addEventListener(`click`,()=>this.cb.openSettings(`pause`)),$(`#btnRestart`).addEventListener(`click`,()=>this.cb.restart()),$(`#btnQuit`).addEventListener(`click`,()=>this.cb.menu()),$(`#btnAgain`).addEventListener(`click`,()=>this.cb.restart()),$(`#btnDescend`).addEventListener(`click`,()=>this.cb.descend()),$(`#btnMenu`).addEventListener(`click`,()=>this.cb.menu()),Sf(`.seg`).forEach(t=>{t.addEventListener(`click`,n=>{let r=n.target.closest(`button`);if(!r)return;let i=t.dataset.key,a=r.dataset.v;this.settings[i]=i===`quality`?a:i===`sensitivity`?parseFloat(a):a===`1`,this.saveSettings(),this.applySettingsUI(),this.cb.settingsChanged(this.settings),this.cb.ui(`ui`)})}),Sf(`input[data-range]`).forEach(t=>{t.addEventListener(`input`,()=>{let n=t.dataset.range;this.settings[n]=parseFloat(t.value),this.saveSettings(),this.applySettingsUI()}),t.addEventListener(`change`,()=>{this.cb.settingsChanged(this.settings),this.cb.ui(`ui`)})})}applySettingsUI(){Sf(`.seg`).forEach(t=>{let n=t.dataset.key,r=this.settings[n];Sf(`button`,t).forEach(t=>{let i=t.dataset.v,a=n===`quality`?i===r:n===`sensitivity`?parseFloat(i)===r:String(r?`1`:`0`)===i;t.classList.toggle(`on`,a)})}),Sf(`input[data-range]`).forEach(t=>{let n=this.settings[t.dataset.range]??1;t.value=String(n);let r=$(`[data-val="${t.dataset.range}"]`);r&&(r.textContent=`${Math.round(n*100)}%`)})}applyStyleUI(){Sf(`.style-opt`).forEach(t=>t.classList.toggle(`on`,t.dataset.style===(this.style||`blade`)))}applyDifficultyUI(){Sf(`.diff-opt`).forEach(t=>t.classList.toggle(`on`,t.dataset.diff===(this.difficulty||`normal`)))}setScreen(t){this.screen=t;for(let[n,r]of Object.entries({loading:`scrLoading`,menu:`scrMenu`,settings:`scrSettings`,archive:`scrArchive`,pause:`scrPause`,levelup:`scrLevelUp`,results:`scrResults`})){let i=document.getElementById(r);i&&i.classList.toggle(`active`,t===n)}document.body.classList.toggle(`in-game`,t===`none`||t===`levelup`),this.el.hud.classList.toggle(`visible`,t===`none`||t===`levelup`||t===`pause`)}setPauseSummary(t){let n=this.el.pauseSummary;if(!n)return;let r=t.player,i=Object.entries(r.upgrades).filter(([,t])=>t>0).map(([t,n])=>{let r=uu[t];return`<span class="pause-upg">${r?r.name:t}${n>1?` ×${n}`:``}</span>`}),a=t.director?.objective?.()||{},o=String(Math.floor(t.time/60)).padStart(2,`0`),s=String(Math.floor(t.time%60)).padStart(2,`0`);n.innerHTML=`
      <div class="pause-stats">
        <span><b>D${t.stats.depth||1}</b> 深度</span>
        <span><b>LV.${r.level}</b> 等级</span>
        <span><b>${t.stats.kills}</b> 击杀</span>
        <span><b>${o}:${s}</b> 用时</span>
        <span><b>${(t.seed>>>0).toString(16).toUpperCase().padStart(8,`0`)}</b> 种子</span>
      </div>
      <div class="pause-objective">${a.title||`裂隙突围`}${a.text?` · ${a.text}`:``}</div>
      <div class="pause-objective">${t.player.styleName||`裂刃`}${t.player.mode===`rift`?` · 裂空`:``} · ${t.stats.difficulty||`标准`} · ${t.stats.theme||``}</div>
      <div class="pause-build-label">本局构筑</div>
      <div class="pause-build">${i.length?i.join(``):`<span class="pause-empty">尚未获得强化</span>`}</div>
    `}setLoading(t,n){this.el.loadFill.style.transform=`scaleX(${Math.max(0,Math.min(1,t))})`,n&&(this.el.loadText.textContent=n)}setHint(t){this.el.hint.style.opacity=t?`1`:`0`}setFps(t,n){let r=this.el.fpsTag;r&&(r.style.display=n?``:`none`,n&&(r.textContent=`${Math.round(t)} FPS`))}update(t){if(this.screen!==`none`&&this.screen!==`pause`)return;let n=t.player,r=this.el,i=Math.max(0,n.hp/n.maxHp);r.hp.textContent=Math.max(0,Math.ceil(n.hp)),r.hpMax.textContent=Math.round(n.maxHp),r.hpFill.style.transform=`scaleX(${i})`,r.hpGhost.style.transform=`scaleX(${i})`,r.hpBar.classList.toggle(`low`,i<.3),r.xpFill.style.transform=`scaleX(${Math.min(1,n.xp/n.xpNext)})`,r.xp.textContent=Math.floor(n.xp),r.xpNext.textContent=n.xpNext,this.lastHud.lvl!==n.level&&(this.lastHud.lvl=n.level,r.lvl.textContent=n.level),(this.lastHud.style!==n.styleName||this.lastHud.mode!==n.mode||n.mode===`rift`)&&(this.lastHud.style=n.styleName,this.lastHud.mode=n.mode,r.styleBadge.textContent=n.mode===`rift`?n.heatLock>0?`裂空 · 过热`:`裂空 · ${Math.round(n.shotHeat)}%`:n.styleName||`裂刃`,r.styleBadge.dataset.style=n.styleId||`blade`,r.styleBadge.classList.toggle(`overheat`,n.mode===`rift`&&n.heatLock>0)),r.reticle.classList.toggle(`rift`,n.mode===`rift`),r.shield.classList.toggle(`on`,n.shield>0||!!n.upgrades.barrier),n.shield>0?r.shield.textContent=`相位护盾 · 就绪`:n.upgrades.barrier&&(r.shield.textContent=`护盾充能 ${Math.max(0,12-n.barrierTimer).toFixed(0)}s`);let a=Math.floor(t.time),o=String(Math.floor(a/60)).padStart(2,`0`),s=String(a%60).padStart(2,`0`);this.lastHud.time!==`${o}:${s}`&&(this.lastHud.time=`${o}:${s}`,r.timer.textContent=`${o}:${s}`),this.lastHud.kills!==t.stats.kills&&(this.lastHud.kills=t.stats.kills,r.kills.textContent=t.stats.kills);let c=t.director?.objective?.()||{title:``,text:``},l=t.stats?.depth||1,u=l>1?`D${l} · ${c.title}`:c.title;this.lastHud.obj!==u+c.text&&(this.lastHud.obj=u+c.text,r.objTitle.textContent=u,r.objText.textContent=c.text),r.objFill.style.transform=`scaleX(${Math.max(.02,Math.min(1,c.progress??1))})`;let d=t.combo.count>=2;r.combo.classList.toggle(`on`,d),r.combo.classList.toggle(`high`,d&&t.combo.count>=25),r.combo.classList.toggle(`max`,d&&t.combo.count>=50),d&&(this.lastHud.combo!==t.combo.count&&(this.lastHud.combo=t.combo.count,r.comboNum.textContent=t.combo.count,r.comboNum.classList.remove(`bump`),r.comboNum.offsetWidth,r.comboNum.classList.add(`bump`)),r.comboFill.style.transform=`scaleX(${Math.max(0,t.combo.timer/2.6)})`);let f=t.styleState;f&&(this.lastHud.rank!==f.rank&&(this.lastHud.rank=f.rank,r.rankLetter.textContent=f.rank,r.styleRank.dataset.rank=f.rank,r.styleRank.classList.remove(`bump`),r.styleRank.offsetWidth,r.styleRank.classList.add(`bump`)),r.styleRank.style.setProperty(`--p`,`${Math.min(1,f.score/180)}`)),r.skAttack.classList.toggle(`flash`,n.state===`attack`&&n.atk.phase===`active`),r.skDash.classList.toggle(`ready`,n.dash.charges>0),this.lastHud.dashMax!==n.dash.max&&(this.lastHud.dashMax=n.dash.max,r.pips.innerHTML=Array.from({length:n.dash.max},()=>`<i></i>`).join(``)),[...r.pips.children].forEach((t,r)=>{let i=n.dash.charges>r?1:r===n.dash.charges?n.dash.recharge:0;t.classList.toggle(`on`,i>=1),t.classList.toggle(`charging`,i>0&&i<1),t.style.setProperty(`--charge`,String(i))});let p=n.skill.cd,m=p<=0;r.skSkill.classList.toggle(`ready`,m),r.skCd.style.setProperty(`--p`,`${p/n.skillCdMax*100}%`),r.skCdText.textContent=m?``:p.toFixed(1),r.skCd.style.opacity=m?`0`:`1`;let h=n.overdriveT>0,g=h?n.overdriveT/(n.overdriveMax||6):n.overdriveEnergy/100;r.odWrap.classList.toggle(`ready`,!h&&n.overdriveEnergy>=100),r.odWrap.classList.toggle(`active`,h),r.odFill.style.transform=`scaleX(${Math.max(0,Math.min(1,g))})`,r.odText.textContent=h?`超载 ${n.overdriveT.toFixed(1)}s`:n.overdriveEnergy>=100?`按 F 释放`:`${Math.floor(n.overdriveEnergy)}%`;let _=t.boss,v=!!_&&(t.phase===`boss`||t.phase===`bossIntro`||t.phase===`outro`&&!_.dead);if(r.bossBar.classList.toggle(`visible`,v),r.objTitle.parentElement.classList.toggle(`hidden`,v),v){let t=Math.max(0,_.hp/_.maxHp);r.bossFill.style.transform=`scaleX(${t})`,r.bossGhost.style.transform=`scaleX(${t})`,r.bossBar.classList.toggle(`phase2`,_.phase===2),r.bossBar.classList.toggle(`phase3`,_.phase>=3),r.bossPhase.textContent=_.phase>=3?`阶段 III · 终焉`:_.phase===2?`阶段 II · 崩坏`:`阶段 I · 审判`;let n={slam:`裂地冲击`,beam:`湮灭光束`,cross:`十字湮灭`,barrage:`环形弹幕`,meteor:`坠星轰炸`,vortex:`引力坍缩`,summon:`裂隙召唤`,nova:`终焉新星`,blink:`虚空闪现`,transition:`核心崩坏`,finalTransition:`终焉协议`}[_.state];r.bossIntent.textContent=n||``,r.bossIntent.classList.toggle(`show`,!!n)}r.hud.classList.toggle(`cine`,t.phase===`bossIntro`)}banner(t,n,r=``,i=`var(--cyan)`,a=2600){let o=this.el;o.bKicker.textContent=t,o.bTitle.textContent=n,o.bSub.textContent=r,o.banner.style.setProperty(`--bc`,i),o.banner.classList.remove(`show`),o.banner.offsetWidth,o.banner.classList.add(`show`),clearTimeout(this.bannerTimer),this.bannerTimer=setTimeout(()=>o.banner.classList.remove(`show`),a)}toast(t,n=``){let r=this.el;r.toast.textContent=t,r.toast.style.color=n||``,r.toast.classList.remove(`show`),r.toast.offsetWidth,r.toast.classList.add(`show`),clearTimeout(this.toastTimer),this.toastTimer=setTimeout(()=>r.toast.classList.remove(`show`),1200)}damage(t,n,r,i=``){let a=document.createElement(`div`);for(a.className=`dmg ${i}`,a.textContent=r,a.style.left=`${t}px`,a.style.top=`${n}px`,a.style.setProperty(`--dx`,`${(Math.random()-.5)*46}px`),a.style.setProperty(`--dy`,`${-44-Math.random()*30}px`),this.el.dmgLayer.appendChild(a);this.el.dmgLayer.children.length>48;)this.el.dmgLayer.firstChild.remove();setTimeout(()=>a.remove(),780)}hurtFlash(){let t=this.el.vitals;t.classList.remove(`hurt`),t.offsetWidth,t.classList.add(`hurt`)}hurtDirection(t){let n=this.el.hurtDir;n&&(n.style.transform=`translate(-50%, -50%) rotate(${t}rad)`,n.classList.remove(`show`),n.offsetWidth,n.classList.add(`show`),clearTimeout(this.hurtDirTimer),this.hurtDirTimer=setTimeout(()=>n.classList.remove(`show`),620))}addUpgrade(t){let n=this.el.upgList,r=document.createElement(`div`);for(r.className=`upg`,r.style.setProperty(`--rc`,Cf[t.rarity]||`#6fe9ff`),r.innerHTML=`${xf(t.id)}<span>${t.name}${t.stacks>1?` <b>×${t.stacks}</b>`:``}</span>`,n.appendChild(r);n.children.length>8;)n.removeChild(n.firstChild)}showChoices(t,n){let r=this.el;r.cards.innerHTML=``,this.choicePick=n,t.choices.forEach((t,n)=>{let i=document.createElement(`div`);i.className=`card ${t.rarity}`,i.style.setProperty(`--rc`,Cf[t.rarity]||`#6fe9ff`),i.innerHTML=`
        <div class="rarity">${t.rarityLabel}</div>
        <div class="icon">${xf(t.id)}</div>
        <div class="name">${t.name}</div>
        <div class="stacks">${t.max===1/0?`可重复获得`:`强化等级 ${t.stacks} / ${t.max}`}</div>
        <div class="desc">${t.desc}</div>
        <div class="hotkey"><span class="key">${n+1}</span></div>`,i.addEventListener(`click`,()=>this.choose(n)),i.addEventListener(`mouseenter`,()=>this.cb.ui(`ui`)),r.cards.appendChild(i)}),$(`#luKicker`).textContent=t.reason===`elite`||t.reason===`cache`?`RARE RIFT CACHE`:`RIFT AMPLIFICATION`,$(`#luTitle`).textContent=t.reason===`elite`?`精英战利品`:t.reason===`cache`?`补给解析`:`选择强化`,this.setScreen(`levelup`)}choose(t){if(!this.choicePick)return;let n=this.choicePick;this.choicePick=null,n(t)}showResults(t,n){let r=this.el,i=t===`victory`,a=this.recordRun(t,n);this.updateMenuBest(),r.resultsCard.className=`results-card panel ${i?`victory`:`defeat`}`,$(`#btnDescend`).style.display=i?``:`none`,$(`#rKicker`).textContent=a?`NEW BEST · RIFT BREAKOUT`:i?`RIFT BREAKOUT · SUCCESS`:`SIGNAL LOST`,$(`#rTitle`).textContent=i?`突围成功`:`裂隙吞没了你`,$(`#rFlavor`).textContent=i?`你击穿了裂隙主宰，走进了门后的光。`:`这次没有走出去。调整节奏，再来一次。`;let o=Math.floor(n.time/60),s=Math.floor(n.time%60),c=[[`通关用时`,`${o}:${String(s).padStart(2,`0`)}`],[`击杀`,n.kills],[`最终等级`,n.level],[`最高连击`,n.maxCombo],[`完美闪避`,n.perfect],[`最高单次伤害`,Math.round(n.bestHit||0)],[`精英击杀`,n.eliteKills||0],[`造成伤害`,Math.round(n.dealt)],[`本局种子`,(n.seed>>>0).toString(16).toUpperCase().padStart(8,`0`)],[`裂隙深度`,n.depth||1],[`作战协议`,n.style||`裂刃`],[`最高评级`,n.styleRank||`D`],[`难度`,n.difficulty||`标准`]];$(`#rStats`).innerHTML=c.map(([t,n])=>`<div class="r-stat"><div class="v">${n}</div><div class="l">${t}</div></div>`).join(``);let l=n.upgrades.length?n.upgrades.join(`、`):`无`,u=n.events.length?n.events.join(` / `):`未触发`;$(`#rList`).innerHTML=`<div><b>强化</b>${l}</div><div><b>事件</b>${u}</div>`,this.setScreen(`results`)}setLetterbox(t){this.el.lbTop.classList.toggle(`on`,t),this.el.lbBottom.classList.toggle(`on`,t)}setBossTitle(t){this.el.bossTitle.classList.toggle(`show`,t)}setReticle(t,n){this.el.reticle.style.transform=`translate(${t}px, ${n}px)`}setLock(t,n,r,i,a=1){let o=this.el.lockTag;o&&(t?(o.classList.add(`on`),o.style.transform=`translate(${n}px, ${r}px)`,this.el.lockName.textContent!==i&&(this.el.lockName.textContent=i),this.el.lockHp.style.transform=`scaleX(${Math.max(0,Math.min(1,a))})`):o.classList.remove(`on`))}indicators(t,n,r,i){let a=this.el.indLayer;for(;this.indicatorEls.length<t.length;){let t=document.createElement(`div`);t.className=`indicator`,t.innerHTML=`<div class="arrow"></div><div class="lbl"></div><div class="dist"></div>`,a.appendChild(t),this.indicatorEls.push({el:t,lbl:$(`.lbl`,t),dist:$(`.dist`,t),arrow:$(`.arrow`,t)})}this.indicatorEls.forEach((a,o)=>{let s=t[o];if(!s){a.el.style.display=`none`;return}let c=s.pos.clone().project(n);if(c.z<1&&Math.abs(c.x)<.9&&Math.abs(c.y)<.86){a.el.style.display=`none`;return}a.el.style.display=`grid`;let l=c.x,u=c.y;c.z>1&&(l=-l,u=-u);let d=Math.max(Math.abs(l)/.86,Math.abs(u)/.86,.001);l/=d,u/=d;let f=(l*.5+.5)*r,p=(-u*.5+.5)*i;a.el.style.transform=`translate(${f}px, ${p}px)`,a.el.style.setProperty(`--ic`,s.color),a.lbl.textContent=s.label,a.dist.textContent=s.dist?`${Math.round(s.dist)}m`:``,a.arrow.style.transform=`rotate(${Math.atan2(-u,l)}rad)`})}},Df={high:{dpr:1.6,shadows:!0,shadowSize:2048,bloom:.8,particles:1},medium:{dpr:1.25,shadows:!0,shadowSize:1024,bloom:.62,particles:.7},low:{dpr:1,shadows:!1,shadowSize:1024,bloom:.42,particles:.4}},Of=new G(.4,.92,1),kf=new G(1,.75,.32),Af=new G(1,.2,.3),jf=new G(.7,.45,1),Mf=class{constructor(){this.canvas=document.getElementById(`game-canvas`),this.audio=new mf,this.input=new _f(this.canvas),this.lastFrame=performance.now(),this.t=0,this.state=`loading`,this.qualityName=`high`,this.pausedFrom=`none`,this.shake=0,this.hurtFx=0,this.flash=0,this.flashColor=new G(1,1,1),this.cine=0,this.lastBossPhase=1,this.aim=new H(0,1,-4),this.yaw=Math.PI,this.pitch=.34,this.camPos=new H,this.camLook=new H,this.lockId=null,this.lockGrace=0,this.hadLock=!1,this.ready=!1,this.enemyRigs=new Map,this.rigPool=new Map,this.rigStats={created:0,reused:0,pooled:0,disposed:0},this.droneRigs=new Map,this.pillarDust=0,this.projectileSoundT=0,this.lowPulseT=0,this.diag={frames:0,slowFrames:0,fps:0,contextLost:!1,lastError:``},this.setupRenderer(),this.setupScene(),this.setupUI(),this.setupSim(),this.setupEvents(),this.bindInput(),this.onResize(),window.addEventListener(`resize`,()=>this.onResize()),this.loadingSequence(),this.loop=this.loop.bind(this),requestAnimationFrame(this.loop)}setupRenderer(){let t=Df[this.qualityName];this.renderer=new xl({canvas:this.canvas,antialias:!0,powerPreference:`high-performance`,stencil:!1}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,t.dpr)),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=1,this.renderer.toneMapping=0,this.renderer.outputColorSpace=qe,this.renderer.setClearColor(329227,1),this.canvas.addEventListener(`webglcontextlost`,t=>{t.preventDefault(),this.diag.contextLost=!0,this.state===`playing`&&this.pause(),this.ui?.toast?.(`渲染上下文中断，恢复后请继续战斗`,`var(--gold)`)}),this.canvas.addEventListener(`webglcontextrestored`,()=>{this.diag.contextLost=!1,this.onResize?.(),this.ui?.toast?.(`渲染上下文已恢复`)})}setupScene(){this.scene=new On,this.scene.fog=new Dn(395282,.0115),this.camera=new Fa(52,window.innerWidth/window.innerHeight,.1,620),this.camera.position.set(0,7,18),this.camera.lookAt(0,1,0);let t=Df[this.qualityName];this.env=new Ld(this.scene,this.renderer,t),this.playerLight=new La(10475775,4.2,6.5,1.8),this.scene.add(this.playerLight),this.effects=new Ud(this.scene,t),this.telegraphs=new Qd(this.scene),this.closeup=new URLSearchParams(location.search).has(`closeup`),this.inspect=new URLSearchParams(location.search).get(`inspect`),this.env.pillars.onMove=t=>{--this.pillarDust,this.pillarDust>0||(this.pillarDust=2,this.effects.burst(t.x,.3,t.z,{count:3,color:new G(.35,.3,.38),speed:2.5,size:.1,life:.9,up:2,gravity:-1.5}))},this.env.onThunder=t=>{this.audio.play(`thunder`),this.shake=Math.max(this.shake,t?.5:.22)},this.composer=new Al(this.renderer),this.composer.addPass(new jl(this.scene,this.camera)),this.bloom=new Nl(new V(window.innerWidth,window.innerHeight),t.bloom*.65,.45,.9),this.composer.addPass(this.bloom),this.finalPass=new Dl(jd),this.finalPass.uniforms.uRes.value=new V(window.innerWidth,window.innerHeight),this.finalPass.uniforms.uFlashColor.value=new G(0,0,0),this.finalPass.uniforms.uTint.value=new G(1,1,1),this.composer.addPass(this.finalPass),new URLSearchParams(location.search).has(`nobloom`)&&(this.bloom.enabled=!1)}setupUI(){this.ui=new Ef(document.getElementById(`ui-root`),{start:()=>this.startRun(),daily:()=>this.startRun(this.dailySeed()),seed:t=>this.startRun(t),openArchive:()=>{this.ui.renderArchive(),this.ui.setScreen(`archive`),this.audio.play(`ui`)},restart:()=>this.startRun(),descend:()=>this.descendRun(),resume:()=>this.resume(),pause:()=>this.pause(),menu:()=>this.toMenu(),openSettings:t=>this.openSettings(t),closeSettings:()=>this.closeSettings(),settingsChanged:t=>this.applySettings(t),ui:()=>this.audio.play(`ui`)}),this.applySettings(this.ui.settings)}setupSim(){this.sim=new Ed({seed:Math.random()*1e9>>>0}),this.sim.start(),this.sim.state=`menu`,this.playerRig=of(),this.scene.add(this.playerRig.root),this.bossRig=null,this.buildDroneRigs()}buildDroneRigs(){for(let t of[...this.droneRigs.keys()]){let n=this.droneRigs.get(t);this.scene.remove(n.group),this.droneRigs.delete(t)}let t=()=>{let t=new W,n=new K(new Ri(.16,0),new $i({color:2766408,metalness:.9,roughness:.3})),r=new K(new Vi(.07,8,6),new Pr({color:10483455,toneMapped:!1}));r.position.y=-.16;let i=new K(new Hi(.2,.012,4,16),new Pr({color:4973567,toneMapped:!1}));return i.rotation.x=Math.PI/2,t.add(n,r,i),t.visible=!1,this.scene.add(t),{group:t,body:n,ring:i}};for(let n=0;n<3;n++)this.droneRigs.set(n,t())}loadingSequence(){let t=[[.12,`正在同步裂隙坐标…`],[.3,`构建遗迹几何体…`],[.52,`编译着色器…`],[.72,`校准武器系统…`],[.9,`裂隙已就绪`]],n=0,r=()=>{let[i,a]=t[n];this.ui.setLoading(i,a),n++,n<t.length?setTimeout(r,180):(this.renderer.compile(this.scene,this.camera),setTimeout(()=>{this.ready=!0,this.ui.setLoading(1,`进入战场`),setTimeout(()=>{this.state=`menu`,this.ui.setScreen(`menu`),this.audio.setMode(`menu`,.2),new URLSearchParams(location.search).has(`autostart`)&&this.startRun()},260)},320))};setTimeout(r,120)}dailySeed(){let t=new Date,n=t.getFullYear()*1e4+(t.getMonth()+1)*100+t.getDate();return(Math.imul(n,2654435761)^1374496523)>>>0}startRun(t){this.audio.init(),this.audio.play(`ui`),this.requestLock();let n=new URLSearchParams(location.search),r=n.get(`seed`),i=t??(r?Number(r)>>>0:void 0);this.sim.start(i,this.ui.meta,this.ui.style||`blade`,this.ui.difficulty||`normal`),this.applyStyleVisuals(),this.env.applyTheme(this.sim.theme),this.playerLight.color.setHex(this.sim.theme.accentHex),this.clearRigs(),this.ui.lastHud={},this.ui.el.upgList.innerHTML=``,this.ui.el.combo.classList.remove(`on`),this.ui.el.bossBar.classList.remove(`visible`),this.ui.setLetterbox(!1),this.ui.setBossTitle(!1),this.state=`playing`,this.ui.setScreen(`none`),n.has(`cheat`)&&(this.sim.debug.god=!0),n.has(`boss`)&&this.sim.beginBossIntro();let a=parseInt(n.get(`warp`)||`0`,10);if(a>0)for(let t=0;t<a*60;t++)this.sim.update(1/60,{moveX:0,moveZ:0,attackHeld:!1,aimX:this.sim.player.x+Math.sin(this.yaw)*6,aimZ:this.sim.player.z+Math.cos(this.yaw)*6});this.ui.setHint(!0),this.audio.setMode(`combat`,.3),this.yaw=Math.PI,this.pitch=.34,this.camPos.set(0,8,20),this.camAnchor=null,this.camOccl=1,this.lockId=null,this.ui.toast(`裂隙种子 ${(this.sim.seed>>>0).toString(16).toUpperCase().padStart(8,`0`)}`,`var(--muted)`),this.ui.banner(`${this.sim.theme.kicker} · RIFT BREAKOUT`,`裂隙突围`,`${this.sim.theme.name} · ${this.sim.player.styleName}作战协议`,this.sim.theme.accent,2800),setTimeout(()=>this.ui.setHint(!1),16e3)}descendRun(){this.sim.descend()&&(this.clearRigs(),this.ui.lastHud={},this.ui.el.upgList.innerHTML=``,this.ui.el.combo.classList.remove(`on`),this.ui.el.bossBar.classList.remove(`visible`),this.ui.setScreen(`none`),this.state=`playing`,this.camAnchor=null,this.lockId=null,this.env.applyTheme(this.sim.theme),this.applyStyleVisuals(),this.playerLight.color.setHex(this.sim.theme.accentHex),this.audio.setMode(`combat`,.45),this.requestLock(),this.ui.banner(`DEPTH ${this.sim.stats.depth}`,this.sim.theme.name,`敌潮与主宰已强化 · 保留当前构筑`,this.sim.theme.accent,3200),this.ui.toast(`深入第 ${this.sim.stats.depth} 层`,`var(--gold)`))}applyStyleVisuals(){let t=eu(this.ui.style||this.sim.player.styleId||`blade`),n=new G(t.hex);this.styleColor=n.clone(),this.stylePitch=t.id===`tempest`?1.16:t.id===`colossus`?.82:1,this.effects?.setSlashColor(t.hex),this.playerRig?.glow&&(this.playerRig.glow.bladeMat.color.copy(n),this.playerRig.glow.trim.color.copy(n).multiplyScalar(.82))}pause(){this.state===`playing`&&(this.state=`paused`,this.pausedFrom=`none`,this.ui.setPauseSummary(this.sim),this.ui.setScreen(`pause`),this.audio.setMode(`menu`,.15),document.pointerLockElement&&document.exitPointerLock())}resume(){this.state===`paused`&&(this.state=`playing`,this.ui.setScreen(`none`),this.audio.setMode(`combat`,.4),this.requestLock())}openSettings(t){this.settingsFrom=t,this.ui.setScreen(`settings`),this.audio.play(`ui`)}closeSettings(){this.settingsFrom===`pause`?this.ui.setScreen(`pause`):this.ui.setScreen(`menu`)}toMenu(){this.sim.state=`menu`,this.sim.start(),this.sim.state=`menu`,this.clearRigs(),this.ui.lastHud={},this.ui.el.upgList.innerHTML=``,this.ui.el.bossBar.classList.remove(`visible`),this.state=`menu`,this.ui.setScreen(`menu`),this.ui.setLetterbox(!1),this.audio.setMode(`menu`,.2),this.ui.setHint(!1),document.pointerLockElement&&document.exitPointerLock()}results(t){this.state=`results`,this.ui.showResults(t,this.sim.stats),this.ui.setLetterbox(!1),this.audio.setMode(`menu`,.1),document.pointerLockElement&&document.exitPointerLock()}requestLock(){if(!this.canvas.requestPointerLock)return;let t=this.canvas.requestPointerLock();t&&t.catch&&t.catch(()=>{})}applySettings(t){this.qualityName=t.quality||`high`;let n=Df[this.qualityName]||Df.high;this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,n.dpr)),this.renderer.shadowMap.enabled=n.shadows,this.env.setQuality?.(n),this.env.key&&(this.env.key.castShadow=n.shadows,this.env.key.shadow.mapSize.x!==n.shadowSize&&(this.env.key.shadow.mapSize.set(n.shadowSize,n.shadowSize),this.env.key.shadow.map&&(this.env.key.shadow.map.dispose(),this.env.key.shadow.map=null))),this.bloom&&(this.bloom.strength=n.bloom),this.audio.setMusic(t.music!==!1),this.audio.setSfx(t.sfx!==!1),this.sensitivity=t.sensitivity||1,this.invertY=!!t.invertY,this.camDist=Y(t.camDist||1,.75,1.8),this.camFollow=Y(t.camFollow||1,.5,1.6),this.fovScale=Y(t.fov||1,.9,1.2),this.shakeAmount=Y(t.shake??1,0,1.5),this.flashAmount=Y(t.flash??1,0,1.5),this.damageNumbers=t.damageNumbers!==!1,this.showFps=!!t.showFps,this.highContrast=!!t.highContrast,document.body.classList.toggle(`high-contrast`,this.highContrast),this.telegraphs?.setHighContrast?.(this.highContrast),this.camera&&(this.camera.fov=52*this.fovScale,this.camera.updateProjectionMatrix()),this.onResize()}bindInput(){this.input.onGamepad=(t,n)=>{this.ui.toast(t?`手柄已连接 · ${n.slice(0,28)}`:`手柄已断开`,`var(--cyan)`)},this.input.onKey=t=>{if(this.state===`levelup`)t===`Digit1`&&this.ui.choose(0),t===`Digit2`&&this.ui.choose(1),t===`Digit3`&&this.ui.choose(2);else if((t===`Escape`||t===`KeyP`)&&(this.state===`playing`?this.pause():this.state===`paused`?this.resume():this.state===`settings`&&this.closeSettings()),t===`KeyM`){let t=this.audio.toggleMute();this.ui.toast(t?`声音已关闭`:`声音已开启`)}},document.addEventListener(`pointerlockchange`,()=>{document.pointerLockElement===this.canvas?(this.hadLock=!0,this.ui.toast(`鼠标已锁定 · ESC 暂停`)):(this.input.release(),this.hadLock&&this.state===`playing`&&this.pause(),this.hadLock=!1)}),document.addEventListener(`pointerlockerror`,()=>{this.state===`playing`&&this.ui.toast(`浏览器未允许锁定鼠标，点击画面重试`)}),window.addEventListener(`blur`,()=>{setTimeout(()=>{!document.hasFocus()&&this.state===`playing`&&this.pause()},120)}),document.addEventListener(`visibilitychange`,()=>{document.hidden&&this.state===`playing`&&this.pause()}),this.canvas.addEventListener(`click`,()=>{this.state===`playing`&&!document.pointerLockElement&&this.requestLock()}),document.addEventListener(`mousemove`,t=>{document.pointerLockElement===this.canvas&&(this.yaw-=t.movementX*.0022*(this.sensitivity||1),this.pitch=Y(this.pitch+(this.invertY?-1:1)*t.movementY*.0015*(this.sensitivity||1),.06,.72))})}setupEvents(){let t=this.sim.events,n=this.effects,r=this.ui,i=this.audio;t.on(`attackActive`,t=>{n.slash(t.x,t.z,t.facing,t.step,t.dirX,t.dirZ),i.play(`swing`,{pitch:(1+t.step*.12)*(this.stylePitch||1)}),this.shake=Math.max(this.shake,t.step===2?.35:.12),t.step===2&&(n.ring(t.x,t.z,1,4.2,.4,kf),this.flash=Math.max(this.flash,.12),this.flashColor.copy(kf))}),t.on(`enemyHit`,t=>{let a=new H(t.dirX,0,t.dirZ),o=t.crit?kf:t.blocked?new G(.6,.7,.85):Of;n.burst(t.x,t.y,t.z,{count:t.crit?22:t.blocked?6:12,color:o,speed:t.crit?11:7,size:.07,life:.4,up:4,dir:a}),i.play(t.blocked?`block`:t.crit?`crit`:`hit`,{pitch:.9+Math.random()*.25}),this.shake=Math.max(this.shake,t.crit?.45:.18),this.projectDamage(t.x,t.y,t.z,t.amount,t.crit?`crit`:t.blocked?`blocked`:``),t.back&&r.toast(`背刺`),t.blocked&&t.guardMax&&this.sim.time-(this.lastGuardHint||-99)>14&&(this.lastGuardHint=this.sim.time,r.toast(`正面护盾减伤 · 第三段 / Q / 完美闪避可破防`,`var(--gold)`)),this.input.rumble(t.crit?.38:.18,t.crit?120:65)}),t.on(`bossHit`,t=>{let r=new H(t.dirX,0,t.dirZ);n.burst(t.x,t.y,t.z,{count:t.crit?26:14,color:t.crit?kf:Af,speed:9,size:.09,life:.5,up:5,dir:r}),i.play(t.crit?`crit`:`hit`,{pitch:.8}),this.shake=Math.max(this.shake,t.crit?.42:.2),this.projectDamage(t.x,t.y,t.z,t.amount,t.crit?`crit`:``)}),t.on(`enemyKilled`,t=>{n.burst(t.x,.7+t.y,t.z,{count:t.elite?46:24,color:t.elite?kf:new G(1,.45,.4),speed:t.elite?14:9,size:.1,life:.8,up:6}),n.ring(t.x,t.z,.6,t.elite?5:2.4,.45,t.elite?kf:new G(1,.4,.5)),i.play(`kill`,{pitch:.9+Math.random()*.2}),this.shake=Math.max(this.shake,t.elite?.5:.14)}),t.on(`playerHurt`,t=>{n.burst(t.x,1.1,t.z,{count:20,color:new G(1,.15,.2),speed:8,size:.1,life:.5,up:4}),i.play(`hurt`),this.shake=Math.max(this.shake,.9),this.hurtFx=1,this.flash=Math.max(this.flash,.4),this.flashColor.copy(Af),r.hurtFlash();let a=Math.atan2(-t.dirX,-t.dirZ);r.hurtDirection(zl(this.yaw,a)),this.projectDamage(t.x,1.6,t.z,t.amount,`player`),this.input.rumble(.55,150)}),t.on(`perfectDodge`,t=>{r.toast(`完美闪避`,`var(--gold)`),n.ring(t.x,t.z,.8,5,.55,kf),n.burst(t.x,1,t.z,{count:30,color:kf,speed:10,size:.08,life:.6,up:5}),i.play(`perfect`),this.flash=Math.max(this.flash,.2),this.flashColor.copy(kf)}),t.on(`comboMilestone`,t=>{r.toast(`裂隙律动 · ${t.count} 连击`,`var(--gold)`),n.ring(t.x,t.z,.8,3.2,.42,kf),n.burst(t.x,1.2,t.z,{count:24,color:kf,speed:7,size:.07,life:.5,up:4}),i.play(`levelUp`,{pitch:1.25})}),t.on(`styleRank`,t=>{let n=[`S`,`A`,`B`,`C`,`D`];n.indexOf(t.rank)<n.indexOf(t.old)&&(r.toast(`战斗评价 ${t.rank}`,t.rank===`S`?`var(--gold)`:`var(--cyan)`),i.play(`ui`,{pitch:t.rank===`S`?1.6:1.25}))}),t.on(`dash`,t=>{i.play(`dash`),n.burst(t.x,.5,t.z,{count:10,color:this.styleColor||Of,speed:4,size:.07,life:.35,up:2,gravity:-2})}),t.on(`dashBlast`,t=>{n.ring(t.x,t.z,.4,3.2,.32,Of),i.play(`explode`,{pitch:1.4})}),t.on(`colossusImpact`,t=>{n.ring(t.x,t.z,.6,4.2,.4,new G(1,.45,.24)),i.play(`slam`,{pitch:.9}),this.shake=Math.max(this.shake,.4)}),t.on(`tempestWave`,t=>{n.burst(t.x+Math.sin(t.facing)*1.2,1,t.z+Math.cos(t.facing)*1.2,{count:18,color:kf,speed:9,size:.06,life:.35}),i.play(`swing`,{pitch:1.55})}),t.on(`riftShot`,t=>{n.burst(t.x+t.dirX*.5,1.25,t.z+t.dirZ*.5,{count:5,color:this.styleColor||Of,speed:4,size:.045,life:.2,gravity:0}),i.play(`deflect`,{pitch:1.9})}),t.on(`riftOverheat`,t=>{n.ring(t.x,t.z,.4,2.4,.35,new G(1,.45,.2)),i.play(`block`,{pitch:1.4}),r.toast(`裂空过热 · 切回近战散热`,`var(--gold)`)}),t.on(`modeSwitch`,t=>{r.toast(t.mode===`rift`?`裂空模式 · 左键远程射击`:`裂刃模式 · 左键连斩`,`var(--cyan)`),i.play(`ui`,{pitch:t.mode===`rift`?1.5:1})}),t.on(`skillStart`,()=>i.play(`skillCharge`)),t.on(`skillImpact`,t=>{n.ring(t.x,t.z,1,t.radius+2.5,.6,Of),n.ring(t.x,t.z,.6,t.radius*1.5,.4,kf),n.burst(t.x,.6,t.z,{count:90,color:Of,speed:18,size:.12,life:.9,up:10}),n.burst(t.x,.3,t.z,{count:40,color:kf,speed:10,size:.1,life:.7,up:6}),i.play(`skill`),this.shake=Math.max(this.shake,1.3),this.flash=Math.max(this.flash,.5),this.flashColor.copy(Of)}),t.on(`overdriveStart`,t=>{r.banner(`RIFT OVERDRIVE`,`裂隙超载`,`六秒内攻速与伤害提升 · 清空近身弹幕`,`var(--magenta)`,2100),n.ring(t.x,t.z,1,9,.7,jf),n.ring(t.x,t.z,.5,5,.45,Of),n.burst(t.x,1.2,t.z,{count:90,color:jf,speed:18,size:.12,life:.9,up:8}),i.play(`overdrive`),this.shake=Math.max(this.shake,1.1),this.flash=Math.max(this.flash,.45),this.flashColor.copy(jf),this.input.rumble(.7,220)}),t.on(`hazardBurst`,t=>{let r=t.style===`counter`?Of:t.style===`volatile`||t.style===`mite`||t.style===`miteBurst`?new G(1,.5,.2):Af;n.burst(t.x,.4,t.z,{count:34,color:r,speed:12,size:.1,life:.7,up:7}),n.ring(t.x,t.z,.5,t.radius+1,.4,r),i.play(`explode`),this.shake=Math.max(this.shake,.4)}),t.on(`chainLightning`,t=>{for(let r of t.points)n.burst(r.x,r.y??1,r.z,{count:10,color:new G(.6,.9,1),speed:5,size:.06,life:.3,up:2});i.play(`deflect`,{pitch:1.2})}),t.on(`staticPulse`,t=>{n.ring(t.x,t.z,.5,t.radius+1.4,.35,new G(.5,.9,1));for(let r of t.targets)n.burst(r.x,r.y,r.z,{count:8,color:Of,speed:4,size:.06,life:.28});i.play(`deflect`)}),t.on(`deflect`,t=>{n.burst(t.x,t.y,t.z,{count:8,color:kf,speed:6,size:.06,life:.3}),i.play(`deflect`)}),t.on(`reflect`,t=>{n.ring(t.x,t.z,.15,1.5,.24,Of),n.burst(t.x,t.y,t.z,{count:14,color:Of,speed:8,size:.07,life:.36}),i.play(`deflect`,{pitch:1.35}),r.toast(`弹反`,`var(--cyan)`)}),t.on(`pickup`,t=>{n.burst(t.x,.7,t.z,{count:5,color:t.kind===`heal`?new G(.4,1,.6):jf,speed:2.5,size:.05,life:.3,up:2,gravity:-1}),i.play(`pickup`,{pitch:.9+Math.random()*.5})}),t.on(`heal`,t=>{(t.source===`pickup`||t.source===`supply`)&&i.play(`heal`),this.projectDamage(t.x,1.6,t.z,`+${Math.round(t.amount)}`,`heal`)}),t.on(`levelUp`,()=>i.play(`levelUp`)),t.on(`upgradeOffer`,t=>{this.state=`levelup`,document.pointerLockElement&&document.exitPointerLock(),r.showChoices(t,t=>{this.audio.play(`upgrade`),this.sim.chooseUpgrade(t),this.state=`playing`,r.setScreen(`none`),this.requestLock()})}),t.on(`upgradeChosen`,t=>{r.addUpgrade({id:t.id,name:t.name,rarity:t.rarity,stacks:t.stacks}),r.toast(t.name,`var(--cyan)`)}),t.on(`waveStart`,t=>{r.banner(`WAVE ${t.index+1} / ${t.count}`,t.name.replace(/^第.+?波 · /,``),t.hint,`var(--cyan)`,3e3),i.setMode(`combat`,.4)}),t.on(`waveCleared`,t=>{r.banner(`WAVE CLEAR`,t.last?`遗迹安静了`:`裂隙重组中`,t.last?`主宰即将降临`:`拾取碎片，准备下一波`,`var(--green)`,2600)}),t.on(`eventStart`,t=>{r.banner(`RIFT EVENT`,t.name,t.desc,`var(--gold)`,3400),r.toast(t.name,`var(--gold)`),i.play(`ui`)}),t.on(`eventEnd`,()=>r.toast(`事件结束`)),t.on(`cacheHit`,t=>{i.play(`block`),n.burst(t.x,1,t.z,{count:10,color:kf,speed:6,size:.07,life:.4}),r.toast(`补给舱 ${t.hits}/${t.max}`)}),t.on(`cacheOpen`,t=>{n.burst(t.x,1,t.z,{count:40,color:kf,speed:11,size:.1,life:.9,up:6}),i.play(`levelUp`)}),t.on(`cacheVanish`,t=>n.burst(t.x,1,t.z,{count:14,color:new G(.5,.45,.55),speed:4,size:.08,life:.8})),t.on(`eliteKilled`,()=>{r.banner(`ELITE DOWN`,`精英已消灭`,`稀有强化即将出现`,`var(--gold)`,2200),this.flash=Math.max(this.flash,.3),this.flashColor.copy(kf)}),t.on(`enemySpawn`,t=>{n.ring(t.x,t.z,.2,1.6,.5,t.elite?kf:new G(1,.2,.4)),n.burst(t.x,.2,t.z,{count:6,color:t.elite?kf:Af,speed:2,size:.06,life:.5,up:4})}),t.on(`enemyBanished`,t=>n.burst(t.x,1,t.z,{count:18,color:jf,speed:6,size:.08,life:.7,up:4})),t.on(`houndCrash`,t=>{n.burst(t.x,.7,t.z,{count:16,color:new G(.8,.8,.9),speed:6,size:.08,life:.5}),i.play(`block`)}),t.on(`houndWindup`,t=>{n.ring(t.x,t.z,.4,1.6,t.dur,Af)}),t.on(`sentinelCharge`,t=>{n.burst(t.x,t.y,t.z,{count:6,color:Af,speed:1.5,size:.05,life:.4,gravity:0})}),t.on(`weaverCharge`,t=>{n.ring(t.x,t.z,.4,2.2,.7,jf),i.play(`beamCharge`,{pitch:1.4})}),t.on(`weaverCast`,t=>{n.burst(t.x,t.y,t.z,{count:18,color:jf,speed:6,size:.08,life:.5,gravity:0}),i.play(`orb`,{pitch:.75})}),t.on(`splitterWindup`,t=>{n.ring(t.x,t.z,.7,4.3,t.dur,jf),i.play(`beamCharge`,{pitch:.6})}),t.on(`splitterSlam`,t=>{n.burst(t.x,.4,t.z,{count:26,color:jf,speed:9,size:.1,life:.55}),i.play(`slam`,{pitch:.65})}),t.on(`splitterSplit`,t=>{n.burst(t.x,.8,t.z,{count:28,color:new G(.8,.35,1),speed:8,size:.09,life:.7}),r.toast(`母巢分裂`,`var(--violet)`)}),t.on(`affixProc`,t=>{n.ring(t.x,t.z,.5,3.2,.45,t.affix===`aegis`?Of:kf),r.toast(t.affix===`aegis`?`精英壁垒生效`:`精英词缀触发`,`var(--gold)`)}),t.on(`enemyShoot`,t=>{i.play(`orb`,{pitch:t.elite?.7:1}),n.burst(t.x,t.y,t.z,{count:8,color:Af,speed:3,size:.05,life:.3,gravity:0})}),t.on(`miteFuse`,t=>n.ring(t.x,t.z,.3,2.8,.6,new G(1,.55,.2))),t.on(`miteExplode`,t=>{n.burst(t.x,.4,t.z,{count:24,color:new G(1,.6,.2),speed:10,size:.1,life:.6,up:5}),i.play(`explode`),this.shake=Math.max(this.shake,.35)}),t.on(`bulwarkWindup`,t=>n.ring(t.x,t.z,.6,3.4,t.dur,Af)),t.on(`bulwarkSlam`,t=>{this.shake=Math.max(this.shake,.5),n.burst(t.x,.3,t.z,{count:20,color:new G(.75,.65,.55),speed:8,size:.1,life:.5,up:4}),i.play(`slam`)}),t.on(`guardCritical`,t=>{n.ring(t.x,t.z,.4,2.3,.35,kf),i.play(`block`,{pitch:1.28}),r.toast(`重装护盾即将碎裂 · 终结斩或 Q 可破防`,`var(--gold)`)}),t.on(`guardCounter`,t=>{n.ring(t.x,t.z,1.2,6.2,.45,Of),this.shake=Math.max(this.shake,.32),i.play(`skill`,{pitch:1.35}),r.toast(`完美闪避 · 护盾反击`,`var(--cyan)`)}),t.on(`shieldBreak`,t=>{n.burst(t.x,1.5,t.z,{count:26,color:new G(.6,.85,1),speed:8,size:.09,life:.6}),i.play(`block`,{pitch:.7}),r.toast(`护盾击破`,`var(--cyan)`)}),t.on(`shieldUp`,()=>r.toast(`相位护盾已就绪`,`var(--cyan)`)),t.on(`shieldBlock`,t=>{n.ring(t.x,t.z,.6,2.2,.4,Of),i.play(`block`),r.toast(`护盾抵挡`)}),t.on(`wraithEscape`,()=>r.toast(`游魂逃回了裂隙`,`var(--violet)`)),t.on(`wraithKilled`,()=>r.toast(`游魂已净化`,`var(--violet)`)),t.on(`arenaShift`,()=>{this.shake=Math.max(this.shake,.25),i.play(`slam`,{pitch:.8})}),t.on(`themeHazard`,t=>{n.ring(t.x,t.z,.4,t.id===`prism`?7:5,.45,t.id===`prism`?jf:new G(1,.35,.12)),i.play(`slam`,{pitch:t.id===`prism`?1.4:.75})}),t.on(`bossIntro`,()=>{r.setLetterbox(!0),r.setBossTitle(!0),this.audio.setMode(`boss`,.8),this.shake=Math.max(this.shake,.2)}),t.on(`bossRoar`,t=>{i.play(`roar`),this.shake=Math.max(this.shake,1.1),this.flash=Math.max(this.flash,.25),this.flashColor.copy(Af),n.ring(t.x,t.z,2,26,.9,Af),n.burst(t.x,t.y,t.z,{count:60,color:Af,speed:18,size:.12,life:1,up:8})}),t.on(`bossFightStart`,()=>{r.setLetterbox(!1),r.setBossTitle(!1),r.banner(`BOSS`,`裂隙主宰 · 奥米伽`,`击碎核心，开启裂隙之门`,`var(--magenta)`,2600)}),t.on(`bossSlamWindup`,()=>{i.play(`beamCharge`,{pitch:.5})}),t.on(`bossSlam`,t=>{i.play(`slam`),this.shake=Math.max(this.shake,1.2),n.burst(t.x,.2,t.z,{count:50,color:Af,speed:16,size:.12,life:.8,up:8}),n.ring(t.x,t.z,2,16,.6,Af)}),t.on(`bossBeamCharge`,()=>i.play(`beamCharge`)),t.on(`bossCrossCharge`,()=>{i.play(`beamCharge`,{pitch:.7}),r.toast(`十字湮灭 · 离开光束轴线`,`var(--gold)`)}),t.on(`bossBarrageCharge`,()=>i.play(`beamCharge`,{pitch:1.25})),t.on(`bossSummon`,()=>{i.play(`portal`,{pitch:.8}),r.toast(`主宰正在召唤援军`,`#c99bff`)}),t.on(`bossBeamFire`,()=>{i.play(`beam`),this.shake=Math.max(this.shake,.7)}),t.on(`bossBarrage`,t=>{n.ring(t.x,t.z,1,5,.35,new G(1,.4,.7)),i.play(`orb`,{pitch:.6})}),t.on(`bossNova`,t=>{n.ring(t.x,t.z,1.5,12,.65,kf),n.burst(t.x,t.y,t.z,{count:60,color:kf,speed:18,size:.1,life:.8}),i.play(`beam`,{pitch:.7}),this.shake=Math.max(this.shake,1)}),t.on(`bossBlink`,t=>{n.burst(t.fromX,2,t.fromZ,{count:22,color:jf,speed:8,size:.09,life:.5}),n.burst(t.x,2,t.z,{count:22,color:jf,speed:8,size:.09,life:.5}),i.play(`portal`,{pitch:1.2})}),t.on(`bossMeteorCall`,()=>i.play(`beamCharge`,{pitch:.7})),t.on(`bossVortex`,t=>{r.toast(`引力坍缩 · 离开紫色区域`,`#b38cff`),n.ring(t.x,t.z,1,t.radius||4.6,.5,jf),i.play(`beamCharge`,{pitch:.55})}),t.on(`bossPhase2Start`,()=>{r.banner(`PHASE II`,`核心崩坏`,`主宰解除了限制`,`var(--magenta)`,2800),this.shake=Math.max(this.shake,1.4),this.flash=Math.max(this.flash,.5),this.flashColor.copy(new G(1,.4,.9)),i.play(`roar`)}),t.on(`bossPhase3Start`,()=>{r.banner(`FINAL PHASE`,`终焉协议`,`核心解除全部限制`,`var(--gold)`,3e3),this.shake=Math.max(this.shake,1.3),this.flash=Math.max(this.flash,.6),this.flashColor.copy(kf),i.play(`roar`,{pitch:.7}),this.input.rumble(.8,380)}),t.on(`bossEnrage`,t=>{r.banner(`ENRAGE`,`主宰暴走`,`攻击间隔缩短，保持移动`,`var(--red)`,2200),n.ring(t.x,t.z,2,18,.8,Af),i.play(`roar`,{pitch:.8}),this.shake=Math.max(this.shake,1),this.input.rumble(.6,300)}),t.on(`bossDying`,t=>{r.banner(`CORE BREACH`,`核心过载`,`裂隙之门正在形成`,`var(--gold)`,3200),this.shake=Math.max(this.shake,.8)}),t.on(`bossBurst`,t=>{n.burst(t.x,t.y,t.z,{count:30,color:kf,speed:10,size:.11,life:.7,up:6}),i.play(`explode`,{pitch:1.2}),this.shake=Math.max(this.shake,.4)}),t.on(`bossDefeated`,t=>{n.burst(t.x,t.y,t.z,{count:140,color:kf,speed:24,size:.14,life:1.4,up:12}),n.ring(t.x,t.z,2,30,1.2,kf),this.shake=Math.max(this.shake,1.6),this.flash=Math.max(this.flash,.8),this.flashColor.copy(kf),i.play(`explode`)}),t.on(`portalOpen`,t=>{r.banner(`RIFT GATE`,`裂隙之门已开启`,`进入光门，离开这里`,`var(--violet)`,3200),i.play(`portal`),n.burst(t.x,1,t.z,{count:60,color:jf,speed:10,size:.1,life:1.1,up:8})}),t.on(`victory`,()=>{i.play(`victory`),setTimeout(()=>this.results(`victory`),260)}),t.on(`defeat`,()=>{i.play(`defeat`),setTimeout(()=>this.results(`defeat`),500)}),t.on(`skillReady`,()=>{i.play(`ui`,{pitch:1.55}),r.toast(`裂隙跃击已就绪`,`var(--cyan)`)}),t.on(`dashReady`,()=>i.play(`deflect`,{pitch:1.7}))}projectDamage(t,n,r,i,a){if(this.damageNumbers===!1)return;let o=new H(t,n,r).project(this.camera);if(o.z>1)return;let s=(o.x*.5+.5)*window.innerWidth,c=(-o.y*.5+.5)*window.innerHeight,l=a===`player`?`-${Math.round(i)}`:a===`heal`?i:Math.round(i);this.ui.damage(s,c,l,a)}lockEntity(){if(this.lockId==null)return null;let t=this.sim.enemies.find(t=>t.id===this.lockId);if(t&&!t.dead&&!t.escaped&&t.spawnT<=0)return t;let n=this.sim.boss;return n&&n.id===this.lockId&&n.targetable&&!n.dead?n:null}lockCandidates(t=1.25){let n=this.sim,r=this.sim.player,i=Math.sin(this.yaw),a=Math.cos(this.yaw),o=[],s=s=>{if(!s||s.dead||s.escaped||s.spawnT>0)return;let c=s.x-r.x,l=s.z-r.z,u=Math.hypot(c,l);if(u<.6||u>24)return;let d=Math.acos(Y((c*i+l*a)/u,-1,1));if(d>t||n.arena.blocked(r.x,r.z,s.x,s.z,.22))return;let f=s.type===`hound`&&(s.state===`windup`||s.state===`charge`)||s.type===`sentinel`&&s.state===`aim`||s.type===`bulwark`&&s.state===`windup`||s.type===`mite`&&s.state===`fuse`,p=s.type===`boss`?.24:0,m=s.elite?.28:0,h=f?.75:0;o.push({t:s,d:u,ang:d,score:d*3+u*.05-p-m-h})};for(let t of this.sim.enemies)s(t);return this.sim.boss&&this.sim.boss.targetable&&s(this.sim.boss),o.sort((t,n)=>t.score-n.score),o}acquireLock(){let t=this.lockCandidates();return t.length?(this.lockId=t[0].t.id,this.ui.toast(`已锁定 · ${t[0].t.name||`目标`}`),!0):(this.ui.toast(`没有可见目标`),!1)}cycleLock(t){let n=this.lockCandidates(Math.PI);if(!n.length){this.lockId=null,this.ui.toast(`没有可见目标`);return}let r=n.findIndex(t=>t.t.id===this.lockId);r=r<0?0:(r+t+n.length)%n.length,this.lockId=n[r].t.id,this.ui.toast(`目标 · ${n[r].t.name||`未知`}`)}updateLock(t,n){t.lockPressed&&(this.lockEntity()?(this.lockId=null,this.audio.play(`ui`)):(this.acquireLock(),this.audio.play(`ui`))),t.cyclePressed&&this.lockId!=null&&this.cycleLock(t.cyclePressed);let r=this.lockEntity();return this.lockId!=null&&!r?(this.lockGrace-=n,this.lockGrace<=0&&(this.lockId=null,this.acquireLock())):r&&(this.lockGrace=.35,Math.hypot(r.x-this.sim.player.x,r.z-this.sim.player.z)>26&&(this.lockId=null)),r}updateCamera(t){let n=this.sim,r=n.player;if(this.inspect&&n.enemies.length){let t=n.enemies.find(t=>t.spawnT<=0)||n.enemies[0];this.camera.position.set(t.x+2.2,1.7+(t.y||0),t.z+2.8),this.camera.lookAt(t.x,.8+(t.y||0),t.z);return}if(this.closeup){this.camera.position.set(r.x+2.6,2.1,r.z+3.2),this.camera.lookAt(r.x,1.05,r.z);return}let i=new H(r.x,1.2+r.y*.4,r.z);if(this.state===`menu`||this.state===`loading`){let n=this.t*.08,a=new H(r.x+Math.sin(n)*15.5,7.4+Math.sin(this.t*.2)*.4,r.z+Math.cos(n)*15.5);this.camera.position.lerp(a,1-Math.exp(-1.6*t));let o=new H(r.x,1.3,r.z);this.camLook.lerp(o,1-Math.exp(-1.6*t)),this.camera.lookAt(this.camLook),this.yaw=Math.atan2(i.x-this.camera.position.x,i.z-this.camera.position.z),this.updateReticle();return}if(this.state===`results`){let n=this.t*.12,i=new H(r.x+Math.sin(n)*7,4.5,r.z+Math.cos(n)*7);this.camera.position.lerp(i,1-Math.exp(-1.5*t)),this.camera.lookAt(r.x,1.2,r.z);return}let a=n.boss,o=n.phase===`bossIntro`;this.cine=X(this.cine,+!!o,3,t);let s=document.pointerLockElement===this.canvas,c=this.lockEntity();if(c&&this.state===`playing`&&(this.yaw=Bl(this.yaw,Math.atan2(c.x-r.x,c.z-r.z),5.5*t)),!s&&this.state===`playing`&&!c){let n=this.input.mouse.x/window.innerWidth*2-1,r=.9;if(Math.abs(n)>r){let i=(Math.abs(n)-r)/.09999999999999998;this.yaw-=Math.sign(n)*i*i*2.6*t}}let l=8.9*(this.camDist||1),u=Math.sin(this.pitch)*l+1.25,d=Math.cos(this.pitch)*l,f=Math.hypot(r.vx||0,r.vz||0);this.camAnchor||(this.camAnchor=new H(r.x,r.y,r.z));let p=Math.min(.5,f*.05),m=f>.05?r.vx/f*p:0,h=f>.05?r.vz/f*p:0,g=(20+Math.min(20,f*.8))*(this.camFollow||1);this.camAnchor.x=X(this.camAnchor.x,r.x+m,g,t),this.camAnchor.z=X(this.camAnchor.z,r.z+h,g,t),this.camAnchor.y=X(this.camAnchor.y,r.y,12*Math.min(1.35,this.camFollow||1),t);let _=this.camAnchor.x,v=this.camAnchor.z,y=_-Math.sin(this.yaw)*d,b=v-Math.cos(this.yaw)*d,x=this.camAnchor.y+u,S=1,C=Math.max(10,Math.round(12*(this.camDist||1)));for(let t=4;t<=C;t++){let r=t/C,i=Ll(_,y,r),a=Ll(v,b,r);if(n.arena.at(i,a,.55)){S=Math.max(.5,(t-1)/C);break}}this.camOccl=X(this.camOccl??1,S,12,t),this.camOccl<.999&&(y=Ll(_,y,this.camOccl),b=Ll(v,b,this.camOccl));let w=new H(y,x,b),T=new H(_+Math.sin(this.yaw)*2.6,1.35+this.camAnchor.y*.5,v+Math.cos(this.yaw)*2.6);if(this.cine>.01&&a){let t=this.t*.35+2.2,n=new H(a.x+Math.sin(t)*9,a.y+3.2,a.z+Math.cos(t)*9),r=new H(a.x,a.y+1.2,a.z);w.lerp(n,this.cine),T.lerp(r,this.cine)}this.camPos.copy(w),this.camLook.copy(T),this.camera.position.copy(this.camPos);let E=this.shake;if(E>.002){this.shakePhase=(this.shakePhase||0)+t*34;let n=E*.15*(this.shakeAmount??1);this.camera.position.x+=Math.sin(this.shakePhase*1.35)*n,this.camera.position.y+=Math.sin(this.shakePhase*1.9+1.1)*n*.7,this.camera.position.z+=Math.cos(this.shakePhase*1.6+.7)*n}this.camera.lookAt(this.camLook),E>.002&&(this.camera.rotation.z+=Math.sin((this.shakePhase||0)*.9)*E*.004*(this.shakeAmount??1)),this.updateReticle()}updateReticle(){document.pointerLockElement===this.canvas?this.ui.setReticle(window.innerWidth/2,window.innerHeight/2):this.ui.setReticle(this.input.mouse.x,this.input.mouse.y)}screenToGround(t,n){let r=new V(t/window.innerWidth*2-1,-(n/window.innerHeight)*2+1),i=new oo;i.setFromCamera(r,this.camera);let a=new Er(new H(0,1,0),-1),o=new H;return i.ray.intersectPlane(a,o)?o:null}loop(){requestAnimationFrame(this.loop);let t=performance.now(),n=(t-this.lastFrame)/1e3,r=Math.min(n,.05);this.lastFrame=t,this.t+=r,this.diag.frames++,this.diag.fps=n>0?1/n:0,n>.033&&this.diag.slowFrames++;let i=this.state===`playing`;i&&this.sim.player.alive&&this.sim.player.hp/this.sim.player.maxHp<.3?(this.lowPulseT-=r,this.lowPulseT<=0&&(this.lowPulseT=.95,this.audio.play(`heartbeat`))):this.lowPulseT=0;let a=null;if(i){if(a=this.input.consume(),a.pausePressed){this.pause();return}(Math.abs(a.lookX||0)>.01||Math.abs(a.lookY||0)>.01)&&(this.yaw-=(a.lookX||0)*2.8*r*(this.sensitivity||1),this.pitch=Y(this.pitch+(this.invertY?-1:1)*(a.lookY||0)*1.8*r*(this.sensitivity||1),.06,.72));let t=Math.abs(a.lookX||0)>.01||Math.abs(a.lookY||0)>.01,n=-a.moveZ,i=a.moveX;a.moveX=Math.sin(this.yaw)*n-Math.cos(this.yaw)*i,a.moveZ=Math.cos(this.yaw)*n+Math.sin(this.yaw)*i;let o=document.pointerLockElement===this.canvas||t?null:this.screenToGround(this.input.mouse.x,this.input.mouse.y);if(o){let t=o.x-this.sim.player.x,n=o.z-this.sim.player.z;Math.hypot(t,n)>1.2?this.aim.set(o.x,0,o.z):this.aim.set(this.sim.player.x+Math.sin(this.yaw)*4,0,this.sim.player.z+Math.cos(this.yaw)*4)}else this.aim.set(this.sim.player.x+Math.sin(this.yaw)*6,0,this.sim.player.z+Math.cos(this.yaw)*6);let s=this.updateLock(a,r);s&&(this.aim.set(s.x,0,s.z),a.lockTarget=s.id),a.aimX=this.aim.x,a.aimZ=this.aim.z,this.sim.pendingChoices&&(a={moveX:0,moveZ:0,attackHeld:!1}),this.lastInput=a,this.sim.update(r,a)}else this.state===`menu`||this.state===`loading`?this.input.consume():this.state===`paused`&&this.input.readPad()?.pausePressed&&this.resume();let o=this.sim,s=this.t;this.playerRig&&sf(this.playerRig,o.player,s,r),this.syncEnemyRigs(r,s),this.syncBoss(r,s),this.syncDrones(r,s),this.updateCamera(r),this.env.update(r,s,new H(o.player.x,0,o.player.z),this.camera,{rift:o.phase===`boss`?.85:o.phase===`bossIntro`?1:o.phase===`outro`?.9:.32,storm:o.storm,player:new H(o.player.x,0,o.player.z)}),this.env.pillars.update(r,s,o.arena,this.camera,o.player),this.env.pillars.group.visible=this.state!==`menu`&&this.state!==`loading`,this.playerLight.position.set(o.player.x,2.2,o.player.z),this.effects.update(r,s,this.camera,o,this.playerRig),this.telegraphs.update(o,s),this.ui.update(o),this.updateIndicators(),this.ui.setFps(this.diag.fps,this.showFps),this.shake=Math.max(0,this.shake-r*2.6),this.hurtFx=Math.max(0,this.hurtFx-r*2.2),this.flash=Math.max(0,this.flash-r*4.5);let c=this.finalPass.uniforms;if(c.uTime.value=s,c.uCA.value=Math.min(.12,this.shake*.06),c.uFlash.value=this.flash*(this.flashAmount??1),c.uFlashColor.value.copy(this.flashColor),c.uDamage.value=this.hurtFx*.4*Math.min(1.2,this.flashAmount??1),c.uLowHp.value=o.player.alive&&o.player.hp/o.player.maxHp<.32?.6:0,c.uDesat.value=this.state===`results`?.2:0,c.uVignette.value=this.state===`menu`?.6:.5,this.audio.update(),this.composer.render(),!document.hidden&&(this.perfT=(this.perfT||0)+n,this.perfN=(this.perfN||0)+1,this.perfT>=2.5)){let t=this.perfT/this.perfN;this.perfT=0,this.perfN=0,this.slowWindows=t>.033?(this.slowWindows||0)+1:0,this.slowWindows>=2&&this.state===`playing`&&(this.slowWindows=0,this.autoQuality())}}autoQuality(){if(this.ui.settings.autoQuality===!1)return;let t=[`high`,`medium`,`low`],n=t.indexOf(this.ui.settings.quality);n<0||n>=t.length-1||(this.ui.settings.quality=t[n+1],this.ui.saveSettings(),this.ui.applySettingsUI(),this.applySettings(this.ui.settings),this.ui.toast(`已自动降低画质以保持流畅`,`var(--gold)`))}recycleRig(t){this.scene.remove(t.root),t.root.visible=!1;let n=this.rigPool.get(t.poolKey)||[];n.length<12?(n.push(t),this.rigPool.set(t.poolKey,n),this.rigStats.pooled++):(lf(t.root),this.rigStats.disposed++)}clearRigs(){for(let[,t]of this.enemyRigs)this.recycleRig(t);this.enemyRigs.clear(),this.bossRig&&(this.scene.remove(this.bossRig.root),lf(this.bossRig.root),this.bossRig=null),this.lastBossPhase=1}syncEnemyRigs(t,n){let r=this.sim,i=new Set;for(let a of r.enemies){i.add(a.id);let r=this.enemyRigs.get(a.id);if(!r){let t=`${a.type}:${+!!a.elite}:${a.affix?.id||`none`}`;r=this.rigPool.get(t)?.pop(),r?(this.rigStats.reused++,this.rigStats.pooled=Math.max(0,this.rigStats.pooled-1),r.root.visible=!0):(r=cf(a.type,a.elite,a.affix),this.rigStats.created++),r.poolKey=t,r.root.parent||this.scene.add(r.root),this.enemyRigs.set(a.id,r)}uf(r,a,n,t),Math.hypot(a.x-this.camera.position.x,a.z-this.camera.position.z)<2.2&&(r.root.visible=!1)}for(let[t,n]of this.enemyRigs)i.has(t)||(this.recycleRig(n),this.enemyRigs.delete(t))}syncBoss(t,n){let r=this.sim.boss;r?(this.bossRig||(this.bossRig=df(),this.scene.add(this.bossRig.root)),this.bossRig.root.visible=!r.dead,ff(this.bossRig,r,n,t)):this.bossRig&&(this.scene.remove(this.bossRig.root),lf(this.bossRig.root),this.bossRig=null)}syncDrones(t,n){let r=this.sim.drones;for(let t=0;t<this.droneRigs.size;t++){let i=this.droneRigs.get(t),a=r[t];a?(i.group.visible=!0,i.group.position.set(a.x,a.y,a.z),i.ring.rotation.z=n*3,i.body.rotation.y=n*2,i.body.position.y=Math.sin(n*3+t)*.04):i.group.visible=!1}}updateLockTag(){let t=this.lockEntity();if(!t||this.state!==`playing`&&this.state!==`levelup`){this.ui.setLock(!1,0,0,``);return}let n=this.sim.player,r=(t.y||0)+(t.height||1.6)*.85,i=new H(t.x,r,t.z).project(this.camera),a=window.innerWidth,o=window.innerHeight,s=(i.x*.5+.5)*a,c=(-i.y*.5+.5)*o,l=i.z<1&&s>-30&&s<a+30&&c>-30&&c<o+30,u=Math.hypot(t.x-n.x,t.z-n.z),d=t.maxHp?Y(t.hp/t.maxHp,0,1):1,f=t.guardMax?t.shieldBreak>0?` · 破盾`:` · 护盾 ${Math.round(t.guard/t.guardMax*100)}%`:``;this.ui.setLock(l,s,c,`${t.name||`目标`}${f} · ${Math.round(u)}m`,d)}updateIndicators(){this.updateLockTag();let t=this.sim,n=[],r=t.player,i=(t,r,i,a)=>n.push({pos:t,label:r,color:i,dist:a});t.cache&&i(new H(t.cache.x,1.4,t.cache.z),`补给`,`#ffcf5a`,Math.hypot(t.cache.x-r.x,t.cache.z-r.z));for(let n of t.enemies)n.elite?i(new H(n.x,n.height+.4,n.z),n.affix?`精英·${n.affix.name}`:`精英`,`#ffcf5a`,Math.hypot(n.x-r.x,n.z-r.z)):n.tag===`wraith`&&i(new H(n.x,n.y+2.2,n.z),`游魂`,`#b77bff`,Math.hypot(n.x-r.x,n.z-r.z));t.portal&&i(new H(t.portal.x,1.5,t.portal.z),`裂隙之门`,`#c9a4ff`,Math.hypot(t.portal.x-r.x,t.portal.z-r.z)),t.boss&&t.phase===`boss`&&!t.boss.dead&&i(new H(t.boss.x,t.boss.y+3,t.boss.z),`主宰`,`#ff3d7f`,Math.hypot(t.boss.x-r.x,t.boss.z-r.z)),this.ui.indicators(this.state===`playing`||this.state===`levelup`?n:[],this.camera,window.innerWidth,window.innerHeight)}onResize(){let t=window.innerWidth,n=window.innerHeight;this.camera.aspect=t/n,this.camera.updateProjectionMatrix(),this.renderer.setSize(t,n),this.composer.setPixelRatio(Math.min(window.devicePixelRatio||1,(Df[this.qualityName]||Df.high).dpr)),this.composer.setSize(t,n),this.finalPass.uniforms.uRes.value.set(t,n),this.input&&(this.input.mouse.x=Math.min(Math.max(this.input.mouse.x,0),t),this.input.mouse.y=Math.min(Math.max(this.input.mouse.y,0),n));let r=document.documentElement,i=Math.max(.72,Math.min(1.25,Math.min(t/1920,n/1080)*1.16));r.style.setProperty(`--u`,`${i}px`),this.updateReticle?.()}},Nf=null,Pf=null;try{Nf=new Mf}catch(t){Pf=t,console.error(`Rift boot failed:`,t);let n=document.getElementById(`ui-root`);n&&(n.innerHTML=`
      <div class="boot-fail">
        <div class="boot-fail-title">裂隙初始化失败</div>
        <p>浏览器未能创建 WebGL2 渲染环境。请启用硬件加速、更新显卡驱动，或更换 Chrome / Edge / Firefox 后重试。</p>
        <pre>${String(t?.message||t)}</pre>
      </div>`)}window.__rift=Nf?{game:Nf,start:()=>Nf.startRun(),screenshotMode:()=>{Nf.updateCamera=function(){let t=this.sim.player;this.camera.position.set(t.x+7.4,4.6,t.z+7.4),this.camera.lookAt(t.x,1.15,t.z)}},diagnostics:()=>({state:Nf.state,phase:Nf.sim.phase,fps:Math.round(Nf.diag.fps),frames:Nf.diag.frames,slowFrames:Nf.diag.slowFrames,contextLost:Nf.diag.contextLost,enemyRigs:Nf.enemyRigs.size,rigStats:Nf.rigStats,gpu:{geometries:Nf.renderer.info.memory.geometries,textures:Nf.renderer.info.memory.textures,drawCalls:Nf.renderer.info.render.calls},damageNodes:Nf.ui.el.dmgLayer.children.length,stats:Nf.sim.stats})}:{error:String(Pf?.message||Pf)};