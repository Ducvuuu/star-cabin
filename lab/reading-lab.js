var to=1;var no=3,Ns=0,io=1,yr=2;var ro=1;var so=100;var ao=204,oo=205;var _s=0,vs=1,xs=2,er=3,ys=4,Ss=5,Ms=6,bs=7,Os=0,lo=1,co=2;var Bs=1,ks=2,zs=3,Gs=4,Vs=5,Hs=6,Ws=7;var Xs=300,ho=301,Ys=302;var uo=306,Ts=1e3,ai=1001,ws=1002;var _i=1006;var Sr=1008;var fo=1009;var qs=1015;var Zs=1023;var ci=2300,tr=2301,ji=2302,Es=2303,As=2400,Cs=2401,Rs=2402;var po=3200,Js=3201;var mo=0;var Ks="",ct="srgb",Is="srgb-linear",Ps="linear",$i="srgb";var Qi=7680;var go=519;var _o=35044;var oi=2e3,Us=2001;function il(h){for(let e=h.length-1;e>=0;--e)if(h[e]>=65535)return!0;return!1}function rl(h){return ArrayBuffer.isView(h)&&!(h instanceof DataView)}function Ls(h){return document.createElementNS("http://www.w3.org/1999/xhtml",h)}var Oa={},nr=null;function vo(h){let e=h[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=h[1];t&&t.isStackTrace?h[0]+=" "+t.getLocation():h[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return h}function Xe(...h){h=vo(h);let e="THREE."+h.shift();if(nr)nr("warn",e,...h);else{let t=h[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...h)}}function Oe(...h){h=vo(h);let e="THREE."+h.shift();if(nr)nr("error",e,...h);else{let t=h[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...h)}}function zn(...h){let e=h.join(" ");e in Oa||(Oa[e]=!0,Xe(...h))}var sl={[_s]:vs,[xs]:Ms,[ys]:bs,[er]:Ss,[vs]:_s,[Ms]:xs,[bs]:ys,[Ss]:er},on=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(t)===-1&&r[e].push(t)}hasEventListener(e,t){let r=this._listeners;return r===void 0?!1:r[e]!==void 0&&r[e].indexOf(t)!==-1}removeEventListener(e,t){let r=this._listeners;if(r===void 0)return;let n=r[e];if(n!==void 0){let i=n.indexOf(t);i!==-1&&n.splice(i,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let r=t[e.type];if(r!==void 0){e.target=this;let n=r.slice(0);for(let i=0,s=n.length;i<s;i++)n[i].call(this,e);e.target=null}}},nt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ba=1234567,xo=Math.PI/180,js=180/Math.PI;function Wn(){let h=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(nt[h&255]+nt[h>>8&255]+nt[h>>16&255]+nt[h>>24&255]+"-"+nt[e&255]+nt[e>>8&255]+"-"+nt[e>>16&15|64]+nt[e>>24&255]+"-"+nt[t&63|128]+nt[t>>8&255]+"-"+nt[t>>16&255]+nt[t>>24&255]+nt[r&255]+nt[r>>8&255]+nt[r>>16&255]+nt[r>>24&255]).toLowerCase()}function ve(h,e,t){return Math.max(e,Math.min(t,h))}function $s(h,e){return(h%e+e)%e}function al(h,e,t,r,n){return r+(h-e)*(n-r)/(t-e)}function ol(h,e,t){return h!==e?(t-h)/(e-h):0}function li(h,e,t){return(1-t)*h+t*e}function ll(h,e,t,r){return li(h,e,1-Math.exp(-t*r))}function cl(h,e=1){return e-Math.abs($s(h,e*2)-e)}function hl(h,e,t){return h<=e?0:h>=t?1:(h=(h-e)/(t-e),h*h*(3-2*h))}function ul(h,e,t){return h<=e?0:h>=t?1:(h=(h-e)/(t-e),h*h*h*(h*(h*6-15)+10))}function fl(h,e){return h+Math.floor(Math.random()*(e-h+1))}function dl(h,e){return h+Math.random()*(e-h)}function pl(h){return h*(.5-Math.random())}function ml(h){h!==void 0&&(Ba=h);let e=Ba+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function gl(h){return h*xo}function _l(h){return h*js}function vl(h){return h>0&&Number.isInteger(h)&&2**Math.round(Math.log2(h))===h}function xl(h){return Math.pow(2,Math.ceil(Math.log(h)/Math.LN2))}function yl(h){return Math.pow(2,Math.floor(Math.log(h)/Math.LN2))}function Sl(h,e,t,r,n){let i=Math.cos,s=Math.sin,o=i(t/2),a=s(t/2),l=i((e+r)/2),c=s((e+r)/2),u=i((e-r)/2),f=s((e-r)/2),d=i((r-e)/2),p=s((r-e)/2);switch(n){case"XYX":h.set(o*c,a*u,a*f,o*l);break;case"YZY":h.set(a*f,o*c,a*u,o*l);break;case"ZXZ":h.set(a*u,a*f,o*c,o*l);break;case"XZX":h.set(o*c,a*p,a*d,o*l);break;case"YXY":h.set(a*d,o*c,a*p,o*l);break;case"ZYZ":h.set(a*p,a*d,o*c,o*l);break;default:Xe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function kn(h,e){switch(e.constructor){case Float32Array:return h;case Uint32Array:return h/4294967295;case Uint16Array:return h/65535;case Uint8Array:case Uint8ClampedArray:return h/255;case Int32Array:return Math.max(h/2147483647,-1);case Int16Array:return Math.max(h/32767,-1);case Int8Array:return Math.max(h/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function lt(h,e){switch(e.constructor){case Float32Array:return h;case Uint32Array:return Math.round(h*4294967295);case Uint16Array:return Math.round(h*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(h*255);case Int32Array:return Math.round(h*2147483647);case Int16Array:return Math.round(h*32767);case Int8Array:return Math.round(h*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var Qs={DEG2RAD:xo,RAD2DEG:js,generateUUID:Wn,clamp:ve,euclideanModulo:$s,mapLinear:al,inverseLerp:ol,lerp:li,damp:ll,pingpong:cl,smoothstep:hl,smootherstep:ul,randInt:fl,randFloat:dl,randFloatSpread:pl,seededRandom:ml,degToRad:gl,radToDeg:_l,isPowerOfTwo:vl,ceilPowerOfTwo:xl,floorPowerOfTwo:yl,setQuaternionFromProperEuler:Sl,normalize:lt,denormalize:kn},Ue=class h{static{h.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,r=this.y,n=e.elements;return this.x=n[0]*t+n[3]*r+n[6],this.y=n[1]*t+n[4]*r+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ve(this.x,e.x,t.x),this.y=ve(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ve(this.x,e,t),this.y=ve(this.y,e,t),this}clampLength(e,t){let r=this.length();return this.divideScalar(r||1).multiplyScalar(ve(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let r=this.dot(e)/t;return Math.acos(ve(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,r=this.y-e.y;return t*t+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let r=Math.cos(t),n=Math.sin(t),i=this.x-e.x,s=this.y-e.y;return this.x=i*r-s*n+e.x,this.y=i*n+s*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},xt=class{constructor(e=0,t=0,r=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=r,this._w=n}static slerpFlat(e,t,r,n,i,s,o){let a=r[n+0],l=r[n+1],c=r[n+2],u=r[n+3],f=i[s+0],d=i[s+1],p=i[s+2],m=i[s+3];if(u!==m||a!==f||l!==d||c!==p){let g=a*f+l*d+c*p+u*m;g<0&&(f=-f,d=-d,p=-p,m=-m,g=-g);let _=1-o;if(g<.9995){let v=Math.acos(g),S=Math.sin(v);_=Math.sin(_*v)/S,o=Math.sin(o*v)/S,a=a*_+f*o,l=l*_+d*o,c=c*_+p*o,u=u*_+m*o}else{a=a*_+f*o,l=l*_+d*o,c=c*_+p*o,u=u*_+m*o;let v=1/Math.sqrt(a*a+l*l+c*c+u*u);a*=v,l*=v,c*=v,u*=v}}e[t]=a,e[t+1]=l,e[t+2]=c,e[t+3]=u}static multiplyQuaternionsFlat(e,t,r,n,i,s){let o=r[n],a=r[n+1],l=r[n+2],c=r[n+3],u=i[s],f=i[s+1],d=i[s+2],p=i[s+3];return e[t]=o*p+c*u+a*d-l*f,e[t+1]=a*p+c*f+l*u-o*d,e[t+2]=l*p+c*d+o*f-a*u,e[t+3]=c*p-o*u-a*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,r,n){return this._x=e,this._y=t,this._z=r,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let r=e._x,n=e._y,i=e._z,s=e._order,o=Math.cos,a=Math.sin,l=o(r/2),c=o(n/2),u=o(i/2),f=a(r/2),d=a(n/2),p=a(i/2);switch(s){case"XYZ":this._x=f*c*u+l*d*p,this._y=l*d*u-f*c*p,this._z=l*c*p+f*d*u,this._w=l*c*u-f*d*p;break;case"YXZ":this._x=f*c*u+l*d*p,this._y=l*d*u-f*c*p,this._z=l*c*p-f*d*u,this._w=l*c*u+f*d*p;break;case"ZXY":this._x=f*c*u-l*d*p,this._y=l*d*u+f*c*p,this._z=l*c*p+f*d*u,this._w=l*c*u-f*d*p;break;case"ZYX":this._x=f*c*u-l*d*p,this._y=l*d*u+f*c*p,this._z=l*c*p-f*d*u,this._w=l*c*u+f*d*p;break;case"YZX":this._x=f*c*u+l*d*p,this._y=l*d*u+f*c*p,this._z=l*c*p-f*d*u,this._w=l*c*u-f*d*p;break;case"XZY":this._x=f*c*u-l*d*p,this._y=l*d*u-f*c*p,this._z=l*c*p+f*d*u,this._w=l*c*u+f*d*p;break;default:Xe("Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let r=t/2,n=Math.sin(r);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,r=t[0],n=t[4],i=t[8],s=t[1],o=t[5],a=t[9],l=t[2],c=t[6],u=t[10],f=r+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(c-a)*d,this._y=(i-l)*d,this._z=(s-n)*d}else if(r>o&&r>u){let d=2*Math.sqrt(1+r-o-u);this._w=(c-a)/d,this._x=.25*d,this._y=(n+s)/d,this._z=(i+l)/d}else if(o>u){let d=2*Math.sqrt(1+o-r-u);this._w=(i-l)/d,this._x=(n+s)/d,this._y=.25*d,this._z=(a+c)/d}else{let d=2*Math.sqrt(1+u-r-o);this._w=(s-n)/d,this._x=(i+l)/d,this._y=(a+c)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let r=e.dot(t)+1;return r<1e-8?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ve(this.dot(e),-1,1)))}rotateTowards(e,t){let r=this.angleTo(e);if(r===0)return this;let n=Math.min(1,t/r);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let r=e._x,n=e._y,i=e._z,s=e._w,o=t._x,a=t._y,l=t._z,c=t._w;return this._x=r*c+s*o+n*l-i*a,this._y=n*c+s*a+i*o-r*l,this._z=i*c+s*l+r*a-n*o,this._w=s*c-r*o-n*a-i*l,this._onChangeCallback(),this}slerp(e,t){let r=e._x,n=e._y,i=e._z,s=e._w,o=this.dot(e);o<0&&(r=-r,n=-n,i=-i,s=-s,o=-o);let a=1-t;if(o<.9995){let l=Math.acos(o),c=Math.sin(l);a=Math.sin(a*l)/c,t=Math.sin(t*l)/c,this._x=this._x*a+r*t,this._y=this._y*a+n*t,this._z=this._z*a+i*t,this._w=this._w*a+s*t,this._onChangeCallback()}else this._x=this._x*a+r*t,this._y=this._y*a+n*t,this._z=this._z*a+i*t,this._w=this._w*a+s*t,this.normalize();return this}slerpQuaternions(e,t,r){return this.copy(e).slerp(t,r)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),r=Math.random(),n=Math.sqrt(1-r),i=Math.sqrt(r);return this.set(n*Math.sin(e),n*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class h{static{h.prototype.isVector3=!0}constructor(e=0,t=0,r=0){this.x=e,this.y=t,this.z=r}set(e,t,r){return r===void 0&&(r=this.z),this.x=e,this.y=t,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ka.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ka.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,r=this.y,n=this.z,i=e.elements;return this.x=i[0]*t+i[3]*r+i[6]*n,this.y=i[1]*t+i[4]*r+i[7]*n,this.z=i[2]*t+i[5]*r+i[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,r=this.y,n=this.z,i=e.elements,s=1/(i[3]*t+i[7]*r+i[11]*n+i[15]);return this.x=(i[0]*t+i[4]*r+i[8]*n+i[12])*s,this.y=(i[1]*t+i[5]*r+i[9]*n+i[13])*s,this.z=(i[2]*t+i[6]*r+i[10]*n+i[14])*s,this}applyQuaternion(e){let t=this.x,r=this.y,n=this.z,i=e.x,s=e.y,o=e.z,a=e.w,l=2*(s*n-o*r),c=2*(o*t-i*n),u=2*(i*r-s*t);return this.x=t+a*l+s*u-o*c,this.y=r+a*c+o*l-i*u,this.z=n+a*u+i*c-s*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,r=this.y,n=this.z,i=e.elements;return this.x=i[0]*t+i[4]*r+i[8]*n,this.y=i[1]*t+i[5]*r+i[9]*n,this.z=i[2]*t+i[6]*r+i[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ve(this.x,e.x,t.x),this.y=ve(this.y,e.y,t.y),this.z=ve(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ve(this.x,e,t),this.y=ve(this.y,e,t),this.z=ve(this.z,e,t),this}clampLength(e,t){let r=this.length();return this.divideScalar(r||1).multiplyScalar(ve(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let r=e.x,n=e.y,i=e.z,s=t.x,o=t.y,a=t.z;return this.x=n*a-i*o,this.y=i*s-r*a,this.z=r*o-n*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let r=e.dot(this)/t;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return jr.copy(this).projectOnVector(e),this.sub(jr)}reflect(e){return this.sub(jr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let r=this.dot(e)/t;return Math.acos(ve(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,r=this.y-e.y,n=this.z-e.z;return t*t+r*r+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,r){let n=Math.sin(t)*e;return this.x=n*Math.sin(r),this.y=Math.cos(t)*e,this.z=n*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,r){return this.x=e*Math.sin(t),this.y=r,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=r,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,r=Math.sqrt(1-t*t);return this.x=r*Math.cos(e),this.y=t,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},jr=new k,ka=new xt,ue=class h{static{h.prototype.isMatrix3=!0}constructor(e,t,r,n,i,s,o,a,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,r,n,i,s,o,a,l)}set(e,t,r,n,i,s,o,a,l){let c=this.elements;return c[0]=e,c[1]=n,c[2]=o,c[3]=t,c[4]=i,c[5]=a,c[6]=r,c[7]=s,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],this}extractBasis(e,t,r){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let r=e.elements,n=t.elements,i=this.elements,s=r[0],o=r[3],a=r[6],l=r[1],c=r[4],u=r[7],f=r[2],d=r[5],p=r[8],m=n[0],g=n[3],_=n[6],v=n[1],S=n[4],x=n[7],b=n[2],A=n[5],w=n[8];return i[0]=s*m+o*v+a*b,i[3]=s*g+o*S+a*A,i[6]=s*_+o*x+a*w,i[1]=l*m+c*v+u*b,i[4]=l*g+c*S+u*A,i[7]=l*_+c*x+u*w,i[2]=f*m+d*v+p*b,i[5]=f*g+d*S+p*A,i[8]=f*_+d*x+p*w,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],r=e[1],n=e[2],i=e[3],s=e[4],o=e[5],a=e[6],l=e[7],c=e[8];return t*s*c-t*o*l-r*i*c+r*o*a+n*i*l-n*s*a}invert(){let e=this.elements,t=e[0],r=e[1],n=e[2],i=e[3],s=e[4],o=e[5],a=e[6],l=e[7],c=e[8],u=c*s-o*l,f=o*a-c*i,d=l*i-s*a,p=t*u+r*f+n*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(n*l-c*r)*m,e[2]=(o*r-n*s)*m,e[3]=f*m,e[4]=(c*t-n*a)*m,e[5]=(n*i-o*t)*m,e[6]=d*m,e[7]=(r*a-l*t)*m,e[8]=(s*t-r*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,r,n,i,s,o){let a=Math.cos(i),l=Math.sin(i);return this.set(r*a,r*l,-r*(a*s+l*o)+s+e,-n*l,n*a,-n*(-l*s+a*o)+o+t,0,0,1),this}scale(e,t){return zn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply($r.makeScale(e,t)),this}rotate(e){return zn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply($r.makeRotation(-e)),this}translate(e,t){return zn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply($r.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,r,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,r=e.elements;for(let n=0;n<9;n++)if(t[n]!==r[n])return!1;return!0}fromArray(e,t=0){for(let r=0;r<9;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){let r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}},$r=new ue,za=new ue().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ga=new ue().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ml(){let h={enabled:!0,workingColorSpace:Is,spaces:{},convert:function(n,i,s){return this.enabled===!1||i===s||!i||!s||(this.spaces[i].transfer===$i&&(n.r=Yt(n.r),n.g=Yt(n.g),n.b=Yt(n.b)),this.spaces[i].primaries!==this.spaces[s].primaries&&(n.applyMatrix3(this.spaces[i].toXYZ),n.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===$i&&(n.r=Gn(n.r),n.g=Gn(n.g),n.b=Gn(n.b))),n},workingToColorSpace:function(n,i){return this.convert(n,this.workingColorSpace,i)},colorSpaceToWorking:function(n,i){return this.convert(n,i,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Ks?Ps:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,i=this.workingColorSpace){return n.fromArray(this.spaces[i].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,i,s){return n.copy(this.spaces[i].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(n,i){return zn("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),h.workingToColorSpace(n,i)},toWorkingColorSpace:function(n,i){return zn("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),h.colorSpaceToWorking(n,i)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],r=[.3127,.329];return h.define({[Is]:{primaries:e,whitePoint:r,transfer:Ps,toXYZ:za,fromXYZ:Ga,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ct},outputColorSpaceConfig:{drawingBufferColorSpace:ct}},[ct]:{primaries:e,whitePoint:r,transfer:$i,toXYZ:za,fromXYZ:Ga,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ct}}}),h}var vt=Ml();function Yt(h){return h<.04045?h*.0773993808:Math.pow(h*.9478672986+.0521327014,2.4)}function Gn(h){return h<.0031308?h*12.92:1.055*Math.pow(h,.41666)-.055}var Cn,ir=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let r;if(e instanceof HTMLCanvasElement)r=e;else{Cn===void 0&&(Cn=Ls("canvas")),Cn.width=e.width,Cn.height=e.height;let n=Cn.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),r=Cn}return r.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ls("canvas");t.width=e.width,t.height=e.height;let r=t.getContext("2d");r.drawImage(e,0,0,e.width,e.height);let n=r.getImageData(0,0,e.width,e.height),i=n.data;for(let s=0;s<i.length;s++)i[s]=Yt(i[s]/255)*255;return r.putImageData(n,0,0),t}else if(e.data){let t=e.data.slice(0);for(let r=0;r<t.length;r++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[r]=Math.floor(Yt(t[r]/255)*255):t[r]=Yt(t[r]);return{data:t,width:e.width,height:e.height}}else return Xe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},bl=0,rr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:bl++}),this.uuid=Wn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let r={uuid:this.uuid,url:""},n=this.data;if(n!==null){let i;if(Array.isArray(n)){i=[];for(let s=0,o=n.length;s<o;s++)n[s].isDataTexture?i.push(Qr(n[s].image)):i.push(Qr(n[s]))}else i=Qr(n);r.url=i}return t||(e.images[this.uuid]=r),r}};function Qr(h){return typeof HTMLImageElement<"u"&&h instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&h instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&h instanceof ImageBitmap?ir.getDataURL(h):h.data?{data:Array.from(h.data),width:h.width,height:h.height,type:h.data.constructor.name}:(Xe("Texture: Unable to serialize Texture."),{})}var Tl=0,es=new k,qt=class h extends on{constructor(e=h.DEFAULT_IMAGE,t=h.DEFAULT_MAPPING,r=ai,n=ai,i=_i,s=Sr,o=Zs,a=fo,l=h.DEFAULT_ANISOTROPY,c=Ks){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Tl++}),this.uuid=Wn(),this.name="",this.source=new rr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=r,this.wrapT=n,this.magFilter=i,this.minFilter=s,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=a,this.offset=new Ue(0,0),this.repeat=new Ue(1,1),this.center=new Ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ue,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(es).x}get height(){return this.source.getSize(es).y}get depth(){return this.source.getSize(es).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let r=e[t];if(r===void 0){Xe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let n=this[t];if(n===void 0){Xe(`Texture.setValues(): property '${t}' does not exist.`);continue}n&&r&&n.isVector2&&r.isVector2||n&&r&&n.isVector3&&r.isVector3||n&&r&&n.isMatrix3&&r.isMatrix3?n.copy(r):this[t]=r}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),t||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Xs)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ts:e.x=e.x-Math.floor(e.x);break;case ai:e.x=e.x<0?0:1;break;case ws:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ts:e.y=e.y-Math.floor(e.y);break;case ai:e.y=e.y<0?0:1;break;case ws:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};qt.DEFAULT_IMAGE=null;qt.DEFAULT_MAPPING=Xs;qt.DEFAULT_ANISOTROPY=1;var Zt=class h{static{h.prototype.isVector4=!0}constructor(e=0,t=0,r=0,n=1){this.x=e,this.y=t,this.z=r,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,r,n){return this.x=e,this.y=t,this.z=r,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,r=this.y,n=this.z,i=this.w,s=e.elements;return this.x=s[0]*t+s[4]*r+s[8]*n+s[12]*i,this.y=s[1]*t+s[5]*r+s[9]*n+s[13]*i,this.z=s[2]*t+s[6]*r+s[10]*n+s[14]*i,this.w=s[3]*t+s[7]*r+s[11]*n+s[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,r,n,i,a=e.elements,l=a[0],c=a[4],u=a[8],f=a[1],d=a[5],p=a[9],m=a[2],g=a[6],_=a[10];if(Math.abs(c-f)<.01&&Math.abs(u-m)<.01&&Math.abs(p-g)<.01){if(Math.abs(c+f)<.1&&Math.abs(u+m)<.1&&Math.abs(p+g)<.1&&Math.abs(l+d+_-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(l+1)/2,x=(d+1)/2,b=(_+1)/2,A=(c+f)/4,w=(u+m)/4,y=(p+g)/4;return S>x&&S>b?S<.01?(r=0,n=.707106781,i=.707106781):(r=Math.sqrt(S),n=A/r,i=w/r):x>b?x<.01?(r=.707106781,n=0,i=.707106781):(n=Math.sqrt(x),r=A/n,i=y/n):b<.01?(r=.707106781,n=.707106781,i=0):(i=Math.sqrt(b),r=w/i,n=y/i),this.set(r,n,i,t),this}let v=Math.sqrt((g-p)*(g-p)+(u-m)*(u-m)+(f-c)*(f-c));return Math.abs(v)<.001&&(v=1),this.x=(g-p)/v,this.y=(u-m)/v,this.z=(f-c)/v,this.w=Math.acos((l+d+_-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ve(this.x,e.x,t.x),this.y=ve(this.y,e.y,t.y),this.z=ve(this.z,e.z,t.z),this.w=ve(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ve(this.x,e,t),this.y=ve(this.y,e,t),this.z=ve(this.z,e,t),this.w=ve(this.w,e,t),this}clampLength(e,t){let r=this.length();return this.divideScalar(r||1).multiplyScalar(ve(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this.w=e.w+(t.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};var rt=class h{static{h.prototype.isMatrix4=!0}constructor(e,t,r,n,i,s,o,a,l,c,u,f,d,p,m,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,r,n,i,s,o,a,l,c,u,f,d,p,m,g)}set(e,t,r,n,i,s,o,a,l,c,u,f,d,p,m,g){let _=this.elements;return _[0]=e,_[4]=t,_[8]=r,_[12]=n,_[1]=i,_[5]=s,_[9]=o,_[13]=a,_[2]=l,_[6]=c,_[10]=u,_[14]=f,_[3]=d,_[7]=p,_[11]=m,_[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new h().fromArray(this.elements)}copy(e){let t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],t[9]=r[9],t[10]=r[10],t[11]=r[11],t[12]=r[12],t[13]=r[13],t[14]=r[14],t[15]=r[15],this}copyPosition(e){let t=this.elements,r=e.elements;return t[12]=r[12],t[13]=r[13],t[14]=r[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,r){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),r.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this)}makeBasis(e,t,r){return this.set(e.x,t.x,r.x,0,e.y,t.y,r.y,0,e.z,t.z,r.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,r=e.elements,n=1/Rn.setFromMatrixColumn(e,0).length(),i=1/Rn.setFromMatrixColumn(e,1).length(),s=1/Rn.setFromMatrixColumn(e,2).length();return t[0]=r[0]*n,t[1]=r[1]*n,t[2]=r[2]*n,t[3]=0,t[4]=r[4]*i,t[5]=r[5]*i,t[6]=r[6]*i,t[7]=0,t[8]=r[8]*s,t[9]=r[9]*s,t[10]=r[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,r=e.x,n=e.y,i=e.z,s=Math.cos(r),o=Math.sin(r),a=Math.cos(n),l=Math.sin(n),c=Math.cos(i),u=Math.sin(i);if(e.order==="XYZ"){let f=s*c,d=s*u,p=o*c,m=o*u;t[0]=a*c,t[4]=-a*u,t[8]=l,t[1]=d+p*l,t[5]=f-m*l,t[9]=-o*a,t[2]=m-f*l,t[6]=p+d*l,t[10]=s*a}else if(e.order==="YXZ"){let f=a*c,d=a*u,p=l*c,m=l*u;t[0]=f+m*o,t[4]=p*o-d,t[8]=s*l,t[1]=s*u,t[5]=s*c,t[9]=-o,t[2]=d*o-p,t[6]=m+f*o,t[10]=s*a}else if(e.order==="ZXY"){let f=a*c,d=a*u,p=l*c,m=l*u;t[0]=f-m*o,t[4]=-s*u,t[8]=p+d*o,t[1]=d+p*o,t[5]=s*c,t[9]=m-f*o,t[2]=-s*l,t[6]=o,t[10]=s*a}else if(e.order==="ZYX"){let f=s*c,d=s*u,p=o*c,m=o*u;t[0]=a*c,t[4]=p*l-d,t[8]=f*l+m,t[1]=a*u,t[5]=m*l+f,t[9]=d*l-p,t[2]=-l,t[6]=o*a,t[10]=s*a}else if(e.order==="YZX"){let f=s*a,d=s*l,p=o*a,m=o*l;t[0]=a*c,t[4]=m-f*u,t[8]=p*u+d,t[1]=u,t[5]=s*c,t[9]=-o*c,t[2]=-l*c,t[6]=d*u+p,t[10]=f-m*u}else if(e.order==="XZY"){let f=s*a,d=s*l,p=o*a,m=o*l;t[0]=a*c,t[4]=-u,t[8]=l*c,t[1]=f*u+m,t[5]=s*c,t[9]=d*u-p,t[2]=p*u-d,t[6]=o*c,t[10]=m*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(wl,e,El)}lookAt(e,t,r){let n=this.elements;return gt.subVectors(e,t),gt.lengthSq()===0&&(gt.z=1),gt.normalize(),tn.crossVectors(r,gt),tn.lengthSq()===0&&(Math.abs(r.z)===1?gt.x+=1e-4:gt.z+=1e-4,gt.normalize(),tn.crossVectors(r,gt)),tn.normalize(),Fi.crossVectors(gt,tn),n[0]=tn.x,n[4]=Fi.x,n[8]=gt.x,n[1]=tn.y,n[5]=Fi.y,n[9]=gt.y,n[2]=tn.z,n[6]=Fi.z,n[10]=gt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let r=e.elements,n=t.elements,i=this.elements,s=r[0],o=r[4],a=r[8],l=r[12],c=r[1],u=r[5],f=r[9],d=r[13],p=r[2],m=r[6],g=r[10],_=r[14],v=r[3],S=r[7],x=r[11],b=r[15],A=n[0],w=n[4],y=n[8],R=n[12],D=n[1],G=n[5],T=n[9],P=n[13],E=n[2],I=n[6],F=n[10],q=n[14],J=n[3],O=n[7],N=n[11],M=n[15];return i[0]=s*A+o*D+a*E+l*J,i[4]=s*w+o*G+a*I+l*O,i[8]=s*y+o*T+a*F+l*N,i[12]=s*R+o*P+a*q+l*M,i[1]=c*A+u*D+f*E+d*J,i[5]=c*w+u*G+f*I+d*O,i[9]=c*y+u*T+f*F+d*N,i[13]=c*R+u*P+f*q+d*M,i[2]=p*A+m*D+g*E+_*J,i[6]=p*w+m*G+g*I+_*O,i[10]=p*y+m*T+g*F+_*N,i[14]=p*R+m*P+g*q+_*M,i[3]=v*A+S*D+x*E+b*J,i[7]=v*w+S*G+x*I+b*O,i[11]=v*y+S*T+x*F+b*N,i[15]=v*R+S*P+x*q+b*M,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],r=e[4],n=e[8],i=e[12],s=e[1],o=e[5],a=e[9],l=e[13],c=e[2],u=e[6],f=e[10],d=e[14],p=e[3],m=e[7],g=e[11],_=e[15],v=a*d-l*f,S=o*d-l*u,x=o*f-a*u,b=s*d-l*c,A=s*f-a*c,w=s*u-o*c;return t*(m*v-g*S+_*x)-r*(p*v-g*b+_*A)+n*(p*S-m*b+_*w)-i*(p*x-m*A+g*w)}determinantAffine(){let e=this.elements,t=e[0],r=e[4],n=e[8],i=e[1],s=e[5],o=e[9],a=e[2],l=e[6],c=e[10];return t*(s*c-o*l)-r*(i*c-o*a)+n*(i*l-s*a)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,r){let n=this.elements;return e.isVector3?(n[12]=e.x,n[13]=e.y,n[14]=e.z):(n[12]=e,n[13]=t,n[14]=r),this}invert(){let e=this.elements,t=e[0],r=e[1],n=e[2],i=e[3],s=e[4],o=e[5],a=e[6],l=e[7],c=e[8],u=e[9],f=e[10],d=e[11],p=e[12],m=e[13],g=e[14],_=e[15],v=t*o-r*s,S=t*a-n*s,x=t*l-i*s,b=r*a-n*o,A=r*l-i*o,w=n*l-i*a,y=c*m-u*p,R=c*g-f*p,D=c*_-d*p,G=u*g-f*m,T=u*_-d*m,P=f*_-d*g,E=v*P-S*T+x*G+b*D-A*R+w*y;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/E;return e[0]=(o*P-a*T+l*G)*I,e[1]=(n*T-r*P-i*G)*I,e[2]=(m*w-g*A+_*b)*I,e[3]=(f*A-u*w-d*b)*I,e[4]=(a*D-s*P-l*R)*I,e[5]=(t*P-n*D+i*R)*I,e[6]=(g*x-p*w-_*S)*I,e[7]=(c*w-f*x+d*S)*I,e[8]=(s*T-o*D+l*y)*I,e[9]=(r*D-t*T-i*y)*I,e[10]=(p*A-m*x+_*v)*I,e[11]=(u*x-c*A-d*v)*I,e[12]=(o*R-s*G-a*y)*I,e[13]=(t*G-r*R+n*y)*I,e[14]=(m*S-p*b-g*v)*I,e[15]=(c*b-u*S+f*v)*I,this}scale(e){let t=this.elements,r=e.x,n=e.y,i=e.z;return t[0]*=r,t[4]*=n,t[8]*=i,t[1]*=r,t[5]*=n,t[9]*=i,t[2]*=r,t[6]*=n,t[10]*=i,t[3]*=r,t[7]*=n,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],n=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,r,n))}makeTranslation(e,t,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,r,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,t,-r,0,0,r,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),r=Math.sin(e);return this.set(t,0,r,0,0,1,0,0,-r,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,0,r,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let r=Math.cos(t),n=Math.sin(t),i=1-r,s=e.x,o=e.y,a=e.z,l=i*s,c=i*o;return this.set(l*s+r,l*o-n*a,l*a+n*o,0,l*o+n*a,c*o+r,c*a-n*s,0,l*a-n*o,c*a+n*s,i*a*a+r,0,0,0,0,1),this}makeScale(e,t,r){return this.set(e,0,0,0,0,t,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,t,r,n,i,s){return this.set(1,r,i,0,e,1,s,0,t,n,1,0,0,0,0,1),this}compose(e,t,r){let n=this.elements,i=t._x,s=t._y,o=t._z,a=t._w,l=i+i,c=s+s,u=o+o,f=i*l,d=i*c,p=i*u,m=s*c,g=s*u,_=o*u,v=a*l,S=a*c,x=a*u,b=r.x,A=r.y,w=r.z;return n[0]=(1-(m+_))*b,n[1]=(d+x)*b,n[2]=(p-S)*b,n[3]=0,n[4]=(d-x)*A,n[5]=(1-(f+_))*A,n[6]=(g+v)*A,n[7]=0,n[8]=(p+S)*w,n[9]=(g-v)*w,n[10]=(1-(f+m))*w,n[11]=0,n[12]=e.x,n[13]=e.y,n[14]=e.z,n[15]=1,this}decompose(e,t,r){let n=this.elements;e.x=n[12],e.y=n[13],e.z=n[14];let i=this.determinantAffine();if(i===0)return r.set(1,1,1),t.identity(),this;let s=Rn.set(n[0],n[1],n[2]).length(),o=Rn.set(n[4],n[5],n[6]).length(),a=Rn.set(n[8],n[9],n[10]).length();i<0&&(s=-s),Tt.copy(this);let l=1/s,c=1/o,u=1/a;return Tt.elements[0]*=l,Tt.elements[1]*=l,Tt.elements[2]*=l,Tt.elements[4]*=c,Tt.elements[5]*=c,Tt.elements[6]*=c,Tt.elements[8]*=u,Tt.elements[9]*=u,Tt.elements[10]*=u,t.setFromRotationMatrix(Tt),r.x=s,r.y=o,r.z=a,this}makePerspective(e,t,r,n,i,s,o=oi,a=!1){let l=this.elements,c=2*i/(t-e),u=2*i/(r-n),f=(t+e)/(t-e),d=(r+n)/(r-n),p,m;if(a)p=i/(s-i),m=s*i/(s-i);else if(o===oi)p=-(s+i)/(s-i),m=-2*s*i/(s-i);else if(o===Us)p=-s/(s-i),m=-s*i/(s-i);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,r,n,i,s,o=oi,a=!1){let l=this.elements,c=2/(t-e),u=2/(r-n),f=-(t+e)/(t-e),d=-(r+n)/(r-n),p,m;if(a)p=1/(s-i),m=s/(s-i);else if(o===oi)p=-2/(s-i),m=-(s+i)/(s-i);else if(o===Us)p=-1/(s-i),m=-i/(s-i);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,r=e.elements;for(let n=0;n<16;n++)if(t[n]!==r[n])return!1;return!0}fromArray(e,t=0){for(let r=0;r<16;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){let r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e[t+9]=r[9],e[t+10]=r[10],e[t+11]=r[11],e[t+12]=r[12],e[t+13]=r[13],e[t+14]=r[14],e[t+15]=r[15],e}},Rn=new k,Tt=new rt,wl=new k(0,0,0),El=new k(1,1,1),tn=new k,Fi=new k,gt=new k,Va=new rt,Ha=new xt,Jt=class h{constructor(e=0,t=0,r=0,n=h.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=r,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,r,n=this._order){return this._x=e,this._y=t,this._z=r,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,r=!0){let n=e.elements,i=n[0],s=n[4],o=n[8],a=n[1],l=n[5],c=n[9],u=n[2],f=n[6],d=n[10];switch(t){case"XYZ":this._y=Math.asin(ve(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,d),this._z=Math.atan2(-s,i)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ve(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(a,l)):(this._y=Math.atan2(-u,i),this._z=0);break;case"ZXY":this._x=Math.asin(ve(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-s,l)):(this._y=0,this._z=Math.atan2(a,i));break;case"ZYX":this._y=Math.asin(-ve(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(a,i)):(this._x=0,this._z=Math.atan2(-s,l));break;case"YZX":this._z=Math.asin(ve(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,l),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ve(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-c,d),this._y=0);break;default:Xe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,r){return Va.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Va,t,r)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ha.setFromEuler(this),this.setFromQuaternion(Ha,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Jt.DEFAULT_ORDER="XYZ";var sr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Al=0,Wa=new k,In=new xt,Gt=new rt,Ni=new k,ni=new k,Cl=new k,Rl=new xt,Xa=new k(1,0,0),Ya=new k(0,1,0),qa=new k(0,0,1),Za={type:"added"},Il={type:"removed"},Pn={type:"childadded",child:null},ts={type:"childremoved",child:null},Kt=class h extends on{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Al++}),this.uuid=Wn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=h.DEFAULT_UP.clone();let e=new k,t=new Jt,r=new xt,n=new k(1,1,1);function i(){r.setFromEuler(t,!1)}function s(){t.setFromQuaternion(r,void 0,!1)}t._onChange(i),r._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new rt},normalMatrix:{value:new ue}}),this.matrix=new rt,this.matrixWorld=new rt,this.matrixAutoUpdate=h.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=h.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new sr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return In.setFromAxisAngle(e,t),this.quaternion.multiply(In),this}rotateOnWorldAxis(e,t){return In.setFromAxisAngle(e,t),this.quaternion.premultiply(In),this}rotateX(e){return this.rotateOnAxis(Xa,e)}rotateY(e){return this.rotateOnAxis(Ya,e)}rotateZ(e){return this.rotateOnAxis(qa,e)}translateOnAxis(e,t){return Wa.copy(e).applyQuaternion(this.quaternion),this.position.add(Wa.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Xa,e)}translateY(e){return this.translateOnAxis(Ya,e)}translateZ(e){return this.translateOnAxis(qa,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Gt.copy(this.matrixWorld).invert())}lookAt(e,t,r){e.isVector3?Ni.copy(e):Ni.set(e,t,r);let n=this.parent;this.updateWorldMatrix(!0,!1),ni.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gt.lookAt(ni,Ni,this.up):Gt.lookAt(Ni,ni,this.up),this.quaternion.setFromRotationMatrix(Gt),n&&(Gt.extractRotation(n.matrixWorld),In.setFromRotationMatrix(Gt),this.quaternion.premultiply(In.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Oe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Za),Pn.child=e,this.dispatchEvent(Pn),Pn.child=null):Oe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Il),ts.child=e,this.dispatchEvent(ts),ts.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Gt.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Gt.multiply(e.parent.matrixWorld)),e.applyMatrix4(Gt),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Za),Pn.child=e,this.dispatchEvent(Pn),Pn.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let r=0,n=this.children.length;r<n;r++){let s=this.children[r].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,r=[]){this[e]===t&&r.push(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].getObjectsByProperty(e,t,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ni,e,Cl),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ni,Rl,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);let t=this.children;for(let r=0,n=t.length;r<n;r++)t[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let r=0,n=t.length;r<n;r++)t[r].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,r=e.y,n=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*r-i[8]*n,i[13]+=r-i[1]*t-i[5]*r-i[9]*n,i[14]+=n-i[2]*t-i[6]*r-i[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let r=0,n=t.length;r<n;r++)t[r].updateMatrixWorld(e)}updateWorldMatrix(e,t,r=!1){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||r)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,r=!0),t===!0){let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0,r)}}toJSON(e){let t=e===void 0||typeof e=="string",r={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(e),n.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function i(o,a){return o[a.uuid]===void 0&&(o[a.uuid]=a.toJSON(e)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=i(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let a=o.shapes;if(Array.isArray(a))for(let l=0,c=a.length;l<c;l++){let u=a[l];i(e.shapes,u)}else i(e.shapes,a)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let a=0,l=this.material.length;a<l;a++)o.push(i(e.materials,this.material[a]));n.material=o}else n.material=i(e.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let a=this.animations[o];n.animations.push(i(e.animations,a))}}if(t){let o=s(e.geometries),a=s(e.materials),l=s(e.textures),c=s(e.images),u=s(e.shapes),f=s(e.skeletons),d=s(e.animations),p=s(e.nodes);o.length>0&&(r.geometries=o),a.length>0&&(r.materials=a),l.length>0&&(r.textures=l),c.length>0&&(r.images=c),u.length>0&&(r.shapes=u),f.length>0&&(r.skeletons=f),d.length>0&&(r.animations=d),p.length>0&&(r.nodes=p)}return r.object=n,r;function s(o){let a=[];for(let l in o){let c=o[l];delete c.metadata,a.push(c)}return a}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let r=0;r<e.children.length;r++){let n=e.children[r];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Kt.DEFAULT_UP=new k(0,1,0);Kt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ln=class extends Kt{constructor(){super(),this.isGroup=!0,this.type="Group"}};var yo={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},nn={h:0,s:0,l:0},Oi={h:0,s:0,l:0};function ns(h,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?h+(e-h)*6*t:t<1/2?e:t<2/3?h+(e-h)*6*(2/3-t):h}var xe=class{constructor(e,t,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,r)}set(e,t,r){if(t===void 0&&r===void 0){let n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ct){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,vt.colorSpaceToWorking(this,t),this}setRGB(e,t,r,n=vt.workingColorSpace){return this.r=e,this.g=t,this.b=r,vt.colorSpaceToWorking(this,n),this}setHSL(e,t,r,n=vt.workingColorSpace){if(e=$s(e,1),t=ve(t,0,1),r=ve(r,0,1),t===0)this.r=this.g=this.b=r;else{let i=r<=.5?r*(1+t):r+t-r*t,s=2*r-i;this.r=ns(s,i,e+1/3),this.g=ns(s,i,e),this.b=ns(s,i,e-1/3)}return vt.colorSpaceToWorking(this,n),this}setStyle(e,t=ct){function r(i){i!==void 0&&parseFloat(i)<1&&Xe("Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,s=n[1],o=n[2];switch(s){case"rgb":case"rgba":if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return r(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return r(i[4]),this.setRGB(Math.min(100,parseInt(i[1],10))/100,Math.min(100,parseInt(i[2],10))/100,Math.min(100,parseInt(i[3],10))/100,t);break;case"hsl":case"hsla":if(i=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return r(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:Xe("Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){let i=n[1],s=i.length;if(s===3)return this.setRGB(parseInt(i.charAt(0),16)/15,parseInt(i.charAt(1),16)/15,parseInt(i.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(i,16),t);Xe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ct){let r=yo[e.toLowerCase()];return r!==void 0?this.setHex(r,t):Xe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Yt(e.r),this.g=Yt(e.g),this.b=Yt(e.b),this}copyLinearToSRGB(e){return this.r=Gn(e.r),this.g=Gn(e.g),this.b=Gn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ct){return vt.workingToColorSpace(it.copy(this),e),Math.round(ve(it.r*255,0,255))*65536+Math.round(ve(it.g*255,0,255))*256+Math.round(ve(it.b*255,0,255))}getHexString(e=ct){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=vt.workingColorSpace){vt.workingToColorSpace(it.copy(this),t);let r=it.r,n=it.g,i=it.b,s=Math.max(r,n,i),o=Math.min(r,n,i),a,l,c=(o+s)/2;if(o===s)a=0,l=0;else{let u=s-o;switch(l=c<=.5?u/(s+o):u/(2-s-o),s){case r:a=(n-i)/u+(n<i?6:0);break;case n:a=(i-r)/u+2;break;case i:a=(r-n)/u+4;break}a/=6}return e.h=a,e.s=l,e.l=c,e}getRGB(e,t=vt.workingColorSpace){return vt.workingToColorSpace(it.copy(this),t),e.r=it.r,e.g=it.g,e.b=it.b,e}getStyle(e=ct){vt.workingToColorSpace(it.copy(this),e);let t=it.r,r=it.g,n=it.b;return e!==ct?`color(${e} ${t.toFixed(3)} ${r.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(r*255)},${Math.round(n*255)})`}offsetHSL(e,t,r){return this.getHSL(nn),this.setHSL(nn.h+e,nn.s+t,nn.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,r){return this.r=e.r+(t.r-e.r)*r,this.g=e.g+(t.g-e.g)*r,this.b=e.b+(t.b-e.b)*r,this}lerpHSL(e,t){this.getHSL(nn),e.getHSL(Oi);let r=li(nn.h,Oi.h,t),n=li(nn.s,Oi.s,t),i=li(nn.l,Oi.l,t);return this.setHSL(r,n,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,r=this.g,n=this.b,i=e.elements;return this.r=i[0]*t+i[3]*r+i[6]*n,this.g=i[1]*t+i[4]*r+i[7]*n,this.b=i[2]*t+i[5]*r+i[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},it=new xe;xe.NAMES=yo;var wt=new k,Vt=new k,is=new k,Ht=new k,Un=new k,Ln=new k,Ja=new k,rs=new k,ss=new k,as=new k,os=new Zt,ls=new Zt,cs=new Zt,an=class h{constructor(e=new k,t=new k,r=new k){this.a=e,this.b=t,this.c=r}static getNormal(e,t,r,n){n.subVectors(r,t),wt.subVectors(e,t),n.cross(wt);let i=n.lengthSq();return i>0?n.multiplyScalar(1/Math.sqrt(i)):n.set(0,0,0)}static getBarycoord(e,t,r,n,i){wt.subVectors(n,t),Vt.subVectors(r,t),is.subVectors(e,t);let s=wt.dot(wt),o=wt.dot(Vt),a=wt.dot(is),l=Vt.dot(Vt),c=Vt.dot(is),u=s*l-o*o;if(u===0)return i.set(0,0,0),null;let f=1/u,d=(l*a-o*c)*f,p=(s*c-o*a)*f;return i.set(1-d-p,p,d)}static containsPoint(e,t,r,n){return this.getBarycoord(e,t,r,n,Ht)===null?!1:Ht.x>=0&&Ht.y>=0&&Ht.x+Ht.y<=1}static getInterpolation(e,t,r,n,i,s,o,a){return this.getBarycoord(e,t,r,n,Ht)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(i,Ht.x),a.addScaledVector(s,Ht.y),a.addScaledVector(o,Ht.z),a)}static getInterpolatedAttribute(e,t,r,n,i,s){return os.setScalar(0),ls.setScalar(0),cs.setScalar(0),os.fromBufferAttribute(e,t),ls.fromBufferAttribute(e,r),cs.fromBufferAttribute(e,n),s.setScalar(0),s.addScaledVector(os,i.x),s.addScaledVector(ls,i.y),s.addScaledVector(cs,i.z),s}static isFrontFacing(e,t,r,n){return wt.subVectors(r,t),Vt.subVectors(e,t),wt.cross(Vt).dot(n)<0}set(e,t,r){return this.a.copy(e),this.b.copy(t),this.c.copy(r),this}setFromPointsAndIndices(e,t,r,n){return this.a.copy(e[t]),this.b.copy(e[r]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,r,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return wt.subVectors(this.c,this.b),Vt.subVectors(this.a,this.b),wt.cross(Vt).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return h.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return h.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,r,n,i){return h.getInterpolation(e,this.a,this.b,this.c,t,r,n,i)}containsPoint(e){return h.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return h.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let r=this.a,n=this.b,i=this.c,s,o;Un.subVectors(n,r),Ln.subVectors(i,r),rs.subVectors(e,r);let a=Un.dot(rs),l=Ln.dot(rs);if(a<=0&&l<=0)return t.copy(r);ss.subVectors(e,n);let c=Un.dot(ss),u=Ln.dot(ss);if(c>=0&&u<=c)return t.copy(n);let f=a*u-c*l;if(f<=0&&a>=0&&c<=0)return s=a/(a-c),t.copy(r).addScaledVector(Un,s);as.subVectors(e,i);let d=Un.dot(as),p=Ln.dot(as);if(p>=0&&d<=p)return t.copy(i);let m=d*l-a*p;if(m<=0&&l>=0&&p<=0)return o=l/(l-p),t.copy(r).addScaledVector(Ln,o);let g=c*p-d*u;if(g<=0&&u-c>=0&&d-p>=0)return Ja.subVectors(i,n),o=(u-c)/(u-c+(d-p)),t.copy(n).addScaledVector(Ja,o);let _=1/(g+m+f);return s=m*_,o=f*_,t.copy(r).addScaledVector(Un,s).addScaledVector(Ln,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},At=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t+=3)this.expandByPoint(Et.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,r=e.count;t<r;t++)this.expandByPoint(Et.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let r=Et.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let r=e.geometry;if(r!==void 0){let i=r.getAttribute("position");if(t===!0&&i!==void 0&&e.isInstancedMesh!==!0)for(let s=0,o=i.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,Et):Et.fromBufferAttribute(i,s),Et.applyMatrix4(e.matrixWorld),this.expandByPoint(Et);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Bi.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),Bi.copy(r.boundingBox)),Bi.applyMatrix4(e.matrixWorld),this.union(Bi)}let n=e.children;for(let i=0,s=n.length;i<s;i++)this.expandByObject(n[i],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Et),Et.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,r;return e.normal.x>0?(t=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),t<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ii),ki.subVectors(this.max,ii),Dn.subVectors(e.a,ii),Fn.subVectors(e.b,ii),Nn.subVectors(e.c,ii),rn.subVectors(Fn,Dn),sn.subVectors(Nn,Fn),pn.subVectors(Dn,Nn);let t=[0,-rn.z,rn.y,0,-sn.z,sn.y,0,-pn.z,pn.y,rn.z,0,-rn.x,sn.z,0,-sn.x,pn.z,0,-pn.x,-rn.y,rn.x,0,-sn.y,sn.x,0,-pn.y,pn.x,0];return!hs(t,Dn,Fn,Nn,ki)||(t=[1,0,0,0,1,0,0,0,1],!hs(t,Dn,Fn,Nn,ki))?!1:(zi.crossVectors(rn,sn),t=[zi.x,zi.y,zi.z],hs(t,Dn,Fn,Nn,ki))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Et).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Et).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Wt[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Wt[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Wt[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Wt[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Wt[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Wt[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Wt[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Wt[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Wt),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Wt=[new k,new k,new k,new k,new k,new k,new k,new k],Et=new k,Bi=new At,Dn=new k,Fn=new k,Nn=new k,rn=new k,sn=new k,pn=new k,ii=new k,ki=new k,zi=new k,mn=new k;function hs(h,e,t,r,n){for(let i=0,s=h.length-3;i<=s;i+=3){mn.fromArray(h,i);let o=n.x*Math.abs(mn.x)+n.y*Math.abs(mn.y)+n.z*Math.abs(mn.z),a=e.dot(mn),l=t.dot(mn),c=r.dot(mn);if(Math.max(-Math.max(a,l,c),Math.min(a,l,c))>o)return!1}return!0}var Je=new k,Gi=new Ue,Pl=0,Lt=class extends on{constructor(e,t,r=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Pl++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=r,this.usage=_o,this.updateRanges=[],this.gpuType=qs,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,r){e*=this.itemSize,r*=t.itemSize;for(let n=0,i=this.itemSize;n<i;n++)this.array[e+n]=t.array[r+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,r=this.count;t<r;t++)Gi.fromBufferAttribute(this,t),Gi.applyMatrix3(e),this.setXY(t,Gi.x,Gi.y);else if(this.itemSize===3)for(let t=0,r=this.count;t<r;t++)Je.fromBufferAttribute(this,t),Je.applyMatrix3(e),this.setXYZ(t,Je.x,Je.y,Je.z);return this}applyMatrix4(e){for(let t=0,r=this.count;t<r;t++)Je.fromBufferAttribute(this,t),Je.applyMatrix4(e),this.setXYZ(t,Je.x,Je.y,Je.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)Je.fromBufferAttribute(this,t),Je.applyNormalMatrix(e),this.setXYZ(t,Je.x,Je.y,Je.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)Je.fromBufferAttribute(this,t),Je.transformDirection(e),this.setXYZ(t,Je.x,Je.y,Je.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let r=this.array[e*this.itemSize+t];return this.normalized&&(r=kn(r,this.array)),r}setComponent(e,t,r){return this.normalized&&(r=lt(r,this.array)),this.array[e*this.itemSize+t]=r,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=kn(t,this.array)),t}setX(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=kn(t,this.array)),t}setY(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=kn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=kn(t,this.array)),t}setW(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,r){return e*=this.itemSize,this.normalized&&(t=lt(t,this.array),r=lt(r,this.array)),this.array[e+0]=t,this.array[e+1]=r,this}setXYZ(e,t,r,n){return e*=this.itemSize,this.normalized&&(t=lt(t,this.array),r=lt(r,this.array),n=lt(n,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=n,this}setXYZW(e,t,r,n,i){return e*=this.itemSize,this.normalized&&(t=lt(t,this.array),r=lt(r,this.array),n=lt(n,this.array),i=lt(i,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=n,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}};var ar=class extends Lt{constructor(e,t,r){super(new Uint16Array(e),t,r)}};var or=class extends Lt{constructor(e,t,r){super(new Uint32Array(e),t,r)}};var Qe=class extends Lt{constructor(e,t,r){super(new Float32Array(e),t,r)}},Ul=new At,ri=new k,us=new k,_n=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let r=this.center;t!==void 0?r.copy(t):Ul.setFromPoints(e).getCenter(r);let n=0;for(let i=0,s=e.length;i<s;i++)n=Math.max(n,r.distanceToSquared(e[i]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let r=this.center.distanceToSquared(e);return t.copy(e),r>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ri.subVectors(e,this.center);let t=ri.lengthSq();if(t>this.radius*this.radius){let r=Math.sqrt(t),n=(r-this.radius)*.5;this.center.addScaledVector(ri,n/r),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(us.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ri.copy(e.center).add(us)),this.expandByPoint(ri.copy(e.center).sub(us))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ll=0,St=new rt,fs=new Kt,On=new k,_t=new At,si=new At,$e=new k,Ct=class h extends on{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ll++}),this.uuid=Wn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(il(e)?or:ar)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,r=0){this.groups.push({start:e,count:t,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let r=this.attributes.normal;if(r!==void 0){let i=new ue().getNormalMatrix(e);r.applyNormalMatrix(i),r.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return St.makeRotationFromQuaternion(e),this.applyMatrix4(St),this}rotateX(e){return St.makeRotationX(e),this.applyMatrix4(St),this}rotateY(e){return St.makeRotationY(e),this.applyMatrix4(St),this}rotateZ(e){return St.makeRotationZ(e),this.applyMatrix4(St),this}translate(e,t,r){return St.makeTranslation(e,t,r),this.applyMatrix4(St),this}scale(e,t,r){return St.makeScale(e,t,r),this.applyMatrix4(St),this}lookAt(e){return fs.lookAt(e),fs.updateMatrix(),this.applyMatrix4(fs.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(On).negate(),this.translate(On.x,On.y,On.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let r=[];for(let n=0,i=e.length;n<i;n++){let s=e[n];r.push(s.x,s.y,s.z||0)}this.setAttribute("position",new Qe(r,3))}else{let r=Math.min(e.length,t.count);for(let n=0;n<r;n++){let i=e[n];t.setXYZ(n,i.x,i.y,i.z||0)}e.length>t.count&&Xe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new At);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Oe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let r=0,n=t.length;r<n;r++){let i=t[r];_t.setFromBufferAttribute(i),this.morphTargetsRelative?($e.addVectors(this.boundingBox.min,_t.min),this.boundingBox.expandByPoint($e),$e.addVectors(this.boundingBox.max,_t.max),this.boundingBox.expandByPoint($e)):(this.boundingBox.expandByPoint(_t.min),this.boundingBox.expandByPoint(_t.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Oe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _n);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Oe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let r=this.boundingSphere.center;if(_t.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let o=t[i];si.setFromBufferAttribute(o),this.morphTargetsRelative?($e.addVectors(_t.min,si.min),_t.expandByPoint($e),$e.addVectors(_t.max,si.max),_t.expandByPoint($e)):(_t.expandByPoint(si.min),_t.expandByPoint(si.max))}_t.getCenter(r);let n=0;for(let i=0,s=e.count;i<s;i++)$e.fromBufferAttribute(e,i),n=Math.max(n,r.distanceToSquared($e));if(t)for(let i=0,s=t.length;i<s;i++){let o=t[i],a=this.morphTargetsRelative;for(let l=0,c=o.count;l<c;l++)$e.fromBufferAttribute(o,l),a&&(On.fromBufferAttribute(e,l),$e.add(On)),n=Math.max(n,r.distanceToSquared($e))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Oe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Oe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let r=t.position,n=t.normal,i=t.uv,s=this.getAttribute("tangent");(s===void 0||s.count!==r.count)&&(s=new Lt(new Float32Array(4*r.count),4),this.setAttribute("tangent",s));let o=[],a=[];for(let y=0;y<r.count;y++)o[y]=new k,a[y]=new k;let l=new k,c=new k,u=new k,f=new Ue,d=new Ue,p=new Ue,m=new k,g=new k;function _(y,R,D){l.fromBufferAttribute(r,y),c.fromBufferAttribute(r,R),u.fromBufferAttribute(r,D),f.fromBufferAttribute(i,y),d.fromBufferAttribute(i,R),p.fromBufferAttribute(i,D),c.sub(l),u.sub(l),d.sub(f),p.sub(f);let G=1/(d.x*p.y-p.x*d.y);isFinite(G)&&(m.copy(c).multiplyScalar(p.y).addScaledVector(u,-d.y).multiplyScalar(G),g.copy(u).multiplyScalar(d.x).addScaledVector(c,-p.x).multiplyScalar(G),o[y].add(m),o[R].add(m),o[D].add(m),a[y].add(g),a[R].add(g),a[D].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let y=0,R=v.length;y<R;++y){let D=v[y],G=D.start,T=D.count;for(let P=G,E=G+T;P<E;P+=3)_(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let S=new k,x=new k,b=new k,A=new k;function w(y){b.fromBufferAttribute(n,y),A.copy(b);let R=o[y];S.copy(R),S.sub(b.multiplyScalar(b.dot(R))).normalize(),x.crossVectors(A,R);let G=x.dot(a[y])<0?-1:1;s.setXYZW(y,S.x,S.y,S.z,G)}for(let y=0,R=v.length;y<R;++y){let D=v[y],G=D.start,T=D.count;for(let P=G,E=G+T;P<E;P+=3)w(e.getX(P+0)),w(e.getX(P+1)),w(e.getX(P+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let r=this.getAttribute("normal");if(r===void 0||r.count!==t.count)r=new Lt(new Float32Array(t.count*3),3),this.setAttribute("normal",r);else for(let f=0,d=r.count;f<d;f++)r.setXYZ(f,0,0,0);let n=new k,i=new k,s=new k,o=new k,a=new k,l=new k,c=new k,u=new k;if(e)for(let f=0,d=e.count;f<d;f+=3){let p=e.getX(f+0),m=e.getX(f+1),g=e.getX(f+2);n.fromBufferAttribute(t,p),i.fromBufferAttribute(t,m),s.fromBufferAttribute(t,g),c.subVectors(s,i),u.subVectors(n,i),c.cross(u),o.fromBufferAttribute(r,p),a.fromBufferAttribute(r,m),l.fromBufferAttribute(r,g),o.add(c),a.add(c),l.add(c),r.setXYZ(p,o.x,o.y,o.z),r.setXYZ(m,a.x,a.y,a.z),r.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)n.fromBufferAttribute(t,f+0),i.fromBufferAttribute(t,f+1),s.fromBufferAttribute(t,f+2),c.subVectors(s,i),u.subVectors(n,i),c.cross(u),r.setXYZ(f+0,c.x,c.y,c.z),r.setXYZ(f+1,c.x,c.y,c.z),r.setXYZ(f+2,c.x,c.y,c.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,r=e.count;t<r;t++)$e.fromBufferAttribute(e,t),$e.normalize(),e.setXYZ(t,$e.x,$e.y,$e.z)}toNonIndexed(){function e(o,a){let l=o.array,c=o.itemSize,u=o.normalized,f=new l.constructor(a.length*c),d=0,p=0;for(let m=0,g=a.length;m<g;m++){o.isInterleavedBufferAttribute?d=a[m]*o.data.stride+o.offset:d=a[m]*c;for(let _=0;_<c;_++)f[p++]=l[d++]}return new Lt(f,c,u)}if(this.index===null)return Xe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new h,r=this.index.array,n=this.attributes;for(let o in n){let a=n[o],l=e(a,r);t.setAttribute(o,l)}let i=this.morphAttributes;for(let o in i){let a=[],l=i[o];for(let c=0,u=l.length;c<u;c++){let f=l[c],d=e(f,r);a.push(d)}t.morphAttributes[o]=a}t.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,a=s.length;o<a;o++){let l=s[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let a=this.parameters;for(let l in a)a[l]!==void 0&&(e[l]=a[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let r=this.attributes;for(let a in r){let l=r[a];e.data.attributes[a]=l.toJSON(e.data)}let n={},i=!1;for(let a in this.morphAttributes){let l=this.morphAttributes[a],c=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];c.push(d.toJSON(e.data))}c.length>0&&(n[a]=c,i=!0)}i&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let r=e.index;r!==null&&this.setIndex(r.clone());let n=e.attributes;for(let l in n){let c=n[l];this.setAttribute(l,c.clone(t))}let i=e.morphAttributes;for(let l in i){let c=[],u=i[l];for(let f=0,d=u.length;f<d;f++)c.push(u[f].clone(t));this.morphAttributes[l]=c}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let l=0,c=s.length;l<c;l++){let u=s[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let a=e.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var ds=new k,Dl=new k,Fl=new ue,lr=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,r,n){return this.normal.set(e,t,r),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,r){let n=ds.subVectors(r,t).cross(Dl.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,r=!0){let n=e.delta(ds),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/i;return r===!0&&(s<0||s>1)?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return t<0&&r>0||r<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let r=t||Fl.getNormalMatrix(e),n=this.coplanarPoint(ds).applyMatrix4(e),i=this.normal.applyMatrix3(r).normalize();return this.constant=-n.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Nl=0,vn=class extends on{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Nl++}),this.uuid=Wn(),this.name="",this.type="Material",this.blending=ro,this.side=Ns,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ao,this.blendDst=oo,this.blendEquation=so,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xe(0,0,0),this.blendAlpha=0,this.depthFunc=er,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=go,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qi,this.stencilZFail=Qi,this.stencilZPass=Qi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let r=e[t];if(r===void 0){Xe(`Material: parameter '${t}' has value of undefined.`);continue}let n=this[t];if(n===void 0){Xe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(r):n&&n.isVector2&&r&&r.isVector2||n&&n.isEuler&&r&&r.isEuler||n&&n.isVector3&&r&&r.isVector3?n.copy(r):this[t]=r}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let r={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,r.blending=this.blending,r.side=this.side,r.shadowSide=this.shadowSide,r.vertexColors=this.vertexColors,r.opacity=this.opacity,r.transparent=this.transparent,r.blendSrc=this.blendSrc,r.blendDst=this.blendDst,r.blendEquation=this.blendEquation,r.blendSrcAlpha=this.blendSrcAlpha,r.blendDstAlpha=this.blendDstAlpha,r.blendEquationAlpha=this.blendEquationAlpha,r.blendColor=this.blendColor.getHex(),r.blendAlpha=this.blendAlpha,r.depthFunc=this.depthFunc,r.depthTest=this.depthTest,r.depthWrite=this.depthWrite,r.colorWrite=this.colorWrite,r.clipIntersection=this.clipIntersection,r.clipShadows=this.clipShadows,r.stencilWriteMask=this.stencilWriteMask,r.stencilFunc=this.stencilFunc,r.stencilRef=this.stencilRef,r.stencilFuncMask=this.stencilFuncMask,r.stencilFail=this.stencilFail,r.stencilZFail=this.stencilZFail,r.stencilZPass=this.stencilZPass,r.stencilWrite=this.stencilWrite,r.polygonOffset=this.polygonOffset,r.polygonOffsetFactor=this.polygonOffsetFactor,r.polygonOffsetUnits=this.polygonOffsetUnits,r.dithering=this.dithering,r.alphaTest=this.alphaTest,r.alphaHash=this.alphaHash,r.alphaToCoverage=this.alphaToCoverage,r.premultipliedAlpha=this.premultipliedAlpha,r.forceSinglePass=this.forceSinglePass,r.allowOverride=this.allowOverride,r.visible=this.visible,r.toneMapped=this.toneMapped,r.name=this.name,this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(r.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(r.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(r.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(r.clippingPlanes=this.clippingPlanes.map(i=>i.toJSON())),this.rotation!==void 0&&(r.rotation=this.rotation),this.depthPacking!==void 0&&(r.depthPacking=this.depthPacking),this.linewidth!==void 0&&(r.linewidth=this.linewidth),this.linecap!==void 0&&(r.linecap=this.linecap),this.linejoin!==void 0&&(r.linejoin=this.linejoin),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.wireframe!==void 0&&(r.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(r.flatShading=this.flatShading),this.fog!==void 0&&(r.fog=this.fog),Object.keys(this.userData).length>0&&(r.userData=this.userData);function n(i){let s=[];for(let o in i){let a=i[o];delete a.metadata,s.push(a)}return s}if(t){let i=n(e.textures),s=n(e.images);i.length>0&&(r.textures=i),s.length>0&&(r.images=s)}return r}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new xe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(r=>new lr().fromJSON(r))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let r=e.normalScale;Array.isArray(r)===!1&&(r=[r,r]),this.normalScale=new Ue().fromArray(r)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ue().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,r=null;if(t!==null){let n=t.length;r=new Array(n);for(let i=0;i!==n;++i)r[i]=t[i].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Xt=new k,ps=new k,Vi=new k,Hi=new k,cr=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Xt)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let r=t.dot(this.direction);return r<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Xt.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Xt.copy(this.origin).addScaledVector(this.direction,t),Xt.distanceToSquared(e))}distanceSqToSegment(e,t,r,n){ps.copy(e).add(t).multiplyScalar(.5),Vi.copy(t).sub(e).normalize(),Hi.copy(this.origin).sub(ps);let i=e.distanceTo(t)*.5,s=-this.direction.dot(Vi),o=Hi.dot(this.direction),a=-Hi.dot(Vi),l=Hi.lengthSq(),c=Math.abs(1-s*s),u,f,d,p;if(c>0)if(u=s*a-o,f=s*o-a,p=i*c,u>=0)if(f>=-p)if(f<=p){let m=1/c;u*=m,f*=m,d=u*(u+s*f+2*o)+f*(s*u+f+2*a)+l}else f=i,u=Math.max(0,-(s*f+o)),d=-u*u+f*(f+2*a)+l;else f=-i,u=Math.max(0,-(s*f+o)),d=-u*u+f*(f+2*a)+l;else f<=-p?(u=Math.max(0,-(-s*i+o)),f=u>0?-i:Math.min(Math.max(-i,-a),i),d=-u*u+f*(f+2*a)+l):f<=p?(u=0,f=Math.min(Math.max(-i,-a),i),d=f*(f+2*a)+l):(u=Math.max(0,-(s*i+o)),f=u>0?i:Math.min(Math.max(-i,-a),i),d=-u*u+f*(f+2*a)+l);else f=s>0?-i:i,u=Math.max(0,-(s*f+o)),d=-u*u+f*(f+2*a)+l;return r&&r.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(ps).addScaledVector(Vi,f),d}intersectSphere(e,t){if(e.radius<0)return null;Xt.subVectors(e.center,this.origin);let r=Xt.dot(this.direction),n=Xt.dot(Xt)-r*r,i=e.radius*e.radius;if(n>i)return null;let s=Math.sqrt(i-n),o=r-s,a=r+s;return a<0?null:o<0?this.at(a,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let r=-(this.origin.dot(e.normal)+e.constant)/t;return r>=0?r:null}intersectPlane(e,t){let r=this.distanceToPlane(e);return r===null?null:this.at(r,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let r,n,i,s,o,a,l=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(r=(e.min.x-f.x)*l,n=(e.max.x-f.x)*l):(r=(e.max.x-f.x)*l,n=(e.min.x-f.x)*l),c>=0?(i=(e.min.y-f.y)*c,s=(e.max.y-f.y)*c):(i=(e.max.y-f.y)*c,s=(e.min.y-f.y)*c),r>s||i>n||((i>r||isNaN(r))&&(r=i),(s<n||isNaN(n))&&(n=s),u>=0?(o=(e.min.z-f.z)*u,a=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,a=(e.min.z-f.z)*u),r>a||o>n)||((o>r||r!==r)&&(r=o),(a<n||n!==n)&&(n=a),n<0)?null:this.at(r>=0?r:n,t)}intersectsBox(e){return this.intersectBox(e,Xt)!==null}intersectTriangle(e,t,r,n,i){let s=this.origin,o=this.direction,a=o.x,l=o.y,c=o.z,u=e.x-s.x,f=e.y-s.y,d=e.z-s.z,p=t.x-s.x,m=t.y-s.y,g=t.z-s.z,_=r.x-s.x,v=r.y-s.y,S=r.z-s.z,x=Math.abs(a),b=Math.abs(l),A=Math.abs(c),w,y,R,D,G,T,P,E,I,F,q,J;if(x>=b&&x>=A?(R=a,T=u,I=p,J=_,a>=0?(w=l,y=c,D=f,G=d,P=m,E=g,F=v,q=S):(w=c,y=l,D=d,G=f,P=g,E=m,F=S,q=v)):b>=A?(R=l,T=f,I=m,J=v,l>=0?(w=c,y=a,D=d,G=u,P=g,E=p,F=S,q=_):(w=a,y=c,D=u,G=d,P=p,E=g,F=_,q=S)):(R=c,T=d,I=g,J=S,c>=0?(w=a,y=l,D=u,G=f,P=p,E=m,F=_,q=v):(w=l,y=a,D=f,G=u,P=m,E=p,F=v,q=_)),R===0)return null;let O=w/R,N=y/R,M=1/R,C=D-O*T,U=G-N*T,B=P-O*I,L=E-N*I,W=F-O*J,z=q-N*J,V=W*L-z*B,K=C*z-U*W,ne=B*U-L*C;if(n){if(V<0||K<0||ne<0)return null}else if((V<0||K<0||ne<0)&&(V>0||K>0||ne>0))return null;let Z=V+K+ne;if(Z===0)return null;let Y=M*(V*T+K*I+ne*J);return(Z>0?Y<0:Y>0)?null:this.at(Y/Z,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},jt=class extends vn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jt,this.combine=Os,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ka=new rt,gn=new cr,Wi=new _n,ja=new k,Xi=new k,Yi=new k,qi=new k,ms=new k,Zi=new k,$a=new k,Ji=new k,et=class extends Kt{constructor(e=new Ct,t=new jt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){let n=t[r[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,s=n.length;i<s;i++){let o=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=i}}}}getVertexPosition(e,t){let r=this.geometry,n=r.attributes.position,i=r.morphAttributes.position,s=r.morphTargetsRelative;t.fromBufferAttribute(n,e);let o=this.morphTargetInfluences;if(i&&o){Zi.set(0,0,0);for(let a=0,l=i.length;a<l;a++){let c=o[a],u=i[a];c!==0&&(ms.fromBufferAttribute(u,e),s?Zi.addScaledVector(ms,c):Zi.addScaledVector(ms.sub(t),c))}t.add(Zi)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let r=this.geometry,n=this.material,i=this.matrixWorld;n!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),Wi.copy(r.boundingSphere),Wi.applyMatrix4(i),gn.copy(e.ray).recast(e.near),!(Wi.containsPoint(gn.origin)===!1&&(gn.intersectSphere(Wi,ja)===null||gn.origin.distanceToSquared(ja)>(e.far-e.near)**2))&&(Ka.copy(i).invert(),gn.copy(e.ray).applyMatrix4(Ka),!(r.boundingBox!==null&&gn.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,t,gn)))}_computeIntersections(e,t,r){let n,i=this.geometry,s=this.material,o=i.index,a=i.attributes.position,l=i.attributes.uv,c=i.attributes.uv1,u=i.attributes.normal,f=i.groups,d=i.drawRange;if(o!==null)if(Array.isArray(s))for(let p=0,m=f.length;p<m;p++){let g=f[p],_=s[g.materialIndex],v=Math.max(g.start,d.start),S=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let x=v,b=S;x<b;x+=3){let A=o.getX(x),w=o.getX(x+1),y=o.getX(x+2);n=Ki(this,_,e,r,l,c,u,A,w,y),n&&(n.faceIndex=Math.floor(x/3),n.face.materialIndex=g.materialIndex,t.push(n))}}else{let p=Math.max(0,d.start),m=Math.min(o.count,d.start+d.count);for(let g=p,_=m;g<_;g+=3){let v=o.getX(g),S=o.getX(g+1),x=o.getX(g+2);n=Ki(this,s,e,r,l,c,u,v,S,x),n&&(n.faceIndex=Math.floor(g/3),t.push(n))}}else if(a!==void 0)if(Array.isArray(s))for(let p=0,m=f.length;p<m;p++){let g=f[p],_=s[g.materialIndex],v=Math.max(g.start,d.start),S=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let x=v,b=S;x<b;x+=3){let A=x,w=x+1,y=x+2;n=Ki(this,_,e,r,l,c,u,A,w,y),n&&(n.faceIndex=Math.floor(x/3),n.face.materialIndex=g.materialIndex,t.push(n))}}else{let p=Math.max(0,d.start),m=Math.min(a.count,d.start+d.count);for(let g=p,_=m;g<_;g+=3){let v=g,S=g+1,x=g+2;n=Ki(this,s,e,r,l,c,u,v,S,x),n&&(n.faceIndex=Math.floor(g/3),t.push(n))}}}};function Ol(h,e,t,r,n,i,s,o){let a;if(e.side===io?a=r.intersectTriangle(s,i,n,!0,o):a=r.intersectTriangle(n,i,s,e.side===Ns,o),a===null)return null;Ji.copy(o),Ji.applyMatrix4(h.matrixWorld);let l=t.ray.origin.distanceTo(Ji);return l<t.near||l>t.far?null:{distance:l,point:Ji.clone(),object:h}}function Ki(h,e,t,r,n,i,s,o,a,l){h.getVertexPosition(o,Xi),h.getVertexPosition(a,Yi),h.getVertexPosition(l,qi);let c=Ol(h,e,t,r,Xi,Yi,qi,$a);if(c){let u=new k;an.getBarycoord($a,Xi,Yi,qi,u),n&&(c.uv=an.getInterpolatedAttribute(n,o,a,l,u,new Ue)),i&&(c.uv1=an.getInterpolatedAttribute(i,o,a,l,u,new Ue)),s&&(c.normal=an.getInterpolatedAttribute(s,o,a,l,u,new k),c.normal.dot(r.direction)>0&&c.normal.multiplyScalar(-1));let f={a:o,b:a,c:l,normal:new k,materialIndex:0};an.getNormal(Xi,Yi,qi,f.normal),c.face=f,c.barycoord=u}return c}var hi=class extends Lt{constructor(e,t,r,n=1){super(e,t,r),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var Vn=class extends qt{constructor(e,t,r,n,i,s,o,a,l){super(e,t,r,n,i,s,o,a,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Hn=class h extends Ct{constructor(e=1,t=1,r=1,n=1,i=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:r,widthSegments:n,heightSegments:i,depthSegments:s};let o=this;n=Math.floor(n),i=Math.floor(i),s=Math.floor(s);let a=[],l=[],c=[],u=[],f=0,d=0;p("z","y","x",-1,-1,r,t,e,s,i,0),p("z","y","x",1,-1,r,t,-e,s,i,1),p("x","z","y",1,1,e,r,t,n,s,2),p("x","z","y",1,-1,e,r,-t,n,s,3),p("x","y","z",1,-1,e,t,r,n,i,4),p("x","y","z",-1,-1,e,t,-r,n,i,5),this.setIndex(a),this.setAttribute("position",new Qe(l,3)),this.setAttribute("normal",new Qe(c,3)),this.setAttribute("uv",new Qe(u,2));function p(m,g,_,v,S,x,b,A,w,y,R){let D=x/w,G=b/y,T=x/2,P=b/2,E=A/2,I=w+1,F=y+1,q=0,J=0,O=new k;for(let N=0;N<F;N++){let M=N*G-P;for(let C=0;C<I;C++){let U=C*D-T;O[m]=U*v,O[g]=M*S,O[_]=E,l.push(O.x,O.y,O.z),O[m]=0,O[g]=0,O[_]=A>0?1:-1,c.push(O.x,O.y,O.z),u.push(C/w),u.push(1-N/y),q+=1}}for(let N=0;N<y;N++)for(let M=0;M<w;M++){let C=f+M+I*N,U=f+M+I*(N+1),B=f+(M+1)+I*(N+1),L=f+(M+1)+I*N;a.push(C,U,L),a.push(U,B,L),J+=6}o.addGroup(d,J,R),d+=J,f+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new h(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var cn=class h extends Ct{constructor(e=1,t=1,r=1,n=32,i=1,s=!1,o=0,a=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:r,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:o,thetaLength:a};let l=this;n=Math.floor(n),i=Math.floor(i);let c=[],u=[],f=[],d=[],p=0,m=[],g=r/2,_=0;v(),s===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(c),this.setAttribute("position",new Qe(u,3)),this.setAttribute("normal",new Qe(f,3)),this.setAttribute("uv",new Qe(d,2));function v(){let x=new k,b=new k,A=0,w=(t-e)/r;for(let y=0;y<=i;y++){let R=[],D=y/i,G=D*(t-e)+e;for(let T=0;T<=n;T++){let P=T/n,E=P*a+o,I=Math.sin(E),F=Math.cos(E);b.x=G*I,b.y=-D*r+g,b.z=G*F,u.push(b.x,b.y,b.z),x.set(I,w,F).normalize(),f.push(x.x,x.y,x.z),d.push(P,1-D),R.push(p++)}m.push(R)}for(let y=0;y<n;y++)for(let R=0;R<i;R++){let D=m[R][y],G=m[R+1][y],T=m[R+1][y+1],P=m[R][y+1];(e>0||R!==0)&&(c.push(D,G,P),A+=3),(t>0||R!==i-1)&&(c.push(G,T,P),A+=3)}l.addGroup(_,A,0),_+=A}function S(x){let b=p,A=new Ue,w=new k,y=0,R=x===!0?e:t,D=x===!0?1:-1;for(let T=1;T<=n;T++)u.push(0,g*D,0),f.push(0,D,0),d.push(.5,.5),p++;let G=p;for(let T=0;T<=n;T++){let E=T/n*a+o,I=Math.cos(E),F=Math.sin(E);w.x=R*F,w.y=g*D,w.z=R*I,u.push(w.x,w.y,w.z),f.push(0,D,0),A.x=I*.5+.5,A.y=F*.5*D+.5,d.push(A.x,A.y),p++}for(let T=0;T<n;T++){let P=b+T,E=G+T;x===!0?c.push(E,E+1,P):c.push(E+1,E,P),y+=3}l.addGroup(_,y,x===!0?1:2),_+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new h(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ui=class h extends cn{constructor(e=1,t=1,r=32,n=1,i=!1,s=0,o=Math.PI*2){super(0,e,t,r,n,i,s,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:r,heightSegments:n,openEnded:i,thetaStart:s,thetaLength:o}}static fromJSON(e){return new h(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Dt=class h extends Ct{constructor(e=1,t=1,r=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:r,heightSegments:n};let i=e/2,s=t/2,o=Math.floor(r),a=Math.floor(n),l=o+1,c=a+1,u=e/o,f=t/a,d=[],p=[],m=[],g=[];for(let _=0;_<c;_++){let v=_*f-s;for(let S=0;S<l;S++){let x=S*u-i;p.push(x,-v,0),m.push(0,0,1),g.push(S/o),g.push(1-_/a)}}for(let _=0;_<a;_++)for(let v=0;v<o;v++){let S=v+l*_,x=v+l*(_+1),b=v+1+l*(_+1),A=v+1+l*_;d.push(S,x,A),d.push(x,b,A)}this.setIndex(d),this.setAttribute("position",new Qe(p,3)),this.setAttribute("normal",new Qe(m,3)),this.setAttribute("uv",new Qe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new h(e.width,e.height,e.widthSegments,e.heightSegments)}};var fi=class h extends Ct{constructor(e=1,t=32,r=16,n=0,i=Math.PI*2,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:r,phiStart:n,phiLength:i,thetaStart:s,thetaLength:o},t=Math.max(3,Math.floor(t)),r=Math.max(2,Math.floor(r));let a=Math.min(s+o,Math.PI),l=0,c=[],u=new k,f=new k,d=[],p=[],m=[],g=[];for(let _=0;_<=r;_++){let v=[],S=_/r,x=s+S*o,b=e*Math.cos(x),A=Math.sqrt(e*e-b*b),w=0;_===0&&s===0?w=.5/t:_===r&&a===Math.PI&&(w=-.5/t);for(let y=0;y<=t;y++){let R=y/t,D=n+R*i;u.x=-A*Math.cos(D),u.y=b,u.z=A*Math.sin(D),p.push(u.x,u.y,u.z),f.copy(u).normalize(),m.push(f.x,f.y,f.z),g.push(R+w,1-S),v.push(l++)}c.push(v)}for(let _=0;_<r;_++)for(let v=0;v<t;v++){let S=c[_][v+1],x=c[_][v],b=c[_+1][v],A=c[_+1][v+1];(_!==0||s>0)&&d.push(S,x,A),(_!==r-1||a<Math.PI)&&d.push(x,b,A)}this.setIndex(d),this.setAttribute("position",new Qe(p,3)),this.setAttribute("normal",new Qe(m,3)),this.setAttribute("uv",new Qe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new h(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function ea(h){let e={};for(let t in h){e[t]={};for(let r in h[t]){let n=h[t][r];if(Qa(n))n.isRenderTargetTexture?(Xe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][r]=null):e[t][r]=n.clone();else if(Array.isArray(n))if(Qa(n[0])){let i=[];for(let s=0,o=n.length;s<o;s++)i[s]=n[s].clone();e[t][r]=i}else e[t][r]=n.slice();else e[t][r]=n}}return e}function st(h){let e={};for(let t=0;t<h.length;t++){let r=ea(h[t]);for(let n in r)e[n]=r[n]}return e}function Qa(h){return h&&(h.isColor||h.isMatrix3||h.isMatrix4||h.isVector2||h.isVector3||h.isVector4||h.isTexture||h.isQuaternion)}var ta={clone:ea,merge:st};var Ft=class extends vn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=mo,this.normalScale=new Ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var di=class extends vn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=po,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},pi=class extends vn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Bn(h,e){return!h||h.constructor===e?h:typeof e.BYTES_PER_ELEMENT=="number"?new e(h):Array.prototype.slice.call(h)}function gs(h){return h!==void 0&&h.inTangents!==void 0&&h.outTangents!==void 0}var hn=class{constructor(e,t,r,n){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new t.constructor(r),this.sampleValues=t,this.valueSize=r,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,r=this._cachedIndex,n=t[r],i=t[r-1];e:{t:{let s;n:{i:if(!(e<n)){for(let o=r+2;;){if(n===void 0){if(e<i)break i;return r=t.length,this._cachedIndex=r,this.copySampleValue_(r-1)}if(r===o)break;if(i=n,n=t[++r],e<n)break t}s=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(r=2,i=o);for(let a=r-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===a)break;if(n=i,i=t[--r-1],e>=i)break t}s=r,r=0;break n}break e}for(;r<s;){let o=r+s>>>1;e<t[o]?s=o:r=o+1}if(n=t[r],i=t[r-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return r=t.length,this._cachedIndex=r,this.copySampleValue_(r-1)}this._cachedIndex=r,this.intervalChanged_(r,i,n)}return this.interpolate_(r,i,e,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,r=this.sampleValues,n=this.valueSize,i=e*n;for(let s=0;s!==n;++s)t[s]=r[i+s];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},hr=class extends hn{constructor(e,t,r,n){super(e,t,r,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:As,endingEnd:As}}intervalChanged_(e,t,r){let n=this.parameterPositions,i=e-2,s=e+1,o=n[i],a=n[s];if(o===void 0)switch(this.getSettings_().endingStart){case Cs:i=e,o=2*t-r;break;case Rs:i=n.length-2,o=t+n[i]-n[i+1];break;default:i=e,o=r}if(a===void 0)switch(this.getSettings_().endingEnd){case Cs:s=e,a=2*r-t;break;case Rs:s=1,a=r+n[1]-n[0];break;default:s=e-1,a=t}let l=(r-t)*.5,c=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(a-r),this._offsetPrev=i*c,this._offsetNext=s*c}interpolate_(e,t,r,n){let i=this.resultBuffer,s=this.sampleValues,o=this.valueSize,a=e*o,l=a-o,c=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(r-t)/(n-t),m=p*p,g=m*p,_=-f*g+2*f*m-f*p,v=(1+f)*g+(-1.5-2*f)*m+(-.5+f)*p+1,S=(-1-d)*g+(1.5+d)*m+.5*p,x=d*g-d*m;for(let b=0;b!==o;++b)i[b]=_*s[c+b]+v*s[l+b]+S*s[a+b]+x*s[u+b];return i}},ur=class extends hn{constructor(e,t,r,n){super(e,t,r,n)}interpolate_(e,t,r,n){let i=this.resultBuffer,s=this.sampleValues,o=this.valueSize,a=e*o,l=a-o,c=(r-t)/(n-t),u=1-c;for(let f=0;f!==o;++f)i[f]=s[l+f]*u+s[a+f]*c;return i}},fr=class extends hn{constructor(e,t,r,n){super(e,t,r,n)}interpolate_(e){return this.copySampleValue_(e-1)}},dr=class extends hn{interpolate_(e,t,r,n){let i=this.resultBuffer,s=this.sampleValues,o=this.valueSize,a=e*o,l=a-o,c=this.inTangents,u=this.outTangents;if(!c||!u){let p=(r-t)/(n-t),m=1-p;for(let g=0;g!==o;++g)i[g]=s[l+g]*m+s[a+g]*p;return i}let f=o*2,d=e-1;for(let p=0;p!==o;++p){let m=s[l+p],g=s[a+p],_=d*f+p*2,v=u[_],S=u[_+1],x=e*f+p*2,b=c[x],A=c[x+1],w=kl(r,t,v,b,n);i[p]=So(w,m,S,A,g)}return i}};function So(h,e,t,r,n){let i=1-h;return i*i*i*e+3*i*i*h*t+3*i*h*h*r+h*h*h*n}function Bl(h,e,t,r,n){let i=1-h;return 3*i*i*(t-e)+6*i*h*(r-t)+3*h*h*(n-r)}function kl(h,e,t,r,n){let i=(h-e)/(n-e);for(let s=0;s<8;s++){let o=So(i,e,t,r,n)-h;if(Math.abs(o)<1e-10)break;let a=Bl(i,e,t,r,n);if(Math.abs(a)<1e-10)break;i=Math.max(0,Math.min(1,i-o/a))}return i}var yt=class{constructor(e,t,r,n){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Bn(t,this.TimeBufferType),this.values=Bn(r,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,r;if(t.toJSON!==this.toJSON)r=t.toJSON(e);else{r={name:e.name,times:Bn(e.times,Array),values:Bn(e.values,Array)};let n=e.getInterpolation();n!==e.DefaultInterpolation&&(r.interpolation=n),gs(e.settings)&&(r.settings={inTangents:Bn(e.settings.inTangents,Array),outTangents:Bn(e.settings.outTangents,Array)})}return r.type=e.ValueTypeName,r}InterpolantFactoryMethodDiscrete(e){return new fr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ur(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new hr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new dr(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ci:t=this.InterpolantFactoryMethodDiscrete;break;case tr:t=this.InterpolantFactoryMethodLinear;break;case ji:t=this.InterpolantFactoryMethodSmooth;break;case Es:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let r="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(r);return Xe("KeyframeTrack:",r),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ci;case this.InterpolantFactoryMethodLinear:return tr;case this.InterpolantFactoryMethodSmooth:return ji;case this.InterpolantFactoryMethodBezier:return Es}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let r=0,n=t.length;r!==n;++r)t[r]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let r=0,n=t.length;r!==n;++r)t[r]*=e;gs(this.settings)&&(eo(this.settings.inTangents,e),eo(this.settings.outTangents,e))}return this}trim(e,t){let r=this.times,n=r.length,i=0,s=n-1;for(;i!==n&&r[i]<e;)++i;for(;s!==-1&&r[s]>t;)--s;if(++s,i!==0||s!==n){i>=s&&(s=Math.max(s,1),i=s-1);let o=this.getValueSize();this.times=r.slice(i,s),this.values=this.values.slice(i*o,s*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Oe("KeyframeTrack: Invalid value size in track.",this),e=!1);let r=this.times,n=this.values,i=r.length;i===0&&(Oe("KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let o=0;o!==i;o++){let a=r[o];if(typeof a=="number"&&isNaN(a)){Oe("KeyframeTrack: Time is not a valid number.",this,o,a),e=!1;break}if(s!==null&&s>a){Oe("KeyframeTrack: Out of order keys.",this,o,a,s),e=!1;break}s=a}if(n!==void 0&&rl(n))for(let o=0,a=n.length;o!==a;++o){let l=n[o];if(isNaN(l)){Oe("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),r=this.getValueSize(),n=this.getInterpolation()===ji,i=e.length-1,s=1;for(let o=1;o<i;++o){let a=!1,l=e[o],c=e[o+1];if(l!==c&&(o!==1||l!==e[0]))if(n)a=!0;else{let u=o*r,f=u-r,d=u+r;for(let p=0;p!==r;++p){let m=t[u+p];if(m!==t[f+p]||m!==t[d+p]){a=!0;break}}}if(a){if(o!==s){e[s]=e[o];let u=o*r,f=s*r;for(let d=0;d!==r;++d)t[f+d]=t[u+d]}++s}}if(i>0){e[s]=e[i];for(let o=i*r,a=s*r,l=0;l!==r;++l)t[a+l]=t[o+l];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*r)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),r=this.constructor,n=new r(this.name,e,t);return n.createInterpolant=this.createInterpolant,gs(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function eo(h,e){for(let t=0,r=h.length;t!==r;t+=2)h[t]*=e}yt.prototype.ValueTypeName="";yt.prototype.TimeBufferType=Float32Array;yt.prototype.ValueBufferType=Float32Array;yt.prototype.DefaultInterpolation=tr;var un=class extends yt{constructor(e,t,r){super(e,t,r)}};un.prototype.ValueTypeName="bool";un.prototype.ValueBufferType=Array;un.prototype.DefaultInterpolation=ci;un.prototype.InterpolantFactoryMethodLinear=void 0;un.prototype.InterpolantFactoryMethodSmooth=void 0;var pr=class extends yt{constructor(e,t,r,n){super(e,t,r,n)}};pr.prototype.ValueTypeName="color";var mr=class extends yt{constructor(e,t,r,n){super(e,t,r,n)}};mr.prototype.ValueTypeName="number";var gr=class extends hn{constructor(e,t,r,n){super(e,t,r,n)}interpolate_(e,t,r,n){let i=this.resultBuffer,s=this.sampleValues,o=this.valueSize,a=(r-t)/(n-t),l=e*o;for(let c=l+o;l!==c;l+=4)xt.slerpFlat(i,0,s,l-o,s,l,a);return i}},mi=class extends yt{constructor(e,t,r,n){super(e,t,r,n)}InterpolantFactoryMethodLinear(e){return new gr(this.times,this.values,this.getValueSize(),e)}};mi.prototype.ValueTypeName="quaternion";mi.prototype.InterpolantFactoryMethodSmooth=void 0;var fn=class extends yt{constructor(e,t,r){super(e,t,r)}};fn.prototype.ValueTypeName="string";fn.prototype.ValueBufferType=Array;fn.prototype.DefaultInterpolation=ci;fn.prototype.InterpolantFactoryMethodLinear=void 0;fn.prototype.InterpolantFactoryMethodSmooth=void 0;var _r=class extends yt{constructor(e,t,r,n){super(e,t,r,n)}};_r.prototype.ValueTypeName="vector";var vr=class{constructor(e,t,r){let n=this,i=!1,s=0,o=0,a,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=r,this._abortController=null,this.itemStart=function(c){o++,i===!1&&n.onStart!==void 0&&n.onStart(c,s,o),i=!0},this.itemEnd=function(c){s++,n.onProgress!==void 0&&n.onProgress(c,s,o),s===o&&(i=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(c){n.onError!==void 0&&n.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),a?a(c):c},this.setURLModifier=function(c){return a=c,this},this.addHandler=function(c,u){return l.push(c,u),this},this.removeHandler=function(c){let u=l.indexOf(c);return u!==-1&&l.splice(u,2),this},this.getHandler=function(c){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],p=l[u+1];if(d.global&&(d.lastIndex=0),d.test(c))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Mo=new vr,xr=class{constructor(e){this.manager=e!==void 0?e:Mo,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let r=this;return new Promise(function(n,i){r.load(e,n,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};xr.DEFAULT_MATERIAL_NAME="__DEFAULT";var gi=class extends Ct{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var na="\\[\\]\\.:\\/",zl=new RegExp("["+na+"]","g"),ia="[^"+na+"]",Gl="[^"+na.replace("\\.","")+"]",Vl=/((?:WC+[\/:])*)/.source.replace("WC",ia),Hl=/(WCOD+)?/.source.replace("WCOD",Gl),Wl=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ia),Xl=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ia),Yl=new RegExp("^"+Vl+Hl+Wl+Xl+"$"),ql=["material","materials","bones","map"],Ds=class{constructor(e,t,r){let n=r||Le.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,n)}getValue(e,t){this.bind();let r=this._targetGroup.nCachedObjects_,n=this._bindings[r];n!==void 0&&n.getValue(e,t)}setValue(e,t){let r=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=r.length;n!==i;++n)r[n].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,r=e.length;t!==r;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,r=e.length;t!==r;++t)e[t].unbind()}},Le=class h{constructor(e,t,r){this.path=t,this.parsedPath=r||h.parseTrackName(t),this.node=h.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,r){return e&&e.isAnimationObjectGroup?new h.Composite(e,t,r):new h(e,t,r)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(zl,"")}static parseTrackName(e){let t=Yl.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let r={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},n=r.nodeName&&r.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let i=r.nodeName.substring(n+1);ql.indexOf(i)!==-1&&(r.nodeName=r.nodeName.substring(0,n),r.objectName=i)}if(r.propertyName===null||r.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return r}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let r=e.skeleton.getBoneByName(t);if(r!==void 0)return r}if(e.children){let r=function(i){for(let s=0;s<i.length;s++){let o=i[s];if(o.name===t||o.uuid===t)return o;let a=r(o.children);if(a)return a}return null},n=r(e.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let r=this.resolvedProperty;for(let n=0,i=r.length;n!==i;++n)e[t++]=r[n]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let r=this.resolvedProperty;for(let n=0,i=r.length;n!==i;++n)r[n]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let r=this.resolvedProperty;for(let n=0,i=r.length;n!==i;++n)r[n]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let r=this.resolvedProperty;for(let n=0,i=r.length;n!==i;++n)r[n]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,r=t.objectName,n=t.propertyName,i=t.propertyIndex;if(e||(e=h.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Xe("PropertyBinding: No target node found for track: "+this.path+".");return}if(r){let l=t.objectIndex;switch(r){case"materials":if(!e.material){Oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Oe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Oe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===l){l=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Oe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[r]===void 0){Oe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[r]}if(l!==void 0){if(e[l]===void 0){Oe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let s=e[n];if(s===void 0){let l=t.nodeName;Oe("PropertyBinding: Trying to update property for track: "+l+"."+n+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(i!==void 0){if(n==="morphTargetInfluences"){if(!e.geometry){Oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[i]!==void 0&&(i=e.morphTargetDictionary[i])}a=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=i}else s.fromArray!==void 0&&s.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(a=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=n;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Le.Composite=Ds;Le.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Le.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Le.prototype.GetterByBindingType=[Le.prototype._getValue_direct,Le.prototype._getValue_array,Le.prototype._getValue_arrayElement,Le.prototype._getValue_toArray];Le.prototype.SetterByBindingTypeAndVersioning=[[Le.prototype._setValue_direct,Le.prototype._setValue_direct_setNeedsUpdate,Le.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_array,Le.prototype._setValue_array_setNeedsUpdate,Le.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_arrayElement,Le.prototype._setValue_arrayElement_setNeedsUpdate,Le.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_fromArray,Le.prototype._setValue_fromArray_setNeedsUpdate,Le.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ff=new Float32Array(1);var Fs=class h{static{h.prototype.isMatrix2=!0}constructor(e,t,r,n){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,r,n)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let r=0;r<4;r++)this.elements[r]=e[r+t];return this}set(e,t,r,n){let i=this.elements;return i[0]=e,i[2]=t,i[1]=r,i[3]=n,this}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?Xe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");var Kl=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,jl=`#ifdef USE_ALPHAHASH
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
#endif`,$l=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ql=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ec=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,tc=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,nc=`#ifdef USE_AOMAP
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
#endif`,ic=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,rc=`#ifdef USE_BATCHING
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
#endif`,sc=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ac=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,oc=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,lc=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,cc=`#ifdef USE_IRIDESCENCE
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
#endif`,hc=`#ifdef USE_BUMPMAP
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
#endif`,uc=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,fc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,dc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,pc=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,mc=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,gc=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,_c=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,vc=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,xc=`#define PI 3.141592653589793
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
} // validated`,yc=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Sc=`vec3 transformedNormal = objectNormal;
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
#endif`,Mc=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,bc=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Tc=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,wc=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ec="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ac=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Cc=`#ifdef USE_ENVMAP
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
#endif`,Rc=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Ic=`#ifdef USE_ENVMAP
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
#endif`,Pc=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Uc=`#ifdef USE_ENVMAP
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
#endif`,Lc=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Dc=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Fc=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Nc=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Oc=`#ifdef USE_GRADIENTMAP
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
}`,Bc=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,kc=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zc=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Gc=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Vc=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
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
				#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Hc=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Wc=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Xc=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Yc=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,qc=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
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
#endif`,Zc=`uniform sampler2D dfgLUT;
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
		float roughness = material.clearcoatRoughness;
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
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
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
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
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
}`,Jc=`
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Kc=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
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
#endif`,jc=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$c=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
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
#endif`,Qc=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,eh=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,th=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nh=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ih=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,rh=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sh=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ah=`#if defined( USE_POINTS_UV )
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
#endif`,oh=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,lh=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ch=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,hh=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,uh=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fh=`#ifdef USE_MORPHTARGETS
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
#endif`,dh=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ph=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,mh=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,gh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_h=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vh=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,xh=`#ifdef USE_NORMALMAP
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
#endif`,yh=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Sh=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Mh=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,bh=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Th=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,wh=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Eh=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ah=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ch=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Rh=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ih=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ph=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Uh=`#if NUM_SPOT_LIGHT_COORDS > 0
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
#endif`,Lh=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dh=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Fh=`float getShadowMask() {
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
}`,Nh=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Oh=`#ifdef USE_SKINNING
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
#endif`,Bh=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,kh=`#ifdef USE_SKINNING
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
#endif`,zh=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Gh=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Vh=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Hh=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Wh=`#ifdef USE_TRANSMISSION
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
#endif`,Xh=`#ifdef USE_TRANSMISSION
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
#endif`,Yh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jh=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Kh=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,jh=`uniform sampler2D t2D;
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
}`,$h=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qh=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,eu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tu=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nu=`#include <common>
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
}`,iu=`#if DEPTH_PACKING == 3200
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
}`,ru=`#define DISTANCE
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
}`,su=`#define DISTANCE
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
}`,au=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ou=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lu=`uniform float scale;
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
}`,cu=`uniform vec3 diffuse;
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
}`,hu=`#include <common>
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
}`,uu=`uniform vec3 diffuse;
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
}`,fu=`#define LAMBERT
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
}`,du=`#define LAMBERT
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
#include <cube_uv_reflection_fragment>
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
}`,pu=`#define MATCAP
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
}`,mu=`#define MATCAP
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
}`,gu=`#define NORMAL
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
}`,_u=`#define NORMAL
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
}`,vu=`#define PHONG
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
}`,xu=`#define PHONG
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
#include <cube_uv_reflection_fragment>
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
}`,yu=`#define STANDARD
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
}`,Su=`#define STANDARD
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
#include <cube_uv_reflection_fragment>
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
}`,Mu=`#define TOON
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
}`,bu=`#define TOON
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
}`,Tu=`uniform float size;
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
}`,wu=`uniform vec3 diffuse;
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
}`,Eu=`#include <common>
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
}`,Au=`uniform vec3 color;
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
}`,Cu=`uniform float rotation;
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
}`,Ru=`uniform vec3 diffuse;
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
}`,me={alphahash_fragment:Kl,alphahash_pars_fragment:jl,alphamap_fragment:$l,alphamap_pars_fragment:Ql,alphatest_fragment:ec,alphatest_pars_fragment:tc,aomap_fragment:nc,aomap_pars_fragment:ic,batching_pars_vertex:rc,batching_vertex:sc,begin_vertex:ac,beginnormal_vertex:oc,bsdfs:lc,iridescence_fragment:cc,bumpmap_pars_fragment:hc,clipping_planes_fragment:uc,clipping_planes_pars_fragment:fc,clipping_planes_pars_vertex:dc,clipping_planes_vertex:pc,color_fragment:mc,color_pars_fragment:gc,color_pars_vertex:_c,color_vertex:vc,common:xc,cube_uv_reflection_fragment:yc,defaultnormal_vertex:Sc,displacementmap_pars_vertex:Mc,displacementmap_vertex:bc,emissivemap_fragment:Tc,emissivemap_pars_fragment:wc,colorspace_fragment:Ec,colorspace_pars_fragment:Ac,envmap_fragment:Cc,envmap_common_pars_fragment:Rc,envmap_pars_fragment:Ic,envmap_pars_vertex:Pc,envmap_physical_pars_fragment:Vc,envmap_vertex:Uc,fog_vertex:Lc,fog_pars_vertex:Dc,fog_fragment:Fc,fog_pars_fragment:Nc,gradientmap_pars_fragment:Oc,lightmap_pars_fragment:Bc,lights_lambert_fragment:kc,lights_lambert_pars_fragment:zc,lights_pars_begin:Gc,lights_toon_fragment:Hc,lights_toon_pars_fragment:Wc,lights_phong_fragment:Xc,lights_phong_pars_fragment:Yc,lights_physical_fragment:qc,lights_physical_pars_fragment:Zc,lights_fragment_begin:Jc,lights_fragment_maps:Kc,lights_fragment_end:jc,lightprobes_pars_fragment:$c,logdepthbuf_fragment:Qc,logdepthbuf_pars_fragment:eh,logdepthbuf_pars_vertex:th,logdepthbuf_vertex:nh,map_fragment:ih,map_pars_fragment:rh,map_particle_fragment:sh,map_particle_pars_fragment:ah,metalnessmap_fragment:oh,metalnessmap_pars_fragment:lh,morphinstance_vertex:ch,morphcolor_vertex:hh,morphnormal_vertex:uh,morphtarget_pars_vertex:fh,morphtarget_vertex:dh,normal_fragment_begin:ph,normal_fragment_maps:mh,normal_pars_fragment:gh,normal_pars_vertex:_h,normal_vertex:vh,normalmap_pars_fragment:xh,clearcoat_normal_fragment_begin:yh,clearcoat_normal_fragment_maps:Sh,clearcoat_pars_fragment:Mh,iridescence_pars_fragment:bh,opaque_fragment:Th,packing:wh,premultiplied_alpha_fragment:Eh,project_vertex:Ah,dithering_fragment:Ch,dithering_pars_fragment:Rh,roughnessmap_fragment:Ih,roughnessmap_pars_fragment:Ph,shadowmap_pars_fragment:Uh,shadowmap_pars_vertex:Lh,shadowmap_vertex:Dh,shadowmask_pars_fragment:Fh,skinbase_vertex:Nh,skinning_pars_vertex:Oh,skinning_vertex:Bh,skinnormal_vertex:kh,specularmap_fragment:zh,specularmap_pars_fragment:Gh,tonemapping_fragment:Vh,tonemapping_pars_fragment:Hh,transmission_fragment:Wh,transmission_pars_fragment:Xh,uv_pars_fragment:Yh,uv_pars_vertex:qh,uv_vertex:Zh,worldpos_vertex:Jh,background_vert:Kh,background_frag:jh,backgroundCube_vert:$h,backgroundCube_frag:Qh,cube_vert:eu,cube_frag:tu,depth_vert:nu,depth_frag:iu,distance_vert:ru,distance_frag:su,equirect_vert:au,equirect_frag:ou,linedashed_vert:lu,linedashed_frag:cu,meshbasic_vert:hu,meshbasic_frag:uu,meshlambert_vert:fu,meshlambert_frag:du,meshmatcap_vert:pu,meshmatcap_frag:mu,meshnormal_vert:gu,meshnormal_frag:_u,meshphong_vert:vu,meshphong_frag:xu,meshphysical_vert:yu,meshphysical_frag:Su,meshtoon_vert:Mu,meshtoon_frag:bu,points_vert:Tu,points_frag:wu,shadow_vert:Eu,shadow_frag:Au,sprite_vert:Cu,sprite_frag:Ru},$={common:{diffuse:{value:new xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ue}},envmap:{envMap:{value:null},envMapRotation:{value:new ue},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ue},normalScale:{value:new Ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new k},probesMax:{value:new k},probesResolution:{value:new k}},points:{diffuse:{value:new xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0},uvTransform:{value:new ue}},sprite:{diffuse:{value:new xe(16777215)},opacity:{value:1},center:{value:new Ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}}},ra={basic:{uniforms:st([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.fog]),vertexShader:me.meshbasic_vert,fragmentShader:me.meshbasic_frag},lambert:{uniforms:st([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.fog,$.lights,{emissive:{value:new xe(0)},envMapIntensity:{value:1}}]),vertexShader:me.meshlambert_vert,fragmentShader:me.meshlambert_frag},phong:{uniforms:st([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.fog,$.lights,{emissive:{value:new xe(0)},specular:{value:new xe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:me.meshphong_vert,fragmentShader:me.meshphong_frag},standard:{uniforms:st([$.common,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.roughnessmap,$.metalnessmap,$.fog,$.lights,{emissive:{value:new xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag},toon:{uniforms:st([$.common,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.gradientmap,$.fog,$.lights,{emissive:{value:new xe(0)}}]),vertexShader:me.meshtoon_vert,fragmentShader:me.meshtoon_frag},matcap:{uniforms:st([$.common,$.bumpmap,$.normalmap,$.displacementmap,$.fog,{matcap:{value:null}}]),vertexShader:me.meshmatcap_vert,fragmentShader:me.meshmatcap_frag},points:{uniforms:st([$.points,$.fog]),vertexShader:me.points_vert,fragmentShader:me.points_frag},dashed:{uniforms:st([$.common,$.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:me.linedashed_vert,fragmentShader:me.linedashed_frag},depth:{uniforms:st([$.common,$.displacementmap]),vertexShader:me.depth_vert,fragmentShader:me.depth_frag},normal:{uniforms:st([$.common,$.bumpmap,$.normalmap,$.displacementmap,{opacity:{value:1}}]),vertexShader:me.meshnormal_vert,fragmentShader:me.meshnormal_frag},sprite:{uniforms:st([$.sprite,$.fog]),vertexShader:me.sprite_vert,fragmentShader:me.sprite_frag},background:{uniforms:{uvTransform:{value:new ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:me.background_vert,fragmentShader:me.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ue}},vertexShader:me.backgroundCube_vert,fragmentShader:me.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:me.cube_vert,fragmentShader:me.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:me.equirect_vert,fragmentShader:me.equirect_frag},distance:{uniforms:st([$.common,$.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:me.distance_vert,fragmentShader:me.distance_frag},shadow:{uniforms:st([$.lights,$.fog,{color:{value:new xe(0)},opacity:{value:1}}]),vertexShader:me.shadow_vert,fragmentShader:me.shadow_frag}};ra.physical={uniforms:st([ra.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ue},clearcoatNormalScale:{value:new Ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ue},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ue},sheen:{value:0},sheenColor:{value:new xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ue},transmissionSamplerSize:{value:new Ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ue},attenuationDistance:{value:0},attenuationColor:{value:new xe(0)},specularColor:{value:new xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ue},anisotropyVector:{value:new Ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ue}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag};var Iu=new ue;Iu.set(-1,0,0,0,1,0,0,0,1);var I_={[Bs]:"LINEAR_TONE_MAPPING",[ks]:"REINHARD_TONE_MAPPING",[zs]:"CINEON_TONE_MAPPING",[Gs]:"ACES_FILMIC_TONE_MAPPING",[Hs]:"AGX_TONE_MAPPING",[Ws]:"NEUTRAL_TONE_MAPPING",[Vs]:"CUSTOM_TONE_MAPPING"};var P_=new Float32Array(16),U_=new Float32Array(9),L_=new Float32Array(4);var D_={[Bs]:"Linear",[ks]:"Reinhard",[zs]:"Cineon",[Gs]:"ACESFilmic",[Hs]:"AgX",[Ws]:"Neutral",[Vs]:"Custom"};var F_={[to]:"SHADOWMAP_TYPE_PCF",[no]:"SHADOWMAP_TYPE_VSM"};var N_={[ho]:"ENVMAP_TYPE_CUBE",[Ys]:"ENVMAP_TYPE_CUBE",[uo]:"ENVMAP_TYPE_CUBE_UV"};var O_={[Ys]:"ENVMAP_MODE_REFRACTION"};var B_={[Os]:"ENVMAP_BLENDING_MULTIPLY",[lo]:"ENVMAP_BLENDING_MIX",[co]:"ENVMAP_BLENDING_ADD"};var Pu=new ue;Pu.set(-1,0,0,0,1,0,0,0,1);var k_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);function Lu(){var h=Object.create(null);function e(n,i){var s=n.id,o=n.name,a=n.dependencies;a===void 0&&(a=[]);var l=n.init;l===void 0&&(l=function(){});var c=n.getTransferables;if(c===void 0&&(c=null),!h[s])try{a=a.map(function(f){return f&&f.isWorkerModule&&(e(f,function(d){if(d instanceof Error)throw d}),f=h[f.id].value),f}),l=r("<"+o+">.init",l),c&&(c=r("<"+o+">.getTransferables",c));var u=null;typeof l=="function"?u=l.apply(void 0,a):console.error("worker module init function failed to rehydrate"),h[s]={id:s,value:u,getTransferables:c},i(u)}catch(f){f&&f.noLog||console.error(f),i(f)}}function t(n,i){var s,o=n.id,a=n.args;(!h[o]||typeof h[o].value!="function")&&i(new Error("Worker module "+o+": not found or its 'init' did not return a function"));try{var l=(s=h[o]).value.apply(s,a);l&&typeof l.then=="function"?l.then(c,function(u){return i(u instanceof Error?u:new Error(""+u))}):c(l)}catch(u){i(u)}function c(u){try{var f=h[o].getTransferables&&h[o].getTransferables(u);(!f||!Array.isArray(f)||!f.length)&&(f=void 0),i(u,f)}catch(d){console.error(d),i(d)}}}function r(n,i){var s=void 0;self.troikaDefine=function(a){return s=a};var o=URL.createObjectURL(new Blob(["/** "+n.replace(/\*/g,"")+` **/

troikaDefine(
`+i+`
)`],{type:"application/javascript"}));try{importScripts(o)}catch(a){console.error(a)}return URL.revokeObjectURL(o),delete self.troikaDefine,s}self.addEventListener("message",function(n){var i=n.data,s=i.messageId,o=i.action,a=i.data;try{o==="registerModule"&&e(a,function(l){l instanceof Error?postMessage({messageId:s,success:!1,error:l.message}):postMessage({messageId:s,success:!0,result:{isCallable:typeof l=="function"}})}),o==="callModule"&&t(a,function(l,c){l instanceof Error?postMessage({messageId:s,success:!1,error:l.message}):postMessage({messageId:s,success:!0,result:l},c||void 0)})}catch(l){postMessage({messageId:s,success:!1,error:l.stack})}})}function Du(h){var e=function(){for(var t=[],r=arguments.length;r--;)t[r]=arguments[r];return e._getInitResult().then(function(n){if(typeof n=="function")return n.apply(void 0,t);throw new Error("Worker module function was called but `init` did not return a callable function")})};return e._getInitResult=function(){var t=h.dependencies,r=h.init;t=Array.isArray(t)?t.map(function(i){return i&&(i=i.onMainThread||i,i._getInitResult&&(i=i._getInitResult())),i}):[];var n=Promise.all(t).then(function(i){return r.apply(null,i)});return e._getInitResult=function(){return n},n},e}var To=function(){var h=!1;if(typeof window<"u"&&typeof window.document<"u")try{var e=new Worker(URL.createObjectURL(new Blob([""],{type:"application/javascript"})));e.terminate(),h=!0}catch(t){typeof process<"u",console.log("Troika createWorkerModule: web workers not allowed; falling back to main thread execution. Cause: ["+t.message+"]")}return To=function(){return h},h},Fu=0,Nu=0,sa=!1,vi=Object.create(null),xi=Object.create(null),aa=Object.create(null);function xn(h){if((!h||typeof h.init!="function")&&!sa)throw new Error("requires `options.init` function");var e=h.dependencies,t=h.init,r=h.getTransferables,n=h.workerId,i=Du(h);n==null&&(n="#default");var s="workerModule"+ ++Fu,o=h.name||s,a=null;e=e&&e.map(function(c){return typeof c=="function"&&!c.workerModuleData&&(sa=!0,c=xn({workerId:n,name:"<"+o+"> function dependency: "+c.name,init:`function(){return (
`+Mr(c)+`
)}`}),sa=!1),c&&c.workerModuleData&&(c=c.workerModuleData),c});function l(){for(var c=[],u=arguments.length;u--;)c[u]=arguments[u];if(!To())return i.apply(void 0,c);if(!a){a=bo(n,"registerModule",l.workerModuleData);var f=function(){a=null,xi[n].delete(f)};(xi[n]||(xi[n]=new Set)).add(f)}return a.then(function(d){var p=d.isCallable;if(p)return bo(n,"callModule",{id:s,args:c});throw new Error("Worker module function was called but `init` did not return a callable function")})}return l.workerModuleData={isWorkerModule:!0,id:s,name:o,dependencies:e,init:Mr(t),getTransferables:r&&Mr(r)},l.onMainThread=i,l}function wo(h){xi[h]&&xi[h].forEach(function(e){e()}),vi[h]&&(vi[h].terminate(),delete vi[h])}function Mr(h){var e=h.toString();return!/^function/.test(e)&&/^\w+\s*\(/.test(e)&&(e="function "+e),e}function Ou(h){var e=vi[h];if(!e){var t=Mr(Lu);e=vi[h]=new Worker(URL.createObjectURL(new Blob(["/** Worker Module Bootstrap: "+h.replace(/\*/g,"")+` **/

;(`+t+")()"],{type:"application/javascript"}))),e.onmessage=function(r){var n=r.data,i=n.messageId,s=aa[i];if(!s)throw new Error("WorkerModule response with empty or unknown messageId");delete aa[i],s(n)}}return e}function bo(h,e,t){return new Promise(function(r,n){var i=++Nu;aa[i]=function(s){s.success?r(s.result):n(new Error("Error in worker "+e+" call: "+s.error))},Ou(h).postMessage({messageId:i,action:e,data:t})})}function oa(){var h=(function(e){function t(O,N,M,C,U,B,L,W){var z=1-L;W.x=z*z*O+2*z*L*M+L*L*U,W.y=z*z*N+2*z*L*C+L*L*B}function r(O,N,M,C,U,B,L,W,z,V){var K=1-z;V.x=K*K*K*O+3*K*K*z*M+3*K*z*z*U+z*z*z*L,V.y=K*K*K*N+3*K*K*z*C+3*K*z*z*B+z*z*z*W}function n(O,N){for(var M=/([MLQCZ])([^MLQCZ]*)/g,C,U,B,L,W;C=M.exec(O);){var z=C[2].replace(/^\s*|\s*$/g,"").split(/[,\s]+/).map(function(V){return parseFloat(V)});switch(C[1]){case"M":L=U=z[0],W=B=z[1];break;case"L":(z[0]!==L||z[1]!==W)&&N("L",L,W,L=z[0],W=z[1]);break;case"Q":{N("Q",L,W,L=z[2],W=z[3],z[0],z[1]);break}case"C":{N("C",L,W,L=z[4],W=z[5],z[0],z[1],z[2],z[3]);break}case"Z":(L!==U||W!==B)&&N("L",L,W,U,B);break}}}function i(O,N,M){M===void 0&&(M=16);var C={x:0,y:0};n(O,function(U,B,L,W,z,V,K,ne,Z){switch(U){case"L":N(B,L,W,z);break;case"Q":{for(var Y=B,fe=L,he=1;he<M;he++)t(B,L,V,K,W,z,he/(M-1),C),N(Y,fe,C.x,C.y),Y=C.x,fe=C.y;break}case"C":{for(var te=B,re=L,se=1;se<M;se++)r(B,L,V,K,ne,Z,W,z,se/(M-1),C),N(te,re,C.x,C.y),te=C.x,re=C.y;break}}})}var s="precision highp float;attribute vec2 aUV;varying vec2 vUV;void main(){vUV=aUV;gl_Position=vec4(mix(vec2(-1.0),vec2(1.0),aUV),0.0,1.0);}",o="precision highp float;uniform sampler2D tex;varying vec2 vUV;void main(){gl_FragColor=texture2D(tex,vUV);}",a=new WeakMap,l={premultipliedAlpha:!1,preserveDrawingBuffer:!0,antialias:!1,depth:!1};function c(O,N){var M=O.getContext?O.getContext("webgl",l):O,C=a.get(M);if(!C){let K=function(te){var re=B[te];if(!re&&(re=B[te]=M.getExtension(te),!re))throw new Error(te+" not supported");return re},ne=function(te,re){var se=M.createShader(re);return M.shaderSource(se,te),M.compileShader(se),se},Z=function(te,re,se,X){if(!L[te]){var ae={},ee={},H=M.createProgram();M.attachShader(H,ne(re,M.VERTEX_SHADER)),M.attachShader(H,ne(se,M.FRAGMENT_SHADER)),M.linkProgram(H),L[te]={program:H,transaction:function(ie){M.useProgram(H),ie({setUniform:function(Q,we){for(var de=[],le=arguments.length-2;le-- >0;)de[le]=arguments[le+2];var ge=ee[we]||(ee[we]=M.getUniformLocation(H,we));M["uniform"+Q].apply(M,[ge].concat(de))},setAttribute:function(Q,we,de,le,ge){var De=ae[Q];De||(De=ae[Q]={buf:M.createBuffer(),loc:M.getAttribLocation(H,Q),data:null}),M.bindBuffer(M.ARRAY_BUFFER,De.buf),M.vertexAttribPointer(De.loc,we,M.FLOAT,!1,0,0),M.enableVertexAttribArray(De.loc),U?M.vertexAttribDivisor(De.loc,le):K("ANGLE_instanced_arrays").vertexAttribDivisorANGLE(De.loc,le),ge!==De.data&&(M.bufferData(M.ARRAY_BUFFER,ge,de),De.data=ge)}})}}}L[te].transaction(X)},Y=function(te,re){z++;try{M.activeTexture(M.TEXTURE0+z);var se=W[te];se||(se=W[te]=M.createTexture(),M.bindTexture(M.TEXTURE_2D,se),M.texParameteri(M.TEXTURE_2D,M.TEXTURE_MIN_FILTER,M.NEAREST),M.texParameteri(M.TEXTURE_2D,M.TEXTURE_MAG_FILTER,M.NEAREST)),M.bindTexture(M.TEXTURE_2D,se),re(se,z)}finally{z--}},fe=function(te,re,se){var X=M.createFramebuffer();V.push(X),M.bindFramebuffer(M.FRAMEBUFFER,X),M.activeTexture(M.TEXTURE0+re),M.bindTexture(M.TEXTURE_2D,te),M.framebufferTexture2D(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,te,0);try{se(X)}finally{M.deleteFramebuffer(X),M.bindFramebuffer(M.FRAMEBUFFER,V[--V.length-1]||null)}},he=function(){B={},L={},W={},z=-1,V.length=0};var U=typeof WebGL2RenderingContext<"u"&&M instanceof WebGL2RenderingContext,B={},L={},W={},z=-1,V=[];M.canvas.addEventListener("webglcontextlost",function(te){he(),te.preventDefault()},!1),a.set(M,C={gl:M,isWebGL2:U,getExtension:K,withProgram:Z,withTexture:Y,withTextureFramebuffer:fe,handleContextLoss:he})}N(C)}function u(O,N,M,C,U,B,L,W){L===void 0&&(L=15),W===void 0&&(W=null),c(O,function(z){var V=z.gl,K=z.withProgram,ne=z.withTexture;ne("copy",function(Z,Y){V.texImage2D(V.TEXTURE_2D,0,V.RGBA,U,B,0,V.RGBA,V.UNSIGNED_BYTE,N),K("copy",s,o,function(fe){var he=fe.setUniform,te=fe.setAttribute;te("aUV",2,V.STATIC_DRAW,0,new Float32Array([0,0,2,0,0,2])),he("1i","image",Y),V.bindFramebuffer(V.FRAMEBUFFER,W||null),V.disable(V.BLEND),V.colorMask(L&8,L&4,L&2,L&1),V.viewport(M,C,U,B),V.scissor(M,C,U,B),V.drawArrays(V.TRIANGLES,0,3)})})})}function f(O,N,M){var C=O.width,U=O.height;c(O,function(B){var L=B.gl,W=new Uint8Array(C*U*4);L.readPixels(0,0,C,U,L.RGBA,L.UNSIGNED_BYTE,W),O.width=N,O.height=M,u(L,W,0,0,C,U)})}var d=Object.freeze({__proto__:null,withWebGLContext:c,renderImageData:u,resizeWebGLCanvasWithoutClearing:f});function p(O,N,M,C,U,B){B===void 0&&(B=1);var L=new Uint8Array(O*N),W=C[2]-C[0],z=C[3]-C[1],V=[];i(M,function(te,re,se,X){V.push({x1:te,y1:re,x2:se,y2:X,minX:Math.min(te,se),minY:Math.min(re,X),maxX:Math.max(te,se),maxY:Math.max(re,X)})}),V.sort(function(te,re){return te.maxX-re.maxX});for(var K=0;K<O;K++)for(var ne=0;ne<N;ne++){var Z=fe(C[0]+W*(K+.5)/O,C[1]+z*(ne+.5)/N),Y=Math.pow(1-Math.abs(Z)/U,B)/2;Z<0&&(Y=1-Y),Y=Math.max(0,Math.min(255,Math.round(Y*255))),L[ne*O+K]=Y}return L;function fe(te,re){for(var se=1/0,X=1/0,ae=V.length;ae--;){var ee=V[ae];if(ee.maxX+X<=te)break;if(te+X>ee.minX&&re-X<ee.maxY&&re+X>ee.minY){var H=_(te,re,ee.x1,ee.y1,ee.x2,ee.y2);H<se&&(se=H,X=Math.sqrt(se))}}return he(te,re)&&(X=-X),X}function he(te,re){for(var se=0,X=V.length;X--;){var ae=V[X];if(ae.maxX<=te)break;var ee=ae.y1>re!=ae.y2>re&&te<(ae.x2-ae.x1)*(re-ae.y1)/(ae.y2-ae.y1)+ae.x1;ee&&(se+=ae.y1<ae.y2?1:-1)}return se!==0}}function m(O,N,M,C,U,B,L,W,z,V){B===void 0&&(B=1),W===void 0&&(W=0),z===void 0&&(z=0),V===void 0&&(V=0),g(O,N,M,C,U,B,L,null,W,z,V)}function g(O,N,M,C,U,B,L,W,z,V,K){B===void 0&&(B=1),z===void 0&&(z=0),V===void 0&&(V=0),K===void 0&&(K=0);for(var ne=p(O,N,M,C,U,B),Z=new Uint8Array(ne.length*4),Y=0;Y<ne.length;Y++)Z[Y*4+K]=ne[Y];u(L,Z,z,V,O,N,1<<3-K,W)}function _(O,N,M,C,U,B){var L=U-M,W=B-C,z=L*L+W*W,V=z?Math.max(0,Math.min(1,((O-M)*L+(N-C)*W)/z)):0,K=O-(M+V*L),ne=N-(C+V*W);return K*K+ne*ne}var v=Object.freeze({__proto__:null,generate:p,generateIntoCanvas:m,generateIntoFramebuffer:g}),S="precision highp float;uniform vec4 uGlyphBounds;attribute vec2 aUV;attribute vec4 aLineSegment;varying vec4 vLineSegment;varying vec2 vGlyphXY;void main(){vLineSegment=aLineSegment;vGlyphXY=mix(uGlyphBounds.xy,uGlyphBounds.zw,aUV);gl_Position=vec4(mix(vec2(-1.0),vec2(1.0),aUV),0.0,1.0);}",x="precision highp float;uniform vec4 uGlyphBounds;uniform float uMaxDistance;uniform float uExponent;varying vec4 vLineSegment;varying vec2 vGlyphXY;float absDistToSegment(vec2 point,vec2 lineA,vec2 lineB){vec2 lineDir=lineB-lineA;float lenSq=dot(lineDir,lineDir);float t=lenSq==0.0 ? 0.0 : clamp(dot(point-lineA,lineDir)/lenSq,0.0,1.0);vec2 linePt=lineA+t*lineDir;return distance(point,linePt);}void main(){vec4 seg=vLineSegment;vec2 p=vGlyphXY;float dist=absDistToSegment(p,seg.xy,seg.zw);float val=pow(1.0-clamp(dist/uMaxDistance,0.0,1.0),uExponent)*0.5;bool crossing=(seg.y>p.y!=seg.w>p.y)&&(p.x<(seg.z-seg.x)*(p.y-seg.y)/(seg.w-seg.y)+seg.x);bool crossingUp=crossing&&vLineSegment.y<vLineSegment.w;gl_FragColor=vec4(crossingUp ? 1.0/255.0 : 0.0,crossing&&!crossingUp ? 1.0/255.0 : 0.0,0.0,val);}",b="precision highp float;uniform sampler2D tex;varying vec2 vUV;void main(){vec4 color=texture2D(tex,vUV);bool inside=color.r!=color.g;float val=inside ? 1.0-color.a : color.a;gl_FragColor=vec4(val);}",A=new Float32Array([0,0,2,0,0,2]),w=null,y=!1,R={},D=new WeakMap;function G(O){if(!y&&!I(O))throw new Error("WebGL generation not supported")}function T(O,N,M,C,U,B,L){if(B===void 0&&(B=1),L===void 0&&(L=null),!L&&(L=w,!L)){var W=typeof OffscreenCanvas=="function"?new OffscreenCanvas(1,1):typeof document<"u"?document.createElement("canvas"):null;if(!W)throw new Error("OffscreenCanvas or DOM canvas not supported");L=w=W.getContext("webgl",{depth:!1})}G(L);var z=new Uint8Array(O*N*4);c(L,function(Z){var Y=Z.gl,fe=Z.withTexture,he=Z.withTextureFramebuffer;fe("readable",function(te,re){Y.texImage2D(Y.TEXTURE_2D,0,Y.RGBA,O,N,0,Y.RGBA,Y.UNSIGNED_BYTE,null),he(te,re,function(se){E(O,N,M,C,U,B,Y,se,0,0,0),Y.readPixels(0,0,O,N,Y.RGBA,Y.UNSIGNED_BYTE,z)})})});for(var V=new Uint8Array(O*N),K=0,ne=0;K<z.length;K+=4)V[ne++]=z[K];return V}function P(O,N,M,C,U,B,L,W,z,V){B===void 0&&(B=1),W===void 0&&(W=0),z===void 0&&(z=0),V===void 0&&(V=0),E(O,N,M,C,U,B,L,null,W,z,V)}function E(O,N,M,C,U,B,L,W,z,V,K){B===void 0&&(B=1),z===void 0&&(z=0),V===void 0&&(V=0),K===void 0&&(K=0),G(L);var ne=[];i(M,function(Z,Y,fe,he){ne.push(Z,Y,fe,he)}),ne=new Float32Array(ne),c(L,function(Z){var Y=Z.gl,fe=Z.isWebGL2,he=Z.getExtension,te=Z.withProgram,re=Z.withTexture,se=Z.withTextureFramebuffer,X=Z.handleContextLoss;if(re("rawDistances",function(ae,ee){(O!==ae._lastWidth||N!==ae._lastHeight)&&Y.texImage2D(Y.TEXTURE_2D,0,Y.RGBA,ae._lastWidth=O,ae._lastHeight=N,0,Y.RGBA,Y.UNSIGNED_BYTE,null),te("main",S,x,function(H){var _e=H.setAttribute,ie=H.setUniform,ce=!fe&&he("ANGLE_instanced_arrays"),Q=!fe&&he("EXT_blend_minmax");_e("aUV",2,Y.STATIC_DRAW,0,A),_e("aLineSegment",4,Y.DYNAMIC_DRAW,1,ne),ie.apply(void 0,["4f","uGlyphBounds"].concat(C)),ie("1f","uMaxDistance",U),ie("1f","uExponent",B),se(ae,ee,function(we){Y.enable(Y.BLEND),Y.colorMask(!0,!0,!0,!0),Y.viewport(0,0,O,N),Y.scissor(0,0,O,N),Y.blendFunc(Y.ONE,Y.ONE),Y.blendEquationSeparate(Y.FUNC_ADD,fe?Y.MAX:Q.MAX_EXT),Y.clear(Y.COLOR_BUFFER_BIT),fe?Y.drawArraysInstanced(Y.TRIANGLES,0,3,ne.length/4):ce.drawArraysInstancedANGLE(Y.TRIANGLES,0,3,ne.length/4)})}),te("post",s,b,function(H){H.setAttribute("aUV",2,Y.STATIC_DRAW,0,A),H.setUniform("1i","tex",ee),Y.bindFramebuffer(Y.FRAMEBUFFER,W),Y.disable(Y.BLEND),Y.colorMask(K===0,K===1,K===2,K===3),Y.viewport(z,V,O,N),Y.scissor(z,V,O,N),Y.drawArrays(Y.TRIANGLES,0,3)})}),Y.isContextLost())throw X(),new Error("webgl context lost")})}function I(O){var N=!O||O===w?R:O.canvas||O,M=D.get(N);if(M===void 0){y=!0;var C=null;try{var U=[97,106,97,61,99,137,118,80,80,118,137,99,61,97,106,97],B=T(4,4,"M8,8L16,8L24,24L16,24Z",[0,0,32,32],24,1,O);M=B&&U.length===B.length&&B.every(function(L,W){return L===U[W]}),M||(C="bad trial run results",console.info(U,B))}catch(L){M=!1,C=L.message}C&&console.warn("WebGL SDF generation not supported:",C),y=!1,D.set(N,M)}return M}var F=Object.freeze({__proto__:null,generate:T,generateIntoCanvas:P,generateIntoFramebuffer:E,isSupported:I});function q(O,N,M,C,U,B){U===void 0&&(U=Math.max(C[2]-C[0],C[3]-C[1])/2),B===void 0&&(B=1);try{return T.apply(F,arguments)}catch(L){return console.info("WebGL SDF generation failed, falling back to JS",L),p.apply(v,arguments)}}function J(O,N,M,C,U,B,L,W,z,V){U===void 0&&(U=Math.max(C[2]-C[0],C[3]-C[1])/2),B===void 0&&(B=1),W===void 0&&(W=0),z===void 0&&(z=0),V===void 0&&(V=0);try{return P.apply(F,arguments)}catch(K){return console.info("WebGL SDF generation failed, falling back to JS",K),m.apply(v,arguments)}}return e.forEachPathCommand=n,e.generate=q,e.generateIntoCanvas=J,e.javascript=v,e.pathToLineSegments=i,e.webgl=F,e.webglUtils=d,Object.defineProperty(e,"__esModule",{value:!0}),e})({});return h}function Eo(){var h=(function(e){var t={R:"13k,1a,2,3,3,2+1j,ch+16,a+1,5+2,2+n,5,a,4,6+16,4+3,h+1b,4mo,179q,2+9,2+11,2i9+7y,2+68,4,3+4,5+13,4+3,2+4k,3+29,8+cf,1t+7z,w+17,3+3m,1t+3z,16o1+5r,8+30,8+mc,29+1r,29+4v,75+73",EN:"1c+9,3d+1,6,187+9,513,4+5,7+9,sf+j,175h+9,qw+q,161f+1d,4xt+a,25i+9",ES:"17,2,6dp+1,f+1,av,16vr,mx+1,4o,2",ET:"z+2,3h+3,b+1,ym,3e+1,2o,p4+1,8,6u,7c,g6,1wc,1n9+4,30+1b,2n,6d,qhx+1,h0m,a+1,49+2,63+1,4+1,6bb+3,12jj",AN:"16o+5,2j+9,2+1,35,ed,1ff2+9,87+u",CS:"18,2+1,b,2u,12k,55v,l,17v0,2,3,53,2+1,b",B:"a,3,f+2,2v,690",S:"9,2,k",WS:"c,k,4f4,1vk+a,u,1j,335",ON:"x+1,4+4,h+5,r+5,r+3,z,5+3,2+1,2+1,5,2+2,3+4,o,w,ci+1,8+d,3+d,6+8,2+g,39+1,9,6+1,2,33,b8,3+1,3c+1,7+1,5r,b,7h+3,sa+5,2,3i+6,jg+3,ur+9,2v,ij+1,9g+9,7+a,8m,4+1,49+x,14u,2+2,c+2,e+2,e+2,e+1,i+n,e+e,2+p,u+2,e+2,36+1,2+3,2+1,b,2+2,6+5,2,2,2,h+1,5+4,6+3,3+f,16+2,5+3l,3+81,1y+p,2+40,q+a,m+13,2r+ch,2+9e,75+hf,3+v,2+2w,6e+5,f+6,75+2a,1a+p,2+2g,d+5x,r+b,6+3,4+o,g,6+1,6+2,2k+1,4,2j,5h+z,1m+1,1e+f,t+2,1f+e,d+3,4o+3,2s+1,w,535+1r,h3l+1i,93+2,2s,b+1,3l+x,2v,4g+3,21+3,kz+1,g5v+1,5a,j+9,n+v,2,3,2+8,2+1,3+2,2,3,46+1,4+4,h+5,r+5,r+a,3h+2,4+6,b+4,78,1r+24,4+c,4,1hb,ey+6,103+j,16j+c,1ux+7,5+g,fsh,jdq+1t,4,57+2e,p1,1m,1m,1m,1m,4kt+1,7j+17,5+2r,d+e,3+e,2+e,2+10,m+4,w,1n+5,1q,4z+5,4b+rb,9+c,4+c,4+37,d+2g,8+b,l+b,5+1j,9+9,7+13,9+t,3+1,27+3c,2+29,2+3q,d+d,3+4,4+2,6+6,a+o,8+6,a+2,e+6,16+42,2+1i",BN:"0+8,6+d,2s+5,2+p,e,4m9,1kt+2,2b+5,5+5,17q9+v,7k,6p+8,6+1,119d+3,440+7,96s+1,1ekf+1,1ekf+1,1ekf+1,1ekf+1,1ekf+1,1ekf+1,1ekf+1,1ekf+1,1ekf+1,1ekf+1,1ekf+1,1ekf+75,6p+2rz,1ben+1,1ekf+1,1ekf+1",NSM:"lc+33,7o+6,7c+18,2,2+1,2+1,2,21+a,1d+k,h,2u+6,3+5,3+1,2+3,10,v+q,2k+a,1n+8,a,p+3,2+8,2+2,2+4,18+2,3c+e,2+v,1k,2,5+7,5,4+6,b+1,u,1n,5+3,9,l+1,r,3+1,1m,5+1,5+1,3+2,4,v+1,4,c+1,1m,5+4,2+1,5,l+1,n+5,2,1n,3,2+3,9,8+1,c+1,v,1q,d,1f,4,1m+2,6+2,2+3,8+1,c+1,u,1n,g+1,l+1,t+1,1m+1,5+3,9,l+1,u,21,8+2,2,2j,3+6,d+7,2r,3+8,c+5,23+1,s,2,2,1k+d,2+4,2+1,6+a,2+z,a,2v+3,2+5,2+1,3+1,q+1,5+2,h+3,e,3+1,7,g,jk+2,qb+2,u+2,u+1,v+1,1t+1,2+6,9,3+a,a,1a+2,3c+1,z,3b+2,5+1,a,7+2,64+1,3,1n,2+6,2,2,3+7,7+9,3,1d+g,1s+3,1d,2+4,2,6,15+8,d+1,x+3,3+1,2+2,1l,2+1,4,2+2,1n+7,3+1,49+2,2+c,2+6,5,7,4+1,5j+1l,2+4,k1+w,2db+2,3y,2p+v,ff+3,30+1,n9x+3,2+9,x+1,29+1,7l,4,5,q+1,6,48+1,r+h,e,13+7,q+a,1b+2,1d,3+3,3+1,14,1w+5,3+1,3+1,d,9,1c,1g,2+2,3+1,6+1,2,17+1,9,6n,3,5,fn5,ki+f,h+f,r2,6b,46+4,1af+2,2+1,6+3,15+2,5,4m+1,fy+3,as+1,4a+a,4x,1j+e,1l+2,1e+3,3+1,1y+2,11+4,2+7,1r,d+1,1h+8,b+3,3,2o+2,3,2+1,7,4h,4+7,m+1,1m+1,4,12+6,4+4,5g+7,3+2,2,o,2d+5,2,5+1,2+1,6n+3,7+1,2+1,s+1,2e+7,3,2+1,2z,2,3+5,2,2u+2,3+3,2+4,78+8,2+1,75+1,2,5,41+3,3+1,5,x+5,3+1,15+5,3+3,9,a+5,3+2,1b+c,2+1,bb+6,2+5,2d+l,3+6,2+1,2+1,3f+5,4,2+1,2+6,2,21+1,4,2,9o+1,f0c+4,1o+6,t5,1s+3,2a,f5l+1,43t+2,i+7,3+6,v+3,45+2,1j0+1i,5+1d,9,f,n+4,2+e,11t+6,2+g,3+6,2+1,2+4,7a+6,c6+3,15t+6,32+6,gzhy+6n",AL:"16w,3,2,e+1b,z+2,2+2s,g+1,8+1,b+m,2+t,s+2i,c+e,4h+f,1d+1e,1bwe+dp,3+3z,x+c,2+1,35+3y,2rm+z,5+7,b+5,dt+l,c+u,17nl+27,1t+27,4x+6n,3+d",LRO:"6ct",RLO:"6cu",LRE:"6cq",RLE:"6cr",PDF:"6cs",LRI:"6ee",RLI:"6ef",FSI:"6eg",PDI:"6eh"},r={},n={};r.L=1,n[1]="L",Object.keys(t).forEach(function(X,ae){r[X]=1<<ae+1,n[r[X]]=X}),Object.freeze(r);var i=r.LRI|r.RLI|r.FSI,s=r.L|r.R|r.AL,o=r.B|r.S|r.WS|r.ON|r.FSI|r.LRI|r.RLI|r.PDI,a=r.BN|r.RLE|r.LRE|r.RLO|r.LRO|r.PDF,l=r.S|r.WS|r.B|i|r.PDI|a,c=null;function u(){if(!c){c=new Map;var X=0;for(var ae in t)if(t.hasOwnProperty(ae))for(var ee=t[ae],H="",_e=void 0,ie=!1,ce=0,Q=0;Q<=ee.length+1;Q+=1){var we=ee[Q];if(we!==","&&Q!==ee.length)we==="+"?(ie=!0,ce=X=ce+parseInt(H,36),H=""):H+=we;else{ie?_e=X+parseInt(H,36):(ce=X=ce+parseInt(H,36),_e=X),ie=!1,H="",ce=_e;for(var de=X;de<_e+1;de+=1)c.set(de,r[ae])}}}}function f(X){return u(),c.get(X.codePointAt(0))||r.L}function d(X){return n[f(X)]}var p={pairs:"14>1,1e>2,u>2,2wt>1,1>1,1ge>1,1wp>1,1j>1,f>1,hm>1,1>1,u>1,u6>1,1>1,+5,28>1,w>1,1>1,+3,b8>1,1>1,+3,1>3,-1>-1,3>1,1>1,+2,1s>1,1>1,x>1,th>1,1>1,+2,db>1,1>1,+3,3>1,1>1,+2,14qm>1,1>1,+1,4q>1,1e>2,u>2,2>1,+1",canonical:"6f1>-6dx,6dy>-6dx,6ec>-6ed,6ee>-6ed,6ww>2jj,-2ji>2jj,14r4>-1e7l,1e7m>-1e7l,1e7m>-1e5c,1e5d>-1e5b,1e5c>-14qx,14qy>-14qx,14vn>-1ecg,1ech>-1ecg,1edu>-1ecg,1eci>-1ecg,1eda>-1ecg,1eci>-1ecg,1eci>-168q,168r>-168q,168s>-14ye,14yf>-14ye"};function m(X,ae){var ee=36,H=0,_e=new Map,ie=ae&&new Map,ce;return X.split(",").forEach(function Q(we){if(we.indexOf("+")!==-1)for(var de=+we;de--;)Q(ce);else{ce=we;var le=we.split(">"),ge=le[0],De=le[1];ge=String.fromCodePoint(H+=parseInt(ge,ee)),De=String.fromCodePoint(H+=parseInt(De,ee)),_e.set(ge,De),ae&&ie.set(De,ge)}}),{map:_e,reverseMap:ie}}var g,_,v;function S(){if(!g){var X=m(p.pairs,!0),ae=X.map,ee=X.reverseMap;g=ae,_=ee,v=m(p.canonical,!1).map}}function x(X){return S(),g.get(X)||null}function b(X){return S(),_.get(X)||null}function A(X){return S(),v.get(X)||null}var w=r.L,y=r.R,R=r.EN,D=r.ES,G=r.ET,T=r.AN,P=r.CS,E=r.B,I=r.S,F=r.ON,q=r.BN,J=r.NSM,O=r.AL,N=r.LRO,M=r.RLO,C=r.LRE,U=r.RLE,B=r.PDF,L=r.LRI,W=r.RLI,z=r.FSI,V=r.PDI;function K(X,ae){for(var ee=125,H=new Uint32Array(X.length),_e=0;_e<X.length;_e++)H[_e]=f(X[_e]);var ie=new Map;function ce(ht,bt){var ut=H[ht];H[ht]=bt,ie.set(ut,ie.get(ut)-1),ut&o&&ie.set(o,ie.get(o)-1),ie.set(bt,(ie.get(bt)||0)+1),bt&o&&ie.set(o,(ie.get(o)||0)+1)}for(var Q=new Uint8Array(X.length),we=new Map,de=[],le=null,ge=0;ge<X.length;ge++)le||de.push(le={start:ge,end:X.length-1,level:ae==="rtl"?1:ae==="ltr"?0:Fa(ge,!1)}),H[ge]&E&&(le.end=ge,le=null);for(var De=U|C|M|N|i|V|B|E,Be=function(ht){return ht+(ht&1?1:2)},Ye=function(ht){return ht+(ht&1?2:1)},Ve=0;Ve<de.length;Ve++){le=de[Ve];var Se=[{_level:le.level,_override:0,_isolate:0}],j=void 0,ye=0,pe=0,Ee=0;ie.clear();for(var be=le.start;be<=le.end;be++){var Ie=H[be];if(j=Se[Se.length-1],ie.set(Ie,(ie.get(Ie)||0)+1),Ie&o&&ie.set(o,(ie.get(o)||0)+1),Ie&De)if(Ie&(U|C)){Q[be]=j._level;var Pe=(Ie===U?Ye:Be)(j._level);Pe<=ee&&!ye&&!pe?Se.push({_level:Pe,_override:0,_isolate:0}):ye||pe++}else if(Ie&(M|N)){Q[be]=j._level;var Ot=(Ie===M?Ye:Be)(j._level);Ot<=ee&&!ye&&!pe?Se.push({_level:Ot,_override:Ie&M?y:w,_isolate:0}):ye||pe++}else if(Ie&i){Ie&z&&(Ie=Fa(be+1,!0)===1?W:L),Q[be]=j._level,j._override&&ce(be,j._override);var ke=(Ie===W?Ye:Be)(j._level);ke<=ee&&ye===0&&pe===0?(Ee++,Se.push({_level:ke,_override:0,_isolate:1,_isolInitIndex:be})):ye++}else if(Ie&V){if(ye>0)ye--;else if(Ee>0){for(pe=0;!Se[Se.length-1]._isolate;)Se.pop();var pt=Se[Se.length-1]._isolInitIndex;pt!=null&&(we.set(pt,be),we.set(be,pt)),Se.pop(),Ee--}j=Se[Se.length-1],Q[be]=j._level,j._override&&ce(be,j._override)}else Ie&B?(ye===0&&(pe>0?pe--:!j._isolate&&Se.length>1&&(Se.pop(),j=Se[Se.length-1])),Q[be]=j._level):Ie&E&&(Q[be]=le.level);else Q[be]=j._level,j._override&&Ie!==q&&ce(be,j._override)}for(var ze=[],je=null,at=le.start;at<=le.end;at++){var Bt=H[at];if(!(Bt&a)){var qe=Q[at],Re=Bt&i,Te=Bt===V;je&&qe===je._level?(je._end=at,je._endsWithIsolInit=Re):ze.push(je={_start:at,_end:at,_level:qe,_startsWithPDI:Te,_endsWithIsolInit:Re})}}for(var Ae=[],Ge=0;Ge<ze.length;Ge++){var Fe=ze[Ge];if(!Fe._startsWithPDI||Fe._startsWithPDI&&!we.has(Fe._start)){for(var Me=[je=Fe],Ze=void 0;je&&je._endsWithIsolInit&&(Ze=we.get(je._end))!=null;)for(var He=Ge+1;He<ze.length;He++)if(ze[He]._start===Ze){Me.push(je=ze[He]);break}for(var Ne=[],We=0;We<Me.length;We++)for(var ot=Me[We],It=ot._start;It<=ot._end;It++)Ne.push(It);for(var kt=Q[Ne[0]],dn=le.level,zt=Ne[0]-1;zt>=0;zt--)if(!(H[zt]&a)){dn=Q[zt];break}var $t=Ne[Ne.length-1],Pt=Q[$t],bn=le.level;if(!(H[$t]&i)){for(var bi=$t+1;bi<=le.end;bi++)if(!(H[bi]&a)){bn=Q[bi];break}}Ae.push({_seqIndices:Ne,_sosType:Math.max(dn,kt)%2?y:w,_eosType:Math.max(bn,Pt)%2?y:w})}}for(var Lr=0;Lr<Ae.length;Lr++){var Dr=Ae[Lr],oe=Dr._seqIndices,Yn=Dr._sosType,Qo=Dr._eosType,Tn=Q[oe[0]]&1?y:w;if(ie.get(J))for(var Ti=0;Ti<oe.length;Ti++){var va=oe[Ti];if(H[va]&J){for(var Fr=Yn,wi=Ti-1;wi>=0;wi--)if(!(H[oe[wi]]&a)){Fr=H[oe[wi]];break}ce(va,Fr&(i|V)?F:Fr)}}if(ie.get(R))for(var Ei=0;Ei<oe.length;Ei++){var xa=oe[Ei];if(H[xa]&R)for(var Ai=Ei-1;Ai>=-1;Ai--){var ya=Ai===-1?Yn:H[oe[Ai]];if(ya&s){ya===O&&ce(xa,T);break}}}if(ie.get(O))for(var Nr=0;Nr<oe.length;Nr++){var Sa=oe[Nr];H[Sa]&O&&ce(Sa,y)}if(ie.get(D)||ie.get(P))for(var qn=1;qn<oe.length-1;qn++){var Or=oe[qn];if(H[Or]&(D|P)){for(var wn=0,Br=0,kr=qn-1;kr>=0&&(wn=H[oe[kr]],!!(wn&a));kr--);for(var zr=qn+1;zr<oe.length&&(Br=H[oe[zr]],!!(Br&a));zr++);wn===Br&&(H[Or]===D?wn===R:wn&(R|T))&&ce(Or,wn)}}if(ie.get(R))for(var Ut=0;Ut<oe.length;Ut++){var el=oe[Ut];if(H[el]&R){for(var Ci=Ut-1;Ci>=0&&H[oe[Ci]]&(G|a);Ci--)ce(oe[Ci],R);for(Ut++;Ut<oe.length&&H[oe[Ut]]&(G|a|R);Ut++)H[oe[Ut]]!==R&&ce(oe[Ut],R)}}if(ie.get(G)||ie.get(D)||ie.get(P))for(var Zn=0;Zn<oe.length;Zn++){var Ma=oe[Zn];if(H[Ma]&(G|D|P)){ce(Ma,F);for(var Ri=Zn-1;Ri>=0&&H[oe[Ri]]&a;Ri--)ce(oe[Ri],F);for(var Ii=Zn+1;Ii<oe.length&&H[oe[Ii]]&a;Ii++)ce(oe[Ii],F)}}if(ie.get(R))for(var Gr=0,ba=Yn;Gr<oe.length;Gr++){var Ta=oe[Gr],Vr=H[Ta];Vr&R?ba===w&&ce(Ta,w):Vr&s&&(ba=Vr)}if(ie.get(o)){var Jn=y|R|T,wa=Jn|w,Pi=[];{for(var En=[],An=0;An<oe.length;An++)if(H[oe[An]]&o){var Kn=X[oe[An]],Ea=void 0;if(x(Kn)!==null)if(En.length<63)En.push({char:Kn,seqIndex:An});else break;else if((Ea=b(Kn))!==null)for(var jn=En.length-1;jn>=0;jn--){var Hr=En[jn].char;if(Hr===Ea||Hr===b(A(Kn))||x(A(Hr))===Kn){Pi.push([En[jn].seqIndex,An]),En.length=jn;break}}}Pi.sort(function(ht,bt){return ht[0]-bt[0]})}for(var Wr=0;Wr<Pi.length;Wr++){for(var Aa=Pi[Wr],Ui=Aa[0],Xr=Aa[1],Ca=!1,Mt=0,Yr=Ui+1;Yr<Xr;Yr++){var Ra=oe[Yr];if(H[Ra]&wa){Ca=!0;var Ia=H[Ra]&Jn?y:w;if(Ia===Tn){Mt=Ia;break}}}if(Ca&&!Mt){Mt=Yn;for(var qr=Ui-1;qr>=0;qr--){var Pa=oe[qr];if(H[Pa]&wa){var Ua=H[Pa]&Jn?y:w;Ua!==Tn?Mt=Ua:Mt=Tn;break}}}if(Mt){if(H[oe[Ui]]=H[oe[Xr]]=Mt,Mt!==Tn){for(var $n=Ui+1;$n<oe.length;$n++)if(!(H[oe[$n]]&a)){f(X[oe[$n]])&J&&(H[oe[$n]]=Mt);break}}if(Mt!==Tn){for(var Qn=Xr+1;Qn<oe.length;Qn++)if(!(H[oe[Qn]]&a)){f(X[oe[Qn]])&J&&(H[oe[Qn]]=Mt);break}}}}for(var Qt=0;Qt<oe.length;Qt++)if(H[oe[Qt]]&o){for(var La=Qt,Zr=Qt,Jr=Yn,ei=Qt-1;ei>=0;ei--)if(H[oe[ei]]&a)La=ei;else{Jr=H[oe[ei]]&Jn?y:w;break}for(var Da=Qo,ti=Qt+1;ti<oe.length;ti++)if(H[oe[ti]]&(o|a))Zr=ti;else{Da=H[oe[ti]]&Jn?y:w;break}for(var Kr=La;Kr<=Zr;Kr++)H[oe[Kr]]=Jr===Da?Jr:Tn;Qt=Zr}}}for(var mt=le.start;mt<=le.end;mt++){var tl=Q[mt],Li=H[mt];if(tl&1?Li&(w|R|T)&&Q[mt]++:Li&y?Q[mt]++:Li&(T|R)&&(Q[mt]+=2),Li&a&&(Q[mt]=mt===0?le.level:Q[mt-1]),mt===le.end||f(X[mt])&(I|E))for(var Di=mt;Di>=0&&f(X[Di])&l;Di--)Q[Di]=le.level}}return{levels:Q,paragraphs:de};function Fa(ht,bt){for(var ut=ht;ut<X.length;ut++){var en=H[ut];if(en&(y|O))return 1;if(en&(E|w)||bt&&en===V)return 0;if(en&i){var Na=nl(ut);ut=Na===-1?X.length:Na}}return 0}function nl(ht){for(var bt=1,ut=ht+1;ut<X.length;ut++){var en=H[ut];if(en&E)break;if(en&V){if(--bt===0)return ut}else en&i&&bt++}return-1}}var ne="14>1,j>2,t>2,u>2,1a>g,2v3>1,1>1,1ge>1,1wd>1,b>1,1j>1,f>1,ai>3,-2>3,+1,8>1k0,-1jq>1y7,-1y6>1hf,-1he>1h6,-1h5>1ha,-1h8>1qi,-1pu>1,6>3u,-3s>7,6>1,1>1,f>1,1>1,+2,3>1,1>1,+13,4>1,1>1,6>1eo,-1ee>1,3>1mg,-1me>1mk,-1mj>1mi,-1mg>1mi,-1md>1,1>1,+2,1>10k,-103>1,1>1,4>1,5>1,1>1,+10,3>1,1>8,-7>8,+1,-6>7,+1,a>1,1>1,u>1,u6>1,1>1,+5,26>1,1>1,2>1,2>2,8>1,7>1,4>1,1>1,+5,b8>1,1>1,+3,1>3,-2>1,2>1,1>1,+2,c>1,3>1,1>1,+2,h>1,3>1,a>1,1>1,2>1,3>1,1>1,d>1,f>1,3>1,1a>1,1>1,6>1,7>1,13>1,k>1,1>1,+19,4>1,1>1,+2,2>1,1>1,+18,m>1,a>1,1>1,lk>1,1>1,4>1,2>1,f>1,3>1,1>1,+3,db>1,1>1,+3,3>1,1>1,+2,14qm>1,1>1,+1,6>1,4j>1,j>2,t>2,u>2,2>1,+1",Z;function Y(){if(!Z){var X=m(ne,!0),ae=X.map,ee=X.reverseMap;ee.forEach(function(H,_e){ae.set(_e,H)}),Z=ae}}function fe(X){return Y(),Z.get(X)||null}function he(X,ae,ee,H){var _e=X.length;ee=Math.max(0,ee==null?0:+ee),H=Math.min(_e-1,H==null?_e-1:+H);for(var ie=new Map,ce=ee;ce<=H;ce++)if(ae[ce]&1){var Q=fe(X[ce]);Q!==null&&ie.set(ce,Q)}return ie}function te(X,ae,ee,H){var _e=X.length;ee=Math.max(0,ee==null?0:+ee),H=Math.min(_e-1,H==null?_e-1:+H);var ie=[];return ae.paragraphs.forEach(function(ce){var Q=Math.max(ee,ce.start),we=Math.min(H,ce.end);if(Q<we){for(var de=ae.levels.slice(Q,we+1),le=we;le>=Q&&f(X[le])&l;le--)de[le]=ce.level;for(var ge=ce.level,De=1/0,Be=0;Be<de.length;Be++){var Ye=de[Be];Ye>ge&&(ge=Ye),Ye<De&&(De=Ye|1)}for(var Ve=ge;Ve>=De;Ve--)for(var Se=0;Se<de.length;Se++)if(de[Se]>=Ve){for(var j=Se;Se+1<de.length&&de[Se+1]>=Ve;)Se++;Se>j&&ie.push([j+Q,Se+Q])}}}),ie}function re(X,ae,ee,H){var _e=se(X,ae,ee,H),ie=[].concat(X);return _e.forEach(function(ce,Q){ie[Q]=(ae.levels[ce]&1?fe(X[ce]):null)||X[ce]}),ie.join("")}function se(X,ae,ee,H){for(var _e=te(X,ae,ee,H),ie=[],ce=0;ce<X.length;ce++)ie[ce]=ce;return _e.forEach(function(Q){for(var we=Q[0],de=Q[1],le=ie.slice(we,de+1),ge=le.length;ge--;)ie[de-ge]=le[ge]}),ie}return e.closingToOpeningBracket=b,e.getBidiCharType=f,e.getBidiCharTypeName=d,e.getCanonicalBracket=A,e.getEmbeddingLevels=K,e.getMirroredCharacter=fe,e.getMirroredCharactersMap=he,e.getReorderSegments=te,e.getReorderedIndices=se,e.getReorderedString=re,e.openingToClosingBracket=x,Object.defineProperty(e,"__esModule",{value:!0}),e})({});return h}var ca=/\bvoid\s+main\s*\(\s*\)\s*{/g;function la(h){let e=/^[ \t]*#include +<([\w\d./]+)>/gm;function t(r,n){let i=me[n];return i?la(i):r}return h.replace(e,t)}var tt=[];for(let h=0;h<256;h++)tt[h]=(h<16?"0":"")+h.toString(16);function Bu(){let h=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(tt[h&255]+tt[h>>8&255]+tt[h>>16&255]+tt[h>>24&255]+"-"+tt[e&255]+tt[e>>8&255]+"-"+tt[e>>16&15|64]+tt[e>>24&255]+"-"+tt[t&63|128]+tt[t>>8&255]+"-"+tt[t>>16&255]+tt[t>>24&255]+tt[r&255]+tt[r>>8&255]+tt[r>>16&255]+tt[r>>24&255]).toUpperCase()}var yn=Object.assign||function(){let h=arguments[0];for(let e=1,t=arguments.length;e<t;e++){let r=arguments[e];if(r)for(let n in r)Object.prototype.hasOwnProperty.call(r,n)&&(h[n]=r[n])}return h},ku=Date.now(),Ao=new WeakMap,Co=new Map,zu=1e10;function br(h,e){let t=Wu(e),r=Ao.get(h);if(r||Ao.set(h,r=Object.create(null)),r[t])return new r[t];let n=`_onBeforeCompile${t}`,i=function(l,c){h.onBeforeCompile.call(this,l,c);let u=this.customProgramCacheKey()+"|"+l.vertexShader+"|"+l.fragmentShader,f=Co[u];if(!f){let d=Gu(this,l,e,t);f=Co[u]=d}l.vertexShader=f.vertexShader,l.fragmentShader=f.fragmentShader,yn(l.uniforms,this.uniforms),e.timeUniform&&(l.uniforms[e.timeUniform]={get value(){return Date.now()-ku}}),this[n]&&this[n](l)},s=function(){return o(e.chained?h:h.clone())},o=function(l){let c=Object.create(l,a);return Object.defineProperty(c,"baseMaterial",{value:h}),Object.defineProperty(c,"id",{value:zu++}),c.uuid=Bu(),c.uniforms=yn({},l.uniforms,e.uniforms),c.defines=yn({},l.defines,e.defines),c.defines[`TROIKA_DERIVED_MATERIAL_${t}`]="",c.extensions=yn({},l.extensions,e.extensions),c._listeners=void 0,c},a={constructor:{value:s},isDerivedMaterial:{value:!0},type:{get:()=>h.type,set:l=>{h.type=l}},isDerivedFrom:{writable:!0,configurable:!0,value:function(l){let c=this.baseMaterial;return l===c||c.isDerivedMaterial&&c.isDerivedFrom(l)||!1}},customProgramCacheKey:{writable:!0,configurable:!0,value:function(){return h.customProgramCacheKey()+"|"+t}},onBeforeCompile:{get(){return i},set(l){this[n]=l}},copy:{writable:!0,configurable:!0,value:function(l){return h.copy.call(this,l),!h.isShaderMaterial&&!h.isDerivedMaterial&&(yn(this.extensions,l.extensions),yn(this.defines,l.defines),yn(this.uniforms,ta.clone(l.uniforms))),this}},clone:{writable:!0,configurable:!0,value:function(){let l=new h.constructor;return o(l).copy(this)}},getDepthMaterial:{writable:!0,configurable:!0,value:function(){let l=this._depthMaterial;return l||(l=this._depthMaterial=br(h.isDerivedMaterial?h.getDepthMaterial():new di({depthPacking:Js}),e),l.defines.IS_DEPTH_MATERIAL="",l.uniforms=this.uniforms),l}},getDistanceMaterial:{writable:!0,configurable:!0,value:function(){let l=this._distanceMaterial;return l||(l=this._distanceMaterial=br(h.isDerivedMaterial?h.getDistanceMaterial():new pi,e),l.defines.IS_DISTANCE_MATERIAL="",l.uniforms=this.uniforms),l}},dispose:{writable:!0,configurable:!0,value(){let{_depthMaterial:l,_distanceMaterial:c}=this;l&&l.dispose(),c&&c.dispose(),h.dispose.call(this)}}};return r[t]=s,new s}function Gu(h,{vertexShader:e,fragmentShader:t},r,n){let{vertexDefs:i,vertexMainIntro:s,vertexMainOutro:o,vertexTransform:a,fragmentDefs:l,fragmentMainIntro:c,fragmentMainOutro:u,fragmentColorTransform:f,customRewriter:d,timeUniform:p}=r;if(i=i||"",s=s||"",o=o||"",l=l||"",c=c||"",u=u||"",(a||d)&&(e=la(e)),(f||d)&&(t=t.replace(/^[ \t]*#include <((?:tonemapping|encodings|colorspace|fog|premultiplied_alpha|dithering)_fragment)>/gm,`
//!BEGIN_POST_CHUNK $1
$&
//!END_POST_CHUNK
`),t=la(t)),d){let m=d({vertexShader:e,fragmentShader:t});e=m.vertexShader,t=m.fragmentShader}if(f){let m=[];t=t.replace(/^\/\/!BEGIN_POST_CHUNK[^]+?^\/\/!END_POST_CHUNK/gm,g=>(m.push(g),"")),u=`${f}
${m.join(`
`)}
${u}`}if(p){let m=`
uniform float ${p};
`;i=m+i,l=m+l}return a&&(e=`vec3 troika_position_${n};
vec3 troika_normal_${n};
vec2 troika_uv_${n};
${e}
`,i=`${i}
void troikaVertexTransform${n}() {
  vec3 position = troika_position_${n};
  vec3 normal = troika_normal_${n};
  vec2 uv = troika_uv_${n};
  ${a}
  troika_position_${n} = position;
  troika_normal_${n} = normal;
  troika_uv_${n} = uv;
}
`,s=`
troika_position_${n} = vec3(position);
troika_normal_${n} = vec3(normal);
troika_uv_${n} = vec2(uv);
troikaVertexTransform${n}();
${s}
`,e=e.replace(/\b(position|normal|uv)\b/g,(m,g,_,v)=>/\battribute\s+vec[23]\s+$/.test(v.substr(0,_))?g:`troika_${g}_${n}`),h.map&&h.map.channel>0||(e=e.replace(/\bMAP_UV\b/g,`troika_uv_${n}`))),e=Ro(e,n,i,s,o),t=Ro(t,n,l,c,u),{vertexShader:e,fragmentShader:t}}function Ro(h,e,t,r,n){return(r||n||t)&&(h=h.replace(ca,`
${t}
void troikaOrigMain${e}() {`),h+=`
void main() {
  ${r}
  troikaOrigMain${e}();
  ${n}
}`),h}function Vu(h,e){return h==="uniforms"?void 0:typeof e=="function"?e.toString():e}var Hu=0,Io=new Map;function Wu(h){let e=JSON.stringify(h,Vu),t=Io.get(e);return t==null&&Io.set(e,t=++Hu),t}function Xu(){return typeof window>"u"&&(self.window=self),(function(h){var e={parse:function(n){var i=e._bin,s=new Uint8Array(n);if(i.readASCII(s,0,4)=="ttcf"){var o=4;i.readUshort(s,o),o+=2,i.readUshort(s,o),o+=2;var a=i.readUint(s,o);o+=4;for(var l=[],c=0;c<a;c++){var u=i.readUint(s,o);o+=4,l.push(e._readFont(s,u))}return l}return[e._readFont(s,0)]},_readFont:function(n,i){var s=e._bin,o=i;s.readFixed(n,i),i+=4;var a=s.readUshort(n,i);i+=2,s.readUshort(n,i),i+=2,s.readUshort(n,i),i+=2,s.readUshort(n,i),i+=2;for(var l=["cmap","head","hhea","maxp","hmtx","name","OS/2","post","loca","glyf","kern","CFF ","GDEF","GPOS","GSUB","SVG "],c={_data:n,_offset:o},u={},f=0;f<a;f++){var d=s.readASCII(n,i,4);i+=4,s.readUint(n,i),i+=4;var p=s.readUint(n,i);i+=4;var m=s.readUint(n,i);i+=4,u[d]={offset:p,length:m}}for(f=0;f<l.length;f++){var g=l[f];u[g]&&(c[g.trim()]=e[g.trim()].parse(n,u[g].offset,u[g].length,c))}return c},_tabOffset:function(n,i,s){for(var o=e._bin,a=o.readUshort(n,s+4),l=s+12,c=0;c<a;c++){var u=o.readASCII(n,l,4);l+=4,o.readUint(n,l),l+=4;var f=o.readUint(n,l);if(l+=4,o.readUint(n,l),l+=4,u==i)return f}return 0}};e._bin={readFixed:function(n,i){return(n[i]<<8|n[i+1])+(n[i+2]<<8|n[i+3])/65540},readF2dot14:function(n,i){return e._bin.readShort(n,i)/16384},readInt:function(n,i){return e._bin._view(n).getInt32(i)},readInt8:function(n,i){return e._bin._view(n).getInt8(i)},readShort:function(n,i){return e._bin._view(n).getInt16(i)},readUshort:function(n,i){return e._bin._view(n).getUint16(i)},readUshorts:function(n,i,s){for(var o=[],a=0;a<s;a++)o.push(e._bin.readUshort(n,i+2*a));return o},readUint:function(n,i){return e._bin._view(n).getUint32(i)},readUint64:function(n,i){return 4294967296*e._bin.readUint(n,i)+e._bin.readUint(n,i+4)},readASCII:function(n,i,s){for(var o="",a=0;a<s;a++)o+=String.fromCharCode(n[i+a]);return o},readUnicode:function(n,i,s){for(var o="",a=0;a<s;a++){var l=n[i++]<<8|n[i++];o+=String.fromCharCode(l)}return o},_tdec:typeof window<"u"&&window.TextDecoder?new window.TextDecoder:null,readUTF8:function(n,i,s){var o=e._bin._tdec;return o&&i==0&&s==n.length?o.decode(n):e._bin.readASCII(n,i,s)},readBytes:function(n,i,s){for(var o=[],a=0;a<s;a++)o.push(n[i+a]);return o},readASCIIArray:function(n,i,s){for(var o=[],a=0;a<s;a++)o.push(String.fromCharCode(n[i+a]));return o},_view:function(n){return n._dataView||(n._dataView=n.buffer?new DataView(n.buffer,n.byteOffset,n.byteLength):new DataView(new Uint8Array(n).buffer))}},e._lctf={},e._lctf.parse=function(n,i,s,o,a){var l=e._bin,c={},u=i;l.readFixed(n,i),i+=4;var f=l.readUshort(n,i);i+=2;var d=l.readUshort(n,i);i+=2;var p=l.readUshort(n,i);return i+=2,c.scriptList=e._lctf.readScriptList(n,u+f),c.featureList=e._lctf.readFeatureList(n,u+d),c.lookupList=e._lctf.readLookupList(n,u+p,a),c},e._lctf.readLookupList=function(n,i,s){var o=e._bin,a=i,l=[],c=o.readUshort(n,i);i+=2;for(var u=0;u<c;u++){var f=o.readUshort(n,i);i+=2;var d=e._lctf.readLookupTable(n,a+f,s);l.push(d)}return l},e._lctf.readLookupTable=function(n,i,s){var o=e._bin,a=i,l={tabs:[]};l.ltype=o.readUshort(n,i),i+=2,l.flag=o.readUshort(n,i),i+=2;var c=o.readUshort(n,i);i+=2;for(var u=l.ltype,f=0;f<c;f++){var d=o.readUshort(n,i);i+=2;var p=s(n,u,a+d,l);l.tabs.push(p)}return l},e._lctf.numOfOnes=function(n){for(var i=0,s=0;s<32;s++)(n>>>s&1)!=0&&i++;return i},e._lctf.readClassDef=function(n,i){var s=e._bin,o=[],a=s.readUshort(n,i);if(i+=2,a==1){var l=s.readUshort(n,i);i+=2;var c=s.readUshort(n,i);i+=2;for(var u=0;u<c;u++)o.push(l+u),o.push(l+u),o.push(s.readUshort(n,i)),i+=2}if(a==2){var f=s.readUshort(n,i);for(i+=2,u=0;u<f;u++)o.push(s.readUshort(n,i)),i+=2,o.push(s.readUshort(n,i)),i+=2,o.push(s.readUshort(n,i)),i+=2}return o},e._lctf.getInterval=function(n,i){for(var s=0;s<n.length;s+=3){var o=n[s],a=n[s+1];if(n[s+2],o<=i&&i<=a)return s}return-1},e._lctf.readCoverage=function(n,i){var s=e._bin,o={};o.fmt=s.readUshort(n,i),i+=2;var a=s.readUshort(n,i);return i+=2,o.fmt==1&&(o.tab=s.readUshorts(n,i,a)),o.fmt==2&&(o.tab=s.readUshorts(n,i,3*a)),o},e._lctf.coverageIndex=function(n,i){var s=n.tab;if(n.fmt==1)return s.indexOf(i);if(n.fmt==2){var o=e._lctf.getInterval(s,i);if(o!=-1)return s[o+2]+(i-s[o])}return-1},e._lctf.readFeatureList=function(n,i){var s=e._bin,o=i,a=[],l=s.readUshort(n,i);i+=2;for(var c=0;c<l;c++){var u=s.readASCII(n,i,4);i+=4;var f=s.readUshort(n,i);i+=2;var d=e._lctf.readFeatureTable(n,o+f);d.tag=u.trim(),a.push(d)}return a},e._lctf.readFeatureTable=function(n,i){var s=e._bin,o=i,a={},l=s.readUshort(n,i);i+=2,l>0&&(a.featureParams=o+l);var c=s.readUshort(n,i);i+=2,a.tab=[];for(var u=0;u<c;u++)a.tab.push(s.readUshort(n,i+2*u));return a},e._lctf.readScriptList=function(n,i){var s=e._bin,o=i,a={},l=s.readUshort(n,i);i+=2;for(var c=0;c<l;c++){var u=s.readASCII(n,i,4);i+=4;var f=s.readUshort(n,i);i+=2,a[u.trim()]=e._lctf.readScriptTable(n,o+f)}return a},e._lctf.readScriptTable=function(n,i){var s=e._bin,o=i,a={},l=s.readUshort(n,i);i+=2,l>0&&(a.default=e._lctf.readLangSysTable(n,o+l));var c=s.readUshort(n,i);i+=2;for(var u=0;u<c;u++){var f=s.readASCII(n,i,4);i+=4;var d=s.readUshort(n,i);i+=2,a[f.trim()]=e._lctf.readLangSysTable(n,o+d)}return a},e._lctf.readLangSysTable=function(n,i){var s=e._bin,o={};s.readUshort(n,i),i+=2,o.reqFeature=s.readUshort(n,i),i+=2;var a=s.readUshort(n,i);return i+=2,o.features=s.readUshorts(n,i,a),o},e.CFF={},e.CFF.parse=function(n,i,s){var o=e._bin;(n=new Uint8Array(n.buffer,i,s))[i=0],n[++i],n[++i],n[++i],i++;var a=[];i=e.CFF.readIndex(n,i,a);for(var l=[],c=0;c<a.length-1;c++)l.push(o.readASCII(n,i+a[c],a[c+1]-a[c]));i+=a[a.length-1];var u=[];i=e.CFF.readIndex(n,i,u);var f=[];for(c=0;c<u.length-1;c++)f.push(e.CFF.readDict(n,i+u[c],i+u[c+1]));i+=u[u.length-1];var d=f[0],p=[];i=e.CFF.readIndex(n,i,p);var m=[];for(c=0;c<p.length-1;c++)m.push(o.readASCII(n,i+p[c],p[c+1]-p[c]));if(i+=p[p.length-1],e.CFF.readSubrs(n,i,d),d.CharStrings){i=d.CharStrings,p=[],i=e.CFF.readIndex(n,i,p);var g=[];for(c=0;c<p.length-1;c++)g.push(o.readBytes(n,i+p[c],p[c+1]-p[c]));d.CharStrings=g}if(d.ROS){i=d.FDArray;var _=[];for(i=e.CFF.readIndex(n,i,_),d.FDArray=[],c=0;c<_.length-1;c++){var v=e.CFF.readDict(n,i+_[c],i+_[c+1]);e.CFF._readFDict(n,v,m),d.FDArray.push(v)}i+=_[_.length-1],i=d.FDSelect,d.FDSelect=[];var S=n[i];if(i++,S!=3)throw S;var x=o.readUshort(n,i);for(i+=2,c=0;c<x+1;c++)d.FDSelect.push(o.readUshort(n,i),n[i+2]),i+=3}return d.Encoding&&(d.Encoding=e.CFF.readEncoding(n,d.Encoding,d.CharStrings.length)),d.charset&&(d.charset=e.CFF.readCharset(n,d.charset,d.CharStrings.length)),e.CFF._readFDict(n,d,m),d},e.CFF._readFDict=function(n,i,s){var o;for(var a in i.Private&&(o=i.Private[1],i.Private=e.CFF.readDict(n,o,o+i.Private[0]),i.Private.Subrs&&e.CFF.readSubrs(n,o+i.Private.Subrs,i.Private)),i)["FamilyName","FontName","FullName","Notice","version","Copyright"].indexOf(a)!=-1&&(i[a]=s[i[a]-426+35])},e.CFF.readSubrs=function(n,i,s){var o=e._bin,a=[];i=e.CFF.readIndex(n,i,a);var l,c=a.length;l=c<1240?107:c<33900?1131:32768,s.Bias=l,s.Subrs=[];for(var u=0;u<a.length-1;u++)s.Subrs.push(o.readBytes(n,i+a[u],a[u+1]-a[u]))},e.CFF.tableSE=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,0,111,112,113,114,0,115,116,117,118,119,120,121,122,0,123,0,124,125,126,127,128,129,130,131,0,132,133,0,134,135,136,137,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,138,0,139,0,0,0,0,140,141,142,143,0,0,0,0,0,144,0,0,0,145,0,0,146,147,148,149,0,0,0,0],e.CFF.glyphByUnicode=function(n,i){for(var s=0;s<n.charset.length;s++)if(n.charset[s]==i)return s;return-1},e.CFF.glyphBySE=function(n,i){return i<0||i>255?-1:e.CFF.glyphByUnicode(n,e.CFF.tableSE[i])},e.CFF.readEncoding=function(n,i,s){e._bin;var o=[".notdef"],a=n[i];if(i++,a!=0)throw"error: unknown encoding format: "+a;var l=n[i];i++;for(var c=0;c<l;c++)o.push(n[i+c]);return o},e.CFF.readCharset=function(n,i,s){var o=e._bin,a=[".notdef"],l=n[i];if(i++,l==0)for(var c=0;c<s;c++){var u=o.readUshort(n,i);i+=2,a.push(u)}else{if(l!=1&&l!=2)throw"error: format: "+l;for(;a.length<s;){u=o.readUshort(n,i),i+=2;var f=0;for(l==1?(f=n[i],i++):(f=o.readUshort(n,i),i+=2),c=0;c<=f;c++)a.push(u),u++}}return a},e.CFF.readIndex=function(n,i,s){var o=e._bin,a=o.readUshort(n,i)+1,l=n[i+=2];if(i++,l==1)for(var c=0;c<a;c++)s.push(n[i+c]);else if(l==2)for(c=0;c<a;c++)s.push(o.readUshort(n,i+2*c));else if(l==3)for(c=0;c<a;c++)s.push(16777215&o.readUint(n,i+3*c-1));else if(a!=1)throw"unsupported offset size: "+l+", count: "+a;return(i+=a*l)-1},e.CFF.getCharString=function(n,i,s){var o=e._bin,a=n[i],l=n[i+1];n[i+2],n[i+3],n[i+4];var c=1,u=null,f=null;a<=20&&(u=a,c=1),a==12&&(u=100*a+l,c=2),21<=a&&a<=27&&(u=a,c=1),a==28&&(f=o.readShort(n,i+1),c=3),29<=a&&a<=31&&(u=a,c=1),32<=a&&a<=246&&(f=a-139,c=1),247<=a&&a<=250&&(f=256*(a-247)+l+108,c=2),251<=a&&a<=254&&(f=256*-(a-251)-l-108,c=2),a==255&&(f=o.readInt(n,i+1)/65535,c=5),s.val=f??"o"+u,s.size=c},e.CFF.readCharString=function(n,i,s){for(var o=i+s,a=e._bin,l=[];i<o;){var c=n[i],u=n[i+1];n[i+2],n[i+3],n[i+4];var f=1,d=null,p=null;c<=20&&(d=c,f=1),c==12&&(d=100*c+u,f=2),c!=19&&c!=20||(d=c,f=2),21<=c&&c<=27&&(d=c,f=1),c==28&&(p=a.readShort(n,i+1),f=3),29<=c&&c<=31&&(d=c,f=1),32<=c&&c<=246&&(p=c-139,f=1),247<=c&&c<=250&&(p=256*(c-247)+u+108,f=2),251<=c&&c<=254&&(p=256*-(c-251)-u-108,f=2),c==255&&(p=a.readInt(n,i+1)/65535,f=5),l.push(p??"o"+d),i+=f}return l},e.CFF.readDict=function(n,i,s){for(var o=e._bin,a={},l=[];i<s;){var c=n[i],u=n[i+1];n[i+2],n[i+3],n[i+4];var f=1,d=null,p=null;if(c==28&&(p=o.readShort(n,i+1),f=3),c==29&&(p=o.readInt(n,i+1),f=5),32<=c&&c<=246&&(p=c-139,f=1),247<=c&&c<=250&&(p=256*(c-247)+u+108,f=2),251<=c&&c<=254&&(p=256*-(c-251)-u-108,f=2),c==255)throw p=o.readInt(n,i+1)/65535,f=5,"unknown number";if(c==30){var m=[];for(f=1;;){var g=n[i+f];f++;var _=g>>4,v=15&g;if(_!=15&&m.push(_),v!=15&&m.push(v),v==15)break}for(var S="",x=[0,1,2,3,4,5,6,7,8,9,".","e","e-","reserved","-","endOfNumber"],b=0;b<m.length;b++)S+=x[m[b]];p=parseFloat(S)}c<=21&&(d=["version","Notice","FullName","FamilyName","Weight","FontBBox","BlueValues","OtherBlues","FamilyBlues","FamilyOtherBlues","StdHW","StdVW","escape","UniqueID","XUID","charset","Encoding","CharStrings","Private","Subrs","defaultWidthX","nominalWidthX"][c],f=1,c==12&&(d=["Copyright","isFixedPitch","ItalicAngle","UnderlinePosition","UnderlineThickness","PaintType","CharstringType","FontMatrix","StrokeWidth","BlueScale","BlueShift","BlueFuzz","StemSnapH","StemSnapV","ForceBold",0,0,"LanguageGroup","ExpansionFactor","initialRandomSeed","SyntheticBase","PostScript","BaseFontName","BaseFontBlend",0,0,0,0,0,0,"ROS","CIDFontVersion","CIDFontRevision","CIDFontType","CIDCount","UIDBase","FDArray","FDSelect","FontName"][u],f=2)),d!=null?(a[d]=l.length==1?l[0]:l,l=[]):l.push(p),i+=f}return a},e.cmap={},e.cmap.parse=function(n,i,s){n=new Uint8Array(n.buffer,i,s),i=0;var o=e._bin,a={};o.readUshort(n,i),i+=2;var l=o.readUshort(n,i);i+=2;var c=[];a.tables=[];for(var u=0;u<l;u++){var f=o.readUshort(n,i);i+=2;var d=o.readUshort(n,i);i+=2;var p=o.readUint(n,i);i+=4;var m="p"+f+"e"+d,g=c.indexOf(p);if(g==-1){var _;g=a.tables.length,c.push(p);var v=o.readUshort(n,p);v==0?_=e.cmap.parse0(n,p):v==4?_=e.cmap.parse4(n,p):v==6?_=e.cmap.parse6(n,p):v==12?_=e.cmap.parse12(n,p):console.debug("unknown format: "+v,f,d,p),a.tables.push(_)}if(a[m]!=null)throw"multiple tables for one platform+encoding";a[m]=g}return a},e.cmap.parse0=function(n,i){var s=e._bin,o={};o.format=s.readUshort(n,i),i+=2;var a=s.readUshort(n,i);i+=2,s.readUshort(n,i),i+=2,o.map=[];for(var l=0;l<a-6;l++)o.map.push(n[i+l]);return o},e.cmap.parse4=function(n,i){var s=e._bin,o=i,a={};a.format=s.readUshort(n,i),i+=2;var l=s.readUshort(n,i);i+=2,s.readUshort(n,i),i+=2;var c=s.readUshort(n,i);i+=2;var u=c/2;a.searchRange=s.readUshort(n,i),i+=2,a.entrySelector=s.readUshort(n,i),i+=2,a.rangeShift=s.readUshort(n,i),i+=2,a.endCount=s.readUshorts(n,i,u),i+=2*u,i+=2,a.startCount=s.readUshorts(n,i,u),i+=2*u,a.idDelta=[];for(var f=0;f<u;f++)a.idDelta.push(s.readShort(n,i)),i+=2;for(a.idRangeOffset=s.readUshorts(n,i,u),i+=2*u,a.glyphIdArray=[];i<o+l;)a.glyphIdArray.push(s.readUshort(n,i)),i+=2;return a},e.cmap.parse6=function(n,i){var s=e._bin,o={};o.format=s.readUshort(n,i),i+=2,s.readUshort(n,i),i+=2,s.readUshort(n,i),i+=2,o.firstCode=s.readUshort(n,i),i+=2;var a=s.readUshort(n,i);i+=2,o.glyphIdArray=[];for(var l=0;l<a;l++)o.glyphIdArray.push(s.readUshort(n,i)),i+=2;return o},e.cmap.parse12=function(n,i){var s=e._bin,o={};o.format=s.readUshort(n,i),i+=2,i+=2,s.readUint(n,i),i+=4,s.readUint(n,i),i+=4;var a=s.readUint(n,i);i+=4,o.groups=[];for(var l=0;l<a;l++){var c=i+12*l,u=s.readUint(n,c+0),f=s.readUint(n,c+4),d=s.readUint(n,c+8);o.groups.push([u,f,d])}return o},e.glyf={},e.glyf.parse=function(n,i,s,o){for(var a=[],l=0;l<o.maxp.numGlyphs;l++)a.push(null);return a},e.glyf._parseGlyf=function(n,i){var s=e._bin,o=n._data,a=e._tabOffset(o,"glyf",n._offset)+n.loca[i];if(n.loca[i]==n.loca[i+1])return null;var l={};if(l.noc=s.readShort(o,a),a+=2,l.xMin=s.readShort(o,a),a+=2,l.yMin=s.readShort(o,a),a+=2,l.xMax=s.readShort(o,a),a+=2,l.yMax=s.readShort(o,a),a+=2,l.xMin>=l.xMax||l.yMin>=l.yMax)return null;if(l.noc>0){l.endPts=[];for(var c=0;c<l.noc;c++)l.endPts.push(s.readUshort(o,a)),a+=2;var u=s.readUshort(o,a);if(a+=2,o.length-a<u)return null;l.instructions=s.readBytes(o,a,u),a+=u;var f=l.endPts[l.noc-1]+1;for(l.flags=[],c=0;c<f;c++){var d=o[a];if(a++,l.flags.push(d),(8&d)!=0){var p=o[a];a++;for(var m=0;m<p;m++)l.flags.push(d),c++}}for(l.xs=[],c=0;c<f;c++){var g=(2&l.flags[c])!=0,_=(16&l.flags[c])!=0;g?(l.xs.push(_?o[a]:-o[a]),a++):_?l.xs.push(0):(l.xs.push(s.readShort(o,a)),a+=2)}for(l.ys=[],c=0;c<f;c++)g=(4&l.flags[c])!=0,_=(32&l.flags[c])!=0,g?(l.ys.push(_?o[a]:-o[a]),a++):_?l.ys.push(0):(l.ys.push(s.readShort(o,a)),a+=2);var v=0,S=0;for(c=0;c<f;c++)v+=l.xs[c],S+=l.ys[c],l.xs[c]=v,l.ys[c]=S}else{var x;l.parts=[];do{x=s.readUshort(o,a),a+=2;var b={m:{a:1,b:0,c:0,d:1,tx:0,ty:0},p1:-1,p2:-1};if(l.parts.push(b),b.glyphIndex=s.readUshort(o,a),a+=2,1&x){var A=s.readShort(o,a);a+=2;var w=s.readShort(o,a);a+=2}else A=s.readInt8(o,a),a++,w=s.readInt8(o,a),a++;2&x?(b.m.tx=A,b.m.ty=w):(b.p1=A,b.p2=w),8&x?(b.m.a=b.m.d=s.readF2dot14(o,a),a+=2):64&x?(b.m.a=s.readF2dot14(o,a),a+=2,b.m.d=s.readF2dot14(o,a),a+=2):128&x&&(b.m.a=s.readF2dot14(o,a),a+=2,b.m.b=s.readF2dot14(o,a),a+=2,b.m.c=s.readF2dot14(o,a),a+=2,b.m.d=s.readF2dot14(o,a),a+=2)}while(32&x);if(256&x){var y=s.readUshort(o,a);for(a+=2,l.instr=[],c=0;c<y;c++)l.instr.push(o[a]),a++}}return l},e.GDEF={},e.GDEF.parse=function(n,i,s,o){var a=i;i+=4;var l=e._bin.readUshort(n,i);return{glyphClassDef:l===0?null:e._lctf.readClassDef(n,a+l)}},e.GPOS={},e.GPOS.parse=function(n,i,s,o){return e._lctf.parse(n,i,s,o,e.GPOS.subt)},e.GPOS.subt=function(n,i,s,o){var a=e._bin,l=s,c={};if(c.fmt=a.readUshort(n,s),s+=2,i==1||i==2||i==3||i==7||i==8&&c.fmt<=2){var u=a.readUshort(n,s);s+=2,c.coverage=e._lctf.readCoverage(n,u+l)}if(i==1&&c.fmt==1){var f=a.readUshort(n,s);s+=2,f!=0&&(c.pos=e.GPOS.readValueRecord(n,s,f))}else if(i==2&&c.fmt>=1&&c.fmt<=2){f=a.readUshort(n,s),s+=2;var d=a.readUshort(n,s);s+=2;var p=e._lctf.numOfOnes(f),m=e._lctf.numOfOnes(d);if(c.fmt==1){c.pairsets=[];var g=a.readUshort(n,s);s+=2;for(var _=0;_<g;_++){var v=l+a.readUshort(n,s);s+=2;var S=a.readUshort(n,v);v+=2;for(var x=[],b=0;b<S;b++){var A=a.readUshort(n,v);v+=2,f!=0&&(T=e.GPOS.readValueRecord(n,v,f),v+=2*p),d!=0&&(P=e.GPOS.readValueRecord(n,v,d),v+=2*m),x.push({gid2:A,val1:T,val2:P})}c.pairsets.push(x)}}if(c.fmt==2){var w=a.readUshort(n,s);s+=2;var y=a.readUshort(n,s);s+=2;var R=a.readUshort(n,s);s+=2;var D=a.readUshort(n,s);for(s+=2,c.classDef1=e._lctf.readClassDef(n,l+w),c.classDef2=e._lctf.readClassDef(n,l+y),c.matrix=[],_=0;_<R;_++){var G=[];for(b=0;b<D;b++){var T=null,P=null;f!=0&&(T=e.GPOS.readValueRecord(n,s,f),s+=2*p),d!=0&&(P=e.GPOS.readValueRecord(n,s,d),s+=2*m),G.push({val1:T,val2:P})}c.matrix.push(G)}}}else if(i==4&&c.fmt==1)c.markCoverage=e._lctf.readCoverage(n,a.readUshort(n,s)+l),c.baseCoverage=e._lctf.readCoverage(n,a.readUshort(n,s+2)+l),c.markClassCount=a.readUshort(n,s+4),c.markArray=e.GPOS.readMarkArray(n,a.readUshort(n,s+6)+l),c.baseArray=e.GPOS.readBaseArray(n,a.readUshort(n,s+8)+l,c.markClassCount);else if(i==6&&c.fmt==1)c.mark1Coverage=e._lctf.readCoverage(n,a.readUshort(n,s)+l),c.mark2Coverage=e._lctf.readCoverage(n,a.readUshort(n,s+2)+l),c.markClassCount=a.readUshort(n,s+4),c.mark1Array=e.GPOS.readMarkArray(n,a.readUshort(n,s+6)+l),c.mark2Array=e.GPOS.readBaseArray(n,a.readUshort(n,s+8)+l,c.markClassCount);else{if(i==9&&c.fmt==1){var E=a.readUshort(n,s);s+=2;var I=a.readUint(n,s);if(s+=4,o.ltype==9)o.ltype=E;else if(o.ltype!=E)throw"invalid extension substitution";return e.GPOS.subt(n,o.ltype,l+I)}console.debug("unsupported GPOS table LookupType",i,"format",c.fmt)}return c},e.GPOS.readValueRecord=function(n,i,s){var o=e._bin,a=[];return a.push(1&s?o.readShort(n,i):0),i+=1&s?2:0,a.push(2&s?o.readShort(n,i):0),i+=2&s?2:0,a.push(4&s?o.readShort(n,i):0),i+=4&s?2:0,a.push(8&s?o.readShort(n,i):0),i+=8&s?2:0,a},e.GPOS.readBaseArray=function(n,i,s){var o=e._bin,a=[],l=i,c=o.readUshort(n,i);i+=2;for(var u=0;u<c;u++){for(var f=[],d=0;d<s;d++)f.push(e.GPOS.readAnchorRecord(n,l+o.readUshort(n,i))),i+=2;a.push(f)}return a},e.GPOS.readMarkArray=function(n,i){var s=e._bin,o=[],a=i,l=s.readUshort(n,i);i+=2;for(var c=0;c<l;c++){var u=e.GPOS.readAnchorRecord(n,s.readUshort(n,i+2)+a);u.markClass=s.readUshort(n,i),o.push(u),i+=4}return o},e.GPOS.readAnchorRecord=function(n,i){var s=e._bin,o={};return o.fmt=s.readUshort(n,i),o.x=s.readShort(n,i+2),o.y=s.readShort(n,i+4),o},e.GSUB={},e.GSUB.parse=function(n,i,s,o){return e._lctf.parse(n,i,s,o,e.GSUB.subt)},e.GSUB.subt=function(n,i,s,o){var a=e._bin,l=s,c={};if(c.fmt=a.readUshort(n,s),s+=2,i!=1&&i!=2&&i!=4&&i!=5&&i!=6)return null;if(i==1||i==2||i==4||i==5&&c.fmt<=2||i==6&&c.fmt<=2){var u=a.readUshort(n,s);s+=2,c.coverage=e._lctf.readCoverage(n,l+u)}if(i==1&&c.fmt>=1&&c.fmt<=2){if(c.fmt==1)c.delta=a.readShort(n,s),s+=2;else if(c.fmt==2){var f=a.readUshort(n,s);s+=2,c.newg=a.readUshorts(n,s,f),s+=2*c.newg.length}}else if(i==2&&c.fmt==1){f=a.readUshort(n,s),s+=2,c.seqs=[];for(var d=0;d<f;d++){var p=a.readUshort(n,s)+l;s+=2;var m=a.readUshort(n,p);c.seqs.push(a.readUshorts(n,p+2,m))}}else if(i==4)for(c.vals=[],f=a.readUshort(n,s),s+=2,d=0;d<f;d++){var g=a.readUshort(n,s);s+=2,c.vals.push(e.GSUB.readLigatureSet(n,l+g))}else if(i==5&&c.fmt==2){if(c.fmt==2){var _=a.readUshort(n,s);s+=2,c.cDef=e._lctf.readClassDef(n,l+_),c.scset=[];var v=a.readUshort(n,s);for(s+=2,d=0;d<v;d++){var S=a.readUshort(n,s);s+=2,c.scset.push(S==0?null:e.GSUB.readSubClassSet(n,l+S))}}}else if(i==6&&c.fmt==3){if(c.fmt==3){for(d=0;d<3;d++){f=a.readUshort(n,s),s+=2;for(var x=[],b=0;b<f;b++)x.push(e._lctf.readCoverage(n,l+a.readUshort(n,s+2*b)));s+=2*f,d==0&&(c.backCvg=x),d==1&&(c.inptCvg=x),d==2&&(c.ahedCvg=x)}f=a.readUshort(n,s),s+=2,c.lookupRec=e.GSUB.readSubstLookupRecords(n,s,f)}}else{if(i==7&&c.fmt==1){var A=a.readUshort(n,s);s+=2;var w=a.readUint(n,s);if(s+=4,o.ltype==9)o.ltype=A;else if(o.ltype!=A)throw"invalid extension substitution";return e.GSUB.subt(n,o.ltype,l+w)}console.debug("unsupported GSUB table LookupType",i,"format",c.fmt)}return c},e.GSUB.readSubClassSet=function(n,i){var s=e._bin.readUshort,o=i,a=[],l=s(n,i);i+=2;for(var c=0;c<l;c++){var u=s(n,i);i+=2,a.push(e.GSUB.readSubClassRule(n,o+u))}return a},e.GSUB.readSubClassRule=function(n,i){var s=e._bin.readUshort,o={},a=s(n,i),l=s(n,i+=2);i+=2,o.input=[];for(var c=0;c<a-1;c++)o.input.push(s(n,i)),i+=2;return o.substLookupRecords=e.GSUB.readSubstLookupRecords(n,i,l),o},e.GSUB.readSubstLookupRecords=function(n,i,s){for(var o=e._bin.readUshort,a=[],l=0;l<s;l++)a.push(o(n,i),o(n,i+2)),i+=4;return a},e.GSUB.readChainSubClassSet=function(n,i){var s=e._bin,o=i,a=[],l=s.readUshort(n,i);i+=2;for(var c=0;c<l;c++){var u=s.readUshort(n,i);i+=2,a.push(e.GSUB.readChainSubClassRule(n,o+u))}return a},e.GSUB.readChainSubClassRule=function(n,i){for(var s=e._bin,o={},a=["backtrack","input","lookahead"],l=0;l<a.length;l++){var c=s.readUshort(n,i);i+=2,l==1&&c--,o[a[l]]=s.readUshorts(n,i,c),i+=2*o[a[l]].length}return c=s.readUshort(n,i),i+=2,o.subst=s.readUshorts(n,i,2*c),i+=2*o.subst.length,o},e.GSUB.readLigatureSet=function(n,i){var s=e._bin,o=i,a=[],l=s.readUshort(n,i);i+=2;for(var c=0;c<l;c++){var u=s.readUshort(n,i);i+=2,a.push(e.GSUB.readLigature(n,o+u))}return a},e.GSUB.readLigature=function(n,i){var s=e._bin,o={chain:[]};o.nglyph=s.readUshort(n,i),i+=2;var a=s.readUshort(n,i);i+=2;for(var l=0;l<a-1;l++)o.chain.push(s.readUshort(n,i)),i+=2;return o},e.head={},e.head.parse=function(n,i,s){var o=e._bin,a={};return o.readFixed(n,i),i+=4,a.fontRevision=o.readFixed(n,i),i+=4,o.readUint(n,i),i+=4,o.readUint(n,i),i+=4,a.flags=o.readUshort(n,i),i+=2,a.unitsPerEm=o.readUshort(n,i),i+=2,a.created=o.readUint64(n,i),i+=8,a.modified=o.readUint64(n,i),i+=8,a.xMin=o.readShort(n,i),i+=2,a.yMin=o.readShort(n,i),i+=2,a.xMax=o.readShort(n,i),i+=2,a.yMax=o.readShort(n,i),i+=2,a.macStyle=o.readUshort(n,i),i+=2,a.lowestRecPPEM=o.readUshort(n,i),i+=2,a.fontDirectionHint=o.readShort(n,i),i+=2,a.indexToLocFormat=o.readShort(n,i),i+=2,a.glyphDataFormat=o.readShort(n,i),i+=2,a},e.hhea={},e.hhea.parse=function(n,i,s){var o=e._bin,a={};return o.readFixed(n,i),i+=4,a.ascender=o.readShort(n,i),i+=2,a.descender=o.readShort(n,i),i+=2,a.lineGap=o.readShort(n,i),i+=2,a.advanceWidthMax=o.readUshort(n,i),i+=2,a.minLeftSideBearing=o.readShort(n,i),i+=2,a.minRightSideBearing=o.readShort(n,i),i+=2,a.xMaxExtent=o.readShort(n,i),i+=2,a.caretSlopeRise=o.readShort(n,i),i+=2,a.caretSlopeRun=o.readShort(n,i),i+=2,a.caretOffset=o.readShort(n,i),i+=2,i+=8,a.metricDataFormat=o.readShort(n,i),i+=2,a.numberOfHMetrics=o.readUshort(n,i),i+=2,a},e.hmtx={},e.hmtx.parse=function(n,i,s,o){for(var a=e._bin,l={aWidth:[],lsBearing:[]},c=0,u=0,f=0;f<o.maxp.numGlyphs;f++)f<o.hhea.numberOfHMetrics&&(c=a.readUshort(n,i),i+=2,u=a.readShort(n,i),i+=2),l.aWidth.push(c),l.lsBearing.push(u);return l},e.kern={},e.kern.parse=function(n,i,s,o){var a=e._bin,l=a.readUshort(n,i);if(i+=2,l==1)return e.kern.parseV1(n,i-2,s,o);var c=a.readUshort(n,i);i+=2;for(var u={glyph1:[],rval:[]},f=0;f<c;f++){i+=2,s=a.readUshort(n,i),i+=2;var d=a.readUshort(n,i);i+=2;var p=d>>>8;if((p&=15)!=0)throw"unknown kern table format: "+p;i=e.kern.readFormat0(n,i,u)}return u},e.kern.parseV1=function(n,i,s,o){var a=e._bin;a.readFixed(n,i),i+=4;var l=a.readUint(n,i);i+=4;for(var c={glyph1:[],rval:[]},u=0;u<l;u++){a.readUint(n,i),i+=4;var f=a.readUshort(n,i);i+=2,a.readUshort(n,i),i+=2;var d=f>>>8;if((d&=15)!=0)throw"unknown kern table format: "+d;i=e.kern.readFormat0(n,i,c)}return c},e.kern.readFormat0=function(n,i,s){var o=e._bin,a=-1,l=o.readUshort(n,i);i+=2,o.readUshort(n,i),i+=2,o.readUshort(n,i),i+=2,o.readUshort(n,i),i+=2;for(var c=0;c<l;c++){var u=o.readUshort(n,i);i+=2;var f=o.readUshort(n,i);i+=2;var d=o.readShort(n,i);i+=2,u!=a&&(s.glyph1.push(u),s.rval.push({glyph2:[],vals:[]}));var p=s.rval[s.rval.length-1];p.glyph2.push(f),p.vals.push(d),a=u}return i},e.loca={},e.loca.parse=function(n,i,s,o){var a=e._bin,l=[],c=o.head.indexToLocFormat,u=o.maxp.numGlyphs+1;if(c==0)for(var f=0;f<u;f++)l.push(a.readUshort(n,i+(f<<1))<<1);if(c==1)for(f=0;f<u;f++)l.push(a.readUint(n,i+(f<<2)));return l},e.maxp={},e.maxp.parse=function(n,i,s){var o=e._bin,a={},l=o.readUint(n,i);return i+=4,a.numGlyphs=o.readUshort(n,i),i+=2,l==65536&&(a.maxPoints=o.readUshort(n,i),i+=2,a.maxContours=o.readUshort(n,i),i+=2,a.maxCompositePoints=o.readUshort(n,i),i+=2,a.maxCompositeContours=o.readUshort(n,i),i+=2,a.maxZones=o.readUshort(n,i),i+=2,a.maxTwilightPoints=o.readUshort(n,i),i+=2,a.maxStorage=o.readUshort(n,i),i+=2,a.maxFunctionDefs=o.readUshort(n,i),i+=2,a.maxInstructionDefs=o.readUshort(n,i),i+=2,a.maxStackElements=o.readUshort(n,i),i+=2,a.maxSizeOfInstructions=o.readUshort(n,i),i+=2,a.maxComponentElements=o.readUshort(n,i),i+=2,a.maxComponentDepth=o.readUshort(n,i),i+=2),a},e.name={},e.name.parse=function(n,i,s){var o=e._bin,a={};o.readUshort(n,i),i+=2;var l=o.readUshort(n,i);i+=2,o.readUshort(n,i);for(var c,u=["copyright","fontFamily","fontSubfamily","ID","fullName","version","postScriptName","trademark","manufacturer","designer","description","urlVendor","urlDesigner","licence","licenceURL","---","typoFamilyName","typoSubfamilyName","compatibleFull","sampleText","postScriptCID","wwsFamilyName","wwsSubfamilyName","lightPalette","darkPalette"],f=i+=2,d=0;d<l;d++){var p=o.readUshort(n,i);i+=2;var m=o.readUshort(n,i);i+=2;var g=o.readUshort(n,i);i+=2;var _=o.readUshort(n,i);i+=2;var v=o.readUshort(n,i);i+=2;var S=o.readUshort(n,i);i+=2;var x,b=u[_],A=f+12*l+S;if(p==0)x=o.readUnicode(n,A,v/2);else if(p==3&&m==0)x=o.readUnicode(n,A,v/2);else if(m==0)x=o.readASCII(n,A,v);else if(m==1)x=o.readUnicode(n,A,v/2);else if(m==3)x=o.readUnicode(n,A,v/2);else{if(p!=1)throw"unknown encoding "+m+", platformID: "+p;x=o.readASCII(n,A,v),console.debug("reading unknown MAC encoding "+m+" as ASCII")}var w="p"+p+","+g.toString(16);a[w]==null&&(a[w]={}),a[w][b!==void 0?b:_]=x,a[w]._lang=g}for(var y in a)if(a[y].postScriptName!=null&&a[y]._lang==1033)return a[y];for(var y in a)if(a[y].postScriptName!=null&&a[y]._lang==0)return a[y];for(var y in a)if(a[y].postScriptName!=null&&a[y]._lang==3084)return a[y];for(var y in a)if(a[y].postScriptName!=null)return a[y];for(var y in a){c=y;break}return console.debug("returning name table with languageID "+a[c]._lang),a[c]},e["OS/2"]={},e["OS/2"].parse=function(n,i,s){var o=e._bin.readUshort(n,i);i+=2;var a={};if(o==0)e["OS/2"].version0(n,i,a);else if(o==1)e["OS/2"].version1(n,i,a);else if(o==2||o==3||o==4)e["OS/2"].version2(n,i,a);else{if(o!=5)throw"unknown OS/2 table version: "+o;e["OS/2"].version5(n,i,a)}return a},e["OS/2"].version0=function(n,i,s){var o=e._bin;return s.xAvgCharWidth=o.readShort(n,i),i+=2,s.usWeightClass=o.readUshort(n,i),i+=2,s.usWidthClass=o.readUshort(n,i),i+=2,s.fsType=o.readUshort(n,i),i+=2,s.ySubscriptXSize=o.readShort(n,i),i+=2,s.ySubscriptYSize=o.readShort(n,i),i+=2,s.ySubscriptXOffset=o.readShort(n,i),i+=2,s.ySubscriptYOffset=o.readShort(n,i),i+=2,s.ySuperscriptXSize=o.readShort(n,i),i+=2,s.ySuperscriptYSize=o.readShort(n,i),i+=2,s.ySuperscriptXOffset=o.readShort(n,i),i+=2,s.ySuperscriptYOffset=o.readShort(n,i),i+=2,s.yStrikeoutSize=o.readShort(n,i),i+=2,s.yStrikeoutPosition=o.readShort(n,i),i+=2,s.sFamilyClass=o.readShort(n,i),i+=2,s.panose=o.readBytes(n,i,10),i+=10,s.ulUnicodeRange1=o.readUint(n,i),i+=4,s.ulUnicodeRange2=o.readUint(n,i),i+=4,s.ulUnicodeRange3=o.readUint(n,i),i+=4,s.ulUnicodeRange4=o.readUint(n,i),i+=4,s.achVendID=[o.readInt8(n,i),o.readInt8(n,i+1),o.readInt8(n,i+2),o.readInt8(n,i+3)],i+=4,s.fsSelection=o.readUshort(n,i),i+=2,s.usFirstCharIndex=o.readUshort(n,i),i+=2,s.usLastCharIndex=o.readUshort(n,i),i+=2,s.sTypoAscender=o.readShort(n,i),i+=2,s.sTypoDescender=o.readShort(n,i),i+=2,s.sTypoLineGap=o.readShort(n,i),i+=2,s.usWinAscent=o.readUshort(n,i),i+=2,s.usWinDescent=o.readUshort(n,i),i+=2},e["OS/2"].version1=function(n,i,s){var o=e._bin;return i=e["OS/2"].version0(n,i,s),s.ulCodePageRange1=o.readUint(n,i),i+=4,s.ulCodePageRange2=o.readUint(n,i),i+=4},e["OS/2"].version2=function(n,i,s){var o=e._bin;return i=e["OS/2"].version1(n,i,s),s.sxHeight=o.readShort(n,i),i+=2,s.sCapHeight=o.readShort(n,i),i+=2,s.usDefault=o.readUshort(n,i),i+=2,s.usBreak=o.readUshort(n,i),i+=2,s.usMaxContext=o.readUshort(n,i),i+=2},e["OS/2"].version5=function(n,i,s){var o=e._bin;return i=e["OS/2"].version2(n,i,s),s.usLowerOpticalPointSize=o.readUshort(n,i),i+=2,s.usUpperOpticalPointSize=o.readUshort(n,i),i+=2},e.post={},e.post.parse=function(n,i,s){var o=e._bin,a={};return a.version=o.readFixed(n,i),i+=4,a.italicAngle=o.readFixed(n,i),i+=4,a.underlinePosition=o.readShort(n,i),i+=2,a.underlineThickness=o.readShort(n,i),i+=2,a},e==null&&(e={}),e.U==null&&(e.U={}),e.U.codeToGlyph=function(n,i){var s=n.cmap,o=-1;if(s.p0e4!=null?o=s.p0e4:s.p3e1!=null?o=s.p3e1:s.p1e0!=null?o=s.p1e0:s.p0e3!=null&&(o=s.p0e3),o==-1)throw"no familiar platform and encoding!";var a=s.tables[o];if(a.format==0)return i>=a.map.length?0:a.map[i];if(a.format==4){for(var l=-1,c=0;c<a.endCount.length;c++)if(i<=a.endCount[c]){l=c;break}return l==-1||a.startCount[l]>i?0:65535&(a.idRangeOffset[l]!=0?a.glyphIdArray[i-a.startCount[l]+(a.idRangeOffset[l]>>1)-(a.idRangeOffset.length-l)]:i+a.idDelta[l])}if(a.format==12){if(i>a.groups[a.groups.length-1][1])return 0;for(c=0;c<a.groups.length;c++){var u=a.groups[c];if(u[0]<=i&&i<=u[1])return u[2]+(i-u[0])}return 0}throw"unknown cmap table format "+a.format},e.U.glyphToPath=function(n,i){var s={cmds:[],crds:[]};if(n.SVG&&n.SVG.entries[i]){var o=n.SVG.entries[i];return o==null?s:(typeof o=="string"&&(o=e.SVG.toPath(o),n.SVG.entries[i]=o),o)}if(n.CFF){var a={x:0,y:0,stack:[],nStems:0,haveWidth:!1,width:n.CFF.Private?n.CFF.Private.defaultWidthX:0,open:!1},l=n.CFF,c=n.CFF.Private;if(l.ROS){for(var u=0;l.FDSelect[u+2]<=i;)u+=2;c=l.FDArray[l.FDSelect[u+1]].Private}e.U._drawCFF(n.CFF.CharStrings[i],a,l,c,s)}else n.glyf&&e.U._drawGlyf(i,n,s);return s},e.U._drawGlyf=function(n,i,s){var o=i.glyf[n];o==null&&(o=i.glyf[n]=e.glyf._parseGlyf(i,n)),o!=null&&(o.noc>-1?e.U._simpleGlyph(o,s):e.U._compoGlyph(o,i,s))},e.U._simpleGlyph=function(n,i){for(var s=0;s<n.noc;s++){for(var o=s==0?0:n.endPts[s-1]+1,a=n.endPts[s],l=o;l<=a;l++){var c=l==o?a:l-1,u=l==a?o:l+1,f=1&n.flags[l],d=1&n.flags[c],p=1&n.flags[u],m=n.xs[l],g=n.ys[l];if(l==o)if(f){if(!d){e.U.P.moveTo(i,m,g);continue}e.U.P.moveTo(i,n.xs[c],n.ys[c])}else d?e.U.P.moveTo(i,n.xs[c],n.ys[c]):e.U.P.moveTo(i,(n.xs[c]+m)/2,(n.ys[c]+g)/2);f?d&&e.U.P.lineTo(i,m,g):p?e.U.P.qcurveTo(i,m,g,n.xs[u],n.ys[u]):e.U.P.qcurveTo(i,m,g,(m+n.xs[u])/2,(g+n.ys[u])/2)}e.U.P.closePath(i)}},e.U._compoGlyph=function(n,i,s){for(var o=0;o<n.parts.length;o++){var a={cmds:[],crds:[]},l=n.parts[o];e.U._drawGlyf(l.glyphIndex,i,a);for(var c=l.m,u=0;u<a.crds.length;u+=2){var f=a.crds[u],d=a.crds[u+1];s.crds.push(f*c.a+d*c.b+c.tx),s.crds.push(f*c.c+d*c.d+c.ty)}for(u=0;u<a.cmds.length;u++)s.cmds.push(a.cmds[u])}},e.U._getGlyphClass=function(n,i){var s=e._lctf.getInterval(i,n);return s==-1?0:i[s+2]},e.U._applySubs=function(n,i,s,o){for(var a=n.length-i-1,l=0;l<s.tabs.length;l++)if(s.tabs[l]!=null){var c,u=s.tabs[l];if(!u.coverage||(c=e._lctf.coverageIndex(u.coverage,n[i]))!=-1){if(s.ltype==1)n[i],u.fmt==1?n[i]=n[i]+u.delta:n[i]=u.newg[c];else if(s.ltype==4)for(var f=u.vals[c],d=0;d<f.length;d++){var p=f[d],m=p.chain.length;if(!(m>a)){for(var g=!0,_=0,v=0;v<m;v++){for(;n[i+_+(1+v)]==-1;)_++;p.chain[v]!=n[i+_+(1+v)]&&(g=!1)}if(g){for(n[i]=p.nglyph,v=0;v<m+_;v++)n[i+v+1]=-1;break}}}else if(s.ltype==5&&u.fmt==2)for(var S=e._lctf.getInterval(u.cDef,n[i]),x=u.cDef[S+2],b=u.scset[x],A=0;A<b.length;A++){var w=b[A],y=w.input;if(!(y.length>a)){for(g=!0,v=0;v<y.length;v++){var R=e._lctf.getInterval(u.cDef,n[i+1+v]);if(S==-1&&u.cDef[R+2]!=y[v]){g=!1;break}}if(g){var D=w.substLookupRecords;for(d=0;d<D.length;d+=2)D[d],D[d+1]}}}else if(s.ltype==6&&u.fmt==3){if(!e.U._glsCovered(n,u.backCvg,i-u.backCvg.length)||!e.U._glsCovered(n,u.inptCvg,i)||!e.U._glsCovered(n,u.ahedCvg,i+u.inptCvg.length))continue;var G=u.lookupRec;for(A=0;A<G.length;A+=2){S=G[A];var T=o[G[A+1]];e.U._applySubs(n,i+S,T,o)}}}}},e.U._glsCovered=function(n,i,s){for(var o=0;o<i.length;o++)if(e._lctf.coverageIndex(i[o],n[s+o])==-1)return!1;return!0},e.U.glyphsToPath=function(n,i,s){for(var o={cmds:[],crds:[]},a=0,l=0;l<i.length;l++){var c=i[l];if(c!=-1){for(var u=l<i.length-1&&i[l+1]!=-1?i[l+1]:0,f=e.U.glyphToPath(n,c),d=0;d<f.crds.length;d+=2)o.crds.push(f.crds[d]+a),o.crds.push(f.crds[d+1]);for(s&&o.cmds.push(s),d=0;d<f.cmds.length;d++)o.cmds.push(f.cmds[d]);s&&o.cmds.push("X"),a+=n.hmtx.aWidth[c],l<i.length-1&&(a+=e.U.getPairAdjustment(n,c,u))}}return o},e.U.P={},e.U.P.moveTo=function(n,i,s){n.cmds.push("M"),n.crds.push(i,s)},e.U.P.lineTo=function(n,i,s){n.cmds.push("L"),n.crds.push(i,s)},e.U.P.curveTo=function(n,i,s,o,a,l,c){n.cmds.push("C"),n.crds.push(i,s,o,a,l,c)},e.U.P.qcurveTo=function(n,i,s,o,a){n.cmds.push("Q"),n.crds.push(i,s,o,a)},e.U.P.closePath=function(n){n.cmds.push("Z")},e.U._drawCFF=function(n,i,s,o,a){for(var l=i.stack,c=i.nStems,u=i.haveWidth,f=i.width,d=i.open,p=0,m=i.x,g=i.y,_=0,v=0,S=0,x=0,b=0,A=0,w=0,y=0,R=0,D=0,G={val:0,size:0};p<n.length;){e.CFF.getCharString(n,p,G);var T=G.val;if(p+=G.size,T=="o1"||T=="o18")l.length%2!=0&&!u&&(f=l.shift()+o.nominalWidthX),c+=l.length>>1,l.length=0,u=!0;else if(T=="o3"||T=="o23")l.length%2!=0&&!u&&(f=l.shift()+o.nominalWidthX),c+=l.length>>1,l.length=0,u=!0;else if(T=="o4")l.length>1&&!u&&(f=l.shift()+o.nominalWidthX,u=!0),d&&e.U.P.closePath(a),g+=l.pop(),e.U.P.moveTo(a,m,g),d=!0;else if(T=="o5")for(;l.length>0;)m+=l.shift(),g+=l.shift(),e.U.P.lineTo(a,m,g);else if(T=="o6"||T=="o7")for(var P=l.length,E=T=="o6",I=0;I<P;I++){var F=l.shift();E?m+=F:g+=F,E=!E,e.U.P.lineTo(a,m,g)}else if(T=="o8"||T=="o24"){P=l.length;for(var q=0;q+6<=P;)_=m+l.shift(),v=g+l.shift(),S=_+l.shift(),x=v+l.shift(),m=S+l.shift(),g=x+l.shift(),e.U.P.curveTo(a,_,v,S,x,m,g),q+=6;T=="o24"&&(m+=l.shift(),g+=l.shift(),e.U.P.lineTo(a,m,g))}else{if(T=="o11")break;if(T=="o1234"||T=="o1235"||T=="o1236"||T=="o1237")T=="o1234"&&(v=g,S=(_=m+l.shift())+l.shift(),D=x=v+l.shift(),A=x,y=g,m=(w=(b=(R=S+l.shift())+l.shift())+l.shift())+l.shift(),e.U.P.curveTo(a,_,v,S,x,R,D),e.U.P.curveTo(a,b,A,w,y,m,g)),T=="o1235"&&(_=m+l.shift(),v=g+l.shift(),S=_+l.shift(),x=v+l.shift(),R=S+l.shift(),D=x+l.shift(),b=R+l.shift(),A=D+l.shift(),w=b+l.shift(),y=A+l.shift(),m=w+l.shift(),g=y+l.shift(),l.shift(),e.U.P.curveTo(a,_,v,S,x,R,D),e.U.P.curveTo(a,b,A,w,y,m,g)),T=="o1236"&&(_=m+l.shift(),v=g+l.shift(),S=_+l.shift(),D=x=v+l.shift(),A=x,w=(b=(R=S+l.shift())+l.shift())+l.shift(),y=A+l.shift(),m=w+l.shift(),e.U.P.curveTo(a,_,v,S,x,R,D),e.U.P.curveTo(a,b,A,w,y,m,g)),T=="o1237"&&(_=m+l.shift(),v=g+l.shift(),S=_+l.shift(),x=v+l.shift(),R=S+l.shift(),D=x+l.shift(),b=R+l.shift(),A=D+l.shift(),w=b+l.shift(),y=A+l.shift(),Math.abs(w-m)>Math.abs(y-g)?m=w+l.shift():g=y+l.shift(),e.U.P.curveTo(a,_,v,S,x,R,D),e.U.P.curveTo(a,b,A,w,y,m,g));else if(T=="o14"){if(l.length>0&&!u&&(f=l.shift()+s.nominalWidthX,u=!0),l.length==4){var J=l.shift(),O=l.shift(),N=l.shift(),M=l.shift(),C=e.CFF.glyphBySE(s,N),U=e.CFF.glyphBySE(s,M);e.U._drawCFF(s.CharStrings[C],i,s,o,a),i.x=J,i.y=O,e.U._drawCFF(s.CharStrings[U],i,s,o,a)}d&&(e.U.P.closePath(a),d=!1)}else if(T=="o19"||T=="o20")l.length%2!=0&&!u&&(f=l.shift()+o.nominalWidthX),c+=l.length>>1,l.length=0,u=!0,p+=c+7>>3;else if(T=="o21")l.length>2&&!u&&(f=l.shift()+o.nominalWidthX,u=!0),g+=l.pop(),m+=l.pop(),d&&e.U.P.closePath(a),e.U.P.moveTo(a,m,g),d=!0;else if(T=="o22")l.length>1&&!u&&(f=l.shift()+o.nominalWidthX,u=!0),m+=l.pop(),d&&e.U.P.closePath(a),e.U.P.moveTo(a,m,g),d=!0;else if(T=="o25"){for(;l.length>6;)m+=l.shift(),g+=l.shift(),e.U.P.lineTo(a,m,g);_=m+l.shift(),v=g+l.shift(),S=_+l.shift(),x=v+l.shift(),m=S+l.shift(),g=x+l.shift(),e.U.P.curveTo(a,_,v,S,x,m,g)}else if(T=="o26")for(l.length%2&&(m+=l.shift());l.length>0;)_=m,v=g+l.shift(),m=S=_+l.shift(),g=(x=v+l.shift())+l.shift(),e.U.P.curveTo(a,_,v,S,x,m,g);else if(T=="o27")for(l.length%2&&(g+=l.shift());l.length>0;)v=g,S=(_=m+l.shift())+l.shift(),x=v+l.shift(),m=S+l.shift(),g=x,e.U.P.curveTo(a,_,v,S,x,m,g);else if(T=="o10"||T=="o29"){var B=T=="o10"?o:s;if(l.length==0)console.debug("error: empty stack");else{var L=l.pop(),W=B.Subrs[L+B.Bias];i.x=m,i.y=g,i.nStems=c,i.haveWidth=u,i.width=f,i.open=d,e.U._drawCFF(W,i,s,o,a),m=i.x,g=i.y,c=i.nStems,u=i.haveWidth,f=i.width,d=i.open}}else if(T=="o30"||T=="o31"){var z=l.length,V=(q=0,T=="o31");for(q+=z-(P=-3&z);q<P;)V?(v=g,S=(_=m+l.shift())+l.shift(),g=(x=v+l.shift())+l.shift(),P-q==5?(m=S+l.shift(),q++):m=S,V=!1):(_=m,v=g+l.shift(),S=_+l.shift(),x=v+l.shift(),m=S+l.shift(),P-q==5?(g=x+l.shift(),q++):g=x,V=!0),e.U.P.curveTo(a,_,v,S,x,m,g),q+=4}else{if((T+"").charAt(0)=="o")throw console.debug("Unknown operation: "+T,n),T;l.push(T)}}}i.x=m,i.y=g,i.nStems=c,i.haveWidth=u,i.width=f,i.open=d};var t=e,r={Typr:t};return h.Typr=t,h.default=r,Object.defineProperty(h,"__esModule",{value:!0}),h})({}).Typr}function Yu(){return(function(h){var e=Uint8Array,t=Uint16Array,r=Uint32Array,n=new e([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),i=new e([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),s=new e([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),o=function(T,P){for(var E=new t(31),I=0;I<31;++I)E[I]=P+=1<<T[I-1];var F=new r(E[30]);for(I=1;I<30;++I)for(var q=E[I];q<E[I+1];++q)F[q]=q-E[I]<<5|I;return[E,F]},a=o(n,2),l=a[0],c=a[1];l[28]=258,c[258]=28;for(var u=o(i,0)[0],f=new t(32768),d=0;d<32768;++d){var p=(43690&d)>>>1|(21845&d)<<1;p=(61680&(p=(52428&p)>>>2|(13107&p)<<2))>>>4|(3855&p)<<4,f[d]=((65280&p)>>>8|(255&p)<<8)>>>1}var m=function(T,P,E){for(var I=T.length,F=0,q=new t(P);F<I;++F)++q[T[F]-1];var J,O=new t(P);for(F=0;F<P;++F)O[F]=O[F-1]+q[F-1]<<1;if(E){J=new t(1<<P);var N=15-P;for(F=0;F<I;++F)if(T[F])for(var M=F<<4|T[F],C=P-T[F],U=O[T[F]-1]++<<C,B=U|(1<<C)-1;U<=B;++U)J[f[U]>>>N]=M}else for(J=new t(I),F=0;F<I;++F)T[F]&&(J[F]=f[O[T[F]-1]++]>>>15-T[F]);return J},g=new e(288);for(d=0;d<144;++d)g[d]=8;for(d=144;d<256;++d)g[d]=9;for(d=256;d<280;++d)g[d]=7;for(d=280;d<288;++d)g[d]=8;var _=new e(32);for(d=0;d<32;++d)_[d]=5;var v=m(g,9,1),S=m(_,5,1),x=function(T){for(var P=T[0],E=1;E<T.length;++E)T[E]>P&&(P=T[E]);return P},b=function(T,P,E){var I=P/8|0;return(T[I]|T[I+1]<<8)>>(7&P)&E},A=function(T,P){var E=P/8|0;return(T[E]|T[E+1]<<8|T[E+2]<<16)>>(7&P)},w=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],y=function(T,P,E){var I=new Error(P||w[T]);if(I.code=T,Error.captureStackTrace&&Error.captureStackTrace(I,y),!E)throw I;return I},R=function(T,P,E){var I=T.length;if(!I||E&&!E.l&&I<5)return P||new e(0);var F=!P||E,q=!E||E.i;E||(E={}),P||(P=new e(3*I));var J,O=function(j){var ye=P.length;if(j>ye){var pe=new e(Math.max(2*ye,j));pe.set(P),P=pe}},N=E.f||0,M=E.p||0,C=E.b||0,U=E.l,B=E.d,L=E.m,W=E.n,z=8*I;do{if(!U){E.f=N=b(T,M,1);var V=b(T,M+1,3);if(M+=3,!V){var K=T[(ee=((J=M)/8|0)+(7&J&&1)+4)-4]|T[ee-3]<<8,ne=ee+K;if(ne>I){q&&y(0);break}F&&O(C+K),P.set(T.subarray(ee,ne),C),E.b=C+=K,E.p=M=8*ne;continue}if(V==1)U=v,B=S,L=9,W=5;else if(V==2){var Z=b(T,M,31)+257,Y=b(T,M+10,15)+4,fe=Z+b(T,M+5,31)+1;M+=14;for(var he=new e(fe),te=new e(19),re=0;re<Y;++re)te[s[re]]=b(T,M+3*re,7);M+=3*Y;var se=x(te),X=(1<<se)-1,ae=m(te,se,1);for(re=0;re<fe;){var ee,H=ae[b(T,M,X)];if(M+=15&H,(ee=H>>>4)<16)he[re++]=ee;else{var _e=0,ie=0;for(ee==16?(ie=3+b(T,M,3),M+=2,_e=he[re-1]):ee==17?(ie=3+b(T,M,7),M+=3):ee==18&&(ie=11+b(T,M,127),M+=7);ie--;)he[re++]=_e}}var ce=he.subarray(0,Z),Q=he.subarray(Z);L=x(ce),W=x(Q),U=m(ce,L,1),B=m(Q,W,1)}else y(1);if(M>z){q&&y(0);break}}F&&O(C+131072);for(var we=(1<<L)-1,de=(1<<W)-1,le=M;;le=M){var ge=(_e=U[A(T,M)&we])>>>4;if((M+=15&_e)>z){q&&y(0);break}if(_e||y(2),ge<256)P[C++]=ge;else{if(ge==256){le=M,U=null;break}var De=ge-254;if(ge>264){var Be=n[re=ge-257];De=b(T,M,(1<<Be)-1)+l[re],M+=Be}var Ye=B[A(T,M)&de],Ve=Ye>>>4;if(Ye||y(3),M+=15&Ye,Q=u[Ve],Ve>3&&(Be=i[Ve],Q+=A(T,M)&(1<<Be)-1,M+=Be),M>z){q&&y(0);break}F&&O(C+131072);for(var Se=C+De;C<Se;C+=4)P[C]=P[C-Q],P[C+1]=P[C+1-Q],P[C+2]=P[C+2-Q],P[C+3]=P[C+3-Q];C=Se}}E.l=U,E.p=le,E.b=C,U&&(N=1,E.m=L,E.d=B,E.n=W)}while(!N);return C==P.length?P:(function(j,ye,pe){(ye==null||ye<0)&&(ye=0),(pe==null||pe>j.length)&&(pe=j.length);var Ee=new(j instanceof t?t:j instanceof r?r:e)(pe-ye);return Ee.set(j.subarray(ye,pe)),Ee})(P,0,C)},D=new e(0),G=typeof TextDecoder<"u"&&new TextDecoder;try{G.decode(D,{stream:!0})}catch{}return h.convert_streams=function(T){var P=new DataView(T),E=0;function I(){var Z=P.getUint16(E);return E+=2,Z}function F(){var Z=P.getUint32(E);return E+=4,Z}function q(Z){K.setUint16(ne,Z),ne+=2}function J(Z){K.setUint32(ne,Z),ne+=4}for(var O={signature:F(),flavor:F(),length:F(),numTables:I(),reserved:I(),totalSfntSize:F(),majorVersion:I(),minorVersion:I(),metaOffset:F(),metaLength:F(),metaOrigLength:F(),privOffset:F(),privLength:F()},N=0;Math.pow(2,N)<=O.numTables;)N++;N--;for(var M=16*Math.pow(2,N),C=16*O.numTables-M,U=12,B=[],L=0;L<O.numTables;L++)B.push({tag:F(),offset:F(),compLength:F(),origLength:F(),origChecksum:F()}),U+=16;var W,z=new Uint8Array(12+16*B.length+B.reduce((function(Z,Y){return Z+Y.origLength+4}),0)),V=z.buffer,K=new DataView(V),ne=0;return J(O.flavor),q(O.numTables),q(M),q(N),q(C),B.forEach((function(Z){J(Z.tag),J(Z.origChecksum),J(U),J(Z.origLength),Z.outOffset=U,(U+=Z.origLength)%4!=0&&(U+=4-U%4)})),B.forEach((function(Z){var Y,fe=T.slice(Z.offset,Z.offset+Z.compLength);if(Z.compLength!=Z.origLength){var he=new Uint8Array(Z.origLength);Y=new Uint8Array(fe,2),R(Y,he)}else he=new Uint8Array(fe);z.set(he,Z.outOffset);var te=0;(U=Z.outOffset+Z.origLength)%4!=0&&(te=4-U%4),z.set(new Uint8Array(te).buffer,Z.outOffset+Z.origLength),W=U+te})),V.slice(0,W)},Object.defineProperty(h,"__esModule",{value:!0}),h})({}).convert_streams}function qu(h,e){let t={M:2,L:2,Q:4,C:6,Z:0},r={C:"18g,ca,368,1kz",D:"17k,6,2,2+4,5+c,2+6,2+1,10+1,9+f,j+11,2+1,a,2,2+1,15+2,3,j+2,6+3,2+8,2,2,2+1,w+a,4+e,3+3,2,3+2,3+5,23+w,2f+4,3,2+9,2,b,2+3,3,1k+9,6+1,3+1,2+2,2+d,30g,p+y,1,1+1g,f+x,2,sd2+1d,jf3+4,f+3,2+4,2+2,b+3,42,2,4+2,2+1,2,3,t+1,9f+w,2,el+2,2+g,d+2,2l,2+1,5,3+1,2+1,2,3,6,16wm+1v",R:"17m+3,2,2,6+3,m,15+2,2+2,h+h,13,3+8,2,2,3+1,2,p+1,x,5+4,5,a,2,2,3,u,c+2,g+1,5,2+1,4+1,5j,6+1,2,b,2+2,f,2+1,1s+2,2,3+1,7,1ez0,2,2+1,4+4,b,4,3,b,42,2+2,4,3,2+1,2,o+3,ae,ep,x,2o+2,3+1,3,5+1,6",L:"x9u,jff,a,fd,jv",T:"4t,gj+33,7o+4,1+1,7c+18,2,2+1,2+1,2,21+a,2,1b+k,h,2u+6,3+5,3+1,2+3,y,2,v+q,2k+a,1n+8,a,p+3,2+8,2+2,2+4,18+2,3c+e,2+v,1k,2,5+7,5,4+6,b+1,u,1n,5+3,9,l+1,r,3+1,1m,5+1,5+1,3+2,4,v+1,4,c+1,1m,5+4,2+1,5,l+1,n+5,2,1n,3,2+3,9,8+1,c+1,v,1q,d,1f,4,1m+2,6+2,2+3,8+1,c+1,u,1n,3,7,6+1,l+1,t+1,1m+1,5+3,9,l+1,u,21,8+2,2,2j,3+6,d+7,2r,3+8,c+5,23+1,s,2,2,1k+d,2+4,2+1,6+a,2+z,a,2v+3,2+5,2+1,3+1,q+1,5+2,h+3,e,3+1,7,g,jk+2,qb+2,u+2,u+1,v+1,1t+1,2+6,9,3+a,a,1a+2,3c+1,z,3b+2,5+1,a,7+2,64+1,3,1n,2+6,2,2,3+7,7+9,3,1d+d,1,1+1,1s+3,1d,2+4,2,6,15+8,d+1,x+3,3+1,2+2,1l,2+1,4,2+2,1n+7,3+1,49+2,2+c,2+6,5,7,4+1,5j+1l,2+4,ek,3+1,r+4,1e+4,6+5,2p+c,1+3,1,1+2,1+b,2db+2,3y,2p+v,ff+3,30+1,n9x,1+2,2+9,x+1,29+1,7l,4,5,q+1,6,48+1,r+h,e,13+7,q+a,1b+2,1d,3+3,3+1,14,1w+5,3+1,3+1,d,9,1c,1g,2+2,3+1,6+1,2,17+1,9,6n,3,5,fn5,ki+f,h+f,5s,6y+2,ea,6b,46+4,1af+2,2+1,6+3,15+2,5,4m+1,fy+3,as+1,4a+a,4x,1j+e,1l+2,1e+3,3+1,1y+2,11+4,2+7,1r,d+1,1h+8,b+3,3,2o+2,3,2+1,7,4h,4+7,m+1,1m+1,4,12+6,4+4,5g+7,3+2,2,o,2d+5,2,5+1,2+1,6n+3,7+1,2+1,s+1,2e+7,3,2+1,2z,2,3+5,2,2u+2,3+3,2+4,78+8,2+1,75+1,2,5,41+3,3+1,5,x+9,15+5,3+3,9,a+5,3+2,1b+c,2+1,bb+6,2+5,2,2b+l,3+6,2+1,2+1,3f+5,4,2+1,2+6,2,21+1,4,2,9o+1,470+8,at4+4,1o+6,t5,1s+3,2a,f5l+1,2+3,43o+2,a+7,1+7,3+6,v+3,45+2,1j0+1i,5+1d,9,f,n+4,2+e,11t+6,2+g,3+6,2+1,2+4,7a+6,c6+3,15t+6,32+6,1,gzau,v+2n,3l+6n"},n=1,i=2,s=4,o=8,a=16,l=32,c;function u(w){if(!c){let y={R:i,L:n,D:s,C:a,U:l,T:o};c=new Map;for(let R in r){let D=0;r[R].split(",").forEach(G=>{let[T,P]=G.split("+");T=parseInt(T,36),P=P?parseInt(P,36):0,c.set(D+=T,y[R]);for(let E=P;E--;)c.set(++D,y[R])})}}return c.get(w)||l}let f=1,d=2,p=3,m=4,g=[null,"isol","init","fina","medi"];function _(w){let y=new Uint8Array(w.length),R=l,D=f,G=-1;for(let T=0;T<w.length;T++){let P=w.codePointAt(T),E=u(P)|0,I=f;E&o||(R&(n|s|a)?E&(i|s|a)?(I=p,(D===f||D===p)&&y[G]++):E&(n|l)&&(D===d||D===m)&&y[G]--:R&(i|l)&&(D===d||D===m)&&y[G]--,D=y[T]=I,R=E,G=T,P>65535&&T++)}return y}function v(w,y){let R=[];for(let G=0;G<y.length;G++){let T=y.codePointAt(G);T>65535&&G++,R.push(h.U.codeToGlyph(w,T))}let D=w.GSUB;if(D){let{lookupList:G,featureList:T}=D,P,E=/^(rlig|liga|mset|isol|init|fina|medi|half|pres|blws|ccmp)$/,I=[];T.forEach(F=>{if(E.test(F.tag))for(let q=0;q<F.tab.length;q++){if(I[F.tab[q]])continue;I[F.tab[q]]=!0;let J=G[F.tab[q]],O=/^(isol|init|fina|medi)$/.test(F.tag);O&&!P&&(P=_(y));for(let N=0;N<R.length;N++)(!P||!O||g[P[N]]===F.tag)&&h.U._applySubs(R,N,J,G)}})}return R}function S(w,y){let R=new Int16Array(y.length*3),D=0;for(;D<y.length;D++){let E=y[D];if(E===-1)continue;R[D*3+2]=w.hmtx.aWidth[E];let I=w.GPOS;if(I){let F=I.lookupList;for(let q=0;q<F.length;q++){let J=F[q];for(let O=0;O<J.tabs.length;O++){let N=J.tabs[O];if(J.ltype===1){if(h._lctf.coverageIndex(N.coverage,E)!==-1&&N.pos){P(N.pos,D);break}}else if(J.ltype===2){let M=null,C=G();if(C!==-1){let U=h._lctf.coverageIndex(N.coverage,y[C]);if(U!==-1){if(N.fmt===1){let B=N.pairsets[U];for(let L=0;L<B.length;L++)B[L].gid2===E&&(M=B[L])}else if(N.fmt===2){let B=h.U._getGlyphClass(y[C],N.classDef1),L=h.U._getGlyphClass(E,N.classDef2);M=N.matrix[B][L]}if(M){M.val1&&P(M.val1,C),M.val2&&P(M.val2,D);break}}}}else if(J.ltype===4){let M=h._lctf.coverageIndex(N.markCoverage,E);if(M!==-1){let C=G(T),U=C===-1?-1:h._lctf.coverageIndex(N.baseCoverage,y[C]);if(U!==-1){let B=N.markArray[M],L=N.baseArray[U][B.markClass];R[D*3]=L.x-B.x+R[C*3]-R[C*3+2],R[D*3+1]=L.y-B.y+R[C*3+1];break}}}else if(J.ltype===6){let M=h._lctf.coverageIndex(N.mark1Coverage,E);if(M!==-1){let C=G();if(C!==-1){let U=y[C];if(x(w,U)===3){let B=h._lctf.coverageIndex(N.mark2Coverage,U);if(B!==-1){let L=N.mark1Array[M],W=N.mark2Array[B][L.markClass];R[D*3]=W.x-L.x+R[C*3]-R[C*3+2],R[D*3+1]=W.y-L.y+R[C*3+1];break}}}}}}}}else if(w.kern&&!w.cff){let F=G();if(F!==-1){let q=w.kern.glyph1.indexOf(y[F]);if(q!==-1){let J=w.kern.rval[q].glyph2.indexOf(E);J!==-1&&(R[F*3+2]+=w.kern.rval[q].vals[J])}}}}return R;function G(E){for(let I=D-1;I>=0;I--)if(y[I]!==-1&&(!E||E(y[I])))return I;return-1}function T(E){return x(w,E)===1}function P(E,I){for(let F=0;F<3;F++)R[I*3+F]+=E[F]||0}}function x(w,y){let R=w.GDEF&&w.GDEF.glyphClassDef;return R?h.U._getGlyphClass(y,R):0}function b(...w){for(let y=0;y<w.length;y++)if(typeof w[y]=="number")return w[y]}function A(w){let y=Object.create(null),R=w["OS/2"],D=w.hhea,G=w.head.unitsPerEm,T=b(R&&R.sTypoAscender,D&&D.ascender,G),P={unitsPerEm:G,ascender:T,descender:b(R&&R.sTypoDescender,D&&D.descender,0),capHeight:b(R&&R.sCapHeight,T),xHeight:b(R&&R.sxHeight,T),lineGap:b(R&&R.sTypoLineGap,D&&D.lineGap),supportsCodePoint(E){return h.U.codeToGlyph(w,E)>0},forEachGlyph(E,I,F,q){let J=0,O=1/P.unitsPerEm*I,N=v(w,E),M=0,C=S(w,N);return N.forEach((U,B)=>{if(U!==-1){let L=y[U];if(!L){let{cmds:W,crds:z}=h.U.glyphToPath(w,U),V="",K=0;for(let he=0,te=W.length;he<te;he++){let re=t[W[he]];V+=W[he];for(let se=1;se<=re;se++)V+=(se>1?",":"")+z[K++]}let ne,Z,Y,fe;if(z.length){ne=Z=1/0,Y=fe=-1/0;for(let he=0,te=z.length;he<te;he+=2){let re=z[he],se=z[he+1];re<ne&&(ne=re),se<Z&&(Z=se),re>Y&&(Y=re),se>fe&&(fe=se)}}else ne=Y=Z=fe=0;L=y[U]={index:U,advanceWidth:w.hmtx.aWidth[U],xMin:ne,yMin:Z,xMax:Y,yMax:fe,path:V}}q.call(null,L,J+C[B*3]*O,C[B*3+1]*O,M),J+=C[B*3+2]*O,F&&(J+=F*I)}M+=E.codePointAt(M)>65535?2:1}),J}};return P}return function(y){let R=new Uint8Array(y,0,4),D=h._bin.readASCII(R,0,4);if(D==="wOFF")y=e(y);else if(D==="wOF2")throw new Error("woff2 fonts not supported");return A(h.parse(y)[0])}}var Zu=xn({name:"Typr Font Parser",dependencies:[Xu,Yu,qu],init(h,e,t){let r=h(),n=e();return t(r,n)}});function Ju(){return(function(h){var e=function(){this.buckets=new Map};e.prototype.add=function(S){var x=S>>5;this.buckets.set(x,(this.buckets.get(x)||0)|1<<(31&S))},e.prototype.has=function(S){var x=this.buckets.get(S>>5);return x!==void 0&&(x&1<<(31&S))!=0},e.prototype.serialize=function(){var S=[];return this.buckets.forEach((function(x,b){S.push((+b).toString(36)+":"+x.toString(36))})),S.join(",")},e.prototype.deserialize=function(S){var x=this;this.buckets.clear(),S.split(",").forEach((function(b){var A=b.split(":");x.buckets.set(parseInt(A[0],36),parseInt(A[1],36))}))};var t=Math.pow(2,8),r=t-1,n=~r;function i(S){var x=(function(A){return A&n})(S).toString(16),b=(function(A){return(A&n)+t-1})(S).toString(16);return"codepoint-index/plane"+(S>>16)+"/"+x+"-"+b+".json"}function s(S,x){var b=S&r,A=x.codePointAt(b/6|0);return((A=(A||48)-48)&1<<b%6)!=0}function o(S,x){var b;(b=S,b.replace(/U\+/gi,"").replace(/^,+|,+$/g,"").split(/,+/).map((function(A){return A.split("-").map((function(w){return parseInt(w.trim(),16)}))}))).forEach((function(A){var w=A[0],y=A[1];y===void 0&&(y=w),x(w,y)}))}function a(S,x){o(S,(function(b,A){for(var w=b;w<=A;w++)x(w)}))}var l={},c={},u=new WeakMap,f="https://cdn.jsdelivr.net/gh/lojjic/unicode-font-resolver@v1.0.1/packages/data";function d(S){var x=u.get(S);return x||(x=new e,a(S.ranges,(function(b){return x.add(b)})),u.set(S,x)),x}var p,m=new Map;function g(S,x,b){return S[x]?x:S[b]?b:(function(A){for(var w in A)return w})(S)}function _(S,x){var b=x;if(!S.includes(b)){b=1/0;for(var A=0;A<S.length;A++)Math.abs(S[A]-x)<Math.abs(b-x)&&(b=S[A])}return b}function v(S){return p||(p=new Set,a("9-D,20,85,A0,1680,2000-200A,2028-202F,205F,3000",(function(x){p.add(x)}))),p.has(S)}return h.CodePointSet=e,h.clearCache=function(){l={},c={}},h.getFontsForString=function(S,x){x===void 0&&(x={});var b,A=x.lang;A===void 0&&(A=/\p{Script=Hangul}/u.test(b=S)?"ko":/\p{Script=Hiragana}|\p{Script=Katakana}/u.test(b)?"ja":"en");var w=x.category;w===void 0&&(w="sans-serif");var y=x.style;y===void 0&&(y="normal");var R=x.weight;R===void 0&&(R=400);var D=(x.dataUrl||f).replace(/\/$/g,""),G=new Map,T=new Uint8Array(S.length),P={},E={},I=new Array(S.length),F=new Map,q=!1;function J(M){var C=m.get(M);return C||(C=fetch(D+"/"+M).then((function(U){if(!U.ok)throw new Error(U.statusText);return U.json().then((function(B){if(!Array.isArray(B)||B[0]!==1)throw new Error("Incorrect schema version; need 1, got "+B[0]);return B[1]}))})).catch((function(U){if(D!==f)return q||(console.error('unicode-font-resolver: Failed loading from dataUrl "'+D+'", trying default CDN. '+U.message),q=!0),D=f,m.delete(M),J(M);throw U})),m.set(M,C)),C}for(var O=function(M){var C=S.codePointAt(M),U=i(C);I[M]=U,l[U]||F.has(U)||F.set(U,J(U).then((function(B){l[U]=B}))),C>65535&&(M++,N=M)},N=0;N<S.length;N++)O(N);return Promise.all(F.values()).then((function(){F.clear();for(var M=function(U){var B=S.codePointAt(U),L=null,W=l[I[U]],z=void 0;for(var V in W){var K=E[V];if(K===void 0&&(K=E[V]=new RegExp(V).test(A||"en")),K){for(var ne in z=V,W[V])if(s(B,W[V][ne])){L=ne;break}break}}if(!L){e:for(var Z in W)if(Z!==z){for(var Y in W[Z])if(s(B,W[Z][Y])){L=Y;break e}}}L||(console.debug("No font coverage for U+"+B.toString(16)),L="latin"),I[U]=L,c[L]||F.has(L)||F.set(L,J("font-meta/"+L+".json").then((function(fe){c[L]=fe}))),B>65535&&(U++,C=U)},C=0;C<S.length;C++)M(C);return Promise.all(F.values())})).then((function(){for(var M,C=null,U=0;U<S.length;U++){var B=S.codePointAt(U);if(C&&(v(B)||d(C).has(B)))T[U]=T[U-1];else{C=c[I[U]];var L=P[C.id];if(!L){var W=C.typeforms,z=g(W,w,"sans-serif"),V=g(W[z],y,"normal"),K=_((M=W[z])===null||M===void 0?void 0:M[V],R);L=P[C.id]=D+"/font-files/"+C.id+"/"+z+"."+V+"."+K+".woff"}var ne=G.get(L);ne==null&&(ne=G.size,G.set(L,ne)),T[U]=ne}B>65535&&(U++,T[U]=T[U-1])}return{fontUrls:Array.from(G.keys()),chars:T}}))},Object.defineProperty(h,"__esModule",{value:!0}),h})({})}function Ku(h,e){let t=Object.create(null),r=Object.create(null);function n(s,o,a){let l=c=>{let u=c instanceof Error?c.message:String(c);c=new Error(`Failure loading font ${s}: ${u}`),console.error(c),a(c)};try{let c=new XMLHttpRequest;c.open("get",s,!0),c.responseType="arraybuffer",c.onload=function(){if(c.status>=400||c.status===0)l(new Error(`HTTP ${c.status} ${c.statusText}`.trim()));else{let u;try{u=h(c.response),u.src=s}catch(f){l(f);return}o(u)}},c.onerror=()=>l(new Error("Network error")),c.send()}catch(c){l(c)}}function i(s,o,a){let l=t[s],c={onLoad:o,onError:a};l?o(l):r[s]?r[s].push(c):(r[s]=[c],n(s,u=>{u.src=s,t[s]=u;let f=r[s];delete r[s],f.forEach(d=>d.onLoad(u))},u=>{let f=r[s];delete r[s],f.forEach(d=>d.onError(u))}))}return function(s,o,{lang:a,fonts:l=[],style:c="normal",weight:u="normal",styleRanges:f,unicodeFontsURL:d}={},p){let m=!1;function g(y){m||(m=!0,p&&p(y instanceof Error?y:new Error(""+y)))}let _=new Uint8Array(s.length),v=[];s.length||A();let S=new Map,x=[];if(c!=="italic"&&(c="normal"),typeof u!="number"&&(u=u==="bold"?700:400),l&&!Array.isArray(l)&&(l=[l]),l=l.map(y=>typeof y=="string"?{src:y}:y).filter(y=>!y.lang||y.lang.test(a)).reverse(),l.length){let G=0;(function T(P=0){for(let E=P,I=s.length;E<I;E++){let F=s.codePointAt(E);if((G===1&&v[_[E-1]].supportsCodePoint(F)||E>0&&/\s/.test(s[E]))&&!(f&&f[E]&&f[E].font))_[E]=_[E-1],G===2&&(x[x.length-1][1]=E);else{let q=!1;if(f&&f[E]&&f[E].font){let J=t[f[E].font];if(!J){i(f[E].font,()=>{T(E)},g);return}if(J.supportsCodePoint(F)){let O=S.get(J);typeof O!="number"&&(O=v.length,v.push(J),S.set(J,O)),_[E]=O,G=1,q=!0}}if(!q)for(let J=_[E],O=l.length;J<=O;J++)if(J===O){let N=G===2?x[(x.length||1)-1]:x[x.length]=[E,E];N[1]=E,G=2}else{_[E]=J;let{src:N,unicodeRange:M}=l.find(C=>C.label==="default")||l[0]||{};if(N&&(!M||w(F,M))){let C=t[N];if(!C){i(N,()=>{T(E)},g);return}if(C.supportsCodePoint(F)){let U=S.get(C);typeof U!="number"&&(U=v.length,v.push(C),S.set(C,U)),_[E]=U,G=1;break}}}}F>65535&&E+1<I&&(_[E+1]=_[E],E++,G===2&&(x[x.length-1][1]=E))}b()})()}else x.push([0,s.length-1]),b();function b(){if(x.length){let y=x.map(R=>s.substring(R[0],R[1]+1)).join(`
`);e.getFontsForString(y,{lang:a||void 0,style:c,weight:u,dataUrl:d}).then(({fontUrls:R,chars:D})=>{let G=v.length,T=0;x.forEach(E=>{for(let I=0,F=E[1]-E[0];I<=F;I++)_[E[0]+I]=D[T++]+G;T++});let P=0;R.length?R.forEach((E,I)=>{i(E,F=>{v[I+G]=F,++P===R.length&&A()},g)}):A()},g)}else A()}function A(){m||(m=!0,o({chars:_,fonts:v}))}function w(y,R){for(let D=0;D<R.length;D++){let[G,T=G]=R[D];if(G<=y&&y<=T)return!0}return!1}}}var ju=xn({name:"FontResolver",dependencies:[Ku,Zu,Ju],init(h,e,t){return h(e,t())}});function $u(h,e){let r=/[\u00AD\u034F\u061C\u115F-\u1160\u17B4-\u17B5\u180B-\u180E\u200B-\u200F\u202A-\u202E\u2060-\u206F\u3164\uFE00-\uFE0F\uFEFF\uFFA0\uFFF0-\uFFF8]/,n="[^\\S\\u00A0]",i=new RegExp(`${n}|[\\-\\u007C\\u00AD\\u2010\\u2012-\\u2014\\u2027\\u2056\\u2E17\\u2E40]`);function s(m,g){let _=Object.keys(g).map(Number).sort((S,x)=>S-x),v=[];for(let S of m){let x=S.start,b;for(let A of _)if(A<=x)b=g[A];else break;for(let A of _)A>x&&A<=S.end&&(v.push({start:x,end:A-1,fontObj:S.fontObj,fontSize:b}),x=A,b=g[A]);v.push({start:x,end:S.end,fontObj:S.fontObj,fontSize:b})}return v}function o({text:m,lang:g,fonts:_,style:v,weight:S,preResolvedFonts:x,unicodeFontsURL:b,styleRanges:A},w,y){let R=({chars:D,fonts:G})=>{let T,P,E=[];for(let I=0;I<D.length;I++)D[I]!==P?(P=D[I],E.push(T={start:I,end:I,fontObj:G[D[I]]})):T.end=I;w(E)};x?R(x):h(m,R,{lang:g,fonts:_,style:v,weight:S,styleRanges:A,unicodeFontsURL:b},y)}function a({text:m="",font:g,lang:_,sdfGlyphSize:v=64,fontSize:S=400,fontWeight:x=1,fontStyle:b="normal",letterSpacing:A=0,lineHeight:w="normal",maxWidth:y=1/0,direction:R,textAlign:D="left",textIndent:G=0,whiteSpace:T="normal",overflowWrap:P="normal",anchorX:E=0,anchorY:I=0,metricsOnly:F=!1,unicodeFontsURL:q,preResolvedFonts:J=null,includeCaretPositions:O=!1,chunkedBoundsSize:N=8192,colorRanges:M=null,styleRanges:C=null,sizeRanges:U=null,valignRanges:B=null},L,W){let z=f(),V={fontLoad:0,typesetting:0};m.indexOf("\r")>-1&&(console.info("Typesetter: got text with \\r chars; normalizing to \\n"),m=m.replace(/\r\n/g,`
`).replace(/\r/g,`
`)),S=+S,A=+A,y=+y,w=w||"normal",G=+G,o({text:m,lang:_,style:b,weight:x,fonts:typeof g=="string"?[{src:g}]:g,unicodeFontsURL:q,preResolvedFonts:J,styleRanges:C},K=>{V.fontLoad=f()-z;let ne=isFinite(y),Z=null,Y=null,fe=null,he=null,te=null,re=null,se=null,X=null,ae=null,ee=0,H=0,_e=T!=="nowrap",ie=new Map,ce=f(),Q=G,we=0,de=new d,le=[de],ge=null;if(B){let j=Object.keys(B).map(Number).sort((Ee,be)=>Ee-be);ge=new Array(m.length).fill(null);let ye=null,pe=0;for(let Ee=0;Ee<m.length;Ee++){for(;pe<j.length&&j[pe]<=Ee;)ye=B[j[pe++]];ge[Ee]=ye}}(U?s(K,U):K).forEach(j=>{let{fontObj:ye}=j,{ascender:pe,descender:Ee,unitsPerEm:be,lineGap:Ie,capHeight:Pe,xHeight:Ot}=ye,ke=j.fontSize||S,pt=U?`${ye.src}:${ke}`:ye,ze=ie.get(pt);if(!ze){let Re=ke/be,Te=w==="normal"?(pe-Ee+Ie)*Re:w*ke,Ae=(Te-(pe-Ee)*Re)/2,Ge=Math.min(Te,(pe-Ee)*Re),Fe=(pe+Ee)/2*Re+Ge/2;ze={index:ie.size,src:ye.src,fontObj:ye,fontSizeMult:Re,unitsPerEm:be,ascender:pe*Re,descender:Ee*Re,capHeight:Pe*Re,xHeight:Ot*Re,lineHeight:Te,baseline:-Ae-pe*Re,caretTop:Fe,caretBottom:Fe-Ge},ie.set(pt,ze)}let{fontSizeMult:je}=ze,at=m.slice(j.start,j.end+1),Bt,qe;ye.forEachGlyph(at,ke,A,(Re,Te,Ae,Ge)=>{Te+=we,Ge+=j.start,Bt=Te,qe=Re;let Fe=m.charAt(Ge),Me=Re.advanceWidth*je,Ze=de.count,He;if("isEmpty"in Re||(Re.isWhitespace=!!Fe&&new RegExp(n).test(Fe),Re.canBreakAfter=!!Fe&&i.test(Fe),Re.isEmpty=Re.xMin===Re.xMax||Re.yMin===Re.yMax||r.test(Fe)),!Re.isWhitespace&&!Re.isEmpty&&H++,_e&&ne&&!Re.isWhitespace&&Te+Me+Q>y&&Ze){if(de.glyphAt(Ze-1).glyphObj.canBreakAfter)He=new d,Q=-Te;else for(let ot=Ze;ot--;)if(ot===0&&P==="break-word"){He=new d,Q=-Te;break}else if(de.glyphAt(ot).glyphObj.canBreakAfter){He=de.splitAt(ot+1);let It=He.glyphAt(0).x;Q-=It;for(let kt=He.count;kt--;)He.glyphAt(kt).x-=It;break}He&&(de.isSoftWrapped=!0,de=He,le.push(de),ee=y)}let Ne=de.glyphAt(de.count);Ne.glyphObj=Re,Ne.x=Te+Q;let We=ge&&ge[Ge];Ne.y=Ae+(typeof We=="number"?We:0),Ne.width=Me,Ne.charIndex=Ge,Ne.fontData=ze,Fe===`
`&&(de=new d,le.push(de),Q=-(Te+Me+A*ke)+G)}),we=Bt+qe.advanceWidth*je+A*ke});let Be=0;le.forEach(j=>{let ye=!0;for(let pe=j.count;pe--;){let Ee=j.glyphAt(pe);ye&&!Ee.glyphObj.isWhitespace&&(j.width=Ee.x+Ee.width,j.width>ee&&(ee=j.width),ye=!1);let{lineHeight:be,capHeight:Ie,xHeight:Pe,baseline:Ot,ascender:ke,descender:pt}=Ee.fontData;be>j.lineHeight&&(j.lineHeight=be);let ze=Ot-j.baseline;ze<0&&(j.baseline+=ze,j.cap+=ze,j.ex+=ze),j.cap=Math.max(j.cap,j.baseline+Ie),j.ex=Math.max(j.ex,j.baseline+Pe),ke>j.ascender&&(j.ascender=ke),pt<j.descender&&(j.descender=pt)}j.baseline-=Be,j.cap-=Be,j.ex-=Be,Be+=j.lineHeight});let Ye=0,Ve=0;if(E&&(typeof E=="number"?Ye=-E:typeof E=="string"&&(Ye=-ee*(E==="left"?0:E==="center"?.5:E==="right"?1:c(E)))),I&&(typeof I=="number"?Ve=-I:typeof I=="string"&&(Ve=I==="top"?0:I==="top-baseline"?-le[0].baseline:I==="top-cap"?-le[0].cap:I==="top-ex"?-le[0].ex:I==="middle"?Be/2:I==="bottom"?Be:I==="bottom-baseline"?-le[le.length-1].baseline:c(I)*Be)),!F){let j=e.getEmbeddingLevels(m,R);Z=new Uint16Array(H),Y=new Uint8Array(H),fe=new Float32Array(H*2),he={},X=[1/0,1/0,-1/0,-1/0],ae=[],O&&(se=new Float32Array(m.length*4)),M&&(te=new Uint8Array(H*3)),U&&(re=new Float32Array(H));let ye=0,pe=-1,Ee=-1,be,Ie;if(le.forEach((Pe,Ot)=>{let{count:ke,width:pt}=Pe;if(ke>0){let ze=0;for(let Te=ke;Te--&&Pe.glyphAt(Te).glyphObj.isWhitespace;)ze++;let je=0,at=0;if(D==="center")je=(ee-pt)/2;else if(D==="right")je=ee-pt;else if(D==="justify"&&Pe.isSoftWrapped){let Te=0;for(let Ae=ke-ze;Ae--;)Pe.glyphAt(Ae).glyphObj.isWhitespace&&Te++;at=(ee-pt)/Te}if(at||je){let Te=0;for(let Ae=0;Ae<ke;Ae++){let Ge=Pe.glyphAt(Ae),Fe=Ge.glyphObj;Ge.x+=je+Te,at!==0&&Fe.isWhitespace&&Ae<ke-ze&&(Te+=at,Ge.width+=at)}}let Bt=e.getReorderSegments(m,j,Pe.glyphAt(0).charIndex,Pe.glyphAt(Pe.count-1).charIndex);for(let Te=0;Te<Bt.length;Te++){let[Ae,Ge]=Bt[Te],Fe=1/0,Me=-1/0;for(let Ze=0;Ze<ke;Ze++)if(Pe.glyphAt(Ze).charIndex>=Ae){let He=Ze,Ne=Ze;for(;Ne<ke;Ne++){let We=Pe.glyphAt(Ne);if(We.charIndex>Ge)break;Ne<ke-ze&&(Fe=Math.min(Fe,We.x),Me=Math.max(Me,We.x+We.width))}for(let We=He;We<Ne;We++){let ot=Pe.glyphAt(We);ot.x=Me-(ot.x+ot.width-Fe)}break}}let qe,Re=Te=>qe=Te;for(let Te=0;Te<ke;Te++){let Ae=Pe.glyphAt(Te);qe=Ae.glyphObj;let Ge=qe.index,Fe=j.levels[Ae.charIndex]&1;if(Fe){let Me=e.getMirroredCharacter(m[Ae.charIndex]);Me&&Ae.fontData.fontObj.forEachGlyph(Me,0,0,Re)}if(O){let{charIndex:Me,fontData:Ze}=Ae,He=Ae.x+Ye,Ne=Ae.x+Ae.width+Ye;se[Me*4]=Fe?Ne:He,se[Me*4+1]=Fe?He:Ne,se[Me*4+2]=Pe.baseline+Ze.caretBottom+Ve,se[Me*4+3]=Pe.baseline+Ze.caretTop+Ve;let We=Me-pe;We>1&&u(se,pe,We),pe=Me}if(M){let{charIndex:Me}=Ae;for(;Me>Ee;)Ee++,M.hasOwnProperty(Ee)&&(Ie=M[Ee])}if(!qe.isWhitespace&&!qe.isEmpty){let Me=ye++,{fontSizeMult:Ze,src:He,index:Ne}=Ae.fontData,We=he[He]||(he[He]={});We[Ge]||(We[Ge]={path:qe.path,pathBounds:[qe.xMin,qe.yMin,qe.xMax,qe.yMax]});let ot=Ae.x+Ye,It=Ae.y+Pe.baseline+Ve;fe[Me*2]=ot,fe[Me*2+1]=It;let kt=ot+qe.xMin*Ze,dn=It+qe.yMin*Ze,zt=ot+qe.xMax*Ze,$t=It+qe.yMax*Ze;kt<X[0]&&(X[0]=kt),dn<X[1]&&(X[1]=dn),zt>X[2]&&(X[2]=zt),$t>X[3]&&(X[3]=$t),Me%N===0&&(be={start:Me,end:Me,rect:[1/0,1/0,-1/0,-1/0]},ae.push(be)),be.end++;let Pt=be.rect;if(kt<Pt[0]&&(Pt[0]=kt),dn<Pt[1]&&(Pt[1]=dn),zt>Pt[2]&&(Pt[2]=zt),$t>Pt[3]&&(Pt[3]=$t),Z[Me]=Ge,Y[Me]=Ne,M){let bn=Me*3;te[bn]=Ie>>16&255,te[bn+1]=Ie>>8&255,te[bn+2]=Ie&255}re&&(re[Me]=Ae.fontData.fontSizeMult)}}}}),se){let Pe=m.length-pe;Pe>1&&u(se,pe,Pe)}}let Se=[];ie.forEach(({index:j,src:ye,unitsPerEm:pe,ascender:Ee,descender:be,lineHeight:Ie,capHeight:Pe,xHeight:Ot})=>{Se[j]={src:ye,unitsPerEm:pe,ascender:Ee,descender:be,lineHeight:Ie,capHeight:Pe,xHeight:Ot}}),V.typesetting=f()-ce,L({glyphIds:Z,glyphFontIndices:Y,glyphPositions:fe,glyphData:he,fontData:Se,caretPositions:se,glyphColors:te,glyphFontSizeMultipliers:re,chunkedBounds:ae,fontSize:S,topBaseline:Ve+le[0].baseline,blockBounds:[Ye,Ve-Be,Ye+ee,Ve],visibleBounds:X,timings:V})},W)}function l(m,g,_){a({...m,metricsOnly:!0},v=>{let[S,x,b,A]=v.blockBounds;g({width:b-S,height:A-x})},_)}function c(m){let g=m.match(/^([\d.]+)%$/),_=g?parseFloat(g[1]):NaN;return isNaN(_)?0:_/100}function u(m,g,_){let v=m[g*4],S=m[g*4+1],x=m[g*4+2],b=m[g*4+3],A=(S-v)/_;for(let w=0;w<_;w++){let y=(g+w)*4;m[y]=v+A*w,m[y+1]=v+A*(w+1),m[y+2]=x,m[y+3]=b}}function f(){return(self.performance||Date).now()}function d(){this.data=[]}let p=["glyphObj","x","y","width","charIndex","fontData"];return d.prototype={width:0,lineHeight:0,baseline:0,cap:0,ex:0,ascender:0,descender:0,isSoftWrapped:!1,get count(){return Math.ceil(this.data.length/p.length)},glyphAt(m){let g=d.flyweight;return g.data=this.data,g.index=m,g},splitAt(m){let g=new d;return g.data=this.data.splice(m*p.length),g}},d.flyweight=p.reduce((m,g,_,v)=>(Object.defineProperty(m,g,{get(){return this.data[this.index*p.length+_]},set(S){this.data[this.index*p.length+_]=S}}),m),{data:null,index:0}),{typeset:a,measure:l}}var Mn=()=>(self.performance||Date).now(),Cr=oa(),Po;function Qu(h,e,t,r,n,i,s,o,a,l,c=!0){return c?tf(h,e,t,r,n,i,s,o,a,l).then(null,u=>(Po||(console.warn("WebGL SDF generation failed, falling back to JS",u),Po=!0),Lo(h,e,t,r,n,i,s,o,a,l))):Lo(h,e,t,r,n,i,s,o,a,l)}var Ar=[],ef=5,da=0;function zo(){let h=Mn();for(;Ar.length&&Mn()-h<ef;)Ar.shift()();da=Ar.length?setTimeout(zo,0):0}var tf=(...h)=>new Promise((e,t)=>{Ar.push(()=>{let r=Mn();try{Cr.webgl.generateIntoCanvas(...h),e({timing:Mn()-r})}catch(n){t(n)}}),da||(da=setTimeout(zo,0))}),nf=4,rf=2e3,Uo={},sf=0;function Lo(h,e,t,r,n,i,s,o,a,l){let c="TroikaTextSDFGenerator_JS_"+sf++%nf,u=Uo[c];return u||(u=Uo[c]={workerModule:xn({name:c,workerId:c,dependencies:[oa,Mn],init(f,d){let p=f().javascript.generate;return function(...m){let g=d();return{textureData:p(...m),timing:d()-g}}},getTransferables(f){return[f.textureData.buffer]}}),requests:0,idleTimer:null}),u.requests++,clearTimeout(u.idleTimer),u.workerModule(h,e,t,r,n,i).then(({textureData:f,timing:d})=>{let p=Mn(),m=new Uint8Array(f.length*4);for(let g=0;g<f.length;g++)m[g*4+l]=f[g];return Cr.webglUtils.renderImageData(s,m,o,a,h,e,1<<3-l),d+=Mn()-p,--u.requests===0&&(u.idleTimer=setTimeout(()=>{wo(c)},rf)),{timing:d}})}function af(h){h._warm||(Cr.webgl.isSupported(h),h._warm=!0)}var of=Cr.webglUtils.resizeWebGLCanvasWithoutClearing,Sn={defaultFontURL:null,unicodeFontsURL:null,sdfGlyphSize:64,sdfMargin:1/16,sdfExponent:9,textureWidth:2048,useWorker:!0},ha=new xe,lf=!1;function Xn(){return(self.performance||Date).now()}var Do=Object.create(null);function cf(h,e){lf=!0,h=uf({},h);let t=Xn(),{defaultFontURL:r}=Sn,n=[];if(r&&n.push({label:"system",src:wr(r)}),h.font&&n.push({label:"default",src:wr(h.font)}),typeof h.text<"u"?h.text=""+h.text:h.text="",h.sdfGlyphSize=h.sdfGlyphSize||Sn.sdfGlyphSize,h.unicodeFontsURL=h.unicodeFontsURL||Sn.unicodeFontsURL,h.styleRanges){h.colorRanges={0:ha.set(h.color).getHex()};for(let[p,m]of Object.entries(h.styleRanges)){if(m===null&&(m={color:null,font:null,size:null,valign:null},h.styleRanges[p]=m),m.color!==void 0&&m.color!==null){let g=m.color;typeof g!="number"&&(g=ha.set(g).getHex()),h.colorRanges[p]=g}else m.color===null&&(h.colorRanges[p]=ha.set(h.color).getHex());if(m.font){let g=wr(m.font);h.styleRanges[p].font=g,n.map(_=>_.src).indexOf(g)===-1&&n.push({label:"style",src:g})}else m.font===null&&h.font&&(h.styleRanges[p].font=wr(h.font));if(m.size!==void 0&&m.size!==null){let g=+m.size;!isNaN(g)&&g>0&&(h.sizeRanges||(h.sizeRanges={}),h.sizeRanges[p]=g)}else m.size===null&&(h.sizeRanges||(h.sizeRanges={}),h.sizeRanges[p]=h.fontSize);m.valign!==void 0&&(h.valignRanges||(h.valignRanges={}),h.valignRanges[p]=m.valign)}}h.font=n,Object.freeze(h);let{textureWidth:i,sdfExponent:s}=Sn,{sdfGlyphSize:o}=h,a=i/o*4,l=Do[o];if(!l){let p=document.createElement("canvas");p.width=i,p.height=o*256/a,l=Do[o]={glyphCount:0,sdfGlyphSize:o,sdfCanvas:p,sdfTexture:new qt(p,void 0,void 0,void 0,_i,_i),contextLost:!1,glyphsByFont:new Map},l.sdfTexture.generateMipmaps=!1,hf(l)}let{sdfTexture:c,sdfCanvas:u}=l;(Sn.useWorker?Ho:df)(h).then(p=>{let{glyphIds:m,glyphFontIndices:g,fontData:_,glyphPositions:v,fontSize:S,glyphFontSizeMultipliers:x,timings:b}=p,A=[],w=new Float32Array(m.length*4),y=0,R=0,D=Xn(),G=_.map(F=>{let q=l.glyphsByFont.get(F.src);return q||l.glyphsByFont.set(F.src,q=new Map),q});m.forEach((F,q)=>{let J=g[q],{src:O,unitsPerEm:N}=_[J],M=G[J].get(F);if(!M){let{path:W,pathBounds:z}=p.glyphData[O][F],V=Math.max(z[2]-z[0],z[3]-z[1])/o*(Sn.sdfMargin*o+.5),K=l.glyphCount++,ne=[z[0]-V,z[1]-V,z[2]+V,z[3]+V];G[J].set(F,M={path:W,atlasIndex:K,sdfViewBox:ne}),A.push(M)}let{sdfViewBox:C}=M,U=v[R++],B=v[R++],L=x?x[q]:S/N;w[y++]=U+C[0]*L,w[y++]=B+C[1]*L,w[y++]=U+C[2]*L,w[y++]=B+C[3]*L,m[q]=M.atlasIndex}),b.quads=(b.quads||0)+(Xn()-D);let T=Xn();b.sdf={};let P=u.height,E=Math.ceil(l.glyphCount/a),I=Math.pow(2,Math.ceil(Math.log2(E*o)));I>P&&(console.info(`Increasing SDF texture size ${P}->${I}`),of(u,i,I),c.dispose()),Promise.all(A.map(F=>Go(F,l,h.gpuAccelerateSDF).then(({timing:q})=>{b.sdf[F.atlasIndex]=q}))).then(()=>{A.length&&!l.contextLost&&(Vo(l),c.needsUpdate=!0),b.sdfTotal=Xn()-T,b.total=Xn()-t,e(Object.freeze({parameters:h,sdfTexture:c,sdfGlyphSize:o,sdfExponent:s,glyphBounds:w,glyphAtlasIndices:m,glyphColors:p.glyphColors,caretPositions:p.caretPositions,chunkedBounds:p.chunkedBounds,ascender:p.ascender,descender:p.descender,lineHeight:p.lineHeight,capHeight:p.capHeight,xHeight:p.xHeight,topBaseline:p.topBaseline,blockBounds:p.blockBounds,visibleBounds:p.visibleBounds,timings:p.timings}))},d)},d);function d(p){e(null,p)}Promise.resolve().then(()=>{l.contextLost||af(u)})}function Go({path:h,atlasIndex:e,sdfViewBox:t},{sdfGlyphSize:r,sdfCanvas:n,contextLost:i},s){if(i)return Promise.resolve({timing:-1});let{textureWidth:o,sdfExponent:a}=Sn,l=Math.max(t[2]-t[0],t[3]-t[1]),c=Math.floor(e/4),u=c%(o/r)*r,f=Math.floor(c/(o/r))*r,d=e%4;return Qu(r,r,h,t,l,a,n,u,f,d,s)}function hf(h){let e=h.sdfCanvas;e.addEventListener("webglcontextlost",t=>{console.log("Context Lost",t),t.preventDefault(),h.contextLost=!0}),e.addEventListener("webglcontextrestored",t=>{console.log("Context Restored",t),h.contextLost=!1;let r=[];h.glyphsByFont.forEach(n=>{n.forEach(i=>{r.push(Go(i,h,!0))})}),Promise.all(r).then(()=>{Vo(h),h.sdfTexture.needsUpdate=!0})})}function uf(h,e){for(let t in e)e.hasOwnProperty(t)&&(h[t]=e[t]);return h}var Tr;function wr(h){return Tr||(Tr=typeof document>"u"?{}:document.createElement("a")),Tr.href=h,Tr.href}function Vo(h){if(typeof createImageBitmap!="function"){console.info("Safari<15: applying SDF canvas workaround");let{sdfCanvas:e,sdfTexture:t}=h,{width:r,height:n}=e,i=h.sdfCanvas.getContext("webgl"),s=t.image.data;(!s||s.length!==r*n*4)&&(s=new Uint8Array(r*n*4),t.image={width:r,height:n,data:s},t.flipY=!1,t.isDataTexture=!0),i.readPixels(0,0,r,n,i.RGBA,i.UNSIGNED_BYTE,s)}}var ff=xn({name:"Typesetter",dependencies:[$u,ju,Eo],init(h,e,t){return h(e,t())}}),Ho=xn({name:"Typesetter",dependencies:[ff],init(h){return function(e){return new Promise((t,r)=>{h.typeset(e,t,r)})}},getTransferables(h){let e=[];for(let t in h)h[t]&&h[t].buffer&&e.push(h[t].buffer);return e}}),df=Ho.onMainThread;var Fo={};function pf(h){let e=Fo[h];return e||(e=Fo[h]=new Dt(1,1,h,h).translate(.5,.5,0)),e}var mf="aTroikaGlyphBounds",No="aTroikaGlyphIndex",gf="aTroikaGlyphColor",pa=class extends gi{constructor(){super(),this.detail=1,this.curveRadius=0,this.groups=[{start:0,count:1/0,materialIndex:0},{start:0,count:1/0,materialIndex:1}],this.boundingSphere=new _n,this.boundingBox=new At,this.instanceCount=0,this.setDrawRange(0,0)}computeBoundingSphere(){}computeBoundingBox(){}set detail(e){if(e!==this._detail){this._detail=e,(typeof e!="number"||e<1)&&(e=1);let t=pf(e);["position","normal","uv"].forEach(r=>{this.attributes[r]=t.attributes[r].clone()}),this.setIndex(t.getIndex().clone())}}get detail(){return this._detail}set curveRadius(e){e!==this._curveRadius&&(this._curveRadius=e,this._updateBounds())}get curveRadius(){return this._curveRadius}updateGlyphs(e,t,r,n,i){this.updateAttributeData(mf,e,4),this.updateAttributeData(No,t,1),this.updateAttributeData(gf,i,3),this._blockBounds=r,this._chunkedBounds=n,this.instanceCount=t.length,this.setDrawRange(0,1/0),this._updateBounds()}_updateBounds(){let e=this._blockBounds;if(e){let{curveRadius:t,boundingBox:r}=this;if(t){let{PI:n,floor:i,min:s,max:o,sin:a,cos:l}=Math,c=n/2,u=n*2,f=Math.abs(t),d=e[0]/f,p=e[2]/f,m=i((d+c)/u)!==i((p+c)/u)?-f:s(a(d)*f,a(p)*f),g=i((d-c)/u)!==i((p-c)/u)?f:o(a(d)*f,a(p)*f),_=i((d+n)/u)!==i((p+n)/u)?f*2:o(f-l(d)*f,f-l(p)*f);r.min.set(m,e[1],t<0?-_:0),r.max.set(g,e[3],t<0?0:_)}else r.min.set(e[0],e[1],0),r.max.set(e[2],e[3],0);r.getBoundingSphere(this.boundingSphere)}}applyClipRect(e){let t=this.getAttribute(No).count,r=this._chunkedBounds;if(r)for(let n=r.length;n--;){t=r[n].end;let i=r[n].rect;if(i[1]<e.w&&i[3]>e.y&&i[0]<e.z&&i[2]>e.x)break}this.instanceCount=t}updateAttributeData(e,t,r){let n=this.getAttribute(e);if(t)if(n&&n.array.length===t.length)n.array.set(t),n.updateRange===void 0&&(n.updateRange={offset:0,count:-1}),n.needsUpdate=!0;else{let i=new hi(t,r);i.updateRange===void 0&&(i.updateRange={offset:0,count:-1}),this.setAttribute(e,i),delete this._maxInstanceCount,this.dispose()}else n&&this.deleteAttribute(e)}},_f=`
uniform vec2 uTroikaSDFTextureSize;
uniform float uTroikaSDFGlyphSize;
uniform vec4 uTroikaTotalBounds;
uniform vec4 uTroikaClipRect;
uniform mat3 uTroikaOrient;
uniform bool uTroikaUseGlyphColors;
uniform float uTroikaEdgeOffset;
uniform float uTroikaBlurRadius;
uniform vec2 uTroikaPositionOffset;
uniform float uTroikaCurveRadius;
attribute vec4 aTroikaGlyphBounds;
attribute float aTroikaGlyphIndex;
attribute vec3 aTroikaGlyphColor;
varying vec2 vTroikaGlyphUV;
varying vec4 vTroikaTextureUVBounds;
varying float vTroikaTextureChannel;
varying vec3 vTroikaGlyphColor;
varying vec2 vTroikaGlyphDimensions;
`,vf=`
vec4 bounds = aTroikaGlyphBounds;
bounds.xz += uTroikaPositionOffset.x;
bounds.yw -= uTroikaPositionOffset.y;

vec4 outlineBounds = vec4(
  bounds.xy - uTroikaEdgeOffset - uTroikaBlurRadius,
  bounds.zw + uTroikaEdgeOffset + uTroikaBlurRadius
);
vec4 clippedBounds = vec4(
  clamp(outlineBounds.xy, uTroikaClipRect.xy, uTroikaClipRect.zw),
  clamp(outlineBounds.zw, uTroikaClipRect.xy, uTroikaClipRect.zw)
);

vec2 clippedXY = (mix(clippedBounds.xy, clippedBounds.zw, position.xy) - bounds.xy) / (bounds.zw - bounds.xy);

position.xy = mix(bounds.xy, bounds.zw, clippedXY);

uv = (position.xy - uTroikaTotalBounds.xy) / (uTroikaTotalBounds.zw - uTroikaTotalBounds.xy);

float rad = uTroikaCurveRadius;
if (rad != 0.0) {
  float angle = position.x / rad;
  position.xz = vec2(sin(angle) * rad, rad - cos(angle) * rad);
  normal.xz = vec2(sin(angle), cos(angle));
}
  
position = uTroikaOrient * position;
normal = uTroikaOrient * normal;

vTroikaGlyphUV = clippedXY.xy;
vTroikaGlyphDimensions = vec2(bounds[2] - bounds[0], bounds[3] - bounds[1]);


float txCols = uTroikaSDFTextureSize.x / uTroikaSDFGlyphSize;
vec2 txUvPerSquare = uTroikaSDFGlyphSize / uTroikaSDFTextureSize;
vec2 txStartUV = txUvPerSquare * vec2(
  mod(floor(aTroikaGlyphIndex / 4.0), txCols),
  floor(floor(aTroikaGlyphIndex / 4.0) / txCols)
);
vTroikaTextureUVBounds = vec4(txStartUV, vec2(txStartUV) + txUvPerSquare);
vTroikaTextureChannel = mod(aTroikaGlyphIndex, 4.0);
`,xf=`
uniform sampler2D uTroikaSDFTexture;
uniform vec2 uTroikaSDFTextureSize;
uniform float uTroikaSDFGlyphSize;
uniform float uTroikaSDFExponent;
uniform float uTroikaEdgeOffset;
uniform float uTroikaFillOpacity;
uniform float uTroikaBlurRadius;
uniform vec3 uTroikaStrokeColor;
uniform float uTroikaStrokeWidth;
uniform float uTroikaStrokeOpacity;
uniform bool uTroikaSDFDebug;
varying vec2 vTroikaGlyphUV;
varying vec4 vTroikaTextureUVBounds;
varying float vTroikaTextureChannel;
varying vec2 vTroikaGlyphDimensions;

float troikaSdfValueToSignedDistance(float alpha) {
  // Inverse of exponential encoding in webgl-sdf-generator
  
  float maxDimension = max(vTroikaGlyphDimensions.x, vTroikaGlyphDimensions.y);
  float absDist = (1.0 - pow(2.0 * (alpha > 0.5 ? 1.0 - alpha : alpha), 1.0 / uTroikaSDFExponent)) * maxDimension;
  float signedDist = absDist * (alpha > 0.5 ? -1.0 : 1.0);
  return signedDist;
}

float troikaGlyphUvToSdfValue(vec2 glyphUV) {
  vec2 textureUV = mix(vTroikaTextureUVBounds.xy, vTroikaTextureUVBounds.zw, glyphUV);
  vec4 rgba = texture2D(uTroikaSDFTexture, textureUV);
  float ch = floor(vTroikaTextureChannel + 0.5); //NOTE: can't use round() in WebGL1
  return ch == 0.0 ? rgba.r : ch == 1.0 ? rgba.g : ch == 2.0 ? rgba.b : rgba.a;
}

float troikaGlyphUvToDistance(vec2 uv) {
  return troikaSdfValueToSignedDistance(troikaGlyphUvToSdfValue(uv));
}

float troikaGetAADist() {
  
  #if defined(GL_OES_standard_derivatives) || __VERSION__ >= 300
  return length(fwidth(vTroikaGlyphUV * vTroikaGlyphDimensions)) * 0.5;
  #else
  return vTroikaGlyphDimensions.x / 64.0;
  #endif
}

float troikaGetFragDistValue() {
  vec2 clampedGlyphUV = clamp(vTroikaGlyphUV, 0.5 / uTroikaSDFGlyphSize, 1.0 - 0.5 / uTroikaSDFGlyphSize);
  float distance = troikaGlyphUvToDistance(clampedGlyphUV);
 
  // Extrapolate distance when outside bounds:
  distance += clampedGlyphUV == vTroikaGlyphUV ? 0.0 : 
    length((vTroikaGlyphUV - clampedGlyphUV) * vTroikaGlyphDimensions);

  

  return distance;
}

float troikaGetEdgeAlpha(float distance, float distanceOffset, float aaDist) {
  #if defined(IS_DEPTH_MATERIAL) || defined(IS_DISTANCE_MATERIAL)
  float alpha = step(-distanceOffset, -distance);
  #else

  float alpha = smoothstep(
    distanceOffset + aaDist,
    distanceOffset - aaDist,
    distance
  );
  #endif

  return alpha;
}
`,yf=`
float aaDist = troikaGetAADist();
float fragDistance = troikaGetFragDistValue();
float edgeAlpha = uTroikaSDFDebug ?
  troikaGlyphUvToSdfValue(vTroikaGlyphUV) :
  troikaGetEdgeAlpha(fragDistance, uTroikaEdgeOffset, max(aaDist, uTroikaBlurRadius));

#if !defined(IS_DEPTH_MATERIAL) && !defined(IS_DISTANCE_MATERIAL)
vec4 fillRGBA = gl_FragColor;
fillRGBA.a *= uTroikaFillOpacity;
vec4 strokeRGBA = uTroikaStrokeWidth == 0.0 ? fillRGBA : vec4(uTroikaStrokeColor, uTroikaStrokeOpacity);
if (fillRGBA.a == 0.0) fillRGBA.rgb = strokeRGBA.rgb;
gl_FragColor = mix(fillRGBA, strokeRGBA, smoothstep(
  -uTroikaStrokeWidth - aaDist,
  -uTroikaStrokeWidth + aaDist,
  fragDistance
));
gl_FragColor.a *= edgeAlpha;
#endif

if (edgeAlpha == 0.0) {
  discard;
}
`;function Sf(h){let e=br(h,{chained:!0,extensions:{derivatives:!0},uniforms:{uTroikaSDFTexture:{value:null},uTroikaSDFTextureSize:{value:new Ue},uTroikaSDFGlyphSize:{value:0},uTroikaSDFExponent:{value:0},uTroikaTotalBounds:{value:new Zt(0,0,0,0)},uTroikaClipRect:{value:new Zt(0,0,0,0)},uTroikaEdgeOffset:{value:0},uTroikaFillOpacity:{value:1},uTroikaPositionOffset:{value:new Ue},uTroikaCurveRadius:{value:0},uTroikaBlurRadius:{value:0},uTroikaStrokeWidth:{value:0},uTroikaStrokeColor:{value:new xe},uTroikaStrokeOpacity:{value:1},uTroikaOrient:{value:new ue},uTroikaUseGlyphColors:{value:!0},uTroikaSDFDebug:{value:!1}},vertexDefs:_f,vertexTransform:vf,fragmentDefs:xf,fragmentColorTransform:yf,customRewriter({vertexShader:t,fragmentShader:r}){let n=/\buniform\s+vec3\s+diffuse\b/;return n.test(r)&&(r=r.replace(n,"varying vec3 vTroikaGlyphColor").replace(/\bdiffuse\b/g,"vTroikaGlyphColor"),n.test(t)||(t=t.replace(ca,`uniform vec3 diffuse;
$&
vTroikaGlyphColor = uTroikaUseGlyphColors ? aTroikaGlyphColor / 255.0 : diffuse;
`))),{vertexShader:t,fragmentShader:r}}});return e.transparent=!0,e.forceSinglePass=!0,Object.defineProperties(e,{isTroikaTextMaterial:{value:!0},shadowSide:{get(){return this.side},set(){}}}),e}var ma=new jt({color:16777215,side:yr,transparent:!0}),Oo=8421504,Bo=new rt,Er=new k,ua=new k,yi=[],Mf=new k,fa="+x+y";function ko(h){return Array.isArray(h)?h[0]:h}var Wo=()=>{let h=new et(new Dt(1,1),ma);return Wo=()=>h,h},Xo=()=>{let h=new et(new Dt(1,1,32,1),ma);return Xo=()=>h,h},bf={type:"syncstart"},Tf={type:"synccomplete"},Yo=["font","fontSize","fontStyle","fontWeight","lang","letterSpacing","lineHeight","maxWidth","overflowWrap","text","direction","textAlign","textIndent","whiteSpace","anchorX","anchorY","styleRanges","sdfGlyphSize"],wf=Yo.concat("material","color","depthOffset","clipRect","curveRadius","orientation","glyphGeometryDetail"),Si=class extends et{constructor(){let e=new pa;super(e,null),this.text="",this.anchorX=0,this.anchorY=0,this.curveRadius=0,this.direction="auto",this.font=null,this.unicodeFontsURL=null,this.fontSize=.1,this.fontWeight="normal",this.fontStyle="normal",this.lang=null,this.letterSpacing=0,this.lineHeight="normal",this.maxWidth=1/0,this.overflowWrap="normal",this.textAlign="left",this.textIndent=0,this.whiteSpace="normal",this.material=null,this.color=null,this.styleRanges=null,this.outlineWidth=0,this.outlineColor=0,this.outlineOpacity=1,this.outlineBlur=0,this.outlineOffsetX=0,this.outlineOffsetY=0,this.strokeWidth=0,this.strokeColor=Oo,this.strokeOpacity=1,this.fillOpacity=1,this.depthOffset=0,this.clipRect=null,this.orientation=fa,this.glyphGeometryDetail=1,this.sdfGlyphSize=null,this.gpuAccelerateSDF=!0,this.debugSDF=!1}sync(e){this._needsSync&&(this._needsSync=!1,this._isSyncing?(this._queuedSyncs||(this._queuedSyncs=[])).push(e):(this._isSyncing=!0,this.dispatchEvent(bf),cf({text:this.text,font:this.font,lang:this.lang,fontSize:this.fontSize||.1,fontWeight:this.fontWeight||"normal",fontStyle:this.fontStyle||"normal",letterSpacing:this.letterSpacing||0,lineHeight:this.lineHeight||"normal",maxWidth:this.maxWidth,direction:this.direction||"auto",textAlign:this.textAlign,textIndent:this.textIndent,whiteSpace:this.whiteSpace,overflowWrap:this.overflowWrap,anchorX:this.anchorX,anchorY:this.anchorY,color:this.color,styleRanges:this.styleRanges,includeCaretPositions:!0,sdfGlyphSize:this.sdfGlyphSize,gpuAccelerateSDF:this.gpuAccelerateSDF,unicodeFontsURL:this.unicodeFontsURL},(t,r)=>{this._isSyncing=!1,r||(this._textRenderInfo=t,this.geometry.updateGlyphs(t.glyphBounds,t.glyphAtlasIndices,t.blockBounds,t.chunkedBounds,t.glyphColors));let n=this._queuedSyncs;n&&(this._queuedSyncs=null,this._needsSync=!0,this.sync(i=>{n.forEach(s=>s&&s(i))})),r?this.dispatchEvent({type:"syncerror",error:r}):this.dispatchEvent(Tf),e&&e(r)})))}onBeforeRender(e,t,r,n,i,s){this.sync(),i.isTroikaTextMaterial&&this._prepareForRender(i)}dispose(){this.geometry.dispose()}get textRenderInfo(){return this._textRenderInfo||null}createDerivedMaterial(e){return Sf(e)}get material(){let e=this._derivedMaterial,t=this._baseMaterial||this._defaultMaterial||(this._defaultMaterial=ma.clone());if((!e||!e.isDerivedFrom(t))&&(e=this._derivedMaterial=this.createDerivedMaterial(t),t.addEventListener("dispose",function r(){t.removeEventListener("dispose",r),e.dispose()})),this.hasOutline()){let r=e._outlineMtl;return r||(r=e._outlineMtl=Object.create(e,{id:{value:e.id+.1}}),r.isTextOutlineMaterial=!0,r.depthWrite=!1,r.map=null,e.addEventListener("dispose",function n(){e.removeEventListener("dispose",n),r.dispose()})),[r,e]}else return e}set material(e){e&&e.isTroikaTextMaterial?(this._derivedMaterial=e,this._baseMaterial=e.baseMaterial):this._baseMaterial=e}hasOutline(){return!!(this.outlineWidth||this.outlineBlur||this.outlineOffsetX||this.outlineOffsetY)}get glyphGeometryDetail(){return this.geometry.detail}set glyphGeometryDetail(e){this.geometry.detail=e}get curveRadius(){return this.geometry.curveRadius}set curveRadius(e){this.geometry.curveRadius=e}get customDepthMaterial(){return ko(this.material).getDepthMaterial()}set customDepthMaterial(e){}get customDistanceMaterial(){return ko(this.material).getDistanceMaterial()}set customDistanceMaterial(e){}_prepareForRender(e){let t=e.isTextOutlineMaterial,r=e.uniforms,n=this.textRenderInfo;if(n){let{sdfTexture:o,blockBounds:a}=n;r.uTroikaSDFTexture.value=o,r.uTroikaSDFTextureSize.value.set(o.image.width,o.image.height),r.uTroikaSDFGlyphSize.value=n.sdfGlyphSize,r.uTroikaSDFExponent.value=n.sdfExponent,r.uTroikaTotalBounds.value.fromArray(a),r.uTroikaUseGlyphColors.value=!t&&!!n.glyphColors;let l=0,c=0,u=0,f,d,p,m=0,g=0;if(t){let{outlineWidth:v,outlineOffsetX:S,outlineOffsetY:x,outlineBlur:b,outlineOpacity:A}=this;l=this._parsePercent(v)||0,c=Math.max(0,this._parsePercent(b)||0),f=A,m=this._parsePercent(S)||0,g=this._parsePercent(x)||0}else u=Math.max(0,this._parsePercent(this.strokeWidth)||0),u&&(p=this.strokeColor,r.uTroikaStrokeColor.value.set(p??Oo),d=this.strokeOpacity,d==null&&(d=1)),f=this.fillOpacity;r.uTroikaEdgeOffset.value=l,r.uTroikaPositionOffset.value.set(m,g),r.uTroikaBlurRadius.value=c,r.uTroikaStrokeWidth.value=u,r.uTroikaStrokeOpacity.value=d,r.uTroikaFillOpacity.value=f??1,r.uTroikaCurveRadius.value=this.curveRadius||0;let _=this.clipRect;if(_&&Array.isArray(_)&&_.length===4)r.uTroikaClipRect.value.fromArray(_);else{let v=(this.fontSize||.1)*100;r.uTroikaClipRect.value.set(a[0]-v,a[1]-v,a[2]+v,a[3]+v)}this.geometry.applyClipRect(r.uTroikaClipRect.value)}r.uTroikaSDFDebug.value=!!this.debugSDF,e.polygonOffset=!!this.depthOffset,e.polygonOffsetFactor=e.polygonOffsetUnits=this.depthOffset||0;let i=t?this.outlineColor||0:this.color;if(i==null)delete e.color;else{let o=e.hasOwnProperty("color")?e.color:e.color=new xe;(i!==o._input||typeof i=="object")&&o.set(o._input=i)}let s=this.orientation||fa;if(s!==e._orientation){let o=r.uTroikaOrient.value;s=s.replace(/[^-+xyz]/g,"");let a=s!==fa&&s.match(/^([-+])([xyz])([-+])([xyz])$/);if(a){let[,l,c,u,f]=a;Er.set(0,0,0)[c]=l==="-"?1:-1,ua.set(0,0,0)[f]=u==="-"?-1:1,Bo.lookAt(Mf,Er.cross(ua),ua),o.setFromMatrix4(Bo)}else o.identity();e._orientation=s}}_parsePercent(e){if(typeof e=="string"){let t=e.match(/^(-?[\d.]+)%$/),r=t?parseFloat(t[1]):NaN;e=(isNaN(r)?0:r/100)*this.fontSize}return e}localPositionToTextCoords(e,t=new Ue){t.copy(e);let r=this.curveRadius;return r&&(t.x=Math.atan2(e.x,Math.abs(r)-Math.abs(e.z))*Math.abs(r)),t}worldPositionToTextCoords(e,t=new Ue){return Er.copy(e),this.localPositionToTextCoords(this.worldToLocal(Er),t)}raycast(e,t){let{textRenderInfo:r,curveRadius:n}=this;if(r){let i=r.blockBounds,s=n?Xo():Wo(),o=s.geometry,{position:a,uv:l}=o.attributes;for(let c=0;c<l.count;c++){let u=i[0]+l.getX(c)*(i[2]-i[0]),f=i[1]+l.getY(c)*(i[3]-i[1]),d=0;n&&(d=n-Math.cos(u/n)*n,u=Math.sin(u/n)*n),a.setXYZ(c,u,f,d)}o.boundingSphere=this.geometry.boundingSphere,o.boundingBox=this.geometry.boundingBox,s.matrixWorld=this.matrixWorld,s.material.side=this.material.side,yi.length=0,s.raycast(e,yi);for(let c=0;c<yi.length;c++)yi[c].object=this,t.push(yi[c])}}copy(e){let t=this.geometry;return super.copy(e),this.geometry=t,wf.forEach(r=>{this[r]=e[r]}),this}clone(){return new this.constructor().copy(this)}};Yo.forEach(h=>{let e="_private_"+h;Object.defineProperty(Si.prototype,h,{get(){return this[e]},set(t){t!==this[e]&&(this[e]=t,this._needsSync=!0)}})});var j_=new At,$_=new xe;var Jo=new URL("./literata-400.woff",import.meta.url).href,ft=.16,dt=.23,Ke={top:.024,bottom:.03,inner:.02,outer:.017},Nt=ft-Ke.inner-Ke.outer,Ko=dt-Ke.top-Ke.bottom-.012,Mi=1.42,qo=Qs.degToRad(7),Ur=[{key:"small",label:"Small",pt:12,em:.0042},{key:"medium",label:"Medium",pt:15,em:.0053},{key:"large",label:"Large",pt:18,em:.0064}],Ef=new xe("#f1e7d3"),ga=new xe("#2b211a"),Af=new xe("#5a1f1b"),Rt="\xA0\xA0\xA0\xA0",jo=["It is a truth universally acknowledged, that a single man in possession of a good fortune, must be in want of a wife.",Rt+"However little known the feelings or views of such a man may be on his first entering a neighbourhood, this truth is so well fixed in the minds of the surrounding families, that he is considered the rightful property of some one or other of their daughters.",Rt+"\u201CMy dear Mr. Bennet,\u201D said his lady to him one day, \u201Chave you heard that Netherfield Park is let at last?\u201D",Rt+"Mr. Bennet replied that he had not.",Rt+"\u201CBut it is,\u201D returned she; \u201Cfor Mrs. Long has just been here, and she told me all about it.\u201D",Rt+"Mr. Bennet made no answer.",Rt+"\u201CDo you not want to know who has taken it?\u201D cried his wife impatiently.",Rt+"\u201CYou want to tell me, and I have no objection to hearing it.\u201D",Rt+"This was invitation enough.",Rt+"\u201CWhy, my dear, you must know, Mrs. Long says that Netherfield is taken by a young man of large fortune from the north of England; that he came down on Monday in a chaise and four to see the place, and was so much delighted with it, that he agreed with Mr. Morris immediately; that he is to take possession before Michaelmas, and some of his servants are to be in the house by the end of next week.\u201D",Rt+"\u201CWhat is his name?\u201D",Rt+"\u201CBingley.\u201D"],Ce={size:1,held:!1,floor:!0,bookLight:!1,heldStep:0};function Cf(){return new Promise(h=>{let e=()=>window.__room?h(window.__room):setTimeout(e,250);e()})}async function Rf(){let h=new FontFace("LabLiterata",`url(${Jo})`);await h.load(),document.fonts.add(h)}function $o(h){let e=document.createElement("canvas");e.width=512,e.height=8;let t=e.getContext("2d");t.fillStyle="#"+Ef.getHexString(),t.fillRect(0,0,e.width,e.height);let r=h?t.createLinearGradient(0,0,e.width*.22,0):t.createLinearGradient(e.width,0,e.width*.78,0);return r.addColorStop(0,"rgba(70,45,25,0.38)"),r.addColorStop(.35,"rgba(70,45,25,0.12)"),r.addColorStop(1,"rgba(70,45,25,0)"),t.fillStyle=r,t.fillRect(0,0,e.width,e.height),e}function If(h,e,t){let r=[];for(let n of e){let i=n.split(" ").filter((o,a)=>o.length||a===0),s=[];for(let o of i){let a=[...s,o].join(" ");h.measureText(a).width>t&&s.length?(r.push({words:s,last:!1}),s=[o]):s.push(o)}s.length&&r.push({words:s,last:!0})}return r}function Pf(h,e,t,r,n){if(e.last||e.words.length===1){h.fillText(e.words.join(" "),t,r);return}let i=e.words.reduce((a,l)=>a+h.measureText(l).width,0),s=(n-i)/(e.words.length-1),o=t;for(let a of e.words)h.fillText(a,o,r),o+=h.measureText(a).width+s}function Uf(h,e){let t=2048/ft,r=document.createElement("canvas");r.width=2048,r.height=Math.round(dt*t);let n=r.getContext("2d");n.drawImage($o(!0),0,0,r.width,r.height);let i="#"+ga.getHexString();n.fillStyle=i,n.textBaseline="alphabetic",n.font=`${.0027*t}px LabLiterata`,n.textAlign="center",n.globalAlpha=.7,"letterSpacing"in n&&(n.letterSpacing=`${.0027*t*.18}px`),n.fillText("CHAPTER I",(Ke.inner+Nt/2)*t,(Ke.top-.006)*t),"letterSpacing"in n&&(n.letterSpacing="0px"),n.globalAlpha=1;let s=h.em*t;n.font=`${s}px LabLiterata`,n.textAlign="left";let o=If(n,jo,Nt*t),a=Math.floor(Ko/(h.em*Mi)),l=(Ke.top+.012)*t,c=s*Mi;for(let f=0;f<Math.min(o.length,a);f++)Pf(n,o[f],Ke.inner*t,l+f*c+s*.97,Nt*t);n.font=`${.0029*t}px LabLiterata`,n.textAlign="center",n.globalAlpha=.75,n.fillText("2",(Ke.inner+Nt/2)*t,(dt-Ke.bottom+.012)*t),n.globalAlpha=.45,n.font=`${.0024*t}px LabLiterata`,n.fillText(`Canvas 2K texture \xB7 ${h.label} (${h.pt} pt)`,(Ke.inner+Nt/2)*t,(dt-Ke.bottom+.019)*t),n.globalAlpha=1;let u=new Vn(r);return u.colorSpace=ct,u.anisotropy=e,u.generateMipmaps=!0,u.minFilter=Sr,u}function Zo(h){return new Ft({map:h,emissiveMap:h,emissive:new xe(1,1,1),emissiveIntensity:0,roughness:.92,metalness:0})}function Rr(h,e){let t=new Si;return t.text=h,t.font=Jo,t.color=ga,t.material=new Ft({color:ga,roughness:1,metalness:0}),t.anchorX="left",t.anchorY="top",t.sdfGlyphSize=128,Object.assign(t,e),t}function Lf(h){let e=h.renderer.capabilities.getMaxAnisotropy?.()??8,t=new ln;t.name="ReadingLab_Book";let r=new Ft({color:Af,roughness:.7}),n=new Ft({color:new xe("#e6d9bf"),roughness:.95}),i=new ln,s=new ln;i.rotation.y=qo,s.rotation.y=-qo,t.add(i,s);for(let[x,b]of[[i,-1],[s,1]]){let A=new et(new Hn(ft,dt,.012),n);A.position.set(b*ft/2,0,-.0062);let w=new et(new Hn(ft+.006,dt+.012,.003),r);w.position.set(b*(ft/2+.003),0,-.0138),x.add(A,w)}let o=new et(new cn(.008,.008,dt+.012,16,1,!0,Math.PI/2,Math.PI),r);o.position.set(0,0,-.012),o.rotation.y=Math.PI,t.add(o);let a=new et(new Dt(ft,dt),Zo(new Vn($o(!1))));a.material.map.colorSpace=ct,a.position.set(-ft/2,0,1e-4),i.add(a);let l=Rr("PRIDE AND PREJUDICE",{fontSize:.0027,letterSpacing:.18,anchorX:"center",anchorY:"alphabetic",fillOpacity:.7});l.position.set(-ft+Ke.outer+Nt/2,dt/2-(Ke.top-.006),4e-4),l.sync(),i.add(l);let c=Rr(jo.join(`
`),{maxWidth:Nt,lineHeight:Mi,textAlign:"justify",whiteSpace:"normal"});c.position.set(-ft+Ke.outer,dt/2-Ke.top-.012,4e-4),i.add(c);let u=Rr("1",{fontSize:.0029,anchorX:"center",anchorY:"alphabetic",fillOpacity:.75});u.position.set(-ft+Ke.outer+Nt/2,-dt/2+Ke.bottom-.012,4e-4),u.sync(),i.add(u);let f=Rr("",{fontSize:.0024,anchorX:"center",anchorY:"alphabetic",fillOpacity:.45});f.position.set(-ft+Ke.outer+Nt/2,-dt/2+Ke.bottom-.019,4e-4),i.add(f);let d=new et(new Dt(ft,dt),Zo(null));d.position.set(ft/2,0,1e-4),s.add(d);let p=new ln,m=new Ft({color:new xe("#8a6a32"),roughness:.35,metalness:.9}),g=new et(new cn(.0016,.0016,.09,8),m);g.position.set(0,.045,.02),g.rotation.x=.45;let _=new et(new ui(.011,.016,16,1,!0),m);_.position.set(0,.088,.042),_.rotation.x=Math.PI*.72;let v=new et(new fi(.0045,12,8),new jt({color:new xe("#fff1d0")}));return v.position.set(0,.085,.045),p.add(g,_,v),p.position.set(0,dt/2+.002,0),p.visible=!1,t.add(p),{book:t,parts:{left:i,right:s,leftPaper:a,rightPaper:d,body:c,label:f,lamp:p,maxAniso:e}}}function Ir(h){let e=Ur[Ce.size];h.body.fontSize=e.em;let t=Math.floor(Ko/(e.em*Mi));h.body.clipRect=[-.01,-t*e.em*Mi,Nt+.01,.01],h.body.sync();let r=h.rightPaper.material.map,n=Uf(e,h.maxAniso);h.rightPaper.material.map=n,h.rightPaper.material.emissiveMap=n,h.rightPaper.material.needsUpdate=!0,r?.dispose(),_a(h)}function _a(h){let e=Ur[Ce.size];h.label.text=`SDF text \xB7 ${e.label} (${e.pt} pt)`,h.label.sync();let t=document.getElementById("reading-lab-state");t&&(t.textContent=[`Book: ${Ce.held?"in your hands":"on the coffee table"}`,`Text size: ${e.label} (${e.pt} pt)`,`Minimum paper brightness: ${Ce.floor?"on":"off"}`,`Book light: ${Ce.bookLight?"on":"off"}`].join(`
`))}function Pr(h){let e=Ce.floor?.09:0,t=Ce.bookLight?.32:0;for(let r of[h.leftPaper.material,h.rightPaper.material])r.emissiveIntensity=e+t,r.emissive.setRGB(1,Ce.bookLight?.93:1,Ce.bookLight?.8:1);h.lamp.visible=Ce.bookLight,_a(h)}async function Df(){let h=await Cf();await Rf();let{book:e,parts:t}=Lf(h),r=h.scene.getObjectByName("Open_Book"),n=new k(-1.33,.4885,.84),i=new xt().setFromEuler(new Jt(-Math.PI/2+0,.314,0,"YXZ"));r&&(r.visible=!1),e.position.copy(n),e.quaternion.copy(i),h.scene.add(e),Ir(t),Pr(t);let s=new k,o=new xt,a=new k,l=new k,c=new k,u=new xt,f=new rt,d=performance.now(),p=!1,m=new Ct;m.setAttribute("position",new Qe([0,0,0,0,0,0,0,0,0],3));let g=new et(m,new jt({colorWrite:!1,depthWrite:!1,depthTest:!1}));g.frustumCulled=!1,g.onBeforeRender=v=>{let S=performance.now();if(S-d<2)return;let x=Math.min(.1,(S-d)/1e3);d=S,Ce.held?((v.xr.isPresenting?v.xr.getCamera():h.camera).matrixWorld.decompose(s,o,a),a.set(0,0,-1).applyQuaternion(o),l.set(0,1,0).applyQuaternion(o),c.copy(s).addScaledVector(a,.4).addScaledVector(l,-.13),f.lookAt(s,c,l),u.setFromRotationMatrix(f)):(c.copy(n),u.copy(i));let b=p?1:1-Math.exp(-x*(Ce.held?5:8));p=!1,e.position.lerp(c,b),e.quaternion.slerp(u,b)},h.scene.add(g);let _=v=>{Ce.held=v,_a(t)};h.ACTIONS.readingLab=()=>{if(!Ce.held){Ce.heldStep=0,_(!0);return}if(Ce.heldStep++,Ce.heldStep>=Ur.length){_(!1);return}Ce.size=(Ce.size+1)%Ur.length,Ir(t)},h.usables.push({obj:e,action:"readingLab"}),addEventListener("keydown",v=>{v.repeat||v.target?.tagName==="INPUT"||(v.key==="1"||v.key==="2"||v.key==="3"?(Ce.size=Number(v.key)-1,Ir(t)):v.key==="h"||v.key==="H"?_(!Ce.held):v.key==="b"||v.key==="B"?(Ce.bookLight=!Ce.bookLight,Pr(t)):(v.key==="f"||v.key==="F")&&(Ce.floor=!Ce.floor,Pr(t)))}),window.__readingLab={state:Ce,book:e,setSize:v=>{Ce.size=v,Ir(t)},hold:v=>{_(v),p=!0},setLight:({floor:v=Ce.floor,bookLight:S=Ce.bookLight}={})=>{Ce.floor=v,Ce.bookLight=S,Pr(t)},ready:!0}}Df().catch(h=>console.error("Reading test failed:",h));
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

troika-three-text/dist/troika-three-text.esm.js:
  (*!
  Custom build of Typr.ts (https://github.com/fredli74/Typr.ts) for use in Troika text rendering.
  Original MIT license applies: https://github.com/fredli74/Typr.ts/blob/master/LICENSE
  *)
  (*!
  Custom bundle of woff2otf (https://github.com/arty-name/woff2otf) with fflate
  (https://github.com/101arrowz/fflate) for use in Troika text rendering. 
  Original licenses apply: 
  - fflate: https://github.com/101arrowz/fflate/blob/master/LICENSE (MIT)
  - woff2otf.js: https://github.com/arty-name/woff2otf/blob/master/woff2otf.js (Apache2)
  *)
  (*!
  Custom bundle of @unicode-font-resolver/client v1.0.2 (https://github.com/lojjic/unicode-font-resolver)
  for use in Troika text rendering. 
  Original MIT license applies
  *)
*/
