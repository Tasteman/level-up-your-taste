(()=>{var zc=0,Zo=1,kc=2;var Us=1,Vc=2,Ji=3,ii=0,Be=1,Ze=2,vi=0,Ki=1,Jo=2,Ko=3,$o=4,da=5;var yi=100,Hc=101,Gc=102,Wc=103,Xc=104,qc=200,Fs=201,Yc=202,Zc=203,Qo=204,jo=205,Jc=206,Kc=207,$c=208,Qc=209,jc=210,th=211,eh=212,nh=213,ih=214,Dr=0,Nr=1,Ur=2,Wi=3,Fr=4,Or=5,Br=6,zr=7,tl=0,sh=1,rh=2,Rn=0,el=1,nl=2,il=3,sl=4,rl=5,al=6,ol=7;var ll=300,Vn=301,si=302,Os=303,Bs=304,kr=1e3,bn=1001,Vr=1002,ee=1003,pa=1004;var cl=1005;var ye=1006,ah=1007;var Mi=1008;var Je=1009,hl=1010,ul=1011,$i=1012,ma=1013,Ke=1014,rn=1015,xn=1016,ga=1017,xa=1018,Si=1020,fl=35902,dl=35899,pl=1021,ml=1022,_n=1023,En=1026,Cn=1027,gl=1028,_a=1029,ri=1030,va=1031;var ya=1033,zs=33776,ks=33777,Vs=33778,Hs=33779,Ma=35840,Sa=35841,ba=35842,wa=35843,Ea=36196,Ta=37492,Aa=37496,Ra=37488,Ca=37489,Gs=37490,Pa=37491,Ia=37808,La=37809,Da=37810,Na=37811,Ua=37812,Fa=37813,Oa=37814,Ba=37815,za=37816,ka=37817,Va=37818,Ha=37819,Ga=37820,Wa=37821,Xa=36492,qa=36494,Ya=36495,Za=36283,Ja=36284,Ws=36285,Ka=36286;var us=2300,Hr=2301,Ir=2302,Vo=2303,Ho=2400,Go=2401,Wo=2402;var oh=3200;var xl=0,lh=1,Hn="",Xe="srgb",Zn="srgb-linear",fs="linear",jt="srgb";var Lr=7680;var ch=519,hh=512,uh=513,fh=514,_l=515,dh=516,ph=517,vl=518,yl=519,Ml=35044;var Sl="300 es",nn=2e3,ds=2001;function Yu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Zu={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Zu.Float16Array=Float16Array);function Ju(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ps(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function mh(){let i=ps("canvas");return i.style.display="block",i}var fc={},Xi=null;function ms(...i){let t="THREE."+i.shift();Xi?Xi("log",t,...i):console.log(t,...i)}function gh(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ot(...i){i=gh(i);let t="THREE."+i.shift();if(Xi)Xi("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Nt(...i){i=gh(i);let t="THREE."+i.shift();if(Xi)Xi("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function wn(...i){let t=i.join(" ");t in fc||(fc[t]=!0,Ot(...i))}function xh(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var _h={[Dr]:Dr,[Ur]:Br,[Fr]:Fr,[Wi]:Or,[Nr]:Nr,[Br]:Ur,[zr]:zr,[Or]:Wi},Tn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ie=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var _o=Math.PI/180,Gr=180/Math.PI;function bi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ie[i&255]+Ie[i>>8&255]+Ie[i>>16&255]+Ie[i>>24&255]+"-"+Ie[t&255]+Ie[t>>8&255]+"-"+Ie[t>>16&15|64]+Ie[t>>24&255]+"-"+Ie[e&63|128]+Ie[e>>8&255]+"-"+Ie[e>>16&255]+Ie[e>>24&255]+Ie[n&255]+Ie[n>>8&255]+Ie[n>>16&255]+Ie[n>>24&255]).toLowerCase()}function Zt(i,t,e){return Math.max(t,Math.min(e,i))}function Ku(i,t){return(i%t+t)%t}function vo(i,t,e){return(1-e)*i+e*t}function $a(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Qa(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function vh(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Qa(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function yh(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Qa(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Al=class Al{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Zt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Al.prototype.isVector2=!0;var Vt=Al,An=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],d=r[a+1],g=r[a+2],v=r[a+3];if(u!==v||c!==f||l!==d||h!==g){let m=c*f+l*d+h*g+u*v;m<0&&(f=-f,d=-d,g=-g,v=-v,m=-m);let x=1-o;if(m<.9995){let _=Math.acos(m),T=Math.sin(_);x=Math.sin(x*_)/T,o=Math.sin(o*_)/T,c=c*x+f*o,l=l*x+d*o,h=h*x+g*o,u=u*x+v*o}else{c=c*x+f*o,l=l*x+d*o,h=h*x+g*o,u=u*x+v*o;let _=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=_,l*=_,h*=_,u*=_}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],g=r[a+3];return t[e]=o*g+h*u+c*d-l*f,t[e+1]=c*g+h*f+l*u-o*d,t[e+2]=l*g+h*d+o*f-c*u,t[e+3]=h*g-o*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),f=c(n/2),d=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"YZX":this._x=f*h*u+l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u-f*d*g;break;case"XZY":this._x=f*h*u-l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u+f*d*g;break;default:Ot("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(a-s)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+l)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Zt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Rl=class Rl{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(dc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(dc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return yo.copy(this).projectOnVector(t),this.sub(yo)}reflect(t){return this.sub(yo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Zt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Rl.prototype.isVector3=!0;var B=Rl,yo=new B,dc=new An,Cl=class Cl{constructor(t,e,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],v=s[0],m=s[3],x=s[6],_=s[1],T=s[4],w=s[7],E=s[2],S=s[5],p=s[8];return r[0]=a*v+o*_+c*E,r[3]=a*m+o*T+c*S,r[6]=a*x+o*w+c*p,r[1]=l*v+h*_+u*E,r[4]=l*m+h*T+u*S,r[7]=l*x+h*w+u*p,r[2]=f*v+d*_+g*E,r[5]=f*m+d*T+g*S,r[8]=f*x+d*w+g*p,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,f=o*c-h*r,d=l*r-a*c,g=e*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=u*v,t[1]=(s*l-h*n)*v,t[2]=(o*n-s*a)*v,t[3]=f*v,t[4]=(h*e-s*c)*v,t[5]=(s*r-o*e)*v,t[6]=d*v,t[7]=(n*c-l*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return wn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Mo.makeScale(t,e)),this}rotate(t){return wn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Mo.makeRotation(-t)),this}translate(t,e){return wn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Mo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Cl.prototype.isMatrix3=!0;var zt=Cl,Mo=new zt,pc=new zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mc=new zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $u(){let i={enabled:!0,workingColorSpace:Zn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===jt&&(s.r=zn(s.r),s.g=zn(s.g),s.b=zn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===jt&&(s.r=Gi(s.r),s.g=Gi(s.g),s.b=Gi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Hn?fs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Zn]:{primaries:t,whitePoint:n,transfer:fs,toXYZ:pc,fromXYZ:mc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Xe},outputColorSpaceConfig:{drawingBufferColorSpace:Xe}},[Xe]:{primaries:t,whitePoint:n,transfer:jt,toXYZ:pc,fromXYZ:mc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Xe}}}),i}var Yt=$u();function zn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Gi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Pi,Wr=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Pi===void 0&&(Pi=ps("canvas")),Pi.width=t.width,Pi.height=t.height;let s=Pi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Pi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ps("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=zn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(zn(e[n]/255)*255):e[n]=zn(e[n]);return{data:e,width:t.width,height:t.height}}else return Ot("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Qu=0,gi=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Qu++}),this.uuid=bi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(So(s[a].image)):r.push(So(s[a]))}else r=So(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function So(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Wr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ot("Texture: Unable to serialize Texture."),{})}var ju=0,bo=new B,De=class i extends Tn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=bn,s=bn,r=ye,a=Mi,o=_n,c=Je,l=i.DEFAULT_ANISOTROPY,h=Hn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ju++}),this.uuid=bi(),this.name="",this.source=new gi(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Vt(0,0),this.repeat=new Vt(1,1),this.center=new Vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new zt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(bo).x}get height(){return this.source.getSize(bo).y}get depth(){return this.source.getSize(bo).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ot(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ot(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ll)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case kr:t.x=t.x-Math.floor(t.x);break;case bn:t.x=t.x<0?0:1;break;case Vr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case kr:t.y=t.y-Math.floor(t.y);break;case bn:t.y=t.y<0?0:1;break;case Vr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};De.DEFAULT_IMAGE=null;De.DEFAULT_MAPPING=ll;De.DEFAULT_ANISOTROPY=1;var Pl=class Pl{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Zt(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],v=c[2],m=c[6],x=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(l+1)/2,w=(d+1)/2,E=(x+1)/2,S=(h+f)/4,p=(u+v)/4,b=(g+m)/4;return T>w&&T>E?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=S/n,r=p/n):w>E?w<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),n=S/s,r=b/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=p/r,s=b/r),this.set(n,s,r,e),this}let _=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(u-v)/_,this.z=(f-h)/_,this.w=Math.acos((l+d+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this.w=Zt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this.w=Zt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Pl.prototype.isVector4=!0;var ie=Pl,Xr=class extends Tn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ye,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ie(0,0,t,e),this.scissorTest=!1,this.viewport=new ie(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new De({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ye,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=t,c.height=e,c.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new gi(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Re=class extends Xr{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},gs=class extends De{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ee,this.minFilter=ee,this.wrapR=bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var qr=class extends De{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ee,this.minFilter=ee,this.wrapR=bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var fa=class fa{constructor(t,e,n,s,r,a,o,c,l,h,u,f,d,g,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,u,f,d,g,v,m)}set(t,e,n,s,r,a,o,c,l,h,u,f,d,g,v,m){let x=this.elements;return x[0]=t,x[4]=e,x[8]=n,x[12]=s,x[1]=r,x[5]=a,x[9]=o,x[13]=c,x[2]=l,x[6]=h,x[10]=u,x[14]=f,x[3]=d,x[7]=g,x[11]=v,x[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new fa().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Ii.setFromMatrixColumn(t,0).length(),r=1/Ii.setFromMatrixColumn(t,1).length(),a=1/Ii.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,d=a*u,g=o*h,v=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+g*l,e[5]=f-v*l,e[9]=-o*c,e[2]=v-f*l,e[6]=g+d*l,e[10]=a*c}else if(t.order==="YXZ"){let f=c*h,d=c*u,g=l*h,v=l*u;e[0]=f+v*o,e[4]=g*o-d,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-g,e[6]=v+f*o,e[10]=a*c}else if(t.order==="ZXY"){let f=c*h,d=c*u,g=l*h,v=l*u;e[0]=f-v*o,e[4]=-a*u,e[8]=g+d*o,e[1]=d+g*o,e[5]=a*h,e[9]=v-f*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let f=a*h,d=a*u,g=o*h,v=o*u;e[0]=c*h,e[4]=g*l-d,e[8]=f*l+v,e[1]=c*u,e[5]=v*l+f,e[9]=d*l-g,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let f=a*c,d=a*l,g=o*c,v=o*l;e[0]=c*h,e[4]=v-f*u,e[8]=g*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=d*u+g,e[10]=f-v*u}else if(t.order==="XZY"){let f=a*c,d=a*l,g=o*c,v=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+v,e[5]=a*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=o*h,e[10]=v*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(tf,t,ef)}lookAt(t,e,n){let s=this.elements;return Ge.subVectors(t,e),Ge.lengthSq()===0&&(Ge.z=1),Ge.normalize(),Wn.crossVectors(n,Ge),Wn.lengthSq()===0&&(Math.abs(n.z)===1?Ge.x+=1e-4:Ge.z+=1e-4,Ge.normalize(),Wn.crossVectors(n,Ge)),Wn.normalize(),sr.crossVectors(Ge,Wn),s[0]=Wn.x,s[4]=sr.x,s[8]=Ge.x,s[1]=Wn.y,s[5]=sr.y,s[9]=Ge.y,s[2]=Wn.z,s[6]=sr.z,s[10]=Ge.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],v=n[6],m=n[10],x=n[14],_=n[3],T=n[7],w=n[11],E=n[15],S=s[0],p=s[4],b=s[8],P=s[12],R=s[1],D=s[5],U=s[9],I=s[13],F=s[2],G=s[6],q=s[10],z=s[14],Q=s[3],W=s[7],$=s[11],ct=s[15];return r[0]=a*S+o*R+c*F+l*Q,r[4]=a*p+o*D+c*G+l*W,r[8]=a*b+o*U+c*q+l*$,r[12]=a*P+o*I+c*z+l*ct,r[1]=h*S+u*R+f*F+d*Q,r[5]=h*p+u*D+f*G+d*W,r[9]=h*b+u*U+f*q+d*$,r[13]=h*P+u*I+f*z+d*ct,r[2]=g*S+v*R+m*F+x*Q,r[6]=g*p+v*D+m*G+x*W,r[10]=g*b+v*U+m*q+x*$,r[14]=g*P+v*I+m*z+x*ct,r[3]=_*S+T*R+w*F+E*Q,r[7]=_*p+T*D+w*G+E*W,r[11]=_*b+T*U+w*q+E*$,r[15]=_*P+T*I+w*z+E*ct,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],v=t[7],m=t[11],x=t[15],_=c*d-l*f,T=o*d-l*u,w=o*f-c*u,E=a*d-l*h,S=a*f-c*h,p=a*u-o*h;return e*(v*_-m*T+x*w)-n*(g*_-m*E+x*S)+s*(g*T-v*E+x*p)-r*(g*w-v*S+m*p)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],l=t[6],h=t[10];return e*(a*h-o*l)-n*(r*h-o*c)+s*(r*l-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],v=t[13],m=t[14],x=t[15],_=e*o-n*a,T=e*c-s*a,w=e*l-r*a,E=n*c-s*o,S=n*l-r*o,p=s*l-r*c,b=h*v-u*g,P=h*m-f*g,R=h*x-d*g,D=u*m-f*v,U=u*x-d*v,I=f*x-d*m,F=_*I-T*U+w*D+E*R-S*P+p*b;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/F;return t[0]=(o*I-c*U+l*D)*G,t[1]=(s*U-n*I-r*D)*G,t[2]=(v*p-m*S+x*E)*G,t[3]=(f*S-u*p-d*E)*G,t[4]=(c*R-a*I-l*P)*G,t[5]=(e*I-s*R+r*P)*G,t[6]=(m*w-g*p-x*T)*G,t[7]=(h*p-f*w+d*T)*G,t[8]=(a*U-o*R+l*b)*G,t[9]=(n*R-e*U-r*b)*G,t[10]=(g*S-v*w+x*_)*G,t[11]=(u*w-h*S-d*_)*G,t[12]=(o*P-a*D-c*b)*G,t[13]=(e*D-n*P+s*b)*G,t[14]=(v*T-g*E-m*_)*G,t[15]=(h*E-u*T+f*_)*G,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,u=o+o,f=r*l,d=r*h,g=r*u,v=a*h,m=a*u,x=o*u,_=c*l,T=c*h,w=c*u,E=n.x,S=n.y,p=n.z;return s[0]=(1-(v+x))*E,s[1]=(d+w)*E,s[2]=(g-T)*E,s[3]=0,s[4]=(d-w)*S,s[5]=(1-(f+x))*S,s[6]=(m+_)*S,s[7]=0,s[8]=(g+T)*p,s[9]=(m-_)*p,s[10]=(1-(f+v))*p,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Ii.set(s[0],s[1],s[2]).length(),o=Ii.set(s[4],s[5],s[6]).length(),c=Ii.set(s[8],s[9],s[10]).length();r<0&&(a=-a),hn.copy(this);let l=1/a,h=1/o,u=1/c;return hn.elements[0]*=l,hn.elements[1]*=l,hn.elements[2]*=l,hn.elements[4]*=h,hn.elements[5]*=h,hn.elements[6]*=h,hn.elements[8]*=u,hn.elements[9]*=u,hn.elements[10]*=u,e.setFromRotationMatrix(hn),n.x=a,n.y=o,n.z=c,this}makePerspective(t,e,n,s,r,a,o=nn,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),g,v;if(c)g=r/(a-r),v=a*r/(a-r);else if(o===nn)g=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===ds)g=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=nn,c=!1){let l=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),g,v;if(c)g=1/(a-r),v=a/(a-r);else if(o===nn)g=-2/(a-r),v=-(a+r)/(a-r);else if(o===ds)g=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};fa.prototype.isMatrix4=!0;var Qt=fa,Ii=new B,hn=new Qt,tf=new B(0,0,0),ef=new B(1,1,1),Wn=new B,sr=new B,Ge=new B,gc=new Qt,xc=new An,Jn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Zt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Zt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Zt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Zt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Zt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Zt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Ot("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return gc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(gc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return xc.setFromEuler(this),this.setFromQuaternion(xc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Jn.DEFAULT_ORDER="XYZ";var xs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},nf=0,_c=new B,Li=new An,Nn=new Qt,rr=new B,os=new B,sf=new B,rf=new An,vc=new B(1,0,0),yc=new B(0,1,0),Mc=new B(0,0,1),Sc={type:"added"},af={type:"removed"},Di={type:"childadded",child:null},wo={type:"childremoved",child:null},Eo=!0,To=!0,mn=class i extends Tn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:nf++}),this.uuid=bi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new B,e=new Jn,n=new An,s=new B(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Qt},normalMatrix:{value:new zt}}),this.matrix=new Qt,this.matrixWorld=new Qt,this.matrixAutoUpdate=Eo,this.matrixWorldAutoUpdate=To,this.matrixWorldNeedsUpdate=!1,this.layers=new xs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Li.setFromAxisAngle(t,e),this.quaternion.multiply(Li),this}rotateOnWorldAxis(t,e){return Li.setFromAxisAngle(t,e),this.quaternion.premultiply(Li),this}rotateX(t){return this.rotateOnAxis(vc,t)}rotateY(t){return this.rotateOnAxis(yc,t)}rotateZ(t){return this.rotateOnAxis(Mc,t)}translateOnAxis(t,e){return _c.copy(t).applyQuaternion(this.quaternion),this.position.add(_c.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(vc,t)}translateY(t){return this.translateOnAxis(yc,t)}translateZ(t){return this.translateOnAxis(Mc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Nn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?rr.copy(t):rr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),os.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Nn.lookAt(os,rr,this.up):Nn.lookAt(rr,os,this.up),this.quaternion.setFromRotationMatrix(Nn),s&&(Nn.extractRotation(s.matrixWorld),Li.setFromRotationMatrix(Nn),this.quaternion.premultiply(Li.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Nt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Sc),Di.child=t,this.dispatchEvent(Di),Di.child=null):Nt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(af),wo.child=t,this.dispatchEvent(wo),wo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Nn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Nn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Nn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Sc),Di.child=t,this.dispatchEvent(Di),Di.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(os,t,sf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(os,rf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return wn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Eo}static set DEFAULT_MATRIX_AUTO_UPDATE(t){wn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Eo=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return wn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),To}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){wn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),To=t}};mn.DEFAULT_UP=new B(0,1,0);var qe=class extends mn{constructor(){super(),this.isGroup=!0,this.type="Group"}},of={type:"move"},qi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,n),x=this._getHandJoint(l,v);m!==null&&(x.matrix.fromArray(m.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=m.radius),x.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(of)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new qe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Mh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},un={h:0,s:0,l:0},ui={h:0,s:0,l:0};function Ao(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Jt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Xe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Yt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Yt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Yt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Yt.workingColorSpace){if(t=Ku(t,1),e=Zt(e,0,1),n=Zt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Ao(a,r,t+1/3),this.g=Ao(a,r,t),this.b=Ao(a,r,t-1/3)}return Yt.colorSpaceToWorking(this,s),this}setStyle(t,e=Xe){function n(r){r!==void 0&&parseFloat(r)<1&&Ot("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ot("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ot("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Xe){let n=Mh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ot("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=zn(t.r),this.g=zn(t.g),this.b=zn(t.b),this}copyLinearToSRGB(t){return this.r=Gi(t.r),this.g=Gi(t.g),this.b=Gi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Xe){return Yt.workingToColorSpace(Le.copy(this),t),Math.round(Zt(Le.r*255,0,255))*65536+Math.round(Zt(Le.g*255,0,255))*256+Math.round(Zt(Le.b*255,0,255))}getHexString(t=Xe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Yt.workingColorSpace){Yt.workingToColorSpace(Le.copy(this),e);let n=Le.r,s=Le.g,r=Le.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Yt.workingColorSpace){return Yt.workingToColorSpace(Le.copy(this),e),t.r=Le.r,t.g=Le.g,t.b=Le.b,t}getStyle(t=Xe){Yt.workingToColorSpace(Le.copy(this),t);let e=Le.r,n=Le.g,s=Le.b;return t!==Xe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(un),this.setHSL(un.h+t,un.s+e,un.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(un),t.getHSL(ui),un.s===0&&(un.h=ui.h),ui.s===0&&(ui.h=un.h);let n=vo(un.h,ui.h,e),s=vo(un.s,ui.s,e),r=vo(un.l,ui.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Le=new Jt;Jt.NAMES=Mh;var sn=class extends mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Jn,this.environmentIntensity=1,this.environmentRotation=new Jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},fn=new B,Un=new B,Ro=new B,Fn=new B,Ni=new B,Ui=new B,bc=new B,Co=new B,Po=new B,Io=new B,Lo=new ie,Do=new ie,No=new ie,_s=class i{constructor(t=new B,e=new B,n=new B){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),fn.subVectors(t,e),s.cross(fn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){fn.subVectors(s,e),Un.subVectors(n,e),Ro.subVectors(t,e);let a=fn.dot(fn),o=fn.dot(Un),c=fn.dot(Ro),l=Un.dot(Un),h=Un.dot(Ro),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-o*h)*f,g=(a*h-o*c)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Fn)===null?!1:Fn.x>=0&&Fn.y>=0&&Fn.x+Fn.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,Fn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Fn.x),c.addScaledVector(a,Fn.y),c.addScaledVector(o,Fn.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return Lo.setScalar(0),Do.setScalar(0),No.setScalar(0),Lo.fromBufferAttribute(t,e),Do.fromBufferAttribute(t,n),No.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Lo,r.x),a.addScaledVector(Do,r.y),a.addScaledVector(No,r.z),a}static isFrontFacing(t,e,n,s){return fn.subVectors(n,e),Un.subVectors(t,e),fn.cross(Un).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return fn.subVectors(this.c,this.b),Un.subVectors(this.a,this.b),fn.cross(Un).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Ni.subVectors(s,n),Ui.subVectors(r,n),Co.subVectors(t,n);let c=Ni.dot(Co),l=Ui.dot(Co);if(c<=0&&l<=0)return e.copy(n);Po.subVectors(t,s);let h=Ni.dot(Po),u=Ui.dot(Po);if(h>=0&&u<=h)return e.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),e.copy(n).addScaledVector(Ni,a);Io.subVectors(t,r);let d=Ni.dot(Io),g=Ui.dot(Io);if(g>=0&&d<=g)return e.copy(r);let v=d*l-c*g;if(v<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(n).addScaledVector(Ui,o);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return bc.subVectors(r,s),o=(u-h)/(u-h+(d-g)),e.copy(s).addScaledVector(bc,o);let x=1/(m+v+f);return a=v*x,o=f*x,e.copy(n).addScaledVector(Ni,a).addScaledVector(Ui,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Kn=class{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(dn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(dn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=dn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,dn):dn.fromBufferAttribute(r,a),dn.applyMatrix4(t.matrixWorld),this.expandByPoint(dn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ar.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ar.copy(n.boundingBox)),ar.applyMatrix4(t.matrixWorld),this.union(ar)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,dn),dn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(ls),or.subVectors(this.max,ls),Fi.subVectors(t.a,ls),Oi.subVectors(t.b,ls),Bi.subVectors(t.c,ls),!Uo(lf,Fi,Oi,Bi,or)))return!1;Xn.subVectors(Oi,Fi),qn.subVectors(Bi,Oi),fi.subVectors(Fi,Bi);let e=[0,-Xn.z,Xn.y,0,-qn.z,qn.y,0,-fi.z,fi.y,Xn.z,0,-Xn.x,qn.z,0,-qn.x,fi.z,0,-fi.x,-Xn.y,Xn.x,0,-qn.y,qn.x,0,-fi.y,fi.x,0];return Uo(e,Fi,Oi,Bi,or)?(lr.crossVectors(Xn,qn),e=[lr.x,lr.y,lr.z],Uo(e,Fi,Oi,Bi,or)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,dn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(dn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(On[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),On[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),On[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),On[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),On[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),On[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),On[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),On[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(On),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},On=[new B,new B,new B,new B,new B,new B,new B,new B],dn=new B,ar=new Kn,Fi=new B,Oi=new B,Bi=new B,Xn=new B,qn=new B,fi=new B,ls=new B,or=new B,lr=new B,di=new B,lf=[1,0,0,0,1,0,0,0,1];function Uo(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){di.fromArray(i,r);let o=s.x*Math.abs(di.x)+s.y*Math.abs(di.y)+s.z*Math.abs(di.z),c=t.dot(di),l=e.dot(di),h=n.dot(di);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var me=new B,cr=new Vt,cf=0,te=class extends Tn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:cf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ml,this.updateRanges=[],this.gpuType=rn,this.version=0,this._normalizationScale=t!==void 0?Qa(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)cr.fromBufferAttribute(this,e),cr.applyMatrix3(t),this.setXY(e,cr.x,cr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)me.fromBufferAttribute(this,e),me.applyMatrix3(t),this.setXYZ(e,me.x,me.y,me.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)me.fromBufferAttribute(this,e),me.applyMatrix4(t),this.setXYZ(e,me.x,me.y,me.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)me.fromBufferAttribute(this,e),me.applyNormalMatrix(t),this.setXYZ(e,me.x,me.y,me.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)me.fromBufferAttribute(this,e),me.transformDirection(t),this.setXYZ(e,me.x,me.y,me.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):vh(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):yh(t,this.array)}};var vs=class extends te{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ys=class extends te{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ee=class extends te{constructor(t,e,n){super(new Float32Array(t),e,n)}},hf=new Kn,cs=new B,Fo=new B,kn=class{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):hf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;cs.subVectors(t,this.center);let e=cs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(cs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Fo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(cs.copy(t.center).add(Fo)),this.expandByPoint(cs.copy(t.center).sub(Fo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},uf=0,en=new Qt,Oo=new mn,zi=new B,We=new Kn,hs=new Kn,Mn=new B,hr=new B,ur=new B,Me=class i extends Tn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:uf++}),this.uuid=bi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Yu(t)?ys:vs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new zt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return en.makeRotationFromQuaternion(t),this.applyMatrix4(en),this}rotateX(t){return en.makeRotationX(t),this.applyMatrix4(en),this}rotateY(t){return en.makeRotationY(t),this.applyMatrix4(en),this}rotateZ(t){return en.makeRotationZ(t),this.applyMatrix4(en),this}translate(t,e,n){return en.makeTranslation(t,e,n),this.applyMatrix4(en),this}scale(t,e,n){return en.makeScale(t,e,n),this.applyMatrix4(en),this}lookAt(t){return Oo.lookAt(t),Oo.updateMatrix(),this.applyMatrix4(Oo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zi).negate(),this.translate(zi.x,zi.y,zi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ee(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ot("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Kn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Nt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];We.setFromBufferAttribute(r),this.morphTargetsRelative?(hr.addVectors(this.boundingBox.min,We.min),ur.addVectors(this.boundingBox.max,We.max),this.boundingBox.expandByPoint(hr),this.boundingBox.expandByPoint(ur)):(this.boundingBox.expandByPoint(We.min),this.boundingBox.expandByPoint(We.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Nt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new kn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Nt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let n=this.boundingSphere.center;if(We.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];hs.setFromBufferAttribute(o),this.morphTargetsRelative?(hr.addVectors(We.min,hs.min),ur.addVectors(We.max,hs.max),We.expandByPoint(hr),We.expandByPoint(ur)):(We.expandByPoint(hs.min),We.expandByPoint(hs.max))}We.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Mn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Mn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Mn.fromBufferAttribute(o,l),c&&(zi.fromBufferAttribute(t,l),Mn.add(zi)),s=Math.max(s,n.distanceToSquared(Mn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Nt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Nt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new te(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let P=0;P<n.count;P++)o[P]=new B,c[P]=new B;let h=new B,u=new B,f=new B,d=new Vt,g=new Vt,v=new Vt,m=new B,x=new B;function _(P,R,D){l[P]=l[R]=l[D]=1,h.fromBufferAttribute(n,P),u.fromBufferAttribute(n,R),f.fromBufferAttribute(n,D),d.fromBufferAttribute(r,P),g.fromBufferAttribute(r,R),v.fromBufferAttribute(r,D),u.sub(h),f.sub(h),g.sub(d),v.sub(d);let U=1/(g.x*v.y-v.x*g.y);isFinite(U)&&(m.copy(u).multiplyScalar(v.y).addScaledVector(f,-g.y).multiplyScalar(U),x.copy(f).multiplyScalar(g.x).addScaledVector(u,-v.x).multiplyScalar(U),o[P].add(m),o[R].add(m),o[D].add(m),c[P].add(x),c[R].add(x),c[D].add(x))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let P=0,R=T.length;P<R;++P){let D=T[P],U=D.start,I=D.count;for(let F=U,G=Math.min(t.count,U+I);F<G;F+=3)_(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let w=new B,E=new B,S=new B,p=new B;function b(P){S.fromBufferAttribute(s,P),p.copy(S);let R=o[P];w.copy(R),w.sub(S.multiplyScalar(S.dot(R))).normalize(),w.lengthSq()===0&&(Math.abs(p.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(p,w).normalize()),E.crossVectors(p,R);let U=E.dot(c[P])<0?-1:1;a.setXYZW(P,w.x,w.y,w.z,U)}for(let P=0,R=n.count;P<R;++P)l[P]&&b(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new te(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new B,r=new B,a=new B,o=new B,c=new B,l=new B,h=new B,u=new B;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),v=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Mn.fromBufferAttribute(t,e),Mn.normalize(),t.setXYZ(e,Mn.x,Mn.y,Mn.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,u=o.normalized,f=new l.constructor(c.length*h),d=0,g=0;for(let v=0,m=c.length;v<m;v++){o.isInterleavedBufferAttribute?d=c[v]*o.data.stride+o.offset:d=c[v]*h;for(let x=0;x<h;x++)f[g++]=l[d++]}return new te(f,h,u)}if(this.index===null)return Ot("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=t(f,n);c.push(d)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ms=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ml,this.updateRanges=[],this.version=0,this.uuid=bi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=wc(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=wc(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function wc(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=bi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Fe=new B,Ss=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Qa(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix4(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyNormalMatrix(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.transformDirection(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){ms("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new te(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){ms("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):vh(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):yh(t,this.data.array)}},Bo=new B,ff=new B,df=new zt,pn=class{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Bo.subVectors(n,e).cross(ff.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Bo),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||df.getNormalMatrix(t),s=this.coplanarPoint(Bo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},pf=0,$n=class extends Tn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:pf++}),this.uuid=bi(),this.name="",this.type="Material",this.blending=Ki,this.side=ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qo,this.blendDst=jo,this.blendEquation=yi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Jt(0,0,0),this.blendAlpha=0,this.depthFunc=Wi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ch,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Lr,this.stencilZFail=Lr,this.stencilZPass=Lr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ot(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ot(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Jt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new pn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Vt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Vt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Bn=new B,zo=new B,fr=new B,dr=new B,bs=class{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Bn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Bn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Bn.copy(this.origin).addScaledVector(this.direction,e),Bn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){zo.copy(t).add(e).multiplyScalar(.5),fr.copy(e).sub(t).normalize(),dr.copy(this.origin).sub(zo);let r=t.distanceTo(e)*.5,a=-this.direction.dot(fr),o=dr.dot(this.direction),c=-dr.dot(fr),l=dr.lengthSq(),h=Math.abs(1-a*a),u,f,d,g;if(h>0)if(u=a*c-o,f=a*o-c,g=r*h,u>=0)if(f>=-g)if(f<=g){let v=1/h;u*=v,f*=v,d=u*(u+a*f+2*o)+f*(a*u+f+2*c)+l}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(zo).addScaledVector(fr,f),d}intersectSphere(t,e){if(t.radius<0)return null;Bn.subVectors(t.center,this.origin);let n=Bn.dot(this.direction),s=Bn.dot(Bn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Bn)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,u=t.x-a.x,f=t.y-a.y,d=t.z-a.z,g=e.x-a.x,v=e.y-a.y,m=e.z-a.z,x=n.x-a.x,_=n.y-a.y,T=n.z-a.z,w=Math.abs(c),E=Math.abs(l),S=Math.abs(h),p,b,P,R,D,U,I,F,G,q,z,Q;if(w>=E&&w>=S?(P=c,U=u,G=g,Q=x,c>=0?(p=l,b=h,R=f,D=d,I=v,F=m,q=_,z=T):(p=h,b=l,R=d,D=f,I=m,F=v,q=T,z=_)):E>=S?(P=l,U=f,G=v,Q=_,l>=0?(p=h,b=c,R=d,D=u,I=m,F=g,q=T,z=x):(p=c,b=h,R=u,D=d,I=g,F=m,q=x,z=T)):(P=h,U=d,G=m,Q=T,h>=0?(p=c,b=l,R=u,D=f,I=g,F=v,q=x,z=_):(p=l,b=c,R=f,D=u,I=v,F=g,q=_,z=x)),P===0)return null;let W=p/P,$=b/P,ct=1/P,yt=R-W*U,It=D-$*U,Z=I-W*G,ft=F-$*G,O=q-W*Q,nt=z-$*Q,j=O*ft-nt*Z,ot=yt*nt-It*O,bt=Z*It-ft*yt;if(s){if(j<0||ot<0||bt<0)return null}else if((j<0||ot<0||bt<0)&&(j>0||ot>0||bt>0))return null;let lt=j+ot+bt;if(lt===0)return null;let Pt=ct*(j*U+ot*G+bt*Q);return(lt>0?Pt<0:Pt>0)?null:this.at(Pt/lt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Yr=class extends $n{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.combine=tl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Ec=new Qt,pi=new bs,pr=new kn,Tc=new B,mr=new B,gr=new B,xr=new B,Ac=new B,Rc=new B,Cc=new B,_r=new Vt,vr=new Vt,yr=new Vt,ko=new ie,Mr=new ie,Pc=new B,Sr=new B,re=class extends mn{constructor(t=new Me,e=new Yr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let c=this.morphTargetInfluences;if(a&&c){Mr.setScalar(0);for(let l=0,h=a.length;l<h;l++){let u=c[l];u!==0&&(ko.fromBufferAttribute(a[l],e),o?Mr.addScaledVector(ko,u):Mr.addScaledVector(ko.sub(n),u))}n.add(Mr)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),pr.copy(n.boundingSphere),pr.applyMatrix4(r),pi.copy(t.ray).recast(t.near),!(pr.containsPoint(pi.origin)===!1&&(pi.intersectSphere(pr,Tc)===null||pi.origin.distanceToSquared(Tc)>(t.far-t.near)**2))&&(Ec.copy(r).invert(),pi.copy(t.ray).applyMatrix4(Ec),!(n.boundingBox!==null&&pi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,pi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){let m=f[g],x=a[m.materialIndex],_=Math.max(m.start,d.start),T=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let w=_,E=T;w<E;w+=3){let S=o.getX(w),p=o.getX(w+1),b=o.getX(w+2);s=br(this,x,t,n,l,h,u,S,p,b),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let m=g,x=v;m<x;m+=3){let _=o.getX(m),T=o.getX(m+1),w=o.getX(m+2);s=br(this,a,t,n,l,h,u,_,T,w),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){let m=f[g],x=a[m.materialIndex],_=Math.max(m.start,d.start),T=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let w=_,E=T;w<E;w+=3){let S=w,p=w+1,b=w+2;s=br(this,x,t,n,l,h,u,S,p,b),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let m=g,x=v;m<x;m+=3){let _=m,T=m+1,w=m+2;s=br(this,a,t,n,l,h,u,_,T,w),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function mf(i,t,e,n,s,r,a,o){let c;if(t.side===Be?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===ii,o),c===null)return null;Sr.copy(o),Sr.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Sr);return l<e.near||l>e.far?null:{distance:l,point:Sr.clone(),object:i}}function br(i,t,e,n,s,r,a,o,c,l){i.getVertexAttribute("position",o,mr),i.getVertexAttribute("position",c,gr),i.getVertexAttribute("position",l,xr);let h=mf(i,t,e,n,mr,gr,xr,Pc);if(h){let u=new B;_s.getBarycoord(Pc,mr,gr,xr,u),s&&(i.getVertexAttribute("uv",o,_r),i.getVertexAttribute("uv",c,vr),i.getVertexAttribute("uv",l,yr),h.uv=new Vt().addScaledVector(_r,u.x).addScaledVector(vr,u.y).addScaledVector(yr,u.z)),r&&(i.getVertexAttribute("uv1",o,_r),i.getVertexAttribute("uv1",c,vr),i.getVertexAttribute("uv1",l,yr),h.uv1=new Vt().addScaledVector(_r,u.x).addScaledVector(vr,u.y).addScaledVector(yr,u.z)),a&&(i.getVertexAttribute("normal",o,Ac),i.getVertexAttribute("normal",c,Rc),i.getVertexAttribute("normal",l,Cc),h.normal=new B().addScaledVector(Ac,u.x).addScaledVector(Rc,u.y).addScaledVector(Cc,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new B,materialIndex:0};_s.getNormal(mr,gr,xr,f.normal),h.face=f,h.barycoord=u}return h}var Zr=class extends De{constructor(t=null,e=1,n=1,s,r,a,o,c,l=ee,h=ee,u,f){super(null,a,o,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ws=class extends te{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var mi=new kn,gf=new Vt(.5,.5),wr=new B,xi=class{constructor(t=new pn,e=new pn,n=new pn,s=new pn,r=new pn,a=new pn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=nn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],v=r[9],m=r[10],x=r[11],_=r[12],T=r[13],w=r[14],E=r[15];if(s[0].setComponents(l-a,d-h,x-g,E-_).normalize(),s[1].setComponents(l+a,d+h,x+g,E+_).normalize(),s[2].setComponents(l+o,d+u,x+v,E+T).normalize(),s[3].setComponents(l-o,d-u,x-v,E-T).normalize(),n)s[4].setComponents(c,f,m,w).normalize(),s[5].setComponents(l-c,d-f,x-m,E-w).normalize();else if(s[4].setComponents(l-c,d-f,x-m,E-w).normalize(),e===nn)s[5].setComponents(l+c,d+f,x+m,E+w).normalize();else if(e===ds)s[5].setComponents(c,f,m,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),mi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),mi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(mi)}intersectsSprite(t){mi.center.set(0,0,0);let e=gf.distanceTo(t.center);return mi.radius=.7071067811865476+e,mi.applyMatrix4(t.matrixWorld),this.intersectsSphere(mi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(wr.x=s.normal.x>0?t.max.x:t.min.x,wr.y=s.normal.y>0?t.max.y:t.min.y,wr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(wr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ic=new Qt,Jr=class i{constructor(){this.coordinateSystem=nn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Ic.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new xi),n[s].setFromProjectionMatrix(Ic,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new xi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Kr=class extends $n{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Jt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Lc=new Qt,Xo=new bs,Er=new kn,Tr=new B,Es=class extends mn{constructor(t=new Me,e=new Kr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Er.copy(n.boundingSphere),Er.applyMatrix4(s),Er.radius+=r,t.ray.intersectsSphere(Er)===!1)return;Lc.copy(s).invert(),Xo.copy(t.ray).applyMatrix4(Lc);let o=r/s.getMaxScaleOnAxis(),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){let f=Math.max(0,a.start),d=Math.min(l.count,a.start+a.count);for(let g=f,v=d;g<v;g++){let m=l.getX(g);Tr.fromBufferAttribute(u,m),Dc(Tr,m,c,s,t,e,this)}}else{let f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let g=f,v=d;g<v;g++)Tr.fromBufferAttribute(u,g),Dc(Tr,g,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Dc(i,t,e,n,s,r,a){let o=Xo.distanceSqToPoint(i);if(o<e){let c=new B;Xo.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Ts=class extends De{constructor(t,e){super({width:t,height:e}),this.isFramebufferTexture=!0,this.magFilter=ee,this.minFilter=ee,this.generateMipmaps=!1,this.needsUpdate=!0}copy(t){return super.copy(t),this.source=new gi(Object.assign({},t.image)),this}};var As=class extends De{constructor(t=[],e=Vn,n,s,r,a,o,c,l,h){super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Rs=class extends De{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var gn=class extends De{constructor(t,e,n=Ke,s,r,a,o=ee,c=ee,l,h=En,u=1){if(h!==En&&h!==Cn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new gi(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Cs=class extends gn{constructor(t,e=Ke,n=Vn,s,r,a=ee,o=ee,c,l=En){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ps=class extends De{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Qn=class i extends Me{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Ee(l,3)),this.setAttribute("normal",new Ee(h,3)),this.setAttribute("uv",new Ee(u,2));function g(v,m,x,_,T,w,E,S,p,b,P){let R=w/p,D=E/b,U=w/2,I=E/2,F=S/2,G=p+1,q=b+1,z=0,Q=0,W=new B;for(let $=0;$<q;$++){let ct=$*D-I;for(let yt=0;yt<G;yt++){let It=yt*R-U;W[v]=It*_,W[m]=ct*T,W[x]=F,l.push(W.x,W.y,W.z),W[v]=0,W[m]=0,W[x]=S>0?1:-1,h.push(W.x,W.y,W.z),u.push(yt/p),u.push(1-$/b),z+=1}}for(let $=0;$<b;$++)for(let ct=0;ct<p;ct++){let yt=f+ct+G*$,It=f+ct+G*($+1),Z=f+(ct+1)+G*($+1),ft=f+(ct+1)+G*$;c.push(yt,It,ft),c.push(It,Z,ft),Q+=6}o.addGroup(d,Q,P),d+=Q,f+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var _i=class i extends Me{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,v=[],m=n/2,x=0;_(),a===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new Ee(u,3)),this.setAttribute("normal",new Ee(f,3)),this.setAttribute("uv",new Ee(d,2));function _(){let w=new B,E=new B,S=0,p=(e-t)/n;for(let b=0;b<=r;b++){let P=[],R=b/r,D=R*(e-t)+t;for(let U=0;U<=s;U++){let I=U/s,F=I*c+o,G=Math.sin(F),q=Math.cos(F);E.x=D*G,E.y=-R*n+m,E.z=D*q,u.push(E.x,E.y,E.z),w.set(G,p,q).normalize(),f.push(w.x,w.y,w.z),d.push(I,1-R),P.push(g++)}v.push(P)}for(let b=0;b<s;b++)for(let P=0;P<r;P++){let R=v[P][b],D=v[P+1][b],U=v[P+1][b+1],I=v[P][b+1];(t>0||P!==0)&&(h.push(R,D,I),S+=3),(e>0||P!==r-1)&&(h.push(D,U,I),S+=3)}l.addGroup(x,S,0),x+=S}function T(w){let E=g,S=new Vt,p=new B,b=0,P=w===!0?t:e,R=w===!0?1:-1;for(let U=1;U<=s;U++)u.push(0,m*R,0),f.push(0,R,0),d.push(.5,.5),g++;let D=g;for(let U=0;U<=s;U++){let F=U/s*c+o,G=Math.cos(F),q=Math.sin(F);p.x=P*q,p.y=m*R,p.z=P*G,u.push(p.x,p.y,p.z),f.push(0,R,0),S.x=G*.5+.5,S.y=q*.5*R+.5,d.push(S.x,S.y),g++}for(let U=0;U<s;U++){let I=E+U,F=D+U;w===!0?h.push(F,F+1,I):h.push(F+1,F,I),b+=3}l.addGroup(x,b,w===!0?1:2),x+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var $r=class i extends Me{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),l(n),h(),this.setAttribute("position",new Ee(r,3)),this.setAttribute("normal",new Ee(r.slice(),3)),this.setAttribute("uv",new Ee(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let T=new B,w=new B,E=new B;for(let S=0;S<e.length;S+=3)d(e[S+0],T),d(e[S+1],w),d(e[S+2],E),c(T,w,E,_)}function c(_,T,w,E){let S=E+1,p=[];for(let b=0;b<=S;b++){p[b]=[];let P=_.clone().lerp(w,b/S),R=T.clone().lerp(w,b/S),D=S-b;for(let U=0;U<=D;U++)U===0&&b===S?p[b][U]=P:p[b][U]=P.clone().lerp(R,U/D)}for(let b=0;b<S;b++)for(let P=0;P<2*(S-b)-1;P++){let R=Math.floor(P/2);P%2===0?(f(p[b][R+1]),f(p[b+1][R]),f(p[b][R])):(f(p[b][R+1]),f(p[b+1][R+1]),f(p[b+1][R]))}}function l(_){let T=new B;for(let w=0;w<r.length;w+=3)T.x=r[w+0],T.y=r[w+1],T.z=r[w+2],T.normalize().multiplyScalar(_),r[w+0]=T.x,r[w+1]=T.y,r[w+2]=T.z}function h(){let _=new B;for(let T=0;T<r.length;T+=3){_.x=r[T+0],_.y=r[T+1],_.z=r[T+2];let w=m(_)/2/Math.PI+.5,E=x(_)/Math.PI+.5;a.push(w,1-E)}g(),u()}function u(){for(let _=0;_<a.length;_+=6){let T=a[_+0],w=a[_+2],E=a[_+4],S=Math.max(T,w,E),p=Math.min(T,w,E);S>.9&&p<.1&&(T<.2&&(a[_+0]+=1),w<.2&&(a[_+2]+=1),E<.2&&(a[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function d(_,T){let w=_*3;T.x=t[w+0],T.y=t[w+1],T.z=t[w+2]}function g(){let _=new B,T=new B,w=new B,E=new B,S=new Vt,p=new Vt,b=new Vt;for(let P=0,R=0;P<r.length;P+=9,R+=6){_.set(r[P+0],r[P+1],r[P+2]),T.set(r[P+3],r[P+4],r[P+5]),w.set(r[P+6],r[P+7],r[P+8]),S.set(a[R+0],a[R+1]),p.set(a[R+2],a[R+3]),b.set(a[R+4],a[R+5]),E.copy(_).add(T).add(w).divideScalar(3);let D=m(E);v(S,R+0,_,D),v(p,R+2,T,D),v(b,R+4,w,D)}}function v(_,T,w,E){E<0&&_.x===1&&(a[T]=_.x-1),w.x===0&&w.z===0&&(a[T]=E/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function x(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Is=class i extends $r{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var jn=class i extends Me{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=t/o,f=e/c,d=[],g=[],v=[],m=[];for(let x=0;x<h;x++){let _=x*f-a;for(let T=0;T<l;T++){let w=T*u-r;g.push(w,-_,0),v.push(0,0,1),m.push(T/o),m.push(1-x/c)}}for(let x=0;x<c;x++)for(let _=0;_<o;_++){let T=_+l*x,w=_+l*(x+1),E=_+1+l*(x+1),S=_+1+l*x;d.push(T,w,S),d.push(w,E,S)}this.setIndex(d),this.setAttribute("position",new Ee(g,3)),this.setAttribute("normal",new Ee(v,3)),this.setAttribute("uv",new Ee(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};function wi(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Nc(s))s.isRenderTargetTexture?(Ot("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Nc(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Ne(i){let t={};for(let e=0;e<i.length;e++){let n=wi(i[e]);for(let s in n)t[s]=n[s]}return t}function Nc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function xf(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function bl(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Yt.workingColorSpace}var Sh={clone:wi,merge:Ne},_f=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ke=class extends $n{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_f,this.fragmentShader=vf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=wi(t.uniforms),this.uniformsGroups=xf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Jt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Vt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new B().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ie().fromArray(s.value);break;case"m3":this.uniforms[n].value=new zt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Qt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Qr=class extends ke{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var jr=class extends $n{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=oh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ta=class extends $n{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ki(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ar(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ti=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ea=class extends ti{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ho,endingEnd:Ho}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Go:r=t,o=2*e-n;break;case Wo:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Go:a=t,c=2*n-e;break;case Wo:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-e)/(s-e),v=g*g,m=v*g,x=-f*m+2*f*v-f*g,_=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*g+1,T=(-1-d)*m+(1.5+d)*v+.5*g,w=d*m-d*v;for(let E=0;E!==o;++E)r[E]=x*a[h+E]+_*a[l+E]+T*a[c+E]+w*a[u+E];return r}},na=class extends ti{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[l+f]*u+a[c+f]*h;return r}},ia=class extends ti{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},sa=class extends ti{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(n-e)/(s-e),v=1-g;for(let m=0;m!==o;++m)r[m]=a[l+m]*v+a[c+m]*g;return r}let f=o*2,d=t-1;for(let g=0;g!==o;++g){let v=a[l+g],m=a[c+g],x=d*f+g*2,_=u[x],T=u[x+1],w=t*f+g*2,E=h[w],S=h[w+1],p=Mf(n,e,_,E,s);r[g]=bh(p,v,T,S,m)}return r}};function bh(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function yf(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Mf(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=bh(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let c=yf(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Ye=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ki(e,this.TimeBufferType),this.values=ki(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ki(t.times,Array),values:ki(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Ar(t.settings)&&(n.settings={inTangents:ki(t.settings.inTangents,Array),outTangents:ki(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ia(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new na(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ea(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new sa(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case us:e=this.InterpolantFactoryMethodDiscrete;break;case Hr:e=this.InterpolantFactoryMethodLinear;break;case Ir:e=this.InterpolantFactoryMethodSmooth;break;case Vo:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ot("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return us;case this.InterpolantFactoryMethodLinear:return Hr;case this.InterpolantFactoryMethodSmooth:return Ir;case this.InterpolantFactoryMethodBezier:return Vo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Ar(this.settings)&&(Uc(this.settings.inTangents,t),Uc(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Ar(this.settings)&&(Fc(this.settings.inTangents,t),Fc(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Nt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Nt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){Nt("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){Nt("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&Ju(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){Nt("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ir,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let u=o*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let v=e[u+g];if(v!==e[f+g]||v!==e[d+g]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Ar(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Uc(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Fc(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Ye.prototype.ValueTypeName="";Ye.prototype.TimeBufferType=Float32Array;Ye.prototype.ValueBufferType=Float32Array;Ye.prototype.DefaultInterpolation=Hr;var ei=class extends Ye{constructor(t,e,n){super(t,e,n)}};ei.prototype.ValueTypeName="bool";ei.prototype.ValueBufferType=Array;ei.prototype.DefaultInterpolation=us;ei.prototype.InterpolantFactoryMethodLinear=void 0;ei.prototype.InterpolantFactoryMethodSmooth=void 0;var ra=class extends Ye{constructor(t,e,n,s){super(t,e,n,s)}};ra.prototype.ValueTypeName="color";var aa=class extends Ye{constructor(t,e,n,s){super(t,e,n,s)}};aa.prototype.ValueTypeName="number";var oa=class extends ti{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)An.slerpFlat(r,0,a,l-o,a,l,c);return r}},Ls=class extends Ye{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new oa(this.times,this.values,this.getValueSize(),t)}};Ls.prototype.ValueTypeName="quaternion";Ls.prototype.InterpolantFactoryMethodSmooth=void 0;var ni=class extends Ye{constructor(t,e,n){super(t,e,n)}};ni.prototype.ValueTypeName="string";ni.prototype.ValueBufferType=Array;ni.prototype.DefaultInterpolation=us;ni.prototype.InterpolantFactoryMethodLinear=void 0;ni.prototype.InterpolantFactoryMethodSmooth=void 0;var la=class extends Ye{constructor(t,e,n,s){super(t,e,n,s)}};la.prototype.ValueTypeName="vector";var ca=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],g=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},wh=new ca,ha=class{constructor(t){this.manager=t!==void 0?t:wh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ha.DEFAULT_MATERIAL_NAME="__DEFAULT";var Rr=new B,Cr=new An,Sn=new B,Ds=class extends mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qt,this.projectionMatrix=new Qt,this.projectionMatrixInverse=new Qt,this.coordinateSystem=nn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Rr,Cr,Sn),Sn.x===1&&Sn.y===1&&Sn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Rr,Cr,Sn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Rr,Cr,Sn),Sn.x===1&&Sn.y===1&&Sn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Rr,Cr,Sn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Yn=new B,Oc=new Vt,Bc=new Vt,Oe=class extends Ds{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Gr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(_o*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Gr*2*Math.atan(Math.tan(_o*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Yn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Yn.x,Yn.y).multiplyScalar(-t/Yn.z),Yn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Yn.x,Yn.y).multiplyScalar(-t/Yn.z)}getViewSize(t,e){return this.getViewBounds(t,Oc,Bc),e.subVectors(Bc,Oc)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(_o*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Yi=class extends Ds{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Ns=class extends Me{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Vi=-90,Hi=1,Zi=class extends mn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Oe(Vi,Hi,t,e);s.layers=this.layers,this.add(s);let r=new Oe(Vi,Hi,t,e);r.layers=this.layers,this.add(r);let a=new Oe(Vi,Hi,t,e);a.layers=this.layers,this.add(a);let o=new Oe(Vi,Hi,t,e);o.layers=this.layers,this.add(o);let c=new Oe(Vi,Hi,t,e);c.layers=this.layers,this.add(c);let l=new Oe(Vi,Hi,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===nn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ds)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},ua=class extends Oe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var wl="\\[\\]\\.:\\/",Sf=new RegExp("["+wl+"]","g"),El="[^"+wl+"]",bf="[^"+wl.replace("\\.","")+"]",wf=/((?:WC+[\/:])*)/.source.replace("WC",El),Ef=/(WCOD+)?/.source.replace("WCOD",bf),Tf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",El),Af=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",El),Rf=new RegExp("^"+wf+Ef+Tf+Af+"$"),Cf=["material","materials","bones","map"],Pr=["__proto__","constructor","prototype"],qo=class{constructor(t,e,n){let s=n||oe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},oe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Sf,"")}static parseTrackName(t){let e=Rf.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Cf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ot("PropertyBinding: No target node found for track: "+this.path+".");return}if(Pr.includes(n)||Pr.includes(e.objectIndex)||Pr.includes(s)||Pr.includes(r)){Nt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Nt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Nt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Nt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Nt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Nt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;Nt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Nt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};oe.Composite=qo;oe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};oe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};oe.prototype.GetterByBindingType=[oe.prototype._getValue_direct,oe.prototype._getValue_array,oe.prototype._getValue_arrayElement,oe.prototype._getValue_toArray];oe.prototype.SetterByBindingTypeAndVersioning=[[oe.prototype._setValue_direct,oe.prototype._setValue_direct_setNeedsUpdate,oe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[oe.prototype._setValue_array,oe.prototype._setValue_array_setNeedsUpdate,oe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[oe.prototype._setValue_arrayElement,oe.prototype._setValue_arrayElement_setNeedsUpdate,oe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[oe.prototype._setValue_fromArray,oe.prototype._setValue_fromArray_setNeedsUpdate,oe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Rg=new Float32Array(1);var Il=class Il{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Il.prototype.isMatrix2=!0;var Yo=Il;function Tl(i,t,e,n){let s=Pf(n);switch(e){case pl:return i*t;case gl:return i*t/s.components*s.byteLength;case _a:return i*t/s.components*s.byteLength;case ri:return i*t*2/s.components*s.byteLength;case va:return i*t*2/s.components*s.byteLength;case ml:return i*t*3/s.components*s.byteLength;case _n:return i*t*4/s.components*s.byteLength;case ya:return i*t*4/s.components*s.byteLength;case zs:case ks:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Vs:case Hs:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Sa:case wa:return Math.max(i,16)*Math.max(t,8)/4;case Ma:case ba:return Math.max(i,8)*Math.max(t,8)/2;case Ea:case Ta:case Ra:case Ca:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Aa:case Gs:case Pa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ia:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case La:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Da:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Na:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ua:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Fa:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Oa:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ba:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case za:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ka:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Va:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ha:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ga:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Wa:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Xa:case qa:case Ya:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Za:case Ja:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ws:case Ka:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Pf(i){switch(i){case Je:case hl:return{byteLength:1,components:1};case $i:case ul:case xn:return{byteLength:2,components:1};case ga:case xa:return{byteLength:2,components:4};case Ke:case ma:case rn:return{byteLength:4,components:1};case fl:case dl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ot("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function qh(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Lf(i){let t=new WeakMap;function e(c,l){let h=c.array,u=c.usage,f=h.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,h,u),c.onUploadCallback();let g;if(h instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=i.HALF_FLOAT;else if(h instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=i.SHORT;else if(h instanceof Uint32Array)g=i.UNSIGNED_INT;else if(h instanceof Int32Array)g=i.INT;else if(h instanceof Int8Array)g=i.BYTE;else if(h instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:f}}function n(c,l,h){let u=l.array,f=l.updateRanges;if(i.bindBuffer(h,c),f.length===0)i.bufferSubData(h,0,u);else{f.sort(s);let d=0;for(let g=1;g<f.length;g++){let v=f[d],m=f[g];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++d,f[d]=m)}f.length=d+1;for(let g=0,v=f.length;g<v;g++){let m=f[g];i.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=t.get(c);l&&(i.deleteBuffer(l.buffer),t.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let u=t.get(c);(!u||u.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=t.get(c);if(h===void 0)t.set(c,e(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,c,l),h.version=c.version}}return{get:r,remove:a,update:o}}var Df=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Nf=`#ifdef USE_ALPHAHASH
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
#endif`,Uf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ff=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Of=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Bf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zf=`#ifdef USE_AOMAP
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
#endif`,kf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Vf=`#ifdef USE_BATCHING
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
#endif`,Hf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Gf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Wf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Xf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,qf=`#ifdef USE_IRIDESCENCE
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
#endif`,Yf=`#ifdef USE_BUMPMAP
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
#endif`,Zf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Jf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Kf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$f=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Qf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,jf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,td=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ed=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,nd=`#define PI 3.141592653589793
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
} // validated`,id=`vec3 transformedNormal = objectNormal;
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
#endif`,sd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,rd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ad=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,od=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ld="gl_FragColor = linearToOutputTexel( gl_FragColor );",cd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,hd=`#ifdef USE_ENVMAP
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
#endif`,ud=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,fd=`#ifdef USE_ENVMAP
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
#endif`,dd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,pd=`#ifdef USE_ENVMAP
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
#endif`,md=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,gd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,xd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_d=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,vd=`#ifdef USE_GRADIENTMAP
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
}`,yd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Md=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Sd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bd=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,wd=`#ifdef USE_ANISOTROPY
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
#endif`,Ed=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Td=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ad=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Rd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Cd=`PhysicalMaterial material;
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
#endif`,Pd=`uniform sampler2D dfgLUT;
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
}`,Id=`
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
#endif`,Ld=`#if defined( RE_IndirectDiffuse )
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
#endif`,Dd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Nd=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Ud=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Fd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Od=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,zd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,kd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Vd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Hd=`#if defined( USE_POINTS_UV )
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
#endif`,Gd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Wd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Xd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,qd=`#if defined( USE_MORPHCOLORS )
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
#endif`,Yd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zd=`#ifdef USE_MORPHTARGETS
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
#endif`,Jd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$d=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Qd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ep=`#ifdef USE_NORMALMAP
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
#endif`,np=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ip=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,sp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,rp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ap=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,op=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,lp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,cp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,hp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,up=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,fp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,dp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,pp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,xp=`float getShadowMask() {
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
}`,_p=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,vp=`#ifdef USE_SKINNING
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
#endif`,yp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Mp=`#ifdef USE_SKINNING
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
#endif`,Sp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,bp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,wp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ep=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Tp=`#ifdef USE_TRANSMISSION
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
#endif`,Ap=`#ifdef USE_TRANSMISSION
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
#endif`,Rp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ip=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Lp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Dp=`uniform sampler2D t2D;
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
}`,Np=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Up=`uniform float backgroundBlurriness;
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
}`,Fp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Op=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bp=`#include <common>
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
}`,zp=`#if DEPTH_PACKING == 3200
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
}`,kp=`#define DISTANCE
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
}`,Vp=`#define DISTANCE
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
}`,Hp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Gp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wp=`uniform float scale;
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
}`,Xp=`uniform vec3 diffuse;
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
}`,qp=`#include <common>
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
}`,Yp=`uniform vec3 diffuse;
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
}`,Zp=`#define LAMBERT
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
}`,Jp=`#define LAMBERT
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
}`,Kp=`#define MATCAP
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
}`,$p=`#define MATCAP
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
}`,Qp=`#define NORMAL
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
}`,jp=`#define NORMAL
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
}`,tm=`#define PHONG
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
}`,em=`#define PHONG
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
}`,nm=`#define STANDARD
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
}`,im=`#define STANDARD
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
}`,sm=`#define TOON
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
}`,rm=`#define TOON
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
}`,am=`uniform float size;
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
}`,om=`uniform vec3 diffuse;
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
}`,lm=`#include <common>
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
}`,cm=`uniform vec3 color;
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
}`,hm=`uniform float rotation;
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
}`,um=`uniform vec3 diffuse;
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
}`,Wt={alphahash_fragment:Df,alphahash_pars_fragment:Nf,alphamap_fragment:Uf,alphamap_pars_fragment:Ff,alphatest_fragment:Of,alphatest_pars_fragment:Bf,aomap_fragment:zf,aomap_pars_fragment:kf,batching_pars_vertex:Vf,batching_vertex:Hf,begin_vertex:Gf,beginnormal_vertex:Wf,bsdfs:Xf,iridescence_fragment:qf,bumpmap_pars_fragment:Yf,clipping_planes_fragment:Zf,clipping_planes_pars_fragment:Jf,clipping_planes_pars_vertex:Kf,clipping_planes_vertex:$f,color_fragment:Qf,color_pars_fragment:jf,color_pars_vertex:td,color_vertex:ed,common:nd,defaultnormal_vertex:id,displacementmap_pars_vertex:sd,displacementmap_vertex:rd,emissivemap_fragment:ad,emissivemap_pars_fragment:od,colorspace_fragment:ld,colorspace_pars_fragment:cd,envmap_fragment:hd,envmap_common_pars_fragment:ud,envmap_pars_fragment:fd,envmap_pars_vertex:dd,envmap_physical_pars_fragment:wd,envmap_vertex:pd,fog_vertex:md,fog_pars_vertex:gd,fog_fragment:xd,fog_pars_fragment:_d,gradientmap_pars_fragment:vd,lightmap_pars_fragment:yd,lights_lambert_fragment:Md,lights_lambert_pars_fragment:Sd,lights_pars_begin:bd,lights_toon_fragment:Ed,lights_toon_pars_fragment:Td,lights_phong_fragment:Ad,lights_phong_pars_fragment:Rd,lights_physical_fragment:Cd,lights_physical_pars_fragment:Pd,lights_fragment_begin:Id,lights_fragment_maps:Ld,lights_fragment_end:Dd,lightprobes_pars_fragment:Nd,logdepthbuf_fragment:Ud,logdepthbuf_pars_fragment:Fd,logdepthbuf_pars_vertex:Od,logdepthbuf_vertex:Bd,map_fragment:zd,map_pars_fragment:kd,map_particle_fragment:Vd,map_particle_pars_fragment:Hd,metalnessmap_fragment:Gd,metalnessmap_pars_fragment:Wd,morphinstance_vertex:Xd,morphcolor_vertex:qd,morphnormal_vertex:Yd,morphtarget_pars_vertex:Zd,morphtarget_vertex:Jd,normal_fragment_begin:Kd,normal_fragment_maps:$d,normal_pars_fragment:Qd,normal_pars_vertex:jd,normal_vertex:tp,normalmap_pars_fragment:ep,clearcoat_normal_fragment_begin:np,clearcoat_normal_fragment_maps:ip,clearcoat_pars_fragment:sp,iridescence_pars_fragment:rp,opaque_fragment:ap,packing:op,premultiplied_alpha_fragment:lp,project_vertex:cp,dithering_fragment:hp,dithering_pars_fragment:up,roughnessmap_fragment:fp,roughnessmap_pars_fragment:dp,shadowmap_pars_fragment:pp,shadowmap_pars_vertex:mp,shadowmap_vertex:gp,shadowmask_pars_fragment:xp,skinbase_vertex:_p,skinning_pars_vertex:vp,skinning_vertex:yp,skinnormal_vertex:Mp,specularmap_fragment:Sp,specularmap_pars_fragment:bp,tonemapping_fragment:wp,tonemapping_pars_fragment:Ep,transmission_fragment:Tp,transmission_pars_fragment:Ap,uv_pars_fragment:Rp,uv_pars_vertex:Cp,uv_vertex:Pp,worldpos_vertex:Ip,background_vert:Lp,background_frag:Dp,backgroundCube_vert:Np,backgroundCube_frag:Up,cube_vert:Fp,cube_frag:Op,depth_vert:Bp,depth_frag:zp,distance_vert:kp,distance_frag:Vp,equirect_vert:Hp,equirect_frag:Gp,linedashed_vert:Wp,linedashed_frag:Xp,meshbasic_vert:qp,meshbasic_frag:Yp,meshlambert_vert:Zp,meshlambert_frag:Jp,meshmatcap_vert:Kp,meshmatcap_frag:$p,meshnormal_vert:Qp,meshnormal_frag:jp,meshphong_vert:tm,meshphong_frag:em,meshphysical_vert:nm,meshphysical_frag:im,meshtoon_vert:sm,meshtoon_frag:rm,points_vert:am,points_frag:om,shadow_vert:lm,shadow_frag:cm,sprite_vert:hm,sprite_frag:um},Ys=class extends Re{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new As(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Qn(5,5,5),r=new ke({name:"CubemapFromEquirect",uniforms:wi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Be,blending:vi});r.uniforms.tEquirect.value=e;let a=new re(s,r),o=e.minFilter;return e.minFilter===Mi&&(e.minFilter=ye),new Zi(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},eo=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Zi(1,10,null),this._boxMesh=new re(new Qn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Vn||t.mapping===si?(this._cubemapMaterial===null&&(this._cubemapMaterial=Th(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Eh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Th(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Eh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function no(i,t,e){return new Ys(i,{minFilter:Mi,generateMipmaps:t,type:xn,colorSpace:Zn,depthBuffer:e})}function ji(i,t,e){return new ke({name:i,uniforms:t,vertexShader:Wt.cube_vert,fragmentShader:e,side:Be,blending:vi,depthTest:!1,depthWrite:!1})}function Eh(i){return ji(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Th(i){return ji(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var fm=256,Ah=256,dm=512,Nl=class{constructor(t){this._cubeMapGenerator=new eo(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max($a(6/r),16),fm),o=Math.min(2*a,Ah),c=2/o,l=2/a,h=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=no(a,!1,!1),n.texture.minFilter=ye);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=pm());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Vn||t.mapping===si?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max($a(s),Ah),dm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=no(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function pm(){return ji("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Mt={common:{diffuse:{value:new Jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new zt}},envmap:{envMap:{value:null},envMapRotation:{value:new zt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new zt},normalScale:{value:new Vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Jt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0},uvTransform:{value:new zt}},sprite:{diffuse:{value:new Jt(16777215)},opacity:{value:1},center:{value:new Vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}}},In={basic:{uniforms:Ne([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.fog]),vertexShader:Wt.meshbasic_vert,fragmentShader:Wt.meshbasic_frag},lambert:{uniforms:Ne([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new Jt(0)},envMapIntensity:{value:1}}]),vertexShader:Wt.meshlambert_vert,fragmentShader:Wt.meshlambert_frag},phong:{uniforms:Ne([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new Jt(0)},specular:{value:new Jt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Wt.meshphong_vert,fragmentShader:Wt.meshphong_frag},standard:{uniforms:Ne([Mt.common,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.roughnessmap,Mt.metalnessmap,Mt.fog,Mt.lights,{emissive:{value:new Jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag},toon:{uniforms:Ne([Mt.common,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.gradientmap,Mt.fog,Mt.lights,{emissive:{value:new Jt(0)}}]),vertexShader:Wt.meshtoon_vert,fragmentShader:Wt.meshtoon_frag},matcap:{uniforms:Ne([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,{matcap:{value:null}}]),vertexShader:Wt.meshmatcap_vert,fragmentShader:Wt.meshmatcap_frag},points:{uniforms:Ne([Mt.points,Mt.fog]),vertexShader:Wt.points_vert,fragmentShader:Wt.points_frag},dashed:{uniforms:Ne([Mt.common,Mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Wt.linedashed_vert,fragmentShader:Wt.linedashed_frag},depth:{uniforms:Ne([Mt.common,Mt.displacementmap]),vertexShader:Wt.depth_vert,fragmentShader:Wt.depth_frag},normal:{uniforms:Ne([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,{opacity:{value:1}}]),vertexShader:Wt.meshnormal_vert,fragmentShader:Wt.meshnormal_frag},sprite:{uniforms:Ne([Mt.sprite,Mt.fog]),vertexShader:Wt.sprite_vert,fragmentShader:Wt.sprite_frag},background:{uniforms:{uvTransform:{value:new zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Wt.background_vert,fragmentShader:Wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new zt}},vertexShader:Wt.backgroundCube_vert,fragmentShader:Wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Wt.cube_vert,fragmentShader:Wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Wt.equirect_vert,fragmentShader:Wt.equirect_frag},distance:{uniforms:Ne([Mt.common,Mt.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Wt.distance_vert,fragmentShader:Wt.distance_frag},shadow:{uniforms:Ne([Mt.lights,Mt.fog,{color:{value:new Jt(0)},opacity:{value:1}}]),vertexShader:Wt.shadow_vert,fragmentShader:Wt.shadow_frag}};In.physical={uniforms:Ne([In.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new zt},clearcoatNormalScale:{value:new Vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new zt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new zt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new zt},sheen:{value:0},sheenColor:{value:new Jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new zt},transmissionSamplerSize:{value:new Vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new zt},attenuationDistance:{value:0},attenuationColor:{value:new Jt(0)},specularColor:{value:new Jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new zt},anisotropyVector:{value:new Vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new zt}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag};var ja={r:0,b:0,g:0},mm=new Qt,Yh=new zt;Yh.set(-1,0,0,0,1,0,0,0,1);function gm(i,t,e,n,s,r){let a=new Jt(0),o=s===!0?0:1,c,l,h=null,u=0,f=null,d=new WeakMap,g=null;function v(E){let S=E.isScene===!0?E.background:null;if(S&&S.isTexture){let p=S.mapping;(p===Vn||p===si||p===Os||p===Bs)&&E.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=m(E):S=t.get(S)}return S}function m(E){let S=E.background,p=d.get(E);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},d.set(E,p));let b=E.backgroundBlurriness;if(p.texture!==S||p.version!==S.pmremVersion||p.blurriness!==b){let P=S.image;if(!(P&&(S.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;g===null&&(g=new Nl(i)),p.renderTarget=g.fromTexture(S,b,p.renderTarget),p.texture!==S&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),S.addEventListener("dispose",p.onTextureDispose),p.texture=S),p.version=S.pmremVersion,p.blurriness=b}return p.renderTarget.texture}function x(E){let S=!1,p=v(E);p===null?T(a,o):p&&p.isColor&&(T(p,1),S=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(E,S){let p=v(S);p&&p.isCubeTexture?(l===void 0&&(l=new re(new Qn(1,1,1),new ke({name:"BackgroundCubeMaterial",uniforms:wi(In.backgroundCube.uniforms),vertexShader:In.backgroundCube.vertexShader,fragmentShader:In.backgroundCube.fragmentShader,side:Be,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(b,P,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=p,l.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(mm.makeRotationFromEuler(S.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Yh),l.material.toneMapped=Yt.getTransfer(p.colorSpace)!==jt,(h!==p||u!==p.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=p,u=p.version,f=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null)):p&&p.isTexture&&(c===void 0&&(c=new re(new jn(2,2),new ke({name:"BackgroundMaterial",uniforms:wi(In.background.uniforms),vertexShader:In.background.vertexShader,fragmentShader:In.background.fragmentShader,side:ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=p,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=Yt.getTransfer(p.colorSpace)!==jt,p.matrixAutoUpdate===!0&&p.updateMatrix(),c.material.uniforms.uvTransform.value.copy(p.matrix),(h!==p||u!==p.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=p,u=p.version,f=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function T(E,S){E.getRGB(ja,bl(i)),e.buffers.color.setClear(ja.r,ja.g,ja.b,S,r)}function w(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),d=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(E,S=1){a.set(E),o=S,T(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,T(a,o)},render:x,addToRenderList:_,dispose:w}}function xm(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(D,U,I,F,G){let q=!1,z=u(D,F,I,U);r!==z&&(r=z,l(r.object)),q=d(D,F,I,G),q&&g(D,F,I,G),G!==null&&t.update(G,i.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,w(D,U,I,F),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function c(){return i.createVertexArray()}function l(D){return i.bindVertexArray(D)}function h(D){return i.deleteVertexArray(D)}function u(D,U,I,F){let G=F.wireframe===!0,q=n[U.id];q===void 0&&(q={},n[U.id]=q);let z=D.isInstancedMesh===!0?D.id:0,Q=q[z];Q===void 0&&(Q={},q[z]=Q);let W=Q[I.id];W===void 0&&(W={},Q[I.id]=W);let $=W[G];return $===void 0&&($=f(c()),W[G]=$),$}function f(D){let U=[],I=[],F=[];for(let G=0;G<e;G++)U[G]=0,I[G]=0,F[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:I,attributeDivisors:F,object:D,attributes:{},index:null}}function d(D,U,I,F){let G=r.attributes,q=U.attributes,z=0,Q=I.getAttributes();for(let W in Q)if(Q[W].location>=0){let ct=G[W],yt=q[W];if(yt===void 0&&(W==="instanceMatrix"&&D.instanceMatrix&&(yt=D.instanceMatrix),W==="instanceColor"&&D.instanceColor&&(yt=D.instanceColor)),ct===void 0||ct.attribute!==yt||yt&&ct.data!==yt.data)return!0;z++}return r.attributesNum!==z||r.index!==F}function g(D,U,I,F){let G={},q=U.attributes,z=0,Q=I.getAttributes();for(let W in Q)if(Q[W].location>=0){let ct=q[W];ct===void 0&&(W==="instanceMatrix"&&D.instanceMatrix&&(ct=D.instanceMatrix),W==="instanceColor"&&D.instanceColor&&(ct=D.instanceColor));let yt={};yt.attribute=ct,ct&&ct.data&&(yt.data=ct.data),G[W]=yt,z++}r.attributes=G,r.attributesNum=z,r.index=F}function v(){let D=r.newAttributes;for(let U=0,I=D.length;U<I;U++)D[U]=0}function m(D){x(D,0)}function x(D,U){let I=r.newAttributes,F=r.enabledAttributes,G=r.attributeDivisors;I[D]=1,F[D]===0&&(i.enableVertexAttribArray(D),F[D]=1),G[D]!==U&&(i.vertexAttribDivisor(D,U),G[D]=U)}function _(){let D=r.newAttributes,U=r.enabledAttributes;for(let I=0,F=U.length;I<F;I++)U[I]!==D[I]&&(i.disableVertexAttribArray(I),U[I]=0)}function T(D,U,I,F,G,q,z){z===!0?i.vertexAttribIPointer(D,U,I,G,q):i.vertexAttribPointer(D,U,I,F,G,q)}function w(D,U,I,F){v();let G=F.attributes,q=I.getAttributes(),z=U.defaultAttributeValues;for(let Q in q){let W=q[Q];if(W.location>=0){let $=G[Q];if($===void 0&&(Q==="instanceMatrix"&&D.instanceMatrix&&($=D.instanceMatrix),Q==="instanceColor"&&D.instanceColor&&($=D.instanceColor)),$!==void 0){let ct=$.normalized,yt=$.itemSize,It=t.get($);if(It===void 0)continue;let Z=It.buffer,ft=It.type,O=It.bytesPerElement,nt=ft===i.INT||ft===i.UNSIGNED_INT||$.gpuType===ma;if($.isInterleavedBufferAttribute){let j=$.data,ot=j.isInterleavedBuffer===!0?j.stride:j.itemSize,bt=$.offset;if(j.isInstancedInterleavedBuffer||j.isInstancedBufferAttribute){for(let lt=0;lt<W.locationSize;lt++)x(W.location+lt,j.meshPerAttribute);D.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let lt=0;lt<W.locationSize;lt++)m(W.location+lt);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let lt=0;lt<W.locationSize;lt++)T(W.location+lt,yt/W.locationSize,ft,ct,ot*O,(bt+yt/W.locationSize*lt)*O,nt)}else{if($.isInstancedBufferAttribute){for(let j=0;j<W.locationSize;j++)x(W.location+j,$.meshPerAttribute);D.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let j=0;j<W.locationSize;j++)m(W.location+j);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let j=0;j<W.locationSize;j++)T(W.location+j,yt/W.locationSize,ft,ct,yt*O,yt/W.locationSize*j*O,nt)}}else if(z!==void 0){let ct=z[Q];if(ct!==void 0)switch(ct.length){case 2:i.vertexAttrib2fv(W.location,ct);break;case 3:i.vertexAttrib3fv(W.location,ct);break;case 4:i.vertexAttrib4fv(W.location,ct);break;default:i.vertexAttrib1fv(W.location,ct)}}}}_()}function E(){P();for(let D in n){let U=n[D];for(let I in U){let F=U[I];for(let G in F){let q=F[G];for(let z in q)h(q[z].object),delete q[z];delete F[G]}}delete n[D]}}function S(D){if(n[D.id]===void 0)return;let U=n[D.id];for(let I in U){let F=U[I];for(let G in F){let q=F[G];for(let z in q)h(q[z].object),delete q[z];delete F[G]}}delete n[D.id]}function p(D){for(let U in n){let I=n[U];for(let F in I){let G=I[F];if(G[D.id]===void 0)continue;let q=G[D.id];for(let z in q)h(q[z].object),delete q[z];delete G[D.id]}}}function b(D){for(let U in n){let I=n[U],F=D.isInstancedMesh===!0?D.id:0,G=I[F];if(G!==void 0){for(let q in G){let z=G[q];for(let Q in z)h(z[Q].object),delete z[Q];delete G[q]}delete I[F],Object.keys(I).length===0&&delete n[U]}}}function P(){R(),a=!0,r!==s&&(r=s,l(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:R,dispose:E,releaseStatesOfGeometry:S,releaseStatesOfObject:b,releaseStatesOfProgram:p,initAttributes:v,enableAttribute:m,disableUnusedAttributes:_}}function _m(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function a(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),e.update(l,n,h))}function o(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let f=0;for(let d=0;d<h;d++)f+=l[d];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function vm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let p=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(p){return!(p!==_n&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(p){let b=p===xn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(p!==Je&&p!==rn&&!b&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(Ot("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Ot("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Ot("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:_,maxVaryings:T,maxFragmentUniforms:w,maxSamples:E,samples:S}}function ym(i){let t=this,e=null,n=0,s=!1,r=!1,a=new pn,o=new zt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,x=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let _=r?0:n,T=_*4,w=x.clippingState||null;c.value=w,w=h(g,f,T,d);for(let E=0;E!==T;++E)w[E]=e[E];x.clippingState=w,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,g){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=c.value,g!==!0||m===null){let x=d+v*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<x)&&(m=new Float32Array(x));for(let T=0,w=d;T!==v;++T,w+=4)a.copy(u[T]).applyMatrix4(_,o),a.normal.toArray(m,w),m[w+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}var Rh=256,Mm=3,Sm=20,Zh=256,Jh=16,bm=3,wm=new B,Em=new Jt,io=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new eo(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=wm}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,f=c.autoClearColor,d=c.autoClearDepth,g=c.autoClearStencil,v=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,v===null&&(t.background=c.getClearColor(Em));let m=new Zi(n,s,h);return m.position.copy(o),m.update(c,t),c.autoClear=u,c.autoClearColor=f,c.autoClearDepth=d,c.autoClearStencil=g,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Rh,$a(t))}_fromTexture(t,e){t.mapping===Vn||t.mapping===si?this._setSize(t.image.length===0?Rh:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=no(t,!1,!1),n=Math.log2(t)-Mm;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=no(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Tm(),this._integrationMaterial=Am());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Jh);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-bm)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let c=o>0?Math.log2(e)+.5*Math.log2(6/(Zh*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Rm());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Tm(){return ji("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Zh}u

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
	`)}function Am(){return ji("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Jh}},`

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
	`)}function Rm(){return ji("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Sm}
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
	`)}function Cm(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Os||d===Bs)if(t.has(f)){let g=t.get(f).texture;return o(g,f.mapping)}else{let g=f.image;if(g&&g.height>0){let v=new Ys(g.height);return v.fromEquirectangularTexture(i,f),t.set(f,v),f.addEventListener("dispose",l),o(v.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,g=d===Os||d===Bs,v=d===Vn||d===si;if(g||v){let m=e.get(f),x=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==x)return n===null&&(n=new io(i)),m=g?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let _=f.image;return g&&_&&_.height>0||v&&_&&c(_)?(n===null&&(n=new io(i)),m=g?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function o(f,d){return d===Os?f.mapping=Vn:d===Bs&&(f.mapping=si),f}function c(f){let d=0,g=6;for(let v=0;v<g;v++)f[v]!==void 0&&d++;return d===g}function l(f){let d=f.target;d.removeEventListener("dispose",l);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Pm(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&wn("WebGLRenderer: "+n+" extension not supported."),s}}}function Im(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){c(g.target)}function c(g){g.index!==null&&t.remove(g.index);for(let m in g.attributes)t.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let v=r.get(g);v&&(t.remove(v),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function l(g,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function h(g){let v=g.attributes;for(let m in v)t.update(v[m],i.ARRAY_BUFFER)}function u(g){let v=g.index,m=g.attributes.position,x=0;if(m===void 0)return;let _=v!==null?v.count:m.count-1,T=m.count>=65535?ys:vs,w=new T(Math.ceil(_/3)*6,1),E=w.array;if(v!==null){let p=v.array;x=v.version;for(let b=0,P=0;b<_;b+=3){let R=p[b+0],D=p[b+1],U=p[b+2];E[P++]=R,E[P++]=D,E[P++]=D,E[P++]=U,E[P++]=U,E[P++]=R}}else{x=m.version;for(let p=0,b=0;p<_;p+=3){let P=p+0,R=p+1,D=p+2;E[b++]=P,E[b++]=R,E[b++]=R,E[b++]=D,E[b++]=D,E[b++]=P}}w.version=x;let S=r.get(g);S&&t.remove(S),r.set(g,w)}function f(g){let v=r.get(g);if(v){let m=g.index;m!==null&&v.version<m.version&&u(g)}else u(g);return r.get(g)}function d(){for(let g in s){let v=s[g].deref();v!==void 0&&c(v)}}return{get:l,update:h,getWireframeAttribute:f,dispose:d}}function Lm(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,f){i.drawElements(n,f,r,u*a),e.update(f,n,1)}function l(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*a,d),e.update(f,n,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let v=0;for(let m=0;m<d;m++)v+=f[m];e.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function Dm(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Nt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Nm(i,t,e){let n=new WeakMap,s=new ie;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let P=function(){p.dispose(),n.delete(o),o.removeEventListener("dispose",P)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],T=0;d===!0&&(T=1),g===!0&&(T=2),v===!0&&(T=3);let w=o.attributes.position.count*T,E=1;w>t.maxTextureSize&&(E=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let S=new Float32Array(w*E*4*u),p=new gs(S,w,E,u);p.type=rn,p.needsUpdate=!0;let b=T*4;for(let R=0;R<u;R++){let D=m[R],U=x[R],I=_[R],F=w*E*4*R;for(let G=0;G<D.count;G++){let q=G*b;d===!0&&(s.fromBufferAttribute(D,G),S[F+q+0]=s.x,S[F+q+1]=s.y,S[F+q+2]=s.z,S[F+q+3]=0),g===!0&&(s.fromBufferAttribute(U,G),S[F+q+4]=s.x,S[F+q+5]=s.y,S[F+q+6]=s.z,S[F+q+7]=0),v===!0&&(s.fromBufferAttribute(I,G),S[F+q+8]=s.x,S[F+q+9]=s.y,S[F+q+10]=s.z,S[F+q+11]=I.itemSize===4?s.w:1)}}f={count:u,texture:p,size:new Vt(w,E)},n.set(o,f),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let v=0;v<l.length;v++)d+=l[v];let g=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Um(i,t,e,n,s){let r=new WeakMap;function a(l){let h=s.render.frame,u=l.geometry,f=t.get(l,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Fm={[el]:"LINEAR_TONE_MAPPING",[nl]:"REINHARD_TONE_MAPPING",[il]:"CINEON_TONE_MAPPING",[sl]:"ACES_FILMIC_TONE_MAPPING",[al]:"AGX_TONE_MAPPING",[ol]:"NEUTRAL_TONE_MAPPING",[rl]:"CUSTOM_TONE_MAPPING"};function Om(i,t,e,n,s,r){let a=new Re(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new Me;h.setAttribute("position",new Ee([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ee([0,2,0,0,2,0],2));let u=new Qr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new re(h,u),d=new Yi(-1,1,1,-1,0,1),g=null,v=null,m=!1,x,_=null,T=[],w=!1,E=performance.now();this.setSize=function(S,p){a.setSize(S,p),o!==null&&o.setSize(S,p),c!==null&&c.setSize(S,p);for(let b=0;b<T.length;b++){let P=T[b];P.setSize&&P.setSize(S,p)}},this.setEffects=function(S){T=S,w=T.length>0&&T[0].isRenderPass===!0;let p=a.width,b=a.height;T.length>0&&o===null&&(o=new Re(p,b,{type:xn,depthBuffer:!1,stencilBuffer:!1}),c=new Re(p,b,{type:xn,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&T.some(R=>R.needsDepthTexture===!0);P!==(a.depthTexture!==null)&&(P===!0&&l===null&&(l=new gn(p,b),r===!0&&(l.format=Cn,l.type=Si)),a.dispose(),a.depthTexture=P?l:null,a.resolveDepthBuffer=P,a.storeMultisampledDepthBuffer=P);for(let R=0;R<T.length;R++){let D=T[R];D.setSize&&D.setSize(p,b),P&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(l)}},this.begin=function(S,p){if(m||S.toneMapping===Rn&&T.length===0)return!1;if(_=p,p!==null){let b=p.width,P=p.height;(a.width!==b||a.height!==P)&&this.setSize(b,P)}return w===!1&&S.setRenderTarget(a),x=S.toneMapping,S.toneMapping=Rn,!0},this.hasRenderPass=function(){return w},this.end=function(S){S.toneMapping=x,m=!0;let p=performance.now(),b=(p-E)/1e3;E=p;let P=a,R=o;for(let D=0;D<T.length;D++){let U=T[D];U.enabled!==!1&&(U.render(S,R,P,b),U.needsSwap!==!1&&(P=R,R=R===o?c:o))}if(g!==S.outputColorSpace||v!==S.toneMapping){g=S.outputColorSpace,v=S.toneMapping,u.defines={},Yt.getTransfer(g)===jt&&(u.defines.SRGB_TRANSFER="");let D=Fm[v];D&&(u.defines[D]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=P.texture,S.setRenderTarget(_),S.render(f,d),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var Kh=new De,$h=new gn(1,1),Qh=new Cs(1),jh=new gs,tu=new qr,eu=new As,Ch=[],Ph=[],Ih=new Float32Array(16),Lh=new Float32Array(9),Dh=new Float32Array(4);function ts(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Ch[s];if(r===void 0&&(r=new Float32Array(s),Ch[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Se(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function be(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ro(i,t){let e=Ph[t];e===void 0&&(e=new Int32Array(t),Ph[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Bm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function zm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Se(e,t))return;i.uniform2fv(this.addr,t),be(e,t)}}function km(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Se(e,t))return;i.uniform3fv(this.addr,t),be(e,t)}}function Vm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Se(e,t))return;i.uniform4fv(this.addr,t),be(e,t)}}function Hm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Se(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),be(e,t)}else{if(Se(e,n))return;Dh.set(n),i.uniformMatrix2fv(this.addr,!1,Dh),be(e,n)}}function Gm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Se(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),be(e,t)}else{if(Se(e,n))return;Lh.set(n),i.uniformMatrix3fv(this.addr,!1,Lh),be(e,n)}}function Wm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Se(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),be(e,t)}else{if(Se(e,n))return;Ih.set(n),i.uniformMatrix4fv(this.addr,!1,Ih),be(e,n)}}function Xm(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function qm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Se(e,t))return;i.uniform2iv(this.addr,t),be(e,t)}}function Ym(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Se(e,t))return;i.uniform3iv(this.addr,t),be(e,t)}}function Zm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Se(e,t))return;i.uniform4iv(this.addr,t),be(e,t)}}function Jm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Km(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Se(e,t))return;i.uniform2uiv(this.addr,t),be(e,t)}}function $m(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Se(e,t))return;i.uniform3uiv(this.addr,t),be(e,t)}}function Qm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Se(e,t))return;i.uniform4uiv(this.addr,t),be(e,t)}}function ao(i){return i.version===0&&(i.compareFunction=yl,i.needsUpdate=!0),i}function jm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=ao($h):r=Kh,e.setTexture2D(t||r,s)}function t0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||tu,s)}function e0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ao(Qh):r=eu,e.setTextureCube(t||r,s)}function n0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||jh,s)}function i0(i){switch(i){case 5126:return Bm;case 35664:return zm;case 35665:return km;case 35666:return Vm;case 35674:return Hm;case 35675:return Gm;case 35676:return Wm;case 5124:case 35670:return Xm;case 35667:case 35671:return qm;case 35668:case 35672:return Ym;case 35669:case 35673:return Zm;case 5125:return Jm;case 36294:return Km;case 36295:return $m;case 36296:return Qm;case 35678:case 36198:case 36298:case 36306:case 35682:return jm;case 35679:case 36299:case 36307:return t0;case 35680:case 36300:case 36308:case 36293:return e0;case 36289:case 36303:case 36311:case 36292:return n0}}function s0(i,t){i.uniform1fv(this.addr,t)}function r0(i,t){let e=ts(t,this.size,2);i.uniform2fv(this.addr,e)}function a0(i,t){let e=ts(t,this.size,3);i.uniform3fv(this.addr,e)}function o0(i,t){let e=ts(t,this.size,4);i.uniform4fv(this.addr,e)}function l0(i,t){let e=ts(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function c0(i,t){let e=ts(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function h0(i,t){let e=ts(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function u0(i,t){i.uniform1iv(this.addr,t)}function f0(i,t){i.uniform2iv(this.addr,t)}function d0(i,t){i.uniform3iv(this.addr,t)}function p0(i,t){i.uniform4iv(this.addr,t)}function m0(i,t){i.uniform1uiv(this.addr,t)}function g0(i,t){i.uniform2uiv(this.addr,t)}function x0(i,t){i.uniform3uiv(this.addr,t)}function _0(i,t){i.uniform4uiv(this.addr,t)}function v0(i,t,e){let n=this.cache,s=t.length,r=ro(e,s);Se(n,r)||(i.uniform1iv(this.addr,r),be(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=ao($h):a=Kh;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function y0(i,t,e){let n=this.cache,s=t.length,r=ro(e,s);Se(n,r)||(i.uniform1iv(this.addr,r),be(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||tu,r[a])}function M0(i,t,e){let n=this.cache,s=t.length,r=ro(e,s);Se(n,r)||(i.uniform1iv(this.addr,r),be(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=ao(Qh):a=eu;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function S0(i,t,e){let n=this.cache,s=t.length,r=ro(e,s);Se(n,r)||(i.uniform1iv(this.addr,r),be(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||jh,r[a])}function b0(i){switch(i){case 5126:return s0;case 35664:return r0;case 35665:return a0;case 35666:return o0;case 35674:return l0;case 35675:return c0;case 35676:return h0;case 5124:case 35670:return u0;case 35667:case 35671:return f0;case 35668:case 35672:return d0;case 35669:case 35673:return p0;case 5125:return m0;case 36294:return g0;case 36295:return x0;case 36296:return _0;case 35678:case 36198:case 36298:case 36306:case 35682:return v0;case 35679:case 36299:case 36307:return y0;case 35680:case 36300:case 36308:case 36293:return M0;case 36289:case 36303:case 36311:case 36292:return S0}}var Ul=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=i0(e.type)}},Fl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=b0(e.type)}},Ol=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Ll=/(\w+)(\])?(\[|\.)?/g;function Nh(i,t){i.seq.push(t),i.map[t.id]=t}function w0(i,t,e){let n=i.name,s=n.length;for(Ll.lastIndex=0;;){let r=Ll.exec(n),a=Ll.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Nh(e,l===void 0?new Ul(o,i,t):new Fl(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new Ol(o),Nh(e,u)),e=u}}}var Qi=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);w0(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Uh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var E0=37297,T0=0;function A0(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Fh=new zt;function R0(i){Yt._getMatrix(Fh,Yt.workingColorSpace,i);let t=`mat3( ${Fh.elements.map(e=>e.toFixed(4))} )`;switch(Yt.getTransfer(i)){case fs:return[t,"LinearTransferOETF"];case jt:return[t,"sRGBTransferOETF"];default:return Ot("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Oh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+A0(i.getShaderSource(t),o)}else return r}function C0(i,t){let e=R0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var P0={[el]:"Linear",[nl]:"Reinhard",[il]:"Cineon",[sl]:"ACESFilmic",[al]:"AgX",[ol]:"Neutral",[rl]:"Custom"};function I0(i,t){let e=P0[t];return e===void 0?(Ot("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var to=new B;function L0(){Yt.getLuminanceCoefficients(to);let i=to.x.toFixed(4),t=to.y.toFixed(4),e=to.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function D0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qs).join(`
`)}function N0(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function U0(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function qs(i){return i!==""}function Bh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function zh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var F0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Bl(i){return i.replace(F0,O0)}function O0(i,t){let e=Wt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Bl(e)}var B0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function kh(i){return i.replace(B0,z0)}function z0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Vh(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var k0={[Us]:"SHADOWMAP_TYPE_PCF",[Ji]:"SHADOWMAP_TYPE_VSM"};function V0(i){return k0[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var H0={[si]:"ENVMAP_MODE_REFRACTION"};function G0(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":H0[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var W0={[tl]:"ENVMAP_BLENDING_MULTIPLY",[sh]:"ENVMAP_BLENDING_MIX",[rh]:"ENVMAP_BLENDING_ADD"};function X0(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":W0[i.combine]||"ENVMAP_BLENDING_NONE"}function q0(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=V0(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=G0(e),u=X0(e),f=D0(e),d=N0(r),g=s.createProgram(),v,m,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(qs).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(qs).join(`
`),m.length>0&&(m+=`
`)):(v=[Vh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qs).join(`
`),m=[Vh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Rn?"#define TONE_MAPPING":"",e.toneMapping!==Rn?Wt.tonemapping_pars_fragment:"",e.toneMapping!==Rn?I0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Wt.colorspace_pars_fragment,C0("linearToOutputTexel",e.outputColorSpace),L0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(qs).join(`
`)),a=Bl(a),a=Bh(a,e),a=zh(a,e),o=Bl(o),o=Bh(o,e),o=zh(o,e),a=kh(a),o=kh(o),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",e.glslVersion===Sl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Sl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=x+v+a,T=x+m+o,w=Uh(s,s.VERTEX_SHADER,_),E=Uh(s,s.FRAGMENT_SHADER,T);s.attachShader(g,w),s.attachShader(g,E),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function S(R){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(g)||"",U=s.getShaderInfoLog(w)||"",I=s.getShaderInfoLog(E)||"",F=D.trim(),G=U.trim(),q=I.trim(),z=!0,Q=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,w,E);else{let W=Oh(s,w,"vertex"),$=Oh(s,E,"fragment");Nt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+F+`
`+W+`
`+$)}else F!==""?Ot("WebGLProgram: Program Info Log:",F):(G===""||q==="")&&(Q=!1);Q&&(R.diagnostics={runnable:z,programLog:F,vertexShader:{log:G,prefix:v},fragmentShader:{log:q,prefix:m}})}s.deleteShader(w),s.deleteShader(E),p=new Qi(s,g),b=U0(s,g)}let p;this.getUniforms=function(){return p===void 0&&S(this),p};let b;this.getAttributes=function(){return b===void 0&&S(this),b};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(g,E0)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=T0++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=w,this.fragmentShader=E,this}var Y0=0,zl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new kl(t),e.set(t,n)),n}},kl=class{constructor(t){this.id=Y0++,this.code=t,this.usedTimes=0}};function Z0(i){return i===ri||i===Gs||i===Ws}function J0(i,t,e,n,s,r){let a=new xs,o=new zl,c=new Set,l=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(p){return c.add(p),p===0?"uv":`uv${p}`}function g(p,b,P,R,D,U){let I=R.fog,F=D.geometry,G=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?R.environment:null,q=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,z=t.get(p.envMap||G,q),Q=f[p.type],W=n.precision;p.precision!==null&&(W=n.getMaxPrecision(p.precision),W!==p.precision&&Ot("WebGLProgram.getParameters:",p.precision,"not supported, using",W,"instead."));let $=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,ct=$!==void 0?$.length:0,yt=0;F.morphAttributes.position!==void 0&&(yt=1),F.morphAttributes.normal!==void 0&&(yt=2),F.morphAttributes.color!==void 0&&(yt=3);let It,Z,ft,O;if(Q){let vt=In[Q];It=vt.vertexShader,Z=vt.fragmentShader}else{It=p.vertexShader,Z=p.fragmentShader;let vt=o.getVertexShaderStage(p),Gt=o.getFragmentShaderStage(p);o.update(p,vt,Gt),ft=vt.id,O=Gt.id}let nt=i.getRenderTarget(),j=i.state.buffers.depth.getReversed(),ot=D.isInstancedMesh===!0,bt=D.isBatchedMesh===!0,lt=!!p.map,Pt=!!p.matcap,Bt=!!z,Ut=Bt&&z.isPMREMTexture===!0,xe=!!p.aoMap,ue=!!p.lightMap,$e=!!p.bumpMap&&p.wireframe===!1,le=!!p.normalMap,on=!!p.displacementMap,Ae=!!p.emissiveMap,He=!!p.metalnessMap,Qe=!!p.roughnessMap,je=p.anisotropy>0,N=p.clearcoat>0,tn=p.diffuseRoughness>0,ce=p.dispersion>0,he=p.retroreflectivity>0,dt=p.iridescence>0,_e=p.sheen>0,Lt=p.transmission>0,kt=je&&!!p.anisotropyMap,A=N&&!!p.clearcoatMap,y=N&&!!p.clearcoatNormalMap,k=N&&!!p.clearcoatRoughnessMap,it=tn&&!!p.diffuseRoughnessMap,tt=dt&&!!p.iridescenceMap,ht=dt&&!!p.iridescenceThicknessMap,pt=_e&&!!p.sheenColorMap,J=_e&&!!p.sheenRoughnessMap,K=!!p.specularMap,ut=!!p.specularColorMap,wt=!!p.specularIntensityMap,C=Lt&&!!p.transmissionMap,Y=Lt&&!!p.thicknessMap,st=!!p.gradientMap,at=!!p.alphaMap,xt=p.alphaTest>0,_t=!!p.alphaHash,Dt=!!p.extensions,rt=Rn;p.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(rt=i.toneMapping);let Ht=Ut?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Rt={shaderID:Q,shaderType:p.type,shaderName:p.name,vertexShader:It,fragmentShader:Z,defines:p.defines,customVertexShaderID:ft,customFragmentShaderID:O,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:W,batching:bt,batchingColor:bt&&D._colorsTexture!==null,instancing:ot,instancingColor:ot&&D.instanceColor!==null,instancingMorph:ot&&D.morphTexture!==null,outputColorSpace:nt===null?i.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:Yt.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:lt,matcap:Pt,envMap:Bt,envMapMode:Bt&&z.mapping,envMapPMREM:Ut,envMapMaxLod:Ut?Ht.length-1:null,envMapSize:Ut?Ht[0].width:null,aoMap:xe,lightMap:ue,bumpMap:$e,normalMap:le,displacementMap:on,emissiveMap:Ae,normalMapObjectSpace:le&&p.normalMapType===lh,normalMapTangentSpace:le&&p.normalMapType===xl,packedNormalMap:le&&p.normalMapType===xl&&Z0(p.normalMap.format),metalnessMap:He,roughnessMap:Qe,anisotropy:je,anisotropyMap:kt,clearcoat:N,clearcoatMap:A,clearcoatNormalMap:y,clearcoatRoughnessMap:k,diffuseRoughness:tn,diffuseRoughnessMap:it,dispersion:ce,retroreflection:he,iridescence:dt,iridescenceMap:tt,iridescenceThicknessMap:ht,sheen:_e,sheenColorMap:pt,sheenRoughnessMap:J,specularMap:K,specularColorMap:ut,specularIntensityMap:wt,transmission:Lt,transmissionMap:C,thicknessMap:Y,gradientMap:st,opaque:p.transparent===!1&&p.blending===Ki&&p.alphaToCoverage===!1,alphaMap:at,alphaTest:xt,alphaHash:_t,combine:p.combine,mapUv:lt&&d(p.map.channel),aoMapUv:xe&&d(p.aoMap.channel),lightMapUv:ue&&d(p.lightMap.channel),bumpMapUv:$e&&d(p.bumpMap.channel),normalMapUv:le&&d(p.normalMap.channel),displacementMapUv:on&&d(p.displacementMap.channel),emissiveMapUv:Ae&&d(p.emissiveMap.channel),metalnessMapUv:He&&d(p.metalnessMap.channel),roughnessMapUv:Qe&&d(p.roughnessMap.channel),anisotropyMapUv:kt&&d(p.anisotropyMap.channel),clearcoatMapUv:A&&d(p.clearcoatMap.channel),clearcoatNormalMapUv:y&&d(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&d(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:it&&d(p.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&d(p.iridescenceMap.channel),iridescenceThicknessMapUv:ht&&d(p.iridescenceThicknessMap.channel),sheenColorMapUv:pt&&d(p.sheenColorMap.channel),sheenRoughnessMapUv:J&&d(p.sheenRoughnessMap.channel),specularMapUv:K&&d(p.specularMap.channel),specularColorMapUv:ut&&d(p.specularColorMap.channel),specularIntensityMapUv:wt&&d(p.specularIntensityMap.channel),transmissionMapUv:C&&d(p.transmissionMap.channel),thicknessMapUv:Y&&d(p.thicknessMap.channel),alphaMapUv:at&&d(p.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(le||je),vertexNormals:!!F.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!F.attributes.uv&&(lt||at),fog:!!I,useFog:p.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||F.attributes.normal===void 0&&le===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:j,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:ct,morphTextureStride:yt,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(vt=>vt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:rt,decodeVideoTexture:lt&&p.map.isVideoTexture===!0&&Yt.getTransfer(p.map.colorSpace)===jt,decodeVideoTextureEmissive:Ae&&p.emissiveMap.isVideoTexture===!0&&Yt.getTransfer(p.emissiveMap.colorSpace)===jt,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===Ze,flipSided:p.side===Be,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:Dt&&p.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Dt&&p.extensions.multiDraw===!0||bt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Rt.vertexUv1s=c.has(1),Rt.vertexUv2s=c.has(2),Rt.vertexUv3s=c.has(3),c.clear(),Rt}function v(p){let b=[];if(p.shaderID?b.push(p.shaderID):(b.push(p.customVertexShaderID),b.push(p.customFragmentShaderID)),p.defines!==void 0)for(let P in p.defines)b.push(P),b.push(p.defines[P]);return p.isRawShaderMaterial===!1&&(m(b,p),x(b,p)),b.push(p.customProgramCacheKey),b.join()}function m(p,b){p.push(b.precision),p.push(b.outputColorSpace),p.push(b.envMapMode),p.push(b.envMapPMREM),p.push(b.envMapMaxLod),p.push(b.envMapSize),p.push(b.mapUv),p.push(b.alphaMapUv),p.push(b.lightMapUv),p.push(b.aoMapUv),p.push(b.bumpMapUv),p.push(b.normalMapUv),p.push(b.displacementMapUv),p.push(b.emissiveMapUv),p.push(b.metalnessMapUv),p.push(b.roughnessMapUv),p.push(b.anisotropyMapUv),p.push(b.clearcoatMapUv),p.push(b.clearcoatNormalMapUv),p.push(b.clearcoatRoughnessMapUv),p.push(b.diffuseRoughnessMapUv),p.push(b.iridescenceMapUv),p.push(b.iridescenceThicknessMapUv),p.push(b.sheenColorMapUv),p.push(b.sheenRoughnessMapUv),p.push(b.specularMapUv),p.push(b.specularColorMapUv),p.push(b.specularIntensityMapUv),p.push(b.transmissionMapUv),p.push(b.thicknessMapUv),p.push(b.combine),p.push(b.fogExp2),p.push(b.sizeAttenuation),p.push(b.morphTargetsCount),p.push(b.numSunLights),p.push(b.numDirLights),p.push(b.numPointLights),p.push(b.numSpotLights),p.push(b.numSpotLightMaps),p.push(b.numHemiLights),p.push(b.numRectAreaLights),p.push(b.numSunLightShadows),p.push(b.numDirLightShadows),p.push(b.numPointLightShadows),p.push(b.numSpotLightShadows),p.push(b.numSpotLightShadowsWithMaps),p.push(b.numLightProbeGrids),p.push(b.shadowMapType),p.push(b.toneMapping),p.push(b.numClippingPlanes),p.push(b.numClipIntersection),p.push(b.depthPacking)}function x(p,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),p.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),p.push(a.mask)}function _(p){let b=f[p.type],P;if(b){let R=In[b];P=Sh.clone(R.uniforms)}else P=p.uniforms;return P}function T(p,b){let P=h.get(b);return P!==void 0?++P.usedTimes:(P=new q0(i,b,p,s),l.push(P),h.set(b,P)),P}function w(p){if(--p.usedTimes===0){let b=l.indexOf(p);l[b]=l[l.length-1],l.pop(),h.delete(p.cacheKey),p.destroy()}}function E(p){o.remove(p)}function S(){o.dispose()}return{getParameters:g,getProgramCacheKey:v,getUniforms:_,acquireProgram:T,releaseProgram:w,releaseShaderCache:E,programs:l,dispose:S}}function K0(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function $0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Hh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Gh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,g,v,m,x){let _=i[t];return _===void 0?(_={id:f.id,object:f,geometry:d,material:g,materialVariant:a(f),groupOrder:v,renderOrder:f.renderOrder,z:m,group:x},i[t]=_):(_.id=f.id,_.object=f,_.geometry=d,_.material=g,_.materialVariant=a(f),_.groupOrder=v,_.renderOrder=f.renderOrder,_.z=m,_.group=x),t++,_}function c(f,d,g,v,m,x,_){_.reversedDepth===!0&&(m=-m);let T=o(f,d,g,v,m,x);g.transmission>0?n.push(T):g.transparent===!0?s.push(T):e.push(T)}function l(f,d,g,v,m,x){let _=o(f,d,g,v,m,x);g.transmission>0?n.unshift(_):g.transparent===!0?s.unshift(_):e.unshift(_)}function h(f,d){e.length>1&&e.sort(f||$0),n.length>1&&n.sort(d||Hh),s.length>1&&s.sort(d||Hh)}function u(){for(let f=t,d=i.length;f<d;f++){let g=i[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:u,sort:h}}function Q0(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Gh,i.set(n,[a])):s>=r.length?(a=new Gh,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function j0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new B,color:new Jt};break;case"SpotLight":e={position:new B,direction:new B,color:new Jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new Jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new Jt,groundColor:new Jt};break;case"RectAreaLight":e={color:new Jt,position:new B,halfWidth:new B,halfHeight:new B};break}return i[t.id]=e,e}}}function tg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var eg=0;function ng(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function ig(i){let t=new j0,e=tg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new B,r=new Qt,a=new Qt;function o(l){let h=0,u=0,f=0,d=0,g=0,v=0,m=0,x=0,_=0,T=0,w=0,E=0,S=0,p=0,b=0,P=0;l.sort(ng);for(let D=0,U=l.length;D<U;D++){let I=l[D],F=I.color,G=I.intensity,q=I.distance,z=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===ri?z=I.shadow.map.texture:z=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=F.r*G,u+=F.g*G,f+=F.b*G;else if(I.isSunLight){let Q=t.get(I);if(Q.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let W=I.shadow,$=e.get(I);$.shadowIntensity=W.intensity,$.shadowBias=W.bias,$.shadowNormalBias=W.normalBias,$.shadowRadius=W.radius,$.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[g]=$,n.sunShadowMap[g]=z;let ct=W.getViewportCount();for(let yt=0;yt<ct;yt++)n.sunShadowMatrix[v+yt]=W.getMatrix(yt),n.sunShadowCascade[v+yt]=W._cascadeData[yt];v+=ct,g++}n.sun[d]=Q,d++}else if(I.isDirectionalLight){let Q=t.get(I);if(Q.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let W=I.shadow,$=e.get(I);$.shadowIntensity=W.intensity,$.shadowBias=W.bias,$.shadowNormalBias=W.normalBias,$.shadowRadius=W.radius,$.shadowMapSize=W.mapSize,n.directionalShadow[m]=$,n.directionalShadowMap[m]=z,n.directionalShadowMatrix[m]=I.shadow.matrix,E++}n.directional[m]=Q,m++}else if(I.isSpotLight){let Q=t.get(I);Q.position.setFromMatrixPosition(I.matrixWorld),Q.color.copy(F).multiplyScalar(G),Q.distance=q,Q.coneCos=Math.cos(I.angle),Q.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),Q.decay=I.decay,n.spot[_]=Q;let W=I.shadow;if(I.map&&(n.spotLightMap[b]=I.map,b++,W.updateMatrices(I),I.castShadow&&P++),n.spotLightMatrix[_]=W.matrix,I.castShadow){let $=e.get(I);$.shadowIntensity=W.intensity,$.shadowBias=W.bias,$.shadowNormalBias=W.normalBias,$.shadowRadius=W.radius,$.shadowMapSize=W.mapSize,n.spotShadow[_]=$,n.spotShadowMap[_]=z,p++}_++}else if(I.isRectAreaLight){let Q=t.get(I);Q.color.copy(F).multiplyScalar(G),Q.halfWidth.set(I.width*.5,0,0),Q.halfHeight.set(0,I.height*.5,0),n.rectArea[T]=Q,T++}else if(I.isPointLight){let Q=t.get(I);if(Q.color.copy(I.color).multiplyScalar(I.intensity),Q.distance=I.distance,Q.decay=I.decay,I.castShadow){let W=I.shadow,$=e.get(I);$.shadowIntensity=W.intensity,$.shadowBias=W.bias,$.shadowNormalBias=W.normalBias,$.shadowRadius=W.radius,$.shadowMapSize=W.mapSize,$.shadowCameraNear=W.camera.near,$.shadowCameraFar=W.camera.far,n.pointShadow[x]=$,n.pointShadowMap[x]=z,n.pointShadowMatrix[x]=I.shadow.matrix,S++}n.point[x]=Q,x++}else if(I.isHemisphereLight){let Q=t.get(I);Q.skyColor.copy(I.color).multiplyScalar(G),Q.groundColor.copy(I.groundColor).multiplyScalar(G),n.hemi[w]=Q,w++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Mt.LTC_FLOAT_1,n.rectAreaLTC2=Mt.LTC_FLOAT_2):(n.rectAreaLTC1=Mt.LTC_HALF_1,n.rectAreaLTC2=Mt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let R=n.hash;(R.sunLength!==d||R.directionalLength!==m||R.pointLength!==x||R.spotLength!==_||R.rectAreaLength!==T||R.hemiLength!==w||R.numSunShadows!==g||R.numDirectionalShadows!==E||R.numPointShadows!==S||R.numSpotShadows!==p||R.numSpotMaps!==b)&&(n.sun.length=d,n.directional.length=m,n.spot.length=_,n.rectArea.length=T,n.point.length=x,n.hemi.length=w,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+b-P,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=P,R.sunLength=d,R.directionalLength=m,R.pointLength=x,R.spotLength=_,R.rectAreaLength=T,R.hemiLength=w,R.numSunShadows=g,R.numDirectionalShadows=E,R.numPointShadows=S,R.numSpotShadows=p,R.numSpotMaps=b,n.version=eg++)}function c(l,h){let u=0,f=0,d=0,g=0,v=0,m=0,x=h.matrixWorldInverse;for(let _=0,T=l.length;_<T;_++){let w=l[_];if(w.isSunLight){let E=n.sun[u];E.direction.setFromMatrixPosition(w.matrixWorld),E.direction.transformDirection(x),u++}else if(w.isDirectionalLight){let E=n.directional[f];E.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(x),f++}else if(w.isSpotLight){let E=n.spot[g];E.position.setFromMatrixPosition(w.matrixWorld),E.position.applyMatrix4(x),E.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(x),g++}else if(w.isRectAreaLight){let E=n.rectArea[v];E.position.setFromMatrixPosition(w.matrixWorld),E.position.applyMatrix4(x),a.identity(),r.copy(w.matrixWorld),r.premultiply(x),a.extractRotation(r),E.halfWidth.set(w.width*.5,0,0),E.halfHeight.set(0,w.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),v++}else if(w.isPointLight){let E=n.point[d];E.position.setFromMatrixPosition(w.matrixWorld),E.position.applyMatrix4(x),d++}else if(w.isHemisphereLight){let E=n.hemi[m];E.direction.setFromMatrixPosition(w.matrixWorld),E.direction.transformDirection(x),m++}}}return{setup:o,setupView:c,state:n}}function Wh(i){let t=new ig(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){n.push(u)}function c(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function l(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function sg(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Wh(i),t.set(s,[o])):r>=a.length?(o=new Wh(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var rg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ag=`uniform sampler2D shadow_pass;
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
}`,og=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],lg=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],Xh=new Qt,Xs=new B,Dl=new B;function cg(i,t,e){let n=new xi,s=new Vt,r=new Vt,a=new ie,o=new jr,c=new ta,l={},h=e.maxTextureSize,u={[ii]:Be,[Be]:ii,[Ze]:Ze},f=new ke({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Vt},radius:{value:4}},vertexShader:rg,fragmentShader:ag}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new Me;g.setAttribute("position",new te(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new re(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Us;let x=this.type;this.render=function(S,p,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===Vc&&(Ot("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Us);let P=i.getRenderTarget(),R=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),U=i.state;U.setBlending(vi),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let I=x!==this.type;I&&p.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(G=>G.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,G=S.length;F<G;F++){let q=S[F],z=q.shadow;if(z===void 0){Ot("WebGLShadowMap:",q,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let Q=z.getFrameExtents();s.multiply(Q),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Q.x),s.x=r.x*Q.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Q.y),s.y=r.y*Q.y,z.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=W,z.map===null||I===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Ji){if(q.isPointLight){Ot("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new Re(s.x,s.y,{format:ri,type:xn,minFilter:ye,magFilter:ye,generateMipmaps:!1}),z.map.texture.name=q.name+".shadowMap",z.map.depthTexture=new gn(s.x,s.y,rn),z.map.depthTexture.name=q.name+".shadowMapDepth",z.map.depthTexture.format=En,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=ee,z.map.depthTexture.magFilter=ee}else q.isPointLight?(z.map=new Ys(s.x),z.map.depthTexture=new Cs(s.x,Ke)):(z.map=new Re(s.x,s.y),z.map.depthTexture=new gn(s.x,s.y,Ke)),z.map.depthTexture.name=q.name+".shadowMap",z.map.depthTexture.format=En,this.type===Us?(z.map.depthTexture.compareFunction=W?vl:_l,z.map.depthTexture.minFilter=ye,z.map.depthTexture.magFilter=ye):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=ee,z.map.depthTexture.magFilter=ee);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let $=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();q.isPointLight!==!0&&z.updateMatrices(q,b);let ct=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:b.layers;for(let yt=0;yt<$;yt++){let It=z.getCamera(yt);if(q.isPointLight){let Z=z.camera,ft=z.matrix,O=q.distance||Z.far;O!==Z.far&&(Z.far=O,Z.updateProjectionMatrix()),Xs.setFromMatrixPosition(q.matrixWorld),Z.position.copy(Xs),Dl.copy(Z.position),Dl.add(og[yt]),Z.up.copy(lg[yt]),Z.lookAt(Dl),Z.updateMatrixWorld(),ft.makeTranslation(-Xs.x,-Xs.y,-Xs.z),Xh.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Xh,Z.coordinateSystem,Z.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,yt),i.clear();else{yt===0&&(i.setRenderTarget(z.map),i.clear());let Z=z.getViewport(yt);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),U.viewport(a)}n=z.getFrustum(yt),w(p,b,It,q,ct,this.type)}z.isPointLightShadow!==!0&&this.type===Ji&&_(z,b),z.needsUpdate=!1}x=this.type,m.needsUpdate=!1,i.setRenderTarget(P,R,D)};function _(S,p){let b=t.update(v);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new Re(s.x,s.y,{format:ri,type:xn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),f.uniforms.shadow_pass.value=S.map.depthTexture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(p,null,b,f,v,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(p,null,b,d,v,null)}function T(S,p,b,P){let R=null,D=b.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(D!==void 0)R=D;else if(R=b.isPointLight===!0?c:o,i.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let U=R.uuid,I=p.uuid,F=l[U];F===void 0&&(F={},l[U]=F);let G=F[I];G===void 0&&(G=R.clone(),F[I]=G,p.addEventListener("dispose",E)),R=G}if(R.visible=p.visible,R.wireframe=p.wireframe,P===Ji?R.side=p.shadowSide!==null?p.shadowSide:p.side:R.side=p.shadowSide!==null?p.shadowSide:u[p.side],R.alphaMap=p.alphaMap,R.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,R.map=p.map,R.clipShadows=p.clipShadows,R.clippingPlanes=p.clippingPlanes,R.clipIntersection=p.clipIntersection,R.displacementMap=p.displacementMap,R.displacementScale=p.displacementScale,R.displacementBias=p.displacementBias,R.wireframeLinewidth=p.wireframeLinewidth,R.linewidth=p.linewidth,b.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let U=i.properties.get(R);U.light=b}return R}function w(S,p,b,P,R,D){if(S.visible===!1)return;if(S.layers.test(R)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&D===Ji)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,S.matrixWorld);let F=t.update(S),G=S.material;if(Array.isArray(G)){let q=F.groups;for(let z=0,Q=q.length;z<Q;z++){let W=q[z],$=G[W.materialIndex];if($&&$.visible){let ct=T(S,$,P,D);S.onBeforeShadow(i,S,p,b,F,ct,W),i.renderBufferDirect(b,null,F,ct,S,W),S.onAfterShadow(i,S,p,b,F,ct,W)}}}else if(G.visible){let q=T(S,G,P,D);S.onBeforeShadow(i,S,p,b,F,q,null),i.renderBufferDirect(b,null,F,q,S,null),S.onAfterShadow(i,S,p,b,F,q,null)}}let I=S.children;for(let F=0,G=I.length;F<G;F++)w(I[F],p,b,P,R,D)}function E(S){S.target.removeEventListener("dispose",E);for(let b in l){let P=l[b],R=S.target.uuid;R in P&&(P[R].dispose(),delete P[R])}}}function hg(i,t){function e(){let C=!1,Y=new ie,st=null,at=new ie(0,0,0,0);return{setMask:function(xt){st!==xt&&!C&&(i.colorMask(xt,xt,xt,xt),st=xt)},setLocked:function(xt){C=xt},setClear:function(xt,_t,Dt,rt,Ht){Ht===!0&&(xt*=rt,_t*=rt,Dt*=rt),Y.set(xt,_t,Dt,rt),at.equals(Y)===!1&&(i.clearColor(xt,_t,Dt,rt),at.copy(Y))},reset:function(){C=!1,st=null,at.set(-1,0,0,0)}}}function n(){let C=!1,Y=!1,st=null,at=null,xt=null;return{setReversed:function(_t){if(Y!==_t){let Dt=t.get("EXT_clip_control");_t?Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.ZERO_TO_ONE_EXT):Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.NEGATIVE_ONE_TO_ONE_EXT),Y=_t;let rt=xt;xt=null,this.setClear(rt)}},getReversed:function(){return Y},setTest:function(_t){_t?j(i.DEPTH_TEST):ot(i.DEPTH_TEST)},setMask:function(_t){st!==_t&&!C&&(i.depthMask(_t),st=_t)},setFunc:function(_t){if(Y&&(_t=_h[_t]),at!==_t){switch(_t){case Dr:i.depthFunc(i.NEVER);break;case Nr:i.depthFunc(i.ALWAYS);break;case Ur:i.depthFunc(i.LESS);break;case Wi:i.depthFunc(i.LEQUAL);break;case Fr:i.depthFunc(i.EQUAL);break;case Or:i.depthFunc(i.GEQUAL);break;case Br:i.depthFunc(i.GREATER);break;case zr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}at=_t}},setLocked:function(_t){C=_t},setClear:function(_t){xt!==_t&&(xt=_t,Y&&(_t=1-_t),i.clearDepth(_t))},reset:function(){C=!1,st=null,at=null,xt=null,Y=!1}}}function s(){let C=!1,Y=null,st=null,at=null,xt=null,_t=null,Dt=null,rt=null,Ht=null;return{setTest:function(Rt){C||(Rt?j(i.STENCIL_TEST):ot(i.STENCIL_TEST))},setMask:function(Rt){Y!==Rt&&!C&&(i.stencilMask(Rt),Y=Rt)},setFunc:function(Rt,vt,Gt){(st!==Rt||at!==vt||xt!==Gt)&&(i.stencilFunc(Rt,vt,Gt),st=Rt,at=vt,xt=Gt)},setOp:function(Rt,vt,Gt){(_t!==Rt||Dt!==vt||rt!==Gt)&&(i.stencilOp(Rt,vt,Gt),_t=Rt,Dt=vt,rt=Gt)},setLocked:function(Rt){C=Rt},setClear:function(Rt){Ht!==Rt&&(i.clearStencil(Rt),Ht=Rt)},reset:function(){C=!1,Y=null,st=null,at=null,xt=null,_t=null,Dt=null,rt=null,Ht=null}}}let r=new e,a=new n,o=new s,c={},l=new WeakMap,h={},u={},f={},d=new WeakMap,g=[],v=null,m=!1,x=null,_=null,T=null,w=null,E=null,S=null,p=null,b=new Jt(0,0,0),P=0,R=!1,D=null,U=null,I=null,F=null,G=null,q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,Q=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(W)[1]),z=Q>=1):W.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),z=Q>=2);let $=null,ct={},yt=i.getParameter(i.SCISSOR_BOX),It=i.getParameter(i.VIEWPORT),Z=new ie().fromArray(yt),ft=new ie().fromArray(It);function O(C,Y,st,at){let xt=new Uint8Array(4),_t=i.createTexture();i.bindTexture(C,_t),i.texParameteri(C,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(C,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Dt=0;Dt<st;Dt++)C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY?i.texImage3D(Y,0,i.RGBA,1,1,at,0,i.RGBA,i.UNSIGNED_BYTE,xt):i.texImage2D(Y+Dt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xt);return _t}let nt={};nt[i.TEXTURE_2D]=O(i.TEXTURE_2D,i.TEXTURE_2D,1),nt[i.TEXTURE_CUBE_MAP]=O(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),nt[i.TEXTURE_2D_ARRAY]=O(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),nt[i.TEXTURE_3D]=O(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),j(i.DEPTH_TEST),a.setFunc(Wi),le(!1),on(Zo),j(i.CULL_FACE),ue(vi);function j(C){h[C]!==!0&&(i.enable(C),h[C]=!0)}function ot(C){h[C]!==!1&&(i.disable(C),h[C]=!1)}function bt(C,Y){return C===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===Y&&f[i.READ_FRAMEBUFFER]===Y?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Y),f[i.DRAW_FRAMEBUFFER]=Y,f[i.READ_FRAMEBUFFER]=Y,!0):f[C]===Y?!1:(i.bindFramebuffer(C,Y),f[C]=Y,!0)}function lt(C){return C===i.FRAMEBUFFER&&(C=i.DRAW_FRAMEBUFFER),f[C]||null}function Pt(C,Y){let st=g,at=!1;if(C){st=d.get(Y),st===void 0&&(st=[],d.set(Y,st));let xt=C.textures;if(st.length!==xt.length||st[0]!==i.COLOR_ATTACHMENT0){for(let _t=0,Dt=xt.length;_t<Dt;_t++)st[_t]=i.COLOR_ATTACHMENT0+_t;st.length=xt.length,at=!0}}else st[0]!==i.BACK&&(st[0]=i.BACK,at=!0);at&&i.drawBuffers(st)}function Bt(C){return v!==C?(i.useProgram(C),v=C,!0):!1}let Ut={[yi]:i.FUNC_ADD,[Hc]:i.FUNC_SUBTRACT,[Gc]:i.FUNC_REVERSE_SUBTRACT};Ut[Wc]=i.MIN,Ut[Xc]=i.MAX;let xe={[qc]:i.ZERO,[Fs]:i.ONE,[Yc]:i.SRC_COLOR,[Qo]:i.SRC_ALPHA,[jc]:i.SRC_ALPHA_SATURATE,[$c]:i.DST_COLOR,[Jc]:i.DST_ALPHA,[Zc]:i.ONE_MINUS_SRC_COLOR,[jo]:i.ONE_MINUS_SRC_ALPHA,[Qc]:i.ONE_MINUS_DST_COLOR,[Kc]:i.ONE_MINUS_DST_ALPHA,[th]:i.CONSTANT_COLOR,[eh]:i.ONE_MINUS_CONSTANT_COLOR,[nh]:i.CONSTANT_ALPHA,[ih]:i.ONE_MINUS_CONSTANT_ALPHA};function ue(C,Y,st,at,xt,_t,Dt,rt,Ht,Rt){if(C===vi){m===!0&&(ot(i.BLEND),m=!1);return}if(m===!1&&(j(i.BLEND),m=!0),C!==da){if(C!==x||Rt!==R){if((_!==yi||E!==yi)&&(i.blendEquation(i.FUNC_ADD),_=yi,E=yi),Rt)switch(C){case Ki:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Jo:i.blendFunc(i.ONE,i.ONE);break;case Ko:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case $o:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Nt("WebGLState: Invalid blending: ",C);break}else switch(C){case Ki:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Jo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ko:Nt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case $o:Nt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Nt("WebGLState: Invalid blending: ",C);break}T=null,w=null,S=null,p=null,b.set(0,0,0),P=0,x=C,R=Rt}return}xt=xt||Y,_t=_t||st,Dt=Dt||at,(Y!==_||xt!==E)&&(i.blendEquationSeparate(Ut[Y],Ut[xt]),_=Y,E=xt),(st!==T||at!==w||_t!==S||Dt!==p)&&(i.blendFuncSeparate(xe[st],xe[at],xe[_t],xe[Dt]),T=st,w=at,S=_t,p=Dt),(rt.equals(b)===!1||Ht!==P)&&(i.blendColor(rt.r,rt.g,rt.b,Ht),b.copy(rt),P=Ht),x=C,R=!1}function $e(C,Y){C.side===Ze?ot(i.CULL_FACE):j(i.CULL_FACE);let st=C.side===Be;Y&&(st=!st),le(st),C.blending===Ki&&C.transparent===!1?ue(vi):ue(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);let at=C.stencilWrite;o.setTest(at),at&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),He(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?j(i.SAMPLE_ALPHA_TO_COVERAGE):ot(i.SAMPLE_ALPHA_TO_COVERAGE)}function le(C){D!==C&&(C?i.frontFace(i.CW):i.frontFace(i.CCW),D=C)}function on(C){C!==zc?(j(i.CULL_FACE),C!==U&&(C===Zo?i.cullFace(i.BACK):C===kc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ot(i.CULL_FACE),U=C}function Ae(C){C!==I&&(z&&i.lineWidth(C),I=C)}function He(C,Y,st){C?(j(i.POLYGON_OFFSET_FILL),(F!==Y||G!==st)&&(F=Y,G=st,a.getReversed()&&(Y=-Y,st=-st),i.polygonOffset(Y,st))):ot(i.POLYGON_OFFSET_FILL)}function Qe(C){C?j(i.SCISSOR_TEST):ot(i.SCISSOR_TEST)}function je(C){C===void 0&&(C=i.TEXTURE0+q-1),$!==C&&(i.activeTexture(C),$=C)}function N(C,Y,st){st===void 0&&($===null?st=i.TEXTURE0+q-1:st=$);let at=ct[st];at===void 0&&(at={type:void 0,texture:void 0},ct[st]=at),(at.type!==C||at.texture!==Y)&&($!==st&&(i.activeTexture(st),$=st),i.bindTexture(C,Y||nt[C]),at.type=C,at.texture=Y)}function tn(){let C=ct[$];C!==void 0&&C.type!==void 0&&(i.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function ce(){try{i.compressedTexImage2D(...arguments)}catch(C){Nt("WebGLState:",C)}}function he(){try{i.compressedTexImage3D(...arguments)}catch(C){Nt("WebGLState:",C)}}function dt(){try{i.texSubImage2D(...arguments)}catch(C){Nt("WebGLState:",C)}}function _e(){try{i.texSubImage3D(...arguments)}catch(C){Nt("WebGLState:",C)}}function Lt(){try{i.compressedTexSubImage2D(...arguments)}catch(C){Nt("WebGLState:",C)}}function kt(){try{i.compressedTexSubImage3D(...arguments)}catch(C){Nt("WebGLState:",C)}}function A(){try{i.texStorage2D(...arguments)}catch(C){Nt("WebGLState:",C)}}function y(){try{i.texStorage3D(...arguments)}catch(C){Nt("WebGLState:",C)}}function k(){try{i.texImage2D(...arguments)}catch(C){Nt("WebGLState:",C)}}function it(){try{i.texImage3D(...arguments)}catch(C){Nt("WebGLState:",C)}}function tt(C){return u[C]!==void 0?u[C]:i.getParameter(C)}function ht(C,Y){u[C]!==Y&&(i.pixelStorei(C,Y),u[C]=Y)}function pt(C){Z.equals(C)===!1&&(i.scissor(C.x,C.y,C.z,C.w),Z.copy(C))}function J(C){ft.equals(C)===!1&&(i.viewport(C.x,C.y,C.z,C.w),ft.copy(C))}function K(C,Y){let st=l.get(Y);st===void 0&&(st=new WeakMap,l.set(Y,st));let at=st.get(C);at===void 0&&(at=i.getUniformBlockIndex(Y,C.name),i.uniformBlockBinding(Y,at,at),st.set(C,at))}function ut(C,Y,st){let xt=l.get(Y).get(C);c[xt]!==st&&(i.bindBufferBase(i.UNIFORM_BUFFER,xt,st),c[xt]=st)}function wt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},$=null,ct={},f={},c={},d=new WeakMap,g=[],v=null,m=!1,x=null,_=null,T=null,w=null,E=null,S=null,p=null,b=new Jt(0,0,0),P=0,R=!1,D=null,U=null,I=null,F=null,G=null,Z.set(0,0,i.canvas.width,i.canvas.height),ft.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:j,disable:ot,bindFramebuffer:bt,getBoundFramebuffer:lt,drawBuffers:Pt,useProgram:Bt,setBlending:ue,setMaterial:$e,setFlipSided:le,setCullFace:on,setLineWidth:Ae,setPolygonOffset:He,setScissorTest:Qe,activeTexture:je,bindTexture:N,unbindTexture:tn,compressedTexImage2D:ce,compressedTexImage3D:he,texImage2D:k,texImage3D:it,pixelStorei:ht,getParameter:tt,updateUBOMapping:K,uniformBlockBinding:ut,texStorage2D:A,texStorage3D:y,texSubImage2D:dt,texSubImage3D:_e,compressedTexSubImage2D:Lt,compressedTexSubImage3D:kt,scissor:pt,viewport:J,reset:wt}}function ug(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Vt,h=new WeakMap,u=new Set,f,d=new WeakMap,g=new Set,v=new FinalizationRegistry(A=>g.delete(A)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(A,y){return m?new OffscreenCanvas(A,y):ps("canvas")}function _(A,y,k){let it=1,tt=kt(A);if((tt.width>k||tt.height>k)&&(it=k/Math.max(tt.width,tt.height)),it<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let ht=Math.floor(it*tt.width),pt=Math.floor(it*tt.height);f===void 0&&(f=x(ht,pt));let J=y?x(ht,pt):f;return J.width=ht,J.height=pt,J.getContext("2d").drawImage(A,0,0,ht,pt),Ot("WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+ht+"x"+pt+")."),J}else return"data"in A&&Ot("WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),A;return A}function T(A){return A.type===rn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function w(A){i.generateMipmap(A)}function E(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(A,y,k,it,tt,ht=!1){if(A!==null){if(i[A]!==void 0)return i[A];Ot("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let pt;it&&(pt=t.get("EXT_texture_norm16"),pt||Ot("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=y;if(y===i.RED&&(k===i.FLOAT&&(J=i.R32F),k===i.HALF_FLOAT&&(J=i.R16F),k===i.UNSIGNED_BYTE&&(J=i.R8),k===i.UNSIGNED_SHORT&&pt&&(J=pt.R16_EXT),k===i.SHORT&&pt&&(J=pt.R16_SNORM_EXT)),y===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(J=i.R8UI),k===i.UNSIGNED_SHORT&&(J=i.R16UI),k===i.UNSIGNED_INT&&(J=i.R32UI),k===i.BYTE&&(J=i.R8I),k===i.SHORT&&(J=i.R16I),k===i.INT&&(J=i.R32I)),y===i.RG&&(k===i.FLOAT&&(J=i.RG32F),k===i.HALF_FLOAT&&(J=i.RG16F),k===i.UNSIGNED_BYTE&&(J=i.RG8),k===i.UNSIGNED_SHORT&&pt&&(J=pt.RG16_EXT),k===i.SHORT&&pt&&(J=pt.RG16_SNORM_EXT)),y===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(J=i.RG8UI),k===i.UNSIGNED_SHORT&&(J=i.RG16UI),k===i.UNSIGNED_INT&&(J=i.RG32UI),k===i.BYTE&&(J=i.RG8I),k===i.SHORT&&(J=i.RG16I),k===i.INT&&(J=i.RG32I)),y===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(J=i.RGB8UI),k===i.UNSIGNED_SHORT&&(J=i.RGB16UI),k===i.UNSIGNED_INT&&(J=i.RGB32UI),k===i.BYTE&&(J=i.RGB8I),k===i.SHORT&&(J=i.RGB16I),k===i.INT&&(J=i.RGB32I)),y===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),k===i.UNSIGNED_INT&&(J=i.RGBA32UI),k===i.BYTE&&(J=i.RGBA8I),k===i.SHORT&&(J=i.RGBA16I),k===i.INT&&(J=i.RGBA32I)),y===i.RGB&&(k===i.UNSIGNED_SHORT&&pt&&(J=pt.RGB16_EXT),k===i.SHORT&&pt&&(J=pt.RGB16_SNORM_EXT),k===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),y===i.RGBA){let K=ht?fs:Yt.getTransfer(tt);k===i.FLOAT&&(J=i.RGBA32F),k===i.HALF_FLOAT&&(J=i.RGBA16F),k===i.UNSIGNED_BYTE&&(J=K===jt?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT&&pt&&(J=pt.RGBA16_EXT),k===i.SHORT&&pt&&(J=pt.RGBA16_SNORM_EXT),k===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function p(A,y){let k;return A?y===null||y===Ke||y===Si?k=i.DEPTH24_STENCIL8:y===rn?k=i.DEPTH32F_STENCIL8:y===$i&&(k=i.DEPTH24_STENCIL8,Ot("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Ke||y===Si?k=i.DEPTH_COMPONENT24:y===rn?k=i.DEPTH_COMPONENT32F:y===$i&&(k=i.DEPTH_COMPONENT16),k}function b(A,y){return T(A)===!0||A.isFramebufferTexture&&A.minFilter!==ee&&A.minFilter!==ye?Math.log2(Math.max(y.width,y.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?y.mipmaps.length:1}function P(A){let y=new WeakRef(A);n.get(A).__ref=y,g.add(y),v.register(A,y,y)}function R(A){let y=n.get(A).__ref;y!==void 0&&(g.delete(y),v.unregister(y))}function D(A){I(A.target)}function U(A){F(A.target)}function I(A){A.removeEventListener("dispose",D),R(A),q(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&u.delete(A)}function F(A){A.removeEventListener("dispose",U),R(A),Q(A)}function G(){for(let A of g){let y=A.deref();y!==void 0&&(y.isRenderTarget===!0?F(y):I(y))}g.clear(),u.clear()}function q(A){let y=n.get(A);if(y.__webglInit===void 0)return;let k=A.source,it=d.get(k);if(it){let tt=it[y.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&z(A),Object.keys(it).length===0&&d.delete(k)}n.remove(A)}function z(A){let y=n.get(A);i.deleteTexture(y.__webglTexture);let k=A.source,it=d.get(k);delete it[y.__cacheKey],a.memory.textures--}function Q(A){let y=n.get(A);y.__depthDisposeCallback&&y.__depthDisposeCallback();let k=A.depthTexture;if(k&&k.renderTarget===A&&I(k),A.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(y.__webglFramebuffer[tt]))for(let ht=0;ht<y.__webglFramebuffer[tt].length;ht++)i.deleteFramebuffer(y.__webglFramebuffer[tt][ht]);else i.deleteFramebuffer(y.__webglFramebuffer[tt]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[tt])}else{if(Array.isArray(y.__webglFramebuffer))for(let tt=0;tt<y.__webglFramebuffer.length;tt++)i.deleteFramebuffer(y.__webglFramebuffer[tt]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let tt=0;tt<y.__webglColorRenderbuffer.length;tt++)y.__webglColorRenderbuffer[tt]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[tt]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let it=A.textures;for(let tt=0,ht=it.length;tt<ht;tt++){let pt=n.get(it[tt]);pt.__webglTexture&&(i.deleteTexture(pt.__webglTexture),a.memory.textures--),n.remove(it[tt])}n.remove(A)}let W=0;function $(){W=0}function ct(){return W}function yt(A){W=A}function It(){let A=W;return A>=s.maxTextures&&Ot("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,A}function Z(A){let y=[];return y.push(A.wrapS),y.push(A.wrapT),y.push(A.wrapR||0),y.push(A.magFilter),y.push(A.minFilter),y.push(A.anisotropy),y.push(A.internalFormat),y.push(A.format),y.push(A.type),y.push(A.generateMipmaps),y.push(A.mipmapsAutoUpdate),y.push(A.premultiplyAlpha),y.push(A.flipY),y.push(A.unpackAlignment),y.push(A.colorSpace),y.join()}function ft(A,y){let k=n.get(A);if(A.isVideoTexture&&_e(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&k.__version!==A.version){let it=A.image;if(it===null)Ot("WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)Ot("WebGLRenderer: Texture marked for update but image is incomplete");else{ue(k,A,y);return}}else A.isExternalTexture&&(k.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+y)}function O(A,y){let k=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){ue(k,A,y);return}else A.isExternalTexture&&(k.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+y)}function nt(A,y){let k=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){ue(k,A,y);return}e.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+y)}function j(A,y){let k=n.get(A);if(A.version>0&&k.__version!==A.version){$e(k,A,y);return}e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+y)}let ot={[kr]:i.REPEAT,[bn]:i.CLAMP_TO_EDGE,[Vr]:i.MIRRORED_REPEAT},bt={[ee]:i.NEAREST,[pa]:i.NEAREST_MIPMAP_NEAREST,[cl]:i.NEAREST_MIPMAP_LINEAR,[ye]:i.LINEAR,[ah]:i.LINEAR_MIPMAP_NEAREST,[Mi]:i.LINEAR_MIPMAP_LINEAR},lt={[hh]:i.NEVER,[yl]:i.ALWAYS,[uh]:i.LESS,[_l]:i.LEQUAL,[fh]:i.EQUAL,[vl]:i.GEQUAL,[dh]:i.GREATER,[ph]:i.NOTEQUAL};function Pt(A,y){let k=y.magFilter,it=y.minFilter;if(y.type===rn&&y.format!==En&&y.format!==Cn&&t.has("OES_texture_float_linear")===!1&&((k!==ee||it!==ee&&it!==pa)&&wn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),k=ee,it=it!==ee&&it!==ye&&y.mipmaps.length>0?pa:ee),i.texParameteri(A,i.TEXTURE_WRAP_S,ot[y.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,ot[y.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,ot[y.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,bt[k]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,bt[it]),y.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,lt[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===ee||y.minFilter!==cl&&y.minFilter!==Mi||y.type===rn&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let tt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,tt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function Bt(A,y){let k=!1;A.__webglInit===void 0&&(A.__webglInit=!0,y.addEventListener("dispose",D),P(y));let it=y.source,tt=d.get(it);tt===void 0&&(tt={},d.set(it,tt));let ht=Z(y);if(ht!==A.__cacheKey){tt[ht]===void 0&&(tt[ht]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,k=!0),tt[ht].usedTimes++;let pt=tt[A.__cacheKey];pt!==void 0&&(tt[A.__cacheKey].usedTimes--,pt.usedTimes===0&&z(y)),A.__cacheKey=ht,A.__webglTexture=tt[ht].texture}return k}function Ut(A,y,k){return Math.floor(Math.floor(A/k)/y)}function xe(A,y,k,it){let ht=A.updateRanges;if(ht.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,k,it,y.data);else{ht.sort((wt,C)=>wt.start-C.start);let pt=0;for(let wt=1;wt<ht.length;wt++){let C=ht[pt],Y=ht[wt],st=C.start+C.count,at=Ut(Y.start,y.width,4),xt=Ut(C.start,y.width,4);Y.start<=st+1&&at===xt&&Ut(Y.start+Y.count-1,y.width,4)===at?C.count=Math.max(C.count,Y.start+Y.count-C.start):(++pt,ht[pt]=Y)}ht.length=pt+1;let J=e.getParameter(i.UNPACK_ROW_LENGTH),K=e.getParameter(i.UNPACK_SKIP_PIXELS),ut=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let wt=0,C=ht.length;wt<C;wt++){let Y=ht[wt],st=Math.floor(Y.start/4),at=Math.ceil(Y.count/4),xt=st%y.width,_t=Math.floor(st/y.width),Dt=at,rt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,xt),e.pixelStorei(i.UNPACK_SKIP_ROWS,_t),e.texSubImage2D(i.TEXTURE_2D,0,xt,_t,Dt,rt,k,it,y.data)}A.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,J),e.pixelStorei(i.UNPACK_SKIP_PIXELS,K),e.pixelStorei(i.UNPACK_SKIP_ROWS,ut)}}function ue(A,y,k){let it=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(it=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(it=i.TEXTURE_3D);let tt=Bt(A,y),ht=y.source;e.bindTexture(it,A.__webglTexture,i.TEXTURE0+k);let pt=n.get(ht);if(ht.version!==pt.__version||tt===!0){if(e.activeTexture(i.TEXTURE0+k),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let rt=Yt.getPrimaries(Yt.workingColorSpace),Ht=y.colorSpace===Hn?null:Yt.getPrimaries(y.colorSpace),Rt=y.colorSpace===Hn||rt===Ht?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt)}e.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment);let K=_(y.image,!1,s.maxTextureSize);K=Lt(y,K);let ut=r.convert(y.format,y.colorSpace),wt=r.convert(y.type),C=S(y.internalFormat,ut,wt,y.normalized,y.colorSpace,y.isVideoTexture);Pt(it,y);let Y,st=y.mipmaps,at=y.isVideoTexture!==!0,xt=pt.__version===void 0||tt===!0,_t=ht.dataReady,Dt=b(y,K);if(y.isDepthTexture)C=p(y.format===Cn,y.type),xt&&(at?e.texStorage2D(i.TEXTURE_2D,1,C,K.width,K.height):e.texImage2D(i.TEXTURE_2D,0,C,K.width,K.height,0,ut,wt,null));else if(y.isDataTexture)if(st.length>0){at&&xt&&e.texStorage2D(i.TEXTURE_2D,Dt,C,st[0].width,st[0].height);for(let rt=0,Ht=st.length;rt<Ht;rt++)Y=st[rt],at?_t&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,Y.width,Y.height,ut,wt,Y.data):e.texImage2D(i.TEXTURE_2D,rt,C,Y.width,Y.height,0,ut,wt,Y.data);y.generateMipmaps=!1}else at?(xt&&e.texStorage2D(i.TEXTURE_2D,Dt,C,K.width,K.height),_t&&xe(y,K,ut,wt)):e.texImage2D(i.TEXTURE_2D,0,C,K.width,K.height,0,ut,wt,K.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){at&&xt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Dt,C,st[0].width,st[0].height,K.depth);for(let rt=0,Ht=st.length;rt<Ht;rt++)if(Y=st[rt],y.format!==_n)if(ut!==null)if(at){if(_t)if(y.layerUpdates.size>0){let Rt=Tl(Y.width,Y.height,y.format,y.type);for(let vt of y.layerUpdates){let Gt=Y.data.subarray(vt*Rt/Y.data.BYTES_PER_ELEMENT,(vt+1)*Rt/Y.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,vt,Y.width,Y.height,1,ut,Gt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,Y.width,Y.height,K.depth,ut,Y.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,rt,C,Y.width,Y.height,K.depth,0,Y.data,0,0);else Ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else at?_t&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,Y.width,Y.height,K.depth,ut,wt,Y.data):e.texImage3D(i.TEXTURE_2D_ARRAY,rt,C,Y.width,Y.height,K.depth,0,ut,wt,Y.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{at&&xt&&e.texStorage2D(i.TEXTURE_2D,Dt,C,st[0].width,st[0].height);for(let rt=0,Ht=st.length;rt<Ht;rt++)Y=st[rt],y.format!==_n?ut!==null?at?_t&&e.compressedTexSubImage2D(i.TEXTURE_2D,rt,0,0,Y.width,Y.height,ut,Y.data):e.compressedTexImage2D(i.TEXTURE_2D,rt,C,Y.width,Y.height,0,Y.data):Ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):at?_t&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,Y.width,Y.height,ut,wt,Y.data):e.texImage2D(i.TEXTURE_2D,rt,C,Y.width,Y.height,0,ut,wt,Y.data)}else if(y.isDataArrayTexture)if(at){if(xt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Dt,C,K.width,K.height,K.depth),_t)if(y.layerUpdates.size>0){let rt=Tl(K.width,K.height,y.format,y.type);for(let Ht of y.layerUpdates){let Rt=K.data.subarray(Ht*rt/K.data.BYTES_PER_ELEMENT,(Ht+1)*rt/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ht,K.width,K.height,1,ut,wt,Rt)}y.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,ut,wt,K.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,C,K.width,K.height,K.depth,0,ut,wt,K.data);else if(y.isData3DTexture)at?(xt&&e.texStorage3D(i.TEXTURE_3D,Dt,C,K.width,K.height,K.depth),_t&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,ut,wt,K.data)):e.texImage3D(i.TEXTURE_3D,0,C,K.width,K.height,K.depth,0,ut,wt,K.data);else if(y.isFramebufferTexture){if(xt)if(at)e.texStorage2D(i.TEXTURE_2D,Dt,C,K.width,K.height);else{let rt=K.width,Ht=K.height;for(let Rt=0;Rt<Dt;Rt++)e.texImage2D(i.TEXTURE_2D,Rt,C,rt,Ht,0,ut,wt,null),rt>>=1,Ht>>=1}}else if(y.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let rt=i.canvas;if(rt.getAttribute("content")!=="drawable"&&rt.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==rt){rt.appendChild(K),u.add(y),rt.onpaint=Gt=>{let pe=Gt.changedElements;for(let ln of u)pe.includes(ln.image)&&(ln.needsUpdate=!0)},rt.requestPaint();return}let Ht;try{Ht=rt.getElementImageDefaultSize(K)}catch(Gt){if(Gt.name!=="InvalidStateError")throw Gt;rt.requestPaint();return}let Rt=Math.ceil(Ht.width),vt=Math.ceil(Ht.height);if(Rt===0||vt===0)return;(xt||A.__width!==Rt||A.__height!==vt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Rt,vt,0,i.RGBA,i.UNSIGNED_BYTE,null),A.__width=Rt,A.__height=vt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,K,{width:Rt,height:vt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(st.length>0){if(at&&xt){let rt=kt(st[0]);e.texStorage2D(i.TEXTURE_2D,Dt,C,rt.width,rt.height)}for(let rt=0,Ht=st.length;rt<Ht;rt++)Y=st[rt],at?_t&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,ut,wt,Y):e.texImage2D(i.TEXTURE_2D,rt,C,ut,wt,Y);y.generateMipmaps=!1}else if(at){if(xt){let rt=kt(K);e.texStorage2D(i.TEXTURE_2D,Dt,C,rt.width,rt.height)}_t&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ut,wt,K)}else e.texImage2D(i.TEXTURE_2D,0,C,ut,wt,K);T(y)&&y.mipmapsAutoUpdate===!0&&w(it),pt.__version=ht.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function $e(A,y,k){if(y.image.length!==6)return;let it=Bt(A,y),tt=y.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+k);let ht=n.get(tt);if(tt.version!==ht.__version||it===!0){e.activeTexture(i.TEXTURE0+k);let pt=Yt.getPrimaries(Yt.workingColorSpace),J=y.colorSpace===Hn?null:Yt.getPrimaries(y.colorSpace),K=y.colorSpace===Hn||pt===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let ut=y.isCompressedTexture||y.image[0].isCompressedTexture,wt=y.image[0]&&y.image[0].isDataTexture,C=[];for(let vt=0;vt<6;vt++)!ut&&!wt?C[vt]=_(y.image[vt],!0,s.maxCubemapSize):C[vt]=wt?y.image[vt].image:y.image[vt],C[vt]=Lt(y,C[vt]);let Y=C[0],st=r.convert(y.format,y.colorSpace),at=r.convert(y.type),xt=S(y.internalFormat,st,at,y.normalized,y.colorSpace),_t=y.isVideoTexture!==!0,Dt=ht.__version===void 0||it===!0,rt=tt.dataReady,Ht=b(y,Y);Pt(i.TEXTURE_CUBE_MAP,y);let Rt;if(y.isDepthTexture){if(xt=p(y.format===Cn,y.type),Dt)if(_t)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,xt,Y.width,Y.height);else for(let vt=0;vt<6;vt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,xt,Y.width,Y.height,0,st,at,null)}else if(ut){_t&&Dt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ht,xt,Y.width,Y.height);for(let vt=0;vt<6;vt++){Rt=C[vt].mipmaps;for(let Gt=0;Gt<Rt.length;Gt++){let pe=Rt[Gt];y.format!==_n?st!==null?_t?rt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Gt,0,0,pe.width,pe.height,st,pe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Gt,xt,pe.width,pe.height,0,pe.data):Ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):_t?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Gt,0,0,pe.width,pe.height,st,at,pe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Gt,xt,pe.width,pe.height,0,st,at,pe.data)}}}else{if(Rt=y.mipmaps,_t&&Dt){Rt.length>0&&Ht++;let vt=kt(C[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ht,xt,vt.width,vt.height)}for(let vt=0;vt<6;vt++)if(wt){_t?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,C[vt].width,C[vt].height,st,at,C[vt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,xt,C[vt].width,C[vt].height,0,st,at,C[vt].data);for(let Gt=0;Gt<Rt.length;Gt++){let ln=Rt[Gt].image[vt].image;_t?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Gt+1,0,0,ln.width,ln.height,st,at,ln.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Gt+1,xt,ln.width,ln.height,0,st,at,ln.data)}}else{_t?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,st,at,C[vt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,xt,st,at,C[vt]);for(let Gt=0;Gt<Rt.length;Gt++){let pe=Rt[Gt];_t?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Gt+1,0,0,st,at,pe.image[vt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Gt+1,xt,st,at,pe.image[vt])}}}T(y)&&y.mipmapsAutoUpdate===!0&&w(i.TEXTURE_CUBE_MAP),ht.__version=tt.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function le(A,y,k,it,tt,ht){let pt=r.convert(k.format,k.colorSpace),J=r.convert(k.type),K=S(k.internalFormat,pt,J,k.normalized,k.colorSpace),ut=n.get(y),wt=n.get(k);if(wt.__renderTarget=y,!ut.__hasExternalTextures){let C=Math.max(1,y.width>>ht),Y=Math.max(1,y.height>>ht);tt===i.TEXTURE_3D||tt===i.TEXTURE_2D_ARRAY?e.texImage3D(tt,ht,K,C,Y,y.depth,0,pt,J,null):e.texImage2D(tt,ht,K,C,Y,0,pt,J,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),dt(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,it,tt,wt.__webglTexture,0,he(y)):(tt===i.TEXTURE_2D||tt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,it,tt,wt.__webglTexture,ht),e.bindFramebuffer(i.FRAMEBUFFER,null)}function on(A,y,k){if(i.bindRenderbuffer(i.RENDERBUFFER,A),y.depthBuffer){let it=y.depthTexture,tt=it&&it.isDepthTexture?it.type:null,ht=p(y.stencilBuffer,tt),pt=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;dt(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,he(y),ht,y.width,y.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,he(y),ht,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,ht,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,pt,i.RENDERBUFFER,A)}else{let it=y.textures;for(let tt=0;tt<it.length;tt++){let ht=it[tt],pt=r.convert(ht.format,ht.colorSpace),J=r.convert(ht.type),K=S(ht.internalFormat,pt,J,ht.normalized,ht.colorSpace);dt(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,he(y),K,y.width,y.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,he(y),K,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,K,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ae(A,y,k){let it=y.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let tt=n.get(y.depthTexture);tt.__renderTarget=y;let ht=it?y.depthTexture.image[0]:y.depthTexture.image;(!tt.__webglTexture||ht.width!==y.width||ht.height!==y.height)&&(ht.width=y.width,ht.height=y.height,y.depthTexture.needsUpdate=!0),it?j(y.depthTexture,0):ft(y.depthTexture,0);let pt=tt.__webglTexture,J=he(y),K=it?i.TEXTURE_CUBE_MAP_POSITIVE_X+k:i.TEXTURE_2D,ut=y.depthTexture.format===Cn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(y.depthTexture.format===En)dt(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ut,K,pt,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,ut,K,pt,0);else if(y.depthTexture.format===Cn)dt(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ut,K,pt,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,ut,K,pt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function He(A){let y=n.get(A),k=A.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==A.depthTexture){let it=A.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),it){let tt=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,it.removeEventListener("dispose",tt)};it.addEventListener("dispose",tt),y.__depthDisposeCallback=tt}y.__boundDepthTexture=it}if(A.depthTexture&&!y.__autoAllocateDepthBuffer)if(k)for(let it=0;it<6;it++)Ae(y.__webglFramebuffer[it],A,it);else A.texture.mipmaps.length>0?Ae(y.__webglFramebuffer[0],A,0):Ae(y.__webglFramebuffer,A,0);else if(k){y.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[it]),y.__webglDepthbuffer[it]===void 0)y.__webglDepthbuffer[it]=i.createRenderbuffer(),on(y.__webglDepthbuffer[it],A,!1);else{let tt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=y.__webglDepthbuffer[it];i.bindRenderbuffer(i.RENDERBUFFER,ht),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,ht)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),on(y.__webglDepthbuffer,A,!1);else{let tt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ht),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,ht)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Qe(A,y,k){let it=n.get(A);y!==void 0&&le(it.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&He(A)}function je(A){let y=A.texture,k=n.get(A),it=n.get(y);A.addEventListener("dispose",U),P(A);let tt=A.textures,ht=A.isWebGLCubeRenderTarget===!0,pt=tt.length>1;if(pt||(it.__webglTexture===void 0&&(it.__webglTexture=i.createTexture()),it.__version=y.version,a.memory.textures++),ht){k.__webglFramebuffer=[];for(let J=0;J<6;J++)if(y.mipmaps.length>0){k.__webglFramebuffer[J]=[];for(let K=0;K<y.mipmaps.length;K++)k.__webglFramebuffer[J][K]=i.createFramebuffer()}else k.__webglFramebuffer[J]=i.createFramebuffer()}else{if(y.mipmaps.length>0){k.__webglFramebuffer=[];for(let J=0;J<y.mipmaps.length;J++)k.__webglFramebuffer[J]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(pt)for(let J=0,K=tt.length;J<K;J++){let ut=n.get(tt[J]);ut.__webglTexture===void 0&&(ut.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&dt(A)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let J=0;J<tt.length;J++){let K=tt[J];k.__webglColorRenderbuffer[J]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[J]);let ut=r.convert(K.format,K.colorSpace),wt=r.convert(K.type),C=S(K.internalFormat,ut,wt,K.normalized,K.colorSpace,A.isXRRenderTarget===!0),Y=he(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,Y,C,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,k.__webglColorRenderbuffer[J])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),on(k.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ht){e.bindTexture(i.TEXTURE_CUBE_MAP,it.__webglTexture),Pt(i.TEXTURE_CUBE_MAP,y);for(let J=0;J<6;J++)if(y.mipmaps.length>0)for(let K=0;K<y.mipmaps.length;K++)le(k.__webglFramebuffer[J][K],A,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,K);else le(k.__webglFramebuffer[J],A,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);T(y)?w(i.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}else if(pt){for(let J=0,K=tt.length;J<K;J++){let ut=tt[J],wt=n.get(ut),C=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(C=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(C,wt.__webglTexture),Pt(C,ut),le(k.__webglFramebuffer,A,ut,i.COLOR_ATTACHMENT0+J,C,0),T(ut)&&w(C)}e.unbindTexture()}else{let J=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(J=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(J,it.__webglTexture),Pt(J,y),y.mipmaps.length>0)for(let K=0;K<y.mipmaps.length;K++)le(k.__webglFramebuffer[K],A,y,i.COLOR_ATTACHMENT0,J,K);else le(k.__webglFramebuffer,A,y,i.COLOR_ATTACHMENT0,J,0);T(y)?w(J):y.mipmaps.length>0&&i.texParameteri(J,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&He(A)}function N(A){let y=A.textures;for(let k=0,it=y.length;k<it;k++){let tt=y[k];if(T(tt)&&tt.mipmapsAutoUpdate===!0){let ht=E(A),pt=n.get(tt).__webglTexture;e.bindTexture(ht,pt),w(ht),e.unbindTexture()}}}let tn=[];function ce(A){if(A.samples>0){if(dt(A)===!1){let y=A.textures,k=A.width,it=A.height,tt=i.COLOR_BUFFER_BIT,ht=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=n.get(A),J=y.length>1;if(J)for(let ut=0;ut<y.length;ut++)e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,pt.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglFramebuffer);for(let ut=0;ut<y.length;ut++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(tt|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(tt|=i.STENCIL_BUFFER_BIT)),J){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,pt.__webglColorRenderbuffer[ut]);let wt=n.get(y[ut]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,wt,0)}i.blitFramebuffer(0,0,k,it,0,0,k,it,tt,i.NEAREST),c===!0&&(tn.length=0,tn.push(i.COLOR_ATTACHMENT0+ut),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&tn.push(ht),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,tn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),J)for(let ut=0;ut<y.length;ut++){e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.RENDERBUFFER,pt.__webglColorRenderbuffer[ut]);let wt=n.get(y[ut]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.TEXTURE_2D,wt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&c){let y=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function he(A){return Math.min(s.maxSamples,A.samples)}function dt(A){let y=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function _e(A){let y=a.render.frame;h.get(A)!==y&&(h.set(A,y),A.update())}function Lt(A,y){let k=A.colorSpace,it=A.format,tt=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||k!==Zn&&k!==Hn&&(Yt.getTransfer(k)===jt?(it!==_n||tt!==Je)&&Ot("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Nt("WebGLTextures: Unsupported texture color space:",k)),y}function kt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=It,this.resetTextureUnits=$,this.getTextureUnits=ct,this.setTextureUnits=yt,this.setTexture2D=ft,this.setTexture2DArray=O,this.setTexture3D=nt,this.setTextureCube=j,this.rebindTextures=Qe,this.setupRenderTarget=je,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=ce,this.setupDepthRenderbuffer=He,this.setupFrameBufferTexture=le,this.useMultisampledRTT=dt,this.dispose=G}function fg(i,t){function e(n,s=Hn){let r,a=Yt.getTransfer(s);if(n===Je)return i.UNSIGNED_BYTE;if(n===ga)return i.UNSIGNED_SHORT_4_4_4_4;if(n===xa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===fl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===dl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===hl)return i.BYTE;if(n===ul)return i.SHORT;if(n===$i)return i.UNSIGNED_SHORT;if(n===ma)return i.INT;if(n===Ke)return i.UNSIGNED_INT;if(n===rn)return i.FLOAT;if(n===xn)return i.HALF_FLOAT;if(n===pl)return i.ALPHA;if(n===ml)return i.RGB;if(n===_n)return i.RGBA;if(n===En)return i.DEPTH_COMPONENT;if(n===Cn)return i.DEPTH_STENCIL;if(n===gl)return i.RED;if(n===_a)return i.RED_INTEGER;if(n===ri)return i.RG;if(n===va)return i.RG_INTEGER;if(n===ya)return i.RGBA_INTEGER;if(n===zs||n===ks||n===Vs||n===Hs)if(a===jt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===zs)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ks)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Vs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Hs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===zs)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ks)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Vs)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Hs)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ma||n===Sa||n===ba||n===wa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ma)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Sa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ba)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===wa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ea||n===Ta||n===Aa||n===Ra||n===Ca||n===Gs||n===Pa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ea||n===Ta)return a===jt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Aa)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ra)return r.COMPRESSED_R11_EAC;if(n===Ca)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Gs)return r.COMPRESSED_RG11_EAC;if(n===Pa)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ia||n===La||n===Da||n===Na||n===Ua||n===Fa||n===Oa||n===Ba||n===za||n===ka||n===Va||n===Ha||n===Ga||n===Wa)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ia)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===La)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Da)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Na)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ua)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Fa)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Oa)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ba)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===za)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ka)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Va)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ha)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ga)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Wa)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Xa||n===qa||n===Ya)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Xa)return a===jt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===qa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ya)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Za||n===Ja||n===Ws||n===Ka)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Za)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ja)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ws)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ka)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Si?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var dg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,pg=`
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

}`,Vl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ps(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ke({vertexShader:dg,fragmentShader:pg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new re(new jn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Hl=class extends Tn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,g=null,v=typeof XRWebGLBinding<"u",m=new Vl,x={},_=e.getContextAttributes(),T=null,w=null,E=[],S=[],p=new Vt,b=null,P=null,R=new Oe;R.viewport=new ie;let D=new Oe;D.viewport=new ie;let U=[R,D],I=new ua,F=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ft=E[Z];return ft===void 0&&(ft=new qi,E[Z]=ft),ft.getTargetRaySpace()},this.getControllerGrip=function(Z){let ft=E[Z];return ft===void 0&&(ft=new qi,E[Z]=ft),ft.getGripSpace()},this.getHand=function(Z){let ft=E[Z];return ft===void 0&&(ft=new qi,E[Z]=ft),ft.getHandSpace()};function q(Z){let ft=S.indexOf(Z.inputSource);if(ft===-1)return;let O=E[ft];O!==void 0&&(O.update(Z.inputSource,Z.frame,l||a),O.dispatchEvent({type:Z.type,data:Z.inputSource}))}function z(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",Q);for(let Z=0;Z<E.length;Z++){let ft=S[Z];ft!==null&&(S[Z]=null,E[Z].disconnect(ft))}F=null,G=null,m.reset();for(let Z in x)delete x[Z];if(t.setRenderTarget(T),d=null,f=null,u=null,s=null,w=null,It.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(p.width,p.height,!1),P!==null){let Z=P.camera;Z.fov=P.fov,Z.zoom=P.zoom,Z.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&Ot("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&Ot("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",z),s.addEventListener("inputsourceschange",Q),_.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(p),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let O=null,nt=null,j=null;_.depth&&(j=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,O=_.stencil?Cn:En,nt=_.stencil?Si:Ke);let ot={colorFormat:e.RGBA8,depthFormat:j,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(ot),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),w=new Re(f.textureWidth,f.textureHeight,{format:_n,type:Je,depthTexture:new gn(f.textureWidth,f.textureHeight,nt,void 0,void 0,void 0,void 0,void 0,void 0,O),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let O={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,O),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),w=new Re(d.framebufferWidth,d.framebufferHeight,{format:_n,type:Je,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),It.setContext(s),It.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Q(Z){for(let ft=0;ft<Z.removed.length;ft++){let O=Z.removed[ft],nt=S.indexOf(O);nt>=0&&(S[nt]=null,E[nt].disconnect(O))}for(let ft=0;ft<Z.added.length;ft++){let O=Z.added[ft],nt=S.indexOf(O);if(nt===-1){for(let ot=0;ot<E.length;ot++)if(ot>=S.length){S.push(O),nt=ot;break}else if(S[ot]===null){S[ot]=O,nt=ot;break}if(nt===-1)break}let j=E[nt];j&&j.connect(O)}}function W(Z,ft){ft===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ft.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let ft=Z.near,O=Z.far;m.texture!==null&&(m.depthNear>0&&(ft=m.depthNear),m.depthFar>0&&(O=m.depthFar)),I.near=D.near=R.near=ft,I.far=D.far=R.far=O,(F!==I.near||G!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),F=I.near,G=I.far),I.layers.mask=Z.layers.mask|6,R.layers.mask=I.layers.mask&-5,D.layers.mask=I.layers.mask&-3;let nt=Z.parent,j=I.cameras;W(I,nt);for(let ot=0;ot<j.length;ot++)W(j[ot],nt);I.projectionMatrix.copy(R.projectionMatrix),I.projectionMatrixInverse.copy(R.projectionMatrixInverse),P===null&&Z.isPerspectiveCamera&&(P={camera:Z,fov:Z.fov,zoom:Z.zoom}),$(Z,I,nt)};function $(Z,ft,O){O===null?Z.matrix.copy(ft.matrixWorld):(Z.matrix.copy(O.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ft.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ft.projectionMatrix),Z.projectionMatrixInverse.copy(ft.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Gr*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(Z){c=Z,f!==null&&(f.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function(Z){return x[Z]};let ct=null;function yt(Z,ft){if(h=ft.getViewerPose(l||a),g=ft,h!==null){let O=h.views;d!==null&&(t.setRenderTargetFramebuffer(w,d.framebuffer),t.setRenderTarget(w));let nt=!1;O.length!==I.cameras.length&&(I.cameras.length=0,nt=!0);for(let lt=0;lt<O.length;lt++){let Pt=O[lt],Bt=null;if(d!==null)Bt=d.getViewport(Pt);else{let xe=u.getViewSubImage(f,Pt);Bt=xe.viewport,lt===0&&(t.setRenderTargetTextures(w,xe.colorTexture,xe.depthStencilTexture),t.setRenderTarget(w))}let Ut=U[lt];Ut===void 0&&(Ut=new Oe,Ut.layers.enable(lt),Ut.viewport=new ie,U[lt]=Ut),Ut.matrix.fromArray(Pt.transform.matrix),Ut.matrix.decompose(Ut.position,Ut.quaternion,Ut.scale),Ut.projectionMatrix.fromArray(Pt.projectionMatrix),Ut.projectionMatrixInverse.copy(Ut.projectionMatrix).invert(),Ut.viewport.set(Bt.x,Bt.y,Bt.width,Bt.height),lt===0&&(I.matrix.copy(Ut.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),nt===!0&&I.cameras.push(Ut)}let j=s.enabledFeatures;if(j&&j.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let lt=u.getDepthInformation(O[0]);lt&&lt.isValid&&lt.texture&&m.init(lt,s.renderState)}if(j&&j.includes("camera-access")&&v){t.state.unbindTexture(),u=n.getBinding();for(let lt=0;lt<O.length;lt++){let Pt=O[lt].camera;if(Pt){let Bt=x[Pt];Bt||(Bt=new Ps,x[Pt]=Bt);let Ut=u.getCameraImage(Pt);Bt.sourceTexture=Ut}}}}for(let O=0;O<E.length;O++){let nt=S[O],j=E[O];nt!==null&&j!==void 0&&j.update(nt,ft,l||a)}ct&&ct(Z,ft),ft.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ft}),g=null}let It=new qh;It.setAnimationLoop(yt),this.setAnimationLoop=function(Z){ct=Z},this.dispose=function(){}}},mg=new Qt,nu=new zt;nu.set(-1,0,0,0,1,0,0,0,1);function gg(i,t){function e(m,x){m.matrixAutoUpdate===!0&&m.updateMatrix(),x.value.copy(m.matrix)}function n(m,x){x.color.getRGB(m.fogColor.value,bl(i)),x.isFog?(m.fogNear.value=x.near,m.fogFar.value=x.far):x.isFogExp2&&(m.fogDensity.value=x.density)}function s(m,x,_,T,w){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(m,x):x.isMeshLambertMaterial?(r(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(m,x),u(m,x)):x.isMeshPhongMaterial?(r(m,x),h(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(m,x),f(m,x),x.isMeshPhysicalMaterial&&d(m,x,w)):x.isMeshMatcapMaterial?(r(m,x),g(m,x)):x.isMeshDepthMaterial?r(m,x):x.isMeshDistanceMaterial?(r(m,x),v(m,x)):x.isMeshNormalMaterial?r(m,x):x.isLineBasicMaterial?(a(m,x),x.isLineDashedMaterial&&o(m,x)):x.isPointsMaterial?c(m,x,_,T):x.isSpriteMaterial?l(m,x):x.isShadowMaterial?(m.color.value.copy(x.color),m.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(m,x){m.opacity.value=x.opacity,x.color&&m.diffuse.value.copy(x.color),x.emissive&&m.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.bumpMap&&(m.bumpMap.value=x.bumpMap,e(x.bumpMap,m.bumpMapTransform),m.bumpScale.value=x.bumpScale,x.side===Be&&(m.bumpScale.value*=-1)),x.normalMap&&(m.normalMap.value=x.normalMap,e(x.normalMap,m.normalMapTransform),m.normalScale.value.copy(x.normalScale),x.side===Be&&m.normalScale.value.negate()),x.displacementMap&&(m.displacementMap.value=x.displacementMap,e(x.displacementMap,m.displacementMapTransform),m.displacementScale.value=x.displacementScale,m.displacementBias.value=x.displacementBias),x.emissiveMap&&(m.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,m.emissiveMapTransform)),x.specularMap&&(m.specularMap.value=x.specularMap,e(x.specularMap,m.specularMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest);let _=t.get(x),T=_.envMap,w=_.envMapRotation;T&&(m.envMap.value=T,m.envMapRotation.value.setFromMatrix4(mg.makeRotationFromEuler(w)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(nu),m.reflectivity.value=x.reflectivity,m.ior.value=x.ior,m.refractionRatio.value=x.refractionRatio),x.lightMap&&(m.lightMap.value=x.lightMap,m.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,m.lightMapTransform)),x.aoMap&&(m.aoMap.value=x.aoMap,m.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,m.aoMapTransform))}function a(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform))}function o(m,x){m.dashSize.value=x.dashSize,m.totalSize.value=x.dashSize+x.gapSize,m.scale.value=x.scale}function c(m,x,_,T){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.size.value=x.size*_,m.scale.value=T*.5,x.map&&(m.map.value=x.map,e(x.map,m.uvTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function l(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.rotation.value=x.rotation,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function h(m,x){m.specular.value.copy(x.specular),m.shininess.value=Math.max(x.shininess,1e-4)}function u(m,x){x.gradientMap&&(m.gradientMap.value=x.gradientMap)}function f(m,x){m.metalness.value=x.metalness,x.metalnessMap&&(m.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,m.metalnessMapTransform)),m.roughness.value=x.roughness,x.roughnessMap&&(m.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,m.roughnessMapTransform)),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)}function d(m,x,_){m.ior.value=x.ior,x.diffuseRoughness>0&&(m.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),x.sheen>0&&(m.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),m.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(m.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,m.sheenColorMapTransform)),x.sheenRoughnessMap&&(m.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,m.sheenRoughnessMapTransform))),x.clearcoat>0&&(m.clearcoat.value=x.clearcoat,m.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(m.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,m.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(m.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Be&&m.clearcoatNormalScale.value.negate())),x.dispersion>0&&(m.dispersion.value=x.dispersion),x.retroreflectivity>0&&(m.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(m.iridescence.value=x.iridescence,m.iridescenceIOR.value=x.iridescenceIOR,m.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(m.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,m.iridescenceMapTransform)),x.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),x.transmission>0&&(m.transmission.value=x.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),x.transmissionMap&&(m.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,m.transmissionMapTransform)),m.thickness.value=x.thickness,x.thicknessMap&&(m.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=x.attenuationDistance,m.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(m.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(m.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=x.specularIntensity,m.specularColor.value.copy(x.specularColor),x.specularColorMap&&(m.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,m.specularColorMapTransform)),x.specularIntensityMap&&(m.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,x){x.matcap&&(m.matcap.value=x.matcap)}function v(m,x){let _=t.get(x).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function xg(i,t,e,n){let s={},r={};function a(_,T){let w=T.program;n.uniformBlockBinding(_,w,s[_.id])}function o(_,T){let w=s[_.id];w===void 0&&(g(_),w=c(_),s[_.id]=w,_.addEventListener("dispose",m));let E=T.program;n.updateUBOMapping(_,E);let S=t.render.frame;r[_.id]!==S&&(l(_),r[_.id]=S)}function c(_){let T=i.createBuffer(),w=_.__size,E=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,w,E),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function l(_){let T=s[_.id],w=_.uniforms,E=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let S=0,p=w.length;S<p;S++){let b=w[S];if(Array.isArray(b))for(let P=0,R=b.length;P<R;P++)h(b[P],S,P,E);else h(b,S,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,T,w,E){if(f(_,T,w,E)===!0){let S=_.__offset,p=_.value;if(Array.isArray(p)){let b=0;for(let P=0;P<p.length;P++){let R=p[P],D=v(R,!0);u(R,_.__data,b),b+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else u(p,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,_.__data)}}function u(_,T,w){typeof _=="number"||typeof _=="boolean"?T[w]=_:_.isMatrix3?(T[w]=_.elements[0],T[w+1]=_.elements[1],T[w+2]=_.elements[2],T[w+3]=0,T[w+4]=_.elements[3],T[w+5]=_.elements[4],T[w+6]=_.elements[5],T[w+7]=0,T[w+8]=_.elements[6],T[w+9]=_.elements[7],T[w+10]=_.elements[8],T[w+11]=0):ArrayBuffer.isView(_)?T.set(_.subarray(0,T.length-w),w):_.toArray(T,w)}function f(_,T,w,E){let S=_.value,p=T+"_"+w;if(Array.isArray(S)){E[p]===void 0&&(E[p]=[]);let b=E[p],P=!1;for(let R=0;R<S.length;R++)d(S[R],b,R)===!0&&(P=!0);return P}return d(S,E,p)}function d(_,T,w){if(T[w]===void 0)return typeof _=="number"||typeof _=="boolean"?T[w]=_:ArrayBuffer.isView(_)?T[w]=_.slice():T[w]=_.clone(),!0;{let E=T[w];if(typeof _=="number"||typeof _=="boolean"){if(E!==_)return T[w]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(E.equals(_)===!1)return E.copy(_),!0}}return!1}function g(_){let T=_.uniforms,w=0,E=16;for(let p=0,b=T.length;p<b;p++){let P=Array.isArray(T[p])?T[p]:[T[p]];for(let R=0,D=P.length;R<D;R++){let U=P[R],I=Array.isArray(U.value)?U.value:[U.value],F=Array.isArray(T[p])||Array.isArray(U.value),G=w;for(let z=0,Q=I.length;z<Q;z++){let W=I[z],$=v(W,F),ct=w%E,yt=ct%$.boundary,It=ct+yt;w+=yt,It!==0&&E-It<$.storage&&(w+=E-It),z===0&&(G=w),w+=$.storage}let q=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new q((w-G)/Float32Array.BYTES_PER_ELEMENT),U.__offset=G}}let S=w%E;return S>0&&(w+=E-S),_.__size=w,_.__cache={},this}function v(_,T){let w={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(w.boundary=4,w.storage=4):_.isVector2?(w.boundary=8,w.storage=8):_.isVector3||_.isColor?(w.boundary=16,w.storage=12):_.isVector4?(w.boundary=16,w.storage=16):_.isMatrix3?(w.boundary=16,w.storage=48):_.isMatrix4?(w.boundary=16,w.storage=64):_.isTexture?Ot("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(w.boundary=16,w.storage=_.byteLength):Ot("WebGLRenderer: Unsupported uniform value type.",_),T===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function m(_){let T=_.target;T.removeEventListener("dispose",m),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function x(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:x}}var _g=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Pn=null;function vg(){return Pn===null&&(Pn=new Zr(_g,16,16,ri,xn),Pn.name="DFG_LUT",Pn.minFilter=ye,Pn.magFilter=ye,Pn.wrapS=bn,Pn.wrapT=bn,Pn.generateMipmaps=!1,Pn.needsUpdate=!0),Pn}var so=class{constructor(t={}){let{canvas:e=mh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Je}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let v=d,m=new Set([ya,va,_a]),x=new Set([Je,Ke,$i,Si,ga,xa]),_=new Uint32Array(4),T=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,S=null,p=[],b=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Rn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,D=!1,U=null,I=null,F=null,G=null;this._outputColorSpace=Xe;let q=0,z=0,Q=null,W=-1,$=null,ct=new ie,yt=new ie,It=null,Z=new Jt(0),ft=0,O=e.width,nt=e.height,j=1,ot=null,bt=null,lt=new ie(0,0,O,nt),Pt=new ie(0,0,O,nt),Bt=!1,Ut=new xi,xe=new Jr,ue=!1,$e=!1,le=new Qt,on=new B,Ae=new ie,He={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Qe=!1;function je(){return Q===null?j:1}let N=n;function tn(M,L){return e.getContext(M,L)}let ce,he,dt,_e,Lt,kt,A,y,k,it,tt,ht,pt,J,K,ut,wt,C,Y,st,at,xt,_t;try{let M={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Ht,!1),e.addEventListener("webglcontextrestored",Rt,!1),e.addEventListener("webglcontextcreationerror",vt,!1),N===null){let L="webgl2";if(N=tn(L,M),N===null)throw tn(L)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Dt()}catch(M){throw e.removeEventListener("webglcontextlost",Ht,!1),e.removeEventListener("webglcontextrestored",Rt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),Nt("WebGLRenderer: "+M.message),M}function Dt(){ce=new Pm(N),ce.init(),at=new fg(N,ce),he=new vm(N,ce,t,at),dt=new hg(N,ce),he.reversedDepthBuffer&&f&&dt.buffers.depth.setReversed(!0),I=N.createFramebuffer(),F=N.createFramebuffer(),G=N.createFramebuffer(),_e=new Dm(N),Lt=new K0,kt=new ug(N,ce,dt,Lt,he,at,_e),A=new Cm(R),y=new Lf(N),xt=new xm(N,y),k=new Im(N,y,_e,xt),it=new Um(N,k,y,xt,_e),C=new Nm(N,he,kt),K=new ym(Lt),tt=new J0(R,A,ce,he,xt,K),ht=new gg(R,Lt),pt=new Q0,J=new sg(ce),wt=new gm(R,A,dt,it,g,c),ut=new cg(R,it,he),_t=new xg(N,_e,he,dt),Y=new _m(N,ce,_e),st=new Lm(N,ce,_e),_e.programs=tt.programs,R.capabilities=he,R.extensions=ce,R.properties=Lt,R.renderLists=pt,R.shadowMap=ut,R.state=dt,R.info=_e}v!==Je&&(P=new Om(v,e.width,e.height,o,s,r));let rt=new Hl(R,N);this.xr=rt,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let M=ce.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=ce.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(M){M===void 0||M===j||(j=M,this.setSize(O,nt,!1))},this.getSize=function(M){return M.set(O,nt)},this.setSize=function(M,L,X=!0){if(rt.isPresenting){Ot("WebGLRenderer: Can't change size while VR device is presenting.");return}O=M,nt=L,e.width=Math.floor(M*j),e.height=Math.floor(L*j),X===!0&&(e.style.width=M+"px",e.style.height=L+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,M,L)},this.getDrawingBufferSize=function(M){return M.set(O*j,nt*j).floor()},this.setDrawingBufferSize=function(M,L,X){O=M,nt=L,j=X,e.width=Math.floor(M*X),e.height=Math.floor(L*X),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,M,L)},this.setEffects=function(M){if(v===Je){Nt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let L=0;L<M.length;L++)if(M[L].isOutputPass===!0){Ot("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(ct)},this.getViewport=function(M){return M.copy(lt)},this.setViewport=function(M,L,X,V){M.isVector4?lt.set(M.x,M.y,M.z,M.w):lt.set(M,L,X,V),dt.viewport(ct.copy(lt).multiplyScalar(je()).round())},this.getScissor=function(M){return M.copy(Pt)},this.setScissor=function(M,L,X,V){M.isVector4?Pt.set(M.x,M.y,M.z,M.w):Pt.set(M,L,X,V),dt.scissor(yt.copy(Pt).multiplyScalar(je()).round())},this.getScissorTest=function(){return Bt},this.setScissorTest=function(M){dt.setScissorTest(Bt=M)},this.setOpaqueSort=function(M){ot=M},this.setTransparentSort=function(M){bt=M},this.getClearColor=function(M){return M.copy(wt.getClearColor())},this.setClearColor=function(){wt.setClearColor(...arguments)},this.getClearAlpha=function(){return wt.getClearAlpha()},this.setClearAlpha=function(){wt.setClearAlpha(...arguments)},this.clear=function(M=!0,L=!0,X=!0){let V=0;if(M){let H=!1;if(Q!==null){let mt=Q.texture.format;H=m.has(mt)}if(H){let mt=Q.texture.type,Et=x.has(mt),gt=wt.getClearColor(),St=wt.getClearAlpha(),Ct=gt.r,Ft=gt.g,qt=gt.b;Et?(_[0]=Ct,_[1]=Ft,_[2]=qt,_[3]=St,N.clearBufferuiv(N.COLOR,0,_)):(T[0]=Ct,T[1]=Ft,T[2]=qt,T[3]=St,N.clearBufferiv(N.COLOR,0,T))}else V|=N.COLOR_BUFFER_BIT}L&&(V|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(V|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&N.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),U=M},this.dispose=function(){e.removeEventListener("webglcontextlost",Ht,!1),e.removeEventListener("webglcontextrestored",Rt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),P!==null&&P.dispose(),wt.dispose(),pt.dispose(),J.dispose(),kt.dispose(),Lt.dispose(),A.dispose(),it.dispose(),k.dispose(),xt.dispose(),_t.dispose(),tt.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",nc),rt.removeEventListener("sessionend",ic),li.stop()};function Ht(M){M.preventDefault(),ms("WebGLRenderer: Context Lost."),D=!0}function Rt(){ms("WebGLRenderer: Context Restored."),D=!1;let M=_e.autoReset,L=ut.enabled,X=ut.autoUpdate,V=ut.needsUpdate,H=ut.type;Dt(),_e.autoReset=M,ut.enabled=L,ut.autoUpdate=X,ut.needsUpdate=V,ut.type=H}function vt(M){Nt("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function Gt(M){let L=M.target;L.removeEventListener("dispose",Gt),pe(L)}function pe(M){ln(M),Lt.remove(M)}function ln(M){let L=Lt.get(M).programs;L!==void 0&&(L.forEach(function(X){tt.releaseProgram(X)}),(M.isShaderMaterial||M.isNodeMaterial)&&tt.releaseShaderCache(M))}this.renderBufferDirect=function(M,L,X,V,H,mt){L===null&&(L=He);let Et=H.isMesh&&H.matrixWorld.determinantAffine()<0,gt=Wu(M,L,X,V,H);dt.setMaterial(V,Et);let St=X.index,Ct=1;if(V.wireframe===!0){if(St=k.getWireframeAttribute(X),St===void 0)return;Ct=2}let Ft=X.drawRange,qt=X.attributes.position,At=Ft.start*Ct,Xt=(Ft.start+Ft.count)*Ct;mt!==null&&(At=Math.max(At,mt.start*Ct),Xt=Math.min(Xt,(mt.start+mt.count)*Ct)),St!==null?(At=Math.max(At,0),Xt=Math.min(Xt,St.count)):qt!=null&&(At=Math.max(At,0),Xt=Math.min(Xt,qt.count));let fe=Xt-At;if(fe<0||fe===1/0)return;xt.setup(H,V,gt,X,St);let se,ne=Y;if(St!==null&&(se=y.get(St),ne=st,ne.setIndex(se)),H.isMesh)V.wireframe===!0?(dt.setLineWidth(V.wireframeLinewidth*je()),ne.setMode(N.LINES)):ne.setMode(N.TRIANGLES);else if(H.isLine){let Ce=V.linewidth;Ce===void 0&&(Ce=1),dt.setLineWidth(Ce*je()),H.isLineSegments?ne.setMode(N.LINES):H.isLineLoop?ne.setMode(N.LINE_LOOP):ne.setMode(N.LINE_STRIP)}else H.isPoints?ne.setMode(N.POINTS):H.isSprite&&ne.setMode(N.TRIANGLES);if(H.isBatchedMesh)if(ce.get("WEBGL_multi_draw"))ne.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Ce=H._multiDrawStarts,Tt=H._multiDrawCounts,Ue=H._multiDrawCount,$t=St?y.get(St).bytesPerElement:1,ci=Lt.get(V).currentProgram.getUniforms();for(let Pe=0;Pe<Ue;Pe++)ci.setValue(N,"_gl_DrawID",Pe),ne.render(Ce[Pe]/$t,Tt[Pe])}else if(H.isInstancedMesh)ne.renderInstances(At,fe,H.count);else if(X.isInstancedBufferGeometry){let Ce=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Tt=Math.min(X.instanceCount,Ce);ne.renderInstances(At,fe,Tt)}else ne.render(At,fe)};function ec(M,L,X,V){U!==null&&M.isNodeMaterial&&U.setObject(V,M),ue===!0&&K.setState(M,X,!1),M.transparent===!0&&M.side===Ze&&M.forceSinglePass===!1?(M.side=Be,M.needsUpdate=!0,as(M,L,V),M.side=ii,M.needsUpdate=!0,as(M,L,V),M.side=Ze):as(M,L,V)}this.compile=function(M,L,X=null){X===null&&(X=M),U!==null&&U.renderStart(M,L,X),S=J.get(X),S.init(L),b.push(S),X.traverseVisible(function(H){H.isLight&&H.layers.test(L.layers)&&(S.pushLight(H),H.castShadow&&S.pushShadow(H))}),M!==X&&M.traverseVisible(function(H){H.isLight&&H.layers.test(L.layers)&&(S.pushLight(H),H.castShadow&&S.pushShadow(H))}),S.setupLights(),U!==null&&U.updateLights(S.state.lightsArray),$e=this.localClippingEnabled,ue=K.init(this.clippingPlanes,$e),ue===!0&&K.setGlobalState(this.clippingPlanes,L),U!==null&&ut.render(S.state.shadowsArray,X,L);let V=new Set;return M.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let mt=H.material;if(mt)if(Array.isArray(mt))for(let Et=0;Et<mt.length;Et++){let gt=mt[Et];ec(gt,X,L,H),V.add(gt)}else ec(mt,X,L,H),V.add(mt)}),S=b.pop(),U!==null&&U.renderEnd(),V},this.compileAsync=function(M,L,X=null){let V=this.compile(M,L,X);return new Promise(H=>{function mt(){if(V.forEach(function(Et){let St=Lt.get(Et).currentProgram;(St===void 0||St.isReady())&&V.delete(Et)}),V.size===0){H(M);return}setTimeout(mt,10)}ce.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let go=null;function Hu(M){go&&go(M)}function nc(){li.stop()}function ic(){li.start()}let li=new qh;li.setAnimationLoop(Hu),typeof self<"u"&&li.setContext(self),this.setAnimationLoop=function(M){go=M,rt.setAnimationLoop(M),M===null?li.stop():li.start()},rt.addEventListener("sessionstart",nc),rt.addEventListener("sessionend",ic),this.render=function(M,L){if(L!==void 0&&L.isCamera!==!0){Nt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;U!==null&&U.renderStart(M,L);let X=rt.enabled===!0&&rt.isPresenting===!0,V=P!==null&&(Q===null||X)&&P.begin(R,Q);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(L),L=rt.getCamera()),M.isScene===!0&&M.onBeforeRender(R,M,L,Q),S=J.get(M,b.length),S.init(L),S.state.textureUnits=kt.getTextureUnits(),b.push(S),le.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),L.isArrayCamera?xe.setFromArrayCamera(L):Ut.setFromProjectionMatrix(le,nn,L.reversedDepth),$e=this.localClippingEnabled,ue=K.init(this.clippingPlanes,$e),E=pt.get(M,p.length),E.init(),p.push(E),this.info.render.frame++,rt.enabled===!0&&rt.isPresenting===!0){let Et=R.xr.getDepthSensingMesh();Et!==null&&xo(Et,L,-1/0,R.sortObjects)}xo(M,L,0,R.sortObjects),E.finish(),U!==null&&U.updateLights(S.state.lightsArray),R.sortObjects===!0&&E.sort(ot,bt),Qe=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,Qe&&wt.addToRenderList(E,M),this.info.autoReset===!0&&this.info.reset(),ue===!0&&K.beginShadows();let H=S.state.shadowsArray;if(ut.render(H,M,L),ue===!0&&K.endShadows(),(V&&P.hasRenderPass())===!1){let Et=E.opaque,gt=E.transmissive;if(S.setupLights(),L.isArrayCamera){let St=L.cameras;if(gt.length>0)for(let Ct=0,Ft=St.length;Ct<Ft;Ct++){let qt=St[Ct];rc(Et,gt,M,qt)}Qe&&wt.render(M);for(let Ct=0,Ft=St.length;Ct<Ft;Ct++){let qt=St[Ct];sc(E,M,qt,qt.viewport)}}else gt.length>0&&rc(Et,gt,M,L),Qe&&wt.render(M),sc(E,M,L)}Q!==null&&z===0&&(kt.updateMultisampleRenderTarget(Q),kt.updateRenderTargetMipmap(Q)),V&&P.end(R),M.isScene===!0&&M.onAfterRender(R,M,L),xt.resetDefaultState(),W=-1,$=null,b.pop(),b.length>0?(S=b[b.length-1],kt.setTextureUnits(S.state.textureUnits),ue===!0&&K.setGlobalState(R.clippingPlanes,S.state.camera)):S=null,p.pop(),p.length>0?E=p[p.length-1]:E=null,U!==null&&U.renderEnd()};function xo(M,L,X,V){if(M.visible===!1)return;if(M.layers.test(L.layers)){if(M.isGroup)X=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(L);else if(M.isLight)S.pushLight(M),M.castShadow&&S.pushShadow(M);else if(M.isSprite){let Et=L.isArrayCamera?xe:Ut;if(!M.frustumCulled||M.intersectsFrustum(Et)){V&&Ae.setFromMatrixPosition(M.matrixWorld).applyMatrix4(le);let gt=it.update(M),St=M.material;St.visible&&E.push(M,gt,St,X,Ae.z,null,L)}}else if(M.isMesh||M.isLine||M.isPoints){let Et=L.isArrayCamera?xe:Ut;if(!M.frustumCulled||M.intersectsFrustum(Et)){let gt=it.update(M),St=M.material;if(V&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Ae.copy(M.boundingSphere.center)):(gt.boundingSphere===null&&gt.computeBoundingSphere(),Ae.copy(gt.boundingSphere.center)),Ae.applyMatrix4(M.matrixWorld).applyMatrix4(le)),Array.isArray(St)){let Ct=gt.groups;for(let Ft=0,qt=Ct.length;Ft<qt;Ft++){let At=Ct[Ft],Xt=St[At.materialIndex];Xt&&Xt.visible&&E.push(M,gt,Xt,X,Ae.z,At,L)}}else St.visible&&E.push(M,gt,St,X,Ae.z,null,L)}}}let mt=M.children;for(let Et=0,gt=mt.length;Et<gt;Et++)xo(mt[Et],L,X,V)}function sc(M,L,X,V){let{opaque:H,transmissive:mt,transparent:Et}=M;S.setupLightsView(X),ue===!0&&K.setGlobalState(R.clippingPlanes,X),V&&dt.viewport(ct.copy(V)),H.length>0&&nr(H,L,X),mt.length>0&&nr(mt,L,X),Et.length>0&&nr(Et,L,X),dt.buffers.depth.setTest(!0),dt.buffers.depth.setMask(!0),dt.buffers.color.setMask(!0),dt.setPolygonOffset(!1)}function rc(M,L,X,V){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[V.id]===void 0){let At=ce.has("EXT_color_buffer_half_float")||ce.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[V.id]=new Re(1,1,{generateMipmaps:!0,type:At?xn:Je,minFilter:Mi,samples:Math.max(4,he.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Yt.workingColorSpace})}let mt=S.state.transmissionRenderTarget[V.id],Et=V.viewport||ct;mt.setSize(Et.z*R.transmissionResolutionScale,Et.w*R.transmissionResolutionScale);let gt=R.getRenderTarget(),St=R.getActiveCubeFace(),Ct=R.getActiveMipmapLevel();R.setRenderTarget(mt),R.getClearColor(Z),ft=R.getClearAlpha(),ft<1&&R.setClearColor(16777215,.5),R.clear(),Qe&&wt.render(X);let Ft=R.toneMapping;R.toneMapping=Rn;let qt=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),S.setupLightsView(V),ue===!0&&K.setGlobalState(R.clippingPlanes,V),nr(M,X,V),kt.updateMultisampleRenderTarget(mt),kt.updateRenderTargetMipmap(mt),ce.has("WEBGL_multisampled_render_to_texture")===!1){let At=!1;for(let Xt=0,fe=L.length;Xt<fe;Xt++){let se=L[Xt],{object:ne,geometry:Ce,material:Tt,group:Ue}=se;if(Tt.side===Ze&&ne.layers.test(V.layers)){let $t=Tt.side;Tt.side=Be,Tt.needsUpdate=!0,ac(ne,X,V,Ce,Tt,Ue),Tt.side=$t,Tt.needsUpdate=!0,At=!0}}At===!0&&(kt.updateMultisampleRenderTarget(mt),kt.updateRenderTargetMipmap(mt))}R.setRenderTarget(gt,St,Ct),R.setClearColor(Z,ft),qt!==void 0&&(V.viewport=qt),R.toneMapping=Ft}function nr(M,L,X){let V=L.isScene===!0?L.overrideMaterial:null;for(let H=0,mt=M.length;H<mt;H++){let Et=M[H],{object:gt,geometry:St,group:Ct}=Et,Ft=Et.material;Ft.allowOverride===!0&&V!==null&&(Ft=V),gt.layers.test(X.layers)&&ac(gt,L,X,St,Ft,Ct)}}function ac(M,L,X,V,H,mt){U!==null&&H.isNodeMaterial&&U.setObject(M,H),M.onBeforeRender(R,L,X,V,H,mt),M.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),H.onBeforeRender(R,L,X,V,M,mt),H.transparent===!0&&H.side===Ze&&H.forceSinglePass===!1?(H.side=Be,H.needsUpdate=!0,R.renderBufferDirect(X,L,V,H,M,mt),H.side=ii,H.needsUpdate=!0,R.renderBufferDirect(X,L,V,H,M,mt),H.side=Ze):R.renderBufferDirect(X,L,V,H,M,mt),M.onAfterRender(R,L,X,V,H,mt)}function oc(M){let L=0;for(let X of M)X.texture!==null&&L++;return L}function as(M,L,X){L.isScene!==!0&&(L=He);let V=Lt.get(M),H=S.state.lights,mt=S.state.shadowsArray,Et=H.state.version,gt=tt.getParameters(M,H.state,mt,L,X,S.state.lightProbeGridArray),St=tt.getProgramCacheKey(gt),Ct=V.programs;V.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?L.environment:null,V.fog=L.fog;let Ft=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;V.envMap=A.get(M.envMap||V.environment,Ft),V.envMapRotation=V.environment!==null&&M.envMap===null?L.environmentRotation:M.envMapRotation,Ct===void 0&&(M.addEventListener("dispose",Gt),Ct=new Map,V.programs=Ct,V.programVariants=new Map);let qt=Ct.get(St);if(qt!==void 0){if(V.currentProgram===qt&&V.lightsStateVersion===Et)return cc(M,gt),qt}else gt.uniforms=tt.getUniforms(M),U!==null&&M.isNodeMaterial&&U.build(M,X,gt),M.onBeforeCompile(gt,R),qt=tt.acquireProgram(gt,St),Ct.set(St,qt),V.uniforms=gt.uniforms;let At=V.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(At.clippingPlanes=K.uniform),cc(M,gt),V.needsLights=qu(M),V.lightsStateVersion=Et,V.needsLights&&(At.ambientLightColor.value=H.state.ambient,At.sunLights.value=H.state.sun,At.sunLightShadows.value=H.state.sunShadow,At.directionalLights.value=H.state.directional,At.directionalLightShadows.value=H.state.directionalShadow,At.spotLights.value=H.state.spot,At.spotLightShadows.value=H.state.spotShadow,At.rectAreaLights.value=H.state.rectArea,At.ltc_1.value=H.state.rectAreaLTC1,At.ltc_2.value=H.state.rectAreaLTC2,At.pointLights.value=H.state.point,At.pointLightShadows.value=H.state.pointShadow,At.hemisphereLights.value=H.state.hemi,At.sunShadowMatrix.value=H.state.sunShadowMatrix,At.sunShadowCascade.value=H.state.sunShadowCascade,At.directionalShadowMatrix.value=H.state.directionalShadowMatrix,At.spotLightMatrix.value=H.state.spotLightMatrix,At.spotLightMap.value=H.state.spotLightMap,At.pointShadowMatrix.value=H.state.pointShadowMatrix),V.numLightProbeGrids=oc(S.state.lightProbeGridArray),V.currentProgram=qt,V.uniformsList=null,qt}function Gu(M,L,X,V,H){let mt=Lt.get(M),Et=mt.currentProgram.id+","+V+","+H,gt=mt.programVariants.get(Et);return gt===void 0?(gt=as(M,L,X),mt.programVariants.set(Et,gt)):(mt.currentProgram=gt,mt.uniformsList=null,mt.outputColorSpace=V,mt.toneMapping=H),gt}function lc(M){if(M.uniformsList===null){let L=M.currentProgram.getUniforms();M.uniformsList=Qi.seqWithValue(L.seq,M.uniforms)}return M.uniformsList}function cc(M,L){let X=Lt.get(M);X.outputColorSpace=L.outputColorSpace,X.batching=L.batching,X.batchingColor=L.batchingColor,X.instancing=L.instancing,X.instancingColor=L.instancingColor,X.instancingMorph=L.instancingMorph,X.skinning=L.skinning,X.morphTargets=L.morphTargets,X.morphNormals=L.morphNormals,X.morphColors=L.morphColors,X.morphTargetsCount=L.morphTargetsCount,X.numClippingPlanes=L.numClippingPlanes,X.numIntersection=L.numClipIntersection,X.vertexAlphas=L.vertexAlphas,X.vertexTangents=L.vertexTangents,X.toneMapping=L.toneMapping}function Wu(M,L,X,V,H){L.isScene!==!0&&(L=He),kt.resetTextureUnits();let mt=L.fog,Et=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?L.environment:null,gt=Q===null?R.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Yt.workingColorSpace,St=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Ct=A.get(V.envMap||Et,St),Ft=V.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,qt=!!X.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),At=!!X.morphAttributes.position,Xt=!!X.morphAttributes.normal,fe=!!X.morphAttributes.color,se=Rn;V.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(se=R.toneMapping);let ne=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Ce=ne!==void 0?ne.length:0,Tt=Lt.get(V),Ue=S.state.lights;if(ue===!0&&($e===!0||M!==$)){let ae=M===$&&V.id===W;K.setState(V,M,ae)}let $t=!1,ci=!1;V.version===Tt.__version?Tt.needsLights&&Tt.lightsStateVersion!==Ue.state.version||H.isBatchedMesh&&Tt.batching===!1||!H.isBatchedMesh&&Tt.batching===!0||H.isBatchedMesh&&Tt.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&Tt.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&Tt.instancing===!1||!H.isInstancedMesh&&Tt.instancing===!0||H.isSkinnedMesh&&Tt.skinning===!1||!H.isSkinnedMesh&&Tt.skinning===!0||H.isInstancedMesh&&Tt.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Tt.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Tt.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Tt.instancingMorph===!1&&H.morphTexture!==null||Tt.envMap!==Ct||V.fog===!0&&Tt.fog!==mt||Tt.numClippingPlanes!==void 0&&(Tt.numClippingPlanes!==K.numPlanes||Tt.numIntersection!==K.numIntersection)||Tt.vertexAlphas!==Ft||Tt.vertexTangents!==qt||Tt.morphTargets!==At||Tt.morphNormals!==Xt||Tt.morphColors!==fe||Tt.morphTargetsCount!==Ce||Tt.numLightProbeGrids!==oc(S.state.lightProbeGridArray)?$t=!0:(Tt.outputColorSpace!==gt||Tt.toneMapping!==se)&&(ci=!0):($t=!0,Tt.__version=V.version);let Pe=Tt.currentProgram;($t===!0||ci===!0)&&(Pe=ci===!0?Gu(V,L,H,gt,se):as(V,L,H),U&&V.isNodeMaterial&&U.onUpdateProgram(V,Pe,Tt));let ir=!1,Gn=!1,hi=!1,Kt=Pe.getUniforms(),we=Tt.uniforms;if(dt.useProgram(Pe.program)&&(ir=!0,Gn=!0,hi=!0),V.id!==W&&(W=V.id,Gn=!0),ir||$!==M){dt.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),Kt.setValue(N,"projectionMatrix",M.projectionMatrix),Kt.setValue(N,"viewMatrix",M.matrixWorldInverse);let ve=Kt.map.cameraPosition;ve!==void 0&&ve.setValue(N,on.setFromMatrixPosition(M.matrixWorld)),he.logarithmicDepthBuffer&&Kt.setValue(N,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&Kt.setValue(N,"isOrthographic",M.isOrthographicCamera===!0),$!==M&&($=M,Gn=!0,hi=!0)}if(Tt.needsLights&&(Ue.state.sunShadowMap.length>0&&Kt.setValue(N,"sunShadowMap",Ue.state.sunShadowMap,kt),Ue.state.directionalShadowMap.length>0&&Kt.setValue(N,"directionalShadowMap",Ue.state.directionalShadowMap,kt),Ue.state.spotShadowMap.length>0&&Kt.setValue(N,"spotShadowMap",Ue.state.spotShadowMap,kt),Ue.state.pointShadowMap.length>0&&Kt.setValue(N,"pointShadowMap",Ue.state.pointShadowMap,kt)),H.isSkinnedMesh){Kt.setOptional(N,H,"bindMatrix"),Kt.setOptional(N,H,"bindMatrixInverse");let ae=H.skeleton;ae&&(ae.boneTexture===null&&ae.computeBoneTexture(),Kt.setValue(N,"boneTexture",ae.boneTexture,kt))}H.isBatchedMesh&&(Kt.setOptional(N,H,"batchingTexture"),Kt.setValue(N,"batchingTexture",H._matricesTexture,kt),Kt.setOptional(N,H,"batchingIdTexture"),Kt.setValue(N,"batchingIdTexture",H._indirectTexture,kt),Kt.setOptional(N,H,"batchingColorTexture"),H._colorsTexture!==null&&Kt.setValue(N,"batchingColorTexture",H._colorsTexture,kt));let cn=X.morphAttributes;if((cn.position!==void 0||cn.normal!==void 0||cn.color!==void 0)&&C.update(H,X,Pe),(Gn||Tt.receiveShadow!==H.receiveShadow)&&(Tt.receiveShadow=H.receiveShadow,Kt.setValue(N,"receiveShadow",H.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&L.environment!==null&&(we.envMapIntensity.value=L.environmentIntensity),we.dfgLUT!==void 0&&(we.dfgLUT.value=vg()),Gn){if(Kt.setValue(N,"toneMappingExposure",R.toneMappingExposure),Tt.needsLights&&Xu(we,hi),mt&&V.fog===!0&&ht.refreshFogUniforms(we,mt),ht.refreshMaterialUniforms(we,V,j,nt,S.state.transmissionRenderTarget[M.id]),Tt.needsLights&&Tt.numLightProbeGrids>0){let ae=w,ve=0;for(let yn of S.state.lightProbeGridArray)yn.texture!==null&&(ae.textures[ve]=yn.texture,ae.min[ve]=yn.boundingBox.min,ae.max[ve]=yn.boundingBox.max,ae.resolution[ve]=yn.resolution,ae.intensity[ve]=yn.intensity,ve++);for(let yn in ae)ae[yn].length=ve;we.probesSH.value=ae.textures,we.probesMin.value=ae.min,we.probesMax.value=ae.max,we.probesResolution.value=ae.resolution,we.probesIntensity.value=ae.intensity}Qi.upload(N,lc(Tt),we,kt)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Qi.upload(N,lc(Tt),we,kt),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&Kt.setValue(N,"center",H.center),Kt.setValue(N,"modelViewMatrix",H.modelViewMatrix),Kt.setValue(N,"normalMatrix",H.normalMatrix),Kt.setValue(N,"modelMatrix",H.matrixWorld),V.uniformsGroups!==void 0){let ae=V.uniformsGroups;for(let ve=0,yn=ae.length;ve<yn;ve++){let uc=ae[ve];_t.update(uc,Pe),_t.bind(uc,Pe)}}return Pe}function Xu(M,L){M.ambientLightColor.needsUpdate=L,M.sunLights.needsUpdate=L,M.sunLightShadows.needsUpdate=L,M.directionalLights.needsUpdate=L,M.directionalLightShadows.needsUpdate=L,M.pointLights.needsUpdate=L,M.pointLightShadows.needsUpdate=L,M.spotLights.needsUpdate=L,M.spotLightShadows.needsUpdate=L,M.rectAreaLights.needsUpdate=L,M.hemisphereLights.needsUpdate=L}function qu(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(M,L,X){let V=Lt.get(M);V.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Lt.get(M.texture).__webglTexture=L,Lt.get(M.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:X,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,L){let X=Lt.get(M);X.__webglFramebuffer=L,X.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(M,L=0,X=0){Q=M,q=L,z=X;let V=null,H=!1,mt=!1;if(M){let gt=Lt.get(M);if(gt.__useDefaultFramebuffer!==void 0){dt.bindFramebuffer(N.FRAMEBUFFER,gt.__webglFramebuffer),ct.copy(M.viewport),yt.copy(M.scissor),It=M.scissorTest,dt.viewport(ct),dt.scissor(yt),dt.setScissorTest(It),W=-1;return}else if(gt.__webglFramebuffer===void 0)kt.setupRenderTarget(M);else if(gt.__hasExternalTextures)kt.rebindTextures(M,Lt.get(M.texture).__webglTexture,Lt.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Ft=M.depthTexture;if(gt.__boundDepthTexture!==Ft){if(Ft!==null&&Lt.has(Ft)&&(M.width!==Ft.image.width||M.height!==Ft.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");kt.setupDepthRenderbuffer(M)}}let St=M.texture;(St.isData3DTexture||St.isDataArrayTexture||St.isCompressedArrayTexture)&&(mt=!0);let Ct=Lt.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Ct[L])?V=Ct[L][X]:V=Ct[L],H=!0):M.samples>0&&kt.useMultisampledRTT(M)===!1?V=Lt.get(M).__webglMultisampledFramebuffer:Array.isArray(Ct)?V=Ct[X]:V=Ct,ct.copy(M.viewport),yt.copy(M.scissor),It=M.scissorTest}else ct.copy(lt).multiplyScalar(j).round(),yt.copy(Pt).multiplyScalar(j).round(),It=Bt;if(X!==0&&(V=I),dt.bindFramebuffer(N.FRAMEBUFFER,V)&&dt.drawBuffers(M,V),dt.viewport(ct),dt.scissor(yt),dt.setScissorTest(It),H){let gt=Lt.get(M.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+L,gt.__webglTexture,X)}else if(mt){let gt=L;for(let St=0;St<M.textures.length;St++){let Ct=Lt.get(M.textures[St]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+St,Ct.__webglTexture,X,gt)}}else if(M!==null&&X!==0){let gt=Lt.get(M.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,gt.__webglTexture,X)}W=-1};function hc(M){let L=Lt.get(M);return(L.__readFormat!==M.format||L.__readType!==M.type)&&(L.__readFormat=M.format,L.__readType=M.type,L.__formatReadable=he.textureFormatReadable(M.format),L.__typeReadable=he.textureTypeReadable(M.type)),L}this.readRenderTargetPixels=function(M,L,X,V,H,mt,Et,gt=0){if(!(M&&M.isWebGLRenderTarget)){Nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=Lt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Et!==void 0&&(St=St[Et]),Array.isArray(St)&&(St=St[0]),St){let Ct=dt.getBoundFramebuffer(N.READ_FRAMEBUFFER);dt.bindFramebuffer(N.READ_FRAMEBUFFER,St);try{let Ft=M.textures[gt],qt=Ft.format,At=Ft.type;M.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+gt);let Xt=hc(Ft);if(Xt.__formatReadable===!1){Nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Xt.__typeReadable===!1){Nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=M.width-V&&X>=0&&X<=M.height-H&&N.readPixels(L,X,V,H,at.convert(qt),at.convert(At),mt)}finally{dt.bindFramebuffer(N.READ_FRAMEBUFFER,Ct)}}},this.readRenderTargetPixelsAsync=async function(M,L,X,V,H,mt,Et,gt=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=Lt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Et!==void 0&&(St=St[Et]),Array.isArray(St)&&(St=St[0]),St)if(L>=0&&L<=M.width-V&&X>=0&&X<=M.height-H){let Ct=dt.getBoundFramebuffer(N.READ_FRAMEBUFFER);dt.bindFramebuffer(N.READ_FRAMEBUFFER,St);let Ft=M.textures[gt],qt=Ft.format,At=Ft.type;M.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+gt);let Xt=hc(Ft);if(Xt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Xt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let fe=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,fe),N.bufferData(N.PIXEL_PACK_BUFFER,mt.byteLength,N.STREAM_READ),N.readPixels(L,X,V,H,at.convert(qt),at.convert(At),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),dt.bindFramebuffer(N.READ_FRAMEBUFFER,Ct);let se=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await xh(N,se,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,fe),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,mt),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(fe),N.deleteSync(se),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,L=null,X=0){let V=Math.pow(2,-X),H=Math.floor(M.image.width*V),mt=Math.floor(M.image.height*V),Et=L!==null?L.x:0,gt=L!==null?L.y:0;kt.setTexture2D(M,0),dt.activeTexture(N.TEXTURE0),N.copyTexSubImage2D(N.TEXTURE_2D,X,0,0,Et,gt,H,mt),dt.unbindTexture()},this.copyTextureToTexture=function(M,L,X=null,V=null,H=0,mt=0){let Et,gt,St,Ct,Ft,qt,At,Xt,fe,se=M.isCompressedTexture?M.mipmaps[mt]:M.image;if(X!==null)Et=X.max.x-X.min.x,gt=X.max.y-X.min.y,St=X.isBox3?X.max.z-X.min.z:1,Ct=X.min.x,Ft=X.min.y,qt=X.isBox3?X.min.z:0;else{let Kt=Math.pow(2,-H);Et=Math.floor(M.width*Kt),gt=Math.floor(M.height*Kt),M.isDataArrayTexture?St=se.depth:M.isData3DTexture?St=Math.floor(se.depth*Kt):St=1,Ct=0,Ft=0,qt=0}V!==null?(At=V.x,Xt=V.y,fe=V.z):(At=0,Xt=0,fe=0);let ne=at.convert(L.format),Ce=at.convert(L.type),Tt;L.isData3DTexture?(kt.setTexture3D(L,0),Tt=N.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(kt.setTexture2DArray(L,0),Tt=N.TEXTURE_2D_ARRAY):(kt.setTexture2D(L,0),Tt=N.TEXTURE_2D),dt.activeTexture(N.TEXTURE0),dt.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,L.flipY),dt.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),dt.pixelStorei(N.UNPACK_ALIGNMENT,L.unpackAlignment);let Ue=dt.getParameter(N.UNPACK_ROW_LENGTH),$t=dt.getParameter(N.UNPACK_IMAGE_HEIGHT),ci=dt.getParameter(N.UNPACK_SKIP_PIXELS),Pe=dt.getParameter(N.UNPACK_SKIP_ROWS),ir=dt.getParameter(N.UNPACK_SKIP_IMAGES);dt.pixelStorei(N.UNPACK_ROW_LENGTH,se.width),dt.pixelStorei(N.UNPACK_IMAGE_HEIGHT,se.height),dt.pixelStorei(N.UNPACK_SKIP_PIXELS,Ct),dt.pixelStorei(N.UNPACK_SKIP_ROWS,Ft),dt.pixelStorei(N.UNPACK_SKIP_IMAGES,qt);let Gn=M.isDataArrayTexture||M.isData3DTexture,hi=L.isDataArrayTexture||L.isData3DTexture;if(M.isDepthTexture){let Kt=Lt.get(M),we=Lt.get(L),cn=Lt.get(Kt.__renderTarget),ae=Lt.get(we.__renderTarget);dt.bindFramebuffer(N.READ_FRAMEBUFFER,cn.__webglFramebuffer),dt.bindFramebuffer(N.DRAW_FRAMEBUFFER,ae.__webglFramebuffer);for(let ve=0;ve<St;ve++)Gn&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Lt.get(M).__webglTexture,H,qt+ve),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Lt.get(L).__webglTexture,mt,fe+ve)),N.blitFramebuffer(Ct,Ft,Ct+Et,Ft+gt,At,Xt,At+Et,Xt+gt,N.DEPTH_BUFFER_BIT,N.NEAREST);dt.bindFramebuffer(N.READ_FRAMEBUFFER,null),dt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(H!==0||M.isRenderTargetTexture||Lt.has(M)){let Kt=Lt.get(M),we=Lt.get(L);dt.bindFramebuffer(N.READ_FRAMEBUFFER,F),dt.bindFramebuffer(N.DRAW_FRAMEBUFFER,G);for(let cn=0;cn<St;cn++)Gn?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Kt.__webglTexture,H,qt+cn):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Kt.__webglTexture,H),hi?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,we.__webglTexture,mt,fe+cn):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,we.__webglTexture,mt),H!==0?N.blitFramebuffer(Ct,Ft,Ct+Et,Ft+gt,At,Xt,At+Et,Xt+gt,N.COLOR_BUFFER_BIT,N.NEAREST):hi?N.copyTexSubImage3D(Tt,mt,At,Xt,fe+cn,Ct,Ft,Et,gt):N.copyTexSubImage2D(Tt,mt,At,Xt,Ct,Ft,Et,gt);dt.bindFramebuffer(N.READ_FRAMEBUFFER,null),dt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else hi?M.isDataTexture||M.isData3DTexture?N.texSubImage3D(Tt,mt,At,Xt,fe,Et,gt,St,ne,Ce,se.data):L.isCompressedArrayTexture?N.compressedTexSubImage3D(Tt,mt,At,Xt,fe,se.width,se.height,St,ne,se.data):N.texSubImage3D(Tt,mt,At,Xt,fe,Et,gt,St,ne,Ce,se):M.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,mt,At,Xt,Et,gt,ne,Ce,se.data):M.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,mt,At,Xt,se.width,se.height,ne,se.data):N.texSubImage2D(N.TEXTURE_2D,mt,At,Xt,Et,gt,ne,Ce,se);dt.pixelStorei(N.UNPACK_ROW_LENGTH,Ue),dt.pixelStorei(N.UNPACK_IMAGE_HEIGHT,$t),dt.pixelStorei(N.UNPACK_SKIP_PIXELS,ci),dt.pixelStorei(N.UNPACK_SKIP_ROWS,Pe),dt.pixelStorei(N.UNPACK_SKIP_IMAGES,ir),mt===0&&L.generateMipmaps===!0&&L.mipmapsAutoUpdate===!0&&N.generateMipmap(Tt),dt.unbindTexture()},this.initRenderTarget=function(M){Lt.get(M).__webglFramebuffer===void 0&&kt.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?kt.setTextureCube(M,0):M.isData3DTexture?kt.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?kt.setTexture2DArray(M,0):kt.setTexture2D(M,0),dt.unbindTexture()},this.resetState=function(){q=0,z=0,Q=null,dt.reset(),xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return nn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Yt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Yt._getUnpackColorSpace()}};var iu='(()=>{function Q(e,t){this.x=e,this.y=t}Q.prototype={clone(){return new Q(this.x,this.y)},add(e){return this.clone()._add(e)},sub(e){return this.clone()._sub(e)},multByPoint(e){return this.clone()._multByPoint(e)},divByPoint(e){return this.clone()._divByPoint(e)},mult(e){return this.clone()._mult(e)},div(e){return this.clone()._div(e)},rotate(e){return this.clone()._rotate(e)},rotateAround(e,t){return this.clone()._rotateAround(e,t)},matMult(e){return this.clone()._matMult(e)},unit(){return this.clone()._unit()},perp(){return this.clone()._perp()},round(){return this.clone()._round()},mag(){return Math.sqrt(this.x*this.x+this.y*this.y)},equals(e){return this.x===e.x&&this.y===e.y},dist(e){return Math.sqrt(this.distSqr(e))},distSqr(e){let t=e.x-this.x,n=e.y-this.y;return t*t+n*n},angle(){return Math.atan2(this.y,this.x)},angleTo(e){return Math.atan2(this.y-e.y,this.x-e.x)},angleWith(e){return this.angleWithSep(e.x,e.y)},angleWithSep(e,t){return Math.atan2(this.x*t-this.y*e,this.x*e+this.y*t)},_matMult(e){let t=e[0]*this.x+e[1]*this.y,n=e[2]*this.x+e[3]*this.y;return this.x=t,this.y=n,this},_add(e){return this.x+=e.x,this.y+=e.y,this},_sub(e){return this.x-=e.x,this.y-=e.y,this},_mult(e){return this.x*=e,this.y*=e,this},_div(e){return this.x/=e,this.y/=e,this},_multByPoint(e){return this.x*=e.x,this.y*=e.y,this},_divByPoint(e){return this.x/=e.x,this.y/=e.y,this},_unit(){return this._div(this.mag()),this},_perp(){let e=this.y;return this.y=this.x,this.x=-e,this},_rotate(e){let t=Math.cos(e),n=Math.sin(e),s=t*this.x-n*this.y,r=n*this.x+t*this.y;return this.x=s,this.y=r,this},_rotateAround(e,t){let n=Math.cos(e),s=Math.sin(e),r=t.x+n*(this.x-t.x)-s*(this.y-t.y),i=t.y+s*(this.x-t.x)+n*(this.y-t.y);return this.x=r,this.y=i,this},_round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this},constructor:Q};Q.convert=function(e){if(e instanceof Q)return e;if(Array.isArray(e))return new Q(+e[0],+e[1]);if(e.x!==void 0&&e.y!==void 0)return new Q(+e.x,+e.y);throw new Error("Expected [x, y] or {x, y} point format")};var Kt=class{constructor(t,n,s,r,i){for(this.properties=Object.create(null),this.extent=s,this.type=0,this.id=void 0,this._pbf=t,this._geometry=-1,this._keys=r,this._values=i;t.pos<n;){let o=t.readVarint();if(o===8)this.id=t.readVarint();else if(o===18){let h=t.readVarint()+t.pos;for(;t.pos<h;){let u=r[t.readVarint()],a=i[t.readVarint()];this.properties[u]=a}}else o===24?this.type=t.readVarint():(o===34&&(this._geometry=t.pos),t.skip(o))}}loadGeometry(){if(this._geometry<0)throw new Error("feature has no geometry");let t=this._pbf;t.pos=this._geometry;let n=t.readVarint()+t.pos,s=[],r,i=1,o=0,h=0,u=0;for(;t.pos<n;){if(o<=0){let a=t.readVarint();if(i=a&7,o=a>>3,o===0)continue}if(o--,i===1)h+=t.readSVarint(),u+=t.readSVarint(),r&&s.push(r),r=[new Q(h,u)];else if(i===2)h+=t.readSVarint(),u+=t.readSVarint(),r&&r.push(new Q(h,u));else if(i===7)r&&r.push(r[0].clone());else throw new Error(`unknown command ${i}`)}return r&&s.push(r),s}bbox(){if(this._geometry<0)throw new Error("feature has no geometry");let t=this._pbf;t.pos=this._geometry;let n=t.readVarint()+t.pos,s=1,r=0,i=0,o=0,h=1/0,u=-1/0,a=1/0,w=-1/0;for(;t.pos<n;){if(r<=0){let _=t.readVarint();if(s=_&7,r=_>>3,r===0)continue}if(r--,s===1||s===2)i+=t.readSVarint(),o+=t.readSVarint(),i<h&&(h=i),i>u&&(u=i),o<a&&(a=o),o>w&&(w=o);else if(s!==7)throw new Error(`unknown command ${s}`)}return[h,a,u,w]}toGeoJSON(t,n,s){let r=this.extent*Math.pow(2,s),i=this.extent*t,o=this.extent*n,h=this.loadGeometry();function u(k){return[(k.x+i)*360/r-180,360/Math.PI*Math.atan(Math.exp((1-(k.y+o)*2/r)*Math.PI))-90]}function a(k){return k.map(u)}let w;if(this.type===1){let k=[];for(let E of h)k.push(E[0]);let P=a(k);w=k.length===1?{type:"Point",coordinates:P[0]}:{type:"MultiPoint",coordinates:P}}else if(this.type===2){let k=h.map(a);w=k.length===1?{type:"LineString",coordinates:k[0]}:{type:"MultiLineString",coordinates:k}}else if(this.type===3){let k=Qe(h),P=[];for(let E of k)P.push(E.map(a));w=P.length===1?{type:"Polygon",coordinates:P[0]}:{type:"MultiPolygon",coordinates:P}}else throw new Error("unknown feature type");let _={type:"Feature",geometry:w,properties:this.properties};return this.id!=null&&(_.id=this.id),_}};Kt.types=["Unknown","Point","LineString","Polygon"];function Qe(e){let t=e.length;if(t<=1)return[e];let n=[],s,r;for(let i=0;i<t;i++){let o=qe(e[i]);o!==0&&(r===void 0&&(r=o<0),r===o<0?(s&&n.push(s),s=[e[i]]):s&&s.push(e[i]))}return s&&n.push(s),n}function qe(e){let t=0;for(let n=0,s=e.length,r=s-1,i,o;n<s;r=n++)i=e[n],o=e[r],t+=(o.x-i.x)*(i.y+o.y);return t}var he=class{constructor(t,n){for(this.version=1,this.name="",this.extent=4096,this.length=0,this._pbf=t,this._keys=[],this._values=[],this._features=[],n===void 0&&(n=t.length);t.pos<n;){let s=t.readVarint();s===10?this.name=t.readString():s===18?(this._features.push(t.pos),t.skip(s)):s===26?this._keys.push(t.readString()):s===34?this._values.push(tn(t)):s===40?this.extent=t.readVarint():s===120?this.version=t.readVarint():t.skip(s)}this.length=this._features.length}feature(t){if(t<0||t>=this._features.length)throw new Error("feature index out of bounds");this._pbf.pos=this._features[t];let n=this._pbf.readVarint()+this._pbf.pos;return new Kt(this._pbf,n,this.extent,this._keys,this._values)}};function tn(e){let t=null,n=e.readVarint()+e.pos;for(;e.pos<n;){let s=e.readVarint();t=s===10?e.readString():s===21?e.readFloat():s===25?e.readDouble():s===32?e.readVarint(!0):s===40?e.readVarint():s===48?e.readSVarint():s===56?e.readBoolean():(e.skip(s),null)}if(t==null)throw new Error("unknown feature value");return t}var Wt=class{constructor(t,n=t.length){let s=Object.create(null);for(;t.pos<n;){let r=t.readVarint();if(r===26){let i=new he(t,t.readVarint()+t.pos);i.length&&(s[i.name]=i)}else t.skip(r)}this.layers=s}};var en=12,nn=32,Ae=new TextDecoder,sn=0,rn=1,be=2,on=5,$t=class{constructor(t){this.buf=ArrayBuffer.isView(t)?t:new Uint8Array(t),this.dataView=new DataView(this.buf.buffer,this.buf.byteOffset,this.buf.byteLength),this.pos=0,this.type=0,this._valueStart=-1,this.length=this.buf.length}readFields(t,n,s=this.length){let r;for(;r=this.nextField(s);)t(r,n,this);return n}readMessage(t,n){return this.readFields(t,n,this.readVarint()+this.pos)}readFixed32(){let t=this.dataView.getUint32(this.pos,!0);return this.pos+=4,t}readSFixed32(){let t=this.dataView.getInt32(this.pos,!0);return this.pos+=4,t}readFixed64(){let t=this.dataView.getUint32(this.pos,!0)+this.dataView.getUint32(this.pos+4,!0)*4294967296;return this.pos+=8,t}readSFixed64(){let t=this.dataView.getUint32(this.pos,!0)+this.dataView.getInt32(this.pos+4,!0)*4294967296;return this.pos+=8,t}readFloat(){let t=this.dataView.getFloat32(this.pos,!0);return this.pos+=4,t}readDouble(){let t=this.dataView.getFloat64(this.pos,!0);return this.pos+=8,t}readVarint(t){let n=this.buf,s=n[this.pos++];if(s<128)return s;let r=s&127,i;return i=n[this.pos++],r|=(i&127)<<7,i<128||(i=n[this.pos++],r|=(i&127)<<14,i<128)||(i=n[this.pos++],r|=(i&127)<<21,i<128)?r:(i=n[this.pos],r|=(i&15)<<28,hn(r,t,this))}readSVarint(){let t=this.readVarint();return t<4294967296?t>>>1^-(t&1):t%2===1?(t+1)/-2:t/2}readBoolean(){return!!this.readVarint()}readString(){let t=this.readVarint()+this.pos,n=this.pos;return this.pos=t,t-n>=(this.buf[n]<128?en:nn)?Ae.decode(this.buf.subarray(n,t)):ln(this.buf,n,t)}readBytes(){let t=this.readVarint()+this.pos,n=this.buf.subarray(this.pos,t);return this.pos=t,n}readPackedVarint(t=[],n){let s=this.readPackedEnd(),r=this.buf,i=this.pos;for(;i<s;){let o=r[i];if(o<128){t.push(o),i++;continue}let h=r[i+1];if(h<128){t.push(o&127|h<<7),i+=2;continue}this.pos=i,t.push(this.readVarint(n)),i=this.pos}return this.pos=i,t}readPackedSVarint(t=[]){let n=this.readPackedEnd();for(;this.pos<n;)t.push(this.readSVarint());return t}readPackedBoolean(t=[]){let n=this.readPackedEnd();for(;this.pos<n;)t.push(this.readBoolean());return t}readPackedFloat(t=[]){let n=this.readPackedEnd();for(;this.pos<n;)t.push(this.readFloat());return t}readPackedDouble(t=[]){let n=this.readPackedEnd();for(;this.pos<n;)t.push(this.readDouble());return t}readPackedFixed32(t=[]){let n=this.readPackedEnd();for(;this.pos<n;)t.push(this.readFixed32());return t}readPackedSFixed32(t=[]){let n=this.readPackedEnd();for(;this.pos<n;)t.push(this.readSFixed32());return t}readPackedFixed64(t=[]){let n=this.readPackedEnd();for(;this.pos<n;)t.push(this.readFixed64());return t}readPackedSFixed64(t=[]){let n=this.readPackedEnd();for(;this.pos<n;)t.push(this.readSFixed64());return t}readPackedEnd(){return this.type===be?this.readVarint()+this.pos:this.pos+1}nextField(t=this.length){if(this.pos===this._valueStart&&this.skip(this.type),this.pos>=t)return 0;let n=this.readVarint();return this.type=n&7,this._valueStart=this.pos,n>>>3}skip(t){let n=t&7;if(n===sn)for(;this.buf[this.pos++]>127;);else if(n===be)this.pos=this.readVarint()+this.pos;else if(n===on)this.pos+=4;else if(n===rn)this.pos+=8;else throw new Error(`Unimplemented type: ${n}`)}};function hn(e,t,n){let s=n.buf,r,i;if(i=s[n.pos++],r=(i&112)>>4,i<128||(i=s[n.pos++],r|=(i&127)<<3,i<128)||(i=s[n.pos++],r|=(i&127)<<10,i<128)||(i=s[n.pos++],r|=(i&127)<<17,i<128)||(i=s[n.pos++],r|=(i&127)<<24,i<128)||(i=s[n.pos++],r|=(i&1)<<31,i<128))return St(e,r,t);throw new Error("Expected varint not more than 10 bytes")}function St(e,t,n){return n?t*4294967296+(e>>>0):(t>>>0)*4294967296+(e>>>0)}function ln(e,t,n){let s="";for(let r=t;r<n;r++){let i=e[r];if(i>127){let o=e[r+1]^128,h=e[r+2]^128;if(i>=194&&i<224&&o<64&&r+1<n)i=(i&31)<<6|o,r++;else if((i&240)===224&&o<64&&h<64&&r+2<n&&(i=(i&15)<<12|o<<6|h)>=2048&&(i<55296||i>57343))r+=2;else return Ae.decode(e.subarray(t,n))}s+=String.fromCharCode(i)}return s}var Dt=new Set,le=[],ae=!1,Le=0,ye=0;function ge(e,t,n=2){let s=t&&t.length,r=s?t[0]*n:e.length;Dt.size&&Dt.clear(),Le=ye=0;let i=Ue(e,0,r,n,!0),o=[];if(!i||i.next===i.prev)return o;let h=0,u=0,a=0;if(s&&(i=dn(e,t,i,n)),e.length>80*n){h=e[0],u=e[1];let w=h,_=u;for(let k=n;k<r;k+=n){let P=e[k],E=e[k+1];P<h&&(h=P),E<u&&(u=E),P>w&&(w=P),E>_&&(_=E)}a=Math.max(w-h,_-u),a=a!==0?32767/a:0}for(Be(i,o,h,u,a);le.length;)Be(le.pop(),o,h,u,a);return o}function Ue(e,t,n,s,r){let i=null,o=Pn(e,t,n,s);if(Le+=r?Math.abs(o):-Math.abs(o),r===o>0)for(let h=t;h<n;h+=s)i=De(h/s|0,e[h],e[h+1],i);else for(let h=n-s;h>=t;h-=s)i=De(h/s|0,e[h],e[h+1],i);return i&&Lt(i,i.next)&&(Ht(i),i=i.next),i}function Mt(e,t=e){let n=t===e,s=e,r;do r=!1,s!==s.next&&(Dt.size===0||!Dt.has(s))&&(Lt(s,s.next)||D(s.prev,s,s.next)===0)?((n||s===t)&&(t=s.prev),ae=!0,Ht(s),s=s.prev,r=!0):(n||s!==t)&&(s=s.next,r=!n);while(r||s!==t);return t}function Be(e,t,n,s,r){r&&Fn(e,n,s,r);let i=e,o=!1,h=r?an(e):!1,u=0;for(;e.prev!==e.next;){let a=e.prev,w=e.next,_=D(a,e,w);if(_<0&&(h||(r?fn(e,n,s,r):cn(e)))){t.push(a.i,e.i,w.i),u-=_,Ht(e),e=w,i=w;continue}if(h=!1,e=w,e===i){if(ae=!1,e=Mt(e),ae){i=e;continue}if(!o){e=un(e,t),i=e,o=!0;continue}xn(e);break}}ye+=u}function an(e){let t=e;do{if(D(t.prev,t,t.next)>=0)return!1;t=t.next}while(t!==e);return!0}function cn(e){let t=e.prev,n=e,s=e.next,r=t.x,i=n.x,o=s.x,h=t.y,u=n.y,a=s.y,w=Math.min(r,i,o),_=Math.min(h,u,a),k=Math.max(r,i,o),P=Math.max(h,u,a),E=s.next;for(;E!==t;){if(E.x>=w&&E.x<=k&&E.y>=_&&E.y<=P&&!(r===E.x&&h===E.y)&&te(r,h,i,u,o,a,E.x,E.y)&&D(E.prev,E,E.next)>=0)return!1;E=E.next}return!0}function fn(e,t,n,s){let r=e.prev,i=e,o=e.next,h=r.x,u=i.x,a=o.x,w=r.y,_=i.y,k=o.y,P=Math.min(h,u,a),E=Math.min(w,_,k),Z=Math.max(h,u,a),xt=Math.max(w,_,k),bt=xe(P,E,t,n,s),Ct=xe(Z,xt,t,n,s),L=e.prevZ;for(;L&&L.z>=bt;){if(L.x>=P&&L.x<=Z&&L.y>=E&&L.y<=xt&&L!==o&&!(h===L.x&&w===L.y)&&te(h,w,u,_,a,k,L.x,L.y)&&D(L.prev,L,L.next)>=0)return!1;L=L.prevZ}let H=e.nextZ;for(;H&&H.z<=Ct;){if(H.x>=P&&H.x<=Z&&H.y>=E&&H.y<=xt&&H!==o&&!(h===H.x&&w===H.y)&&te(h,w,u,_,a,k,H.x,H.y)&&D(H.prev,H,H.next)>=0)return!1;H=H.nextZ}return!0}function un(e,t){let n=e,s=!1;do{let r=n.prev,i=n.next.next;Ce(r,n,n.next,i,!1)&&Ut(r,i)&&Ut(i,r)&&(t.push(r.i,n.i,i.i),ye+=Math.abs(D(r,n,i)),Ht(n),Ht(n.next),n=e=i,s=!0),n=n.next}while(n!==e);return s?Mt(n):n}function xn(e){let t=e;do{let n=t.next.next;for(;n!==t.prev;){if(t.i!==n.i&&_n(t,n)){let s=Ze(t,n);t=Mt(t,t.next),s=Mt(s,s.next),le.push(s,t);return}n=n.next}t=t.next}while(t!==e)}var ce=!1;function dn(e,t,n,s){let r=[];for(let i=0,o=t.length;i<o;i++){let h=t[i]*s,u=i<o-1?t[i+1]*s:e.length,a=Ue(e,h,u,s,!1);a===a.next&&Dt.add(a),r.push(kn(a))}r.sort(yn),wn(e.length/s,t.length),je(n,n),ce=!0;for(let i=0;i<r.length;i++)n=gn(r[i],n);return ce=!1,Mt(n)}function yn(e,t){return e.x-t.x||e.y-t.y||(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)}function gn(e,t){let n=Mn(e,t);if(!n)return t;let s=Ze(n,e),r=s.next;je(n,r.next),Mt(s.prev,s);let i=n.prev;return D(i,n,e)===0&&(i.x-n.x)*(e.x-n.x)+(i.y-n.y)*(e.y-n.y)<0?n:Mt(n,n.next)}var He=16,U=new Float64Array(0),qt=0,fe=[],ue=[];function wn(e,t){let n=Math.ceil((e+2*t)/He)+t+2;U.length<n*4&&(U=new Float64Array(n*4)),qt=0}function je(e,t){let n=e;do{let s=qt++;fe[s]=n;let r=n.x,i=n.y,o=n.x,h=n.y,u=0;do{let w=n.next;n.z=s,w.x<r&&(r=w.x),w.x>o&&(o=w.x),w.y<i&&(i=w.y),w.y>h&&(h=w.y),n=w}while(++u<He&&n!==t);ue[s]=n;let a=s*4;U[a]=r,U[a+1]=i,U[a+2]=o,U[a+3]=h}while(n!==t)}function pn(e,t){let n=e.z*4;t.x<U[n]&&(U[n]=t.x),t.y<U[n+1]&&(U[n+1]=t.y),t.x>U[n+2]&&(U[n+2]=t.x),t.y>U[n+3]&&(U[n+3]=t.y)}function Ie(e){let t=ue[e];for(;t.prev.next!==t;)t=t.next;return ue[e]=t,t}function Te(e){let t=fe[e];for(;t.prev.next!==t;)t=t.next;return fe[e]=t,t}function Mn(e,t){let n=t,s=e.x,r=e.y,i=-1/0,o;if(Lt(e,n))return n;for(let k=0,P=0;k<qt;k++,P+=4){if(r<U[P+1]||r>U[P+3]||U[P]>s||U[P+2]<=i)continue;let E=Ie(k);n=Te(k);do{if(Lt(e,n.next))return n.next;if(r<=n.y&&r>=n.next.y&&n.next.y!==n.y){let Z=n.x+(r-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(Z<=s&&Z>i&&(i=Z,o=n.x<n.next.x?n:n.next,Z===s))return o}n=n.next}while(n!==E)}if(!o)return null;let h=o.x,u=o.y,a=Math.min(r,u),w=Math.max(r,u),_=1/0;for(let k=0,P=0;k<qt;k++,P+=4){if(U[P+2]<h||U[P]>s||U[P+3]<a||U[P+1]>w)continue;let E=Ie(k);n=Te(k);do{if(s>=n.x&&n.x>=h&&s!==n.x&&te(r<u?s:i,r,h,u,r<u?i:s,r,n.x,n.y)){let Z=Math.abs(r-n.y)/(s-n.x);(Ut(n,e)||n.y===r&&n.next.y===r&&n.next.x>s)&&(Z<_||Z===_&&(n.x>o.x||n.x===o.x&&mn(o,n)))&&(o=n,_=Z)}n=n.next}while(n!==E)}return o}function mn(e,t){return D(e.prev,e,t.prev)<0&&D(t.next,e,e.next)<0}var $=[],Pt=[],pt=new Uint32Array(0),It=new Uint32Array(0),Tt=new Uint32Array(256);function Fn(e,t,n,s){let r=e,i=0;do r.z=xe(r.x,r.y,t,n,s),$[i++]=r,r=r.next;while(r!==e);Vn(i);let o=null;for(let h=0;h<i;h++){let u=$[h];u.prevZ=o,o&&(o.nextZ=u),o=u}o.nextZ=null,$.fill(null,0,i),Pt.fill(null,0,i)}function Vn(e){if(e<=32){for(let t=1;t<e;t++){let n=$[t],s=n.z,r=t-1;for(;r>=0&&$[r].z>s;)$[r+1]=$[r],r--;$[r+1]=n}return}pt.length<e&&(pt=new Uint32Array(e),It=new Uint32Array(e),Pt=new Array(e));for(let t=0;t<e;t++)pt[t]=$[t].z;Jt(e,$,pt,Pt,It,0),Jt(e,Pt,It,$,pt,8),Jt(e,$,pt,Pt,It,16),Jt(e,Pt,It,$,pt,24)}function Jt(e,t,n,s,r,i){Tt.fill(0);for(let h=0;h<e;h++)Tt[n[h]>>>i&255]++;let o=0;for(let h=0;h<256;h++){let u=Tt[h];Tt[h]=o,o+=u}for(let h=0;h<e;h++){let u=n[h],a=Tt[u>>>i&255]++;s[a]=t[h],r[a]=u}}function xe(e,t,n,s,r){return e=(e-n)*r|0,t=(t-s)*r|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function kn(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function te(e,t,n,s,r,i,o,h){return(r-o)*(t-h)>=(e-o)*(i-h)&&(e-o)*(s-h)>=(n-o)*(t-h)&&(n-o)*(i-h)>=(r-o)*(s-h)}function _n(e,t){let n=Lt(e,t)&&D(e.prev,e,e.next)>0&&D(t.prev,t,t.next)>0;return e.next.i!==t.i&&(n||Ut(e,t)&&Ut(t,e)&&(D(e.prev,e,t.prev)!==0||D(e,t.prev,t)!==0))&&!vn(e,t)&&(n||Sn(e,t))}function D(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function Lt(e,t){return e.x===t.x&&e.y===t.y}function Ce(e,t,n,s,r=!0){let i=D(e,t,n),o=D(e,t,s),h=D(n,s,e),u=D(n,s,t);return(i>0&&o<0||i<0&&o>0)&&(h>0&&u<0||h<0&&u>0)?!0:r?!!(i===0&&Qt(e,n,t)||o===0&&Qt(e,s,t)||h===0&&Qt(n,e,s)||u===0&&Qt(n,t,s)):!1}function Qt(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function vn(e,t){let n=Math.min(e.x,t.x),s=Math.max(e.x,t.x),r=Math.min(e.y,t.y),i=Math.max(e.y,t.y),o=e;do{let h=o.next;if(o.x>s&&h.x>s||o.x<n&&h.x<n||o.y>i&&h.y>i||o.y<r&&h.y<r){o=h;continue}if(o.i!==e.i&&h.i!==e.i&&o.i!==t.i&&h.i!==t.i&&Ce(o,h,e,t))return!0;o=h}while(o!==e);return!1}function Ut(e,t){return D(e.prev,e,e.next)<0?D(e,t,e.next)>=0&&D(e,e.prev,t)>=0:D(e,t,e.prev)<0||D(e,e.next,t)<0}function Sn(e,t){let n=e,s=!1,r=(e.x+t.x)/2,i=(e.y+t.y)/2;do{let o=n.next;n.y>i!=o.y>i&&r<(o.x-n.x)*(i-n.y)/(o.y-n.y)+n.x&&(s=!s),n=o}while(n!==e);return s}function Ze(e,t){let n=de(e.i,e.x,e.y),s=de(t.i,t.x,t.y),r=e.next,i=t.prev;return e.next=t,t.prev=e,n.next=r,r.prev=n,s.next=n,n.prev=s,i.next=s,s.prev=i,s}function De(e,t,n,s){let r=de(e,t,n);return s?(r.next=s.next,r.prev=s,s.next.prev=r,s.next=r):(r.prev=r,r.next=r),r}function Ht(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ),ce&&pn(e.prev,e.next)}function de(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null}}function Pn(e,t,n,s){let r=e[t+1],i=0;for(let o=t,h=n-s;o<n;o+=s)i+=(e[h]-e[o])*(e[o+1]-r+(e[h+1]-r)),h=o;return i}var En=4007501668e-2,Ne=16384,X=400,et=e=>(e=Math.imul(e^2654435769,2246822507),e^=e>>>13,e=Math.imul(e,3266489909),((e^e>>>16)>>>0)/4294967296),ht=e=>[e>>16&255,e>>8&255,e&255],bn=[16769988,16765104,16234916,16762818,16181202,14281433,12574940,16770462,15714781,16774118].map(ht),An=[12614246,11561564,13404784,11102303,14064768].map(ht),Bn=[13199950,12081736,14188642,10245448,6972032,5919344].map(ht),In=[9421794,11122656,14067398,10213592].map(ht),Re=["farmland","farm","orchard","vineyard","plant_nursery","allotments"],nt=class{constructor(t){this.c=t,this.n=0,this.a=new Float32Array(4096*t)}add(...t){if((this.n+1)*this.c>this.a.length){let n=new Float32Array(this.a.length*2);n.set(this.a),this.a=n}this.a.set(t,this.n*this.c),this.n++}fertig(){return this.a.slice(0,this.n*this.c)}},Ye=e=>{let t=0;for(let n=0,s=e.length-1;n<e.length;s=n++)t+=e[s][0]*e[n][1]-e[n][0]*e[s][1];return t/2};function jt(e,t,n){let s=[];for(let r of e.loadGeometry()){let i=r.map(h=>[h.x*t,n-h.y*t]);if(i.length>1&&i[0][0]===i[i.length-1][0]&&i[0][1]===i[i.length-1][1]&&i.pop(),i.length<3)continue;i.reverse();let o=Ye(i);o&&(o>0?s.push([i]):s.length&&s[s.length-1].push(i))}return s}var Xe=e=>{let t=[],n=[];return e.forEach((s,r)=>{r&&n.push(t.length/2),s.forEach(i=>t.push(i[0],i[1]))}),[t,ge(t,n)]};function Oe(e){let t=[];for(let n=0;n<e.length;n++){let s=e[(n+e.length-1)%e.length],r=e[n],i=e[(n+1)%e.length],o=(r[0]-s[0])*(i[1]-r[1])-(r[1]-s[1])*(i[0]-r[0]),h=Math.hypot(r[0]-s[0],r[1]-s[1])*Math.hypot(i[0]-r[0],i[1]-r[1]);Math.abs(o)>h*.14&&t.push(r)}return t.length>=3?t:e}function Et(e,t,n,s,r){let i=X/n,o=X,h=0;t[0].forEach(u=>{o=Math.min(o,u[1]*i),h=Math.max(h,u[1]*i)});for(let u=Math.max(0,Math.floor(o));u<Math.min(X,Math.ceil(h)+1);u++){let a=[];for(let w of t)for(let _=0,k=w.length-1;_<w.length;k=_++){let P=w[k][1]*i,E=w[_][1]*i,Z=u+.5;P<=Z!=E<=Z&&a.push(w[k][0]*i+(Z-P)/(E-P)*(w[_][0]-w[k][0])*i)}a.sort((w,_)=>w-_);for(let w=0;w+1<a.length;w+=2)for(let _=Math.max(0,Math.round(a[w]));_<Math.min(X,Math.round(a[w+1])+1);_++)(!r||e[u*X+_]===0)&&(e[u*X+_]=s)}}function Tn(e,t,n,s,r,i){let o=new Wt(new $t(new Uint8Array(e))),h=o.layers,u=Math.atan(Math.sinh(Math.PI*(1-2*(s+.5)/Ne)))*180/Math.PI,a=En*Math.cos(u*Math.PI/180)/Ne,w=new nt(14),_=new nt(7),k=new nt(7),P=new nt(4),E=new nt(2),Z=new nt(2),xt=new nt(4),bt=new nt(2),Ct=[],L=new Uint8Array(X*X),H=new Uint8Array(X*X),mt=(l,f)=>{let m=h[l];if(m)for(let c=0;c<m.length;c++){let x=m.feature(c);f(x,x.properties,a/m.extent,c)}},we=(l,f)=>{let[m,c]=Xe(f);for(let x of c)l.add(m[x*2],m[x*2+1])};mt("landuse",(l,f,m)=>{if(l.type!==3)return;let c={residential:1,suburb:1,neighbourhood:1,cemetery:3,pitch:9,playground:3}[f.class];if(c)for(let x of jt(l,m,a))Et(H,x,a,c)}),mt("park",(l,f,m)=>{if(l.type===3&&f.class==="public_park")for(let c of jt(l,m,a))Et(H,c,a,3)}),mt("landcover",(l,f,m)=>{if(l.type!==3)return;let c=Re.includes(f.class)||Re.includes(f.subclass),x=f.class==="wood"?2:f.subclass==="park"||f.subclass==="garden"?3:f.subclass==="golf_course"||f.subclass==="heath"||f.subclass==="scrub"?4:c?5:0;for(let y of jt(l,m,a))c&&we(E,y),x&&Et(H,y,a,x)}),mt("water",(l,f,m)=>{if(!(l.type!==3||f.brunnel==="tunnel"))for(let c of jt(l,m,a))we(Z,c),Et(L,c,a,1)});let Zt=0,dt=0,lt=(l,f,m,c,x,y,g,M,d,V,S)=>w.add(l,f,m,c,x,y,g[0],g[1],g[2],M,d+S*512,V,Zt,dt),ze=u>53?.42:u>52?.28:.07,pe=0,at=(l,f,m,c,x)=>{let y=[f[0]-l[0],f[1]-l[1],f[2]-l[2]],g=[m[0]-l[0],m[1]-l[1],m[2]-l[2]],M=[y[1]*g[2]-y[2]*g[1],y[2]*g[0]-y[0]*g[2],y[0]*g[1]-y[1]*g[0]],d=Math.hypot(...M)||1;Zt=dt=0;for(let V of[l,f,m])lt(V[0],V[1],V[2],M[0]/d,M[1]/d,M[2]/d,c,x,0,V[2],0)},ee=(l,f,m,c,x,y,g)=>{let M=Math.hypot(f[0]-l[0],f[1]-l[1]);if(M<.05)return;let d=(f[1]-l[1])/M,V=-(f[0]-l[0])/M;Zt=M,dt=c-m,lt(l[0],l[1],m,d,V,0,x,y,0,0,g),lt(f[0],f[1],m,d,V,0,x,y,M,0,g),lt(f[0],f[1],c,d,V,0,x,y,M,dt,g),lt(l[0],l[1],m,d,V,0,x,y,0,0,g),lt(f[0],f[1],c,d,V,0,x,y,M,dt,g),lt(l[0],l[1],c,d,V,0,x,y,0,dt,g)},Nt=(l,f,m,c)=>{let[x,y]=Xe(l);Zt=dt=0;for(let g of y)lt(x[g*2],x[g*2+1],f,0,0,1,m,c,0,f,0)},Rt=(l,f,m,c,x,y,g,M,d,V=0)=>{let S=[[-x,-y],[x,-y],[x,y],[-x,y]].map(([b,B])=>[l+b/2*m-B/2*c,f+b/2*c+B/2*m]);for(let b=0;b<4;b++)ee(S[b],S[(b+1)%4],g,M,d,V,0);Nt([S],M,d,0)},Me=(l,f)=>{let m=[];for(let c=0;c<l.length;c++){let x=l[(c+l.length-1)%l.length],y=l[c],g=l[(c+1)%l.length],M=Math.hypot(y[0]-x[0],y[1]-x[1]),d=Math.hypot(g[0]-y[0],g[1]-y[1]),V=[-(y[1]-x[1])/M,(y[0]-x[0])/M],S=[-(g[1]-y[1])/d,(g[0]-y[0])/d],b=1+V[0]*S[0]+V[1]*S[1];if(b<.25)return null;m.push([y[0]+(V[0]+S[0])/b*f,y[1]+(V[1]+S[1])/b*f])}for(let c=0;c<l.length;c++){let x=(c+1)%l.length;if((l[x][0]-l[c][0])*(m[x][0]-m[c][0])+(l[x][1]-l[c][1])*(m[x][1]-m[c][1])<=.3)return null}return m},ne=(l,f,m)=>{let c=!1;for(let x=0,y=l.length-1;x<l.length;y=x++)l[x][1]>m!=l[y][1]>m&&f<(l[y][0]-l[x][0])*(m-l[x][1])/(l[y][1]-l[x][1])+l[x][0]&&(c=!c);return c},Ge=ht(9394768),Ke=ht(11117228);mt("building",(l,f,m)=>{if(!(l.type!==3||f.hide_3d||pe>r.haeuser))for(let c of jt(l,m,a)){let x=c[0],y=0,g=0;if(x.forEach(F=>{y+=F[0],g+=F[1]}),y/=x.length,g/=x.length,y<0||g<0||y>=a||g>=a)continue;if(i.some(F=>{let I=y-F.x,v=g-F.y,A=I*F.c-v*F.s,R=I*F.s+v*F.c;return A>F.b[0]&&A<F.b[1]&&R>F.b[2]&&R<F.b[3]})){Et(L,c,a,1);continue}let M=Ye(x);if(M<9)continue;pe++;let d=et(Math.round(y*1.7)*4099+Math.round(g*1.7)+n*31+s*57),V=et(d*1e9|0),S=et(V*1e9|0),b=S*61|0,B=+f.render_height||5,C=+f.render_min_height||0;Et(L,c,a,1),B<=5&&!C&&(B=M<45?2.8:M<500?7+d*3.5:M<1500?9+d*3:8);let p=Oe(x),j=B>42&&M>260,W=B>42&&!j,G=M>2200&&B<13,O=V<ze,Y=W?ht(13215884):j?In[d*4|0]:O?An[d*5|0]:G?ht(13617360):bn[d*10|0],J=W?0:j?2:M<30?0:G?7:O?6:1,N=Bn[S*6|0],ct=ht(j?8024200:[12168614,10853791,10130582,12760746][d*4|0]),Vt=p.length===4?Math.hypot(p[1][0]-p[0][0],p[1][1]-p[0][1]):0,se=p.length===4?Math.hypot(p[2][0]-p[1][0],p[2][1]-p[1][1]):0,yt=Math.min(Vt,se),ve=!C&&B<27&&M>=24&&c.length===1,it=0,K=0,Xt=null;if(ve&&p.length===4&&yt<17&&M<1100)it=1,K=Math.min(6.5,Math.max(1.6,yt*.42));else if(ve&&p.length<=10&&M<420){let F=!0;for(let I=0;I<p.length;I++){let v=p[I],A=p[(I+1)%p.length];(v[0]-y)*(A[1]-g)-(v[1]-g)*(A[0]-y)<0&&(F=!1)}F&&(K=Math.min(4,Math.sqrt(M)*.26),it=2)}if(!it&&!C&&B>7.5&&B<30&&M>60&&M<5e3&&d>.22&&!G){let F=Math.min(3.2,Math.sqrt(M)*.16),I=p.length>2?Me(p,F):null;if(I){let v=c.slice(1).map(A=>{let R=Oe(A);return[R,Me(R,F)]});v.every(A=>A[1])&&(it=3,K=Math.min(3.6,B*.3),Xt=[[p,I],...v])}}let T=Math.max(2.4,B-K),re=!it&&M>45&&B>4?.7:0;for(let F of it===3?Xt.map(I=>I[0]):c)for(let I=0;I<F.length;I++){let v=F[I],A=F[(I+1)%F.length];ee(v,A,C,T+re,Y,J,b),re&&ee(A,v,T,T+re,Y,0,0)}if(it===1){let F=Vt>=se?0:1,I=Math.max(Vt,se),v=p[F],A=p[(F+1)%4],R=p[(F+2)%4],q=(A[0]-v[0])/I,kt=(A[1]-v[1])/I,_t=(R[0]-A[0])/yt,tt=(R[1]-A[1])/yt,st=M>60?.35:.15,ft=T-st*K/yt*2,gt=(ot,ut,Yt,zt)=>[ot[0]+q*ut*st+_t*Yt*st,ot[1]+kt*ut*st+tt*Yt*st,zt],rt=gt(v,-1,-1,ft),vt=gt(A,1,-1,ft),Ot=gt(R,1,1,ft),oe=gt(p[(F+3)%4],-1,1,ft),At=[(vt[0]+Ot[0])/2,(vt[1]+Ot[1])/2,T+K],wt=[(rt[0]+oe[0])/2,(rt[1]+oe[1])/2,T+K];at(rt,vt,At,N,4),at(rt,At,wt,N,4),at(Ot,oe,wt,N,4),at(Ot,wt,At,N,4);let Se=(ot,ut)=>at([...ot,T],[...ut,T],[(ot[0]+ut[0])/2,(ot[1]+ut[1])/2,T+K-.05],Y,O?8:0);if(Se(A,R),Se(p[(F+3)%4],v),M>55&&r.detail){let ot=.25+S*.5,ut=wt[0]+(At[0]-wt[0])*ot+_t*.9,Yt=wt[1]+(At[1]-wt[1])*ot+tt*.9;if(Rt(ut,Yt,q,kt,.9,.7,T+K-1.2,T+K+1,Ge),K>3&&I>9){let zt=Math.min(4,Math.floor(I/5.5));for(let Bt of[-1,1])for(let Gt=0;Gt<zt;Gt++){if(et(b*97+Gt*5+Bt)<.35)continue;let Pe=(Gt+.5)/zt,$e=v[0]+(A[0]-v[0])*Pe+_t*yt*(Bt<0?.17:.83),Je=v[1]+(A[1]-v[1])*Pe+tt*yt*(Bt<0?.17:.83),Ee=T+K*.2;Rt($e+_t*Bt*-.5,Je+tt*Bt*-.5,q,kt,1.7,2.2,Ee-.6,Ee+1.5,Y,9)}}}}else if(it===2){let F=[y,g,T+K];for(let I=0;I<p.length;I++){let v=p[I],A=p[(I+1)%p.length];at([v[0],v[1],T],[A[0],A[1],T],F,N,4)}p.length!==x.length&&Nt(c,T,N,0)}else if(it===3){for(let[F,I]of Xt)for(let v=0;v<F.length;v++){let A=(v+1)%F.length,R=[...F[v],T],q=[...F[A],T],kt=[...I[A],B],_t=[...I[v],B];at(R,q,kt,N,4),at(R,kt,_t,N,4);let tt=Math.hypot(F[A][0]-F[v][0],F[A][1]-F[v][1]);if(r.detail&&tt>7&&K>2.2){let st=(F[A][0]-F[v][0])/tt,ft=(F[A][1]-F[v][1])/tt,gt=Math.min(8,Math.floor(tt/4.6));for(let rt=0;rt<gt;rt++){if(et(b*31+rt*7+v)<.3)continue;let vt=(rt+.5)/gt*tt;Rt(F[v][0]+st*vt-ft*1.4,F[v][1]+ft*vt+st*1.4,st,ft,1.5,1.9,T+.5,T+2.3,Y,9)}}}Nt(Xt.map(F=>F[1]),B,ct,5)}else if(Nt(c,T,ct,5),r.detail&&M>180){let F=(p[1][0]-p[0][0])/(Math.hypot(p[1][0]-p[0][0],p[1][1]-p[0][1])||1),I=(p[1][1]-p[0][1])/(Math.hypot(p[1][0]-p[0][0],p[1][1]-p[0][1])||1),v=Math.sqrt(M)*.3;for(let A=0;A<4;A++){let R=y+(et(b*7+A)-.5)*2*v,q=g+(et(b*11+A)-.5)*2*v;ne(x,R,q)&&ne(x,R+3,q+3)&&ne(x,R-3,q-3)&&Rt(R,q,F,I,2+A,1.8+d*2,T,T+1.2+V,Ke)}}}});let We={motorway:11.5,trunk:10.5,primary:10,secondary:8.6,tertiary:7.6,minor:6,service:3.4,busway:6},me=(l,f,m,c,x)=>{let y=f.length,g=[];for(let d=0;d<y;d++){let V=f[Math.max(0,d-1)],S=f[d],b=f[Math.min(y-1,d+1)],B=S[0]-V[0],C=S[1]-V[1],p=b[0]-S[0],j=b[1]-S[1],W=Math.hypot(B,C),G=Math.hypot(p,j);W||(B=p,C=j),G||(p=B,j=C);let O=W||G||1,Y=G||W||1,J=-(C/O+j/Y)/2,N=(B/O+p/Y)/2,ct=Math.max(.35,J*J+N*N);g.push([J/ct,N/ct])}let M=(d,V)=>l.add(f[d][0]+g[d][0]*c*V,f[d][1]+g[d][1]*c*V,V*c,m[d],c,x,0);for(let d=1;d<y;d++)M(d-1,-1),M(d,-1),M(d,1),M(d-1,-1),M(d,1),M(d-1,1);for(let[d,V]of[[0,-1],[y-1,1]]){let S=Math.atan2(g[d][1],g[d][0]),b=f[d];for(let B=0;B<6;B++){let C=S-V*B/6*Math.PI,p=S-V*(B+1)/6*Math.PI;l.add(b[0],b[1],0,0,c,x,1),l.add(b[0]+Math.cos(C)*c,b[1]+Math.sin(C)*c,c,0,c,x,1),l.add(b[0]+Math.cos(p)*c,b[1]+Math.sin(p)*c,c,0,c,x,1)}}};mt("transportation",(l,f,m)=>{let c=We[f.class],x=c/2;if(!(l.type!==2||!c||f.brunnel==="tunnel"))for(let y of l.loadGeometry()){let g=[],M=[0];if(y.forEach(V=>{let S=[V.x*m,a-V.y*m],b=g[g.length-1];(!b||Math.hypot(S[0]-b[0],S[1]-b[1])>.3)&&g.push(S)}),g.length<2)continue;let d=0;for(let V=1;V<g.length;V++){let S=g[V-1],b=g[V],B=Math.hypot(b[0]-S[0],b[1]-S[1]),C=(b[0]-S[0])/B,p=(b[1]-S[1])/B;for(let j=0;j<B;j+=3){let W=(S[0]+C*j)/a*X|0,G=(S[1]+p*j)/a*X|0;for(let O=-1;O<=1;O++)for(let Y=-1;Y<=1;Y++){let J=W+O,N=G+Y;J>=0&&N>=0&&J<X&&N<X&&(L[N*X+J]=1)}}if(c>=6&&c<11&&bt.n<r.lampen)for(let j=34-d%34;j<B;j+=34){let W=(Math.round((d+j)/34)%2?1:-1)*(x+.9),G=S[0]+C*j-p*W,O=S[1]+p*j+C*W;if(G>=0&&O>=0&&G<a&&O<a){bt.add(G,O);let Y=9,J=G+p*Math.sign(W)*2,N=O-C*Math.sign(W)*2;for(let[ct,Vt]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]])P.add(J+ct*Y,N+Vt*Y,ct,Vt)}}d+=B,M.push(d)}_.n<r.strassen&&(c>=6&&c<11&&me(k,g,M,x+2.3,d),me(_,g,M,x,d)),c>=6&&d>50&&Ct.push({p:g,d:M,l:d,b:c*.55,v:c>=10.5?30:c>=8?14:9,e:!!f.oneway})}});for(let[l,f,m]of[[2,13,.92],[3,20,.55],[1,19,.34],[4,30,.3]]){let c=Math.floor(a/f);for(let x=0;x<c*c&&xt.n<r.baeume;x++){let y=Math.imul(x,7919)%(c*c),g=Math.abs(y),M=g%c,d=g/c|0,V=et(g*3+l),S=et(g*3+1+l);if(et(g*3+2+l)>m)continue;let B=(M+.15+V*.7)*f,C=(d+.15+S*.7)*f,p=(C/a*X|0)*X+(B/a*X|0);L[p]||H[p]!==l||xt.add(B,C,(l===2?1.05:.72)*(.75+V*.6),S)}}let Ft=w.n,ie=new Uint16Array(Ft*2),Fe=new Float32Array(Ft*3),Ve=new Float32Array(Ft*2),ke=new Int8Array(Ft*4),_e=new Uint8Array(Ft*4),z=w.a;for(let l=0;l<Ft;l++){let f=l*14;ie[l*2]=Math.min(65535,z[f+12]*20),ie[l*2+1]=Math.min(65535,z[f+13]*20),Fe.set([z[f],z[f+1],z[f+2]],l*3),ke.set([z[f+3]*127,z[f+4]*127,z[f+5]*127,0],l*4),_e.set([z[f+6],z[f+7],z[f+8],z[f+9]],l*4),Ve.set([z[f+10],z[f+11]],l*2)}return{wnd:ie,strasse:_.fertig(),gehweg:k.fertig(),pfuetze:P.fertig(),S:a,lat:u,pos:Fe,nor:ke,col:_e,uv:Ve,acker:E.fertig(),wasser:Z.fertig(),baum:xt.fertig(),lampe:bt.fertig(),wege:Ct}}self.onmessage=async e=>{let{id:t,url:n,z:s,x:r,y:i,q:o,weg:h}=e.data;try{let u=await fetch(n);if(u.status===404||u.status===204){self.postMessage({id:t,leer:!0});return}if(!u.ok)throw new Error(u.status);let a=Tn(await u.arrayBuffer(),s,r,i,o,h);self.postMessage({id:t,...a},[a.wnd.buffer,a.strasse.buffer,a.gehweg.buffer,a.pfuetze.buffer,a.pos.buffer,a.nor.buffer,a.col.buffer,a.uv.buffer,a.acker.buffer,a.wasser.buffer,a.baum.buffer,a.lampe.buffer])}catch(u){self.postMessage({id:t,fehler:String(u)})}};})();\n';var ou=(i,t,e,n=0)=>{let s=t/e*Math.PI*2+n;return[i*Math.cos(s),i*Math.sin(s)]},ai=(i,t,e,n,s=10)=>{for(let r=1;r<t.length-1;r++)i.tri([t[0][0],e,t[0][1]],[t[r][0],e,t[r][1]],[t[r+1][0],e,t[r+1][1]],n,s)};function Js(i,t,e,n,s,r){for(let a=0;a<t.length-1;a++){let o=t[a],c=t[a+1],l=e[a],h=e[a+1];i.quad([o[0],n,o[1]],[c[0],n,c[1]],[h[0],n,h[1]],[l[0],n,l[1]],r,10),i.quad([l[0],n,l[1]],[h[0],n,h[1]],[h[0],s,h[1]],[l[0],s,l[1]],8154483,10)}}function Ei(i,t,e,n,s=4){let r=t+n-e*.866,a=[[i+e/2,t]];for(let o=0;o<=s;o++){let c=o/s*Math.PI/3;a.push([i-e/2+e*Math.cos(c),r+e*Math.sin(c)])}for(let o=s-1;o>=0;o--){let c=o/s*Math.PI/3;a.push([i+e/2-e*Math.cos(c),r+e*Math.sin(c)])}return a.push([i-e/2,t]),a}var su=(i,t,e,n)=>Array.from({length:n+1},(s,r)=>[i+e*Math.cos(r/n*6.28319),t+e*Math.sin(r/n*6.28319)]),Zs=(i,t,e,n,s,r,a,o=8,c=12166557)=>Js(i,su(t,e,n,o),su(t,e,n-s,o),r,a,c),ns=(i,t,e,n,s,r,a=12166557)=>ai(i,[[t-n/2,e],[t+n/2,e],[t+n/2,e+s],[t-n/2,e+s]],r,a);function lu(i,t,e,n,s,r=12166557){i.rund(t,e,n,[[s*.18,0],[s*.22,s*.5],[s*.75,s*.85],[s*.2,s*1.15],[0,s*1.8]],r,4,10)}function an(i,t,e,n,s,r,a,o=10259338){let c=s/2;r&&i.rund(t,e,n,[[c*1.414,0],[c*1.414,r]],o,4,10,Math.PI/4),i.rund(t,e,n+r,[[c*1.75,0],[c*1.1,a*.12],[c*.22,a*.86],[c*.7,a*.9],[0,a]],12166557,4,10,Math.PI/4)}function is(i,t,e,n,s,r,a=!0){if(Js(i,[[t+n/2,e],[t,e+s],[t-n/2,e]],[[t+n/2-.09*n-.25,e],[t,e+s-.2*s-.4],[t-n/2+.09*n+.25,e]],r,r+.5,12166557),a){Zs(i,t,e+s*.3,n*.17,n*.045+.08,r+.1,r+.4,8);for(let o of[-1,1])for(let c of[.3,.6])i.spitze(t+o*n/2*(1-c),r+.25,e+s*c,.28,.9,12166557,4)}lu(i,t,r+.25,e+s-.2,Math.max(.7,n*.16))}function Ve(i,t,e,n,s,r,a=3,o={}){let c=o.r||.4,l=e+s-n*.866,h=Ei(t,e,n+c*2,s+c*1.6),u=Ei(t,e,n,s);ai(i,u,r-.06,o.glas||16757854,11),Js(i,h,u,r-.6,r-.05,12166557);for(let f=1;f<a;f++)ns(i,t-n/2+n*f/a,e,f*2===a?.34:.22,l-e+.12*n,r-.3);if(o.quer)for(let f of o.quer)ns(i,t,e+f,n,.35,r-.32);if(a>2){Zs(i,t,l+n*.36,n*.22,n*.055+.05,r-.34,r-.1,10);for(let f of[-1,1])Zs(i,t+f*n*.25,l+n*.02,n*.17,n*.045+.04,r-.3,r-.1,8)}else Zs(i,t,l+n*.34,n*.22,n*.07,r-.3,r-.1,8);o.giebel&&is(i,t,e+s-n*.45,n+c*2+.9,o.giebel,r-.9,o.fein!==!1)}function Xl(i,t,e,n,s,r,a){let o=n/r;for(let c=0;c<r;c++){let l=t-n/2+o*(c+.5);Js(i,Ei(l,e,o*.96,s,2),Ei(l,e,o*.62,s-o*.25,2),a-.22,a,12166557)}}function Ln(i,t,e,n,s,r=1.3){let a=e-t,o=Math.max(1,Math.round(a/1.1));i.box((t+e)/2,s,n+r-.25,a,.3,.25,12166557,10),i.box((t+e)/2,s,n-.45,a,.8,.5,12166557,10);for(let c=0;c<=o;c++)ns(i,t+a*c/o,n,.3,r-.2,s,12166557)}function ql(i,t,e,n,s,r){for(let o=0;o<4;o++){let c=e+(3-o)*1.1,l=n+(3-o)*.95;Js(i,Ei(t,0,c+1.1,l+.95),Ei(t,0,c,l),s-1.5+o*.38,s-1.1+o*.38,o%2?10259338:12166557)}let a=n-e*.866;ai(i,Ei(t,0,e,n),s-.05,9204840),ai(i,[[t-e/2,0],[t+e/2,0],[t+e/2,a],[t-e/2,a]],s-.1,5977136,0),ns(i,t,0,.5,a,s-.25),ns(i,t,a-.1,e,.5,s-.25);for(let o=0;o<5;o++)i.rund(t+(o-2)*e*.15,s-.25,a+.5,[[.28,0],[.2,1.5],[0,2]],12166557,5,10);for(let o of[-1,1])ai(i,[[t+o*e/4-.35,1],[t+o*e/4+.35,1],[t+o*e/4+.35,a-1],[t+o*e/4-.35,a-1]],s-.14,16757854,3);if(r){let o=e+6.4;ai(i,[[t+o/2,n*.72],[t,n*.72+r],[t-o/2,n*.72]],s-.01,10259338),is(i,t,n*.72,o,r,s-1.9)}}function es(i,t,e,n,s,r,a=.8,o=1.1){let l=h=>{let u=h/4;return[e+(s-e)*u,n+(r-n)*u,n+(r-n)*u-o-2.4*Math.pow(Math.abs(u-.42)/.58,2)]};for(let h=0;h<4;h++){let u=l(h),f=l(h+1),d=t-a/2,g=t+a/2;i.quad([g,u[0],u[2]],[g,f[0],f[2]],[g,f[0],f[1]],[g,u[0],u[1]],10259338,10),i.quad([d,f[0],f[2]],[d,u[0],u[2]],[d,u[0],u[1]],[d,f[0],f[1]],10259338,10),i.quad([d,u[0],u[1]],[g,u[0],u[1]],[g,f[0],f[1]],[d,f[0],f[1]],12166557,10),i.quad([g,u[0],u[2]],[d,u[0],u[2]],[d,f[0],f[2]],[g,f[0],f[2]],8154483,10)}}function oo(i,t,e,n,s){i.box(t,-e-1.7,0,2,4.6,12,10259338,10),i.box(t,-e-1.3,12,1.8,3.8,11,10259338,10),i.box(t,-e-.9,23,1.6,2.8,7,10259338,10),an(i,t,-e-2.9,23,1.1,2,6),an(i,t,-e-.9,30,1.7,3,9),n?(i.box(t,-n,19,1.5,2.2,17,10259338,10),an(i,t,-n,36,1.6,3,9.5),es(i,t,-e,27,-n,31),es(i,t,-e,21.5,-n,25),es(i,t,-n,35.5,-s,41.5),es(i,t,-n,28.5,-s,34)):(es(i,t,-e,28.5,-s,40.5),es(i,t,-e,21.5,-s,32.5))}function Gl(i,t,e,n){Ve(i,t,22.5,e*.74,21,n,4,{quer:[5.2],giebel:8.6}),Ln(i,t-e/2,t+e/2,45.4,n-.5),an(i,t-e/2,n-.5,43,.9,3.2,5.5)}var Wl=(i,t,e,n)=>{Ve(i,t,5,e*.6,13,n,4,{giebel:5.4}),Xl(i,t,.8,e*.66,3.4,4,n),Ln(i,t-e/2,t+e/2,20.4,n-.4)};function ru(i,t){i.at(-58,t,0,0,e=>{let s=[[0,22.5,3.2],[22.5,46,2.3],[46,69,1.5]];e.box(0,0,0,20,20,69,10259338,10);for(let d=0;d<4;d++)e.at(0,0,0,d*90,g=>{let v=d===2&&t<0||d===0&&t>0,m=d===3;s.forEach(([x,_,T],w)=>{if(v&&w<2)return;let E=[3,2.5,2][w];for(let S of[-10+E/2-.6,10-E/2+.6,0]){let p=S===0;p&&w===0&&m||(g.box(S,-10-T/2*(p?.7:1),x,p?E*.6:E,T*(p?.7:1),_-x-2,10259338,10),ns(g,S,x+2,.3,_-x-6,-10-T*(p?.7:1)-.03,8154483),is(g,S,_-5,(p?E*.6:E)+.3,4,-10-T*(p?.7:1)-.2,!1),an(g,S,-10-T*.55*(p?.7:1),_-2,p?1:1.5,1.5,p?7:9.5))}if(w===0&&m)ql(g,0,5,10.5,-10-.6,11),Ve(g,0,14.2,3.2,6.6,-10,2);else for(let S of[-4.4,4.4])Ve(g,S,x+(w?2.2:5),4.2,w?17.5:12.5,-10,w===2?2:3,{quer:w?[6]:void 0,giebel:6.2}),w||Xl(g,S,.8,5,3.6,4,-10);Ln(g,-10-.5,10+.5,_,-10-.7,1.4)}),g.at(-8.3,-8.3,69,0,x=>{x.rund(0,0,0,[[2.1,0],[1.9,17]],10259338,8,10,Math.PI/8);for(let _=0;_<4;_++)x.at(0,0,0,_*90,T=>{Ve(T,0,2,.9,12,-1.9,2,{r:.2,giebel:3,fein:!1}),an(T,-1.5,-1.5,8,.7,8,6)});x.rund(0,0,17,[[2.3,0],[1.6,1],[.2,13],[.6,13.6],[0,15]],12166557,8,10,Math.PI/8)})});let r=7.9,a=r/Math.cos(Math.PI/8),o=2*r*Math.tan(Math.PI/8);e.rund(0,0,69,[[a,0],[a,28.5],[a+.7,29],[a+.7,30],[a-.6,30.01],[0,30.02]],10259338,8,10,Math.PI/8);for(let d=0;d<8;d++)e.at(0,0,69,d*45,g=>{Ve(g,0,2,o*.6,23,-r,2,{quer:[7,13.5],giebel:9.5}),g.at(-o/2,-r,0,22.5,v=>{v.box(0,-.2,0,1.1,1.4,29,12166557,10),an(v,0,-.5,29,1,2,7.5)}),Ln(g,-o/2,o/2,30,-r-.5)});let c=99,l=53,h=7.5,u=9,f=d=>.55+(h-.55)*(1-d/l);for(let d=0;d<8;d++){let g=Math.PI/8;for(let v=0;v<u;v++){let m=F=>l*(1-Math.pow(1-F/u,1.35)),x=m(v),_=m(v+1),T=(F,G,q=0)=>{let z=ou(f(G)+q,F,8,g);return[z[0],z[1],c+G]},w=T(d,x),E=T(d+1,x),S=T(d+1,_),p=T(d,_),b=Math.hypot(w[0]-E[0],w[1]-E[1]),P=(.34+b*.035)/b,R=(.34+b*.03)/Math.hypot(S[0]-p[0],S[1]-p[1]),D=(F,G,q)=>F.map((z,Q)=>z+(G[Q]-z)*q),U=Math.min(.5,R);e.quad(w,D(w,E,P),D(p,S,U),p,12166557,10),e.quad(D(E,w,P),E,S,D(S,p,U),12166557,10);let I=Math.min(.3,.55/(_-x));if(e.quad(w,E,D(E,S,I),D(w,p,I),10259338,10),v<7){let F=(W,$)=>D(D(w,E,W),D(p,S,W),$),G=(Math.hypot(S[0]-p[0],S[1]-p[1])+b)/2,q=_-x,z=Math.min(G*.47,q*.45),Q=8;for(let W=0;W<Q;W++){let $=(ct,yt)=>F(.5+Math.cos(ct/Q*6.28319)*yt/G,.5+I/2+Math.sin(ct/Q*6.28319)*yt/q);e.quad($(W,z),$(W+1,z),$(W+1,z*.66),$(W,z*.66),12166557,10)}}for(let F of v<6?[0,.5]:[0]){let G=x+(_-x)*F,q=T(d,G,.1);e.spitze(q[0],q[1],q[2],.42,1.3,12166557,4)}}}e.rund(0,0,c+l,[[.6,0],[.5,1],[1.9,2],[.5,2.6],[1.2,3.5],[.3,4],[0,5.38]],12166557,8,10)})}function au(i,t){i.at(6.6,0,0,t,e=>{e.box(0,-30.5,0,31,17,20,10259338,10,9146260);for(let[s,r,a,o]of[[0,4.6,10.5,12],[-10.9,3.2,8.5,9],[10.9,3.2,8.5,9]])ql(e,s,r,a,-39-.5,o);for(let s of[-1,1])Ve(e,s*10.9,11,4,8,-39,3),Ln(e,s*11.5-4,s*11.5+4,20.4,-39-.4);Ve(e,0,22,9.6,23.5,-39,6,{quer:[6],r:.6}),Zs(e,0,41,1.1,.3,-39-.36,-39-.1,8),Ln(e,-7.6,7.6,20.4,-39-.6),Ln(e,-7.6,7.6,46.4,-39-.6),ai(e,[[-7.6,46],[7.6,46],[0,62.5]],-39,10259338),is(e,0,46.5,17,17.5,-39-.9),Ve(e,0,47.6,3.4,7.6,-39,2);for(let s of[-1,1])e.box(s*7.9,-40,0,2.6,4.4,24,10259338,10),e.box(s*7.9,-39-.6,24,2.3,3.2,24,10259338,10),an(e,s*7.9,-39-2.4,24,1.2,2,7),e.at(s*7.9,-39-.4,48,0,r=>{r.rund(0,0,0,[[1.7,0],[1.7,9]],10259338,8,10,Math.PI/8);for(let a=0;a<4;a++)Sg(r,a);r.rund(0,0,9,[[2,0],[1.3,1],[.15,11],[.5,11.5],[0,12.6]],12166557,8,10,Math.PI/8)}),e.box(s*15,-39-1.2,0,2.4,4.6,14,10259338,10),e.box(s*15,-39-.8,14,2,3.2,12,10259338,10),an(e,s*15,-39-.8,26,1.8,3,9),an(e,s*15,-39-2.7,14,1.1,2,6),e.at(0,0,0,s*90,r=>{for(let a of[-s*27.2,-s*35])Wl(r,a,7.4,-15.5);for(let a of[-s*11.3,-s*19.2,-s*27.2,-s*35])Gl(r,a,7.8,-7.6);for(let a of[-s*23.3,-s*31.1])oo(r,a,15.5,0,7.6)})})}var Sg=(i,t)=>i.at(0,0,0,t*90,e=>Ve(e,0,1,.8,6.5,-1.57,2,{r:.15}));function cu(i){i.at(0,-1,0,.9,t=>{t.box(-28,0,0,40,46,20,10259338,10,9146260),t.box(33.5,0,0,27,46,20,10259338,10,9146260),t.box(-5.5,0,0,105,15.2,46,10259338,10),t.box(6.6,0,0,15.2,78,46,10259338,10);for(let e of[-1,1])for(let[n,s]of[[-48,-9],[22,47]]){let r=[[n,23,20.1],[s,23,20.1],[s,7.6,23],[n,7.6,23]].map(a=>[a[0],a[1]*e,a[2]]);t.quad(...r,9146260,12)}t.dach(-9,0,46,112,15.4,15.5,9146260,10259338),t.at(6.6,0,46,90,e=>e.dach(0,0,0,77.6,15.4,15.5,9146260,10259338));for(let e=-46;e<46;e+=2)Math.abs(e-6.6)>4&&t.spitze(e,0,61.3,.35,1.5,16763213,4);for(let e=-36;e<37;e+=2)Math.abs(e)>4&&t.spitze(6.6,e,61.3,.35,1.5,16763213,4);for(let e of[0,1])t.at(0,0,0,e*180,n=>{let s=e?-1:1;for(let r=0;r<5;r++){let a=-44.3+r*7.72;Wl(n,s*a,7.72,-23),Gl(n,s*a,7.72,-7.6),r&&oo(n,s*(a-3.86),23,15.3,7.6)}for(let r=0;r<3;r++){let a=25+r*7.5;Wl(n,s*a,7.5,-23),Gl(n,s*a,7.5,-7.6),oo(n,s*(a+3.75),23,15.3,7.6)}});t.at(46.6,0,0,0,e=>{let s=25.714285714285715,r=7.6,a=2*r*Math.tan(s*Math.PI/360),o=(l,h)=>{let u=(-90+h*s)*Math.PI/180;return[l*Math.cos(u),l*Math.sin(u)]},c=r/Math.cos(s*Math.PI/360);for(let l=0;l<7;l++){let h=o(c,l),u=o(c,l+1);e.quad([...h,0],[...u,0],[...u,46],[...h,46],10259338,10);let f=o(c+.3,l),d=o(c+.3,l+1);e.tri([...f,46],[...d,46],[0,0,61.5],9146260,12);let g=o(18.5,l),v=o(18.5,l+1);e.quad([...g,0],[...v,0],[...v,20],[...g,20],10259338,10),e.quad([...g,20],[...v,20],[...u,23.5],[...h,23.5],9146260,12)}for(let l=0;l<7;l++)e.at(0,0,0,(l+.5)*s,h=>{Ve(h,0,22.5,a*.74,21,-r,2,{quer:[5.2],giebel:7.5}),Ln(h,-a/2,a/2,45.4,-r-.5),h.at(0,-17.4,0,0,u=>{u.rund(0,0,0,[[4.9,0],[4.9,19.4],[4.9+.4,19.8],[4.9+.4,20.6],[0,28]],10259338,8,10,Math.PI/8),u.rund(0,0,20.7,[[4.9+.1,0],[0,7.6]],9146260,8,12,Math.PI/8),lu(u,0,0,28,1.1,16763213);let d=4.9*Math.cos(Math.PI/8);for(let g of[-45,0,45])u.at(0,0,0,g,v=>{Ve(v,0,5,2.3,12.5,-d,2,{giebel:4.4,fein:!1}),Xl(v,0,.8,3,3.3,2,-d);for(let m of g===0?[-1,1]:[g/45])v.box(m*1.95,-d-.3,0,.9,1.5,19,10259338,10),an(v,m*1.95,-d-.4,19,.9,2,5.5)})})});for(let l=1;l<7;l++)e.at(0,0,0,l*s,h=>oo(h,0,18.4,13,c-.2));e.spitze(0,0,61,.6,1,16763213,6),e.box(0,0,61.5,.25,.25,5,16763213,3),e.box(0,0,64.2,.25,2.2,.3,16763213,3)}),au(t,0),au(t,180),ru(t,-16.6),ru(t,16.6),t.at(-67.4,0,0,270,e=>{e.box(0,5,0,13.6,10,48,10259338,10),ql(e,0,6.6,14,-.6,17),Ve(e,0,24.5,7.6,20,0,6,{quer:[5.5],r:.6,giebel:0}),Ln(e,-6.6,6.6,23,-.5),Ln(e,-6.6,6.6,47.6,-.5),ai(e,[[-6.6,48],[6.6,48],[0,63.5]],0,10259338),is(e,0,48,14,16.5,-.8),Ve(e,0,49.5,3.2,7,0,2)}),t.at(6.6,0,58,0,e=>{e.rund(0,0,0,[[3.4,0],[3.1,7],[3.6,7.4],[3.6,8],[.01,8]],9146260,8,12,Math.PI/8);for(let n=0;n<8;n++){let[s,r]=ou(2.7,n,8,Math.PI/8);e.box(s,r,8,.5,.5,9,9146260,10),an(e,s*1.15,r*1.15,15,.5,2,5),e.at(0,0,0,n*45,a=>is(a,0,16,2.4,4,-2.8,!1))}e.rund(0,0,8,[[1,0],[1,9]],16757854,8,3),e.rund(0,0,17,[[3,0],[2.4,1],[1.5,12],[.25,30],[.8,30.6],[.15,31.4],[.15,33]],9146260,8,12,Math.PI/8),e.rund(0,0,49.4,[[0,0],[.7,.6],[0,1.4]],16763213,6,3)})})}var hu=i=>[(i>>16&255)/255,(i>>8&255)/255,(i&255)/255];var Yl=class{constructor(){this.p=[],this.n=[],this.c=[],this.u=[],this.w=[],this.dx=0,this.dy=0,this.dz=0,this.a=0}at(t,e,n,s,r){let a=[this.dx,this.dy,this.dz,this.a],o=this.a*Math.PI/180;return this.dx+=t*Math.cos(o)-e*Math.sin(o),this.dy+=t*Math.sin(o)+e*Math.cos(o),this.dz+=n,this.a+=s,r(this),[this.dx,this.dy,this.dz,this.a]=a,this}tri(t,e,n,s,r=0,a,o,c,l){if(this.a!==this.aAlt){let O=this.a*Math.PI/180;this.aAlt=this.a,this.co=Math.cos(O),this.si=Math.sin(O)}let{co:h,si:u,dx:f,dy:d,dz:g,p:v,n:m,c:x,u:_,w:T}=this,w=f+t[0]*h-t[1]*u,E=d+t[0]*u+t[1]*h,S=g+t[2],p=f+e[0]*h-e[1]*u,b=d+e[0]*u+e[1]*h,P=g+e[2],R=f+n[0]*h-n[1]*u,D=d+n[0]*u+n[1]*h,U=g+n[2],I=p-w,F=b-E,G=P-S,q=R-w,z=D-E,Q=U-S,W=F*Q-G*z,$=G*q-I*Q,ct=I*z-F*q,yt=Math.hypot(W,$,ct);if(yt<1e-9)return;W/=yt,$/=yt,ct/=yt;let It=typeof s=="number"?hu(s):s,Z=l?l[0]*20:0,ft=l?l[1]*20:0;v.push(w,E,S,p,b,P,R,D,U),m.push(W,$,ct,W,$,ct,W,$,ct),x.push(It[0],It[1],It[2],r,It[0],It[1],It[2],r,It[0],It[1],It[2],r),a?_.push(a[0],a[1],o[0],o[1],c[0],c[1]):_.push(0,S,0,P,0,U),T.push(Z,ft,Z,ft,Z,ft)}quad(t,e,n,s,r,a,o=0,c=0){let l=[[0,0],[o,0],[o,c],[0,c]],h=a===1||a===2||a===6,u=h?[o,c]:void 0;this.tri(t,e,n,r,a,...h?[l[0],l[1],l[2],u]:[]),this.tri(t,n,s,r,a,...h?[l[0],l[2],l[3],u]:[])}box(t,e,n,s,r,a,o,c=0,l=o){let h=t-s/2,u=t+s/2,f=e-r/2,d=e+r/2,g=n+a;return this.quad([h,f,n],[u,f,n],[u,f,g],[h,f,g],o,c,s,a),this.quad([u,f,n],[u,d,n],[u,d,g],[u,f,g],o,c,r,a),this.quad([u,d,n],[h,d,n],[h,d,g],[u,d,g],o,c,s,a),this.quad([h,d,n],[h,f,n],[h,f,g],[h,d,g],o,c,r,a),this.quad([h,f,g],[u,f,g],[u,d,g],[h,d,g],l,0),this}dach(t,e,n,s,r,a,o,c=o,l=0){let h=t-s/2-l,u=t+s/2+l,f=e-r/2-l,d=e+r/2+l,g=n+a;return this.quad([h,f,n],[u,f,n],[u,e,g],[h,e,g],o,4),this.quad([u,d,n],[h,d,n],[h,e,g],[u,e,g],o,4),this.tri([u,f,n],[u,d,n],[u,e,g],c),this.tri([h,d,n],[h,f,n],[h,e,g],c),this}rund(t,e,n,s,r,a=16,o=0,c=0){for(let l=0;l<s.length-1;l++){let[h,u,f]=s[l],[d,g]=s[l+1];for(let v=0;v<a;v++){let m=v/a*Math.PI*2+c,x=(v+1)/a*Math.PI*2+c,_=(S,p,b)=>[t+S*Math.cos(p),e+S*Math.sin(p),n+b],T=2*Math.PI*Math.max(h,d)/a,w=f&&f.k!==void 0?f.k:o,E=f&&f.c!==void 0?f.c:r;this.quad(_(h,m,u),_(h,x,u),_(d,x,g),_(d,m,g),E,w,T,g-u)}}return this}spitze(t,e,n,s,r,a,o=8){return this.rund(t,e,n,[[s,0],[0,r]],a,o,0,Math.PI/o)}kuppel(t,e,n,s,r,a,o=18){let c=[];for(let l=0;l<=7;l++){let h=l/7*Math.PI/2;c.push([s*Math.cos(h),r*Math.sin(h)])}return this.rund(t,e,n,c,a,o)}turm(t,e,n,s,r,a,o,c,l=12,h=0){return this.rund(t,e,n,[[s,0],[s,r]],a,l,h),this.rund(t,e,n+r,[[s*1.18,0],[0,c]],o,l,4)}saeulen(t,e,n,s,r,a,o,c,l){for(let h=0;h<a;h++){let u=a>1?h/(a-1):0;this.rund(t+(n-t)*u,e+(s-e)*u,r,[[o,0],[o*.88,c]],l,8)}return this}fels(t,e,n,s,r,a,o,c,l=1,h=4,u=.55){let d=(v,m)=>1+.16*Math.sin(v*2.3+m*1.7+l)+.1*Math.sin(v*5.1+l*3+m),g=(v,m)=>{let x=m/h,_=(1-x*(1-u))*d(v%14,m),T=v%14/14*Math.PI*2;return[t+s*_*Math.cos(T),e+r*_*Math.sin(T),n+a*x]};for(let v=0;v<h;v++)for(let m=0;m<14;m++)this.quad(g(m,v),g(m+1,v),g(m+1,v+1),g(m,v+1),v%2?o:hu(o).map(x=>x*.9));for(let v=0;v<14;v++)this.tri(g(v,h),g(v+1,h),[t,e,n+a],c);return this}};function Ti(i,t){let{l:e,w:n,h:s,dach:r,wand:a,rf:o,t:c=[],quer:l=0,qx:h=e*.15,streben:u=0}=t;i.box(0,0,0,e,n,s*.55,a,0,o),i.box(0,0,0,e,n*.5,s,a),i.dach(0,0,s,e,n*.5,r,o,a);for(let f of[-1,1])for(let d=0;d<Math.round(e/9);d++){let g=-e/2+6+d*9;i.box(g,f*n*.252,s*.6,3,.5,s*.32,16761963,3),i.box(g,f*n*.502,s*.15,3,.5,s*.3,16761963,3)}if(l&&(i.box(h,0,0,n*.5,l,s,a),i.at(h,0,s,90,f=>f.dach(0,0,0,l,n*.5,r,o,a))),i.rund(e/2,0,0,[[n*.25,0],[n*.25,s]],a,10),i.rund(e/2,0,s,[[n*.25,0],[0,r]],o,10,4),i.rund(e/2,0,0,[[n*.46,0],[n*.46,s*.45],[n*.25,s*.58]],a,10),u)for(let f of[-1,1])for(let d=0;d<u;d++){let g=-e*.3+d*(e*.8/u);i.box(g,f*(n*.5+1),0,1.8,3,s*.72,a),i.spitze(g,f*(n*.5+1),s*.72,1.5,7,a,4),i.quad([g-.5,f*n*.5,s*.62],[g+.5,f*n*.5,s*.62],[g+.5,f*n*.25,s*.9],[g-.5,f*n*.25,s*.9],a),i.quad([g+.5,f*n*.5,s*.62],[g-.5,f*n*.5,s*.62],[g-.5,f*n*.25,s*.9],[g+.5,f*n*.25,s*.9],a)}c.forEach(f=>f(i))}function uu(i,t,e,n,s,r,a,o,c=o){i.box(t,e,0,n,n,s,o),i.rund(t,e,s,[[n*.5,0],[n*.44,r-s]],o,8,0,Math.PI/8),i.spitze(t,e,r,n*.46,a-r,c);for(let l of[-1,1])for(let h of[-1,1])i.box(t+l*n*.46,e+h*n*.46,0,n*.16,n*.16,s+3,o),i.spitze(t+l*n*.46,e+h*n*.46,s+3,n*.12,(r-s)*.75,o,4);for(let l=1;l<4;l++)for(let[h,u]of[[1,0],[-1,0],[0,1],[0,-1]])i.box(t+h*n*.5,e+u*n*.5,s*(l/4)-4,u?n*.28:.6,h?n*.28:.6,s*.17,16759134,3)}function fu(i,t,e,n,s,r=7){for(let a=0;a<r;a++){let o=t*(1-.35*a/r),c=t*(1-.35*(a+1)/r);i.rund(0,0,e*.84*a/r,[[o,0],[c,e*.84/r]],a%2?s:n,18)}i.rund(0,0,e*.84,[[t*.95,0],[t*.95,1],[t*.5,1]],3355460,18),i.rund(0,0,e*.84+1,[[t*.48,0],[t*.48,e*.08]],16773280,12,3),i.spitze(0,0,e*.92+1,t*.62,e*.08,n,12)}function lo(i,t,e,n,s=15328490){i.rund(0,0,0,e,13616844,20),n(i);let r=e[e.length-1][1],a=t-r;for(let o=0;o<6;o++)i.rund(0,0,r+a*o/6,[[2.2-o*.33,0],[2-o*.33,a/6]],o%2?16777215:16727130,8,o===5?3:0)}function co(i,t,e,n,s,r,a=1){i.box(0,0,0,t,e,n,s,a),i.dach(0,0,n,t,e,n*.4,r,s,.6)}function bg(i,t,e,n,s){let a=l=>[t+Math.sin(s*2.4)*1.3*l*l,e+Math.cos(s*2.4)*1.3*l*l];for(let l=0;l<7;l++){let[h,u]=a(l/7);i.rund(h,u,n*l/7,[[.42-.02*l,0],[.3-.015*l,n/7+.05]],l%2?11106901:9725512,7)}let[o,c]=a(1);for(let l=0;l<11;l++){let h=l/11*6.2832+s,u=Math.cos(h),f=Math.sin(h),d=[-f,u],g=null;for(let v=0;v<=5;v++){let m=v/5,x=4.4*m,_=n+1.3*Math.sin(m*2.2)-2.9*m*m,T=.62*Math.sin(Math.min(1,m*1.15+.12)*2.9),w=[o+u*x,c+f*x,_+.25],E=[o+u*x+d[0]*T,c+f*x+d[1]*T,_],S=[o+u*x-d[0]*T,c+f*x-d[1]*T,_];if(g){let p=l%2?4168282:5812321;i.quad(g[0],w,E,g[1],p),i.quad(g[0],w,S,g[2],p)}g=[w,E,S]}}}function wg(i,t,e,n,s,r){i.rund(t,e,n,[[s,0],[s*1.25,s*.5],[s*1.2,s],[s*.7,s*1.7],[s*.25,s*2.2],[s*.1,s*3.2],[0,s*4]],r,14)}function ss(i,t,e,n,s,r,a){let o=Math.hypot(n-t,s-e),c=Math.max(1,Math.round(o/3));for(let l=0;l<=c;l++)i.box(t+(n-t)*l/c,e+(s-e)*l/c,r,1.4,1.4,1.6,a)}var et={dom:9404294,sand:14858634,hell:15983564,rot:11882559,ziegel:12735805,kupfer:6273440,schiefer:4933219,weiss:16445930,fels:9207939,wald:4156239,gold:16763213,beton:13616844},Eg={koelnerDom:cu,brandenburgerTor(i){for(let t=0;t<6;t++){let e=-23.5+t*9.4;i.box(0,e,0,9.5,1.6,14,et.sand);for(let n of[-1,1])i.rund(n*5,e,0,[[1.1,0],[.9,14]],et.hell,10)}i.box(0,0,14,12.5,51,3.4,et.sand),i.box(0,0,17.4,11,30,3.6,et.sand),i.box(0,0,21,8,12,1.4,et.hell);for(let t of[-1,1])i.box(0,t*32,0,11,12,9,et.sand),i.dach(0,t*32,9,13,13,3,et.sand),i.saeulen(5.8,t*27,5.8,t*37,0,4,.7,9,et.hell);for(let t=0;t<4;t++){let e=-3+t*2;i.box(2.4,e,23.4,2.6,.8,1.3,et.kupfer),i.box(3.7,e,24.4,.7,.6,1.8,et.kupfer),i.box(1.5,e,22.4,.4,.5,1.1,et.kupfer),i.box(3.3,e,22.4,.4,.5,1.1,et.kupfer)}i.box(-1.6,0,22.4,2.2,2.6,1.6,et.kupfer),i.rund(-1.6,0,24,[[.8,0],[.5,2.4],[0,3.2]],et.kupfer,8),i.box(-1.6,0,26,.2,.2,4,et.gold),i.box(-1.6,0,29,.2,1.8,.9,et.gold)},fernsehturmBerlin(i){lo(i,368,[[16,0],[9,14],[7.5,60],[5,200],[4.5,250]],t=>{let e=[];for(let n=0;n<=12;n++){let s=-Math.PI/2+n/12*Math.PI;e.push([16*Math.cos(s)+.01,216+16*Math.sin(s),n===5||n===6?{c:16765562,k:3}:{c:n%2?14278632:12174290}])}t.rund(0,0,0,e,14278632,24)}),i.rund(0,0,0,[[34,0],[34,5],[12,9]],et.weiss,6,0)},reichstag(i){i.box(0,0,0,92,134,24,13482404,1);for(let e of[-1,1])for(let n of[-1,1])i.box(e*39,n*60,0,17,17,40,13482404,1);i.box(-48,0,0,10,34,20,13482404),i.saeulen(-54,-15,-54,15,3,6,1.4,17,et.hell),i.at(-50,0,21,90,e=>e.at(0,0,0,90,n=>n.dach(0,0,0,12,36,7,13482404))),i.box(0,0,24,42,42,3,10129301);let t=[];for(let e=0;e<=9;e++){let n=e/9*1.35;t.push([20*Math.cos(n),23*Math.sin(n),{c:e%2?12577279:16768924,k:3}])}i.rund(0,0,27,t,12577279,20)},siegessaeule(i){i.box(0,0,0,19,19,7,11889244),i.rund(0,0,7,[[7.5,0],[7.5,9],[8,9],[8,10],[3.4,10],[3,44],[4,46],[4,48]],et.sand,18),i.rund(0,0,55,[[1.6,0],[1.2,5],[.4,8],[.9,9],[0,10.5]],et.gold,10,3);for(let t of[-1,1])i.tri([0,0,60],[-.5,t*4.5,65],[0,0,64],et.gold,3),i.tri([0,0,64],[-.5,t*4.5,65],[0,0,60],et.gold,3)},elbphilharmonie(i){let t=[[-52,-34],[52,-20],[44,18],[-52,34]],e=(s,r,a,o)=>t.forEach((c,l)=>{let h=t[(l+1)%4],u=12,f=Math.hypot(h[0]-c[0],h[1]-c[1]);for(let d=0;d<u;d++){let g=x=>[c[0]+(h[0]-c[0])*x,c[1]+(h[1]-c[1])*x],v=g(d/u),m=g((d+1)/u);i.tri([...v,s],[...m,s],[...m,r(m,(d+1)/u)],a,o,[f*d/u,0],[f*(d+1)/u,0],[f*(d+1)/u,r(m,(d+1)/u)-s]),i.tri([...v,s],[...m,r(m,(d+1)/u)],[...v,r(v,d/u)],a,o,[f*d/u,0],[f*(d+1)/u,r(m,(d+1)/u)-s],[f*d/u,r(v,d/u)-s])}});e(0,()=>37,10242620,1),e(41,(s,r)=>76-s[0]*.32+7*Math.abs(Math.sin(r*Math.PI*2.5)),10474734,2),i.box(-8,0,37,78,40,4,16764807,3);let n=[-6,0,74];t.forEach((s,r)=>{let a=t[(r+1)%4];for(let o=0;o<12;o++){let c=l=>{let h=s[0]+(a[0]-s[0])*l,u=s[1]+(a[1]-s[1])*l;return[h,u,76-h*.32+7*Math.abs(Math.sin(l*Math.PI*2.5))]};i.tri(c(o/12),c((o+1)/12),n,16643327)}})},michel(i){i.box(18,0,0,52,44,22,11096127,1),i.box(18,0,0,30,52,22,11096127,1),i.rund(18,0,22,[[30,0],[26,9],[8,15],[0,16]],et.kupfer,4,0,Math.PI/4),i.box(-16,0,0,17,17,62,11096127),i.box(-16,0,62,15,15,14,4143950);for(let[t,e]of[[1,0],[-1,0],[0,1],[0,-1]])i.box(-16+t*8.6,e*8.6,50,e?8:.5,t?8:.5,8,et.gold,3);i.rund(-16,0,76,[[8,0],[5,5]],et.kupfer,12),i.saeulen(-20,0,-12,0,81,2,.9,18,et.hell),i.saeulen(-16,-4,-16,4,81,2,.9,18,et.hell),i.rund(-16,0,81,[[2.4,0],[2.4,18]],4143950,8),i.rund(-16,0,99,[[6,0],[5.4,5],[2,9],[1.6,14],[0,33]],et.kupfer,12)},holstentor(i){for(let t of[-1,1]){i.rund(0,t*11,0,[[6.6,0],[6.6,7,{c:3812145}],[6.6,7.8],[6.6,13,{c:3812145}],[6.6,13.8],[6.6,19]],10501939,22),i.rund(0,t*11,19,[[7.2,0],[0,17]],4866903,22,4),i.spitze(0,t*11,35,.4,4,et.gold,6);for(let e=0;e<3;e++)for(let n=0;n<9;n++){let s=Math.PI/2+(n+.5)/9*Math.PI;i.box(6.7*Math.cos(s),t*11+6.7*Math.sin(s),3+e*5.6,.9,.9,2.4,16759134,3)}}i.box(0,0,0,10,12,20,10501939);for(let t of[-1,1]){i.box(t*5.1,0,0,.4,4.6,6.5,16759134,3);for(let e=0;e<3;e++)i.box(t*5.1,(e-1)*3.4,10,.4,1.4,6,16759134,3)}i.at(0,0,20,90,t=>t.dach(0,0,0,12,10,9,4866903,10501939));for(let t=0;t<3;t++)i.box(-4.6,(t-1)*4.4,20,1.4,2.2,8-Math.abs(t-1)*2,10501939),i.spitze(-4.6,(t-1)*4.4,28-Math.abs(t-1)*2,.9,4,4866903,6)},marienkirche(i){Ti(i,{l:82,w:42,h:38,dach:14,wand:10766394,rf:et.kupfer,streben:7});for(let t of[-1,1]){i.box(-46,t*12,0,15,15,66,10766394);for(let e=1;e<5;e++)i.box(-53.7,t*12,e*13,.6,6,7,16759134,3);i.spitze(-46,t*12,66,9,59,et.kupfer,8)}i.spitze(5,0,50,3,26,et.kupfer)},laboe(i){i.fels(0,0,0,46,46,8,8228699,9413988,2,2,.8),i.at(0,0,8,0,t=>{let e=[[-9,-7,9,7],[-8,-6,8,6]],n=12;for(let s=0;s<n;s++){let r=s/n,a=72/n,o=5+3*Math.pow(r,2.2),c=12+7*Math.pow(r,2.4);t.box(-4*Math.pow(r,2),0,s*a,c,o*1.5,a+.01,s%2?10766650:11686975)}t.box(-5,0,72,19,12,3,8271919),t.box(-5,0,66,19.6,11,2,16761963,3)}),i.rund(-50,0,0,[[22,0],[22,4]],12165260,20)},westerhever(i){i.fels(0,0,0,52,40,4,9085786,10139752,3,1,.8),i.at(0,0,4,0,t=>{fu(t,4.6,41,14826309,16774382,7);for(let e of[-1,1])t.box(0,e*21,0,9,14,4,11029051,1),t.at(0,e*21,4,90,n=>n.dach(0,0,0,14,9,6,7158844,11029051,.6))})},arkona(i){i.fels(0,0,0,40,34,6,15919833,9416290,5,2,.9),i.at(-10,0,6,0,t=>fu(t,5,35,11880762,12933957,6)),i.at(12,6,6,0,t=>{t.box(0,0,0,9,9,15,10766394,1),t.box(0,0,15,6,6,4,16767370,3),t.spitze(0,0,19,4,3,3355460,8)})},kielRathaus(i){i.box(0,0,0,12.4,12.4,62,13209452,8);for(let n of[-1,1])for(let s of[-1,1])i.box(n*5.8,s*5.8,0,1.6,1.6,64,15123360);for(let n of[26,45,62])i.box(0,0,n,13.6,13.6,.9,15123360);for(let[n,s]of[[1,0],[-1,0],[0,1],[0,-1]]){for(let r=0;r<5;r++)i.box(n*6.25,s*6.25,29+r*3.2,s?.9:.2,n?.9:.2,2,16759134,3);i.at(n*6.35,s*6.35,54,0,r=>{for(let o=0;o<18;o++){let c=o/18*6.2832,l=(o+1)/18*6.2832,h=(u,f,d)=>n?[d*n,f*Math.cos(u),f*Math.sin(u)]:[f*Math.cos(u),d*s,f*Math.sin(u)];r.tri([0,0,0].map((u,f)=>f===(n?0:1)?.15*(n||s):0),h(c,3.5,.15),h(l,3.5,.15),16773327,3),r.quad(h(c,3.5,.3),h(l,3.5,.3),h(l,4.1,.3),h(c,4.1,.3),5913156)}let a=(o,c)=>{let l=[Math.cos(o),Math.sin(o)],h=[-l[1]*.18,l[0]*.18],u=(f,d)=>n?[.35*n,f,d]:[f,.35*s,d];r.quad(u(-h[0],-h[1]),u(h[0],h[1]),u(h[0]+l[0]*c,h[1]+l[1]*c),u(-h[0]+l[0]*c,-h[1]+l[1]*c),2758704)};a(1.1,2.2),a(2.5,3)})}for(let[n,s]of[[1,0],[-1,0],[0,1],[0,-1]])for(let r=0;r<4;r++)i.box(n*5.2+(s?-4.2+r*2.8:0),s*5.2+(n?-4.2+r*2.8:0),62.9,1,1,8,15123360);i.box(0,0,62.9,7,7,8,16756832,3),i.box(0,0,70.9,13.8,13.8,1.4,15123360),ss(i,-6,-6,6,-6,72.3,15123360),ss(i,-6,6,6,6,72.3,15123360),ss(i,-6,-6,-6,6,72.3,15123360),ss(i,6,-6,6,6,72.3,15123360),i.rund(0,0,72.3,[[6.6,0],[5.6,6],[4.4,7],[4.4,11]],et.kupfer,8,0,Math.PI/8),i.rund(0,0,83.3,[[4.9,0],[0,19]],et.kupfer,8,4,Math.PI/8),i.rund(0,0,101,[[.5,0],[.8,1],[.1,2],[.1,5]],et.gold,8,3)},kielNikolai(i){i.at(0,0,0,0,t=>{t.box(5,0,0,44,24,13,11098186,8),t.box(5,0,0,44,14,19,11098186,8),t.dach(5,0,19,44,15,12,et.kupfer,11098186,.4);for(let e of[-1,1]){for(let n=0;n<6;n++)t.box(-13+n*7,e*12.1,3,2,.3,8,16759134,3),t.box(-9.6+n*7,e*12.6,0,1.2,1.6,12,10243907);t.quad([-17,e*12.4,13],[27,e*12.4,13],[27,e*7,18],[-17,e*7,18],et.kupfer,4)}t.rund(27,0,0,[[7,0],[7,19],[0,29]],11098186,8),t.box(-23,0,0,12,12,42,11098186,8);for(let e=1;e<4;e++)for(let[n,s]of[[-1,0],[0,1],[0,-1]])t.box(-23+n*6.1,s*6.1,e*10+2,s?2.4:.3,n?2.4:.3,6,16759134,3);t.rund(-23,0,42,[[7,0],[5.4,5],[0,32]],et.kupfer,8,4,Math.PI/8),t.spitze(-23,0,74,.4,4,et.gold,6)})},werftkran(i){for(let n of[-52,52]){for(let s of[-9,9]){let r=n<0?1:.45;i.box(n,s,0,5*r,3*r,64,3117016)}i.box(n,0,1,6,24,3,16761405);for(let s=1;s<4;s++)i.box(n,0,s*16,2,18,1.4,3117016)}i.box(0,0,64,124,13,8,3117016),i.box(0,0,72,124,2,1.4,16777215);for(let n=0;n<9;n++)i.box(-56+n*14,0,64+9.4,.5,.5,1.4,16727130,3);for(let n of[-18,16]){i.box(n,0,59,9,15,5,16761405);for(let s of[-4,4])i.box(n,s,30,.3,.3,29,3813448);i.box(n,0,27,4,10,3,16761405)}for(let n of[-1,1])for(let s=0;s<20;s++)i.box(-57+s*6,n*6.6,67,2.4,.2,1.1,16773320,3)},faehre(i){let e=(n,s,r,a,o,c)=>{let l=f=>{let d=.86+.14*(f/14);return[[-a/2,-r/2*d],[a*.3,-r/2*d],[a*.44,-r*.3*d],[a/2*(c?.94+.06*f/14:1),0],[a*.44,r*.3*d],[a*.3,r/2*d],[-a/2,r/2*d]].map(g=>[...g,f])},h=l(n),u=l(s);h.forEach((f,d)=>{let g=(d+1)%7;i.quad(f,h[g],u[g],u[d],o)});for(let f=1;f<6;f++)i.tri(u[0],u[f],u[f+1],14272964)};e(-2,5,33,205,2834310,1),e(5,15,34,208,16512240,1);for(let n=0;n<6;n++){let s=168-n*9,r=-12-n*1.5;i.box(r,0,15+n*3.1,s,32-n*.8,3.1,16512240);for(let a of[-1,1])for(let o=0;o<s/3.4-1;o++)i.box(r-s/2+3+o*3.4,a*(16-n*.4+.05),15.9+n*3.1,1.8,.2,1.4,(o*7+n*5)%4?16765066:4933224,(o*7+n*5)%4?3:0)}for(let n of[-1,1]){for(let s=0;s<7;s++)i.box(-62+s*17,n*17,15.4,9,2,2.4,16747068);for(let s=0;s<46;s++)i.box(-92+s*3.6,n*17.1,10,1,.2,1,16765066,3)}i.box(60,0,30,13,30,4,16512240),i.box(66.6,0,31.3,.3,27,1.7,3956636),i.box(-46,0,33,20,12,11,2834310),i.box(-46,0,38,20.4,12.4,2.6,16732014),i.box(8,0,33,26,13,1.2,3524304,3),i.rund(40,0,33,[[.5,0],[.3,14]],16512240,6)},segler(i){for(let t=0;t<9;t++){let e=(t%3-1)*95+t*53%60-30,n=(Math.floor(t/3)-1)*120+t*37%70-35;i.at(e,n,0,t*23%60,s=>{let r=[16732042,16757052,16777215,3524304,16773596][t%5];for(let a of[-1,1])s.quad([-5,0,-.4],[5.6,0,.2],[5.6,0,1.6],[-5,a*1.7,1.3],16445674),s.quad([-5,a*1.7,1.3],[1,a*1.7,1.4],[5.6,0,1.6],[-5,0,1.3],14264440);s.box(.4,0,1,.18,.18,14,15260886),s.tri([.2,0,2.6],[-5,.9,2.8],[.2,0,14.6],r),s.tri([.7,0,2.2],[5.4,.5,1.8],[.6,0,12.6],16774892)})}},spiess(i){let t=[11033138,12742972,9389608,12084794];i.rund(0,0,-5,[[.3,0],[.3,12]],14275548,8);for(let e=0;e<9;e++){let n=1.6+1.5*Math.sin((e+1.4)/10*2.5),s=1.6+1.5*Math.sin((e+2.4)/10*2.5);i.rund((e%3-1)*.1,e%2*.12,-3.6+e*.95,[[n*.92,0],[n*1.08,.2],[s*1.05,.75],[s*.9,.95]],t[e%4],14,0,e)}i.rund(0,0,5,[[1.2,0],[1.5,.5],[.6,1.1],[0,1.3]],15249980,12),i.rund(0,0,6.3,[[.9,0],[1,.6],[0,1.3]],14828346,12),i.rund(0,0,-4.2,[[3.2,0],[3.2,.4],[0,.41]],14275548,20)},ladenfuss(i){i.rund(0,0,0,[[.45,0],[.3,28]],2759746,10),i.rund(0,0,0,[[6,0],[6,.3],[5.4,.3]],16727966,32,3),i.rund(0,0,0,[[5.4,0],[5.4,.25],[0,.26]],2759746,32);for(let t=0;t<3;t++)bg(i,7.6*Math.cos(t*2.1+.5),7.6*Math.sin(t*2.1+.5),8.5+t*1.3,t)},gluecksburg(i){i.rund(0,0,0,[[62,0],[62,.6]],5223369,28),i.box(0,0,.6,42,42,2,12167066);for(let t of[-1,0,1])i.box(t*11,0,2,10.6,32,15,et.weiss,1),i.at(t*11,0,17,90,e=>e.dach(0,0,0,32,10.6,9,et.ziegel,et.weiss));for(let t of[-1,1])for(let e of[-1,1])i.turm(t*17,e*17,2,4.6,19,et.weiss,5857402,11,8,1)},gottorf(i){i.rund(0,0,0,[[95,0],[95,.6]],5223369,28),i.at(0,0,.6,0,t=>{t.rund(0,0,0,[[78,0],[78,1]],9416800,24),co(t,110,17,18,et.weiss,7161424),t.at(-44,24,0,90,e=>co(e,50,16,16,et.weiss,7161424)),t.at(30,24,0,90,e=>co(e,50,16,16,et.weiss,7161424)),t.box(0,-4,0,13,13,34,et.weiss,1),t.rund(0,-4,34,[[7,0],[6,5],[3,7],[3,12],[4,12],[0,24]],5857402,8)})},langeAnna(i){i.fels(0,0,-2,15,12,49,13661276,9416290,2,9,.72),i.at(44,-52,0,0,t=>t.fels(0,0,-2,46,38,44,13134420,9420386,4,8,.9))},frauenkircheDD(i){i.rund(0,0,0,[[25,0],[25,26]],et.sand,8,1,Math.PI/8),i.rund(0,0,26,[[26,0],[26,1.6],[21,4]],et.hell,8,0,Math.PI/8);let t=[];for(let e=0;e<=8;e++){let n=e/8*1.32;t.push([17.5*Math.cos(n)+1.2,30*Math.sin(n)])}i.rund(0,0,28,[[19,0],[18.6,10]],et.sand,20),i.rund(0,0,38,t,et.hell,24),i.rund(0,0,67,[[5.4,0],[5,9,{c:16767370,k:3}],[5.4,11],[3,15],[1,18],[.3,24]],et.sand,10);for(let e=0;e<4;e++){let n=Math.PI/4+e*Math.PI/2,s=21*Math.cos(n),r=21*Math.sin(n);i.box(s,r,0,9,9,32,et.sand,1),i.rund(s,r,32,[[4,0],[3.8,9],[4.6,10],[2,14],[0,20]],et.hell,8)}i.rund(28,0,0,[[9,0],[9,20],[0,26]],et.sand,12)},semperoper(i){i.box(8,0,0,62,54,20,14728595,1),i.box(18,0,20,44,40,15,14728595),i.dach(18,0,35,46,42,9,et.kupfer,14728595),i.rund(-20,0,0,[[36,0],[36,9],[35,9.6],[35,18],[30,18.1],[30,25],[0,29]],14728595,30,1),i.box(-56,0,0,7,11,26,15190950),i.box(-59.6,0,9,.5,7,12,16759134,3),i.box(-56,0,26,5,6,5,et.kupfer)},frauenkircheM(i){Ti(i,{l:92,w:40,h:30,dach:22,wand:11555903,rf:12671550});for(let t of[-1,1]){i.box(-48,t*14,0,13,13,72,11555903);for(let e=1;e<5;e++)i.box(-54.7,t*14,e*14,.6,4,8,16759134,3);i.rund(-48,t*14,72,[[7,0],[6.4,10],[7.4,11],[7.2,15],[5.6,19],[2,22],[1.4,24],[0,27]],et.kupfer,14)}},olympiaturm(i){lo(i,291,[[8.2,0],[6,140],[5,215]],t=>t.rund(0,0,0,[[6,168],[14,174],[15,177,{c:16765562,k:3}],[15,181],[11,183],[13,186,{c:16765562,k:3}],[13,191],[6,196],[8,198],[8,206],[5,208]],13616844,24))},allianzArena(i){let e=s=>[129*Math.cos(s),113*Math.sin(s)],n=[[.9,0],[1,14],[1,32],[.93,46],[.84,50],[.52,46]];for(let s=0;s<n.length-1;s++)for(let r=0;r<48;r++){let a=r/48*Math.PI*2,o=(r+1)/48*Math.PI*2,[c,l]=n[s],[h,u]=n[s+1],f=(d,g,v)=>[e(g)[0]*d,e(g)[1]*d,v];i.quad(f(c,a,l),f(c,o,l),f(h,o,u),f(h,a,u),(s+r)%2?16730990:16748453,s<4?3:0),i.quad(f(.52,o,46),f(.52,a,46),f(.42,a,4),f(.42,o,4),r%2?9057094:11026520),i.tri(f(.42,a,4),f(.42,o,4),[0,0,4],6930539)}},neuschwanstein(i){i.fels(0,0,0,105,62,46,et.fels,7311194,2,5,.68),i.at(0,0,44,0,t=>{t.box(-26,0,0,58,19,34,et.weiss,1),t.dach(-26,0,34,58,19,14,5661060,et.weiss,.5),t.turm(-50,11,0,5,44,et.weiss,5661060,17,12,1),t.turm(-4,12,0,5.4,62,et.weiss,5661060,19,12),t.turm(-4,12,46,7,6,et.hell,5661060,3,12),t.turm(-54,-9,0,3.4,40,et.weiss,5661060,12),t.turm(0,-9,0,3.2,38,et.weiss,5661060,12),t.box(18,13,0,42,11,21,et.weiss,1),t.dach(18,13,21,42,11,8,5661060,et.weiss,.4),t.box(16,-14,0,36,8,14,et.weiss,1),t.dach(16,-14,14,36,8,6,5661060,et.weiss,.4),t.box(38,14,0,11,11,40,et.weiss,1),t.spitze(38,14,40,8,13,5661060,4),t.box(54,0,0,15,26,18,13132620,1),t.dach(54,0,18,15,26,8,5661060,13132620,.4);for(let e of[-1,1])t.turm(61,e*13,0,4,22,14251356,5661060,10);t.box(61.9,0,0,.6,5,8,16759134,3)})},zugspitze(i){let n=(s,r,a,o,c)=>i.at(s,r,0,0,l=>{l.fels(0,0,0,a,a*.8,o*.55,9275291,9275291,c,4,.5),l.fels(0,0,o*.55,a*.5,a*.4,o*.28,10854320,16774134,c+1,3,.5),l.fels(0,0,o*.83,a*.26,a*.21,o*.17,16774134,16774134,c+2,2,.12)});n(0,0,560,620,1),n(-520,-160,420,430,4),n(480,120,400,400,7),n(140,-420,380,330,9),i.at(0,0,612,0,s=>{s.box(0,0,0,5,5,34,et.gold,3),s.box(0,0,20,22,5,5,et.gold,3),s.box(-60,10,-40,60,26,18,15262446,2)})},ulm(i){Ti(i,{l:108,w:48,h:40,dach:16,wand:10521471,rf:9063490,streben:9}),uu(i,-62,0,27,70,102,161.5,10521471);for(let t of[-1,1])i.box(46,t*16,0,10,10,54,10521471),i.spitze(46,t*16,54,6.5,32,10521471)},frankfurt(i){i.at(0,0,0,20,t=>{for(let n=0;n<3;n++){let s=n*2*Math.PI/3,r=31*.62*Math.cos(s),a=31*.62*Math.sin(s);t.rund(r,a,0,[[17,0],[17,[259,235,222][n]]],15325652,12,2),t.rund(r,a,[259,235,222][n],[[17,0],[17,3],[0,4]],et.gold,12,3)}t.rund(0,0,0,[[24,0],[24,210]],12570845,3,2),t.box(20,0,259,1.6,1.6,41,16727130,3)}),i.at(-120,110,0,30,t=>{t.box(0,0,0,30,30,186,9418968,2),t.box(0,0,186,34,34,6,et.gold,3)}),i.at(95,130,0,10,t=>{t.rund(0,0,0,[[19,0],[19,200]],10276834,20,2),t.box(26,0,0,26,26,170,10992086,2),t.rund(0,0,200,[[20,0],[20,3],[3,4],[1,40]],15262446,20)}),i.at(-170,-60,0,12,t=>{for(let e of[-1,1])t.rund(e*24,0,0,[[20,0],[20,155]],8825036,4,2,.5*e)}),i.at(150,-50,0,0,t=>t.box(0,0,0,34,26,148,13477565,2))},messeturm(i){i.box(0,0,0,41,41,60,12083802,2),i.box(0,0,60,37,37,132,12083802,2),i.rund(0,0,192,[[19,0],[19,29]],11129832,24,2),i.rund(0,0,221,[[18,0],[0,36]],16761724,4,3,Math.PI/4)},voelkerschlacht(i){i.fels(0,0,0,62,62,12,7311194,8233061,1,2,.8),i.at(0,0,12,0,t=>{t.box(0,0,0,72,64,14,9206912),t.box(0,0,14,48,48,30,9930378);for(let e of[-1,1])for(let[n,s]of[[1,0],[0,1]])t.box(e*n*24.2,e*s*24.2,18,s?14:.8,n?14:.8,22,16759134,3);t.rund(0,0,44,[[22,0],[20,12],[21,13],[20,20],[12,27],[11,33],[13,34],[12,36],[0,37]],9206912,12);for(let e=0;e<12;e++){let n=e/12*Math.PI*2;t.box(20.5*Math.cos(n),20.5*Math.sin(n),44,4,4,14,11048859)}t.box(50,0,0,30,46,7,9206912)}),i.box(150,0,0,150,52,.8,5223369)},heidelberg(i){i.fels(0,0,0,92,62,26,7311194,8824422,3,3,.82),i.at(0,0,25,0,e=>{e.box(0,24,0,66,14,24,12872274,1);for(let n of[-1,1])e.at(n*15,24,24,90,s=>s.dach(0,0,0,14,16,12,7161424,12872274));e.box(38,2,0,14,42,22,12872274,1),e.box(-36,0,0,14,44,16,12872274,1),e.at(-36,0,16,90,n=>n.dach(0,0,0,44,14,8,7161424,12872274)),e.turm(42,28,0,8,36,12872274,5857402,12,8),e.rund(44,-24,0,[[11,0],[11,24]],12872274,10),e.rund(-38,-28,0,[[9,0],[9,20]],12872274,12),e.box(0,-28,0,11,11,40,12872274),e.rund(0,-28,40,[[6,0],[5,4],[2,7],[0,13]],5857402,8)})},hermann(i){i.fels(0,0,0,46,46,14,et.wald,5999197,5,3,.7),i.at(0,0,14,0,t=>{t.rund(0,0,0,[[10,0],[9,4],[6.5,5],[6.5,17],[8.6,19],[8.6,20]],et.sand,10),t.kuppel(0,0,20,7.5,6,et.sand,14);let e=et.kupfer;t.box(-1.3,0,26,1.8,2,8,e),t.box(1.5,0,26,1.8,2,8,e),t.rund(0,0,33,[[3.6,0],[2.2,4],[3,8],[1,10]],e,10),t.rund(0,0,43,[[1.2,0],[1.5,1.6],[0,3]],e,8),t.box(3.2,0,41,1.4,1.4,6.5,e),t.box(3.2,0,47.5,.6,.9,9,et.gold,3),t.box(-3.6,0,33,2.6,.8,7.5,e)})},portaNigra(i){for(let e of[-1,1])i.rund(8,e*13,0,[[5.5,0],[5.5,29]],7300200,16),i.box(0,e*13,0,16,11,29,7300200),i.box(0,e*13,29,17,12,1,8747646);i.box(0,0,0,15,16,22,7300200);for(let e of[-1,1])for(let n of[-7.7,7.7])i.box(n,e*3.6,0,.5,4,7,16759134,3);for(let e=0;e<2;e++)for(let n=0;n<4;n++)for(let s of[-7.7,7.7])i.box(s,-5.4+n*3.6,10+e*6,.5,1.8,3.6,16759134,3);for(let e of[-1,1])for(let n=0;n<3;n++)for(let s=0;s<4;s++){let r=-1.1+s*.73;i.box(8+5.5*Math.cos(r),e*13+5.5*Math.sin(r),9+n*6.4,.9,.9,3.4,16759134,3)}},bremen(i){i.box(0,0,0,41,24,15,11095616,1),i.at(0,0,15,0,t=>t.dach(0,0,0,43,26,16,et.kupfer,11095616)),i.box(0,-14,0,42,6,7,et.sand);for(let t=0;t<11;t++)i.box(-18+t*3.6,-17.1,.5,2.2,.4,4.6,16759134,3);for(let t of[-14,0,14]){let e=t?8:12,n=t?12:19;i.box(t,-12.4,15,e,2,n*.55,et.sand,1),i.at(t,-12.4,15+n*.55,0,s=>{s.tri([-e/2,-1,0],[e/2,-1,0],[0,-1,n*.45],et.sand),s.tri([e/2,1,0],[-e/2,1,0],[0,1,n*.45],et.sand)})}i.at(90,-3,0,38,t=>{Ti(t,{l:70,w:34,h:26,dach:12,wand:13281674,rf:et.kupfer});for(let e of[-1,1])t.box(-36,e*13,0,11,11,58,13281674),t.spitze(-36,e*13,58,7.8,40,et.kupfer,4)}),i.box(-14,-36,0,1.6,1.6,5,et.hell),i.rund(-14,-36,5,[[.9,0],[.6,4],[0,5.5]],et.hell,8)},wartburg(i){i.fels(0,0,0,92,42,40,7170656,7311448,6,4,.74),i.at(0,0,39,0,t=>{t.box(-30,4,0,40,14,20,et.sand,1),t.dach(-30,4,20,40,14,8,9063490,et.sand,.5),t.box(0,6,0,10,10,33,et.sand),ss(t,-4.5,1.5,4.5,1.5,33,et.sand),ss(t,-4.5,10.5,4.5,10.5,33,et.sand),t.box(0,6,36,.8,.8,8,et.gold,3),t.box(26,2,0,40,11,11,15325632,1),t.dach(26,2,11,40,11,9,9063490,8014652,.5),t.box(54,0,0,10,16,15,15325632,1),t.dach(54,0,15,10,16,8,9063490,8014652,.4),t.box(-56,0,0,9,9,22,et.sand),t.spitze(-56,0,22,6,5,9063490,4)})},hannover(i){i.box(0,0,0,120,60,26,et.hell,1),i.dach(0,0,26,120,60,14,6262662,et.hell);for(let t of[-52,52])i.box(t,0,0,20,68,30,et.hell,1),i.at(t,0,30,90,e=>e.dach(0,0,0,68,20,12,6262662,et.hell));i.box(0,-6,0,32,40,46,et.hell,1),i.rund(0,-6,46,[[15,0],[14,14,{k:1}],[15,15]],et.hell,16,1),i.kuppel(0,-6,61,14,22,6268308,20),i.rund(0,-6,81,[[3.6,0],[3.4,6],[4,7],[0,17]],et.gold,10,3),i.box(0,-90,0,190,70,.8,5223369)},schwerin(i){i.rund(0,0,0,[[100,0],[96,3]],8826207,24),i.at(0,0,3,0,t=>{for(let s=0;s<5;s++){let r=s/5*Math.PI*2+.3,a=30*Math.cos(r),o=30*Math.sin(r);t.at(a,o,0,r*180/Math.PI+90,l=>co(l,42,14,24,15785149,5661060));let c=r+Math.PI/5;t.turm(37*Math.cos(c),37*Math.sin(c),0,6,34+s%2*8,15785149,5661060,20,10,1),t.spitze(37*Math.cos(c),37*Math.sin(c),54+s%2*8,.6,6,et.gold,6)}t.box(-31,-9,0,16,16,42,15785149,1),wg(t,-31,-9,42,8,et.gold);for(let s of[-1,1])t.turm(-40,-9+s*9,0,3,44,15785149,5661060,14,8)})},nuernberg(i){i.fels(0,0,0,96,44,16,11569774,9742438,2,3,.86),i.at(0,0,15,0,t=>{t.rund(0,6,0,[[6,0],[6,34],[7,34],[7,37],[4,40],[4,44],[0,52]],13015670,16),t.box(-38,0,0,40,14,16,13674110,1),t.dach(-38,0,16,40,14,10,et.ziegel,13674110,.5),t.box(-62,2,0,12,12,26,13674110),t.dach(-62,2,26,12,12,8,et.ziegel,13674110,.4),t.box(44,0,0,50,16,14,13674110,1),t.dach(44,0,14,50,16,16,et.ziegel,13674110,.5),t.box(74,2,0,11,11,34,13015670),t.spitze(74,2,34,8,9,et.ziegel,4)})},fernsehturmS(i){lo(i,216,[[5.4,0],[3.6,60],[2.6,136],[2.4,160]],t=>t.rund(0,0,0,[[3,134],[6.5,138],[7,141,{c:16765562,k:3}],[7.5,144],[7.5,150,{c:10466505}],[7,152],[7,153],[2.4,154]],12172489,20))},rheinturm(i){lo(i,240,[[10,0],[6,40],[4.6,168],[4,192]],t=>{t.rund(0,0,0,[[4.6,158],[17,172],[18,174,{c:16765562,k:3}],[18,178],[13,184],[6,186]],14077140,24);for(let e=0;e<14;e++)t.box(-5.4,0,50+e*7,.8,1.6,3,16773808,3)})},aachen(i){i.rund(0,0,0,[[19,0],[19,16],[15,18]],11114127,16),i.rund(0,0,17,[[9.5,0],[9.5,14,{c:11114127}],[10.5,14],[8,21],[3,26],[2,30],[0,38]],7304328,8),i.box(28,0,0,24,14,33,11114127);for(let e=0;e<4;e++)for(let n of[-1,1])i.box(19+e*6,n*7.1,5,3,.5,24,16759134,3);i.rund(40,0,0,[[7,0],[7,33],[0,42]],11114127,8),i.dach(28,0,33,24,14,9,7304328,11114127),uu(i,-24,0,13,34,52,74,11114127,7304328)},speyer(i){Ti(i,{l:110,w:38,h:32,dach:9,wand:13603960,rf:et.kupfer,quer:56,qx:36});for(let t of[-56,46]){for(let e of[-1,1]){i.box(t,e*13,0,9,9,58,13603960),i.spitze(t,e*13,58,6.4,13,et.kupfer,4);for(let n=3;n<6;n++)i.box(t-4.7,e*13,n*9,.5,4,5,16759134,3)}i.rund(t+(t<0?0:-12),0,32,[[10,0],[10,14],[11,14],[0,27]],t<0?13603960:et.kupfer,8)}},zollverein(i){let e=(n,s,r)=>{let a=[s[0]-n[0],s[1]-n[1],s[2]-n[2]];for(let[o,c]of[[[r,0,0],[0,r,0]]]){let l=(h,u,f)=>[h[0]+o[0]*u+c[0]*f,h[1]+o[1]*u+c[1]*f,h[2]];i.quad(l(n,-1,-1),l(n,1,-1),l(s,1,-1),l(s,-1,-1),13649983),i.quad(l(n,1,-1),l(n,1,1),l(s,1,1),l(s,1,-1),13649983),i.quad(l(n,1,1),l(n,-1,1),l(s,-1,1),l(s,1,1),13649983),i.quad(l(n,-1,1),l(n,-1,-1),l(s,-1,-1),l(s,-1,1),13649983)}};for(let n of[-7,7])for(let s of[-1,1]){e([s*30,n*1.5,0],[s*4,n,52],1),e([s*5,n,0],[s*4,n,52],.8);for(let r=1;r<5;r++)e([s*(30-5*r),n*1.3,r*10],[s*5,n,r*10+6],.5)}for(let n=1;n<6;n++)i.box(0,0,n*9,11,15,.9,13649983);i.box(0,0,44,14,18,1.2,13649983),i.box(0,0,53,12,18,1,13649983);for(let n of[-5,5])i.at(0,n,49,0,s=>{for(let r=0;r<16;r++){let a=r/16*6.283,o=(r+1)/16*6.283;s.quad([4*Math.cos(a),0,4*Math.sin(a)],[4*Math.cos(o),0,4*Math.sin(o)],[3.2*Math.cos(o),0,3.2*Math.sin(o)],[3.2*Math.cos(a),0,3.2*Math.sin(a)],et.gold,3),s.quad([3.2*Math.cos(a),0,3.2*Math.sin(a)],[3.2*Math.cos(o),0,3.2*Math.sin(o)],[4*Math.cos(o),0,4*Math.sin(o)],[4*Math.cos(a),0,4*Math.sin(a)],et.gold,3)}});i.box(0,30,0,60,22,22,10242620,1),i.box(0,-28,0,40,18,15,10242620,1)},magdeburg(i){Ti(i,{l:100,w:42,h:34,dach:14,wand:12428175,rf:8214352,quer:54,qx:22});for(let t of[-1,1]){i.box(-54,t*13,0,13,13,74,12428175);for(let e=2;e<5;e++)i.box(-60.7,t*13,e*14,.5,5,8,16759134,3);i.spitze(-54,t*13,74,7.5,30,12428175)}i.box(-52,0,0,10,14,48,12428175)},erfurt(i){i.fels(0,0,0,92,58,12,11112312,9742438,4,2,.9),i.at(-8,-12,12,0,t=>{Ti(t,{l:64,w:30,h:26,dach:14,wand:13480079,rf:7170688}),t.box(4,0,0,20,18,44,13480079,1),t.spitze(4,0,44,8,25,7170688);for(let e of[-1,1])t.spitze(4,e*8,44,5,20,7170688)}),i.at(-50,32,12,0,t=>{t.box(0,0,0,52,22,18,13480079),t.dach(0,0,18,52,22,16,9063490,13480079);for(let e of[-1,0,1])t.box(-26,e*8,0,7,7,34,13480079),t.spitze(-26,e*8,34,5,24,7170688,4)});for(let t=0;t<8;t++)i.box(84+t*3,6,0,3,24,12-t*1.5,14864312)},sanssouci(i){for(let t=0;t<6;t++)i.box(0,-30-t*11,0,120-t*2,12,15-t*2.5,t%2?8365404:9681256);i.box(0,6,0,130,62,15,9681256),i.at(0,0,15,0,t=>{t.box(0,0,0,96,14,10,16765803,1),t.dach(0,0,10,96,14,3,7319196,16765803),t.rund(0,-5,0,[[9,0],[9,11]],16765803,18,1),t.kuppel(0,-5,11,9,8,et.kupfer),t.spitze(0,-5,18.5,1.2,4,et.gold,8);for(let e of[-1,1])t.rund(e*48,0,0,[[7,0],[7,10]],16765803,14,1),t.kuppel(e*48,0,10,7,4,7319196)}),i.rund(0,-112,0,[[19,0],[19,1],[17,1],[0,1.1]],5223369,24),i.rund(0,-112,1,[[1,0],[.2,22]],15268863,8,3)},hohenzollern(i){i.fels(0,0,0,190,160,110,et.wald,8362592,3,5,.42),i.at(0,0,108,0,t=>{t.rund(0,0,0,[[66,0],[64,10]],12428175,10),t.at(0,0,9,0,s=>{s.box(-22,14,0,40,13,24,14731688,1),s.dach(-22,14,24,40,13,10,5857402,14731688),s.box(20,16,0,34,12,20,14731688,1),s.dach(20,16,20,34,12,9,5857402,14731688);for(let[r,a,o]of[[-44,16,42],[-4,20,50],[40,14,38],[-44,-4,32]])s.turm(r,a,0,5,o,14731688,5857402,18,8,1);s.box(20,-22,0,26,11,16,14731688,1),s.dach(20,-22,16,26,11,10,5857402,14731688),s.spitze(8,-22,20,3,22,5857402),s.turm(-20,-26,0,4,24,14731688,5857402,12)})})},eltz(i){i.fels(0,0,0,62,42,34,8419180,7311448,7,4,.6),i.at(0,0,32,0,t=>{[[-14,6,15,13,32],[0,8,14,14,38],[14,5,14,13,34],[-10,-8,14,12,28],[9,-8,15,12,30]].forEach(([s,r,a,o,c],l)=>{t.box(s,r,0,a,o,c,15324082,1),t.at(s,r,c,l%2?90:0,h=>h.dach(0,0,0,l%2?o:a,l%2?a:o,11,5920364,10506047,.5));for(let h of[-1,1])t.turm(s+h*a*.42,r+(r>0?1:-1)*o*.5,c-8,1.9,11,15324082,5920364,7,8)})})},bastei(i){for(let t=0;t<9;t++)i.at((t-4)*24,Math.sin(t*2.1)*18,0,t*40,e=>e.fels(0,0,0,11+t%3*3,10,80+t*37%40,11770496,7311448,t,7,.6));for(let t=0;t<6;t++)i.box(-38+t*15,0,0,4,5,74,14069898);i.box(0,0,74,96,5,7,14069898)},voelklingen(i){for(let n=0;n<6;n++){i.rund(-60+n*24,0,0,[[8,0],[9,12],[6,30],[4,38]],10246728,12),i.rund(-60+n*24,0,38,[[2,0],[2,9]],16747082,8,3);for(let s=0;s<3;s++)i.rund(-66+n*24+s*6,20,0,[[3,0],[3,30]],9076616,10),i.kuppel(-66+n*24+s*6,20,30,3,3,9076616,10)}i.box(0,0,30,150,4,3,7301752),i.box(0,20,34,150,2,2,10246728);for(let n of[-80,-30,50,84])i.rund(n,36,0,[[3.6,0],[2.2,78]],11692629,12),i.rund(n,36,78,[[2.4,0],[2.4,2]],16727130,10,3);i.box(0,-30,0,130,20,15,10242620,1)}},Ai=[["koelnerDom","K\xF6lner Dom","K\xF6ln",50.94133,6.95813,1,0,-1,-2],["brandenburgerTor","Brandenburger Tor","Berlin",52.51627,13.37772,1,-6,0,0],["elbphilharmonie","Elbphilharmonie","Hamburg",53.54133,9.98413,1,25,-2,-9],["holstentor","Holstentor","L\xFCbeck",53.86622,10.67969,1,10,-2,-6],["neuschwanstein","Schloss Neuschwanstein","Schwangau",47.5576,10.7498,1,-25,-30,-15],["frauenkircheDD","Frauenkirche","Dresden",51.05194,13.74167,1,14,-5,1],["frauenkircheM","Frauenkirche","M\xFCnchen",48.13861,11.57361,1,0,-1,-1],["ulm","Ulmer M\xFCnster","Ulm",48.39861,9.9925,1,0,6,-11],["frankfurt","Skyline","Frankfurt am Main",50.1109,8.6742,1,0,12,37],["laboe","Marine-Ehrenmal","Laboe",54.41222,10.23028,1,0,34,-6],["westerhever","Leuchtturm Westerheversand","Westerhever",54.37333,8.64028,1,0,-23,4],["voelkerschlacht","V\xF6lkerschlachtdenkmal","Leipzig",51.31236,12.41322,1,225,4,-4],["zugspitze","Zugspitze","Garmisch-Partenkirchen",47.42111,10.98528,1,0,0,0],["wartburg","Wartburg","Eisenach",50.96611,10.30639,1,-95,3,-11],["schwerin","Schweriner Schloss","Schwerin",53.62417,11.41889,1,0,-18,32],["hannover","Neues Rathaus","Hannover",52.36747,9.73722,1,16,10,-26],["bremen","Rathaus und Dom","Bremen",53.07592,8.80749,1,44,44,18],["hermann","Hermannsdenkmal","Detmold",51.91167,8.83944,1,0,3,-2],["portaNigra","Porta Nigra","Trier",49.75972,6.64389,1,-62,-2,3],["heidelberg","Heidelberger Schloss","Heidelberg",49.41062,8.7153,1,-30,5,-10],["nuernberg","Kaiserburg","N\xFCrnberg",49.45778,11.07583,1,-11,10,25],["arkona","Kap Arkona","R\xFCgen",54.67944,13.4325,1,0,18,12],["langeAnna","Lange Anna","Helgoland",54.18861,7.87,1,0,0,0],["voelklingen","V\xF6lklinger H\xFCtte","V\xF6lklingen",49.25,6.845,1,-33,-70,-60],["hohenzollern","Burg Hohenzollern","Hechingen",48.32306,8.9675,1,0,-30,75],["magdeburg","Magdeburger Dom","Magdeburg",52.12472,11.63472,1,11,-5,0],["zollverein","Zeche Zollverein","Essen",51.48639,7.04361,2,0,0,0],["kielRathaus","Kieler Rathaus","Kiel",54.32244,10.13233,2,47,0,0],["kielNikolai","St.-Nikolai-Kirche","Kiel",54.3228,10.13995,3,0,23,0],["werftkran","Werftkran","Kiel",54.319,10.15237,3,-22,0,0],["gluecksburg","Schloss Gl\xFCcksburg","Gl\xFCcksburg",54.83194,9.54361,2,25,-8,2],["gottorf","Schloss Gottorf","Schleswig",54.51167,9.54139,2,-6,-2,-3],["bastei","Bastei","S\xE4chsische Schweiz",50.96194,14.07306,2,20,0,0],["eltz","Burg Eltz","Wierschem",50.205,7.33667,2,0,-5,5],["erfurt","Erfurter Dom","Erfurt",50.97583,11.02333,2,-12,0,0],["fernsehturmS","Fernsehturm","Stuttgart",48.75583,9.19028,2,0,-8,-8],["aachen","Aachener Dom","Aachen",50.77472,6.08389,2,0,-1,2],["speyer","Speyerer Dom","Speyer",49.31722,8.44222,2,4,10,0],["rheinturm","Rheinturm","D\xFCsseldorf",51.21778,6.76167,2,0,0,19],["sanssouci","Schloss Sanssouci","Potsdam",52.40417,13.03861,2,-4,-12,12],["fernsehturmBerlin","Fernsehturm","Berlin",52.52082,13.40942,3,0,0,0],["reichstag","Reichstag","Berlin",52.51862,13.37619,3,0,-6,-3],["siegessaeule","Siegess\xE4ule","Berlin",52.51454,13.35012,3,0,0,0],["michel","Michel","Hamburg",53.54839,9.97888,3,0,-9,2],["marienkirche","Marienkirche","L\xFCbeck",53.86784,10.68497,3,9,10,-5],["semperoper","Semperoper","Dresden",51.05444,13.73528,3,-123,-6,11],["olympiaturm","Olympiaturm","M\xFCnchen",48.17444,11.55361,3,0,8,-2],["allianzArena","Allianz Arena","M\xFCnchen",48.21878,11.62472,3,90,3,2],["messeturm","Messeturm","Frankfurt am Main",50.11222,8.65278,3,0,-4,22]].map(([i,t,e,n,s,r,a,o,c])=>({id:i,name:t,ort:e,stufe:r,rot:a,lat:n+c/111195,lon:s+o/(111195*Math.cos(n*Math.PI/180)),nurFern:i==="frankfurt"})),du=[["faehre",54.31771,10.13953,-46,"f1"],["faehre",54.31988,10.14152,-46,"f2"],["segler",54.3345,10.162,0,"s1"],["segler",54.346,10.17,40,"s2"],["segler",54.329,10.156,110,"s3"]].map(([i,t,e,n])=>({id:i,lat:t,lon:e,rot:n,name:"",ort:"",stufe:9,deko:!0}));function ho(i){let t=new Yl;return Eg[i](t),t}var pu=`
  uniform vec3 uSonne; uniform vec3 uCam; uniform float uNebel; uniform float uZeit; uniform sampler2D uSch; uniform mat4 uSchM; uniform vec2 uSchT;
  vec3 dunst(vec3 d){ float s=max(dot(normalize(vec3(d.xy,0.001)),normalize(vec3(uSonne.xy,0.))),0.); return mix(vec3(.90,.60,.68),vec3(1.,.72,.45),pow(s,2.5)); }
  float nebel(float d){ float t=max(d/uNebel-.42,0.); return 1.-exp(-t*t*.95); }
`,oi=pu+`
  float tiefe(vec2 u,float z){ return step(z,texture2D(uSch,u).r); }
  float schatten(vec3 p, vec3 n){ vec3 nn=dot(n,n)<.1?vec3(0.,0.,1.):n; float nl=max(dot(nn,uSonne),.08), cot=sqrt(1.-nl*nl)/nl; vec4 q=uSchM*vec4(p+n*uSchT.x,1.); vec3 c=q.xyz*.5+.5; vec2 r=abs(q.xy); float rand=smoothstep(.86,.98,max(r.x,r.y)); if(rand>=1.||c.z>=1.) return 1.; float z=c.z-uSchT.y*min(4.,.4+.65*cot), s=0.;
    float a=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5)*1.2; mat2 m=mat2(cos(a),-sin(a),sin(a),cos(a)); float w=uSchT.y*1.35;
    s+=tiefe(c.xy+m*vec2(.0,.0)*w,z); s+=tiefe(c.xy+m*vec2(.9,.2)*w,z); s+=tiefe(c.xy+m*vec2(-.7,.6)*w,z); s+=tiefe(c.xy+m*vec2(-.3,-.9)*w,z); s+=tiefe(c.xy+m*vec2(.5,-.6)*w,z); s+=tiefe(c.xy+m*vec2(.3,.8)*w,z); s+=tiefe(c.xy+m*vec2(-.9,-.2)*w,z);
    return mix(s/7.,1.,rand); }
  vec3 umgebung(vec3 n){ return mix(mix(vec3(.50,.41,.46),vec3(.66,.58,.80),n.z*.5+.5),vec3(.78,.56,.56),.25*max(dot(n.xy,normalize(uSonne.xy)),0.)); }
  vec3 beleuchte(vec3 c, vec3 n, float sch){ float s=max(dot(n,uSonne),0.)*sch; return c*(umgebung(n)+vec3(1.02,.70,.44)*s); }
  float h21(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
  float rausch(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y); }
  float kante(float a,float b,float x,float w){ return smoothstep(a-w,a+w,x)*(1.-smoothstep(b-w,b+w,x)); }
`,Ks=`
  attribute vec4 aNor; attribute vec4 aCol; attribute vec2 aUv; attribute vec2 aWand; uniform float uHoch;
  varying vec3 vN; varying vec3 vC; varying float vK; varying vec2 vU; varying vec3 vP; varying vec3 vL; varying vec2 vW;
  void main(){ vN=normalize(mat3(modelMatrix)*aNor.xyz); vC=aCol.rgb; vK=floor(aCol.a*255.+.5); vU=aUv; vW=aWand/20.; vL=position; vec3 p=position; p.z*=uHoch; vec4 w=modelMatrix*vec4(p,1.); vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,$s=`
  varying vec3 vN; varying vec3 vC; varying float vK; varying vec2 vU; varying vec3 vP; varying vec3 vL; varying vec2 vW; uniform float uFlut;
  ${oi}
  vec3 ziegel(vec3 c, vec2 u, float px){ float nah=1.-clamp(px*9.-.5,0.,1.); vec2 g=vec2(.26,.085), q=u/g; q.x+=.5*mod(floor(q.y),2.); vec2 f=fract(q), z=floor(q); float fuge=min(1.,step(f.x,.07)+step(f.y,.16)); vec3 s=c*(.84+.32*h21(z)); return mix(c,mix(s,c*1.25+.05,fuge*.55),nah); }
  void main(){
    vec3 n=normalize(vN), c=vC, e=vec3(0.); vec3 zurCam=uCam-vP; float d=length(zurCam); vec3 r=-zurCam/d; float sch=schatten(vP,n);
    bool fass=(vK>.5&&vK<2.5)||(vK>5.5&&vK<7.5); float glanz=0.; vec3 licht=vec3(0.);
    if(vK>5.5&&vK<6.5||vK>7.5&&vK<8.5){ vec2 u=vK>7.?vec2(dot(vL.xy,vec2(-n.y,n.x)),vL.z):vec2(vU.x-floor((vU.x+8.)/512.)*512.,vU.y); c=ziegel(c,u,fwidth(u.x)+fwidth(u.y)); }
    if(fass){
      float saat=floor((vU.x+8.)/512.); vec2 u=vec2(vU.x-saat*512.,vU.y); float L=max(vW.x,.1), Hh=max(vW.y,.1); bool glas=vK>1.5&&vK<2.5, halle=vK>6.5;
      float b1=h21(vec2(saat,3.)), b2=h21(vec2(saat,9.)), b3=h21(vec2(saat,17.)); float et=max(1.,floor((Hh-.2)/(glas?3.7:3.05))), fh=Hh/et, sp=max(1.,floor(L/(glas?1.5:halle?5.5:2.35+b1*.9))), cw=L/sp;
      vec2 q=vec2(u.x/cw,u.y/fh), z=floor(q), f=fract(q); vec2 m=vec2((f.x-.5)*cw,f.y*fh); float w=max(fwidth(u.x),fwidth(u.y)); float fern=clamp(w*1.7-.28,0.,1.);
      float zuf=h21(z+saat*7.31+floor(L*3.)), ein=step(glas?.48:.56,zuf); vec3 warm=mix(vec3(1.,.76,.42),zuf>.93?vec3(1.,.45,.75):zuf>.88?vec3(.45,.85,1.):vec3(1.,.62,.32),step(.8,zuf)); 
      vec3 spiegel=mix(vec3(.26,.24,.42),dunst(reflect(r,n)),.25+.75*pow(1.-max(dot(-r,n),0.),2.));
      float win=0., frei=step(1.7,L);
      if(glas){ win=kante(-.68,.68,m.x,w)*kante(.55,fh-.12,m.y,w); win=mix(win,.72,fern); ein*=.55; c=mix(c,c*.6,step(m.y,.5)*(1.-fern)); }
      else if(halle){ win=kante(-1.9,1.9,m.x,w)*kante(Hh-2.2,Hh-1.1,u.y,w)*(1.-fern); c*=1.-.07*step(.5,fract(u.x*1.4))*(1.-clamp(w*3.,0.,1.)); if(h21(vec2(z.x,saat))>.7){ float tor=kante(-1.7,1.7,m.x,w)*(1.-smoothstep(3.4-w,3.4+w,u.y)); c=mix(c,vec3(.50,.47,.56)*(.85+.15*step(.5,fract(u.y*2.2))),tor*(1.-fern)); } }
      else {
        bool erd=z.y<.5, laden=erd&&Hh>9.5&&b2>.38&&L>5.; float putz=rausch(u*vec2(.35,.5)+saat); if(vK<1.5) c*=.93+.12*putz;
        float sockel=1.-smoothstep(.45-w,.45+w,u.y); c=mix(c,c*.62,sockel*(1.-fern));
        float gesims=max(kante(Hh-.38,Hh-.08,u.y,w),(b3>.45&&Hh>7.)?kante(fh-.12,fh+.10,u.y,w):0.); c=mix(c,min(c*1.22+.06,1.),gesims*(1.-fern)*.8);
        if(laden){ // Schaufenster mit Markise und Leuchtschrift
          float g=floor(z.x/2.), fx=mod(q.x,2.)*cw-cw, lh=h21(vec2(g,saat+5.)); float auf=kante(-cw+.18,cw-.18,fx,w); float sf=auf*kante(.35,2.35,m.y,w); float spross=1.-step(abs(abs(fx)-cw*.45),.05); 
          vec3 mk=lh<.25?vec3(.95,.22,.50):lh<.5?vec3(.12,.66,.66):lh<.75?vec3(.96,.55,.20):vec3(.48,.28,.72); float mark=auf*kante(2.35,2.95,m.y,w); c=mix(c,mk*(lh>.4?mix(1.,1.35,step(.5,fract(u.x*1.1))):1.15),mark);
          win=mix(sf*spross,.5,fern); warm=mix(vec3(1.,.82,.55),mk*1.3+.25,.28)*(.75+.35*rausch(u*3.)); ein=step(.14,lh); licht+=mk*mark*.55*ein; }
        else {
          bool balk=Hh>9.5&&b1>.40&&z.y>.5&&mod(z.x+floor(b2*3.),3.)<1.&&L>7.; bool tuer=erd&&abs(z.x-floor(sp*b3))<.5&&L>4.5;
          float hb=balk?min(.85,cw*.36):.44+.16*b2, u0=balk||tuer?.12:.85, u1=min(fh-.35,tuer?2.25:2.38); 
          float rahmen=kante(-hb-.13,hb+.13,m.x,w)*kante(u0-.12,u1+.16,m.y,w); vec3 rf=b3>.5?vec3(.97,.92,.88):c*1.25+.04; c=mix(c,rf,rahmen*(1.-fern)*frei*.9);
          win=kante(-hb,hb,m.x,w)*kante(u0,u1,m.y,w); float kreuz=max(1.-smoothstep(.03,.03+w,abs(m.x)),1.-smoothstep(.03,.03+w,abs(m.y-(u1-.5)))); win*=1.-kreuz*.9*(1.-clamp(w*9.,0.,1.)); 
          float laibung=smoothstep(u1-.28,u1,m.y)*.55; 
          if(tuer){ c=mix(c,mix(vec3(.45,.20,.25),vec3(.16,.38,.42),step(.5,b1)),win*(1.-fern)*frei); win*=step(1.75,m.y); }
          if(vK<1.5&&b2>.72&&!balk&&!tuer){ float lad=kante(hb+.14,hb+.5,abs(m.x),w)*kante(u0,u1,m.y,w); c=mix(c,mix(vec3(.25,.48,.44),vec3(.62,.30,.28),b1),lad*(1.-fern)*frei); }
          win=mix(win,.25,fern)*frei; spiegel*=1.-laibung*(1.-fern); warm*=(1.-laibung*.5)*(.82+.3*step(0.,m.x));
          if(balk){ float gel=kante(-cw*.47,cw*.47,m.x,w)*kante(.0,1.02,m.y,w); float stab=max(step(.9,m.y/1.02),max(step(m.y,.14),step(.55,fract(m.x*6.5))*(1.-clamp(w*8.,0.,1.))+.45*clamp(w*8.,0.,1.))); vec3 gf=b2>.5?vec3(.90,.84,.82):vec3(.28,.22,.36); c=mix(c,mix(c*.55,gf,stab),gel*(1.-fern)); win*=1.-gel*stab; }
          if(Hh>9.5&&b1>.40&&mod(z.x+floor(b2*3.),3.)<1.&&L>7.&&z.y<et-1.5) c*=1.-.45*smoothstep(fh-.6,fh,m.y)*(1.-fern);
        }
      }
      c=beleuchte(c,n,sch); vec3 gl=mix(spiegel*(glas?.95:.60),warm*1.15,ein*(glas?.75:.95)); c=mix(c,gl,win); licht*=1.-fern*.5; c+=licht;
    } else if(vK>2.5&&vK<3.5){ c=vC*1.35; }
    else if(vK>3.5&&vK<4.5){ // Ziegel in Reihen, dazu Dachfenster
      vec2 t=normalize(vec2(-n.y,n.x)+1e-5); float a=dot(vL.xy,t), z=vL.z/max(.25,sqrt(1.-n.z*n.z)); float w=max(fwidth(a),fwidth(z)), nah=1.-clamp(w*4.5-.3,0.,1.); vec2 q=vec2(a/.34,z/.38); q.x+=.5*mod(floor(q.y),2.); vec2 f=fract(q);
      c*=mix(1.,(.72+.40*smoothstep(0.,.5,f.y))*(.88+.2*sin(f.x*3.1416))*(.90+.2*h21(floor(q))),nah); c*=.90+.18*rausch(vL.xy*.5); c=beleuchte(c,n,sch);
    } else if(vK>4.5&&vK<5.5){ float w=fwidth(vL.x)+fwidth(vL.y); c*=.94+.10*rausch(vL.xy*.09)+.05*(h21(floor(vL.xy*9.))-.5)*(1.-clamp(w*5.,0.,1.)); c*=1.-.10*(1.-clamp(w*6.,0.,1.))*step(fract(vL.x*.5),.04); c=beleuchte(c,n,sch); }
    else if(vK>9.5&&vK<10.5){ // Werkstein: Quader, dunkle Patina, Regenspuren
      vec2 u=vec2(dot(vL.xy,normalize(vec2(-n.y,n.x)+1e-5)),vL.z); float w=fwidth(u.x)+fwidth(u.y), nah=1.-clamp(w*2.6-.25,0.,1.); vec2 q=u/vec2(1.15,.56); q.x+=.5*mod(floor(q.y),2.); vec2 f=fract(q); float s=h21(floor(q));
      c*=.86*mix(1.,(.83+.30*s)*(1.-.24*max(step(f.x,.035),step(f.y,.07))),nah); c*=.70+.50*rausch(vec2(u.x*.9,u.y*.10))*(.7+.6*rausch(vL.xz*.13)); c=mix(c,c*vec3(.72,.74,.82),smoothstep(.52,.8,rausch(vL.xz*.07+vL.y*.05))*.7); c=beleuchte(c,n,sch); }
    else if(vK>10.5&&vK<11.5){ // Buntglas, innen beleuchtet
      vec2 u=vec2(dot(vL.xy,normalize(vec2(-n.y,n.x)+1e-5)),vL.z); float w=fwidth(u.x)+fwidth(u.y), nah=1.-clamp(w*1.9-.2,0.,1.); vec2 q=vec2(u.x/.62+u.y/.95,u.y/.95-u.x/.62); vec2 f=fract(q); float s=h21(floor(q));
      vec3 g=s<.34?vec3(1.,.66,.24):s<.52?vec3(.95,.24,.30):s<.72?vec3(.28,.42,.95):s<.84?vec3(.25,.72,.55):vec3(1.,.86,.55); float blei=max(step(f.x,.10),step(f.y,.08)); c=mix(vC*.92,mix(g,vC,.48)*(.85+.3*rausch(u*.8))*(1.-.7*blei),nah*.85); }
    else if(vK>11.5&&vK<12.5){ // Bleidach mit Stehfalzen
      vec2 t=normalize(vec2(-n.y,n.x)+1e-5); float a=dot(vL.xy,t), w=fwidth(a), nah=1.-clamp(w*1.8-.2,0.,1.); c*=.86+.26*rausch(vec2(a*.6,vL.z*.25)); c*=1.-.28*nah*step(fract(a/.9),.12); c*=1.-.16*nah*step(fract(vL.z/2.6+.5*mod(floor(a/.9),2.)),.05); c=beleuchte(c,n,sch); c+=dunst(reflect(r,n))*.10*sch; }
    else if(vK>8.5){ float saat=0.; vec2 m=vec2(vU.x-vW.x*.5,vU.y); float win=step(1.2,vW.x)*step(vW.x,1.8)*step(abs(m.x),.48)*step(.75,m.y)*step(m.y,vW.y-.25); c=beleuchte(c*.95,n,sch); c=mix(c,h21(floor(vL.xy*.5))>.5?vec3(1.,.72,.38):vec3(.36,.30,.48),win); }
    else c=beleuchte(c,n,sch);
    c+=uFlut*vC*vec3(1.,.62,.32)*(vK>9.5?.15:.42)*exp(-max(vL.z,0.)/22.)*(1.-max(n.z,0.));
    c*=mix(.66,1.,clamp(vL.z/4.,0.,1.));
    gl_FragColor=vec4(mix(c,dunst(r),nebel(d)),1.);
  }`,Qs=`
  uniform float uHoch;
  #ifdef BAUM
  attribute vec4 aBaum;
  #endif
  void main(){ vec3 p=position;
  #ifdef BAUM
  p=p*aBaum.z+vec3(aBaum.xy,0.);
  #endif
  p.z*=uHoch; gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(p,1.); }`,js="void main(){ gl_FragColor=vec4(1.); }",mu="varying vec3 vP; void main(){ vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",gu=`varying vec3 vP; ${oi} void main(){ float s=1.-schatten(vP,vec3(0.,0.,0.)); float d=length(uCam-vP); gl_FragColor=vec4(.10,.05,.25,s*.56*(1.-nebel(d))); }`,xu=`
  attribute vec4 aBaum; attribute vec3 aFarbe; varying vec3 vN; varying vec3 vC; varying vec3 vP; uniform float uHoch;
  void main(){ float w=aBaum.w*6.283; mat2 r=mat2(cos(w),-sin(w),sin(w),cos(w)); vN=normalize(vec3(r*normal.xy,normal.z)); vec3 p=position; p.xy=r*p.xy; p.z*=.85+.4*fract(aBaum.w*7.); p=p*aBaum.z*uHoch+vec3(aBaum.xy,0.); float f=fract(aBaum.w*13.); vC=aFarbe*mix(vec3(.78,.98,.86),f>.86?vec3(1.9,1.0,.55):vec3(1.25,1.06,.70),f); vec4 q=modelMatrix*vec4(p,1.); vP=q.xyz; gl_Position=projectionMatrix*viewMatrix*q; }`,_u=`varying vec3 vN; varying vec3 vC; varying vec3 vP; ${oi} void main(){ vec3 v=uCam-vP; float d=length(v); vec3 n=normalize(vN); float s=schatten(vP,n); vec3 c=beleuchte(vC,n,s); c+=vC*vec3(1.,.72,.25)*.35*pow(max(dot(v/d,-uSonne),0.),3.)*s; gl_FragColor=vec4(mix(c,dunst(-v/d),nebel(d)),1.); }`,Zl="uniform vec2 uVer; uniform float uMass; varying vec2 vW; varying vec3 vP; void main(){ vW=position.xy*uMass+uVer; vec4 w=modelMatrix*vec4(position.xy,0.,1.); vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",vu=`varying vec2 vW; varying vec3 vP; ${oi}
  vec2 h22(vec2 p){ p=mod(p,512.); vec3 a=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973)); a+=dot(a,a.yzx+33.33); return fract((a.xx+a.yz)*a.zy); }
  void main(){ vec2 g=vec2(210.,150.), q=vW/g, c=floor(q), f=fract(q); float d1=9.,d2=9.; vec2 id=c;
    for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){ vec2 o=vec2(float(i),float(j)), h=h22(c+o); vec2 r=o+.15+.7*h-f; float d=max(abs(r.x),abs(r.y))+.25*(abs(r.x)+abs(r.y)); if(d<d1){d2=d1;d1=d;id=c+o;} else if(d<d2) d2=d; }
    vec2 h=h22(id+17.); float a=h.y*3.1416, s=dot(vW,vec2(cos(a),sin(a)));
    vec3 k= h.x<.22?vec3(.93,.76,.27): h.x<.42?vec3(.86,.66,.38): h.x<.60?vec3(.50,.62,.27): h.x<.78?vec3(.38,.53,.29): h.x<.90?vec3(.62,.43,.34): vec3(.66,.70,.33);
    float w=fwidth(s/5.), rei=(.5+.5*sin(s/5.*6.2831))*(1.-clamp(w*1.8,0.,1.)); float w2=fwidth(s/24.), spur=smoothstep(.90,.96,fract(s/24.))*(1.-clamp(w2*3.,0.,1.));
    k*=.90+.17*rei; k=mix(k,k*.72,spur); k*=.92+.16*rausch(vW*.03); float rand=1.-smoothstep(.015,.045,d2-d1); k=mix(k,vec3(.25,.38,.22),rand*.8);
    k*=vec3(1.04,.86,.84); gl_FragColor=vec4(k,1.); }`,yu=`varying vec2 vW; varying vec3 vP; ${oi}
  uniform sampler2D uSpg; uniform float uSpgAn; uniform vec2 uBild;
  float n1(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); vec4 h=fract(sin(mod(vec4(i.x+i.y*57.,i.x+1.+i.y*57.,i.x+(i.y+1.)*57.,i.x+1.+(i.y+1.)*57.),6283.))*43758.5); return mix(mix(h.x,h.y,f.x),mix(h.z,h.w,f.x),f.y); }
  void main(){ vec3 v=uCam-vP; float d=length(v); vec3 r=v/d; vec2 p=mod(vW,4096.); float px=fwidth(p.x)+fwidth(p.y); float nah=1.-clamp(px/10.,0.,1.);
    float a=n1(p*.11+uZeit*.35)+n1(p*.27-uZeit*.5)*.5+n1(p*.9+uZeit*.9)*.18*(1.-clamp(px,0.,1.)), b=n1(p.yx*.13-uZeit*.3)+n1(p.yx*.31+uZeit*.45)*.5; vec3 n=normalize(vec3((a-.80)*.13*nah,(b-.75)*.13*nah,1.));
    vec3 refl=reflect(-r,n); refl.z=abs(refl.z); float fr=.30+.70*pow(1.-max(dot(n,r),0.),2.2); vec3 himmel=mix(dunst(refl),vec3(.46,.34,.72),smoothstep(0.,.75,refl.z)); himmel=mix(himmel,vec3(1.,.50,.56),.45*kante(.06,.30,refl.z,.06));
    vec3 tief=mix(vec3(.03,.30,.42),vec3(.05,.42,.50),rausch(p*.012)); 
    if(uSpgAn>.5){ vec2 u=gl_FragCoord.xy/uBild+n.xy*vec2(.05,.12); vec4 s=texture2D(uSpg,u); himmel=mix(himmel,s.rgb/max(s.a,.01)*.92,clamp(s.a,0.,1.)*.88); fr=max(fr,.62*clamp(s.a,0.,1.)); }
    vec3 c=mix(tief,himmel,clamp(fr,0.,1.)); c+=vec3(1.,.72,.42)*pow(max(dot(refl,uSonne),0.),160.)*1.6; c+=vec3(1.,.66,.42)*pow(max(dot(refl,uSonne),0.),14.)*.22; c+=vec3(1.,.85,.78)*smoothstep(1.30,1.5,a)*.16*nah; gl_FragColor=vec4(c,1.); }`,Jl="attribute vec4 aS; attribute float aE; varying vec4 vS; varying float vE; varying vec3 vP; varying vec2 vL; void main(){ vS=aS; vE=aE; vL=position.xy; vec4 w=modelMatrix*vec4(position.xy,0.,1.); vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",Kl=`varying vec4 vS; varying float vE; varying vec3 vP; varying vec2 vL; uniform float uGeh; ${oi}
  void main(){ vec3 v=uCam-vP; float d=length(v); vec3 r=v/d, c; float w=fwidth(vS.x)+.001, w2=fwidth(vL.x)+fwidth(vL.y), nah=1.-clamp(w2*1.6-.2,0.,1.);
    if(uGeh>.5){ vec2 q=vL/vec2(.9,.9), f=fract(q); c=vec3(.74,.66,.67)*(.93+.10*h21(floor(q))*nah)*(1.-.20*nah*max(step(f.x,.05),step(f.y,.05))); float bord=smoothstep(vS.z-2.55-w,vS.z-2.55+w,abs(vS.x))*(1.-smoothstep(vS.z-2.2-w,vS.z-2.2+w,abs(vS.x))); c=mix(c,vec3(.90,.84,.82),bord*.8); }
    else { float g=rausch(vL*.8)*.5+rausch(vL*7.)*.5*nah; c=vec3(.235,.205,.29)*(.86+.28*g); float nass=smoothstep(.42,.66,rausch(vL*.16)*.65+rausch(vL*.5)*.35); vec3 refl=reflect(-r,vec3(0.,0.,1.)); vec3 hi=mix(dunst(refl),vec3(.52,.36,.70),smoothstep(0.,.8,refl.z)); c=mix(c,hi,(.10+.42*nass)*(.30+.70*pow(1.-max(r.z,0.),2.)));
      float e=min(vS.y,vS.w-vS.y); if(vE<.5&&e>9.&&vS.z>3.7){ float m=(1.-smoothstep(.09,.09+w,abs(vS.x)))*step(.45,fract(vS.y/7.)); float rl=(vS.z>4.2?1.:0.)*(1.-smoothstep(.07,.07+w,abs(abs(vS.x)-vS.z+.35))); c=mix(c,vec3(.98,.90,.80),max(m,rl*.7)*(1.-clamp(w*1.3-.2,0.,1.))*.9); } }
    gl_FragColor=vec4(c,1.); }`,Mu="attribute vec3 aStrahl; varying vec3 vR; varying vec2 vS; void main(){ vR=aStrahl; vS=position.xy; gl_Position=vec4(position.xy,0.,1.); }",Su=`varying vec3 vR; varying vec2 vS; uniform float uUebersicht; ${oi}
  float fbm(vec2 p){ p=mod(p+300.,289.); float s=0.,a=.5; for(int i=0;i<5;i++){ s+=a*rausch(p); p=p*2.03+7.; a*=.5; } return s; }
  void main(){ vec3 r=normalize(vR); vec3 du=dunst(r);
    if(r.z<0.){ float d=uCam.z/max(-r.z,1e-4); gl_FragColor=vec4(du,nebel(d)*mix(1.,.9,uUebersicht)); return; }
    float y=r.z; vec3 c=mix(du,vec3(.98,.44,.56),smoothstep(0.,.11,y)); c=mix(c,vec3(.54,.27,.66),smoothstep(.07,.27,y)); c=mix(c,vec3(.14,.13,.42),smoothstep(.22,.62,y));
    float s=max(dot(r,uSonne),0.); c+=vec3(1.,.55,.25)*pow(s,7.)*.55; c=mix(c,vec3(1.,.95,.78)*1.3,smoothstep(.9975,.9985,s));
    vec2 w=r.xy/(y+.09)*.75; float f=fbm(w*vec2(1.1,2.)+uZeit*.004), f2=fbm((w+uSonne.xy*.12)*vec2(1.1,2.)+uZeit*.004); float wo=smoothstep(.44,.74,f); vec3 wf=mix(vec3(.66,.34,.62),vec3(1.,.66,.50),clamp(.5+(f-f2)*4.,0.,1.)); wf=mix(wf,vec3(1.,.86,.62),pow(s,2.)*.7); c=mix(c,wf,wo*.82*smoothstep(.0,.05,y)*(1.-smoothstep(.45,.9,y)));
    gl_FragColor=vec4(mix(du,c,smoothstep(0.,.03,y)*.9+.1),1.); }`,bu=`uniform float uPx; varying float vA; ${pu} void main(){ vec4 w=modelMatrix*vec4(position.xy,5.5,1.); float d=length(uCam-w.xyz); vA=1.-nebel(d); gl_Position=projectionMatrix*viewMatrix*w; gl_PointSize=clamp(uPx*6.5/d,1.5,40.); }`,wu="varying float vA; void main(){ float d=length(gl_PointCoord-.5)*2.; float a=exp(-d*d*5.)*.55+exp(-d*d*70.); if(d>1.) discard; gl_FragColor=vec4(vec3(1.,.72,.36)*a*vA,1.); }",Eu="attribute vec2 aQ; varying vec2 vQ; varying vec3 vP; void main(){ vQ=aQ; vec4 w=modelMatrix*vec4(position.xy,.05,1.); vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",Tu=`varying vec2 vQ; varying vec3 vP; ${oi} void main(){ float d=length(vQ); gl_FragColor=vec4(vec3(1.,.62,.28)*.42*pow(max(1.-d,0.),1.7)*(1.-nebel(length(uCam-vP))),1.); }`,$l="varying vec2 vQ; varying vec3 vP; void main(){ vQ=uv; vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",Au="varying vec2 vQ; uniform sampler2D uTex; void main(){ vec4 t=texture2D(uTex,vQ); if(t.a<.02) discard; gl_FragColor=vec4(t.rgb,t.a); }",Ru="varying vec2 vQ; uniform vec3 uF; uniform float uZeit; void main(){ float a=pow(1.-vQ.y,1.6)*(.85+.15*sin(uZeit*2.)); gl_FragColor=vec4(uF*a*.24,1.); }",Cu="varying vec2 vQ; void main(){ vQ=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }",Pu="varying vec2 vQ; uniform sampler2D uT; void main(){ vec3 c=texture2D(uT,vQ).rgb; float l=max(c.r,max(c.g,c.b)), s=l-min(c.r,min(c.g,c.b)); gl_FragColor=vec4(c*smoothstep(.90,1.0,l)*smoothstep(.16,.5,s),1.); }",Iu="varying vec2 vQ; uniform sampler2D uT; uniform vec2 uR; void main(){ vec3 c=texture2D(uT,vQ).rgb*.19; c+=(texture2D(uT,vQ+uR*1.4).rgb+texture2D(uT,vQ-uR*1.4).rgb)*.165; c+=(texture2D(uT,vQ+uR*3.3).rgb+texture2D(uT,vQ-uR*3.3).rgb)*.125; c+=(texture2D(uT,vQ+uR*5.2).rgb+texture2D(uT,vQ-uR*5.2).rgb)*.075; c+=(texture2D(uT,vQ+uR*7.1).rgb+texture2D(uT,vQ-uR*7.1).rgb)*.04; gl_FragColor=vec4(c,1.); }",Lu="varying vec2 vQ; uniform sampler2D uT; uniform sampler2D uB; void main(){ vec3 c=texture2D(uT,vQ).rgb; c=min(c+texture2D(uB,vQ).rgb*.70,1.); float l=dot(c,vec3(.3,.59,.11)); c=mix(vec3(l),c,1.10); c=mix(c,c*c*(3.-2.*c),.42); c+=mix(vec3(-.020,.004,.045),vec3(.035,.008,-.030),smoothstep(.15,.8,l)); vec2 q=vQ-.5; c*=1.-dot(q,q)*.42; gl_FragColor=vec4(c,1.); }";var er=4007501668e-2,ze=16384,ge=Math.PI/180,Ri=(i,t)=>[(i+180)/360,(1-Math.log(Math.tan(Math.PI/4+t*ge/2))/Math.PI)/2],tr=i=>1/(er*Math.cos(i*ge)),Du=new B(Math.sin(262*ge)*Math.cos(21*ge),Math.cos(262*ge)*Math.cos(21*ge),Math.sin(21*ge)).normalize(),uo=class{constructor(t,{mobil:e,ruhig:n}){this.map=t,this.mobil=e,this.ruhig=n,this.q=e?{kacheln:7,haeuser:2600,baeume:1100,lampen:260,autos:36,strassen:9e4,detail:!1}:{kacheln:18,haeuser:9e3,baeume:5e3,lampen:900,autos:140,strassen:4e5,detail:!0},this.kacheln=new Map,this.offen=new Map,this.warte=new Map,this.id=0,this.U={uSonne:{value:Du},uCam:{value:new B},uNebel:{value:1e6},uZeit:{value:0},uPx:{value:800},uUebersicht:{value:0},uSch:{value:null},uSchM:{value:new Qt},uSchT:{value:new Vt(1,.001)},uSpg:{value:null},uSpgAn:{value:0},uBild:{value:new Vt(1,1)}},this.stufe=e?1:2,this.schattenNeu=!0,this.boden=new sn,this.himmel=new sn,this.schatten=new sn,this.haupt=new sn,this.licht=new sn,this.wege=new sn,this.bodenSch=new sn;for(let c of[this.wege,this.bodenSch,this.boden,this.himmel,this.schatten,this.haupt,this.licht])c.matrixWorldAutoUpdate=!0;this.cam=new Oe,this.cam.matrixAutoUpdate=!1,this.ur=Ri(10.2,51.2),this.m0=tr(51.2);let s=(c,l,h={})=>new ke({vertexShader:c,fragmentShader:l,uniforms:{...this.U,...h.u||{}},side:Ze,...h.p||{},defines:h.d||{}});this.mat=s;let r={depthTest:!1,depthWrite:!1};this.mAcker=c=>s(Zl,vu,{u:c,p:r}),this.mWasser=c=>s(Zl,yu,{u:c,p:r}),this.mStr=s(Jl,Kl,{u:{uGeh:{value:0}},p:r}),this.mGeh=s(Jl,Kl,{u:{uGeh:{value:1}},p:r}),this.mPlus={transparent:!0,blending:da,blendSrc:Fs,blendDst:Fs,depthWrite:!1};let a=new re(new jn(2,2),s(mu,gu,{p:{transparent:!0,...r}}));a.frustumCulled=!1,this.bs=a,this.bodenSch.add(a),this.sonne=new Yi(-1,1,1,-1,0,1),this.sonne.up.set(0,0,1),this.himmelBau(),this.baumBau(),this.wahrzeichenBau(),this.autoBau();let o=URL.createObjectURL(new Blob([iu],{type:"text/javascript"}));this.arbeiter=[0,1].slice(0,e?1:2).map(()=>{let c=new Worker(o);return c.onmessage=l=>this.fertig(l.data),c.frei=!0,c})}himmelBau(){let t=new Me;t.setAttribute("position",new te(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),this.strahl=new te(new Float32Array(12),3),t.setAttribute("aStrahl",this.strahl),t.setIndex([0,1,2,0,2,3]);let e=new re(t,this.mat(Mu,Su,{p:{transparent:!0,depthTest:!1,depthWrite:!1}}));e.frustumCulled=!1,this.himmel.add(e)}baumBau(){let t=(o,c,l,h,u,f,d)=>{if(d){let v=o.attributes.position;for(let m=0;m<v.count;m++){let x=v.getX(m),_=v.getY(m),T=v.getZ(m),w=1+d*(Math.sin(x*2.1+_*1.3+l)+Math.sin(_*2.7+T*1.9+h)+Math.sin(T*3.1+x*2.3))/3;v.setXYZ(m,x*w,_*w,T*w)}}else o.rotateX(Math.PI/2);if(o.translate(l,h,u),o=o.index?o.toNonIndexed():o,!d||this.mobil)o.computeVertexNormals();else{let v=o.attributes.position,m=o.attributes.normal;o.computeVertexNormals();for(let x=0;x<v.count;x++){let _=new B(v.getX(x)-l,v.getY(x)-h,v.getZ(x)-u).normalize().multiplyScalar(1.1).add(new B().fromBufferAttribute(m,x)).normalize();m.setXYZ(x,_.x,_.y,_.z)}}let g=new Float32Array(o.attributes.position.count*3);for(let v=0;v<g.length;v++){let m=Math.min(1,Math.max(0,(o.attributes.position.getZ(v/3|0)-3)/7));g[v]=c[v%3]*(d?.58+.62*m:1)}return o.setAttribute("aFarbe",new te(g,3)),o},e=(o,c)=>new Is(o,c),n=[.3,.48,.26],s=[.38,.55,.28],r=this.mobil?[t(new _i(.35,.5,4,5,1,!0),[.42,.27,.25],0,0,2),t(e(3.5,1),n,0,0,6.2,0,.2)]:[t(new _i(.28,.48,5,6,1,!0),[.4,.27,.25],0,0,2.5),t(e(2.9,2),n,.3,.2,6.2,0,.24),t(e(2.1,1),s,-1.5,.9,7.5,0,.26),t(e(2,1),n,1.4,-1.1,7.7,0,.26),t(e(1.8,1),s,.1,.2,9.1,0,.26)],a=(o,c)=>{let l=new Float32Array(r.reduce((u,f)=>u+f.attributes[o].array.length,0)),h=0;return r.forEach(u=>{l.set(u.attributes[o].array,h),h+=u.attributes[o].array.length}),new te(l,c)};this.baumG={position:a("position",3),normal:a("normal",3),aFarbe:a("aFarbe",3)}}form(t){let e=new Me;e.setAttribute("position",new te(new Float32Array(t.p),3));let n=t.n.length/3,s=new Int8Array(n*4),r=new Uint8Array(n*4);for(let a=0;a<n;a++)s.set([t.n[a*3]*127,t.n[a*3+1]*127,t.n[a*3+2]*127,0],a*4),r.set([t.c[a*4]*255,t.c[a*4+1]*255,t.c[a*4+2]*255,t.c[a*4+3]],a*4);return e.setAttribute("aNor",new te(s,4,!0)),e.setAttribute("aCol",new te(r,4,!0)),e.setAttribute("aUv",new te(new Float32Array(t.u),2)),e.setAttribute("aWand",new te(new Float32Array(t.w||n*2),2)),e.computeBoundingSphere(),e.computeBoundingBox(),e}wahrzeichenBau(){let t={uHoch:{value:1},uFlut:{value:1}},e=this.mat(Ks,$s,{u:t}),n=this.mat(Qs,js,{u:{uHoch:{value:1}}});this.wz=[...Ai,...du].map(s=>{let r=this.form(ho(s.id)),a=r.boundingBox,o=new re(r,e),c=new re(r,n);o.rotation.z=c.rotation.z=-s.rot*ge,this.haupt.add(o),this.schatten.add(c);let[l,h]=Ri(s.lon,s.lat);return{...s,mx:l,my:h,k:o,t:c,bb:s.deko&&!s.raum||s.nurFern||s.id==="zugspitze"?null:[a.min.x-5,a.max.x+5,a.min.y-5,a.max.y+5],h:a.max.z,br:Math.max(a.max.x-a.min.x,a.max.y-a.min.y),s:0,ziel:0}})}autoBau(){let t={p:[],n:[],c:[],u:[]},e=new Qn(1,1,1).toNonIndexed(),n=e.attributes.position,s=e.attributes.normal,r=(l,h,u,f,d,g,v,m)=>{for(let x=0;x<n.count;x++)t.p.push(n.getX(x)*f+l,n.getY(x)*d+h,n.getZ(x)*g+u),t.n.push(s.getX(x),s.getY(x),s.getZ(x)),t.c.push(...v,m),t.u.push(0,9)};r(0,0,.75,4.6,1.9,.8,[1,1,1],0),r(-.3,0,1.45,2.5,1.65,.65,[.16,.13,.24],0);for(let l of[-1,1])r(2.3,l*.62,.8,.12,.42,.25,[1,.95,.7],3),r(-2.3,l*.62,.85,.12,.42,.22,[1,.12,.2],3);for(let l of[-1.5,1.5])for(let h of[-1,1])r(l,h*.85,.35,.7,.3,.7,[.1,.08,.14],0);let a=this.form(t);this.auto=new qe,this.haupt.add(this.auto);let o=[16727935,3135176,16761405,16249343,5917654,16742972,2761784],c={uHoch:{value:1},uFlut:{value:0}};this.autos=[];for(let l=0;l<this.q.autos;l++){let h=l<o.length?a.clone():this.autos[l%o.length].m.geometry;if(l<o.length){let f=new Jt().setHex(o[l],Zn),d=h.attributes.aCol.array;for(let g=0;g<36;g++)d.set([f.r*255,f.g*255,f.b*255],g*4)}this.autoMat=this.autoMat||this.mat(Ks,$s,{u:c});let u=new re(h,this.autoMat);u.visible=!1,this.auto.add(u),this.autos.push({m:u,w:null,s:0})}}setzeQuelle(t){this.vorlage=t,this.kachelWahl()}kachelWahl(){let t=this.map,e=t.getZoom();if(!this.vorlage)return;let n=new Map;if(e>=13.7){let s=t.getCenter(),r=t.getPitch()*ge,a=t.getBearing()*ge,[o,c]=Ri(s.lng,s.lat),l=t.getContainer().clientHeight,h=er*Math.cos(s.lat*ge)/(512*2**e),u=l*.42*Math.tan(r)*h/(er*Math.cos(s.lat*ge))*ze,f=o*ze,d=c*ze,g=f+Math.sin(a)*u,v=d-Math.cos(a)*u,m=[],x=4,_=t.getBounds(),[T,w]=Ri(_.getWest(),_.getNorth()),[E,S]=Ri(_.getEast(),_.getSouth());for(let p=Math.floor(g)-x;p<=g+x;p++)for(let b=Math.floor(v)-x;b<=v+x;b++){if(p+1<T*ze||p>E*ze||b+1<w*ze||b>S*ze)continue;let P=Math.hypot(Math.max(p-f,0,f-p-1),Math.max(b-d,0,d-b-1)),R=Math.hypot(p+.5-g,b+.5-v);m.push([P*1.5+R,p,b])}m.sort((p,b)=>p[0]-b[0]).slice(0,this.q.kacheln).forEach(([,p,b],P)=>n.set(p+"/"+b,[p,b,P]))}this.soll=n;for(let[s,r]of this.kacheln)!n.has(s)&&(this.kacheln.size>this.q.kacheln*1.6||e<13)&&this.weg(s,r);for(let[s,r]of this.kacheln)r.g.forEach(a=>{a.visible=n.has(s)||e>=13.7});this.warte=new Map([...n].filter(([s])=>!this.kacheln.has(s)&&!this.offen.has(s))),this.pumpe()}pumpe(){for(let t of this.arbeiter){if(!t.frei)continue;let e=this.warte.entries().next().value;if(!e)return;let[n,[s,r]]=e,a=1/ze,o=this.wz.filter(c=>c.bb&&Math.abs(c.mx*ze-s-.5)<.8&&Math.abs(c.my*ze-r-.5)<.8).map(c=>{let l=tr(c.lat);return{x:(c.mx-s*a)/l,y:((r+1)*a-c.my)/l,c:Math.cos(c.rot*ge),s:-Math.sin(c.rot*ge),b:c.bb}});this.warte.delete(n),t.frei=!1,t.key=n,this.offen.set(n,t),t.postMessage({id:n,url:this.vorlage.replace("{z}",14).replace("{x}",s).replace("{y}",r),z:14,x:s,y:r,q:this.q,weg:o})}}weg(t,e){e.g.forEach(n=>{n.parent.remove(n),n.geometry.dispose(),[this.mStr,this.mGeh,this.mPf,this.mL].includes(n.material)||n.material.dispose()}),this.schattenNeu=!0,this.kacheln.delete(t)}fertig(t){let e=this.offen.get(t.id);if(e&&(e.frei=!0,this.offen.delete(t.id)),t.fehler){this.fehler=(this.fehler||0)+1,this.pumpe();return}let[n,s]=t.id.split("/").map(Number),r={g:[],x:n,y:s,t0:performance.now(),wege:t.wege||[],f:1,hoch:{value:this.ruhig?1:.02}};if(!t.leer&&(!this.soll||this.soll.has(t.id))){let a=(v,m)=>(m.frustumCulled=m.geometry.boundingSphere!==null,m.matrixAutoUpdate=!0,m.userData.kachel=r,v.add(m),r.g.push(m),m);r.S=t.S;let o=new kn(new B(t.S/2,t.S/2,20),t.S*.76),c=Math.cos(51*ge),l=Math.cos(t.lat*ge),h=c/l,u=er*c/ze,f={uMass:{value:h},uVer:{value:new Vt(n%512*u,(ze-s)%512*u)}},d=(v,m,x,_,T,w=0)=>{let E=t[v];if(!E.length)return;let S=new Me,p=new Ms(E,m),b=0;for(let[R,D]of x)S.setAttribute(R,new Ss(p,D,b)),b+=D;S.boundingSphere=o;let P=a(_,new re(S,T));return P.renderOrder=w,P};d("acker",2,[["position",2]],this.boden,this.mAcker(f),0),r.wasser=!!d("wasser",2,[["position",2]],this.boden,this.mWasser(f),1);let g=[["position",2],["aS",4],["aE",1]];if(d("gehweg",7,g,this.wege,this.mGeh,0),d("strasse",7,g,this.wege,this.mStr,1),d("pfuetze",4,[["position",2],["aQ",2]],this.licht,this.mPf=this.mPf||this.mat(Eu,Tu,{p:this.mPlus}),0),t.pos.length){let v=new Me;v.setAttribute("position",new te(t.pos,3)),v.setAttribute("aNor",new te(t.nor,4,!0)),v.setAttribute("aCol",new te(t.col,4,!0)),v.setAttribute("aUv",new te(t.uv,2)),v.setAttribute("aWand",new te(t.wnd,2)),v.boundingSphere=o,a(this.haupt,new re(v,this.mat(Ks,$s,{u:{uHoch:r.hoch,uFlut:{value:0}}}))),a(this.schatten,new re(v,this.mat(Qs,js,{u:{uHoch:r.hoch}})))}if(t.baum.length){let v=new Ns;for(let m in this.baumG)v.setAttribute(m,this.baumG[m]);v.setAttribute("aBaum",new ws(t.baum,4)),v.instanceCount=t.baum.length/4,v.boundingSphere=o,a(this.haupt,new re(v,this.mat(xu,_u,{u:{uHoch:r.hoch}}))),a(this.schatten,new re(v,this.mat(Qs,js,{u:{uHoch:r.hoch},d:{BAUM:1}})))}if(t.lampe.length){let v=new Me;v.setAttribute("position",new te(t.lampe,2)),v.boundingSphere=o,a(this.licht,new Es(v,this.mL=this.mL||this.mat(bu,wu,{p:this.mPlus})))}}this.schattenNeu=!0,this.kacheln.set(t.id,r),this.pumpe(),this.map.triggerRepaint()}an(t){this.r||(this.r=new so({canvas:this.map.getCanvas(),context:t,antialias:!0}),this.r.autoClear=!1,this.r.outputColorSpace=Zn,this.gl=t)}vorbereiten(t){let e=this.map.getCenter();this.ur=Ri(e.lng,e.lat),this.m0=tr(e.lat);let n=this.m0,s=new Qt().fromArray(t.defaultProjectionData.mainMatrix).multiply(new Qt().makeTranslation(this.ur[0],this.ur[1],0)).multiply(new Qt().makeScale(n,-n,n));this.cam.projectionMatrix.copy(s);let r=this.cam.projectionMatrixInverse.copy(s).invert(),a=r.elements,o=this.U.uCam.value.set(a[8]/a[11],a[9]/a[11],a[10]/a[11]);[[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([_,T],w)=>{let E=new B(_,T,.5).applyMatrix4(r).sub(o),S=new B(0,0,.5).applyMatrix4(r).sub(o);E.divideScalar(S.length()),this.strahl.setXYZ(w,E.x,E.y,E.z)}),this.strahl.needsUpdate=!0;let c=this.map.getZoom(),l=this.map.getContainer().clientHeight,h=this.map.getContainer().clientWidth,u=o.length(),f=er*Math.cos(e.lat*ge)/(512*2**c);this.U.uNebel.value=u*(c<9?3.4:c<13?3:2.5),this.U.uUebersicht.value=c<9?1:0,this.U.uPx.value=l*1.5*(window.devicePixelRatio||1),this.U.uZeit.value=this.ruhig?0:performance.now()/1e3%1e3;let d=performance.now(),g=!1;for(let _ of this.kacheln.values()){if(!_.S)continue;let T=1/ze/n/_.S,w=(_.x/ze-this.ur[0])/n,E=-((_.y+1)/ze-this.ur[1])/n;_.px=w,_.py=E,_.s=T;for(let p of _.g)p.position.set(w,E,0),p.scale.setScalar(T);let S=this.ruhig?1:Math.min(1,(d-_.t0)/900);_.hoch.value=.02+.98*(1-(1-S)**3),S<1&&(g=!0)}let v=Math.max(.72,Math.min(1,h/900))*Math.min(72,Math.max(40,40+(c-5)*16)),m=[],x={portaNigra:.62,hohenzollern:.72,langeAnna:.7,voelklingen:.8,elbphilharmonie:.8,zugspitze:1.1,arkona:.85};for(let _ of this.wz){let T=n/tr(_.lat),w=(_.mx-this.ur[0])/n,E=-(_.my-this.ur[1])/n,S=Math.max(_.h,_.br*.62),p=v*f/S*(x[_.id]||1),b=c>12.6,P=new B(w,E,0).applyMatrix4(s),R=new ie(w,E,0,1).applyMatrix4(s).w>0,D=P.x*h/2,U=P.y*l/2,I=R&&!(_.nurFern&&c>14);if(!b&&!_.deko){(c<7.2&&_.stufe>1||c<9&&_.stufe>2)&&(I=!1);let q=v*.82;I&&m.some(z=>Math.hypot(z[0]-D,(z[1]-U)*1.1)<q)&&(I=!1),I&&m.push([D,U])}_.deko&&c<13.2&&(I=!1);let F=_.deko?1:Math.max(1,p);_.ziel=I?1:0,_.s+=(_.ziel-_.s)*(this.ruhig?1:.22),Math.abs(_.ziel-_.s)<.01?_.s=_.ziel:g=!0,_.zeigen=I;let G=F*_.s/T;for(let q of[_.k,_.t])q.visible=_.s>.02,q.position.set(w,E,0),q.scale.setScalar(Math.max(G,1e-6));_.oben=G*_.h}for(let _ of this.level||[]){let T=n/tr(_.lat),w=Math.max(1,f*62/30)/T;_.g.visible=_.licht.visible=c>11.5&&(!this.levelAn||this.levelAn.has(_.id));for(let E of[_.g,_.licht])E.position.set((_.mx-this.ur[0])/n,-(_.my-this.ur[1])/n,0),E.scale.setScalar(w);_.dreh.rotation.z=this.ruhig?0:d/1400,_.schild.rotation.z=-this.map.getBearing()*ge}this.autosFahren(c,d),this.wachse=g,this.zoom=c,this.sonneStellen(u,c);for(let _ of[this.boden,this.wege,this.schatten,this.haupt,this.licht])_.updateMatrixWorld();this.laeuft=g||!this.ruhig&&c>=14.4}autosFahren(t,e){let n=Math.min(.1,(e-(this.tAuto||e))/1e3);if(this.tAuto=e,this.auto.visible=t>=14.8&&!this.ruhig,!this.auto.visible)return;let s=[...this.kacheln.entries()].filter(([r,a])=>a.S&&a.wege.length&&this.soll&&this.soll.has(r)).sort((r,a)=>this.soll.get(r[0])[2]-this.soll.get(a[0])[2]).slice(0,4).map(r=>r[1]);if(s.length)for(let r of this.autos){if(!r.w||!s.includes(r.t)||r.s>r.w.l||r.s<0){r.t=s[Math.floor(Math.random()*Math.random()*s.length)];let T=1e9;for(let w=0;w<7;w++){let E=r.t.wege[Math.floor(Math.random()*r.t.wege.length)],S=E.p[E.p.length>>1],p=Math.hypot(r.t.px+S[0]*r.t.s,r.t.py+S[1]*r.t.s)*(E.b>3.5?.6:1);p<T&&(T=p,r.w=E)}r.r=r.w.e||Math.random()<.5?1:-1,r.s=r.neu?r.r>0?0:r.w.l:Math.random()*r.w.l,r.neu=!0,r.i=1}r.s+=r.r*r.w.v*n;let{p:a,d:o,b:c}=r.w,l=1;for(;l<o.length-1&&o[l]<r.s;)l++;let h=o[l]-o[l-1]||1,u=Math.min(1,Math.max(0,(r.s-o[l-1])/h)),f=a[l-1],d=a[l],g=(d[0]-f[0])/h*r.r,v=(d[1]-f[1])/h*r.r,m=r.w.e?0:c*.42,x=f[0]+(d[0]-f[0])*u+v*m,_=f[1]+(d[1]-f[1])*u-g*m;r.m.visible=!0,r.m.position.set(r.t.px+x*r.t.s,r.t.py+_*r.t.s,0),r.m.rotation.z=Math.atan2(v,g),r.m.scale.setScalar(r.t.s*1.5)}}sonneStellen(t,e){let n=Math.max(220,t*(e<13?2.2:1.9)),s=this.schS,r=this.map.getBearing()*ge,a=Math.min(n*.45,t*.7*Math.sin(this.map.getPitch()*ge)),o=this.ur[0]+Math.sin(r)*a*this.m0,c=this.ur[1]-Math.cos(r)*a*this.m0;(!s||this.schattenNeu||this.wachse||n/s.R>1.35||n/s.R<.7||Math.hypot(o-s.mx,c-s.my)/this.m0>s.R*.22)&&(this.schS={R:n,mx:o,my:c,m:this.m0,ur:[...this.ur]},this.schattenMalen=!0,this.schattenNeu=!1);let l=this.schS,h=this.sonne,u=new B((l.mx-l.ur[0])/l.m,-(l.my-l.ur[1])/l.m,0);this.schattenMalen&&(h.left=h.bottom=-l.R,h.right=h.top=l.R,h.near=0,h.far=l.R*6,h.position.copy(u).addScaledVector(Du,l.R*3),h.lookAt(u),h.updateProjectionMatrix(),h.updateMatrixWorld(!0),l.M=h.projectionMatrix.clone().multiply(h.matrixWorldInverse));let f=this.m0/l.m;this.U.uSchM.value.copy(l.M).multiply(new Qt().makeTranslation((this.ur[0]-l.ur[0])/l.m,-(this.ur[1]-l.ur[1])/l.m,0)).multiply(new Qt().makeScale(f,f,f));let d=this.mobil?1024:4096;this.U.uSchT.value.set(2*l.R/d,1/d*(this.mobil?.8:1.4)),this.bs.scale.set(l.R*2.4,l.R*2.4,1),this.bs.position.set((l.mx-this.ur[0])/this.m0,-(l.my-this.ur[1])/this.m0,0),this.bodenSch.updateMatrixWorld()}ziele(){let t=this.gl.drawingBufferWidth,e=this.gl.drawingBufferHeight;if(this.zw===t&&this.zh===e)return;if(this.zw=t,this.zh=e,this.U.uBild.value.set(t,e),this.r.setPixelRatio(1),this.r.setViewport(0,0,t,e),!this.schZ){let s=this.mobil?1024:4096;this.schZ=new Re(s,s,{minFilter:ee,magFilter:ee}),this.schZ.depthTexture=new gn(s,s,Ke),this.U.uSch.value=this.schZ.depthTexture}for(let s of["spg","b1","b2"])this[s]&&this[s].dispose();if(this.kopie&&this.kopie.dispose(),this.stufe<2)return;let n={minFilter:ye,magFilter:ye};if(this.spg=new Re(t>>1,e>>1,n),this.b1=new Re(t>>2,e>>2,{...n,depthBuffer:!1}),this.b2=this.b1.clone(),this.kopie=new Ts(t,e),this.kopie.minFilter=this.kopie.magFilter=ye,this.U.uSpg.value=this.spg.texture,!this.voll){let s=new Me;s.setAttribute("position",new te(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let r=a=>new ke({vertexShader:Cu,fragmentShader:a,uniforms:{uT:{value:null},uB:{value:null},uR:{value:new Vt}},depthTest:!1,depthWrite:!1});this.pHell=r(Pu),this.pWeich=r(Iu),this.pBild=r(Lu),this.vollM=new re(s,this.pHell),this.vollM.frustumCulled=!1,this.voll=new sn,this.voll.add(this.vollM)}}auf(t,e,n){let s=this.r;s.setRenderTarget(t),t&&!e.includes(this.voll)&&(s.setClearColor(0,0),s.clear(!0,!0,!1));for(let r of e)s.render(r,n)}zurueck(){this.r.setRenderTarget(null),this.r.setViewport(0,0,this.zw,this.zh),this.gl.bindFramebuffer(this.gl.FRAMEBUFFER,null),this.gl.viewport(0,0,this.zw,this.zh)}vorab(){this.r.resetState(),this.ziele();let t=this.U.uSch.value;this.schattenMalen&&(this.U.uSch.value=null,this.auf(this.schZ,[this.schatten],this.sonne),this.U.uSch.value=t,this.schattenMalen=!1);let e=this.stufe>=2&&this.zoom>=14&&[...this.kacheln.entries()].some(([n,s])=>s.wasser&&this.soll&&this.soll.has(n));if(this.U.uSpgAn.value=e?1:0,e){let n=this.cam.projectionMatrix.clone(),s=this.cam.projectionMatrixInverse.clone();this.cam.projectionMatrix.multiply(new Qt().makeScale(1,1,-1)),this.cam.projectionMatrixInverse.copy(this.cam.projectionMatrix).invert(),this.U.uSpg.value=null,this.auf(this.spg,[this.haupt,this.licht],this.cam),this.U.uSpg.value=this.spg.texture,this.cam.projectionMatrix.copy(n),this.cam.projectionMatrixInverse.copy(s)}this.zurueck(),this.r.resetState()}glanz(){if(this.stufe<2)return;let t=this.r;t.resetState(),this.zurueck(),t.copyFramebufferToTexture(this.kopie);let e=(r,a,o,c=0,l=0)=>{this.vollM.material=r,r.uniforms.uT.value=a,r.uniforms.uR.value.set(c,l),this.auf(o,[this.voll],this.cam)};e(this.pHell,this.kopie,this.b1);let n=1/this.b1.width,s=1/this.b1.height;e(this.pWeich,this.b1.texture,this.b2,n,0),e(this.pWeich,this.b2.texture,this.b1,0,s),e(this.pWeich,this.b1.texture,this.b2,n*2.3,0),e(this.pWeich,this.b2.texture,this.b1,0,s*2.3),this.zurueck(),this.pBild.uniforms.uB.value=this.b1.texture,e(this.pBild,this.kopie,null),t.resetState()}messen(){let t=performance.now(),e=t-(this.tM||t);if(this.tM=t,document.hidden||e>400||e<=0||this.offen.size||(this.mn=(this.mn||0)+1,this.ms=(this.ms||0)+e,this.mn<50))return;let n=this.ms/this.mn;this.mn=this.ms=0,n>(this.mobil?70:42)&&(this.stufe>1?(this.stufe=1,this.U.uSpgAn.value=0,this.zw=0):this.klein||(this.klein=!0,this.map.setPixelRatio(1),this.zw=0))}levelLaeden(t){let e={uHoch:{value:1},uFlut:{value:1}},n=this.mat(Ks,$s,{u:e}),s=this.mat(Qs,js,{u:{uHoch:{value:1}}}),r=this.form(ho("spiess")),a=this.form(ho("ladenfuss"));this.level=t.map(o=>{let c=new qe,l=new qe,h=new re(r,n),u=new qe;h.position.z=32.5,c.add(new re(a,n),h,u);let f=document.createElement("canvas");f.width=1024,f.height=400;let d=f.getContext("2d");d.fillStyle="rgba(24,10,44,.94)",d.beginPath(),d.roundRect(20,20,984,360,46),d.fill(),d.lineWidth=12;for(let[E,S]of[["#ff3f9e",34],["#ffd9ee",0]])d.strokeStyle=E,d.shadowColor="#ff3f9e",d.shadowBlur=S,d.lineWidth=S?14:5,d.stroke();d.textAlign="center",d.textBaseline="middle",d.font="150px Anton,Impact,sans-serif",d.shadowColor="#ff9a3c",d.shadowBlur=30,d.fillStyle="#ffd27a",d.fillText(o.boss.replace(" der Serie","").toUpperCase(),512,135,900),d.shadowColor="#28e0d8",d.fillStyle="#c9fffb";let g=104;do d.font=g+"px Anton,Impact,sans-serif",g-=4;while(d.measureText(o.name).width>890&&g>40);d.fillText(o.name,512,285);let v=new Rs(f);v.anisotropy=4;let m=new re(new jn(23,9),new ke({vertexShader:$l,fragmentShader:Au,uniforms:{uTex:{value:v}},side:Ze,transparent:!0}));m.rotation.x=Math.PI/2,m.position.set(0,-1.3,21),u.add(m);let x=new re(new _i(5,3.2,120,20,1,!0),this.mStrahl=this.mStrahl||this.mat($l,Ru,{u:{uF:{value:new B(1,.22,.62)}},p:this.mPlus}));x.rotation.x=Math.PI/2,x.position.z=60,l.add(x);let _=new qe;this.haupt.add(c),this.licht.add(l);let[T,w]=Ri(o.lon,o.lat);return c.traverse(E=>{E.frustumCulled=!1}),{id:o.id,lat:o.lat,mx:T,my:w,g:c,licht:l,dreh:h,schild:u}}),this.map.triggerRepaint()}male(t){this.r.resetState(),this.r.setViewport(0,0,this.zw,this.zh);for(let e of t)this.r.render(e,this.cam);this.r.resetState()}ebenen(){let t=this;return{boden:{id:"3d-boden",type:"custom",renderingMode:"2d",onAdd(e,n){t.an(n)},prerender(e,n){!n||!n.defaultProjectionData||(t.vorbereiten(n),t.vorab(),t.bereit=!0)},render(e,n){t.bereit||(t.vorbereiten(n),t.vorab()),t.bereit=!1,t.male([t.boden])}},himmel:{id:"3d-himmel",type:"custom",renderingMode:"2d",onAdd(e,n){t.an(n)},render(){t.male([t.wege,t.bodenSch,t.himmel])}},haupt:{id:"3d-haupt",type:"custom",renderingMode:"3d",onAdd(e,n){t.an(n)},render(){t.male([t.haupt,t.licht]),t.glanz(),t.messen(),t.laeuft&&!document.hidden&&!t.pause&&(t.mobil?t.takt||(t.takt=setTimeout(()=>{t.takt=0,t.map.triggerRepaint()},33)):t.map.triggerRepaint())}}}}};var Nu="https://tiles.openfreemap.org",Te=(...i)=>["interpolate",["linear"],["zoom"],...i],rs=(...i)=>["interpolate",["exponential",1.6],["zoom"],...i],fo=["Noto Sans Bold"],Ci=i=>["==",["get","class"],i],vn=(...i)=>["in",["get","class"],["literal",i]],po=["!=",["get","brunnel"],"tunnel"],Uu=["coalesce",["get","name:de"],["get","name"]];function Fu(i,t){let n=(a,o,c,l,h={})=>({id:a,type:"line",source:"osm","source-layer":"transportation",minzoom:h.min||5,maxzoom:h.max||24,filter:["all",vn(...o),po],layout:{"line-cap":"round","line-join":"round"},paint:{"line-color":c,"line-width":h.m?["interpolate",["exponential",2],["zoom"],...l.slice(0,-4),14,h.m*.36,19,h.m*11.5]:rs(...l),...h.paint||{}}}),s=(a,o,c,l,h={})=>({id:a,type:"fill",source:"osm","source-layer":o,...c?{filter:c}:{},...h.min?{minzoom:h.min}:{},paint:{"fill-color":l,"fill-antialias":!1,...h.paint||{}}}),r=(a,o,c,l,h,u={})=>({id:a,type:"symbol",source:"osm","source-layer":"place",minzoom:c,maxzoom:l,filter:o,layout:{"text-field":Uu,"text-font":fo,"text-size":Te(...h),"text-max-width":8,"text-padding":6,"symbol-sort-key":["coalesce",["get","rank"],20],...u.layout||{}},paint:{"text-color":"#fff6ec","text-halo-color":"rgba(58,22,84,.85)","text-halo-width":1.6,"text-halo-blur":.6,...u.paint||{}}});return{version:8,glyphs:Nu+"/fonts/{fontstack}/{range}.pbf",sources:{osm:{type:"vector",url:Nu+"/planet",attribution:'<a href="https://openfreemap.org" target="_blank" rel="noopener">OpenFreeMap</a> \xA9 <a href="https://www.openmaptiles.org/" target="_blank" rel="noopener">OpenMapTiles</a> Daten \xA9 <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>'},relief:{type:"raster-dem",tiles:["https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png"],encoding:"terrarium",tileSize:256,maxzoom:11,bounds:[4,46,17,56],attribution:'Relief: <a href="https://github.com/tilezen/joerd/blob/master/docs/attribution.md" target="_blank" rel="noopener">Terrain Tiles</a>'},laender:{type:"geojson",data:i},wahrzeichen:{type:"geojson",data:t}},layers:[{id:"grund",type:"background",paint:{"background-color":Te(6,"#74608c",9,"#8d9a62",13,"#b3a58c")}},s("wohnen","landuse",vn("residential","suburb","neighbourhood","quarter"),"#c3a394",{min:8,paint:{"fill-opacity":Te(8,.5,12,1)}}),s("gewerbe","landuse",vn("commercial","retail","industrial","railway"),"#a890a8",{min:9}),s("oeffentlich","landuse",vn("school","university","hospital","stadium","military"),"#c9a79a",{min:11}),s("acker","landcover",Ci("farmland"),"#b7a457",{min:7}),s("wiese","landcover",Ci("grass"),"#7ea456",{min:7}),s("wald","landcover",Ci("wood"),Te(7,"#567a52",13,"#47704a"),{min:7,paint:{"fill-opacity":Te(7,.8,10,1)}}),s("moor","landcover",Ci("wetland"),"#7c9a78",{min:9}),s("strand","landcover",vn("sand","rock"),"#f2cf9b",{min:9}),s("eis","landcover",Ci("ice"),"#fdeef4"),s("park","park",Ci("public_park"),"#6fa352",{min:11}),s("friedhof","landuse",Ci("cemetery"),"#6f9a60",{min:11}),s("platz","landuse",vn("pitch","playground","track"),"#58b06a",{min:13}),{id:"de-flaeche",type:"fill",source:"laender",maxzoom:9.5,paint:{"fill-antialias":!1,"fill-opacity":Te(7,1,9.3,0),"fill-color":["match",["get","k"],"DE-SH","#a9c65f","DE-NI","#94b45a","DE-MV","#b4c064","DE-BB","#9db65c","DE-NW","#a7b85e","DE-HE","#8cab58","DE-TH","#a3b55c","DE-BY","#9db45a","DE-RP","#a9b860","DE-BW","#8fae58","#98b05c"]}},{id:"relief",type:"hillshade",source:"relief",maxzoom:14,paint:{"hillshade-shadow-color":"#3b1f63","hillshade-highlight-color":"#ffd28f","hillshade-accent-color":"#8a3f74","hillshade-illumination-direction":262,"hillshade-illumination-anchor":"map","hillshade-exaggeration":Te(5,.55,10,.4,13,.15)}},s("wasser","water",["!=",["get","brunnel"],"tunnel"],Te(5,"#2c94ab",11,"#2f8ea8")),{id:"bach",type:"line",source:"osm","source-layer":"waterway",minzoom:7,filter:po,paint:{"line-color":"#2f8ea8","line-width":rs(7,["match",["get","class"],"river",.8,0],12,["match",["get","class"],"river",2.4,.6],18,["match",["get","class"],"river",16,5])}},"3d-wasser",s("rollfeld","aeroway",["==",["geometry-type"],"Polygon"],"#8d829c",{min:11}),{id:"startbahn",type:"line",source:"osm","source-layer":"aeroway",minzoom:11,paint:{"line-color":"#6a5f7e","line-width":rs(11,1,16,24)}},{id:"weg",type:"line",source:"osm","source-layer":"transportation",minzoom:14,filter:["all",vn("path","track","pedestrian"),po],paint:{"line-color":"#dcc3a6","line-width":rs(14,.6,18,6)}},n("str-klein-rand",["minor","service","busway"],"#cdb5b4",[12,.4,14,3,18,34],{m:10.4,min:12.5}),n("str-mittel-rand",["secondary","tertiary"],"#d9bfb6",[9,.6,14,7,18,48],{m:12.6,min:10}),n("str-gross-rand",["motorway","trunk","primary"],Te(6,"#ff8a5c",12,"#ffb26b",15,"#e5cbb9"),[5,.6,9,2.4,14,11,18,64],{m:14}),n("str-klein",["minor","service","busway"],"#5d5170",[12,.2,14,2,18,26],{m:6,min:12.5}),n("str-mittel",["secondary","tertiary"],"#564a6a",[9,.3,14,5,18,38],{m:8,min:11}),n("str-gross",["motorway","trunk","primary"],Te(6,"#ffc07a",11,"#8a5a78",14,"#4d4262"),[5,.3,9,1.2,14,8,18,52],{m:10.5}),n("str-licht",["motorway","trunk","primary","secondary"],"#ffae5e",[12,2,14,12,18,60],{min:12,max:15,paint:{"line-blur":rs(12,2,14,10,18,44),"line-opacity":.3}}),n("str-mitte",["motorway","trunk","primary","secondary","tertiary"],"#ffe3a8",[14,.4,18,2.2],{min:14.5,max:15.2,paint:{"line-dasharray":[6,7],"line-opacity":.85}}),{id:"bahn",type:"line",source:"osm","source-layer":"transportation",minzoom:11,filter:["all",vn("rail","transit"),po],paint:{"line-color":"#6b5a78","line-width":rs(11,.5,14,1.6,18,7),"line-dasharray":[2,1]}},{id:"haus-flach",type:"fill",source:"osm","source-layer":"building",minzoom:12.8,maxzoom:14.4,paint:{"fill-color":"#b98a80","fill-opacity":Te(12.8,0,13.3,.9,14,.9,14.4,0)}},{id:"grenze",type:"line",source:"osm","source-layer":"boundary",filter:["==",["get","admin_level"],2],paint:{"line-color":"#f3c6e4","line-opacity":.45,"line-width":1}},{id:"de-glut",type:"line",source:"laender",maxzoom:11,paint:{"line-color":"#ff3f9e","line-width":Te(5,5,9,10),"line-blur":Te(5,5,9,9),"line-opacity":Te(8,.6,11,0)}},{id:"de-linie",type:"line",source:"laender",maxzoom:12,paint:{"line-color":"#ffe1f0","line-width":Te(5,.7,9,1.4),"line-opacity":Te(8,.9,12,0)}},"3d-himmel",{id:"strassenname",type:"symbol",source:"osm","source-layer":"transportation_name",minzoom:15.8,filter:["!",vn("ferry")],layout:{"symbol-placement":"line","symbol-spacing":420,"text-field":Uu,"text-font":fo,"text-size":11.5},paint:{"text-color":"#fff3e2","text-halo-color":"#45305f","text-halo-width":1.6}},"3d-haupt",r("ort-klein",vn("village","suburb","town"),10,16,[10,11,15,15]),r("ort-stadt",vn("city"),6.6,14.5,[6,11,12,22],{layout:{"text-transform":"uppercase","text-letter-spacing":.05}}),{id:"land-name",type:"symbol",source:"wahrzeichen",filter:["==",["get","art"],"land"],minzoom:5,maxzoom:7.4,layout:{"text-field":["get","name"],"text-font":fo,"text-size":Te(5,9,7,14),"text-transform":"uppercase","text-letter-spacing":.12,"text-max-width":8},paint:{"text-color":"rgba(255,255,255,.8)","text-halo-color":"rgba(70,25,95,.55)","text-halo-width":1.2}},{id:"wz-name",type:"symbol",source:"wahrzeichen",filter:["==",["get","id"],""],layout:{"text-field":["step",["zoom"],["get","name"],9,["concat",["get","name"],`
`,["get","ort"]]],"text-font":fo,"text-size":Te(5,10.5,9,13,16,15),"text-anchor":"top","text-offset":[0,.5],"text-max-width":9,"symbol-sort-key":["get","stufe"]},paint:{"text-color":"#ffe08a","text-halo-color":"#5a1550","text-halo-width":1.8}}]}}var Ql=i=>(1-Math.log(Math.tan(Math.PI/4+i*Math.PI/360))/Math.PI)/2,Ou=[[7.8,55.15],[11.4,55.15],[11.4,53.3],[7.8,53.3]];function Ag(){let t=document.createElement("canvas");t.width=t.height=256;let e=t.getContext("2d"),n=e.createImageData(256,256),s=a=>a*a*(3-2*a),r=[[4,.42],[8,.28],[16,.17],[32,.09],[64,.04]].map(([a,o])=>({g:a,a:o,v:Float32Array.from({length:a*a},Math.random)}));for(let a=0;a<256;a++)for(let o=0;o<256;o++){let c=0;for(let{g:u,a:f,v:d}of r){let g=o/256*u,v=a/256*u,m=g|0,x=v|0,_=s(g-m),T=s(v-x),w=(m+1)%u,E=(x+1)%u,S=d[x*u+m]*(1-_)+d[x*u+w]*_,p=d[E*u+m]*(1-_)+d[E*u+w]*_;c+=(S+(p-S)*T)*f}let l=Math.max(0,Math.min(1,(c-.34)*2.6)),h=(a*256+o)*4;n.data[h]=205+50*l,n.data[h+1]=176+58*l,n.data[h+2]=214+24*l,n.data[h+3]=255}return e.putImageData(n,0,0),t}function Bu(i,t){let e=Ql(55.15),n=Ql(53.3)-e,s=document.createElement("canvas");s.width=t,s.height=Math.round(t*n/((11.4-7.8)/360));let r=s.getContext("2d"),a=(f,d)=>[(f-7.8)/(11.4-7.8)*t,(Ql(d)-e)/n*s.height],o=document.createElement("canvas");o.width=s.width,o.height=s.height;let c=o.getContext("2d"),l=c.createPattern(Ag(),"repeat"),h=i.type==="Polygon"?[i.coordinates]:i.coordinates;c.beginPath();for(let f of h)for(let d of f)d.forEach((g,v)=>c[v?"lineTo":"moveTo"](...a(...g))),c.closePath();return c.clip("evenodd"),l.setTransform(new DOMMatrix().scale(t/640)),c.fillStyle=l,c.globalAlpha=1,c.fillRect(0,0,s.width,s.height),{canvas:s,male:f=>{r.globalCompositeOperation="source-over",r.clearRect(0,0,s.width,s.height),r.drawImage(o,0,0),r.globalCompositeOperation="destination-out";for(let[d,g]of f){let[v,m]=a(d,g),x=Math.abs(a(d,g+30/111.32)[1]-m),_=r.createRadialGradient(v,m,0,v,m,x);_.addColorStop(0,"rgba(0,0,0,1)"),_.addColorStop(.6,"rgba(0,0,0,.95)"),_.addColorStop(1,"rgba(0,0,0,0)"),r.fillStyle=_,r.fillRect(v-x,m-x,2*x,2*x)}}}}var jl=window.maplibregl,de=i=>document.getElementById(i),Dn=matchMedia("(pointer:coarse)").matches||innerWidth<760,zu=matchMedia("(prefers-reduced-motion:reduce)").matches,tc={d:"\u{1F959}",p:"\u{1F355}",b:"\u{1F354}",o:"\u{1F957}",s:"\u{1F356}",x:"\u{1F32E}"},ku={L:"#ff3f9e",T:"#ffd400",F:"#a86bff",N:"#4fd1b5",G:"#c9bfd2"},Vu={"DE-SH":[9.75,54.2],"DE-HH":null,"DE-HB":null,"DE-BE":null,"DE-NI":[9,52.78],"DE-MV":[12.6,53.78],"DE-BB":[13.5,51.95],"DE-ST":[11.75,51.7],"DE-NW":[7.75,51.45],"DE-HE":[9.1,50.65],"DE-TH":[11.1,50.8],"DE-SN":[13.2,51.15],"DE-RP":[7.35,49.95],"DE-SL":[6.95,49.42],"DE-BW":[9.1,48.55],"DE-BY":[11.6,48.95]},mo=(i,t,e)=>({type:"Feature",geometry:{type:"Point",coordinates:[i,t]},properties:e});window.starteKarte3D=async function(i,t){let e=await(await fetch(t.basis+"bundeslaender.json")).json(),n=()=>i.clientWidth,s=()=>i.clientHeight,r={type:"FeatureCollection",features:[...Ai.map(O=>mo(O.lon,O.lat,{art:"wz",id:O.id,name:O.name,ort:O.ort,stufe:O.stufe})),...e.features.filter(O=>Vu[O.properties.k]).map(O=>mo(...Vu[O.properties.k],{art:"land",name:O.properties.n}))]},a=Fu(e,r),o=()=>({center:[10.35,Dn?50.5:50.2],zoom:Math.min(Math.log2(n()/300)+(Dn?4.42:5.05),Math.log2(s()/560)+5.3),pitch:Dn?42:52,bearing:0}),c=()=>({center:[9.78,54.1],zoom:Math.min(Math.log2(n()/300)+(Dn?6.35:6.7),Math.log2(s()/560)+7.5),pitch:46,bearing:0}),l=(new URLSearchParams(location.hash.slice(1)).get("k")||"").split("/").map(Number),h=l.length>2&&l.every(isFinite)?{zoom:l[0],center:[l[2],l[1]],bearing:l[3]||0,pitch:l[4]||0}:c(),u=new jl.Map({container:"map",style:{...a,layers:a.layers.filter(O=>typeof O!="string")},...h,minZoom:4,maxZoom:18.5,maxPitch:80,maxBounds:[[-1,44.5],[21.5,57.6]],attributionControl:!1,pixelRatio:Math.min(devicePixelRatio||1,Dn?1.75:1.6),fadeDuration:150,canvasContextAttributes:{antialias:!Dn||devicePixelRatio<2,powerPreference:"high-performance",stencil:!0},locale:{"AttributionControl.ToggleAttribution":"Quellen"}});u.addControl(new jl.AttributionControl({compact:!0}),"bottom-left"),u.touchPitch.enable();let f=new uo(u,{mobil:Dn,ruhig:zu});window.__karte={map:u,szene:f};let d=0;u.on("error",O=>{console.warn(O.error&&O.error.message),O.sourceId==="osm"&&++d===3&&(de("kHinweis").hidden=!1)}),await new Promise(O=>u.once("style.load",O));let g=f.ebenen(),v={};a.layers.forEach((O,nt)=>{if(typeof O=="string"){let j=nt+1;for(;typeof a.layers[j]=="string";)j++;v[O]=a.layers[j].id}}),u.addLayer(g.boden,v["3d-wasser"]),u.addLayer(g.himmel,v["3d-himmel"]),u.addLayer(g.haupt,v["3d-haupt"]);let m=()=>{let O=u.getSource("osm");if(O&&O.tiles&&O.tiles[0])return f.setzeQuelle(O.tiles[0]),!0};if(!m()){let O=()=>{m()&&u.off("sourcedata",O)};u.on("sourcedata",O)}new IntersectionObserver(O=>{f.pause=!O[O.length-1].isIntersecting,f.pause||u.triggerRepaint()}).observe(i);let x=Bu(e.features.find(O=>O.properties.k==="DE-SH").geometry,Dn?1024:1536);u.addSource("nebel",{type:"canvas",canvas:x.canvas,animate:!1,coordinates:Ou}),u.addLayer({id:"nebel",type:"raster",source:"nebel",paint:{"raster-fade-duration":0,"raster-opacity":["interpolate",["linear"],["zoom"],5,.8,7,.95,9.5,.85,12,.5,14.5,.28,17,.16]}},"3d-haupt");let _=(O,nt)=>{let j=nt==="G",ot=document.createElement("canvas");ot.width=ot.height=88;let bt=ot.getContext("2d"),lt=ku[nt];bt.shadowColor=lt,bt.shadowBlur=j?0:14,bt.fillStyle=j?"#4a3d5c":"#1d1030",bt.beginPath(),bt.arc(44,44,27,0,7),bt.fill(),bt.lineWidth=j?3:5,bt.strokeStyle=lt,bt.stroke(),j||bt.stroke(),bt.shadowBlur=0,bt.globalAlpha=j?.6:1,bt.font='30px system-ui,"Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji"',bt.textAlign="center",bt.textBaseline="middle",bt.fillStyle="#fff",bt.fillText(tc[O],44,46),u.addImage("l-"+O+nt,bt.getImageData(0,0,88,88),{pixelRatio:2})};for(let O of Object.keys(tc))for(let nt of Object.keys(ku))_(O,nt);let T=O=>({type:"FeatureCollection",features:O});u.addSource("laeden",{type:"geojson",cluster:!0,clusterRadius:44,clusterMaxZoom:12,data:T([])}),u.addSource("versteckt",{type:"geojson",data:T([])}),u.addSource("wahl",{type:"geojson",data:T([])});let w={"text-field":["step",["zoom"],"",14.3,["get","name"]],"text-font":["Noto Sans Bold"],"text-size":13,"text-anchor":"top","text-offset":[0,1.5],"text-optional":!0,"text-max-width":9},E=O=>({"icon-image":["get","bild"],"icon-size":O,"icon-allow-overlap":!0,...w}),S=["step",["zoom"],1,14.5,["case",["==",["get","boss"],1],.01,1]];u.addLayer({id:"versteckt-punkt",type:"circle",source:"versteckt",maxzoom:12.5,paint:{"circle-radius":["interpolate",["linear"],["zoom"],6,1.8,9,3.4,12.5,6],"circle-color":"#4a3d5c","circle-opacity":.75,"circle-stroke-color":"#efe4f4","circle-stroke-width":["interpolate",["linear"],["zoom"],7,.4,12,1.4],"circle-stroke-opacity":.85}}),u.addLayer({id:"versteckt",type:"symbol",source:"versteckt",minzoom:12.5,layout:E(["interpolate",["linear"],["zoom"],12.5,.6,16,.95]),paint:{"icon-opacity":S,"text-color":"#fff","text-halo-color":"#4a3d5c","text-halo-width":1.8}}),u.addLayer({id:"laden-gruppe",type:"circle",source:"laeden",filter:["has","point_count"],paint:{"circle-radius":["interpolate",["linear"],["get","point_count"],2,15,60,24],"circle-color":"#1d1030","circle-stroke-color":"#ff3f9e","circle-stroke-width":3,"circle-opacity":.92}}),u.addLayer({id:"laden-zahl",type:"symbol",source:"laeden",filter:["has","point_count"],layout:{"text-field":["get","point_count"],"text-font":["Noto Sans Bold"],"text-size":13,"text-allow-overlap":!0},paint:{"text-color":"#fff"}}),u.addLayer({id:"laden",type:"symbol",source:"laeden",filter:["!",["has","point_count"]],layout:E(["interpolate",["linear"],["zoom"],6,["+",.6,["*",.05,["get","lvl"]]],13,["+",.85,["*",.05,["get","lvl"]]],16,["+",1,["*",.06,["get","lvl"]]]]),paint:{"icon-opacity":S,"text-color":"#fff","text-halo-color":"#a3145f","text-halo-width":1.8}}),u.addLayer({id:"wahl",type:"circle",source:"wahl",paint:{"circle-radius":["interpolate",["linear"],["zoom"],8,13,16,21],"circle-opacity":0,"circle-stroke-color":"#fff","circle-stroke-width":3}});let p=["laden","laden-gruppe","versteckt","versteckt-punkt"],b=(O,nt)=>{let j=u.queryRenderedFeatures([[O.x-nt,O.y-nt],[O.x+nt,O.y+nt]],{layers:p}),ot=lt=>p.indexOf(lt.layer.id)>>1,bt=lt=>{let Pt=u.project(lt.geometry.coordinates);return Math.hypot(Pt.x-O.x,Pt.y-O.y)};return j.sort((lt,Pt)=>ot(lt)-ot(Pt)||bt(lt)-bt(Pt))[0]};if(!Dn){let O=0;u.on("mousemove",nt=>{let j=performance.now();j-O<80||u.isMoving()||(O=j,u.getCanvas().style.cursor=!i.classList.contains("adding")&&b(nt.point,3)?"pointer":"")})}let P=null,R=!1,D=()=>{P&&(P.remove(),P=null)},U=O=>(u.stop(),zu?u.jumpTo(O):u.flyTo({speed:1.5,curve:1.5,maxDuration:6500,...O})),I=O=>{let nt=f.wz.find(xe=>xe.id===O.id),j=Math.max(nt.h*1.25,nt.br),ot=i,bt=Math.log2(40075016*Math.cos(O.lat*Math.PI/180)/512/(j*2.1/Math.min(ot.clientHeight,ot.clientWidth*1.25))),lt={brandenburgerTor:62,holstentor:58,zugspitze:0,allianzArena:20,sanssouci:12,laboe:40,semperoper:75,langeAnna:10}[O.id],Pt=lt===void 0?38:lt,Bt=nt.h*.42/111320,Ut=Pt*Math.PI/180;de("kListe").hidden=!0,D(),U({center:[O.lon+Math.sin(Ut)*Bt*1.5,O.lat+Math.cos(Ut)*Bt],zoom:Math.min(17.6,bt),pitch:70,bearing:Pt})};u.on("click",async O=>{if(t.melde("klick",O.lngLat),i.classList.contains("adding"))return;let nt=b(O.point,Dn?12:6);if(nt&&nt.properties.cluster){let lt=await u.getSource("laeden").getClusterExpansionZoom(nt.properties.cluster_id);u.easeTo({center:nt.geometry.coordinates,zoom:lt+.6,pitch:55});return}if(nt){t.melde("laden",nt.properties.id);return}let j=u.queryRenderedFeatures(O.point,{layers:["wz-name"]})[0];if(j){I(Ai.find(lt=>lt.id===j.properties.id));return}if(u.getZoom()>13)return;let ot,bt=1;for(let lt of f.wz)if(lt.zeigen&&!lt.deko){let Pt=u.project([lt.lon,lt.lat]),Bt=Math.abs(Pt.x-O.point.x)/34,Ut=(Pt.y-O.point.y)/70;Ut>-.15&&Ut<1&&Bt<bt&&(bt=Bt,ot=lt)}ot&&I(ot)});let F=O=>{D(),de("kListe").hidden=!0,U(O)},G=de("kListeInhalt");[...Ai].sort((O,nt)=>O.ort.localeCompare(nt.ort,"de")).forEach(O=>{let nt=document.createElement("button");nt.type="button";let j=document.createElement("small");j.textContent=O.ort,nt.append(O.name,j),nt.onclick=()=>I(O),G.append(nt)}),de("b-wz").onclick=()=>{de("kListe").hidden=!de("kListe").hidden},de("kListeZu").onclick=()=>{de("kListe").hidden=!0},de("b-kiel").onclick=()=>F({center:[10.1372,54.3208],zoom:16.1,pitch:72,bearing:-62}),de("b-de").onclick=()=>F(o()),de("b-sh").onclick=()=>F(c()),de("zin").onclick=()=>u.zoomIn(),de("zout").onclick=()=>u.zoomOut(),de("zkipp").onclick=()=>u.easeTo({pitch:u.getPitch()>30?0:62}),de("zlinks").onclick=()=>u.easeTo({bearing:u.getBearing()-45}),de("zrechts").onclick=()=>u.easeTo({bearing:u.getBearing()+45});let q=(O,nt)=>nt.some(j=>{let ot=!1,bt=j[0];for(let lt=0,Pt=bt.length-1;lt<bt.length;Pt=lt++)bt[lt][1]>O[1]!=bt[Pt][1]>O[1]&&O[0]<(bt[Pt][0]-bt[lt][0])*(O[1]-bt[lt][1])/(bt[Pt][1]-bt[lt][1])+bt[lt][0]&&(ot=!ot);return ot}),z="",Q,W="",$=()=>{let O=f.wz.filter(j=>j.zeigen&&!j.deko).map(j=>j.id),nt=O.join();nt!==W&&(W=nt,u.setFilter("wz-name",["in",["get","id"],["literal",O]]))},ct=()=>{f.kachelWahl(),$();let O=u.getCenter(),nt=u.getZoom(),j="Deutschland",ot="";if(nt>6.2){let bt=e.features.find(lt=>q([O.lng,O.lat],lt.geometry.coordinates));j=bt?bt.properties.n.replace("Freie Hansestadt ",""):""}if(nt>11){let bt=(Bt,Ut)=>Math.hypot((Bt-O.lng)*.62,Ut-O.lat)*111,lt=f.wz.filter(Bt=>!Bt.deko).map(Bt=>[bt(Bt.lon,Bt.lat),Bt]).sort((Bt,Ut)=>Bt[0]-Ut[0])[0],Pt=u.querySourceFeatures("osm",{sourceLayer:"place",filter:["in",["get","class"],["literal",["city","town","village","suburb"]]]}).map(Bt=>[bt(...Bt.geometry.coordinates)*{city:.25,town:.6,village:1,suburb:1.1}[Bt.properties.class],Bt.properties["name:de"]||Bt.properties.name]).sort((Bt,Ut)=>Bt[0]-Ut[0])[0];ot=j,lt[0]<1?(ot=lt[1].ort,j=lt[1].name):Pt&&Pt[0]<7?j=Pt[1]:ot=""}j&&j+ot!==z&&(z=j+ot,de("kOrt").firstElementChild.textContent=j,de("kOrt").lastElementChild.textContent=ot,de("kOrt").classList.add("an"),clearTimeout(Q),Q=setTimeout(()=>de("kOrt").classList.remove("an"),4200))},yt=0;u.on("move",()=>{let O=performance.now();O-yt>250&&(yt=O,f.kachelWahl(),$())}),u.on("moveend",ct);let It=new URLSearchParams(location.search).get("ort"),Z=t.start&&Ai.find(O=>O.id===It);Z&&setTimeout(()=>I(Z),600);let ft=()=>{de("karteLaedt").classList.add("weg"),ct()};return u.once("idle",ft),n()<700&&setTimeout(()=>i.querySelector(".maplibregl-ctrl-attrib")?.classList.remove("maplibregl-compact-show"),7e3),setTimeout(ft,5e3),{zoom:()=>u.getZoom(),laeden(O){let nt=O.map(ot=>mo(ot.lon,ot.lat,{id:ot.id,name:ot.name,boss:ot.boss?1:0,lvl:ot.lvl,art:ot.art,bild:"l-"+(tc[ot.kat]?ot.kat:"d")+(ot.art||"G")}));u.getSource("laeden").setData(T(nt.filter(ot=>ot.properties.art))),u.getSource("versteckt").setData(T(nt.filter(ot=>!ot.properties.art)));let j=O.filter(ot=>ot.boss);f.levelAn=new Set(j.map(ot=>ot.id)),j.length&&!R&&(R=!0,document.fonts.load("40px Anton").catch(()=>{}).then(()=>f.levelLaeden(j))),u.triggerRepaint()},nebel(O){x.male(O);let nt=u.getSource("nebel");nt.play(),nt.pause(),u.triggerRepaint()},waehle(O){u.getSource("wahl").setData(T(O?[mo(O.lon,O.lat,{})]:[]))},sicht([O,nt],j){U({center:[nt,O],zoom:j,pitch:j>13?60:45,maxDuration:3500})},popupZu:D,popup(O,nt){D(),P=new jl.Popup({offset:22,maxWidth:"280px",focusAfterOpen:!1}).setLngLat([O.lon,O.lat]).setDOMContent(nt).addTo(u)}}};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
