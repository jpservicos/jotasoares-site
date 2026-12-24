(()=>{var Gf=0,Ph=1,Hf=2;var Ba=1,Wf=2,Fr=3,Fs=0,Zn=1,bn=2,Ks=0,Or=1,fs=2,Ih=3,Lh=4,Pl=5;var js=100,Xf=101,qf=102,Yf=103,Zf=104,Jf=200,Il=201,$f=202,Ll=203,Dh=204,Nh=205,Kf=206,jf=207,Qf=208,td=209,ed=210,nd=211,id=212,sd=213,rd=214,Xo=0,qo=1,Yo=2,Sr=3,Zo=4,Jo=5,$o=6,Ko=7,Uh=0,ad=1,od=2,Yi=0,Fh=1,Oh=2,Bh=3,zh=4,kh=5,Vh=6,za=7;var Gh=300,ds=301,Os=302,ka=303,Va=304,Cs=1e3,gi=1001,br=1002,hn=1003,Dl=1004;var Hh=1005;var An=1006,ld=1007;var Ni=1008;var ti=1009,Wh=1010,Xh=1011,Br=1012,Nl=1013,Ui=1014,yi=1015,ci=1016,Ul=1017,Fl=1018,Qs=1020,qh=35902,Yh=35899,Zh=1021,Jh=1022,Fi=1023,Vi=1026,Zi=1027,$h=1028,Ol=1029,Bs=1030,Bl=1031;var zl=1033,Ga=33776,Ha=33777,Wa=33778,Xa=33779,kl=35840,Vl=35841,Gl=35842,Hl=35843,Wl=36196,Xl=37492,ql=37496,Yl=37488,Zl=37489,qa=37490,Jl=37491,$l=37808,Kl=37809,jl=37810,Ql=37811,tc=37812,ec=37813,nc=37814,ic=37815,sc=37816,rc=37817,ac=37818,oc=37819,lc=37820,cc=37821,hc=36492,uc=36494,fc=36495,dc=36283,pc=36284,Ya=36285,mc=36286;var la=2300,jo=2301,Ho=2302,mh=2303,gh=2400,xh=2401,_h=2402;var cd=3200;var gc=0,hd=1,ps="",Xn="srgb",ca="srgb-linear",ha="linear",Fe="srgb";var Wo=7680;var ud=519,fd=512,dd=513,pd=514,Kh=515,md=516,gd=517,jh=518,Qh=519,xd=35044,zr=35048;var tu="300 es",xi=2e3,Er=2001;function Kp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var jp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(jp.Float16Array=Float16Array);function Qp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ua(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function _d(){let i=ua("canvas");return i.style.display="block",i}var Qu={},Tr=null;function eu(...i){let t="THREE."+i.shift();Tr?Tr("log",t,...i):console.log(t,...i)}function vd(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function se(...i){i=vd(i);let t="THREE."+i.shift();if(Tr)Tr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function le(...i){i=vd(i);let t="THREE."+i.shift();if(Tr)Tr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function _i(...i){let t=i.join(" ");t in Qu||(Qu[t]=!0,se(...i))}function yd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Md={[Xo]:Xo,[Yo]:$o,[Zo]:Zo,[Sr]:Jo,[qo]:qo,[$o]:Yo,[Ko]:Ko,[Jo]:Sr},Gi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},kn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Vc=Math.PI/180,Qo=180/Math.PI;function kr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(kn[i&255]+kn[i>>8&255]+kn[i>>16&255]+kn[i>>24&255]+"-"+kn[t&255]+kn[t>>8&255]+"-"+kn[t>>16&15|64]+kn[t>>24&255]+"-"+kn[e&63|128]+kn[e>>8&255]+"-"+kn[e>>16&255]+kn[e>>24&255]+kn[n&255]+kn[n>>8&255]+kn[n>>16&255]+kn[n>>24&255]).toLowerCase()}function Me(i,t,e){return Math.max(t,Math.min(e,i))}function tm(i,t){return(i%t+t)%t}function Gc(i,t,e){return(1-e)*i+e*t}function xc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function nu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function em(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=nu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function nm(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=nu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var lu=class lu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Me(this.x,t.x,e.x),this.y=Me(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Me(this.x,t,e),this.y=Me(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Me(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};lu.prototype.isVector2=!0;var Tt=lu,Hi=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[a+0],d=r[a+1],p=r[a+2],_=r[a+3];if(f!==_||l!==u||c!==d||h!==p){let x=l*u+c*d+h*p+f*_;x<0&&(u=-u,d=-d,p=-p,_=-_,x=-x);let m=1-o;if(x<.9995){let b=Math.acos(x),w=Math.sin(b);m=Math.sin(m*b)/w,o=Math.sin(o*b)/w,l=l*m+u*o,c=c*m+d*o,h=h*m+p*o,f=f*m+_*o}else{l=l*m+u*o,c=c*m+d*o,h=h*m+p*o,f=f*m+_*o;let b=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=b,c*=b,h*=b,f*=b}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],u=r[a+1],d=r[a+2],p=r[a+3];return t[e]=o*p+h*f+l*d-c*u,t[e+1]=l*p+h*u+c*f-o*d,t[e+2]=c*p+h*d+o*u-l*f,t[e+3]=h*p-o*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),u=l(n/2),d=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"YXZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"ZXY":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"ZYX":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"YZX":this._x=u*h*f+c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f-u*d*p;break;case"XZY":this._x=u*h*f-c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f+u*d*p;break;default:se("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+o+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>f){let d=2*Math.sqrt(1+n-o-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-n-f);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Me(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},cu=class cu{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(tf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(tf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Me(this.x,t.x,e.x),this.y=Me(this.y,t.y,e.y),this.z=Me(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Me(this.x,t,e),this.y=Me(this.y,t,e),this.z=Me(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Hc.copy(this).projectOnVector(t),this.sub(Hc)}reflect(t){return this.sub(Hc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Me(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};cu.prototype.isVector3=!0;var G=cu,Hc=new G,tf=new Hi,hu=class hu{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],p=n[8],_=s[0],x=s[3],m=s[6],b=s[1],w=s[4],y=s[7],R=s[2],E=s[5],g=s[8];return r[0]=a*_+o*b+l*R,r[3]=a*x+o*w+l*E,r[6]=a*m+o*y+l*g,r[1]=c*_+h*b+f*R,r[4]=c*x+h*w+f*E,r[7]=c*m+h*y+f*g,r[2]=u*_+d*b+p*R,r[5]=u*x+d*w+p*E,r[8]=u*m+d*y+p*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,u=o*l-h*r,d=c*r-a*l,p=e*f+n*u+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return t[0]=f*_,t[1]=(s*c-h*n)*_,t[2]=(o*n-s*a)*_,t[3]=u*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=d*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return _i("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Wc.makeScale(t,e)),this}rotate(t){return _i("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Wc.makeRotation(-t)),this}translate(t,e){return _i("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Wc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};hu.prototype.isMatrix3=!0;var jt=hu,Wc=new jt,ef=new jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),nf=new jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function im(){let i={enabled:!0,workingColorSpace:ca,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Fe&&(s.r=ls(s.r),s.g=ls(s.g),s.b=ls(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Fe&&(s.r=Mr(s.r),s.g=Mr(s.g),s.b=Mr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ps?ha:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ca]:{primaries:t,whitePoint:n,transfer:ha,toXYZ:ef,fromXYZ:nf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Xn},outputColorSpaceConfig:{drawingBufferColorSpace:Xn}},[Xn]:{primaries:t,whitePoint:n,transfer:Fe,toXYZ:ef,fromXYZ:nf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Xn}}}),i}var Ae=im();function ls(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Mr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var lr,tl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{lr===void 0&&(lr=ua("canvas")),lr.width=t.width,lr.height=t.height;let s=lr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=lr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ua("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ls(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ls(e[n]/255)*255):e[n]=ls(e[n]);return{data:e,width:t.width,height:t.height}}else return se("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},sm=0,wr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:sm++}),this.uuid=kr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Xc(s[a].image)):r.push(Xc(s[a]))}else r=Xc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Xc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?tl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(se("Texture: Unable to serialize Texture."),{})}var rm=0,qc=new G,Bn=class i extends Gi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=gi,s=gi,r=An,a=Ni,o=Fi,l=ti,c=i.DEFAULT_ANISOTROPY,h=ps){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:rm++}),this.uuid=kr(),this.name="",this.source=new wr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Tt(0,0),this.repeat=new Tt(1,1),this.center=new Tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(qc).x}get height(){return this.source.getSize(qc).y}get depth(){return this.source.getSize(qc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){se(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){se(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Gh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Cs:t.x=t.x-Math.floor(t.x);break;case gi:t.x=t.x<0?0:1;break;case br:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Cs:t.y=t.y-Math.floor(t.y);break;case gi:t.y=t.y<0?0:1;break;case br:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Bn.DEFAULT_IMAGE=null;Bn.DEFAULT_MAPPING=Gh;Bn.DEFAULT_ANISOTROPY=1;var uu=class uu{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Me(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],p=l[9],_=l[2],x=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-_)<.01&&Math.abs(p-x)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+_)<.1&&Math.abs(p+x)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,y=(d+1)/2,R=(m+1)/2,E=(h+u)/4,g=(f+_)/4,S=(p+x)/4;return w>y&&w>R?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=E/n,r=g/n):y>R?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=E/s,r=S/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=g/r,s=S/r),this.set(n,s,r,e),this}let b=Math.sqrt((x-p)*(x-p)+(f-_)*(f-_)+(u-h)*(u-h));return Math.abs(b)<.001&&(b=1),this.x=(x-p)/b,this.y=(f-_)/b,this.z=(u-h)/b,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Me(this.x,t.x,e.x),this.y=Me(this.y,t.y,e.y),this.z=Me(this.z,t.z,e.z),this.w=Me(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Me(this.x,t,e),this.y=Me(this.y,t,e),this.z=Me(this.z,t,e),this.w=Me(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};uu.prototype.isVector4=!0;var $e=uu,el=class extends Gi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:An,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new $e(0,0,t,e),this.scissorTest=!1,this.viewport=new $e(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Bn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:An,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new wr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fn=class extends el{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},fa=class extends Bn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var nl=class extends Bn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Cl=class Cl{constructor(t,e,n,s,r,a,o,l,c,h,f,u,d,p,_,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,f,u,d,p,_,x)}set(t,e,n,s,r,a,o,l,c,h,f,u,d,p,_,x){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=f,m[14]=u,m[3]=d,m[7]=p,m[11]=_,m[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Cl().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/cr.setFromMatrixColumn(t,0).length(),r=1/cr.setFromMatrixColumn(t,1).length(),a=1/cr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=a*h,d=a*f,p=o*h,_=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+p*c,e[5]=u-_*c,e[9]=-o*l,e[2]=_-u*c,e[6]=p+d*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,d=l*f,p=c*h,_=c*f;e[0]=u+_*o,e[4]=p*o-d,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=d*o-p,e[6]=_+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,d=l*f,p=c*h,_=c*f;e[0]=u-_*o,e[4]=-a*f,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*h,e[9]=_-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,d=a*f,p=o*h,_=o*f;e[0]=l*h,e[4]=p*c-d,e[8]=u*c+_,e[1]=l*f,e[5]=_*c+u,e[9]=d*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,d=a*c,p=o*l,_=o*c;e[0]=l*h,e[4]=_-u*f,e[8]=p*f+d,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*f+p,e[10]=u-_*f}else if(t.order==="XZY"){let u=a*l,d=a*c,p=o*l,_=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+_,e[5]=a*h,e[9]=d*f-p,e[2]=p*f-d,e[6]=o*h,e[10]=_*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(am,t,om)}lookAt(t,e,n){let s=this.elements;return si.subVectors(t,e),si.lengthSq()===0&&(si.z=1),si.normalize(),Ts.crossVectors(n,si),Ts.lengthSq()===0&&(Math.abs(n.z)===1?si.x+=1e-4:si.z+=1e-4,si.normalize(),Ts.crossVectors(n,si)),Ts.normalize(),uo.crossVectors(si,Ts),s[0]=Ts.x,s[4]=uo.x,s[8]=si.x,s[1]=Ts.y,s[5]=uo.y,s[9]=si.y,s[2]=Ts.z,s[6]=uo.z,s[10]=si.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],p=n[2],_=n[6],x=n[10],m=n[14],b=n[3],w=n[7],y=n[11],R=n[15],E=s[0],g=s[4],S=s[8],D=s[12],P=s[1],F=s[5],X=s[9],I=s[13],Y=s[2],H=s[6],Q=s[10],J=s[14],q=s[3],O=s[7],rt=s[11],yt=s[15];return r[0]=a*E+o*P+l*Y+c*q,r[4]=a*g+o*F+l*H+c*O,r[8]=a*S+o*X+l*Q+c*rt,r[12]=a*D+o*I+l*J+c*yt,r[1]=h*E+f*P+u*Y+d*q,r[5]=h*g+f*F+u*H+d*O,r[9]=h*S+f*X+u*Q+d*rt,r[13]=h*D+f*I+u*J+d*yt,r[2]=p*E+_*P+x*Y+m*q,r[6]=p*g+_*F+x*H+m*O,r[10]=p*S+_*X+x*Q+m*rt,r[14]=p*D+_*I+x*J+m*yt,r[3]=b*E+w*P+y*Y+R*q,r[7]=b*g+w*F+y*H+R*O,r[11]=b*S+w*X+y*Q+R*rt,r[15]=b*D+w*I+y*J+R*yt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],p=t[3],_=t[7],x=t[11],m=t[15],b=l*d-c*u,w=o*d-c*f,y=o*u-l*f,R=a*d-c*h,E=a*u-l*h,g=a*f-o*h;return e*(_*b-x*w+m*y)-n*(p*b-x*R+m*E)+s*(p*w-_*R+m*g)-r*(p*y-_*E+x*g)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],p=t[12],_=t[13],x=t[14],m=t[15],b=e*o-n*a,w=e*l-s*a,y=e*c-r*a,R=n*l-s*o,E=n*c-r*o,g=s*c-r*l,S=h*_-f*p,D=h*x-u*p,P=h*m-d*p,F=f*x-u*_,X=f*m-d*_,I=u*m-d*x,Y=b*I-w*X+y*F+R*P-E*D+g*S;if(Y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/Y;return t[0]=(o*I-l*X+c*F)*H,t[1]=(s*X-n*I-r*F)*H,t[2]=(_*g-x*E+m*R)*H,t[3]=(u*E-f*g-d*R)*H,t[4]=(l*P-a*I-c*D)*H,t[5]=(e*I-s*P+r*D)*H,t[6]=(x*y-p*g-m*w)*H,t[7]=(h*g-u*y+d*w)*H,t[8]=(a*X-o*P+c*S)*H,t[9]=(n*P-e*X-r*S)*H,t[10]=(p*E-_*y+m*b)*H,t[11]=(f*y-h*E-d*b)*H,t[12]=(o*D-a*F-l*S)*H,t[13]=(e*F-n*D+s*S)*H,t[14]=(_*w-p*R-x*b)*H,t[15]=(h*R-f*w+u*b)*H,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,u=r*c,d=r*h,p=r*f,_=a*h,x=a*f,m=o*f,b=l*c,w=l*h,y=l*f,R=n.x,E=n.y,g=n.z;return s[0]=(1-(_+m))*R,s[1]=(d+y)*R,s[2]=(p-w)*R,s[3]=0,s[4]=(d-y)*E,s[5]=(1-(u+m))*E,s[6]=(x+b)*E,s[7]=0,s[8]=(p+w)*g,s[9]=(x-b)*g,s[10]=(1-(u+_))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=cr.set(s[0],s[1],s[2]).length(),o=cr.set(s[4],s[5],s[6]).length(),l=cr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),wi.copy(this);let c=1/a,h=1/o,f=1/l;return wi.elements[0]*=c,wi.elements[1]*=c,wi.elements[2]*=c,wi.elements[4]*=h,wi.elements[5]*=h,wi.elements[6]*=h,wi.elements[8]*=f,wi.elements[9]*=f,wi.elements[10]*=f,e.setFromRotationMatrix(wi),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=xi,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),p,_;if(l)p=r/(a-r),_=a*r/(a-r);else if(o===xi)p=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Er)p=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=xi,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),d=-(n+s)/(n-s),p,_;if(l)p=1/(a-r),_=a/(a-r);else if(o===xi)p=-2/(a-r),_=-(a+r)/(a-r);else if(o===Er)p=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Cl.prototype.isMatrix4=!0;var Oe=Cl,cr=new G,wi=new Oe,am=new G(0,0,0),om=new G(1,1,1),Ts=new G,uo=new G,si=new G,sf=new Oe,rf=new Hi,Ii=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Me(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Me(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Me(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Me(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Me(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Me(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:se("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return sf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(sf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return rf.setFromEuler(this),this.setFromQuaternion(rf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ii.DEFAULT_ORDER="XYZ";var Ar=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},lm=0,af=new G,hr=new Hi,ns=new Oe,fo=new G,ta=new G,cm=new G,hm=new Hi,of=new G(1,0,0),lf=new G(0,1,0),cf=new G(0,0,1),hf={type:"added"},um={type:"removed"},ur={type:"childadded",child:null},Yc={type:"childremoved",child:null},Zc=!0,Jc=!0,Yn=class i extends Gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:lm++}),this.uuid=kr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new G,e=new Ii,n=new Hi,s=new G(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Oe},normalMatrix:{value:new jt}}),this.matrix=new Oe,this.matrixWorld=new Oe,this.matrixAutoUpdate=Zc,this.matrixWorldAutoUpdate=Jc,this.matrixWorldNeedsUpdate=!1,this.layers=new Ar,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return hr.setFromAxisAngle(t,e),this.quaternion.multiply(hr),this}rotateOnWorldAxis(t,e){return hr.setFromAxisAngle(t,e),this.quaternion.premultiply(hr),this}rotateX(t){return this.rotateOnAxis(of,t)}rotateY(t){return this.rotateOnAxis(lf,t)}rotateZ(t){return this.rotateOnAxis(cf,t)}translateOnAxis(t,e){return af.copy(t).applyQuaternion(this.quaternion),this.position.add(af.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(of,t)}translateY(t){return this.translateOnAxis(lf,t)}translateZ(t){return this.translateOnAxis(cf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ns.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?fo.copy(t):fo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ta.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ns.lookAt(ta,fo,this.up):ns.lookAt(fo,ta,this.up),this.quaternion.setFromRotationMatrix(ns),s&&(ns.extractRotation(s.matrixWorld),hr.setFromRotationMatrix(ns),this.quaternion.premultiply(hr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(le("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(hf),ur.child=t,this.dispatchEvent(ur),ur.child=null):le("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(um),Yc.child=t,this.dispatchEvent(Yc),Yc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ns.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ns.multiply(t.parent.matrixWorld)),t.applyMatrix4(ns),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(hf),ur.child=t,this.dispatchEvent(ur),ur.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ta,t,cm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ta,hm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return _i('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Zc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){_i('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Zc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return _i('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Jc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){_i('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Jc=t}};Yn.DEFAULT_UP=new G(0,1,0);var ai=class extends Yn{constructor(){super(),this.isGroup=!0,this.type="Group"}},fm={type:"move"},Rr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ai,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ai,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ai,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let x=e.getJointPose(_,n),m=this._getHandJoint(c,_);x!==null&&(m.matrix.fromArray(x.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=x.radius),m.visible=x!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&u>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(fm)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ai;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Sd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ai={h:0,s:0,l:0},Vs={h:0,s:0,l:0};function $c(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var re=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Xn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ae.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Ae.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ae.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Ae.workingColorSpace){if(t=tm(t,1),e=Me(e,0,1),n=Me(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=$c(a,r,t+1/3),this.g=$c(a,r,t),this.b=$c(a,r,t-1/3)}return Ae.colorSpaceToWorking(this,s),this}setStyle(t,e=Xn){function n(r){r!==void 0&&parseFloat(r)<1&&se("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:se("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);se("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Xn){let n=Sd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):se("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ls(t.r),this.g=ls(t.g),this.b=ls(t.b),this}copyLinearToSRGB(t){return this.r=Mr(t.r),this.g=Mr(t.g),this.b=Mr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Xn){return Ae.workingToColorSpace(Vn.copy(this),t),Math.round(Me(Vn.r*255,0,255))*65536+Math.round(Me(Vn.g*255,0,255))*256+Math.round(Me(Vn.b*255,0,255))}getHexString(t=Xn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ae.workingColorSpace){Ae.workingToColorSpace(Vn.copy(this),e);let n=Vn.r,s=Vn.g,r=Vn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Ae.workingColorSpace){return Ae.workingToColorSpace(Vn.copy(this),e),t.r=Vn.r,t.g=Vn.g,t.b=Vn.b,t}getStyle(t=Xn){Ae.workingToColorSpace(Vn.copy(this),t);let e=Vn.r,n=Vn.g,s=Vn.b;return t!==Xn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ai),this.setHSL(Ai.h+t,Ai.s+e,Ai.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ai),t.getHSL(Vs),Ai.s===0&&(Ai.h=Vs.h),Vs.s===0&&(Vs.h=Ai.h);let n=Gc(Ai.h,Vs.h,e),s=Gc(Ai.s,Vs.s,e),r=Gc(Ai.l,Vs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Vn=new re;re.NAMES=Sd;var cs=class extends Yn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ii,this.environmentIntensity=1,this.environmentRotation=new Ii,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ri=new G,is=new G,Kc=new G,ss=new G,fr=new G,dr=new G,uf=new G,jc=new G,Qc=new G,th=new G,eh=new $e,nh=new $e,ih=new $e,da=class i{constructor(t=new G,e=new G,n=new G){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Ri.subVectors(t,e),s.cross(Ri);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Ri.subVectors(s,e),is.subVectors(n,e),Kc.subVectors(t,e);let a=Ri.dot(Ri),o=Ri.dot(is),l=Ri.dot(Kc),c=is.dot(is),h=is.dot(Kc),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-o*h)*u,p=(a*h-o*l)*u;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ss)===null?!1:ss.x>=0&&ss.y>=0&&ss.x+ss.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,ss)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ss.x),l.addScaledVector(a,ss.y),l.addScaledVector(o,ss.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return eh.setScalar(0),nh.setScalar(0),ih.setScalar(0),eh.fromBufferAttribute(t,e),nh.fromBufferAttribute(t,n),ih.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(eh,r.x),a.addScaledVector(nh,r.y),a.addScaledVector(ih,r.z),a}static isFrontFacing(t,e,n,s){return Ri.subVectors(n,e),is.subVectors(t,e),Ri.cross(is).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ri.subVectors(this.c,this.b),is.subVectors(this.a,this.b),Ri.cross(is).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;fr.subVectors(s,n),dr.subVectors(r,n),jc.subVectors(t,n);let l=fr.dot(jc),c=dr.dot(jc);if(l<=0&&c<=0)return e.copy(n);Qc.subVectors(t,s);let h=fr.dot(Qc),f=dr.dot(Qc);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(fr,a);th.subVectors(t,r);let d=fr.dot(th),p=dr.dot(th);if(p>=0&&d<=p)return e.copy(r);let _=d*c-l*p;if(_<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(dr,o);let x=h*p-d*f;if(x<=0&&f-h>=0&&d-p>=0)return uf.subVectors(r,s),o=(f-h)/(f-h+(d-p)),e.copy(s).addScaledVector(uf,o);let m=1/(x+_+u);return a=_*m,o=u*m,e.copy(n).addScaledVector(fr,a).addScaledVector(dr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ps=class{constructor(t=new G(1/0,1/0,1/0),e=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ci.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ci.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ci.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Ci):Ci.fromBufferAttribute(r,a),Ci.applyMatrix4(t.matrixWorld),this.expandByPoint(Ci);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),po.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),po.copy(n.boundingBox)),po.applyMatrix4(t.matrixWorld),this.union(po)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Ci),Ci.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(ea),mo.subVectors(this.max,ea),pr.subVectors(t.a,ea),mr.subVectors(t.b,ea),gr.subVectors(t.c,ea),!sh(dm,pr,mr,gr,mo)))return!1;ws.subVectors(mr,pr),As.subVectors(gr,mr),Gs.subVectors(pr,gr);let e=[0,-ws.z,ws.y,0,-As.z,As.y,0,-Gs.z,Gs.y,ws.z,0,-ws.x,As.z,0,-As.x,Gs.z,0,-Gs.x,-ws.y,ws.x,0,-As.y,As.x,0,-Gs.y,Gs.x,0];return sh(e,pr,mr,gr,mo)?(go.crossVectors(ws,As),e=[go.x,go.y,go.z],sh(e,pr,mr,gr,mo)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ci).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ci).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(rs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),rs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),rs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),rs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),rs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),rs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),rs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),rs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(rs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},rs=[new G,new G,new G,new G,new G,new G,new G,new G],Ci=new G,po=new Ps,pr=new G,mr=new G,gr=new G,ws=new G,As=new G,Gs=new G,ea=new G,mo=new G,go=new G,Hs=new G,dm=[1,0,0,0,1,0,0,0,1];function sh(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Hs.fromArray(i,r);let o=s.x*Math.abs(Hs.x)+s.y*Math.abs(Hs.y)+s.z*Math.abs(Hs.z),l=t.dot(Hs),c=e.dot(Hs),h=n.dot(Hs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Mn=new G,xo=new Tt,pm=0,Sn=class extends Gi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:pm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=xd,this.updateRanges=[],this.gpuType=yi,this.version=0,this._normalizationScale=t!==void 0?nu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)xo.fromBufferAttribute(this,e),xo.applyMatrix3(t),this.setXY(e,xo.x,xo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Mn.fromBufferAttribute(this,e),Mn.applyMatrix3(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Mn.fromBufferAttribute(this,e),Mn.applyMatrix4(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Mn.fromBufferAttribute(this,e),Mn.applyNormalMatrix(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Mn.fromBufferAttribute(this,e),Mn.transformDirection(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):em(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):nm(t,this.array)}};var pa=class extends Sn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ma=class extends Sn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ne=class extends Sn{constructor(t,e,n){super(new Float32Array(t),e,n)}},mm=new Ps,na=new G,rh=new G,Is=class{constructor(t=new G,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):mm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;na.subVectors(t,this.center);let e=na.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(na,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(rh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(na.copy(t.center).add(rh)),this.expandByPoint(na.copy(t.center).sub(rh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},gm=0,mi=new Oe,ah=new Yn,xr=new G,ri=new Ps,ia=new Ps,zi=new G,_o=new G,vo=new G,an=class i extends Gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gm++}),this.uuid=kr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Kp(t)?ma:pa)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return mi.makeRotationFromQuaternion(t),this.applyMatrix4(mi),this}rotateX(t){return mi.makeRotationX(t),this.applyMatrix4(mi),this}rotateY(t){return mi.makeRotationY(t),this.applyMatrix4(mi),this}rotateZ(t){return mi.makeRotationZ(t),this.applyMatrix4(mi),this}translate(t,e,n){return mi.makeTranslation(t,e,n),this.applyMatrix4(mi),this}scale(t,e,n){return mi.makeScale(t,e,n),this.applyMatrix4(mi),this}lookAt(t){return ah.lookAt(t),ah.updateMatrix(),this.applyMatrix4(ah.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xr).negate(),this.translate(xr.x,xr.y,xr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ne(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&se("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ps);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){le("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];ri.setFromBufferAttribute(r),this.morphTargetsRelative?(_o.addVectors(this.boundingBox.min,ri.min),vo.addVectors(this.boundingBox.max,ri.max),this.boundingBox.expandByPoint(_o),this.boundingBox.expandByPoint(vo)):(this.boundingBox.expandByPoint(ri.min),this.boundingBox.expandByPoint(ri.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&le('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Is);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){le("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(t){let n=this.boundingSphere.center;if(ri.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];ia.setFromBufferAttribute(o),this.morphTargetsRelative?(_o.addVectors(ri.min,ia.min),vo.addVectors(ri.max,ia.max),ri.expandByPoint(_o),ri.expandByPoint(vo)):(ri.expandByPoint(ia.min),ri.expandByPoint(ia.max))}ri.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)zi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(zi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)zi.fromBufferAttribute(o,c),l&&(xr.fromBufferAttribute(t,c),zi.add(xr)),s=Math.max(s,n.distanceToSquared(zi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&le('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){le("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Sn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let D=0;D<n.count;D++)o[D]=new G,l[D]=new G;let h=new G,f=new G,u=new G,d=new Tt,p=new Tt,_=new Tt,x=new G,m=new G;function b(D,P,F){c[D]=c[P]=c[F]=1,h.fromBufferAttribute(n,D),f.fromBufferAttribute(n,P),u.fromBufferAttribute(n,F),d.fromBufferAttribute(r,D),p.fromBufferAttribute(r,P),_.fromBufferAttribute(r,F),f.sub(h),u.sub(h),p.sub(d),_.sub(d);let X=1/(p.x*_.y-_.x*p.y);isFinite(X)&&(x.copy(f).multiplyScalar(_.y).addScaledVector(u,-p.y).multiplyScalar(X),m.copy(u).multiplyScalar(p.x).addScaledVector(f,-_.x).multiplyScalar(X),o[D].add(x),o[P].add(x),o[F].add(x),l[D].add(m),l[P].add(m),l[F].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let D=0,P=w.length;D<P;++D){let F=w[D],X=F.start,I=F.count;for(let Y=X,H=Math.min(t.count,X+I);Y<H;Y+=3)b(t.getX(Y+0),t.getX(Y+1),t.getX(Y+2))}let y=new G,R=new G,E=new G,g=new G;function S(D){E.fromBufferAttribute(s,D),g.copy(E);let P=o[D];y.copy(P),y.sub(E.multiplyScalar(E.dot(P))).normalize(),y.lengthSq()===0&&(Math.abs(g.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(g,y).normalize()),R.crossVectors(g,P);let X=R.dot(l[D])<0?-1:1;a.setXYZW(D,y.x,y.y,y.z,X)}for(let D=0,P=n.count;D<P;++D)c[D]&&S(D);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Sn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new G,r=new G,a=new G,o=new G,l=new G,c=new G,h=new G,f=new G;if(t)for(let u=0,d=t.count;u<d;u+=3){let p=t.getX(u+0),_=t.getX(u+1),x=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,x),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,x),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(x,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)zi.fromBufferAttribute(t,e),zi.normalize(),t.setXYZ(e,zi.x,zi.y,zi.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),d=0,p=0;for(let _=0,x=l.length;_<x;_++){o.isInterleavedBufferAttribute?d=l[_]*o.data.stride+o.offset:d=l[_]*h;for(let m=0;m<h;m++)u[p++]=c[d++]}return new Sn(u,h,f)}if(this.index===null)return se("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=t(u,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var oh=new G,xm=new G,_m=new jt,Pi=class{constructor(t=new G(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=oh.subVectors(n,e).cross(xm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(oh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||_m.getNormalMatrix(t),s=this.coplanarPoint(oh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},vm=0,Wi=class extends Gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vm++}),this.uuid=kr(),this.name="",this.type="Material",this.blending=Or,this.side=Fs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Dh,this.blendDst=Nh,this.blendEquation=js,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new re(0,0,0),this.blendAlpha=0,this.depthFunc=Sr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ud,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wo,this.stencilZFail=Wo,this.stencilZPass=Wo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){se(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){se(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new re().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Pi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Tt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Tt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var as=new G,lh=new G,yo=new G,Mo=new G,qs=class{constructor(t=new G,e=new G(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,as)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=as.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(as.copy(this.origin).addScaledVector(this.direction,e),as.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){lh.copy(t).add(e).multiplyScalar(.5),yo.copy(e).sub(t).normalize(),Mo.copy(this.origin).sub(lh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(yo),o=Mo.dot(this.direction),l=-Mo.dot(yo),c=Mo.lengthSq(),h=Math.abs(1-a*a),f,u,d,p;if(h>0)if(f=a*l-o,u=a*o-l,p=r*h,f>=0)if(u>=-p)if(u<=p){let _=1/h;f*=_,u*=_,d=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u<=-p?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=p?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(lh).addScaledVector(yo,u),d}intersectSphere(t,e){if(t.radius<0)return null;as.subVectors(t.center,this.origin);let n=as.dot(this.direction),s=as.dot(as)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,as)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=t.x-a.x,u=t.y-a.y,d=t.z-a.z,p=e.x-a.x,_=e.y-a.y,x=e.z-a.z,m=n.x-a.x,b=n.y-a.y,w=n.z-a.z,y=Math.abs(l),R=Math.abs(c),E=Math.abs(h),g,S,D,P,F,X,I,Y,H,Q,J,q;if(y>=R&&y>=E?(D=l,X=f,H=p,q=m,l>=0?(g=c,S=h,P=u,F=d,I=_,Y=x,Q=b,J=w):(g=h,S=c,P=d,F=u,I=x,Y=_,Q=w,J=b)):R>=E?(D=c,X=u,H=_,q=b,c>=0?(g=h,S=l,P=d,F=f,I=x,Y=p,Q=w,J=m):(g=l,S=h,P=f,F=d,I=p,Y=x,Q=m,J=w)):(D=h,X=d,H=x,q=w,h>=0?(g=l,S=c,P=f,F=u,I=p,Y=_,Q=m,J=b):(g=c,S=l,P=u,F=f,I=_,Y=p,Q=b,J=m)),D===0)return null;let O=g/D,rt=S/D,yt=1/D,Ut=P-O*X,te=F-rt*X,ct=I-O*H,Rt=Y-rt*H,Bt=Q-O*q,Kt=J-rt*q,A=Bt*Rt-Kt*ct,U=Ut*Kt-te*Bt,L=ct*te-Rt*Ut;if(s){if(A<0||U<0||L<0)return null}else if((A<0||U<0||L<0)&&(A>0||U>0||L>0))return null;let z=A+U+L;if(z===0)return null;let pt=yt*(A*X+U*H+L*q);return(z>0?pt<0:pt>0)?null:this.at(pt/z,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Li=class extends Wi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ii,this.combine=Uh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},ff=new Oe,Ws=new qs,So=new Is,df=new G,bo=new G,Eo=new G,To=new G,pf=new G,mf=new G,gf=new G,wo=new Tt,Ao=new Tt,Ro=new Tt,ch=new $e,Co=new $e,xf=new G,Po=new G,Ke=class extends Yn{constructor(t=new an,e=new Li){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Co.setScalar(0);for(let c=0,h=a.length;c<h;c++){let f=l[c];f!==0&&(ch.fromBufferAttribute(a[c],e),o?Co.addScaledVector(ch,f):Co.addScaledVector(ch.sub(n),f))}n.add(Co)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),So.copy(n.boundingSphere),So.applyMatrix4(r),Ws.copy(t.ray).recast(t.near),!(So.containsPoint(Ws.origin)===!1&&(Ws.intersectSphere(So,df)===null||Ws.origin.distanceToSquared(df)>(t.far-t.near)**2))&&(ff.copy(r).invert(),Ws.copy(t.ray).applyMatrix4(ff),!(n.boundingBox!==null&&Ws.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ws)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,_=u.length;p<_;p++){let x=u[p],m=a[x.materialIndex],b=Math.max(x.start,d.start),w=Math.min(o.count,Math.min(x.start+x.count,d.start+d.count));for(let y=b,R=w;y<R;y+=3){let E=o.getX(y),g=o.getX(y+1),S=o.getX(y+2);s=Io(this,m,t,n,c,h,f,E,g,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let x=p,m=_;x<m;x+=3){let b=o.getX(x),w=o.getX(x+1),y=o.getX(x+2);s=Io(this,a,t,n,c,h,f,b,w,y),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,_=u.length;p<_;p++){let x=u[p],m=a[x.materialIndex],b=Math.max(x.start,d.start),w=Math.min(l.count,Math.min(x.start+x.count,d.start+d.count));for(let y=b,R=w;y<R;y+=3){let E=y,g=y+1,S=y+2;s=Io(this,m,t,n,c,h,f,E,g,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let x=p,m=_;x<m;x+=3){let b=x,w=x+1,y=x+2;s=Io(this,a,t,n,c,h,f,b,w,y),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};function ym(i,t,e,n,s,r,a,o){let l;if(t.side===Zn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Fs,o),l===null)return null;Po.copy(o),Po.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Po);return c<e.near||c>e.far?null:{distance:c,point:Po.clone(),object:i}}function Io(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,bo),i.getVertexAttribute("position",l,Eo),i.getVertexAttribute("position",c,To);let h=ym(i,t,e,n,bo,Eo,To,xf);if(h){let f=new G;da.getBarycoord(xf,bo,Eo,To,f),s&&(i.getVertexAttribute("uv",o,wo),i.getVertexAttribute("uv",l,Ao),i.getVertexAttribute("uv",c,Ro),h.uv=new Tt().addScaledVector(wo,f.x).addScaledVector(Ao,f.y).addScaledVector(Ro,f.z)),r&&(i.getVertexAttribute("uv1",o,wo),i.getVertexAttribute("uv1",l,Ao),i.getVertexAttribute("uv1",c,Ro),h.uv1=new Tt().addScaledVector(wo,f.x).addScaledVector(Ao,f.y).addScaledVector(Ro,f.z)),a&&(i.getVertexAttribute("normal",o,pf),i.getVertexAttribute("normal",l,mf),i.getVertexAttribute("normal",c,gf),h.normal=new G().addScaledVector(pf,f.x).addScaledVector(mf,f.y).addScaledVector(gf,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new G,materialIndex:0};da.getNormal(bo,Eo,To,u.normal),h.face=u,h.barycoord=f}return h}var Cr=class extends Bn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=hn,h=hn,f,u){super(null,a,o,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ga=class extends Sn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var Xs=new Is,Mm=new Tt(.5,.5),Lo=new G,Ls=class{constructor(t=new Pi,e=new Pi,n=new Pi,s=new Pi,r=new Pi,a=new Pi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=xi,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],p=r[8],_=r[9],x=r[10],m=r[11],b=r[12],w=r[13],y=r[14],R=r[15];if(s[0].setComponents(c-a,d-h,m-p,R-b).normalize(),s[1].setComponents(c+a,d+h,m+p,R+b).normalize(),s[2].setComponents(c+o,d+f,m+_,R+w).normalize(),s[3].setComponents(c-o,d-f,m-_,R-w).normalize(),n)s[4].setComponents(l,u,x,y).normalize(),s[5].setComponents(c-l,d-u,m-x,R-y).normalize();else if(s[4].setComponents(c-l,d-u,m-x,R-y).normalize(),e===xi)s[5].setComponents(c+l,d+u,m+x,R+y).normalize();else if(e===Er)s[5].setComponents(l,u,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Xs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Xs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Xs)}intersectsSprite(t){Xs.center.set(0,0,0);let e=Mm.distanceTo(t.center);return Xs.radius=.7071067811865476+e,Xs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Xs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Lo.x=s.normal.x>0?t.max.x:t.min.x,Lo.y=s.normal.y>0?t.max.y:t.min.y,Lo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Lo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},_f=new Oe,il=class i{constructor(){this.coordinateSystem=xi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];_f.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ls),n[s].setFromProjectionMatrix(_f,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ls),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Pr=class extends Wi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new re(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},sl=new G,rl=new G,vf=new Oe,sa=new qs,Do=new Is,hh=new G,yf=new G,al=class extends Yn{constructor(t=new an,e=new Pr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)sl.fromBufferAttribute(e,s-1),rl.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=sl.distanceTo(rl);t.setAttribute("lineDistance",new Ne(n,1))}else se("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Do.copy(n.boundingSphere),Do.applyMatrix4(s),Do.radius+=r,t.ray.intersectsSphere(Do)===!1)return;vf.copy(s).invert(),sa.copy(t.ray).applyMatrix4(vf);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let _=d,x=p-1;_<x;_+=c){let m=h.getX(_),b=h.getX(_+1),w=No(this,t,sa,l,m,b,_);w&&e.push(w)}if(this.isLineLoop){let _=h.getX(p-1),x=h.getX(d),m=No(this,t,sa,l,_,x,p-1);m&&e.push(m)}}else{let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let _=d,x=p-1;_<x;_+=c){let m=No(this,t,sa,l,_,_+1,_);m&&e.push(m)}if(this.isLineLoop){let _=No(this,t,sa,l,p-1,d,p-1);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function No(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(sl.fromBufferAttribute(o,s),rl.fromBufferAttribute(o,r),e.distanceSqToSegment(sl,rl,hh,yf)>n)return;hh.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(hh);if(!(c<t.near||c>t.far))return{distance:c,point:yf.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Mf=new G,Sf=new G,xa=class extends al{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Mf.fromBufferAttribute(e,s),Sf.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Mf.distanceTo(Sf);t.setAttribute("lineDistance",new Ne(n,1))}else se("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ol=class extends Wi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new re(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},bf=new Oe,vh=new qs,Uo=new Is,Fo=new G,Ir=class extends Yn{constructor(t=new an,e=new ol){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Uo.copy(n.boundingSphere),Uo.applyMatrix4(s),Uo.radius+=r,t.ray.intersectsSphere(Uo)===!1)return;bf.copy(s).invert(),vh.copy(t.ray).applyMatrix4(bf);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let p=u,_=d;p<_;p++){let x=c.getX(p);Fo.fromBufferAttribute(f,x),Ef(Fo,x,l,s,t,e,this)}}else{let u=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let p=u,_=d;p<_;p++)Fo.fromBufferAttribute(f,p),Ef(Fo,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ef(i,t,e,n,s,r,a){let o=vh.distanceSqToPoint(i);if(o<e){let l=new G;vh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var _a=class extends Bn{constructor(t=[],e=ds,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},va=class extends Bn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var hs=class extends Bn{constructor(t,e,n=Ui,s,r,a,o=hn,l=hn,c,h=Vi,f=1){if(h!==Vi&&h!==Zi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new wr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ya=class extends hs{constructor(t,e=Ui,n=ds,s,r,a=hn,o=hn,l,c=Vi){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ma=class extends Bn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Xi=class i extends an{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,d=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ne(c,3)),this.setAttribute("normal",new Ne(h,3)),this.setAttribute("uv",new Ne(f,2));function p(_,x,m,b,w,y,R,E,g,S,D){let P=y/g,F=R/S,X=y/2,I=R/2,Y=E/2,H=g+1,Q=S+1,J=0,q=0,O=new G;for(let rt=0;rt<Q;rt++){let yt=rt*F-I;for(let Ut=0;Ut<H;Ut++){let te=Ut*P-X;O[_]=te*b,O[x]=yt*w,O[m]=Y,c.push(O.x,O.y,O.z),O[_]=0,O[x]=0,O[m]=E>0?1:-1,h.push(O.x,O.y,O.z),f.push(Ut/g),f.push(1-rt/S),J+=1}}for(let rt=0;rt<S;rt++)for(let yt=0;yt<g;yt++){let Ut=u+yt+H*rt,te=u+yt+H*(rt+1),ct=u+(yt+1)+H*(rt+1),Rt=u+(yt+1)+H*rt;l.push(Ut,te,Rt),l.push(te,ct,Rt),q+=6}o.addGroup(d,q,D),d+=q,u+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var oi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){se("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(a-h)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new Tt:new G);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new G,s=[],r=[],a=[],o=new G,l=new Oe;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new G)}r[0]=new G,a[0]=new G;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(Me(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Me(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Lr=class extends oi{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Tt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ll=class extends Lr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function iu(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+f)+(l-o)/f;u*=h,d*=h,s(a,o,u,d)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Tf=new G,wf=new G,uh=new iu,fh=new iu,dh=new iu,Ys=class extends oi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new G){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(wf.subVectors(s[0],s[1]).add(s[0]),c=wf);let f=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Tf.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Tf),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),d),_=Math.pow(f.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(h),d);_<1e-4&&(_=1),p<1e-4&&(p=_),x<1e-4&&(x=_),uh.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,p,_,x),fh.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,p,_,x),dh.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,p,_,x)}else this.curveType==="catmullrom"&&(uh.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),fh.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),dh.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(uh.calc(l),fh.calc(l),dh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new G().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Af(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Sm(i,t){let e=1-i;return e*e*t}function bm(i,t){return 2*(1-i)*i*t}function Em(i,t){return i*i*t}function aa(i,t,e,n){return Sm(i,t)+bm(i,e)+Em(i,n)}function Tm(i,t){let e=1-i;return e*e*e*t}function wm(i,t){let e=1-i;return 3*e*e*i*t}function Am(i,t){return 3*(1-i)*i*i*t}function Rm(i,t){return i*i*i*t}function oa(i,t,e,n,s){return Tm(i,t)+wm(i,e)+Am(i,n)+Rm(i,s)}var Sa=class extends oi{constructor(t=new Tt,e=new Tt,n=new Tt,s=new Tt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Tt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(oa(t,s.x,r.x,a.x,o.x),oa(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},cl=class extends oi{constructor(t=new G,e=new G,n=new G,s=new G){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new G){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(oa(t,s.x,r.x,a.x,o.x),oa(t,s.y,r.y,a.y,o.y),oa(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ba=class extends oi{constructor(t=new Tt,e=new Tt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Tt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Tt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},hl=class extends oi{constructor(t=new G,e=new G){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new G){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new G){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ea=class extends oi{constructor(t=new Tt,e=new Tt,n=new Tt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Tt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(aa(t,s.x,r.x,a.x),aa(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ta=class extends oi{constructor(t=new G,e=new G,n=new G){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new G){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(aa(t,s.x,r.x,a.x),aa(t,s.y,r.y,a.y),aa(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},wa=class extends oi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Tt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(Af(o,l.x,c.x,h.x,f.x),Af(o,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Tt().fromArray(s))}return this}},yh=Object.freeze({__proto__:null,ArcCurve:ll,CatmullRomCurve3:Ys,CubicBezierCurve:Sa,CubicBezierCurve3:cl,EllipseCurve:Lr,LineCurve:ba,LineCurve3:hl,QuadraticBezierCurve:Ea,QuadraticBezierCurve3:Ta,SplineCurve:wa}),ul=class extends oi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new yh[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new yh[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},qi=class extends ul{constructor(t){super(),this.type="Path",this.currentPoint=new Tt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ba(this.currentPoint.clone(),new Tt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Ea(this.currentPoint.clone(),new Tt(t,e),new Tt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Sa(this.currentPoint.clone(),new Tt(t,e),new Tt(n,s),new Tt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new wa(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new Lr(t,e,n,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},fl=class extends qi{constructor(t){super(t),this.uuid=kr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new qi().fromJSON(s))}return this}};function Cm(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=bd(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Nm(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,f=l;for(let u=e;u<s;u+=e){let d=i[u],p=i[u+1];d<o&&(o=d),p<l&&(l=p),d>h&&(h=d),p>f&&(f=p)}c=Math.max(h-o,f-l),c=c!==0?32767/c:0}return Aa(r,a,e,o,l,c,0),a}function bd(i,t,e,n,s){let r;if(s===Xm(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Rf(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Rf(a/n|0,i[a],i[a+1],r);return r&&Dr(r,r.next)&&(Ca(r),r=r.next),r}function Zs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Dr(e,e.next)||cn(e.prev,e,e.next)===0)){if(Ca(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Aa(i,t,e,n,s,r,a){if(!i)return;!a&&r&&zm(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Im(i,n,s,r):Pm(i)){t.push(l.i,i.i,c.i),Ca(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Lm(Zs(i),t),Aa(i,t,e,n,s,r,2)):a===2&&Dm(i,t,e,n,s,r):Aa(Zs(i),t,e,n,s,r,1);break}}}function Pm(i){let t=i.prev,e=i,n=i.next;if(cn(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),f=Math.min(o,l,c),u=Math.max(s,r,a),d=Math.max(o,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=u&&p.y>=f&&p.y<=d&&ra(s,o,r,l,a,c,p.x,p.y)&&cn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Im(i,t,e,n){let s=i.prev,r=i,a=i.next;if(cn(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,f=r.y,u=a.y,d=Math.min(o,l,c),p=Math.min(h,f,u),_=Math.max(o,l,c),x=Math.max(h,f,u),m=Mh(d,p,t,e,n),b=Mh(_,x,t,e,n),w=i.prevZ,y=i.nextZ;for(;w&&w.z>=m&&y&&y.z<=b;){if(w.x>=d&&w.x<=_&&w.y>=p&&w.y<=x&&w!==s&&w!==a&&ra(o,h,l,f,c,u,w.x,w.y)&&cn(w.prev,w,w.next)>=0||(w=w.prevZ,y.x>=d&&y.x<=_&&y.y>=p&&y.y<=x&&y!==s&&y!==a&&ra(o,h,l,f,c,u,y.x,y.y)&&cn(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;w&&w.z>=m;){if(w.x>=d&&w.x<=_&&w.y>=p&&w.y<=x&&w!==s&&w!==a&&ra(o,h,l,f,c,u,w.x,w.y)&&cn(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;y&&y.z<=b;){if(y.x>=d&&y.x<=_&&y.y>=p&&y.y<=x&&y!==s&&y!==a&&ra(o,h,l,f,c,u,y.x,y.y)&&cn(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Lm(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Dr(n,s)&&Td(n,e,e.next,s)&&Ra(n,s)&&Ra(s,n)&&(t.push(n.i,e.i,s.i),Ca(e),Ca(e.next),e=i=s),e=e.next}while(e!==i);return Zs(e)}function Dm(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Gm(a,o)){let l=wd(a,o);a=Zs(a,a.next),l=Zs(l,l.next),Aa(a,t,e,n,s,r,0),Aa(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Nm(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=bd(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Vm(c))}s.sort(Um);for(let r=0;r<s.length;r++)e=Fm(s[r],e);return e}function Um(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Fm(i,t){let e=Om(i,t);if(!e)return t;let n=wd(e,i);return Zs(n,n.next),Zs(e,e.next)}function Om(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Dr(i,e))return e;do{if(Dr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,a=e.x<e.next.x?e:e.next,f===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Ed(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);Ra(e,i)&&(f<h||f===h&&(e.x>a.x||e.x===a.x&&Bm(a,e)))&&(a=e,h=f)}e=e.next}while(e!==o);return a}function Bm(i,t){return cn(i.prev,i,t.prev)<0&&cn(t.next,i,i.next)<0}function zm(i,t,e,n){let s=i;do s.z===0&&(s.z=Mh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,km(s)}function km(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Mh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Vm(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Ed(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function ra(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Ed(i,t,e,n,s,r,a,o)}function Gm(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Hm(i,t)&&(Ra(i,t)&&Ra(t,i)&&Wm(i,t)&&(cn(i.prev,i,t.prev)||cn(i,t.prev,t))||Dr(i,t)&&cn(i.prev,i,i.next)>0&&cn(t.prev,t,t.next)>0)}function cn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Dr(i,t){return i.x===t.x&&i.y===t.y}function Td(i,t,e,n){let s=Bo(cn(i,t,e)),r=Bo(cn(i,t,n)),a=Bo(cn(e,n,i)),o=Bo(cn(e,n,t));return!!(s!==r&&a!==o||s===0&&Oo(i,e,t)||r===0&&Oo(i,n,t)||a===0&&Oo(e,i,n)||o===0&&Oo(e,t,n))}function Oo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Bo(i){return i>0?1:i<0?-1:0}function Hm(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Td(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Ra(i,t){return cn(i.prev,i,i.next)<0?cn(i,t,i.next)>=0&&cn(i,i.prev,t)>=0:cn(i,t,i.prev)<0||cn(i,i.next,t)<0}function Wm(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function wd(i,t){let e=Sh(i.i,i.x,i.y),n=Sh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Rf(i,t,e,n){let s=Sh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ca(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Sh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Xm(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var bh=class{static triangulate(t,e,n=2){return Cm(t,e,n)}},Nr=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Cf(t),Pf(n,t);let a=t.length;e.forEach(Cf);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Pf(n,e[l]);let o=bh.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Cf(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Pf(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var vi=class i extends an{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=t/o,u=e/l,d=[],p=[],_=[],x=[];for(let m=0;m<h;m++){let b=m*u-a;for(let w=0;w<c;w++){let y=w*f-r;p.push(y,-b,0),_.push(0,0,1),x.push(w/o),x.push(1-m/l)}}for(let m=0;m<l;m++)for(let b=0;b<o;b++){let w=b+c*m,y=b+c*(m+1),R=b+1+c*(m+1),E=b+1+c*m;d.push(w,y,E),d.push(y,R,E)}this.setIndex(d),this.setAttribute("position",new Ne(p,3)),this.setAttribute("normal",new Ne(_,3)),this.setAttribute("uv",new Ne(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Pa=class i extends an{constructor(t=new Ta(new G(-1,-1,0),new G(-1,1,0),new G(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new G,l=new G,c=new Tt,h=new G,f=[],u=[],d=[],p=[];_(),this.setIndex(p),this.setAttribute("position",new Ne(f,3)),this.setAttribute("normal",new Ne(u,3)),this.setAttribute("uv",new Ne(d,2));function _(){for(let w=0;w<e;w++)x(w);x(r===!1?e:0),b(),m()}function x(w){h=t.getPointAt(w/e,h);let y=a.normals[w],R=a.binormals[w];for(let E=0;E<=s;E++){let g=E/s*Math.PI*2,S=Math.sin(g),D=-Math.cos(g);l.x=D*y.x+S*R.x,l.y=D*y.y+S*R.y,l.z=D*y.z+S*R.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,f.push(o.x,o.y,o.z)}}function m(){for(let w=1;w<=e;w++)for(let y=1;y<=s;y++){let R=(s+1)*(w-1)+(y-1),E=(s+1)*w+(y-1),g=(s+1)*w+y,S=(s+1)*(w-1)+y;p.push(R,E,S),p.push(E,g,S)}}function b(){for(let w=0;w<=e;w++)for(let y=0;y<=s;y++)c.x=w/e,c.y=y/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new yh[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function tr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(If(s))s.isRenderTargetTexture?(se("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(If(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Gn(i){let t={};for(let e=0;e<i.length;e++){let n=tr(i[e]);for(let s in n)t[s]=n[s]}return t}function If(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function qm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function su(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ae.workingColorSpace}var Ad={clone:tr,merge:Gn},Ym=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Zm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,je=class extends Wi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ym,this.fragmentShader=Zm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=tr(t.uniforms),this.uniformsGroups=qm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new re().setHex(s.value);break;case"v2":this.uniforms[n].value=new Tt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new G().fromArray(s.value);break;case"v4":this.uniforms[n].value=new $e().fromArray(s.value);break;case"m3":this.uniforms[n].value=new jt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Oe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},dl=class extends je{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},pl=class extends Wi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new re(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gc,this.normalScale=new Tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ii,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ia=class extends pl{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Tt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new re(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new re(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new re(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return Me(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return _i('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){_i('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var ml=class extends Wi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=cd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},gl=class extends Wi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function _r(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function zo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ds=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},xl=class extends Ds{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:gh,endingEnd:gh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case xh:r=t,o=2*e-n;break;case _h:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case xh:a=t,l=2*n-e;break;case _h:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(n-e)/(s-e),_=p*p,x=_*p,m=-u*x+2*u*_-u*p,b=(1+u)*x+(-1.5-2*u)*_+(-.5+u)*p+1,w=(-1-d)*x+(1.5+d)*_+.5*p,y=d*x-d*_;for(let R=0;R!==o;++R)r[R]=m*a[h+R]+b*a[c+R]+w*a[l+R]+y*a[f+R];return r}},_l=class extends Ds{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}},vl=class extends Ds{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},yl=class extends Ds{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let p=(n-e)/(s-e),_=1-p;for(let x=0;x!==o;++x)r[x]=a[c+x]*_+a[l+x]*p;return r}let u=o*2,d=t-1;for(let p=0;p!==o;++p){let _=a[c+p],x=a[l+p],m=d*u+p*2,b=f[m],w=f[m+1],y=t*u+p*2,R=h[y],E=h[y+1],g=$m(n,e,b,R,s);r[p]=Rd(g,_,w,E,x)}return r}};function Rd(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Jm(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function $m(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Rd(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Jm(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var li=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=_r(e,this.TimeBufferType),this.values=_r(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:_r(t.times,Array),values:_r(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),zo(t.settings)&&(n.settings={inTangents:_r(t.settings.inTangents,Array),outTangents:_r(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new vl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new _l(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new xl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new yl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case la:e=this.InterpolantFactoryMethodDiscrete;break;case jo:e=this.InterpolantFactoryMethodLinear;break;case Ho:e=this.InterpolantFactoryMethodSmooth;break;case mh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return se("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return la;case this.InterpolantFactoryMethodLinear:return jo;case this.InterpolantFactoryMethodSmooth:return Ho;case this.InterpolantFactoryMethodBezier:return mh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;zo(this.settings)&&(Lf(this.settings.inTangents,t),Lf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;zo(this.settings)&&(Df(this.settings.inTangents,t),Df(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(le("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(le("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){le("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){le("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Qp(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){le("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ho,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*n,u=f-n,d=f+n;for(let p=0;p!==n;++p){let _=e[f+p];if(_!==e[u+p]||_!==e[d+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,u=a*n;for(let d=0;d!==n;++d)e[u+d]=e[f+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,zo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Lf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Df(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}li.prototype.ValueTypeName="";li.prototype.TimeBufferType=Float32Array;li.prototype.ValueBufferType=Float32Array;li.prototype.DefaultInterpolation=jo;var Ns=class extends li{constructor(t,e,n){super(t,e,n)}};Ns.prototype.ValueTypeName="bool";Ns.prototype.ValueBufferType=Array;Ns.prototype.DefaultInterpolation=la;Ns.prototype.InterpolantFactoryMethodLinear=void 0;Ns.prototype.InterpolantFactoryMethodSmooth=void 0;var Ml=class extends li{constructor(t,e,n,s){super(t,e,n,s)}};Ml.prototype.ValueTypeName="color";var Sl=class extends li{constructor(t,e,n,s){super(t,e,n,s)}};Sl.prototype.ValueTypeName="number";var bl=class extends Ds{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Hi.slerpFlat(r,0,a,c-o,a,c,l);return r}},La=class extends li{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new bl(this.times,this.values,this.getValueSize(),t)}};La.prototype.ValueTypeName="quaternion";La.prototype.InterpolantFactoryMethodSmooth=void 0;var Us=class extends li{constructor(t,e,n){super(t,e,n)}};Us.prototype.ValueTypeName="string";Us.prototype.ValueBufferType=Array;Us.prototype.DefaultInterpolation=la;Us.prototype.InterpolantFactoryMethodLinear=void 0;Us.prototype.InterpolantFactoryMethodSmooth=void 0;var El=class extends li{constructor(t,e,n,s){super(t,e,n,s)}};El.prototype.ValueTypeName="vector";var Eh={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Nf(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Nf(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Nf(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Tl=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Cd=new Tl,Js=class{constructor(t){this.manager=t!==void 0?t:Cd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Js.DEFAULT_MATERIAL_NAME="__DEFAULT";var os={},Th=class extends Error{constructor(t,e){super(t),this.response=e}},Da=class extends Js{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=Eh.get(`file:${t}`);if(r!==void 0){this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0);return}if(os[t]!==void 0){os[t].push({onLoad:e,onProgress:n,onError:s});return}os[t]=[],os[t].push({onLoad:e,onProgress:n,onError:s});let a=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&se("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=os[t],f=c.body.getReader(),u=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=u?parseInt(u):0,p=d!==0,_=0,x=new ReadableStream({start(m){b();function b(){f.read().then(({done:w,value:y})=>{if(w)m.close();else{_+=y.byteLength;let R=new ProgressEvent("progress",{lengthComputable:p,loaded:_,total:d});for(let E=0,g=h.length;E<g;E++){let S=h[E];S.onProgress&&S.onProgress(R)}m.enqueue(y),b()}},w=>{m.error(w)})}}});return new Response(x)}else throw new Th(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let f=/charset="?([^;"\s]*)"?/i.exec(o),u=f&&f[1]?f[1].toLowerCase():void 0,d=new TextDecoder(u);return c.arrayBuffer().then(p=>d.decode(p))}}}).then(c=>{Eh.add(`file:${t}`,c);let h=os[t];delete os[t];for(let f=0,u=h.length;f<u;f++){let d=h[f];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=os[t];if(h===void 0)throw this.manager.itemError(t),c;delete os[t];for(let f=0,u=h.length;f<u;f++){let d=h[f];d.onError&&d.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var wl=class extends Yn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new re(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var ph=new Oe,Uf=new G,Ff=new G,Al=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Tt(512,512),this.mapType=ti,this.map=null,this.mapPass=null,this.matrix=new Oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ls,this._frameExtents=new Tt(1,1),this._viewportCount=1,this._viewports=[new $e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Uf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Uf),Ff.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ff),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){ph.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(ph,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Er||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(ph)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ko=new G,Vo=new Hi,ki=new G,Na=class extends Yn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Oe,this.projectionMatrix=new Oe,this.projectionMatrixInverse=new Oe,this.coordinateSystem=xi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ko,Vo,ki),ki.x===1&&ki.y===1&&ki.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ko,Vo,ki.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(ko,Vo,ki),ki.x===1&&ki.y===1&&ki.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ko,Vo,ki.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Rs=new G,Of=new Tt,Bf=new Tt,qn=class extends Na{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Qo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Vc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Qo*2*Math.atan(Math.tan(Vc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Rs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Rs.x,Rs.y).multiplyScalar(-t/Rs.z),Rs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Rs.x,Rs.y).multiplyScalar(-t/Rs.z)}getViewSize(t,e){return this.getViewBounds(t,Of,Bf),e.subVectors(Bf,Of)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Vc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var $s=class extends Na{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},wh=class extends Al{constructor(){super(new $s(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ua=class extends wl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Yn.DEFAULT_UP),this.updateMatrix(),this.target=new Yn,this.shadow=new wh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Fa=class extends an{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var vr=-90,yr=1,Ur=class extends Yn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new qn(vr,yr,t,e);s.layers=this.layers,this.add(s);let r=new qn(vr,yr,t,e);r.layers=this.layers,this.add(r);let a=new qn(vr,yr,t,e);a.layers=this.layers,this.add(a);let o=new qn(vr,yr,t,e);o.layers=this.layers,this.add(o);let l=new qn(vr,yr,t,e);l.layers=this.layers,this.add(l);let c=new qn(vr,yr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===xi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Er)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let x=!1;t.isWebGLRenderer===!0?x=t.state.buffers.depth.getReversed():x=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Rl=class extends qn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var ru="\\[\\]\\.:\\/",Km=new RegExp("["+ru+"]","g"),au="[^"+ru+"]",jm="[^"+ru.replace("\\.","")+"]",Qm=/((?:WC+[\/:])*)/.source.replace("WC",au),t0=/(WCOD+)?/.source.replace("WCOD",jm),e0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",au),n0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",au),i0=new RegExp("^"+Qm+t0+e0+n0+"$"),s0=["material","materials","bones","map"],Go=["__proto__","constructor","prototype"],Ah=class{constructor(t,e,n){let s=n||en.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},en=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Km,"")}static parseTrackName(t){let e=i0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);s0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){se("PropertyBinding: No target node found for track: "+this.path+".");return}if(Go.includes(n)||Go.includes(e.objectIndex)||Go.includes(s)||Go.includes(r)){le("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){le("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){le("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){le("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){le("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){le("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){le("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){le("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;le("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){le("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){le("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){le("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};en.Composite=Ah;en.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};en.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};en.prototype.GetterByBindingType=[en.prototype._getValue_direct,en.prototype._getValue_array,en.prototype._getValue_arrayElement,en.prototype._getValue_toArray];en.prototype.SetterByBindingTypeAndVersioning=[[en.prototype._setValue_direct,en.prototype._setValue_direct_setNeedsUpdate,en.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[en.prototype._setValue_array,en.prototype._setValue_array_setNeedsUpdate,en.prototype._setValue_array_setMatrixWorldNeedsUpdate],[en.prototype._setValue_arrayElement,en.prototype._setValue_arrayElement_setNeedsUpdate,en.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[en.prototype._setValue_fromArray,en.prototype._setValue_fromArray_setNeedsUpdate,en.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var by=new Float32Array(1);var zf=new Oe,Oa=class{constructor(t,e,n=0,s=1/0){this.ray=new qs(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Ar,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):le("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return zf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(zf),this}intersectObject(t,e=!0,n=[]){return Rh(t,this,n,e),n.sort(kf),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Rh(t[s],this,n,e);return n.sort(kf),n}};function kf(i,t){return i.distance-t.distance}function Rh(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Rh(r[a],t,e,!0)}}var fu=class fu{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};fu.prototype.isMatrix2=!0;var Ch=fu,Vf=new Tt,us=class{constructor(t=new Tt(1/0,1/0),e=new Tt(-1/0,-1/0)){this.isBox2=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Vf.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(t){return this.isEmpty()?t.set(0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Vf).distanceTo(t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}};var Di=class{constructor(){this.type="ShapePath",this.color=new re,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(t,e){return this.currentPath=new qi,this.subPaths.push(this.currentPath),this.currentPath.moveTo(t,e),this}lineTo(t,e){return this.currentPath.lineTo(t,e),this}quadraticCurveTo(t,e,n,s){return this.currentPath.quadraticCurveTo(t,e,n,s),this}bezierCurveTo(t,e,n,s,r,a){return this.currentPath.bezierCurveTo(t,e,n,s,r,a),this}splineThru(t){return this.currentPath.splineThru(t),this}toShapes(){function t(l,c){let h=!1,f=c.length;for(let u=0,d=f-1;u<f;d=u++){let p=c[u],_=c[d];p.y>l.y!=_.y>l.y&&l.x<(_.x-p.x)*(l.y-p.y)/(_.y-p.y)+p.x&&(h=!h)}return h}function e(l,c){let h=c.getCenter(new Tt);if(t(h,l))return h;let f=h.y,u=[],d=l.length;for(let p=0;p<d;p++){let _=l[p],x=l[(p+1)%d];if(_.y>f!=x.y>f){let m=_.x+(f-_.y)*(x.x-_.x)/(x.y-_.y);u.push(m)}}return u.length>1&&(u.sort((p,_)=>p-_),h.x=(u[0]+u[1])/2),h}let n=this.userData.style&&this.userData.style.fillRule||"nonzero";n!=="nonzero"&&n!=="evenodd"&&(se('Fill-rule "'+n+'" is not supported, falling back to "nonzero".'),n="nonzero");let s=n==="nonzero"?(l=>l!==0):(l=>(l&1)!==0),r=[];for(let l of this.subPaths){let c=l.getPoints();if(c.length<3)continue;let h=Nr.area(c);if(h===0)continue;let f=new us;for(let u=0;u<c.length;u++)f.expandByPoint(c[u]);r.push({subPath:l,points:c,boundingBox:f,interiorPoint:e(c,f),absArea:Math.abs(h),winding:h<0?-1:1,container:null,exclude:!1,role:null})}r.sort((l,c)=>c.absArea-l.absArea);for(let l=0;l<r.length;l++){let c=r[l],h=0;for(let f=l-1;f>=0;f--){let u=r[f];if(u.boundingBox.containsBox(c.boundingBox)&&t(c.interiorPoint,u.points)){c.container=u.exclude?u.container:u,h=u.winding,c.winding+=h;break}}s(c.winding)===s(h)&&(c.exclude=!0)}for(let l of r)l.exclude||(l.role=l.container===null||l.container.role==="hole"?"outer":"hole");let a=[],o=new Map;for(let l of r){if(l.exclude||l.role!=="outer")continue;let c=new fl;c.curves=l.subPath.curves,a.push(c),o.set(l,c)}for(let l of r){if(l.exclude||l.role!=="hole")continue;let c=o.get(l.container);if(!c)continue;let h=new qi;h.curves=l.subPath.curves,c.holes.push(h)}return a}};function ou(i,t,e,n){let s=r0(n);switch(e){case Zh:return i*t;case $h:return i*t/s.components*s.byteLength;case Ol:return i*t/s.components*s.byteLength;case Bs:return i*t*2/s.components*s.byteLength;case Bl:return i*t*2/s.components*s.byteLength;case Jh:return i*t*3/s.components*s.byteLength;case Fi:return i*t*4/s.components*s.byteLength;case zl:return i*t*4/s.components*s.byteLength;case Ga:case Ha:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Wa:case Xa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Vl:case Hl:return Math.max(i,16)*Math.max(t,8)/4;case kl:case Gl:return Math.max(i,8)*Math.max(t,8)/2;case Wl:case Xl:case Yl:case Zl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ql:case qa:case Jl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case $l:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Kl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case jl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ql:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case tc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ec:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case nc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ic:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case sc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case rc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ac:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case oc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case lc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case cc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case hc:case uc:case fc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case dc:case pc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ya:case mc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function r0(i){switch(i){case ti:case Wh:return{byteLength:1,components:1};case Br:case Xh:case ci:return{byteLength:2,components:1};case Ul:case Fl:return{byteLength:2,components:4};case Ui:case Nl:case yi:return{byteLength:4,components:1};case qh:case Yh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?se("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Kd(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function o0(i){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,u=h.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,h,f),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let f=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,f);else{u.sort(s);let d=0;for(let p=1;p<u.length;p++){let _=u[d],x=u[p];x.start<=_.start+_.count+1?_.count=Math.max(_.count,x.start+x.count-_.start):(++d,u[d]=x)}u.length=d+1;for(let p=0,_=u.length;p<_;p++){let x=u[p];i.bufferSubData(h,x.start*f.BYTES_PER_ELEMENT,f,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var l0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,c0=`#ifdef USE_ALPHAHASH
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
#endif`,h0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,u0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,f0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,d0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,p0=`#ifdef USE_AOMAP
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
#endif`,m0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,g0=`#ifdef USE_BATCHING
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
#endif`,x0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,v0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,y0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,M0=`#ifdef USE_IRIDESCENCE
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
#endif`,S0=`#ifdef USE_BUMPMAP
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
#endif`,b0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,E0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,T0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,w0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,A0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,R0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,C0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,P0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,I0=`#define PI 3.141592653589793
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
} // validated`,L0=`vec3 transformedNormal = objectNormal;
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
#endif`,D0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,N0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,U0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,F0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,O0="gl_FragColor = linearToOutputTexel( gl_FragColor );",B0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,z0=`#ifdef USE_ENVMAP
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
#endif`,k0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,V0=`#ifdef USE_ENVMAP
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
#endif`,G0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,H0=`#ifdef USE_ENVMAP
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
#endif`,W0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,X0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,q0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Y0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Z0=`#ifdef USE_GRADIENTMAP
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
}`,J0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,K0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,j0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Q0=`#ifdef USE_ANISOTROPY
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
#endif`,tg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,eg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ng=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ig=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,sg=`PhysicalMaterial material;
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
#endif`,rg=`uniform sampler2D dfgLUT;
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
}`,ag=`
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
#endif`,og=`#if defined( RE_IndirectDiffuse )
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
#endif`,lg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,cg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,hg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ug=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,pg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,mg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,gg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,xg=`#if defined( USE_POINTS_UV )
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
#endif`,_g=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,vg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,yg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Mg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Sg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bg=`#ifdef USE_MORPHTARGETS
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
#endif`,Eg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,wg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ag=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Pg=`#ifdef USE_NORMALMAP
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
#endif`,Ig=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Lg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Dg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ng=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ug=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Fg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Og=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Bg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,zg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,kg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Vg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Gg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Hg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,qg=`float getShadowMask() {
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
}`,Yg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Zg=`#ifdef USE_SKINNING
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
#endif`,Jg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$g=`#ifdef USE_SKINNING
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
#endif`,Kg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,jg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Qg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ex=`#ifdef USE_TRANSMISSION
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
#endif`,nx=`#ifdef USE_TRANSMISSION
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
#endif`,ix=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ax=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ox=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,lx=`uniform sampler2D t2D;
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
}`,cx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hx=`uniform float backgroundBlurriness;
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
}`,ux=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dx=`#include <common>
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
}`,px=`#if DEPTH_PACKING == 3200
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
}`,mx=`#define DISTANCE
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
}`,gx=`#define DISTANCE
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
}`,xx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_x=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vx=`uniform float scale;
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
}`,yx=`uniform vec3 diffuse;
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
}`,Mx=`#include <common>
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
}`,Sx=`uniform vec3 diffuse;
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
}`,bx=`#define LAMBERT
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
}`,Ex=`#define LAMBERT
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
}`,Tx=`#define MATCAP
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
}`,wx=`#define MATCAP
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
}`,Ax=`#define NORMAL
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
}`,Rx=`#define NORMAL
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
}`,Cx=`#define PHONG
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
}`,Px=`#define PHONG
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
}`,Ix=`#define STANDARD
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
}`,Lx=`#define STANDARD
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
}`,Dx=`#define TOON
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
}`,Nx=`#define TOON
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
}`,Ux=`uniform float size;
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
}`,Fx=`uniform vec3 diffuse;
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
}`,Ox=`#include <common>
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
}`,Bx=`uniform vec3 color;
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
}`,zx=`uniform float rotation;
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
}`,kx=`uniform vec3 diffuse;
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
}`,ye={alphahash_fragment:l0,alphahash_pars_fragment:c0,alphamap_fragment:h0,alphamap_pars_fragment:u0,alphatest_fragment:f0,alphatest_pars_fragment:d0,aomap_fragment:p0,aomap_pars_fragment:m0,batching_pars_vertex:g0,batching_vertex:x0,begin_vertex:_0,beginnormal_vertex:v0,bsdfs:y0,iridescence_fragment:M0,bumpmap_pars_fragment:S0,clipping_planes_fragment:b0,clipping_planes_pars_fragment:E0,clipping_planes_pars_vertex:T0,clipping_planes_vertex:w0,color_fragment:A0,color_pars_fragment:R0,color_pars_vertex:C0,color_vertex:P0,common:I0,defaultnormal_vertex:L0,displacementmap_pars_vertex:D0,displacementmap_vertex:N0,emissivemap_fragment:U0,emissivemap_pars_fragment:F0,colorspace_fragment:O0,colorspace_pars_fragment:B0,envmap_fragment:z0,envmap_common_pars_fragment:k0,envmap_pars_fragment:V0,envmap_pars_vertex:G0,envmap_physical_pars_fragment:Q0,envmap_vertex:H0,fog_vertex:W0,fog_pars_vertex:X0,fog_fragment:q0,fog_pars_fragment:Y0,gradientmap_pars_fragment:Z0,lightmap_pars_fragment:J0,lights_lambert_fragment:$0,lights_lambert_pars_fragment:K0,lights_pars_begin:j0,lights_toon_fragment:tg,lights_toon_pars_fragment:eg,lights_phong_fragment:ng,lights_phong_pars_fragment:ig,lights_physical_fragment:sg,lights_physical_pars_fragment:rg,lights_fragment_begin:ag,lights_fragment_maps:og,lights_fragment_end:lg,lightprobes_pars_fragment:cg,logdepthbuf_fragment:hg,logdepthbuf_pars_fragment:ug,logdepthbuf_pars_vertex:fg,logdepthbuf_vertex:dg,map_fragment:pg,map_pars_fragment:mg,map_particle_fragment:gg,map_particle_pars_fragment:xg,metalnessmap_fragment:_g,metalnessmap_pars_fragment:vg,morphinstance_vertex:yg,morphcolor_vertex:Mg,morphnormal_vertex:Sg,morphtarget_pars_vertex:bg,morphtarget_vertex:Eg,normal_fragment_begin:Tg,normal_fragment_maps:wg,normal_pars_fragment:Ag,normal_pars_vertex:Rg,normal_vertex:Cg,normalmap_pars_fragment:Pg,clearcoat_normal_fragment_begin:Ig,clearcoat_normal_fragment_maps:Lg,clearcoat_pars_fragment:Dg,iridescence_pars_fragment:Ng,opaque_fragment:Ug,packing:Fg,premultiplied_alpha_fragment:Og,project_vertex:Bg,dithering_fragment:zg,dithering_pars_fragment:kg,roughnessmap_fragment:Vg,roughnessmap_pars_fragment:Gg,shadowmap_pars_fragment:Hg,shadowmap_pars_vertex:Wg,shadowmap_vertex:Xg,shadowmask_pars_fragment:qg,skinbase_vertex:Yg,skinning_pars_vertex:Zg,skinning_vertex:Jg,skinnormal_vertex:$g,specularmap_fragment:Kg,specularmap_pars_fragment:jg,tonemapping_fragment:Qg,tonemapping_pars_fragment:tx,transmission_fragment:ex,transmission_pars_fragment:nx,uv_pars_fragment:ix,uv_pars_vertex:sx,uv_vertex:rx,worldpos_vertex:ax,background_vert:ox,background_frag:lx,backgroundCube_vert:cx,backgroundCube_frag:hx,cube_vert:ux,cube_frag:fx,depth_vert:dx,depth_frag:px,distance_vert:mx,distance_frag:gx,equirect_vert:xx,equirect_frag:_x,linedashed_vert:vx,linedashed_frag:yx,meshbasic_vert:Mx,meshbasic_frag:Sx,meshlambert_vert:bx,meshlambert_frag:Ex,meshmatcap_vert:Tx,meshmatcap_frag:wx,meshnormal_vert:Ax,meshnormal_frag:Rx,meshphong_vert:Cx,meshphong_frag:Px,meshphysical_vert:Ix,meshphysical_frag:Lx,meshtoon_vert:Dx,meshtoon_frag:Nx,points_vert:Ux,points_frag:Fx,shadow_vert:Ox,shadow_frag:Bx,sprite_vert:zx,sprite_frag:kx},$a=class extends Fn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new _a(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Xi(5,5,5),r=new je({name:"CubemapFromEquirect",uniforms:tr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Zn,blending:Ks});r.uniforms.tEquirect.value=e;let a=new Ke(s,r),o=e.minFilter;return e.minFilter===Ni&&(e.minFilter=An),new Ur(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},yc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Ur(1,10,null),this._boxMesh=new Ke(new Xi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===ds||t.mapping===Os?(this._cubemapMaterial===null&&(this._cubemapMaterial=Id(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Pd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Id(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Pd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Mc(i,t,e){return new $a(i,{minFilter:Ni,generateMipmaps:t,type:ci,colorSpace:ca,depthBuffer:e})}function Hr(i,t,e){return new je({name:i,uniforms:t,vertexShader:ye.cube_vert,fragmentShader:e,side:Zn,blending:Ks,depthTest:!1,depthWrite:!1})}function Pd(i){return Hr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Id(i){return Hr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Vx=256,Ld=256,Gx=512,mu=class{constructor(t){this._cubeMapGenerator=new yc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(xc(6/r),16),Vx),o=Math.min(2*a,Ld),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Mc(a,!1,!1),n.texture.minFilter=An);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Hx());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===ds||t.mapping===Os?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(xc(s),Ld),Gx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Mc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Hx(){return Hr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var kt={common:{diffuse:{value:new re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new Tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new re(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new re(16777215)},opacity:{value:1},center:{value:new Tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},$i={basic:{uniforms:Gn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.fog]),vertexShader:ye.meshbasic_vert,fragmentShader:ye.meshbasic_frag},lambert:{uniforms:Gn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new re(0)},envMapIntensity:{value:1}}]),vertexShader:ye.meshlambert_vert,fragmentShader:ye.meshlambert_frag},phong:{uniforms:Gn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new re(0)},specular:{value:new re(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ye.meshphong_vert,fragmentShader:ye.meshphong_frag},standard:{uniforms:Gn([kt.common,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.roughnessmap,kt.metalnessmap,kt.fog,kt.lights,{emissive:{value:new re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ye.meshphysical_vert,fragmentShader:ye.meshphysical_frag},toon:{uniforms:Gn([kt.common,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.gradientmap,kt.fog,kt.lights,{emissive:{value:new re(0)}}]),vertexShader:ye.meshtoon_vert,fragmentShader:ye.meshtoon_frag},matcap:{uniforms:Gn([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,{matcap:{value:null}}]),vertexShader:ye.meshmatcap_vert,fragmentShader:ye.meshmatcap_frag},points:{uniforms:Gn([kt.points,kt.fog]),vertexShader:ye.points_vert,fragmentShader:ye.points_frag},dashed:{uniforms:Gn([kt.common,kt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ye.linedashed_vert,fragmentShader:ye.linedashed_frag},depth:{uniforms:Gn([kt.common,kt.displacementmap]),vertexShader:ye.depth_vert,fragmentShader:ye.depth_frag},normal:{uniforms:Gn([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,{opacity:{value:1}}]),vertexShader:ye.meshnormal_vert,fragmentShader:ye.meshnormal_frag},sprite:{uniforms:Gn([kt.sprite,kt.fog]),vertexShader:ye.sprite_vert,fragmentShader:ye.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ye.background_vert,fragmentShader:ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:ye.backgroundCube_vert,fragmentShader:ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ye.cube_vert,fragmentShader:ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ye.equirect_vert,fragmentShader:ye.equirect_frag},distance:{uniforms:Gn([kt.common,kt.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ye.distance_vert,fragmentShader:ye.distance_frag},shadow:{uniforms:Gn([kt.lights,kt.fog,{color:{value:new re(0)},opacity:{value:1}}]),vertexShader:ye.shadow_vert,fragmentShader:ye.shadow_frag}};$i.physical={uniforms:Gn([$i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new Tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new jt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new Tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new re(0)},specularColor:{value:new re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new Tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:ye.meshphysical_vert,fragmentShader:ye.meshphysical_frag};var _c={r:0,b:0,g:0},Wx=new Oe,jd=new jt;jd.set(-1,0,0,0,1,0,0,0,1);function Xx(i,t,e,n,s,r){let a=new re(0),o=s===!0?0:1,l,c,h=null,f=0,u=null,d=new WeakMap,p=null;function _(R){let E=R.isScene===!0?R.background:null;if(E&&E.isTexture){let g=E.mapping;(g===ds||g===Os||g===ka||g===Va)&&R.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=x(R):E=t.get(E)}return E}function x(R){let E=R.background,g=d.get(R);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},d.set(R,g));let S=R.backgroundBlurriness;if(g.texture!==E||g.version!==E.pmremVersion||g.blurriness!==S){let D=E.image;if(!(D&&(E.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;p===null&&(p=new mu(i)),g.renderTarget=p.fromTexture(E,S,g.renderTarget),g.texture!==E&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),E.addEventListener("dispose",g.onTextureDispose),g.texture=E),g.version=E.pmremVersion,g.blurriness=S}return g.renderTarget.texture}function m(R){let E=!1,g=_(R);g===null?w(a,o):g&&g.isColor&&(w(g,1),E=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function b(R,E){let g=_(E);g&&g.isCubeTexture?(c===void 0&&(c=new Ke(new Xi(1,1,1),new je({name:"BackgroundCubeMaterial",uniforms:tr($i.backgroundCube.uniforms),vertexShader:$i.backgroundCube.vertexShader,fragmentShader:$i.backgroundCube.fragmentShader,side:Zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,D,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Wx.makeRotationFromEuler(E.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(jd),c.material.toneMapped=Ae.getTransfer(g.colorSpace)!==Fe,(h!==g||f!==g.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=g,f=g.version,u=i.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new Ke(new vi(2,2),new je({name:"BackgroundMaterial",uniforms:tr($i.background.uniforms),vertexShader:$i.background.vertexShader,fragmentShader:$i.background.fragmentShader,side:Fs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=Ae.getTransfer(g.colorSpace)!==Fe,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(h!==g||f!==g.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=g,f=g.version,u=i.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null))}function w(R,E){R.getRGB(_c,su(i)),e.buffers.color.setClear(_c.r,_c.g,_c.b,E,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(R,E=1){a.set(R),o=E,w(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(R){o=R,w(a,o)},render:m,addToRenderList:b,dispose:y}}function qx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(F,X,I,Y,H){let Q=!1,J=f(F,Y,I,X);r!==J&&(r=J,c(r.object)),Q=d(F,Y,I,H),Q&&p(F,Y,I,H),H!==null&&t.update(H,i.ELEMENT_ARRAY_BUFFER),(Q||a)&&(a=!1,y(F,X,I,Y),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return i.createVertexArray()}function c(F){return i.bindVertexArray(F)}function h(F){return i.deleteVertexArray(F)}function f(F,X,I,Y){let H=Y.wireframe===!0,Q=n[X.id];Q===void 0&&(Q={},n[X.id]=Q);let J=F.isInstancedMesh===!0?F.id:0,q=Q[J];q===void 0&&(q={},Q[J]=q);let O=q[I.id];O===void 0&&(O={},q[I.id]=O);let rt=O[H];return rt===void 0&&(rt=u(l()),O[H]=rt),rt}function u(F){let X=[],I=[],Y=[];for(let H=0;H<e;H++)X[H]=0,I[H]=0,Y[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:X,enabledAttributes:I,attributeDivisors:Y,object:F,attributes:{},index:null}}function d(F,X,I,Y){let H=r.attributes,Q=X.attributes,J=0,q=I.getAttributes();for(let O in q)if(q[O].location>=0){let yt=H[O],Ut=Q[O];if(Ut===void 0&&(O==="instanceMatrix"&&F.instanceMatrix&&(Ut=F.instanceMatrix),O==="instanceColor"&&F.instanceColor&&(Ut=F.instanceColor)),yt===void 0||yt.attribute!==Ut||Ut&&yt.data!==Ut.data)return!0;J++}return r.attributesNum!==J||r.index!==Y}function p(F,X,I,Y){let H={},Q=X.attributes,J=0,q=I.getAttributes();for(let O in q)if(q[O].location>=0){let yt=Q[O];yt===void 0&&(O==="instanceMatrix"&&F.instanceMatrix&&(yt=F.instanceMatrix),O==="instanceColor"&&F.instanceColor&&(yt=F.instanceColor));let Ut={};Ut.attribute=yt,yt&&yt.data&&(Ut.data=yt.data),H[O]=Ut,J++}r.attributes=H,r.attributesNum=J,r.index=Y}function _(){let F=r.newAttributes;for(let X=0,I=F.length;X<I;X++)F[X]=0}function x(F){m(F,0)}function m(F,X){let I=r.newAttributes,Y=r.enabledAttributes,H=r.attributeDivisors;I[F]=1,Y[F]===0&&(i.enableVertexAttribArray(F),Y[F]=1),H[F]!==X&&(i.vertexAttribDivisor(F,X),H[F]=X)}function b(){let F=r.newAttributes,X=r.enabledAttributes;for(let I=0,Y=X.length;I<Y;I++)X[I]!==F[I]&&(i.disableVertexAttribArray(I),X[I]=0)}function w(F,X,I,Y,H,Q,J){J===!0?i.vertexAttribIPointer(F,X,I,H,Q):i.vertexAttribPointer(F,X,I,Y,H,Q)}function y(F,X,I,Y){_();let H=Y.attributes,Q=I.getAttributes(),J=X.defaultAttributeValues;for(let q in Q){let O=Q[q];if(O.location>=0){let rt=H[q];if(rt===void 0&&(q==="instanceMatrix"&&F.instanceMatrix&&(rt=F.instanceMatrix),q==="instanceColor"&&F.instanceColor&&(rt=F.instanceColor)),rt!==void 0){let yt=rt.normalized,Ut=rt.itemSize,te=t.get(rt);if(te===void 0)continue;let ct=te.buffer,Rt=te.type,Bt=te.bytesPerElement,Kt=Rt===i.INT||Rt===i.UNSIGNED_INT||rt.gpuType===Nl;if(rt.isInterleavedBufferAttribute){let A=rt.data,U=A.isInterleavedBuffer===!0?A.stride:A.itemSize,L=rt.offset;if(A.isInstancedInterleavedBuffer||A.isInstancedBufferAttribute){for(let z=0;z<O.locationSize;z++)m(O.location+z,A.meshPerAttribute);F.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=A.meshPerAttribute*A.count)}else for(let z=0;z<O.locationSize;z++)x(O.location+z);i.bindBuffer(i.ARRAY_BUFFER,ct);for(let z=0;z<O.locationSize;z++)w(O.location+z,Ut/O.locationSize,Rt,yt,U*Bt,(L+Ut/O.locationSize*z)*Bt,Kt)}else{if(rt.isInstancedBufferAttribute){for(let A=0;A<O.locationSize;A++)m(O.location+A,rt.meshPerAttribute);F.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let A=0;A<O.locationSize;A++)x(O.location+A);i.bindBuffer(i.ARRAY_BUFFER,ct);for(let A=0;A<O.locationSize;A++)w(O.location+A,Ut/O.locationSize,Rt,yt,Ut*Bt,Ut/O.locationSize*A*Bt,Kt)}}else if(J!==void 0){let yt=J[q];if(yt!==void 0)switch(yt.length){case 2:i.vertexAttrib2fv(O.location,yt);break;case 3:i.vertexAttrib3fv(O.location,yt);break;case 4:i.vertexAttrib4fv(O.location,yt);break;default:i.vertexAttrib1fv(O.location,yt)}}}}b()}function R(){D();for(let F in n){let X=n[F];for(let I in X){let Y=X[I];for(let H in Y){let Q=Y[H];for(let J in Q)h(Q[J].object),delete Q[J];delete Y[H]}}delete n[F]}}function E(F){if(n[F.id]===void 0)return;let X=n[F.id];for(let I in X){let Y=X[I];for(let H in Y){let Q=Y[H];for(let J in Q)h(Q[J].object),delete Q[J];delete Y[H]}}delete n[F.id]}function g(F){for(let X in n){let I=n[X];for(let Y in I){let H=I[Y];if(H[F.id]===void 0)continue;let Q=H[F.id];for(let J in Q)h(Q[J].object),delete Q[J];delete H[F.id]}}}function S(F){for(let X in n){let I=n[X],Y=F.isInstancedMesh===!0?F.id:0,H=I[Y];if(H!==void 0){for(let Q in H){let J=H[Q];for(let q in J)h(J[q].object),delete J[q];delete H[Q]}delete I[Y],Object.keys(I).length===0&&delete n[X]}}}function D(){P(),a=!0,r!==s&&(r=s,c(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:P,dispose:R,releaseStatesOfGeometry:E,releaseStatesOfObject:S,releaseStatesOfProgram:g,initAttributes:_,enableAttribute:x,disableUnusedAttributes:b}}function Yx(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Zx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==Fi&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let S=g===ci&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==ti&&g!==yi&&!S&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(se("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&se("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&se("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:x,maxAttributes:m,maxVertexUniforms:b,maxVaryings:w,maxFragmentUniforms:y,maxSamples:R,samples:E}}function Jx(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Pi,o=new jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let p=f.clippingPlanes,_=f.clipIntersection,x=f.clipShadows,m=i.get(f);if(!s||p===null||p.length===0||r&&!x)r?h(null):c();else{let b=r?0:n,w=b*4,y=m.clippingState||null;l.value=y,y=h(p,u,w,d);for(let R=0;R!==w;++R)y[R]=e[R];m.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,d,p){let _=f!==null?f.length:0,x=null;if(_!==0){if(x=l.value,p!==!0||x===null){let m=d+_*4,b=u.matrixWorldInverse;o.getNormalMatrix(b),(x===null||x.length<m)&&(x=new Float32Array(m));for(let w=0,y=d;w!==_;++w,y+=4)a.copy(f[w]).applyMatrix4(b,o),a.normal.toArray(x,y),x[y+3]=a.constant}l.value=x,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,x}}var Dd=256,$x=3,Kx=20,Qd=256,tp=16,jx=3,Qx=new G,t_=new re,Gr=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new yc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Qx}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(t_));let x=new Ur(n,s,h);return x.position.copy(o),x.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=p,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Dd,xc(t))}_fromTexture(t,e){t.mapping===ds||t.mapping===Os?this._setSize(t.image.length===0?Dd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Mc(t,!1,!1),n=Math.log2(t)-$x;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Mc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=e_(),this._integrationMaterial=n_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/tp);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-jx)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Qd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=i_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function e_(){return Hr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Qd}u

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
	`)}function n_(){return Hr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:tp}},`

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
	`)}function i_(){return Hr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Kx}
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
	`)}function s_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===ka||d===Va)if(t.has(u)){let p=t.get(u).texture;return o(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let _=new $a(p.height);return _.fromEquirectangularTexture(i,u),t.set(u,_),u.addEventListener("dispose",c),o(_.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,p=d===ka||d===Va,_=d===ds||d===Os;if(p||_){let x=e.get(u),m=x!==void 0?x.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new Gr(i)),x=p?n.fromEquirectangular(u,x):n.fromCubemap(u,x),x.texture.pmremVersion=u.pmremVersion,e.set(u,x),x.texture;if(x!==void 0)return x.texture;{let b=u.image;return p&&b&&b.height>0||_&&b&&l(b)?(n===null&&(n=new Gr(i)),x=p?n.fromEquirectangular(u):n.fromCubemap(u),x.texture.pmremVersion=u.pmremVersion,e.set(u,x),u.addEventListener("dispose",h),x.texture):null}}}return u}function o(u,d){return d===ka?u.mapping=ds:d===Va&&(u.mapping=Os),u}function l(u){let d=0,p=6;for(let _=0;_<p;_++)u[_]!==void 0&&d++;return d===p}function c(u){let d=u.target;d.removeEventListener("dispose",c);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function r_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&_i("WebGLRenderer: "+n+" extension not supported."),s}}}function a_(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let x in p.attributes)t.remove(p.attributes[x]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let _=r.get(p);_&&(t.remove(_),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function h(p){let _=p.attributes;for(let x in _)t.update(_[x],i.ARRAY_BUFFER)}function f(p){let _=p.index,x=p.attributes.position,m=0;if(x===void 0)return;let b=_!==null?_.count:x.count-1,w=x.count>=65535?ma:pa,y=new w(Math.ceil(b/3)*6,1),R=y.array;if(_!==null){let g=_.array;m=_.version;for(let S=0,D=0;S<b;S+=3){let P=g[S+0],F=g[S+1],X=g[S+2];R[D++]=P,R[D++]=F,R[D++]=F,R[D++]=X,R[D++]=X,R[D++]=P}}else{m=x.version;for(let g=0,S=0;g<b;g+=3){let D=g+0,P=g+1,F=g+2;R[S++]=D,R[S++]=P,R[S++]=P,R[S++]=F,R[S++]=F,R[S++]=D}}y.version=m;let E=r.get(p);E&&t.remove(E),r.set(p,y)}function u(p){let _=r.get(p);if(_){let x=p.index;x!==null&&_.version<x.version&&f(p)}else f(p);return r.get(p)}function d(){for(let p in s){let _=s[p].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function o_(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*a),e.update(u,n,1)}function c(f,u,d){d!==0&&(i.drawElementsInstanced(n,u,r,f*a,d),e.update(u,n,d))}function h(f,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,d);let _=0;for(let x=0;x<d;x++)_+=u[x];e.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function l_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:le("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function c_(i,t,e){let n=new WeakMap,s=new $e;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let D=function(){g.dispose(),n.delete(o),o.removeEventListener("dispose",D)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],w=0;d===!0&&(w=1),p===!0&&(w=2),_===!0&&(w=3);let y=o.attributes.position.count*w,R=1;y>t.maxTextureSize&&(R=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let E=new Float32Array(y*R*4*f),g=new fa(E,y,R,f);g.type=yi,g.needsUpdate=!0;let S=w*4;for(let P=0;P<f;P++){let F=x[P],X=m[P],I=b[P],Y=y*R*4*P;for(let H=0;H<F.count;H++){let Q=H*S;d===!0&&(s.fromBufferAttribute(F,H),E[Y+Q+0]=s.x,E[Y+Q+1]=s.y,E[Y+Q+2]=s.z,E[Y+Q+3]=0),p===!0&&(s.fromBufferAttribute(X,H),E[Y+Q+4]=s.x,E[Y+Q+5]=s.y,E[Y+Q+6]=s.z,E[Y+Q+7]=0),_===!0&&(s.fromBufferAttribute(I,H),E[Y+Q+8]=s.x,E[Y+Q+9]=s.y,E[Y+Q+10]=s.z,E[Y+Q+11]=I.itemSize===4?s.w:1)}}u={count:f,texture:g,size:new Tt(y,R)},n.set(o,u),o.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function h_(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var u_={[Fh]:"LINEAR_TONE_MAPPING",[Oh]:"REINHARD_TONE_MAPPING",[Bh]:"CINEON_TONE_MAPPING",[zh]:"ACES_FILMIC_TONE_MAPPING",[Vh]:"AGX_TONE_MAPPING",[za]:"NEUTRAL_TONE_MAPPING",[kh]:"CUSTOM_TONE_MAPPING"};function f_(i,t,e,n,s,r){let a=new Fn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new an;h.setAttribute("position",new Ne([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ne([0,2,0,0,2,0],2));let f=new dl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Ke(h,f),d=new $s(-1,1,1,-1,0,1),p=null,_=null,x=!1,m,b=null,w=[],y=!1,R=performance.now();this.setSize=function(E,g){a.setSize(E,g),o!==null&&o.setSize(E,g),l!==null&&l.setSize(E,g);for(let S=0;S<w.length;S++){let D=w[S];D.setSize&&D.setSize(E,g)}},this.setEffects=function(E){w=E,y=w.length>0&&w[0].isRenderPass===!0;let g=a.width,S=a.height;w.length>0&&o===null&&(o=new Fn(g,S,{type:ci,depthBuffer:!1,stencilBuffer:!1}),l=new Fn(g,S,{type:ci,depthBuffer:!1,stencilBuffer:!1}));let D=s===!0&&w.some(P=>P.needsDepthTexture===!0);D!==(a.depthTexture!==null)&&(D===!0&&c===null&&(c=new hs(g,S),r===!0&&(c.format=Zi,c.type=Qs)),a.dispose(),a.depthTexture=D?c:null,a.resolveDepthBuffer=D,a.storeMultisampledDepthBuffer=D);for(let P=0;P<w.length;P++){let F=w[P];F.setSize&&F.setSize(g,S),D&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(c)}},this.begin=function(E,g){if(x||E.toneMapping===Yi&&w.length===0)return!1;if(b=g,g!==null){let S=g.width,D=g.height;(a.width!==S||a.height!==D)&&this.setSize(S,D)}return y===!1&&E.setRenderTarget(a),m=E.toneMapping,E.toneMapping=Yi,!0},this.hasRenderPass=function(){return y},this.end=function(E){E.toneMapping=m,x=!0;let g=performance.now(),S=(g-R)/1e3;R=g;let D=a,P=o;for(let F=0;F<w.length;F++){let X=w[F];X.enabled!==!1&&(X.render(E,P,D,S),X.needsSwap!==!1&&(D=P,P=P===o?l:o))}if(p!==E.outputColorSpace||_!==E.toneMapping){p=E.outputColorSpace,_=E.toneMapping,f.defines={},Ae.getTransfer(p)===Fe&&(f.defines.SRGB_TRANSFER="");let F=u_[_];F&&(f.defines[F]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=D.texture,E.setRenderTarget(b),E.render(u,d),b=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var ep=new Bn,np=new hs(1,1),ip=new ya(1),sp=new fa,rp=new nl,ap=new _a,Nd=[],Ud=[],Fd=new Float32Array(16),Od=new Float32Array(9),Bd=new Float32Array(4);function Wr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Nd[s];if(r===void 0&&(r=new Float32Array(s),Nd[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Rn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Cn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function bc(i,t){let e=Ud[t];e===void 0&&(e=new Int32Array(t),Ud[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function d_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function p_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Rn(e,t))return;i.uniform2fv(this.addr,t),Cn(e,t)}}function m_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Rn(e,t))return;i.uniform3fv(this.addr,t),Cn(e,t)}}function g_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Rn(e,t))return;i.uniform4fv(this.addr,t),Cn(e,t)}}function x_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Rn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Cn(e,t)}else{if(Rn(e,n))return;Bd.set(n),i.uniformMatrix2fv(this.addr,!1,Bd),Cn(e,n)}}function __(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Rn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Cn(e,t)}else{if(Rn(e,n))return;Od.set(n),i.uniformMatrix3fv(this.addr,!1,Od),Cn(e,n)}}function v_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Rn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Cn(e,t)}else{if(Rn(e,n))return;Fd.set(n),i.uniformMatrix4fv(this.addr,!1,Fd),Cn(e,n)}}function y_(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function M_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Rn(e,t))return;i.uniform2iv(this.addr,t),Cn(e,t)}}function S_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Rn(e,t))return;i.uniform3iv(this.addr,t),Cn(e,t)}}function b_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Rn(e,t))return;i.uniform4iv(this.addr,t),Cn(e,t)}}function E_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function T_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Rn(e,t))return;i.uniform2uiv(this.addr,t),Cn(e,t)}}function w_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Rn(e,t))return;i.uniform3uiv(this.addr,t),Cn(e,t)}}function A_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Rn(e,t))return;i.uniform4uiv(this.addr,t),Cn(e,t)}}function Ec(i){return i.version===0&&(i.compareFunction=Qh,i.needsUpdate=!0),i}function R_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ec(np):r=ep,e.setTexture2D(t||r,s)}function C_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||rp,s)}function P_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ec(ip):r=ap,e.setTextureCube(t||r,s)}function I_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||sp,s)}function L_(i){switch(i){case 5126:return d_;case 35664:return p_;case 35665:return m_;case 35666:return g_;case 35674:return x_;case 35675:return __;case 35676:return v_;case 5124:case 35670:return y_;case 35667:case 35671:return M_;case 35668:case 35672:return S_;case 35669:case 35673:return b_;case 5125:return E_;case 36294:return T_;case 36295:return w_;case 36296:return A_;case 35678:case 36198:case 36298:case 36306:case 35682:return R_;case 35679:case 36299:case 36307:return C_;case 35680:case 36300:case 36308:case 36293:return P_;case 36289:case 36303:case 36311:case 36292:return I_}}function D_(i,t){i.uniform1fv(this.addr,t)}function N_(i,t){let e=Wr(t,this.size,2);i.uniform2fv(this.addr,e)}function U_(i,t){let e=Wr(t,this.size,3);i.uniform3fv(this.addr,e)}function F_(i,t){let e=Wr(t,this.size,4);i.uniform4fv(this.addr,e)}function O_(i,t){let e=Wr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function B_(i,t){let e=Wr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function z_(i,t){let e=Wr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function k_(i,t){i.uniform1iv(this.addr,t)}function V_(i,t){i.uniform2iv(this.addr,t)}function G_(i,t){i.uniform3iv(this.addr,t)}function H_(i,t){i.uniform4iv(this.addr,t)}function W_(i,t){i.uniform1uiv(this.addr,t)}function X_(i,t){i.uniform2uiv(this.addr,t)}function q_(i,t){i.uniform3uiv(this.addr,t)}function Y_(i,t){i.uniform4uiv(this.addr,t)}function Z_(i,t,e){let n=this.cache,s=t.length,r=bc(e,s);Rn(n,r)||(i.uniform1iv(this.addr,r),Cn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Ec(np):a=ep;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function J_(i,t,e){let n=this.cache,s=t.length,r=bc(e,s);Rn(n,r)||(i.uniform1iv(this.addr,r),Cn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||rp,r[a])}function $_(i,t,e){let n=this.cache,s=t.length,r=bc(e,s);Rn(n,r)||(i.uniform1iv(this.addr,r),Cn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Ec(ip):a=ap;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function K_(i,t,e){let n=this.cache,s=t.length,r=bc(e,s);Rn(n,r)||(i.uniform1iv(this.addr,r),Cn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||sp,r[a])}function j_(i){switch(i){case 5126:return D_;case 35664:return N_;case 35665:return U_;case 35666:return F_;case 35674:return O_;case 35675:return B_;case 35676:return z_;case 5124:case 35670:return k_;case 35667:case 35671:return V_;case 35668:case 35672:return G_;case 35669:case 35673:return H_;case 5125:return W_;case 36294:return X_;case 36295:return q_;case 36296:return Y_;case 35678:case 36198:case 36298:case 36306:case 35682:return Z_;case 35679:case 36299:case 36307:return J_;case 35680:case 36300:case 36308:case 36293:return $_;case 36289:case 36303:case 36311:case 36292:return K_}}var gu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=L_(e.type)}},xu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=j_(e.type)}},_u=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},du=/(\w+)(\])?(\[|\.)?/g;function zd(i,t){i.seq.push(t),i.map[t.id]=t}function Q_(i,t,e){let n=i.name,s=n.length;for(du.lastIndex=0;;){let r=du.exec(n),a=du.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){zd(e,c===void 0?new gu(o,i,t):new xu(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new _u(o),zd(e,f)),e=f}}}var Vr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Q_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function kd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var tv=37297,ev=0;function nv(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Vd=new jt;function iv(i){Ae._getMatrix(Vd,Ae.workingColorSpace,i);let t=`mat3( ${Vd.elements.map(e=>e.toFixed(4))} )`;switch(Ae.getTransfer(i)){case ha:return[t,"LinearTransferOETF"];case Fe:return[t,"sRGBTransferOETF"];default:return se("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Gd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+nv(i.getShaderSource(t),o)}else return r}function sv(i,t){let e=iv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var rv={[Fh]:"Linear",[Oh]:"Reinhard",[Bh]:"Cineon",[zh]:"ACESFilmic",[Vh]:"AgX",[za]:"Neutral",[kh]:"Custom"};function av(i,t){let e=rv[t];return e===void 0?(se("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var vc=new G;function ov(){Ae.getLuminanceCoefficients(vc);let i=vc.x.toFixed(4),t=vc.y.toFixed(4),e=vc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function lv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ja).join(`
`)}function cv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function hv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Ja(i){return i!==""}function Hd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Wd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var uv=/^[ \t]*#include +<([\w\d./]+)>/gm;function vu(i){return i.replace(uv,fv)}function fv(i,t){let e=ye[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return vu(e)}var dv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xd(i){return i.replace(dv,pv)}function pv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function qd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var mv={[Ba]:"SHADOWMAP_TYPE_PCF",[Fr]:"SHADOWMAP_TYPE_VSM"};function gv(i){return mv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var xv={[Os]:"ENVMAP_MODE_REFRACTION"};function _v(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":xv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var vv={[Uh]:"ENVMAP_BLENDING_MULTIPLY",[ad]:"ENVMAP_BLENDING_MIX",[od]:"ENVMAP_BLENDING_ADD"};function yv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":vv[i.combine]||"ENVMAP_BLENDING_NONE"}function Mv(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=gv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=_v(e),f=yv(e),u=lv(e),d=cv(r),p=s.createProgram(),_,x,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Ja).join(`
`),_.length>0&&(_+=`
`),x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Ja).join(`
`),x.length>0&&(x+=`
`)):(_=[qd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ja).join(`
`),x=[qd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Yi?"#define TONE_MAPPING":"",e.toneMapping!==Yi?ye.tonemapping_pars_fragment:"",e.toneMapping!==Yi?av("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ye.colorspace_pars_fragment,sv("linearToOutputTexel",e.outputColorSpace),ov(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ja).join(`
`)),a=vu(a),a=Hd(a,e),a=Wd(a,e),o=vu(o),o=Hd(o,e),o=Wd(o,e),a=Xd(a),o=Xd(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,x=["#define varying in",e.glslVersion===tu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===tu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let b=m+_+a,w=m+x+o,y=kd(s,s.VERTEX_SHADER,b),R=kd(s,s.FRAGMENT_SHADER,w);s.attachShader(p,y),s.attachShader(p,R),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function E(P){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(p)||"",X=s.getShaderInfoLog(y)||"",I=s.getShaderInfoLog(R)||"",Y=F.trim(),H=X.trim(),Q=I.trim(),J=!0,q=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(J=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,y,R);else{let O=Gd(s,y,"vertex"),rt=Gd(s,R,"fragment");le("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+Y+`
`+O+`
`+rt)}else Y!==""?se("WebGLProgram: Program Info Log:",Y):(H===""||Q==="")&&(q=!1);q&&(P.diagnostics={runnable:J,programLog:Y,vertexShader:{log:H,prefix:_},fragmentShader:{log:Q,prefix:x}})}s.deleteShader(y),s.deleteShader(R),g=new Vr(s,p),S=hv(s,p)}let g;this.getUniforms=function(){return g===void 0&&E(this),g};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let D=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(p,tv)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ev++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=R,this}var Sv=0,yu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Mu(t),e.set(t,n)),n}},Mu=class{constructor(t){this.id=Sv++,this.code=t,this.usedTimes=0}};function bv(i){return i===Bs||i===qa||i===Ya}function Ev(i,t,e,n,s,r){let a=new Ar,o=new yu,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(g){return l.add(g),g===0?"uv":`uv${g}`}function p(g,S,D,P,F,X){let I=P.fog,Y=F.geometry,H=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?P.environment:null,Q=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,J=t.get(g.envMap||H,Q),q=u[g.type],O=n.precision;g.precision!==null&&(O=n.getMaxPrecision(g.precision),O!==g.precision&&se("WebGLProgram.getParameters:",g.precision,"not supported, using",O,"instead."));let rt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,yt=rt!==void 0?rt.length:0,Ut=0;Y.morphAttributes.position!==void 0&&(Ut=1),Y.morphAttributes.normal!==void 0&&(Ut=2),Y.morphAttributes.color!==void 0&&(Ut=3);let te,ct,Rt,Bt;if(q){let Ot=$i[q];te=Ot.vertexShader,ct=Ot.fragmentShader}else{te=g.vertexShader,ct=g.fragmentShader;let Ot=o.getVertexShaderStage(g),oe=o.getFragmentShaderStage(g);o.update(g,Ot,oe),Rt=Ot.id,Bt=oe.id}let Kt=i.getRenderTarget(),A=i.state.buffers.depth.getReversed(),U=F.isInstancedMesh===!0,L=F.isBatchedMesh===!0,z=!!g.map,pt=!!g.matcap,mt=!!J,K=mt&&J.isPMREMTexture===!0,it=!!g.aoMap,$=!!g.lightMap,lt=!!g.bumpMap&&g.wireframe===!1,ht=!!g.normalMap,gt=!!g.displacementMap,et=!!g.emissiveMap,W=!!g.metalnessMap,V=!!g.roughnessMap,ot=g.anisotropy>0,B=g.clearcoat>0,xe=g.diffuseRoughness>0,be=g.dispersion>0,pe=g.retroreflectivity>0,bt=g.iridescence>0,Ie=g.sheen>0,$t=g.transmission>0,Qt=ot&&!!g.anisotropyMap,T=B&&!!g.clearcoatMap,v=B&&!!g.clearcoatNormalMap,Z=B&&!!g.clearcoatRoughnessMap,_t=xe&&!!g.diffuseRoughnessMap,ft=bt&&!!g.iridescenceMap,Pt=bt&&!!g.iridescenceThicknessMap,It=Ie&&!!g.sheenColorMap,at=Ie&&!!g.sheenRoughnessMap,dt=!!g.specularMap,Lt=!!g.specularColorMap,Gt=!!g.specularIntensityMap,N=$t&&!!g.transmissionMap,ut=$t&&!!g.thicknessMap,St=!!g.gradientMap,Ct=!!g.alphaMap,At=g.alphaTest>0,vt=!!g.alphaHash,ne=!!g.extensions,Mt=Yi;g.toneMapped&&(Kt===null||Kt.isXRRenderTarget===!0)&&(Mt=i.toneMapping);let ue=K?J.isCompressedCubeTexture?J.image[0].mipmaps:J.mipmaps:null,Zt={shaderID:q,shaderType:g.type,shaderName:g.name,vertexShader:te,fragmentShader:ct,defines:g.defines,customVertexShaderID:Rt,customFragmentShaderID:Bt,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:O,batching:L,batchingColor:L&&F._colorsTexture!==null,instancing:U,instancingColor:U&&F.instanceColor!==null,instancingMorph:U&&F.morphTexture!==null,outputColorSpace:Kt===null?i.outputColorSpace:Kt.isXRRenderTarget===!0?Kt.texture.colorSpace:Ae.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:z,matcap:pt,envMap:mt,envMapMode:mt&&J.mapping,envMapPMREM:K,envMapMaxLod:K?ue.length-1:null,envMapSize:K?ue[0].width:null,aoMap:it,lightMap:$,bumpMap:lt,normalMap:ht,displacementMap:gt,emissiveMap:et,normalMapObjectSpace:ht&&g.normalMapType===hd,normalMapTangentSpace:ht&&g.normalMapType===gc,packedNormalMap:ht&&g.normalMapType===gc&&bv(g.normalMap.format),metalnessMap:W,roughnessMap:V,anisotropy:ot,anisotropyMap:Qt,clearcoat:B,clearcoatMap:T,clearcoatNormalMap:v,clearcoatRoughnessMap:Z,diffuseRoughness:xe,diffuseRoughnessMap:_t,dispersion:be,retroreflection:pe,iridescence:bt,iridescenceMap:ft,iridescenceThicknessMap:Pt,sheen:Ie,sheenColorMap:It,sheenRoughnessMap:at,specularMap:dt,specularColorMap:Lt,specularIntensityMap:Gt,transmission:$t,transmissionMap:N,thicknessMap:ut,gradientMap:St,opaque:g.transparent===!1&&g.blending===Or&&g.alphaToCoverage===!1,alphaMap:Ct,alphaTest:At,alphaHash:vt,combine:g.combine,mapUv:z&&d(g.map.channel),aoMapUv:it&&d(g.aoMap.channel),lightMapUv:$&&d(g.lightMap.channel),bumpMapUv:lt&&d(g.bumpMap.channel),normalMapUv:ht&&d(g.normalMap.channel),displacementMapUv:gt&&d(g.displacementMap.channel),emissiveMapUv:et&&d(g.emissiveMap.channel),metalnessMapUv:W&&d(g.metalnessMap.channel),roughnessMapUv:V&&d(g.roughnessMap.channel),anisotropyMapUv:Qt&&d(g.anisotropyMap.channel),clearcoatMapUv:T&&d(g.clearcoatMap.channel),clearcoatNormalMapUv:v&&d(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&d(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:_t&&d(g.diffuseRoughnessMap.channel),iridescenceMapUv:ft&&d(g.iridescenceMap.channel),iridescenceThicknessMapUv:Pt&&d(g.iridescenceThicknessMap.channel),sheenColorMapUv:It&&d(g.sheenColorMap.channel),sheenRoughnessMapUv:at&&d(g.sheenRoughnessMap.channel),specularMapUv:dt&&d(g.specularMap.channel),specularColorMapUv:Lt&&d(g.specularColorMap.channel),specularIntensityMapUv:Gt&&d(g.specularIntensityMap.channel),transmissionMapUv:N&&d(g.transmissionMap.channel),thicknessMapUv:ut&&d(g.thicknessMap.channel),alphaMapUv:Ct&&d(g.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(ht||ot),vertexNormals:!!Y.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!Y.attributes.uv&&(z||Ct),fog:!!I,useFog:g.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||Y.attributes.normal===void 0&&ht===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:A,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:Y.attributes.position!==void 0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:yt,morphTextureStride:Ut,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:X.filter(Ot=>Ot.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:Mt,decodeVideoTexture:z&&g.map.isVideoTexture===!0&&Ae.getTransfer(g.map.colorSpace)===Fe,decodeVideoTextureEmissive:et&&g.emissiveMap.isVideoTexture===!0&&Ae.getTransfer(g.emissiveMap.colorSpace)===Fe,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===bn,flipSided:g.side===Zn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:ne&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ne&&g.extensions.multiDraw===!0||L)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Zt.vertexUv1s=l.has(1),Zt.vertexUv2s=l.has(2),Zt.vertexUv3s=l.has(3),l.clear(),Zt}function _(g){let S=[];if(g.shaderID?S.push(g.shaderID):(S.push(g.customVertexShaderID),S.push(g.customFragmentShaderID)),g.defines!==void 0)for(let D in g.defines)S.push(D),S.push(g.defines[D]);return g.isRawShaderMaterial===!1&&(x(S,g),m(S,g)),S.push(g.customProgramCacheKey),S.join()}function x(g,S){g.push(S.precision),g.push(S.outputColorSpace),g.push(S.envMapMode),g.push(S.envMapPMREM),g.push(S.envMapMaxLod),g.push(S.envMapSize),g.push(S.mapUv),g.push(S.alphaMapUv),g.push(S.lightMapUv),g.push(S.aoMapUv),g.push(S.bumpMapUv),g.push(S.normalMapUv),g.push(S.displacementMapUv),g.push(S.emissiveMapUv),g.push(S.metalnessMapUv),g.push(S.roughnessMapUv),g.push(S.anisotropyMapUv),g.push(S.clearcoatMapUv),g.push(S.clearcoatNormalMapUv),g.push(S.clearcoatRoughnessMapUv),g.push(S.diffuseRoughnessMapUv),g.push(S.iridescenceMapUv),g.push(S.iridescenceThicknessMapUv),g.push(S.sheenColorMapUv),g.push(S.sheenRoughnessMapUv),g.push(S.specularMapUv),g.push(S.specularColorMapUv),g.push(S.specularIntensityMapUv),g.push(S.transmissionMapUv),g.push(S.thicknessMapUv),g.push(S.combine),g.push(S.fogExp2),g.push(S.sizeAttenuation),g.push(S.morphTargetsCount),g.push(S.numSunLights),g.push(S.numDirLights),g.push(S.numPointLights),g.push(S.numSpotLights),g.push(S.numSpotLightMaps),g.push(S.numHemiLights),g.push(S.numRectAreaLights),g.push(S.numSunLightShadows),g.push(S.numDirLightShadows),g.push(S.numPointLightShadows),g.push(S.numSpotLightShadows),g.push(S.numSpotLightShadowsWithMaps),g.push(S.numLightProbeGrids),g.push(S.shadowMapType),g.push(S.toneMapping),g.push(S.numClippingPlanes),g.push(S.numClipIntersection),g.push(S.depthPacking)}function m(g,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function b(g){let S=u[g.type],D;if(S){let P=$i[S];D=Ad.clone(P.uniforms)}else D=g.uniforms;return D}function w(g,S){let D=h.get(S);return D!==void 0?++D.usedTimes:(D=new Mv(i,S,g,s),c.push(D),h.set(S,D)),D}function y(g){if(--g.usedTimes===0){let S=c.indexOf(g);c[S]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function R(g){o.remove(g)}function E(){o.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:b,acquireProgram:w,releaseProgram:y,releaseShaderCache:R,programs:c,dispose:E}}function Tv(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function wv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Yd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Zd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,p,_,x,m){let b=i[t];return b===void 0?(b={id:u.id,object:u,geometry:d,material:p,materialVariant:a(u),groupOrder:_,renderOrder:u.renderOrder,z:x,group:m},i[t]=b):(b.id=u.id,b.object=u,b.geometry=d,b.material=p,b.materialVariant=a(u),b.groupOrder=_,b.renderOrder=u.renderOrder,b.z=x,b.group=m),t++,b}function l(u,d,p,_,x,m,b){b.reversedDepth===!0&&(x=-x);let w=o(u,d,p,_,x,m);p.transmission>0?n.push(w):p.transparent===!0?s.push(w):e.push(w)}function c(u,d,p,_,x,m){let b=o(u,d,p,_,x,m);p.transmission>0?n.unshift(b):p.transparent===!0?s.unshift(b):e.unshift(b)}function h(u,d){e.length>1&&e.sort(u||wv),n.length>1&&n.sort(d||Yd),s.length>1&&s.sort(d||Yd)}function f(){for(let u=t,d=i.length;u<d;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function Av(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Zd,i.set(n,[a])):s>=r.length?(a=new Zd,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Rv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new G,color:new re};break;case"SpotLight":e={position:new G,direction:new G,color:new re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new G,color:new re,distance:0,decay:0};break;case"HemisphereLight":e={direction:new G,skyColor:new re,groundColor:new re};break;case"RectAreaLight":e={color:new re,position:new G,halfWidth:new G,halfHeight:new G};break}return i[t.id]=e,e}}}function Cv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Pv=0;function Iv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Lv(i){let t=new Rv,e=Cv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new G,r=new Oe,a=new Oe;function o(c){let h=0,f=0,u=0,d=0,p=0,_=0,x=0,m=0,b=0,w=0,y=0,R=0,E=0,g=0,S=0,D=0;c.sort(Iv);for(let F=0,X=c.length;F<X;F++){let I=c[F],Y=I.color,H=I.intensity,Q=I.distance,J=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Bs?J=I.shadow.map.texture:J=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=Y.r*H,f+=Y.g*H,u+=Y.b*H;else if(I.isSunLight){let q=t.get(I);if(q.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let O=I.shadow,rt=e.get(I);rt.shadowIntensity=O.intensity,rt.shadowBias=O.bias,rt.shadowNormalBias=O.normalBias,rt.shadowRadius=O.radius,rt.shadowMapSize.copy(O.mapSize).multiply(O.getFrameExtents()),n.sunShadow[p]=rt,n.sunShadowMap[p]=J;let yt=O.getViewportCount();for(let Ut=0;Ut<yt;Ut++)n.sunShadowMatrix[_+Ut]=O.getMatrix(Ut),n.sunShadowCascade[_+Ut]=O._cascadeData[Ut];_+=yt,p++}n.sun[d]=q,d++}else if(I.isDirectionalLight){let q=t.get(I);if(q.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let O=I.shadow,rt=e.get(I);rt.shadowIntensity=O.intensity,rt.shadowBias=O.bias,rt.shadowNormalBias=O.normalBias,rt.shadowRadius=O.radius,rt.shadowMapSize=O.mapSize,n.directionalShadow[x]=rt,n.directionalShadowMap[x]=J,n.directionalShadowMatrix[x]=I.shadow.matrix,R++}n.directional[x]=q,x++}else if(I.isSpotLight){let q=t.get(I);q.position.setFromMatrixPosition(I.matrixWorld),q.color.copy(Y).multiplyScalar(H),q.distance=Q,q.coneCos=Math.cos(I.angle),q.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),q.decay=I.decay,n.spot[b]=q;let O=I.shadow;if(I.map&&(n.spotLightMap[S]=I.map,S++,O.updateMatrices(I),I.castShadow&&D++),n.spotLightMatrix[b]=O.matrix,I.castShadow){let rt=e.get(I);rt.shadowIntensity=O.intensity,rt.shadowBias=O.bias,rt.shadowNormalBias=O.normalBias,rt.shadowRadius=O.radius,rt.shadowMapSize=O.mapSize,n.spotShadow[b]=rt,n.spotShadowMap[b]=J,g++}b++}else if(I.isRectAreaLight){let q=t.get(I);q.color.copy(Y).multiplyScalar(H),q.halfWidth.set(I.width*.5,0,0),q.halfHeight.set(0,I.height*.5,0),n.rectArea[w]=q,w++}else if(I.isPointLight){let q=t.get(I);if(q.color.copy(I.color).multiplyScalar(I.intensity),q.distance=I.distance,q.decay=I.decay,I.castShadow){let O=I.shadow,rt=e.get(I);rt.shadowIntensity=O.intensity,rt.shadowBias=O.bias,rt.shadowNormalBias=O.normalBias,rt.shadowRadius=O.radius,rt.shadowMapSize=O.mapSize,rt.shadowCameraNear=O.camera.near,rt.shadowCameraFar=O.camera.far,n.pointShadow[m]=rt,n.pointShadowMap[m]=J,n.pointShadowMatrix[m]=I.shadow.matrix,E++}n.point[m]=q,m++}else if(I.isHemisphereLight){let q=t.get(I);q.skyColor.copy(I.color).multiplyScalar(H),q.groundColor.copy(I.groundColor).multiplyScalar(H),n.hemi[y]=q,y++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=kt.LTC_FLOAT_1,n.rectAreaLTC2=kt.LTC_FLOAT_2):(n.rectAreaLTC1=kt.LTC_HALF_1,n.rectAreaLTC2=kt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let P=n.hash;(P.sunLength!==d||P.directionalLength!==x||P.pointLength!==m||P.spotLength!==b||P.rectAreaLength!==w||P.hemiLength!==y||P.numSunShadows!==p||P.numDirectionalShadows!==R||P.numPointShadows!==E||P.numSpotShadows!==g||P.numSpotMaps!==S)&&(n.sun.length=d,n.directional.length=x,n.spot.length=b,n.rectArea.length=w,n.point.length=m,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+S-D,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=D,P.sunLength=d,P.directionalLength=x,P.pointLength=m,P.spotLength=b,P.rectAreaLength=w,P.hemiLength=y,P.numSunShadows=p,P.numDirectionalShadows=R,P.numPointShadows=E,P.numSpotShadows=g,P.numSpotMaps=S,n.version=Pv++)}function l(c,h){let f=0,u=0,d=0,p=0,_=0,x=0,m=h.matrixWorldInverse;for(let b=0,w=c.length;b<w;b++){let y=c[b];if(y.isSunLight){let R=n.sun[f];R.direction.setFromMatrixPosition(y.matrixWorld),R.direction.transformDirection(m),f++}else if(y.isDirectionalLight){let R=n.directional[u];R.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(m),u++}else if(y.isSpotLight){let R=n.spot[p];R.position.setFromMatrixPosition(y.matrixWorld),R.position.applyMatrix4(m),R.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(m),p++}else if(y.isRectAreaLight){let R=n.rectArea[_];R.position.setFromMatrixPosition(y.matrixWorld),R.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),R.halfWidth.set(y.width*.5,0,0),R.halfHeight.set(0,y.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),_++}else if(y.isPointLight){let R=n.point[d];R.position.setFromMatrixPosition(y.matrixWorld),R.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){let R=n.hemi[x];R.direction.setFromMatrixPosition(y.matrixWorld),R.direction.transformDirection(m),x++}}}return{setup:o,setupView:l,state:n}}function Jd(i){let t=new Lv(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){n.push(f)}function l(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Dv(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Jd(i),t.set(s,[o])):r>=a.length?(o=new Jd(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Nv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Uv=`uniform sampler2D shadow_pass;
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
}`,Fv=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],Ov=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],$d=new Oe,Za=new G,pu=new G;function Bv(i,t,e){let n=new Ls,s=new Tt,r=new Tt,a=new $e,o=new ml,l=new gl,c={},h=e.maxTextureSize,f={[Fs]:Zn,[Zn]:Fs,[bn]:bn},u=new je({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Tt},radius:{value:4}},vertexShader:Nv,fragmentShader:Uv}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let p=new an;p.setAttribute("position",new Sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ke(p,u),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ba;let m=this.type;this.render=function(E,g,S){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||E.length===0)return;this.type===Wf&&(se("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ba);let D=i.getRenderTarget(),P=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),X=i.state;X.setBlending(Ks),X.buffers.depth.getReversed()===!0?X.buffers.color.setClear(0,0,0,0):X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);let I=m!==this.type;I&&g.traverse(function(Y){Y.material&&(Array.isArray(Y.material)?Y.material.forEach(H=>H.needsUpdate=!0):Y.material.needsUpdate=!0)});for(let Y=0,H=E.length;Y<H;Y++){let Q=E[Y],J=Q.shadow;if(J===void 0){se("WebGLShadowMap:",Q,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;s.copy(J.mapSize);let q=J.getFrameExtents();s.multiply(q),r.copy(J.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/q.x),s.x=r.x*q.x,J.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/q.y),s.y=r.y*q.y,J.mapSize.y=r.y));let O=i.state.buffers.depth.getReversed();if(J.camera._reversedDepth=O,J.map===null||I===!0){if(J.map!==null&&(J.map.depthTexture!==null&&(J.map.depthTexture.dispose(),J.map.depthTexture=null),J.map.dispose()),this.type===Fr){if(Q.isPointLight){se("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}J.map=new Fn(s.x,s.y,{format:Bs,type:ci,minFilter:An,magFilter:An,generateMipmaps:!1}),J.map.texture.name=Q.name+".shadowMap",J.map.depthTexture=new hs(s.x,s.y,yi),J.map.depthTexture.name=Q.name+".shadowMapDepth",J.map.depthTexture.format=Vi,J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=hn,J.map.depthTexture.magFilter=hn}else Q.isPointLight?(J.map=new $a(s.x),J.map.depthTexture=new ya(s.x,Ui)):(J.map=new Fn(s.x,s.y),J.map.depthTexture=new hs(s.x,s.y,Ui)),J.map.depthTexture.name=Q.name+".shadowMap",J.map.depthTexture.format=Vi,this.type===Ba?(J.map.depthTexture.compareFunction=O?jh:Kh,J.map.depthTexture.minFilter=An,J.map.depthTexture.magFilter=An):(J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=hn,J.map.depthTexture.magFilter=hn);J.camera.updateProjectionMatrix()}J.map.isWebGLCubeRenderTarget!==!0&&(J.map.width!==s.x||J.map.height!==s.y)&&J.map.setSize(s.x,s.y);let rt=J.map.isWebGLCubeRenderTarget?6:J.getViewportCount();Q.isPointLight!==!0&&J.updateMatrices(Q,S);let yt=(J.camera.layers.mask&4294967294)!==0?J.camera.layers:S.layers;for(let Ut=0;Ut<rt;Ut++){let te=J.getCamera(Ut);if(Q.isPointLight){let ct=J.camera,Rt=J.matrix,Bt=Q.distance||ct.far;Bt!==ct.far&&(ct.far=Bt,ct.updateProjectionMatrix()),Za.setFromMatrixPosition(Q.matrixWorld),ct.position.copy(Za),pu.copy(ct.position),pu.add(Fv[Ut]),ct.up.copy(Ov[Ut]),ct.lookAt(pu),ct.updateMatrixWorld(),Rt.makeTranslation(-Za.x,-Za.y,-Za.z),$d.multiplyMatrices(ct.projectionMatrix,ct.matrixWorldInverse),J._frustum.setFromProjectionMatrix($d,ct.coordinateSystem,ct.reversedDepth)}if(J.map.isWebGLCubeRenderTarget)i.setRenderTarget(J.map,Ut),i.clear();else{Ut===0&&(i.setRenderTarget(J.map),i.clear());let ct=J.getViewport(Ut);a.set(r.x*ct.x,r.y*ct.y,r.x*ct.z,r.y*ct.w),X.viewport(a)}n=J.getFrustum(Ut),y(g,S,te,Q,yt,this.type)}J.isPointLightShadow!==!0&&this.type===Fr&&b(J,S),J.needsUpdate=!1}m=this.type,x.needsUpdate=!1,i.setRenderTarget(D,P,F)};function b(E,g){let S=t.update(_);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null?E.mapPass=new Fn(s.x,s.y,{format:Bs,type:ci}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(g,null,S,u,_,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(g,null,S,d,_,null)}function w(E,g,S,D){let P=null,F=S.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(F!==void 0)P=F;else if(P=S.isPointLight===!0?l:o,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let X=P.uuid,I=g.uuid,Y=c[X];Y===void 0&&(Y={},c[X]=Y);let H=Y[I];H===void 0&&(H=P.clone(),Y[I]=H,g.addEventListener("dispose",R)),P=H}if(P.visible=g.visible,P.wireframe=g.wireframe,D===Fr?P.side=g.shadowSide!==null?g.shadowSide:g.side:P.side=g.shadowSide!==null?g.shadowSide:f[g.side],P.alphaMap=g.alphaMap,P.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,P.map=g.map,P.clipShadows=g.clipShadows,P.clippingPlanes=g.clippingPlanes,P.clipIntersection=g.clipIntersection,P.displacementMap=g.displacementMap,P.displacementScale=g.displacementScale,P.displacementBias=g.displacementBias,P.wireframeLinewidth=g.wireframeLinewidth,P.linewidth=g.linewidth,S.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let X=i.properties.get(P);X.light=S}return P}function y(E,g,S,D,P,F){if(E.visible===!1)return;if(E.layers.test(P)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&F===Fr)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,E.matrixWorld);let Y=t.update(E),H=E.material;if(Array.isArray(H)){let Q=Y.groups;for(let J=0,q=Q.length;J<q;J++){let O=Q[J],rt=H[O.materialIndex];if(rt&&rt.visible){let yt=w(E,rt,D,F);E.onBeforeShadow(i,E,g,S,Y,yt,O),i.renderBufferDirect(S,null,Y,yt,E,O),E.onAfterShadow(i,E,g,S,Y,yt,O)}}}else if(H.visible){let Q=w(E,H,D,F);E.onBeforeShadow(i,E,g,S,Y,Q,null),i.renderBufferDirect(S,null,Y,Q,E,null),E.onAfterShadow(i,E,g,S,Y,Q,null)}}let I=E.children;for(let Y=0,H=I.length;Y<H;Y++)y(I[Y],g,S,D,P,F)}function R(E){E.target.removeEventListener("dispose",R);for(let S in c){let D=c[S],P=E.target.uuid;P in D&&(D[P].dispose(),delete D[P])}}}function zv(i,t){function e(){let N=!1,ut=new $e,St=null,Ct=new $e(0,0,0,0);return{setMask:function(At){St!==At&&!N&&(i.colorMask(At,At,At,At),St=At)},setLocked:function(At){N=At},setClear:function(At,vt,ne,Mt,ue){ue===!0&&(At*=Mt,vt*=Mt,ne*=Mt),ut.set(At,vt,ne,Mt),Ct.equals(ut)===!1&&(i.clearColor(At,vt,ne,Mt),Ct.copy(ut))},reset:function(){N=!1,St=null,Ct.set(-1,0,0,0)}}}function n(){let N=!1,ut=!1,St=null,Ct=null,At=null;return{setReversed:function(vt){if(ut!==vt){let ne=t.get("EXT_clip_control");vt?ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.ZERO_TO_ONE_EXT):ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.NEGATIVE_ONE_TO_ONE_EXT),ut=vt;let Mt=At;At=null,this.setClear(Mt)}},getReversed:function(){return ut},setTest:function(vt){vt?A(i.DEPTH_TEST):U(i.DEPTH_TEST)},setMask:function(vt){St!==vt&&!N&&(i.depthMask(vt),St=vt)},setFunc:function(vt){if(ut&&(vt=Md[vt]),Ct!==vt){switch(vt){case Xo:i.depthFunc(i.NEVER);break;case qo:i.depthFunc(i.ALWAYS);break;case Yo:i.depthFunc(i.LESS);break;case Sr:i.depthFunc(i.LEQUAL);break;case Zo:i.depthFunc(i.EQUAL);break;case Jo:i.depthFunc(i.GEQUAL);break;case $o:i.depthFunc(i.GREATER);break;case Ko:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ct=vt}},setLocked:function(vt){N=vt},setClear:function(vt){At!==vt&&(At=vt,ut&&(vt=1-vt),i.clearDepth(vt))},reset:function(){N=!1,St=null,Ct=null,At=null,ut=!1}}}function s(){let N=!1,ut=null,St=null,Ct=null,At=null,vt=null,ne=null,Mt=null,ue=null;return{setTest:function(Zt){N||(Zt?A(i.STENCIL_TEST):U(i.STENCIL_TEST))},setMask:function(Zt){ut!==Zt&&!N&&(i.stencilMask(Zt),ut=Zt)},setFunc:function(Zt,Ot,oe){(St!==Zt||Ct!==Ot||At!==oe)&&(i.stencilFunc(Zt,Ot,oe),St=Zt,Ct=Ot,At=oe)},setOp:function(Zt,Ot,oe){(vt!==Zt||ne!==Ot||Mt!==oe)&&(i.stencilOp(Zt,Ot,oe),vt=Zt,ne=Ot,Mt=oe)},setLocked:function(Zt){N=Zt},setClear:function(Zt){ue!==Zt&&(i.clearStencil(Zt),ue=Zt)},reset:function(){N=!1,ut=null,St=null,Ct=null,At=null,vt=null,ne=null,Mt=null,ue=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},f={},u={},d=new WeakMap,p=[],_=null,x=!1,m=null,b=null,w=null,y=null,R=null,E=null,g=null,S=new re(0,0,0),D=0,P=!1,F=null,X=null,I=null,Y=null,H=null,Q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J=!1,q=0,O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(O)[1]),J=q>=1):O.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),J=q>=2);let rt=null,yt={},Ut=i.getParameter(i.SCISSOR_BOX),te=i.getParameter(i.VIEWPORT),ct=new $e().fromArray(Ut),Rt=new $e().fromArray(te);function Bt(N,ut,St,Ct){let At=new Uint8Array(4),vt=i.createTexture();i.bindTexture(N,vt),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ne=0;ne<St;ne++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(ut,0,i.RGBA,1,1,Ct,0,i.RGBA,i.UNSIGNED_BYTE,At):i.texImage2D(ut+ne,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,At);return vt}let Kt={};Kt[i.TEXTURE_2D]=Bt(i.TEXTURE_2D,i.TEXTURE_2D,1),Kt[i.TEXTURE_CUBE_MAP]=Bt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Kt[i.TEXTURE_2D_ARRAY]=Bt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Kt[i.TEXTURE_3D]=Bt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),A(i.DEPTH_TEST),a.setFunc(Sr),ht(!1),gt(Ph),A(i.CULL_FACE),$(Ks);function A(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function U(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function L(N,ut){return N===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===ut&&u[i.READ_FRAMEBUFFER]===ut?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ut),u[i.DRAW_FRAMEBUFFER]=ut,u[i.READ_FRAMEBUFFER]=ut,!0):u[N]===ut?!1:(i.bindFramebuffer(N,ut),u[N]=ut,!0)}function z(N){return N===i.FRAMEBUFFER&&(N=i.DRAW_FRAMEBUFFER),u[N]||null}function pt(N,ut){let St=p,Ct=!1;if(N){St=d.get(ut),St===void 0&&(St=[],d.set(ut,St));let At=N.textures;if(St.length!==At.length||St[0]!==i.COLOR_ATTACHMENT0){for(let vt=0,ne=At.length;vt<ne;vt++)St[vt]=i.COLOR_ATTACHMENT0+vt;St.length=At.length,Ct=!0}}else St[0]!==i.BACK&&(St[0]=i.BACK,Ct=!0);Ct&&i.drawBuffers(St)}function mt(N){return _!==N?(i.useProgram(N),_=N,!0):!1}let K={[js]:i.FUNC_ADD,[Xf]:i.FUNC_SUBTRACT,[qf]:i.FUNC_REVERSE_SUBTRACT};K[Yf]=i.MIN,K[Zf]=i.MAX;let it={[Jf]:i.ZERO,[Il]:i.ONE,[$f]:i.SRC_COLOR,[Dh]:i.SRC_ALPHA,[ed]:i.SRC_ALPHA_SATURATE,[Qf]:i.DST_COLOR,[Kf]:i.DST_ALPHA,[Ll]:i.ONE_MINUS_SRC_COLOR,[Nh]:i.ONE_MINUS_SRC_ALPHA,[td]:i.ONE_MINUS_DST_COLOR,[jf]:i.ONE_MINUS_DST_ALPHA,[nd]:i.CONSTANT_COLOR,[id]:i.ONE_MINUS_CONSTANT_COLOR,[sd]:i.CONSTANT_ALPHA,[rd]:i.ONE_MINUS_CONSTANT_ALPHA};function $(N,ut,St,Ct,At,vt,ne,Mt,ue,Zt){if(N===Ks){x===!0&&(U(i.BLEND),x=!1);return}if(x===!1&&(A(i.BLEND),x=!0),N!==Pl){if(N!==m||Zt!==P){if((b!==js||R!==js)&&(i.blendEquation(i.FUNC_ADD),b=js,R=js),Zt)switch(N){case Or:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case fs:i.blendFunc(i.ONE,i.ONE);break;case Ih:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Lh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:le("WebGLState: Invalid blending: ",N);break}else switch(N){case Or:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case fs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ih:le("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Lh:le("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:le("WebGLState: Invalid blending: ",N);break}w=null,y=null,E=null,g=null,S.set(0,0,0),D=0,m=N,P=Zt}return}At=At||ut,vt=vt||St,ne=ne||Ct,(ut!==b||At!==R)&&(i.blendEquationSeparate(K[ut],K[At]),b=ut,R=At),(St!==w||Ct!==y||vt!==E||ne!==g)&&(i.blendFuncSeparate(it[St],it[Ct],it[vt],it[ne]),w=St,y=Ct,E=vt,g=ne),(Mt.equals(S)===!1||ue!==D)&&(i.blendColor(Mt.r,Mt.g,Mt.b,ue),S.copy(Mt),D=ue),m=N,P=!1}function lt(N,ut){N.side===bn?U(i.CULL_FACE):A(i.CULL_FACE);let St=N.side===Zn;ut&&(St=!St),ht(St),N.blending===Or&&N.transparent===!1?$(Ks):$(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let Ct=N.stencilWrite;o.setTest(Ct),Ct&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),W(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?A(i.SAMPLE_ALPHA_TO_COVERAGE):U(i.SAMPLE_ALPHA_TO_COVERAGE)}function ht(N){F!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),F=N)}function gt(N){N!==Gf?(A(i.CULL_FACE),N!==X&&(N===Ph?i.cullFace(i.BACK):N===Hf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):U(i.CULL_FACE),X=N}function et(N){N!==I&&(J&&i.lineWidth(N),I=N)}function W(N,ut,St){N?(A(i.POLYGON_OFFSET_FILL),(Y!==ut||H!==St)&&(Y=ut,H=St,a.getReversed()&&(ut=-ut,St=-St),i.polygonOffset(ut,St))):U(i.POLYGON_OFFSET_FILL)}function V(N){N?A(i.SCISSOR_TEST):U(i.SCISSOR_TEST)}function ot(N){N===void 0&&(N=i.TEXTURE0+Q-1),rt!==N&&(i.activeTexture(N),rt=N)}function B(N,ut,St){St===void 0&&(rt===null?St=i.TEXTURE0+Q-1:St=rt);let Ct=yt[St];Ct===void 0&&(Ct={type:void 0,texture:void 0},yt[St]=Ct),(Ct.type!==N||Ct.texture!==ut)&&(rt!==St&&(i.activeTexture(St),rt=St),i.bindTexture(N,ut||Kt[N]),Ct.type=N,Ct.texture=ut)}function xe(){let N=yt[rt];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function be(){try{i.compressedTexImage2D(...arguments)}catch(N){le("WebGLState:",N)}}function pe(){try{i.compressedTexImage3D(...arguments)}catch(N){le("WebGLState:",N)}}function bt(){try{i.texSubImage2D(...arguments)}catch(N){le("WebGLState:",N)}}function Ie(){try{i.texSubImage3D(...arguments)}catch(N){le("WebGLState:",N)}}function $t(){try{i.compressedTexSubImage2D(...arguments)}catch(N){le("WebGLState:",N)}}function Qt(){try{i.compressedTexSubImage3D(...arguments)}catch(N){le("WebGLState:",N)}}function T(){try{i.texStorage2D(...arguments)}catch(N){le("WebGLState:",N)}}function v(){try{i.texStorage3D(...arguments)}catch(N){le("WebGLState:",N)}}function Z(){try{i.texImage2D(...arguments)}catch(N){le("WebGLState:",N)}}function _t(){try{i.texImage3D(...arguments)}catch(N){le("WebGLState:",N)}}function ft(N){return f[N]!==void 0?f[N]:i.getParameter(N)}function Pt(N,ut){f[N]!==ut&&(i.pixelStorei(N,ut),f[N]=ut)}function It(N){ct.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),ct.copy(N))}function at(N){Rt.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),Rt.copy(N))}function dt(N,ut){let St=c.get(ut);St===void 0&&(St=new WeakMap,c.set(ut,St));let Ct=St.get(N);Ct===void 0&&(Ct=i.getUniformBlockIndex(ut,N.name),i.uniformBlockBinding(ut,Ct,Ct),St.set(N,Ct))}function Lt(N,ut,St){let At=c.get(ut).get(N);l[At]!==St&&(i.bindBufferBase(i.UNIFORM_BUFFER,At,St),l[At]=St)}function Gt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},rt=null,yt={},u={},l={},d=new WeakMap,p=[],_=null,x=!1,m=null,b=null,w=null,y=null,R=null,E=null,g=null,S=new re(0,0,0),D=0,P=!1,F=null,X=null,I=null,Y=null,H=null,ct.set(0,0,i.canvas.width,i.canvas.height),Rt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:A,disable:U,bindFramebuffer:L,getBoundFramebuffer:z,drawBuffers:pt,useProgram:mt,setBlending:$,setMaterial:lt,setFlipSided:ht,setCullFace:gt,setLineWidth:et,setPolygonOffset:W,setScissorTest:V,activeTexture:ot,bindTexture:B,unbindTexture:xe,compressedTexImage2D:be,compressedTexImage3D:pe,texImage2D:Z,texImage3D:_t,pixelStorei:Pt,getParameter:ft,updateUBOMapping:dt,uniformBlockBinding:Lt,texStorage2D:T,texStorage3D:v,texSubImage2D:bt,texSubImage3D:Ie,compressedTexSubImage2D:$t,compressedTexSubImage3D:Qt,scissor:It,viewport:at,reset:Gt}}function kv(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Tt,h=new WeakMap,f=new Set,u,d=new WeakMap,p=new Set,_=new FinalizationRegistry(T=>p.delete(T)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(T,v){return x?new OffscreenCanvas(T,v):ua("canvas")}function b(T,v,Z){let _t=1,ft=Qt(T);if((ft.width>Z||ft.height>Z)&&(_t=Z/Math.max(ft.width,ft.height)),_t<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let Pt=Math.floor(_t*ft.width),It=Math.floor(_t*ft.height);u===void 0&&(u=m(Pt,It));let at=v?m(Pt,It):u;return at.width=Pt,at.height=It,at.getContext("2d").drawImage(T,0,0,Pt,It),se("WebGLRenderer: Texture has been resized from ("+ft.width+"x"+ft.height+") to ("+Pt+"x"+It+")."),at}else return"data"in T&&se("WebGLRenderer: Image in DataTexture is too big ("+ft.width+"x"+ft.height+")."),T;return T}function w(T){return T.type===yi&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:T.generateMipmaps}function y(T){i.generateMipmap(T)}function R(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(T,v,Z,_t,ft,Pt=!1){if(T!==null){if(i[T]!==void 0)return i[T];se("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let It;_t&&(It=t.get("EXT_texture_norm16"),It||se("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let at=v;if(v===i.RED&&(Z===i.FLOAT&&(at=i.R32F),Z===i.HALF_FLOAT&&(at=i.R16F),Z===i.UNSIGNED_BYTE&&(at=i.R8),Z===i.UNSIGNED_SHORT&&It&&(at=It.R16_EXT),Z===i.SHORT&&It&&(at=It.R16_SNORM_EXT)),v===i.RED_INTEGER&&(Z===i.UNSIGNED_BYTE&&(at=i.R8UI),Z===i.UNSIGNED_SHORT&&(at=i.R16UI),Z===i.UNSIGNED_INT&&(at=i.R32UI),Z===i.BYTE&&(at=i.R8I),Z===i.SHORT&&(at=i.R16I),Z===i.INT&&(at=i.R32I)),v===i.RG&&(Z===i.FLOAT&&(at=i.RG32F),Z===i.HALF_FLOAT&&(at=i.RG16F),Z===i.UNSIGNED_BYTE&&(at=i.RG8),Z===i.UNSIGNED_SHORT&&It&&(at=It.RG16_EXT),Z===i.SHORT&&It&&(at=It.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(Z===i.UNSIGNED_BYTE&&(at=i.RG8UI),Z===i.UNSIGNED_SHORT&&(at=i.RG16UI),Z===i.UNSIGNED_INT&&(at=i.RG32UI),Z===i.BYTE&&(at=i.RG8I),Z===i.SHORT&&(at=i.RG16I),Z===i.INT&&(at=i.RG32I)),v===i.RGB_INTEGER&&(Z===i.UNSIGNED_BYTE&&(at=i.RGB8UI),Z===i.UNSIGNED_SHORT&&(at=i.RGB16UI),Z===i.UNSIGNED_INT&&(at=i.RGB32UI),Z===i.BYTE&&(at=i.RGB8I),Z===i.SHORT&&(at=i.RGB16I),Z===i.INT&&(at=i.RGB32I)),v===i.RGBA_INTEGER&&(Z===i.UNSIGNED_BYTE&&(at=i.RGBA8UI),Z===i.UNSIGNED_SHORT&&(at=i.RGBA16UI),Z===i.UNSIGNED_INT&&(at=i.RGBA32UI),Z===i.BYTE&&(at=i.RGBA8I),Z===i.SHORT&&(at=i.RGBA16I),Z===i.INT&&(at=i.RGBA32I)),v===i.RGB&&(Z===i.UNSIGNED_SHORT&&It&&(at=It.RGB16_EXT),Z===i.SHORT&&It&&(at=It.RGB16_SNORM_EXT),Z===i.UNSIGNED_INT_5_9_9_9_REV&&(at=i.RGB9_E5),Z===i.UNSIGNED_INT_10F_11F_11F_REV&&(at=i.R11F_G11F_B10F)),v===i.RGBA){let dt=Pt?ha:Ae.getTransfer(ft);Z===i.FLOAT&&(at=i.RGBA32F),Z===i.HALF_FLOAT&&(at=i.RGBA16F),Z===i.UNSIGNED_BYTE&&(at=dt===Fe?i.SRGB8_ALPHA8:i.RGBA8),Z===i.UNSIGNED_SHORT&&It&&(at=It.RGBA16_EXT),Z===i.SHORT&&It&&(at=It.RGBA16_SNORM_EXT),Z===i.UNSIGNED_SHORT_4_4_4_4&&(at=i.RGBA4),Z===i.UNSIGNED_SHORT_5_5_5_1&&(at=i.RGB5_A1)}return(at===i.R16F||at===i.R32F||at===i.RG16F||at===i.RG32F||at===i.RGBA16F||at===i.RGBA32F)&&t.get("EXT_color_buffer_float"),at}function g(T,v){let Z;return T?v===null||v===Ui||v===Qs?Z=i.DEPTH24_STENCIL8:v===yi?Z=i.DEPTH32F_STENCIL8:v===Br&&(Z=i.DEPTH24_STENCIL8,se("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Ui||v===Qs?Z=i.DEPTH_COMPONENT24:v===yi?Z=i.DEPTH_COMPONENT32F:v===Br&&(Z=i.DEPTH_COMPONENT16),Z}function S(T,v){return w(T)===!0||T.isFramebufferTexture&&T.minFilter!==hn&&T.minFilter!==An?Math.log2(Math.max(v.width,v.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?v.mipmaps.length:1}function D(T){let v=new WeakRef(T);n.get(T).__ref=v,p.add(v),_.register(T,v,v)}function P(T){let v=n.get(T).__ref;v!==void 0&&(p.delete(v),_.unregister(v))}function F(T){I(T.target)}function X(T){Y(T.target)}function I(T){T.removeEventListener("dispose",F),P(T),Q(T),T.isVideoTexture&&h.delete(T),T.isHTMLTexture&&f.delete(T)}function Y(T){T.removeEventListener("dispose",X),P(T),q(T)}function H(){for(let T of p){let v=T.deref();v!==void 0&&(v.isRenderTarget===!0?Y(v):I(v))}p.clear(),f.clear()}function Q(T){let v=n.get(T);if(v.__webglInit===void 0)return;let Z=T.source,_t=d.get(Z);if(_t){let ft=_t[v.__cacheKey];ft.usedTimes--,ft.usedTimes===0&&J(T),Object.keys(_t).length===0&&d.delete(Z)}n.remove(T)}function J(T){let v=n.get(T);i.deleteTexture(v.__webglTexture);let Z=T.source,_t=d.get(Z);delete _t[v.__cacheKey],a.memory.textures--}function q(T){let v=n.get(T);v.__depthDisposeCallback&&v.__depthDisposeCallback();let Z=T.depthTexture;if(Z&&Z.renderTarget===T&&I(Z),T.isWebGLCubeRenderTarget)for(let ft=0;ft<6;ft++){if(Array.isArray(v.__webglFramebuffer[ft]))for(let Pt=0;Pt<v.__webglFramebuffer[ft].length;Pt++)i.deleteFramebuffer(v.__webglFramebuffer[ft][Pt]);else i.deleteFramebuffer(v.__webglFramebuffer[ft]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[ft])}else{if(Array.isArray(v.__webglFramebuffer))for(let ft=0;ft<v.__webglFramebuffer.length;ft++)i.deleteFramebuffer(v.__webglFramebuffer[ft]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let ft=0;ft<v.__webglColorRenderbuffer.length;ft++)v.__webglColorRenderbuffer[ft]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[ft]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let _t=T.textures;for(let ft=0,Pt=_t.length;ft<Pt;ft++){let It=n.get(_t[ft]);It.__webglTexture&&(i.deleteTexture(It.__webglTexture),a.memory.textures--),n.remove(_t[ft])}n.remove(T)}let O=0;function rt(){O=0}function yt(){return O}function Ut(T){O=T}function te(){let T=O;return T>=s.maxTextures&&se("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+s.maxTextures),O+=1,T}function ct(T){let v=[];return v.push(T.wrapS),v.push(T.wrapT),v.push(T.wrapR||0),v.push(T.magFilter),v.push(T.minFilter),v.push(T.anisotropy),v.push(T.internalFormat),v.push(T.format),v.push(T.type),v.push(T.generateMipmaps),v.push(T.mipmapsAutoUpdate),v.push(T.premultiplyAlpha),v.push(T.flipY),v.push(T.unpackAlignment),v.push(T.colorSpace),v.join()}function Rt(T,v){let Z=n.get(T);if(T.isVideoTexture&&Ie(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&Z.__version!==T.version){let _t=T.image;if(_t===null)se("WebGLRenderer: Texture marked for update but no image data found.");else if(_t.complete===!1)se("WebGLRenderer: Texture marked for update but image is incomplete");else{$(Z,T,v);return}}else T.isExternalTexture&&(Z.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,Z.__webglTexture,i.TEXTURE0+v)}function Bt(T,v){let Z=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&Z.__version!==T.version){$(Z,T,v);return}else T.isExternalTexture&&(Z.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,Z.__webglTexture,i.TEXTURE0+v)}function Kt(T,v){let Z=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&Z.__version!==T.version){$(Z,T,v);return}e.bindTexture(i.TEXTURE_3D,Z.__webglTexture,i.TEXTURE0+v)}function A(T,v){let Z=n.get(T);if(T.version>0&&Z.__version!==T.version){lt(Z,T,v);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+v)}let U={[Cs]:i.REPEAT,[gi]:i.CLAMP_TO_EDGE,[br]:i.MIRRORED_REPEAT},L={[hn]:i.NEAREST,[Dl]:i.NEAREST_MIPMAP_NEAREST,[Hh]:i.NEAREST_MIPMAP_LINEAR,[An]:i.LINEAR,[ld]:i.LINEAR_MIPMAP_NEAREST,[Ni]:i.LINEAR_MIPMAP_LINEAR},z={[fd]:i.NEVER,[Qh]:i.ALWAYS,[dd]:i.LESS,[Kh]:i.LEQUAL,[pd]:i.EQUAL,[jh]:i.GEQUAL,[md]:i.GREATER,[gd]:i.NOTEQUAL};function pt(T,v){let Z=v.magFilter,_t=v.minFilter;if(v.type===yi&&v.format!==Vi&&v.format!==Zi&&t.has("OES_texture_float_linear")===!1&&((Z!==hn||_t!==hn&&_t!==Dl)&&_i("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Z=hn,_t=_t!==hn&&_t!==An&&v.mipmaps.length>0?Dl:hn),i.texParameteri(T,i.TEXTURE_WRAP_S,U[v.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,U[v.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,U[v.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,L[Z]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,L[_t]),v.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,z[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===hn||v.minFilter!==Hh&&v.minFilter!==Ni||v.type===yi&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let ft=t.get("EXT_texture_filter_anisotropic");i.texParameterf(T,ft.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function mt(T,v){let Z=!1;T.__webglInit===void 0&&(T.__webglInit=!0,v.addEventListener("dispose",F),D(v));let _t=v.source,ft=d.get(_t);ft===void 0&&(ft={},d.set(_t,ft));let Pt=ct(v);if(Pt!==T.__cacheKey){ft[Pt]===void 0&&(ft[Pt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Z=!0),ft[Pt].usedTimes++;let It=ft[T.__cacheKey];It!==void 0&&(ft[T.__cacheKey].usedTimes--,It.usedTimes===0&&J(v)),T.__cacheKey=Pt,T.__webglTexture=ft[Pt].texture}return Z}function K(T,v,Z){return Math.floor(Math.floor(T/Z)/v)}function it(T,v,Z,_t){let Pt=T.updateRanges;if(Pt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,Z,_t,v.data);else{Pt.sort((Gt,N)=>Gt.start-N.start);let It=0;for(let Gt=1;Gt<Pt.length;Gt++){let N=Pt[It],ut=Pt[Gt],St=N.start+N.count,Ct=K(ut.start,v.width,4),At=K(N.start,v.width,4);ut.start<=St+1&&Ct===At&&K(ut.start+ut.count-1,v.width,4)===Ct?N.count=Math.max(N.count,ut.start+ut.count-N.start):(++It,Pt[It]=ut)}Pt.length=It+1;let at=e.getParameter(i.UNPACK_ROW_LENGTH),dt=e.getParameter(i.UNPACK_SKIP_PIXELS),Lt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let Gt=0,N=Pt.length;Gt<N;Gt++){let ut=Pt[Gt],St=Math.floor(ut.start/4),Ct=Math.ceil(ut.count/4),At=St%v.width,vt=Math.floor(St/v.width),ne=Ct,Mt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,At),e.pixelStorei(i.UNPACK_SKIP_ROWS,vt),e.texSubImage2D(i.TEXTURE_2D,0,At,vt,ne,Mt,Z,_t,v.data)}T.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,at),e.pixelStorei(i.UNPACK_SKIP_PIXELS,dt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Lt)}}function $(T,v,Z){let _t=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(_t=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(_t=i.TEXTURE_3D);let ft=mt(T,v),Pt=v.source;e.bindTexture(_t,T.__webglTexture,i.TEXTURE0+Z);let It=n.get(Pt);if(Pt.version!==It.__version||ft===!0){if(e.activeTexture(i.TEXTURE0+Z),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let Mt=Ae.getPrimaries(Ae.workingColorSpace),ue=v.colorSpace===ps?null:Ae.getPrimaries(v.colorSpace),Zt=v.colorSpace===ps||Mt===ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Zt)}e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let dt=b(v.image,!1,s.maxTextureSize);dt=$t(v,dt);let Lt=r.convert(v.format,v.colorSpace),Gt=r.convert(v.type),N=E(v.internalFormat,Lt,Gt,v.normalized,v.colorSpace,v.isVideoTexture);pt(_t,v);let ut,St=v.mipmaps,Ct=v.isVideoTexture!==!0,At=It.__version===void 0||ft===!0,vt=Pt.dataReady,ne=S(v,dt);if(v.isDepthTexture)N=g(v.format===Zi,v.type),At&&(Ct?e.texStorage2D(i.TEXTURE_2D,1,N,dt.width,dt.height):e.texImage2D(i.TEXTURE_2D,0,N,dt.width,dt.height,0,Lt,Gt,null));else if(v.isDataTexture)if(St.length>0){Ct&&At&&e.texStorage2D(i.TEXTURE_2D,ne,N,St[0].width,St[0].height);for(let Mt=0,ue=St.length;Mt<ue;Mt++)ut=St[Mt],Ct?vt&&e.texSubImage2D(i.TEXTURE_2D,Mt,0,0,ut.width,ut.height,Lt,Gt,ut.data):e.texImage2D(i.TEXTURE_2D,Mt,N,ut.width,ut.height,0,Lt,Gt,ut.data);v.generateMipmaps=!1}else Ct?(At&&e.texStorage2D(i.TEXTURE_2D,ne,N,dt.width,dt.height),vt&&it(v,dt,Lt,Gt)):e.texImage2D(i.TEXTURE_2D,0,N,dt.width,dt.height,0,Lt,Gt,dt.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){Ct&&At&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ne,N,St[0].width,St[0].height,dt.depth);for(let Mt=0,ue=St.length;Mt<ue;Mt++)if(ut=St[Mt],v.format!==Fi)if(Lt!==null)if(Ct){if(vt)if(v.layerUpdates.size>0){let Zt=ou(ut.width,ut.height,v.format,v.type);for(let Ot of v.layerUpdates){let oe=ut.data.subarray(Ot*Zt/ut.data.BYTES_PER_ELEMENT,(Ot+1)*Zt/ut.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Mt,0,0,Ot,ut.width,ut.height,1,Lt,oe)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Mt,0,0,0,ut.width,ut.height,dt.depth,Lt,ut.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Mt,N,ut.width,ut.height,dt.depth,0,ut.data,0,0);else se("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ct?vt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Mt,0,0,0,ut.width,ut.height,dt.depth,Lt,Gt,ut.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Mt,N,ut.width,ut.height,dt.depth,0,Lt,Gt,ut.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{Ct&&At&&e.texStorage2D(i.TEXTURE_2D,ne,N,St[0].width,St[0].height);for(let Mt=0,ue=St.length;Mt<ue;Mt++)ut=St[Mt],v.format!==Fi?Lt!==null?Ct?vt&&e.compressedTexSubImage2D(i.TEXTURE_2D,Mt,0,0,ut.width,ut.height,Lt,ut.data):e.compressedTexImage2D(i.TEXTURE_2D,Mt,N,ut.width,ut.height,0,ut.data):se("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ct?vt&&e.texSubImage2D(i.TEXTURE_2D,Mt,0,0,ut.width,ut.height,Lt,Gt,ut.data):e.texImage2D(i.TEXTURE_2D,Mt,N,ut.width,ut.height,0,Lt,Gt,ut.data)}else if(v.isDataArrayTexture)if(Ct){if(At&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ne,N,dt.width,dt.height,dt.depth),vt)if(v.layerUpdates.size>0){let Mt=ou(dt.width,dt.height,v.format,v.type);for(let ue of v.layerUpdates){let Zt=dt.data.subarray(ue*Mt/dt.data.BYTES_PER_ELEMENT,(ue+1)*Mt/dt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ue,dt.width,dt.height,1,Lt,Gt,Zt)}v.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,dt.width,dt.height,dt.depth,Lt,Gt,dt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,N,dt.width,dt.height,dt.depth,0,Lt,Gt,dt.data);else if(v.isData3DTexture)Ct?(At&&e.texStorage3D(i.TEXTURE_3D,ne,N,dt.width,dt.height,dt.depth),vt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,dt.width,dt.height,dt.depth,Lt,Gt,dt.data)):e.texImage3D(i.TEXTURE_3D,0,N,dt.width,dt.height,dt.depth,0,Lt,Gt,dt.data);else if(v.isFramebufferTexture){if(At)if(Ct)e.texStorage2D(i.TEXTURE_2D,ne,N,dt.width,dt.height);else{let Mt=dt.width,ue=dt.height;for(let Zt=0;Zt<ne;Zt++)e.texImage2D(i.TEXTURE_2D,Zt,N,Mt,ue,0,Lt,Gt,null),Mt>>=1,ue>>=1}}else if(v.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let Mt=i.canvas;if(Mt.getAttribute("content")!=="drawable"&&Mt.setAttribute("content","drawable"),dt.hasAttribute("drawable")||dt.setAttribute("drawable",""),dt.parentNode!==Mt){Mt.appendChild(dt),f.add(v),Mt.onpaint=oe=>{let on=oe.changedElements;for(let Jn of f)on.includes(Jn.image)&&(Jn.needsUpdate=!0)},Mt.requestPaint();return}let ue;try{ue=Mt.getElementImageDefaultSize(dt)}catch(oe){if(oe.name!=="InvalidStateError")throw oe;Mt.requestPaint();return}let Zt=Math.ceil(ue.width),Ot=Math.ceil(ue.height);if(Zt===0||Ot===0)return;(At||T.__width!==Zt||T.__height!==Ot)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Zt,Ot,0,i.RGBA,i.UNSIGNED_BYTE,null),T.__width=Zt,T.__height=Ot),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,dt,{width:Zt,height:Ot}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(St.length>0){if(Ct&&At){let Mt=Qt(St[0]);e.texStorage2D(i.TEXTURE_2D,ne,N,Mt.width,Mt.height)}for(let Mt=0,ue=St.length;Mt<ue;Mt++)ut=St[Mt],Ct?vt&&e.texSubImage2D(i.TEXTURE_2D,Mt,0,0,Lt,Gt,ut):e.texImage2D(i.TEXTURE_2D,Mt,N,Lt,Gt,ut);v.generateMipmaps=!1}else if(Ct){if(At){let Mt=Qt(dt);e.texStorage2D(i.TEXTURE_2D,ne,N,Mt.width,Mt.height)}vt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Lt,Gt,dt)}else e.texImage2D(i.TEXTURE_2D,0,N,Lt,Gt,dt);w(v)&&v.mipmapsAutoUpdate===!0&&y(_t),It.__version=Pt.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function lt(T,v,Z){if(v.image.length!==6)return;let _t=mt(T,v),ft=v.source;e.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+Z);let Pt=n.get(ft);if(ft.version!==Pt.__version||_t===!0){e.activeTexture(i.TEXTURE0+Z);let It=Ae.getPrimaries(Ae.workingColorSpace),at=v.colorSpace===ps?null:Ae.getPrimaries(v.colorSpace),dt=v.colorSpace===ps||It===at?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,dt);let Lt=v.isCompressedTexture||v.image[0].isCompressedTexture,Gt=v.image[0]&&v.image[0].isDataTexture,N=[];for(let Ot=0;Ot<6;Ot++)!Lt&&!Gt?N[Ot]=b(v.image[Ot],!0,s.maxCubemapSize):N[Ot]=Gt?v.image[Ot].image:v.image[Ot],N[Ot]=$t(v,N[Ot]);let ut=N[0],St=r.convert(v.format,v.colorSpace),Ct=r.convert(v.type),At=E(v.internalFormat,St,Ct,v.normalized,v.colorSpace),vt=v.isVideoTexture!==!0,ne=Pt.__version===void 0||_t===!0,Mt=ft.dataReady,ue=S(v,ut);pt(i.TEXTURE_CUBE_MAP,v);let Zt;if(v.isDepthTexture){if(At=g(v.format===Zi,v.type),ne)if(vt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,At,ut.width,ut.height);else for(let Ot=0;Ot<6;Ot++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,At,ut.width,ut.height,0,St,Ct,null)}else if(Lt){vt&&ne&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ue,At,ut.width,ut.height);for(let Ot=0;Ot<6;Ot++){Zt=N[Ot].mipmaps;for(let oe=0;oe<Zt.length;oe++){let on=Zt[oe];v.format!==Fi?St!==null?vt?Mt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,oe,0,0,on.width,on.height,St,on.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,oe,At,on.width,on.height,0,on.data):se("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):vt?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,oe,0,0,on.width,on.height,St,Ct,on.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,oe,At,on.width,on.height,0,St,Ct,on.data)}}}else{if(Zt=v.mipmaps,vt&&ne){Zt.length>0&&ue++;let Ot=Qt(N[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ue,At,Ot.width,Ot.height)}for(let Ot=0;Ot<6;Ot++)if(Gt){vt?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,0,0,N[Ot].width,N[Ot].height,St,Ct,N[Ot].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,At,N[Ot].width,N[Ot].height,0,St,Ct,N[Ot].data);for(let oe=0;oe<Zt.length;oe++){let Jn=Zt[oe].image[Ot].image;vt?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,oe+1,0,0,Jn.width,Jn.height,St,Ct,Jn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,oe+1,At,Jn.width,Jn.height,0,St,Ct,Jn.data)}}else{vt?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,0,0,St,Ct,N[Ot]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,At,St,Ct,N[Ot]);for(let oe=0;oe<Zt.length;oe++){let on=Zt[oe];vt?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,oe+1,0,0,St,Ct,on.image[Ot]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,oe+1,At,St,Ct,on.image[Ot])}}}w(v)&&v.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),Pt.__version=ft.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function ht(T,v,Z,_t,ft,Pt){let It=r.convert(Z.format,Z.colorSpace),at=r.convert(Z.type),dt=E(Z.internalFormat,It,at,Z.normalized,Z.colorSpace),Lt=n.get(v),Gt=n.get(Z);if(Gt.__renderTarget=v,!Lt.__hasExternalTextures){let N=Math.max(1,v.width>>Pt),ut=Math.max(1,v.height>>Pt);ft===i.TEXTURE_3D||ft===i.TEXTURE_2D_ARRAY?e.texImage3D(ft,Pt,dt,N,ut,v.depth,0,It,at,null):e.texImage2D(ft,Pt,dt,N,ut,0,It,at,null)}e.bindFramebuffer(i.FRAMEBUFFER,T),bt(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_t,ft,Gt.__webglTexture,0,pe(v)):(ft===i.TEXTURE_2D||ft>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ft<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,_t,ft,Gt.__webglTexture,Pt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function gt(T,v,Z){if(i.bindRenderbuffer(i.RENDERBUFFER,T),v.depthBuffer){let _t=v.depthTexture,ft=_t&&_t.isDepthTexture?_t.type:null,Pt=g(v.stencilBuffer,ft),It=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;bt(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pe(v),Pt,v.width,v.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,pe(v),Pt,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,Pt,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,It,i.RENDERBUFFER,T)}else{let _t=v.textures;for(let ft=0;ft<_t.length;ft++){let Pt=_t[ft],It=r.convert(Pt.format,Pt.colorSpace),at=r.convert(Pt.type),dt=E(Pt.internalFormat,It,at,Pt.normalized,Pt.colorSpace);bt(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pe(v),dt,v.width,v.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,pe(v),dt,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,dt,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function et(T,v,Z){let _t=v.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,T),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ft=n.get(v.depthTexture);ft.__renderTarget=v;let Pt=_t?v.depthTexture.image[0]:v.depthTexture.image;(!ft.__webglTexture||Pt.width!==v.width||Pt.height!==v.height)&&(Pt.width=v.width,Pt.height=v.height,v.depthTexture.needsUpdate=!0),_t?A(v.depthTexture,0):Rt(v.depthTexture,0);let It=ft.__webglTexture,at=pe(v),dt=_t?i.TEXTURE_CUBE_MAP_POSITIVE_X+Z:i.TEXTURE_2D,Lt=v.depthTexture.format===Zi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===Vi)bt(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Lt,dt,It,0,at):i.framebufferTexture2D(i.FRAMEBUFFER,Lt,dt,It,0);else if(v.depthTexture.format===Zi)bt(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Lt,dt,It,0,at):i.framebufferTexture2D(i.FRAMEBUFFER,Lt,dt,It,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function W(T){let v=n.get(T),Z=T.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==T.depthTexture){let _t=T.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),_t){let ft=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,_t.removeEventListener("dispose",ft)};_t.addEventListener("dispose",ft),v.__depthDisposeCallback=ft}v.__boundDepthTexture=_t}if(T.depthTexture&&!v.__autoAllocateDepthBuffer)if(Z)for(let _t=0;_t<6;_t++)et(v.__webglFramebuffer[_t],T,_t);else T.texture.mipmaps.length>0?et(v.__webglFramebuffer[0],T,0):et(v.__webglFramebuffer,T,0);else if(Z){v.__webglDepthbuffer=[];for(let _t=0;_t<6;_t++)if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[_t]),v.__webglDepthbuffer[_t]===void 0)v.__webglDepthbuffer[_t]=i.createRenderbuffer(),gt(v.__webglDepthbuffer[_t],T,!1);else{let ft=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pt=v.__webglDepthbuffer[_t];i.bindRenderbuffer(i.RENDERBUFFER,Pt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,Pt)}}else if(T.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),gt(v.__webglDepthbuffer,T,!1);else{let ft=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pt=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Pt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,Pt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function V(T,v,Z){let _t=n.get(T);v!==void 0&&ht(_t.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Z!==void 0&&W(T)}function ot(T){let v=T.texture,Z=n.get(T),_t=n.get(v);T.addEventListener("dispose",X),D(T);let ft=T.textures,Pt=T.isWebGLCubeRenderTarget===!0,It=ft.length>1;if(It||(_t.__webglTexture===void 0&&(_t.__webglTexture=i.createTexture()),_t.__version=v.version,a.memory.textures++),Pt){Z.__webglFramebuffer=[];for(let at=0;at<6;at++)if(v.mipmaps.length>0){Z.__webglFramebuffer[at]=[];for(let dt=0;dt<v.mipmaps.length;dt++)Z.__webglFramebuffer[at][dt]=i.createFramebuffer()}else Z.__webglFramebuffer[at]=i.createFramebuffer()}else{if(v.mipmaps.length>0){Z.__webglFramebuffer=[];for(let at=0;at<v.mipmaps.length;at++)Z.__webglFramebuffer[at]=i.createFramebuffer()}else Z.__webglFramebuffer=i.createFramebuffer();if(It)for(let at=0,dt=ft.length;at<dt;at++){let Lt=n.get(ft[at]);Lt.__webglTexture===void 0&&(Lt.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&bt(T)===!1){Z.__webglMultisampledFramebuffer=i.createFramebuffer(),Z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let at=0;at<ft.length;at++){let dt=ft[at];Z.__webglColorRenderbuffer[at]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Z.__webglColorRenderbuffer[at]);let Lt=r.convert(dt.format,dt.colorSpace),Gt=r.convert(dt.type),N=E(dt.internalFormat,Lt,Gt,dt.normalized,dt.colorSpace,T.isXRRenderTarget===!0),ut=pe(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,ut,N,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,Z.__webglColorRenderbuffer[at])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(Z.__webglDepthRenderbuffer=i.createRenderbuffer(),gt(Z.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Pt){e.bindTexture(i.TEXTURE_CUBE_MAP,_t.__webglTexture),pt(i.TEXTURE_CUBE_MAP,v);for(let at=0;at<6;at++)if(v.mipmaps.length>0)for(let dt=0;dt<v.mipmaps.length;dt++)ht(Z.__webglFramebuffer[at][dt],T,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+at,dt);else ht(Z.__webglFramebuffer[at],T,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0);w(v)?y(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}else if(It){for(let at=0,dt=ft.length;at<dt;at++){let Lt=ft[at],Gt=n.get(Lt),N=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(N=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(N,Gt.__webglTexture),pt(N,Lt),ht(Z.__webglFramebuffer,T,Lt,i.COLOR_ATTACHMENT0+at,N,0),w(Lt)&&y(N)}e.unbindTexture()}else{let at=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(at=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(at,_t.__webglTexture),pt(at,v),v.mipmaps.length>0)for(let dt=0;dt<v.mipmaps.length;dt++)ht(Z.__webglFramebuffer[dt],T,v,i.COLOR_ATTACHMENT0,at,dt);else ht(Z.__webglFramebuffer,T,v,i.COLOR_ATTACHMENT0,at,0);w(v)?y(at):v.mipmaps.length>0&&i.texParameteri(at,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}T.depthBuffer&&W(T)}function B(T){let v=T.textures;for(let Z=0,_t=v.length;Z<_t;Z++){let ft=v[Z];if(w(ft)&&ft.mipmapsAutoUpdate===!0){let Pt=R(T),It=n.get(ft).__webglTexture;e.bindTexture(Pt,It),y(Pt),e.unbindTexture()}}}let xe=[];function be(T){if(T.samples>0){if(bt(T)===!1){let v=T.textures,Z=T.width,_t=T.height,ft=i.COLOR_BUFFER_BIT,Pt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,It=n.get(T),at=v.length>1;if(at)for(let Lt=0;Lt<v.length;Lt++)e.bindFramebuffer(i.FRAMEBUFFER,It.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,It.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,It.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let Lt=0;Lt<v.length;Lt++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(ft|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(ft|=i.STENCIL_BUFFER_BIT)),at){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,It.__webglColorRenderbuffer[Lt]);let Gt=n.get(v[Lt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Gt,0)}i.blitFramebuffer(0,0,Z,_t,0,0,Z,_t,ft,i.NEAREST),l===!0&&(xe.length=0,xe.push(i.COLOR_ATTACHMENT0+Lt),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&xe.push(Pt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,xe))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),at)for(let Lt=0;Lt<v.length;Lt++){e.bindFramebuffer(i.FRAMEBUFFER,It.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.RENDERBUFFER,It.__webglColorRenderbuffer[Lt]);let Gt=n.get(v[Lt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,It.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.TEXTURE_2D,Gt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&l){let v=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function pe(T){return Math.min(s.maxSamples,T.samples)}function bt(T){let v=n.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Ie(T){let v=a.render.frame;h.get(T)!==v&&(h.set(T,v),T.update())}function $t(T,v){let Z=T.colorSpace,_t=T.format,ft=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||Z!==ca&&Z!==ps&&(Ae.getTransfer(Z)===Fe?(_t!==Fi||ft!==ti)&&se("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):le("WebGLTextures: Unsupported texture color space:",Z)),v}function Qt(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=te,this.resetTextureUnits=rt,this.getTextureUnits=yt,this.setTextureUnits=Ut,this.setTexture2D=Rt,this.setTexture2DArray=Bt,this.setTexture3D=Kt,this.setTextureCube=A,this.rebindTextures=V,this.setupRenderTarget=ot,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=be,this.setupDepthRenderbuffer=W,this.setupFrameBufferTexture=ht,this.useMultisampledRTT=bt,this.dispose=H}function Vv(i,t){function e(n,s=ps){let r,a=Ae.getTransfer(s);if(n===ti)return i.UNSIGNED_BYTE;if(n===Ul)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Fl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===qh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Yh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Wh)return i.BYTE;if(n===Xh)return i.SHORT;if(n===Br)return i.UNSIGNED_SHORT;if(n===Nl)return i.INT;if(n===Ui)return i.UNSIGNED_INT;if(n===yi)return i.FLOAT;if(n===ci)return i.HALF_FLOAT;if(n===Zh)return i.ALPHA;if(n===Jh)return i.RGB;if(n===Fi)return i.RGBA;if(n===Vi)return i.DEPTH_COMPONENT;if(n===Zi)return i.DEPTH_STENCIL;if(n===$h)return i.RED;if(n===Ol)return i.RED_INTEGER;if(n===Bs)return i.RG;if(n===Bl)return i.RG_INTEGER;if(n===zl)return i.RGBA_INTEGER;if(n===Ga||n===Ha||n===Wa||n===Xa)if(a===Fe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ga)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ga)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ha)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Wa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Xa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===kl||n===Vl||n===Gl||n===Hl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===kl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Vl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Gl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Hl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Wl||n===Xl||n===ql||n===Yl||n===Zl||n===qa||n===Jl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Wl||n===Xl)return a===Fe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ql)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Yl)return r.COMPRESSED_R11_EAC;if(n===Zl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===qa)return r.COMPRESSED_RG11_EAC;if(n===Jl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===$l||n===Kl||n===jl||n===Ql||n===tc||n===ec||n===nc||n===ic||n===sc||n===rc||n===ac||n===oc||n===lc||n===cc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===$l)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Kl)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===jl)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ql)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===tc)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ec)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===nc)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ic)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===sc)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===rc)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ac)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===oc)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===lc)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===cc)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===hc||n===uc||n===fc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===hc)return a===Fe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===uc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===fc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===dc||n===pc||n===Ya||n===mc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===dc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===pc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ya)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===mc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Qs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Gv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Hv=`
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

}`,Su=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ma(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new je({vertexShader:Gv,fragmentShader:Hv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ke(new vi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},bu=class extends Gi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,p=null,_=typeof XRWebGLBinding<"u",x=new Su,m={},b=e.getContextAttributes(),w=null,y=null,R=[],E=[],g=new Tt,S=null,D=null,P=new qn;P.viewport=new $e;let F=new qn;F.viewport=new $e;let X=[P,F],I=new Rl,Y=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ct){let Rt=R[ct];return Rt===void 0&&(Rt=new Rr,R[ct]=Rt),Rt.getTargetRaySpace()},this.getControllerGrip=function(ct){let Rt=R[ct];return Rt===void 0&&(Rt=new Rr,R[ct]=Rt),Rt.getGripSpace()},this.getHand=function(ct){let Rt=R[ct];return Rt===void 0&&(Rt=new Rr,R[ct]=Rt),Rt.getHandSpace()};function Q(ct){let Rt=E.indexOf(ct.inputSource);if(Rt===-1)return;let Bt=R[Rt];Bt!==void 0&&(Bt.update(ct.inputSource,ct.frame,c||a),Bt.dispatchEvent({type:ct.type,data:ct.inputSource}))}function J(){s.removeEventListener("select",Q),s.removeEventListener("selectstart",Q),s.removeEventListener("selectend",Q),s.removeEventListener("squeeze",Q),s.removeEventListener("squeezestart",Q),s.removeEventListener("squeezeend",Q),s.removeEventListener("end",J),s.removeEventListener("inputsourceschange",q);for(let ct=0;ct<R.length;ct++){let Rt=E[ct];Rt!==null&&(E[ct]=null,R[ct].disconnect(Rt))}Y=null,H=null,x.reset();for(let ct in m)delete m[ct];if(t.setRenderTarget(w),d=null,u=null,f=null,s=null,y=null,te.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(g.width,g.height,!1),D!==null){let ct=D.camera;ct.fov=D.fov,ct.zoom=D.zoom,ct.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ct){r=ct,n.isPresenting===!0&&se("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ct){o=ct,n.isPresenting===!0&&se("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ct){c=ct},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(ct){if(s=ct,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",Q),s.addEventListener("selectstart",Q),s.addEventListener("selectend",Q),s.addEventListener("squeeze",Q),s.addEventListener("squeezestart",Q),s.addEventListener("squeezeend",Q),s.addEventListener("end",J),s.addEventListener("inputsourceschange",q),b.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(g),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Bt=null,Kt=null,A=null;b.depth&&(A=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Bt=b.stencil?Zi:Vi,Kt=b.stencil?Qs:Ui);let U={colorFormat:e.RGBA8,depthFormat:A,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(U),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new Fn(u.textureWidth,u.textureHeight,{format:Fi,type:ti,depthTexture:new hs(u.textureWidth,u.textureHeight,Kt,void 0,void 0,void 0,void 0,void 0,void 0,Bt),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Bt={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Bt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Fn(d.framebufferWidth,d.framebufferHeight,{format:Fi,type:ti,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),te.setContext(s),te.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function q(ct){for(let Rt=0;Rt<ct.removed.length;Rt++){let Bt=ct.removed[Rt],Kt=E.indexOf(Bt);Kt>=0&&(E[Kt]=null,R[Kt].disconnect(Bt))}for(let Rt=0;Rt<ct.added.length;Rt++){let Bt=ct.added[Rt],Kt=E.indexOf(Bt);if(Kt===-1){for(let U=0;U<R.length;U++)if(U>=E.length){E.push(Bt),Kt=U;break}else if(E[U]===null){E[U]=Bt,Kt=U;break}if(Kt===-1)break}let A=R[Kt];A&&A.connect(Bt)}}function O(ct,Rt){Rt===null?ct.matrixWorld.copy(ct.matrix):ct.matrixWorld.multiplyMatrices(Rt.matrixWorld,ct.matrix),ct.matrixWorldInverse.copy(ct.matrixWorld).invert()}this.updateCamera=function(ct){if(s===null)return;let Rt=ct.near,Bt=ct.far;x.texture!==null&&(x.depthNear>0&&(Rt=x.depthNear),x.depthFar>0&&(Bt=x.depthFar)),I.near=F.near=P.near=Rt,I.far=F.far=P.far=Bt,(Y!==I.near||H!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),Y=I.near,H=I.far),I.layers.mask=ct.layers.mask|6,P.layers.mask=I.layers.mask&-5,F.layers.mask=I.layers.mask&-3;let Kt=ct.parent,A=I.cameras;O(I,Kt);for(let U=0;U<A.length;U++)O(A[U],Kt);I.projectionMatrix.copy(P.projectionMatrix),I.projectionMatrixInverse.copy(P.projectionMatrixInverse),D===null&&ct.isPerspectiveCamera&&(D={camera:ct,fov:ct.fov,zoom:ct.zoom}),rt(ct,I,Kt)};function rt(ct,Rt,Bt){Bt===null?ct.matrix.copy(Rt.matrixWorld):(ct.matrix.copy(Bt.matrixWorld),ct.matrix.invert(),ct.matrix.multiply(Rt.matrixWorld)),ct.matrix.decompose(ct.position,ct.quaternion,ct.scale),ct.updateMatrixWorld(!0),ct.projectionMatrix.copy(Rt.projectionMatrix),ct.projectionMatrixInverse.copy(Rt.projectionMatrixInverse),ct.isPerspectiveCamera&&(ct.fov=Qo*2*Math.atan(1/ct.projectionMatrix.elements[5]),ct.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(ct){l=ct,u!==null&&(u.fixedFoveation=ct),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=ct)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(I)},this.getCameraTexture=function(ct){return m[ct]};let yt=null;function Ut(ct,Rt){if(h=Rt.getViewerPose(c||a),p=Rt,h!==null){let Bt=h.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let Kt=!1;Bt.length!==I.cameras.length&&(I.cameras.length=0,Kt=!0);for(let z=0;z<Bt.length;z++){let pt=Bt[z],mt=null;if(d!==null)mt=d.getViewport(pt);else{let it=f.getViewSubImage(u,pt);mt=it.viewport,z===0&&(t.setRenderTargetTextures(y,it.colorTexture,it.depthStencilTexture),t.setRenderTarget(y))}let K=X[z];K===void 0&&(K=new qn,K.layers.enable(z),K.viewport=new $e,X[z]=K),K.matrix.fromArray(pt.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(pt.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(mt.x,mt.y,mt.width,mt.height),z===0&&(I.matrix.copy(K.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Kt===!0&&I.cameras.push(K)}let A=s.enabledFeatures;if(A&&A.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=n.getBinding();let z=f.getDepthInformation(Bt[0]);z&&z.isValid&&z.texture&&x.init(z,s.renderState)}if(A&&A.includes("camera-access")&&_){t.state.unbindTexture(),f=n.getBinding();for(let z=0;z<Bt.length;z++){let pt=Bt[z].camera;if(pt){let mt=m[pt];mt||(mt=new Ma,m[pt]=mt);let K=f.getCameraImage(pt);mt.sourceTexture=K}}}}for(let Bt=0;Bt<R.length;Bt++){let Kt=E[Bt],A=R[Bt];Kt!==null&&A!==void 0&&A.update(Kt,Rt,c||a)}yt&&yt(ct,Rt),Rt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Rt}),p=null}let te=new Kd;te.setAnimationLoop(Ut),this.setAnimationLoop=function(ct){yt=ct},this.dispose=function(){}}},Wv=new Oe,op=new jt;op.set(-1,0,0,0,1,0,0,0,1);function Xv(i,t){function e(x,m){x.matrixAutoUpdate===!0&&x.updateMatrix(),m.value.copy(x.matrix)}function n(x,m){m.color.getRGB(x.fogColor.value,su(i)),m.isFog?(x.fogNear.value=m.near,x.fogFar.value=m.far):m.isFogExp2&&(x.fogDensity.value=m.density)}function s(x,m,b,w,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(x,m):m.isMeshLambertMaterial?(r(x,m),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(x,m),f(x,m)):m.isMeshPhongMaterial?(r(x,m),h(x,m),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(x,m),u(x,m),m.isMeshPhysicalMaterial&&d(x,m,y)):m.isMeshMatcapMaterial?(r(x,m),p(x,m)):m.isMeshDepthMaterial?r(x,m):m.isMeshDistanceMaterial?(r(x,m),_(x,m)):m.isMeshNormalMaterial?r(x,m):m.isLineBasicMaterial?(a(x,m),m.isLineDashedMaterial&&o(x,m)):m.isPointsMaterial?l(x,m,b,w):m.isSpriteMaterial?c(x,m):m.isShadowMaterial?(x.color.value.copy(m.color),x.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(x,m){x.opacity.value=m.opacity,m.color&&x.diffuse.value.copy(m.color),m.emissive&&x.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(x.map.value=m.map,e(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,e(m.alphaMap,x.alphaMapTransform)),m.bumpMap&&(x.bumpMap.value=m.bumpMap,e(m.bumpMap,x.bumpMapTransform),x.bumpScale.value=m.bumpScale,m.side===Zn&&(x.bumpScale.value*=-1)),m.normalMap&&(x.normalMap.value=m.normalMap,e(m.normalMap,x.normalMapTransform),x.normalScale.value.copy(m.normalScale),m.side===Zn&&x.normalScale.value.negate()),m.displacementMap&&(x.displacementMap.value=m.displacementMap,e(m.displacementMap,x.displacementMapTransform),x.displacementScale.value=m.displacementScale,x.displacementBias.value=m.displacementBias),m.emissiveMap&&(x.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,x.emissiveMapTransform)),m.specularMap&&(x.specularMap.value=m.specularMap,e(m.specularMap,x.specularMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest);let b=t.get(m),w=b.envMap,y=b.envMapRotation;w&&(x.envMap.value=w,x.envMapRotation.value.setFromMatrix4(Wv.makeRotationFromEuler(y)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(op),x.reflectivity.value=m.reflectivity,x.ior.value=m.ior,x.refractionRatio.value=m.refractionRatio),m.lightMap&&(x.lightMap.value=m.lightMap,x.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,x.lightMapTransform)),m.aoMap&&(x.aoMap.value=m.aoMap,x.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,x.aoMapTransform))}function a(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,m.map&&(x.map.value=m.map,e(m.map,x.mapTransform))}function o(x,m){x.dashSize.value=m.dashSize,x.totalSize.value=m.dashSize+m.gapSize,x.scale.value=m.scale}function l(x,m,b,w){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.size.value=m.size*b,x.scale.value=w*.5,m.map&&(x.map.value=m.map,e(m.map,x.uvTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,e(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function c(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.rotation.value=m.rotation,m.map&&(x.map.value=m.map,e(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,e(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function h(x,m){x.specular.value.copy(m.specular),x.shininess.value=Math.max(m.shininess,1e-4)}function f(x,m){m.gradientMap&&(x.gradientMap.value=m.gradientMap)}function u(x,m){x.metalness.value=m.metalness,m.metalnessMap&&(x.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,x.metalnessMapTransform)),x.roughness.value=m.roughness,m.roughnessMap&&(x.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,x.roughnessMapTransform)),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)}function d(x,m,b){x.ior.value=m.ior,m.diffuseRoughness>0&&(x.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),m.sheen>0&&(x.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),x.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(x.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,x.sheenColorMapTransform)),m.sheenRoughnessMap&&(x.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,x.sheenRoughnessMapTransform))),m.clearcoat>0&&(x.clearcoat.value=m.clearcoat,x.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(x.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,x.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(x.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Zn&&x.clearcoatNormalScale.value.negate())),m.dispersion>0&&(x.dispersion.value=m.dispersion),m.retroreflectivity>0&&(x.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(x.iridescence.value=m.iridescence,x.iridescenceIOR.value=m.iridescenceIOR,x.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(x.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,x.iridescenceMapTransform)),m.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),m.transmission>0&&(x.transmission.value=m.transmission,x.transmissionSamplerMap.value=b.texture,x.transmissionSamplerSize.value.set(b.width,b.height),m.transmissionMap&&(x.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,x.transmissionMapTransform)),x.thickness.value=m.thickness,m.thicknessMap&&(x.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=m.attenuationDistance,x.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(x.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(x.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=m.specularIntensity,x.specularColor.value.copy(m.specularColor),m.specularColorMap&&(x.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,x.specularColorMapTransform)),m.specularIntensityMap&&(x.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,x.specularIntensityMapTransform))}function p(x,m){m.matcap&&(x.matcap.value=m.matcap)}function _(x,m){let b=t.get(m).light;x.referencePosition.value.setFromMatrixPosition(b.matrixWorld),x.nearDistance.value=b.shadow.camera.near,x.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function qv(i,t,e,n){let s={},r={};function a(b,w){let y=w.program;n.uniformBlockBinding(b,y,s[b.id])}function o(b,w){let y=s[b.id];y===void 0&&(p(b),y=l(b),s[b.id]=y,b.addEventListener("dispose",x));let R=w.program;n.updateUBOMapping(b,R);let E=t.render.frame;r[b.id]!==E&&(c(b),r[b.id]=E)}function l(b){let w=i.createBuffer(),y=b.__size,R=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,y,R),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function c(b){let w=s[b.id],y=b.uniforms,R=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let E=0,g=y.length;E<g;E++){let S=y[E];if(Array.isArray(S))for(let D=0,P=S.length;D<P;D++)h(S[D],E,D,R);else h(S,E,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(b,w,y,R){if(u(b,w,y,R)===!0){let E=b.__offset,g=b.value;if(Array.isArray(g)){let S=0;for(let D=0;D<g.length;D++){let P=g[D],F=_(P,!0);f(P,b.__data,S),S+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else f(g,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,b.__data)}}function f(b,w,y){typeof b=="number"||typeof b=="boolean"?w[y]=b:b.isMatrix3?(w[y]=b.elements[0],w[y+1]=b.elements[1],w[y+2]=b.elements[2],w[y+3]=0,w[y+4]=b.elements[3],w[y+5]=b.elements[4],w[y+6]=b.elements[5],w[y+7]=0,w[y+8]=b.elements[6],w[y+9]=b.elements[7],w[y+10]=b.elements[8],w[y+11]=0):ArrayBuffer.isView(b)?w.set(b.subarray(0,w.length-y),y):b.toArray(w,y)}function u(b,w,y,R){let E=b.value,g=w+"_"+y;if(Array.isArray(E)){R[g]===void 0&&(R[g]=[]);let S=R[g],D=!1;for(let P=0;P<E.length;P++)d(E[P],S,P)===!0&&(D=!0);return D}return d(E,R,g)}function d(b,w,y){if(w[y]===void 0)return typeof b=="number"||typeof b=="boolean"?w[y]=b:ArrayBuffer.isView(b)?w[y]=b.slice():w[y]=b.clone(),!0;{let R=w[y];if(typeof b=="number"||typeof b=="boolean"){if(R!==b)return w[y]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(R.equals(b)===!1)return R.copy(b),!0}}return!1}function p(b){let w=b.uniforms,y=0,R=16;for(let g=0,S=w.length;g<S;g++){let D=Array.isArray(w[g])?w[g]:[w[g]];for(let P=0,F=D.length;P<F;P++){let X=D[P],I=Array.isArray(X.value)?X.value:[X.value],Y=Array.isArray(w[g])||Array.isArray(X.value),H=y;for(let J=0,q=I.length;J<q;J++){let O=I[J],rt=_(O,Y),yt=y%R,Ut=yt%rt.boundary,te=yt+Ut;y+=Ut,te!==0&&R-te<rt.storage&&(y+=R-te),J===0&&(H=y),y+=rt.storage}let Q=X.type==="int"?Int32Array:X.type==="uint"?Uint32Array:Float32Array;X.__data=new Q((y-H)/Float32Array.BYTES_PER_ELEMENT),X.__offset=H}}let E=y%R;return E>0&&(y+=R-E),b.__size=y,b.__cache={},this}function _(b,w){let y={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(y.boundary=4,y.storage=4):b.isVector2?(y.boundary=8,y.storage=8):b.isVector3||b.isColor?(y.boundary=16,y.storage=12):b.isVector4?(y.boundary=16,y.storage=16):b.isMatrix3?(y.boundary=16,y.storage=48):b.isMatrix4?(y.boundary=16,y.storage=64):b.isTexture?se("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(y.boundary=16,y.storage=b.byteLength):se("WebGLRenderer: Unsupported uniform value type.",b),w===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function x(b){let w=b.target;w.removeEventListener("dispose",x),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function m(){for(let b in s)i.deleteBuffer(s[b]);s={},r={}}return{bind:a,update:o,dispose:m}}var Yv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ji=null;function Zv(){return Ji===null&&(Ji=new Cr(Yv,16,16,Bs,ci),Ji.name="DFG_LUT",Ji.minFilter=An,Ji.magFilter=An,Ji.wrapS=gi,Ji.wrapT=gi,Ji.generateMipmaps=!1,Ji.needsUpdate=!0),Ji}var Sc=class{constructor(t={}){let{canvas:e=_d(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=ti}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let _=d,x=new Set([zl,Bl,Ol]),m=new Set([ti,Ui,Br,Qs,Ul,Fl]),b=new Uint32Array(4),w=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,E=null,g=[],S=[],D=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Yi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,F=!1,X=null,I=null,Y=null,H=null;this._outputColorSpace=Xn;let Q=0,J=0,q=null,O=-1,rt=null,yt=new $e,Ut=new $e,te=null,ct=new re(0),Rt=0,Bt=e.width,Kt=e.height,A=1,U=null,L=null,z=new $e(0,0,Bt,Kt),pt=new $e(0,0,Bt,Kt),mt=!1,K=new Ls,it=new il,$=!1,lt=!1,ht=new Oe,gt=new G,et=new $e,W={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},V=!1;function ot(){return q===null?A:1}let B=n;function xe(M,k){return e.getContext(M,k)}let be,pe,bt,Ie,$t,Qt,T,v,Z,_t,ft,Pt,It,at,dt,Lt,Gt,N,ut,St,Ct,At,vt;try{let M={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ue,!1),e.addEventListener("webglcontextrestored",Zt,!1),e.addEventListener("webglcontextcreationerror",Ot,!1),B===null){let k="webgl2";if(B=xe(k,M),B===null)throw xe(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ne()}catch(M){throw e.removeEventListener("webglcontextlost",ue,!1),e.removeEventListener("webglcontextrestored",Zt,!1),e.removeEventListener("webglcontextcreationerror",Ot,!1),le("WebGLRenderer: "+M.message),M}function ne(){be=new r_(B),be.init(),Ct=new Vv(B,be),pe=new Zx(B,be,t,Ct),bt=new zv(B,be),pe.reversedDepthBuffer&&u&&bt.buffers.depth.setReversed(!0),I=B.createFramebuffer(),Y=B.createFramebuffer(),H=B.createFramebuffer(),Ie=new l_(B),$t=new Tv,Qt=new kv(B,be,bt,$t,pe,Ct,Ie),T=new s_(P),v=new o0(B),At=new qx(B,v),Z=new a_(B,v,Ie,At),_t=new h_(B,Z,v,At,Ie),N=new c_(B,pe,Qt),dt=new Jx($t),ft=new Ev(P,T,be,pe,At,dt),Pt=new Xv(P,$t),It=new Av,at=new Dv(be),Gt=new Xx(P,T,bt,_t,p,l),Lt=new Bv(P,_t,pe),vt=new qv(B,Ie,pe,bt),ut=new Yx(B,be,Ie),St=new o_(B,be,Ie),Ie.programs=ft.programs,P.capabilities=pe,P.extensions=be,P.properties=$t,P.renderLists=It,P.shadowMap=Lt,P.state=bt,P.info=Ie}_!==ti&&(D=new f_(_,e.width,e.height,o,s,r));let Mt=new bu(P,B);this.xr=Mt,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let M=be.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=be.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return A},this.setPixelRatio=function(M){M===void 0||M===A||(A=M,this.setSize(Bt,Kt,!1))},this.getSize=function(M){return M.set(Bt,Kt)},this.setSize=function(M,k,st=!0){if(Mt.isPresenting){se("WebGLRenderer: Can't change size while VR device is presenting.");return}Bt=M,Kt=k,e.width=Math.floor(M*A),e.height=Math.floor(k*A),st===!0&&(e.style.width=M+"px",e.style.height=k+"px"),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,M,k)},this.getDrawingBufferSize=function(M){return M.set(Bt*A,Kt*A).floor()},this.setDrawingBufferSize=function(M,k,st){Bt=M,Kt=k,A=st,e.width=Math.floor(M*st),e.height=Math.floor(k*st),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,M,k)},this.setEffects=function(M){if(_===ti){le("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let k=0;k<M.length;k++)if(M[k].isOutputPass===!0){se("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(yt)},this.getViewport=function(M){return M.copy(z)},this.setViewport=function(M,k,st,j){M.isVector4?z.set(M.x,M.y,M.z,M.w):z.set(M,k,st,j),bt.viewport(yt.copy(z).multiplyScalar(ot()).round())},this.getScissor=function(M){return M.copy(pt)},this.setScissor=function(M,k,st,j){M.isVector4?pt.set(M.x,M.y,M.z,M.w):pt.set(M,k,st,j),bt.scissor(Ut.copy(pt).multiplyScalar(ot()).round())},this.getScissorTest=function(){return mt},this.setScissorTest=function(M){bt.setScissorTest(mt=M)},this.setOpaqueSort=function(M){U=M},this.setTransparentSort=function(M){L=M},this.getClearColor=function(M){return M.copy(Gt.getClearColor())},this.setClearColor=function(){Gt.setClearColor(...arguments)},this.getClearAlpha=function(){return Gt.getClearAlpha()},this.setClearAlpha=function(){Gt.setClearAlpha(...arguments)},this.clear=function(M=!0,k=!0,st=!0){let j=0;if(M){let nt=!1;if(q!==null){let Nt=q.texture.format;nt=x.has(Nt)}if(nt){let Nt=q.texture.type,Ht=m.has(Nt),Ft=Gt.getClearColor(),zt=Gt.getClearAlpha(),ee=Ft.r,ae=Ft.g,Se=Ft.b;Ht?(b[0]=ee,b[1]=ae,b[2]=Se,b[3]=zt,B.clearBufferuiv(B.COLOR,0,b)):(w[0]=ee,w[1]=ae,w[2]=Se,w[3]=zt,B.clearBufferiv(B.COLOR,0,w))}else j|=B.COLOR_BUFFER_BIT}k&&(j|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),st&&(j|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j!==0&&B.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),X=M},this.dispose=function(){e.removeEventListener("webglcontextlost",ue,!1),e.removeEventListener("webglcontextrestored",Zt,!1),e.removeEventListener("webglcontextcreationerror",Ot,!1),D!==null&&D.dispose(),Gt.dispose(),It.dispose(),at.dispose(),Qt.dispose(),$t.dispose(),T.dispose(),_t.dispose(),Z.dispose(),At.dispose(),vt.dispose(),ft.dispose(),Mt.dispose(),Mt.removeEventListener("sessionstart",Hn),Mt.removeEventListener("sessionend",pn),ke.stop()};function ue(M){M.preventDefault(),eu("WebGLRenderer: Context Lost."),F=!0}function Zt(){eu("WebGLRenderer: Context Restored."),F=!1;let M=Ie.autoReset,k=Lt.enabled,st=Lt.autoUpdate,j=Lt.needsUpdate,nt=Lt.type;ne(),Ie.autoReset=M,Lt.enabled=k,Lt.autoUpdate=st,Lt.needsUpdate=j,Lt.type=nt}function Ot(M){le("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function oe(M){let k=M.target;k.removeEventListener("dispose",oe),on(k)}function on(M){Jn(M),$t.remove(M)}function Jn(M){let k=$t.get(M).programs;k!==void 0&&(k.forEach(function(st){ft.releaseProgram(st)}),(M.isShaderMaterial||M.isNodeMaterial)&&ft.releaseShaderCache(M))}this.renderBufferDirect=function(M,k,st,j,nt,Nt){k===null&&(k=W);let Ht=nt.isMesh&&nt.matrixWorld.determinantAffine()<0,Ft=Vu(M,k,st,j,nt);bt.setMaterial(j,Ht);let zt=st.index,ee=1;if(j.wireframe===!0){if(zt=Z.getWireframeAttribute(st),zt===void 0)return;ee=2}let ae=st.drawRange,Se=st.attributes.position,Yt=ae.start*ee,ve=(ae.start+ae.count)*ee;Nt!==null&&(Yt=Math.max(Yt,Nt.start*ee),ve=Math.min(ve,(Nt.start+Nt.count)*ee)),zt!==null?(Yt=Math.max(Yt,0),ve=Math.min(ve,zt.count)):Se!=null&&(Yt=Math.max(Yt,0),ve=Math.min(ve,Se.count));let Ye=ve-Yt;if(Ye<0||Ye===1/0)return;At.setup(nt,j,Ft,st,zt);let Ue,De=ut;if(zt!==null&&(Ue=v.get(zt),De=St,De.setIndex(Ue)),nt.isMesh)j.wireframe===!0?(bt.setLineWidth(j.wireframeLinewidth*ot()),De.setMode(B.LINES)):De.setMode(B.TRIANGLES);else if(nt.isLine){let In=j.linewidth;In===void 0&&(In=1),bt.setLineWidth(In*ot()),nt.isLineSegments?De.setMode(B.LINES):nt.isLineLoop?De.setMode(B.LINE_LOOP):De.setMode(B.LINE_STRIP)}else nt.isPoints?De.setMode(B.POINTS):nt.isSprite&&De.setMode(B.TRIANGLES);if(nt.isBatchedMesh)if(be.get("WEBGL_multi_draw"))De.renderMultiDraw(nt._multiDrawStarts,nt._multiDrawCounts,nt._multiDrawCount);else{let In=nt._multiDrawStarts,qt=nt._multiDrawCounts,vn=nt._multiDrawCount,Re=zt?v.get(zt).bytesPerElement:1,ji=$t.get(j).currentProgram.getUniforms();for(let Ln=0;Ln<vn;Ln++)ji.setValue(B,"_gl_DrawID",Ln),De.render(In[Ln]/Re,qt[Ln])}else if(nt.isInstancedMesh)De.renderInstances(Yt,Ye,nt.count);else if(st.isInstancedBufferGeometry){let In=st._maxInstanceCount!==void 0?st._maxInstanceCount:1/0,qt=Math.min(st.instanceCount,In);De.renderInstances(Yt,Ye,qt)}else De.render(Yt,Ye)};function qr(M,k,st,j){X!==null&&M.isNodeMaterial&&X.setObject(j,M),$===!0&&dt.setState(M,st,!1),M.transparent===!0&&M.side===bn&&M.forceSinglePass===!1?(M.side=Zn,M.needsUpdate=!0,Ss(M,k,j),M.side=Fs,M.needsUpdate=!0,Ss(M,k,j),M.side=bn):Ss(M,k,j)}this.compile=function(M,k,st=null){st===null&&(st=M),X!==null&&X.renderStart(M,k,st),E=at.get(st),E.init(k),S.push(E),st.traverseVisible(function(nt){nt.isLight&&nt.layers.test(k.layers)&&(E.pushLight(nt),nt.castShadow&&E.pushShadow(nt))}),M!==st&&M.traverseVisible(function(nt){nt.isLight&&nt.layers.test(k.layers)&&(E.pushLight(nt),nt.castShadow&&E.pushShadow(nt))}),E.setupLights(),X!==null&&X.updateLights(E.state.lightsArray),lt=this.localClippingEnabled,$=dt.init(this.clippingPlanes,lt),$===!0&&dt.setGlobalState(this.clippingPlanes,k),X!==null&&Lt.render(E.state.shadowsArray,st,k);let j=new Set;return M.traverse(function(nt){if(!(nt.isMesh||nt.isPoints||nt.isLine||nt.isSprite))return;let Nt=nt.material;if(Nt)if(Array.isArray(Nt))for(let Ht=0;Ht<Nt.length;Ht++){let Ft=Nt[Ht];qr(Ft,st,k,nt),j.add(Ft)}else qr(Nt,st,k,nt),j.add(Nt)}),E=S.pop(),X!==null&&X.renderEnd(),j},this.compileAsync=function(M,k,st=null){let j=this.compile(M,k,st);return new Promise(nt=>{function Nt(){if(j.forEach(function(Ht){let zt=$t.get(Ht).currentProgram;(zt===void 0||zt.isReady())&&j.delete(Ht)}),j.size===0){nt(M);return}setTimeout(Nt,10)}be.get("KHR_parallel_shader_compile")!==null?Nt():setTimeout(Nt,10)})};let ys=null;function Yr(M){ys&&ys(M)}function Hn(){ke.stop()}function pn(){ke.start()}let ke=new Kd;ke.setAnimationLoop(Yr),typeof self<"u"&&ke.setContext(self),this.setAnimationLoop=function(M){ys=M,Mt.setAnimationLoop(M),M===null?ke.stop():ke.start()},Mt.addEventListener("sessionstart",Hn),Mt.addEventListener("sessionend",pn),this.render=function(M,k){if(k!==void 0&&k.isCamera!==!0){le("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;X!==null&&X.renderStart(M,k);let st=Mt.enabled===!0&&Mt.isPresenting===!0,j=D!==null&&(q===null||st)&&D.begin(P,q);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),Mt.enabled===!0&&Mt.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(Mt.cameraAutoUpdate===!0&&Mt.updateCamera(k),k=Mt.getCamera()),M.isScene===!0&&M.onBeforeRender(P,M,k,q),E=at.get(M,S.length),E.init(k),E.state.textureUnits=Qt.getTextureUnits(),S.push(E),ht.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?it.setFromArrayCamera(k):K.setFromProjectionMatrix(ht,xi,k.reversedDepth),lt=this.localClippingEnabled,$=dt.init(this.clippingPlanes,lt),R=It.get(M,g.length),R.init(),g.push(R),this.info.render.frame++,Mt.enabled===!0&&Mt.isPresenting===!0){let Ht=P.xr.getDepthSensingMesh();Ht!==null&&ir(Ht,k,-1/0,P.sortObjects)}ir(M,k,0,P.sortObjects),R.finish(),X!==null&&X.updateLights(E.state.lightsArray),P.sortObjects===!0&&R.sort(U,L),V=Mt.enabled===!1||Mt.isPresenting===!1||Mt.hasDepthSensing()===!1,V&&Gt.addToRenderList(R,M),this.info.autoReset===!0&&this.info.reset(),$===!0&&dt.beginShadows();let nt=E.state.shadowsArray;if(Lt.render(nt,M,k),$===!0&&dt.endShadows(),(j&&D.hasRenderPass())===!1){let Ht=R.opaque,Ft=R.transmissive;if(E.setupLights(),k.isArrayCamera){let zt=k.cameras;if(Ft.length>0)for(let ee=0,ae=zt.length;ee<ae;ee++){let Se=zt[ee];Pn(Ht,Ft,M,Se)}V&&Gt.render(M);for(let ee=0,ae=zt.length;ee<ae;ee++){let Se=zt[ee];Ms(R,M,Se,Se.viewport)}}else Ft.length>0&&Pn(Ht,Ft,M,k),V&&Gt.render(M),Ms(R,M,k)}q!==null&&J===0&&(Qt.updateMultisampleRenderTarget(q),Qt.updateRenderTargetMipmap(q)),j&&D.end(P),M.isScene===!0&&M.onAfterRender(P,M,k),At.resetDefaultState(),O=-1,rt=null,S.pop(),S.length>0?(E=S[S.length-1],Qt.setTextureUnits(E.state.textureUnits),$===!0&&dt.setGlobalState(P.clippingPlanes,E.state.camera)):E=null,g.pop(),g.length>0?R=g[g.length-1]:R=null,X!==null&&X.renderEnd()};function ir(M,k,st,j){if(M.visible===!1)return;if(M.layers.test(k.layers)){if(M.isGroup)st=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(k);else if(M.isLight)E.pushLight(M),M.castShadow&&E.pushShadow(M);else if(M.isSprite){let Ht=k.isArrayCamera?it:K;if(!M.frustumCulled||M.intersectsFrustum(Ht)){j&&et.setFromMatrixPosition(M.matrixWorld).applyMatrix4(ht);let Ft=_t.update(M),zt=M.material;zt.visible&&R.push(M,Ft,zt,st,et.z,null,k)}}else if(M.isMesh||M.isLine||M.isPoints){let Ht=k.isArrayCamera?it:K;if(!M.frustumCulled||M.intersectsFrustum(Ht)){let Ft=_t.update(M),zt=M.material;if(j&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),et.copy(M.boundingSphere.center)):(Ft.boundingSphere===null&&Ft.computeBoundingSphere(),et.copy(Ft.boundingSphere.center)),et.applyMatrix4(M.matrixWorld).applyMatrix4(ht)),Array.isArray(zt)){let ee=Ft.groups;for(let ae=0,Se=ee.length;ae<Se;ae++){let Yt=ee[ae],ve=zt[Yt.materialIndex];ve&&ve.visible&&R.push(M,Ft,ve,st,et.z,Yt,k)}}else zt.visible&&R.push(M,Ft,zt,st,et.z,null,k)}}}let Nt=M.children;for(let Ht=0,Ft=Nt.length;Ht<Ft;Ht++)ir(Nt[Ht],k,st,j)}function Ms(M,k,st,j){let{opaque:nt,transmissive:Nt,transparent:Ht}=M;E.setupLightsView(st),$===!0&&dt.setGlobalState(P.clippingPlanes,st),j&&bt.viewport(yt.copy(j)),nt.length>0&&$n(nt,k,st),Nt.length>0&&$n(Nt,k,st),Ht.length>0&&$n(Ht,k,st),bt.buffers.depth.setTest(!0),bt.buffers.depth.setMask(!0),bt.buffers.color.setMask(!0),bt.setPolygonOffset(!1)}function Pn(M,k,st,j){if((st.isScene===!0?st.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[j.id]===void 0){let Yt=be.has("EXT_color_buffer_half_float")||be.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[j.id]=new Fn(1,1,{generateMipmaps:!0,type:Yt?ci:ti,minFilter:Ni,samples:Math.max(4,pe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ae.workingColorSpace})}let Nt=E.state.transmissionRenderTarget[j.id],Ht=j.viewport||yt;Nt.setSize(Ht.z*P.transmissionResolutionScale,Ht.w*P.transmissionResolutionScale);let Ft=P.getRenderTarget(),zt=P.getActiveCubeFace(),ee=P.getActiveMipmapLevel();P.setRenderTarget(Nt),P.getClearColor(ct),Rt=P.getClearAlpha(),Rt<1&&P.setClearColor(16777215,.5),P.clear(),V&&Gt.render(st);let ae=P.toneMapping;P.toneMapping=Yi;let Se=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),E.setupLightsView(j),$===!0&&dt.setGlobalState(P.clippingPlanes,j),$n(M,st,j),Qt.updateMultisampleRenderTarget(Nt),Qt.updateRenderTargetMipmap(Nt),be.has("WEBGL_multisampled_render_to_texture")===!1){let Yt=!1;for(let ve=0,Ye=k.length;ve<Ye;ve++){let Ue=k[ve],{object:De,geometry:In,material:qt,group:vn}=Ue;if(qt.side===bn&&De.layers.test(j.layers)){let Re=qt.side;qt.side=Zn,qt.needsUpdate=!0,ao(De,st,j,In,qt,vn),qt.side=Re,qt.needsUpdate=!0,Yt=!0}}Yt===!0&&(Qt.updateMultisampleRenderTarget(Nt),Qt.updateRenderTargetMipmap(Nt))}P.setRenderTarget(Ft,zt,ee),P.setClearColor(ct,Rt),Se!==void 0&&(j.viewport=Se),P.toneMapping=ae}function $n(M,k,st){let j=k.isScene===!0?k.overrideMaterial:null;for(let nt=0,Nt=M.length;nt<Nt;nt++){let Ht=M[nt],{object:Ft,geometry:zt,group:ee}=Ht,ae=Ht.material;ae.allowOverride===!0&&j!==null&&(ae=j),Ft.layers.test(st.layers)&&ao(Ft,k,st,zt,ae,ee)}}function ao(M,k,st,j,nt,Nt){X!==null&&nt.isNodeMaterial&&X.setObject(M,nt),M.onBeforeRender(P,k,st,j,nt,Nt),M.modelViewMatrix.multiplyMatrices(st.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),nt.onBeforeRender(P,k,st,j,M,Nt),nt.transparent===!0&&nt.side===bn&&nt.forceSinglePass===!1?(nt.side=Zn,nt.needsUpdate=!0,P.renderBufferDirect(st,k,j,nt,M,Nt),nt.side=Fs,nt.needsUpdate=!0,P.renderBufferDirect(st,k,j,nt,M,Nt),nt.side=bn):P.renderBufferDirect(st,k,j,nt,M,Nt),M.onAfterRender(P,k,st,j,nt,Nt)}function Zr(M){let k=0;for(let st of M)st.texture!==null&&k++;return k}function Ss(M,k,st){k.isScene!==!0&&(k=W);let j=$t.get(M),nt=E.state.lights,Nt=E.state.shadowsArray,Ht=nt.state.version,Ft=ft.getParameters(M,nt.state,Nt,k,st,E.state.lightProbeGridArray),zt=ft.getProgramCacheKey(Ft),ee=j.programs;j.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?k.environment:null,j.fog=k.fog;let ae=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;j.envMap=T.get(M.envMap||j.environment,ae),j.envMapRotation=j.environment!==null&&M.envMap===null?k.environmentRotation:M.envMapRotation,ee===void 0&&(M.addEventListener("dispose",oe),ee=new Map,j.programs=ee,j.programVariants=new Map);let Se=ee.get(zt);if(Se!==void 0){if(j.currentProgram===Se&&j.lightsStateVersion===Ht)return Jr(M,Ft),Se}else Ft.uniforms=ft.getUniforms(M),X!==null&&M.isNodeMaterial&&X.build(M,st,Ft),M.onBeforeCompile(Ft,P),Se=ft.acquireProgram(Ft,zt),ee.set(zt,Se),j.uniforms=Ft.uniforms;let Yt=j.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Yt.clippingPlanes=dt.uniform),Jr(M,Ft),j.needsLights=sr(M),j.lightsStateVersion=Ht,j.needsLights&&(Yt.ambientLightColor.value=nt.state.ambient,Yt.sunLights.value=nt.state.sun,Yt.sunLightShadows.value=nt.state.sunShadow,Yt.directionalLights.value=nt.state.directional,Yt.directionalLightShadows.value=nt.state.directionalShadow,Yt.spotLights.value=nt.state.spot,Yt.spotLightShadows.value=nt.state.spotShadow,Yt.rectAreaLights.value=nt.state.rectArea,Yt.ltc_1.value=nt.state.rectAreaLTC1,Yt.ltc_2.value=nt.state.rectAreaLTC2,Yt.pointLights.value=nt.state.point,Yt.pointLightShadows.value=nt.state.pointShadow,Yt.hemisphereLights.value=nt.state.hemi,Yt.sunShadowMatrix.value=nt.state.sunShadowMatrix,Yt.sunShadowCascade.value=nt.state.sunShadowCascade,Yt.directionalShadowMatrix.value=nt.state.directionalShadowMatrix,Yt.spotLightMatrix.value=nt.state.spotLightMatrix,Yt.spotLightMap.value=nt.state.spotLightMap,Yt.pointShadowMatrix.value=nt.state.pointShadowMatrix),j.numLightProbeGrids=Zr(E.state.lightProbeGridArray),j.currentProgram=Se,j.uniformsList=null,Se}function fi(M,k,st,j,nt){let Nt=$t.get(M),Ht=Nt.currentProgram.id+","+j+","+nt,Ft=Nt.programVariants.get(Ht);return Ft===void 0?(Ft=Ss(M,k,st),Nt.programVariants.set(Ht,Ft)):(Nt.currentProgram=Ft,Nt.uniformsList=null,Nt.outputColorSpace=j,Nt.toneMapping=nt),Ft}function Ei(M){if(M.uniformsList===null){let k=M.currentProgram.getUniforms();M.uniformsList=Vr.seqWithValue(k.seq,M.uniforms)}return M.uniformsList}function Jr(M,k){let st=$t.get(M);st.outputColorSpace=k.outputColorSpace,st.batching=k.batching,st.batchingColor=k.batchingColor,st.instancing=k.instancing,st.instancingColor=k.instancingColor,st.instancingMorph=k.instancingMorph,st.skinning=k.skinning,st.morphTargets=k.morphTargets,st.morphNormals=k.morphNormals,st.morphColors=k.morphColors,st.morphTargetsCount=k.morphTargetsCount,st.numClippingPlanes=k.numClippingPlanes,st.numIntersection=k.numClipIntersection,st.vertexAlphas=k.vertexAlphas,st.vertexTangents=k.vertexTangents,st.toneMapping=k.toneMapping}function Vu(M,k,st,j,nt){k.isScene!==!0&&(k=W),Qt.resetTextureUnits();let Nt=k.fog,Ht=j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial?k.environment:null,Ft=q===null?P.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:Ae.workingColorSpace,zt=j.isMeshStandardMaterial||j.isMeshLambertMaterial&&!j.envMap||j.isMeshPhongMaterial&&!j.envMap,ee=T.get(j.envMap||Ht,zt),ae=j.vertexColors===!0&&!!st.attributes.color&&st.attributes.color.itemSize===4,Se=!!st.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Yt=!!st.morphAttributes.position,ve=!!st.morphAttributes.normal,Ye=!!st.morphAttributes.color,Ue=Yi;j.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(Ue=P.toneMapping);let De=st.morphAttributes.position||st.morphAttributes.normal||st.morphAttributes.color,In=De!==void 0?De.length:0,qt=$t.get(j),vn=E.state.lights;if($===!0&&(lt===!0||M!==rt)){let Ge=M===rt&&j.id===O;dt.setState(j,M,Ge)}let Re=!1,ji=!1;j.version===qt.__version?qt.needsLights&&qt.lightsStateVersion!==vn.state.version||nt.isBatchedMesh&&qt.batching===!1||!nt.isBatchedMesh&&qt.batching===!0||nt.isBatchedMesh&&qt.batchingColor===!0&&nt._colorsTexture===null||nt.isBatchedMesh&&qt.batchingColor===!1&&nt._colorsTexture!==null||nt.isInstancedMesh&&qt.instancing===!1||!nt.isInstancedMesh&&qt.instancing===!0||nt.isSkinnedMesh&&qt.skinning===!1||!nt.isSkinnedMesh&&qt.skinning===!0||nt.isInstancedMesh&&qt.instancingColor===!0&&nt.instanceColor===null||nt.isInstancedMesh&&qt.instancingColor===!1&&nt.instanceColor!==null||nt.isInstancedMesh&&qt.instancingMorph===!0&&nt.morphTexture===null||nt.isInstancedMesh&&qt.instancingMorph===!1&&nt.morphTexture!==null||qt.envMap!==ee||j.fog===!0&&qt.fog!==Nt||qt.numClippingPlanes!==void 0&&(qt.numClippingPlanes!==dt.numPlanes||qt.numIntersection!==dt.numIntersection)||qt.vertexAlphas!==ae||qt.vertexTangents!==Se||qt.morphTargets!==Yt||qt.morphNormals!==ve||qt.morphColors!==Ye||qt.morphTargetsCount!==In||qt.numLightProbeGrids!==Zr(E.state.lightProbeGridArray)?Re=!0:(qt.outputColorSpace!==Ft||qt.toneMapping!==Ue)&&(ji=!0):(Re=!0,qt.__version=j.version);let Ln=qt.currentProgram;(Re===!0||ji===!0)&&(Ln=ji===!0?fi(j,k,nt,Ft,Ue):Ss(j,k,nt),X&&j.isNodeMaterial&&X.onUpdateProgram(j,Ln,qt));let rr=!1,Qi=!1,Oi=!1,Ee=Ln.getUniforms(),un=qt.uniforms;if(bt.useProgram(Ln.program)&&(rr=!0,Qi=!0,Oi=!0),j.id!==O&&(O=j.id,Qi=!0),rr||rt!==M){bt.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),Ee.setValue(B,"projectionMatrix",M.projectionMatrix),Ee.setValue(B,"viewMatrix",M.matrixWorldInverse);let He=Ee.map.cameraPosition;He!==void 0&&He.setValue(B,gt.setFromMatrixPosition(M.matrixWorld)),pe.logarithmicDepthBuffer&&Ee.setValue(B,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Ee.setValue(B,"isOrthographic",M.isOrthographicCamera===!0),rt!==M&&(rt=M,Qi=!0,Oi=!0)}if(qt.needsLights&&(vn.state.sunShadowMap.length>0&&Ee.setValue(B,"sunShadowMap",vn.state.sunShadowMap,Qt),vn.state.directionalShadowMap.length>0&&Ee.setValue(B,"directionalShadowMap",vn.state.directionalShadowMap,Qt),vn.state.spotShadowMap.length>0&&Ee.setValue(B,"spotShadowMap",vn.state.spotShadowMap,Qt),vn.state.pointShadowMap.length>0&&Ee.setValue(B,"pointShadowMap",vn.state.pointShadowMap,Qt)),nt.isSkinnedMesh){Ee.setOptional(B,nt,"bindMatrix"),Ee.setOptional(B,nt,"bindMatrixInverse");let Ge=nt.skeleton;Ge&&(Ge.boneTexture===null&&Ge.computeBoneTexture(),Ee.setValue(B,"boneTexture",Ge.boneTexture,Qt))}nt.isBatchedMesh&&(Ee.setOptional(B,nt,"batchingTexture"),Ee.setValue(B,"batchingTexture",nt._matricesTexture,Qt),Ee.setOptional(B,nt,"batchingIdTexture"),Ee.setValue(B,"batchingIdTexture",nt._indirectTexture,Qt),Ee.setOptional(B,nt,"batchingColorTexture"),nt._colorsTexture!==null&&Ee.setValue(B,"batchingColorTexture",nt._colorsTexture,Qt));let me=st.morphAttributes;if((me.position!==void 0||me.normal!==void 0||me.color!==void 0)&&N.update(nt,st,Ln),(Qi||qt.receiveShadow!==nt.receiveShadow)&&(qt.receiveShadow=nt.receiveShadow,Ee.setValue(B,"receiveShadow",nt.receiveShadow)),(j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial)&&j.envMap===null&&k.environment!==null&&(un.envMapIntensity.value=k.environmentIntensity),un.dfgLUT!==void 0&&(un.dfgLUT.value=Zv()),Qi){if(Ee.setValue(B,"toneMappingExposure",P.toneMappingExposure),qt.needsLights&&$r(un,Oi),Nt&&j.fog===!0&&Pt.refreshFogUniforms(un,Nt),Pt.refreshMaterialUniforms(un,j,A,Kt,E.state.transmissionRenderTarget[M.id]),qt.needsLights&&qt.numLightProbeGrids>0){let Ge=y,He=0;for(let di of E.state.lightProbeGridArray)di.texture!==null&&(Ge.textures[He]=di.texture,Ge.min[He]=di.boundingBox.min,Ge.max[He]=di.boundingBox.max,Ge.resolution[He]=di.resolution,Ge.intensity[He]=di.intensity,He++);for(let di in Ge)Ge[di].length=He;un.probesSH.value=Ge.textures,un.probesMin.value=Ge.min,un.probesMax.value=Ge.max,un.probesResolution.value=Ge.resolution,un.probesIntensity.value=Ge.intensity}Vr.upload(B,Ei(qt),un,Qt)}if(j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Vr.upload(B,Ei(qt),un,Qt),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Ee.setValue(B,"center",nt.center),Ee.setValue(B,"modelViewMatrix",nt.modelViewMatrix),Ee.setValue(B,"normalMatrix",nt.normalMatrix),Ee.setValue(B,"modelMatrix",nt.matrixWorld),j.uniformsGroups!==void 0){let Ge=j.uniformsGroups;for(let He=0,di=Ge.length;He<di;He++){let oo=Ge[He];vt.update(oo,Ln),vt.bind(oo,Ln)}}return Ln}function $r(M,k){M.ambientLightColor.needsUpdate=k,M.sunLights.needsUpdate=k,M.sunLightShadows.needsUpdate=k,M.directionalLights.needsUpdate=k,M.directionalLightShadows.needsUpdate=k,M.pointLights.needsUpdate=k,M.pointLightShadows.needsUpdate=k,M.spotLights.needsUpdate=k,M.spotLightShadows.needsUpdate=k,M.rectAreaLights.needsUpdate=k,M.hemisphereLights.needsUpdate=k}function sr(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return Q},this.getActiveMipmapLevel=function(){return J},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(M,k,st){let j=$t.get(M);j.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),$t.get(M.texture).__webglTexture=k,$t.get(M.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:st,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,k){let st=$t.get(M);st.__webglFramebuffer=k,st.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(M,k=0,st=0){q=M,Q=k,J=st;let j=null,nt=!1,Nt=!1;if(M){let Ft=$t.get(M);if(Ft.__useDefaultFramebuffer!==void 0){bt.bindFramebuffer(B.FRAMEBUFFER,Ft.__webglFramebuffer),yt.copy(M.viewport),Ut.copy(M.scissor),te=M.scissorTest,bt.viewport(yt),bt.scissor(Ut),bt.setScissorTest(te),O=-1;return}else if(Ft.__webglFramebuffer===void 0)Qt.setupRenderTarget(M);else if(Ft.__hasExternalTextures)Qt.rebindTextures(M,$t.get(M.texture).__webglTexture,$t.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let ae=M.depthTexture;if(Ft.__boundDepthTexture!==ae){if(ae!==null&&$t.has(ae)&&(M.width!==ae.image.width||M.height!==ae.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Qt.setupDepthRenderbuffer(M)}}let zt=M.texture;(zt.isData3DTexture||zt.isDataArrayTexture||zt.isCompressedArrayTexture)&&(Nt=!0);let ee=$t.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(ee[k])?j=ee[k][st]:j=ee[k],nt=!0):M.samples>0&&Qt.useMultisampledRTT(M)===!1?j=$t.get(M).__webglMultisampledFramebuffer:Array.isArray(ee)?j=ee[st]:j=ee,yt.copy(M.viewport),Ut.copy(M.scissor),te=M.scissorTest}else yt.copy(z).multiplyScalar(A).round(),Ut.copy(pt).multiplyScalar(A).round(),te=mt;if(st!==0&&(j=I),bt.bindFramebuffer(B.FRAMEBUFFER,j)&&bt.drawBuffers(M,j),bt.viewport(yt),bt.scissor(Ut),bt.setScissorTest(te),nt){let Ft=$t.get(M.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+k,Ft.__webglTexture,st)}else if(Nt){let Ft=k;for(let zt=0;zt<M.textures.length;zt++){let ee=$t.get(M.textures[zt]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+zt,ee.__webglTexture,st,Ft)}}else if(M!==null&&st!==0){let Ft=$t.get(M.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ft.__webglTexture,st)}O=-1};function zs(M){let k=$t.get(M);return(k.__readFormat!==M.format||k.__readType!==M.type)&&(k.__readFormat=M.format,k.__readType=M.type,k.__formatReadable=pe.textureFormatReadable(M.format),k.__typeReadable=pe.textureTypeReadable(M.type)),k}this.readRenderTargetPixels=function(M,k,st,j,nt,Nt,Ht,Ft=0){if(!(M&&M.isWebGLRenderTarget)){le("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let zt=$t.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ht!==void 0&&(zt=zt[Ht]),Array.isArray(zt)&&(zt=zt[0]),zt){let ee=bt.getBoundFramebuffer(B.READ_FRAMEBUFFER);bt.bindFramebuffer(B.READ_FRAMEBUFFER,zt);try{let ae=M.textures[Ft],Se=ae.format,Yt=ae.type;M.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Ft);let ve=zs(ae);if(ve.__formatReadable===!1){le("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ve.__typeReadable===!1){le("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=M.width-j&&st>=0&&st<=M.height-nt&&B.readPixels(k,st,j,nt,Ct.convert(Se),Ct.convert(Yt),Nt)}finally{bt.bindFramebuffer(B.READ_FRAMEBUFFER,ee)}}},this.readRenderTargetPixelsAsync=async function(M,k,st,j,nt,Nt,Ht,Ft=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let zt=$t.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ht!==void 0&&(zt=zt[Ht]),Array.isArray(zt)&&(zt=zt[0]),zt)if(k>=0&&k<=M.width-j&&st>=0&&st<=M.height-nt){let ee=bt.getBoundFramebuffer(B.READ_FRAMEBUFFER);bt.bindFramebuffer(B.READ_FRAMEBUFFER,zt);let ae=M.textures[Ft],Se=ae.format,Yt=ae.type;M.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Ft);let ve=zs(ae);if(ve.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ve.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ye=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Ye),B.bufferData(B.PIXEL_PACK_BUFFER,Nt.byteLength,B.STREAM_READ),B.readPixels(k,st,j,nt,Ct.convert(Se),Ct.convert(Yt),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),bt.bindFramebuffer(B.READ_FRAMEBUFFER,ee);let Ue=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await yd(B,Ue,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Ye),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Nt),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(Ye),B.deleteSync(Ue),Nt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,k=null,st=0){let j=Math.pow(2,-st),nt=Math.floor(M.image.width*j),Nt=Math.floor(M.image.height*j),Ht=k!==null?k.x:0,Ft=k!==null?k.y:0;Qt.setTexture2D(M,0),bt.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,st,0,0,Ht,Ft,nt,Nt),bt.unbindTexture()},this.copyTextureToTexture=function(M,k,st=null,j=null,nt=0,Nt=0){let Ht,Ft,zt,ee,ae,Se,Yt,ve,Ye,Ue=M.isCompressedTexture?M.mipmaps[Nt]:M.image;if(st!==null)Ht=st.max.x-st.min.x,Ft=st.max.y-st.min.y,zt=st.isBox3?st.max.z-st.min.z:1,ee=st.min.x,ae=st.min.y,Se=st.isBox3?st.min.z:0;else{let Ee=Math.pow(2,-nt);Ht=Math.floor(M.width*Ee),Ft=Math.floor(M.height*Ee),M.isDataArrayTexture?zt=Ue.depth:M.isData3DTexture?zt=Math.floor(Ue.depth*Ee):zt=1,ee=0,ae=0,Se=0}j!==null?(Yt=j.x,ve=j.y,Ye=j.z):(Yt=0,ve=0,Ye=0);let De=Ct.convert(k.format),In=Ct.convert(k.type),qt;k.isData3DTexture?(Qt.setTexture3D(k,0),qt=B.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(Qt.setTexture2DArray(k,0),qt=B.TEXTURE_2D_ARRAY):(Qt.setTexture2D(k,0),qt=B.TEXTURE_2D),bt.activeTexture(B.TEXTURE0),bt.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,k.flipY),bt.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),bt.pixelStorei(B.UNPACK_ALIGNMENT,k.unpackAlignment);let vn=bt.getParameter(B.UNPACK_ROW_LENGTH),Re=bt.getParameter(B.UNPACK_IMAGE_HEIGHT),ji=bt.getParameter(B.UNPACK_SKIP_PIXELS),Ln=bt.getParameter(B.UNPACK_SKIP_ROWS),rr=bt.getParameter(B.UNPACK_SKIP_IMAGES);bt.pixelStorei(B.UNPACK_ROW_LENGTH,Ue.width),bt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ue.height),bt.pixelStorei(B.UNPACK_SKIP_PIXELS,ee),bt.pixelStorei(B.UNPACK_SKIP_ROWS,ae),bt.pixelStorei(B.UNPACK_SKIP_IMAGES,Se);let Qi=M.isDataArrayTexture||M.isData3DTexture,Oi=k.isDataArrayTexture||k.isData3DTexture;if(M.isDepthTexture){let Ee=$t.get(M),un=$t.get(k),me=$t.get(Ee.__renderTarget),Ge=$t.get(un.__renderTarget);bt.bindFramebuffer(B.READ_FRAMEBUFFER,me.__webglFramebuffer),bt.bindFramebuffer(B.DRAW_FRAMEBUFFER,Ge.__webglFramebuffer);for(let He=0;He<zt;He++)Qi&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,$t.get(M).__webglTexture,nt,Se+He),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,$t.get(k).__webglTexture,Nt,Ye+He)),B.blitFramebuffer(ee,ae,ee+Ht,ae+Ft,Yt,ve,Yt+Ht,ve+Ft,B.DEPTH_BUFFER_BIT,B.NEAREST);bt.bindFramebuffer(B.READ_FRAMEBUFFER,null),bt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(nt!==0||M.isRenderTargetTexture||$t.has(M)){let Ee=$t.get(M),un=$t.get(k);bt.bindFramebuffer(B.READ_FRAMEBUFFER,Y),bt.bindFramebuffer(B.DRAW_FRAMEBUFFER,H);for(let me=0;me<zt;me++)Qi?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ee.__webglTexture,nt,Se+me):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ee.__webglTexture,nt),Oi?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,un.__webglTexture,Nt,Ye+me):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,un.__webglTexture,Nt),nt!==0?B.blitFramebuffer(ee,ae,ee+Ht,ae+Ft,Yt,ve,Yt+Ht,ve+Ft,B.COLOR_BUFFER_BIT,B.NEAREST):Oi?B.copyTexSubImage3D(qt,Nt,Yt,ve,Ye+me,ee,ae,Ht,Ft):B.copyTexSubImage2D(qt,Nt,Yt,ve,ee,ae,Ht,Ft);bt.bindFramebuffer(B.READ_FRAMEBUFFER,null),bt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Oi?M.isDataTexture||M.isData3DTexture?B.texSubImage3D(qt,Nt,Yt,ve,Ye,Ht,Ft,zt,De,In,Ue.data):k.isCompressedArrayTexture?B.compressedTexSubImage3D(qt,Nt,Yt,ve,Ye,Ue.width,Ue.height,zt,De,Ue.data):B.texSubImage3D(qt,Nt,Yt,ve,Ye,Ht,Ft,zt,De,In,Ue):M.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Nt,Yt,ve,Ht,Ft,De,In,Ue.data):M.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Nt,Yt,ve,Ue.width,Ue.height,De,Ue.data):B.texSubImage2D(B.TEXTURE_2D,Nt,Yt,ve,Ht,Ft,De,In,Ue);bt.pixelStorei(B.UNPACK_ROW_LENGTH,vn),bt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Re),bt.pixelStorei(B.UNPACK_SKIP_PIXELS,ji),bt.pixelStorei(B.UNPACK_SKIP_ROWS,Ln),bt.pixelStorei(B.UNPACK_SKIP_IMAGES,rr),Nt===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&B.generateMipmap(qt),bt.unbindTexture()},this.initRenderTarget=function(M){$t.get(M).__webglFramebuffer===void 0&&Qt.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?Qt.setTextureCube(M,0):M.isData3DTexture?Qt.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?Qt.setTexture2DArray(M,0):Qt.setTexture2D(M,0),bt.unbindTexture()},this.resetState=function(){Q=0,J=0,q=null,bt.reset(),At.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ae._getUnpackColorSpace()}};var Ka=Xn,Tc=class i extends Js{constructor(t){super(t),this.defaultDPI=90,this.defaultUnit="px"}load(t,e,n,s){let r=this,a=new Da(r.manager);a.setPriority(r.priority),a.setCache(r.cache),a.setPath(r.path),a.setRequestHeader(r.requestHeader),a.setWithCredentials(r.withCredentials),a.load(t,function(o){try{e(r.parse(o))}catch(l){s?s(l):console.error(l),r.manager.itemError(t)}},n,s)}parse(t){let e=this;function n(A,U){if(A.nodeType!==1||(U=_(A,U),U.display==="none"))return;A.hasAttribute("filter")&&console.warn("THREE.SVGLoader: Filters are not supported.");let L=R(A),z=!1,pt=null;switch(A.nodeName){case"path":A.hasAttribute("d")&&(pt=s(A));break;case"rect":pt=l(A);break;case"polygon":pt=c(A);break;case"polyline":pt=h(A);break;case"circle":pt=f(A);break;case"ellipse":pt=u(A);break;case"line":pt=d(A);break;case"defs":case"clipPath":case"mask":case"pattern":case"marker":z=!0;break;case"use":let it=(A.getAttributeNS("http://www.w3.org/1999/xlink","href")||A.getAttribute("href")||"").substring(1),$=A.viewportElement.getElementById(it);$?n($,U):console.warn("SVGLoader: 'use node' references non-existent node id: "+it);break;default:}if(pt){lp.test(U.fill)&&(U.fill=U.color),lp.test(U.stroke)&&(U.stroke=U.color),U.fill!==void 0&&U.fill!=="none"&&!U.fill.startsWith("url")&&pt.color.setStyle(U.fill,Ka),S(pt,Rt),H.push(pt);let K=Object.assign({},U);K.strokeWidth=U.strokeWidth*I(Rt),pt.userData={node:A,style:K,transform:Rt.clone(),gradients:J}}let mt=A.childNodes;for(let K=0;K<mt.length;K++){let it=mt[K];z||it.nodeName!=="symbol"&&n(it,U)}L&&(q.pop(),q.length>0?Rt.copy(q[q.length-1]):Rt.identity())}function s(A){let U=new Di,L=new Tt,z=new Tt,pt=new Tt,mt=!1,K=A.getAttribute("d");if(K===""||K==="none")return null;let it=K.match(/[a-df-z][^a-df-z]*/ig);for(let $=0,lt=it.length;$<lt;$++){let ht=it[$],gt=ht.charAt(0),et=ht.slice(1).trim();mt===!0&&(gt!=="M"&&gt!=="m"&&gt!=="Z"&&gt!=="z"&&U.moveTo(pt.x,pt.y),mt=!1);let W;switch(gt){case"M":W=m(et);for(let V=0,ot=W.length;V<ot;V+=2)L.x=W[V+0],L.y=W[V+1],z.x=L.x,z.y=L.y,V===0?U.moveTo(L.x,L.y):U.lineTo(L.x,L.y),V===0&&pt.copy(L);break;case"H":W=m(et);for(let V=0,ot=W.length;V<ot;V++)L.x=W[V],z.x=L.x,z.y=L.y,U.lineTo(L.x,L.y);break;case"V":W=m(et);for(let V=0,ot=W.length;V<ot;V++)L.y=W[V],z.x=L.x,z.y=L.y,U.lineTo(L.x,L.y);break;case"L":W=m(et);for(let V=0,ot=W.length;V<ot;V+=2)L.x=W[V+0],L.y=W[V+1],z.x=L.x,z.y=L.y,U.lineTo(L.x,L.y);break;case"C":W=m(et);for(let V=0,ot=W.length;V<ot;V+=6)U.bezierCurveTo(W[V+0],W[V+1],W[V+2],W[V+3],W[V+4],W[V+5]),z.x=W[V+2],z.y=W[V+3],L.x=W[V+4],L.y=W[V+5];break;case"S":W=m(et);for(let V=0,ot=W.length;V<ot;V+=4)U.bezierCurveTo(x(L.x,z.x),x(L.y,z.y),W[V+0],W[V+1],W[V+2],W[V+3]),z.x=W[V+0],z.y=W[V+1],L.x=W[V+2],L.y=W[V+3];break;case"Q":W=m(et);for(let V=0,ot=W.length;V<ot;V+=4)U.quadraticCurveTo(W[V+0],W[V+1],W[V+2],W[V+3]),z.x=W[V+0],z.y=W[V+1],L.x=W[V+2],L.y=W[V+3];break;case"T":W=m(et);for(let V=0,ot=W.length;V<ot;V+=2){let B=x(L.x,z.x),xe=x(L.y,z.y);U.quadraticCurveTo(B,xe,W[V+0],W[V+1]),z.x=B,z.y=xe,L.x=W[V+0],L.y=W[V+1]}break;case"A":W=m(et,[3,4],7);for(let V=0,ot=W.length;V<ot;V+=7){if(W[V+5]==L.x&&W[V+6]==L.y)continue;let B=L.clone();L.x=W[V+5],L.y=W[V+6],z.x=L.x,z.y=L.y,a(U,W[V],W[V+1],W[V+2],W[V+3],W[V+4],B,L)}break;case"m":W=m(et);for(let V=0,ot=W.length;V<ot;V+=2)L.x+=W[V+0],L.y+=W[V+1],z.x=L.x,z.y=L.y,V===0?U.moveTo(L.x,L.y):U.lineTo(L.x,L.y),V===0&&pt.copy(L);break;case"h":W=m(et);for(let V=0,ot=W.length;V<ot;V++)L.x+=W[V],z.x=L.x,z.y=L.y,U.lineTo(L.x,L.y);break;case"v":W=m(et);for(let V=0,ot=W.length;V<ot;V++)L.y+=W[V],z.x=L.x,z.y=L.y,U.lineTo(L.x,L.y);break;case"l":W=m(et);for(let V=0,ot=W.length;V<ot;V+=2)L.x+=W[V+0],L.y+=W[V+1],z.x=L.x,z.y=L.y,U.lineTo(L.x,L.y);break;case"c":W=m(et);for(let V=0,ot=W.length;V<ot;V+=6)U.bezierCurveTo(L.x+W[V+0],L.y+W[V+1],L.x+W[V+2],L.y+W[V+3],L.x+W[V+4],L.y+W[V+5]),z.x=L.x+W[V+2],z.y=L.y+W[V+3],L.x+=W[V+4],L.y+=W[V+5];break;case"s":W=m(et);for(let V=0,ot=W.length;V<ot;V+=4)U.bezierCurveTo(x(L.x,z.x),x(L.y,z.y),L.x+W[V+0],L.y+W[V+1],L.x+W[V+2],L.y+W[V+3]),z.x=L.x+W[V+0],z.y=L.y+W[V+1],L.x+=W[V+2],L.y+=W[V+3];break;case"q":W=m(et);for(let V=0,ot=W.length;V<ot;V+=4)U.quadraticCurveTo(L.x+W[V+0],L.y+W[V+1],L.x+W[V+2],L.y+W[V+3]),z.x=L.x+W[V+0],z.y=L.y+W[V+1],L.x+=W[V+2],L.y+=W[V+3];break;case"t":W=m(et);for(let V=0,ot=W.length;V<ot;V+=2){let B=x(L.x,z.x),xe=x(L.y,z.y);U.quadraticCurveTo(B,xe,L.x+W[V+0],L.y+W[V+1]),z.x=B,z.y=xe,L.x=L.x+W[V+0],L.y=L.y+W[V+1]}break;case"a":W=m(et,[3,4],7);for(let V=0,ot=W.length;V<ot;V+=7){if(W[V+5]==0&&W[V+6]==0)continue;let B=L.clone();L.x+=W[V+5],L.y+=W[V+6],z.x=L.x,z.y=L.y,a(U,W[V],W[V+1],W[V+2],W[V+3],W[V+4],B,L)}break;case"Z":case"z":U.currentPath.autoClose=!0,U.currentPath.curves.length>0&&(L.copy(pt),U.currentPath.currentPoint.copy(L),mt=!0);break;default:console.warn(ht)}}return U}function r(A){if(!(!A.sheet||!A.sheet.cssRules||!A.sheet.cssRules.length))for(let U=0;U<A.sheet.cssRules.length;U++){let L=A.sheet.cssRules[U];if(L.type!==1)continue;let z=L.selectorText.split(/,/gm).filter(Boolean).map(mt=>mt.trim()),pt={};for(let mt=0;mt<L.style.length;mt++){let K=L.style[mt];pt[K]=L.style.getPropertyValue(K)}for(let mt=0;mt<z.length;mt++)Q.set(z[mt],Object.assign(Q.get(z[mt])||{},pt))}}function a(A,U,L,z,pt,mt,K,it){if(U==0||L==0){A.lineTo(it.x,it.y);return}z=z*Math.PI/180,U=Math.abs(U),L=Math.abs(L);let $=(K.x-it.x)/2,lt=(K.y-it.y)/2,ht=Math.cos(z)*$+Math.sin(z)*lt,gt=-Math.sin(z)*$+Math.cos(z)*lt,et=U*U,W=L*L,V=ht*ht,ot=gt*gt,B=V/et+ot/W;if(B>1){let Z=Math.sqrt(B);U=Z*U,L=Z*L,et=U*U,W=L*L}let xe=et*ot+W*V,be=(et*W-xe)/xe,pe=Math.sqrt(Math.max(0,be));pt===mt&&(pe=-pe);let bt=pe*U*gt/L,Ie=-pe*L*ht/U,$t=Math.cos(z)*bt-Math.sin(z)*Ie+(K.x+it.x)/2,Qt=Math.sin(z)*bt+Math.cos(z)*Ie+(K.y+it.y)/2,T=o(1,0,(ht-bt)/U,(gt-Ie)/L),v=o((ht-bt)/U,(gt-Ie)/L,(-ht-bt)/U,(-gt-Ie)/L)%(Math.PI*2);A.currentPath.absellipse($t,Qt,U,L,T,T+v,mt===0,z)}function o(A,U,L,z){let pt=A*L+U*z,mt=Math.sqrt(A*A+U*U)*Math.sqrt(L*L+z*z),K=Math.acos(Math.max(-1,Math.min(1,pt/mt)));return A*z-U*L<0&&(K=-K),K}function l(A){let U=y(A.getAttribute("x")||0),L=y(A.getAttribute("y")||0),z=y(A.getAttribute("width")),pt=y(A.getAttribute("height")),mt=Math.min(y(A.getAttribute("rx")||A.getAttribute("ry")||0),z/2),K=Math.min(y(A.getAttribute("ry")||A.getAttribute("rx")||0),pt/2);if(z<=0||pt<=0)return null;let it=1-.551915024494,$=new Di;return $.moveTo(U+mt,L),$.lineTo(U+z-mt,L),(mt!==0||K!==0)&&$.bezierCurveTo(U+z-mt*it,L,U+z,L+K*it,U+z,L+K),$.lineTo(U+z,L+pt-K),(mt!==0||K!==0)&&$.bezierCurveTo(U+z,L+pt-K*it,U+z-mt*it,L+pt,U+z-mt,L+pt),$.lineTo(U+mt,L+pt),(mt!==0||K!==0)&&$.bezierCurveTo(U+mt*it,L+pt,U,L+pt-K*it,U,L+pt-K),$.lineTo(U,L+K),(mt!==0||K!==0)&&$.bezierCurveTo(U,L+K*it,U+mt*it,L,U+mt,L),$}function c(A){function U(mt,K,it){let $=y(K),lt=y(it);pt===0?z.moveTo($,lt):z.lineTo($,lt),pt++}let L=/([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)(?:\s*,\s*|\s+)([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)/g,z=new Di,pt=0;return A.getAttribute("points").replace(L,U),z.currentPath.autoClose=!0,z}function h(A){function U(mt,K,it){let $=y(K),lt=y(it);pt===0?z.moveTo($,lt):z.lineTo($,lt),pt++}let L=/([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)(?:\s*,\s*|\s+)([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)/g,z=new Di,pt=0;return A.getAttribute("points").replace(L,U),z.currentPath.autoClose=!1,z}function f(A){let U=y(A.getAttribute("cx")||0),L=y(A.getAttribute("cy")||0),z=y(A.getAttribute("r")||0);if(z===0)return null;let pt=new qi;pt.absarc(U,L,z,0,Math.PI*2);let mt=new Di;return mt.subPaths.push(pt),mt}function u(A){let U=y(A.getAttribute("cx")||0),L=y(A.getAttribute("cy")||0),z=y(A.getAttribute("rx")||0),pt=y(A.getAttribute("ry")||0);if(z===0||pt===0)return null;let mt=new qi;mt.absellipse(U,L,z,pt,0,Math.PI*2);let K=new Di;return K.subPaths.push(mt),K}function d(A){let U=y(A.getAttribute("x1")||0),L=y(A.getAttribute("y1")||0),z=y(A.getAttribute("x2")||0),pt=y(A.getAttribute("y2")||0),mt=new Di;return mt.moveTo(U,L),mt.lineTo(z,pt),mt.currentPath.autoClose=!1,mt}function p(A){let U="http://www.w3.org/1999/xlink",L=A.querySelectorAll("linearGradient, radialGradient"),z=["x1","y1","x2","y2","cx","cy","r","fx","fy","gradientUnits","gradientTransform","spreadMethod"],pt=new Map;for(let K of L){let it=K.getAttribute("id");if(!it)continue;let $={type:K.nodeName==="radialGradient"?"radialGradient":"linearGradient",attrs:{},stops:null,href:null},lt=K.getAttributeNS(U,"href")||K.getAttribute("href")||"";lt.startsWith("#")&&($.href=lt.substring(1));for(let gt of z)K.hasAttribute(gt)&&($.attrs[gt]=K.getAttribute(gt));let ht=K.querySelectorAll("stop");if(ht.length>0){$.stops=[];for(let gt of ht){let et=gt.getAttribute("stop-color");!et&&gt.style&&(et=gt.style["stop-color"]),et||(et="#000");let W=gt.getAttribute("stop-opacity");(W===null||W==="")&&gt.style&&(W=gt.style["stop-opacity"]),W=W===null||W===""||W===void 0?1:Math.max(0,Math.min(1,parseFloat(W)));let V=gt.getAttribute("offset")||"0",ot=Math.max(0,Math.min(1,parseFloat(V)/(V.trim().endsWith("%")?100:1)));$.stops.push({offset:ot,color:et,opacity:W})}}pt.set(it,$)}function mt(K,it){let $=pt.get(K);if(!$||it.has(K))return $;if(it.add(K),$.href&&pt.has($.href)){let lt=mt($.href,it);if(lt){$.stops||($.stops=lt.stops);for(let ht in lt.attrs)ht in $.attrs||($.attrs[ht]=lt.attrs[ht])}}return $}for(let K of pt.keys())mt(K,new Set);for(let[K,it]of pt){let gt=function(et){return typeof et!="string"?0:et.endsWith("%")?parseFloat(et)/100:y(et)},$=it.attrs,lt=$.gradientUnits==="userSpaceOnUse"?"userSpaceOnUse":"objectBoundingBox",ht={type:it.type,gradientUnits:lt,spreadMethod:$.spreadMethod==="reflect"||$.spreadMethod==="repeat"?$.spreadMethod:"pad",gradientTransform:null,stops:(it.stops||[]).slice().sort((et,W)=>et.offset-W.offset)};if($.gradientTransform&&(ht.gradientTransform=new jt,g($.gradientTransform,ht.gradientTransform)),it.type==="linearGradient")ht.x1=$.x1!==void 0?gt($.x1):0,ht.y1=$.y1!==void 0?gt($.y1):0,ht.x2=$.x2!==void 0?gt($.x2):lt==="objectBoundingBox"?1:0,ht.y2=$.y2!==void 0?gt($.y2):0;else{let et=lt==="objectBoundingBox"?.5:0,W=lt==="objectBoundingBox"?.5:0;ht.cx=$.cx!==void 0?gt($.cx):et,ht.cy=$.cy!==void 0?gt($.cy):et,ht.r=$.r!==void 0?gt($.r):W,ht.fx=$.fx!==void 0?gt($.fx):ht.cx,ht.fy=$.fy!==void 0?gt($.fy):ht.cy}J[K]=ht}}function _(A,U){U=Object.assign({},U);let L={};if(A.hasAttribute("class")){let K=A.getAttribute("class").split(/\s/).filter(Boolean).map(it=>it.trim());for(let it=0;it<K.length;it++)L=Object.assign(L,Q.get("."+K[it]))}A.hasAttribute("id")&&(L=Object.assign(L,Q.get("#"+A.getAttribute("id"))));function z(K,it,$){$===void 0&&($=function(ht){return ht}),A.hasAttribute(K)&&(U[it]=$(A.getAttribute(K))),L[K]&&(U[it]=$(L[K])),A.style&&A.style[K]!==""&&(U[it]=$(A.style[K]))}function pt(K){return Math.max(0,Math.min(1,y(K)))}function mt(K){return Math.max(0,y(K))}return z("color","color"),z("fill","fill"),z("fill-opacity","fillOpacity",pt),z("fill-rule","fillRule"),z("opacity","opacity",pt),z("stroke","stroke"),z("stroke-opacity","strokeOpacity",pt),z("stroke-width","strokeWidth",mt),z("stroke-linejoin","strokeLineJoin"),z("stroke-linecap","strokeLineCap"),z("stroke-miterlimit","strokeMiterLimit",mt),z("visibility","visibility"),z("display","display"),U}function x(A,U){return A-(U-A)}function m(A,U,L){if(typeof A!="string")throw new TypeError("Invalid input: "+typeof A);let z={SEPARATOR:/[ \t\r\n\,.\-+]/,WHITESPACE:/[ \t\r\n]/,DIGIT:/[\d]/,SIGN:/[-+]/,POINT:/\./,COMMA:/,/,EXP:/e/i,FLAGS:/[01]/},pt=0,mt=1,K=2,it=3,$=pt,lt=!0,ht="",gt="",et=[];function W(xe,be,pe){let bt=new SyntaxError('Unexpected character "'+xe+'" at index '+be+".");throw bt.partial=pe,bt}function V(){ht!==""&&(gt===""?et.push(Number(ht)):et.push(Number(ht)*Math.pow(10,Number(gt)))),ht="",gt=""}let ot,B=A.length;for(let xe=0;xe<B;xe++){if(ot=A[xe],Array.isArray(U)&&U.includes(et.length%L)&&z.FLAGS.test(ot)){$=mt,ht=ot,V();continue}if($===pt){if(z.WHITESPACE.test(ot))continue;if(z.DIGIT.test(ot)||z.SIGN.test(ot)){$=mt,ht=ot;continue}if(z.POINT.test(ot)){$=K,ht=ot;continue}z.COMMA.test(ot)&&(lt&&W(ot,xe,et),lt=!0)}if($===mt){if(z.DIGIT.test(ot)){ht+=ot;continue}if(z.POINT.test(ot)){ht+=ot,$=K;continue}if(z.EXP.test(ot)){$=it;continue}z.SIGN.test(ot)&&ht.length===1&&z.SIGN.test(ht[0])&&W(ot,xe,et)}if($===K){if(z.DIGIT.test(ot)){ht+=ot;continue}if(z.EXP.test(ot)){$=it;continue}z.POINT.test(ot)&&ht[ht.length-1]==="."&&W(ot,xe,et)}if($===it){if(z.DIGIT.test(ot)){gt+=ot;continue}if(z.SIGN.test(ot)){if(gt===""){gt+=ot;continue}gt.length===1&&z.SIGN.test(gt)&&W(ot,xe,et)}}z.WHITESPACE.test(ot)?(V(),$=pt,lt=!1):z.COMMA.test(ot)?(V(),$=pt,lt=!0):z.SIGN.test(ot)?(V(),$=mt,ht=ot):z.POINT.test(ot)?(V(),$=K,ht=ot):W(ot,xe,et)}return V(),et}let b=["mm","cm","in","pt","pc","px"],w={mm:{mm:1,cm:.1,in:1/25.4,pt:72/25.4,pc:6/25.4,px:-1},cm:{mm:10,cm:1,in:1/2.54,pt:72/2.54,pc:6/2.54,px:-1},in:{mm:25.4,cm:2.54,in:1,pt:72,pc:6,px:-1},pt:{mm:25.4/72,cm:2.54/72,in:1/72,pt:1,pc:6/72,px:-1},pc:{mm:25.4/6,cm:2.54/6,in:1/6,pt:72/6,pc:1,px:-1},px:{px:1}};function y(A){let U="px";if(typeof A=="string"||A instanceof String)for(let z=0,pt=b.length;z<pt;z++){let mt=b[z];if(A.endsWith(mt)){U=mt,A=A.substring(0,A.length-mt.length);break}}let L;return U==="px"&&e.defaultUnit!=="px"?L=w.in[e.defaultUnit]/e.defaultDPI:(L=w[U][e.defaultUnit],L<0&&(L=w[U].in*e.defaultDPI)),L*parseFloat(A)}function R(A){if(!(A.hasAttribute("transform")||A.nodeName==="use"&&(A.hasAttribute("x")||A.hasAttribute("y"))))return null;let U=E(A);return q.length>0&&U.premultiply(q[q.length-1]),Rt.copy(U),q.push(U),U}function E(A){let U=new jt;if(A.nodeName==="use"&&(A.hasAttribute("x")||A.hasAttribute("y"))){let L=y(A.getAttribute("x")||0),z=y(A.getAttribute("y")||0);U.makeTranslation(L,z)}return A.hasAttribute("transform")&&g(A.getAttribute("transform"),U),U}function g(A,U){let L=O,z=A.split(")");for(let pt=z.length-1;pt>=0;pt--){let mt=z[pt].trim();if(mt==="")continue;let K=mt.indexOf("("),it=mt.length;if(K>0&&K<it){let $=mt.slice(pt>0&&mt[0]===","?1:0,K).trim(),lt=m(mt.slice(K+1));switch(L.identity(),$){case"translate":if(lt.length>=1){let ht=lt[0],gt=0;lt.length>=2&&(gt=lt[1]),L.makeTranslation(ht,gt)}break;case"rotate":if(lt.length>=1){let ht=0,gt=0,et=0;ht=lt[0]*Math.PI/180,lt.length>=3&&(gt=lt[1],et=lt[2]),rt.makeTranslation(-gt,-et),yt.makeRotation(ht),Ut.multiplyMatrices(yt,rt),rt.makeTranslation(gt,et),L.multiplyMatrices(rt,Ut)}break;case"scale":if(lt.length>=1){let ht=lt[0],gt=ht;lt.length>=2&&(gt=lt[1]),L.makeScale(ht,gt)}break;case"skewX":lt.length===1&&L.set(1,Math.tan(lt[0]*Math.PI/180),0,0,1,0,0,0,1);break;case"skewY":lt.length===1&&L.set(1,0,0,Math.tan(lt[0]*Math.PI/180),1,0,0,0,1);break;case"matrix":lt.length===6&&L.set(lt[0],lt[2],lt[4],lt[1],lt[3],lt[5],0,0,1);break}U.premultiply(L)}}return U}function S(A,U){function L(K){ct.set(K.x,K.y,1).applyMatrix3(U),K.set(ct.x,ct.y)}function z(K){let it=K.xRadius,$=K.yRadius,lt=Math.cos(K.aRotation),ht=Math.sin(K.aRotation),gt=new G(it*lt,it*ht,0),et=new G(-$*ht,$*lt,0),W=gt.applyMatrix3(U),V=et.applyMatrix3(U),ot=O.set(W.x,V.x,0,W.y,V.y,0,0,0,1),B=rt.copy(ot).invert(),pe=yt.copy(B).transpose().multiply(B).elements,bt=Y(pe[0],pe[1],pe[4]),Ie=Math.sqrt(bt.rt1),$t=Math.sqrt(bt.rt2);if(K.xRadius=1/Ie,K.yRadius=1/$t,K.aRotation=Math.atan2(bt.sn,bt.cs),!((K.aEndAngle-K.aStartAngle)%(2*Math.PI)<Number.EPSILON)){let T=rt.set(Ie,0,0,0,$t,0,0,0,1),v=yt.set(bt.cs,bt.sn,0,-bt.sn,bt.cs,0,0,0,1),Z=T.multiply(v).multiply(ot),_t=ft=>{let{x:Pt,y:It}=new G(Math.cos(ft),Math.sin(ft),0).applyMatrix3(Z);return Math.atan2(It,Pt)};K.aStartAngle=_t(K.aStartAngle),K.aEndAngle=_t(K.aEndAngle),D(U)&&(K.aClockwise=!K.aClockwise)}}function pt(K){let it=F(U),$=X(U);K.xRadius*=it,K.yRadius*=$;let lt=it>Number.EPSILON?Math.atan2(U.elements[1],U.elements[0]):Math.atan2(-U.elements[3],U.elements[4]);K.aRotation+=lt,D(U)&&(K.aStartAngle*=-1,K.aEndAngle*=-1,K.aClockwise=!K.aClockwise)}let mt=A.subPaths;for(let K=0,it=mt.length;K<it;K++){let lt=mt[K].curves;for(let ht=0;ht<lt.length;ht++){let gt=lt[ht];gt.isLineCurve?(L(gt.v1),L(gt.v2)):gt.isCubicBezierCurve?(L(gt.v0),L(gt.v1),L(gt.v2),L(gt.v3)):gt.isQuadraticBezierCurve?(L(gt.v0),L(gt.v1),L(gt.v2)):gt.isEllipseCurve&&(te.set(gt.aX,gt.aY),L(te),gt.aX=te.x,gt.aY=te.y,P(U)?z(gt):pt(gt))}}}function D(A){let U=A.elements;return U[0]*U[4]-U[1]*U[3]<0}function P(A){let U=A.elements,L=U[0]*U[3]+U[1]*U[4];if(L===0)return!1;let z=F(A),pt=X(A);return Math.abs(L/(z*pt))>Number.EPSILON}function F(A){let U=A.elements;return Math.sqrt(U[0]*U[0]+U[1]*U[1])}function X(A){let U=A.elements;return Math.sqrt(U[3]*U[3]+U[4]*U[4])}function I(A){let U=A.elements,L=U[0]*U[4]-U[1]*U[3];return Math.sqrt(Math.abs(L))}function Y(A,U,L){let z,pt,mt,K,it,$=A+L,lt=A-L,ht=Math.sqrt(lt*lt+4*U*U);return $>0?(z=.5*($+ht),it=1/z,pt=A*it*L-U*it*U):$<0?pt=.5*($-ht):(z=.5*ht,pt=-.5*ht),lt>0?mt=lt+ht:mt=lt-ht,Math.abs(mt)>2*Math.abs(U)?(it=-2*U/mt,K=1/Math.sqrt(1+it*it),mt=it*K):Math.abs(U)===0?(mt=1,K=0):(it=-.5*mt/U,mt=1/Math.sqrt(1+it*it),K=it*mt),lt>0&&(it=mt,mt=-K,K=it),{rt1:z,rt2:pt,cs:mt,sn:K}}let H=[],Q=new Map,J=Object.create(null),q=[],O=new jt,rt=new jt,yt=new jt,Ut=new jt,te=new Tt,ct=new G,Rt=new jt,Bt=new DOMParser().parseFromString(t,"image/svg+xml");return p(Bt),Bt.querySelectorAll("style").forEach(r),n(Bt.documentElement,{color:"#000",fill:"#000",fillOpacity:1,strokeOpacity:1,strokeWidth:1,strokeLineJoin:"miter",strokeLineCap:"butt",strokeMiterLimit:4}),{paths:H,gradients:J,xml:Bt.documentElement}}static createFillMaterial(t){let e=t.userData.style;if(e.fill===void 0||e.fill==="none")return null;let n=t.color,s=null,r=cp.exec(e.fill);if(r){let o=t.userData.gradients&&t.userData.gradients[r[1]];s=Jv(o,t)}let a=new Li({opacity:e.fillOpacity*(e.opacity||1),transparent:!0,side:bn,depthWrite:!1});return s!==null?a.map=s:a.color=n,a}static createStrokeMaterial(t){let e=t.userData.style;return e.stroke===void 0||e.stroke==="none"?null:(cp.test(e.stroke)&&console.warn("THREE.SVGLoader: Gradient strokes are not supported."),new Li({color:new re().setStyle(e.stroke,Ka),opacity:e.strokeOpacity*(e.opacity||1),transparent:!0,side:bn,depthWrite:!1}))}static createShapes(t){return console.warn("SVGLoader: createShapes() is deprecated. Use shapePath.toShapes() instead."),t.toShapes()}static getStrokeStyle(t,e,n,s,r){return t=t!==void 0?t:1,e=e!==void 0?e:"#000",n=n!==void 0?n:"miter",s=s!==void 0?s:"butt",r=r!==void 0?r:4,{strokeColor:e,strokeWidth:t,strokeLineJoin:n,strokeLineCap:s,strokeMiterLimit:r}}static pointsToStroke(t,e,n,s){let r=[],a=[],o=[];if(i.pointsToStrokeWithBuffers(t,e,n,s,r,a,o)===0)return null;let l=new an;return l.setAttribute("position",new Ne(r,3)),l.setAttribute("normal",new Ne(a,3)),l.setAttribute("uv",new Ne(o,2)),l}static pointsToStrokeWithBuffers(t,e,n,s,r,a,o,l){let c=new Tt,h=new Tt,f=new Tt,u=new Tt,d=new Tt,p=new Tt,_=new Tt,x=new Tt,m=new Tt,b=new Tt,w=new Tt,y=new Tt,R=new Tt,E=new Tt,g=new Tt,S=new Tt,D=new Tt;n=n!==void 0?n:12,s=s!==void 0?s:.001,l=l!==void 0?l:0,t=K(t),(t.length===1||t.length===2&&t[0].distanceTo(t[1])<s)&&(e.strokeLineCap==="round"||e.strokeLineCap==="square")&&(t=[t[0],new Tt(t[0].x+s,t[0].y)]);let F=t.length;if(F<2)return 0;let X=t[0].equals(t[F-1]),I,Y=t[0],H,Q=e.strokeWidth/2,J=1/(F-1),q=0,O,rt,yt,Ut,te=!1,ct=0,Rt=l*3,Bt=l*2;Kt(t[0],t[1],c).multiplyScalar(Q),x.copy(t[0]).sub(c),m.copy(t[0]).add(c),b.copy(x),w.copy(m);for(let it=1;it<F;it++){I=t[it],it===F-1?X?H=t[1]:H=void 0:H=t[it+1];let $=c;if(Kt(Y,I,$),f.copy($).multiplyScalar(Q),y.copy(I).sub(f),R.copy(I).add(f),O=q+J,rt=!1,H!==void 0){Kt(I,H,h),f.copy(h).multiplyScalar(Q),E.copy(I).sub(f),g.copy(I).add(f),yt=!0,f.subVectors(H,Y),$.dot(f)<0&&(yt=!1),it===1&&(te=yt),f.subVectors(H,I),f.normalize();let lt=Math.abs($.dot(f));if(lt>Number.EPSILON){let ht=Q/lt;f.multiplyScalar(-ht),u.subVectors(I,Y),d.copy(u).setLength(ht).add(f),S.copy(d).negate();let gt=d.length(),et=u.length();u.divideScalar(et),p.subVectors(H,I);let W=p.length();if(p.divideScalar(W),-u.dot(S)<et&&p.dot(S)<W&&(rt=!0),D.copy(d).add(I),S.add(I),rt){let V=yt?m:x,ot=(D.x-V.x)*(S.y-V.y)-(D.y-V.y)*(S.x-V.x);(yt&&ot<0||!yt&&ot>0)&&S.copy(V)}switch(Ut=!1,rt?yt?(g.copy(S),R.copy(S)):(E.copy(S),y.copy(S)):L(),e.strokeLineJoin){case"bevel":z(yt,rt,O);break;case"round":pt(yt,rt),yt?U(I,y,E,O,0):U(I,g,R,O,1);break;default:let V=Q*e.strokeMiterLimit/gt;if(V<1)if(e.strokeLineJoin!=="miter-clip"){z(yt,rt,O);break}else pt(yt,rt),yt?(p.subVectors(D,y).multiplyScalar(V).add(y),_.subVectors(D,E).multiplyScalar(V).add(E),A(y,O,0),A(p,O,0),A(I,O,.5),A(I,O,.5),A(p,O,0),A(_,O,0),A(I,O,.5),A(_,O,0),A(E,O,0)):(p.subVectors(D,R).multiplyScalar(V).add(R),_.subVectors(D,g).multiplyScalar(V).add(g),A(R,O,1),A(I,O,.5),A(p,O,1),A(I,O,.5),A(_,O,1),A(p,O,1),A(I,O,.5),A(g,O,1),A(_,O,1));else rt?(yt?(A(m,q,1),A(x,q,0),A(D,O,0),A(m,q,1),A(D,O,0),A(S,O,1)):(A(m,q,1),A(x,q,0),A(D,O,1),A(x,q,0),A(S,O,0),A(D,O,1)),yt?E.copy(D):g.copy(D)):yt?(A(y,O,0),A(D,O,0),A(I,O,.5),A(I,O,.5),A(D,O,0),A(E,O,0)):(A(R,O,1),A(I,O,.5),A(D,O,1),A(I,O,.5),A(g,O,1),A(D,O,1)),Ut=!0;break}}else L()}else L();!X&&it===F-1&&mt(t[0],b,w,yt,!0,q),q=O,Y=I,x.copy(E),m.copy(g)}if(!X)mt(I,y,R,yt,!1,O);else if(rt&&r){let it=D,$=S;te!==yt&&(it=S,$=D),yt?(Ut||te)&&($.toArray(r,0),$.toArray(r,9),Ut&&it.toArray(r,3)):(Ut||!te)&&($.toArray(r,3),$.toArray(r,9),Ut&&it.toArray(r,0))}if(r){let it=[new Tt,new Tt,new Tt],$=l*3;for(let lt=$;lt<Rt;lt+=9)it[0].set(r[lt],r[lt+1]),it[1].set(r[lt+3],r[lt+4]),it[2].set(r[lt+6],r[lt+7]),Nr.area(it)<0&&(r[lt+3]=it[0].x,r[lt+4]=it[0].y)}return ct;function Kt(it,$,lt){return lt.subVectors($,it),lt.set(-lt.y,lt.x).normalize()}function A(it,$,lt){r&&(r[Rt]=it.x,r[Rt+1]=it.y,r[Rt+2]=0,a&&(a[Rt]=0,a[Rt+1]=0,a[Rt+2]=1),Rt+=3,o&&(o[Bt]=$,o[Bt+1]=lt,Bt+=2)),ct+=3}function U(it,$,lt,ht,gt){c.copy($).sub(it).normalize(),h.copy(lt).sub(it).normalize();let et=Math.PI,W=c.dot(h);Math.abs(W)<1&&(et=Math.abs(Math.acos(W))),et/=n,f.copy($);for(let V=0,ot=n-1;V<ot;V++)u.copy(f).rotateAround(it,et),A(f,ht,gt),A(u,ht,gt),A(it,ht,.5),f.copy(u);A(f,ht,gt),A(lt,ht,gt),A(it,ht,.5)}function L(){A(m,q,1),A(x,q,0),A(y,O,0),A(m,q,1),A(y,O,0),A(R,O,1)}function z(it,$,lt){$?it?(A(m,q,1),A(x,q,0),A(y,O,0),A(m,q,1),A(y,O,0),A(S,O,1),A(y,lt,0),A(E,lt,0),A(S,lt,.5)):(A(m,q,1),A(x,q,0),A(R,O,1),A(x,q,0),A(S,O,0),A(R,O,1),A(R,lt,1),A(S,lt,0),A(g,lt,1)):it?(A(y,lt,0),A(E,lt,0),A(I,lt,.5)):(A(R,lt,1),A(I,lt,.5),A(g,lt,1))}function pt(it,$){$&&(it?(A(m,q,1),A(x,q,0),A(y,O,0),A(m,q,1),A(y,O,0),A(S,O,1),A(y,q,0),A(I,O,.5),A(S,O,1),A(I,O,.5),A(E,q,0),A(S,O,1)):(A(m,q,1),A(x,q,0),A(R,O,1),A(x,q,0),A(S,O,0),A(R,O,1),A(R,q,1),A(S,O,0),A(I,O,.5),A(I,O,.5),A(S,O,0),A(g,q,1)))}function mt(it,$,lt,ht,gt,et){switch(e.strokeLineCap){case"round":gt?U(it,lt,$,et,.5):U(it,$,lt,et,.5);break;case"square":if(gt)c.subVectors($,it),h.set(c.y,-c.x),f.addVectors(c,h).add(it),u.subVectors(h,c).add(it),ht?(f.toArray(r,3),u.toArray(r,0),u.toArray(r,9)):(f.toArray(r,3),o[7]===1?u.toArray(r,9):f.toArray(r,9),u.toArray(r,0));else{c.subVectors(lt,it),h.set(c.y,-c.x),f.addVectors(c,h).add(it),u.subVectors(h,c).add(it);let W=r.length;ht?(f.toArray(r,W-3),u.toArray(r,W-6),u.toArray(r,W-12)):(u.toArray(r,W-6),f.toArray(r,W-3),u.toArray(r,W-12))}break;default:break}}function K(it){let $=!1;for(let ht=1,gt=it.length-1;ht<gt;ht++)if(it[ht].distanceTo(it[ht+1])<s){$=!0;break}if(!$)return it;let lt=[];lt.push(it[0]);for(let ht=1,gt=it.length-1;ht<gt;ht++)it[ht].distanceTo(it[ht+1])>=s&&lt.push(it[ht]);return lt.push(it[it.length-1]),lt}}},lp=/^\s*currentcolor\s*$/i,cp=/^\s*url\(\s*(?:["']\s*)?#([^)'"\s]+)(?:\s*["'])?\s*\)\s*$/;function Jv(i,t,e=256){if(!i||!Array.isArray(i.stops)||i.stops.length===0)return null;let n=t.userData.transform,s=i.gradientUnits==="objectBoundingBox",r=null;if(s&&(r=$v(t,n),r===null))return null;function a(f,u,d){d.set(f,u,1),i.gradientTransform&&d.applyMatrix3(i.gradientTransform),s&&d.set(r.minX+d.x*r.width,r.minY+d.y*r.height,1),n&&d.applyMatrix3(n)}let o=document.createElement("canvas"),l;if(i.type==="linearGradient"){o.width=e,o.height=1;let f=o.getContext("2d"),u=f.createLinearGradient(0,0,e,0);hp(u,i.stops),f.fillStyle=u,f.fillRect(0,0,e,1);let d=new G,p=new G;a(i.x1,i.y1,d),a(i.x2,i.y2,p);let _=p.x-d.x,x=p.y-d.y,m=_*_+x*x||1e-20,b=_/m,w=x/m,y=-(b*d.x+w*d.y);l=new jt().set(b,w,y,0,0,.5,0,0,1)}else{let{cx:f,cy:u,fx:d,fy:p,r:_}=i;if(_<=0)return null;o.width=e,o.height=e;let x=o.getContext("2d"),m=f-_,b=u-_,w=2*_,y=e/w;x.setTransform(y,0,0,y,-m*y,-b*y);let R=x.createRadialGradient(d,p,0,f,u,_);hp(R,i.stops),x.fillStyle=R,x.fillRect(m,b,w,w);let E=n?n.clone():new jt;if(s&&E.multiply(new jt().set(r.width,0,r.minX,0,r.height,r.minY,0,0,1)),i.gradientTransform&&E.multiply(i.gradientTransform),E.determinant()===0)return null;l=new jt().set(1/w,0,-m/w,0,1/w,-b/w,0,0,1).multiply(E.invert())}let c=new va(o);c.colorSpace=Ka,c.flipY=!1,c.matrixAutoUpdate=!1,c.matrix=l;let h=i.spreadMethod==="reflect"?br:i.spreadMethod==="repeat"?Cs:gi;return c.wrapS=h,c.wrapT=h,i.type!=="linearGradient"&&(c.generateMipmaps=!1,c.minFilter=An),c}function $v(i,t){let e=t?t.clone().invert():null,n=new Tt,s=new us;for(let r of i.subPaths)for(let a of r.getPoints())n.copy(a),e&&n.applyMatrix3(e),s.expandByPoint(n);return s.isEmpty()?null:{minX:s.min.x,minY:s.min.y,width:s.max.x-s.min.x,height:s.max.y-s.min.y}}function hp(i,t){let e=new re;for(let n of t){let s=n.color;if(n.opacity<1){e.setStyle(n.color,Ka);let r=/rgb\(([^)]+)\)/.exec(e.getStyle(Ka));r&&(s=`rgba(${r[1]},${n.opacity})`)}i.addColorStop(Math.max(0,Math.min(1,n.offset)),s)}}var ja=new G;function Mi(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;ja.copy(t),ja[n]=0,ja.normalize();let c=.5*a/(a+o),h=1-ja.angleTo(i)/l;return Math.sign(ja[e])===1?h*c:o/(a+o)+c+c*(1-h)}var wc=class i extends Xi{constructor(t=1,e=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new G,c=new G,h=new G(t,e,n).divideScalar(2).subScalar(r),f=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,p=f.length/6,_=new G,x=.5/a;for(let m=0,b=0;m<f.length;m+=3,b+=2)switch(l.fromArray(f,m),c.copy(l),c.x-=Math.sign(c.x)*x,c.y-=Math.sign(c.y)*x,c.z-=Math.sign(c.z)*x,c.normalize(),f[m+0]=h.x*Math.sign(l.x)+c.x*r,f[m+1]=h.y*Math.sign(l.y)+c.y*r,f[m+2]=h.z*Math.sign(l.z)+c.z*r,u[m+0]=c.x,u[m+1]=c.y,u[m+2]=c.z,Math.floor(m/p)){case 0:_.set(1,0,0),d[b+0]=Mi(_,c,"z","y",r,n),d[b+1]=1-Mi(_,c,"y","z",r,e);break;case 1:_.set(-1,0,0),d[b+0]=1-Mi(_,c,"z","y",r,n),d[b+1]=1-Mi(_,c,"y","z",r,e);break;case 2:_.set(0,1,0),d[b+0]=1-Mi(_,c,"x","z",r,t),d[b+1]=Mi(_,c,"z","x",r,n);break;case 3:_.set(0,-1,0),d[b+0]=1-Mi(_,c,"x","z",r,t),d[b+1]=1-Mi(_,c,"z","x",r,n);break;case 4:_.set(0,0,1),d[b+0]=1-Mi(_,c,"x","y",r,t),d[b+1]=1-Mi(_,c,"y","x",r,e);break;case 5:_.set(0,0,-1),d[b+0]=Mi(_,c,"x","y",r,t),d[b+1]=1-Mi(_,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var up=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="58 26 108 132">\r
  <title>J Soares - s\xEDmbolo</title>\r
  <path d="M133.82,41.77 L136.74,42.57 L139.12,43.49 L141.00,44.51 L142.43,45.61 L142.98,46.20 L143.53,46.96 L143.87,47.59 L144.18,48.40 L144.43,49.92 L144.34,51.86 L143.30,57.43 L141.99,63.32 L138.08,78.75 L131.12,107.25 L130.13,110.97 L128.58,115.69 L126.81,119.91 L125.86,121.80 L124.81,123.63 L123.67,125.39 L122.53,126.95 L120.32,129.51 L117.96,131.72 L115.38,133.68 L112.44,135.47 L109.30,136.97 L105.99,138.19 L102.38,139.18 L98.66,139.88 L94.68,140.35 L90.46,140.55 L86.20,140.51 L81.55,140.22 L76.72,139.68 L71.70,138.91 L66.69,137.94 L60.07,136.47 L60.00,136.66 L64.71,138.78 L70.06,140.84 L75.35,142.57 L80.40,143.91 L85.36,144.94 L90.04,145.60 L94.79,145.96 L99.21,145.96 L103.48,145.64 L107.55,144.99 L111.59,143.97 L115.37,142.64 L119.04,140.93 L122.38,138.98 L125.54,136.70 L128.48,134.13 L130.35,132.23 L132.10,130.22 L133.73,128.11 L135.34,125.75 L136.71,123.48 L138.03,120.97 L139.20,118.40 L140.23,115.79 L141.44,111.99 L142.36,108.17 L147.35,82.44 L150.75,63.31 L151.96,57.58 L153.25,52.39 L153.84,50.69 L154.55,49.11 L155.47,47.45 L156.61,45.68 L158.00,43.81 L159.43,42.07 L161.33,39.96 L163.23,38.00 Z" fill="none" stroke="#FF4F1A" stroke-width="1.6" stroke-linejoin="round"/>\r
  <rect x="154.51" y="124.51" width="10.53" height="10.53" fill="#FF4F1A"/>\r
</svg>\r
`;var ms={topoEsquerdo:{x:133.82,y:41.77},ponta:{x:60,y:136.66},topoDireito:{x:163.23,y:38},vinco:6.1,altura:4.7,inclinacao:0,cortes:[{x:145.7,y:66,graus:-114},{x:139.6,y:95,graus:-92},{x:113.5,y:139,graus:200}],cubo:null};var io=108,xs=1,gs=Tt,Qa=i=>(i.layers.enable(xs),i),gp=new Tc().parse(up),xp=gp.paths.find(i=>i.userData.node.nodeName==="rect"),_p=gp.paths.find(i=>i!==xp).subPaths[0].getPoints(24),Au=new us().setFromPoints(_p),fp=Au.getCenter(new gs),no=io/(Au.max.y-Au.min.y),vp=-ms.inclinacao*Math.PI/180,Rc=(i,t)=>new gs((i-fp.x)*no,(fp.y-t)*no).rotateAround(new gs,vp),to=_p.map(i=>Rc(i.x,i.y)).filter((i,t,e)=>i.distanceTo(e[(t+1)%e.length])>.001),Pu=i=>{let t=Rc(i.x,i.y),e=1e9,n=0;return to.forEach((s,r)=>{let a=s.distanceTo(t);a<e&&(e=a,n=r)}),n},Iu=(i,t,e)=>{let n=[];for(let s=i;;s=(s+e+to.length)%to.length)if(n.push(to[s]),s===t)return n},yp=Pu(ms.topoEsquerdo),Lu=Pu(ms.ponta),Mp=Pu(ms.topoDireito),Sp=Iu(yp,Lu,1).includes(to[Mp])?-1:1,bp=i=>{let t=new Ys(i.map(s=>new G(s.x,s.y,0)),!1,"centripetal").getPoints(i.length*12).map(s=>new gs(s.x,s.y)),e=[0];t.forEach((s,r)=>r&&e.push(e[r-1]+s.distanceTo(t[r-1])));let n=e[e.length-1];return s=>{let r=Math.min(Math.max(s,0),1)*n,a=1;for(;a<e.length-1&&e[a]<r;)a++;return t[a-1].clone().lerp(t[a],(r-e[a-1])/(e[a]-e[a-1]||1))}},dp=bp(Iu(yp,Lu,Sp)),pp=bp(Iu(Mp,Lu,-Sp)),zn=440,hi=[],Ki=[],Ep=[];{let i=Array.from({length:601},(n,s)=>pp(s/600)),t=[],e=0;for(let n=0;n<=zn;n++){let s=n/zn,r=dp(s),a=1e9,o=e;for(let h=e;h<=Math.min(600,e+90);h++){let f=i[h].distanceTo(r);f<a&&(a=f,o=h)}e=o;let l=Math.min(1,s/.13),c=l*l*(3-2*l);t.push(n===zn?1:o/600*c+s*(1-c)*.6)}for(let n=0;n<6;n++){let s=t.slice();for(let r=1;r<zn;r++){let a=Math.min(9,r,zn-r),o=0;for(let l=-a;l<=a;l++)o+=s[r+l];t[r]=o/(2*a+1)}}for(let n=0;n<=zn;n++)hi.push(dp(n/zn)),Ki.push(pp(t[n])),Ep.push(n/zn)}var jv=ms.vinco*no,Qv=ms.altura*no,eo=i=>{let t=hi[i].distanceTo(Ki[i]);return 1-Math.min(.6,jv/(t||1))},Du=i=>Math.min(hi[i].distanceTo(Ki[i])/2,Qv),GS=[...hi,...Ki.slice().reverse()],Ru=ms.cubo||(()=>{let i=new us().setFromPoints(xp.subPaths[0].getPoints()),t=i.getCenter(new gs);return{x:t.x,y:t.y,lado:i.max.x-i.min.x}})(),so=Rc(Ru.x,Ru.y),Cc=Ru.lado*no*.9,Xr=(i,t)=>{let e=i*zn,n=Math.min(zn-1,Math.floor(e)),s=e-n,r=hi[n].clone().lerp(hi[n+1],s),a=Ki[n].clone().lerp(Ki[n+1],s),o=eo(n),l=Du(n)*(t<o?t/o:(1-t)/(1-o));return[r.x+(a.x-r.x)*t,r.y+(a.y-r.y)*t,l,r.distanceTo(a)]},Tu=i=>{let t=1e9,e=0;for(let n=0;n<=zn;n+=2){let s=Ki[n].x-hi[n].x,r=Ki[n].y-hi[n].y,a=Math.max(0,Math.min(1,((i.x-hi[n].x)*s+(i.y-hi[n].y)*r)/(s*s+r*r||1))),o=Math.hypot(i.x-hi[n].x-s*a,i.y-hi[n].y-r*a);if(o<t){t=o;let l=eo(n);e=Du(n)*(a<l?a/l:(1-a)/(1-l))}}return t<.6?e:-1},Cu=ms.cortes.map(i=>{let t=i.graus*Math.PI/180+vp,e=Rc(i.x,i.y),n=new gs(Math.cos(t),Math.sin(t));return{o:e,n,f:s=>(s.x-e.x)*n.x+(s.y-e.y)*n.y}}),ty=i=>({o:i.o,n:i.n.clone().negate(),f:t=>-i.f(t)}),ey=[0,1,2,3].map(i=>[...Cu.slice(0,i).map(ty),...i<3?[Cu[i]]:[]]);function mp(i,t,e){let n=i.index?i.toNonIndexed():i,s=Object.keys(n.attributes),r=s.map(d=>n.attributes[d].itemSize),a=[],o=n.attributes.position.count,l=s.slice(0,s.indexOf("position")).reduce((d,p,_)=>d+r[_],0),c=d=>{let p=[];return s.forEach((_,x)=>{for(let m=0;m<r[x];m++)p.push(n.attributes[_].array[d*r[x]+m])}),p},h=(d,p)=>d.f({x:p[l],y:p[l+1]});for(let d=0;d<o;d+=3){let p=[c(d),c(d+1),c(d+2)];for(let _ of t){let x=[];if(p.forEach((m,b)=>{let w=p[(b+1)%p.length],y=h(_,m),R=h(_,w);if(y<=0&&x.push(m),y*R<0){let E=y/(y-R);x.push(m.map((g,S)=>g+(w[S]-g)*E))}}),p=x,p.length<3)break}for(let _=1;_<p.length-1;_++)a.push(p[0],p[_],p[_+1]);if(e)for(let _ of t){let x=p.filter(m=>Math.abs(h(_,m))<1e-4);x.length===2&&e(_,x.map(m=>new G(m[l],m[l+1],m[l+2])))}}let f=new an,u=0;return s.forEach((d,p)=>{let _=new Float32Array(a.length*r[p]);a.forEach((x,m)=>{for(let b=0;b<r[p];b++)_[m*r[p]+b]=x[u+b]}),f.setAttribute(d,new Sn(_,r[p])),u+=r[p]}),f}function ny(){let i=[],t=[],e=[],n=[],s=[],r=[],a=(c,h)=>{let f=eo(c),u=Du(c),d=hi[c],p=Ki[c],_=[0,f,1,f][h];return new G(d.x+(p.x-d.x)*_,d.y+(p.y-d.y)*_,[0,u,0,-u][h])},o=c=>[0,eo(c),1,eo(c)];for(let c=0;c<4;c++){let h=(c+1)%4,f=[],u=[];for(let d=0;d<=zn;d++){let p=Math.max(0,d-1),_=Math.min(zn,d+1),x=a(_,c).add(a(_,h)).sub(a(p,c)).sub(a(p,h)),m=a(Math.min(d,zn-1),h).sub(a(Math.min(d,zn-1),c));u.push(x.clone().normalize()),f.push(m.cross(x).normalize().multiplyScalar(-1))}for(let d=0;d<zn;d++){let p=[[d,c,0],[d+1,c,0],[d,h,1],[d,h,1],[d+1,c,0],[d+1,h,1]];for(let[_,x,m]of p){let b=a(_,x);i.push(b.x,b.y,b.z),t.push(...f[_].toArray()),e.push(...u[_].toArray(),1),n.push((c+m)*1.5,Ep[_]*3),s.push(c===3&&m?0:o(_)[x]),r.push(m)}}}let l=new an;for(let[c,h,f]of[["position",i,3],["normal",t,3],["tangent",e,4],["uv",n,2],["borda",s,1],["lado",r,1]])l.setAttribute(c,new Ne(h,f));if(t[2]<0)for(let c=0;c<t.length;c++)l.attributes.normal.array[c]*=-1;return l}function iy(){let e=new Uint8Array(524288),n=9,s=()=>(n=n*16807%2147483647)/2147483647,r=Array.from({length:512},()=>s());for(let o=0;o<256;o++)for(let l=0;l<512;l++){s()<.02&&(r[l]=s());let c=(o*512+l)*4;e[c]=e[c+1]=e[c+2]=150+105*r[l],e[c+3]=255}let a=new Cr(e,512,256);return a.wrapS=a.wrapT=Cs,a.magFilter=An,a.minFilter=Ni,a.generateMipmaps=!0,a.anisotropy=16,a.repeat.set(.33,1.5),a.needsUpdate=!0,a}function Tp(i){let t=new cs;t.background=new re(.004,.004,.004);for(let[s,r,a,o,l,c,h="#fff3e4",f=.5]of[[7,2.2,-5,6,3,13],[1.2,12,-8,1,2.5,9],[.9,10,7,2,1,8],[3.2,9,-3.2,2,8,1.7,"#fff6ee",1],[2,8,3.5,0,8,.5,"#ffe9d6",1],[6,1.5,3,-6,4,2.2,"#ff8a55"]]){let u=new Ke(new vi(s,r),new je({side:bn,transparent:!0,depthWrite:!1,blending:fs,uniforms:{c:{value:new re(h).multiplyScalar(c)},d:{value:f}},vertexShader:"varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;uniform vec3 c;uniform float d;void main(){vec2 e=smoothstep(1.,1.-d,abs(v));gl_FragColor=vec4(c*e.x*e.y,1.);}"}));u.position.set(a,o,l),u.lookAt(0,0,0),t.add(u)}let e=new Gr(i),n=e.fromScene(t,.008).texture;return e.dispose(),n}var wu="gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);",Ac=`#include <colorspace_fragment>
`;function wp(){let i=new ai,t=iy(),e={value:0},n={value:1},s={value:-1},r={value:0},a={value:0},o=ny(),l=new Ys(Ki.filter((g,S)=>S%8===0||S===zn).map(g=>new G(g.x,g.y,0))),c=220,h=new Pa(l,c,1,8),f=l.getSpacedPoints(c),u=h.attributes.position,d=new G;for(let g=0;g<=c;g++)for(let S=0;S<=8;S++){let D=g*9+S,P=g/c;d.fromBufferAttribute(u,D).sub(f[g]).multiplyScalar(.46*Math.min(1,P*14+.15)*Math.min(1,(1-P)*5+.12)).add(f[g]),u.setXYZ(D,d.x,d.y,d.z)}let p=ey.map((g,S)=>{let D=new ai,P={value:1},F={value:0},X=new Ia({color:7301991,metalness:1,roughness:.3,roughnessMap:t,anisotropy:.6,side:bn});X.onBeforeCompile=Q=>{Object.assign(Q.uniforms,{uDis:a,uCalor:P,uForca:n,uTraco:e,uPulso:s}),Q.vertexShader=Q.vertexShader.replace("#include <common>",`#include <common>
attribute float borda;attribute float lado;varying float vB,vF,vT;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vB=borda;vF=lado;vT=uv.y/3.;`),Q.fragmentShader=Q.fragmentShader.replace("#include <common>",`#include <common>
varying float vB,vF,vT;uniform float uCalor,uForca,uTraco,uPulso,uDis;float ha(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}`).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
if(vT>uTraco*1.02)discard;float hd=0.;if(uDis>0.){hd=ha(floor(vec2(vT*230.,vB*13.+vF*41.)))*.96+.02;if(hd<uDis)discard;}`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
normal=normalize(normal+vec3((vF-.5)*.85,(vF-.5)*.25+sin(vT*7.5+.6)*.20,0.));`).replace("#include <emissivemap_fragment>","float qp=vT-uPulso,on=exp(-qp*qp*90.)*step(0.,uPulso);totalEmissiveRadiance+=uForca*uCalor*(1.+on*2.)*(vec3(1.,.078,.0103)*(exp(-(1.-vB)*9.)*.95+exp(-(1.-vB)*3.2)*.10*uCalor)*smoothstep(.0,.10,vT)+vec3(.9,.07,.01)*exp(-(1.-vB)*14.)*.6)+uForca*vec3(1.,.86,.74)*(exp(-vB*26.)*.42+exp(-vB*5.)*.05)*smoothstep(.55,.0,vT)+vec3(1.,.4,.12)*(uTraco<1.?smoothstep(.05,0.,uTraco-vT):0.)+vec3(1.,.22,.05)*(uDis>0.?smoothstep(.22,0.,hd-uDis)*1.6:0.);")};let I=new Map,Y=new Ke(mp(o,g,(Q,J)=>{I.has(Q)||I.set(Q,[]),I.get(Q).push(J)}),X);Y.userData.peca=S;let H=Qa(new Ke(mp(h,g),new je({uniforms:{uDis:a,uCalor:P,uForca:n,uTraco:e,uPulso:s},vertexShader:`varying vec2 v;varying vec3 n;void main(){v=uv;n=normalize(normalMatrix*normal);${wu}}`,fragmentShader:`varying vec2 v;varying vec3 n;uniform float uCalor,uForca,uTraco,uPulso,uDis;void main(){if(v.x>uTraco*1.02||fract(sin(floor(v.x*240.)*12.9)*4375.5)*.96+.02<uDis)discard;float q=pow(abs(n.z),2.),m=smoothstep(.12,.45,v.x)*smoothstep(1.,.6,v.x),d=v.x-uPulso,on=exp(-d*d*120.)*step(0.,uPulso);gl_FragColor=vec4(mix(vec3(1.,.10,.015),vec3(1.,.62,.32),clamp(q*(.25+.6*m)+on*.8+max(uCalor-1.,0.)*.5,0.,1.))*uForca*min(uCalor,1.3),1.);
        ${Ac}}`})));D.add(Y,H);for(let Q of I.values()){let J=Q.reduce((Ut,[te,ct])=>Ut.add(te).add(ct),new G).divideScalar(Q.length*2),q=[],O=[];for(let[Ut,te]of Q)q.push(...J.toArray(),...Ut.toArray(),...te.toArray()),O.push(0,1,1);let rt=new an;rt.setAttribute("position",new Ne(q,3)),rt.setAttribute("e",new Ne(O,1));let yt=Qa(new Ke(rt,new je({transparent:!0,side:bn,uniforms:{uAberto:F,uCalor:P,uForca:n},vertexShader:`attribute float e;varying float v;void main(){v=e;${wu}}`,fragmentShader:`varying float v;uniform float uAberto,uCalor,uForca;void main(){if(uAberto<.02)discard;gl_FragColor=vec4(mix(vec3(1.,.078,.0103),vec3(1.,.5,.22),smoothstep(.55,1.,v))*(.35+.65*smoothstep(.2,1.,v))*uForca*uCalor,uAberto);
        ${Ac}}`})));yt.renderOrder=1,D.add(yt)}return i.add(D),Y.geometry.computeBoundingBox(),{g:D,corpo:Y,metal:X,calor:P,aberto:F,centro:Y.geometry.boundingBox.getCenter(new G),quente:1}}),_=[],x=[],m=5,b=()=>(m=m*16807%2147483647)/2147483647-.5,w=(g,S,D)=>{_.push(g.x,g.y,Math.max(0,Tu(g))+.35),x.push(S,D)},y=(g,S,D,P,F,X,I,Y)=>{let H=g.clone().addScaledVector(F,D),Q=S.clone().addScaledVector(F,P);for(let[J,q]of[[g,X],[S,I],[Q,I],[g,X],[Q,I],[H,X]])w(J,q,Y)};Cu.forEach((g,S)=>{let D=new gs(-g.n.y,g.n.x),P=[];for(let H=-30;H<30;H+=.1)Tu(g.o.clone().addScaledVector(D,H))>=0&&P.push(H);if(!P.length)return;let F=P.filter(H=>H<=0).reduceRight((H,Q)=>H-Q<.3?Q:H,0),X=P.filter(H=>H>=0).reduce((H,Q)=>Q-H<.3?Q:H,0),I=14,Y=[];for(let H=0;H<=I;H++)Y.push(g.o.clone().addScaledVector(D,F+(X-F)*H/I).addScaledVector(g.n,H&&H<I?b()*2.2:0));for(let H=0;H<I;H++)y(Y[H],Y[H+1],.2+.5*Math.abs(b()),.2+.5*Math.abs(b()),g.n,H/I,(H+1)/I,S);for(let H=0;H<8;H++){let Q=1+Math.floor((b()+.5)*(I-2)),J=Y[Q].clone(),q=Math.atan2(g.n.y,g.n.x)+(H%2?Math.PI:0)+b()*1.4,O=Q/I*.5+.3;for(let rt=0;rt<7;rt++){let yt=J.clone().add(new gs(Math.cos(q),Math.sin(q)).multiplyScalar(1+1.8*Math.abs(b())));if(Tu(yt)<0)break;let Ut=.26*(1-rt/7)+.04;y(J,yt,Ut,Ut*.8,new gs(-Math.sin(q),Math.cos(q)),O,O+.08,S),J=yt,O+=.08,q+=b()*1.5}}});let R=new an;R.setAttribute("position",new Ne(_,3)),R.setAttribute("t",new Ne(x,2));let E=Qa(new Ke(R,new je({side:bn,transparent:!0,depthWrite:!1,uniforms:{uT:r},vertexShader:`attribute vec2 t;varying vec2 v;void main(){v=t;${wu}}`,fragmentShader:`varying vec2 v;uniform float uT;void main(){float g=clamp(uT*1.9-v.y*.3,0.,1.);if(v.x>g||uT<=0.)discard;gl_FragColor=vec4(mix(vec3(1.,.16,.03),vec3(1.,.72,.45),.3+.6*smoothstep(.15,0.,g-v.x))*1.5,1.);
      ${Ac}}`})));return E.renderOrder=2,i.add(E),{grupo:i,pecas:p,dis:a,traco:e,forca:n,pulso:s,trinca:r,rach:E}}function Ap(){let i=new ai,t={value:1},e=Qa(new Ke(new wc(1,1,1,4,.05),new je({uniforms:{uCheio:t},vertexShader:"varying vec3 n;varying vec3 w;varying vec3 o;void main(){n=normal;w=normalize(mat3(modelMatrix)*normal);o=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 n;varying vec3 w;varying vec3 o;uniform float uCheio;void main(){if(o.y>uCheio*1.04-.52)discard;vec3 q=abs(o)*2.;float e=max(max(min(q.x,q.z),min(q.y,q.z)),min(q.x,q.y)),b=smoothstep(.8,1.,e);
      vec3 c=vec3(1.,.078,.0103);float d=clamp(w.x*.5+.5,0.,1.);vec3 k=mix(c,c*.45,smoothstep(.35,.95,d));k=mix(k,vec3(1.,.32,.10),smoothstep(-.4,1.2,o.y*2.)*mix(.6,.35,d));k=mix(k,vec3(1.,.55,.28),smoothstep(.45,.75,w.y));gl_FragColor=vec4(mix(k,vec3(1.,.72,.46),b*.55),1.);
      ${Ac}}`}))),n=[],s=.03;i.add(e);for(let c of[-.5,.5])for(let h of[-.5,.5])n.push([1+s,s,s,0,c,h],[s,1+s,s,c,0,h],[s,s,1+s,c,h,0]);let r=n.flatMap(([c,h,f,u,d,p])=>{let _=new Xi(c,h,f).toNonIndexed();return _.translate(u,d,p),[..._.attributes.position.array]}),a=new an;a.setAttribute("position",new Ne(r,3));let o=()=>Qa(new Ke(a,new Li({color:"#FF4F1A",transparent:!0,toneMapped:!1}))),l=o();return i.add(l),{g:i,solido:e,linhas:l,cheio:t,vaga:o()}}var dn=Math.PI*2,vs=(i,t,e)=>(e=Math.min(1,Math.max(0,(e-i)/(t-i))),e*e*(3-2*e)),ui=i=>()=>((i=Math.imul(i^i>>>15,2246822519)+2654435769|0)>>>0)/4294967296,Si=(i,t,e,n,s,r,a=0,o=0)=>{let l=Math.max(1,Math.round(Math.hypot(e[0]-t[0],e[1]-t[1],e[2]-t[2])/n));for(let c=0;c<=l;c++){let h=c/l;i.push([t[0]+(e[0]-t[0])*h,t[1]+(e[1]-t[1])*h,t[2]+(e[2]-t[2])*h,s,r,a,o])}},_s=(i,t,e,n,s,r,a,o,l=0,c=0)=>{for(let h=0;h<r;h++)i.push([t+s*Math.cos(h/r*dn),e,n+s*Math.sin(h/r*dn),a,o,l,c])},sy=(i,t,e,n,s,r,a,o,l=0,c=0)=>{for(let h=0;h<r;h++){let f=1-2*(h+.5)/r,u=Math.sqrt(1-f*f),d=h*2.399963;i.push([t+s*u*Math.cos(d),e+s*f,n+s*u*Math.sin(d),a,o,l,c])}};function ry(i,t,e){let n=.034*e,s=.062,r=.24,a=.52,o=.38,l=-.8,c=[-.74,-.247,.247,.74];for(let f of[r,-r])for(let u of c){for(let d=0;d<12;d++)for(let p=o-.03;p>l;p-=n){let _=s*(1+.12*(o-p)/(o-l));i.push([u+_*Math.cos(d/12*dn),p,f+_*Math.sin(d/12*dn),1.15,f>0?.85:.3,0,t])}for(let[d,p]of[[o-.01,1.45],[l,1.5]])_s(i,u,d,f,s*p,20,1.35,f>0?1:.35,0,t)}let h=(f,u,d,p)=>{Si(i,[-f,d,u],[f,d,u],n,1.3,p,0,t),Si(i,[-f,d,-u],[f,d,-u],n,1.1,p*.4,0,t);for(let _ of[-f,f])Si(i,[_,d,-u],[_,d,u],n,1.1,p*.6,0,t)};for(let f=0;f<4;f++)h(.92,r+.1,o+(a-o)*f/3,f%3?.5:1),h(.92+f*.035,r+.1+f*.035,l-.15*f/3-.01,f%3?.55:.95);for(let f of[r+.1,-r-.1])for(let u=0;u<4;u++){let d=1-u*.13,p=a+.03+u*.012,_=.34*d;Si(i,[-.96*d,p,f],[0,p+_,f],n,u?1.1:1.4,(f>0?1:.3)*(u?.45:1),0,t),Si(i,[0,p+_,f],[.96*d,p,f],n,u?1.1:1.4,(f>0?1:.3)*(u?.45:1),0,t)}Si(i,[0,a+.37,-r-.1],[0,a+.37,r+.1],n,1.2,.7,0,t)}var Pc=[];function ay(i,t,e){let n=[.42,.72,.62,1.12,1.62],s=.165,r=-.92,a=.062*Math.sqrt(e);Pc.length=0,n.forEach((o,l)=>{let c=(l-2)*.385,h=(l%2?-1:1)*.13,f=Math.round(o/a);for(let u=0;u<=f;u++){let d=u%4===0,p=Math.round(30/e);for(let _=0;_<p;_++)i.push([c+s*Math.cos((_+u*.5)/p*dn),r+u*a,h+s*Math.sin((_+u*.5)/p*dn),d?1.4:1.05,d?1:.5,0,t])}for(let u=.2;u<.95;u+=.19)_s(i,c,r+f*a,h,s*u,Math.round(30*u),1.2,.85,0,t);Pc.push([c,r+f*a,h,o])});for(let o=0;o<3;o++)for(let l of[1,-1])Si(i,[-1.02-o*.04,r-.05-o*.035,l*(.38+o*.05)],[1.02+o*.04,r-.05-o*.035,l*(.38+o*.05)],.036*e,1.2,l>0?.8:.3,0,t)}function oy(i){let t=[];ry(t,0,i),ay(t,1,i);let e=ui(5);for(let n=0;n<200/i;n++){let s=e()*2-1,r=e(),a=.3-Math.abs(s)*.17;t.push([s*.9,-1+r*(a+.02)*1.9,.02,1.3,0,0,2])}return t}var Ic=[];function Lp(i,t=1){let e=[],n=ui(13),s=()=>(n()+n()+n()-1.5)/1.5,r=7200/i,a=[];for(let o=0;o<r;o++){let l=Math.pow(n(),.92),c=n(),h=c<.3?.97+n()*.05:c<.42?n()*.05:n(),f=vs(.52,1,l)*t,[u,d,p]=Xr(Math.min(l,.995),h),_=f*9*s()+s()*.5,x=f*7*s()+s()*.5,m=n();e.push([u+x*.7,d+_+f*2,(n()<.8?p:-p)+f*8*s()+.5,.9+Math.pow(m,7)*1.9,.5+.5*n(),.55+.45*n(),0])}if(t){for(let o=0;o<150;o++){let l=.6+.4*Math.sqrt(n()),c=vs(.55,1,l),[h,f,u]=Xr(Math.min(l,.99),n()),d=[h-c*5*n()+s()*5*c,f+c*11*s()+c*2,u+c*9*s()+.5];a.push(d),e.push([...d,1.8+n()*1.3,1,.7,0])}Ic.length||a.forEach((o,l)=>a.forEach((c,h)=>{h>l&&Math.hypot(o[0]-c[0],o[1]-c[1],o[2]-c[2])<7.4&&n()<.5&&Ic.push(...o,...c)}))}for(let o=0;o<700/i;o++){let l=n(),[c,h]=Xr(Math.min(l,.99),n()),f=4+16*n()*n(),u=n()*dn;e.push([c+Math.cos(u)*f,h+Math.sin(u)*f,s()*14,.9+n()*1.4,.25+.4*n(),.6+.4*n(),0])}return e}var Dp=-.46,Np=.7,Up=.55,Fp=(i,t,e)=>.13+.95*Math.pow(Math.max(0,i*Dp+t*Np+e*Up),1.25)+.38*Math.pow(1-Math.min(1,Math.abs(e)),3),Ou=(i,t,e,n,s,r,a,o,l,c,h)=>{a<-.18||i.push([t,e,n,o,Math.min(1.15,Fp(s,r,a)*l),c,h])},Rp=(i,t,e,n,s,r,{zs:a=1,m:o=1,o:l=0,k:c=0,t:h=1.2,pontas:f=1}={})=>{let u=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],d=Math.hypot(...u)||1e-6;for(let b=0;b<3;b++)u[b]/=d;let p=Math.abs(u[2])<.8?[u[1],-u[0],0]:[0,u[2],-u[1]],_=Math.hypot(...p);p=p.map(b=>b/_);let x=[u[1]*p[2]-u[2]*p[1],u[2]*p[0]-u[0]*p[2],u[0]*p[1]-u[1]*p[0]],m=Math.round(dn*(n+s)/2*d*r*(1+a)/2);for(let b=0;b<m;b++){let w=(b+.5)/m,y=b*2.399963,R=n+(s-n)*w,E=Math.cos(y),g=Math.sin(y),S=p[0]*E+x[0]*g,D=p[1]*E+x[1]*g,P=p[2]*E+x[2]*g;Ou(i,t[0]+u[0]*w*d+S*R,t[1]+u[1]*w*d+D*R,t[2]+u[2]*w*d+P*R*a,S,D,P,h,o,l,c)}if(f)for(let[b,w,y]of[[t,n,-1],[e,s,1]]){let R=Math.round(dn*w*w*r*(1+a)/2);for(let E=0;E<R*2;E++){let g=1-2*(E+.5)/(R*2),S=Math.sqrt(1-g*g),D=E*2.399963,P=S*Math.cos(D),F=g,X=S*Math.sin(D);(P*u[0]+F*u[1]+X*u[2])*y<0||Ou(i,b[0]+P*w,b[1]+F*w,b[2]+X*w*a,P,F,X,h,o,l,c)}}},ly=(i,t,e,n,s,r,a={})=>{let{m:o=1,o:l=0,k:c=0,t:h=1.2}=a,f=Math.round(2*dn*Math.pow(e*n*s,2/3)*r);for(let u=0;u<f;u++){let d=1-2*(u+.5)/f,p=Math.sqrt(1-d*d),_=u*2.399963,x=p*Math.cos(_),m=p*Math.sin(_);Ou(i,t[0]+x*e,t[1]+d*n,t[2]+m*s,x,d,m,h,o,l,c)}},Nu=(i,t,e,n,s,r,a,o=0,l=0,c=1)=>{let h=Math.hypot(...e),f=Math.hypot(...n),u=Math.max(1,Math.round(h/s)),d=Math.max(1,Math.round(f/s));for(let p=0;p<=u;p++)for(let _=0;_<=d;_++){let x=p/u,m=_/d,b=p===0||_===0||p===u||_===d;i.push([t[0]+e[0]*x+n[0]*m,t[1]+e[1]*x+n[1]*m,t[2]+e[2]*x+n[2]*m,b?r*1.2:r,b?Math.min(1,a*(1+c)):a,o,l])}},Op=(i,t,e=0)=>{let n=Math.cos(e),s=Math.sin(e),r=(a,o,l)=>[i+a*n+o*s,t+o*n-a*s,l];return[[r(-.012,.012,0),r(.006,.016,0),.049,.05],[r(.012,.012,0),r(.018,-.012,0),.043,.036],[r(.022,-.026,-.008),r(.022,-.026,.008),.026,.026],[r(.056,.002,0),r(.066,-.012,0),.006,.007],[r(-.014,.024,-.012),r(-.008,.026,.012),.046,.045],[r(-.004,-.006,.049),r(-.002,.006,.05),.009,.009],[r(-.004,-.006,-.049),r(-.002,.006,-.05),.009,.009]]},er=(i,t,e,n,s=0)=>[[i,t,.038,.032],[t,e,.033,.026],[e,n,.019,.013],...s?[[e,[e[0]+s*.035,e[1]+.034,e[2]],.009,.008]]:[]],Lc=(i,t,e,n,s)=>[[i,t,.063,.046],[t,e,.045,.036],[n,s,.025,.02]],Bu=(i={})=>{let t=i.f||1,e=.05,n=i.w||1;return[[[0,.55,-.042],[.012,.735,-.055],.06,.069],[[0,.55,.042],[.012,.735,.055],.06,.069],[[-.004,.475,-.045],[0,.6,-.04],.068,.059],[[-.004,.475,.045],[0,.6,.04],.068,.059],[[.008,.782,-.092],[.008,.782,.092],.04,.04],[[.008,.79,.06],[.014,.85,.014],.034,.03],[[.008,.79,-.06],[.014,.85,-.014],.034,.03],[[.014,.82,0],[.024,.895,0],.034,.032],...Op(.026,.93),...Lc([0,.49,e*t],[.078*n,.285,.052*t],[.118*n,.06,.05*t],[.1*n,.026,.05*t],[.185*n,.03,.056*t]),...Lc([0,.49,-e*t],[.012,.272,-.052*t],[-.125*n,.088,-.05*t],[-.15*n,.068,-.05*t],[-.078*n,.022,-.056*t]),...i.bd||er([.008,.775,.118],[-.05*t,.62,.142],[-.03*t,.487,.142],[-.004*t,.418,.138]),...i.be||er([.008,.775,-.118],[.045*t,.622,-.142],[.115*t,.505,-.136],[.158*t,.447,-.128])]},cy=(i,t)=>{let e=i,n=.05;return[[[-.004,0,-.042],[.078,.215,-.055],.064,.069],[[-.004,0,.042],[.078,.215,.055],.064,.069],[[-.02,-.012,-.045],[.04,-.006,-.05],.066,.064],[[-.02,-.012,.045],[.04,-.006,.05],.066,.064],[[.092,.262,-.092],[.092,.262,.092],.04,.04],[[.092,.268,.06],[.112,.325,.014],.034,.03],[[.092,.268,-.06],[.112,.325,-.014],.034,.03],[[.106,.295,0],[.14,.368,0],.034,.032],...Op(.158,.404,.16),...Lc([.02,-.012,n*e],[.245,-.004,.075*e],[.232,-.225,.072*e],[.215,-.258,.072*e],[.305,-.262,.085*e]),...Lc([.02,-.012,-n*e],[.24,-.006,-.07*e],[.165,-.222,-.07*e],[.145,-.254,-.07*e],[.235,-.262,-.078*e]),...t?er([.095,.25,.12*e],[.135,.095,.165*e],[.262,.15,.125*e],[.338,.195,.1*e],.5):er([.095,.25,.12*e],[.112,.085,.155*e],[.232,.055,.095*e],[.292,.052,.05*e]),...er([.095,.25,-.12*e],[.115,.085,-.155*e],[.225,.055,-.08*e],[.29,.05,-.025*e])]};function Dc(i,t,e,n,s,r,a,o,{m:l=1,k:c=0,t:h=1.12,golas:f=0}={}){let u=ui(Math.round(t*97+e*31+r*53)+7),d=Math.cos(r),p=Math.sin(r),_=a.map(([g,S,D,P])=>{let F=[S[0]-g[0],S[1]-g[1],S[2]-g[2]];return{A:g,e:F,q:F[0]*F[0]+F[1]*F[1]+F[2]*F[2]||1e-9,ra:D,rb:P}}),x=(g,S,D)=>{let P=9;for(let F of _){let X=g-F.A[0],I=S-F.A[1],Y=D-F.A[2],H=Math.min(1,Math.max(0,(X*F.e[0]+I*F.e[1]+Y*F.e[2])/F.q)),Q=Math.hypot(X-F.e[0]*H,I-F.e[1]*H,Y-F.e[2]*H)-F.ra-(F.rb-F.ra)*H,J=Math.max(0,.02-Math.abs(P-Q))/.02;P=Math.min(P,Q)-J*J*.005}return P},m=[0,0,0],b=g=>{for(let S=0;S<2;S++){let D=x(g[0],g[1],g[2]),P=.002;m[0]=x(g[0]+P,g[1],g[2])-D,m[1]=x(g[0],g[1]+P,g[2])-D,m[2]=x(g[0],g[1],g[2]+P)-D;let F=Math.hypot(...m)||1;for(let X=0;X<3;X++)m[X]/=F,g[X]-=m[X]*D}},w=_.map(g=>(Math.sqrt(g.q)+1.6*Math.max(g.ra,g.rb))*(g.ra+g.rb)),y=w.reduce((g,S)=>g+S),R=0,E=(g,S)=>{let D=-m[0]*p+m[2]*d,P=m[0]*d+m[2]*p,F=Math.pow(1-Math.min(1,Math.abs(D)),1.5);if(D<-.05||!S&&u()>.3+1.1*F)return 0;let X=.16+.62*Math.pow(Math.max(0,P*Dp+m[1]*Np+D*Up),1.3)+.62*F;return i.push([t+(g[0]*d+g[2]*p)*s,e+g[1]*s,n+(-g[0]*p+g[2]*d)*s,h*(S?1.05:.92+.3*F),Math.min(1.1,(S||X)*l),0,c]),1};for(let g=0;g<o*9&&R<o;g++){let S=u()*y,D=0;for(;(S-=w[D])>0&&D<_.length-1;)D++;let P=_[D],F=Math.sqrt(P.q),X=1.6*P.ra/F,I=Math.min(1,Math.max(0,u()*(1+X)-X/2)),Y=P.ra+(P.rb-P.ra)*I,H=2*u()-1,Q=u()*dn,J=Math.sqrt(1-H*H),q=[P.A[0]+P.e[0]*I+Y*J*Math.cos(Q),P.A[1]+P.e[1]*I+Y*H,P.A[2]+P.e[2]*I+Y*J*Math.sin(Q)];x(q[0],q[1],q[2])<-.012||(b(q),R+=E(q))}for(let[g,S,D,P]of f||[])for(let F=0;F<=P;F++){let X=[0,1,2].map(I=>g[I]+(S[I]-g[I])*F/P);b(X),E(X,D)}}var hy=[.2,-.2].flatMap(i=>[[[.2,.29,i*.16],[.165,.1,i*.06],.95,20],[[.17,.315,i*.22],[.2,.29,i*.16],.95,7]]),Cp=[[[-.12,.845,-.05],[-.12,.845,.05],.95,12],[[-.12,.44,-.14],[-.12,.44,.14],.8,26],[[-.12,.44,0],[-.12,.53,0],.7,8]];function uy(i){let t=[],e=4300/i,n=ui(41),s=4700/i;for(let a of[-1,1]){let o=a*.8,l=1.6,c=a<0?-.24:Math.PI+.24,h=-a;Dc(t,o,-.5,0,l,c,cy(-a,a<0),s,{golas:hy});let f=.03*Math.sqrt(i),u=.29;Nu(t,[o-h*.15,-.61,-u],[h*.5,0,0],[0,0,u*2],f*1.25,1,.24),Nu(t,[o-h*.19,-.61,-u],[-h*.12,.72,0],[0,0,u*2],f*1.15,1.05,.3);for(let d of[u,-u]){Nu(t,[o-h*.17,-.61,d],[h*.47,0,0],[-h*.02,.22,0],f*1.3,1,d>0?.3:.12);for(let p of[0,.42])Si(t,[o-h*.13+h*p,-.63,d*.92],[o-h*.17+h*p*1.12,-.95,d],.015*i,1.35,d>0?.95:.4)}}for(let a=.02;a<=.235;a+=.019)_s(t,0,-.46,.06,a,Math.round(330*a/i)+4,1.1,a>.22?1:.34);_s(t,0,-.478,.06,.235,Math.round(90/i),1.2,.7),Rp(t,[0,-.49,.06],[0,-.93,.06],.016,.016,e*1.4);for(let a=.04;a<.16;a+=.024)_s(t,0,-.945,.06,a,Math.round(300*a/i),1.1,.55);for(let a of[-1,1])Rp(t,[a*.1,-.45,.1],[a*.1,-.395,.1],.026,.03,e*2,{pontas:0}),_s(t,a*.1,-.395,.1,.031,22,1.2,1);let r=(a,o,l,c,h,f)=>{let u=c*.55,d=w=>{let y=Math.cos(w),R=Math.sin(w),E=3.4;return[a+l*Math.sign(y)*Math.pow(Math.abs(y),2/E),o+c*Math.sign(R)*Math.pow(Math.abs(R),2/E)]},p=Math.round(330/i);for(let w=0;w<p;w++){let[y,R]=d(w/p*dn),E=w/p*dn;if(!(Math.abs(y-(a+h*.55))<.045&&R<o))for(let g=0;g<4;g++)t.push([y,R,-.05+g*.034,g===3?1.55:1.05,g===3?1:.42,f,0])}let _=a+h*.55,x=o-c,m=a+h*1.05,b=x-.12;for(let w of[-.045,.045])for(let y of[-.05,.052])Si(t,[_+w,x,y],[m,b,y],.014*i,1.4,y>0?1:.45,f);for(let w of[-.4,0,.4])ly(t,[a+l*w,o,.02],.028,.028,.028,e*2.6,{o:f?1:0,m:1.25})};r(-.3,.66,.25,.145,-.2,1),r(.34,.47,.19,.11,.17,0);for(let a=.1;a<1.5;a+=.075){let o=Math.round(150*a/i);for(let l=0;l<o;l++){let c=l/o*dn+a;t.push([a*Math.cos(c),-.955,a*.5*Math.sin(c),1,.3*vs(1.5,.2,a),0,0])}}for(let a=0;a<420/i;a++){let o=n()*dn,l=.7+n()*.75;t.push([Math.cos(o)*l*1.1,.1+Math.sin(o)*l*.8,(n()-.5)*2,.8+n()*2,.12+n()*.3,n()<.2?1:0,0])}return t}var Pp=i=>er([.008,.775,.118*i],[.06,.635,.15*i],[.19,.64,.1*i],[.275,.648,.04*i]);function fy(i){let t=[],e=.019*i,n=.62,s=.78,r=-.2,a=.2,o=u=>{let d=Math.abs(u);return d<=n?r+.09+(s-r-.09)*(d/n)**2:s+(r-s)*Math.pow((d-n)/(1.36-n),.82)},l=u=>u<0?0:1,c=5200/i;for(let u of[a,-a]){let d=u>0?1:.42;for(let p=-1.36;p<=1.36;p+=e*.62)for(let _ of[0,.012])t.push([p,o(p)+_,u,1.35,d*(_?1:.6),0,l(p)]);for(let p=-1.3;p<=1.3;p+=.052){let _=o(p);if(Math.abs(Math.abs(p)-n)>.04)for(let x=r;x<_;x+=e*1.15)t.push([p,x,u,.95,(.34+.3*(x-r))*d,0,l(p)])}for(let p of[-n,n]){let _=l(p),x=.042;for(let[m,b,w,y]of[[-x,0,-1,0],[x,0,1,0],[0,x,0,1]])for(let R=-.7;R<s+.06;R+=e*.72)for(let E=-1;E<=1;E+=.34){let g=1-.3*(R+.7)/1.5;t.push([p+(m||E*x)*g,R,u+(b||E*x)*g,1.2,d*Math.min(1,.16+Fp(w,.1,y)*.95),0,_])}}}for(let u of[-n,n])for(let d of[s+.02,.46,.14,r-.12,-.45])for(let p of[0,.02,.04])Si(t,[u,d+p,-a],[u,d+p,a],e*.8,1.25,p===.04?1:.45,0,l(u));for(let u=-1.42;u<=1.42;u+=e){for(let d=0;d<=8;d++){let p=d===0||d===8;t.push([u,r,(d/8-.5)*a*2.1,p?1.4:1,p?1:.26,0,l(u)])}for(let d of[.03,.06])t.push([u,r-d,a*1.05,1.1,d===.06?.8:.4,0,l(u)]);t.push([u,r+.055,a*1.05,1,.7,0,l(u)])}for(let u=-1.42;u<1.42;u+=.07)Si(t,[u,r-.06,a*1.05],[u+.07,r-.005,a*1.05],e,1,.5,0,l(u));for(let u of[-1,1])Dc(t,u*.128,r+.005,.06,.42,u<0?-.2:Math.PI+.2,Bu({w:.6,f:-u,...u<0?{bd:Pp(1)}:{be:Pp(-1)}}),850/i,{k:u<0?0:1,m:1.3,t:1.02});let h=ui(9);for(let u=0;u<26;u++){let d=-.75+u*.062,p=-.72-.02*Math.sin(u);for(let _=0;_<88/i;_++){let x=(h()*2-1)*1.5,m=Math.sin(x*16+u*1.7)*.5+.5,b=Math.exp(-((x*1.6)**2));t.push([x,p+.012*m,d,.95+m*.5,(.08+.34*m*m+.34*b*m)*vs(1.4,.7,Math.abs(x)),b*m>.55&&h()<.5?1:0,2])}}let f=(u,d,p,_)=>-.7+d*(.55+.45*Math.sin(u*p+_))*vs(.35,1.4,Math.abs(u));for(let u=-1.55;u<1.55;u+=.012*i){let d=f(u,.52,2.6,.6);for(let p=d;p>-.7;p-=.034)t.push([u,p,-.95,p===d?1.2:.9,(p===d?.55:.15)*vs(1.5,1,Math.abs(u)),0,2])}return t}function dy(i){let t=[],e=ui(3),n=Math.round(460/i),s=0;for(let a of[-1,1])for(let o=0;o<n;o++)for(let l of[0,.035])t.push([o/n,a*(1+l),0,1.45,l?.5:1,0,40]);for(let a=0;a<11;a++)for(let o=0;o<40/i;o++)for(let l of[-.02,0,.02])t.push([(a+o/(40/i)*.5)/11,l,0,1.5,.95,1,40]);for(let a=0;a<3e3/i;a++)t.push([e(),(e()*2-1)*.95,0,.95,.24,0,40]);for(let a=0;a<1700/i;a++){let o=e()<.5?-1:1;t.push([e(),o*(1.3+e()*e()*2.2),0,1,.16+e()*.2,0,40])}for(let a=0;a<13;a++)for(let o of[-1,1]){for(let l=0;l<11;l++)t.push([a/13,o*1.35,l/10*1.1,1.1,.5,0,40]);for(let l=0;l<5;l++)t.push([a/13,o*(1.35-l*.05),1.12,1.2,.8,l>2?1:0,40])}Si(t,[-1.45,.3,-.02],[1.45,.3,-.02],.015*i,1.1,.55,0,0);for(let a=0;a<1500/i;a++){let o=e()*Math.PI,l=.36*Math.sqrt(e()),c=l*Math.sin(o),h=Math.sqrt(Math.max(0,1-(l/.36)**2));t.push([0+l*Math.cos(o),.31+c,-.05,1.2,.3+.6*(1-h*.6)*(c/.36+.25),1,0])}for(let a=0;a<(i>1?2:8);a++){let o=.4+a*.055,l=Math.round(230*o/i);for(let c=0;c<=l;c++){let h=c/l*Math.PI;t.push([0+o*Math.cos(h),.31+o*Math.sin(h),-.05,1.15,.72*Math.pow(1-a/8,1.3),a<2?1:0,0])}}let r=(a,o,l,c)=>.31+o*Math.abs(Math.sin(a*l+c))*(.55+.45*Math.sin(a*3.1+c))*vs(.42,.8,Math.abs(a));for(let[a,o,l,c]of[[.3,4.2,1,1],[.2,6.1,2.4,.6]])for(let h=-1.45;h<1.45;h+=.011*i){let f=r(h,a,o,l);if(f>.33)for(let u=f;u>.31;u-=.03)t.push([h,u,-.04,u===f?1.25:.9,(u===f?.85:.1+.25*(u-.31)/a)*c,0,0])}for(let a=t.length;a--;){let o=t[a];if(o[6]!==40){if(Math.abs(o[0])>.96){t.splice(a,1);continue}o[4]*=vs(.96,.66,Math.abs(o[0]))}}return Dc(t,-.12,-.5,.1,.6,Math.PI/2-.12,Bu({bd:er([.008,.775,.118],[-.05,.715,.245],[-.062,.79,.36],[-.05,.808,.425])}),4300/i,{m:1.08,t:1.02,golas:Cp}),Dc(t,.12,-.5,.1,.575,Math.PI/2-.12,Bu({f:-1}),4300/i,{m:1.08,t:1.02,golas:Cp}),t}function py(i){let t=[],e=.0165*i,n=ui(7),s=(a,o,l,c=0)=>[l*a*1.12,-(o*.72-.13*Math.sin(a*Math.PI)+.1*a+c*.014),.34*Math.sin(a*Math.PI*.8)-.12*a-o*.2-c*.03],r=(a,o,l,c=0)=>t.push([...a,o,l,c,0]);for(let a of[-1,1]){for(let o=0;o<6;o++)for(let l=-1;l<=1;l+=e*1.25*(o?1.5:1))r(s(1+o*.012,l,a,o),o?1:1.5,o?.4:1);for(let o of[-1,1])for(let l=0;l<(o>0?6:1);l++)for(let c=0;c<=1;c+=e/1.12*(l?1.5:1))r(s(c,o,a,l),l?1:1.5,l?.4:1);for(let o=0;o<13;o++){let l=-.72+o*1.5/13,c=o===12;for(let f=.09;f<.93;f+=e)r(s(f,l,a),.95,c?.9:.28),c&&r(s(f,l+.04,a),1.2,1);let h=.28+n()*.2;if(!c){for(let f=.1;f<h;f+=e*.6)for(let u of[0,.022])r(s(f,l-.05-u,a),1.4,.75);for(let[f,u]of[[.7,.05+n()*.07],[.9,.04+n()*.07]])for(let d=f-u;d<f;d+=e*.6)for(let p of[0,.022])r(s(d,l-.05-p,a),1.5,1,a>0&&f===.9&&o%4===1?1:0)}}for(let o of[.54,.75])for(let l=-.86;l<.8;l+=e*1.2)r(s(o,l,a),1,.45)}for(let a=-1;a<=1;a+=e*.8)for(let o=0;o<3;o++)r(s(0,a,1,o*2),1.35,.9);return t}function my(i){let t=[],e=Math.round(104/i),n=Math.round(26/i);for(let[h,f]of[[-.54,.5],[.54,-.5]])for(let u=0;u<e;u++)for(let d=0;d<n;d++){let p=u/e*dn,_=(d+u%2*.5)/n*dn,x=.32+.1*Math.cos(_);t.push([h+x*Math.cos(p),f+x*Math.sin(p),.15*Math.sin(_),1.25,.8,0,0])}let s=[.6,.95],r=[-.6,-.95],a=Math.hypot(1.2,1.9),o=1.9/a,l=-1.2/a,c=Math.round(a/.017/i);for(let h=0;h<=c;h++)for(let f=0;f<n;f++){let u=h/c,d=(f+h%2*.5)/n*dn,p=.085;t.push([s[0]+(r[0]-s[0])*u+o*p*Math.cos(d),s[1]+(r[1]-s[1])*u+l*p*Math.cos(d),p*1.5*Math.sin(d),1.25,.8,1,0])}return t}function gy(i){let t=[],r=Math.round(150/i),a=Math.round(17/i),o=.088*i,l=(h,f,u,d,p,_=0)=>t.push([h,f,u,d,p,_,0]);for(let h=0;h<r;h++)for(let f=0;f<a;f++){let u=h/r*dn,d=(f+h%2*.5)/a*dn,p=.64+.05*Math.cos(d);l(-.16+p*Math.cos(u),.16+p*Math.sin(u),.12+.075*Math.sin(d),1.35,.95)}let c=Math.SQRT1_2;for(let h=.64+.06;h<.64+.74;h+=.017*i)for(let f=0;f<a+4;f++){let u=f/(a+4)*dn,d=h<.64+.16?.05:.085;l(-.16+h*c+d*Math.cos(u)*c,.16-h*c+d*Math.cos(u)*c,.12+d*1.3*Math.sin(u),1.35,.95)}for(let h=-1.25;h<=1.25;h+=o)for(let f=-1;f<=1.02;f+=o)Math.hypot(h- -.16,f-.16)>.64+.09&&!(h- -.16>.3&&Math.abs(h- -.16+f-.16)<.16)&&l(h,f,-.12,1.05,.42*vs(1.35,.75,Math.hypot(h,f)));for(let h=-4;h<=4;h++)for(let f=-4;f<=4;f++){let u=h*.15,d=f*.15,p=Math.hypot(u,d);if(!(p>.64-.1||Math.abs(h)<2&&Math.abs(f)<2))for(let _=0;_<16;_++){let x=.027*Math.sqrt((_+.5)/16)*(1.2-p*.5);l(-.16+u+x*Math.cos(_*2.4),.16+d+x*Math.sin(_*2.4),.02,1.3,.55)}}return t}var Uu=[[0,.74,0,.2],[-.6,.02,.16,.15],[.6,.02,-.16,.15],[-.92,-.7,-.1,.115],[-.3,-.7,.3,.115],[.3,-.7,-.3,.115],[.92,-.7,.1,.115]],xy=[[0,1],[0,2],[1,3],[1,4],[2,5],[2,6]];function _y(i){let t=[];Uu.forEach(([e,n,s,r],a)=>{let o=(a?a<3?620:420:0)/i;a&&sy(t,e,n+r*.62,s,r*.62,o*.6,1.25,.9);let l=r*1.12;if(a)for(let c=0;c<o*.8;c++){let h=(c+.5)/(o*.8),f=Math.sqrt(1-h*h),u=c*2.399963;t.push([e+l*f*Math.cos(u),n-r*.92+h*r*.86,s+l*.6*f*Math.sin(u),1.2,.78,0,0])}_s(t,e,n-r*1.02,s,r*1.5,Math.round(330*r/i),1,.45)}),_s(t,0,.74,0,.3,Math.round(120/i),1.2,.8),_s(t,0,.74,0,.36,Math.round(130/i),1,.4);for(let[e,n]of xy){let s=Uu[e],r=Uu[n],a=s[1]-(e?s[3]*1.05:.24),o=r[1]+r[3]*1.35;for(let l=0;l<90/i;l++){let c=l/(90/i),h=c*c*(3-2*c);for(let f of[-.012,.012])t.push([s[0]+(r[0]-s[0])*h+f,a+(o-a)*c,s[2]+(r[2]-s[2])*h,1.25,.95,1,0])}}return t}function Ip(i,t,e){let n=Lp(i*3.4,.35).map(r=>(r[4]*=.7,r)),s=ui(21);for(let r=0;r<t;r++)for(let a=0;a<6200/t/i;a++){let o=a%6;n.push([s(),o/6*dn+(s()-.5)*.5,e*(.55+.45*Math.sqrt(s())),1+s()*.5,.35+s()*.5,s()<.3?1:0,20+r])}return n}var vy=[oy,Lp,uy,fy,dy,py,my,gy,_y,i=>Ip(i,5,1),i=>Ip(i,4,1)],ro=7,Fu=new Map;function zu(i){if(!Fu.has(i)){let t=ui(31),e=Uint32Array.from({length:i},(n,s)=>s);for(let n=i-1;n>0;n--){let s=Math.floor(t()*(n+1)),r=e[n];e[n]=e[s],e[s]=r}Fu.set(i,e)}return Fu.get(i)}function Bp(i,t,e){let n=ui(11),s=vy[i](e).map(o=>[o[0]*(i===1||i>8?1/io:1)+n()*.35,o]).sort((o,l)=>o[0]-l[0]).map(o=>o[1]),r=new Float32Array(t*ro),a=zu(t);for(let o=0;o<t;o++){let l=o*s.length/t,c=Math.floor(l),h=o&&c===Math.floor((o-1)*s.length/t),f=s[c],u=a[o]*ro;r.set(f,u),h&&(r[u+4]=0)}return{o:r,n:s.length}}function zp(i){let e=[],n=[];for(let h=0;h<=44;h++)if(e.push(h/44,-1,0,h/44,1,0),h<44){let f=h*2;n.push(f,f+1,f+2,f+1,f+3,f+2)}let s=new Fa;s.setAttribute("position",new Ne(e,3)),s.setIndex(n),s.instanceCount=i;let r={};for(let[h,f]of[["pa",3],["pb",3],["pc",3],["pd",3],["ex",3]])r[h]=new ga(new Float32Array(i*f),f).setUsage(zr),s.setAttribute(h,r[h]);let a={uTela:{value:new Tt(1,1)},uBrota:{value:0},uT:{value:0},uLarg:{value:1.15},uCor:{value:new re("#FF4F1A")}},o=new Ke(s,new je({uniforms:a,transparent:!0,depthWrite:!1,side:bn,blending:fs,vertexShader:`attribute vec3 pa,pb,pc,pd,ex;uniform vec2 uTela;uniform float uLarg;varying float s,l,b,f;vec3 bz(float t){float i=1.-t;return i*i*i*pa+3.*i*i*t*pb+3.*i*t*t*pc+t*t*t*pd;}
      void main(){s=position.x;b=ex.x;f=ex.y;vec4 p=projectionMatrix*viewMatrix*vec4(bz(s),1.),q=projectionMatrix*viewMatrix*vec4(bz(min(s+.015,1.)),1.),r=projectionMatrix*viewMatrix*vec4(bz(max(s-.015,0.)),1.);vec2 d=(q.xy/q.w-r.xy/r.w)*uTela;d=normalize(d+1e-6);
        l=position.y*2.2;p.xy+=vec2(-d.y,d.x)*l*uLarg/uTela*2.*p.w;gl_Position=b<.01?vec4(2.,2.,2.,1.):p;}`,fragmentShader:`varying float s,l,b,f;uniform float uBrota,uT;uniform vec3 uCor;void main(){float tr=floor(f),fa=fract(f);float g=clamp(uBrota*1.5-tr*.5,0.,1.);if(s>g||b<.01)discard;float c=mod(uT*.42+fa*2.4,2.4)-tr;float k=s-c,pul=k<0.?exp(k*6.):exp(-k*50.);float larg=.42+pul*.7;float a=clamp(larg-abs(l)+.55,0.,1.)*(b*.55+pul*b);a*=smoothstep(0.,.04,s)*smoothstep(1.,.96,s)*.6+.4;gl_FragColor=vec4(mix(uCor,vec3(1.,.66,.42),pul*.6)*a,1.);
      #include <colorspace_fragment>
      }`}));o.frustumCulled=!1,o.renderOrder=5,o.layers.enable(xs);let l=0,c=(h,f,u)=>{let d=r[h].array;d[f*3]=u.x,d[f*3+1]=u.y,d[f*3+2]=u.z};return{m:o,U:a,zera(){l=0},poe(h,f,u,d,p,_){l>=i||(c("pa",l,h),c("pb",l,f),c("pc",l,u),c("pd",l,d),r.ex.array[l*3]=p,r.ex.array[l*3+1]=_,l++)},fecha(){for(let h=l;h<i;h++)r.ex.array[h*3]=0;for(let h in r)r[h].needsUpdate=!0}}}function kp(i){let t={type:ci,depthBuffer:!1},e=new Fn(4,4,{...t,depthBuffer:!0}),n=new Fn(4,4,t),s=new Fn(4,4,t),r=new Fn(4,4,t),a=new $s(-1,1,1,-1,0,1),o=new cs,l=new Ke(new vi(2,2));l.frustumCulled=!1,o.add(l);let c="varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",h=new je({uniforms:{t:{value:null},d:{value:new Tt}},vertexShader:c,depthTest:!1,depthWrite:!1,fragmentShader:"varying vec2 v;uniform sampler2D t;uniform vec2 d;void main(){vec3 c=texture2D(t,v).rgb*.227;c+=(texture2D(t,v+d*1.385).rgb+texture2D(t,v-d*1.385).rgb)*.316;c+=(texture2D(t,v+d*3.23).rgb+texture2D(t,v-d*3.23).rgb)*.0703;gl_FragColor=vec4(c,1.);}"}),f=new je({uniforms:{a:{value:null},b:{value:null},f:{value:1}},vertexShader:c,depthTest:!1,depthWrite:!1,transparent:!0,blending:Pl,blendSrc:Il,blendDst:Ll,fragmentShader:"varying vec2 v;uniform sampler2D a,b;uniform float f;void main(){vec3 c=texture2D(a,v).rgb*.34+texture2D(b,v).rgb*.42;c*=f;gl_FragColor=vec4(c/(1.+c*.6),1.);}"}),u=(_,x)=>{l.material=_,i.setRenderTarget(x),i.render(o,a)},d=(_,x,m,b)=>{h.uniforms.t.value=_.texture,h.uniforms.d.value.set(x/_.width,m/_.height),u(h,b)},p=new re(0);return{tamanho(_,x){e.setSize(_>>2,x>>2),n.setSize(_>>2,x>>2),s.setSize(_>>3,x>>3),r.setSize(_>>3,x>>3)},faz(_,x,m){i.setClearColor(p,1),x.layers.set(xs),i.setRenderTarget(e),i.clear(),i.render(_,x),x.layers.set(0),d(e,1,0,n),d(n,0,1,e),d(e,1.6,0,s),d(s,0,1.6,r),d(r,2.6,0,s),d(s,0,2.6,r),i.setRenderTarget(null),f.uniforms.a.value=e.texture,f.uniforms.b.value=r.texture,f.uniforms.f.value=m},soma(){let _=i.autoClear;i.autoClear=!1,u(f,null),i.autoClear=_}}}var Vp="data:image/webp;base64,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";var bi=document.documentElement,Xe=i=>document.querySelector(i),nr=i=>[...document.querySelectorAll(i)],Be=G,nn=matchMedia("(prefers-reduced-motion:reduce)").matches;nn&&bi.classList.add("parado");var de=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),we=(i,t,e)=>i+(t-i)*e,qe=i=>(i=de(i),i*i*(3-2*i));addEventListener("scroll",()=>bi.classList.toggle("rolou",scrollY>(innerWidth>860?40:16)),{passive:!0});bi.classList.toggle("rolou",scrollY>(innerWidth>860?40:16));nr(".btn").forEach(i=>{let t=e=>{let n=i.getBoundingClientRect();i.style.setProperty("--mx",e.clientX-n.left+"px"),i.style.setProperty("--my",e.clientY-n.top+"px"),i.style.setProperty("--r",Math.hypot(n.width,n.height)*2.1+"px")};i.addEventListener("pointerenter",t),i.addEventListener("pointerleave",t)});var ku=nr(".area"),Gp=nr(".linha-tempo li"),Nc=nr(".quem span"),ei={areaMouse:-1,pub:-1},Wp=(i,t)=>i.forEach((e,n)=>{e.addEventListener("pointerenter",s=>s.pointerType==="mouse"&&t(n)),e.addEventListener("pointerleave",s=>s.pointerType==="mouse"&&t(-1)),e.addEventListener("pointerdown",s=>s.pointerType!=="mouse"&&t(n))});Wp(ku,i=>ei.areaMouse=i);Wp(Nc,i=>ei.pub=i);addEventListener("scroll",()=>{matchMedia("(hover:none)").matches&&(ei.areaMouse=ei.pub=-1)},{passive:!0});var Hp=(i,t,e)=>i.forEach((n,s)=>n.classList.toggle(e,s===t));function My(){let i=Xe("#palco"),t=new Sc({canvas:i,antialias:!0,alpha:!1,powerPreference:"high-performance"}),e=new re("#141414");t.toneMapping=za,t.toneMappingExposure=1.02,t.info.autoReset=!1;let n=new cs,s=150,r=new qn(30,1,20,1100);r.position.z=s/2/Math.tan(Math.PI/12),n.environment=Tp(t);let a=wp(),o=a.grupo,l=Ap(),c=zp(72),h=kp(t);n.add(o,l.g,c.m),n.add(l.vaga);let f=new Li({colorWrite:!1,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:2});a.pecas.forEach(C=>{let tt=new Ke(C.corpo.geometry,f);tt.layers.set(xs),C.g.add(tt)});let u=new Ua(16773600,1.5);u.position.set(-50,100,110),u.layers.enable(xs),n.add(u);let d=new Ke(new vi(1,1),new je({depthWrite:!1,depthTest:!1,uniforms:{f:{value:1},a:{value:0}},vertexShader:"varying vec2 v;void main(){v=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;uniform float f,a;float r(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}void main(){float d=length(v*vec2(1.,1.15))*2.;float l=pow(max(0.,1.-d),2.4)*.15;float h=pow(max(0.,1.-length((v-vec2(.035,-.03))*vec2(1.9,1.75))*2.),1.7)*.25*a*f;l*=f;l+=(r(gl_FragCoord.xy)-.5)*.013*step(.003,l);gl_FragColor=vec4(mix(vec3(20./255.),vec3(.95,.89,.82),l)+vec3(1.,.3,.07)*h*(1.+(r(gl_FragCoord.yx)-.5)*.1),1.);}"}));d.renderOrder=-20,d.position.z=-110,n.add(d);let p=1324/1024,_=13,x=Xe(".foto img"),m={t:{value:null},s:{value:0},o:{value:1},uB:{value:0},uJ:{value:Array.from({length:_},()=>new Tt(9,9))},uT:{value:0},uA:{value:100},uE:{value:1},uC:{value:new Be},uBr:{value:0},uV:{value:1}},b="varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",w="uniform float s,o,uB;float ha(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}float borda(vec2 p,float h){float y=-.462+.42*p.x*p.x+(h-.5)*.05;return uB*smoothstep(y+.03,y-.03,p.y);}",y=`varying vec2 v;uniform sampler2D t;${w}float som(vec2 p){vec2 g=p*vec2(280.),c=floor(g);float h=ha(c),d=borda(p,h);float r=.82-d*(.55+h*.9);return smoothstep(.1,-.1,length(g-c-.5)-r)*step(d,.995);}`,R=new vi(1,1),E=new ai,g=new Ke(R,new je({uniforms:m,transparent:!0,depthWrite:!1,vertexShader:b,fragmentShader:y+`uniform vec2 uJ[${_}];uniform float uBr;float dj(vec2 p){float d=9.;for(int i=0;i<${_-1};i++){vec2 a=uJ[i],b=uJ[i+1]-a,q=p-a;d=min(d,length(q-b*clamp(dot(q,b)/dot(b,b),0.,1.)));}return d;}
    void main(){vec4 c=texture2D(t,v);vec2 p=(v-.5)*vec2(${p.toFixed(5)},1.);if(c.a<.004)discard;float m=smoothstep(.335,.27,v.y),lu=dot(c.rgb,vec3(.3,.59,.11)),claro=smoothstep(.3,.55,lu),pano=smoothstep(.0,.08,c.b-c.r)*(1.-claro),camisa=claro*smoothstep(.16,.05,c.r-c.b);
    m*=max(pano,camisa*.6);if(m>0.){float d=dj(p),e=dj(p+vec2(-.012,.04));c.rgb*=1.-.62*m*uBr*smoothstep(.115,.015,e);float l=dot(c.rgb,vec3(.3,.59,.11));c.rgb+=vec3(1.,.27,.07)*(.05+l*.75)*m*mix(1.,.1,claro)*uBr*(.9*exp(-d*d*150.)+.5*exp(-d*9.));}
    float bo=max(0.,c.a-texture2D(t,v+vec2(.003,.007)).a)*smoothstep(.36,.3,v.y)*smoothstep(.56,.66,v.x);c.rgb+=vec3(1.,.36,.12)*bo*.6*uBr*pano;gl_FragColor=vec4(c.rgb,c.a*som(p)*o);}`})),S=new Ke(R,new je({uniforms:m,colorWrite:!1,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:4,vertexShader:b,fragmentShader:y+`void main(){vec2 p=(v-.5)*vec2(${p.toFixed(5)},1.);if(texture2D(t,v).a*som(p)<.6)discard;gl_FragColor=vec4(0.);}`}));g.renderOrder=3,S.renderOrder=-10,S.layers.enable(xs),E.add(g,S),E.visible=!1,n.add(E);let D=null,P=C=>{let Et=document.createElement("canvas");Et.width=331,Et.height=256;let wt=Et.getContext("2d",{willReadFrequently:!0});wt.drawImage(C,0,0,331,256);let Wt=wt.getImageData(0,0,331,256).data,Vt=ui(19),_e=innerWidth<=860?6e3:12e3,ge=new Float32Array(_e*3),Jt=new Float32Array(_e*3),Ze=new Float32Array(_e*4),We=new Float32Array(_e*2),ce=0,Qe=0,fn=(sn,mn)=>sn<0||sn>=331||mn<0?0:Wt[(Math.min(255,mn)*331+sn)*4+3];for(;ce<_e&&Qe++<3e6;){let sn=Math.floor(Vt()*331),mn=Math.floor(Vt()*256),ni=(mn*331+sn)*4;if(Wt[ni+3]<200)continue;let Ce=0,En=0;for(let Je=0;Je<8;Je++){let ts=Math.cos(Je*.7854),Es=Math.sin(Je*.7854);fn(Math.round(sn+ts*8),Math.round(mn+Es*8))<90&&(Ce+=ts,En-=Es)}let ii=Ce||En;if(!ii&&!(mn>256*.74&&Vt()<.16))continue;let Tn=Math.hypot(Ce,En)||1;We[ce*2]=Ce/Tn,We[ce*2+1]=ii?En/Tn:.4,ge[ce*3]=((sn+Vt())/331-.5)*p,ge[ce*3+1]=.5-(mn+Vt())/256;for(let Je=0;Je<3;Je++)Jt[ce*3+Je]=Math.min(1,Wt[ni+Je]/255*1.5+.1);for(let Je=0;Je<4;Je++)Ze[ce*4+Je]=Vt();ce++}let Ve=new an;Ve.setAttribute("position",new Sn(ge,3)),Ve.setAttribute("cor",new Sn(Jt,3)),Ve.setAttribute("r",new Sn(Ze,4)),Ve.setAttribute("sai",new Sn(We,2)),D=new Ir(Ve,new je({uniforms:m,transparent:!0,depthWrite:!1,depthTest:!1,vertexShader:`attribute vec3 cor;attribute vec4 r;attribute vec2 sai;varying vec4 k;varying float z;uniform float uT,uA,uE,uV;uniform vec3 uC;${w}
      void main(){vec2 p=position.xy;float l=clamp((s*1.12-r.x*.3-.01)/(.42+.4*r.w),0.,1.),a=smoothstep(0.,.06,l)*pow(1.-l,1.2);float e=1.-(1.-l)*(1.-l);vec3 q=vec3(p,.02);
      q.xy+=sai*e*(.05+.34*r.y*r.y+.1*r.z);q.x+=e*uV*(.3*r.y)+.05*e*sin(p.y*9.+uT*.7+r.z*4.);q.y+=l*(.06+.42*r.z)+.05*e*sin(p.x*11.-uT*.6+r.y*5.);q.z+=e*(.04+.4*r.w);
      float bd=uB*step(s,.02+.2*r.w)*smoothstep(.02,-.05,p.y-(-.462+.42*p.x*p.x)-.02);if(bd>0.&&l<=0.){float t=fract(uT*(.05+.05*r.y)+r.x);q=vec3(p.x+.02*sin(uT+r.z*30.),max(p.y,-.462+.42*p.x*p.x-.03)-t*.13*(.4+r.w),.03);a=max(a,bd*pow(1.-t,1.6)*smoothstep(0.,.1,t)*.9);}
      vec4 m=modelViewMatrix*vec4(uC+q*uA,1.);z=max((.7+1.1*r.z)*(1.+l*.6)*uE*${(75/Math.tan(Math.PI/12)).toFixed(3)}/-m.z,.6)+.6;k=vec4(mix(cor,vec3(1.,.5,.26),step(.72,r.w)*.75*smoothstep(0.,.2,l)),a);gl_PointSize=z;gl_Position=a<.01?vec4(2.,2.,2.,1.):projectionMatrix*m;}`,fragmentShader:"varying vec4 k;varying float z;void main(){float d=length(gl_PointCoord-.5)*z;gl_FragColor=vec4(k.rgb,k.a*clamp(z*.5-d+.2,0.,1.));}"})),D.frustumCulled=!1,D.renderOrder=5,n.add(D)},F=innerWidth<=860,X=F?11e3:26e3,I=F?420:900,Y=X-I,H=F?1.4:1,Q=ui(77),J=Array.from({length:11},(C,tt)=>Bp(tt,Y,H).o),q=new Float32Array(X*3),O=new Float32Array(X*3),rt=new Float32Array(X*3),yt=new Float32Array(Y),Ut=new Float32Array(X),te=new Float32Array(X),ct=new Float32Array(X),Rt=new Float32Array(I*3);{let C=J[1];for(let tt=0;tt<Y;tt++){let xt=tt*ro,Et=1e9;a.pecas.forEach((wt,Wt)=>{let Vt=Math.hypot(C[xt]-wt.centro.x,C[xt+1]-wt.centro.y);Vt<Et&&(Et=Vt,C[xt+6]=Wt)})}}{let C=zu(Y);for(let tt=0;tt<Y;tt++)yt[C[tt]]=tt}for(let C=0;C<X;C++)Ut[C]=Q(),te[C]=Q();for(let C=0;C<I;C++)Rt[C*3]=Q()*2-1,Rt[C*3+1]=Q(),Rt[C*3+2]=Q();let Bt=new an,Kt=new Sn(q,3).setUsage(zr),A=new Sn(rt,3).setUsage(zr);Bt.setAttribute("position",Kt),Bt.setAttribute("vis",A);let U={uE:{value:1},uZ:{value:r.position.z}},L=new Ir(Bt,new je({uniforms:U,transparent:!0,depthWrite:!1,vertexShader:"attribute vec3 vis;uniform float uE,uZ;varying float a,o,z;void main(){vec4 m=modelViewMatrix*vec4(position,1.);z=max(vis.x*uE*uZ/-m.z,.1)+.6;a=vis.y;o=vis.z;gl_PointSize=z;gl_Position=a<.012?vec4(2.,2.,2.,1.):projectionMatrix*m;}",fragmentShader:"varying float a,o,z;void main(){float d=length(gl_PointCoord-.5)*z,k=clamp(z*.5-d+.2,0.,1.)*min(a,1.);gl_FragColor=vec4(mix(vec3(.949,.933,.902),vec3(1.,.36,.13),o),k);}"}));L.frustumCulled=!1,L.renderOrder=4,n.add(L);let z=new an;z.setAttribute("position",new Ne(Ic,3));let pt=new xa(z,new Pr({color:"#FF7A45",transparent:!0,opacity:0,blending:fs,depthWrite:!1,toneMapped:!1}));pt.layers.enable(xs),pt.frustumCulled=!1,o.add(pt);let mt=0,K=1,it=Y,$=innerHeight,lt=1,ht=1,gt=1,et=!1,W=1,V=[],ot=0,B=0,xe=0,be=0,pe=0,bt=0,Ie=0,$t=0,Qt=0,T=0,v=0,Z=!0,_t=0,ft="",Pt=0,It={},at=0,dt=0,Lt=-9,Gt=-1,N=1,ut=0,St=0,Ct=-1,At={pontos:0,traco:0,luz:nn?1:0,cai:nn?1:0},vt={hero:Xe(".hero"),como:Xe("#como"),h2c:Xe("#como h2"),passos:nr(".passo"),areas:Xe("#areas"),trilho:Xe(".trilho"),tc:Xe(".trilho-como"),tt:Xe(".trilho-tempo"),pp:Xe(".passos"),ha:Xe("#areas h2"),la:Xe(".areas"),ul:Xe(".linha-tempo"),quem:Xe(".quem"),cab:Xe("header .wrap"),bt:Xe("header .btn"),sobre:Xe("#sobre"),par:Xe("#parceiro"),acoes:Xe(".parceiro .acoes"),h2p:Xe(".parceiro h2"),wp:Xe(".parceiro .wrap"),pp5:Xe(".parceiro p")},ne=0,Mt=0,ue=0,Zt=.5,Ot=10.8,oe=0,on=-1,Jn=-1,qr=[0,0,0,0,0],ys=[0,0,0,0,0],Yr=document.createElement("div");Yr.style.cssText="position:absolute;top:0;width:0;height:100svh;visibility:hidden",document.body.append(Yr);let Hn=(C,tt,xt=0)=>new Be((C-lt/2)*gt,(ht/2-tt)*gt,xt),pn=()=>lt*gt,ke=C=>C.getBoundingClientRect(),ir=0,Ms=(C,tt,xt,Et,wt=.94)=>{let Wt=ke(C).bottom,Vt=ke(tt).top,_e=Math.max(60,Vt-Wt)*gt;return{y:Hn(0,(Wt+Vt)/2).y,s:Math.min(pn()*.5*wt/xt,_e*.5*.92/Et),h:_e}},Pn={conversa:()=>et?{x:0,...Ms(vt.h2c,vt.pp,1.2,1),ry:.3,rx:.12}:{x:pn()*.215,y:0,s:45,ry:.34,rx:.13},ponte:()=>et?{x:0,...Ms(vt.h2c,vt.pp,1.44,1),ry:.38,rx:.13}:{x:pn()*.225,y:-1,s:41,ry:.42,rx:.14},estrada:()=>et?(C=>({x:0,...C,y:C.y-C.s*.1,ry:0,rx:0}))(Ms(vt.h2c,vt.pp,.84,.76)):{x:pn()*.23,y:1,s:55,ry:0,rx:0},area:()=>{if(!et)return{x:pn()*.165,y:5,s:35,ry:.12,rx:.06};let C=Ms(vt.ha,vt.la,[1.2,1.08,.98,1.12][at],[1,1.1,1,1.05][at],.9);return{x:[0,0,-2,0][at],...C,ry:.1,rx:.06}}},$n=new Be,ao=new Ii,Zr=!1,Ss=null,fi=(C,tt=0,xt=0,Et=0,wt=0)=>{let Wt=C.fixo?0:Math.sin(T*.45)*.09+be*.22;return new Oe().makeRotationFromEuler(ao.set(C.rx-pe*.08,C.ry+Wt+wt,Et)).scale($n.set(C.s,C.s*(C.sy||1),C.s)).setPosition(C.x+tt*C.s,C.y+xt*C.s,C.z||0)},Ei=(C,tt,xt,Et=0)=>new Be(tt,xt,Et).applyMatrix4(fi(C)),Jr=(C,tt,xt=0)=>{let Et=1/(1+7*C),wt=(Et-.125)/.875;return[0,.3-.9*wt+xt*Et,tt*(.66*wt+.008)]},Vu=(C,tt,xt,Et=0)=>{let[wt,Wt,Vt]=Jr(tt,xt,Et);return new Be(C.x+(wt+Vt)*C.s,C.y+Wt*C.s,0)},$r={x:0,y:0,z:0,h:100,rx:0,ry:0,rz:0,ex:0,volta:0,luz:1,fio:1,tr:0,ceu:0},sr=()=>(o.updateMatrixWorld(!0),{p:new Be(so.x,so.y,0).applyMatrix4(a.pecas[1].g.matrixWorld),l:Cc*o.scale.x,cheio:1,casa:1}),zs=()=>{let C=ke(x),tt=C.height*gt,xt=C.top+scrollY;return{a:tt,c:Hn(C.left+C.width/2,xt+C.height/2-scrollY*(et?1:0))}},M=(C,tt,xt)=>{let Et=1-xt/r.position.z;return{x:C*Et,y:tt*Et,z:xt,e:Et}},k={fig:1},st=()=>{let tt=Hn(lt-ir-28.2,39);return{x:tt.x,y:tt.y,h:60*gt,ry:-.1,rx:-.02,volta:1,luz:1.7}},j=()=>{let C=Ms(vt.ha,vt.la,1,1);return{y:C.y,h:Math.min(C.h*.76,s*$/ht*.36)}},nt=()=>({x:0,y:Pn.conversa().y,h:40,ry:.4}),Nt=(C,tt,xt="")=>({j:()=>et?nt():st(),fig:C,cubo:()=>et?tt():sr(),fios:xt}),Ht=[{j(){let{a:C,c:tt}=zs(),xt=M(tt.x+C*.034,tt.y+C*(et?.012:.04),C*.17);return{x:xt.x,y:xt.y,z:xt.z,h:C*(et?.985:.945)*xt.e,rx:-.03,ry:.2,ceu:1}},fig:0,cubo(){let C=sr();return C.p.z+=9,C},fios:"abre"},Nt(2,()=>{let C=Pn.conversa();return{p:Ei(C,0,-.2,.06),l:C.s*.11,giro:T*.5}}),Nt(2,()=>{let C=Pn.conversa();return{p:Ei(C,0,-.2,.06),l:C.s*.11,giro:T*.5}}),Nt(3,()=>{let C=Pn.ponte();return{p:Ei(C,we(-1.15,0,ut),-.02,.1),l:C.s*.1,giro:C.ry}},"ponte"),Nt(4,()=>{let C=Pn.estrada();return{p:new Be(C.x,C.y+.165*C.s,6),l:C.s*.06,giro:.5+Math.sin(T*.8)*.12}}),{j:()=>{if(et){let tt=j();return{x:-2,y:tt.y,h:tt.h,ry:.24,rx:-.04,tr:It.tr,ceu:.7}}let C=qe(de(($*1.3-ke(zt).top)/($*.32),0,1));return{x:pn()*.215*C,y:-4,z:10,h:124-22*C,ry:.26,rx:-.04,tr:It.tr,ceu:.8}},fig:1,cubo(){return{p:new Be(et?-20:15,16,17).applyMatrix4(o.matrixWorld),l:et?5.5:13,giro:.8+It.tr*1.2}},fios:""},{j:()=>{if(et){let C=j();return{x:-2,y:C.y,h:C.h*.9,ry:.08,rx:0,ex:1.1,tr:1,ceu:.5}}return{x:50,y:-1,z:0,h:84,ry:.05,rx:0,ex:1.5,tr:1,ceu:.6}},fig:1,cubo:()=>({p:et?new Be(-20,14,24).applyMatrix4(o.matrixWorld):new Be(14,8,34),l:et?6.5:14,giro:1.6+T*.5}),fios:""},...[0,1,2,3].map(C=>({j:()=>et?{x:0,y:Pn.area().y,h:58,ry:.06,rx:0,ex:1.1}:{x:pn()*.27,y:-5,h:96,ry:.1,rx:0,ex:1},fig:5+C,area:1,cubo:ve,fios:"area"})),...[0,1,2,3,4].map(C=>({j:()=>et?ee():{x:-pn()*.03,y:-5-Math.max(0,Math.min($,ke(Ft).top-Math.min($*.24,220)))*gt,h:82,ry:.2,rx:-.04,ex:1},fig:1,cubo(){if(C===4||nn)return sr();let tt=o.scale.x;return{p:new Be(-15,-4,12).applyMatrix4(o.matrixWorld).add(new Be(0,Math.sin(T)*.8,0)),l:Cc*tt*.9,giro:T*.3}},fios:""})),{j(){if(et){let tt=ke(vt.acoes).top,xt=tt-ke(vt.quem).bottom;return{x:-2,y:Hn(0,tt-xt*.47).y,h:Math.min(pn()*.84,xt*gt*.84),ry:.16,rx:-.04,ceu:.9}}let C=Hn(0,ke(vt.wp).bottom-ht/2).y;return{x:pn()*.25,y:-4+C,h:78,ry:.2,rx:-.04,ceu:.9}},fig:1,cubo:Se,fios:""}],Ft=Xe(".conta"),zt=Xe("#areas .mono-rot");function ee(){let C=ke(vt.ul).top+72,tt=ke(vt.ul.firstElementChild).top-14,xt=Math.max(80,tt-C)*gt;return{x:-3,y:Hn(0,(C+tt)/2-2).y,h:Math.min(xt*.8,pn()*.86/.9,62),ry:.18,rx:-.03,ex:.95,ceu:.5}}let ae=.56;function Se(){let C=sr();if(oe>=5)return C;let tt=et?20:26,xt=Nc.map(ke),Et=Math.min(4,Math.floor(oe)),wt=oe-Et,Wt=xt[0].right-tt*.62,Vt=et?lt-11:Math.max(ke(vt.pp5).right,xt[0].right)+30,_e=En=>En<0?{x:Vt,y:Math.min($*(et?.42:.5),xt[0].top-(et?20:34))}:{x:Wt,y:xt[En].bottom-tt*.6},ge=_e(Et-1),Jt=de(wt/(Et<4?ae:.72)),Ze=de((wt-(Et<4?ae:.72))/.26),We=Math.sin(Ze*Math.PI),ce=tt*gt,Qe=10,fn=Et<4?(Et+qe(Jt))*-Math.PI/2:0,Ve=(En,ii)=>{let Tn=Hn(En,ii),Je=M(Tn.x,Tn.y,Qe);return{p:new Be(Je.x,Je.y,Qe),l:ce*Je.e}};if(Et<4){let En=_e(Et),ii=Et?Math.sin(Math.PI*Math.pow(Jt,.62))*tt*1.16:0,Tn=Ve(we(ge.x,En.x,qe(Jt))+ii,ge.y+(En.y-ge.y)*Jt*Jt-We*(et?8:9));return Et===0&&wt===0?(Tn.p.y+=Math.sin(T*1.6)*.5,et&&(Tn.l*=.72)):Et===0&&et&&(Tn.l*=we(.72,1,Jt)),{...Tn,giro:.35,rz:fn}}let sn=Ve(ge.x,ge.y),mn=qe(Jt),ni=sn.p.clone();ni.x=we(sn.p.x,C.p.x,mn)+(et?Math.sin(Math.PI*Math.pow(Jt,.62))*tt*gt*.9*(1-Jt):0),ni.y=sn.p.y+(C.p.y-sn.p.y)*Jt*Jt+(et?0:Math.sin(Jt*Math.PI)*17)+We*C.l*.3,ni.z=we(sn.p.z,C.p.z,mn)+Math.sin(Jt*Math.PI)*(et?6:16);let Ce=qe(de((Jt-.5)/.5));return{p:ni,l:we(sn.l,C.l,qe(de((Jt-.25)/.75))),giro:.35,casa:Ce*.999}}let Yt=[[.88,-.5,.16,.15],[-.54,.5,0,.3],[-.16,.16,.12,.28],[0,.74,0,.28]];function ve(){let C=Pn.area(),tt=Yt[at];return{p:Ei(C,tt[0],tt[1],tt[2]),l:C.s*tt[3]*(et?.8:1),giro:at===0?.3:T*.5,vivo:1}}function Ye(){lt=bi.clientWidth,ht=i.clientHeight,et=innerWidth<=860,gt=s/ht,t.setPixelRatio(W=Math.min(devicePixelRatio||1,et?1.8:1.5)*K),t.setSize(lt,ht,!1),r.aspect=lt/ht,r.updateProjectionMatrix(),h.tamanho(Math.round(lt*W),Math.round(ht*W)),U.uE.value=W*(et?.95:Math.max(.9,ht/900))*1.3,c.U.uTela.value.set(lt*W,ht*W),c.U.uLarg.value=W,$=et&&Yr.offsetHeight||innerHeight;let C=$,tt=ce=>ke(ce).top+scrollY,xt=ce=>ke(ce).height,Et=ce=>tt(ce)+xt(ce)/2-C/2,wt=tt(vt.trilho),Wt=xt(vt.trilho)-C,Vt=tt(vt.tc),_e=xt(vt.tc)-C,ge=tt(vt.tt),Jt=xt(vt.tt)-C;ir=parseFloat(getComputedStyle(vt.cab).paddingRight);{let ce=ke(vt.wp).top,Qe=mn=>ke(mn).top-ce,fn=ke(Xe(".parceiro .btn-laranja")).bottom-ce,Ve=et?84:0;Mt=(et?[Ve-Qe(vt.h2p),Ve-2-Qe(vt.pp5),Ve+6-Qe(vt.quem)]:[Math.min(0,C-xt(vt.wp))]).find(mn=>mn+fn<=C-14)??C-14-fn,vt.wp.style.top=Mt+"px"}let Ze=Jt/5.1;mt=Vt,ne=tt(vt.par)-Mt,ue=xt(vt.par)-xt(vt.wp);let We=[[-1,C*.03],[Vt-C*.24,Vt-C*.08],[Vt-C*.03,Vt+_e*.28],[Vt+_e*.38,Vt+_e*.64],[Vt+_e*.75,Vt+_e],...et?[[wt-C*.06,wt+C*.12],[wt+C*.22,wt+C*.27]]:[[wt-C*1.08,wt-C*.74],[wt-C*.5,wt-C*.42]],...[0,1,2,3].map(ce=>{let Qe=et?wt+C*.4:wt,fn=et?Wt-C*.4:Wt;return[Qe+fn*ce/4+(ce?fn*.03:0),Qe+fn*(ce+1)/4-fn*.03]}),...Gp.map((ce,Qe)=>[ge+Ze*(.95*Qe+1),ge+Ze*(.95*Qe+1.3)]),[ne-C*(et?.12:.22),1e9]];for(let ce=1;ce<We.length;ce++)We[ce][0]=Math.max(We[ce][0],We[ce-1][1]+C*.05),We[ce][1]=Math.max(We[ce][1],We[ce][0]);V=We,Zt=de(Ue(tt(Ft)-C*.42)-10,.15,.95),Ot=Ue(ge+Ze*.3)}let Ue=C=>{for(let tt=0;tt<V.length;tt++)if(C<=V[tt][1])return C>=V[tt][0]?tt:tt-1+de((C-V[tt-1][1])/(V[tt][0]-V[tt-1][1]));return V.length-1},De=C=>de((scrollY-V[C][0])/(V[C][1]-V[C][0])),In=[[4,15,6],[8,4,-4],[5,-9,5],[-13,-12,0]],qt=[[.16,.3],[-.1,-.3],[.1,.25],[-.12,.3]],vn=[0,0,0,0],Re=[0,0,0,0],ji=[],Ln=(C,tt,xt,Et=0)=>[C,new Be(we(C.x,tt.x,xt),C.y,C.z+Et),new Be(we(tt.x,C.x,xt),tt.y,tt.z+Et),tt],rr=C=>a.pecas[C].centro.clone().applyMatrix4(a.pecas[C].g.matrixWorld),Qi=(C,tt,xt,Et)=>{let wt=tt/xt*6.283,Wt=new Be(0,Math.cos(wt)*Et,Math.sin(wt)*Et);return[C[0],C[1].clone().add(Wt),C[2].clone().add(Wt),C[3]]},Oi={abre(C){let tt=C[0],xt=C[1],Et=et?12:24,wt=a.pecas;for(let Wt=0;Wt<Et;Wt++){let Vt=(Wt+.5)/Et,_e=[-.74,-.247,.247,.74][Wt%4],ge=new Be(_e,we(.3,-.7,Vt),.3).applyMatrix4(tt),Jt=new Be(we(34,14,Vt),we(32,-26,Vt),-2).applyMatrix4(o.matrixWorld),Ze=(r.position.z+7)/(r.position.z-Jt.z),We=Pc[Wt%5],ce=new Be(We[0],We[1]-We[3]*(Wt*.37%.8),We[2]).applyMatrix4(xt),Qe=(Wt%5?.34:.8)*(1-de(m.s.value*5));Jt.set(Jt.x*Ze,Jt.y*Ze,-7),c.poe(ge,new Be(we(ge.x,Jt.x,.5),ge.y,ge.z),new Be(we(Jt.x,ge.x,.45),Jt.y,Jt.z),Jt,Qe,Wt*.618%1),c.poe(Jt,new Be(we(Jt.x,ce.x,.45),Jt.y,Jt.z),new Be(we(ce.x,Jt.x,.5),ce.y,ce.z),ce,Qe,1+Wt*.618%1)}},conversa(){let C=Pn.conversa();for(let tt=0;tt<9;tt++){let xt=(tt-4)/4,Et=Ei(C,-.7,.02+xt*.05),wt=new Be(16-tt*1.6,26-tt*7,0).applyMatrix4(o.matrixWorld),Wt=C.s*(.34+xt*.26);c.poe(Et,Et.clone().add(new Be(C.s*.3,Wt,0)),wt.clone().add(new Be(-C.s*.35,Wt*.7,0)),wt,tt%3===1?.9:.4,tt*.618%1)}},ponte(C,tt){let xt=Pn.ponte();for(let Et=0;Et<7;Et++){let wt=(Et/6-.5)*.26,Wt=Ei(xt,-1.36,-.18,wt),Vt=Ei(xt,1.36,-.18,wt);c.poe(Wt,Wt.clone().lerp(Vt,.33),Wt.clone().lerp(Vt,.66),Vt,(Et%3?.35:.9)*(1-N),Et*.618%1)}},area(){if(et)return;let C=Pn.area(),tt=ke(ku[at]),xt=Hn(tt.right,tt.bottom-.5),Et=Yt[at],wt=Ei(C,Et[0],Et[1],Et[2]),Wt=rr(at);for(let Vt=0;Vt<9;Vt++){let _e=(Vt-4)/4,ge=at===3?46:0,Jt=wt.clone().add(new Be(0,_e*C.s*Et[3]*.4,0));c.poe(...Ln(xt,Jt,.55),Vt%4?.34:.95,Vt*.618%1),Vt<5&&c.poe(Jt,new Be(we(Jt.x,Wt.x,.5)+ge,Jt.y,Jt.z+12),new Be(we(Wt.x,Jt.x,.4)+ge,Wt.y+_e*8,Wt.z),Wt.clone().add(new Be(0,_e*6,0)),Vt%4?.28:.8,1+Vt*.618%1)}}};Oi[""]=()=>{};function Ee(C,tt){if(C===0){let{a:xt,c:Et}=zs(),wt=et?pn()*.128:pn()*.074,Wt=Et.y-xt*.235+wt*.85+(et?0:scrollY*gt);return[fi({x:et?-pn()*.365:Et.x-xt*.52,y:Wt,z:-20,s:wt,ry:.42,rx:.1}),fi({x:et?pn()*.4:pn()*.428,y:Wt+wt*(et?.3:.18),z:-20,s:wt*(et?.78:.6),sy:1.5,ry:-.4,rx:.16}),fi({x:Et.x,y:Et.y,z:1,s:xt/2,ry:0,rx:0,fixo:1})]}if(C===1)return a.pecas.map(xt=>xt.g.matrixWorld);if(C>8)return[o.matrixWorld];if(C===2)return[fi(Pn.conversa())];if(C===4)return[fi({...Pn.estrada(),fixo:1})];if(C===3){let xt=Pn.ponte(),Et=N*.3;return[fi(xt,-Et,-Et*.1,Et*.42),fi(xt,Et,-Et*.1,-Et*.42),fi(xt)]}return[fi(Pn.area(),0,0,0,C===6?.25:C===8?T*0:0)]}let un=0,me=new Float32Array(8),Ge=[...document.querySelectorAll(".fala>.mono-rot,.fala h1,.fala .lead,.fala .btn,.legenda,#como .mono-rot,#como h2,.passo h3,.passo p,#areas .mono-rot,#areas h2,.area h3,.area p,.conta>*,.linha-tempo li,#parceiro .mono-rot,#parceiro h2,#parceiro p,.quem span,.acoes .btn")].map(C=>{let tt=document.createRange();return tt.selectNodeContents(C),{e:C,g:tt}}),He=[];function di(){He=[];for(let{e:C,g:tt}of Ge){let xt=tt.getBoundingClientRect();if(xt.bottom<0||xt.top>ht||!xt.width||et&&C.parentNode.classList.contains("area")&&!C.parentNode.classList.contains("acesa"))continue;let Et=Hn(xt.left,xt.top),wt=Hn(xt.right,xt.bottom);He.push(Et.x,wt.x,wt.y,Et.y)}}let oo=(C,tt,xt)=>{let Et=r.position.z/(r.position.z-xt);C*=Et,tt*=Et;let wt=1;for(let Wt=0;Wt<He.length;Wt+=4){let Vt=Math.max(He[Wt]-C,C-He[Wt+1],0),_e=Math.max(He[Wt+2]-tt,tt-He[Wt+3],0),ge=Math.hypot(Vt,_e)-2;if(ge<=0)return 0;ge<9*wt&&(wt=ge/9)}return wt*wt*(3-2*wt)};function Xp(C,tt,xt,Et,wt){At.pontos>0&&(Et=wt=k);let Wt=Et.fig!==wt.fig,Vt=Et.area&&wt.area,_e=Vt?5+dt:Et.fig,ge=Vt||wt.area?5+at:wt.fig,Jt=Et.area&&!Vt?5+at:_e,Ze=J[Jt],We=J[ge],ce=Ee(Jt,Et).map(Pe=>Pe.elements),Qe=Ee(ge,wt).map(Pe=>Pe.elements),fn=T-Lt,Ve=Pn.estrada(),sn=Ve.s,mn=o.position.x,ni=o.position.y,Ce=pn(),En=et?15:17,ii=ei.puxa||0,Tn=Ct>=0?T-Ct:9,Je=Tn<1.1?Tn*95:-1,ts=(Pe,ie,gn,wn,xn,yn)=>{let _n=!1,es=0,On,Dn,jn,Qn,Dt,Xt,rn=xn*ro,ln=Pe[rn+6],he=Pe[rn],Le=Pe[rn+1],ze=Pe[rn+2];if(Qn=Pe[rn+3],Dt=Pe[rn+4],Xt=Pe[rn+5],ln===40){let fe=((he-T*.028)%1+1)%1;fe>ct[wn]+.5&&(_n=!0),ct[wn]=fe;let Te=Jr(fe,Le,ze*.2);On=Ve.x+(Te[0]+Te[2])*sn,Dn=Ve.y+Te[1]*sn,jn=0;{let tn=(On-Ve.x)/sn,Nn=(Dn-Ve.y)/sn;Nn>-.53&&Nn<.1&&Math.abs(tn)<(Nn>-.03?.162:.235)&&(Dt=0),Dt*=de((.94-Math.abs(tn))*4)}Dt*=Math.min(1,fe*14)*(1-fe*.45),Qn*=1.25-fe*.6}else if(ln>=20){let fe=ln-20,Te=ji[fe];if(!Te)Dt=0,On=mn,Dn=ni,jn=0;else{let tn=(he+T*(.1+.05*yn))%1;tn<ct[wn]-.5&&(_n=!0),ct[wn]=tn;let Nn=1-tn,Ti=Nn*Nn*Nn,Wn=3*Nn*Nn*tn,Un=3*Nn*tn*tn,pi=tn*tn*tn,Bi=Math.sin(tn*Math.PI),ks=Te.on,Qr=ze*(ks?5.4:3)*Math.pow(Bi,.7)*Te.la,ju=Le+tn*7+T*.5;On=Ti*Te[0].x+Wn*Te[1].x+Un*Te[2].x+pi*Te[3].x,Dn=Ti*Te[0].y+Wn*Te[1].y+Un*Te[2].y+pi*Te[3].y+Math.cos(ju)*Qr,jn=Ti*Te[0].z+Wn*Te[1].z+Un*Te[2].z+pi*Te[3].z+Math.sin(ju)*Qr,Dt*=Math.min(1,Bi*3)*Te.br,es=160}}else{let fe=ie[ln]||ie[0];if(On=fe[0]*he+fe[4]*Le+fe[8]*ze+fe[12],Dn=fe[1]*he+fe[5]*Le+fe[9]*ze+fe[13],jn=fe[2]*he+fe[6]*Le+fe[10]*ze+fe[14],gn>=5&&gn<9&&(Dt*=.5+.5*de(jn/30*.5+.75)),gn===1||gn>8){let Te=Math.sin(he*.09+Le*.07-T*1.5);Dt*=.55+.45*Te}}me[0]=On,me[1]=Dn,me[2]=jn,me[3]=Qn,me[4]=Dt,me[5]=Xt,me[6]=es,me[7]=_n?1:0};(Wt||tt===15)&&di();let Es=Et.fig===4&&Math.abs(Ve.y-un)<60?Ve.y-un:0;un=Ve.y;let or=Et.fig>1&&Et.fig<5&&wt.fig>1&&wt.fig<5&&Wt,Kn=Ve.x;for(let Pe=0;Pe<I+it;Pe++){let ie=Pe*3,gn=Ut[Pe],wn=te[Pe],xn,yn,_n,es,On,Dn,jn=!1,Qn=34+58*wn;if(Pe<I){let he=Rt[ie+2],Le=-90+he*150;xn=Rt[ie]*Ce*(.62-he*.1)+Math.sin(T*.13+gn*30)*5,yn=(Rt[ie+1]*200+scrollY*gt*(.12+he*.3)+T*(.5+gn))%200-100,_n=E.visible?Math.min(Le,-8):Le;let ze=Math.sin(T*(.4+wn)+gn*40)*.5+.5;q[ie]=xn,q[ie+1]=yn,q[ie+2]=_n;let fe=he>.95&&!et&&xn>Ce*.1;rt[ie]=fe?3+gn*3:et?.75+he*.5:.9+he*.8,rt[ie+1]=(fe?.06:.07+.28*ze*he)*At.luz*(et?.5:xn<0?.4:1),rt[ie+2]=gn<.14?1:0;continue}let Dt=Pe-I,Xt;if(!Wt&&!Vt?Xt=2:or?Xt=3:Vt?Xt=fn>gn*.22?2:0:tt===10?Xt=xt<.2+.5*gn?0:2:Xt=xt<.14+.26*gn?0:xt<.52+.3*gn?1:2,Xt===1){let he=(yt[Dt]/Y+T*.035+1)%1,Le=he*2-1,ze=yt[Dt]%9/8-.5;xn=Le*Ce*.62;let fe=9+5*Math.sin(he*9+T*.5),Te=he*8.5+T*.8,tn=Math.exp(-(((xn-mn)/46)**2));yn=we(Math.sin(he*6.2+T*.45)*21+Math.sin(he*13-T*.3)*5,ni,tn*.8)+ze*fe*2*Math.cos(Te),_n=(E.visible?-34:14)+ze*fe*2.6*Math.sin(Te)+tn*16,es=1.15+wn*.4,On=(.35+.5*Math.abs(Math.cos(Te*.5)))*(et?.5:.9),Dn=yt[Dt]%9===4?1:0,he<ct[Pe]-.5&&(jn=!0),ct[Pe]=he,Qn*=.55}else if(Xt===3){ts(Ze,ce,Jt,Pe,Dt,wn);let he=me[0],Le=me[1],ze=me[2],fe=me[3],Te=me[4],tn=me[5],Nn=me[7];ts(We,Qe,ge,Pe,Dt,wn);let Ti=de((xt*1.36-.02-de((he-Kn)/(Ve.s*2.2)+.5)*.9-gn*.1)/.34),Wn=Ti*Ti*(3-2*Ti),Un=Math.sin(Wn*Math.PI),pi=Un*(.42+.3*wn);xn=we(he,me[0],Wn),yn=we(Le,me[1],Wn)+Un*(et?3+4*wn:5+6*wn)*(yn>0?1:.7),_n=we(ze,me[2],Wn);let Bi=xn-Kn,ks=Math.cos(pi),Qr=Math.sin(pi);xn=Kn+Bi*ks+_n*Qr,_n=-Bi*Qr*.8+_n*ks+Un*(10+14*gn),es=we(fe,me[3],Wn)*(1+Un*.25),On=we(Te,me[4],Wn)*(1+Un*.15)+Un*.12,Dn=we(tn,me[5],Wn)+Un*.25*(wn>.8),Qn=120,jn=!!(Nn||me[7])&&Un<.02}else ts(Xt?We:Ze,Xt?Qe:ce,Xt?ge:Jt,Pe,Dt,wn),xn=me[0],yn=me[1],_n=me[2],es=me[3],On=me[4],Dn=me[5],me[6]&&(Qn=me[6]),jn=!!me[7];if(En&&$t>.01){let he=xn-bt,Le=yn-Ie,ze=Math.hypot(he,Le);if(ze<En){let fe=(1-ze/En)**2*11*$t*(1-ii*1.9);xn+=(he-Le*ii*.9)/(ze||1)*fe,yn+=(Le+he*ii*.9)/(ze||1)*fe,_n+=Math.abs(fe),On*=1+.5*$t*(1-ze/En)}}if(Je>0){let he=xn-mn,Le=yn-ni,ze=Math.hypot(he,Le),fe=Math.exp(-(((ze-Je)/9)**2))*(1.1-Tn);xn+=he/(ze||1)*fe*(ot>14?2.6:9),yn+=Le/(ze||1)*fe*(ot>14?2.6:9),On+=fe*.8}if(xn+=Math.sin(T*.8+gn*50)*.16,yn+=Math.cos(T*.7+wn*60)*.16,jn||nn)q[ie]=xn,q[ie+1]=yn,q[ie+2]=_n,O[ie]=O[ie+1]=O[ie+2]=0,jn&&(rt[ie+1]=0);else{let he=xn-q[ie],Le=yn-q[ie+1],ze=_n-q[ie+2],fe=Math.hypot(he,Le),Te=(gn-.5)*1.9*de((fe-6)/55),tn=Math.cos(Te),Nn=Math.sin(Te),Ti=he*tn-Le*Nn,Wn=he*Nn+Le*tn,Un=1.86*Math.sqrt(Qn);O[ie]+=(Ti*Qn-O[ie]*Un)*C,O[ie+1]+=(Wn*Qn-O[ie+1]*Un)*C,O[ie+2]+=(ze*Qn-O[ie+2]*Un)*C,q[ie]+=O[ie]*C,q[ie+1]+=O[ie+1]*C,q[ie+2]+=O[ie+2]*C}Es&&(q[ie+1]+=Es);let rn=Wt&&!or||tt===15;rn&&(On*=oo(q[ie],q[ie+1],q[ie+2]));let ln=nn?1:1-Math.exp(-C*(rn?26:7));rt[ie]+=(es-rt[ie])*ln,rt[ie+1]+=(On*Math.max(At.luz,At.pontos)-rt[ie+1])*ln,rt[ie+2]+=(Dn-rt[ie+2])*ln}Kt.needsUpdate=A.needsUpdate=!0}let qp=Array.from({length:_},(C,tt)=>Xr(Math.min(.995,.3+.7*tt/(_-1)),.5)),Kr=C=>{nn||jr(a.pulso,"value",0,1,C,0,()=>a.pulso.value=-1)},bs=[];function jr(C,tt,xt,Et,wt,Wt=0,Vt,_e=qe){for(let ge=bs.length;ge--;)bs[ge].o===C&&bs[ge].p===tt&&bs.splice(ge,1);bs.push({o:C,p:tt,de:xt,para:Et,dur:wt,t:-Wt,fim:Vt,c:_e})}let Yp=[[".trilho-como .wrap","#areas .trilho"],[".trilho .wrap",".conta"],[".linha-tempo",".parceiro h2"]].map(C=>C.map(tt=>Xe(tt))),Gu=[1,1,1];function Zp(){let C=$;Yp.forEach(([tt,xt],Et)=>{let wt=Math.round((1-qe(de((C*.5-ke(xt).top)/(C*.36))))*50)/50;wt!==Gu[Et]&&(Gu[Et]=wt,tt.style.opacity=wt)})}let Hu=-2,Wu=null,Uc=!1,ar=null,lo=1,Sy=0,Xu=-1;function co(C){t.info.reset(),T+=C;let tt=(Dt,Xt,rn)=>nn?Xt:Dt+(Xt-Dt)*(1-Math.exp(-C*rn));for(let Dt=bs.length;Dt--;){let Xt=bs[Dt];Xt.t+=C;let rn=de(Xt.t/Xt.dur);Xt.t>0&&(Xt.o[Xt.p]=Xt.de+(Xt.para-Xt.de)*Xt.c(rn)),rn>=1&&Xt.t>0&&(bs.splice(Dt,1),Xt.fim?.())}{let Dt=et&&!nn&&scrollY<mt;Dt!==Ss&&(Ss=Dt,i.style.position=Dt?"absolute":"",Dt||(i.style.transform="")),Dt&&(i.style.transform=`translate3d(0,${scrollY}px,0)`)}let xt=Ue(scrollY);ot=nn?Math.round(xt):tt(ot,xt,7.5),be=tt(be,B,4.5),pe=tt(pe,xe,4.5);let Et=Hn((B+1)/2*lt,(1-xe)/2*ht);bt=tt(bt,Et.x,18),Ie=tt(Ie,Et.y,18),$t=tt($t,Qt,6);let wt=Math.min(Math.floor(ot+1e-4),V.length-1),Wt=Math.max(0,ot-wt),Vt=wt===10?de(Wt/Zt):wt===14?de((Wt-.1)/.84):Wt,_e=qe(Vt),ge=wt+Vt,Jt=Ht[wt],Ze=Vt>0?Ht[Math.min(wt+1,Ht.length-1)]:Jt;nn||Zp(),It.tr=qe(De(5)*1.15),N=tt(N,1-qe(De(3)*2.1),5),ut=tt(ut,qe((De(3)-.42)/.55),4),St=tt(St,De(4),4);let We=ot>6.4&&ge<10.6,ce=ei.areaMouse>=0?ei.areaMouse:Math.round(de(ot-7,0,3));ce!==at&&(dt=at,at=ce,Lt=T);let Qe=We||et&&ot>10&&ot<11.4?at:-1;Qe!==Xu&&(Xu=Qe,Hp(ku,Qe,"acesa"),Xe(".areas").classList.toggle("escolhendo",Qe>=0));for(let Dt=0;Dt<5;Dt++){let Xt=nn?1:de(Dt?(ot-10-Dt-.1)/.84:(ot-Ot)/(10.96-Ot));qr[Dt]=Xt,Xt>.995&&!ys[Dt]?(ys[Dt]=1,!nn&&ot<15.5&&(Dt<4?a.pecas[Dt].quente=3:(Ct=T,Kr(1.1)))):Xt<.9&&(ys[Dt]=0)}let fn=0;for(;fn<5&&ys[fn];)fn++;fn!==on&&(on=fn,Gp.forEach((Dt,Xt)=>{Dt.classList.toggle("aberta",Xt<fn),Dt.classList.toggle("aqui",Xt===fn-1)})),Gt=ot>10.5&&ot<15.5?fn-1:-1;let Ve=ot>.8&&ot<4.7?Math.round(de(ot-2,0,2)):-1;Ve!==Hu&&(Hu=Ve,Hp(vt.passos,Ve,"acesa"),vt.pp.classList.toggle("escolhendo",Ve>=0));let sn=!et&&ot>.82&&ot<4.16;sn!==Wu&&(Wu=sn,bi.classList.toggle("j-canto",sn));let mn={...$r,...Jt.j()},ni=Ze===Jt?mn:{...$r,...Ze.j()},Ce={},En=et?wt===0?Vt>.8?1:0:wt===4?1:wt===10||wt===15?Vt>.42?1:0:_e:wt===0?1-(1-Vt)**3.6:_e;for(let Dt in $r)Ce[Dt]=we(mn[Dt],ni[Dt],Dt==="volta"?_e:wt===0&&!et&&Dt==="y"?qe(de((Vt-.16)/.84)):En);let ii=Ce.h/io;o.position.set(Ce.x,Ce.y,Ce.z),o.rotation.set(Ce.rx-pe*.06,Ce.ry+qe(Ce.volta)*6.2832+be*.13+Math.sin(T*.5)*.025,Ce.rz),o.scale.setScalar(ii);let Tn=At.luz*Ce.luz;n.environmentRotation.set(pe*.12,(Ce.ry-.2)*.7-be*.3,0),n.environmentIntensity=Tn*.95,u.intensity=.25*Tn,a.forca.value=Ce.fio,a.trinca.value=Ce.tr*(1-de((Ce.ex-.1)*4)),a.rach.visible=a.trinca.value>.001;let Je=et?wt===10?qe((Vt-.48)/.5):ot<1?1-qe(et?ot*2.5-.22:ot*2.7):ot<4.3?0:ot<5?qe((ot-4.4)/.55):ot<6.05?1:ot<7?1-qe((ot-6.05)/.5):ot<10?0:ot<15.02?1:ot<15.4?1-qe((ot-15.02)/.3):qe((ot-15.6)/.36):1;a.traco.value=At.traco,a.dis.value=1-Je,o.visible=Je>.002,a.rach.visible=a.rach.visible&&Je>.95,a.pecas.forEach((Dt,Xt)=>{let rn=qr[Xt],ln=1-rn*rn*(3-2*rn);Re[Xt]=Ce.ex*ln;let he=qe(Re[Xt]*.8)*1.25,Le=We&&Xt===at?1:0,ze=ge>10.4?ln:0;vn[Xt]=tt(vn[Xt],Le,Le?9:5);let fe=Ce.tr*(1-de(Ce.ex))*.35,Te=We?Le?1.45:.3:ge>=10.5&&ot<15.5?Gt===Xt?1.3:ze>.5?.5:.95:ot>15.5&&ei.pub>=0?ei.pub===Xt?1.5:.45:1;Dt.quente=tt(Dt.quente,Te,Te>1?13:6),Dt.calor.value=Dt.quente,Dt.aberto.value=de(he*3)*de(Je*3-2),Dt.metal.envMapIntensity=we(.2,1.1,de(Dt.quente))+vn[Xt]*.7;let[tn,Nn,Ti]=In[Xt];if(Xt===1&&ge>10.4){let ks=qe((ge-10.4)/.5)*(ot<15.5?1:0);tn=we(8,9.5,ks),Nn=we(4,-3.5,ks)}let[Wn,Un]=qt[Xt],pi=vn[Xt],Bi=Dt.centro;Dt.g.rotation.set(Wn*he+fe*.1*(Xt%2?1:-1),Un*he+pi*(.16+Math.sin(T*.6)*.16),0),Dt.g.scale.setScalar(1+pi*.16),$n.copy(Bi).multiplyScalar(1+pi*.16).applyEuler(Dt.g.rotation),Dt.g.position.set(Bi.x+tn*he*(et?.55:1)-$n.x-pi*4,Bi.y+Nn*he-$n.y+(Xt-1.5)*-fe+ze*Math.sin(T*.8+Xt)*1.2,Bi.z+Ti*he-$n.z+pi*20)}),o.updateMatrixWorld(!0);let ts=ot>15.6,Es=nn?5:Math.min(5,Math.floor(de((scrollY-ne+$*.04)/(ue*.86))*5+.4));if(nn)oe=5;else{let Dt=Es-oe,Xt=Math.max(1.75,Math.abs(Dt)*1.5)*C;oe=Math.abs(Dt)<=Xt?Es:oe+Math.sign(Dt)*Xt}let or=Nc.filter((Dt,Xt)=>oe>=Xt+ae).length;or!==Jn&&(Jn=or,Nc.forEach((Dt,Xt)=>Dt.classList.toggle("acesa",Xt<or))),Pt=ts?de((oe-4.6)/.4):0,Pt>.97&&!Uc&&(Uc=!0,nn||(Ct=T,Kr(1.3))),Pt<.5&&(Uc=!1);let Kn=Jt.cubo(),Pe=Ze===Jt?Kn:Ze.cubo(),ie=Kn.p.clone().lerp(Pe.p,_e),gn=Ze===Jt||!et&&wt>0&&wt<4||et&&wt===15?0:Math.sin(_e*Math.PI);if(ie.z+=gn*22,ie.y+=gn*(wt===0?5:9),et&&(wt===4||wt===10)&&(ie.x=we(ie.x,pn()*.5-11*gt,qe(de(Math.sin(_e*Math.PI)*1.7)))),wt===15&&et){let Dt=qe(Vt*2.4);ie.x=we(Kn.p.x,Pe.p.x,Dt)}let wn=we(Kn.l,Pe.l,wt===15?qe(Vt*2.4):_e),xn=Kn.vivo&&Pe.vivo;if(!ar||nn||!xn){if(ar&&!nn){let Dt=1-Math.exp(-C*26);ar.lerp(ie,Kn.casa===1&&Pe.casa===1||wt===16?1:Dt)}else ar=ie.clone();lo=wn}else{let Dt=1-Math.exp(-C*7);ar.lerp(ie,Dt),lo+=(wn-lo)*Dt}let yn=we(Kn.casa||0,Pe.casa||0,_e),_n=l.g;_n.position.copy(ar),_n.position.y+=(1-At.cai)*46+0,_n.scale.setScalar(Math.max(.001,lo*de(At.cai*5)*(et&&Ze!==Jt&&(wt<2||wt===4||wt===10)?Math.max(wt<2?0:.5,1-1.5*Math.pow(Math.sin(_e*Math.PI),.7)):1)));let es=we(Kn.giro||0,Pe.giro||0,_e)*(1-yn);_n.rotation.set(we(.42,.5-pe*.1,yn),we(.3+es,-.62+be*.3,yn),0);{let Dt=we(Kn.rz||0,Pe.rz||0,_e);Dt&&_n.rotateZ(Dt)}l.vaga.position.set(so.x,so.y,0).applyMatrix4(a.pecas[1].g.matrixWorld),l.vaga.scale.setScalar(Cc*ii),l.vaga.rotation.set(.5-pe*.1,-.62+be*.3,0),l.cheio.value=we(Kn.cheio??1,Pe.cheio??1,qe(Vt*1.4-.4)),l.solido.visible=l.cheio.value>.01,l.linhas.material.opacity=1-de(l.cheio.value*1.3-.3),l.linhas.visible=l.linhas.material.opacity>.01;let On=(1-de(yn*3))*(1-de(Ce.ex*6))*At.luz*.5*(ot>.3?1:0)*(Je>.9?1:0);l.vaga.visible=On>.01&&!(ge>10.4&&ot<14.2&&!Re.every(Dt=>Dt<.05)),l.vaga.material.opacity=On*(ts?1.5+.5*Math.sin(T*2.4):.7),d.position.set(Ce.x*1.3,Ce.y*.5+14,-110),d.scale.set(et?260:400,et?300:330,1),d.material.uniforms.f.value=Tn,d.material.uniforms.a.value=Ce.ceu,U.uZ.value=r.position.z*(et&&ot>10.4?de(Ce.h/62,.55,1):1);let Dn=de(scrollY/($*(et?.6:.5)));if(E.visible=!!m.t.value&&Dn<1,D&&(D.visible=E.visible),E.visible){let{a:Dt,c:Xt}=zs(),rn=1.5,ln=(r.position.z-rn)/r.position.z;E.position.set(Xt.x*ln,Xt.y*ln,rn),E.scale.set(Dt*p*ln,Dt*ln,1),m.s.value=nn?Dn>.1?1:0:Dn,m.o.value=1-qe(et?(Dn-.16)/.6:Dn/.36),g.visible=m.o.value>.003,S.visible=m.o.value>.4,m.uC.value.set(Xt.x*ln,Xt.y*ln,rn),m.uA.value=Dt*ln,m.uT.value=T,m.uE.value=U.uE.value*.8,m.uB.value=et?1:0,m.uV.value=et?.25:.55,m.uBr.value=At.luz*(1-de(Dn*3));let he=r.position.z-rn;for(let Le=0;Le<_;Le++){let[ze,fe]=qp[Le];$n.set(ze,fe,0).applyMatrix4(o.matrixWorld);let Te=he/(r.position.z-$n.z);m.uJ.value[Le].set(($n.x*Te-Xt.x*ln)/(Dt*ln),($n.y*Te-Xt.y*ln)/(Dt*ln))}}let jn=At.pontos>0?At.pontos:(Jt.fig===1?1-de(Vt*3.4):0)+(Ze.fig===1&&Ze!==Jt?de((Vt-.66)*3):0);pt.material.opacity=tt(pt.material.opacity,jn*.13*(1-de(Ce.ex*4)),5),pt.visible=pt.material.opacity>.005,Xp(C,wt,Vt,Jt,Ze);let Qn=Vt<.28?Jt.fios:Vt>.72?Ze.fios:Jt.fios===Ze.fios?Jt.fios:"";Qn!==ft?(_t=Math.max(0,_t-C*5),(_t===0||nn)&&(ft=Qn)):_t=nn?1:Math.min(1,_t+C*(ft==="area"?2.2:1.1)),ft==="area"&&T-Lt<.05&&(_t=0),c.zera(),Oi[ft](ft==="abre"?Ee(0):null),c.fecha(),c.U.uBrota.value=1-(1-_t)**3,c.U.uT.value=T,h.faz(n,r,.9*Tn),t.setClearColor(e,1),t.render(n,r),h.soma()}let Fc=0,Oc=0,qu=C=>{if(!Z||location.hash==="#gravar")return;requestAnimationFrame(qu);let tt=(C-v)/1e3;v=C,!(document.hidden||tt<=0)&&(tt<.2&&T>3.2&&(Fc+=tt,++Oc===90&&(Fc/Oc>1/44&&(it>Y*.66?(it=Math.round(it*.8),Bt.setDrawRange(0,I+it)):K>.62&&(K*=.84,Ye())),Oc=Fc=0)),co(Math.min(tt,1/28)))},Yu=()=>{Ye(),Zr&&Z&&location.hash!=="#gravar"&&co(1e-4)},Zu=innerWidth;addEventListener("resize",()=>{innerWidth<=860&&innerWidth===Zu||(Zu=innerWidth,Yu())}),new ResizeObserver(Yu).observe(document.body);let Ju=new Oa,Jp=new Tt,$p=a.pecas.map(C=>C.corpo),Bc=!1;addEventListener("pointermove",C=>{if(C.pointerType==="mouse"&&(B=C.clientX/lt*2-1,xe=1-C.clientY/ht*2,Qt=1,ot>6.6&&ot<10.4&&!C.target.closest(".area,a"))){Ju.setFromCamera(Jp.set(B,xe),r);let tt=Ju.intersectObjects($p,!1)[0];tt?(Bc=!0,ei.areaMouse=tt.object.userData.peca):Bc&&(Bc=!1,ei.areaMouse=-1)}},{passive:!0});let zc=0,$u=C=>{let tt=C.touches[0];if(tt){if(scrollY<$*.7){Qt&&kc();return}if(B=tt.clientX/lt*2-1,xe=1-tt.clientY/ht*2,!Qt){let xt=Hn(tt.clientX,tt.clientY);bt=xt.x,Ie=xt.y}Qt=1,ei.puxa=0,clearTimeout(zc),zc=setTimeout(()=>ei.puxa=1,260)}},kc=()=>{Qt=0,ei.puxa=0,clearTimeout(zc),B=xe=0};addEventListener("touchstart",$u,{passive:!0}),addEventListener("touchmove",$u,{passive:!0}),addEventListener("touchend",kc,{passive:!0}),addEventListener("touchcancel",kc,{passive:!0});let Ku=C=>scrollTo({top:(Math.max(0,V[C][0])+V[C][1])/2,behavior:nn?"instant":"smooth"});if(vt.passos.forEach((C,tt)=>C.addEventListener("click",()=>Ku(2+tt))),addEventListener("click",C=>{!et||!(ot>6.6&&ot<10.4)||C.target.closest("a")||(Kr(.9),Ku(7+(at+1)%4))}),typeof DeviceOrientationEvent<"u"&&!DeviceOrientationEvent.requestPermission&&!nn){let C=null,tt=0;addEventListener("deviceorientation",xt=>{xt.gamma==null||Qt||(C===null&&(C=xt.beta,tt=xt.gamma),C+=(xt.beta-C)*.01,tt+=(xt.gamma-tt)*.01,B=de((xt.gamma-tt)/22,-1,1),xe=de((C-xt.beta)/26,-1,1))},{passive:!0})}nr('a[href="#parceiro"]').forEach(C=>C.addEventListener("click",tt=>{et&&(tt.preventDefault(),scrollTo({top:scrollY+ke(vt.acoes).bottom-$+20,behavior:nn?"instant":"smooth"}))})),bi.addEventListener("pointerleave",()=>Qt=0),nr(".btn").forEach(C=>C.addEventListener("pointerenter",()=>Kr(1.1))),i.addEventListener("webglcontextlost",C=>{C.preventDefault(),Z=!1,bi.classList.remove("tem-3d"),bi.classList.add("sem-3d")});let ho=new Image;ho.src=Vp,ho.decode().then(()=>{let C=new Bn(ho);C.generateMipmaps=!0,C.minFilter=Ni,C.anisotropy=4,C.needsUpdate=!0,m.t.value=C,P(ho),bi.classList.add("tem-3d"),Ye(),ot=Ue(scrollY);let tt=scrollY>innerHeight*.4||nn;tt&&(At.traco=At.luz=At.cai=1);{let xt=zs();for(let Et=0;Et<X;Et++){let wt=Ut[Et]*6.283,Wt=20+te[Et]*70;q[Et*3]=xt.c.x+Math.cos(wt)*Wt,q[Et*3+1]=Math.sin(wt)*Wt,q[Et*3+2]=-30*te[Et]}}tt||(At.pontos=1,jr(At,"pontos",1,0,.5,1.35),jr(At,"traco",0,1,1.2,.8),jr(At,"luz",0,1,1,.8),jr(At,"cai",0,1,.8,1.7,()=>Kr(1.2),xt=>(xt-=1,1+(1.4+1)*xt*xt*xt+1.4*xt*xt))),Zr=!0,co(1/60),v=performance.now(),requestAnimationFrame(qu),window.__J={quadro:co,get enc(){return Pt},get u(){return ot},get chaves(){return V},get q(){return K},info:t.info}}).catch(C=>{console.error(C),bi.classList.add("sem-3d")})}try{My()}catch(i){console.error(i),bi.classList.remove("tem-3d"),bi.classList.add("sem-3d")}})();
