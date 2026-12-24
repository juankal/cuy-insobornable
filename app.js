(()=>{var $n=Uint8Array.fromBase64||(()=>{for(var i=new Uint8Array(128),t=0;t<64;t++)i[t<26?t+65:t<52?t+71:t<62?t-4:t*4-205]=t;return e=>{for(var n=e.length,s=new Uint8Array((n-(e[n-1]=="=")-(e[n-2]=="="))*3/4|0),r=0,a=0;r<n;){var o=i[e.charCodeAt(r++)],l=i[e.charCodeAt(r++)],c=i[e.charCodeAt(r++)],h=i[e.charCodeAt(r++)];s[a++]=o<<2|l>>4,s[a++]=l<<4|c>>2,s[a++]=c<<6|h}return s}})();var hd=0,Qc=1,ud=2;var da=1,dd=2,or=3,$i=0,$e=1,we=2,ys=0,lr=1,cr=2,th=3,eh=4,fd=5;var Ms=100,pd=101,md=102,gd=103,_d=104,xd=200,vd=201,yd=202,Md=203,nh=204,ih=205,bd=206,Sd=207,Ed=208,Td=209,Ad=210,wd=211,Rd=212,Cd=213,Ud=214,vo=0,yo=1,Mo=2,Ws=3,bo=4,So=5,Eo=6,To=7,fa=0,Id=1,Pd=2,ai=0,sh=1,rh=2,ah=3,oh=4,lh=5,ch=6,pa=7;var hh=300,Si=301,Zi=302,ma=303,ga=304,yi=1e3,Kn=1001,Ao=1002,Ae=1003,el=1004;var uh=1005;var Ye=1006,Ld=1007;var Ei=1008;var dn=1009,dh=1010,fh=1011,hr=1012,nl=1013,zn=1014,an=1015,Hn=1016,il=1017,sl=1018,bs=1020,ph=35902,mh=35899,gh=1021,_h=1022,kn=1023,ti=1026,oi=1027,rl=1028,al=1029,Ji=1030,ol=1031;var ll=1033,_a=33776,xa=33777,va=33778,ya=33779,cl=35840,hl=35841,ul=35842,dl=35843,fl=36196,pl=37492,ml=37496,gl=37488,_l=37489,Ma=37490,xl=37491,vl=37808,yl=37809,Ml=37810,bl=37811,Sl=37812,El=37813,Tl=37814,Al=37815,wl=37816,Rl=37817,Cl=37818,Ul=37819,Il=37820,Pl=37821,Ll=36492,Dl=36494,Nl=36495,Fl=36283,Ol=36284,ba=36285,Bl=36286;var Fr=2300,wo=2301,_o=2302,zc=2303,Hc=2400,kc=2401,Vc=2402;var Dd=3200,xh=3201;var Sa=0,Nd=1,Ti="",We="srgb",Or="srgb-linear",Br="linear",ge="srgb";var xo=7680;var Fd=519,Od=512,Bd=513,zd=514,vh=515,Hd=516,kd=517,yh=518,Mh=519,Vd=35044;var bh="300 es",En=2e3,Xs=2001;function Xp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var qp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(qp.Float16Array=Float16Array);function Yp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function zr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Gd(){let i=zr("canvas");return i.style.display="block",i}var Mu={},qs=null;function Sh(...i){let t="THREE."+i.shift();qs?qs("log",t,...i):console.log(t,...i)}function Wd(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function zt(...i){i=Wd(i);let t="THREE."+i.shift();if(qs)qs("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Vt(...i){i=Wd(i);let t="THREE."+i.shift();if(qs)qs("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function jn(...i){let t=i.join(" ");t in Mu||(Mu[t]=!0,zt(...i))}function Xd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var qd={[vo]:vo,[Mo]:Eo,[bo]:bo,[Ws]:So,[yo]:yo,[Eo]:Mo,[To]:To,[So]:Ws},ei=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],bu=1234567,Pr=Math.PI/180,hs=180/Math.PI;function Ss(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(je[i&255]+je[i>>8&255]+je[i>>16&255]+je[i>>24&255]+"-"+je[t&255]+je[t>>8&255]+"-"+je[t>>16&15|64]+je[t>>24&255]+"-"+je[e&63|128]+je[e>>8&255]+"-"+je[e>>16&255]+je[e>>24&255]+je[n&255]+je[n>>8&255]+je[n>>16&255]+je[n>>24&255]).toLowerCase()}function Qt(i,t,e){return Math.max(t,Math.min(e,i))}function Eh(i,t){return(i%t+t)%t}function $p(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Zp(i,t,e){return i!==t?(e-i)/(t-i):0}function Lr(i,t,e){return(1-e)*i+e*t}function Jp(i,t,e,n){return Lr(i,t,1-Math.exp(-e*n))}function Kp(i,t=1){return t-Math.abs(Eh(i,t*2)-t)}function jp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Qp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function tm(i,t){return i+Math.floor(Math.random()*(t-i+1))}function em(i,t){return i+Math.random()*(t-i)}function nm(i){return i*(.5-Math.random())}function im(i){i!==void 0&&(bu=i);let t=bu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function sm(i){return i*Pr}function rm(i){return i*hs}function am(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function om(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Ea(i){return Math.pow(2,Math.floor(Math.log2(i)))}function lm(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),d=r((t-n)/2),u=a((t-n)/2),f=r((n-t)/2),p=a((n-t)/2);switch(s){case"XYX":i.set(o*h,l*d,l*u,o*c);break;case"YZY":i.set(l*u,o*h,l*d,o*c);break;case"ZXZ":i.set(l*d,l*u,o*h,o*c);break;case"XZX":i.set(o*h,l*p,l*f,o*c);break;case"YXY":i.set(l*f,o*h,l*p,o*c);break;case"ZYZ":i.set(l*p,l*f,o*h,o*c);break;default:zt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Th(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Yd(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Th(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function $d(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Th(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Ai={DEG2RAD:Pr,RAD2DEG:hs,generateUUID:Ss,clamp:Qt,euclideanModulo:Eh,mapLinear:$p,inverseLerp:Zp,lerp:Lr,damp:Jp,pingpong:Kp,smoothstep:jp,smootherstep:Qp,randInt:tm,randFloat:em,randFloatSpread:nm,seededRandom:im,degToRad:sm,radToDeg:rm,isPowerOfTwo:am,ceilPowerOfTwo:om,floorPowerOfTwo:Ea,setQuaternionFromProperEuler:lm,normalize:$d,denormalize:Yd},tt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ne=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],f=r[a+1],p=r[a+2],_=r[a+3];if(d!==_||l!==u||c!==f||h!==p){let m=l*u+c*f+h*p+d*_;m<0&&(u=-u,f=-f,p=-p,_=-_,m=-m);let g=1-o;if(m<.9995){let v=Math.acos(m),M=Math.sin(v);g=Math.sin(g*v)/M,o=Math.sin(o*v)/M,l=l*g+u*o,c=c*g+f*o,h=h*g+p*o,d=d*g+_*o}else{l=l*g+u*o,c=c*g+f*o,h=h*g+p*o,d=d*g+_*o;let v=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=v,c*=v,h*=v,d*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],u=r[a+1],f=r[a+2],p=r[a+3];return t[e]=o*p+h*d+l*f-c*u,t[e+1]=l*p+h*u+c*d-o*f,t[e+2]=c*p+h*f+o*u-l*d,t[e+3]=h*p-o*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),u=l(n/2),f=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"YXZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"ZXY":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"ZYX":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"YZX":this._x=u*h*d+c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d-u*f*p;break;case"XZY":this._x=u*h*d-c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d+u*f*p;break;default:zt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Qt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Su.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Su.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return fc.copy(this).projectOnVector(t),this.sub(fc)}reflect(t){return this.sub(fc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},fc=new C,Su=new Ne,qt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],p=n[8],_=s[0],m=s[3],g=s[6],v=s[1],M=s[4],y=s[7],w=s[2],T=s[5],x=s[8];return r[0]=a*_+o*v+l*w,r[3]=a*m+o*M+l*T,r[6]=a*g+o*y+l*x,r[1]=c*_+h*v+d*w,r[4]=c*m+h*M+d*T,r[7]=c*g+h*y+d*x,r[2]=u*_+f*v+p*w,r[5]=u*m+f*M+p*T,r[8]=u*g+f*y+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,p=e*d+n*u+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return t[0]=d*_,t[1]=(s*c-h*n)*_,t[2]=(o*n-s*a)*_,t[3]=u*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=f*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return jn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(pc.makeScale(t,e)),this}rotate(t){return jn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(pc.makeRotation(-t)),this}translate(t,e){return jn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(pc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},pc=new qt,Eu=new qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Tu=new qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function cm(){let i={enabled:!0,workingColorSpace:Or,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ge&&(s.r=vi(s.r),s.g=vi(s.g),s.b=vi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ge&&(s.r=Gs(s.r),s.g=Gs(s.g),s.b=Gs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ti?Br:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Or]:{primaries:t,whitePoint:n,transfer:Br,toXYZ:Eu,fromXYZ:Tu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:We},outputColorSpaceConfig:{drawingBufferColorSpace:We}},[We]:{primaries:t,whitePoint:n,transfer:ge,toXYZ:Eu,fromXYZ:Tu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:We}}}),i}var oe=cm();function vi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Gs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Cs,Ro=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Cs===void 0&&(Cs=zr("canvas")),Cs.width=t.width,Cs.height=t.height;let s=Cs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Cs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=zr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=vi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(vi(e[n]/255)*255):e[n]=vi(e[n]);return{data:e,width:t.width,height:t.height}}else return zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},hm=0,Ys=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:hm++}),this.uuid=Ss(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(mc(s[a].image)):r.push(mc(s[a]))}else r=mc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function mc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ro.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(zt("Texture: Unable to serialize Texture."),{})}var um=0,gc=new C,rn=class i extends ei{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Kn,s=Kn,r=Ye,a=Ei,o=kn,l=dn,c=i.DEFAULT_ANISOTROPY,h=Ti){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:um++}),this.uuid=Ss(),this.name="",this.source=new Ys(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new tt(0,0),this.repeat=new tt(1,1),this.center=new tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(gc).x}get height(){return this.source.getSize(gc).y}get depth(){return this.source.getSize(gc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){zt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==hh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case yi:t.x=t.x-Math.floor(t.x);break;case Kn:t.x=t.x<0?0:1;break;case Ao:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case yi:t.y=t.y-Math.floor(t.y);break;case Kn:t.y=t.y<0?0:1;break;case Ao:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};rn.DEFAULT_IMAGE=null;rn.DEFAULT_MAPPING=hh;rn.DEFAULT_ANISOTROPY=1;var ve=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Qt(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],p=l[9],_=l[2],m=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,y=(f+1)/2,w=(g+1)/2,T=(h+u)/4,x=(d+_)/4,S=(p+m)/4;return M>y&&M>w?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=T/n,r=x/n):y>w?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=T/s,r=S/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=x/r,s=S/r),this.set(n,s,r,e),this}let v=Math.sqrt((m-p)*(m-p)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(d-_)/v,this.z=(u-h)/v,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this.w=Qt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this.w=Qt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Co=class extends ei{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ye,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ve(0,0,t,e),this.scissorTest=!1,this.viewport=new ve(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new rn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ye,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ys(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},gn=class extends Co{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Hr=class extends rn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ae,this.minFilter=Ae,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Uo=class extends rn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ae,this.minFilter=Ae,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Kt=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,h,d,u,f,p,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,d,u,f,p,_,m)}set(t,e,n,s,r,a,o,l,c,h,d,u,f,p,_,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=u,g[3]=f,g[7]=p,g[11]=_,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Us.setFromMatrixColumn(t,0).length(),r=1/Us.setFromMatrixColumn(t,1).length(),a=1/Us.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,f=a*d,p=o*h,_=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+p*c,e[5]=u-_*c,e[9]=-o*l,e[2]=_-u*c,e[6]=p+f*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,p=c*h,_=c*d;e[0]=u+_*o,e[4]=p*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-p,e[6]=_+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,p=c*h,_=c*d;e[0]=u-_*o,e[4]=-a*d,e[8]=p+f*o,e[1]=f+p*o,e[5]=a*h,e[9]=_-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,f=a*d,p=o*h,_=o*d;e[0]=l*h,e[4]=p*c-f,e[8]=u*c+_,e[1]=l*d,e[5]=_*c+u,e[9]=f*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,f=a*c,p=o*l,_=o*c;e[0]=l*h,e[4]=_-u*d,e[8]=p*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*d+p,e[10]=u-_*d}else if(t.order==="XZY"){let u=a*l,f=a*c,p=o*l,_=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+_,e[5]=a*h,e[9]=f*d-p,e[2]=p*d-f,e[6]=o*h,e[10]=_*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(dm,t,fm)}lookAt(t,e,n){let s=this.elements;return pn.subVectors(t,e),pn.lengthSq()===0&&(pn.z=1),pn.normalize(),Fi.crossVectors(n,pn),Fi.lengthSq()===0&&(Math.abs(n.z)===1?pn.x+=1e-4:pn.z+=1e-4,pn.normalize(),Fi.crossVectors(n,pn)),Fi.normalize(),Ba.crossVectors(pn,Fi),s[0]=Fi.x,s[4]=Ba.x,s[8]=pn.x,s[1]=Fi.y,s[5]=Ba.y,s[9]=pn.y,s[2]=Fi.z,s[6]=Ba.z,s[10]=pn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],p=n[2],_=n[6],m=n[10],g=n[14],v=n[3],M=n[7],y=n[11],w=n[15],T=s[0],x=s[4],S=s[8],U=s[12],A=s[1],L=s[5],F=s[9],I=s[13],O=s[2],H=s[6],X=s[10],V=s[14],j=s[3],W=s[7],Q=s[11],ht=s[15];return r[0]=a*T+o*A+l*O+c*j,r[4]=a*x+o*L+l*H+c*W,r[8]=a*S+o*F+l*X+c*Q,r[12]=a*U+o*I+l*V+c*ht,r[1]=h*T+d*A+u*O+f*j,r[5]=h*x+d*L+u*H+f*W,r[9]=h*S+d*F+u*X+f*Q,r[13]=h*U+d*I+u*V+f*ht,r[2]=p*T+_*A+m*O+g*j,r[6]=p*x+_*L+m*H+g*W,r[10]=p*S+_*F+m*X+g*Q,r[14]=p*U+_*I+m*V+g*ht,r[3]=v*T+M*A+y*O+w*j,r[7]=v*x+M*L+y*H+w*W,r[11]=v*S+M*F+y*X+w*Q,r[15]=v*U+M*I+y*V+w*ht,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],p=t[3],_=t[7],m=t[11],g=t[15],v=l*f-c*u,M=o*f-c*d,y=o*u-l*d,w=a*f-c*h,T=a*u-l*h,x=a*d-o*h;return e*(_*v-m*M+g*y)-n*(p*v-m*w+g*T)+s*(p*M-_*w+g*x)-r*(p*y-_*T+m*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],p=t[12],_=t[13],m=t[14],g=t[15],v=e*o-n*a,M=e*l-s*a,y=e*c-r*a,w=n*l-s*o,T=n*c-r*o,x=s*c-r*l,S=h*_-d*p,U=h*m-u*p,A=h*g-f*p,L=d*m-u*_,F=d*g-f*_,I=u*g-f*m,O=v*I-M*F+y*L+w*A-T*U+x*S;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/O;return t[0]=(o*I-l*F+c*L)*H,t[1]=(s*F-n*I-r*L)*H,t[2]=(_*x-m*T+g*w)*H,t[3]=(u*T-d*x-f*w)*H,t[4]=(l*A-a*I-c*U)*H,t[5]=(e*I-s*A+r*U)*H,t[6]=(m*y-p*x-g*M)*H,t[7]=(h*x-u*y+f*M)*H,t[8]=(a*F-o*A+c*S)*H,t[9]=(n*A-e*F-r*S)*H,t[10]=(p*T-_*y+g*v)*H,t[11]=(d*y-h*T-f*v)*H,t[12]=(o*U-a*L-l*S)*H,t[13]=(e*L-n*U+s*S)*H,t[14]=(_*M-p*w-m*v)*H,t[15]=(h*w-d*M+u*v)*H,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,p=r*d,_=a*h,m=a*d,g=o*d,v=l*c,M=l*h,y=l*d,w=n.x,T=n.y,x=n.z;return s[0]=(1-(_+g))*w,s[1]=(f+y)*w,s[2]=(p-M)*w,s[3]=0,s[4]=(f-y)*T,s[5]=(1-(u+g))*T,s[6]=(m+v)*T,s[7]=0,s[8]=(p+M)*x,s[9]=(m-v)*x,s[10]=(1-(u+_))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Us.set(s[0],s[1],s[2]).length(),o=Us.set(s[4],s[5],s[6]).length(),l=Us.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Ln.copy(this);let c=1/a,h=1/o,d=1/l;return Ln.elements[0]*=c,Ln.elements[1]*=c,Ln.elements[2]*=c,Ln.elements[4]*=h,Ln.elements[5]*=h,Ln.elements[6]*=h,Ln.elements[8]*=d,Ln.elements[9]*=d,Ln.elements[10]*=d,e.setFromRotationMatrix(Ln),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=En,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),p,_;if(l)p=r/(a-r),_=a*r/(a-r);else if(o===En)p=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Xs)p=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=En,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-s),u=-(e+t)/(e-t),f=-(n+s)/(n-s),p,_;if(l)p=1/(a-r),_=a/(a-r);else if(o===En)p=-2/(a-r),_=-(a+r)/(a-r);else if(o===Xs)p=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Us=new C,Ln=new Kt,dm=new C(0,0,0),fm=new C(1,1,1),Fi=new C,Ba=new C,pn=new C,Au=new Kt,wu=new Ne,tn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Qt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Qt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Qt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Au.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Au,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return wu.setFromEuler(this),this.setFromQuaternion(wu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};tn.DEFAULT_ORDER="XYZ";var $s=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},pm=0,Ru=new C,Is=new Ne,pi=new Kt,za=new C,Er=new C,mm=new C,gm=new Ne,Cu=new C(1,0,0),Uu=new C(0,1,0),Iu=new C(0,0,1),Pu={type:"added"},_m={type:"removed"},Ps={type:"childadded",child:null},_c={type:"childremoved",child:null},xc=!0,vc=!0,Xe=class i extends ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pm++}),this.uuid=Ss(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new C,e=new tn,n=new Ne,s=new C(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Kt},normalMatrix:{value:new qt}}),this.matrix=new Kt,this.matrixWorld=new Kt,this.matrixAutoUpdate=xc,this.matrixWorldAutoUpdate=vc,this.matrixWorldNeedsUpdate=!1,this.layers=new $s,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Is.setFromAxisAngle(t,e),this.quaternion.multiply(Is),this}rotateOnWorldAxis(t,e){return Is.setFromAxisAngle(t,e),this.quaternion.premultiply(Is),this}rotateX(t){return this.rotateOnAxis(Cu,t)}rotateY(t){return this.rotateOnAxis(Uu,t)}rotateZ(t){return this.rotateOnAxis(Iu,t)}translateOnAxis(t,e){return Ru.copy(t).applyQuaternion(this.quaternion),this.position.add(Ru.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Cu,t)}translateY(t){return this.translateOnAxis(Uu,t)}translateZ(t){return this.translateOnAxis(Iu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(pi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?za.copy(t):za.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Er.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pi.lookAt(Er,za,this.up):pi.lookAt(za,Er,this.up),this.quaternion.setFromRotationMatrix(pi),s&&(pi.extractRotation(s.matrixWorld),Is.setFromRotationMatrix(pi),this.quaternion.premultiply(Is.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Vt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Pu),Ps.child=t,this.dispatchEvent(Ps),Ps.child=null):Vt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(_m),_c.child=t,this.dispatchEvent(_c),_c.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),pi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),pi.multiply(t.parent.matrixWorld)),t.applyMatrix4(pi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Pu),Ps.child=t,this.dispatchEvent(Ps),Ps.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,t,mm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,gm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return jn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),xc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){jn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),xc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return jn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),vc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){jn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),vc=t}};Xe.DEFAULT_UP=new C(0,1,0);var me=class extends Xe{constructor(){super(),this.isGroup=!0,this.type="Group"}},xm={type:"move"},Zs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new me,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new me,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new me,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),g=this._getHandJoint(c,_);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&u>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(xm)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new me;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Zd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Dn={h:0,s:0,l:0},rs={h:0,s:0,l:0};function yc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var bt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=We){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,oe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=oe.workingColorSpace){return this.r=t,this.g=e,this.b=n,oe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=oe.workingColorSpace){if(t=Eh(t,1),e=Qt(e,0,1),n=Qt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=yc(a,r,t+1/3),this.g=yc(a,r,t),this.b=yc(a,r,t-1/3)}return oe.colorSpaceToWorking(this,s),this}setStyle(t,e=We){function n(r){r!==void 0&&parseFloat(r)<1&&zt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:zt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=We){let n=Zd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):zt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=vi(t.r),this.g=vi(t.g),this.b=vi(t.b),this}copyLinearToSRGB(t){return this.r=Gs(t.r),this.g=Gs(t.g),this.b=Gs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=We){return oe.workingToColorSpace(Qe.copy(this),t),Math.round(Qt(Qe.r*255,0,255))*65536+Math.round(Qt(Qe.g*255,0,255))*256+Math.round(Qt(Qe.b*255,0,255))}getHexString(t=We){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=oe.workingColorSpace){oe.workingToColorSpace(Qe.copy(this),e);let n=Qe.r,s=Qe.g,r=Qe.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=oe.workingColorSpace){return oe.workingToColorSpace(Qe.copy(this),e),t.r=Qe.r,t.g=Qe.g,t.b=Qe.b,t}getStyle(t=We){oe.workingToColorSpace(Qe.copy(this),t);let e=Qe.r,n=Qe.g,s=Qe.b;return t!==We?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Dn),this.setHSL(Dn.h+t,Dn.s+e,Dn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Dn),t.getHSL(rs),Dn.s===0&&(Dn.h=rs.h),rs.s===0&&(rs.h=Dn.h);let n=Lr(Dn.h,rs.h,e),s=Lr(Dn.s,rs.s,e),r=Lr(Dn.l,rs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qe=new bt;bt.NAMES=Zd;var kr=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new bt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Vr=class extends Xe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new tn,this.environmentIntensity=1,this.environmentRotation=new tn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Nn=new C,mi=new C,Mc=new C,gi=new C,Ls=new C,Ds=new C,Lu=new C,bc=new C,Sc=new C,Ec=new C,Tc=new ve,Ac=new ve,wc=new ve,Gr=class i{constructor(t=new C,e=new C,n=new C){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Nn.subVectors(t,e),s.cross(Nn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Nn.subVectors(s,e),mi.subVectors(n,e),Mc.subVectors(t,e);let a=Nn.dot(Nn),o=Nn.dot(mi),l=Nn.dot(Mc),c=mi.dot(mi),h=mi.dot(Mc),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,p=(a*h-o*l)*u;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,gi)===null?!1:gi.x>=0&&gi.y>=0&&gi.x+gi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,gi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,gi.x),l.addScaledVector(a,gi.y),l.addScaledVector(o,gi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Tc.setScalar(0),Ac.setScalar(0),wc.setScalar(0),Tc.fromBufferAttribute(t,e),Ac.fromBufferAttribute(t,n),wc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Tc,r.x),a.addScaledVector(Ac,r.y),a.addScaledVector(wc,r.z),a}static isFrontFacing(t,e,n,s){return Nn.subVectors(n,e),mi.subVectors(t,e),Nn.cross(mi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Nn.subVectors(this.c,this.b),mi.subVectors(this.a,this.b),Nn.cross(mi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Ls.subVectors(s,n),Ds.subVectors(r,n),bc.subVectors(t,n);let l=Ls.dot(bc),c=Ds.dot(bc);if(l<=0&&c<=0)return e.copy(n);Sc.subVectors(t,s);let h=Ls.dot(Sc),d=Ds.dot(Sc);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Ls,a);Ec.subVectors(t,r);let f=Ls.dot(Ec),p=Ds.dot(Ec);if(p>=0&&f<=p)return e.copy(r);let _=f*c-l*p;if(_<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(Ds,o);let m=h*p-f*d;if(m<=0&&d-h>=0&&f-p>=0)return Lu.subVectors(r,s),o=(d-h)/(d-h+(f-p)),e.copy(s).addScaledVector(Lu,o);let g=1/(m+_+u);return a=_*g,o=u*g,e.copy(n).addScaledVector(Ls,a).addScaledVector(Ds,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ni=class{constructor(t=new C(1/0,1/0,1/0),e=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Fn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Fn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Fn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Fn):Fn.fromBufferAttribute(r,a),Fn.applyMatrix4(t.matrixWorld),this.expandByPoint(Fn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ha.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ha.copy(n.boundingBox)),Ha.applyMatrix4(t.matrixWorld),this.union(Ha)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Fn),Fn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Tr),ka.subVectors(this.max,Tr),Ns.subVectors(t.a,Tr),Fs.subVectors(t.b,Tr),Os.subVectors(t.c,Tr),!Rc(vm,Ns,Fs,Os,ka)))return!1;Oi.subVectors(Fs,Ns),Bi.subVectors(Os,Fs),as.subVectors(Ns,Os);let e=[0,-Oi.z,Oi.y,0,-Bi.z,Bi.y,0,-as.z,as.y,Oi.z,0,-Oi.x,Bi.z,0,-Bi.x,as.z,0,-as.x,-Oi.y,Oi.x,0,-Bi.y,Bi.x,0,-as.y,as.x,0];return Rc(e,Ns,Fs,Os,ka)?(Va.crossVectors(Oi,Bi),e=[Va.x,Va.y,Va.z],Rc(e,Ns,Fs,Os,ka)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Fn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Fn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(_i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),_i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),_i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),_i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),_i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),_i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),_i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),_i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(_i),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},_i=[new C,new C,new C,new C,new C,new C,new C,new C],Fn=new C,Ha=new ni,Ns=new C,Fs=new C,Os=new C,Oi=new C,Bi=new C,as=new C,Tr=new C,ka=new C,Va=new C,os=new C,vm=[1,0,0,0,1,0,0,0,1];function Rc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){os.fromArray(i,r);let o=s.x*Math.abs(os.x)+s.y*Math.abs(os.y)+s.z*Math.abs(os.z),l=t.dot(os),c=e.dot(os),h=n.dot(os);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var De=new C,Ga=new tt,ym=0,Me=class extends ei{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ym++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Vd,this.updateRanges=[],this.gpuType=an,this.version=0,this._normalizationScale=t!==void 0?Th(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ga.fromBufferAttribute(this,e),Ga.applyMatrix3(t),this.setXY(e,Ga.x,Ga.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyMatrix3(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyMatrix4(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyNormalMatrix(t),this.setXYZ(e,De.x,De.y,De.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.transformDirection(t),this.setXYZ(e,De.x,De.y,De.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Yd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):$d(t,this.array)}};var us=class extends Me{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ds=class extends Me{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var It=class extends Me{constructor(t,e,n){super(new Float32Array(t),e,n)}},Mm=new ni,Ar=new C,Cc=new C,ii=class{constructor(t=new C,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Mm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ar.subVectors(t,this.center);let e=Ar.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ar,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Cc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ar.copy(t.center).add(Cc)),this.expandByPoint(Ar.copy(t.center).sub(Cc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},bm=0,Sn=new Kt,Uc=new Xe,Bs=new C,mn=new ni,wr=new ni,Zn=new C,Wa=new C,Xa=new C,le=class i extends ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bm++}),this.uuid=Ss(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Xp(t)?ds:us)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new qt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Sn.makeRotationFromQuaternion(t),this.applyMatrix4(Sn),this}rotateX(t){return Sn.makeRotationX(t),this.applyMatrix4(Sn),this}rotateY(t){return Sn.makeRotationY(t),this.applyMatrix4(Sn),this}rotateZ(t){return Sn.makeRotationZ(t),this.applyMatrix4(Sn),this}translate(t,e,n){return Sn.makeTranslation(t,e,n),this.applyMatrix4(Sn),this}scale(t,e,n){return Sn.makeScale(t,e,n),this.applyMatrix4(Sn),this}lookAt(t){return Uc.lookAt(t),Uc.updateMatrix(),this.applyMatrix4(Uc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Bs).negate(),this.translate(Bs.x,Bs.y,Bs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new It(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ni);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Vt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];mn.setFromBufferAttribute(r),this.morphTargetsRelative?(Wa.addVectors(this.boundingBox.min,mn.min),Xa.addVectors(this.boundingBox.max,mn.max),this.boundingBox.expandByPoint(Wa),this.boundingBox.expandByPoint(Xa)):(this.boundingBox.expandByPoint(mn.min),this.boundingBox.expandByPoint(mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Vt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ii);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Vt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(t){let n=this.boundingSphere.center;if(mn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];wr.setFromBufferAttribute(o),this.morphTargetsRelative?(Wa.addVectors(mn.min,wr.min),Xa.addVectors(mn.max,wr.max),mn.expandByPoint(Wa),mn.expandByPoint(Xa)):(mn.expandByPoint(wr.min),mn.expandByPoint(wr.max))}mn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Zn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Zn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Zn.fromBufferAttribute(o,c),l&&(Bs.fromBufferAttribute(t,c),Zn.add(Bs)),s=Math.max(s,n.distanceToSquared(Zn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Vt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Vt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Me(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let U=0;U<n.count;U++)o[U]=new C,l[U]=new C;let h=new C,d=new C,u=new C,f=new tt,p=new tt,_=new tt,m=new C,g=new C;function v(U,A,L){c[U]=c[A]=c[L]=1,h.fromBufferAttribute(n,U),d.fromBufferAttribute(n,A),u.fromBufferAttribute(n,L),f.fromBufferAttribute(r,U),p.fromBufferAttribute(r,A),_.fromBufferAttribute(r,L),d.sub(h),u.sub(h),p.sub(f),_.sub(f);let F=1/(p.x*_.y-_.x*p.y);isFinite(F)&&(m.copy(d).multiplyScalar(_.y).addScaledVector(u,-p.y).multiplyScalar(F),g.copy(u).multiplyScalar(p.x).addScaledVector(d,-_.x).multiplyScalar(F),o[U].add(m),o[A].add(m),o[L].add(m),l[U].add(g),l[A].add(g),l[L].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let U=0,A=M.length;U<A;++U){let L=M[U],F=L.start,I=L.count;for(let O=F,H=Math.min(t.count,F+I);O<H;O+=3)v(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let y=new C,w=new C,T=new C,x=new C;function S(U){T.fromBufferAttribute(s,U),x.copy(T);let A=o[U];y.copy(A),y.sub(T.multiplyScalar(T.dot(A))).normalize(),y.lengthSq()===0&&(Math.abs(x.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(x,y).normalize()),w.crossVectors(x,A);let F=w.dot(l[U])<0?-1:1;a.setXYZW(U,y.x,y.y,y.z,F)}for(let U=0,A=n.count;U<A;++U)c[U]&&S(U);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Me(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new C,r=new C,a=new C,o=new C,l=new C,c=new C,h=new C,d=new C;if(t)for(let u=0,f=t.count;u<f;u+=3){let p=t.getX(u+0),_=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,m),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Zn.fromBufferAttribute(t,e),Zn.normalize(),t.setXYZ(e,Zn.x,Zn.y,Zn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,p=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*h;for(let g=0;g<h;g++)u[p++]=c[f++]}return new Me(u,h,d)}if(this.index===null)return zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Ic=new C,Sm=new C,Em=new qt,On=class{constructor(t=new C(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Ic.subVectors(n,e).cross(Sm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Ic),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Em.getNormalMatrix(t),s=this.coplanarPoint(Ic).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Tm=0,Bn=class extends ei{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Tm++}),this.uuid=Ss(),this.name="",this.type="Material",this.blending=lr,this.side=$i,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nh,this.blendDst=ih,this.blendEquation=Ms,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new bt(0,0,0),this.blendAlpha=0,this.depthFunc=Ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xo,this.stencilZFail=xo,this.stencilZPass=xo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){zt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){zt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new bt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new On().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new tt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new tt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var xi=new C,Pc=new C,qa=new C,Ya=new C,fs=class{constructor(t=new C,e=new C(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,xi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=xi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(xi.copy(this.origin).addScaledVector(this.direction,e),xi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Pc.copy(t).add(e).multiplyScalar(.5),qa.copy(e).sub(t).normalize(),Ya.copy(this.origin).sub(Pc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(qa),o=Ya.dot(this.direction),l=-Ya.dot(qa),c=Ya.lengthSq(),h=Math.abs(1-a*a),d,u,f,p;if(h>0)if(d=a*l-o,u=a*o-l,p=r*h,d>=0)if(u>=-p)if(u<=p){let _=1/h;d*=_,u*=_,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-p?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=p?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Pc).addScaledVector(qa,u),f}intersectSphere(t,e){if(t.radius<0)return null;xi.subVectors(t.center,this.origin);let n=xi.dot(this.direction),s=xi.dot(xi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,xi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,u=t.y-a.y,f=t.z-a.z,p=e.x-a.x,_=e.y-a.y,m=e.z-a.z,g=n.x-a.x,v=n.y-a.y,M=n.z-a.z,y=Math.abs(l),w=Math.abs(c),T=Math.abs(h),x,S,U,A,L,F,I,O,H,X,V,j;if(y>=w&&y>=T?(U=l,F=d,H=p,j=g,l>=0?(x=c,S=h,A=u,L=f,I=_,O=m,X=v,V=M):(x=h,S=c,A=f,L=u,I=m,O=_,X=M,V=v)):w>=T?(U=c,F=u,H=_,j=v,c>=0?(x=h,S=l,A=f,L=d,I=m,O=p,X=M,V=g):(x=l,S=h,A=d,L=f,I=p,O=m,X=g,V=M)):(U=h,F=f,H=m,j=M,h>=0?(x=l,S=c,A=d,L=u,I=p,O=_,X=g,V=v):(x=c,S=l,A=u,L=d,I=_,O=p,X=v,V=g)),U===0)return null;let W=x/U,Q=S/U,ht=1/U,St=A-W*F,Yt=L-Q*F,Y=I-W*H,gt=O-Q*H,At=X-W*j,Ot=V-Q*j,_t=At*gt-Ot*Y,Bt=St*Ot-Yt*At,be=Y*Yt-gt*St;if(s){if(_t<0||Bt<0||be<0)return null}else if((_t<0||Bt<0||be<0)&&(_t>0||Bt>0||be>0))return null;let Ht=_t+Bt+be;if(Ht===0)return null;let ee=ht*(_t*F+Bt*H+be*j);return(Ht>0?ee<0:ee>0)?null:this.at(ee/Ht,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ue=class extends Bn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new tn,this.combine=fa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Du=new Kt,ls=new fs,$a=new ii,Nu=new C,Za=new C,Ja=new C,Ka=new C,Fu=new C,Ou=new C,Bu=new C,ja=new tt,Qa=new tt,to=new tt,Lc=new ve,eo=new ve,zu=new C,no=new C,Dt=class extends Xe{constructor(t=new le,e=new Ue){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){eo.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(Lc.fromBufferAttribute(a[c],e),o?eo.addScaledVector(Lc,d):eo.addScaledVector(Lc.sub(n),d))}n.add(eo)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),$a.copy(n.boundingSphere),$a.applyMatrix4(r),ls.copy(t.ray).recast(t.near),!($a.containsPoint(ls.origin)===!1&&(ls.intersectSphere($a,Nu)===null||ls.origin.distanceToSquared(Nu)>(t.far-t.near)**2))&&(Du.copy(r).invert(),ls.copy(t.ray).applyMatrix4(Du),!(n.boundingBox!==null&&ls.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ls)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,_=u.length;p<_;p++){let m=u[p],g=a[m.materialIndex],v=Math.max(m.start,f.start),M=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let y=v,w=M;y<w;y+=3){let T=o.getX(y),x=o.getX(y+1),S=o.getX(y+2);s=io(this,g,t,n,c,h,d,T,x,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let m=p,g=_;m<g;m+=3){let v=o.getX(m),M=o.getX(m+1),y=o.getX(m+2);s=io(this,a,t,n,c,h,d,v,M,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,_=u.length;p<_;p++){let m=u[p],g=a[m.materialIndex],v=Math.max(m.start,f.start),M=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let y=v,w=M;y<w;y+=3){let T=y,x=y+1,S=y+2;s=io(this,g,t,n,c,h,d,T,x,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=p,g=_;m<g;m+=3){let v=m,M=m+1,y=m+2;s=io(this,a,t,n,c,h,d,v,M,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Am(i,t,e,n,s,r,a,o){let l;if(t.side===$e?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===$i,o),l===null)return null;no.copy(o),no.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(no);return c<e.near||c>e.far?null:{distance:c,point:no.clone(),object:i}}function io(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Za),i.getVertexAttribute("position",l,Ja),i.getVertexAttribute("position",c,Ka);let h=Am(i,t,e,n,Za,Ja,Ka,zu);if(h){let d=new C;Gr.getBarycoord(zu,Za,Ja,Ka,d),s&&(i.getVertexAttribute("uv",o,ja),i.getVertexAttribute("uv",l,Qa),i.getVertexAttribute("uv",c,to),h.uv=new tt().addScaledVector(ja,d.x).addScaledVector(Qa,d.y).addScaledVector(to,d.z)),r&&(i.getVertexAttribute("uv1",o,ja),i.getVertexAttribute("uv1",l,Qa),i.getVertexAttribute("uv1",c,to),h.uv1=new tt().addScaledVector(ja,d.x).addScaledVector(Qa,d.y).addScaledVector(to,d.z)),a&&(i.getVertexAttribute("normal",o,Fu),i.getVertexAttribute("normal",l,Ou),i.getVertexAttribute("normal",c,Bu),h.normal=new C().addScaledVector(Fu,d.x).addScaledVector(Ou,d.y).addScaledVector(Bu,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new C,materialIndex:0};Gr.getNormal(Za,Ja,Ka,u.normal),h.face=u,h.barycoord=d}return h}var ps=class extends rn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Ae,h=Ae,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Js=class extends Me{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},zs=new Kt,Hu=new Kt,so=[],ku=new ni,wm=new Kt,Rr=new Dt,Cr=new ii,Tn=class extends Dt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Js(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,wm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ni),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,zs),ku.copy(t.boundingBox).applyMatrix4(zs),this.boundingBox.union(ku)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ii),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,zs),Cr.copy(t.boundingSphere).applyMatrix4(zs),this.boundingSphere.union(Cr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Rr.geometry=this.geometry,Rr.material=this.material,Rr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Cr.copy(this.boundingSphere),Cr.applyMatrix4(n),t.ray.intersectsSphere(Cr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,zs),Hu.multiplyMatrices(n,zs),Rr.matrixWorld=Hu,Rr.raycast(t,so);for(let a=0,o=so.length;a<o;a++){let l=so[a];l.instanceId=r,l.object=this,e.push(l)}so.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Js(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ps(new Float32Array(s*this.count),s,this.count,rl,an));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},cs=new ii,Rm=new tt(.5,.5),ro=new C,Hi=class{constructor(t=new On,e=new On,n=new On,s=new On,r=new On,a=new On){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=En,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],p=r[8],_=r[9],m=r[10],g=r[11],v=r[12],M=r[13],y=r[14],w=r[15];if(s[0].setComponents(c-a,f-h,g-p,w-v).normalize(),s[1].setComponents(c+a,f+h,g+p,w+v).normalize(),s[2].setComponents(c+o,f+d,g+_,w+M).normalize(),s[3].setComponents(c-o,f-d,g-_,w-M).normalize(),n)s[4].setComponents(l,u,m,y).normalize(),s[5].setComponents(c-l,f-u,g-m,w-y).normalize();else if(s[4].setComponents(c-l,f-u,g-m,w-y).normalize(),e===En)s[5].setComponents(c+l,f+u,g+m,w+y).normalize();else if(e===Xs)s[5].setComponents(l,u,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),cs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),cs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(cs)}intersectsSprite(t){cs.center.set(0,0,0);let e=Rm.distanceTo(t.center);return cs.radius=.7071067811865476+e,cs.applyMatrix4(t.matrixWorld),this.intersectsSphere(cs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ro.x=s.normal.x>0?t.max.x:t.min.x,ro.y=s.normal.y>0?t.max.y:t.min.y,ro.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ro)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Vu=new Kt,Io=class i{constructor(){this.coordinateSystem=En,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Vu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Hi),n[s].setFromProjectionMatrix(Vu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Hi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Ks=class extends Bn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new bt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Po=new C,Lo=new C,Gu=new Kt,Ur=new fs,ao=new ii,Dc=new C,Wu=new C,Do=class extends Xe{constructor(t=new le,e=new Ks){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Po.fromBufferAttribute(e,s-1),Lo.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Po.distanceTo(Lo);t.setAttribute("lineDistance",new It(n,1))}else zt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ao.copy(n.boundingSphere),ao.applyMatrix4(s),ao.radius+=r,t.ray.intersectsSphere(ao)===!1)return;Gu.copy(s).invert(),Ur.copy(t.ray).applyMatrix4(Gu);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let _=f,m=p-1;_<m;_+=c){let g=h.getX(_),v=h.getX(_+1),M=oo(this,t,Ur,l,g,v,_);M&&e.push(M)}if(this.isLineLoop){let _=h.getX(p-1),m=h.getX(f),g=oo(this,t,Ur,l,_,m,p-1);g&&e.push(g)}}else{let f=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let _=f,m=p-1;_<m;_+=c){let g=oo(this,t,Ur,l,_,_+1,_);g&&e.push(g)}if(this.isLineLoop){let _=oo(this,t,Ur,l,p-1,f,p-1);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function oo(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(Po.fromBufferAttribute(o,s),Lo.fromBufferAttribute(o,r),e.distanceSqToSegment(Po,Lo,Dc,Wu)>n)return;Dc.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Dc);if(!(c<t.near||c>t.far))return{distance:c,point:Wu.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Xu=new C,qu=new C,Wr=class extends Do{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Xu.fromBufferAttribute(e,s),qu.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Xu.distanceTo(qu);t.setAttribute("lineDistance",new It(n,1))}else zt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ms=class extends Bn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new bt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Yu=new Kt,Gc=new fs,lo=new ii,co=new C,ki=class extends Xe{constructor(t=new le,e=new ms){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),lo.copy(n.boundingSphere),lo.applyMatrix4(s),lo.radius+=r,t.ray.intersectsSphere(lo)===!1)return;Yu.copy(s).invert(),Gc.copy(t.ray).applyMatrix4(Yu);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=u,_=f;p<_;p++){let m=c.getX(p);co.fromBufferAttribute(d,m),$u(co,m,l,s,t,e,this)}}else{let u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let p=u,_=f;p<_;p++)co.fromBufferAttribute(d,p),$u(co,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function $u(i,t,e,n,s,r,a){let o=Gc.distanceSqToPoint(i);if(o<e){let l=new C;Gc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Xr=class extends rn{constructor(t=[],e=Si,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Vi=class extends rn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Mi=class extends rn{constructor(t,e,n=zn,s,r,a,o=Ae,l=Ae,c,h=ti,d=1){if(h!==ti&&h!==oi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ys(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},qr=class extends Mi{constructor(t,e=zn,n=Si,s,r,a=Ae,o=Ae,l,c=ti){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Yr=class extends rn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},cn=class i extends le{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new It(c,3)),this.setAttribute("normal",new It(h,3)),this.setAttribute("uv",new It(d,2));function p(_,m,g,v,M,y,w,T,x,S,U){let A=y/x,L=w/S,F=y/2,I=w/2,O=T/2,H=x+1,X=S+1,V=0,j=0,W=new C;for(let Q=0;Q<X;Q++){let ht=Q*L-I;for(let St=0;St<H;St++){let Yt=St*A-F;W[_]=Yt*v,W[m]=ht*M,W[g]=O,c.push(W.x,W.y,W.z),W[_]=0,W[m]=0,W[g]=T>0?1:-1,h.push(W.x,W.y,W.z),d.push(St/x),d.push(1-Q/S),V+=1}}for(let Q=0;Q<S;Q++)for(let ht=0;ht<x;ht++){let St=u+ht+H*Q,Yt=u+ht+H*(Q+1),Y=u+(ht+1)+H*(Q+1),gt=u+(ht+1)+H*Q;l.push(St,Yt,gt),l.push(Yt,Y,gt),j+=6}o.addGroup(f,j,U),f+=j,u+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},js=class i extends le{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,d=Math.PI/2*t,u=e,f=2*d+u,p=n*2+r,_=s+1,m=new C,g=new C;for(let v=0;v<=p;v++){let M=0,y=0,w=0,T=0;if(v<=n){let U=v/n,A=U*Math.PI/2;y=-h-t*Math.cos(A),w=t*Math.sin(A),T=-t*Math.cos(A),M=U*d}else if(v<=n+r){let U=(v-n)/r;y=-h+U*e,w=t,T=0,M=d+U*u}else{let U=(v-n-r)/n,A=U*Math.PI/2;y=h+t*Math.sin(A),w=t*Math.cos(A),T=t*Math.sin(A),M=d+u+U*d}let x=Math.max(0,Math.min(1,M/f)),S=0;v===0?S=-.5/s:v===p&&(S=.5/s);for(let U=0;U<=s;U++){let A=U/s,L=A*Math.PI*2,F=Math.sin(L),I=Math.cos(L);g.x=-w*I,g.y=y,g.z=w*F,o.push(g.x,g.y,g.z),m.set(-w*I,T,w*F),m.normalize(),l.push(m.x,m.y,m.z),c.push(A+S,x)}if(v>0){let U=(v-1)*_;for(let A=0;A<s;A++){let L=U+A,F=U+A+1,I=v*_+A,O=v*_+A+1;a.push(L,F,I),a.push(F,O,I)}}}this.setIndex(a),this.setAttribute("position",new It(o,3)),this.setAttribute("normal",new It(l,3)),this.setAttribute("uv",new It(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Gi=class i extends le{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new C,h=new tt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let f=n+d/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new It(a,3)),this.setAttribute("normal",new It(o,3)),this.setAttribute("uv",new It(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},si=class i extends le{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],p=0,_=[],m=n/2,g=0;v(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new It(d,3)),this.setAttribute("normal",new It(u,3)),this.setAttribute("uv",new It(f,2));function v(){let y=new C,w=new C,T=0,x=(e-t)/n;for(let S=0;S<=r;S++){let U=[],A=S/r,L=A*(e-t)+t;for(let F=0;F<=s;F++){let I=F/s,O=I*l+o,H=Math.sin(O),X=Math.cos(O);w.x=L*H,w.y=-A*n+m,w.z=L*X,d.push(w.x,w.y,w.z),y.set(H,x,X).normalize(),u.push(y.x,y.y,y.z),f.push(I,1-A),U.push(p++)}_.push(U)}for(let S=0;S<s;S++)for(let U=0;U<r;U++){let A=_[U][S],L=_[U+1][S],F=_[U+1][S+1],I=_[U][S+1];(t>0||U!==0)&&(h.push(A,L,I),T+=3),(e>0||U!==r-1)&&(h.push(L,F,I),T+=3)}c.addGroup(g,T,0),g+=T}function M(y){let w=p,T=new tt,x=new C,S=0,U=y===!0?t:e,A=y===!0?1:-1;for(let F=1;F<=s;F++)d.push(0,m*A,0),u.push(0,A,0),f.push(.5,.5),p++;let L=p;for(let F=0;F<=s;F++){let O=F/s*l+o,H=Math.cos(O),X=Math.sin(O);x.x=U*X,x.y=m*A,x.z=U*H,d.push(x.x,x.y,x.z),u.push(0,A,0),T.x=H*.5+.5,T.y=X*.5*A+.5,f.push(T.x,T.y),p++}for(let F=0;F<s;F++){let I=w+F,O=L+F;y===!0?h.push(O,O+1,I):h.push(O+1,O,I),S+=3}c.addGroup(g,S,y===!0?1:2),g+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},$r=class i extends si{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},No=class i extends le{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new It(r,3)),this.setAttribute("normal",new It(r.slice(),3)),this.setAttribute("uv",new It(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let M=new C,y=new C,w=new C;for(let T=0;T<e.length;T+=3)f(e[T+0],M),f(e[T+1],y),f(e[T+2],w),l(M,y,w,v)}function l(v,M,y,w){let T=w+1,x=[];for(let S=0;S<=T;S++){x[S]=[];let U=v.clone().lerp(y,S/T),A=M.clone().lerp(y,S/T),L=T-S;for(let F=0;F<=L;F++)F===0&&S===T?x[S][F]=U:x[S][F]=U.clone().lerp(A,F/L)}for(let S=0;S<T;S++)for(let U=0;U<2*(T-S)-1;U++){let A=Math.floor(U/2);U%2===0?(u(x[S][A+1]),u(x[S+1][A]),u(x[S][A])):(u(x[S][A+1]),u(x[S+1][A+1]),u(x[S+1][A]))}}function c(v){let M=new C;for(let y=0;y<r.length;y+=3)M.x=r[y+0],M.y=r[y+1],M.z=r[y+2],M.normalize().multiplyScalar(v),r[y+0]=M.x,r[y+1]=M.y,r[y+2]=M.z}function h(){let v=new C;for(let M=0;M<r.length;M+=3){v.x=r[M+0],v.y=r[M+1],v.z=r[M+2];let y=m(v)/2/Math.PI+.5,w=g(v)/Math.PI+.5;a.push(y,1-w)}p(),d()}function d(){for(let v=0;v<a.length;v+=6){let M=a[v+0],y=a[v+2],w=a[v+4],T=Math.max(M,y,w),x=Math.min(M,y,w);T>.9&&x<.1&&(M<.2&&(a[v+0]+=1),y<.2&&(a[v+2]+=1),w<.2&&(a[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function f(v,M){let y=v*3;M.x=t[y+0],M.y=t[y+1],M.z=t[y+2]}function p(){let v=new C,M=new C,y=new C,w=new C,T=new tt,x=new tt,S=new tt;for(let U=0,A=0;U<r.length;U+=9,A+=6){v.set(r[U+0],r[U+1],r[U+2]),M.set(r[U+3],r[U+4],r[U+5]),y.set(r[U+6],r[U+7],r[U+8]),T.set(a[A+0],a[A+1]),x.set(a[A+2],a[A+3]),S.set(a[A+4],a[A+5]),w.copy(v).add(M).add(y).divideScalar(3);let L=m(w);_(T,A+0,v,L),_(x,A+2,M,L),_(S,A+4,y,L)}}function _(v,M,y,w){w<0&&v.x===1&&(a[M]=v.x-1),y.x===0&&y.z===0&&(a[M]=w/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var _n=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){zt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new tt:new C);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new C,s=[],r=[],a=[],o=new C,l=new Kt;for(let f=0;f<=t;f++){let p=f/t;s[f]=this.getTangentAt(p,new C)}r[0]=new C,a[0]=new C;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(Qt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Qt(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Qs=class extends _n{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new tt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Fo=class extends Qs{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Ah(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,f*=h,s(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Zu=new C,Ju=new C,Nc=new Ah,Fc=new Ah,Oc=new Ah,Oo=class extends _n{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new C){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Ju.subVectors(s[0],s[1]).add(s[0]),c=Ju);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Zu.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Zu),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),f),_=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(h),f);_<1e-4&&(_=1),p<1e-4&&(p=_),m<1e-4&&(m=_),Nc.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,p,_,m),Fc.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,p,_,m),Oc.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,p,_,m)}else this.curveType==="catmullrom"&&(Nc.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Fc.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Oc.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(Nc.calc(l),Fc.calc(l),Oc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new C().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Ku(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Cm(i,t){let e=1-i;return e*e*t}function Um(i,t){return 2*(1-i)*i*t}function Im(i,t){return i*i*t}function Dr(i,t,e,n){return Cm(i,t)+Um(i,e)+Im(i,n)}function Pm(i,t){let e=1-i;return e*e*e*t}function Lm(i,t){let e=1-i;return 3*e*e*i*t}function Dm(i,t){return 3*(1-i)*i*i*t}function Nm(i,t){return i*i*i*t}function Nr(i,t,e,n,s){return Pm(i,t)+Lm(i,e)+Dm(i,n)+Nm(i,s)}var Zr=class extends _n{constructor(t=new tt,e=new tt,n=new tt,s=new tt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new tt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Nr(t,s.x,r.x,a.x,o.x),Nr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Bo=class extends _n{constructor(t=new C,e=new C,n=new C,s=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new C){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Nr(t,s.x,r.x,a.x,o.x),Nr(t,s.y,r.y,a.y,o.y),Nr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Jr=class extends _n{constructor(t=new tt,e=new tt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new tt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new tt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},zo=class extends _n{constructor(t=new C,e=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new C){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new C){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Kr=class extends _n{constructor(t=new tt,e=new tt,n=new tt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new tt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Dr(t,s.x,r.x,a.x),Dr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},gs=class extends _n{constructor(t=new C,e=new C,n=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new C){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Dr(t,s.x,r.x,a.x),Dr(t,s.y,r.y,a.y),Dr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},jr=class extends _n{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new tt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(Ku(o,l.x,c.x,h.x,d.x),Ku(o,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new tt().fromArray(s))}return this}},Ho=Object.freeze({__proto__:null,ArcCurve:Fo,CatmullRomCurve3:Oo,CubicBezierCurve:Zr,CubicBezierCurve3:Bo,EllipseCurve:Qs,LineCurve:Jr,LineCurve3:zo,QuadraticBezierCurve:Kr,QuadraticBezierCurve3:gs,SplineCurve:jr}),ko=class extends _n{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ho[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Ho[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},bi=class extends ko{constructor(t){super(),this.type="Path",this.currentPoint=new tt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Jr(this.currentPoint.clone(),new tt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Kr(this.currentPoint.clone(),new tt(t,e),new tt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Zr(this.currentPoint.clone(),new tt(t,e),new tt(n,s),new tt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new jr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new Qs(t,e,n,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},An=class extends bi{constructor(t){super(t),this.uuid=Ss(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new bi().fromJSON(s))}return this}};function Fm(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Jd(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=km(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,d=l;for(let u=e;u<s;u+=e){let f=i[u],p=i[u+1];f<o&&(o=f),p<l&&(l=p),f>h&&(h=f),p>d&&(d=p)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return Qr(r,a,e,o,l,c,0),a}function Jd(i,t,e,n,s){let r;if(s===jm(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=ju(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=ju(a/n|0,i[a],i[a+1],r);return r&&tr(r,r.next)&&(ea(r),r=r.next),r}function _s(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(tr(e,e.next)||Te(e.prev,e,e.next)===0)){if(ea(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Qr(i,t,e,n,s,r,a){if(!i)return;!a&&r&&qm(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Bm(i,n,s,r):Om(i)){t.push(l.i,i.i,c.i),ea(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=zm(_s(i),t),Qr(i,t,e,n,s,r,2)):a===2&&Hm(i,t,e,n,s,r):Qr(_s(i),t,e,n,s,r,1);break}}}function Om(i){let t=i.prev,e=i,n=i.next;if(Te(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),d=Math.min(o,l,c),u=Math.max(s,r,a),f=Math.max(o,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=u&&p.y>=d&&p.y<=f&&Ir(s,o,r,l,a,c,p.x,p.y)&&Te(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Bm(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Te(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,u=a.y,f=Math.min(o,l,c),p=Math.min(h,d,u),_=Math.max(o,l,c),m=Math.max(h,d,u),g=Wc(f,p,t,e,n),v=Wc(_,m,t,e,n),M=i.prevZ,y=i.nextZ;for(;M&&M.z>=g&&y&&y.z<=v;){if(M.x>=f&&M.x<=_&&M.y>=p&&M.y<=m&&M!==s&&M!==a&&Ir(o,h,l,d,c,u,M.x,M.y)&&Te(M.prev,M,M.next)>=0||(M=M.prevZ,y.x>=f&&y.x<=_&&y.y>=p&&y.y<=m&&y!==s&&y!==a&&Ir(o,h,l,d,c,u,y.x,y.y)&&Te(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;M&&M.z>=g;){if(M.x>=f&&M.x<=_&&M.y>=p&&M.y<=m&&M!==s&&M!==a&&Ir(o,h,l,d,c,u,M.x,M.y)&&Te(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;y&&y.z<=v;){if(y.x>=f&&y.x<=_&&y.y>=p&&y.y<=m&&y!==s&&y!==a&&Ir(o,h,l,d,c,u,y.x,y.y)&&Te(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function zm(i,t){let e=i;do{let n=e.prev,s=e.next.next;!tr(n,s)&&jd(n,e,e.next,s)&&ta(n,s)&&ta(s,n)&&(t.push(n.i,e.i,s.i),ea(e),ea(e.next),e=i=s),e=e.next}while(e!==i);return _s(e)}function Hm(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Zm(a,o)){let l=Qd(a,o);a=_s(a,a.next),l=_s(l,l.next),Qr(a,t,e,n,s,r,0),Qr(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function km(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Jd(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push($m(c))}s.sort(Vm);for(let r=0;r<s.length;r++)e=Gm(s[r],e);return e}function Vm(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Gm(i,t){let e=Wm(i,t);if(!e)return t;let n=Qd(e,i);return _s(n,n.next),_s(e,e.next)}function Wm(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(tr(i,e))return e;do{if(tr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,a=e.x<e.next.x?e:e.next,d===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Kd(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let d=Math.abs(s-e.y)/(n-e.x);ta(e,i)&&(d<h||d===h&&(e.x>a.x||e.x===a.x&&Xm(a,e)))&&(a=e,h=d)}e=e.next}while(e!==o);return a}function Xm(i,t){return Te(i.prev,i,t.prev)<0&&Te(t.next,i,i.next)<0}function qm(i,t,e,n){let s=i;do s.z===0&&(s.z=Wc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Ym(s)}function Ym(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Wc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function $m(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Kd(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Ir(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Kd(i,t,e,n,s,r,a,o)}function Zm(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Jm(i,t)&&(ta(i,t)&&ta(t,i)&&Km(i,t)&&(Te(i.prev,i,t.prev)||Te(i,t.prev,t))||tr(i,t)&&Te(i.prev,i,i.next)>0&&Te(t.prev,t,t.next)>0)}function Te(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function tr(i,t){return i.x===t.x&&i.y===t.y}function jd(i,t,e,n){let s=uo(Te(i,t,e)),r=uo(Te(i,t,n)),a=uo(Te(e,n,i)),o=uo(Te(e,n,t));return!!(s!==r&&a!==o||s===0&&ho(i,e,t)||r===0&&ho(i,n,t)||a===0&&ho(e,i,n)||o===0&&ho(e,t,n))}function ho(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function uo(i){return i>0?1:i<0?-1:0}function Jm(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&jd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ta(i,t){return Te(i.prev,i,i.next)<0?Te(i,t,i.next)>=0&&Te(i,i.prev,t)>=0:Te(i,t,i.prev)<0||Te(i,i.next,t)<0}function Km(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Qd(i,t){let e=Xc(i.i,i.x,i.y),n=Xc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function ju(i,t,e,n){let s=Xc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ea(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Xc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function jm(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var qc=class{static triangulate(t,e,n=2){return Fm(t,e,n)}},Qn=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Qu(t),td(n,t);let a=t.length;e.forEach(Qu);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,td(n,e[l]);let o=qc.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Qu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function td(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var ri=class i extends le{constructor(t=new An([new tt(.5,.5),new tt(-.5,.5),new tt(-.5,-.5),new tt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new It(s,3)),this.setAttribute("uv",new It(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:Qm,M,y=!1,w,T,x,S;if(g){M=g.getSpacedPoints(h),y=!0,u=!1;let K=g.isCatmullRomCurve3?g.closed:!1;w=g.computeFrenetFrames(h,K),T=new C,x=new C,S=new C}u||(m=0,f=0,p=0,_=0);let U=o.extractPoints(c),A=U.shape,L=U.holes;!Qn.isClockWise(A)&&(A=A.reverse());for(let K=0,lt=L.length;K<lt;K++){let rt=L[K];Qn.isClockWise(rt)&&(L[K]=rt.reverse())}function I(K){let rt=10000000000000001e-36,Tt=K[0];for(let pt=1;pt<=K.length;pt++){let Zt=pt%K.length,Nt=K[Zt],ne=Nt.x-Tt.x,re=Nt.y-Tt.y,ue=ne*ne+re*re,N=Math.max(Math.abs(Nt.x),Math.abs(Nt.y),Math.abs(Tt.x),Math.abs(Tt.y)),Pe=rt*N*N;if(ue<=Pe){K.splice(Zt,1),pt--;continue}Tt=Nt}}I(A),L.forEach(I);let O=L.length,H=A;for(let K=0;K<O;K++){let lt=L[K];A=A.concat(lt)}function X(K,lt,rt){return lt||Vt("ExtrudeGeometry: vec does not exist"),K.clone().addScaledVector(lt,rt)}let V=A.length;function j(K,lt,rt){let Tt,pt,Zt,Nt=K.x-lt.x,ne=K.y-lt.y,re=rt.x-K.x,ue=rt.y-K.y,N=Nt*Nt+ne*ne,Pe=Nt*ue-ne*re;if(Math.abs(Pe)>Number.EPSILON){let ie=Math.sqrt(N),_e=Math.sqrt(re*re+ue*ue),at=lt.x-ne/ie,Re=lt.y+Nt/ie,kt=rt.x-ue/_e,Xt=rt.y+re/_e,R=((kt-at)*ue-(Xt-Re)*re)/(Nt*ue-ne*re);Tt=at+Nt*R-K.x,pt=Re+ne*R-K.y;let b=Tt*Tt+pt*pt;if(b<=2)return new tt(Tt,pt);Zt=Math.sqrt(b/2)}else{let ie=!1;Nt>Number.EPSILON?re>Number.EPSILON&&(ie=!0):Nt<-Number.EPSILON?re<-Number.EPSILON&&(ie=!0):Math.sign(ne)===Math.sign(ue)&&(ie=!0),ie?(Tt=-ne,pt=Nt,Zt=Math.sqrt(N)):(Tt=Nt,pt=ne,Zt=Math.sqrt(N/2))}return new tt(Tt/Zt,pt/Zt)}let W=[];for(let K=0,lt=H.length,rt=lt-1,Tt=K+1;K<lt;K++,rt++,Tt++)rt===lt&&(rt=0),Tt===lt&&(Tt=0),W[K]=j(H[K],H[rt],H[Tt]);let Q=[],ht,St=W.concat();for(let K=0,lt=O;K<lt;K++){let rt=L[K];ht=[];for(let Tt=0,pt=rt.length,Zt=pt-1,Nt=Tt+1;Tt<pt;Tt++,Zt++,Nt++)Zt===pt&&(Zt=0),Nt===pt&&(Nt=0),ht[Tt]=j(rt[Tt],rt[Zt],rt[Nt]);Q.push(ht),St=St.concat(ht)}let Yt;if(m===0)Yt=Qn.triangulateShape(H,L);else{let K=[],lt=[];for(let rt=0;rt<m;rt++){let Tt=rt/m,pt=f*Math.cos(Tt*Math.PI/2),Zt=p*Math.sin(Tt*Math.PI/2)+_;for(let Nt=0,ne=H.length;Nt<ne;Nt++){let re=X(H[Nt],W[Nt],Zt);Bt(re.x,re.y,-pt),Tt===0&&K.push(re)}for(let Nt=0,ne=O;Nt<ne;Nt++){let re=L[Nt];ht=Q[Nt];let ue=[];for(let N=0,Pe=re.length;N<Pe;N++){let ie=X(re[N],ht[N],Zt);Bt(ie.x,ie.y,-pt),Tt===0&&ue.push(ie)}Tt===0&&lt.push(ue)}}Yt=Qn.triangulateShape(K,lt)}let Y=Yt.length,gt=p+_;for(let K=0;K<V;K++){let lt=u?X(A[K],St[K],gt):A[K];y?(x.copy(w.normals[0]).multiplyScalar(lt.x),T.copy(w.binormals[0]).multiplyScalar(lt.y),S.copy(M[0]).add(x).add(T),Bt(S.x,S.y,S.z)):Bt(lt.x,lt.y,0)}for(let K=1;K<=h;K++)for(let lt=0;lt<V;lt++){let rt=u?X(A[lt],St[lt],gt):A[lt];y?(x.copy(w.normals[K]).multiplyScalar(rt.x),T.copy(w.binormals[K]).multiplyScalar(rt.y),S.copy(M[K]).add(x).add(T),Bt(S.x,S.y,S.z)):Bt(rt.x,rt.y,d/h*K)}for(let K=m-1;K>=0;K--){let lt=K/m,rt=f*Math.cos(lt*Math.PI/2),Tt=p*Math.sin(lt*Math.PI/2)+_;for(let pt=0,Zt=H.length;pt<Zt;pt++){let Nt=X(H[pt],W[pt],Tt);Bt(Nt.x,Nt.y,d+rt)}for(let pt=0,Zt=L.length;pt<Zt;pt++){let Nt=L[pt];ht=Q[pt];for(let ne=0,re=Nt.length;ne<re;ne++){let ue=X(Nt[ne],ht[ne],Tt);y?Bt(ue.x,ue.y+M[h-1].y,M[h-1].x+rt):Bt(ue.x,ue.y,d+rt)}}}At(),Ot();function At(){let K=s.length/3;if(u){let lt=0,rt=V*lt;for(let Tt=0;Tt<Y;Tt++){let pt=Yt[Tt];be(pt[2]+rt,pt[1]+rt,pt[0]+rt)}lt=h+m*2,rt=V*lt;for(let Tt=0;Tt<Y;Tt++){let pt=Yt[Tt];be(pt[0]+rt,pt[1]+rt,pt[2]+rt)}}else{for(let lt=0;lt<Y;lt++){let rt=Yt[lt];be(rt[2],rt[1],rt[0])}for(let lt=0;lt<Y;lt++){let rt=Yt[lt];be(rt[0]+V*h,rt[1]+V*h,rt[2]+V*h)}}n.addGroup(K,s.length/3-K,0)}function Ot(){let K=s.length/3,lt=0;_t(H,lt),lt+=H.length;for(let rt=0,Tt=L.length;rt<Tt;rt++){let pt=L[rt];_t(pt,lt),lt+=pt.length}n.addGroup(K,s.length/3-K,1)}function _t(K,lt){let rt=K.length;for(;--rt>=0;){let Tt=rt,pt=rt-1;pt<0&&(pt=K.length-1);for(let Zt=0,Nt=h+m*2;Zt<Nt;Zt++){let ne=V*Zt,re=V*(Zt+1),ue=lt+Tt+ne,N=lt+pt+ne,Pe=lt+pt+re,ie=lt+Tt+re;Ht(ue,N,Pe,ie)}}}function Bt(K,lt,rt){l.push(K),l.push(lt),l.push(rt)}function be(K,lt,rt){ee(K),ee(lt),ee(rt);let Tt=s.length/3,pt=v.generateTopUV(n,s,Tt-3,Tt-2,Tt-1);ce(pt[0]),ce(pt[1]),ce(pt[2])}function Ht(K,lt,rt,Tt){ee(K),ee(lt),ee(Tt),ee(lt),ee(rt),ee(Tt);let pt=s.length/3,Zt=v.generateSideWallUV(n,s,pt-6,pt-3,pt-2,pt-1);ce(Zt[0]),ce(Zt[1]),ce(Zt[3]),ce(Zt[1]),ce(Zt[2]),ce(Zt[3])}function ee(K){s.push(l[K*3+0]),s.push(l[K*3+1]),s.push(l[K*3+2])}function ce(K){r.push(K.x),r.push(K.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return t0(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Ho[s.type]().fromJSON(s)),new i(n,t.options)}},Qm={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new tt(r,a),new tt(o,l),new tt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],u=t[s*3],f=t[s*3+1],p=t[s*3+2],_=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new tt(a,1-l),new tt(c,1-d),new tt(u,1-p),new tt(_,1-g)]:[new tt(o,1-l),new tt(h,1-d),new tt(f,1-p),new tt(m,1-g)]}};function t0(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var xs=class i extends No{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},er=class i extends le{constructor(t=[new tt(0,-.5),new tt(.5,0),new tt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Qt(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,d=new C,u=new tt,f=new C,p=new C,_=new C,m=0,g=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:m=t[v+1].x-t[v].x,g=t[v+1].y-t[v].y,f.x=g*1,f.y=-m,f.z=g*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:m=t[v+1].x-t[v].x,g=t[v+1].y-t[v].y,f.x=g*1,f.y=-m,f.z=g*0,p.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(p)}for(let v=0;v<=e;v++){let M=n+v*h*s,y=Math.sin(M),w=Math.cos(M);for(let T=0;T<=t.length-1;T++){d.x=t[T].x*y,d.y=t[T].y,d.z=t[T].x*w,a.push(d.x,d.y,d.z),u.x=v/e,u.y=T/(t.length-1),o.push(u.x,u.y);let x=l[3*T+0]*y,S=l[3*T+1],U=l[3*T+0]*w;c.push(x,S,U)}}for(let v=0;v<e;v++)for(let M=0;M<t.length-1;M++){let y=M+v*t.length,w=y,T=y+t.length,x=y+t.length+1,S=y+1;r.push(w,T,S),r.push(x,S,T)}this.setIndex(r),this.setAttribute("position",new It(a,3)),this.setAttribute("uv",new It(o,2)),this.setAttribute("normal",new It(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var hn=class i extends le{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=t/o,u=e/l,f=[],p=[],_=[],m=[];for(let g=0;g<h;g++){let v=g*u-a;for(let M=0;M<c;M++){let y=M*d-r;p.push(y,-v,0),_.push(0,0,1),m.push(M/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<o;v++){let M=v+c*g,y=v+c*(g+1),w=v+1+c*(g+1),T=v+1+c*g;f.push(M,y,T),f.push(y,w,T)}this.setIndex(f),this.setAttribute("position",new It(p,3)),this.setAttribute("normal",new It(_,3)),this.setAttribute("uv",new It(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var na=class i extends le{constructor(t=new An([new tt(0,.5),new tt(-.5,-.5),new tt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new It(s,3)),this.setAttribute("normal",new It(r,3)),this.setAttribute("uv",new It(a,2));function c(h){let d=s.length/3,u=h.extractPoints(e),f=u.shape,p=u.holes;Qn.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,g=p.length;m<g;m++){let v=p[m];Qn.isClockWise(v)===!0&&(p[m]=v.reverse())}let _=Qn.triangulateShape(f,p);for(let m=0,g=p.length;m<g;m++){let v=p[m];f=f.concat(v)}for(let m=0,g=f.length;m<g;m++){let v=f[m];s.push(v.x,v.y,0),r.push(0,0,1),a.push(v.x,v.y)}for(let m=0,g=_.length;m<g;m++){let v=_[m],M=v[0]+d,y=v[1]+d,w=v[2]+d;n.push(M,y,w),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return e0(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function e0(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Fe=class i extends le{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new C,u=new C,f=[],p=[],_=[],m=[];for(let g=0;g<=n;g++){let v=[],M=g/n,y=a+M*o,w=t*Math.cos(y),T=Math.sqrt(t*t-w*w),x=0;g===0&&a===0?x=.5/e:g===n&&l===Math.PI&&(x=-.5/e);for(let S=0;S<=e;S++){let U=S/e,A=s+U*r;d.x=-T*Math.cos(A),d.y=w,d.z=T*Math.sin(A),p.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),m.push(U+x,1-M),v.push(c++)}h.push(v)}for(let g=0;g<n;g++)for(let v=0;v<e;v++){let M=h[g][v+1],y=h[g][v],w=h[g+1][v],T=h[g+1][v+1];(g!==0||a>0)&&f.push(M,y,T),(g!==n-1||l<Math.PI)&&f.push(y,w,T)}this.setIndex(f),this.setAttribute("position",new It(p,3)),this.setAttribute("normal",new It(_,3)),this.setAttribute("uv",new It(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Wi=class i extends le{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=new C,f=new C,p=new C;for(let _=0;_<=n;_++){let m=a+_/n*o;for(let g=0;g<=s;g++){let v=g/s*r;f.x=(t+e*Math.cos(m))*Math.cos(v),f.y=(t+e*Math.cos(m))*Math.sin(v),f.z=e*Math.sin(m),c.push(f.x,f.y,f.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),p.subVectors(f,u).normalize(),h.push(p.x,p.y,p.z),d.push(g/s),d.push(_/n)}}for(let _=1;_<=n;_++)for(let m=1;m<=s;m++){let g=(s+1)*_+m-1,v=(s+1)*(_-1)+m-1,M=(s+1)*(_-1)+m,y=(s+1)*_+m;l.push(g,v,y),l.push(v,M,y)}this.setIndex(l),this.setAttribute("position",new It(c,3)),this.setAttribute("normal",new It(h,3)),this.setAttribute("uv",new It(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var ia=class i extends le{constructor(t=new gs(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new C,l=new C,c=new tt,h=new C,d=[],u=[],f=[],p=[];_(),this.setIndex(p),this.setAttribute("position",new It(d,3)),this.setAttribute("normal",new It(u,3)),this.setAttribute("uv",new It(f,2));function _(){for(let M=0;M<e;M++)m(M);m(r===!1?e:0),v(),g()}function m(M){h=t.getPointAt(M/e,h);let y=a.normals[M],w=a.binormals[M];for(let T=0;T<=s;T++){let x=T/s*Math.PI*2,S=Math.sin(x),U=-Math.cos(x);l.x=U*y.x+S*w.x,l.y=U*y.y+S*w.y,l.z=U*y.z+S*w.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,d.push(o.x,o.y,o.z)}}function g(){for(let M=1;M<=e;M++)for(let y=1;y<=s;y++){let w=(s+1)*(M-1)+(y-1),T=(s+1)*M+(y-1),x=(s+1)*M+y,S=(s+1)*(M-1)+y;p.push(w,T,S),p.push(T,x,S)}}function v(){for(let M=0;M<=e;M++)for(let y=0;y<=s;y++)c.x=M/e,c.y=y/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Ho[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Es(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(ed(s))s.isRenderTargetTexture?(zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(ed(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function en(i){let t={};for(let e=0;e<i.length;e++){let n=Es(i[e]);for(let s in n)t[s]=n[s]}return t}function ed(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function n0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function wh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:oe.workingColorSpace}var tf={clone:Es,merge:en},i0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,s0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,un=class extends Bn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=i0,this.fragmentShader=s0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Es(t.uniforms),this.uniformsGroups=n0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new bt().setHex(s.value);break;case"v2":this.uniforms[n].value=new tt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new C().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ve().fromArray(s.value);break;case"m3":this.uniforms[n].value=new qt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Kt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Vo=class extends un{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var nr=class extends Bn{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new bt(16777215),this.specular=new bt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Sa,this.normalScale=new tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new tn,this.combine=fa,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var de=class extends Bn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Sa,this.normalScale=new tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new tn,this.combine=fa,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ir=class extends Bn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Dd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Go=class extends Bn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Hs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function fo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Xi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Wo=class extends Xi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Hc,endingEnd:Hc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case kc:r=t,o=2*e-n;break;case Vc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case kc:a=t,l=2*n-e;break;case Vc:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,p=(n-e)/(s-e),_=p*p,m=_*p,g=-u*m+2*u*_-u*p,v=(1+u)*m+(-1.5-2*u)*_+(-.5+u)*p+1,M=(-1-f)*m+(1.5+f)*_+.5*p,y=f*m-f*_;for(let w=0;w!==o;++w)r[w]=g*a[h+w]+v*a[c+w]+M*a[l+w]+y*a[d+w];return r}},Xo=class extends Xi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},qo=class extends Xi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Yo=class extends Xi{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let p=(n-e)/(s-e),_=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*_+a[l+m]*p;return r}let u=o*2,f=t-1;for(let p=0;p!==o;++p){let _=a[c+p],m=a[l+p],g=f*u+p*2,v=d[g],M=d[g+1],y=t*u+p*2,w=h[y],T=h[y+1],x=a0(n,e,v,w,s);r[p]=ef(x,_,M,T,m)}return r}};function ef(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function r0(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function a0(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=ef(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=r0(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var xn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Hs(e,this.TimeBufferType),this.values=Hs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Hs(t.times,Array),values:Hs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),fo(t.settings)&&(n.settings={inTangents:Hs(t.settings.inTangents,Array),outTangents:Hs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new qo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Xo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Wo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Yo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Fr:e=this.InterpolantFactoryMethodDiscrete;break;case wo:e=this.InterpolantFactoryMethodLinear;break;case _o:e=this.InterpolantFactoryMethodSmooth;break;case zc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return zt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Fr;case this.InterpolantFactoryMethodLinear:return wo;case this.InterpolantFactoryMethodSmooth:return _o;case this.InterpolantFactoryMethodBezier:return zc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;fo(this.settings)&&(nd(this.settings.inTangents,t),nd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;fo(this.settings)&&(id(this.settings.inTangents,t),id(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Vt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Vt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Vt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Vt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Yp(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Vt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===_o,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*n,u=d-n,f=d+n;for(let p=0;p!==n;++p){let _=e[d+p];if(_!==e[u+p]||_!==e[f+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,u=a*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,fo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function nd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function id(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}xn.prototype.ValueTypeName="";xn.prototype.TimeBufferType=Float32Array;xn.prototype.ValueBufferType=Float32Array;xn.prototype.DefaultInterpolation=wo;var qi=class extends xn{constructor(t,e,n){super(t,e,n)}};qi.prototype.ValueTypeName="bool";qi.prototype.ValueBufferType=Array;qi.prototype.DefaultInterpolation=Fr;qi.prototype.InterpolantFactoryMethodLinear=void 0;qi.prototype.InterpolantFactoryMethodSmooth=void 0;var $o=class extends xn{constructor(t,e,n,s){super(t,e,n,s)}};$o.prototype.ValueTypeName="color";var Zo=class extends xn{constructor(t,e,n,s){super(t,e,n,s)}};Zo.prototype.ValueTypeName="number";var Jo=class extends Xi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Ne.slerpFlat(r,0,a,c-o,a,c,l);return r}},sa=class extends xn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Jo(this.times,this.values,this.getValueSize(),t)}};sa.prototype.ValueTypeName="quaternion";sa.prototype.InterpolantFactoryMethodSmooth=void 0;var Yi=class extends xn{constructor(t,e,n){super(t,e,n)}};Yi.prototype.ValueTypeName="string";Yi.prototype.ValueBufferType=Array;Yi.prototype.DefaultInterpolation=Fr;Yi.prototype.InterpolantFactoryMethodLinear=void 0;Yi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ko=class extends xn{constructor(t,e,n,s){super(t,e,n,s)}};Ko.prototype.ValueTypeName="vector";var jo=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},nf=new jo,Qo=class{constructor(t){this.manager=t!==void 0?t:nf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Qo.DEFAULT_MATERIAL_NAME="__DEFAULT";var vs=class extends Xe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new bt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ra=class extends vs{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Xe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new bt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Bc=new Kt,sd=new C,rd=new C,sr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new tt(512,512),this.mapType=dn,this.map=null,this.mapPass=null,this.matrix=new Kt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Hi,this._frameExtents=new tt(1,1),this._viewportCount=1,this._viewports=[new ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;sd.setFromMatrixPosition(t.matrixWorld),e.position.copy(sd),rd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(rd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Bc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Bc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Xs||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Bc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},po=new C,mo=new Ne,Jn=new C,aa=class extends Xe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Kt,this.projectionMatrix=new Kt,this.projectionMatrixInverse=new Kt,this.coordinateSystem=En,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(po,mo,Jn),Jn.x===1&&Jn.y===1&&Jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(po,mo,Jn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(po,mo,Jn),Jn.x===1&&Jn.y===1&&Jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(po,mo,Jn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},zi=new C,ad=new tt,od=new tt,qe=class extends aa{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=hs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Pr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return hs*2*Math.atan(Math.tan(Pr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(zi.x,zi.y).multiplyScalar(-t/zi.z),zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(zi.x,zi.y).multiplyScalar(-t/zi.z)}getViewSize(t,e){return this.getViewBounds(t,ad,od),e.subVectors(od,ad)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Pr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Yc=class extends sr{constructor(){super(new qe(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=hs*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},rr=class extends vs{constructor(t,e,n=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Xe.DEFAULT_UP),this.updateMatrix(),this.target=new Xe,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Yc}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},$c=class extends sr{constructor(){super(new qe(90,1,.5,500)),this.isPointLightShadow=!0}},oa=class extends vs{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new $c}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},la=class extends aa{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Zc=class extends sr{constructor(){super(new la(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ca=class extends vs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xe.DEFAULT_UP),this.updateMatrix(),this.target=new Xe,this.shadow=new Zc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var ha=class extends le{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var ks=-90,Vs=1,ar=class extends Xe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new qe(ks,Vs,t,e);s.layers=this.layers,this.add(s);let r=new qe(ks,Vs,t,e);r.layers=this.layers,this.add(r);let a=new qe(ks,Vs,t,e);a.layers=this.layers,this.add(a);let o=new qe(ks,Vs,t,e);o.layers=this.layers,this.add(o);let l=new qe(ks,Vs,t,e);l.layers=this.layers,this.add(l);let c=new qe(ks,Vs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===En)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Xs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},tl=class extends qe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Rh="\\[\\]\\.:\\/",o0=new RegExp("["+Rh+"]","g"),Ch="[^"+Rh+"]",l0="[^"+Rh.replace("\\.","")+"]",c0=/((?:WC+[\/:])*)/.source.replace("WC",Ch),h0=/(WCOD+)?/.source.replace("WCOD",l0),u0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ch),d0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ch),f0=new RegExp("^"+c0+h0+u0+d0+"$"),p0=["material","materials","bones","map"],go=["__proto__","constructor","prototype"],Jc=class{constructor(t,e,n){let s=n||Ee.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ee=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(o0,"")}static parseTrackName(t){let e=f0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);p0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){zt("PropertyBinding: No target node found for track: "+this.path+".");return}if(go.includes(n)||go.includes(e.objectIndex)||go.includes(s)||go.includes(r)){Vt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Vt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Vt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Vt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Vt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Vt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Vt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Vt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Vt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Vt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Vt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Vt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ee.Composite=Jc;Ee.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ee.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ee.prototype.GetterByBindingType=[Ee.prototype._getValue_direct,Ee.prototype._getValue_array,Ee.prototype._getValue_arrayElement,Ee.prototype._getValue_toArray];Ee.prototype.SetterByBindingTypeAndVersioning=[[Ee.prototype._setValue_direct,Ee.prototype._setValue_direct_setNeedsUpdate,Ee.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_array,Ee.prototype._setValue_array_setNeedsUpdate,Ee.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_arrayElement,Ee.prototype._setValue_arrayElement_setNeedsUpdate,Ee.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_fromArray,Ee.prototype._setValue_fromArray_setNeedsUpdate,Ee.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var TM=new Float32Array(1);var ld=new Kt,ua=class{constructor(t,e,n=0,s=1/0){this.ray=new fs(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new $s,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Vt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return ld.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ld),this}intersectObject(t,e=!0,n=[]){return Kc(t,this,n,e),n.sort(cd),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Kc(t[s],this,n,e);return n.sort(cd),n}};function cd(i,t){return i.distance-t.distance}function Kc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Kc(r[a],t,e,!0)}}var jc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function Uh(i,t,e,n){let s=m0(n);switch(e){case gh:return i*t;case rl:return i*t/s.components*s.byteLength;case al:return i*t/s.components*s.byteLength;case Ji:return i*t*2/s.components*s.byteLength;case ol:return i*t*2/s.components*s.byteLength;case _h:return i*t*3/s.components*s.byteLength;case kn:return i*t*4/s.components*s.byteLength;case ll:return i*t*4/s.components*s.byteLength;case _a:case xa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case va:case ya:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case hl:case dl:return Math.max(i,16)*Math.max(t,8)/4;case cl:case ul:return Math.max(i,8)*Math.max(t,8)/2;case fl:case pl:case gl:case _l:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ml:case Ma:case xl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case vl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case yl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ml:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case bl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Sl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case El:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Tl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Al:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case wl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Rl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Cl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ul:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Il:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Pl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ll:case Dl:case Nl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Fl:case Ol:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ba:case Bl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function m0(i){switch(i){case dn:case dh:return{byteLength:1,components:1};case hr:case fh:case Hn:return{byteLength:2,components:1};case il:case sl:return{byteLength:2,components:4};case zn:case nl:case an:return{byteLength:4,components:1};case ph:case mh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?zt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Tf(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function b0(i){let t=new WeakMap;function e(l,c){let h=l.array,d=l.usage,u=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,d),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let d=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,d);else{u.sort(s);let f=0;for(let p=1;p<u.length;p++){let _=u[f],m=u[p];m.start<=_.start+_.count+1?_.count=Math.max(_.count,m.start+m.count-_.start):(++f,u[f]=m)}u.length=f+1;for(let p=0,_=u.length;p<_;p++){let m=u[p];i.bufferSubData(h,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var S0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,E0=`#ifdef USE_ALPHAHASH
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
#endif`,T0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,A0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,w0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,R0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,C0=`#ifdef USE_AOMAP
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
#endif`,U0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,I0=`#ifdef USE_BATCHING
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
#endif`,P0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,L0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,D0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,N0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,F0=`#ifdef USE_IRIDESCENCE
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
#endif`,O0=`#ifdef USE_BUMPMAP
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
#endif`,B0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,z0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,H0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,k0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,V0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,G0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,W0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,X0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,q0=`#define PI 3.141592653589793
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
} // validated`,Y0=`vec3 transformedNormal = objectNormal;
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
#endif`,$0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Z0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,J0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,K0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,j0="gl_FragColor = linearToOutputTexel( gl_FragColor );",Q0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,tg=`#ifdef USE_ENVMAP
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
#endif`,eg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ng=`#ifdef USE_ENVMAP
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
#endif`,ig=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,sg=`#ifdef USE_ENVMAP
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
#endif`,rg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ag=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,og=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,lg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,cg=`#ifdef USE_GRADIENTMAP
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
}`,hg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ug=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,dg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,fg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,pg=`#ifdef USE_ANISOTROPY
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
#endif`,mg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,gg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_g=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,xg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vg=`PhysicalMaterial material;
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
#endif`,yg=`uniform sampler2D dfgLUT;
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
}`,Mg=`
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
#endif`,bg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Sg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Eg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Tg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ag=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Cg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ug=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ig=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Pg=`#if defined( USE_POINTS_UV )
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
#endif`,Lg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Dg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ng=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Fg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Og=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bg=`#ifdef USE_MORPHTARGETS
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
#endif`,zg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,kg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Vg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Xg=`#ifdef USE_NORMALMAP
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
#endif`,qg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Yg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$g=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Jg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Kg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,jg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Qg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,t_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,e_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,n_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,i_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,s_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,r_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,a_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,o_=`float getShadowMask() {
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
}`,l_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,c_=`#ifdef USE_SKINNING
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
#endif`,h_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,u_=`#ifdef USE_SKINNING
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
#endif`,d_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,f_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,p_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,m_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,g_=`#ifdef USE_TRANSMISSION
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
#endif`,__=`#ifdef USE_TRANSMISSION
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
#endif`,x_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,v_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,y_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,M_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,b_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,S_=`uniform sampler2D t2D;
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
}`,E_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,T_=`uniform float backgroundBlurriness;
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
}`,A_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,w_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,R_=`#include <common>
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
}`,C_=`#if DEPTH_PACKING == 3200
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
}`,U_=`#define DISTANCE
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
}`,I_=`#define DISTANCE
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
}`,P_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,L_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,D_=`uniform float scale;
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
}`,N_=`uniform vec3 diffuse;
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
}`,F_=`#include <common>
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
}`,O_=`uniform vec3 diffuse;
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
}`,B_=`#define LAMBERT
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
}`,z_=`#define LAMBERT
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
}`,H_=`#define MATCAP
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
}`,k_=`#define MATCAP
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
}`,V_=`#define NORMAL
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
}`,G_=`#define NORMAL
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
}`,W_=`#define PHONG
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
}`,X_=`#define PHONG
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
}`,q_=`#define STANDARD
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
}`,Y_=`#define STANDARD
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
}`,$_=`#define TOON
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
}`,Z_=`#define TOON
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
}`,J_=`uniform float size;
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
}`,K_=`uniform vec3 diffuse;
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
}`,j_=`#include <common>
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
}`,Q_=`uniform vec3 color;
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
}`,tx=`uniform float rotation;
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
}`,ex=`uniform vec3 diffuse;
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
}`,te={alphahash_fragment:S0,alphahash_pars_fragment:E0,alphamap_fragment:T0,alphamap_pars_fragment:A0,alphatest_fragment:w0,alphatest_pars_fragment:R0,aomap_fragment:C0,aomap_pars_fragment:U0,batching_pars_vertex:I0,batching_vertex:P0,begin_vertex:L0,beginnormal_vertex:D0,bsdfs:N0,iridescence_fragment:F0,bumpmap_pars_fragment:O0,clipping_planes_fragment:B0,clipping_planes_pars_fragment:z0,clipping_planes_pars_vertex:H0,clipping_planes_vertex:k0,color_fragment:V0,color_pars_fragment:G0,color_pars_vertex:W0,color_vertex:X0,common:q0,defaultnormal_vertex:Y0,displacementmap_pars_vertex:$0,displacementmap_vertex:Z0,emissivemap_fragment:J0,emissivemap_pars_fragment:K0,colorspace_fragment:j0,colorspace_pars_fragment:Q0,envmap_fragment:tg,envmap_common_pars_fragment:eg,envmap_pars_fragment:ng,envmap_pars_vertex:ig,envmap_physical_pars_fragment:pg,envmap_vertex:sg,fog_vertex:rg,fog_pars_vertex:ag,fog_fragment:og,fog_pars_fragment:lg,gradientmap_pars_fragment:cg,lightmap_pars_fragment:hg,lights_lambert_fragment:ug,lights_lambert_pars_fragment:dg,lights_pars_begin:fg,lights_toon_fragment:mg,lights_toon_pars_fragment:gg,lights_phong_fragment:_g,lights_phong_pars_fragment:xg,lights_physical_fragment:vg,lights_physical_pars_fragment:yg,lights_fragment_begin:Mg,lights_fragment_maps:bg,lights_fragment_end:Sg,lightprobes_pars_fragment:Eg,logdepthbuf_fragment:Tg,logdepthbuf_pars_fragment:Ag,logdepthbuf_pars_vertex:wg,logdepthbuf_vertex:Rg,map_fragment:Cg,map_pars_fragment:Ug,map_particle_fragment:Ig,map_particle_pars_fragment:Pg,metalnessmap_fragment:Lg,metalnessmap_pars_fragment:Dg,morphinstance_vertex:Ng,morphcolor_vertex:Fg,morphnormal_vertex:Og,morphtarget_pars_vertex:Bg,morphtarget_vertex:zg,normal_fragment_begin:Hg,normal_fragment_maps:kg,normal_pars_fragment:Vg,normal_pars_vertex:Gg,normal_vertex:Wg,normalmap_pars_fragment:Xg,clearcoat_normal_fragment_begin:qg,clearcoat_normal_fragment_maps:Yg,clearcoat_pars_fragment:$g,iridescence_pars_fragment:Zg,opaque_fragment:Jg,packing:Kg,premultiplied_alpha_fragment:jg,project_vertex:Qg,dithering_fragment:t_,dithering_pars_fragment:e_,roughnessmap_fragment:n_,roughnessmap_pars_fragment:i_,shadowmap_pars_fragment:s_,shadowmap_pars_vertex:r_,shadowmap_vertex:a_,shadowmask_pars_fragment:o_,skinbase_vertex:l_,skinning_pars_vertex:c_,skinning_vertex:h_,skinnormal_vertex:u_,specularmap_fragment:d_,specularmap_pars_fragment:f_,tonemapping_fragment:p_,tonemapping_pars_fragment:m_,transmission_fragment:g_,transmission_pars_fragment:__,uv_pars_fragment:x_,uv_pars_vertex:v_,uv_vertex:y_,worldpos_vertex:M_,background_vert:b_,background_frag:S_,backgroundCube_vert:E_,backgroundCube_frag:T_,cube_vert:A_,cube_frag:w_,depth_vert:R_,depth_frag:C_,distance_vert:U_,distance_frag:I_,equirect_vert:P_,equirect_frag:L_,linedashed_vert:D_,linedashed_frag:N_,meshbasic_vert:F_,meshbasic_frag:O_,meshlambert_vert:B_,meshlambert_frag:z_,meshmatcap_vert:H_,meshmatcap_frag:k_,meshnormal_vert:V_,meshnormal_frag:G_,meshphong_vert:W_,meshphong_frag:X_,meshphysical_vert:q_,meshphysical_frag:Y_,meshtoon_vert:$_,meshtoon_frag:Z_,points_vert:J_,points_frag:K_,shadow_vert:j_,shadow_frag:Q_,sprite_vert:tx,sprite_frag:ex},wa=class extends gn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Xr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new cn(5,5,5),r=new un({name:"CubemapFromEquirect",uniforms:Es(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:$e,blending:ys});r.uniforms.tEquirect.value=e;let a=new Dt(s,r),o=e.minFilter;return e.minFilter===Ei&&(e.minFilter=Ye),new ar(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},kl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new ar(1,10,null),this._boxMesh=new Dt(new cn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Si||t.mapping===Zi?(this._cubemapMaterial===null&&(this._cubemapMaterial=rf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=sf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Vl(i,t,e){return new wa(i,{minFilter:Ei,generateMipmaps:t,type:Hn,colorSpace:Or,depthBuffer:e})}function dr(i,t,e){return new un({name:i,uniforms:t,vertexShader:te.cube_vert,fragmentShader:e,side:$e,blending:ys,depthTest:!1,depthWrite:!1})}function sf(i){return dr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function rf(i){return dr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var nx=256,af=256,ix=512,Lh=class{constructor(t){this._cubeMapGenerator=new kl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Ea(6/r),16),nx),o=Math.min(2*a,af),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Vl(a,!1,!1),n.texture.minFilter=Ye);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=sx());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Si||t.mapping===Zi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Ea(s),af),ix);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Vl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function sx(){return dr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var yt={common:{diffuse:{value:new bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qt}},envmap:{envMap:{value:null},envMapRotation:{value:new qt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qt},normalScale:{value:new tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new bt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0},uvTransform:{value:new qt}},sprite:{diffuse:{value:new bt(16777215)},opacity:{value:1},center:{value:new tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}}},ci={basic:{uniforms:en([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:en([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new bt(0)},envMapIntensity:{value:1}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:en([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new bt(0)},specular:{value:new bt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:en([yt.common,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.roughnessmap,yt.metalnessmap,yt.fog,yt.lights,{emissive:{value:new bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:en([yt.common,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.gradientmap,yt.fog,yt.lights,{emissive:{value:new bt(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:en([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:en([yt.points,yt.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:en([yt.common,yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:en([yt.common,yt.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:en([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:en([yt.sprite,yt.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qt}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distance:{uniforms:en([yt.common,yt.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distance_vert,fragmentShader:te.distance_frag},shadow:{uniforms:en([yt.lights,yt.fog,{color:{value:new bt(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};ci.physical={uniforms:en([ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qt},clearcoatNormalScale:{value:new tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new qt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qt},sheen:{value:0},sheenColor:{value:new bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qt},transmissionSamplerSize:{value:new tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qt},attenuationDistance:{value:0},attenuationColor:{value:new bt(0)},specularColor:{value:new bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qt},anisotropyVector:{value:new tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qt}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};var zl={r:0,b:0,g:0},rx=new Kt,Af=new qt;Af.set(-1,0,0,0,1,0,0,0,1);function ax(i,t,e,n,s,r){let a=new bt(0),o=s===!0?0:1,l,c,h=null,d=0,u=null,f=new WeakMap,p=null;function _(w){let T=w.isScene===!0?w.background:null;if(T&&T.isTexture){let x=T.mapping;(x===Si||x===Zi||x===ma||x===ga)&&w.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=m(w):T=t.get(T)}return T}function m(w){let T=w.background,x=f.get(w);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(w,x));let S=w.backgroundBlurriness;if(x.texture!==T||x.version!==T.pmremVersion||x.blurriness!==S){let U=T.image;if(!(U&&(T.isCubeTexture===!0?U.length===6&&U.includes(void 0)===!1:U.height>0)))return null;p===null&&(p=new Lh(i)),x.renderTarget=p.fromTexture(T,S,x.renderTarget),x.texture!==T&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),T.addEventListener("dispose",x.onTextureDispose),x.texture=T),x.version=T.pmremVersion,x.blurriness=S}return x.renderTarget.texture}function g(w){let T=!1,x=_(w);x===null?M(a,o):x&&x.isColor&&(M(x,1),T=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||T)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(w,T){let x=_(T);x&&x.isCubeTexture?(c===void 0&&(c=new Dt(new cn(1,1,1),new un({name:"BackgroundCubeMaterial",uniforms:Es(ci.backgroundCube.uniforms),vertexShader:ci.backgroundCube.vertexShader,fragmentShader:ci.backgroundCube.fragmentShader,side:$e,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,U,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(rx.makeRotationFromEuler(T.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Af),c.material.toneMapped=oe.getTransfer(x.colorSpace)!==ge,(h!==x||d!==x.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,d=x.version,u=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Dt(new hn(2,2),new un({name:"BackgroundMaterial",uniforms:Es(ci.background.uniforms),vertexShader:ci.background.vertexShader,fragmentShader:ci.background.fragmentShader,side:$i,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=oe.getTransfer(x.colorSpace)!==ge,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||d!==x.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,d=x.version,u=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function M(w,T){w.getRGB(zl,wh(i)),e.buffers.color.setClear(zl.r,zl.g,zl.b,T,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(w,T=1){a.set(w),o=T,M(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,M(a,o)},render:g,addToRenderList:v,dispose:y}}function ox(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(L,F,I,O,H){let X=!1,V=d(L,O,I,F);r!==V&&(r=V,c(r.object)),X=f(L,O,I,H),X&&p(L,O,I,H),H!==null&&t.update(H,i.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,y(L,F,I,O),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return i.createVertexArray()}function c(L){return i.bindVertexArray(L)}function h(L){return i.deleteVertexArray(L)}function d(L,F,I,O){let H=O.wireframe===!0,X=n[F.id];X===void 0&&(X={},n[F.id]=X);let V=L.isInstancedMesh===!0?L.id:0,j=X[V];j===void 0&&(j={},X[V]=j);let W=j[I.id];W===void 0&&(W={},j[I.id]=W);let Q=W[H];return Q===void 0&&(Q=u(l()),W[H]=Q),Q}function u(L){let F=[],I=[],O=[];for(let H=0;H<e;H++)F[H]=0,I[H]=0,O[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:I,attributeDivisors:O,object:L,attributes:{},index:null}}function f(L,F,I,O){let H=r.attributes,X=F.attributes,V=0,j=I.getAttributes();for(let W in j)if(j[W].location>=0){let ht=H[W],St=X[W];if(St===void 0&&(W==="instanceMatrix"&&L.instanceMatrix&&(St=L.instanceMatrix),W==="instanceColor"&&L.instanceColor&&(St=L.instanceColor)),ht===void 0||ht.attribute!==St||St&&ht.data!==St.data)return!0;V++}return r.attributesNum!==V||r.index!==O}function p(L,F,I,O){let H={},X=F.attributes,V=0,j=I.getAttributes();for(let W in j)if(j[W].location>=0){let ht=X[W];ht===void 0&&(W==="instanceMatrix"&&L.instanceMatrix&&(ht=L.instanceMatrix),W==="instanceColor"&&L.instanceColor&&(ht=L.instanceColor));let St={};St.attribute=ht,ht&&ht.data&&(St.data=ht.data),H[W]=St,V++}r.attributes=H,r.attributesNum=V,r.index=O}function _(){let L=r.newAttributes;for(let F=0,I=L.length;F<I;F++)L[F]=0}function m(L){g(L,0)}function g(L,F){let I=r.newAttributes,O=r.enabledAttributes,H=r.attributeDivisors;I[L]=1,O[L]===0&&(i.enableVertexAttribArray(L),O[L]=1),H[L]!==F&&(i.vertexAttribDivisor(L,F),H[L]=F)}function v(){let L=r.newAttributes,F=r.enabledAttributes;for(let I=0,O=F.length;I<O;I++)F[I]!==L[I]&&(i.disableVertexAttribArray(I),F[I]=0)}function M(L,F,I,O,H,X,V){V===!0?i.vertexAttribIPointer(L,F,I,H,X):i.vertexAttribPointer(L,F,I,O,H,X)}function y(L,F,I,O){_();let H=O.attributes,X=I.getAttributes(),V=F.defaultAttributeValues;for(let j in X){let W=X[j];if(W.location>=0){let Q=H[j];if(Q===void 0&&(j==="instanceMatrix"&&L.instanceMatrix&&(Q=L.instanceMatrix),j==="instanceColor"&&L.instanceColor&&(Q=L.instanceColor)),Q!==void 0){let ht=Q.normalized,St=Q.itemSize,Yt=t.get(Q);if(Yt===void 0)continue;let Y=Yt.buffer,gt=Yt.type,At=Yt.bytesPerElement,Ot=gt===i.INT||gt===i.UNSIGNED_INT||Q.gpuType===nl;if(Q.isInterleavedBufferAttribute){let _t=Q.data,Bt=_t.isInterleavedBuffer===!0?_t.stride:_t.itemSize,be=Q.offset;if(_t.isInstancedInterleavedBuffer||_t.isInstancedBufferAttribute){for(let Ht=0;Ht<W.locationSize;Ht++)g(W.location+Ht,_t.meshPerAttribute);L.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=_t.meshPerAttribute*_t.count)}else for(let Ht=0;Ht<W.locationSize;Ht++)m(W.location+Ht);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let Ht=0;Ht<W.locationSize;Ht++)M(W.location+Ht,St/W.locationSize,gt,ht,Bt*At,(be+St/W.locationSize*Ht)*At,Ot)}else{if(Q.isInstancedBufferAttribute){for(let _t=0;_t<W.locationSize;_t++)g(W.location+_t,Q.meshPerAttribute);L.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let _t=0;_t<W.locationSize;_t++)m(W.location+_t);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let _t=0;_t<W.locationSize;_t++)M(W.location+_t,St/W.locationSize,gt,ht,St*At,St/W.locationSize*_t*At,Ot)}}else if(V!==void 0){let ht=V[j];if(ht!==void 0)switch(ht.length){case 2:i.vertexAttrib2fv(W.location,ht);break;case 3:i.vertexAttrib3fv(W.location,ht);break;case 4:i.vertexAttrib4fv(W.location,ht);break;default:i.vertexAttrib1fv(W.location,ht)}}}}v()}function w(){U();for(let L in n){let F=n[L];for(let I in F){let O=F[I];for(let H in O){let X=O[H];for(let V in X)h(X[V].object),delete X[V];delete O[H]}}delete n[L]}}function T(L){if(n[L.id]===void 0)return;let F=n[L.id];for(let I in F){let O=F[I];for(let H in O){let X=O[H];for(let V in X)h(X[V].object),delete X[V];delete O[H]}}delete n[L.id]}function x(L){for(let F in n){let I=n[F];for(let O in I){let H=I[O];if(H[L.id]===void 0)continue;let X=H[L.id];for(let V in X)h(X[V].object),delete X[V];delete H[L.id]}}}function S(L){for(let F in n){let I=n[F],O=L.isInstancedMesh===!0?L.id:0,H=I[O];if(H!==void 0){for(let X in H){let V=H[X];for(let j in V)h(V[j].object),delete V[j];delete H[X]}delete I[O],Object.keys(I).length===0&&delete n[F]}}}function U(){A(),a=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:U,resetDefaultState:A,dispose:w,releaseStatesOfGeometry:T,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:m,disableUnusedAttributes:v}}function lx(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function cx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==kn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let S=x===Hn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==dn&&x!==an&&!S&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(zt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&zt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&zt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:y,maxSamples:w,samples:T}}function hx(i){let t=this,e=null,n=0,s=!1,r=!1,a=new On,o=new qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let p=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,g=i.get(d);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let v=r?0:n,M=v*4,y=g.clippingState||null;l.value=y,y=h(p,u,M,f);for(let w=0;w!==M;++w)y[w]=e[w];g.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,p){let _=d!==null?d.length:0,m=null;if(_!==0){if(m=l.value,p!==!0||m===null){let g=f+_*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let M=0,y=f;M!==_;++M,y+=4)a.copy(d[M]).applyMatrix4(v,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}var of=256,ux=3,dx=20,wf=256,Rf=16,fx=3,px=new C,mx=new bt,Gl=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new kl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=px}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(mx));let m=new ar(n,s,h);return m.position.copy(o),m.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=p,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(of,Ea(t))}_fromTexture(t,e){t.mapping===Si||t.mapping===Zi?this._setSize(t.image.length===0?of:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Vl(t,!1,!1),n=Math.log2(t)-ux;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Vl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=gx(),this._integrationMaterial=_x());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Rf);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-fx)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(wf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=xx());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function gx(){return dr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${wf}u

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
	`)}function _x(){return dr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Rf}},`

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
	`)}function xx(){return dr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${dx}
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
	`)}function vx(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===ma||f===ga)if(t.has(u)){let p=t.get(u).texture;return o(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let _=new wa(p.height);return _.fromEquirectangularTexture(i,u),t.set(u,_),u.addEventListener("dispose",c),o(_.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,p=f===ma||f===ga,_=f===Si||f===Zi;if(p||_){let m=e.get(u),g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new Gl(i)),m=p?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let v=u.image;return p&&v&&v.height>0||_&&v&&l(v)?(n===null&&(n=new Gl(i)),m=p?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,f){return f===ma?u.mapping=Si:f===ga&&(u.mapping=Zi),u}function l(u){let f=0,p=6;for(let _=0;_<p;_++)u[_]!==void 0&&f++;return f===p}function c(u){let f=u.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function yx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&jn("WebGLRenderer: "+n+" extension not supported."),s}}}function Mx(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let _=r.get(p);_&&(t.remove(_),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function h(p){let _=p.attributes;for(let m in _)t.update(_[m],i.ARRAY_BUFFER)}function d(p){let _=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let v=_!==null?_.count:m.count-1,M=m.count>=65535?ds:us,y=new M(Math.ceil(v/3)*6,1),w=y.array;if(_!==null){let x=_.array;g=_.version;for(let S=0,U=0;S<v;S+=3){let A=x[S+0],L=x[S+1],F=x[S+2];w[U++]=A,w[U++]=L,w[U++]=L,w[U++]=F,w[U++]=F,w[U++]=A}}else{g=m.version;for(let x=0,S=0;x<v;x+=3){let U=x+0,A=x+1,L=x+2;w[S++]=U,w[S++]=A,w[S++]=A,w[S++]=L,w[S++]=L,w[S++]=U}}y.version=g;let T=r.get(p);T&&t.remove(T),r.set(p,y)}function u(p){let _=r.get(p);if(_){let m=p.index;m!==null&&_.version<m.version&&d(p)}else d(p);return r.get(p)}function f(){for(let p in s){let _=s[p].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function bx(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*a),e.update(u,n,1)}function c(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*a,f),e.update(u,n,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let _=0;for(let m=0;m<f;m++)_+=u[m];e.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Sx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Vt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Ex(i,t,e){let n=new WeakMap,s=new ve;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let U=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",U)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],M=0;f===!0&&(M=1),p===!0&&(M=2),_===!0&&(M=3);let y=o.attributes.position.count*M,w=1;y>t.maxTextureSize&&(w=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let T=new Float32Array(y*w*4*d),x=new Hr(T,y,w,d);x.type=an,x.needsUpdate=!0;let S=M*4;for(let A=0;A<d;A++){let L=m[A],F=g[A],I=v[A],O=y*w*4*A;for(let H=0;H<L.count;H++){let X=H*S;f===!0&&(s.fromBufferAttribute(L,H),T[O+X+0]=s.x,T[O+X+1]=s.y,T[O+X+2]=s.z,T[O+X+3]=0),p===!0&&(s.fromBufferAttribute(F,H),T[O+X+4]=s.x,T[O+X+5]=s.y,T[O+X+6]=s.z,T[O+X+7]=0),_===!0&&(s.fromBufferAttribute(I,H),T[O+X+8]=s.x,T[O+X+9]=s.y,T[O+X+10]=s.z,T[O+X+11]=I.itemSize===4?s.w:1)}}u={count:d,texture:x,size:new tt(y,w)},n.set(o,u),o.addEventListener("dispose",U)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Tx(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Ax={[sh]:"LINEAR_TONE_MAPPING",[rh]:"REINHARD_TONE_MAPPING",[ah]:"CINEON_TONE_MAPPING",[oh]:"ACES_FILMIC_TONE_MAPPING",[ch]:"AGX_TONE_MAPPING",[pa]:"NEUTRAL_TONE_MAPPING",[lh]:"CUSTOM_TONE_MAPPING"};function wx(i,t,e,n,s,r){let a=new gn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new le;h.setAttribute("position",new It([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new It([0,2,0,0,2,0],2));let d=new Vo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Dt(h,d),f=new la(-1,1,1,-1,0,1),p=null,_=null,m=!1,g,v=null,M=[],y=!1,w=performance.now();this.setSize=function(T,x){a.setSize(T,x),o!==null&&o.setSize(T,x),l!==null&&l.setSize(T,x);for(let S=0;S<M.length;S++){let U=M[S];U.setSize&&U.setSize(T,x)}},this.setEffects=function(T){M=T,y=M.length>0&&M[0].isRenderPass===!0;let x=a.width,S=a.height;M.length>0&&o===null&&(o=new gn(x,S,{type:Hn,depthBuffer:!1,stencilBuffer:!1}),l=new gn(x,S,{type:Hn,depthBuffer:!1,stencilBuffer:!1}));let U=s===!0&&M.some(A=>A.needsDepthTexture===!0);U!==(a.depthTexture!==null)&&(U===!0&&c===null&&(c=new Mi(x,S),r===!0&&(c.format=oi,c.type=bs)),a.dispose(),a.depthTexture=U?c:null,a.resolveDepthBuffer=U,a.storeMultisampledDepthBuffer=U);for(let A=0;A<M.length;A++){let L=M[A];L.setSize&&L.setSize(x,S),U&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(T,x){if(m||T.toneMapping===ai&&M.length===0)return!1;if(v=x,x!==null){let S=x.width,U=x.height;(a.width!==S||a.height!==U)&&this.setSize(S,U)}return y===!1&&T.setRenderTarget(a),g=T.toneMapping,T.toneMapping=ai,!0},this.hasRenderPass=function(){return y},this.end=function(T){T.toneMapping=g,m=!0;let x=performance.now(),S=(x-w)/1e3;w=x;let U=a,A=o;for(let L=0;L<M.length;L++){let F=M[L];F.enabled!==!1&&(F.render(T,A,U,S),F.needsSwap!==!1&&(U=A,A=A===o?l:o))}if(p!==T.outputColorSpace||_!==T.toneMapping){p=T.outputColorSpace,_=T.toneMapping,d.defines={},oe.getTransfer(p)===ge&&(d.defines.SRGB_TRANSFER="");let L=Ax[_];L&&(d.defines[L]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=U.texture,T.setRenderTarget(v),T.render(u,f),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var Cf=new rn,Uf=new Mi(1,1),If=new qr(1),Pf=new Hr,Lf=new Uo,Df=new Xr,lf=[],cf=[],hf=new Float32Array(16),uf=new Float32Array(9),df=new Float32Array(4);function fr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=lf[s];if(r===void 0&&(r=new Float32Array(s),lf[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function ze(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function He(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Xl(i,t){let e=cf[t];e===void 0&&(e=new Int32Array(t),cf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Rx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Cx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;i.uniform2fv(this.addr,t),He(e,t)}}function Ux(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ze(e,t))return;i.uniform3fv(this.addr,t),He(e,t)}}function Ix(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;i.uniform4fv(this.addr,t),He(e,t)}}function Px(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),He(e,t)}else{if(ze(e,n))return;df.set(n),i.uniformMatrix2fv(this.addr,!1,df),He(e,n)}}function Lx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),He(e,t)}else{if(ze(e,n))return;uf.set(n),i.uniformMatrix3fv(this.addr,!1,uf),He(e,n)}}function Dx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),He(e,t)}else{if(ze(e,n))return;hf.set(n),i.uniformMatrix4fv(this.addr,!1,hf),He(e,n)}}function Nx(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Fx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;i.uniform2iv(this.addr,t),He(e,t)}}function Ox(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;i.uniform3iv(this.addr,t),He(e,t)}}function Bx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;i.uniform4iv(this.addr,t),He(e,t)}}function zx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Hx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;i.uniform2uiv(this.addr,t),He(e,t)}}function kx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;i.uniform3uiv(this.addr,t),He(e,t)}}function Vx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;i.uniform4uiv(this.addr,t),He(e,t)}}function ql(i){return i.version===0&&(i.compareFunction=Mh,i.needsUpdate=!0),i}function Gx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=ql(Uf):r=Cf,e.setTexture2D(t||r,s)}function Wx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Lf,s)}function Xx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ql(If):r=Df,e.setTextureCube(t||r,s)}function qx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Pf,s)}function Yx(i){switch(i){case 5126:return Rx;case 35664:return Cx;case 35665:return Ux;case 35666:return Ix;case 35674:return Px;case 35675:return Lx;case 35676:return Dx;case 5124:case 35670:return Nx;case 35667:case 35671:return Fx;case 35668:case 35672:return Ox;case 35669:case 35673:return Bx;case 5125:return zx;case 36294:return Hx;case 36295:return kx;case 36296:return Vx;case 35678:case 36198:case 36298:case 36306:case 35682:return Gx;case 35679:case 36299:case 36307:return Wx;case 35680:case 36300:case 36308:case 36293:return Xx;case 36289:case 36303:case 36311:case 36292:return qx}}function $x(i,t){i.uniform1fv(this.addr,t)}function Zx(i,t){let e=fr(t,this.size,2);i.uniform2fv(this.addr,e)}function Jx(i,t){let e=fr(t,this.size,3);i.uniform3fv(this.addr,e)}function Kx(i,t){let e=fr(t,this.size,4);i.uniform4fv(this.addr,e)}function jx(i,t){let e=fr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Qx(i,t){let e=fr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function tv(i,t){let e=fr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function ev(i,t){i.uniform1iv(this.addr,t)}function nv(i,t){i.uniform2iv(this.addr,t)}function iv(i,t){i.uniform3iv(this.addr,t)}function sv(i,t){i.uniform4iv(this.addr,t)}function rv(i,t){i.uniform1uiv(this.addr,t)}function av(i,t){i.uniform2uiv(this.addr,t)}function ov(i,t){i.uniform3uiv(this.addr,t)}function lv(i,t){i.uniform4uiv(this.addr,t)}function cv(i,t,e){let n=this.cache,s=t.length,r=Xl(e,s);ze(n,r)||(i.uniform1iv(this.addr,r),He(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=ql(Uf):a=Cf;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function hv(i,t,e){let n=this.cache,s=t.length,r=Xl(e,s);ze(n,r)||(i.uniform1iv(this.addr,r),He(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Lf,r[a])}function uv(i,t,e){let n=this.cache,s=t.length,r=Xl(e,s);ze(n,r)||(i.uniform1iv(this.addr,r),He(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=ql(If):a=Df;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function dv(i,t,e){let n=this.cache,s=t.length,r=Xl(e,s);ze(n,r)||(i.uniform1iv(this.addr,r),He(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Pf,r[a])}function fv(i){switch(i){case 5126:return $x;case 35664:return Zx;case 35665:return Jx;case 35666:return Kx;case 35674:return jx;case 35675:return Qx;case 35676:return tv;case 5124:case 35670:return ev;case 35667:case 35671:return nv;case 35668:case 35672:return iv;case 35669:case 35673:return sv;case 5125:return rv;case 36294:return av;case 36295:return ov;case 36296:return lv;case 35678:case 36198:case 36298:case 36306:case 35682:return cv;case 35679:case 36299:case 36307:return hv;case 35680:case 36300:case 36308:case 36293:return uv;case 36289:case 36303:case 36311:case 36292:return dv}}var Dh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Yx(e.type)}},Nh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=fv(e.type)}},Fh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Ih=/(\w+)(\])?(\[|\.)?/g;function ff(i,t){i.seq.push(t),i.map[t.id]=t}function pv(i,t,e){let n=i.name,s=n.length;for(Ih.lastIndex=0;;){let r=Ih.exec(n),a=Ih.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){ff(e,c===void 0?new Dh(o,i,t):new Nh(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new Fh(o),ff(e,d)),e=d}}}var ur=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);pv(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function pf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var mv=37297,gv=0;function _v(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var mf=new qt;function xv(i){oe._getMatrix(mf,oe.workingColorSpace,i);let t=`mat3( ${mf.elements.map(e=>e.toFixed(4))} )`;switch(oe.getTransfer(i)){case Br:return[t,"LinearTransferOETF"];case ge:return[t,"sRGBTransferOETF"];default:return zt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function gf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+_v(i.getShaderSource(t),o)}else return r}function vv(i,t){let e=xv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var yv={[sh]:"Linear",[rh]:"Reinhard",[ah]:"Cineon",[oh]:"ACESFilmic",[ch]:"AgX",[pa]:"Neutral",[lh]:"Custom"};function Mv(i,t){let e=yv[t];return e===void 0?(zt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Hl=new C;function bv(){oe.getLuminanceCoefficients(Hl);let i=Hl.x.toFixed(4),t=Hl.y.toFixed(4),e=Hl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Sv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Aa).join(`
`)}function Ev(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Tv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Aa(i){return i!==""}function _f(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function xf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Av=/^[ \t]*#include +<([\w\d./]+)>/gm;function Oh(i){return i.replace(Av,wv)}function wv(i,t){let e=te[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Oh(e)}var Rv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vf(i){return i.replace(Rv,Cv)}function Cv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function yf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Uv={[da]:"SHADOWMAP_TYPE_PCF",[or]:"SHADOWMAP_TYPE_VSM"};function Iv(i){return Uv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Pv={[Zi]:"ENVMAP_MODE_REFRACTION"};function Lv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Pv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Dv={[fa]:"ENVMAP_BLENDING_MULTIPLY",[Id]:"ENVMAP_BLENDING_MIX",[Pd]:"ENVMAP_BLENDING_ADD"};function Nv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Dv[i.combine]||"ENVMAP_BLENDING_NONE"}function Fv(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Iv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Lv(e),d=Nv(e),u=Sv(e),f=Ev(r),p=s.createProgram(),_,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Aa).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Aa).join(`
`),m.length>0&&(m+=`
`)):(_=[yf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Aa).join(`
`),m=[yf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ai?"#define TONE_MAPPING":"",e.toneMapping!==ai?te.tonemapping_pars_fragment:"",e.toneMapping!==ai?Mv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,vv("linearToOutputTexel",e.outputColorSpace),bv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Aa).join(`
`)),a=Oh(a),a=_f(a,e),a=xf(a,e),o=Oh(o),o=_f(o,e),o=xf(o,e),a=vf(a),o=vf(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",e.glslVersion===bh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===bh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=g+_+a,M=g+m+o,y=pf(s,s.VERTEX_SHADER,v),w=pf(s,s.FRAGMENT_SHADER,M);s.attachShader(p,y),s.attachShader(p,w),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function T(A){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(p)||"",F=s.getShaderInfoLog(y)||"",I=s.getShaderInfoLog(w)||"",O=L.trim(),H=F.trim(),X=I.trim(),V=!0,j=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,y,w);else{let W=gf(s,y,"vertex"),Q=gf(s,w,"fragment");Vt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+O+`
`+W+`
`+Q)}else O!==""?zt("WebGLProgram: Program Info Log:",O):(H===""||X==="")&&(j=!1);j&&(A.diagnostics={runnable:V,programLog:O,vertexShader:{log:H,prefix:_},fragmentShader:{log:X,prefix:m}})}s.deleteShader(y),s.deleteShader(w),x=new ur(s,p),S=Tv(s,p)}let x;this.getUniforms=function(){return x===void 0&&T(this),x};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let U=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=s.getProgramParameter(p,mv)),U},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=gv++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=w,this}var Ov=0,Bh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new zh(t),e.set(t,n)),n}},zh=class{constructor(t){this.id=Ov++,this.code=t,this.usedTimes=0}};function Bv(i){return i===Ji||i===Ma||i===ba}function zv(i,t,e,n,s,r){let a=new $s,o=new Bh,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,S,U,A,L,F){let I=A.fog,O=L.geometry,H=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?A.environment:null,X=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,V=t.get(x.envMap||H,X),j=u[x.type],W=n.precision;x.precision!==null&&(W=n.getMaxPrecision(x.precision),W!==x.precision&&zt("WebGLProgram.getParameters:",x.precision,"not supported, using",W,"instead."));let Q=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,ht=Q!==void 0?Q.length:0,St=0;O.morphAttributes.position!==void 0&&(St=1),O.morphAttributes.normal!==void 0&&(St=2),O.morphAttributes.color!==void 0&&(St=3);let Yt,Y,gt,At;if(j){let vt=ci[j];Yt=vt.vertexShader,Y=vt.fragmentShader}else{Yt=x.vertexShader,Y=x.fragmentShader;let vt=o.getVertexShaderStage(x),jt=o.getFragmentShaderStage(x);o.update(x,vt,jt),gt=vt.id,At=jt.id}let Ot=i.getRenderTarget(),_t=i.state.buffers.depth.getReversed(),Bt=L.isInstancedMesh===!0,be=L.isBatchedMesh===!0,Ht=!!x.map,ee=!!x.matcap,ce=!!V,K=ce&&V.isPMREMTexture===!0,lt=!!x.aoMap,rt=!!x.lightMap,Tt=!!x.bumpMap&&x.wireframe===!1,pt=!!x.normalMap,Zt=!!x.displacementMap,Nt=!!x.emissiveMap,ne=!!x.metalnessMap,re=!!x.roughnessMap,ue=x.anisotropy>0,N=x.clearcoat>0,Pe=x.diffuseRoughness>0,ie=x.dispersion>0,_e=x.retroreflectivity>0,at=x.iridescence>0,Re=x.sheen>0,kt=x.transmission>0,Xt=ue&&!!x.anisotropyMap,R=N&&!!x.clearcoatMap,b=N&&!!x.clearcoatNormalMap,B=N&&!!x.clearcoatRoughnessMap,et=Pe&&!!x.diffuseRoughnessMap,J=at&&!!x.iridescenceMap,ot=at&&!!x.iridescenceThicknessMap,ut=Re&&!!x.sheenColorMap,$=Re&&!!x.sheenRoughnessMap,Z=!!x.specularMap,ct=!!x.specularColorMap,wt=!!x.specularIntensityMap,P=kt&&!!x.transmissionMap,q=kt&&!!x.thicknessMap,nt=!!x.gradientMap,st=!!x.alphaMap,mt=x.alphaTest>0,xt=!!x.alphaHash,Gt=!!x.extensions,it=ai;x.toneMapped&&(Ot===null||Ot.isXRRenderTarget===!0)&&(it=i.toneMapping);let Jt=K?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,Lt={shaderID:j,shaderType:x.type,shaderName:x.name,vertexShader:Yt,fragmentShader:Y,defines:x.defines,customVertexShaderID:gt,customFragmentShaderID:At,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:W,batching:be,batchingColor:be&&L._colorsTexture!==null,instancing:Bt,instancingColor:Bt&&L.instanceColor!==null,instancingMorph:Bt&&L.morphTexture!==null,outputColorSpace:Ot===null?i.outputColorSpace:Ot.isXRRenderTarget===!0?Ot.texture.colorSpace:oe.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ht,matcap:ee,envMap:ce,envMapMode:ce&&V.mapping,envMapPMREM:K,envMapMaxLod:K?Jt.length-1:null,envMapSize:K?Jt[0].width:null,aoMap:lt,lightMap:rt,bumpMap:Tt,normalMap:pt,displacementMap:Zt,emissiveMap:Nt,normalMapObjectSpace:pt&&x.normalMapType===Nd,normalMapTangentSpace:pt&&x.normalMapType===Sa,packedNormalMap:pt&&x.normalMapType===Sa&&Bv(x.normalMap.format),metalnessMap:ne,roughnessMap:re,anisotropy:ue,anisotropyMap:Xt,clearcoat:N,clearcoatMap:R,clearcoatNormalMap:b,clearcoatRoughnessMap:B,diffuseRoughness:Pe,diffuseRoughnessMap:et,dispersion:ie,retroreflection:_e,iridescence:at,iridescenceMap:J,iridescenceThicknessMap:ot,sheen:Re,sheenColorMap:ut,sheenRoughnessMap:$,specularMap:Z,specularColorMap:ct,specularIntensityMap:wt,transmission:kt,transmissionMap:P,thicknessMap:q,gradientMap:nt,opaque:x.transparent===!1&&x.blending===lr&&x.alphaToCoverage===!1,alphaMap:st,alphaTest:mt,alphaHash:xt,combine:x.combine,mapUv:Ht&&f(x.map.channel),aoMapUv:lt&&f(x.aoMap.channel),lightMapUv:rt&&f(x.lightMap.channel),bumpMapUv:Tt&&f(x.bumpMap.channel),normalMapUv:pt&&f(x.normalMap.channel),displacementMapUv:Zt&&f(x.displacementMap.channel),emissiveMapUv:Nt&&f(x.emissiveMap.channel),metalnessMapUv:ne&&f(x.metalnessMap.channel),roughnessMapUv:re&&f(x.roughnessMap.channel),anisotropyMapUv:Xt&&f(x.anisotropyMap.channel),clearcoatMapUv:R&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:b&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:et&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:J&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:ut&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:$&&f(x.sheenRoughnessMap.channel),specularMapUv:Z&&f(x.specularMap.channel),specularColorMapUv:ct&&f(x.specularColorMap.channel),specularIntensityMapUv:wt&&f(x.specularIntensityMap.channel),transmissionMapUv:P&&f(x.transmissionMap.channel),thicknessMapUv:q&&f(x.thicknessMap.channel),alphaMapUv:st&&f(x.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(pt||ue),vertexNormals:!!O.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!O.attributes.uv&&(Ht||st),fog:!!I,useFog:x.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||O.attributes.normal===void 0&&pt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:_t,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:ht,morphTextureStride:St,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(vt=>vt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:it,decodeVideoTexture:Ht&&x.map.isVideoTexture===!0&&oe.getTransfer(x.map.colorSpace)===ge,decodeVideoTextureEmissive:Nt&&x.emissiveMap.isVideoTexture===!0&&oe.getTransfer(x.emissiveMap.colorSpace)===ge,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===we,flipSided:x.side===$e,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Gt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Gt&&x.extensions.multiDraw===!0||be)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Lt.vertexUv1s=l.has(1),Lt.vertexUv2s=l.has(2),Lt.vertexUv3s=l.has(3),l.clear(),Lt}function _(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let U in x.defines)S.push(U),S.push(x.defines[U]);return x.isRawShaderMaterial===!1&&(m(S,x),g(S,x)),S.push(x.customProgramCacheKey),S.join()}function m(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function g(x,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function v(x){let S=u[x.type],U;if(S){let A=ci[S];U=tf.clone(A.uniforms)}else U=x.uniforms;return U}function M(x,S){let U=h.get(S);return U!==void 0?++U.usedTimes:(U=new Fv(i,S,x,s),c.push(U),h.set(S,U)),U}function y(x){if(--x.usedTimes===0){let S=c.indexOf(x);c[S]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function w(x){o.remove(x)}function T(){o.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:v,acquireProgram:M,releaseProgram:y,releaseShaderCache:w,programs:c,dispose:T}}function Hv(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function kv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Mf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function bf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,p,_,m,g){let v=i[t];return v===void 0?(v={id:u.id,object:u,geometry:f,material:p,materialVariant:a(u),groupOrder:_,renderOrder:u.renderOrder,z:m,group:g},i[t]=v):(v.id=u.id,v.object=u,v.geometry=f,v.material=p,v.materialVariant=a(u),v.groupOrder=_,v.renderOrder=u.renderOrder,v.z=m,v.group=g),t++,v}function l(u,f,p,_,m,g,v){v.reversedDepth===!0&&(m=-m);let M=o(u,f,p,_,m,g);p.transmission>0?n.push(M):p.transparent===!0?s.push(M):e.push(M)}function c(u,f,p,_,m,g){let v=o(u,f,p,_,m,g);p.transmission>0?n.unshift(v):p.transparent===!0?s.unshift(v):e.unshift(v)}function h(u,f){e.length>1&&e.sort(u||kv),n.length>1&&n.sort(f||Mf),s.length>1&&s.sort(f||Mf)}function d(){for(let u=t,f=i.length;u<f;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function Vv(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new bf,i.set(n,[a])):s>=r.length?(a=new bf,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Gv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new C,color:new bt};break;case"SpotLight":e={position:new C,direction:new C,color:new bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new C,color:new bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new C,skyColor:new bt,groundColor:new bt};break;case"RectAreaLight":e={color:new bt,position:new C,halfWidth:new C,halfHeight:new C};break}return i[t.id]=e,e}}}function Wv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Xv=0;function qv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Yv(i){let t=new Gv,e=Wv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new C,r=new Kt,a=new Kt;function o(c){let h=0,d=0,u=0,f=0,p=0,_=0,m=0,g=0,v=0,M=0,y=0,w=0,T=0,x=0,S=0,U=0;c.sort(qv);for(let L=0,F=c.length;L<F;L++){let I=c[L],O=I.color,H=I.intensity,X=I.distance,V=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Ji?V=I.shadow.map.texture:V=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=O.r*H,d+=O.g*H,u+=O.b*H;else if(I.isSunLight){let j=t.get(I);if(j.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let W=I.shadow,Q=e.get(I);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[p]=Q,n.sunShadowMap[p]=V;let ht=W.getViewportCount();for(let St=0;St<ht;St++)n.sunShadowMatrix[_+St]=W.getMatrix(St),n.sunShadowCascade[_+St]=W._cascadeData[St];_+=ht,p++}n.sun[f]=j,f++}else if(I.isDirectionalLight){let j=t.get(I);if(j.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let W=I.shadow,Q=e.get(I);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize=W.mapSize,n.directionalShadow[m]=Q,n.directionalShadowMap[m]=V,n.directionalShadowMatrix[m]=I.shadow.matrix,w++}n.directional[m]=j,m++}else if(I.isSpotLight){let j=t.get(I);j.position.setFromMatrixPosition(I.matrixWorld),j.color.copy(O).multiplyScalar(H),j.distance=X,j.coneCos=Math.cos(I.angle),j.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),j.decay=I.decay,n.spot[v]=j;let W=I.shadow;if(I.map&&(n.spotLightMap[S]=I.map,S++,W.updateMatrices(I),I.castShadow&&U++),n.spotLightMatrix[v]=W.matrix,I.castShadow){let Q=e.get(I);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize=W.mapSize,n.spotShadow[v]=Q,n.spotShadowMap[v]=V,x++}v++}else if(I.isRectAreaLight){let j=t.get(I);j.color.copy(O).multiplyScalar(H),j.halfWidth.set(I.width*.5,0,0),j.halfHeight.set(0,I.height*.5,0),n.rectArea[M]=j,M++}else if(I.isPointLight){let j=t.get(I);if(j.color.copy(I.color).multiplyScalar(I.intensity),j.distance=I.distance,j.decay=I.decay,I.castShadow){let W=I.shadow,Q=e.get(I);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize=W.mapSize,Q.shadowCameraNear=W.camera.near,Q.shadowCameraFar=W.camera.far,n.pointShadow[g]=Q,n.pointShadowMap[g]=V,n.pointShadowMatrix[g]=I.shadow.matrix,T++}n.point[g]=j,g++}else if(I.isHemisphereLight){let j=t.get(I);j.skyColor.copy(I.color).multiplyScalar(H),j.groundColor.copy(I.groundColor).multiplyScalar(H),n.hemi[y]=j,y++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=yt.LTC_FLOAT_1,n.rectAreaLTC2=yt.LTC_FLOAT_2):(n.rectAreaLTC1=yt.LTC_HALF_1,n.rectAreaLTC2=yt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let A=n.hash;(A.sunLength!==f||A.directionalLength!==m||A.pointLength!==g||A.spotLength!==v||A.rectAreaLength!==M||A.hemiLength!==y||A.numSunShadows!==p||A.numDirectionalShadows!==w||A.numPointShadows!==T||A.numSpotShadows!==x||A.numSpotMaps!==S)&&(n.sun.length=f,n.directional.length=m,n.spot.length=v,n.rectArea.length=M,n.point.length=g,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+S-U,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=U,A.sunLength=f,A.directionalLength=m,A.pointLength=g,A.spotLength=v,A.rectAreaLength=M,A.hemiLength=y,A.numSunShadows=p,A.numDirectionalShadows=w,A.numPointShadows=T,A.numSpotShadows=x,A.numSpotMaps=S,n.version=Xv++)}function l(c,h){let d=0,u=0,f=0,p=0,_=0,m=0,g=h.matrixWorldInverse;for(let v=0,M=c.length;v<M;v++){let y=c[v];if(y.isSunLight){let w=n.sun[d];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(g),d++}else if(y.isDirectionalLight){let w=n.directional[u];w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),u++}else if(y.isSpotLight){let w=n.spot[p];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),p++}else if(y.isRectAreaLight){let w=n.rectArea[_];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(g),a.identity(),r.copy(y.matrixWorld),r.premultiply(g),a.extractRotation(r),w.halfWidth.set(y.width*.5,0,0),w.halfHeight.set(0,y.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),_++}else if(y.isPointLight){let w=n.point[f];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(g),f++}else if(y.isHemisphereLight){let w=n.hemi[m];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function Sf(i){let t=new Yv(i),e=[],n=[],s=[];function r(d){h.camera=d,e.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){n.push(d)}function l(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function $v(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Sf(i),t.set(s,[o])):r>=a.length?(o=new Sf(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Zv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Jv=`uniform sampler2D shadow_pass;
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
}`,Kv=[new C(1,0,0),new C(-1,0,0),new C(0,1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1)],jv=[new C(0,-1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1),new C(0,-1,0),new C(0,-1,0)],Ef=new Kt,Ta=new C,Ph=new C;function Qv(i,t,e){let n=new Hi,s=new tt,r=new tt,a=new ve,o=new ir,l=new Go,c={},h=e.maxTextureSize,d={[$i]:$e,[$e]:$i,[we]:we},u=new un({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new tt},radius:{value:4}},vertexShader:Zv,fragmentShader:Jv}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let p=new le;p.setAttribute("position",new Me(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Dt(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=da;let g=this.type;this.render=function(T,x,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===dd&&(zt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=da);let U=i.getRenderTarget(),A=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),F=i.state;F.setBlending(ys),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let I=g!==this.type;I&&x.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(H=>H.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,H=T.length;O<H;O++){let X=T[O],V=X.shadow;if(V===void 0){zt("WebGLShadowMap:",X,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let j=V.getFrameExtents();s.multiply(j),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/j.x),s.x=r.x*j.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/j.y),s.y=r.y*j.y,V.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(V.camera._reversedDepth=W,V.map===null||I===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===or){if(X.isPointLight){zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new gn(s.x,s.y,{format:Ji,type:Hn,minFilter:Ye,magFilter:Ye,generateMipmaps:!1}),V.map.texture.name=X.name+".shadowMap",V.map.depthTexture=new Mi(s.x,s.y,an),V.map.depthTexture.name=X.name+".shadowMapDepth",V.map.depthTexture.format=ti,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Ae,V.map.depthTexture.magFilter=Ae}else X.isPointLight?(V.map=new wa(s.x),V.map.depthTexture=new qr(s.x,zn)):(V.map=new gn(s.x,s.y),V.map.depthTexture=new Mi(s.x,s.y,zn)),V.map.depthTexture.name=X.name+".shadowMap",V.map.depthTexture.format=ti,this.type===da?(V.map.depthTexture.compareFunction=W?yh:vh,V.map.depthTexture.minFilter=Ye,V.map.depthTexture.magFilter=Ye):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Ae,V.map.depthTexture.magFilter=Ae);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let Q=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();X.isPointLight!==!0&&V.updateMatrices(X,S);let ht=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:S.layers;for(let St=0;St<Q;St++){let Yt=V.getCamera(St);if(X.isPointLight){let Y=V.camera,gt=V.matrix,At=X.distance||Y.far;At!==Y.far&&(Y.far=At,Y.updateProjectionMatrix()),Ta.setFromMatrixPosition(X.matrixWorld),Y.position.copy(Ta),Ph.copy(Y.position),Ph.add(Kv[St]),Y.up.copy(jv[St]),Y.lookAt(Ph),Y.updateMatrixWorld(),gt.makeTranslation(-Ta.x,-Ta.y,-Ta.z),Ef.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),V._frustum.setFromProjectionMatrix(Ef,Y.coordinateSystem,Y.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)i.setRenderTarget(V.map,St),i.clear();else{St===0&&(i.setRenderTarget(V.map),i.clear());let Y=V.getViewport(St);a.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),F.viewport(a)}n=V.getFrustum(St),y(x,S,Yt,X,ht,this.type)}V.isPointLightShadow!==!0&&this.type===or&&v(V,S),V.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(U,A,L)};function v(T,x){let S=t.update(_);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null?T.mapPass=new gn(s.x,s.y,{format:Ji,type:Hn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(x,null,S,u,_,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(x,null,S,f,_,null)}function M(T,x,S,U){let A=null,L=S.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(L!==void 0)A=L;else if(A=S.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let F=A.uuid,I=x.uuid,O=c[F];O===void 0&&(O={},c[F]=O);let H=O[I];H===void 0&&(H=A.clone(),O[I]=H,x.addEventListener("dispose",w)),A=H}if(A.visible=x.visible,A.wireframe=x.wireframe,U===or?A.side=x.shadowSide!==null?x.shadowSide:x.side:A.side=x.shadowSide!==null?x.shadowSide:d[x.side],A.alphaMap=x.alphaMap,A.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,A.map=x.map,A.clipShadows=x.clipShadows,A.clippingPlanes=x.clippingPlanes,A.clipIntersection=x.clipIntersection,A.displacementMap=x.displacementMap,A.displacementScale=x.displacementScale,A.displacementBias=x.displacementBias,A.wireframeLinewidth=x.wireframeLinewidth,A.linewidth=x.linewidth,S.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let F=i.properties.get(A);F.light=S}return A}function y(T,x,S,U,A,L){if(T.visible===!1)return;if(T.layers.test(A)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&L===or)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,T.matrixWorld);let O=t.update(T),H=T.material;if(Array.isArray(H)){let X=O.groups;for(let V=0,j=X.length;V<j;V++){let W=X[V],Q=H[W.materialIndex];if(Q&&Q.visible){let ht=M(T,Q,U,L);T.onBeforeShadow(i,T,x,S,O,ht,W),i.renderBufferDirect(S,null,O,ht,T,W),T.onAfterShadow(i,T,x,S,O,ht,W)}}}else if(H.visible){let X=M(T,H,U,L);T.onBeforeShadow(i,T,x,S,O,X,null),i.renderBufferDirect(S,null,O,X,T,null),T.onAfterShadow(i,T,x,S,O,X,null)}}let I=T.children;for(let O=0,H=I.length;O<H;O++)y(I[O],x,S,U,A,L)}function w(T){T.target.removeEventListener("dispose",w);for(let S in c){let U=c[S],A=T.target.uuid;A in U&&(U[A].dispose(),delete U[A])}}}function ty(i,t){function e(){let P=!1,q=new ve,nt=null,st=new ve(0,0,0,0);return{setMask:function(mt){nt!==mt&&!P&&(i.colorMask(mt,mt,mt,mt),nt=mt)},setLocked:function(mt){P=mt},setClear:function(mt,xt,Gt,it,Jt){Jt===!0&&(mt*=it,xt*=it,Gt*=it),q.set(mt,xt,Gt,it),st.equals(q)===!1&&(i.clearColor(mt,xt,Gt,it),st.copy(q))},reset:function(){P=!1,nt=null,st.set(-1,0,0,0)}}}function n(){let P=!1,q=!1,nt=null,st=null,mt=null;return{setReversed:function(xt){if(q!==xt){let Gt=t.get("EXT_clip_control");xt?Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.ZERO_TO_ONE_EXT):Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.NEGATIVE_ONE_TO_ONE_EXT),q=xt;let it=mt;mt=null,this.setClear(it)}},getReversed:function(){return q},setTest:function(xt){xt?_t(i.DEPTH_TEST):Bt(i.DEPTH_TEST)},setMask:function(xt){nt!==xt&&!P&&(i.depthMask(xt),nt=xt)},setFunc:function(xt){if(q&&(xt=qd[xt]),st!==xt){switch(xt){case vo:i.depthFunc(i.NEVER);break;case yo:i.depthFunc(i.ALWAYS);break;case Mo:i.depthFunc(i.LESS);break;case Ws:i.depthFunc(i.LEQUAL);break;case bo:i.depthFunc(i.EQUAL);break;case So:i.depthFunc(i.GEQUAL);break;case Eo:i.depthFunc(i.GREATER);break;case To:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}st=xt}},setLocked:function(xt){P=xt},setClear:function(xt){mt!==xt&&(mt=xt,q&&(xt=1-xt),i.clearDepth(xt))},reset:function(){P=!1,nt=null,st=null,mt=null,q=!1}}}function s(){let P=!1,q=null,nt=null,st=null,mt=null,xt=null,Gt=null,it=null,Jt=null;return{setTest:function(Lt){P||(Lt?_t(i.STENCIL_TEST):Bt(i.STENCIL_TEST))},setMask:function(Lt){q!==Lt&&!P&&(i.stencilMask(Lt),q=Lt)},setFunc:function(Lt,vt,jt){(nt!==Lt||st!==vt||mt!==jt)&&(i.stencilFunc(Lt,vt,jt),nt=Lt,st=vt,mt=jt)},setOp:function(Lt,vt,jt){(xt!==Lt||Gt!==vt||it!==jt)&&(i.stencilOp(Lt,vt,jt),xt=Lt,Gt=vt,it=jt)},setLocked:function(Lt){P=Lt},setClear:function(Lt){Jt!==Lt&&(i.clearStencil(Lt),Jt=Lt)},reset:function(){P=!1,q=null,nt=null,st=null,mt=null,xt=null,Gt=null,it=null,Jt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,p=[],_=null,m=!1,g=null,v=null,M=null,y=null,w=null,T=null,x=null,S=new bt(0,0,0),U=0,A=!1,L=null,F=null,I=null,O=null,H=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,j=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(W)[1]),V=j>=1):W.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),V=j>=2);let Q=null,ht={},St=i.getParameter(i.SCISSOR_BOX),Yt=i.getParameter(i.VIEWPORT),Y=new ve().fromArray(St),gt=new ve().fromArray(Yt);function At(P,q,nt,st){let mt=new Uint8Array(4),xt=i.createTexture();i.bindTexture(P,xt),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Gt=0;Gt<nt;Gt++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(q,0,i.RGBA,1,1,st,0,i.RGBA,i.UNSIGNED_BYTE,mt):i.texImage2D(q+Gt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,mt);return xt}let Ot={};Ot[i.TEXTURE_2D]=At(i.TEXTURE_2D,i.TEXTURE_2D,1),Ot[i.TEXTURE_CUBE_MAP]=At(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ot[i.TEXTURE_2D_ARRAY]=At(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ot[i.TEXTURE_3D]=At(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),_t(i.DEPTH_TEST),a.setFunc(Ws),pt(!1),Zt(Qc),_t(i.CULL_FACE),rt(ys);function _t(P){h[P]!==!0&&(i.enable(P),h[P]=!0)}function Bt(P){h[P]!==!1&&(i.disable(P),h[P]=!1)}function be(P,q){return P===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===q&&u[i.READ_FRAMEBUFFER]===q?!1:(i.bindFramebuffer(i.FRAMEBUFFER,q),u[i.DRAW_FRAMEBUFFER]=q,u[i.READ_FRAMEBUFFER]=q,!0):u[P]===q?!1:(i.bindFramebuffer(P,q),u[P]=q,!0)}function Ht(P){return P===i.FRAMEBUFFER&&(P=i.DRAW_FRAMEBUFFER),u[P]||null}function ee(P,q){let nt=p,st=!1;if(P){nt=f.get(q),nt===void 0&&(nt=[],f.set(q,nt));let mt=P.textures;if(nt.length!==mt.length||nt[0]!==i.COLOR_ATTACHMENT0){for(let xt=0,Gt=mt.length;xt<Gt;xt++)nt[xt]=i.COLOR_ATTACHMENT0+xt;nt.length=mt.length,st=!0}}else nt[0]!==i.BACK&&(nt[0]=i.BACK,st=!0);st&&i.drawBuffers(nt)}function ce(P){return _!==P?(i.useProgram(P),_=P,!0):!1}let K={[Ms]:i.FUNC_ADD,[pd]:i.FUNC_SUBTRACT,[md]:i.FUNC_REVERSE_SUBTRACT};K[gd]=i.MIN,K[_d]=i.MAX;let lt={[xd]:i.ZERO,[vd]:i.ONE,[yd]:i.SRC_COLOR,[nh]:i.SRC_ALPHA,[Ad]:i.SRC_ALPHA_SATURATE,[Ed]:i.DST_COLOR,[bd]:i.DST_ALPHA,[Md]:i.ONE_MINUS_SRC_COLOR,[ih]:i.ONE_MINUS_SRC_ALPHA,[Td]:i.ONE_MINUS_DST_COLOR,[Sd]:i.ONE_MINUS_DST_ALPHA,[wd]:i.CONSTANT_COLOR,[Rd]:i.ONE_MINUS_CONSTANT_COLOR,[Cd]:i.CONSTANT_ALPHA,[Ud]:i.ONE_MINUS_CONSTANT_ALPHA};function rt(P,q,nt,st,mt,xt,Gt,it,Jt,Lt){if(P===ys){m===!0&&(Bt(i.BLEND),m=!1);return}if(m===!1&&(_t(i.BLEND),m=!0),P!==fd){if(P!==g||Lt!==A){if((v!==Ms||w!==Ms)&&(i.blendEquation(i.FUNC_ADD),v=Ms,w=Ms),Lt)switch(P){case lr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case cr:i.blendFunc(i.ONE,i.ONE);break;case th:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case eh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Vt("WebGLState: Invalid blending: ",P);break}else switch(P){case lr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case cr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case th:Vt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case eh:Vt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Vt("WebGLState: Invalid blending: ",P);break}M=null,y=null,T=null,x=null,S.set(0,0,0),U=0,g=P,A=Lt}return}mt=mt||q,xt=xt||nt,Gt=Gt||st,(q!==v||mt!==w)&&(i.blendEquationSeparate(K[q],K[mt]),v=q,w=mt),(nt!==M||st!==y||xt!==T||Gt!==x)&&(i.blendFuncSeparate(lt[nt],lt[st],lt[xt],lt[Gt]),M=nt,y=st,T=xt,x=Gt),(it.equals(S)===!1||Jt!==U)&&(i.blendColor(it.r,it.g,it.b,Jt),S.copy(it),U=Jt),g=P,A=!1}function Tt(P,q){P.side===we?Bt(i.CULL_FACE):_t(i.CULL_FACE);let nt=P.side===$e;q&&(nt=!nt),pt(nt),P.blending===lr&&P.transparent===!1?rt(ys):rt(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let st=P.stencilWrite;o.setTest(st),st&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),ne(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?_t(i.SAMPLE_ALPHA_TO_COVERAGE):Bt(i.SAMPLE_ALPHA_TO_COVERAGE)}function pt(P){L!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),L=P)}function Zt(P){P!==hd?(_t(i.CULL_FACE),P!==F&&(P===Qc?i.cullFace(i.BACK):P===ud?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Bt(i.CULL_FACE),F=P}function Nt(P){P!==I&&(V&&i.lineWidth(P),I=P)}function ne(P,q,nt){P?(_t(i.POLYGON_OFFSET_FILL),(O!==q||H!==nt)&&(O=q,H=nt,a.getReversed()&&(q=-q,nt=-nt),i.polygonOffset(q,nt))):Bt(i.POLYGON_OFFSET_FILL)}function re(P){P?_t(i.SCISSOR_TEST):Bt(i.SCISSOR_TEST)}function ue(P){P===void 0&&(P=i.TEXTURE0+X-1),Q!==P&&(i.activeTexture(P),Q=P)}function N(P,q,nt){nt===void 0&&(Q===null?nt=i.TEXTURE0+X-1:nt=Q);let st=ht[nt];st===void 0&&(st={type:void 0,texture:void 0},ht[nt]=st),(st.type!==P||st.texture!==q)&&(Q!==nt&&(i.activeTexture(nt),Q=nt),i.bindTexture(P,q||Ot[P]),st.type=P,st.texture=q)}function Pe(){let P=ht[Q];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function ie(){try{i.compressedTexImage2D(...arguments)}catch(P){Vt("WebGLState:",P)}}function _e(){try{i.compressedTexImage3D(...arguments)}catch(P){Vt("WebGLState:",P)}}function at(){try{i.texSubImage2D(...arguments)}catch(P){Vt("WebGLState:",P)}}function Re(){try{i.texSubImage3D(...arguments)}catch(P){Vt("WebGLState:",P)}}function kt(){try{i.compressedTexSubImage2D(...arguments)}catch(P){Vt("WebGLState:",P)}}function Xt(){try{i.compressedTexSubImage3D(...arguments)}catch(P){Vt("WebGLState:",P)}}function R(){try{i.texStorage2D(...arguments)}catch(P){Vt("WebGLState:",P)}}function b(){try{i.texStorage3D(...arguments)}catch(P){Vt("WebGLState:",P)}}function B(){try{i.texImage2D(...arguments)}catch(P){Vt("WebGLState:",P)}}function et(){try{i.texImage3D(...arguments)}catch(P){Vt("WebGLState:",P)}}function J(P){return d[P]!==void 0?d[P]:i.getParameter(P)}function ot(P,q){d[P]!==q&&(i.pixelStorei(P,q),d[P]=q)}function ut(P){Y.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),Y.copy(P))}function $(P){gt.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),gt.copy(P))}function Z(P,q){let nt=c.get(q);nt===void 0&&(nt=new WeakMap,c.set(q,nt));let st=nt.get(P);st===void 0&&(st=i.getUniformBlockIndex(q,P.name),i.uniformBlockBinding(q,st,st),nt.set(P,st))}function ct(P,q,nt){let mt=c.get(q).get(P);l[mt]!==nt&&(i.bindBufferBase(i.UNIFORM_BUFFER,mt,nt),l[mt]=nt)}function wt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},Q=null,ht={},u={},l={},f=new WeakMap,p=[],_=null,m=!1,g=null,v=null,M=null,y=null,w=null,T=null,x=null,S=new bt(0,0,0),U=0,A=!1,L=null,F=null,I=null,O=null,H=null,Y.set(0,0,i.canvas.width,i.canvas.height),gt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:_t,disable:Bt,bindFramebuffer:be,getBoundFramebuffer:Ht,drawBuffers:ee,useProgram:ce,setBlending:rt,setMaterial:Tt,setFlipSided:pt,setCullFace:Zt,setLineWidth:Nt,setPolygonOffset:ne,setScissorTest:re,activeTexture:ue,bindTexture:N,unbindTexture:Pe,compressedTexImage2D:ie,compressedTexImage3D:_e,texImage2D:B,texImage3D:et,pixelStorei:ot,getParameter:J,updateUBOMapping:Z,uniformBlockBinding:ct,texStorage2D:R,texStorage3D:b,texSubImage2D:at,texSubImage3D:Re,compressedTexSubImage2D:kt,compressedTexSubImage3D:Xt,scissor:ut,viewport:$,reset:wt}}function ey(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new tt,h=new WeakMap,d=new Set,u,f=new WeakMap,p=new Set,_=new FinalizationRegistry(R=>p.delete(R)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,b){return m?new OffscreenCanvas(R,b):zr("canvas")}function v(R,b,B){let et=1,J=Xt(R);if((J.width>B||J.height>B)&&(et=B/Math.max(J.width,J.height)),et<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let ot=Math.floor(et*J.width),ut=Math.floor(et*J.height);u===void 0&&(u=g(ot,ut));let $=b?g(ot,ut):u;return $.width=ot,$.height=ut,$.getContext("2d").drawImage(R,0,0,ot,ut),zt("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+ot+"x"+ut+")."),$}else return"data"in R&&zt("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),R;return R}function M(R){return R.type===an&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function y(R){i.generateMipmap(R)}function w(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(R,b,B,et,J,ot=!1){if(R!==null){if(i[R]!==void 0)return i[R];zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ut;et&&(ut=t.get("EXT_texture_norm16"),ut||zt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=b;if(b===i.RED&&(B===i.FLOAT&&($=i.R32F),B===i.HALF_FLOAT&&($=i.R16F),B===i.UNSIGNED_BYTE&&($=i.R8),B===i.UNSIGNED_SHORT&&ut&&($=ut.R16_EXT),B===i.SHORT&&ut&&($=ut.R16_SNORM_EXT)),b===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&($=i.R8UI),B===i.UNSIGNED_SHORT&&($=i.R16UI),B===i.UNSIGNED_INT&&($=i.R32UI),B===i.BYTE&&($=i.R8I),B===i.SHORT&&($=i.R16I),B===i.INT&&($=i.R32I)),b===i.RG&&(B===i.FLOAT&&($=i.RG32F),B===i.HALF_FLOAT&&($=i.RG16F),B===i.UNSIGNED_BYTE&&($=i.RG8),B===i.UNSIGNED_SHORT&&ut&&($=ut.RG16_EXT),B===i.SHORT&&ut&&($=ut.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&($=i.RG8UI),B===i.UNSIGNED_SHORT&&($=i.RG16UI),B===i.UNSIGNED_INT&&($=i.RG32UI),B===i.BYTE&&($=i.RG8I),B===i.SHORT&&($=i.RG16I),B===i.INT&&($=i.RG32I)),b===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&($=i.RGB8UI),B===i.UNSIGNED_SHORT&&($=i.RGB16UI),B===i.UNSIGNED_INT&&($=i.RGB32UI),B===i.BYTE&&($=i.RGB8I),B===i.SHORT&&($=i.RGB16I),B===i.INT&&($=i.RGB32I)),b===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&($=i.RGBA8UI),B===i.UNSIGNED_SHORT&&($=i.RGBA16UI),B===i.UNSIGNED_INT&&($=i.RGBA32UI),B===i.BYTE&&($=i.RGBA8I),B===i.SHORT&&($=i.RGBA16I),B===i.INT&&($=i.RGBA32I)),b===i.RGB&&(B===i.UNSIGNED_SHORT&&ut&&($=ut.RGB16_EXT),B===i.SHORT&&ut&&($=ut.RGB16_SNORM_EXT),B===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),B===i.UNSIGNED_INT_10F_11F_11F_REV&&($=i.R11F_G11F_B10F)),b===i.RGBA){let Z=ot?Br:oe.getTransfer(J);B===i.FLOAT&&($=i.RGBA32F),B===i.HALF_FLOAT&&($=i.RGBA16F),B===i.UNSIGNED_BYTE&&($=Z===ge?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT&&ut&&($=ut.RGBA16_EXT),B===i.SHORT&&ut&&($=ut.RGBA16_SNORM_EXT),B===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function x(R,b){let B;return R?b===null||b===zn||b===bs?B=i.DEPTH24_STENCIL8:b===an?B=i.DEPTH32F_STENCIL8:b===hr&&(B=i.DEPTH24_STENCIL8,zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===zn||b===bs?B=i.DEPTH_COMPONENT24:b===an?B=i.DEPTH_COMPONENT32F:b===hr&&(B=i.DEPTH_COMPONENT16),B}function S(R,b){return M(R)===!0||R.isFramebufferTexture&&R.minFilter!==Ae&&R.minFilter!==Ye?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function U(R){let b=new WeakRef(R);n.get(R).__ref=b,p.add(b),_.register(R,b,b)}function A(R){let b=n.get(R).__ref;b!==void 0&&(p.delete(b),_.unregister(b))}function L(R){I(R.target)}function F(R){O(R.target)}function I(R){R.removeEventListener("dispose",L),A(R),X(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&d.delete(R)}function O(R){R.removeEventListener("dispose",F),A(R),j(R)}function H(){for(let R of p){let b=R.deref();b!==void 0&&(b.isRenderTarget===!0?O(b):I(b))}p.clear(),d.clear()}function X(R){let b=n.get(R);if(b.__webglInit===void 0)return;let B=R.source,et=f.get(B);if(et){let J=et[b.__cacheKey];J.usedTimes--,J.usedTimes===0&&V(R),Object.keys(et).length===0&&f.delete(B)}n.remove(R)}function V(R){let b=n.get(R);i.deleteTexture(b.__webglTexture);let B=R.source,et=f.get(B);delete et[b.__cacheKey],a.memory.textures--}function j(R){let b=n.get(R);b.__depthDisposeCallback&&b.__depthDisposeCallback();let B=R.depthTexture;if(B&&B.renderTarget===R&&I(B),R.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(b.__webglFramebuffer[J]))for(let ot=0;ot<b.__webglFramebuffer[J].length;ot++)i.deleteFramebuffer(b.__webglFramebuffer[J][ot]);else i.deleteFramebuffer(b.__webglFramebuffer[J]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[J])}else{if(Array.isArray(b.__webglFramebuffer))for(let J=0;J<b.__webglFramebuffer.length;J++)i.deleteFramebuffer(b.__webglFramebuffer[J]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let J=0;J<b.__webglColorRenderbuffer.length;J++)b.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[J]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let et=R.textures;for(let J=0,ot=et.length;J<ot;J++){let ut=n.get(et[J]);ut.__webglTexture&&(i.deleteTexture(ut.__webglTexture),a.memory.textures--),n.remove(et[J])}n.remove(R)}let W=0;function Q(){W=0}function ht(){return W}function St(R){W=R}function Yt(){let R=W;return R>=s.maxTextures&&zt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,R}function Y(R){let b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.mipmapsAutoUpdate),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function gt(R,b){let B=n.get(R);if(R.isVideoTexture&&Re(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&B.__version!==R.version){let et=R.image;if(et===null)zt("WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)zt("WebGLRenderer: Texture marked for update but image is incomplete");else{rt(B,R,b);return}}else R.isExternalTexture&&(B.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+b)}function At(R,b){let B=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&B.__version!==R.version){rt(B,R,b);return}else R.isExternalTexture&&(B.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+b)}function Ot(R,b){let B=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&B.__version!==R.version){rt(B,R,b);return}e.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+b)}function _t(R,b){let B=n.get(R);if(R.version>0&&B.__version!==R.version){Tt(B,R,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+b)}let Bt={[yi]:i.REPEAT,[Kn]:i.CLAMP_TO_EDGE,[Ao]:i.MIRRORED_REPEAT},be={[Ae]:i.NEAREST,[el]:i.NEAREST_MIPMAP_NEAREST,[uh]:i.NEAREST_MIPMAP_LINEAR,[Ye]:i.LINEAR,[Ld]:i.LINEAR_MIPMAP_NEAREST,[Ei]:i.LINEAR_MIPMAP_LINEAR},Ht={[Od]:i.NEVER,[Mh]:i.ALWAYS,[Bd]:i.LESS,[vh]:i.LEQUAL,[zd]:i.EQUAL,[yh]:i.GEQUAL,[Hd]:i.GREATER,[kd]:i.NOTEQUAL};function ee(R,b){let B=b.magFilter,et=b.minFilter;if(b.type===an&&b.format!==ti&&b.format!==oi&&t.has("OES_texture_float_linear")===!1&&((B!==Ae||et!==Ae&&et!==el)&&jn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),B=Ae,et=et!==Ae&&et!==Ye&&b.mipmaps.length>0?el:Ae),i.texParameteri(R,i.TEXTURE_WRAP_S,Bt[b.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Bt[b.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Bt[b.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,be[B]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,be[et]),b.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Ht[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Ae||b.minFilter!==uh&&b.minFilter!==Ei||b.type===an&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let J=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function ce(R,b){let B=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",L),U(b));let et=b.source,J=f.get(et);J===void 0&&(J={},f.set(et,J));let ot=Y(b);if(ot!==R.__cacheKey){J[ot]===void 0&&(J[ot]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,B=!0),J[ot].usedTimes++;let ut=J[R.__cacheKey];ut!==void 0&&(J[R.__cacheKey].usedTimes--,ut.usedTimes===0&&V(b)),R.__cacheKey=ot,R.__webglTexture=J[ot].texture}return B}function K(R,b,B){return Math.floor(Math.floor(R/B)/b)}function lt(R,b,B,et){let ot=R.updateRanges;if(ot.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,B,et,b.data);else{ot.sort((wt,P)=>wt.start-P.start);let ut=0;for(let wt=1;wt<ot.length;wt++){let P=ot[ut],q=ot[wt],nt=P.start+P.count,st=K(q.start,b.width,4),mt=K(P.start,b.width,4);q.start<=nt+1&&st===mt&&K(q.start+q.count-1,b.width,4)===st?P.count=Math.max(P.count,q.start+q.count-P.start):(++ut,ot[ut]=q)}ot.length=ut+1;let $=e.getParameter(i.UNPACK_ROW_LENGTH),Z=e.getParameter(i.UNPACK_SKIP_PIXELS),ct=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let wt=0,P=ot.length;wt<P;wt++){let q=ot[wt],nt=Math.floor(q.start/4),st=Math.ceil(q.count/4),mt=nt%b.width,xt=Math.floor(nt/b.width),Gt=st,it=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,mt),e.pixelStorei(i.UNPACK_SKIP_ROWS,xt),e.texSubImage2D(i.TEXTURE_2D,0,mt,xt,Gt,it,B,et,b.data)}R.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,$),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Z),e.pixelStorei(i.UNPACK_SKIP_ROWS,ct)}}function rt(R,b,B){let et=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(et=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(et=i.TEXTURE_3D);let J=ce(R,b),ot=b.source;e.bindTexture(et,R.__webglTexture,i.TEXTURE0+B);let ut=n.get(ot);if(ot.version!==ut.__version||J===!0){if(e.activeTexture(i.TEXTURE0+B),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let it=oe.getPrimaries(oe.workingColorSpace),Jt=b.colorSpace===Ti?null:oe.getPrimaries(b.colorSpace),Lt=b.colorSpace===Ti||it===Jt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt)}e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let Z=v(b.image,!1,s.maxTextureSize);Z=kt(b,Z);let ct=r.convert(b.format,b.colorSpace),wt=r.convert(b.type),P=T(b.internalFormat,ct,wt,b.normalized,b.colorSpace,b.isVideoTexture);ee(et,b);let q,nt=b.mipmaps,st=b.isVideoTexture!==!0,mt=ut.__version===void 0||J===!0,xt=ot.dataReady,Gt=S(b,Z);if(b.isDepthTexture)P=x(b.format===oi,b.type),mt&&(st?e.texStorage2D(i.TEXTURE_2D,1,P,Z.width,Z.height):e.texImage2D(i.TEXTURE_2D,0,P,Z.width,Z.height,0,ct,wt,null));else if(b.isDataTexture)if(nt.length>0){st&&mt&&e.texStorage2D(i.TEXTURE_2D,Gt,P,nt[0].width,nt[0].height);for(let it=0,Jt=nt.length;it<Jt;it++)q=nt[it],st?xt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,q.width,q.height,ct,wt,q.data):e.texImage2D(i.TEXTURE_2D,it,P,q.width,q.height,0,ct,wt,q.data);b.generateMipmaps=!1}else st?(mt&&e.texStorage2D(i.TEXTURE_2D,Gt,P,Z.width,Z.height),xt&&lt(b,Z,ct,wt)):e.texImage2D(i.TEXTURE_2D,0,P,Z.width,Z.height,0,ct,wt,Z.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){st&&mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Gt,P,nt[0].width,nt[0].height,Z.depth);for(let it=0,Jt=nt.length;it<Jt;it++)if(q=nt[it],b.format!==kn)if(ct!==null)if(st){if(xt)if(b.layerUpdates.size>0){let Lt=Uh(q.width,q.height,b.format,b.type);for(let vt of b.layerUpdates){let jt=q.data.subarray(vt*Lt/q.data.BYTES_PER_ELEMENT,(vt+1)*Lt/q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,vt,q.width,q.height,1,ct,jt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,q.width,q.height,Z.depth,ct,q.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,it,P,q.width,q.height,Z.depth,0,q.data,0,0);else zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else st?xt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,q.width,q.height,Z.depth,ct,wt,q.data):e.texImage3D(i.TEXTURE_2D_ARRAY,it,P,q.width,q.height,Z.depth,0,ct,wt,q.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{st&&mt&&e.texStorage2D(i.TEXTURE_2D,Gt,P,nt[0].width,nt[0].height);for(let it=0,Jt=nt.length;it<Jt;it++)q=nt[it],b.format!==kn?ct!==null?st?xt&&e.compressedTexSubImage2D(i.TEXTURE_2D,it,0,0,q.width,q.height,ct,q.data):e.compressedTexImage2D(i.TEXTURE_2D,it,P,q.width,q.height,0,q.data):zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):st?xt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,q.width,q.height,ct,wt,q.data):e.texImage2D(i.TEXTURE_2D,it,P,q.width,q.height,0,ct,wt,q.data)}else if(b.isDataArrayTexture)if(st){if(mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Gt,P,Z.width,Z.height,Z.depth),xt)if(b.layerUpdates.size>0){let it=Uh(Z.width,Z.height,b.format,b.type);for(let Jt of b.layerUpdates){let Lt=Z.data.subarray(Jt*it/Z.data.BYTES_PER_ELEMENT,(Jt+1)*it/Z.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Jt,Z.width,Z.height,1,ct,wt,Lt)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,ct,wt,Z.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,P,Z.width,Z.height,Z.depth,0,ct,wt,Z.data);else if(b.isData3DTexture)st?(mt&&e.texStorage3D(i.TEXTURE_3D,Gt,P,Z.width,Z.height,Z.depth),xt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,ct,wt,Z.data)):e.texImage3D(i.TEXTURE_3D,0,P,Z.width,Z.height,Z.depth,0,ct,wt,Z.data);else if(b.isFramebufferTexture){if(mt)if(st)e.texStorage2D(i.TEXTURE_2D,Gt,P,Z.width,Z.height);else{let it=Z.width,Jt=Z.height;for(let Lt=0;Lt<Gt;Lt++)e.texImage2D(i.TEXTURE_2D,Lt,P,it,Jt,0,ct,wt,null),it>>=1,Jt>>=1}}else if(b.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let it=i.canvas;if(it.getAttribute("content")!=="drawable"&&it.setAttribute("content","drawable"),Z.hasAttribute("drawable")||Z.setAttribute("drawable",""),Z.parentNode!==it){it.appendChild(Z),d.add(b),it.onpaint=jt=>{let Le=jt.changedElements;for(let In of d)Le.includes(In.image)&&(In.needsUpdate=!0)},it.requestPaint();return}let Jt;try{Jt=it.getElementImageDefaultSize(Z)}catch(jt){if(jt.name!=="InvalidStateError")throw jt;it.requestPaint();return}let Lt=Math.ceil(Jt.width),vt=Math.ceil(Jt.height);if(Lt===0||vt===0)return;(mt||R.__width!==Lt||R.__height!==vt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Lt,vt,0,i.RGBA,i.UNSIGNED_BYTE,null),R.__width=Lt,R.__height=vt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Z,{width:Lt,height:vt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(nt.length>0){if(st&&mt){let it=Xt(nt[0]);e.texStorage2D(i.TEXTURE_2D,Gt,P,it.width,it.height)}for(let it=0,Jt=nt.length;it<Jt;it++)q=nt[it],st?xt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,ct,wt,q):e.texImage2D(i.TEXTURE_2D,it,P,ct,wt,q);b.generateMipmaps=!1}else if(st){if(mt){let it=Xt(Z);e.texStorage2D(i.TEXTURE_2D,Gt,P,it.width,it.height)}xt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ct,wt,Z)}else e.texImage2D(i.TEXTURE_2D,0,P,ct,wt,Z);M(b)&&b.mipmapsAutoUpdate===!0&&y(et),ut.__version=ot.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function Tt(R,b,B){if(b.image.length!==6)return;let et=ce(R,b),J=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+B);let ot=n.get(J);if(J.version!==ot.__version||et===!0){e.activeTexture(i.TEXTURE0+B);let ut=oe.getPrimaries(oe.workingColorSpace),$=b.colorSpace===Ti?null:oe.getPrimaries(b.colorSpace),Z=b.colorSpace===Ti||ut===$?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let ct=b.isCompressedTexture||b.image[0].isCompressedTexture,wt=b.image[0]&&b.image[0].isDataTexture,P=[];for(let vt=0;vt<6;vt++)!ct&&!wt?P[vt]=v(b.image[vt],!0,s.maxCubemapSize):P[vt]=wt?b.image[vt].image:b.image[vt],P[vt]=kt(b,P[vt]);let q=P[0],nt=r.convert(b.format,b.colorSpace),st=r.convert(b.type),mt=T(b.internalFormat,nt,st,b.normalized,b.colorSpace),xt=b.isVideoTexture!==!0,Gt=ot.__version===void 0||et===!0,it=J.dataReady,Jt=S(b,q);ee(i.TEXTURE_CUBE_MAP,b);let Lt;if(b.isDepthTexture){if(mt=x(b.format===oi,b.type),Gt)if(xt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,mt,q.width,q.height);else for(let vt=0;vt<6;vt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,mt,q.width,q.height,0,nt,st,null)}else if(ct){xt&&Gt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Jt,mt,q.width,q.height);for(let vt=0;vt<6;vt++){Lt=P[vt].mipmaps;for(let jt=0;jt<Lt.length;jt++){let Le=Lt[jt];b.format!==kn?nt!==null?xt?it&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,jt,0,0,Le.width,Le.height,nt,Le.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,jt,mt,Le.width,Le.height,0,Le.data):zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):xt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,jt,0,0,Le.width,Le.height,nt,st,Le.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,jt,mt,Le.width,Le.height,0,nt,st,Le.data)}}}else{if(Lt=b.mipmaps,xt&&Gt){Lt.length>0&&Jt++;let vt=Xt(P[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Jt,mt,vt.width,vt.height)}for(let vt=0;vt<6;vt++)if(wt){xt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,P[vt].width,P[vt].height,nt,st,P[vt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,mt,P[vt].width,P[vt].height,0,nt,st,P[vt].data);for(let jt=0;jt<Lt.length;jt++){let In=Lt[jt].image[vt].image;xt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,jt+1,0,0,In.width,In.height,nt,st,In.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,jt+1,mt,In.width,In.height,0,nt,st,In.data)}}else{xt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,nt,st,P[vt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,mt,nt,st,P[vt]);for(let jt=0;jt<Lt.length;jt++){let Le=Lt[jt];xt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,jt+1,0,0,nt,st,Le.image[vt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,jt+1,mt,nt,st,Le.image[vt])}}}M(b)&&b.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),ot.__version=J.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function pt(R,b,B,et,J,ot){let ut=r.convert(B.format,B.colorSpace),$=r.convert(B.type),Z=T(B.internalFormat,ut,$,B.normalized,B.colorSpace),ct=n.get(b),wt=n.get(B);if(wt.__renderTarget=b,!ct.__hasExternalTextures){let P=Math.max(1,b.width>>ot),q=Math.max(1,b.height>>ot);J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?e.texImage3D(J,ot,Z,P,q,b.depth,0,ut,$,null):e.texImage2D(J,ot,Z,P,q,0,ut,$,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),at(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,et,J,wt.__webglTexture,0,_e(b)):(J===i.TEXTURE_2D||J>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,et,J,wt.__webglTexture,ot),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Zt(R,b,B){if(i.bindRenderbuffer(i.RENDERBUFFER,R),b.depthBuffer){let et=b.depthTexture,J=et&&et.isDepthTexture?et.type:null,ot=x(b.stencilBuffer,J),ut=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;at(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_e(b),ot,b.width,b.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,_e(b),ot,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,ot,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,R)}else{let et=b.textures;for(let J=0;J<et.length;J++){let ot=et[J],ut=r.convert(ot.format,ot.colorSpace),$=r.convert(ot.type),Z=T(ot.internalFormat,ut,$,ot.normalized,ot.colorSpace);at(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_e(b),Z,b.width,b.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,_e(b),Z,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Z,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Nt(R,b,B){let et=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let J=n.get(b.depthTexture);J.__renderTarget=b;let ot=et?b.depthTexture.image[0]:b.depthTexture.image;(!J.__webglTexture||ot.width!==b.width||ot.height!==b.height)&&(ot.width=b.width,ot.height=b.height,b.depthTexture.needsUpdate=!0),et?_t(b.depthTexture,0):gt(b.depthTexture,0);let ut=J.__webglTexture,$=_e(b),Z=et?i.TEXTURE_CUBE_MAP_POSITIVE_X+B:i.TEXTURE_2D,ct=b.depthTexture.format===oi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===ti)at(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,Z,ut,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,ct,Z,ut,0);else if(b.depthTexture.format===oi)at(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,Z,ut,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,ct,Z,ut,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ne(R){let b=n.get(R),B=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){let et=R.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),et){let J=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,et.removeEventListener("dispose",J)};et.addEventListener("dispose",J),b.__depthDisposeCallback=J}b.__boundDepthTexture=et}if(R.depthTexture&&!b.__autoAllocateDepthBuffer)if(B)for(let et=0;et<6;et++)Nt(b.__webglFramebuffer[et],R,et);else R.texture.mipmaps.length>0?Nt(b.__webglFramebuffer[0],R,0):Nt(b.__webglFramebuffer,R,0);else if(B){b.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[et]),b.__webglDepthbuffer[et]===void 0)b.__webglDepthbuffer[et]=i.createRenderbuffer(),Zt(b.__webglDepthbuffer[et],R,!1);else{let J=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=b.__webglDepthbuffer[et];i.bindRenderbuffer(i.RENDERBUFFER,ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,ot)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),Zt(b.__webglDepthbuffer,R,!1);else{let J=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,ot)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function re(R,b,B){let et=n.get(R);b!==void 0&&pt(et.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&ne(R)}function ue(R){let b=R.texture,B=n.get(R),et=n.get(b);R.addEventListener("dispose",F),U(R);let J=R.textures,ot=R.isWebGLCubeRenderTarget===!0,ut=J.length>1;if(ut||(et.__webglTexture===void 0&&(et.__webglTexture=i.createTexture()),et.__version=b.version,a.memory.textures++),ot){B.__webglFramebuffer=[];for(let $=0;$<6;$++)if(b.mipmaps.length>0){B.__webglFramebuffer[$]=[];for(let Z=0;Z<b.mipmaps.length;Z++)B.__webglFramebuffer[$][Z]=i.createFramebuffer()}else B.__webglFramebuffer[$]=i.createFramebuffer()}else{if(b.mipmaps.length>0){B.__webglFramebuffer=[];for(let $=0;$<b.mipmaps.length;$++)B.__webglFramebuffer[$]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(ut)for(let $=0,Z=J.length;$<Z;$++){let ct=n.get(J[$]);ct.__webglTexture===void 0&&(ct.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&at(R)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let $=0;$<J.length;$++){let Z=J[$];B.__webglColorRenderbuffer[$]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[$]);let ct=r.convert(Z.format,Z.colorSpace),wt=r.convert(Z.type),P=T(Z.internalFormat,ct,wt,Z.normalized,Z.colorSpace,R.isXRRenderTarget===!0),q=_e(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,q,P,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.RENDERBUFFER,B.__webglColorRenderbuffer[$])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),Zt(B.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ot){e.bindTexture(i.TEXTURE_CUBE_MAP,et.__webglTexture),ee(i.TEXTURE_CUBE_MAP,b);for(let $=0;$<6;$++)if(b.mipmaps.length>0)for(let Z=0;Z<b.mipmaps.length;Z++)pt(B.__webglFramebuffer[$][Z],R,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Z);else pt(B.__webglFramebuffer[$],R,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);M(b)?y(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}else if(ut){for(let $=0,Z=J.length;$<Z;$++){let ct=J[$],wt=n.get(ct),P=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(P=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(P,wt.__webglTexture),ee(P,ct),pt(B.__webglFramebuffer,R,ct,i.COLOR_ATTACHMENT0+$,P,0),M(ct)&&y(P)}e.unbindTexture()}else{let $=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&($=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture($,et.__webglTexture),ee($,b),b.mipmaps.length>0)for(let Z=0;Z<b.mipmaps.length;Z++)pt(B.__webglFramebuffer[Z],R,b,i.COLOR_ATTACHMENT0,$,Z);else pt(B.__webglFramebuffer,R,b,i.COLOR_ATTACHMENT0,$,0);M(b)?y($):b.mipmaps.length>0&&i.texParameteri($,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&ne(R)}function N(R){let b=R.textures;for(let B=0,et=b.length;B<et;B++){let J=b[B];if(M(J)&&J.mipmapsAutoUpdate===!0){let ot=w(R),ut=n.get(J).__webglTexture;e.bindTexture(ot,ut),y(ot),e.unbindTexture()}}}let Pe=[];function ie(R){if(R.samples>0){if(at(R)===!1){let b=R.textures,B=R.width,et=R.height,J=i.COLOR_BUFFER_BIT,ot=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=n.get(R),$=b.length>1;if($)for(let ct=0;ct<b.length;ct++)e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ut.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglFramebuffer);for(let ct=0;ct<b.length;ct++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(J|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(J|=i.STENCIL_BUFFER_BIT)),$){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ut.__webglColorRenderbuffer[ct]);let wt=n.get(b[ct]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,wt,0)}i.blitFramebuffer(0,0,B,et,0,0,B,et,J,i.NEAREST),l===!0&&(Pe.length=0,Pe.push(i.COLOR_ATTACHMENT0+ct),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Pe.push(ot),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Pe))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),$)for(let ct=0;ct<b.length;ct++){e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,ut.__webglColorRenderbuffer[ct]);let wt=n.get(b[ct]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.TEXTURE_2D,wt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let b=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function _e(R){return Math.min(s.maxSamples,R.samples)}function at(R){let b=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Re(R){let b=a.render.frame;h.get(R)!==b&&(h.set(R,b),R.update())}function kt(R,b){let B=R.colorSpace,et=R.format,J=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||B!==Or&&B!==Ti&&(oe.getTransfer(B)===ge?(et!==kn||J!==dn)&&zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Vt("WebGLTextures: Unsupported texture color space:",B)),b}function Xt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Yt,this.resetTextureUnits=Q,this.getTextureUnits=ht,this.setTextureUnits=St,this.setTexture2D=gt,this.setTexture2DArray=At,this.setTexture3D=Ot,this.setTextureCube=_t,this.rebindTextures=re,this.setupRenderTarget=ue,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=ie,this.setupDepthRenderbuffer=ne,this.setupFrameBufferTexture=pt,this.useMultisampledRTT=at,this.dispose=H}function ny(i,t){function e(n,s=Ti){let r,a=oe.getTransfer(s);if(n===dn)return i.UNSIGNED_BYTE;if(n===il)return i.UNSIGNED_SHORT_4_4_4_4;if(n===sl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ph)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===mh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===dh)return i.BYTE;if(n===fh)return i.SHORT;if(n===hr)return i.UNSIGNED_SHORT;if(n===nl)return i.INT;if(n===zn)return i.UNSIGNED_INT;if(n===an)return i.FLOAT;if(n===Hn)return i.HALF_FLOAT;if(n===gh)return i.ALPHA;if(n===_h)return i.RGB;if(n===kn)return i.RGBA;if(n===ti)return i.DEPTH_COMPONENT;if(n===oi)return i.DEPTH_STENCIL;if(n===rl)return i.RED;if(n===al)return i.RED_INTEGER;if(n===Ji)return i.RG;if(n===ol)return i.RG_INTEGER;if(n===ll)return i.RGBA_INTEGER;if(n===_a||n===xa||n===va||n===ya)if(a===ge)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===_a)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===_a)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===xa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===va)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ya)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===cl||n===hl||n===ul||n===dl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===cl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===hl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ul)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===dl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===fl||n===pl||n===ml||n===gl||n===_l||n===Ma||n===xl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===fl||n===pl)return a===ge?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ml)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===gl)return r.COMPRESSED_R11_EAC;if(n===_l)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ma)return r.COMPRESSED_RG11_EAC;if(n===xl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===vl||n===yl||n===Ml||n===bl||n===Sl||n===El||n===Tl||n===Al||n===wl||n===Rl||n===Cl||n===Ul||n===Il||n===Pl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===vl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===yl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ml)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===bl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Sl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===El)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Tl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Al)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===wl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Rl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Cl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ul)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Il)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Pl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ll||n===Dl||n===Nl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ll)return a===ge?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Dl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Nl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Fl||n===Ol||n===ba||n===Bl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Fl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ol)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ba)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Bl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===bs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var iy=`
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

}`,Hh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Yr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new un({vertexShader:iy,fragmentShader:sy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Dt(new hn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},kh=class extends ei{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,p=null,_=typeof XRWebGLBinding<"u",m=new Hh,g={},v=e.getContextAttributes(),M=null,y=null,w=[],T=[],x=new tt,S=null,U=null,A=new qe;A.viewport=new ve;let L=new qe;L.viewport=new ve;let F=[A,L],I=new tl,O=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let gt=w[Y];return gt===void 0&&(gt=new Zs,w[Y]=gt),gt.getTargetRaySpace()},this.getControllerGrip=function(Y){let gt=w[Y];return gt===void 0&&(gt=new Zs,w[Y]=gt),gt.getGripSpace()},this.getHand=function(Y){let gt=w[Y];return gt===void 0&&(gt=new Zs,w[Y]=gt),gt.getHandSpace()};function X(Y){let gt=T.indexOf(Y.inputSource);if(gt===-1)return;let At=w[gt];At!==void 0&&(At.update(Y.inputSource,Y.frame,c||a),At.dispatchEvent({type:Y.type,data:Y.inputSource}))}function V(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",j);for(let Y=0;Y<w.length;Y++){let gt=T[Y];gt!==null&&(T[Y]=null,w[Y].disconnect(gt))}O=null,H=null,m.reset();for(let Y in g)delete g[Y];if(t.setRenderTarget(M),f=null,u=null,d=null,s=null,y=null,Yt.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(x.width,x.height,!1),U!==null){let Y=U.camera;Y.fov=U.fov,Y.zoom=U.zoom,Y.updateProjectionMatrix(),U=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",V),s.addEventListener("inputsourceschange",j),v.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let At=null,Ot=null,_t=null;v.depth&&(_t=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,At=v.stencil?oi:ti,Ot=v.stencil?bs:zn);let Bt={colorFormat:e.RGBA8,depthFormat:_t,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Bt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new gn(u.textureWidth,u.textureHeight,{format:kn,type:dn,depthTexture:new Mi(u.textureWidth,u.textureHeight,Ot,void 0,void 0,void 0,void 0,void 0,void 0,At),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let At={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,At),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new gn(f.framebufferWidth,f.framebufferHeight,{format:kn,type:dn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Yt.setContext(s),Yt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function j(Y){for(let gt=0;gt<Y.removed.length;gt++){let At=Y.removed[gt],Ot=T.indexOf(At);Ot>=0&&(T[Ot]=null,w[Ot].disconnect(At))}for(let gt=0;gt<Y.added.length;gt++){let At=Y.added[gt],Ot=T.indexOf(At);if(Ot===-1){for(let Bt=0;Bt<w.length;Bt++)if(Bt>=T.length){T.push(At),Ot=Bt;break}else if(T[Bt]===null){T[Bt]=At,Ot=Bt;break}if(Ot===-1)break}let _t=w[Ot];_t&&_t.connect(At)}}function W(Y,gt){gt===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(gt.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let gt=Y.near,At=Y.far;m.texture!==null&&(m.depthNear>0&&(gt=m.depthNear),m.depthFar>0&&(At=m.depthFar)),I.near=L.near=A.near=gt,I.far=L.far=A.far=At,(O!==I.near||H!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),O=I.near,H=I.far),I.layers.mask=Y.layers.mask|6,A.layers.mask=I.layers.mask&-5,L.layers.mask=I.layers.mask&-3;let Ot=Y.parent,_t=I.cameras;W(I,Ot);for(let Bt=0;Bt<_t.length;Bt++)W(_t[Bt],Ot);I.projectionMatrix.copy(A.projectionMatrix),I.projectionMatrixInverse.copy(A.projectionMatrixInverse),U===null&&Y.isPerspectiveCamera&&(U={camera:Y,fov:Y.fov,zoom:Y.zoom}),Q(Y,I,Ot)};function Q(Y,gt,At){At===null?Y.matrix.copy(gt.matrixWorld):(Y.matrix.copy(At.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(gt.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(gt.projectionMatrix),Y.projectionMatrixInverse.copy(gt.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=hs*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(Y){l=Y,u!==null&&(u.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function(Y){return g[Y]};let ht=null;function St(Y,gt){if(h=gt.getViewerPose(c||a),p=gt,h!==null){let At=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let Ot=!1;At.length!==I.cameras.length&&(I.cameras.length=0,Ot=!0);for(let Ht=0;Ht<At.length;Ht++){let ee=At[Ht],ce=null;if(f!==null)ce=f.getViewport(ee);else{let lt=d.getViewSubImage(u,ee);ce=lt.viewport,Ht===0&&(t.setRenderTargetTextures(y,lt.colorTexture,lt.depthStencilTexture),t.setRenderTarget(y))}let K=F[Ht];K===void 0&&(K=new qe,K.layers.enable(Ht),K.viewport=new ve,F[Ht]=K),K.matrix.fromArray(ee.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(ee.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(ce.x,ce.y,ce.width,ce.height),Ht===0&&(I.matrix.copy(K.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Ot===!0&&I.cameras.push(K)}let _t=s.enabledFeatures;if(_t&&_t.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){d=n.getBinding();let Ht=d.getDepthInformation(At[0]);Ht&&Ht.isValid&&Ht.texture&&m.init(Ht,s.renderState)}if(_t&&_t.includes("camera-access")&&_){t.state.unbindTexture(),d=n.getBinding();for(let Ht=0;Ht<At.length;Ht++){let ee=At[Ht].camera;if(ee){let ce=g[ee];ce||(ce=new Yr,g[ee]=ce);let K=d.getCameraImage(ee);ce.sourceTexture=K}}}}for(let At=0;At<w.length;At++){let Ot=T[At],_t=w[At];Ot!==null&&_t!==void 0&&_t.update(Ot,gt,c||a)}ht&&ht(Y,gt),gt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:gt}),p=null}let Yt=new Tf;Yt.setAnimationLoop(St),this.setAnimationLoop=function(Y){ht=Y},this.dispose=function(){}}},ry=new Kt,Nf=new qt;Nf.set(-1,0,0,0,1,0,0,0,1);function ay(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,wh(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,v,M,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),d(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&f(m,g,y)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),_(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,v,M):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===$e&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===$e&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let v=t.get(g),M=v.envMap,y=v.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(ry.makeRotationFromEuler(y)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Nf),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,v,M){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=M*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===$e&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function _(m,g){let v=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function oy(i,t,e,n){let s={},r={};function a(v,M){let y=M.program;n.uniformBlockBinding(v,y,s[v.id])}function o(v,M){let y=s[v.id];y===void 0&&(p(v),y=l(v),s[v.id]=y,v.addEventListener("dispose",m));let w=M.program;n.updateUBOMapping(v,w);let T=t.render.frame;r[v.id]!==T&&(c(v),r[v.id]=T)}function l(v){let M=i.createBuffer(),y=v.__size,w=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,y,w),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function c(v){let M=s[v.id],y=v.uniforms,w=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let T=0,x=y.length;T<x;T++){let S=y[T];if(Array.isArray(S))for(let U=0,A=S.length;U<A;U++)h(S[U],T,U,w);else h(S,T,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,M,y,w){if(u(v,M,y,w)===!0){let T=v.__offset,x=v.value;if(Array.isArray(x)){let S=0;for(let U=0;U<x.length;U++){let A=x[U],L=_(A,!0);d(A,v.__data,S),S+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,v.__data)}}function d(v,M,y){typeof v=="number"||typeof v=="boolean"?M[y]=v:v.isMatrix3?(M[y]=v.elements[0],M[y+1]=v.elements[1],M[y+2]=v.elements[2],M[y+3]=0,M[y+4]=v.elements[3],M[y+5]=v.elements[4],M[y+6]=v.elements[5],M[y+7]=0,M[y+8]=v.elements[6],M[y+9]=v.elements[7],M[y+10]=v.elements[8],M[y+11]=0):ArrayBuffer.isView(v)?M.set(v.subarray(0,M.length-y),y):v.toArray(M,y)}function u(v,M,y,w){let T=v.value,x=M+"_"+y;if(Array.isArray(T)){w[x]===void 0&&(w[x]=[]);let S=w[x],U=!1;for(let A=0;A<T.length;A++)f(T[A],S,A)===!0&&(U=!0);return U}return f(T,w,x)}function f(v,M,y){if(M[y]===void 0)return typeof v=="number"||typeof v=="boolean"?M[y]=v:ArrayBuffer.isView(v)?M[y]=v.slice():M[y]=v.clone(),!0;{let w=M[y];if(typeof v=="number"||typeof v=="boolean"){if(w!==v)return M[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(w.equals(v)===!1)return w.copy(v),!0}}return!1}function p(v){let M=v.uniforms,y=0,w=16;for(let x=0,S=M.length;x<S;x++){let U=Array.isArray(M[x])?M[x]:[M[x]];for(let A=0,L=U.length;A<L;A++){let F=U[A],I=Array.isArray(F.value)?F.value:[F.value],O=Array.isArray(M[x])||Array.isArray(F.value),H=y;for(let V=0,j=I.length;V<j;V++){let W=I[V],Q=_(W,O),ht=y%w,St=ht%Q.boundary,Yt=ht+St;y+=St,Yt!==0&&w-Yt<Q.storage&&(y+=w-Yt),V===0&&(H=y),y+=Q.storage}let X=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new X((y-H)/Float32Array.BYTES_PER_ELEMENT),F.__offset=H}}let T=y%w;return T>0&&(y+=w-T),v.__size=y,v.__cache={},this}function _(v,M){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?zt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):zt("WebGLRenderer: Unsupported uniform value type.",v),M===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(v){let M=v.target;M.removeEventListener("dispose",m),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function g(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:g}}var ly=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),li=null;function cy(){return li===null&&(li=new ps(ly,16,16,Ji,Hn),li.name="DFG_LUT",li.minFilter=Ye,li.magFilter=Ye,li.wrapS=Kn,li.wrapT=Kn,li.generateMipmaps=!1,li.needsUpdate=!0),li}var Wl=class{constructor(t={}){let{canvas:e=Gd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=dn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let _=f,m=new Set([ll,ol,al]),g=new Set([dn,zn,hr,bs,il,sl]),v=new Uint32Array(4),M=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,T=null,x=[],S=[],U=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ai,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,L=!1,F=null,I=null,O=null,H=null;this._outputColorSpace=We;let X=0,V=0,j=null,W=-1,Q=null,ht=new ve,St=new ve,Yt=null,Y=new bt(0),gt=0,At=e.width,Ot=e.height,_t=1,Bt=null,be=null,Ht=new ve(0,0,At,Ot),ee=new ve(0,0,At,Ot),ce=!1,K=new Hi,lt=new Io,rt=!1,Tt=!1,pt=new Kt,Zt=new C,Nt=new ve,ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},re=!1;function ue(){return j===null?_t:1}let N=n;function Pe(E,D){return e.getContext(E,D)}let ie,_e,at,Re,kt,Xt,R,b,B,et,J,ot,ut,$,Z,ct,wt,P,q,nt,st,mt,xt;try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Jt,!1),e.addEventListener("webglcontextrestored",Lt,!1),e.addEventListener("webglcontextcreationerror",vt,!1),N===null){let D="webgl2";if(N=Pe(D,E),N===null)throw Pe(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Gt()}catch(E){throw e.removeEventListener("webglcontextlost",Jt,!1),e.removeEventListener("webglcontextrestored",Lt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),Vt("WebGLRenderer: "+E.message),E}function Gt(){ie=new yx(N),ie.init(),st=new ny(N,ie),_e=new cx(N,ie,t,st),at=new ty(N,ie),_e.reversedDepthBuffer&&u&&at.buffers.depth.setReversed(!0),I=N.createFramebuffer(),O=N.createFramebuffer(),H=N.createFramebuffer(),Re=new Sx(N),kt=new Hv,Xt=new ey(N,ie,at,kt,_e,st,Re),R=new vx(A),b=new b0(N),mt=new ox(N,b),B=new Mx(N,b,Re,mt),et=new Tx(N,B,b,mt,Re),P=new Ex(N,_e,Xt),Z=new hx(kt),J=new zv(A,R,ie,_e,mt,Z),ot=new ay(A,kt),ut=new Vv,$=new $v(ie),wt=new ax(A,R,at,et,p,l),ct=new Qv(A,et,_e),xt=new oy(N,Re,_e,at),q=new lx(N,ie,Re),nt=new bx(N,ie,Re),Re.programs=J.programs,A.capabilities=_e,A.extensions=ie,A.properties=kt,A.renderLists=ut,A.shadowMap=ct,A.state=at,A.info=Re}_!==dn&&(U=new wx(_,e.width,e.height,o,s,r));let it=new kh(A,N);this.xr=it,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let E=ie.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=ie.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return _t},this.setPixelRatio=function(E){E===void 0||E===_t||(_t=E,this.setSize(At,Ot,!1))},this.getSize=function(E){return E.set(At,Ot)},this.setSize=function(E,D,G=!0){if(it.isPresenting){zt("WebGLRenderer: Can't change size while VR device is presenting.");return}At=E,Ot=D,e.width=Math.floor(E*_t),e.height=Math.floor(D*_t),G===!0&&(e.style.width=E+"px",e.style.height=D+"px"),U!==null&&U.setSize(e.width,e.height),this.setViewport(0,0,E,D)},this.getDrawingBufferSize=function(E){return E.set(At*_t,Ot*_t).floor()},this.setDrawingBufferSize=function(E,D,G){At=E,Ot=D,_t=G,e.width=Math.floor(E*G),e.height=Math.floor(D*G),U!==null&&U.setSize(e.width,e.height),this.setViewport(0,0,E,D)},this.setEffects=function(E){if(_===dn){Vt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let D=0;D<E.length;D++)if(E[D].isOutputPass===!0){zt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}U.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(ht)},this.getViewport=function(E){return E.copy(Ht)},this.setViewport=function(E,D,G,z){E.isVector4?Ht.set(E.x,E.y,E.z,E.w):Ht.set(E,D,G,z),at.viewport(ht.copy(Ht).multiplyScalar(ue()).round())},this.getScissor=function(E){return E.copy(ee)},this.setScissor=function(E,D,G,z){E.isVector4?ee.set(E.x,E.y,E.z,E.w):ee.set(E,D,G,z),at.scissor(St.copy(ee).multiplyScalar(ue()).round())},this.getScissorTest=function(){return ce},this.setScissorTest=function(E){at.setScissorTest(ce=E)},this.setOpaqueSort=function(E){Bt=E},this.setTransparentSort=function(E){be=E},this.getClearColor=function(E){return E.copy(wt.getClearColor())},this.setClearColor=function(){wt.setClearColor(...arguments)},this.getClearAlpha=function(){return wt.getClearAlpha()},this.setClearAlpha=function(){wt.setClearAlpha(...arguments)},this.clear=function(E=!0,D=!0,G=!0){let z=0;if(E){let k=!1;if(j!==null){let dt=j.texture.format;k=m.has(dt)}if(k){let dt=j.texture.type,Rt=g.has(dt),ft=wt.getClearColor(),Mt=wt.getClearAlpha(),Ft=ft.r,Wt=ft.g,ae=ft.b;Rt?(v[0]=Ft,v[1]=Wt,v[2]=ae,v[3]=Mt,N.clearBufferuiv(N.COLOR,0,v)):(M[0]=Ft,M[1]=Wt,M[2]=ae,M[3]=Mt,N.clearBufferiv(N.COLOR,0,M))}else z|=N.COLOR_BUFFER_BIT}D&&(z|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),G&&(z|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&N.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),F=E},this.dispose=function(){e.removeEventListener("webglcontextlost",Jt,!1),e.removeEventListener("webglcontextrestored",Lt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),U!==null&&U.dispose(),wt.dispose(),ut.dispose(),$.dispose(),Xt.dispose(),kt.dispose(),R.dispose(),et.dispose(),B.dispose(),mt.dispose(),xt.dispose(),J.dispose(),it.dispose(),it.removeEventListener("sessionstart",uu),it.removeEventListener("sessionend",du),ns.stop()};function Jt(E){E.preventDefault(),Sh("WebGLRenderer: Context Lost."),L=!0}function Lt(){Sh("WebGLRenderer: Context Restored."),L=!1;let E=Re.autoReset,D=ct.enabled,G=ct.autoUpdate,z=ct.needsUpdate,k=ct.type;Gt(),Re.autoReset=E,ct.enabled=D,ct.autoUpdate=G,ct.needsUpdate=z,ct.type=k}function vt(E){Vt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function jt(E){let D=E.target;D.removeEventListener("dispose",jt),Le(D)}function Le(E){In(E),kt.remove(E)}function In(E){let D=kt.get(E).programs;D!==void 0&&(D.forEach(function(G){J.releaseProgram(G)}),(E.isShaderMaterial||E.isNodeMaterial)&&J.releaseShaderCache(E))}this.renderBufferDirect=function(E,D,G,z,k,dt){D===null&&(D=ne);let Rt=k.isMesh&&k.matrixWorld.determinantAffine()<0,ft=Vp(E,D,G,z,k);at.setMaterial(z,Rt);let Mt=G.index,Ft=1;if(z.wireframe===!0){if(Mt=B.getWireframeAttribute(G),Mt===void 0)return;Ft=2}let Wt=G.drawRange,ae=G.attributes.position,Ut=Wt.start*Ft,se=(Wt.start+Wt.count)*Ft;dt!==null&&(Ut=Math.max(Ut,dt.start*Ft),se=Math.min(se,(dt.start+dt.count)*Ft)),Mt!==null?(Ut=Math.max(Ut,0),se=Math.min(se,Mt.count)):ae!=null&&(Ut=Math.max(Ut,0),se=Math.min(se,ae.count));let Ce=se-Ut;if(Ce<0||Ce===1/0)return;mt.setup(k,z,ft,G,Mt);let ye,xe=q;if(Mt!==null&&(ye=b.get(Mt),xe=nt,xe.setIndex(ye)),k.isMesh)z.wireframe===!0?(at.setLineWidth(z.wireframeLinewidth*ue()),xe.setMode(N.LINES)):xe.setMode(N.TRIANGLES);else if(k.isLine){let Je=z.linewidth;Je===void 0&&(Je=1),at.setLineWidth(Je*ue()),k.isLineSegments?xe.setMode(N.LINES):k.isLineLoop?xe.setMode(N.LINE_LOOP):xe.setMode(N.LINE_STRIP)}else k.isPoints?xe.setMode(N.POINTS):k.isSprite&&xe.setMode(N.TRIANGLES);if(k.isBatchedMesh)if(ie.get("WEBGL_multi_draw"))xe.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let Je=k._multiDrawStarts,Ct=k._multiDrawCounts,sn=k._multiDrawCount,fe=Mt?b.get(Mt).bytesPerElement:1,is=kt.get(z).currentProgram.getUniforms();for(let Ke=0;Ke<sn;Ke++)is.setValue(N,"_gl_DrawID",Ke),xe.render(Je[Ke]/fe,Ct[Ke])}else if(k.isInstancedMesh)xe.renderInstances(Ut,Ce,k.count);else if(G.isInstancedBufferGeometry){let Je=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Ct=Math.min(G.instanceCount,Je);xe.renderInstances(Ut,Ce,Ct)}else xe.render(Ut,Ce)};function hu(E,D,G,z){F!==null&&E.isNodeMaterial&&F.setObject(z,E),rt===!0&&Z.setState(E,G,!1),E.transparent===!0&&E.side===we&&E.forceSinglePass===!1?(E.side=$e,E.needsUpdate=!0,Sr(E,D,z),E.side=$i,E.needsUpdate=!0,Sr(E,D,z),E.side=we):Sr(E,D,z)}this.compile=function(E,D,G=null){G===null&&(G=E),F!==null&&F.renderStart(E,D,G),T=$.get(G),T.init(D),S.push(T),G.traverseVisible(function(k){k.isLight&&k.layers.test(D.layers)&&(T.pushLight(k),k.castShadow&&T.pushShadow(k))}),E!==G&&E.traverseVisible(function(k){k.isLight&&k.layers.test(D.layers)&&(T.pushLight(k),k.castShadow&&T.pushShadow(k))}),T.setupLights(),F!==null&&F.updateLights(T.state.lightsArray),Tt=this.localClippingEnabled,rt=Z.init(this.clippingPlanes,Tt),rt===!0&&Z.setGlobalState(this.clippingPlanes,D),F!==null&&ct.render(T.state.shadowsArray,G,D);let z=new Set;return E.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let dt=k.material;if(dt)if(Array.isArray(dt))for(let Rt=0;Rt<dt.length;Rt++){let ft=dt[Rt];hu(ft,G,D,k),z.add(ft)}else hu(dt,G,D,k),z.add(dt)}),T=S.pop(),F!==null&&F.renderEnd(),z},this.compileAsync=function(E,D,G=null){let z=this.compile(E,D,G);return new Promise(k=>{function dt(){if(z.forEach(function(Rt){let Mt=kt.get(Rt).currentProgram;(Mt===void 0||Mt.isReady())&&z.delete(Rt)}),z.size===0){k(E);return}setTimeout(dt,10)}ie.get("KHR_parallel_shader_compile")!==null?dt():setTimeout(dt,10)})};let uc=null;function Hp(E){uc&&uc(E)}function uu(){ns.stop()}function du(){ns.start()}let ns=new Tf;ns.setAnimationLoop(Hp),typeof self<"u"&&ns.setContext(self),this.setAnimationLoop=function(E){uc=E,it.setAnimationLoop(E),E===null?ns.stop():ns.start()},it.addEventListener("sessionstart",uu),it.addEventListener("sessionend",du),this.render=function(E,D){if(D!==void 0&&D.isCamera!==!0){Vt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;F!==null&&F.renderStart(E,D);let G=it.enabled===!0&&it.isPresenting===!0,z=U!==null&&(j===null||G)&&U.begin(A,j);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(U===null||U.isCompositing()===!1)&&(it.cameraAutoUpdate===!0&&it.updateCamera(D),D=it.getCamera()),E.isScene===!0&&E.onBeforeRender(A,E,D,j),T=$.get(E,S.length),T.init(D),T.state.textureUnits=Xt.getTextureUnits(),S.push(T),pt.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?lt.setFromArrayCamera(D):K.setFromProjectionMatrix(pt,En,D.reversedDepth),Tt=this.localClippingEnabled,rt=Z.init(this.clippingPlanes,Tt),w=ut.get(E,x.length),w.init(),x.push(w),this.info.render.frame++,it.enabled===!0&&it.isPresenting===!0){let Rt=A.xr.getDepthSensingMesh();Rt!==null&&dc(Rt,D,-1/0,A.sortObjects)}dc(E,D,0,A.sortObjects),w.finish(),F!==null&&F.updateLights(T.state.lightsArray),A.sortObjects===!0&&w.sort(Bt,be),re=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,re&&wt.addToRenderList(w,E),this.info.autoReset===!0&&this.info.reset(),rt===!0&&Z.beginShadows();let k=T.state.shadowsArray;if(ct.render(k,E,D),rt===!0&&Z.endShadows(),(z&&U.hasRenderPass())===!1){let Rt=w.opaque,ft=w.transmissive;if(T.setupLights(),D.isArrayCamera){let Mt=D.cameras;if(ft.length>0)for(let Ft=0,Wt=Mt.length;Ft<Wt;Ft++){let ae=Mt[Ft];pu(Rt,ft,E,ae)}re&&wt.render(E);for(let Ft=0,Wt=Mt.length;Ft<Wt;Ft++){let ae=Mt[Ft];fu(w,E,ae,ae.viewport)}}else ft.length>0&&pu(Rt,ft,E,D),re&&wt.render(E),fu(w,E,D)}j!==null&&V===0&&(Xt.updateMultisampleRenderTarget(j),Xt.updateRenderTargetMipmap(j)),z&&U.end(A),E.isScene===!0&&E.onAfterRender(A,E,D),mt.resetDefaultState(),W=-1,Q=null,S.pop(),S.length>0?(T=S[S.length-1],Xt.setTextureUnits(T.state.textureUnits),rt===!0&&Z.setGlobalState(A.clippingPlanes,T.state.camera)):T=null,x.pop(),x.length>0?w=x[x.length-1]:w=null,F!==null&&F.renderEnd()};function dc(E,D,G,z){if(E.visible===!1)return;if(E.layers.test(D.layers)){if(E.isGroup)G=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(D);else if(E.isLight)T.pushLight(E),E.castShadow&&T.pushShadow(E);else if(E.isSprite){let Rt=D.isArrayCamera?lt:K;if(!E.frustumCulled||E.intersectsFrustum(Rt)){z&&Nt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(pt);let ft=et.update(E),Mt=E.material;Mt.visible&&w.push(E,ft,Mt,G,Nt.z,null,D)}}else if(E.isMesh||E.isLine||E.isPoints){let Rt=D.isArrayCamera?lt:K;if(!E.frustumCulled||E.intersectsFrustum(Rt)){let ft=et.update(E),Mt=E.material;if(z&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Nt.copy(E.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),Nt.copy(ft.boundingSphere.center)),Nt.applyMatrix4(E.matrixWorld).applyMatrix4(pt)),Array.isArray(Mt)){let Ft=ft.groups;for(let Wt=0,ae=Ft.length;Wt<ae;Wt++){let Ut=Ft[Wt],se=Mt[Ut.materialIndex];se&&se.visible&&w.push(E,ft,se,G,Nt.z,Ut,D)}}else Mt.visible&&w.push(E,ft,Mt,G,Nt.z,null,D)}}}let dt=E.children;for(let Rt=0,ft=dt.length;Rt<ft;Rt++)dc(dt[Rt],D,G,z)}function fu(E,D,G,z){let{opaque:k,transmissive:dt,transparent:Rt}=E;T.setupLightsView(G),rt===!0&&Z.setGlobalState(A.clippingPlanes,G),z&&at.viewport(ht.copy(z)),k.length>0&&Fa(k,D,G),dt.length>0&&Fa(dt,D,G),Rt.length>0&&Fa(Rt,D,G),at.buffers.depth.setTest(!0),at.buffers.depth.setMask(!0),at.buffers.color.setMask(!0),at.setPolygonOffset(!1)}function pu(E,D,G,z){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[z.id]===void 0){let Ut=ie.has("EXT_color_buffer_half_float")||ie.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[z.id]=new gn(1,1,{generateMipmaps:!0,type:Ut?Hn:dn,minFilter:Ei,samples:Math.max(4,_e.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:oe.workingColorSpace})}let dt=T.state.transmissionRenderTarget[z.id],Rt=z.viewport||ht;dt.setSize(Rt.z*A.transmissionResolutionScale,Rt.w*A.transmissionResolutionScale);let ft=A.getRenderTarget(),Mt=A.getActiveCubeFace(),Ft=A.getActiveMipmapLevel();A.setRenderTarget(dt),A.getClearColor(Y),gt=A.getClearAlpha(),gt<1&&A.setClearColor(16777215,.5),A.clear(),re&&wt.render(G);let Wt=A.toneMapping;A.toneMapping=ai;let ae=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),T.setupLightsView(z),rt===!0&&Z.setGlobalState(A.clippingPlanes,z),Fa(E,G,z),Xt.updateMultisampleRenderTarget(dt),Xt.updateRenderTargetMipmap(dt),ie.has("WEBGL_multisampled_render_to_texture")===!1){let Ut=!1;for(let se=0,Ce=D.length;se<Ce;se++){let ye=D[se],{object:xe,geometry:Je,material:Ct,group:sn}=ye;if(Ct.side===we&&xe.layers.test(z.layers)){let fe=Ct.side;Ct.side=$e,Ct.needsUpdate=!0,mu(xe,G,z,Je,Ct,sn),Ct.side=fe,Ct.needsUpdate=!0,Ut=!0}}Ut===!0&&(Xt.updateMultisampleRenderTarget(dt),Xt.updateRenderTargetMipmap(dt))}A.setRenderTarget(ft,Mt,Ft),A.setClearColor(Y,gt),ae!==void 0&&(z.viewport=ae),A.toneMapping=Wt}function Fa(E,D,G){let z=D.isScene===!0?D.overrideMaterial:null;for(let k=0,dt=E.length;k<dt;k++){let Rt=E[k],{object:ft,geometry:Mt,group:Ft}=Rt,Wt=Rt.material;Wt.allowOverride===!0&&z!==null&&(Wt=z),ft.layers.test(G.layers)&&mu(ft,D,G,Mt,Wt,Ft)}}function mu(E,D,G,z,k,dt){F!==null&&k.isNodeMaterial&&F.setObject(E,k),E.onBeforeRender(A,D,G,z,k,dt),E.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),k.onBeforeRender(A,D,G,z,E,dt),k.transparent===!0&&k.side===we&&k.forceSinglePass===!1?(k.side=$e,k.needsUpdate=!0,A.renderBufferDirect(G,D,z,k,E,dt),k.side=$i,k.needsUpdate=!0,A.renderBufferDirect(G,D,z,k,E,dt),k.side=we):A.renderBufferDirect(G,D,z,k,E,dt),E.onAfterRender(A,D,G,z,k,dt)}function gu(E){let D=0;for(let G of E)G.texture!==null&&D++;return D}function Sr(E,D,G){D.isScene!==!0&&(D=ne);let z=kt.get(E),k=T.state.lights,dt=T.state.shadowsArray,Rt=k.state.version,ft=J.getParameters(E,k.state,dt,D,G,T.state.lightProbeGridArray),Mt=J.getProgramCacheKey(ft),Ft=z.programs;z.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?D.environment:null,z.fog=D.fog;let Wt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;z.envMap=R.get(E.envMap||z.environment,Wt),z.envMapRotation=z.environment!==null&&E.envMap===null?D.environmentRotation:E.envMapRotation,Ft===void 0&&(E.addEventListener("dispose",jt),Ft=new Map,z.programs=Ft,z.programVariants=new Map);let ae=Ft.get(Mt);if(ae!==void 0){if(z.currentProgram===ae&&z.lightsStateVersion===Rt)return xu(E,ft),ae}else ft.uniforms=J.getUniforms(E),F!==null&&E.isNodeMaterial&&F.build(E,G,ft),E.onBeforeCompile(ft,A),ae=J.acquireProgram(ft,Mt),Ft.set(Mt,ae),z.uniforms=ft.uniforms;let Ut=z.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ut.clippingPlanes=Z.uniform),xu(E,ft),z.needsLights=Wp(E),z.lightsStateVersion=Rt,z.needsLights&&(Ut.ambientLightColor.value=k.state.ambient,Ut.sunLights.value=k.state.sun,Ut.sunLightShadows.value=k.state.sunShadow,Ut.directionalLights.value=k.state.directional,Ut.directionalLightShadows.value=k.state.directionalShadow,Ut.spotLights.value=k.state.spot,Ut.spotLightShadows.value=k.state.spotShadow,Ut.rectAreaLights.value=k.state.rectArea,Ut.ltc_1.value=k.state.rectAreaLTC1,Ut.ltc_2.value=k.state.rectAreaLTC2,Ut.pointLights.value=k.state.point,Ut.pointLightShadows.value=k.state.pointShadow,Ut.hemisphereLights.value=k.state.hemi,Ut.sunShadowMatrix.value=k.state.sunShadowMatrix,Ut.sunShadowCascade.value=k.state.sunShadowCascade,Ut.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Ut.spotLightMatrix.value=k.state.spotLightMatrix,Ut.spotLightMap.value=k.state.spotLightMap,Ut.pointShadowMatrix.value=k.state.pointShadowMatrix),z.numLightProbeGrids=gu(T.state.lightProbeGridArray),z.currentProgram=ae,z.uniformsList=null,ae}function kp(E,D,G,z,k){let dt=kt.get(E),Rt=dt.currentProgram.id+","+z+","+k,ft=dt.programVariants.get(Rt);return ft===void 0?(ft=Sr(E,D,G),dt.programVariants.set(Rt,ft)):(dt.currentProgram=ft,dt.uniformsList=null,dt.outputColorSpace=z,dt.toneMapping=k),ft}function _u(E){if(E.uniformsList===null){let D=E.currentProgram.getUniforms();E.uniformsList=ur.seqWithValue(D.seq,E.uniforms)}return E.uniformsList}function xu(E,D){let G=kt.get(E);G.outputColorSpace=D.outputColorSpace,G.batching=D.batching,G.batchingColor=D.batchingColor,G.instancing=D.instancing,G.instancingColor=D.instancingColor,G.instancingMorph=D.instancingMorph,G.skinning=D.skinning,G.morphTargets=D.morphTargets,G.morphNormals=D.morphNormals,G.morphColors=D.morphColors,G.morphTargetsCount=D.morphTargetsCount,G.numClippingPlanes=D.numClippingPlanes,G.numIntersection=D.numClipIntersection,G.vertexAlphas=D.vertexAlphas,G.vertexTangents=D.vertexTangents,G.toneMapping=D.toneMapping}function Vp(E,D,G,z,k){D.isScene!==!0&&(D=ne),Xt.resetTextureUnits();let dt=D.fog,Rt=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?D.environment:null,ft=j===null?A.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:oe.workingColorSpace,Mt=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,Ft=R.get(z.envMap||Rt,Mt),Wt=z.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,ae=!!G.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Ut=!!G.morphAttributes.position,se=!!G.morphAttributes.normal,Ce=!!G.morphAttributes.color,ye=ai;z.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(ye=A.toneMapping);let xe=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Je=xe!==void 0?xe.length:0,Ct=kt.get(z),sn=T.state.lights;if(rt===!0&&(Tt===!0||E!==Q)){let Se=E===Q&&z.id===W;Z.setState(z,E,Se)}let fe=!1,is=!1;z.version===Ct.__version?Ct.needsLights&&Ct.lightsStateVersion!==sn.state.version||k.isBatchedMesh&&Ct.batching===!1||!k.isBatchedMesh&&Ct.batching===!0||k.isBatchedMesh&&Ct.batchingColor===!0&&k._colorsTexture===null||k.isBatchedMesh&&Ct.batchingColor===!1&&k._colorsTexture!==null||k.isInstancedMesh&&Ct.instancing===!1||!k.isInstancedMesh&&Ct.instancing===!0||k.isSkinnedMesh&&Ct.skinning===!1||!k.isSkinnedMesh&&Ct.skinning===!0||k.isInstancedMesh&&Ct.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Ct.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Ct.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Ct.instancingMorph===!1&&k.morphTexture!==null||Ct.envMap!==Ft||z.fog===!0&&Ct.fog!==dt||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==Z.numPlanes||Ct.numIntersection!==Z.numIntersection)||Ct.vertexAlphas!==Wt||Ct.vertexTangents!==ae||Ct.morphTargets!==Ut||Ct.morphNormals!==se||Ct.morphColors!==Ce||Ct.morphTargetsCount!==Je||Ct.numLightProbeGrids!==gu(T.state.lightProbeGridArray)?fe=!0:(Ct.outputColorSpace!==ft||Ct.toneMapping!==ye)&&(is=!0):(fe=!0,Ct.__version=z.version);let Ke=Ct.currentProgram;(fe===!0||is===!0)&&(Ke=is===!0?kp(z,D,k,ft,ye):Sr(z,D,k),F&&z.isNodeMaterial&&F.onUpdateProgram(z,Ke,Ct));let Oa=!1,Ni=!1,ss=!1,he=Ke.getUniforms(),Ge=Ct.uniforms;if(at.useProgram(Ke.program)&&(Oa=!0,Ni=!0,ss=!0),z.id!==W&&(W=z.id,Ni=!0),Oa||Q!==E){at.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),he.setValue(N,"projectionMatrix",E.projectionMatrix),he.setValue(N,"viewMatrix",E.matrixWorldInverse);let Be=he.map.cameraPosition;Be!==void 0&&Be.setValue(N,Zt.setFromMatrixPosition(E.matrixWorld)),_e.logarithmicDepthBuffer&&he.setValue(N,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&he.setValue(N,"isOrthographic",E.isOrthographicCamera===!0),Q!==E&&(Q=E,Ni=!0,ss=!0)}if(Ct.needsLights&&(sn.state.sunShadowMap.length>0&&he.setValue(N,"sunShadowMap",sn.state.sunShadowMap,Xt),sn.state.directionalShadowMap.length>0&&he.setValue(N,"directionalShadowMap",sn.state.directionalShadowMap,Xt),sn.state.spotShadowMap.length>0&&he.setValue(N,"spotShadowMap",sn.state.spotShadowMap,Xt),sn.state.pointShadowMap.length>0&&he.setValue(N,"pointShadowMap",sn.state.pointShadowMap,Xt)),k.isSkinnedMesh){he.setOptional(N,k,"bindMatrix"),he.setOptional(N,k,"bindMatrixInverse");let Se=k.skeleton;Se&&(Se.boneTexture===null&&Se.computeBoneTexture(),he.setValue(N,"boneTexture",Se.boneTexture,Xt))}k.isBatchedMesh&&(he.setOptional(N,k,"batchingTexture"),he.setValue(N,"batchingTexture",k._matricesTexture,Xt),he.setOptional(N,k,"batchingIdTexture"),he.setValue(N,"batchingIdTexture",k._indirectTexture,Xt),he.setOptional(N,k,"batchingColorTexture"),k._colorsTexture!==null&&he.setValue(N,"batchingColorTexture",k._colorsTexture,Xt));let Pn=G.morphAttributes;if((Pn.position!==void 0||Pn.normal!==void 0||Pn.color!==void 0)&&P.update(k,G,Ke),(Ni||Ct.receiveShadow!==k.receiveShadow)&&(Ct.receiveShadow=k.receiveShadow,he.setValue(N,"receiveShadow",k.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&D.environment!==null&&(Ge.envMapIntensity.value=D.environmentIntensity),Ge.dfgLUT!==void 0&&(Ge.dfgLUT.value=cy()),Ni){if(he.setValue(N,"toneMappingExposure",A.toneMappingExposure),Ct.needsLights&&Gp(Ge,ss),dt&&z.fog===!0&&ot.refreshFogUniforms(Ge,dt),ot.refreshMaterialUniforms(Ge,z,_t,Ot,T.state.transmissionRenderTarget[E.id]),Ct.needsLights&&Ct.numLightProbeGrids>0){let Se=y,Be=0;for(let Yn of T.state.lightProbeGridArray)Yn.texture!==null&&(Se.textures[Be]=Yn.texture,Se.min[Be]=Yn.boundingBox.min,Se.max[Be]=Yn.boundingBox.max,Se.resolution[Be]=Yn.resolution,Se.intensity[Be]=Yn.intensity,Be++);for(let Yn in Se)Se[Yn].length=Be;Ge.probesSH.value=Se.textures,Ge.probesMin.value=Se.min,Ge.probesMax.value=Se.max,Ge.probesResolution.value=Se.resolution,Ge.probesIntensity.value=Se.intensity}ur.upload(N,_u(Ct),Ge,Xt)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(ur.upload(N,_u(Ct),Ge,Xt),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&he.setValue(N,"center",k.center),he.setValue(N,"modelViewMatrix",k.modelViewMatrix),he.setValue(N,"normalMatrix",k.normalMatrix),he.setValue(N,"modelMatrix",k.matrixWorld),z.uniformsGroups!==void 0){let Se=z.uniformsGroups;for(let Be=0,Yn=Se.length;Be<Yn;Be++){let yu=Se[Be];xt.update(yu,Ke),xt.bind(yu,Ke)}}return Ke}function Gp(E,D){E.ambientLightColor.needsUpdate=D,E.sunLights.needsUpdate=D,E.sunLightShadows.needsUpdate=D,E.directionalLights.needsUpdate=D,E.directionalLightShadows.needsUpdate=D,E.pointLights.needsUpdate=D,E.pointLightShadows.needsUpdate=D,E.spotLights.needsUpdate=D,E.spotLightShadows.needsUpdate=D,E.rectAreaLights.needsUpdate=D,E.hemisphereLights.needsUpdate=D}function Wp(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(E,D,G){let z=kt.get(E);z.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),kt.get(E.texture).__webglTexture=D,kt.get(E.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:G,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,D){let G=kt.get(E);G.__webglFramebuffer=D,G.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(E,D=0,G=0){j=E,X=D,V=G;let z=null,k=!1,dt=!1;if(E){let ft=kt.get(E);if(ft.__useDefaultFramebuffer!==void 0){at.bindFramebuffer(N.FRAMEBUFFER,ft.__webglFramebuffer),ht.copy(E.viewport),St.copy(E.scissor),Yt=E.scissorTest,at.viewport(ht),at.scissor(St),at.setScissorTest(Yt),W=-1;return}else if(ft.__webglFramebuffer===void 0)Xt.setupRenderTarget(E);else if(ft.__hasExternalTextures)Xt.rebindTextures(E,kt.get(E.texture).__webglTexture,kt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Wt=E.depthTexture;if(ft.__boundDepthTexture!==Wt){if(Wt!==null&&kt.has(Wt)&&(E.width!==Wt.image.width||E.height!==Wt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Xt.setupDepthRenderbuffer(E)}}let Mt=E.texture;(Mt.isData3DTexture||Mt.isDataArrayTexture||Mt.isCompressedArrayTexture)&&(dt=!0);let Ft=kt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ft[D])?z=Ft[D][G]:z=Ft[D],k=!0):E.samples>0&&Xt.useMultisampledRTT(E)===!1?z=kt.get(E).__webglMultisampledFramebuffer:Array.isArray(Ft)?z=Ft[G]:z=Ft,ht.copy(E.viewport),St.copy(E.scissor),Yt=E.scissorTest}else ht.copy(Ht).multiplyScalar(_t).round(),St.copy(ee).multiplyScalar(_t).round(),Yt=ce;if(G!==0&&(z=I),at.bindFramebuffer(N.FRAMEBUFFER,z)&&at.drawBuffers(E,z),at.viewport(ht),at.scissor(St),at.setScissorTest(Yt),k){let ft=kt.get(E.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+D,ft.__webglTexture,G)}else if(dt){let ft=D;for(let Mt=0;Mt<E.textures.length;Mt++){let Ft=kt.get(E.textures[Mt]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Mt,Ft.__webglTexture,G,ft)}}else if(E!==null&&G!==0){let ft=kt.get(E.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,ft.__webglTexture,G)}W=-1};function vu(E){let D=kt.get(E);return(D.__readFormat!==E.format||D.__readType!==E.type)&&(D.__readFormat=E.format,D.__readType=E.type,D.__formatReadable=_e.textureFormatReadable(E.format),D.__typeReadable=_e.textureTypeReadable(E.type)),D}this.readRenderTargetPixels=function(E,D,G,z,k,dt,Rt,ft=0){if(!(E&&E.isWebGLRenderTarget)){Vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Mt=kt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Rt!==void 0&&(Mt=Mt[Rt]),Array.isArray(Mt)&&(Mt=Mt[0]),Mt){let Ft=at.getBoundFramebuffer(N.READ_FRAMEBUFFER);at.bindFramebuffer(N.READ_FRAMEBUFFER,Mt);try{let Wt=E.textures[ft],ae=Wt.format,Ut=Wt.type;E.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+ft);let se=vu(Wt);if(se.__formatReadable===!1){Vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(se.__typeReadable===!1){Vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=E.width-z&&G>=0&&G<=E.height-k&&N.readPixels(D,G,z,k,st.convert(ae),st.convert(Ut),dt)}finally{at.bindFramebuffer(N.READ_FRAMEBUFFER,Ft)}}},this.readRenderTargetPixelsAsync=async function(E,D,G,z,k,dt,Rt,ft=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Mt=kt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Rt!==void 0&&(Mt=Mt[Rt]),Array.isArray(Mt)&&(Mt=Mt[0]),Mt)if(D>=0&&D<=E.width-z&&G>=0&&G<=E.height-k){let Ft=at.getBoundFramebuffer(N.READ_FRAMEBUFFER);at.bindFramebuffer(N.READ_FRAMEBUFFER,Mt);let Wt=E.textures[ft],ae=Wt.format,Ut=Wt.type;E.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+ft);let se=vu(Wt);if(se.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(se.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ce=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Ce),N.bufferData(N.PIXEL_PACK_BUFFER,dt.byteLength,N.STREAM_READ),N.readPixels(D,G,z,k,st.convert(ae),st.convert(Ut),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),at.bindFramebuffer(N.READ_FRAMEBUFFER,Ft);let ye=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Xd(N,ye,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Ce),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,dt),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(Ce),N.deleteSync(ye),dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,D=null,G=0){let z=Math.pow(2,-G),k=Math.floor(E.image.width*z),dt=Math.floor(E.image.height*z),Rt=D!==null?D.x:0,ft=D!==null?D.y:0;Xt.setTexture2D(E,0),at.activeTexture(N.TEXTURE0),N.copyTexSubImage2D(N.TEXTURE_2D,G,0,0,Rt,ft,k,dt),at.unbindTexture()},this.copyTextureToTexture=function(E,D,G=null,z=null,k=0,dt=0){let Rt,ft,Mt,Ft,Wt,ae,Ut,se,Ce,ye=E.isCompressedTexture?E.mipmaps[dt]:E.image;if(G!==null)Rt=G.max.x-G.min.x,ft=G.max.y-G.min.y,Mt=G.isBox3?G.max.z-G.min.z:1,Ft=G.min.x,Wt=G.min.y,ae=G.isBox3?G.min.z:0;else{let he=Math.pow(2,-k);Rt=Math.floor(E.width*he),ft=Math.floor(E.height*he),E.isDataArrayTexture?Mt=ye.depth:E.isData3DTexture?Mt=Math.floor(ye.depth*he):Mt=1,Ft=0,Wt=0,ae=0}z!==null?(Ut=z.x,se=z.y,Ce=z.z):(Ut=0,se=0,Ce=0);let xe=st.convert(D.format),Je=st.convert(D.type),Ct;D.isData3DTexture?(Xt.setTexture3D(D,0),Ct=N.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(Xt.setTexture2DArray(D,0),Ct=N.TEXTURE_2D_ARRAY):(Xt.setTexture2D(D,0),Ct=N.TEXTURE_2D),at.activeTexture(N.TEXTURE0),at.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,D.flipY),at.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),at.pixelStorei(N.UNPACK_ALIGNMENT,D.unpackAlignment);let sn=at.getParameter(N.UNPACK_ROW_LENGTH),fe=at.getParameter(N.UNPACK_IMAGE_HEIGHT),is=at.getParameter(N.UNPACK_SKIP_PIXELS),Ke=at.getParameter(N.UNPACK_SKIP_ROWS),Oa=at.getParameter(N.UNPACK_SKIP_IMAGES);at.pixelStorei(N.UNPACK_ROW_LENGTH,ye.width),at.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ye.height),at.pixelStorei(N.UNPACK_SKIP_PIXELS,Ft),at.pixelStorei(N.UNPACK_SKIP_ROWS,Wt),at.pixelStorei(N.UNPACK_SKIP_IMAGES,ae);let Ni=E.isDataArrayTexture||E.isData3DTexture,ss=D.isDataArrayTexture||D.isData3DTexture;if(E.isDepthTexture){let he=kt.get(E),Ge=kt.get(D),Pn=kt.get(he.__renderTarget),Se=kt.get(Ge.__renderTarget);at.bindFramebuffer(N.READ_FRAMEBUFFER,Pn.__webglFramebuffer),at.bindFramebuffer(N.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let Be=0;Be<Mt;Be++)Ni&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,kt.get(E).__webglTexture,k,ae+Be),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,kt.get(D).__webglTexture,dt,Ce+Be)),N.blitFramebuffer(Ft,Wt,Ft+Rt,Wt+ft,Ut,se,Ut+Rt,se+ft,N.DEPTH_BUFFER_BIT,N.NEAREST);at.bindFramebuffer(N.READ_FRAMEBUFFER,null),at.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(k!==0||E.isRenderTargetTexture||kt.has(E)){let he=kt.get(E),Ge=kt.get(D);at.bindFramebuffer(N.READ_FRAMEBUFFER,O),at.bindFramebuffer(N.DRAW_FRAMEBUFFER,H);for(let Pn=0;Pn<Mt;Pn++)Ni?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,he.__webglTexture,k,ae+Pn):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,he.__webglTexture,k),ss?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ge.__webglTexture,dt,Ce+Pn):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Ge.__webglTexture,dt),k!==0?N.blitFramebuffer(Ft,Wt,Ft+Rt,Wt+ft,Ut,se,Ut+Rt,se+ft,N.COLOR_BUFFER_BIT,N.NEAREST):ss?N.copyTexSubImage3D(Ct,dt,Ut,se,Ce+Pn,Ft,Wt,Rt,ft):N.copyTexSubImage2D(Ct,dt,Ut,se,Ft,Wt,Rt,ft);at.bindFramebuffer(N.READ_FRAMEBUFFER,null),at.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else ss?E.isDataTexture||E.isData3DTexture?N.texSubImage3D(Ct,dt,Ut,se,Ce,Rt,ft,Mt,xe,Je,ye.data):D.isCompressedArrayTexture?N.compressedTexSubImage3D(Ct,dt,Ut,se,Ce,ye.width,ye.height,Mt,xe,ye.data):N.texSubImage3D(Ct,dt,Ut,se,Ce,Rt,ft,Mt,xe,Je,ye):E.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,dt,Ut,se,Rt,ft,xe,Je,ye.data):E.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,dt,Ut,se,ye.width,ye.height,xe,ye.data):N.texSubImage2D(N.TEXTURE_2D,dt,Ut,se,Rt,ft,xe,Je,ye);at.pixelStorei(N.UNPACK_ROW_LENGTH,sn),at.pixelStorei(N.UNPACK_IMAGE_HEIGHT,fe),at.pixelStorei(N.UNPACK_SKIP_PIXELS,is),at.pixelStorei(N.UNPACK_SKIP_ROWS,Ke),at.pixelStorei(N.UNPACK_SKIP_IMAGES,Oa),dt===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&N.generateMipmap(Ct),at.unbindTexture()},this.initRenderTarget=function(E){kt.get(E).__webglFramebuffer===void 0&&Xt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Xt.setTextureCube(E,0):E.isData3DTexture?Xt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Xt.setTexture2DArray(E,0):Xt.setTexture2D(E,0),at.unbindTexture()},this.resetState=function(){X=0,V=0,j=null,at.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return En}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=oe._getUnpackColorSpace()}};function Vn(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new le;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let d=i[h],u=0,f=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in d.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(d.attributes[p]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in d.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(d.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,d=[];for(let u=0;u<i.length;++u){let f=i[u].index;for(let p=0;p<f.count;++p)d.push(f.getX(p)+h);h+=i[u].attributes.position.count}l.setIndex(d)}for(let h in r){let d=Ff(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in a){let d=a[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let f=[];for(let _=0;_<a[h].length;++_)f.push(a[h][_][u]);let p=Ff(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function Ff(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=h.isInterleavedBufferAttribute?an:h.gpuType;if(s===-1&&(s=d),s!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new Me(a,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let d=l/e;for(let u=0,f=h.count;u<f;u++)for(let p=0;p<e;p++){let _=h.getComponent(u,p);o.setComponent(u+d,p,_)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var zf=new Float64Array(1),Of=new Int32Array(zf.buffer);function Hf(i,t=1e-4){t=Math.max(t,Number.EPSILON);let e=i.getIndex(),n=Object.values(i.attributes),s=0;for(let T of n)s+=T.itemSize;let r=n.length>0?n[0].count:0,a=e?e.count:r,o=t*.5,l=Math.pow(10,Math.log10(1/t)),c=o*l,h=new Float64Array(r*s),d=0;for(let T of n){let x=T.itemSize;for(let S=0;S<r;S++)for(let U=0;U<x;U++){let A=Math.trunc(T.getComponent(S,U)*l+c)+0;h[S*s+d+U]=A===A?A:.5}d+=x}let u=1;for(;u<r*2;)u<<=1;let f=u-1,p=new Uint32Array(u).fill(4294967295),_=new Uint32Array(r).fill(4294967295),m=new Uint32Array(r),g=new Uint32Array(a),v=0;for(let T=0;T<a;T++){let x=e?e.getX(T):T,S=_[x];if(S===4294967295){let U=x*s,A=-2128831035;for(let F=0;F<s;F++)zf[0]=h[U+F],A^=Of[0]^Of[1],A=Math.imul(A,2654435761),A^=A>>>16;A=Math.imul(A,2246822507),A^=A>>>13,A=Math.imul(A,3266489909),A^=A>>>16;let L=A&f;for(;;){let F=p[L];if(F===4294967295){m[v]=x,S=v++,p[L]=x;break}let I=F*s,O=!0;for(let H=0;H<s;H++)if(h[I+H]!==h[U+H]){O=!1;break}if(O){S=_[F];break}L=L+1&f}_[x]=S}g[T]=S}let M=m.subarray(0,v),y=new Map,w=i.clone();for(let T in i.attributes)w.setAttribute(T,Bf(i.attributes[T],M,y));for(let T in i.morphAttributes)w.morphAttributes[T]=i.morphAttributes[T].map(x=>Bf(x,M,y));return w.setIndex(v>65535?new ds(g.buffer,1):new us(g,1)),w}function Bf(i,t,e=new Map){let n=i.isInterleavedBufferAttribute,s=n?i.data:i,r=n?s.stride:i.itemSize,a=n?e.get(s):void 0;if(a===void 0){let l=new s.array.constructor(t.length*r);for(let c=0;c<t.length;c++)for(let h=0;h<r;h++)l[c*r+h]=s.array[t[c]*r+h];a=n?new s.constructor(l,r,s.meshPerAttribute):new i.constructor(l,i.itemSize,i.normalized,i.meshPerAttribute),a.setUsage(s.usage),n&&e.set(s,a)}let o=n?new i.constructor(a,i.itemSize,i.offset,i.normalized):a;return o.name=i.name,n||(o.gpuType=i.gpuType),o}var{lerp:fn,clamp:ji,smoothstep:ui}=Ai,hy=[{c:[0,.215,-.235],r:[.222,.198,.235],k:0},{c:[0,.2,-.02],r:[.212,.182,.28],k:.1},{c:[0,.212,.15],r:[.172,.172,.17],k:.1},{c:[0,.268,.325],r:[.151,.142,.184],i:.3,k:.07},{c:[0,.216,.455],r:[.08,.071,.08],i:.25,k:.07},{c:[.077,.203,.362],r:[.076,.075,.095],k:.05},{c:[-.077,.203,.362],r:[.076,.075,.095],k:.05},{c:[.142,.125,-.215],r:[.092,.106,.142],k:.06},{c:[-.142,.125,-.215],r:[.092,.106,.142],k:.06}],hi=new Float64Array(hy.flatMap(({c:i,r:t,i:e=0,k:n})=>[...i,1/t[0],1/t[1],1/t[2],Math.cos(e),Math.sin(e),n]));function Ki(i,t,e){let n=1e9;for(let s=0;s<hi.length;s+=9){let r=hi[s+3],a=hi[s+4],o=hi[s+5],l=hi[s+6],c=hi[s+7],h=hi[s+8],d=t-hi[s+1],u=e-hi[s+2],f=(i-hi[s])*r,p=(d*l+u*c)*a,_=(u*l-d*c)*o,m=Math.sqrt(f*f+p*p+_*_),g=f*r,v=p*a,M=_*o,y=m*(m-1)/(Math.sqrt(g*g+v*v+M*M)||1);if(h===0){y<n&&(n=y);continue}let w=Math.max(h-Math.abs(n-y),0)/h;n=Math.min(n,y)-w*w*h*.25}return n}function Yl(i,t,e,n){return n.set(Ki(i+.0015,t,e)-Ki(i-.0015,t,e),Ki(i,t+.0015,e)-Ki(i,t-.0015,e),Ki(i,t,e+.0015)-Ki(i,t,e-.0015)),n.normalize()}function Ca(i,t,e){let n=new C,s=new C(i,t,e);for(let r=0;r<12;r++)Yl(s.x,s.y,s.z,n),s.addScaledVector(n,-Ki(s.x,s.y,s.z));return{p:s,n:Yl(s.x,s.y,s.z,n)}}var Ts={y:.225,z:.17},wi=Ca(.136,.302,.405),Vh=Ca(0,.228,.56);function qf(i){let t=new xs(1,i);t.deleteAttribute("uv"),t.deleteAttribute("normal"),t=Hf(t,1e-4);let e=t.attributes.position,n=e.count,s=new C,r=new C,a=p=>{for(let _=0;_<n;_++){r.fromBufferAttribute(e,_);for(let m=0;m<p;m++)Yl(r.x,r.y,r.z,s),r.addScaledVector(s,-Ki(r.x,r.y,r.z));e.setXYZ(_,r.x,r.y,r.z)}};for(let p=0;p<n;p++)e.setXYZ(p,e.getX(p)*.2,.21+e.getY(p)*.17,e.getZ(p)*.5);a(8);let o=Array.from({length:n},()=>new Set),l=t.index.array;for(let p=0;p<l.length;p+=3){let[_,m,g]=[l[p],l[p+1],l[p+2]];o[_].add(m).add(g),o[m].add(_).add(g),o[g].add(_).add(m)}let c=new C;for(let p=0;p<5;p++){let _=e.array.slice();for(let m=0;m<n;m++){c.set(0,0,0);for(let g of o[m])c.x+=_[g*3],c.y+=_[g*3+1],c.z+=_[g*3+2];c.divideScalar(o[m].size),e.setXYZ(m,fn(_[m*3],c.x,.6),fn(_[m*3+1],c.y,.6),fn(_[m*3+2],c.z,.6))}a(2)}let h=new Float32Array(n*3),d=new Float32Array(n),u=new Float32Array(n*3),f=new C;for(let p=0;p<n;p++){r.fromBufferAttribute(e,p),Yl(r.x,r.y,r.z,s).toArray(h,p*3);let _=fn(.036,.05,ui(-r.z,-.05,.4));_=fn(_,.03,ui(r.z,.16,.3)),_=fn(_,.012,ui(r.z,.36,.47)),_=fn(_,.005,ui(r.z,.475,.51)),_*=fn(.5,1,ui(r.y,.03,.12));let m=Math.hypot(Math.abs(r.x)-wi.p.x,r.y-wi.p.y,r.z-wi.p.z);_*=fn(.06,1,ui(m,.037,.088)),d[p]=_,f.set(r.x*.6,-.3-.35*ui(r.z,-.1,-.45),-1).normalize(),f.addScaledVector(s,-f.dot(s)),f.toArray(u,p*3)}return t.setAttribute("normal",new Me(h,3)),t.setAttribute("largo",new Me(d,1)),t.setAttribute("peinado",new Me(u,3)),t}function uy(i=256,t=44){let e=new Uint8Array(i*i*4),n=Array.from({length:t*t},()=>[Math.random(),Math.random(),Math.random(),Math.random()]);for(let r=0;r<i;r++)for(let a=0;a<i;a++){let o=a/i*t,l=r/i*t,c=Math.floor(o),h=Math.floor(l),d=9,u;for(let _=-1;_<=1;_++)for(let m=-1;m<=1;m++){let g=n[(h+_+t)%t*t+(c+m+t)%t],v=Math.hypot(c+m+g[0]-o,h+_+g[1]-l);v<d&&(d=v,u=g)}let f=.55+.45*u[2],p=(r*i+a)*4;e[p]=255*ji(f*(1.25-d*1.45),0,1),e[p+1]=255*u[3],e[p+3]=255}let s=new ps(e,i,i);return s.wrapS=s.wrapT=yi,s.magFilter=Ye,s.minFilter=Ei,s.generateMipmaps=!0,s.needsUpdate=!0,s}var Yf=`
uniform vec3 uCabeza;
uniform vec2 uMascar;
uniform float uCurva, uEstirar, uRespirar;

mat3 giroX(float a) { float c = cos(a), s = sin(a); return mat3(1., 0., 0., 0., c, s, 0., -s, c); }
mat3 giroY(float a) { float c = cos(a), s = sin(a); return mat3(c, 0., -s, 0., 1., 0., s, 0., c); }
mat3 giroZ(float a) { float c = cos(a), s = sin(a); return mat3(c, s, 0., -s, c, 0., 0., 0., 1.); }

mat3 deformar(inout vec3 p) {
  float torso = exp(-pow((p.z + .1) / .2, 2.));
  p.xy += vec2(p.x, p.y - .1) * torso * uRespirar;
  p.xy += uMascar * smoothstep(.35, .42, p.z) * (1. - smoothstep(.165, .2, p.y));
  float avance = uEstirar * .15;
  float z = p.z;
  p.z += avance * smoothstep(-.2, ${Ts.z}, z);
  p.xy *= 1. - uEstirar * .1 * smoothstep(-.3, .1, z) * (1. - smoothstep(.1, .3, z));
  float w = smoothstep(.0, .2, z);
  vec3 pivote = vec3(0., ${Ts.y}, ${Ts.z} + avance);
  mat3 r = giroY(uCabeza.y * w) * giroX(uCabeza.x * w) * giroZ(uCabeza.z * w);
  float zc = min(p.z, pivote.z);
  p = r * (p - pivote) + pivote;
  mat3 e = giroY(uCurva * zc);
  p = e * vec3(p.xy, p.z - zc) + vec3(uCurva * zc * zc * .5, 0., zc - uCurva * uCurva * zc * zc * zc / 6.);
  return e * r;
}
`,dy=`
uniform vec3 uClaro, uAlazan, uOscuro, uPiel;
float azar3(vec3 p) { p = fract(p * .3183099 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float ruido3(vec3 x) {
  vec3 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f);
  return mix(mix(mix(azar3(i), azar3(i + vec3(1,0,0)), f.x), mix(azar3(i + vec3(0,1,0)), azar3(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(azar3(i + vec3(0,0,1)), azar3(i + vec3(1,0,1)), f.x), mix(azar3(i + vec3(0,1,1)), azar3(i + vec3(1,1,1)), f.x), f.y), f.z);
}
vec3 colorDePelo(vec3 p) {
  float n = (ruido3(p * 13.) - .5) * .075 + (ruido3(p * 34.) - .5) * .03;
  float lado = abs(p.x);
  // Cabeza alazana con una franja blanca que baja hasta el hocico.
  float franja = .016 + .05 * smoothstep(.36, .47, p.z) + .03 * smoothstep(.3, .12, p.z);
  float cabeza = smoothstep(-.008, .008, min(lado - franja, min(p.z - .165, .462 - p.z)) + n * .55);
  cabeza *= smoothstep(-.01, .01, p.y - .165 + n);
  // Manta sobre el lomo, m\xE1s ca\xEDda hacia un lado.
  float manta = min(p.y - .15 - p.x * .28, min(-.015 - p.z + p.x * .3, p.z + .43)) + n * 1.1;
  manta = smoothstep(-.008, .008, manta);
  float hombro = smoothstep(-.008, .008, .062 - length(p - vec3(-.13, .3, .09)) + n * .9);
  vec3 c = mix(uClaro, uAlazan, max(max(cabeza, manta), hombro));
  c = mix(c, uOscuro, .55 * cabeza * smoothstep(.09, .03, distance(vec3(lado, p.yz), vec3(${wi.p.toArray().map(i=>i.toFixed(3)).join(",")}))));
  return mix(c, uPiel, smoothstep(.5, .53, p.z) * .8);
}
`;function kf(i,t){let e=new de({color:16777215});return e.alphaToCoverage=!t,e.onBeforeCompile=n=>{Object.assign(n.uniforms,i),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
        attribute float largo; attribute vec3 peinado;
        uniform float uCapas; uniform vec3 uInercia;
        varying float vAlto; varying vec3 vReposo; varying vec3 vNormalReposo; varying float vLargo;
        ${Yf}`).replace("#include <beginnormal_vertex>",`
        vAlto = ${t?"0.":"(float(gl_InstanceID) + 1.) / uCapas"};
        vReposo = position; vNormalReposo = normal; vLargo = largo;
        vec3 mechon = normal * vAlto + (peinado * .95 + uInercia) * vAlto * vAlto;
        vec3 punto = position + mechon * largo;
        vec3 objectNormal = deformar(punto) * normalize(normal + peinado * .25 * vAlto);`).replace("#include <begin_vertex>","vec3 transformed = punto;"),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
        uniform sampler2D uMechones; uniform float uDensidad;
        varying float vAlto; varying vec3 vReposo; varying vec3 vNormalReposo; varying float vLargo;
        ${dy}`).replace("#include <map_fragment>",`
        vec3 eje = abs(vNormalReposo) + (ruido3(vReposo * 40.) - .5) * .2;
        vec3 q = vReposo * uDensidad;
        vec2 uvPelo = eje.x > eje.y && eje.x > eje.z ? q.zy : (eje.y > eje.z ? q.xz : q.xy);
        float nivel = log2(max(length(dFdx(vReposo)), length(dFdy(vReposo))) * uDensidad * 256. + 1e-6);
        vec4 mechonT = textureLod(uMechones, uvPelo, max(nivel - .25, 0.));
        float lejos = smoothstep(.6, 2.4, nivel);
        ${t?"":`
        float sobra = mechonT.r - vAlto * .92;
        float cubre = clamp(sobra / max(fwidth(sobra), .02) + .5, 0., 1.);
        if (cubre < .08 || vLargo < .0025) discard;
        diffuseColor.a = cubre;`}
        float punta = ${t?"0.":"vAlto"};
        vec3 tono = colorDePelo(vReposo + (mechonT.g - .5) * .022);
        tono *= mix(mix(.55, 1.08, smoothstep(0., .8, punta + smoothstep(.034, .006, vLargo) * .85)), .95, lejos * .8) * mix(.86 + .28 * mechonT.g, 1., lejos);
        diffuseColor.rgb = tono;`).replace("#include <opaque_fragment>",`
        float borde = pow(1. - clamp(dot(normalize(vViewPosition), normal), 0., 1.), 3.);
        outgoingLight += diffuseColor.rgb * borde * punta * (reflectedLight.directDiffuse * .9 + reflectedLight.indirectDiffuse * 1.4);
        #include <opaque_fragment>`)},e.customProgramCacheKey=()=>t?"cuy-base":"cuy-pelo",e}function fy(i){let t=new ir({depthPacking:xh});return t.onBeforeCompile=e=>{Object.assign(e.uniforms,i),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute float largo;
${Yf}`).replace("#include <begin_vertex>","vec3 transformed = position - normal * .012; deformar(transformed);")},t}function py(){let e=[],n=[],s=[],r=new bt("#7d3a22"),a=new bt("#c27a68"),o=new bt;for(let c=0;c<=16;c++){let h=c/16,d=.074*Math.pow(Math.sin(Math.PI*Math.min(.985,.12+.88*h**.86)),.62),u=1.5*h*h;for(let f=0;f<=14;f++){let p=f/14*2-1,_=Math.sin(h*7+p*2)*.0025,m=.15*(h-.2*u*h),g=-.052*u+.03*(p*p-.35)*Math.sin(Math.PI*Math.min(1,h+.12))+_;e.push(p*d,m,g),o.copy(r).lerp(a,ji(Math.abs(p)**3*.9+h*.35,0,1)),n.push(o.r,o.g,o.b)}}for(let c=0;c<16;c++)for(let h=0;h<14;h++){let d=c*15+h,u=d+1,f=d+14+1,p=f+1;s.push(d,u,f,u,p,f)}let l=new le;return l.setAttribute("position",new It(e,3)),l.setAttribute("color",new It(n,3)),l.setIndex(s),l.computeVertexNormals(),l}function my(i,t){let e=new me,n=new Fe(i,32,24);n.rotateX(Math.PI/2);let s=n.attributes.position,r=new Float32Array(s.count*3),a=new bt("#050304"),o=new bt("#3b1a0c"),l=new bt("#efe3d6"),c=new bt;for(let _=0;_<s.count;_++){let m=Math.acos(ji(s.getZ(_)/i,-1,1));m<.95?c.copy(a):m<1.2?c.copy(a).lerp(o,(m-.95)/.25):c.copy(o).lerp(l,ui(m,1.2,1.32)),c.toArray(r,_*3)}n.setAttribute("color",new Me(r,3));let h=new Dt(n,new nr({vertexColors:!0,shininess:160,specular:9079434}));e.add(h);let d=new Ue({color:16777215,toneMapped:!1});for(let[_,m,g]of[[.26,.5,.2],[-.3,.12,.09]]){let v=new Dt(new Fe(i*g,10,8),d);v.position.set(_,m,Math.sqrt(1-_*_-m*m)).multiplyScalar(i*.93),v.scale.z=.5,e.add(v)}let u=new Fe(i*1.13,24,12,0,Math.PI*2,0,Math.PI/2),f=new Dt(u,t),p=new Dt(u,t);return e.add(f,p),{ojo:e,globo:h,arriba:f,abajo:p}}function gy(){let n=document.createElement("canvas");n.width=576,n.height=312;let s=n.getContext("2d"),r="#ff2e88",a="#ffd800",o="#36c23a",l="#231326",c="#fff3df",h="#12b5c9",d="#ff6a13",u=[()=>l,()=>a,p=>p%4<2?r:c,p=>(p+1)%4<2?r:c,()=>a,()=>l,...[0,1,2,3,2,1,0].map(p=>_=>{let m=Math.abs(_%8-3.5);return m<p+.6?m<p-1?d:a:h}),()=>l,()=>r,p=>p%3?r:a,()=>r,()=>l,p=>p%6<3?o:a,p=>(p+3)%6<3?o:a,()=>l,()=>d,p=>p%2?d:c,()=>d,()=>r,()=>r];for(let p=0;p<26;p++)for(let _=0;_<48;_++){let m=_*12,g=n.height-(p+1)*12;s.fillStyle="#1a0d18",s.fillRect(m,g,12,12),s.strokeStyle=u[p%u.length](_),s.lineWidth=12*.44,s.lineCap="round",s.beginPath(),s.moveTo(m+12*.2,g+12*.12),s.lineTo(m+12/2,g+12*.82),s.lineTo(m+12*.8,g+12*.12),s.stroke()}let f=new Vi(n);return f.colorSpace=We,f.wrapS=yi,f.anisotropy=4,f}function Vf(i,t){let e=new xs(i,5),n=e.attributes.position,s=new C,r=[],a=new bt(t),o=new bt;for(let l=0;l<n.count;l+=3){let c=.74+Math.random()*.4;for(let h=0;h<3;h++)s.fromBufferAttribute(n,l+h).multiplyScalar(h===0?c:.8),n.setXYZ(l+h,s.x,s.y,s.z),o.copy(a).multiplyScalar(h===0?1.15:.6).toArray(r,(l+h)*3)}return e.setAttribute("color",new It(r,3)),e.computeVertexNormals(),new Dt(e,new de({vertexColors:!0}))}function _y(){let i=new me,t=[];for(let o=0;o<=18;o++){let l=o/18;t.push(new tt(.1*Math.pow(Math.cos(l*Math.PI/2),.62)+.002,l*.158))}let e=new er(t,40),n=new Dt(e,new de({map:gy(),side:we}));n.scale.set(1.04,1,1.18);let s=new Dt(new Wi(.1,.0095,10,44),new de({color:"#ffd800"}));s.rotation.x=Math.PI/2,s.scale.set(1.05,1.19,1);let r=Vf(.034,"#ff2e88");r.position.y=.172,i.add(n,s,r);let a=[];for(let o of[-1,1]){let l=new me;l.position.set(o*.103,.002,.012);let c=new Dt(new si(.0055,.0055,.12,6),new de({color:"#ffd800"}));c.position.y=-.06;let h=Vf(.026,o>0?"#36c23a":"#12b5c9");h.position.y=-.132,l.add(c,h),i.add(l),a.push({pivote:l,lado:o,x:0,z:0,vx:0,vz:0})}return{grupo:i,cordones:a,punta:r}}function xy(i,t,e){let n=new me,s=new Dt(new Fe(1,14,10),t);s.scale.set(.03,.016,i?.066:.036),s.position.set(0,.015,i?.012:.008);let r=new Dt(new js(.023,.05,4,10),t);r.position.set(0,.045,i?-.032:-.008),r.rotation.x=i?.35:.1,n.add(s,r);let a=i?3:4;for(let o=0;o<a;o++){let l=(o/(a-1)-.5)*.95,c=new Dt(new js(.0078,.02,3,8),t);c.rotation.set(Math.PI/2,0,-l),c.position.set(Math.sin(l)*.038,.0095,(i?.07:.036)+Math.cos(l)*.01);let h=new Dt(new $r(.0042,.016,6),e);h.rotation.set(Math.PI/2+.25,0,-l),h.position.set(Math.sin(l)*.052,.0085,(i?.07:.036)+Math.cos(l)*.03),n.add(c,h)}return n.traverse(o=>{o.castShadow=!0}),n}function vy(i){let t=[],e=new C,n=new C,s=new C;for(let a of[-1,1])for(let o=0;o<7;o++){let{p:l}=Ca(a*.09,.2+o%3*.014,.475+Math.floor(o/3)*.018),c=.13+.05*(o*7%5)/5,h=new C(a*(.95-o*.03),.22-o%3*-.12-.12,.28-o*.07).normalize(),d=(u,f)=>f.copy(l).addScaledVector(h,c*u).add(s.set(0,-.05*u*u,-.035*u*u));for(let u=0;u<6;u++){d(u/6,e),d((u+1)/6,n);let f=.0011*(1-u/6),p=.0011*(1-(u+1)/6);t.push(e.x,e.y-f,e.z,e.x,e.y+f,e.z,n.x,n.y+p,n.z,e.x,e.y-f,e.z,n.x,n.y+p,n.z,n.x,n.y-p,n.z)}}let r=new le;return r.setAttribute("position",new It(t,3)),r.computeVertexNormals(),new Dt(r,i)}function $f(){let i=(a,o)=>{let l=a.attributes.position.count,c=new Float32Array(l*3),h=new bt,d=new C;for(let u=0;u<l;u++)d.fromBufferAttribute(a.attributes.position,u),h.set(typeof o=="function"?o(d):o).toArray(c,u*3);a.setAttribute("color",new Me(c,3));for(let u of Object.keys(a.attributes))["position","normal","color"].includes(u)||a.deleteAttribute(u);return a.index?a.toNonIndexed():a},t=qf(6);t.scale(1.1,1.1,1.04);let e=[i(t,a=>Math.abs(a.x)<.045&&a.z>.2||a.z>.49||a.y<.13||a.z>-.03&&a.z<.16?"#fff4e4":"#d08a55")];for(let a of[-1,1]){e.push(i(new Fe(.042,8,6).translate(wi.p.x*1.08*a,wi.p.y*1.08,wi.p.z*1.05),"#070304"));let o=new Fe(1,8,6);o.scale(.085,.06,.02),o.rotateZ(-.35*a),o.translate(a*.2,.36,.27),e.push(i(o,"#a55f4a"))}e.push(i(new Fe(.026,8,6).translate(0,Vh.p.y*1.1,Vh.p.z*1.05),"#d77f7b"));let n=new er([[.118,0],[.116,.05],[.09,.115],[.045,.165],[0,.18]].map(([a,o])=>new tt(a,o)),12),s=new xs(.042,1).translate(0,.195,0),r=[i(n,a=>a.y>.03&&a.y<.09?"#ffffff":"#c9c9c9"),i(s,"#ffffff")];for(let a of r)a.rotateX(-.2),a.translate(0,.42,.3);return{cuerpo:Vn(e),chullo:Vn(r)}}var wn=class{constructor(t=0,e=90,n=14){this.v=t,this.meta=t,this.vel=0,this.k=e,this.f=n}paso(t){return this.vel+=((this.meta-this.v)*this.k-this.vel*this.f)*t,this.v+=this.vel*t,this.v}fijar(t){this.v=this.meta=t,this.vel=0}},$l=class{constructor({capas:t=26,detalle:e=17}={}){this.raiz=new me,this.cuerpo=new me,this.raiz.add(this.cuerpo),this.uniformes={uCabeza:{value:new C},uMascar:{value:new tt},uInercia:{value:new C},uCurva:{value:0},uEstirar:{value:0},uRespirar:{value:0},uCapas:{value:t},uDensidad:{value:3.1},uMechones:{value:uy()},uClaro:{value:new bt("#f7ead6")},uAlazan:{value:new bt("#b8622b")},uOscuro:{value:new bt("#5f2f16")},uPiel:{value:new bt("#e59a8c")}};let n=qf(e);this.piel=new Dt(n,kf(this.uniformes,!0)),this.piel.castShadow=this.piel.receiveShadow=!0,this.piel.customDepthMaterial=fy(this.uniformes),this.piel.frustumCulled=!1;let s=new ha;s.index=n.index;for(let[r,a]of Object.entries(n.attributes))s.setAttribute(r,a);s.instanceCount=t,this.pelo=new Dt(s,kf(this.uniformes,!1)),this.pelo.receiveShadow=!0,this.pelo.frustumCulled=!1,this.cuerpo.add(this.piel,this.pelo),this.#s(),this.#a(),this.giro=new wn(0,70,11),this.inclina=new wn(0,80,12),this.ladeo=new wn(0,60,9),this.curva=new wn(0,60,13),this.estira=new wn(0,70,15),this.aplasta=new wn(0,260,15),this.parpado=new wn(0,400,34),this.orejas=new wn(0,130,9),this.miradaX=new wn(0,200,26),this.miradaY=new wn(0,200,26),this.velocidad=0,this.paso=0,this.olfateo=0,this.mascado=0,this.tiembla=0,this.gesto=0,this.t=0,this.siguienteParpadeo=1.4,this.cerrado=0,this.#t=new C,this.#n=new C}#t;#n;#s(){let t=this.cabeza=new me;this.cuerpo.add(t);let e=(_,m)=>(_.position.set(m.x,m.y-Ts.y,m.z-Ts.z),t.add(_),_),n=new de({color:"#8c3d16",side:we});this.ojos=[-1,1].map(_=>{let m=my(.0345,n),g=wi.n.clone();g.x*=_,g.y*=.55,g.z+=.32,g.normalize();let v=wi.p.clone();v.x*=_,e(m.ojo,v.addScaledVector(g,-.0085));let M=g,y=new C(0,1,0).cross(M).normalize(),w=M.clone().cross(y);return m.ojo.quaternion.setFromRotationMatrix(new Kt().makeBasis(y,w,M)),m.lado=_,m});let s=py(),r=new de({vertexColors:!0,side:we,emissive:"#5a1a10",emissiveIntensity:.35});this.pabellones=[-1,1].map(_=>{let m=new me,g=Ca(_*.115,.345,.268);e(m,g.p.addScaledVector(g.n,-.008)),m.scale.x=_;let v=new Dt(s,r);v.castShadow=!0,m.add(v);let M=new C(.93,.1,-.3).normalize(),y=new C(.1,.62,.78),w=new C().crossVectors(M,y).normalize(),T=new Ne().setFromRotationMatrix(new Kt().makeBasis(w,M,w.clone().cross(M)));return{oreja:v,reposo:T,lado:_}});let a=new nr({color:"#d77f7b",shininess:45,specular:5592405}),o=new Ue({color:"#3a1512"});this.nariz=e(new me,Vh.p.clone().add(new C(0,.006,-.006)));let l=new Dt(new Fe(1,18,14),a);l.scale.set(.0225,.0155,.013),this.nariz.add(l);for(let _ of[-1,1]){let m=new Dt(new Fe(1,10,8),o);m.scale.set(.0062,.0036,.003),m.position.set(_*.0105,0,.0105),m.rotation.z=_*.75,this.nariz.add(m)}let c=new Dt(new cn(.0022,.026,.004),o),h=Ca(0,.196,.56);e(c,h.p.clone().add(new C(0,.002,.002))),c.rotation.x=.35,this.boca=e(new me,h.p.clone().add(new C(0,-.011,5e-4)));for(let _ of[-1,1]){let m=new Dt(new Wi(.012,.0013,5,12,Math.PI*.75),o);m.position.x=_*.0115,m.rotation.set(.35,_*.45,Math.PI+(_>0?.55:.25)),this.boca.add(m)}let d=vy(new Ue({color:"#fff4e2",side:we,transparent:!0,opacity:.8}));this.bigotes=e(new me,new C(0,.21,.47)),d.position.set(0,-.21,-.47),this.bigotes.add(d);let{grupo:u,cordones:f,punta:p}=_y();this.chullo=e(u,new C(0,.382,.288)),u.rotation.x=-.2,u.traverse(_=>{_.castShadow=!0}),this.cordones=f,this.pompon=p}#a(){let t=new de({color:"#dba08c"}),e=new de({color:"#7d5a4a"});this.patas=[[0,.098,.185,0],[0,-.098,.185,.5],[1,.128,-.195,.5],[1,-.128,-.195,0]].map(([n,s,r,a])=>{let o=xy(!!n,t,e);return o.position.set(s,0,r),this.raiz.add(o),{g:o,x:s,z:r,fase:a,trasera:n}})}actualizar(t){if(t<=0)return;this.t+=t;let e=this.t,n=this.uniformes,s=this.velocidad,r=ji(s/2.6,0,1),a=fn(.2,.46,r);this.paso=(this.paso+s/a*t*.5)%1;let o=ui(Math.abs(s),.02,.25),l=this.cuerpo.position.y;for(let I of this.patas){let O=(this.paso+I.fase+(I.trasera?.08:0))*Math.PI*2,H=Math.max(0,Math.sin(O)),X=ui(l,.03,.12);I.g.position.set(I.x*(1+.1*this.aplasta.v),l*.93+H*fn(.03,.075,r)*o,I.z-Math.cos(O)*a*.5*o+this.estira.v*(I.trasera?0:.03)+X*(I.trasera?-.05:.05)),I.g.rotation.x=H*(I.trasera?.9:.5)*o+X*(I.trasera?1.1:-.7)}n.uRespirar.value=Math.sin(e*fn(5.2,13,r))*.014+.004;let c=this.olfateo*(.5+.5*Math.sin(e*47))*(.65+.35*Math.sin(e*5.3));this.nariz.scale.set(1+c*.16,1+c*.24,1),this.nariz.rotation.x=-c*.3,this.bigotes.rotation.set(0,0,0),this.bigotes.scale.set(1,1+c*.35,1+c*.5);let h=this.mascado*(.5-.5*Math.cos(e*29));n.uMascar.value.set(Math.sin(e*14.5)*.011*this.mascado,-.021*h),this.boca.position.y=this.boca.userData.y??=this.boca.position.y,this.boca.position.y+=n.uMascar.value.y*.6,this.boca.position.x=n.uMascar.value.x*.7,this.siguienteParpadeo-=t,this.siguienteParpadeo<0&&(this.cerrado=.11,this.siguienteParpadeo=1.6+Math.random()*3.4),this.cerrado-=t,this.parpado.meta=this.cerrado>0?1:this.gesto*.52;let d=ji(this.parpado.paso(t),0,1),u=this.miradaX.paso(t),f=this.miradaY.paso(t);for(let{globo:I,arriba:O,abajo:H,lado:X}of this.ojos)O.rotation.x=fn(-1.02,.42,d),O.rotation.z=X*.16*this.gesto,H.rotation.x=Math.PI+fn(1.02,.34,d*(1-.55*this.gesto)),I.rotation.set(-f,u,0);let p=this.raiz.getWorldPosition(My).add(Xf.set(0,l,0)),_=by.copy(p).sub(this.#t).divideScalar(t);this.#t.copy(p),_.lengthSq()>100&&_.set(0,0,0);let m=Xf.copy(_).sub(this.#n).divideScalar(t);this.#n.copy(_),m.applyQuaternion(pr.copy(this.raiz.quaternion).invert()).clampLength(0,30),_.applyQuaternion(pr),n.uInercia.value.lerp(Sy.set(-m.x*.025,-m.y*.02,-_.z*.12-m.z*.02).clampLength(0,.8),1-Math.exp(-t*16)),this.orejas.vel+=(-m.y*.5-_.z*.6*o)*t+Math.sin(this.paso*Math.PI*4)*o*r*.35;let g=this.orejas.paso(t),v=Math.max(0,Math.sin(e*.9)*Math.sin(e*2.31)-.72)*Math.sin(e*38)*.8;for(let I of this.pabellones)I.oreja.quaternion.copy(I.reposo).multiply(pr.setFromAxisAngle(Gf,g*.8+(I.lado>0?v:0)));for(let I of this.cordones)I.vx+=(-I.x*120-I.vx*5+m.z*2.4+_.z*6*o+Math.sin(this.paso*Math.PI*4+I.lado)*30*o)*t,I.vz+=(-I.z*120-I.vz*5-m.x*2.4+this.giro.vel*4)*t,I.x=ji(I.x+I.vx*t,-1.2,1.2),I.z=ji(I.z+I.vz*t,-.9,.9),I.pivote.rotation.set(I.x*.8+.12,0,I.lado*.62+I.z*.8);this.pompon.position.x=this.cordones[0].z*.02,this.pompon.position.z=-this.cordones[0].x*.02;let M=this.giro.paso(t),y=this.inclina.paso(t),w=this.ladeo.paso(t),T=this.curva.paso(t),x=ji(this.estira.paso(t),-.3,1.2),S=Math.sin(this.paso*Math.PI*2)*o;n.uCabeza.value.set(y+Math.sin(this.paso*Math.PI*4)*.045*o+c*.035,M-S*.05,w),n.uCurva.value=T+S*.22,n.uEstirar.value=x;let U=Ts.z+x*.15,A=n.uCurva.value;this.cabeza.position.set(A*U*U*.5,Ts.y,U-A*A*U**3/6),this.cabeza.quaternion.setFromAxisAngle(Wf,A*U).multiply(pr.setFromAxisAngle(Wf,n.uCabeza.value.y)).multiply(pr.setFromAxisAngle(Gf,n.uCabeza.value.x)).multiply(pr.setFromAxisAngle(yy,n.uCabeza.value.z));let L=this.aplasta.paso(t),F=this.tiembla*Math.sin(e*95)*.006;this.cuerpo.scale.set(1+L*.16,1-L*.24,1+L*.1),this.cuerpo.position.x=F,this.cuerpo.rotation.z=S*.035,this.cuerpo.rotation.x=Math.sin(this.paso*Math.PI*4+.7)*.03*r*o}},Gf=new C(1,0,0),Wf=new C(0,1,0),yy=new C(0,0,1),My=new C,Xf=new C,by=new C,Sy=new C,pr=new Ne;var Gn="#120b16",Ri="#fff6e6",Ci="#ff2e88",di="#ffdf00",Ua="#16c8d8",mr="#ff7a1a",As="#7be02a",Ia="#9b4dff",Rn=[Ci,di,Ua,mr,As,Ia],vn="Ranchers";var{lerp:gr,clamp:Ey}=Ai;function Ii(i,t,e,n={}){let s=document.createElement("canvas");s.width=i,s.height=t,e(s.getContext("2d"),i,t);let r=new Vi(s);return r.colorSpace=We,r.anisotropy=4,n.repetir&&(r.wrapS=r.wrapT=yi),r}var Ty;function Wh(){return Ty??=Ii(256,256,(i,t,e)=>{i.fillStyle="#fff",i.fillRect(0,0,t,e);for(let n=0;n<4;n++){i.fillStyle=`rgba(60,40,30,${.02+Math.random()*.12})`,i.fillRect(n*64,0,64,e);for(let s=0;s<26;s++){i.strokeStyle=`rgba(50,30,20,${Math.random()*.16})`,i.lineWidth=.6+Math.random()*1.6;let r=n*64+Math.random()*64,a=(Math.random()-.5)*5;i.beginPath(),i.moveTo(r,0),i.bezierCurveTo(r+a,e*.3,r-a,e*.7,r,e),i.stroke()}i.fillStyle="rgba(30,15,12,.72)",i.fillRect(n*64,0,3,e),i.fillStyle="rgba(30,15,12,.6)";for(let s of[14,242])i.beginPath(),i.arc(n*64+33,s,2.6,0,7),i.fill()}},{repetir:!0})}function ws(i,t,e=1){let n=new bt(t).multiplyScalar(e),s=i.attributes.position.count,r=new Float32Array(s*3);for(let a=0;a<s;a++)n.toArray(r,a*3);return i.setAttribute("color",new Me(r,3)),i.index?i.toNonIndexed():i}function Ui(i,t,e,n,{x:s=0,y:r=0,z:a=0,acostada:o=!1,sombra:l}={}){let c=new cn(i,t,e),h=c.attributes.position,d=c.attributes.normal,u=c.attributes.uv;for(let f=0;f<h.count;f++){let p=Math.abs(d.getX(f))>.5?h.getZ(f):h.getX(f),_=Math.abs(d.getY(f))>.5?h.getZ(f):h.getY(f);o&&([p,_]=[_,p]),u.setXY(f,p+s*.37,_+a*.21)}return c.translate(s,r,a),ws(c,n,l)}var Ie={ancho:1.02,alto:.84,cumbrera:.4,fondo:1.28,puerta:.35,arco:.44};function Zf(i=0){let{ancho:t,alto:e,cumbrera:n}=Ie,s=new An;return s.moveTo(-t/2+i,0),s.lineTo(t/2-i,0),s.lineTo(t/2-i,e),s.lineTo(0,e+n-i),s.lineTo(-t/2+i,e),s.closePath(),s}function Gh(i=0){let{puerta:t,arco:e}=Ie,n=new bi;return n.moveTo(-t-i,0),n.lineTo(-t-i,e),n.absarc(0,e,t+i,Math.PI,0,!0),n.lineTo(t+i,0),n.closePath(),n}function Ay(i,t,e){let{ancho:n,alto:s,cumbrera:r,fondo:a}=Ie,o=[],l=Zf();l.holes.push(Gh()),o.push(ws(new ri(l,{depth:.05,bevelEnabled:!1,curveSegments:14}).translate(0,0,-.05),i)),o.push(ws(new ri(Zf(),{depth:.05,bevelEnabled:!1}).translate(0,0,-a),i,.92));for(let p of[-1,1])o.push(Ui(.05,s,a-.02,i,{x:p*(n/2-.025),y:s/2,z:-a/2,sombra:.95}));let c=n/2+.13,h=r*(c/(n/2)),d=Math.hypot(c,h),u=Math.atan2(h,c);for(let p of[-1,1]){let _=Ui(d,.05,a+.26,t,{acostada:!0});_.rotateZ(-p*u),_.translate(p*c/2,s+r-h/2+.035,-a/2+.02),o.push(_);let m=Ui(d+.02,.085,.045,e,{acostada:!0});m.rotateZ(-p*u),m.translate(p*c/2,s+r-h/2+.035,.165),o.push(m)}o.push(Ui(.1,.055,a+.3,e,{y:s+r+.05,z:-a/2+.02,acostada:!0}));let f=new An(Gh(.065).getPoints(16));f.holes.push(Gh()),o.push(ws(new ri(f,{depth:.04,bevelEnabled:!1,curveSegments:16}),e));for(let p of[-1,1])o.push(Ui(n/2-Ie.puerta-.065,.1,.03,t,{x:p*(n/2+Ie.puerta+.065)/2,y:.05,z:.015}));return Vn(o)}function wy(i){let{ancho:t,alto:e,fondo:n}=Ie,s=new cn(t-.13,e-.02,n-.16).toNonIndexed(),r=s.attributes.position,a=[],o=[],l=[],c=new bt(i);for(let d=0;d<r.count;d+=3)if(!(Math.min(r.getZ(d),r.getZ(d+1),r.getZ(d+2))>.1))for(let u of[d,d+2,d+1]){let f=r.getX(u),p=r.getY(u),_=r.getZ(u),m=r.getY(d)<0&&r.getY(d+1)<0&&r.getY(d+2)<0;a.push(f,p+e/2,_-n/2),o.push(Math.abs(s.attributes.normal.getX(u))>.5?_:f,m?_:p);let g=(m?.4:.62)*gr(.55,1,(_+n/2)/n);l.push(c.r*g,c.g*g,c.b*g)}let h=new le;return h.setAttribute("position",new It(a,3)),h.setAttribute("uv",new It(o,2)),h.setAttribute("color",new It(l,3)),h}function Ry(i,t){return Ii(192,192,e=>{e.translate(96,96),e.fillStyle=Gn,e.beginPath();for(let n=0;n<24;n++){let s=n/24*Math.PI*2,r=n%2?82:93;e.lineTo(Math.cos(s)*r,Math.sin(s)*r)}e.fill(),e.fillStyle=t,e.beginPath(),e.arc(0,0,70,0,7),e.fill(),e.fillStyle=Gn,e.font=`${i>9?96:116}px ${vn}`,e.textAlign="center",e.textBaseline="middle",e.fillText(String(i),0,6)})}function Cy(i,t,e,n,s,r){i.clearRect(0,0,t,e);let a=7;i.fillStyle=Gn,i.beginPath(),i.roundRect(0,0,t,e,30),i.fill(),i.strokeStyle=r,i.lineWidth=11,i.beginPath(),i.roundRect(a+6,a+6,t-2*a-12,e-2*a-12,20),i.stroke(),i.textAlign="center",i.textBaseline="middle",i.lineJoin="round";let o=t-74,l=s?e-86:e-44,c=(p,_)=>(i.font=`${_}px ${vn}`,i.measureText(p).width),h=[n],d=[...n.matchAll(/\s/g)].map(p=>p.index);if(n.length>11&&d.length){let p=d.reduce((v,M)=>Math.abs(M-n.length/2)<Math.abs(v-n.length/2)?M:v),_=[n.slice(0,p),n.slice(p+1)],m=Math.min(l,o/c(n,100)*100);Math.min(l/1.95,o/Math.max(..._.map(v=>c(v,100)))*100)>m&&(h=_)}let u=Math.floor(Math.min(h.length>1?l/1.95:Math.min(l,122),o/Math.max(...h.map(p=>c(p,100)))*100));i.font=`${u}px ${vn}`;let f=s?e/2-17:e/2+u*.04;h.forEach((p,_)=>{let m=f+(_-(h.length-1)/2)*u*.95;i.fillStyle=r,i.fillText(p,t/2+3,m+4),i.fillStyle=Ri,i.fillText(p,t/2,m)}),s&&(i.font=`38px ${vn}`,i.fillStyle=r,i.fillText(s,t/2,e-44))}var Zl=class{constructor(t){this.grupo=new me,this.tinta=Rn[t%6];let e=Rn[(t+2+(t>5?1:0))%6],n=Ri,s=Ay(this.tinta,e,n);this.material=new de({vertexColors:!0,map:Wh()});let r=new Dt(s,this.material);r.castShadow=r.receiveShadow=!0,this.casa=new me,this.dentro=new Dt(wy(this.tinta),new Ue({vertexColors:!0,map:Wh(),color:"#4a4048"})),this.casa.add(r,this.dentro);let a=new Dt(new hn(.31,.31),new de({map:Ry(t+1,this.tinta===di?Ri:di),transparent:!0,alphaTest:.3}));a.position.set(0,Ie.alto+.135,.012),this.casa.add(a);let o=[];for(let l=-4;l<=4;l++){let c=l*.142;o.push(new Fe(.021,8,6).translate(c,Ie.alto+Ie.cumbrera+.085-Math.abs(c)*(Ie.cumbrera/(Ie.ancho/2)),.2))}this.luces=new Ue({color:"#ffca70"}),this.casa.add(new Dt(Vn(o),this.luces)),this.grupo.add(this.casa),this.lienzo=document.createElement("canvas"),this.lienzo.width=512,this.lienzo.height=200,this.textura=new Vi(this.lienzo),this.textura.colorSpace=We,this.textura.anisotropy=8,this.letrero=new Dt(new hn(1.34,1.34*200/512),new Ue({map:this.textura,transparent:!0,alphaTest:.35,toneMapped:!1})),this.letrero.renderOrder=3,this.toque=new Dt(new cn(Ie.ancho+.3,1.9,Ie.fondo+.5),new Ue({visible:!1})),this.toque.position.set(0,.8,-Ie.fondo/2),this.grupo.add(this.toque),this.escala=1,this.sube=0,this.vSube=0,this.meta=1,this.demora=0,this.arriba=0,this.brinco=0,this.apagada=0,this.cerca=0,this.estorba=0}rotular(t,e){this.rotulo!==t+"|"+e&&(this.rotulo=t+"|"+e,Cy(this.lienzo.getContext("2d"),512,200,t,e,this.tinta),this.textura.needsUpdate=!0)}actualizar(t,e,n){this.demora-=t,this.demora<=0&&(this.vSube+=((this.meta-this.sube)*190-this.vSube*15)*t,this.sube=Math.max(0,this.sube+this.vSube*t),this.meta===0&&this.sube<.02&&(this.sube=0));let s=this.sube*(1-this.estorba),r=Math.max(1e-4,s)*this.escala;this.grupo.visible=this.letrero.visible=s>.02,this.brinco*=Math.exp(-t*7);let a=Math.sin(n*34)*this.brinco*.05;this.casa.scale.set(r*(1+this.brinco*.05),r*(1-this.brinco*.07),r),this.casa.rotation.z=a,this.toque.scale.setScalar(this.escala);let o=this.angulo,l=this.escala,c=Math.atan2(e.position.x,e.position.z);this.cerca+=((Math.cos(o-c)>.55&&this.arriba<.5?1:0)-this.cerca)*(1-Math.exp(-t*9));let h=this.cerca,d=this.radio+Ie.fondo*l/2,u=gr(this.radio+.12,d,h),f=1.12*l*h,p=this.bajo??0,_=gr(u,this.radio-Ie.fondo*l/2-.16,p),m=gr(gr((Ie.alto+Ie.cumbrera)*l+.36,.3,h)+Math.sin(h*Math.PI)*1.2,(Ie.alto+.02)*l,p);this.letrero.position.set(Math.sin(o)*_+Math.sin(c)*f,m*Math.min(1,this.sube),Math.cos(o)*_+Math.cos(c)*f),this.letrero.quaternion.copy(e.quaternion),this.letrero.rotateZ(Math.sin(this.indice*2.4)*.045+a),this.letrero.scale.setScalar(Math.min(1.12,.92+(l-1)*.6)*gr(1,this.apretada??1,p)*Ey(s,0,1.2)*(1-this.apagada*.12)),this.letrero.material.color.setScalar(1-this.apagada*.62)}};function Kf(){let i=new me,t=1.62,e=.96,n=1.3,s="#c99455",r=[];for(let l of[-1,1])for(let c=0;c<3;c++){let h=.15+c*.32;r.push(Ui(t,.27,.045,s,{y:h,z:l*n/2,acostada:!0,sombra:.86+(c*7+l)%3*.07})),r.push(Ui(.045,.27,n,s,{x:l*t/2,y:h,acostada:!0,sombra:.84+(c*5+l)%3*.08}))}for(let l of[-1,1])for(let c of[-1,1])r.push(Ui(.1,e+.02,.1,"#a87442",{x:l*(t/2-.06),y:e/2,z:c*(n/2-.06)}));for(let l=0;l<5;l++)r.push(Ui(t+.04,.045,.23,s,{y:e+.01,z:(l-2)*.267,acostada:!0,sombra:.9+l%2*.1}));let a=new Dt(Vn(r),new de({vertexColors:!0,map:Wh()}));a.castShadow=a.receiveShadow=!0,i.add(a);let o=Ii(768,400,(l,c,h)=>{l.fillStyle="#2a120c",l.textAlign="center",l.textBaseline="middle",l.font=`150px ${vn}`,l.fillText("ACEITUNAS",c/2,96),l.font=`118px ${vn}`,l.fillText("DE TACNA",c/2,218),l.font=`62px ${vn}`,l.fillText("FR\xC1GIL \xB7 CONTIENE JUEZ",c/2,326),l.globalCompositeOperation="destination-out";for(let d=0;d<900;d++)l.fillStyle=`rgba(0,0,0,${Math.random()*.8})`,l.fillRect(Math.random()*c,Math.random()*h,1+Math.random()*7,1+Math.random()*2.4)});for(let l of[0,1]){let c=new Dt(new hn(1.42,.74),new de({map:o,transparent:!0,polygonOffset:!0,polygonOffsetFactor:-2}));c.position.set(0,.47,(l?-1:1)*(n/2+.026)),c.rotation.y=l*Math.PI,i.add(c)}return i}function Uy(){let i=[],t="#4f9a2c",e="#86c93d",n=new gs(new C(0,0,0),new C(.02,.26,0),new C(.1,.5,0));i.push(ws(new ia(n,5,.0085,4),t));let s=()=>{let r=new Fe(1,6,4);return r.scale(.021,.042,.006),r.translate(0,.036,0),r};for(let r=0;r<7;r++){let a=n.getPoint(.3+r*.105);for(let o=-1;o<=1;o++){let l=s();l.rotateZ(o*.95+(r%2?.7:-.7)),l.rotateY(r*2.1),l.translate(a.x,a.y,a.z),i.push(ws(l,o?t:e,.85+r%3*.12))}}for(let r=0;r<5;r++)i.push(ws(new Fe(.016,5,4).translate(.1+Math.cos(r*1.3)*.016,.51+r*.011,Math.sin(r*1.3)*.016),"#9b5fd0"));return Vn(i)}var Jf,Jl=class{constructor(){this.grupo=new me,Jf??=Uy(),this.total=24,this.atado=new Tn(Jf,new de({vertexColors:!0,side:we}),this.total),this.atado.castShadow=!0;let t=new Kt,e=new Ne,n=new tn;for(let s=0;s<this.total;s++){let r=s*2.399,a=.052*Math.sqrt(s/this.total);n.set(Math.cos(r)*a*5.2,r,Math.PI/2+Math.sin(r)*a*5.2,"XZY"),t.compose(new C(.23,.075+Math.sin(r)*a,Math.cos(r)*a),e.setFromEuler(n),new C(1,.88+s%4*.07,1)),this.atado.setMatrixAt(s,t)}this.atado.frustumCulled=!1,this.cinta=new Dt(new Wi(.066,.014,8,18),new de({color:Ci})),this.cinta.rotation.y=Math.PI/2,this.cinta.position.set(.12,.075,0),this.grupo.add(this.atado,this.cinta),this.grupo.scale.setScalar(1.4),this.alto=5,this.vy=0,this.comido=0}actualizar(t){let e=!1;(this.alto>0||this.vy!==0)&&(this.vy-=16*t,this.alto+=this.vy*t,this.alto<=0&&(this.alto=0,e=this.vy<-3,this.vy=this.vy<-1.6?-this.vy*.32:0),this.grupo.position.y=this.alto,this.grupo.rotation.z=this.alto*.12);let n=Math.ceil(this.total*(1-this.comido));return this.atado.count=n,this.grupo.visible=n>0,this.cinta.visible=this.comido<.75,e}},Xh=[Ci,di,Ua,mr,As,Ia,Ri];var Cn=Math.PI*2;function Iy(i){return Ii(i,i,t=>{let e=i/10;t.scale(e,e),t.translate(5,5);let n=(d,u,f)=>{t.fillStyle=f,t.beginPath(),t.arc(0,0,u,0,Cn),t.arc(0,0,d,0,Cn,!0),t.fill()},s=(d,u,f)=>{for(let p=0;p<d;p++)t.save(),t.rotate(p/d*Cn),t.translate(0,-u),f(p),t.restore()},r=(d,u)=>{t.fillStyle=u,t.beginPath(),d.forEach(([f,p])=>t.lineTo(f,p)),t.closePath(),t.fill()};s(420,4.86,d=>{t.strokeStyle=Rn[d%6],t.lineWidth=.028,t.beginPath(),t.moveTo(0,.12),t.lineTo((Math.random()-.5)*.05,-.1),t.stroke()}),n(2.5,4.78,Gn),n(4.62,4.74,di),n(4.18,4.58,Ci),s(64,4.38,d=>r([[-.2,.18],[0,-.18],[.2,.18]],d%2?Gn:mr)),n(3.6,4.12,Ua),s(40,3.86,d=>{for(let[u,f]of[[.25,Gn],[.18,d%2?di:Ri],[.1,Ci]])r([[0,-u],[u*1.05,0],[0,u],[-u*1.05,0]],f)}),n(3.38,3.52,As),n(2.98,3.32,mr),s(44,3.15,d=>{let u=d%2?Gn:di;for(let f=0;f<3;f++)t.fillStyle=u,t.fillRect(-.18+f*.06,.13-f*.09,.36-f*.12,.092)}),n(2.84,2.94,Ia),n(2.72,2.78,di),t.globalAlpha=.16;for(let d=0;d<900;d++)t.save(),t.rotate(d/900*Cn),t.strokeStyle=d%2?"#000":"#fff",t.lineWidth=.008,t.beginPath(),t.moveTo(0,-2.6),t.lineTo(0,-4.78),t.stroke(),t.restore();t.globalAlpha=1;let a=t.createRadialGradient(0,0,.3,0,0,2.62);a.addColorStop(0,"#e9bd82"),a.addColorStop(.75,"#dba766"),a.addColorStop(1,"#b9824a"),t.fillStyle=a,t.beginPath();for(let d=0;d<=160;d++){let u=d/160*Cn,f=2.6+Math.sin(u*9)*.025+Math.sin(u*23+1)*.02;t.lineTo(Math.cos(u)*f,Math.sin(u)*f)}t.fill();for(let d=0;d<9e3;d++){let u=Math.random()*Cn,f=Math.sqrt(Math.random())*2.68,p=.012+Math.random()*.035,_=Math.random()*3.2;t.strokeStyle=["rgba(255,235,195,.55)","rgba(120,70,30,.35)","rgba(170,110,55,.5)"][d%3],t.lineWidth=.006+Math.random()*.008;let m=Math.cos(u)*f,g=Math.sin(u)*f;t.beginPath(),t.moveTo(m,g),t.lineTo(m+Math.cos(_)*p,g+Math.sin(_)*p),t.stroke()}t.font=`.42px ${vn}`,t.textAlign="center",t.textBaseline="middle",t.fillStyle="rgba(146,34,60,.62)";let o="EL CUY NO SE VENDE \xB7 NI POR ALFALFA \xB7 ",l=[...o].map(d=>t.measureText(d).width+.035),c=l.reduce((d,u)=>d+u,0),h=0;[...o].forEach((d,u)=>{t.save(),t.rotate((h+l[u]/2)/c*Cn-.95),t.translate(0,-1.62),t.fillText(d,0,0),t.restore(),h+=l[u]}),t.strokeStyle="rgba(146,34,60,.5)",t.lineWidth=.035;for(let d of[1.3,1.95])t.beginPath(),t.arc(0,0,d,0,Cn),t.stroke();t.globalCompositeOperation="source-atop";for(let d=0;d<3e3;d++){let u=Math.random()*Cn,f=1.2+Math.random()*.85;t.fillStyle=`rgba(226,178,116,${Math.random()*.8})`,t.fillRect(Math.cos(u)*f,Math.sin(u)*f,.01+Math.random()*.05,.008+Math.random()*.02)}})}function Py(){let i=new un({side:$e,depthWrite:!1,fog:!1,vertexShader:"varying vec3 v; void main(){ v = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`varying vec3 v;
      float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      void main(){
        float y = max(v.y, 0.);
        vec3 c = mix(vec3(.93, .30, .22), vec3(.52, .10, .36), smoothstep(0., .11, y));
        c = mix(c, vec3(.13, .055, .26), smoothstep(.07, .3, y));
        c = mix(c, vec3(.03, .02, .10), smoothstep(.25, .85, y));
        vec2 g = vec2(atan(v.x, v.z) * 46., v.y * 52.); vec2 i = floor(g); vec2 f = fract(g) - .5;
        float r = h(i); float e = step(.93, r) * smoothstep(.16, .0, length(f - (vec2(h(i + 3.), h(i + 7.)) - .5) * .6));
        c += e * smoothstep(.13, .45, y) * vec3(1., .92, .8) * (.35 + .65 * h(i + 11.));
        gl_FragColor = vec4(c, 1.);
        #include <colorspace_fragment>
      }`}),t=new Dt(new Fe(70,32,20),i);return t.renderOrder=-10,t}function Ly(i){let t=new me;for(let[r,a,o,l]of[[50,9,"#35164a",1.7],[40,5.4,"#230f36",4.1]]){let c=[],h=[];for(let f=0;f<=120;f++){let p=f/120*Cn,_=Math.sin(p)*r,m=Math.cos(p)*r,g=a*(.42+.3*Math.sin(p*3+l)+.2*Math.sin(p*7+l*2)+.09*Math.sin(p*17+l*5));c.push(_,-1,m,_,Math.max(.6,g),m),f<120&&h.push(f*2,f*2+1,f*2+2,f*2+1,f*2+3,f*2+2)}let u=new le;u.setAttribute("position",new It(c,3)),u.setIndex(h),t.add(new Dt(u,new Ue({color:o,side:we,fog:!1})))}let e=[],n=[];for(let r=0;r<420;r++){let a=i()*Cn,o=5.4*(.42+.3*Math.sin(a*3+4.1)+.2*Math.sin(a*7+8.2)+.09*Math.sin(a*17+20.5));e.push(Math.sin(a)*39.6,.3+i()*Math.max(.3,o-.9),Math.cos(a)*39.6);let l=.5+i()*.7;n.push(1*l,.72*l,.36*l)}let s=new le;return s.setAttribute("position",new It(e,3)),s.setAttribute("color",new It(n,3)),t.add(new ki(s,new ms({size:.26,vertexColors:!0,fog:!1,map:jf(),transparent:!0,depthWrite:!1,blending:cr}))),t}var Dy;function jf(){return Dy??=Ii(64,64,i=>{let t=i.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.22,"rgba(255,240,210,.85)"),t.addColorStop(.5,"rgba(255,200,130,.22)"),t.addColorStop(1,"rgba(255,170,90,0)"),i.fillStyle=t,i.fillRect(0,0,64,64)})}function Ny(){let e=(u,f,p=40)=>Array.from({length:p+1},(_,m)=>{let g=m/p*2-1;return new tt(g*f,u*(1-g*g))}),n=new An(e(9,4.6));n.holes.push(new bi(e(9-1.15,4.6-1.05)));let s=new ri(n,{depth:1.5,bevelEnabled:!1}),r=s.attributes.position,a=s.attributes.normal,o=[],l=new bt("#ffb98f"),c=new bt("#7d3f5c"),h=new bt;for(let u=0;u<r.count;u++)h.copy(l).lerp(c,Math.min(1,r.getY(u)/9)).multiplyScalar(a.getZ(u)>.5?1:.62),o.push(h.r,h.g,h.b);s.setAttribute("color",new It(o,3));let d=new Dt(s,new Ue({vertexColors:!0,fog:!1}));return d.position.set(-3.5,-.2,-27),d.rotation.y=.16,d}function Fy(i){let t=new me,e=["PICARONES","ANTICUCHOS","CHICHA MORADA","RASPADILLA","TIRO AL BLANCO","ALGOD\xD3N","CHOCLO CON QUESO"];return[...e,"EMOLIENTE","JUGUETES","T\xD3MBOLA","MAZAMORRA","LOTER\xCDA"].forEach((n,s)=>{let r=s>=e.length,a=r?(s-e.length-2)*.42:Math.PI+(s-3)*.4,o=r?15:11.2+s%2*.7,l=new me,c=Rn[s%6],h=s%2?Ri:Gn,d=new Dt(new si(.05,2.3,1,4,1,!0).rotateY(Math.PI/4),new de({side:we,emissive:"#ffffff",emissiveIntensity:.32,map:Ii(256,64,_=>{for(let m=0;m<16;m++)_.fillStyle=m%2?c:h,_.fillRect(m*16,0,16,64)})}));d.material.emissiveMap=d.material.map,d.position.y=3,d.scale.set(1,1,.8);let u=new Dt(new cn(3,1,.7),new de({color:c}));u.position.set(0,.5,.75);let f=new Dt(new hn(3,1.7),new Ue({color:"#ffb35c"}));f.position.set(0,1.75,-.6);let p=new Dt(new hn(3.1,.62),new Ue({map:Ii(640,128,(_,m,g)=>{_.fillStyle=Gn,_.fillRect(0,0,m,g),_.fillStyle=c,_.font=`104px ${vn}`,_.textAlign="center",_.textBaseline="middle";let v=Math.min(1,600/_.measureText(n).width);_.translate(m/2,g/2+5),_.scale(v,1),_.fillText(n,0,0)})}));p.position.set(0,2.32,1.34);for(let _ of[-1,1]){let m=new Dt(new si(.05,.05,2.6,6),new de({color:Ri}));m.position.set(_*1.45,1.3,1.05),l.add(m)}l.add(d,u,f,p),l.position.set(Math.sin(a)*o,0,Math.cos(a)*o),l.rotation.y=a+Math.PI+(i()-.5)*.12,t.add(l)}),t}function Oy(){let i=new me,t=[];for(let M=0;M<8;M++){let y=Math.PI+(M-3.5)*.62;t.push(new C(Math.sin(y)*8.9,4.7,Math.cos(y)*8.9))}for(let M=0;M<5;M++){let y=-(M-2)*.5;t.push(new C(Math.sin(y)*14.2,4.7,Math.cos(y)*14.2))}let e=t.length,n=t.map(M=>new si(.055,.075,4.9,6).translate(M.x,2.4,M.z));i.add(new Dt(Vn(n),new de({color:"#5a3a2a"})));let s=[],r=[],a=[],o=(M,y,w,T)=>{let x=M.distanceTo(y),S=Math.round(x/.42),U;for(let A=0;A<=S;A++){let L=A/S,F=M.clone().lerp(y,L);F.y-=w*4*L*(1-L),U&&r.push(U.x,U.y,U.z,F.x,F.y,F.z),U=F,A&&A<S&&(T?a:s).push(F)}};for(let M=0;M<e-1;M++){if(M===7)continue;o(t[M],t[M+1],.7,!1);let y=new C(0,-.75,0);o(t[M].clone().add(y),t[M+1].clone().add(y),.8,!0)}let l=new le;l.setAttribute("position",new It(r,3)),i.add(new Wr(l,new Ks({color:"#1a0f1e"})));let c=new Kt,h=new bt,d=new Tn(new Fe(.075,8,6),new Ue({toneMapped:!1}),s.length);s.forEach((M,y)=>{d.setMatrixAt(y,c.makeTranslation(M.x,M.y-.09,M.z)),d.setColorAt(y,h.set(y%5===0?Ci:y%5===2?As:"#ffd58a"))});let u=new le().setFromPoints(s.map(M=>M.clone().setY(M.y-.09)));u.setAttribute("color",new It(s.flatMap((M,y)=>h.set(y%5===0?Ci:y%5===2?As:"#ffb65c").toArray()),3));let f=new ki(u,new ms({size:.95,map:jf(),vertexColors:!0,transparent:!0,depthWrite:!1,blending:cr,opacity:.75})),p=new An([new tt(-.17,0),new tt(.17,0),new tt(.17,-.42),new tt(0,-.3),new tt(-.17,-.42)]),_=new Tn(new na(p),new Ue({side:we}),a.length),m=new Ne,g=new C(1,1,1),v=new C(0,1,0);return a.forEach((M,y)=>{_.setMatrixAt(y,c.compose(M,m.setFromAxisAngle(v,Math.atan2(M.x,M.z)),g)),_.setColorAt(y,h.set(Rn[y*5%6]).multiplyScalar(.72))}),i.add(d,f,_),{grupo:i,brillos:f}}var qh=class{constructor(t){this.grupo=new me;let e=[[5.75,.42,9],[6.6,.95,10],[7.45,1.48,11]],n=[],s=[];for(let[h,d,u]of e)for(let f=0;f<u;f++){let p=Math.PI+(f-(u-1)/2)*(2.15/u)+(t()-.5)*.05;s.push({a:p,r:h,h:d,fase:t()*Cn,talla:.84+t()*.26,giro:(t()-.5)*.7})}for(let[h,d]of e){let u=new An,f=-1.17,p=1.17;u.absarc(0,0,h+.42,f,p,!1),u.absarc(0,0,h-.42,p,f,!0);let _=new ri(u,{depth:d,bevelEnabled:!1,curveSegments:40});_.rotateX(-Math.PI/2),_.rotateY(Math.PI/2),n.push(_)}let r=new Dt(Vn(n),new de({color:"#8f4a66"}));r.receiveShadow=!0,this.sitios=s;let{cuerpo:a,chullo:o}=$f();this.cuerpos=new Tn(a,new de({vertexColors:!0}),s.length),this.chullos=new Tn(o,new de({vertexColors:!0}),s.length);let l=new bt,c=["#ffffff","#f0c08c","#cfa07c","#ffe3bd","#b08c7a","#f6d2ac"];s.forEach((h,d)=>{this.cuerpos.setColorAt(d,l.set(c[Math.floor(t()*6)])),this.chullos.setColorAt(d,l.set(Rn[Math.floor(t()*6)]))}),this.cuerpos.frustumCulled=this.chullos.frustumCulled=!1,this.grupo.add(r,this.cuerpos,this.chullos),this.euforia=0,this.actualizar(0,0)}actualizar(t,e,n){this.euforia=Math.max(0,this.euforia-t*.28);let s=By,r=zy,a=Hy,o=ky,l=Vy;this.sitios.forEach(({a:c,r:h,h:d,fase:u,talla:f,giro:p},_)=>{let m=Math.abs(Math.sin(e*7.5+u))*.42*Math.min(1,this.euforia)+Math.max(0,Math.sin(e*1.7+u))*.018,g=Math.sin(c)*h,v=Math.cos(c)*h,M=n?Math.atan2(n.x-g,n.z-v):c+Math.PI;a.set(g,d+m,v),o.set(-.12,M+p*.35+Math.sin(e*.6+u)*.1,Math.sin(e*7.5+u)*.09*Math.min(1,this.euforia)),s.compose(a,r.setFromEuler(o),l.setScalar(f)),this.cuerpos.setMatrixAt(_,s),this.chullos.setMatrixAt(_,s)}),this.cuerpos.instanceMatrix.needsUpdate=this.chullos.instanceMatrix.needsUpdate=!0}},By=new Kt,zy=new Ne,Hy=new C,ky=new tn,Vy=new C;function Qf(i,{azar:t=Math.random,ladoManta:e=2048}={}){i.add(Py(),Ly(t),Ny(),Fy(t));let n=new Dt(new Gi(46,64).rotateX(-Math.PI/2),new de({color:"#a8794f",map:Ii(256,256,l=>{l.fillStyle="#fff",l.fillRect(0,0,256,256);for(let c=0;c<2600;c++)l.fillStyle=`rgba(${Math.random()<.5?"60,30,20":"255,225,190"},${Math.random()*.22})`,l.beginPath(),l.arc(Math.random()*256,Math.random()*256,Math.random()*2.6,0,7),l.fill()},{repetir:!0})}));n.material.map.repeat.set(22,22),n.position.y=-.012,n.receiveShadow=!0;let s=new Dt(new Gi(5,96).rotateX(-Math.PI/2),new de({map:Iy(e),transparent:!0}));s.material.map.anisotropy=8,s.receiveShadow=!0;let{grupo:r,brillos:a}=Oy(),o=new qh(t);return i.add(n,s,r,o.grupo),{publico:o,brillos:a}}var Kl=class{constructor(t=320){this.total=t,this.malla=new Tn(new hn(.075,.045),new de({side:we,emissive:"#ffffff",emissiveIntensity:.1}),t),this.malla.frustumCulled=!1,this.malla.visible=!1;let e=new bt;this.p=Array.from({length:t},(n,s)=>(this.malla.setColorAt(s,e.set(Xh[s%Xh.length])),{x:0,y:-9,z:0,vx:0,vy:0,vz:0,a:0,b:0,va:0,vb:0,vida:0})),this.sig=0}lanzar(t,e,n,s,r=4){this.malla.visible=!0;for(let a=0;a<s;a++){let o=this.p[this.sig=(this.sig+1)%this.total],l=Math.random()*Math.PI*2,c=Math.random()*1.7;Object.assign(o,{x:t,y:e,z:n,vx:Math.cos(l)*c,vz:Math.sin(l)*c,vy:r*(.55+Math.random()*.6),a:Math.random()*6,b:Math.random()*6,va:4+Math.random()*9,vb:4+Math.random()*9,vida:7+Math.random()*3})}}actualizar(t){if(!this.malla.visible)return;let e=0;for(let n=0;n<this.total;n++){let s=this.p[n];if(s.vida>0)if(e++,s.vida-=t,s.y>.012){let r=Math.exp(-t*1.9);s.vx=s.vx*r+Math.sin(s.a)*t*1.4,s.vz=s.vz*r+Math.cos(s.b)*t*1.4,s.vy=Math.max(-1.25,s.vy-6.5*t),s.x+=s.vx*t,s.y=Math.max(.012,s.y+s.vy*t),s.z+=s.vz*t,s.a+=s.va*t,s.b+=s.vb*t}else s.a+=(Math.PI/2-s.a%Math.PI)*t*9,s.b*=1-t*4;tp.set(s.a,s.b,0),this.malla.setMatrixAt(n,Gy.compose(Xy.set(s.x,s.y,s.z),Wy.setFromEuler(tp),qy.setScalar(Math.min(1,Math.max(0,s.vida)))))}this.malla.instanceMatrix.needsUpdate=!0,e||(this.malla.visible=!1)}limpiar(){for(let t of this.p)t.vida=Math.min(t.vida,.4)}},jl=class{constructor(t=140){this.total=t,this.sig=0,this.pos=new Float32Array(t*3).fill(-9),this.dato=new Float32Array(t*2),this.vel=new Float32Array(t*3);let e=new le;e.setAttribute("position",new Me(this.pos,3)),e.setAttribute("dato",new Me(this.dato,2)),this.puntos=new ki(e,new un({transparent:!0,depthWrite:!1,uniforms:{uEscala:{value:600},uColor:{value:new bt("#f0c48a")}},vertexShader:"attribute vec2 dato; varying float v; uniform float uEscala; void main(){ v = dato.x; vec4 p = modelViewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * p; gl_PointSize = dato.y * (1.6 - v * .6) * uEscala / -p.z; }",fragmentShader:`varying float v; uniform vec3 uColor; void main(){ float d = length(gl_PointCoord - .5) * 2.; float a = smoothstep(1., .1, d) * v * v * .5; if (a < .01) discard; gl_FragColor = vec4(uColor, a);
#include <colorspace_fragment>
}`})),this.puntos.frustumCulled=!1}soltar(t,e,n,s=1){for(let r=0;r<n;r++){let a=this.sig=(this.sig+1)%this.total,o=Math.random()*6.283,l=Math.random()*s;this.pos.set([t+Math.cos(o)*.05,.03,e+Math.sin(o)*.05],a*3),this.vel.set([Math.cos(o)*l,.25+Math.random()*.6*s,Math.sin(o)*l],a*3),this.dato.set([1,.05+Math.random()*.09*Math.min(2,s)],a*2)}}actualizar(t){for(let e=0;e<this.total;e++){if(this.dato[e*2]<=0)continue;this.dato[e*2]=Math.max(0,this.dato[e*2]-t*1.7);let n=Math.exp(-t*3);for(let s=0;s<3;s++)this.vel[e*3+s]*=n,this.pos[e*3+s]+=this.vel[e*3+s]*t}this.puntos.geometry.attributes.position.needsUpdate=this.puntos.geometry.attributes.dato.needsUpdate=!0}},Gy=new Kt,Wy=new Ne,Xy=new C,tp=new tn,qy=new C;var ke=.008333333333333333,Yy=9.5,Pa=2.75-1.15,Yh=Math.PI*2,nn=i=>i-Yh*Math.round(i/Yh),_r=(i,t,e)=>Math.min(e,Math.max(t,i)),yn=(i,t)=>nn(Math.PI-(t%2?0:Math.PI/t)-i*Yh/t);function ep(i,t){let e=i.slice();for(let n=e.length-1;n>0;n--){let s=Math.floor(t()*(n+1));[e[n],e[s]]=[e[s],e[n]]}return e}function $y({casas:i,elegida:t,azar:e,breve:n}){let s=ep(Array.from({length:i},(l,c)=>c).filter(l=>l!==t),e),r=ep(["asomar","oler","pasar"],e),a=n?2:3,o=[];for(let l=0;l<a;l++)o.push({que:r[l],casa:s[l%s.length],lado:e()<.5?-1:1,dura:.8+e()*.5});(e()<.4||i===2)&&(o[Math.floor(e()*(a-1))].casa=t);for(let l=1;l<o.length;l++)o[l].casa===o[l-1].casa&&(o[l].casa=s.find(c=>c!==o[l-1].casa)??s[0]);return{plan:o,dudaCon:o.at(-1).casa===s[0]?s[1]??s[0]:s[0],primero:e()<.5?-1:1}}var np={olfateo:.35,mascado:0,gesto:0,estira:0,cabeza:0,inclina:0,ladeo:0,camara:0,tiembla:0},Ql=class{#t;#n=0;#s=0;#a=!1;constructor({casas:t,elegida:e,azar:n,breve:s=!1}){this.casas=t,this.elegida=e,this.breve=s,this.x=0,this.z=0,this.rumbo=0,this.vel=0,this.giro=0,this.alto=0,this.t=0,this.fin=!1,this.decidido=!1,this.pose={...np},this.ofrendas=[],this.eventos=[],this.trama=$y({casas:t,elegida:e,azar:n,breve:s}),this.#t=this.#x()}ofrecer(t){if(this.decidido)return null;let e={casa:t,comido:0};return this.ofrendas.push(e),e}gritar(){return this.decidido?!1:(this.#a=!0,!0)}avanzar(t){for(this.#n+=t;this.#n>=ke&&!this.fin;)this.#n-=ke,this.t+=ke,(this.alto>0||this.#s>0)&&(this.alto+=this.#s*ke,this.#s-=Yy*ke,this.alto<=0&&(this.alto=0,this.#s=0,this.#e("cae"))),this.#t.next().done&&(this.fin=!0)}#e(t,e){this.eventos.push({que:t,casa:e,t:this.t})}#i(t){Object.assign(this.pose,np,t)}#u(){this.x+=Math.sin(this.rumbo)*this.vel*ke,this.z+=Math.cos(this.rumbo)*this.vel*ke}#c(){this.giro*=.9,this.vel-=_r(this.vel,-8*ke,8*ke),this.#u()}*#r(t,e=!1){for(let n=Math.round(t/ke);n>0;n--){if(this.#c(),e&&(yield*this.#d()))return!0;yield}return!1}*#o(t,e,{v:n=1.25,llegar:s=.1,atento:r=!0}={}){for(let a=0;a<1200;a++){let o=t-this.x,l=e-this.z,c=Math.hypot(o,l);if(c<s)return;let h=nn(Math.atan2(o,l)-this.rumbo),d=7-3.2*Math.min(1,this.vel/2.4);this.giro+=(_r(h*8,-d,d)-this.giro)*.16,this.rumbo+=this.giro*ke;let u=n*Math.min(1,.25+c/(.2+this.vel*.3))*Math.max(0,Math.cos(h))**2;this.vel+=_r(u-this.vel,-10*ke,6.5*ke),this.#u(),r&&(yield*this.#d()),yield}}*#h(t,e=!1){for(let n=0;n<360;n++){let s=nn(t-this.rumbo);if(Math.abs(s)<.04)break;if(this.vel*=.94,this.giro+=(_r(s*7,-6,6)-this.giro)*.2,this.rumbo+=this.giro*ke,this.#u(),e&&(yield*this.#d()))return!0;yield}return this.giro=0,!1}*#l(t,e,n,s){let r=Math.sin(t),a=Math.cos(t),o=Math.sign(e-(this.x*r+this.z*a))||1,l=Math.sign(Math.cos(this.rumbo-t))||1;for(let c=0;c<900;c++){let h=this.x*r+this.z*a,d=this.x*a-this.z*r,u=(e-h)*o;if(u<.012)break;let f=n*Math.min(1,.18+u/.3),p=Math.abs(this.vel)+_r(f-Math.abs(this.vel),-9*ke,7*ke);this.vel=p*o*l,h+=p*o*ke,d*=.965,this.x=r*h+a*d,this.z=a*h-r*d,this.rumbo+=nn((l>0?t:t+Math.PI)-this.rumbo)*.09,this.giro*=.85,s&&h>2.75-.35&&(s(),s=null),yield}this.vel=0}#f(t){this.#s=t,this.#e("salta")}*#d(){if(this.#a)return this.#a=!1,yield*this.#p(),!0;let t=this.ofrendas.find(e=>e.comido<1);return t?(yield*this.#m(t),!0):!1}*#p(){let t={...this.pose};this.#e("susto"),this.vel=0,this.#i({olfateo:0,estira:-.3}),this.alto===0&&this.#f(1.5),yield*this.#r(.45),this.#i({olfateo:0,camara:1,gesto:1}),yield*this.#r(1.05),Object.assign(this.pose,t),this.#e("vuelve")}*#m(t){let e={...this.pose},n=yn(t.casa,this.casas),s=2.75-1.36;this.#e("huelealfalfa",t.casa),this.#i({olfateo:1,estira:.3}),yield*this.#o(Math.sin(n)*s,Math.cos(n)*s,{v:1.9,atento:!1}),yield*this.#h(n),this.#e("come",t.casa),this.#i({mascado:1,inclina:.34,estira:.5});let r=Math.round(1.7/ke);for(let a=1;a<=r;a++)t.comido=a/r,this.#c(),yield;this.#i({mascado:1,gesto:1,camara:1}),this.#e("desprecio",t.casa),yield*this.#h(nn(n)>0?.5:-.5),yield*this.#r(1.1),this.pose.mascado=0,yield*this.#r(.6),Object.assign(this.pose,e,{gesto:0}),this.#e("vuelve")}*#g(t,e){let n=yn(t,this.casas);return yield*this.#o(Math.sin(n)*Pa,Math.cos(n)*Pa,{v:e}),n}*#_({que:t,casa:e,lado:n,dura:s}){let r=yn(e,this.casas);if(this.#e("va",e),t==="pasar"){this.#i({olfateo:.6}),yield*this.#o(Math.sin(r-n*.75)*1.35,Math.cos(r-n*.75)*1.35,{v:1.9,llegar:.3}),this.#i({cabeza:-n*.8}),this.#e("pasa",e),yield*this.#o(Math.sin(r+n*.45)*1.5,Math.cos(r+n*.45)*1.5,{v:2.1,llegar:.3}),this.#i({});return}if(this.#i({olfateo:.7}),yield*this.#g(e,1.45),!(yield*this.#h(r,!0))){if(t==="oler"){if(this.#e("huele",e),this.#i({olfateo:1,estira:.9,inclina:.1}),yield*this.#l(r,2.75-.95,.5),(yield*this.#r(s,!0))||(this.#i({olfateo:.2,ladeo:n*.38}),yield*this.#r(.55,!0)))return}else{this.#i({olfateo:1,estira:.6}),this.#e("asoma",e),yield*this.#l(r,2.75-.22,1.05),this.#i({olfateo:1,estira:.8}),yield*this.#r(s+.25),this.#i({estira:-.2,olfateo:0}),this.#e("seva",e),yield*this.#l(r,Pa-.1,1.5);return}this.#e("seva",e)}}*#x(){let{plan:t,dudaCon:e,primero:n}=this.trama;this.#i({olfateo:.9}),yield*this.#r(.5),this.#e("mira"),this.pose.cabeza=n*.85,yield*this.#r(.55,!0),this.pose.cabeza=-n*.85,yield*this.#r(.6,!0),this.#i({});for(let r of t)yield*this.#_(r);if(yield*this.#o(this.x*.25,this.z*.25,{v:1.4,llegar:.35}),!this.breve){this.#e("duda",e);let r=a=>_r(nn(yn(a,this.casas)-this.rumbo),-1.05,1.05);for(let a of[e,this.elegida,e])this.#i({olfateo:1,cabeza:r(a),ladeo:.12}),yield*this.#r(.42,!0)}yield*this.#d(),this.decidido=!0;let s=yn(this.elegida,this.casas);if(this.#e("decide",this.elegida),this.#i({camara:1,gesto:.8}),yield*this.#r(.55),this.#i({olfateo:.2}),yield*this.#o(Math.sin(s)*Pa,Math.cos(s)*Pa,{v:2.5,llegar:.16,atento:!1}),yield*this.#l(s,2.75+.68,2.1,()=>this.#e("entra",this.elegida)),this.#e("dentro",this.elegida),yield*this.#r(this.breve?.5:.95),!this.breve){this.rumbo=nn(s+Math.PI),this.#i({olfateo:1,estira:.4}),yield*this.#l(s,2.75+.22,.9),this.#e("asomaganador",this.elegida),this.pose.camara=1,yield*this.#r(1.1),this.#i({olfateo:.4}),yield*this.#l(s,2.75-.95,1.2),this.#e("festeja",this.elegida);for(let[r,a]of[[2.1,.5],[2.6,-.9],[2.2,.4]]){for(this.#f(r),this.#i({cabeza:Math.sign(a)*.5,ladeo:Math.sign(a)*.4,olfateo:0});this.alto>0||this.#s>0;)this.rumbo+=a*ke*1.6,yield;yield*this.#r(.14)}this.#i({camara:1,olfateo:.6}),yield*this.#h(s+Math.PI),yield*this.#r(.6)}}};var{lerp:Wn,clamp:Un}=Ai,Zy=1.1,Xn=class{constructor(t){this.v=t,this.vel=0}hacia(t,e,n){let s=2/Math.max(1e-4,e),r=s*n,a=1/(1+r+.48*r*r+.235*r*r*r),o=this.v-t,l=(this.vel+s*o)*n;return this.vel=(this.vel-s*l)*a,this.v=t+(o+l)*a,this.v}};function Jy(){let i=document.createElement("canvas").getContext("webgl2",{failIfMajorPerformanceCaveat:!0});if(!i)return!0;let t=i.getExtension("WEBGL_debug_renderer_info"),e=String(i.getParameter(t?t.UNMASKED_RENDERER_WEBGL:i.RENDERER));return i.getExtension("WEBGL_lose_context")?.loseContext(),/basic render|swiftshader|llvmpipe|softpipe|software/i.test(e)}var ip=i=>Math.sqrt(i/(innerWidth*innerHeight));function Ky(){let i=new Gi(1,28),t=i.attributes.position.count,e=new Float32Array(t*4);for(let s=0;s<t;s++)e.set([.13,.03,.05,s?0:.85],s*4);i.setAttribute("color",new Me(e,4));let n=new Dt(i,new Ue({vertexColors:!0,transparent:!0,depthWrite:!1}));return n.rotation.x=-Math.PI/2,n.position.y=.012,n.scale.set(.45,.72,1),n.renderOrder=1,n}var tc=class{constructor(t,{movil:e=!1,quieto:n=!1,conservar:s=!1,liviano:r=!s&&Jy()}={}){this.lienzo=t,this.quieto=n;let a=this.render=new Wl({canvas:t,antialias:!r,powerPreference:"high-performance",preserveDrawingBuffer:s});a.shadowMap.enabled=!r,a.toneMapping=pa,a.toneMappingExposure=1.05,this.densidad=r?Un(ip(44e4),.35,1):Math.min(window.devicePixelRatio||1,e?1.7:2),a.setPixelRatio(this.densidad);let o=this.escena=new Vr;o.fog=new kr("#3a1638",16,60),this.camara=new qe(32,1,.1,160),this.ambiente=new ra("#c0b2ff","#b57a52",1.45);let l=this.sol=new rr("#ffe3b8",340,0,.78,1,2);l.position.set(3,9.4,4.6),l.castShadow=!0,l.shadow.mapSize.setScalar(e?1024:2048),l.shadow.camera.near=5,l.shadow.camera.far=18,l.shadow.bias=-8e-4,l.shadow.normalBias=.012,l.shadow.radius=3,this.contra=new ca("#ff6fb5",.75),this.contra.position.set(-4,4,-8),this.reflector=new rr("#fff0cc",0,0,.34,.6,2),this.interior=new oa("#ffb347",0,3.2,1.6),o.add(this.ambiente,l,l.target,this.contra,this.reflector,this.reflector.target,this.interior),Object.assign(this,Qf(o,{ladoManta:e?1536:2048})),this.cuy=new $l({capas:r?9:e?16:26}),this.cuy.raiz.scale.setScalar(Zy),o.add(this.cuy.raiz),r&&this.cuy.raiz.add(Ky()),this.cajon=Kf(),this.cajon.visible=!1,o.add(this.cajon),this.caida={alto:7,vel:0,meta:7,golpe:0},this.confeti=new Kl,this.polvo=new jl,o.add(this.confeti.malla,this.polvo.puntos),this.casitas=[],this.cuantas=0,this.alfalfas=[],this.paseo=null,this.ganadora=-1,this.t=0,this.margen={arriba:0,abajo:0,izquierda:0,derecha:0},this.bajo=!1,this.plano="retrato",this.k={fx:new Xn(0),fy:new Xn(.4),fz:new Xn(0),az:new Xn(.5),el:new Xn(.2),an:new Xn(3),al:new Xn(2),ox:new Xn(0),oy:new Xn(0)},this.primera=!0,this.ocio={espera:1.5,mirar:0},this.alEvento=()=>{},this.temblor=0,this.medir()}async preparar(){this.#t(0),this.#t(1),await this.render.compileAsync(this.escena,this.camara)}#t(t){let e=this.casitas[t];return e||(e=this.casitas[t]=new Zl(t),e.indice=t,this.escena.add(e.grupo,e.letrero),e.grupo.userData.casa=t),e}ponerCasas(t,{enFila:e=0}={}){let n=this.cuantas=t.length,s=n<=4?1.24:n<=6?1.18:n<=8?1.12:1;t.forEach(({texto:r,nota:a},o)=>{let l=this.#t(o);l.rotular(r,a),l.anguloMeta=yn(o,n),l.sube<.05&&(l.angulo=l.anguloMeta,l.escala=s,l.demora=e*o),l.escalaMeta=s,l.meta=1,l.apagada=0});for(let r=n;r<this.casitas.length;r++)this.casitas[r].meta=0}guardarCasas(){for(let t of this.casitas)t.meta=0,t.demora=0;this.cuantas=0}lugarDe(t,e=2.75){let n=yn(t,this.cuantas);return new C(Math.sin(n)*e,0,Math.cos(n)*e)}volverAlInicio(){this.paseo=null,this.ganadora=-1,this.plano="retrato",this.caida.meta=7,this.#n(),this.confeti.limpiar(),this.cuy.raiz.position.set(0,0,0),this.cuy.raiz.rotation.y=0,this.cuy.raiz.visible=!0}taparCuy({escondido:t=!1}={}){this.paseo=null,this.ganadora=-1,this.plano="ronda",this.foco=-1,this.#n(),this.cuy.raiz.position.set(0,0,0),this.cuy.raiz.rotation.y=0,this.cuy.cuerpo.position.y=0,this.cuy.raiz.visible=!t,this.cajon.visible=!0,this.caida.alto>6&&(this.caida.vel=-2),this.caida.meta=0}soltar(t){this.paseo=t,this.ganadora=-1,this.plano="suelta",this.caida.meta=7,this.alEvento({que:"levanta"}),this.polvo.soltar(0,0,26,1.8);for(let e of this.alfalfas)e.ofrenda||(e.ofrenda=t.ofrecer(e.casa))}alborotar(){this.publico.euforia=Math.max(this.publico.euforia,.9)}ofrecer(t){let e=this.paseo?this.paseo.ofrecer(t):null;if(this.paseo&&!e)return!1;let n=new Jl,s=yn(t,this.cuantas),r=2.75-.66;return n.grupo.position.set(Math.sin(s)*r,5,Math.cos(s)*r),n.grupo.rotation.y=s,n.casa=t,n.ofrenda=e,this.escena.add(n.grupo),this.alfalfas.push(n),!0}#n(){for(let t of this.alfalfas)this.escena.remove(t.grupo),t.atado.dispose();this.alfalfas=[]}tocar(t,e){let n=this.lienzo.getBoundingClientRect();if($h.setFromCamera(new tt((t-n.left)/n.width*2-1,1-(e-n.top)/n.height*2),this.camara),this.cuy.raiz.visible&&this.caida.alto>1){let a=this.cuy.raiz.position;if($h.ray.distanceToPoint(new C(a.x,.32,a.z))<.42)return{que:"cuy"}}let s=this.casitas.slice(0,this.cuantas),[r]=$h.intersectObjects(s.flatMap(a=>[a.toque,a.letrero]),!1);return r?{que:"casa",casa:s.findIndex(a=>a.toque===r.object||a.letrero===r.object)}:null}medir(){let t=this.lienzo.clientWidth||1,e=this.lienzo.clientHeight||1;t===this.w&&e===this.h||(this.w=t,this.h=e,this.render.setSize(t,e,!1),this.camara.aspect=t/e,this.camara.fov=Wn(52,31,Un((t/e-.5)/.9,0,1)),this.polvo.puntos.material.uniforms.uEscala.value=e*this.densidad/(2*Math.tan(this.camara.fov*Math.PI/360)))}encuadre(){let t=this.cuy.raiz.position,e=this.quieto?0:this.t;switch(this.plano){case"retrato":{let n=this.bajo;return{x:0,y:n?.56:.72,z:.05,az:.42+Math.sin(e*.21)*.2,el:.15,ancho:1.7,alto:n?1.62:2.2,ritmo:1.1}}case"ronda":return{x:0,y:.25,z:.3,az:Math.sin(e*.16)*.1,el:.88,ancho:8.7,alto:8.9,ritmo:1.05};case"suelta":return{x:t.x*.7,y:.3,z:t.z*.7,az:.12,el:.52,ancho:4.4,alto:3.6,ritmo:.9};case"sigue":return{x:t.x*.86,y:.32,z:t.z*.86,az:t.x*.09,el:.62+.4*Ai.smoothstep(t.z,.1,1.5),ancho:4.6,alto:3.9,ritmo:.75};case"puerta":{let n=this.lugarDe(this.foco,2.75-.28);return{x:n.x,y:.78,z:n.z,az:this.azFijo,el:.32,ancho:2.7,alto:2.75,ritmo:.6}}case"carrera":{let n=this.lugarDe(this.foco,2.75-.2);return{x:Wn(t.x,n.x,.55),y:.5,z:Wn(t.z,n.z,.55),az:this.azFijo,el:.4,ancho:2.9,alto:2.7,ritmo:.62}}case"gesto":return{x:t.x,y:.42,z:t.z,az:Math.atan2(Math.sin(this.cuy.raiz.rotation.y),Math.cos(this.cuy.raiz.rotation.y))*.55,el:.16,ancho:1.5,alto:1.35,ritmo:.42};case"heroe":{let n=this.lugarDe(this.foco,2.75-.35),s=yn(this.foco,this.cuantas);return{x:n.x,y:.93,z:n.z,az:nn(s+Math.PI+.2*Math.sign(this.azFijo?nn(this.azFijo-s-Math.PI):1)+Math.sin(e*.25)*.14),el:.17,ancho:2.05,alto:2.65,ritmo:.8}}}}#s(t){let e=this.encuadre(),n=this.k,s=this.margen,r=Math.max(120,this.w-s.izquierda-s.derecha),a=Math.max(120,this.h-s.arriba-s.abajo),o=this.primera?1e-4:e.ritmo;this.primera&&(t=Math.max(t,.016)),this.primera=!1,n.fx.hacia(e.x,o,t),n.fy.hacia(e.y,o,t),n.fz.hacia(e.z,o,t),n.az.v=nn(n.az.v-e.az)+e.az;let l=n.az.hacia(e.az,o*1.15,t),c=n.el.hacia(e.el,o,t),h=Math.tan(this.camara.fov*Math.PI/360),d=h*this.camara.aspect,u=Math.max(e.ancho*this.w/(2*d*r),e.alto*this.h/(2*h*a)),f=Math.exp(n.an.hacia(Math.log(u),o,t)),p=Math.min(o,.45),_=n.ox.hacia(this.w/2-(s.izquierda+r/2),p,t),m=n.oy.hacia(this.h/2-(s.arriba+a/2),p,t),g=this.quieto?0:this.temblor;this.temblor*=Math.exp(-t*7),this.camara.position.set(n.fx.v+Math.sin(l)*Math.cos(c)*f+Math.sin(this.t*61)*g,n.fy.v+Math.sin(c)*f+Math.sin(this.t*73)*g,n.fz.v+Math.cos(l)*Math.cos(c)*f),this.camara.lookAt(n.fx.v,n.fy.v,n.fz.v),this.camara.setViewOffset(this.w,this.h,_,m,this.w,this.h),this.escena.fog.near=f+5,this.escena.fog.far=f+52}#a(t,e){if(this.plano=t,e===void 0)return;this.foco=e;let n=yn(e,this.cuantas)+Math.PI,s=t==="puerta"?[.5,1.2]:[.2,.35],r=nn(this.k.az.v-n);this.azFijo=nn(n+(r<0?-1:1)*Un(Math.abs(r),...s))}#e(t){let e=this.plano!=="ronda"&&this.plano!=="suelta"&&this.plano!=="sigue";if(t.indice===this.ganadora||this.paseo&&t.indice===this.foco&&this.plano!=="gesto")return!1;let n=this.camara.position,s=this.k,r=t.escala,a=2.75+.62*r,o=this.cuy.raiz.position,l=Math.sin(t.angulo)*a-n.x,c=.62*r-n.y,h=Math.cos(t.angulo)*a-n.z,d=(u,f,p,_)=>{let m=u-n.x,g=f-n.y,v=p-n.z,M=Un((l*m+c*g+h*v)/(m*m+g*g+v*v),0,1);return M<.88&&Math.hypot(l-m*M,c-g*M,h-v*M)<(_+(t.estorba>.5?.18:0))*r};return d(s.fx.v,s.fy.v,s.fz.v,e?1.7:1.1)||!!this.paseo&&d(o.x,.35,o.z,e?1.45:1.05)}actualizar(t){this.t+=t,this.medir(),this.paseo?this.#r(t):this.#h(t),this.#i(t);for(let s of this.alfalfas)s.comido=s.ofrenda?.comido??0,s.actualizar(t)&&(this.alEvento({que:"caealfalfa",casa:s.casa}),this.polvo.soltar(s.grupo.position.x,s.grupo.position.z,8,1));for(let s of this.casitas){let r=nn(s.anguloMeta-s.angulo);s.angulo+=r*(1-Math.exp(-t*7)),s.escala=Wn(s.escala,s.escalaMeta,1-Math.exp(-t*7)),s.radio=2.75,s.estorba+=((this.#e(s)?1:0)-s.estorba)*(1-Math.exp(-t*11)),s.grupo.position.set(Math.sin(s.angulo)*2.75,0,Math.cos(s.angulo)*2.75),s.grupo.rotation.y=s.angulo+Math.PI;let a=this.ganadora===s.indice,o=this.plano==="retrato"&&this.bajo?1:0;s.apretada=this.cuantas>8?.7:this.cuantas>6?.82:.94,s.bajo=s.bajo===void 0?o:s.bajo+(o-s.bajo)*(1-Math.exp(-t*5)),s.arriba+=((a||this.plano==="puerta"&&this.foco===s.indice?1:0)-s.arriba)*(1-Math.exp(-t*5)),s.apagada+=((this.ganadora>=0&&!a?1:0)-s.apagada)*(1-Math.exp(-t*4));let l=a?.75+.55*Math.sin(this.t*13+1):1-s.apagada*.75;s.luces.color.setRGB(l,.79*l,.44*l),s.encendida=(s.encendida??0)+((a?1:0)-(s.encendida??0))*(1-Math.exp(-t*6)),s.dentro.material.color.setRGB(Wn(.26,1.5,s.encendida),Wn(.22,1.15,s.encendida),Wn(.27,.72,s.encendida)),s.actualizar(t,this.camara,this.t)}let e=this.ganadora>=0?1:0,n=1-Math.exp(-t*3);this.sol.intensity+=((e?130:340)-this.sol.intensity)*n,this.ambiente.intensity+=((e?.8:1.45)-this.ambiente.intensity)*n,this.reflector.intensity+=(e*95-this.reflector.intensity)*n,this.interior.intensity+=(e*5-this.interior.intensity)*n,this.brillos.material.opacity=.7+Math.sin(this.t*2.2)*.06,this.confeti.actualizar(t),this.polvo.actualizar(t),this.publico.actualizar(t,this.t,this.cuy.raiz.position),this.cuy.actualizar(t),this.#s(t)}pintar(){this.render.render(this.escena,this.camara)}#i(t){let e=this.caida;if(e.meta===0){(e.alto>0||e.vel!==0)&&(e.vel-=22*t,e.alto+=e.vel*t,e.alto<=0&&(e.alto=0,this.cuy.raiz.visible=!0,e.vel<-2&&(this.alEvento({que:"golpe"}),this.temblor=Math.min(.09,-e.vel*.011),this.polvo.soltar(0,0,34,2.4),this.cuy.aplasta.vel+=6),e.vel=e.vel<-2.2?-e.vel*.24:0)),e.golpe-=t,e.golpe<0&&e.alto===0&&(e.golpe=.9+Math.random()*1.7,e.empuje=1,e.lado=Math.random()<.5?-1:1,this.alEvento({que:"empuja"})),e.empuje=(e.empuje??0)*Math.exp(-t*6.5);let n=Math.abs(Math.sin(this.t*24))*e.empuje;this.cajon.position.set(0,e.alto+n*.05,0),this.cajon.rotation.set(n*.03,Math.sin(this.t*24)*e.empuje*.05,(e.lado??1)*n*.085)}else e.vel+=(e.alto<1.4?12:26)*t,e.alto=Math.min(7,e.alto+Math.max(0,e.vel)*t),e.alto>=7&&(e.vel=0,this.cajon.visible=!1),this.cajon.position.set(0,e.alto,0),this.cajon.rotation.set(-e.alto*.05,0,Math.sin(e.alto*1.8)*.05)}#u(){let t=this.cuy.raiz.position,e=this.camara.position;return{giro:Un(nn(Math.atan2(e.x-t.x,e.z-t.z)-this.cuy.raiz.rotation.y),-1.15,1.15),alza:Un(Math.atan2(e.y-.45,Math.hypot(e.x-t.x,e.z-t.z))*.62,-.1,.62)}}#c(t,e=0){let n=this.cuy,s=this.#u(),r=t.camara;n.olfateo=t.olfateo,n.mascado=Wn(n.mascado,t.mascado,.2),n.gesto=Wn(n.gesto,t.gesto,.16),n.tiembla=t.tiembla,n.estira.meta=t.estira,n.giro.meta=Wn(t.cabeza+Un(e*.13,-.5,.5),s.giro,r),n.inclina.meta=Wn(t.inclina,-s.alza,r),n.ladeo.meta=t.ladeo+(r?t.gesto*.13:0),n.curva.meta=Un(e*.3,-1.5,1.5),n.miradaX.meta=Un((n.giro.meta-n.giro.v)*.5,-.4,.4),n.miradaY.meta=0}#r(t){let e=this.paseo,n=this.cuy;e.avanzar(t),n.raiz.position.set(e.x,0,e.z),n.raiz.rotation.y=e.rumbo,n.velocidad=e.vel,n.cuerpo.position.y=e.alto,this.#c(e.pose,e.giro),Math.abs(e.vel)>1.5&&Math.random()<t*26&&this.polvo.soltar(e.x-Math.sin(e.rumbo)*.3,e.z-Math.cos(e.rumbo)*.3,1,.55);for(let s of e.eventos.splice(0))this.#l(s);e.fin&&!e.breve&&this.#o(t)}#o(t){let e=this.ocio,n=this.cuy;e.espera-=t,e.espera<0&&(e.espera=1.3+Math.random()*2.2,e.mirar=[0,.7,-.7,9][Math.floor(Math.random()*4)],Math.random()<.3&&(n.aplasta.vel-=9,e.salto=1.9)),(e.salto||n.cuerpo.position.y>0)&&(n.cuerpo.position.y=Math.max(0,n.cuerpo.position.y+(e.salto??0)*t),e.salto=n.cuerpo.position.y>0||e.salto>0?e.salto-9.5*t:0),this.#c({...sp,olfateo:.6,camara:e.mirar===9||e.mirar?0:1,cabeza:e.mirar===9?0:e.mirar,ladeo:e.mirar===9?.3:0})}#h(t){let e=this.ocio,n=this.cuy;n.velocidad=0,n.cuerpo.position.y=Math.max(0,n.cuerpo.position.y+(e.salto??0)*t),e.salto=n.cuerpo.position.y>0?(e.salto??0)-9.5*t:0,e.espera-=t,e.espera<0&&(e.espera=1.1+Math.random()*2.4,e.pose=[{camara:1,olfateo:.4},{camara:1,gesto:1,olfateo:0},{cabeza:.8,olfateo:.8},{cabeza:-.7,olfateo:.8},{camara:1,ladeo:.4,olfateo:.2},{inclina:.3,estira:.7,olfateo:1}][Math.floor(Math.random()*6)]),this.#c({...sp,olfateo:.4,camara:1,...e.camara?{}:{camara:0},...e.pose})}sobresaltar(t=1.9){this.paseo&&!this.paseo.fin||(this.ocio.salto=t,this.cuy.cuerpo.position.y=.001,this.ocio.espera=1.6,this.ocio.pose={camara:1,olfateo:0},this.ocio.mirar=0,this.cuy.orejas.vel-=8)}mirarCasa(t){this.paseo||(this.ocio.espera=1.4,this.ocio.pose={cabeza:Un(nn(yn(t,this.cuantas)),-1.1,1.1),olfateo:.9})}#l(t){let e=this.cuy;switch(t.que){case"va":case"pasa":case"huelealfalfa":case"seva":case"vuelve":this.#a("sigue"),this.foco=t.casa??-1;break;case"huele":case"asoma":case"come":this.#a("puerta",t.casa);break;case"duda":this.#a("suelta"),this.foco=-1;break;case"desprecio":case"susto":this.#a("gesto");break;case"decide":this.#a("carrera",t.casa);break;case"salta":e.aplasta.vel-=8,e.orejas.vel-=5;break;case"cae":e.aplasta.vel+=9,this.polvo.soltar(e.raiz.position.x,e.raiz.position.z,7,1);break;case"entra":{let n=this.casitas[t.casa];n.brinco=1,this.temblor=.05,this.paseo.breve||this.#a("heroe",t.casa);break}case"dentro":{if(this.casitas[t.casa].brinco=1.3,this.paseo.breve)break;this.ganadora=t.casa;let n=this.lugarDe(t.casa,2.75),s=yn(t.casa,this.cuantas);this.reflector.position.set(n.x*.05,6.4,n.z*.05),this.reflector.target.position.copy(n).setY(.5),this.interior.position.set(Math.sin(s)*(2.75+.55),.62,Math.cos(s)*(2.75+.55));let r=this.casitas[t.casa].escala;this.confeti.lanzar(n.x*1.15,(Ie.alto+Ie.cumbrera)*r,n.z*1.15,170,4.6),this.publico.euforia=2.2;break}case"festeja":{let n=this.lugarDe(t.casa,2.75);this.confeti.lanzar(n.x,1.6,n.z,110,3.6),this.publico.euforia=1.8;break}}this.alEvento(t)}aliviar(t){let e=this.cuy.uniformes.uCapas,n=t>.08,s=n||e.value<=9?Un(ip(25e4),.35,.85):.85,r=this.densidad>s+.01;r&&(this.densidad=Math.max(s,this.densidad*Un(Math.sqrt(.028/t),.6,.88)),this.render.setPixelRatio(this.densidad),this.w=0),e.value>9&&(n||!r)&&(e.value=n?9:Math.max(9,e.value-5),this.cuy.pelo.geometry.instanceCount=e.value)}},sp={olfateo:0,mascado:0,gesto:0,estira:0,cabeza:0,inclina:0,ladeo:0,camara:0,tiembla:0},$h=new ua;var on=(i,t)=>i+Math.random()*(t-i),La=i=>220*2**(i/12),ec=class{constructor(){this.activo=!0,this.ctx=null,this.animo="feria",this.voces=new Map}despertar(){if(!this.ctx){let t=window.AudioContext??window.webkitAudioContext;if(!t)return;this.montar(new t),this.#a()}this.activo&&this.ctx.state==="suspended"&&this.ctx.resume()}montar(t){this.ctx=t;let e=t.createDynamicsCompressor();e.threshold.value=-14,e.ratio.value=5,e.attack.value=.004,e.release.value=.2,this.salida=t.createGain(),this.salida.gain.value=this.activo?.85:0,e.connect(this.salida).connect(t.destination),this.musica=t.createGain(),this.musica.gain.value=.34,this.musica.connect(e),this.efectos=t.createGain(),this.efectos.gain.value=.9,this.efectos.connect(e);let n=Math.floor(t.sampleRate*1.1),s=t.createBuffer(2,n,t.sampleRate);for(let c=0;c<2;c++){let h=s.getChannelData(c);for(let d=0;d<n;d++)h[d]=(Math.random()*2-1)*(1-d/n)**3.2}let r=t.createConvolver();r.buffer=s;let a=t.createGain();a.gain.value=.2,r.connect(a).connect(e),this.sala=t.createGain(),this.sala.connect(r);let o=t.sampleRate*2;this.ruido=t.createBuffer(1,o,t.sampleRate);let l=this.ruido.getChannelData(0);for(let c=0;c<o;c++)l[c]=Math.random()*2-1}alternar(){return this.activo=!this.activo,this.despertar(),this.ctx&&this.salida.gain.setTargetAtTime(this.activo?.85:0,this.ctx.currentTime,.04),this.activo}pausar(t){this.ctx&&(t?this.ctx.suspend():this.activo&&this.ctx.resume())}#t(t,e,n,s,r,a=this.efectos,o=0){let l=this.ctx.createGain();if(l.gain.setValueAtTime(1e-4,t),l.gain.exponentialRampToValueAtTime(r,t+e),l.gain.setValueAtTime(r,t+e+n),l.gain.exponentialRampToValueAtTime(1e-4,t+e+n+s),l.connect(a),o){let c=this.ctx.createGain();c.gain.value=o,l.connect(c).connect(this.sala)}return l}#n(t,e,n,s,r,a){let o=this.ctx.createOscillator();return o.type=e,o.frequency.setValueAtTime(n,t),a&&o.frequency.exponentialRampToValueAtTime(a,t+s),o.connect(r),o.start(t),o.stop(t+s+.05),o}#s(t,e,n,s,r,a,o){let l=this.ctx.createBufferSource();l.buffer=this.ruido,l.loop=!0;let c=this.ctx.createBiquadFilter();c.type=n,c.Q.value=r,c.frequency.setValueAtTime(s,t),o&&c.frequency.exponentialRampToValueAtTime(o,t+e),l.connect(c).connect(a),l.start(t,Math.random()),l.stop(t+e+.05)}cuic(t=3,e=.2,n=1){if(!this.ctx)return;let s=this.ctx.currentTime+.01;for(let r=0;r<t;r++){let a=on(.15,.2)+(r===t-1?.07:0),o=on(560,640)*n,l=e*(.65+.35*(r+1)/t),c=this.ctx.createBiquadFilter();c.type="bandpass",c.frequency.value=1700*n,c.Q.value=.7,c.connect(this.#t(s,.022,a*.55,a*.45,l,this.efectos,.35));for(let[h,d,u]of[["triangle",1,1],["sine",2,.5],["sine",3,.22]]){let f=this.ctx.createGain();f.gain.value=u,f.connect(c);let p=this.ctx.createOscillator();p.type=h,p.frequency.setValueAtTime(o*d,s),p.frequency.exponentialRampToValueAtTime(o*d*2.9,s+a*.7),p.frequency.exponentialRampToValueAtTime(o*d*2.3,s+a),p.connect(f),p.start(s),p.stop(s+a+.05)}s+=a+on(.05,.09)}}paso(t=.05){if(!this.ctx)return;let e=this.ctx.currentTime;this.#s(e,.03,"bandpass",on(1500,2600),1.2,this.#t(e,.002,.004,.026,t*7))}olfatear(t=4){if(this.ctx)for(let e=0;e<t;e++){let n=this.ctx.currentTime+e*.13;this.#s(n,.07,"bandpass",on(3e3,4200),1.4,this.#t(n,.012,.012,.045,.17),2400)}}morder(){if(!this.ctx)return;let t=this.ctx.currentTime;for(let e=0;e<3;e++){let n=t+e*on(.012,.028);this.#s(n,.05,"bandpass",on(900,3400),2.4,this.#t(n,.002,.006,.045,.7))}}madera(t=.3,e=210){if(!this.ctx)return;let n=this.ctx.currentTime;this.#n(n,"sine",e,.12,this.#t(n,.002,.01,.12,t,this.efectos,.3),e*.6),this.#n(n,"triangle",e*3.3,.06,this.#t(n,.001,.008,.06,t*.6,this.efectos,.3),e*2.4),this.#s(n,.06,"bandpass",e*5,1.6,this.#t(n,.001,.006,.05,t*1.8,this.efectos,.3))}golpe(){if(this.madera(.5,150),!this.ctx)return;let t=this.ctx.currentTime;this.#n(t,"sine",95,.28,this.#t(t,.003,.03,.26,.5),42),setTimeout(()=>this.madera(.18,230),150)}alzar(){if(!this.ctx)return;let t=this.ctx.currentTime;this.#s(t,.5,"bandpass",320,1.1,this.#t(t,.12,.12,.28,.4,this.efectos,.4),2300),this.madera(.3,260)}caerPasto(){if(!this.ctx)return;let t=this.ctx.currentTime;this.#s(t,.16,"lowpass",1500,.6,this.#t(t,.004,.02,.14,.55))}tic(t){if(!this.ctx)return;let e=this.ctx.currentTime;this.#n(e,"triangle",t?1180:820,.06,this.#t(e,.001,.006,.07,t?.42:.26,this.efectos,.25))}redoble(t){if(!this.ctx)return;let e=this.ctx.currentTime,n=Math.floor(t*21);for(let s=0;s<n;s++){let r=s/n,a=e+s/n*t;this.#s(a,.05,"bandpass",on(1700,2300),.8,this.#t(a,.001,.008,.05,.07+.34*r*r)),s%2===0&&this.#n(a,"triangle",185,.05,this.#t(a,.001,.006,.05,.03+.1*r*r))}}platillo(t=.22){if(!this.ctx)return;let e=this.ctx.currentTime;this.#s(e,1.3,"highpass",4800,.5,this.#t(e,.002,.04,1.2,t,this.efectos,.3)),this.#n(e,"sine",120,.22,this.#t(e,.002,.03,.2,t*1.7),50)}publico(t="o",e=.16,n=.9){if(!this.ctx)return;let s=this.ctx.currentTime+.03,[r,a]={o:[480,860],a:[760,1240],e:[520,1850]}[t],o=this.#t(s,.13,n*.4,n*.6,e*4.6,this.efectos,.6);for(let[l,c]of[[r,1],[a,.55]]){let h=this.ctx.createBiquadFilter();h.type="bandpass",h.frequency.value=l,h.Q.value=5;let d=this.ctx.createGain();d.gain.value=c,h.connect(d).connect(o);for(let u=0;u<7;u++){let f=this.ctx.createOscillator();f.type="sawtooth";let p=on(115,330),_=t==="a"?.76:t==="o"?1.16:1.3;f.frequency.setValueAtTime(p,s),f.frequency.linearRampToValueAtTime(p*_,s+n*.45),f.frequency.linearRampToValueAtTime(p*(t==="a"?.68:.94),s+n+.2);let m=this.ctx.createGain();m.gain.value=.16,f.connect(m).connect(h),f.start(s+on(0,.09)),f.stop(s+n+.3)}}this.#s(s,n,"bandpass",a,.7,this.#t(s,.15,n*.3,n*.6,e*.4))}grito({audio:t,dura:e}){if(!this.ctx||!this.activo)return;let n=this.ctx,s=this.voces.get(t)??new Promise((r,a)=>n.decodeAudioData(t.slice().buffer,r,a));this.voces.set(t,s),this.musica.gain.setTargetAtTime(.05,n.currentTime,.04),s.then(r=>{let a=n.createBufferSource();a.buffer=r,a.connect(this.efectos),a.start()},()=>{}),setTimeout(()=>this.ambientar(this.animo),e*1e3)}aplausos(t=3){if(!this.ctx)return;let e=this.ctx.currentTime;for(let n=0;n<t*62;n++){let s=Math.random()**1.3,r=e+s*t;this.#s(r,.03,"bandpass",on(900,2700),1.6,this.#t(r,.001,.004,.024,.24*(1-s*.7)*on(.5,1),this.efectos,.5))}for(let n=0;n<3;n++){let s=e+on(.1,t*.6),r=on(1900,2500);this.#n(s,"sine",r,.32,this.#t(s,.04,.16,.12,.035,this.efectos,.7),r*on(1.15,1.4))}}fanfarria(){if(!this.ctx)return;let t=this.ctx.currentTime+.05;for(let[e,n,s]of[[0,.1,[4,7,12]],[.14,.1,[4,7,12]],[.28,.1,[4,7,12]],[.42,.34,[7,12,16]],[.84,.13,[5,9,14]],[1.02,.95,[7,12,16,19]]]){let r=this.ctx.createBiquadFilter();r.type="lowpass",r.Q.value=1.2,r.frequency.setValueAtTime(700,t+e),r.frequency.linearRampToValueAtTime(3e3,t+e+.06),r.frequency.linearRampToValueAtTime(1700,t+e+n),r.connect(this.#t(t+e,.018,n,.14,.075,this.efectos,.5));for(let a of s)for(let o of[-5,6]){let l=this.#n(t+e,"sawtooth",La(a+12-3),n+.16,r);l.detune.value=o}}}ambientar(t){this.animo=t,this.ctx&&this.musica.gain.setTargetAtTime({feria:.3,suspenso:.2,fiesta:.42,callada:0}[t],this.ctx.currentTime,.35)}#a(){this.corchea=0,this.proxima=this.ctx.currentTime+.15,setInterval(()=>{if(this.ctx.state==="running")for(this.proxima<this.ctx.currentTime-.3&&(this.proxima=this.ctx.currentTime+.05);this.proxima<this.ctx.currentTime+.18;)this.compasear(this.corchea++,this.proxima),this.proxima+=60/98/2},40)}compasear(t,e){let n=t%8,s=Math.floor(t/8)%8,r=this.animo==="suspenso";n%4===0?this.#s(e,.17,"bandpass",3600,1.1,this.#t(e,.02,.08,.07,.16,this.musica),5200):n%4>=2&&this.#s(e,.045,"bandpass",4600,1.4,this.#t(e,.004,.012,.03,.15,this.musica));let a=[0,0,3,3,-2,-2,0,0][s]-12;if(n===0||n===4||n===6){let c=La(a+(n===6?7:0));this.#n(e,"triangle",c,.3,this.#t(e,.008,.14,.16,.36,this.musica)),this.#n(e,"triangle",c*3,.2,this.#t(e,.006,.08,.12,.1,this.musica))}if((n===3||n===6||n===7)&&this.#n(e,"sine",n===3?260:205,.13,this.#t(e,.002,.02,.12,.24,this.musica),150),n%2===0&&!r){let c=this.#t(e,.001,.012,.09,.045,this.musica);this.#n(e,"square",560,.09,c),this.#n(e,"square",845,.09,c)}if(r){(n===1||n===5)&&this.#e(e,La(a+24+(s%2?3:0)),.32,.14);return}let o=[[0,3,7],[3,7,10],[-2,2,5]][s<2||s>5?0:s<4?1:2];if(n%2===1)for(let c of o)this.#e(e,La(c+12),.1,.09);let l=[[12,,15,12,10,,7],[10,,12,,,,7,10],[15,,17,15,12,,15],[17,,19,,15,,,],[14,,17,14,10,,14],[17,,14,,10,,12,10],[12,,15,12,10,7,10],[12,,,,7,10,,]][s][n];l!==void 0&&this.#e(e,La(l+12),.34,.34,!0)}#e(t,e,n,s,r){let a=this.ctx.createBiquadFilter();a.type="lowpass",a.Q.value=r?3.5:1,a.frequency.setValueAtTime(Math.min(9e3,e*7),t),a.frequency.exponentialRampToValueAtTime(e*1.6,t+s),a.connect(this.#t(t,.004,.012,s,n,this.musica,r?.5:.15));let o=this.#n(t,"sawtooth",e,s+.05,a);if(r){let l=this.ctx.createOscillator(),c=this.ctx.createGain();l.frequency.value=6.2,c.gain.value=9,l.connect(c).connect(o.detune),l.start(t),l.stop(t+s+.1)}}};var rp=$n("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zjiyNMj1nJLjXlyi9FDqxCzbT5s7s/U3cpHAWbYjh2jLqDl+UbUc6EJVW33eJflH1Nya0XlZuRlN8YvNLFIVc0zcQeBU8QcaSSnF+sqSv85Z5PVjBMjHComWeQckICZES6GVi+EDmoE3UXSTjBKn4u8qsKkRCswT08uGASMJYiisKmyn//OExPcsZCo0AMMMUdUA2IxpxIfESBy2pFL1MJNQj2RAQk8ii5h2SWclFv3ythKXgtiFVhGKyCRTtqJw5zSyMvD5ny0bdHkk3lIy0D7fEng21XBVa9VrnLIOazm3mI+5wim3w6+a8fS/H03FTBpaLTFWjE1u1v2WySsYtUDKIBapZFMyU4H+l0XluVzHtWzn1lVnESyIs1JqlSXmSGK02jXsVH0DB+1UIpgzGKawhJUILxgCJDAU2QsJWSJJgw81//OExPgtXBooKNJMvWeR2jTWYDnE2JKzfMXJXxK1JdiSt5pEjLwjidJGJJydMYQJnSjbJFyj9KQ+281yKUJVRanbZx8Z5fvmO/553bdr5nbWbu8ptmMkptaZR2c8X9adJFPsy29LX12xt+zVV2OarrpHOi79/r1iWxvAnUC8Lk772Z98sNJ4r59O+gxXpEpLydZxy6olT5aiTlLjC4srTSJE2Dq1nZYUk/tVEqnHdFnzij8I4DJqBgxIuSOU4qdL//OExPUrfDYg9MJMfClElMWCotehZinH0tbNKILWxTitNBzNY46pFr1h4tg5NYVtSrJsoWzoeiRY7KOFrkVZm5i/uipVWlbKvFTfhask1ShqEmzQscokD6hY6YZzVFpJFRxIe0UKql1lCxVEiqXGsnI0qHR1kgSJhGYBQ9kgjKYVB8thitGtW4inKSqW1NkiSbJSz2YsrMrKoCaORRLLpPQ1v9xUJiplZ4VOmVmlYSc3e6LErROKSI5LPBJktf75//OExPor/Dn8CnmQ3Gz/skCmbJxaiS8siJGnU81ePlGqqnmpjSJWtVJTLbNGrBRoMmjlF6aYFAqBcAJRK4SI5VNslXh1kXRnCiRskRKBJ8atl2dE68oiaqjrmSkjtl8p8Y0pKZztRxea2mycjVU6LJAolBbWROHVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//OExP0tHDG5bGJMnVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV");var ap=$n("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");var op=$n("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");var lp=$n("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mZ/Vzdqdh6L1saSZlu873ccea3q7Z+537VyrannikcCoJU7FYl1RiRxIRgkuhFIl//OExPEp86qI7NsQfWflzlKXTZgtLalcqlUvl7KXIXXiqiFk5stIl0IqmZbw6Zl2YkuTrWtJpbG3Xn8bjfh/cb85JPqVPSTjKNTEKBeLweQIkZkI2lyBkTTECSyQWu0pmcLl+0y2ZS7IXJVVtMSSZ3nKtHcuDAvDroYUy439qgiUI+ZKKnwVpiQqSEJogiVQYyUsBRdIXqakyM0JRP2GEz1qzZjws+1q6g2+5aZxrckGG/PBSuBnE2NhuSKXJocQ//OExPwui5ZoANpNdTYGoDTHYaKqVc9Kqwc0ff89Rr68TNWSaaLKKqQI40qyTSmkViTebi4VGaYuNmva4uOtV4b6mH1c1maGGCN1Uya1jTVypDk1Q6YQzmWLFjiVcVJhpokVsVqrhnNji114lamNtpWV+GaB8tipFne9xKoRoIggGUPr3AOPGZHJlgXDKYrLIYkcM0VNaeqVQrURrcX9LxcWzqssWtNQH22LcKdPNb0QpXnwDaMtxYj1TwapIlte//OExPQsE9pU6NvQfDNCYryva05OYLDhbJBrUr3KzV7ZKrNOhxN1ZKHYscSkkivVlRQyRh2tUU6mkmr8pB11K+zX88szSbkqVcaw5oxL1RrWbYWlCwFRUVdcqyalZVVbXmRUVHEippLtAwV3HE3I/rIrL+iuWKqX/4UWFowg8wr45KgRhwEZVmUzLexCdrtZiuVYlH4IlM8EoQjZbU5MV16GTZ7yYQlJ0uXGRk8ytMoWko1AyMWkNWIoqNybSbb5//OExPYsM14oKtvQncmMVtNYl2JBVVppGu5pEjjzuc1tNnGrZnKfDUTq2cfDSMbjVVTPnKJJPUwAly8tMz+xJIFSNRmWqiREiidTzLf+qr80lTydXcjsowSS9PVa5qLV3bWsjkz3+yRw5Kc8+vJtPOVTyRJEkovSQrGFzorwrGqT5v2GVmK3Be5gUAnhiBoacCSKcy22sNu5r9P7KhQsgmGSNa6lrypp7zZo0p4haJIFBhIgWLMJoJESRpwoDKPQ//OExPgt09nsCtMMnVqqXZ2f9nepp2eL3NmnZ2Z2fN/////7VNScWUWUcacaUWYeYUWzxuVMnGnGgRZh5Zh8LRo0o4souLi4Z2dna8zXZ2+bU0acWUeYVcbNGlO8XlTTszteb/+007O1vG5Us7M///+1NGnFlHmNUOWqTEFNRTMuMTAwqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq//OExPMrVBjoos4MEaqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq");var cp=$n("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mbi+7bW2GMcTbSzXPsdFx+twv7X713wTWLFmuCYmcqLVuHENwdpZGOuIbBnj0KG7DdxUPRUdcm2MY+oKOd6OJxWtZqJr2PCIPWEeiUa4aeVj5WP1WKZmZuv/X+f/hmamaxU34pma1VclaH/6qhlLqiklISUU6yk0QgiAEdImbFJmmlYkLVxWaKoYqogsCRM5//OExGoj+6qGUEJH5AZgwCoUBKrBQYVQpfrS1ElGbVV19i+qX9XZvq9L1LCgWvTUeJc9CNELcjJkNzMdfjrkQsY59gpDlMtvW1WwXhqRhhOO2ND464QiDHf3zCzHbKQHiTJYCkNQLgEFIrpGKEBA5HJAQMhQxO9tA2kpwnMw8RRcI3K/bIQQQUEBABT3iQnosAQtKaF/FDueZMAbyuRBBAIUCcTmyBAHw+IFBguIDg0ms4ZKOCxxFIp2PKMikwLV//OExI0lclJMAnpHRApjAi+bt5qfoRwGcCbiTlSreHRsdAhNQNiWVR8FTKVRAhFhImM3jFsmNEqRidmUHYSnhfe/24NhUDEhOhRmUUPiPs4Veyvi5PB85ySp8W42s3Krbg1ULYqUlZLyeXDS6i50iIhEsT03h/mtHIxQ7jhVA4BAwRSGMKjiXSw4U79XM3nqeBK4sqNhleC7e6WFmvDKefiroAPDlb2vUSOwlNAYNoLGXjUiL0pMQYkGAqS4QBoV//OExKon6zJtnmJG/Gonhp55CIhegyhYJmW3kDaFxnF2mXsq12o7qaj5KqoixQ0KkTPpWPAqTCkVSKHHK6l1es3S29PadlJWqGdXW/zfhRLzzZ0sIlbOxoNLHHnjlJln3raFZJbqe+HStGLWKf/Co1bu/XVMQU1FMy4xMDBVVVVVVVUIHNOVuNI0lE+ckSQlQsxumSX0elQnK6RKqrVTIVLAnVseAzMMz62WFXTwXr0/UanoZ2lhJEOJnVs2ZItr//OExLsbmfpkVkjFaFWFDWV7NBeva1WoYkVX9RU1mFmKOGocVa7HKMBsMEYkVq/X/58VsVrZlFTZJHAqCKVrKZVKUpUKWY32R/Kras8yASlQyteUrcttuZuZ0lNK3XtMpUNUKrFBQobFcE/w6F+/x/gUFBRMQRmOQ6kvAhulwlEW9AohAkYOMASPUoYezh02FJkocUyFN1wM2cVymksiX0yNxGzvK/TsuE3VsMASuYr1oi6TdWet0dsSH4JnC7cX//OExPAo+5IwTnoFjSIqkmsQiEojYey0qlU6utySsajJCiIQWB0HRARsTWIRoPh8gJzxpkVBUFgeEZIbc0hIgsaQ5DkcqeiorMZf6ot/W7OUyqioqa+xiiQiIiAOGn+Kiwef4qKkuLit3irKhYWIuhIXZitMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//OExP0sOtmUAsJLUFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV");var Zh=[{dice:["\xA1Ey, cuy, we\xF3n!","\xA1Dec\xEDdete, po!"],audio:rp,dura:3.5},{dice:["\xA1Oe, causa!","\xBFC\xF3mo arreglamos, pe?"],audio:ap,dura:2.9},{dice:["\xA1Aro, aro, aro!","\xA1Este cuy sali\xF3 caro!"],audio:op,dura:2.9}],Jh=[{dice:["\xA1Ya po,","que salga el cuy!"],audio:lp,dura:2.3},{dice:["\xA1Apura, causa,","que se me enfr\xEDan","los picarones!"],audio:cp,dura:3.2}];function up(i,t){let e=String(i).normalize("NFC").replace(/[\u0000-\u001f\u007f\u200b\u200e\u200f\u202a-\u202e\u2060\u2066-\u2069\ufeff]/g," ").replace(/\s+/g," ").trim();return Array.from(e).slice(0,t).join("").trim()}var dp=i=>up(i,40),nc=i=>up(i,90);function Kh(i){let t=String(i).split(/\r?\n/).filter(e=>e.trim());return t.length===1&&(t=t[0].split(/[,;]/)),t.map(e=>dp(e.replace(/^\s*(?:[-*•·]\s*|\d{1,4}\s*[.)]\s+)/,""))).filter(Boolean).slice(0,2e3)}var fp=new Uint32Array(64),pp=new Uint32Array(8);{let i=2;for(let t=0;t<64;i++){let e=!0;for(let n=2;n*n<=i;n++)if(i%n===0){e=!1;break}e&&(t<8&&(pp[t]=Math.sqrt(i)%1*4294967296),fp[t++]=Math.cbrt(i)%1*4294967296)}}var fi=(i,t)=>i>>>t|i<<32-t;function Da(i){let t=typeof i=="string"?new TextEncoder().encode(i):i,e=t.length+9+63>>6<<6,n=new Uint8Array(e);n.set(t),n[t.length]=128;let s=new DataView(n.buffer);s.setUint32(e-8,Math.floor(t.length/536870912)),s.setUint32(e-4,t.length<<3>>>0);let r=Uint32Array.from(pp),a=new Uint32Array(64);for(let o=0;o<e;o+=64){for(let m=0;m<16;m++)a[m]=s.getUint32(o+m*4);for(let m=16;m<64;m++){let g=a[m-15],v=a[m-2];a[m]=a[m-16]+a[m-7]+(fi(g,7)^fi(g,18)^g>>>3)+(fi(v,17)^fi(v,19)^v>>>10)}let[l,c,h,d,u,f,p,_]=r;for(let m=0;m<64;m++){let g=_+(fi(u,6)^fi(u,11)^fi(u,25))+(u&f^~u&p)+fp[m]+a[m]|0,v=(fi(l,2)^fi(l,13)^fi(l,22))+(l&c^l&h^c&h)|0;_=p,p=f,f=u,u=d+g|0,d=h,h=c,c=l,l=g+v|0}r[0]+=l,r[1]+=c,r[2]+=h,r[3]+=d,r[4]+=u,r[5]+=f,r[6]+=p,r[7]+=_}return Array.from(r,o=>o.toString(16).padStart(8,"0")).join("")}var jh=(i,t)=>Da([i,...t].join(`
`));function Qh(i,t,e){return Number(BigInt("0x"+Da(`${i}:${t}`))%BigInt(e))}function ic(i,t,e=12){let n=[],s=0,r=i;do{let a=r-s,o=Math.min(e,a),l=Array.from({length:o},(h,d)=>[s+Math.floor(a*d/o),s+Math.floor(a*(d+1)/o)]),c=l.findIndex(([h,d])=>t>=h&&t<d);n.push({grupos:l,elegida:c}),[s,r]=l[c]}while(r-s>1);return n}function mp(i){let t=Da(i),e=parseInt(t.slice(0,8),16)|0,n=parseInt(t.slice(8,16),16)|0,s=parseInt(t.slice(16,24),16)|0,r=parseInt(t.slice(24,32),16)|0;return()=>{let a=(e+n|0)+r|0;return r=r+1|0,e=n^n>>>9,n=s+(s<<3)|0,s=s<<21|s>>>11,s=s+a|0,(a>>>0)/4294967296}}var hp=i=>{let t="";for(let e=0;e<i.length;e+=8192)t+=String.fromCharCode(...i.subarray(e,e+8192));return btoa(t).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")},iM=i=>Uint8Array.from(atob(i.replace(/-/g,"+").replace(/_/g,"/")),t=>t.charCodeAt(0));async function gp(i,t){let e=new Blob([i]).stream().pipeThrough(t);return new Uint8Array(await new Response(e).arrayBuffer())}async function _p({pregunta:i,nombres:t,ronda:e}){let n=new TextEncoder().encode(JSON.stringify([e,i,t]));return n.length>400&&typeof CompressionStream=="function"?"c"+hp(await gp(n,new CompressionStream("deflate-raw"))):"s"+hp(n)}async function xp(i){let t=iM(i.slice(1));if(i[0]==="c")t=await gp(t,new DecompressionStream("deflate-raw"));else if(i[0]!=="s")throw new Error("Enlace desconocido");let[e,n,s]=JSON.parse(new TextDecoder("utf-8",{fatal:!0}).decode(t));if(!Number.isSafeInteger(e)||e<1||!Array.isArray(s))throw new Error("Enlace incompleto");let r=s.slice(0,2e3).map(dp).filter(Boolean);if(r.length<2)throw new Error("Enlace sin nombres");return{ronda:e,pregunta:nc(n??""),nombres:r}}var yp="52db9ba70e0cc0f6eaf7803dd07447a1f5477735fd3f661792ba94600c84e971",Mp=3,bp=1692803367,Qi=["https://api.drand.sh","https://drand.cloudflare.com","https://api2.drand.sh"],Pi=i=>(bp+(i-1)*Mp)*1e3,Sp=i=>Math.max(1,Math.ceil((i/1e3-bp)/Mp)+1),tu=(i,t=Qi[0])=>`${t}/${yp}/public/${i}`,sM=i=>Uint8Array.from(i.match(/../g)??[],t=>parseInt(t,16));function rM(i,t){if(!(i&&Number.isSafeInteger(i.round)&&(t===void 0||i.round===t)&&/^[0-9a-f]{64}$/.test(i.randomness)&&/^[0-9a-f]{96}$/.test(i.signature)&&Da(sM(i.signature))===i.randomness))throw new Error("La fuente p\xFAblica devolvi\xF3 un n\xFAmero que no cuadra");return{ronda:i.round,numero:i.randomness,firma:i.signature}}async function xr(i,t){let e=i==="latest"?`${t}/${yp}/public/latest`:tu(i,t),n=await fetch(e,{signal:AbortSignal.timeout(6e3),cache:i==="latest"?"no-store":"default"});if(!n.ok)throw new Error(`HTTP ${n.status}`);return rM(await n.json(),i==="latest"?void 0:i)}var Ep=0,vr=()=>Date.now()+Ep;async function eu(){let i=await Promise.any(Qi.slice(0,2).map(e=>xr("latest",e))),t=Pi(i.ronda)+1500;return Ep=Math.abs(t-Date.now())>4500?t-Date.now():0,i}var vp=i=>new Promise(t=>setTimeout(t,i));async function Tp(i,{cancelado:t=()=>!1,margen:e=4e4}={}){for(let n=0;!t();n++){let s=Pi(i)-vr();if(s>0){await vp(Math.min(s+250,1e3)),n=-1;continue}try{return await xr(i,Qi[n%Qi.length])}catch(r){if(s<-e)throw r;await vp(600)}}throw new Error("Cancelado")}var aM=9e3,nu=3,Ip=3,Et=i=>document.getElementById(i),ts=i=>new Promise(t=>setTimeout(t,i)),sc=(...i)=>i[Math.floor(Math.random()*i.length)],Di=(i,t,e)=>`${i.toLocaleString("es-PE")} ${i===1?t:e}`,iu=i=>new Date(i).toLocaleTimeString("es-PE",{hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:!1}),su=i=>new Date(i).toLocaleDateString("es-PE",{weekday:"long",day:"numeric",month:"long"}).replace(",","");function Oe(i,t={},...e){let n=document.createElement(i);for(let[s,r]of Object.entries(t))r!==void 0&&r!==!1&&n.setAttribute(s,r===!0?"":r);return n.append(...e),n}var $t=new ec,pe=null,Pp=Promise.resolve(),Pt=null,qn="cargando",bn=0,ln={alfalfas:[],gritos:0,enEtapa:0,gritosEtapa:0},ac=!1,Ap={afuera:0,espera:0},Ve=0,Lp=null,Rs=new Map,wp=matchMedia("(min-width: 900px) and (min-height: 520px)"),oM=matchMedia("(max-height: 519px) and (min-width: 620px)");function yr(){if(!pe)return;let i=Et("hoja").getBoundingClientRect(),t=Et("cartel").getBoundingClientRect(),e={arriba:0,abajo:0,izquierda:0,derecha:0};pe.bajo=!wp.matches,wp.matches?e.izquierda=Et("capa").getBoundingClientRect().right+10:oM.matches?(e.derecha=i.width,e.arriba=Math.min(t.bottom,innerHeight*.4)*.7):(e.abajo=Math.max(0,innerHeight-i.top),e.arriba=Math.min(t.bottom,innerHeight*.34)*(qn==="inicio"?.8:.92)),Object.assign(pe.margen,e),document.body.style.setProperty("--abajo",e.abajo+"px"),document.body.style.setProperty("--lado",e.izquierda-e.derecha+"px")}function Li(i){qn=i,document.body.dataset.fase=i,yr()}function Ze(i,t){let e=Et("relato");e.textContent!==i&&(e.textContent=i,e.style.setProperty("--tinta",t??"var(--amarillo)"))}var Rp;function es(i,t=1900){let e=Et("aviso");e.textContent=i,e.hidden=!1,clearTimeout(Rp),Rp=setTimeout(()=>{e.hidden=!0},t)}var lc=i=>i>12?ic(i,0)[0].grupos:Array.from({length:i},(t,e)=>[e,e+1]),cc=(i,t)=>i.map(([e,n])=>n-e===1?{texto:t[e]}:{texto:`${e+1} al ${n}`,nota:Di(n-e,"nombre","nombres")}),Dp=()=>Kh(Et("nombres").value),Na=0;function Mr(){let i=Dp(),t=i.length,e=Et("nombres-ayuda");e.classList.remove("error");let n=t>12?ic(t,0).length:1;e.textContent=t>12?`${Di(t,"nombre","nombres")}. El cuy elegir\xE1 en ${n} vueltas.`:t>1?`${Di(t,"nombre","nombres")}, uno por l\xEDnea.`:"Un nombre por l\xEDnea. Escribe al menos dos.",pe&&qn==="inicio"&&(t?pe.ponerCasas(cc(lc(t),i)):pe.guardarCasas(),t>Na&&t<=12&&(pe.mirarCasa(t-1),Na&&$t.madera(.16,300))),Na=t}function ru(){let{grupos:i}=Pt.rondas?Pt.rondas[bn]:{grupos:lc(Pt.nombres.length)};Et("fichas").replaceChildren(...cc(i,Pt.nombres).map(({texto:t},e)=>{let n=Oe("button",{type:"button",style:`--tinta:${Rn[e%6]}`},t);return n.addEventListener("click",()=>Np(e)),n})),br()}function br(){let i=ln.enEtapa>=nu,t=nu-ln.enEtapa;Et("sobornos-titulo").textContent=i?"El cuy ya est\xE1 lleno":ln.enEtapa?`Te ${t===1?"queda":"quedan"} ${Di(t,"alfalfa","alfalfas")}`:"Sob\xF3rnalo con alfalfa";for(let n of Et("fichas").children)n.disabled=i;let e=ln.gritosEtapa>=Ip;Et("gritar").textContent=e?"Sin voz":"\xA1Gr\xEDtale!",Et("gritar").disabled=e||ac}var lM=i=>{let[t,e]=Pt.rondas[bn].grupos[i];return e-t===1?Pt.nombres[t]:`los del ${t+1} al ${e}`};function Np(i){if(!["espera","numero","juego"].includes(qn)||Et("sobornos").hidden)return;if(ln.enEtapa>=nu)return es("El cuy ya est\xE1 lleno");if(!pe?.ofrecer(i))return es("Tarde: el cuy ya decidi\xF3");let[t,e]=(Pt.rondas?.[bn].grupos??lc(Pt.nombres.length))[i];ln.enEtapa++,ln.alfalfas.push([t,e]),qn==="espera"&&ln.enEtapa===1&&es("Alfalfa lista. Suerte con eso."),br()}function cM(){if(ac||ln.gritosEtapa>=Ip)return;let i=qn==="juego";if(i&&!pe?.paseo?.gritar())return es("Tarde: el cuy ya decidi\xF3");i&&(ln.gritos++,ln.gritosEtapa++);let t=i?Zh[Ap.afuera++%Zh.length]:Jh[Ap.espera++%Jh.length],e=t.dura*1e3;$t.grito(t),es(t.dice.map(n=>n.replaceAll(" ","\xA0")).join(" "),e),pe?.alborotar(),ac=!0,br(),setTimeout(()=>{ac=!1,br()},e)}function Fp(){let{alfalfas:i,gritos:t}=ln,e=Pt.ganador;if(!i.length&&!t)return"Nadie intent\xF3 sobornarlo.";let n=[];i.length&&n.push(`se comi\xF3 ${Di(i.length,"alfalfa","alfalfas")}`),t&&n.push(`aguant\xF3 ${Di(t,"grito","gritos")}`);let s=`El cuy ${n.join(" y ")}. Su decisi\xF3n no cambi\xF3.`;return i.some(([r,a])=>e>=r&&e<a)?`${s} Hubo alfalfa a favor de ${Pt.nombres[e]}, pero fue coincidencia: compru\xE9balo en el acta.`:s}function hM(i){let t=i.casa!==void 0&&Pt?.rondas?lM(i.casa):"",e=i.casa!==void 0?Rn[i.casa%6]:void 0;switch(i.que){case"golpe":$t.golpe();break;case"empuja":$t.madera(.2,190),Math.random()<.4&&$t.cuic(1,.07);break;case"levanta":$t.alzar(),Ze("\xA1Sali\xF3 el cuy!");break;case"mira":$t.olfatear(4),Ze("Est\xE1 mirando el ambiente\u2026");break;case"va":Ze(sc(`Va para donde ${t}\u2026`,`Camina hacia ${t}\u2026`),e);break;case"pasa":Ze(`Pas\xF3 de largo donde ${t}.`,e),$t.publico("a",.09,.6);break;case"huele":Ze(`Est\xE1 oliendo la casita de ${t}.`,e),$t.olfatear(7);break;case"asoma":Ze(`\xA1Se asoma donde ${t}!`,e),$t.publico("o",.17,1.1);break;case"seva":Ze(sc(`Mmm\u2026 no. ${t} no le convence.`,`Se va. ${t} tendr\xE1 que esperar.`,`No era donde ${t}.`),e),$t.publico("a",.12,.8);break;case"duda":Ze("Est\xE1 dudando\u2026"),$t.olfatear(8);break;case"huelealfalfa":Ze(`\xA1Oli\xF3 la alfalfa de ${t}!`,e),$t.cuic(2,.16);break;case"come":Ze(`Se est\xE1 comiendo el soborno de ${t}.`,e);break;case"desprecio":Ze(sc("Gracias por la alfalfa. El cuy no se vende.","Se la comi\xF3 toda. Su decisi\xF3n no cambi\xF3.","Buen intento. Igual decide \xE9l.")),$t.cuic(1,.12,.72);break;case"susto":Ze(sc("\xA1No le grites! Igual no cambia de opini\xF3n.","Se asust\xF3, pero no se vende.")),$t.cuic(1,.22,1.35);break;case"decide":Ze("\xA1Ya decidi\xF3!"),$t.cuic(3,.2);break;case"entra":Ze(`\xA1Se meti\xF3 donde ${t}!`,e),$t.madera(.5,170);break;case"dentro":if(Pt.rondas.length-1>bn){$t.publico("o",.17,.9);break}$t.platillo(),$t.fanfarria(),$t.aplausos(3.4),$t.publico("e",.17,1.5),$t.ambientar("fiesta");break;case"asomaganador":$t.cuic(3,.17);break;case"festeja":$t.cuic(4,.15,1.1),$t.aplausos(2);break;case"caealfalfa":$t.caerPasto();break;case"cae":$t.paso(.14);break}Rs.get(i.que)?.()}var uM=i=>new Promise(t=>Rs.set(i,()=>{Rs.delete(i),t()}));async function Op(i,t,e){let n=jh(i,t);return{pregunta:i,nombres:t,ronda:e,huella:n,enlace:await _p({pregunta:i,nombres:t,ronda:e})}}function Bp(i){Pt.numero=i.numero,Pt.ganador=Qh(i.numero,Pt.huella,Pt.nombres.length),Pt.rondas=ic(Pt.nombres.length,Pt.ganador)}async function oc(i=Dp(),t=nc(Et("pregunta").value),e){let n=Et("cerrar");if(i.length<2){let r=Et("nombres-ayuda");r.textContent="Escribe al menos dos nombres para que el cuy tenga de d\xF3nde elegir.",r.classList.add("error"),Et("nombres").focus();return}n.setAttribute("aria-busy","true");let s=++Ve;try{await eu(),Pt=await Op(t,i,Sp(e??vr()+aM))}catch{s===Ve&&au("No hay conexi\xF3n con la fuente del n\xFAmero p\xFAblico. Sin ella, el sorteo no se podr\xEDa comprobar.",()=>oc(i,t,e));return}finally{n.removeAttribute("aria-busy")}s===Ve&&(history.replaceState(null,"","#"+Pt.enlace),lu())}function au(i,t){Et("problema-texto").textContent=i,Lp=t,$t.ambientar("callada"),Li("problema")}function ou(){bn=0,ln={alfalfas:[],gritos:0,enEtapa:0,gritosEtapa:0}}function hc(i=qn){if(pe){if(i==="inicio"||!Pt)return Na=0,Mr();i==="llegada"&&pe.volverAlInicio(),pe.ponerCasas(cc(Pt.rondas?.[0].grupos??lc(Pt.nombres.length),Pt.nombres),{enFila:.06}),(i==="espera"||i==="numero")&&pe.taparCuy()}}async function lu(){let i=++Ve,t=Pi(Pt.ronda);ou(),delete Pt.numero,delete Pt.rondas,hc("espera"),Et("espera-pregunta").textContent=Pt.pregunta||"El cuy decide",ru(),Li("espera"),$t.ambientar("suspenso");let e=null,n=!1,s=()=>{if(i!==Ve||qn!=="espera")return;let a=t-vr(),o=Math.max(0,Math.ceil(a/1e3)),l=o>60,c=Et("cuenta-numero");if(o!==e){let h=e;e=o;let d=Math.floor(o/86400),u=f=>String(f).padStart(2,"0");c.textContent=l?`${d?d+" d ":""}${u(Math.floor(o/3600)%24)}:${u(Math.floor(o/60)%60)}:${u(o%60)}`:String(o),c.classList.toggle("larga",l),Et("cuenta-antes").textContent=l?"El cuy sale en":o?"El n\xFAmero que decide sale en":"Leyendo el n\xFAmero\u2026",(Et("sobornos").hidden!==l||h===null)&&(Et("sobornos").hidden=l,Et("espera-botones").hidden=!l&&o<30,Et("espera-nota").textContent=l?`El cuy sale el ${su(t)} a las ${iu(t).slice(0,5)}. Comparte el enlace antes de esa hora: todos lo ver\xE1n elegir a la vez.`:"Ya nadie puede cambiarla, y el n\xFAmero que decide todav\xEDa no existe.",yr()),o&&o<=10&&h!==null&&$t.tic(o<=3)}!n&&a<3200&&a>1200&&(n=!0,$t.redoble(a/1e3)),a>-6e4&&setTimeout(s,120)};s();let r;try{r=await Tp(Pt.ronda,{cancelado:()=>i!==Ve})}catch{i===Ve&&au("El n\xFAmero ya sali\xF3, pero no pude leerlo. Revisa tu conexi\xF3n: la lista sigue cerrada y el resultado ser\xE1 el mismo.",lu);return}i===Ve&&(Bp(r),$t.platillo(.2),zp(i))}async function zp(i){if(Et("sobornos").hidden=!1,Ze(`Sali\xF3 el n\xFAmero ${Pt.numero.slice(0,8)}\u2026`),Li("numero"),br(),await ts(1900),i===Ve&&Ze("Ya est\xE1 decidido. Solo falta que el cuy lo cuente."),await Promise.all([ts(1700),Promise.race([Pp,ts(15e3)])]),i===Ve){for(bn=0;bn<Pt.rondas.length&&pe;bn++){let{grupos:t,elegida:e}=Pt.rondas[bn],n=bn===Pt.rondas.length-1;if(bn){let r=t.at(-1)[1]-t[0][0];if(Ze(`Quedan ${Di(r,"nombre","nombres")}. \xA1Otra vez al caj\xF3n!`),ln.enEtapa=ln.gritosEtapa=0,Li("numero"),ru(),pe.guardarCasas(),pe.taparCuy({escondido:!0}),await ts(650),i!==Ve||(pe.ponerCasas(cc(t,Pt.nombres),{enFila:.06}),await ts(2200),i!==Ve))return}Li("juego"),br();let s=uM(n?"asomaganador":"dentro");if(pe.soltar(new Ql({casas:t.length,elegida:e,azar:mp(`${Pt.numero}:${Pt.huella}:${bn}`),breve:!n})),await s,i!==Ve||(n||await ts(900),i!==Ve))return}bn=Pt.rondas.length-1,fM()}}function dM(i,t){Et(i).textContent=t,Et(i).classList.toggle("largo",t.length>12)}function fM(){let i=Pt.nombres[Pt.ganador];Et("elegido-pregunta").textContent=Pt.pregunta||"El cuy eligi\xF3 a",dM("elegido-nombre",i),Et("elegido-nombre").style.setProperty("--tinta",Rn[Pt.rondas.at(-1).elegida%6]),Et("final-nota").textContent=Fp(),Et("otro").disabled=Pt.nombres.filter(t=>t!==i).length<2,Li("final"),Et("elegido-nombre").focus({preventScroll:!0})}function Cp(){let i=++Ve;ou(),Rs.clear(),hc("numero"),$t.ambientar("suspenso"),ru(),zp(i)}function pM(){let i=Pt.nombres[Pt.ganador];oc(Pt.nombres.filter(t=>t!==i),Pt.pregunta)}function mM(){Ve++,Rs.clear(),Pt=null,history.replaceState(null,"",location.pathname+location.search),Li("inicio"),$t.ambientar("feria"),pe?.volverAlInicio(),Na=0,Mr()}async function gM(){let i=location.href.split("#")[0]+"#"+Pt.enlace,t=`${Pt.pregunta||"Un sorteo"} El cuy insobornable decide.`;if(navigator.share&&matchMedia("(pointer: coarse)").matches){try{await navigator.share({title:"El cuy insobornable",text:t,url:i})}catch{}return}try{await navigator.clipboard.writeText(i),es("Enlace copiado")}catch{prompt("Copia el enlace:",i)}}function _M(){let i=document.createElement("div");return i.className="pata",i.innerHTML='<svg viewBox="0 0 120 120" role="img" aria-label="Firmado con la pata"><circle cx="60" cy="60" r="56" fill="none" stroke="currentColor" stroke-width="4"/><circle cx="60" cy="60" r="49" fill="none" stroke="currentColor" stroke-width="1.5"/><path id="curva" d="M60 60m-38 0a38 38 0 1 1 76 0" fill="none"/><text font-family="Ranchers" font-size="15" fill="currentColor" letter-spacing="1"><textPath href="#curva" startOffset="50%" text-anchor="middle">NO SE VENDE</textPath></text><g fill="currentColor"><ellipse cx="60" cy="80" rx="15" ry="12"/><ellipse cx="41" cy="63" rx="5.5" ry="9" transform="rotate(-28 41 63)"/><ellipse cx="53.5" cy="55" rx="5.5" ry="10" transform="rotate(-8 53.5 55)"/><ellipse cx="66.5" cy="55" rx="5.5" ry="10" transform="rotate(8 66.5 55)"/><ellipse cx="79" cy="63" rx="5.5" ry="9" transform="rotate(28 79 63)"/></g></svg>',i}function xM(){let{pregunta:i,nombres:t,ronda:e,huella:n,numero:s,ganador:r,rondas:a}=Pt,o=s!==void 0,l=Et("acta-cuerpo"),c=(u,...f)=>Oe("div",{},Oe("dt",{},u),Oe("dd",{},...f));l.replaceChildren(),i&&l.append(Oe("p",{},Oe("strong",{},i))),o?l.append(_M(),Oe("p",{class:"acta-elegido"},t[r]),Oe("p",{},`Es el nombre ${r+1} de ${t.length.toLocaleString("es-PE")}.`)):l.append(Oe("p",{},"La lista est\xE1 cerrada. El n\xFAmero que decide todav\xEDa no sale."));let h=Oe("dl",{},c("Huella de la lista",Oe("span",{class:"numero"},n)),c(o?"N\xFAmero p\xFAblico":"Hora del n\xFAmero p\xFAblico",o?Oe("span",{class:"numero"},s):"",o?Oe("br"):"",`Ronda ${e.toLocaleString("es-PE")}, ${o?"publicada el":"sale el"} ${su(Pi(e))} a las ${iu(Pi(e))}. `,o?Oe("a",{href:tu(e),target:"_blank",rel:"noopener"},"Verlo en la fuente"):""));o&&(h.append(c("La cuenta",`El SHA-256 del n\xFAmero y la huella, dividido entre ${t.length}, deja un resto de ${r}. Como la cuenta empieza en cero, sale la posici\xF3n ${r+1}.`)),a&&qn==="final"&&h.append(c("Intentos de soborno",Fp()))),l.append(h);let d=Oe("ol",{class:"lista",tabindex:"0","aria-label":"Lista cerrada"},...t.map((u,f)=>Oe("li",{class:o&&f===r?"gana":void 0},u)));if(l.append(Oe("dl",{},c(`Lista cerrada, ${Di(t.length,"nombre","nombres")}`,d))),o){let u=Oe("button",{type:"button",class:"comprobar"},"Repetir la cuenta ahora"),f=Oe("ul",{class:"pruebas",role:"status"});u.addEventListener("click",()=>vM(u,f)),l.append(u,f)}Et("acta").open||Et("acta").showModal(),l.scrollTop=0}async function vM(i,t){i.disabled=!0,i.textContent="Contando\u2026";let{pregunta:e,nombres:n,ronda:s,huella:r,numero:a,ganador:o}=Pt,l=(d,u)=>t.append(Oe("li",{class:d?void 0:"mal"},u));t.replaceChildren(),l(jh(e,n)===r,"La huella corresponde a esta lista.");let h=(await Promise.allSettled(Qi.slice(0,2).map(d=>xr(s,d)))).filter(d=>d.status==="fulfilled");if(!h.length)l(!1,"No pude leer la fuente p\xFAblica. Revisa tu conexi\xF3n e int\xE9ntalo de nuevo.");else{let d=h.every(f=>f.value.numero===a);l(d,d?h.length>1?"Dos copias distintas de la fuente p\xFAblica dan el mismo n\xFAmero.":"La fuente p\xFAblica da el mismo n\xFAmero.":"La fuente p\xFAblica da otro n\xFAmero.");let u=Qh(h[0].value.numero,r,n.length);l(u===o,`La cuenta da la posici\xF3n ${u+1}: ${n[u]}.`)}i.disabled=!1,i.textContent="Repetir la cuenta otra vez",t.scrollIntoView({block:"nearest"})}async function cu(){let i=location.hash.slice(1);if(!i)return!1;if(i.includes("=")){let n=new URLSearchParams(i);return n.has("p")&&(Et("pregunta").value=nc(n.get("p"))),n.has("n")&&(Et("nombres").value=Kh(n.get("n").replaceAll("|",`
`)).join(`
`)),!1}let t;try{t=await xp(i)}catch{return es("Ese enlace est\xE1 incompleto"),!1}let e=++Ve;if(Rs.clear(),Pt=await Op(t.pregunta,t.nombres,t.ronda),await eu().catch(()=>{}),e!==Ve)return!0;if(Pi(Pt.ronda)>vr()-1e3)return lu(),!0;ou();try{Bp(await xr(Pt.ronda,Qi[0]).catch(()=>xr(Pt.ronda,Qi[1])))}catch{return au("No pude leer el n\xFAmero p\xFAblico de este sorteo. Revisa tu conexi\xF3n.",cu),!0}return e!==Ve||(hc("llegada"),Et("llegada-pregunta").textContent=Pt.pregunta||"El cuy ya decidi\xF3",Et("llegada-nota").textContent=`${Di(Pt.nombres.length,"nombre","nombres")}, ${su(Pi(Pt.ronda))} a las ${iu(Pi(Pt.ronda)).slice(0,5)}. El resultado ya no cambia: mira c\xF3mo lo eligi\xF3 el cuy.`,Li("llegada")),!0}function yM(){Et("formulario").addEventListener("submit",n=>{if(n.preventDefault(),$t.despertar(),document.activeElement?.blur(),Et("programa").hidden)return oc();let s=new Date(Et("hora").value).getTime();if(!(s>vr()+3e4)){es("Elige una hora que todav\xEDa no pase"),Et("hora").focus();return}oc(void 0,void 0,s)});let i;Et("nombres").addEventListener("input",()=>{clearTimeout(i),i=setTimeout(Mr,160)}),Et("borrar").addEventListener("click",()=>{Et("nombres").value="",Mr(),Et("nombres").focus()}),Et("ideas").addEventListener("click",n=>{n.target.tagName==="BUTTON"&&(Et("pregunta").value=n.target.textContent)}),Et("programar").addEventListener("click",()=>{let n=Et("programa"),s=n.hidden;if(n.hidden=!s,Et("programar").setAttribute("aria-expanded",s),Et("programar").textContent=s?"Mejor ahora mismo":"Programar la hora",Et("cerrar").textContent=s?"Cerrar la lista y programar":"Cerrar la lista y soltar al cuy",s){let r=new Date(Math.ceil((Date.now()+3e5)/36e5)*36e5);r.setMinutes(r.getMinutes()-r.getTimezoneOffset()),Et("hora").value=r.toISOString().slice(0,16)}yr()}),Et("gritar").addEventListener("click",cM),Et("ver").addEventListener("click",()=>{$t.despertar(),Cp()}),Et("reintentar").addEventListener("click",()=>{$t.ambientar("feria"),Lp?.()}),document.addEventListener("click",n=>{let s=n.target.closest("[data-accion]")?.dataset.accion;({compartir:gM,repetir:Cp,nuevo:mM,otro:pM,acta:xM})[s]?.();let r=n.target.closest("[data-abre]")?.dataset.abre;r&&Et(r).showModal(),n.target.tagName==="DIALOG"&&n.target.close()}),Et("sonido").addEventListener("click",()=>Et("sonido").setAttribute("aria-pressed",$t.alternar()));let t=()=>$t.despertar();addEventListener("pointerdown",t,{once:!0}),addEventListener("keydown",t,{once:!0}),document.addEventListener("visibilitychange",()=>$t.pausar(document.hidden)),addEventListener("hashchange",()=>cu().then(n=>{!n&&qn==="inicio"&&Mr()})),Et("lienzo").addEventListener("click",n=>{let s=pe?.tocar(n.clientX,n.clientY);s?.que==="cuy"?($t.cuic(2,.18,1.1),pe.sobresaltar()):s?.que==="casa"&&(["espera","numero","juego"].includes(qn)?Np(s.casa):(pe.casitas[s.casa].brinco=1,$t.madera(.25,240)))}),addEventListener("resize",yr);let e=new ResizeObserver(yr);e.observe(Et("hoja")),e.observe(Et("cartel"))}function MM(){let i=performance.now(),t=0,e=0,n=0,s=0,r=-1,a=o=>{if(!pe)return;let l=(o-i)/1e3;i=o,pe.actualizar(Math.min(.05,l)),pe.pintar();let c=pe.paseo;if(c){let h=Math.floor(pe.cuy.paso*2);h!==n&&(n=h,Math.abs(c.vel)>.25&&$t.paso(.03+Math.min(.05,Math.abs(c.vel)*.02))),c.pose.mascado&&(s-=l)<0&&(s=.21,$t.morder())}if(l<1.2&&(t+=l,e++),t>1.5){let h=t/e;t=e=0,r=r<0||h>.036?r+1:0,(r>1||r>0&&h>.08)&&(pe.aliviar(h),r=0)}requestAnimationFrame(a)};requestAnimationFrame(a)}async function bM(){try{await Promise.race([document.fonts.load(`40px ${vn}`),ts(3e3)]),await Promise.race([new Promise(t=>requestAnimationFrame(()=>requestAnimationFrame(()=>setTimeout(t,60)))),ts(500)]);let i=new tc(Et("lienzo"),{movil:matchMedia("(pointer: coarse)").matches||innerWidth<760,quieto:matchMedia("(prefers-reduced-motion: reduce)").matches});Et("lienzo").addEventListener("webglcontextlost",t=>{t.preventDefault(),Up();for(let e of[...Rs.values()])e()}),await i.preparar(),i.alEvento=hM,pe=i,yr(),hc(),MM(),document.body.classList.add("con3d")}catch(i){console.warn("Sin 3D:",i),Up()}}function Up(){pe=null,document.body.classList.remove("con3d"),document.body.classList.add("sin3d"),Et("montando").textContent="Este navegador no puede mostrar la feria en 3D. El sorteo funciona igual."}async function SM(){yM(),Pp=bM(),await cu()||(Li("inicio"),Mr())}SM();})();
/*! For license information please see app.js.LEGAL.txt */
