(()=>{var Wf=0,Lh=1,qf=2;var Oa=1,Xf=2,Or=3,Os=0,$n=1,Tn=2,tr=0,Br=1,ps=2,Dh=3,Nh=4,Pl=5;var er=100,Yf=101,Zf=102,Jf=103,$f=104,Kf=200,Il=201,jf=202,Ll=203,Uh=204,Fh=205,Qf=206,td=207,ed=208,nd=209,id=210,sd=211,rd=212,ad=213,od=214,qo=0,Xo=1,Yo=2,br=3,Zo=4,Jo=5,$o=6,Ko=7,Oh=0,ld=1,cd=2,Ji=0,Bh=1,zh=2,kh=3,Vh=4,Gh=5,Hh=6,Ba=7;var Wh=300,ms=301,Bs=302,za=303,ka=304,Ps=1e3,xi=1001,Tr=1002,hn=1003,Dl=1004;var qh=1005;var Cn=1006,hd=1007;var Ui=1008;var ei=1009,Xh=1010,Yh=1011,zr=1012,Nl=1013,Fi=1014,Mi=1015,hi=1016,Ul=1017,Fl=1018,nr=1020,Zh=35902,Jh=35899,$h=1021,Kh=1022,Oi=1023,Hi=1026,$i=1027,jh=1028,Ol=1029,zs=1030,Bl=1031;var zl=1033,Va=33776,Ga=33777,Ha=33778,Wa=33779,kl=35840,Vl=35841,Gl=35842,Hl=35843,Wl=36196,ql=37492,Xl=37496,Yl=37488,Zl=37489,qa=37490,Jl=37491,$l=37808,Kl=37809,jl=37810,Ql=37811,tc=37812,ec=37813,nc=37814,ic=37815,sc=37816,rc=37817,ac=37818,oc=37819,lc=37820,cc=37821,hc=36492,uc=36494,fc=36495,dc=36283,pc=36284,Xa=36285,mc=36286;var oa=2300,jo=2301,Ho=2302,xh=2303,_h=2400,yh=2401,vh=2402;var ud=3200;var gc=0,fd=1,gs="",Yn="srgb",la="srgb-linear",ca="linear",Ne="srgb";var Wo=7680;var dd=519,pd=512,md=513,gd=514,Qh=515,xd=516,_d=517,tu=518,eu=519,yd=35044,kr=35048;var nu="300 es",_i=2e3,Er=2001;function em(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var nm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(nm.Float16Array=Float16Array);function im(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ha(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function vd(){let i=ha("canvas");return i.style.display="block",i}var ef={},wr=null;function iu(...i){let t="THREE."+i.shift();wr?wr("log",t,...i):console.log(t,...i)}function Md(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ae(...i){i=Md(i);let t="THREE."+i.shift();if(wr)wr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ce(...i){i=Md(i);let t="THREE."+i.shift();if(wr)wr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function yi(...i){let t=i.join(" ");t in ef||(ef[t]=!0,ae(...i))}function Sd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var bd={[qo]:qo,[Yo]:$o,[Zo]:Zo,[br]:Jo,[Xo]:Xo,[$o]:Yo,[Ko]:Ko,[Jo]:br},Wi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Hc=Math.PI/180,Qo=180/Math.PI;function Vr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Vn[i&255]+Vn[i>>8&255]+Vn[i>>16&255]+Vn[i>>24&255]+"-"+Vn[t&255]+Vn[t>>8&255]+"-"+Vn[t>>16&15|64]+Vn[t>>24&255]+"-"+Vn[e&63|128]+Vn[e>>8&255]+"-"+Vn[e>>16&255]+Vn[e>>24&255]+Vn[n&255]+Vn[n>>8&255]+Vn[n>>16&255]+Vn[n>>24&255]).toLowerCase()}function Se(i,t,e){return Math.max(t,Math.min(e,i))}function sm(i,t){return(i%t+t)%t}function Wc(i,t,e){return(1-e)*i+e*t}function xc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function su(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function rm(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=su(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function am(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=su(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var hu=class hu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Se(this.x,t.x,e.x),this.y=Se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Se(this.x,t,e),this.y=Se(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};hu.prototype.isVector2=!0;var Tt=hu,qi=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[a+0],d=r[a+1],p=r[a+2],_=r[a+3];if(f!==_||l!==u||c!==d||h!==p){let g=l*u+c*d+h*p+f*_;g<0&&(u=-u,d=-d,p=-p,_=-_,g=-g);let m=1-o;if(g<.9995){let b=Math.acos(g),E=Math.sin(b);m=Math.sin(m*b)/E,o=Math.sin(o*b)/E,l=l*m+u*o,c=c*m+d*o,h=h*m+p*o,f=f*m+_*o}else{l=l*m+u*o,c=c*m+d*o,h=h*m+p*o,f=f*m+_*o;let b=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=b,c*=b,h*=b,f*=b}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],u=r[a+1],d=r[a+2],p=r[a+3];return t[e]=o*p+h*f+l*d-c*u,t[e+1]=l*p+h*u+c*f-o*d,t[e+2]=c*p+h*d+o*u-l*f,t[e+3]=h*p-o*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),u=l(n/2),d=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"YXZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"ZXY":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"ZYX":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"YZX":this._x=u*h*f+c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f-u*d*p;break;case"XZY":this._x=u*h*f-c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f+u*d*p;break;default:ae("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+o+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>f){let d=2*Math.sqrt(1+n-o-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-n-f);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Se(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},uu=class uu{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(nf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(nf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Se(this.x,t.x,e.x),this.y=Se(this.y,t.y,e.y),this.z=Se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Se(this.x,t,e),this.y=Se(this.y,t,e),this.z=Se(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return qc.copy(this).projectOnVector(t),this.sub(qc)}reflect(t){return this.sub(qc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};uu.prototype.isVector3=!0;var G=uu,qc=new G,nf=new qi,fu=class fu{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],p=n[8],_=s[0],g=s[3],m=s[6],b=s[1],E=s[4],v=s[7],R=s[2],T=s[5],x=s[8];return r[0]=a*_+o*b+l*R,r[3]=a*g+o*E+l*T,r[6]=a*m+o*v+l*x,r[1]=c*_+h*b+f*R,r[4]=c*g+h*E+f*T,r[7]=c*m+h*v+f*x,r[2]=u*_+d*b+p*R,r[5]=u*g+d*E+p*T,r[8]=u*m+d*v+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,u=o*l-h*r,d=c*r-a*l,p=e*f+n*u+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return t[0]=f*_,t[1]=(s*c-h*n)*_,t[2]=(o*n-s*a)*_,t[3]=u*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=d*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return yi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Xc.makeScale(t,e)),this}rotate(t){return yi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Xc.makeRotation(-t)),this}translate(t,e){return yi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Xc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};fu.prototype.isMatrix3=!0;var ee=fu,Xc=new ee,sf=new ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),rf=new ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function om(){let i={enabled:!0,workingColorSpace:la,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ne&&(s.r=hs(s.r),s.g=hs(s.g),s.b=hs(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ne&&(s.r=Sr(s.r),s.g=Sr(s.g),s.b=Sr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===gs?ca:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[la]:{primaries:t,whitePoint:n,transfer:ca,toXYZ:sf,fromXYZ:rf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Yn},outputColorSpaceConfig:{drawingBufferColorSpace:Yn}},[Yn]:{primaries:t,whitePoint:n,transfer:Ne,toXYZ:sf,fromXYZ:rf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Yn}}}),i}var Ae=om();function hs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Sr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var cr,tl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{cr===void 0&&(cr=ha("canvas")),cr.width=t.width,cr.height=t.height;let s=cr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=cr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ha("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=hs(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(hs(e[n]/255)*255):e[n]=hs(e[n]);return{data:e,width:t.width,height:t.height}}else return ae("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},lm=0,Ar=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:lm++}),this.uuid=Vr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Yc(s[a].image)):r.push(Yc(s[a]))}else r=Yc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Yc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?tl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ae("Texture: Unable to serialize Texture."),{})}var cm=0,Zc=new G,Bn=class i extends Wi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=xi,s=xi,r=Cn,a=Ui,o=Oi,l=ei,c=i.DEFAULT_ANISOTROPY,h=gs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cm++}),this.uuid=Vr(),this.name="",this.source=new Ar(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Tt(0,0),this.repeat=new Tt(1,1),this.center=new Tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ee,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Zc).x}get height(){return this.source.getSize(Zc).y}get depth(){return this.source.getSize(Zc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ae(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ae(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Wh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ps:t.x=t.x-Math.floor(t.x);break;case xi:t.x=t.x<0?0:1;break;case Tr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ps:t.y=t.y-Math.floor(t.y);break;case xi:t.y=t.y<0?0:1;break;case Tr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Bn.DEFAULT_IMAGE=null;Bn.DEFAULT_MAPPING=Wh;Bn.DEFAULT_ANISOTROPY=1;var du=class du{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Se(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],p=l[9],_=l[2],g=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-_)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+_)<.1&&Math.abs(p+g)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(c+1)/2,v=(d+1)/2,R=(m+1)/2,T=(h+u)/4,x=(f+_)/4,S=(p+g)/4;return E>v&&E>R?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=T/n,r=x/n):v>R?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=T/s,r=S/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=x/r,s=S/r),this.set(n,s,r,e),this}let b=Math.sqrt((g-p)*(g-p)+(f-_)*(f-_)+(u-h)*(u-h));return Math.abs(b)<.001&&(b=1),this.x=(g-p)/b,this.y=(f-_)/b,this.z=(u-h)/b,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Se(this.x,t.x,e.x),this.y=Se(this.y,t.y,e.y),this.z=Se(this.z,t.z,e.z),this.w=Se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Se(this.x,t,e),this.y=Se(this.y,t,e),this.z=Se(this.z,t,e),this.w=Se(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};du.prototype.isVector4=!0;var Ye=du,el=class extends Wi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Cn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ye(0,0,t,e),this.scissorTest=!1,this.viewport=new Ye(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Bn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Cn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ar(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fn=class extends el{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ua=class extends Bn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var nl=class extends Bn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Cl=class Cl{constructor(t,e,n,s,r,a,o,l,c,h,f,u,d,p,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,f,u,d,p,_,g)}set(t,e,n,s,r,a,o,l,c,h,f,u,d,p,_,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=f,m[14]=u,m[3]=d,m[7]=p,m[11]=_,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Cl().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/hr.setFromMatrixColumn(t,0).length(),r=1/hr.setFromMatrixColumn(t,1).length(),a=1/hr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=a*h,d=a*f,p=o*h,_=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+p*c,e[5]=u-_*c,e[9]=-o*l,e[2]=_-u*c,e[6]=p+d*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,d=l*f,p=c*h,_=c*f;e[0]=u+_*o,e[4]=p*o-d,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=d*o-p,e[6]=_+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,d=l*f,p=c*h,_=c*f;e[0]=u-_*o,e[4]=-a*f,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*h,e[9]=_-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,d=a*f,p=o*h,_=o*f;e[0]=l*h,e[4]=p*c-d,e[8]=u*c+_,e[1]=l*f,e[5]=_*c+u,e[9]=d*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,d=a*c,p=o*l,_=o*c;e[0]=l*h,e[4]=_-u*f,e[8]=p*f+d,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*f+p,e[10]=u-_*f}else if(t.order==="XZY"){let u=a*l,d=a*c,p=o*l,_=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+_,e[5]=a*h,e[9]=d*f-p,e[2]=p*f-d,e[6]=o*h,e[10]=_*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(hm,t,um)}lookAt(t,e,n){let s=this.elements;return ri.subVectors(t,e),ri.lengthSq()===0&&(ri.z=1),ri.normalize(),ws.crossVectors(n,ri),ws.lengthSq()===0&&(Math.abs(n.z)===1?ri.x+=1e-4:ri.z+=1e-4,ri.normalize(),ws.crossVectors(n,ri)),ws.normalize(),uo.crossVectors(ri,ws),s[0]=ws.x,s[4]=uo.x,s[8]=ri.x,s[1]=ws.y,s[5]=uo.y,s[9]=ri.y,s[2]=ws.z,s[6]=uo.z,s[10]=ri.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],p=n[2],_=n[6],g=n[10],m=n[14],b=n[3],E=n[7],v=n[11],R=n[15],T=s[0],x=s[4],S=s[8],D=s[12],P=s[1],F=s[5],q=s[9],I=s[13],Y=s[2],W=s[6],Q=s[10],J=s[14],X=s[3],O=s[7],rt=s[11],yt=s[15];return r[0]=a*T+o*P+l*Y+c*X,r[4]=a*x+o*F+l*W+c*O,r[8]=a*S+o*q+l*Q+c*rt,r[12]=a*D+o*I+l*J+c*yt,r[1]=h*T+f*P+u*Y+d*X,r[5]=h*x+f*F+u*W+d*O,r[9]=h*S+f*q+u*Q+d*rt,r[13]=h*D+f*I+u*J+d*yt,r[2]=p*T+_*P+g*Y+m*X,r[6]=p*x+_*F+g*W+m*O,r[10]=p*S+_*q+g*Q+m*rt,r[14]=p*D+_*I+g*J+m*yt,r[3]=b*T+E*P+v*Y+R*X,r[7]=b*x+E*F+v*W+R*O,r[11]=b*S+E*q+v*Q+R*rt,r[15]=b*D+E*I+v*J+R*yt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],p=t[3],_=t[7],g=t[11],m=t[15],b=l*d-c*u,E=o*d-c*f,v=o*u-l*f,R=a*d-c*h,T=a*u-l*h,x=a*f-o*h;return e*(_*b-g*E+m*v)-n*(p*b-g*R+m*T)+s*(p*E-_*R+m*x)-r*(p*v-_*T+g*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],p=t[12],_=t[13],g=t[14],m=t[15],b=e*o-n*a,E=e*l-s*a,v=e*c-r*a,R=n*l-s*o,T=n*c-r*o,x=s*c-r*l,S=h*_-f*p,D=h*g-u*p,P=h*m-d*p,F=f*g-u*_,q=f*m-d*_,I=u*m-d*g,Y=b*I-E*q+v*F+R*P-T*D+x*S;if(Y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/Y;return t[0]=(o*I-l*q+c*F)*W,t[1]=(s*q-n*I-r*F)*W,t[2]=(_*x-g*T+m*R)*W,t[3]=(u*T-f*x-d*R)*W,t[4]=(l*P-a*I-c*D)*W,t[5]=(e*I-s*P+r*D)*W,t[6]=(g*v-p*x-m*E)*W,t[7]=(h*x-u*v+d*E)*W,t[8]=(a*q-o*P+c*S)*W,t[9]=(n*P-e*q-r*S)*W,t[10]=(p*T-_*v+m*b)*W,t[11]=(f*v-h*T-d*b)*W,t[12]=(o*D-a*F-l*S)*W,t[13]=(e*F-n*D+s*S)*W,t[14]=(_*E-p*R-g*b)*W,t[15]=(h*R-f*E+u*b)*W,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,u=r*c,d=r*h,p=r*f,_=a*h,g=a*f,m=o*f,b=l*c,E=l*h,v=l*f,R=n.x,T=n.y,x=n.z;return s[0]=(1-(_+m))*R,s[1]=(d+v)*R,s[2]=(p-E)*R,s[3]=0,s[4]=(d-v)*T,s[5]=(1-(u+m))*T,s[6]=(g+b)*T,s[7]=0,s[8]=(p+E)*x,s[9]=(g-b)*x,s[10]=(1-(u+_))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=hr.set(s[0],s[1],s[2]).length(),o=hr.set(s[4],s[5],s[6]).length(),l=hr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Ai.copy(this);let c=1/a,h=1/o,f=1/l;return Ai.elements[0]*=c,Ai.elements[1]*=c,Ai.elements[2]*=c,Ai.elements[4]*=h,Ai.elements[5]*=h,Ai.elements[6]*=h,Ai.elements[8]*=f,Ai.elements[9]*=f,Ai.elements[10]*=f,e.setFromRotationMatrix(Ai),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=_i,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),p,_;if(l)p=r/(a-r),_=a*r/(a-r);else if(o===_i)p=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Er)p=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=_i,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),d=-(n+s)/(n-s),p,_;if(l)p=1/(a-r),_=a/(a-r);else if(o===_i)p=-2/(a-r),_=-(a+r)/(a-r);else if(o===Er)p=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Cl.prototype.isMatrix4=!0;var Ue=Cl,hr=new G,Ai=new Ue,hm=new G(0,0,0),um=new G(1,1,1),ws=new G,uo=new G,ri=new G,af=new Ue,of=new qi,Li=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Se(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Se(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Se(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Se(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:ae("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return af.makeRotationFromQuaternion(t),this.setFromRotationMatrix(af,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return of.setFromEuler(this),this.setFromQuaternion(of,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Li.DEFAULT_ORDER="XYZ";var Rr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},fm=0,lf=new G,ur=new qi,ss=new Ue,fo=new G,Qr=new G,dm=new G,pm=new qi,cf=new G(1,0,0),hf=new G(0,1,0),uf=new G(0,0,1),ff={type:"added"},mm={type:"removed"},fr={type:"childadded",child:null},Jc={type:"childremoved",child:null},$c=!0,Kc=!0,Jn=class i extends Wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fm++}),this.uuid=Vr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new G,e=new Li,n=new qi,s=new G(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ue},normalMatrix:{value:new ee}}),this.matrix=new Ue,this.matrixWorld=new Ue,this.matrixAutoUpdate=$c,this.matrixWorldAutoUpdate=Kc,this.matrixWorldNeedsUpdate=!1,this.layers=new Rr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ur.setFromAxisAngle(t,e),this.quaternion.multiply(ur),this}rotateOnWorldAxis(t,e){return ur.setFromAxisAngle(t,e),this.quaternion.premultiply(ur),this}rotateX(t){return this.rotateOnAxis(cf,t)}rotateY(t){return this.rotateOnAxis(hf,t)}rotateZ(t){return this.rotateOnAxis(uf,t)}translateOnAxis(t,e){return lf.copy(t).applyQuaternion(this.quaternion),this.position.add(lf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(cf,t)}translateY(t){return this.translateOnAxis(hf,t)}translateZ(t){return this.translateOnAxis(uf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ss.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?fo.copy(t):fo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Qr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ss.lookAt(Qr,fo,this.up):ss.lookAt(fo,Qr,this.up),this.quaternion.setFromRotationMatrix(ss),s&&(ss.extractRotation(s.matrixWorld),ur.setFromRotationMatrix(ss),this.quaternion.premultiply(ur.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ce("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ff),fr.child=t,this.dispatchEvent(fr),fr.child=null):ce("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(mm),Jc.child=t,this.dispatchEvent(Jc),Jc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ss.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ss.multiply(t.parent.matrixWorld)),t.applyMatrix4(ss),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ff),fr.child=t,this.dispatchEvent(fr),fr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qr,t,dm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qr,pm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return yi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),$c}static set DEFAULT_MATRIX_AUTO_UPDATE(t){yi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),$c=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return yi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Kc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){yi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Kc=t}};Jn.DEFAULT_UP=new G(0,1,0);var oi=class extends Jn{constructor(){super(),this.isGroup=!0,this.type="Group"}},gm={type:"move"},Cr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new oi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new oi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new oi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let g=e.getJointPose(_,n),m=this._getHandJoint(c,_);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&u>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(gm)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new oi;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Td={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ri={h:0,s:0,l:0},Ws={h:0,s:0,l:0};function jc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var oe=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Yn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ae.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Ae.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ae.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Ae.workingColorSpace){if(t=sm(t,1),e=Se(e,0,1),n=Se(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=jc(a,r,t+1/3),this.g=jc(a,r,t),this.b=jc(a,r,t-1/3)}return Ae.colorSpaceToWorking(this,s),this}setStyle(t,e=Yn){function n(r){r!==void 0&&parseFloat(r)<1&&ae("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ae("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);ae("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Yn){let n=Td[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ae("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=hs(t.r),this.g=hs(t.g),this.b=hs(t.b),this}copyLinearToSRGB(t){return this.r=Sr(t.r),this.g=Sr(t.g),this.b=Sr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Yn){return Ae.workingToColorSpace(Gn.copy(this),t),Math.round(Se(Gn.r*255,0,255))*65536+Math.round(Se(Gn.g*255,0,255))*256+Math.round(Se(Gn.b*255,0,255))}getHexString(t=Yn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ae.workingColorSpace){Ae.workingToColorSpace(Gn.copy(this),e);let n=Gn.r,s=Gn.g,r=Gn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Ae.workingColorSpace){return Ae.workingToColorSpace(Gn.copy(this),e),t.r=Gn.r,t.g=Gn.g,t.b=Gn.b,t}getStyle(t=Yn){Ae.workingToColorSpace(Gn.copy(this),t);let e=Gn.r,n=Gn.g,s=Gn.b;return t!==Yn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ri),this.setHSL(Ri.h+t,Ri.s+e,Ri.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ri),t.getHSL(Ws),Ri.s===0&&(Ri.h=Ws.h),Ws.s===0&&(Ws.h=Ri.h);let n=Wc(Ri.h,Ws.h,e),s=Wc(Ri.s,Ws.s,e),r=Wc(Ri.l,Ws.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Gn=new oe;oe.NAMES=Td;var us=class extends Jn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Li,this.environmentIntensity=1,this.environmentRotation=new Li,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ci=new G,rs=new G,Qc=new G,as=new G,dr=new G,pr=new G,df=new G,th=new G,eh=new G,nh=new G,ih=new Ye,sh=new Ye,rh=new Ye,fa=class i{constructor(t=new G,e=new G,n=new G){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Ci.subVectors(t,e),s.cross(Ci);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Ci.subVectors(s,e),rs.subVectors(n,e),Qc.subVectors(t,e);let a=Ci.dot(Ci),o=Ci.dot(rs),l=Ci.dot(Qc),c=rs.dot(rs),h=rs.dot(Qc),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-o*h)*u,p=(a*h-o*l)*u;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,as)===null?!1:as.x>=0&&as.y>=0&&as.x+as.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,as)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,as.x),l.addScaledVector(a,as.y),l.addScaledVector(o,as.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return ih.setScalar(0),sh.setScalar(0),rh.setScalar(0),ih.fromBufferAttribute(t,e),sh.fromBufferAttribute(t,n),rh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(ih,r.x),a.addScaledVector(sh,r.y),a.addScaledVector(rh,r.z),a}static isFrontFacing(t,e,n,s){return Ci.subVectors(n,e),rs.subVectors(t,e),Ci.cross(rs).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ci.subVectors(this.c,this.b),rs.subVectors(this.a,this.b),Ci.cross(rs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;dr.subVectors(s,n),pr.subVectors(r,n),th.subVectors(t,n);let l=dr.dot(th),c=pr.dot(th);if(l<=0&&c<=0)return e.copy(n);eh.subVectors(t,s);let h=dr.dot(eh),f=pr.dot(eh);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(dr,a);nh.subVectors(t,r);let d=dr.dot(nh),p=pr.dot(nh);if(p>=0&&d<=p)return e.copy(r);let _=d*c-l*p;if(_<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(pr,o);let g=h*p-d*f;if(g<=0&&f-h>=0&&d-p>=0)return df.subVectors(r,s),o=(f-h)/(f-h+(d-p)),e.copy(s).addScaledVector(df,o);let m=1/(g+_+u);return a=_*m,o=u*m,e.copy(n).addScaledVector(dr,a).addScaledVector(pr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Is=class{constructor(t=new G(1/0,1/0,1/0),e=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Pi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Pi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Pi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Pi):Pi.fromBufferAttribute(r,a),Pi.applyMatrix4(t.matrixWorld),this.expandByPoint(Pi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),po.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),po.copy(n.boundingBox)),po.applyMatrix4(t.matrixWorld),this.union(po)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Pi),Pi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(ta),mo.subVectors(this.max,ta),mr.subVectors(t.a,ta),gr.subVectors(t.b,ta),xr.subVectors(t.c,ta),!ah(xm,mr,gr,xr,mo)))return!1;As.subVectors(gr,mr),Rs.subVectors(xr,gr),qs.subVectors(mr,xr);let e=[0,-As.z,As.y,0,-Rs.z,Rs.y,0,-qs.z,qs.y,As.z,0,-As.x,Rs.z,0,-Rs.x,qs.z,0,-qs.x,-As.y,As.x,0,-Rs.y,Rs.x,0,-qs.y,qs.x,0];return ah(e,mr,gr,xr,mo)?(go.crossVectors(As,Rs),e=[go.x,go.y,go.z],ah(e,mr,gr,xr,mo)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Pi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Pi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(os[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),os[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),os[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),os[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),os[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),os[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),os[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),os[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(os),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},os=[new G,new G,new G,new G,new G,new G,new G,new G],Pi=new G,po=new Is,mr=new G,gr=new G,xr=new G,As=new G,Rs=new G,qs=new G,ta=new G,mo=new G,go=new G,Xs=new G,xm=[1,0,0,0,1,0,0,0,1];function ah(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Xs.fromArray(i,r);let o=s.x*Math.abs(Xs.x)+s.y*Math.abs(Xs.y)+s.z*Math.abs(Xs.z),l=t.dot(Xs),c=e.dot(Xs),h=n.dot(Xs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Sn=new G,xo=new Tt,_m=0,bn=class extends Wi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_m++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=yd,this.updateRanges=[],this.gpuType=Mi,this.version=0,this._normalizationScale=t!==void 0?su(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)xo.fromBufferAttribute(this,e),xo.applyMatrix3(t),this.setXY(e,xo.x,xo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Sn.fromBufferAttribute(this,e),Sn.applyMatrix3(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Sn.fromBufferAttribute(this,e),Sn.applyMatrix4(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Sn.fromBufferAttribute(this,e),Sn.applyNormalMatrix(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Sn.fromBufferAttribute(this,e),Sn.transformDirection(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):rm(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):am(t,this.array)}};var da=class extends bn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var pa=class extends bn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var De=class extends bn{constructor(t,e,n){super(new Float32Array(t),e,n)}},ym=new Is,ea=new G,oh=new G,Ls=class{constructor(t=new G,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):ym.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ea.subVectors(t,this.center);let e=ea.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ea,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(oh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ea.copy(t.center).add(oh)),this.expandByPoint(ea.copy(t.center).sub(oh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},vm=0,gi=new Ue,lh=new Jn,_r=new G,ai=new Is,na=new Is,Vi=new G,_o=new G,yo=new G,sn=class i extends Wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vm++}),this.uuid=Vr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(em(t)?pa:da)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ee().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return gi.makeRotationFromQuaternion(t),this.applyMatrix4(gi),this}rotateX(t){return gi.makeRotationX(t),this.applyMatrix4(gi),this}rotateY(t){return gi.makeRotationY(t),this.applyMatrix4(gi),this}rotateZ(t){return gi.makeRotationZ(t),this.applyMatrix4(gi),this}translate(t,e,n){return gi.makeTranslation(t,e,n),this.applyMatrix4(gi),this}scale(t,e,n){return gi.makeScale(t,e,n),this.applyMatrix4(gi),this}lookAt(t){return lh.lookAt(t),lh.updateMatrix(),this.applyMatrix4(lh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_r).negate(),this.translate(_r.x,_r.y,_r.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new De(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ae("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Is);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ce("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];ai.setFromBufferAttribute(r),this.morphTargetsRelative?(_o.addVectors(this.boundingBox.min,ai.min),yo.addVectors(this.boundingBox.max,ai.max),this.boundingBox.expandByPoint(_o),this.boundingBox.expandByPoint(yo)):(this.boundingBox.expandByPoint(ai.min),this.boundingBox.expandByPoint(ai.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ce('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ls);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ce("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(t){let n=this.boundingSphere.center;if(ai.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];na.setFromBufferAttribute(o),this.morphTargetsRelative?(_o.addVectors(ai.min,na.min),yo.addVectors(ai.max,na.max),ai.expandByPoint(_o),ai.expandByPoint(yo)):(ai.expandByPoint(na.min),ai.expandByPoint(na.max))}ai.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Vi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Vi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Vi.fromBufferAttribute(o,c),l&&(_r.fromBufferAttribute(t,c),Vi.add(_r)),s=Math.max(s,n.distanceToSquared(Vi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ce('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ce("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new bn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let D=0;D<n.count;D++)o[D]=new G,l[D]=new G;let h=new G,f=new G,u=new G,d=new Tt,p=new Tt,_=new Tt,g=new G,m=new G;function b(D,P,F){c[D]=c[P]=c[F]=1,h.fromBufferAttribute(n,D),f.fromBufferAttribute(n,P),u.fromBufferAttribute(n,F),d.fromBufferAttribute(r,D),p.fromBufferAttribute(r,P),_.fromBufferAttribute(r,F),f.sub(h),u.sub(h),p.sub(d),_.sub(d);let q=1/(p.x*_.y-_.x*p.y);isFinite(q)&&(g.copy(f).multiplyScalar(_.y).addScaledVector(u,-p.y).multiplyScalar(q),m.copy(u).multiplyScalar(p.x).addScaledVector(f,-_.x).multiplyScalar(q),o[D].add(g),o[P].add(g),o[F].add(g),l[D].add(m),l[P].add(m),l[F].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let D=0,P=E.length;D<P;++D){let F=E[D],q=F.start,I=F.count;for(let Y=q,W=Math.min(t.count,q+I);Y<W;Y+=3)b(t.getX(Y+0),t.getX(Y+1),t.getX(Y+2))}let v=new G,R=new G,T=new G,x=new G;function S(D){T.fromBufferAttribute(s,D),x.copy(T);let P=o[D];v.copy(P),v.sub(T.multiplyScalar(T.dot(P))).normalize(),v.lengthSq()===0&&(Math.abs(x.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(x,v).normalize()),R.crossVectors(x,P);let q=R.dot(l[D])<0?-1:1;a.setXYZW(D,v.x,v.y,v.z,q)}for(let D=0,P=n.count;D<P;++D)c[D]&&S(D);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new bn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new G,r=new G,a=new G,o=new G,l=new G,c=new G,h=new G,f=new G;if(t)for(let u=0,d=t.count;u<d;u+=3){let p=t.getX(u+0),_=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,g),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Vi.fromBufferAttribute(t,e),Vi.normalize(),t.setXYZ(e,Vi.x,Vi.y,Vi.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),d=0,p=0;for(let _=0,g=l.length;_<g;_++){o.isInterleavedBufferAttribute?d=l[_]*o.data.stride+o.offset:d=l[_]*h;for(let m=0;m<h;m++)u[p++]=c[d++]}return new bn(u,h,f)}if(this.index===null)return ae("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=t(u,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var ch=new G,Mm=new G,Sm=new ee,Ii=class{constructor(t=new G(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=ch.subVectors(n,e).cross(Mm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(ch),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Sm.getNormalMatrix(t),s=this.coplanarPoint(ch).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},bm=0,Xi=class extends Wi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:bm++}),this.uuid=Vr(),this.name="",this.type="Material",this.blending=Br,this.side=Os,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Uh,this.blendDst=Fh,this.blendEquation=er,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new oe(0,0,0),this.blendAlpha=0,this.depthFunc=br,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=dd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wo,this.stencilZFail=Wo,this.stencilZPass=Wo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ae(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ae(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new oe().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Ii().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Tt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Tt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ls=new G,hh=new G,vo=new G,Mo=new G,Js=class{constructor(t=new G,e=new G(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ls)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ls.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ls.copy(this.origin).addScaledVector(this.direction,e),ls.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){hh.copy(t).add(e).multiplyScalar(.5),vo.copy(e).sub(t).normalize(),Mo.copy(this.origin).sub(hh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(vo),o=Mo.dot(this.direction),l=-Mo.dot(vo),c=Mo.lengthSq(),h=Math.abs(1-a*a),f,u,d,p;if(h>0)if(f=a*l-o,u=a*o-l,p=r*h,f>=0)if(u>=-p)if(u<=p){let _=1/h;f*=_,u*=_,d=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u<=-p?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=p?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(hh).addScaledVector(vo,u),d}intersectSphere(t,e){if(t.radius<0)return null;ls.subVectors(t.center,this.origin);let n=ls.dot(this.direction),s=ls.dot(ls)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ls)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=t.x-a.x,u=t.y-a.y,d=t.z-a.z,p=e.x-a.x,_=e.y-a.y,g=e.z-a.z,m=n.x-a.x,b=n.y-a.y,E=n.z-a.z,v=Math.abs(l),R=Math.abs(c),T=Math.abs(h),x,S,D,P,F,q,I,Y,W,Q,J,X;if(v>=R&&v>=T?(D=l,q=f,W=p,X=m,l>=0?(x=c,S=h,P=u,F=d,I=_,Y=g,Q=b,J=E):(x=h,S=c,P=d,F=u,I=g,Y=_,Q=E,J=b)):R>=T?(D=c,q=u,W=_,X=b,c>=0?(x=h,S=l,P=d,F=f,I=g,Y=p,Q=E,J=m):(x=l,S=h,P=f,F=d,I=p,Y=g,Q=m,J=E)):(D=h,q=d,W=g,X=E,h>=0?(x=l,S=c,P=f,F=u,I=p,Y=_,Q=m,J=b):(x=c,S=l,P=u,F=f,I=_,Y=p,Q=b,J=m)),D===0)return null;let O=x/D,rt=S/D,yt=1/D,Lt=P-O*q,ne=F-rt*q,ot=I-O*W,Et=Y-rt*W,Ht=Q-O*X,Zt=J-rt*X,w=Ht*Et-Zt*ot,U=Lt*Zt-ne*Ht,L=ot*ne-Et*Lt;if(s){if(w<0||U<0||L<0)return null}else if((w<0||U<0||L<0)&&(w>0||U>0||L>0))return null;let k=w+U+L;if(k===0)return null;let gt=yt*(w*q+U*W+L*X);return(k>0?gt<0:gt>0)?null:this.at(gt/k,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Di=class extends Xi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Li,this.combine=Oh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},pf=new Ue,Ys=new Js,So=new Ls,mf=new G,bo=new G,To=new G,Eo=new G,gf=new G,xf=new G,_f=new G,wo=new Tt,Ao=new Tt,Ro=new Tt,uh=new Ye,Co=new Ye,yf=new G,Po=new G,Ze=class extends Jn{constructor(t=new sn,e=new Di){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Co.setScalar(0);for(let c=0,h=a.length;c<h;c++){let f=l[c];f!==0&&(uh.fromBufferAttribute(a[c],e),o?Co.addScaledVector(uh,f):Co.addScaledVector(uh.sub(n),f))}n.add(Co)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),So.copy(n.boundingSphere),So.applyMatrix4(r),Ys.copy(t.ray).recast(t.near),!(So.containsPoint(Ys.origin)===!1&&(Ys.intersectSphere(So,mf)===null||Ys.origin.distanceToSquared(mf)>(t.far-t.near)**2))&&(pf.copy(r).invert(),Ys.copy(t.ray).applyMatrix4(pf),!(n.boundingBox!==null&&Ys.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ys)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,_=u.length;p<_;p++){let g=u[p],m=a[g.materialIndex],b=Math.max(g.start,d.start),E=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let v=b,R=E;v<R;v+=3){let T=o.getX(v),x=o.getX(v+1),S=o.getX(v+2);s=Io(this,m,t,n,c,h,f,T,x,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let g=p,m=_;g<m;g+=3){let b=o.getX(g),E=o.getX(g+1),v=o.getX(g+2);s=Io(this,a,t,n,c,h,f,b,E,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,_=u.length;p<_;p++){let g=u[p],m=a[g.materialIndex],b=Math.max(g.start,d.start),E=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let v=b,R=E;v<R;v+=3){let T=v,x=v+1,S=v+2;s=Io(this,m,t,n,c,h,f,T,x,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let g=p,m=_;g<m;g+=3){let b=g,E=g+1,v=g+2;s=Io(this,a,t,n,c,h,f,b,E,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Tm(i,t,e,n,s,r,a,o){let l;if(t.side===$n?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Os,o),l===null)return null;Po.copy(o),Po.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Po);return c<e.near||c>e.far?null:{distance:c,point:Po.clone(),object:i}}function Io(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,bo),i.getVertexAttribute("position",l,To),i.getVertexAttribute("position",c,Eo);let h=Tm(i,t,e,n,bo,To,Eo,yf);if(h){let f=new G;fa.getBarycoord(yf,bo,To,Eo,f),s&&(i.getVertexAttribute("uv",o,wo),i.getVertexAttribute("uv",l,Ao),i.getVertexAttribute("uv",c,Ro),h.uv=new Tt().addScaledVector(wo,f.x).addScaledVector(Ao,f.y).addScaledVector(Ro,f.z)),r&&(i.getVertexAttribute("uv1",o,wo),i.getVertexAttribute("uv1",l,Ao),i.getVertexAttribute("uv1",c,Ro),h.uv1=new Tt().addScaledVector(wo,f.x).addScaledVector(Ao,f.y).addScaledVector(Ro,f.z)),a&&(i.getVertexAttribute("normal",o,gf),i.getVertexAttribute("normal",l,xf),i.getVertexAttribute("normal",c,_f),h.normal=new G().addScaledVector(gf,f.x).addScaledVector(xf,f.y).addScaledVector(_f,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new G,materialIndex:0};fa.getNormal(bo,To,Eo,u.normal),h.face=u,h.barycoord=f}return h}var Pr=class extends Bn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=hn,h=hn,f,u){super(null,a,o,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ma=class extends bn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var Zs=new Ls,Em=new Tt(.5,.5),Lo=new G,Ds=class{constructor(t=new Ii,e=new Ii,n=new Ii,s=new Ii,r=new Ii,a=new Ii){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=_i,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],p=r[8],_=r[9],g=r[10],m=r[11],b=r[12],E=r[13],v=r[14],R=r[15];if(s[0].setComponents(c-a,d-h,m-p,R-b).normalize(),s[1].setComponents(c+a,d+h,m+p,R+b).normalize(),s[2].setComponents(c+o,d+f,m+_,R+E).normalize(),s[3].setComponents(c-o,d-f,m-_,R-E).normalize(),n)s[4].setComponents(l,u,g,v).normalize(),s[5].setComponents(c-l,d-u,m-g,R-v).normalize();else if(s[4].setComponents(c-l,d-u,m-g,R-v).normalize(),e===_i)s[5].setComponents(c+l,d+u,m+g,R+v).normalize();else if(e===Er)s[5].setComponents(l,u,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Zs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Zs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Zs)}intersectsSprite(t){Zs.center.set(0,0,0);let e=Em.distanceTo(t.center);return Zs.radius=.7071067811865476+e,Zs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Zs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Lo.x=s.normal.x>0?t.max.x:t.min.x,Lo.y=s.normal.y>0?t.max.y:t.min.y,Lo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Lo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},vf=new Ue,il=class i{constructor(){this.coordinateSystem=_i,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];vf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ds),n[s].setFromProjectionMatrix(vf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ds),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Ir=class extends Xi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new oe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},sl=new G,rl=new G,Mf=new Ue,ia=new Js,Do=new Ls,fh=new G,Sf=new G,al=class extends Jn{constructor(t=new sn,e=new Ir){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)sl.fromBufferAttribute(e,s-1),rl.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=sl.distanceTo(rl);t.setAttribute("lineDistance",new De(n,1))}else ae("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Do.copy(n.boundingSphere),Do.applyMatrix4(s),Do.radius+=r,t.ray.intersectsSphere(Do)===!1)return;Mf.copy(s).invert(),ia.copy(t.ray).applyMatrix4(Mf);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let _=d,g=p-1;_<g;_+=c){let m=h.getX(_),b=h.getX(_+1),E=No(this,t,ia,l,m,b,_);E&&e.push(E)}if(this.isLineLoop){let _=h.getX(p-1),g=h.getX(d),m=No(this,t,ia,l,_,g,p-1);m&&e.push(m)}}else{let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let _=d,g=p-1;_<g;_+=c){let m=No(this,t,ia,l,_,_+1,_);m&&e.push(m)}if(this.isLineLoop){let _=No(this,t,ia,l,p-1,d,p-1);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function No(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(sl.fromBufferAttribute(o,s),rl.fromBufferAttribute(o,r),e.distanceSqToSegment(sl,rl,fh,Sf)>n)return;fh.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(fh);if(!(c<t.near||c>t.far))return{distance:c,point:Sf.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var bf=new G,Tf=new G,ga=class extends al{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)bf.fromBufferAttribute(e,s),Tf.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+bf.distanceTo(Tf);t.setAttribute("lineDistance",new De(n,1))}else ae("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ol=class extends Xi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new oe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ef=new Ue,Mh=new Js,Uo=new Ls,Fo=new G,Lr=class extends Jn{constructor(t=new sn,e=new ol){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Uo.copy(n.boundingSphere),Uo.applyMatrix4(s),Uo.radius+=r,t.ray.intersectsSphere(Uo)===!1)return;Ef.copy(s).invert(),Mh.copy(t.ray).applyMatrix4(Ef);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let p=u,_=d;p<_;p++){let g=c.getX(p);Fo.fromBufferAttribute(f,g),wf(Fo,g,l,s,t,e,this)}}else{let u=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let p=u,_=d;p<_;p++)Fo.fromBufferAttribute(f,p),wf(Fo,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function wf(i,t,e,n,s,r,a){let o=Mh.distanceSqToPoint(i);if(o<e){let l=new G;Mh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var xa=class extends Bn{constructor(t=[],e=ms,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},_a=class extends Bn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var fs=class extends Bn{constructor(t,e,n=Fi,s,r,a,o=hn,l=hn,c,h=Hi,f=1){if(h!==Hi&&h!==$i)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ar(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ya=class extends fs{constructor(t,e=Fi,n=ms,s,r,a=hn,o=hn,l,c=Hi){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},va=class extends Bn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Yi=class i extends sn{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,d=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new De(c,3)),this.setAttribute("normal",new De(h,3)),this.setAttribute("uv",new De(f,2));function p(_,g,m,b,E,v,R,T,x,S,D){let P=v/x,F=R/S,q=v/2,I=R/2,Y=T/2,W=x+1,Q=S+1,J=0,X=0,O=new G;for(let rt=0;rt<Q;rt++){let yt=rt*F-I;for(let Lt=0;Lt<W;Lt++){let ne=Lt*P-q;O[_]=ne*b,O[g]=yt*E,O[m]=Y,c.push(O.x,O.y,O.z),O[_]=0,O[g]=0,O[m]=T>0?1:-1,h.push(O.x,O.y,O.z),f.push(Lt/x),f.push(1-rt/S),J+=1}}for(let rt=0;rt<S;rt++)for(let yt=0;yt<x;yt++){let Lt=u+yt+W*rt,ne=u+yt+W*(rt+1),ot=u+(yt+1)+W*(rt+1),Et=u+(yt+1)+W*rt;l.push(Lt,ne,Et),l.push(ne,ot,Et),X+=6}o.addGroup(d,X,D),d+=X,u+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var li=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ae("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(a-h)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new Tt:new G);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new G,s=[],r=[],a=[],o=new G,l=new Ue;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new G)}r[0]=new G,a[0]=new G;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(Se(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Se(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Dr=class extends li{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Tt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ll=class extends Dr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function ru(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+f)+(l-o)/f;u*=h,d*=h,s(a,o,u,d)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Af=new G,Rf=new G,dh=new ru,ph=new ru,mh=new ru,$s=class extends li{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new G){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Rf.subVectors(s[0],s[1]).add(s[0]),c=Rf);let f=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Af.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Af),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),d),_=Math.pow(f.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(h),d);_<1e-4&&(_=1),p<1e-4&&(p=_),g<1e-4&&(g=_),dh.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,p,_,g),ph.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,p,_,g),mh.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,p,_,g)}else this.curveType==="catmullrom"&&(dh.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),ph.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),mh.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(dh.calc(l),ph.calc(l),mh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new G().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Cf(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function wm(i,t){let e=1-i;return e*e*t}function Am(i,t){return 2*(1-i)*i*t}function Rm(i,t){return i*i*t}function ra(i,t,e,n){return wm(i,t)+Am(i,e)+Rm(i,n)}function Cm(i,t){let e=1-i;return e*e*e*t}function Pm(i,t){let e=1-i;return 3*e*e*i*t}function Im(i,t){return 3*(1-i)*i*i*t}function Lm(i,t){return i*i*i*t}function aa(i,t,e,n,s){return Cm(i,t)+Pm(i,e)+Im(i,n)+Lm(i,s)}var Ma=class extends li{constructor(t=new Tt,e=new Tt,n=new Tt,s=new Tt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Tt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(aa(t,s.x,r.x,a.x,o.x),aa(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},cl=class extends li{constructor(t=new G,e=new G,n=new G,s=new G){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new G){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(aa(t,s.x,r.x,a.x,o.x),aa(t,s.y,r.y,a.y,o.y),aa(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Sa=class extends li{constructor(t=new Tt,e=new Tt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Tt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Tt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},hl=class extends li{constructor(t=new G,e=new G){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new G){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new G){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ba=class extends li{constructor(t=new Tt,e=new Tt,n=new Tt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Tt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(ra(t,s.x,r.x,a.x),ra(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ta=class extends li{constructor(t=new G,e=new G,n=new G){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new G){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(ra(t,s.x,r.x,a.x),ra(t,s.y,r.y,a.y),ra(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ea=class extends li{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Tt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(Cf(o,l.x,c.x,h.x,f.x),Cf(o,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Tt().fromArray(s))}return this}},Sh=Object.freeze({__proto__:null,ArcCurve:ll,CatmullRomCurve3:$s,CubicBezierCurve:Ma,CubicBezierCurve3:cl,EllipseCurve:Dr,LineCurve:Sa,LineCurve3:hl,QuadraticBezierCurve:ba,QuadraticBezierCurve3:Ta,SplineCurve:Ea}),ul=class extends li{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Sh[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Sh[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Zi=class extends ul{constructor(t){super(),this.type="Path",this.currentPoint=new Tt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Sa(this.currentPoint.clone(),new Tt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new ba(this.currentPoint.clone(),new Tt(t,e),new Tt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Ma(this.currentPoint.clone(),new Tt(t,e),new Tt(n,s),new Tt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ea(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new Dr(t,e,n,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},fl=class extends Zi{constructor(t){super(t),this.uuid=Vr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Zi().fromJSON(s))}return this}};function Dm(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Ed(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Bm(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,f=l;for(let u=e;u<s;u+=e){let d=i[u],p=i[u+1];d<o&&(o=d),p<l&&(l=p),d>h&&(h=d),p>f&&(f=p)}c=Math.max(h-o,f-l),c=c!==0?32767/c:0}return wa(r,a,e,o,l,c,0),a}function Ed(i,t,e,n,s){let r;if(s===Jm(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Pf(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Pf(a/n|0,i[a],i[a+1],r);return r&&Nr(r,r.next)&&(Ra(r),r=r.next),r}function Ks(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Nr(e,e.next)||cn(e.prev,e,e.next)===0)){if(Ra(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function wa(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Hm(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Um(i,n,s,r):Nm(i)){t.push(l.i,i.i,c.i),Ra(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Fm(Ks(i),t),wa(i,t,e,n,s,r,2)):a===2&&Om(i,t,e,n,s,r):wa(Ks(i),t,e,n,s,r,1);break}}}function Nm(i){let t=i.prev,e=i,n=i.next;if(cn(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),f=Math.min(o,l,c),u=Math.max(s,r,a),d=Math.max(o,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=u&&p.y>=f&&p.y<=d&&sa(s,o,r,l,a,c,p.x,p.y)&&cn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Um(i,t,e,n){let s=i.prev,r=i,a=i.next;if(cn(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,f=r.y,u=a.y,d=Math.min(o,l,c),p=Math.min(h,f,u),_=Math.max(o,l,c),g=Math.max(h,f,u),m=bh(d,p,t,e,n),b=bh(_,g,t,e,n),E=i.prevZ,v=i.nextZ;for(;E&&E.z>=m&&v&&v.z<=b;){if(E.x>=d&&E.x<=_&&E.y>=p&&E.y<=g&&E!==s&&E!==a&&sa(o,h,l,f,c,u,E.x,E.y)&&cn(E.prev,E,E.next)>=0||(E=E.prevZ,v.x>=d&&v.x<=_&&v.y>=p&&v.y<=g&&v!==s&&v!==a&&sa(o,h,l,f,c,u,v.x,v.y)&&cn(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;E&&E.z>=m;){if(E.x>=d&&E.x<=_&&E.y>=p&&E.y<=g&&E!==s&&E!==a&&sa(o,h,l,f,c,u,E.x,E.y)&&cn(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;v&&v.z<=b;){if(v.x>=d&&v.x<=_&&v.y>=p&&v.y<=g&&v!==s&&v!==a&&sa(o,h,l,f,c,u,v.x,v.y)&&cn(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Fm(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Nr(n,s)&&Ad(n,e,e.next,s)&&Aa(n,s)&&Aa(s,n)&&(t.push(n.i,e.i,s.i),Ra(e),Ra(e.next),e=i=s),e=e.next}while(e!==i);return Ks(e)}function Om(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Xm(a,o)){let l=Rd(a,o);a=Ks(a,a.next),l=Ks(l,l.next),wa(a,t,e,n,s,r,0),wa(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Bm(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Ed(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(qm(c))}s.sort(zm);for(let r=0;r<s.length;r++)e=km(s[r],e);return e}function zm(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function km(i,t){let e=Vm(i,t);if(!e)return t;let n=Rd(e,i);return Ks(n,n.next),Ks(e,e.next)}function Vm(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Nr(i,e))return e;do{if(Nr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,a=e.x<e.next.x?e:e.next,f===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&wd(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);Aa(e,i)&&(f<h||f===h&&(e.x>a.x||e.x===a.x&&Gm(a,e)))&&(a=e,h=f)}e=e.next}while(e!==o);return a}function Gm(i,t){return cn(i.prev,i,t.prev)<0&&cn(t.next,i,i.next)<0}function Hm(i,t,e,n){let s=i;do s.z===0&&(s.z=bh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Wm(s)}function Wm(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function bh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function qm(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function wd(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function sa(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&wd(i,t,e,n,s,r,a,o)}function Xm(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Ym(i,t)&&(Aa(i,t)&&Aa(t,i)&&Zm(i,t)&&(cn(i.prev,i,t.prev)||cn(i,t.prev,t))||Nr(i,t)&&cn(i.prev,i,i.next)>0&&cn(t.prev,t,t.next)>0)}function cn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Nr(i,t){return i.x===t.x&&i.y===t.y}function Ad(i,t,e,n){let s=Bo(cn(i,t,e)),r=Bo(cn(i,t,n)),a=Bo(cn(e,n,i)),o=Bo(cn(e,n,t));return!!(s!==r&&a!==o||s===0&&Oo(i,e,t)||r===0&&Oo(i,n,t)||a===0&&Oo(e,i,n)||o===0&&Oo(e,t,n))}function Oo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Bo(i){return i>0?1:i<0?-1:0}function Ym(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Ad(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Aa(i,t){return cn(i.prev,i,i.next)<0?cn(i,t,i.next)>=0&&cn(i,i.prev,t)>=0:cn(i,t,i.prev)<0||cn(i,i.next,t)<0}function Zm(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Rd(i,t){let e=Th(i.i,i.x,i.y),n=Th(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Pf(i,t,e,n){let s=Th(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ra(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Th(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Jm(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Eh=class{static triangulate(t,e,n=2){return Dm(t,e,n)}},Ur=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];If(t),Lf(n,t);let a=t.length;e.forEach(If);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Lf(n,e[l]);let o=Eh.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function If(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Lf(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var vi=class i extends sn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=t/o,u=e/l,d=[],p=[],_=[],g=[];for(let m=0;m<h;m++){let b=m*u-a;for(let E=0;E<c;E++){let v=E*f-r;p.push(v,-b,0),_.push(0,0,1),g.push(E/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let b=0;b<o;b++){let E=b+c*m,v=b+c*(m+1),R=b+1+c*(m+1),T=b+1+c*m;d.push(E,v,T),d.push(v,R,T)}this.setIndex(d),this.setAttribute("position",new De(p,3)),this.setAttribute("normal",new De(_,3)),this.setAttribute("uv",new De(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ca=class i extends sn{constructor(t=new Ta(new G(-1,-1,0),new G(-1,1,0),new G(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new G,l=new G,c=new Tt,h=new G,f=[],u=[],d=[],p=[];_(),this.setIndex(p),this.setAttribute("position",new De(f,3)),this.setAttribute("normal",new De(u,3)),this.setAttribute("uv",new De(d,2));function _(){for(let E=0;E<e;E++)g(E);g(r===!1?e:0),b(),m()}function g(E){h=t.getPointAt(E/e,h);let v=a.normals[E],R=a.binormals[E];for(let T=0;T<=s;T++){let x=T/s*Math.PI*2,S=Math.sin(x),D=-Math.cos(x);l.x=D*v.x+S*R.x,l.y=D*v.y+S*R.y,l.z=D*v.z+S*R.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,f.push(o.x,o.y,o.z)}}function m(){for(let E=1;E<=e;E++)for(let v=1;v<=s;v++){let R=(s+1)*(E-1)+(v-1),T=(s+1)*E+(v-1),x=(s+1)*E+v,S=(s+1)*(E-1)+v;p.push(R,T,S),p.push(T,x,S)}}function b(){for(let E=0;E<=e;E++)for(let v=0;v<=s;v++)c.x=E/e,c.y=v/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Sh[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function ir(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Df(s))s.isRenderTargetTexture?(ae("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Df(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Hn(i){let t={};for(let e=0;e<i.length;e++){let n=ir(i[e]);for(let s in n)t[s]=n[s]}return t}function Df(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function $m(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function au(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ae.workingColorSpace}var Cd={clone:ir,merge:Hn},Km=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,jm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Je=class extends Xi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Km,this.fragmentShader=jm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ir(t.uniforms),this.uniformsGroups=$m(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new oe().setHex(s.value);break;case"v2":this.uniforms[n].value=new Tt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new G().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ye().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ee().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ue().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},dl=class extends Je{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},pl=class extends Xi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new oe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gc,this.normalScale=new Tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Li,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Pa=class extends pl{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Tt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new oe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new oe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new oe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return Se(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return yi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){yi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var ml=class extends Xi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ud,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},gl=class extends Xi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function yr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function zo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ns=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},xl=class extends Ns{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:_h,endingEnd:_h}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case yh:r=t,o=2*e-n;break;case vh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case yh:a=t,l=2*n-e;break;case vh:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(n-e)/(s-e),_=p*p,g=_*p,m=-u*g+2*u*_-u*p,b=(1+u)*g+(-1.5-2*u)*_+(-.5+u)*p+1,E=(-1-d)*g+(1.5+d)*_+.5*p,v=d*g-d*_;for(let R=0;R!==o;++R)r[R]=m*a[h+R]+b*a[c+R]+E*a[l+R]+v*a[f+R];return r}},_l=class extends Ns{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}},yl=class extends Ns{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},vl=class extends Ns{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let p=(n-e)/(s-e),_=1-p;for(let g=0;g!==o;++g)r[g]=a[c+g]*_+a[l+g]*p;return r}let u=o*2,d=t-1;for(let p=0;p!==o;++p){let _=a[c+p],g=a[l+p],m=d*u+p*2,b=f[m],E=f[m+1],v=t*u+p*2,R=h[v],T=h[v+1],x=t0(n,e,b,R,s);r[p]=Pd(x,_,E,T,g)}return r}};function Pd(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Qm(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function t0(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Pd(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Qm(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var ci=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=yr(e,this.TimeBufferType),this.values=yr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:yr(t.times,Array),values:yr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),zo(t.settings)&&(n.settings={inTangents:yr(t.settings.inTangents,Array),outTangents:yr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new yl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new _l(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new xl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new vl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case oa:e=this.InterpolantFactoryMethodDiscrete;break;case jo:e=this.InterpolantFactoryMethodLinear;break;case Ho:e=this.InterpolantFactoryMethodSmooth;break;case xh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ae("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return oa;case this.InterpolantFactoryMethodLinear:return jo;case this.InterpolantFactoryMethodSmooth:return Ho;case this.InterpolantFactoryMethodBezier:return xh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;zo(this.settings)&&(Nf(this.settings.inTangents,t),Nf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;zo(this.settings)&&(Uf(this.settings.inTangents,t),Uf(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ce("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ce("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){ce("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){ce("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&im(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){ce("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ho,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*n,u=f-n,d=f+n;for(let p=0;p!==n;++p){let _=e[f+p];if(_!==e[u+p]||_!==e[d+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,u=a*n;for(let d=0;d!==n;++d)e[u+d]=e[f+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,zo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Nf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Uf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}ci.prototype.ValueTypeName="";ci.prototype.TimeBufferType=Float32Array;ci.prototype.ValueBufferType=Float32Array;ci.prototype.DefaultInterpolation=jo;var Us=class extends ci{constructor(t,e,n){super(t,e,n)}};Us.prototype.ValueTypeName="bool";Us.prototype.ValueBufferType=Array;Us.prototype.DefaultInterpolation=oa;Us.prototype.InterpolantFactoryMethodLinear=void 0;Us.prototype.InterpolantFactoryMethodSmooth=void 0;var Ml=class extends ci{constructor(t,e,n,s){super(t,e,n,s)}};Ml.prototype.ValueTypeName="color";var Sl=class extends ci{constructor(t,e,n,s){super(t,e,n,s)}};Sl.prototype.ValueTypeName="number";var bl=class extends Ns{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)qi.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ia=class extends ci{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new bl(this.times,this.values,this.getValueSize(),t)}};Ia.prototype.ValueTypeName="quaternion";Ia.prototype.InterpolantFactoryMethodSmooth=void 0;var Fs=class extends ci{constructor(t,e,n){super(t,e,n)}};Fs.prototype.ValueTypeName="string";Fs.prototype.ValueBufferType=Array;Fs.prototype.DefaultInterpolation=oa;Fs.prototype.InterpolantFactoryMethodLinear=void 0;Fs.prototype.InterpolantFactoryMethodSmooth=void 0;var Tl=class extends ci{constructor(t,e,n,s){super(t,e,n,s)}};Tl.prototype.ValueTypeName="vector";var wh={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Ff(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Ff(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Ff(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var El=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Id=new El,js=class{constructor(t){this.manager=t!==void 0?t:Id,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};js.DEFAULT_MATERIAL_NAME="__DEFAULT";var cs={},Ah=class extends Error{constructor(t,e){super(t),this.response=e}},La=class extends js{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=wh.get(`file:${t}`);if(r!==void 0){this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0);return}if(cs[t]!==void 0){cs[t].push({onLoad:e,onProgress:n,onError:s});return}cs[t]=[],cs[t].push({onLoad:e,onProgress:n,onError:s});let a=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&ae("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=cs[t],f=c.body.getReader(),u=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=u?parseInt(u):0,p=d!==0,_=0,g=new ReadableStream({start(m){b();function b(){f.read().then(({done:E,value:v})=>{if(E)m.close();else{_+=v.byteLength;let R=new ProgressEvent("progress",{lengthComputable:p,loaded:_,total:d});for(let T=0,x=h.length;T<x;T++){let S=h[T];S.onProgress&&S.onProgress(R)}m.enqueue(v),b()}},E=>{m.error(E)})}}});return new Response(g)}else throw new Ah(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let f=/charset="?([^;"\s]*)"?/i.exec(o),u=f&&f[1]?f[1].toLowerCase():void 0,d=new TextDecoder(u);return c.arrayBuffer().then(p=>d.decode(p))}}}).then(c=>{wh.add(`file:${t}`,c);let h=cs[t];delete cs[t];for(let f=0,u=h.length;f<u;f++){let d=h[f];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=cs[t];if(h===void 0)throw this.manager.itemError(t),c;delete cs[t];for(let f=0,u=h.length;f<u;f++){let d=h[f];d.onError&&d.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var wl=class extends Jn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new oe(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var gh=new Ue,Of=new G,Bf=new G,Al=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Tt(512,512),this.mapType=ei,this.map=null,this.mapPass=null,this.matrix=new Ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ds,this._frameExtents=new Tt(1,1),this._viewportCount=1,this._viewports=[new Ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Of.setFromMatrixPosition(t.matrixWorld),e.position.copy(Of),Bf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Bf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){gh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(gh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Er||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(gh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ko=new G,Vo=new qi,Gi=new G,Da=class extends Jn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ue,this.projectionMatrix=new Ue,this.projectionMatrixInverse=new Ue,this.coordinateSystem=_i,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ko,Vo,Gi),Gi.x===1&&Gi.y===1&&Gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ko,Vo,Gi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(ko,Vo,Gi),Gi.x===1&&Gi.y===1&&Gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ko,Vo,Gi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Cs=new G,zf=new Tt,kf=new Tt,Zn=class extends Da{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Qo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Hc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Qo*2*Math.atan(Math.tan(Hc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Cs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Cs.x,Cs.y).multiplyScalar(-t/Cs.z),Cs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Cs.x,Cs.y).multiplyScalar(-t/Cs.z)}getViewSize(t,e){return this.getViewBounds(t,zf,kf),e.subVectors(kf,zf)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Hc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Qs=class extends Da{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Rh=class extends Al{constructor(){super(new Qs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Na=class extends wl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Jn.DEFAULT_UP),this.updateMatrix(),this.target=new Jn,this.shadow=new Rh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ua=class extends sn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var vr=-90,Mr=1,Fr=class extends Jn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Zn(vr,Mr,t,e);s.layers=this.layers,this.add(s);let r=new Zn(vr,Mr,t,e);r.layers=this.layers,this.add(r);let a=new Zn(vr,Mr,t,e);a.layers=this.layers,this.add(a);let o=new Zn(vr,Mr,t,e);o.layers=this.layers,this.add(o);let l=new Zn(vr,Mr,t,e);l.layers=this.layers,this.add(l);let c=new Zn(vr,Mr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===_i)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Er)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Rl=class extends Zn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var ou="\\[\\]\\.:\\/",e0=new RegExp("["+ou+"]","g"),lu="[^"+ou+"]",n0="[^"+ou.replace("\\.","")+"]",i0=/((?:WC+[\/:])*)/.source.replace("WC",lu),s0=/(WCOD+)?/.source.replace("WCOD",n0),r0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",lu),a0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",lu),o0=new RegExp("^"+i0+s0+r0+a0+"$"),l0=["material","materials","bones","map"],Go=["__proto__","constructor","prototype"],Ch=class{constructor(t,e,n){let s=n||je.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},je=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(e0,"")}static parseTrackName(t){let e=o0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);l0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ae("PropertyBinding: No target node found for track: "+this.path+".");return}if(Go.includes(n)||Go.includes(e.objectIndex)||Go.includes(s)||Go.includes(r)){ce("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){ce("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ce("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ce("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ce("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ce("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ce("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){ce("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;ce("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ce("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ce("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){ce("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};je.Composite=Ch;je.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};je.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};je.prototype.GetterByBindingType=[je.prototype._getValue_direct,je.prototype._getValue_array,je.prototype._getValue_arrayElement,je.prototype._getValue_toArray];je.prototype.SetterByBindingTypeAndVersioning=[[je.prototype._setValue_direct,je.prototype._setValue_direct_setNeedsUpdate,je.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[je.prototype._setValue_array,je.prototype._setValue_array_setNeedsUpdate,je.prototype._setValue_array_setMatrixWorldNeedsUpdate],[je.prototype._setValue_arrayElement,je.prototype._setValue_arrayElement_setNeedsUpdate,je.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[je.prototype._setValue_fromArray,je.prototype._setValue_fromArray_setNeedsUpdate,je.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Av=new Float32Array(1);var Vf=new Ue,Fa=class{constructor(t,e,n=0,s=1/0){this.ray=new Js(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Rr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ce("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Vf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Vf),this}intersectObject(t,e=!0,n=[]){return Ph(t,this,n,e),n.sort(Gf),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Ph(t[s],this,n,e);return n.sort(Gf),n}};function Gf(i,t){return i.distance-t.distance}function Ph(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Ph(r[a],t,e,!0)}}var pu=class pu{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};pu.prototype.isMatrix2=!0;var Ih=pu,Hf=new Tt,ds=class{constructor(t=new Tt(1/0,1/0),e=new Tt(-1/0,-1/0)){this.isBox2=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Hf.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(t){return this.isEmpty()?t.set(0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Hf).distanceTo(t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}};var Ni=class{constructor(){this.type="ShapePath",this.color=new oe,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(t,e){return this.currentPath=new Zi,this.subPaths.push(this.currentPath),this.currentPath.moveTo(t,e),this}lineTo(t,e){return this.currentPath.lineTo(t,e),this}quadraticCurveTo(t,e,n,s){return this.currentPath.quadraticCurveTo(t,e,n,s),this}bezierCurveTo(t,e,n,s,r,a){return this.currentPath.bezierCurveTo(t,e,n,s,r,a),this}splineThru(t){return this.currentPath.splineThru(t),this}toShapes(){function t(l,c){let h=!1,f=c.length;for(let u=0,d=f-1;u<f;d=u++){let p=c[u],_=c[d];p.y>l.y!=_.y>l.y&&l.x<(_.x-p.x)*(l.y-p.y)/(_.y-p.y)+p.x&&(h=!h)}return h}function e(l,c){let h=c.getCenter(new Tt);if(t(h,l))return h;let f=h.y,u=[],d=l.length;for(let p=0;p<d;p++){let _=l[p],g=l[(p+1)%d];if(_.y>f!=g.y>f){let m=_.x+(f-_.y)*(g.x-_.x)/(g.y-_.y);u.push(m)}}return u.length>1&&(u.sort((p,_)=>p-_),h.x=(u[0]+u[1])/2),h}let n=this.userData.style&&this.userData.style.fillRule||"nonzero";n!=="nonzero"&&n!=="evenodd"&&(ae('Fill-rule "'+n+'" is not supported, falling back to "nonzero".'),n="nonzero");let s=n==="nonzero"?(l=>l!==0):(l=>(l&1)!==0),r=[];for(let l of this.subPaths){let c=l.getPoints();if(c.length<3)continue;let h=Ur.area(c);if(h===0)continue;let f=new ds;for(let u=0;u<c.length;u++)f.expandByPoint(c[u]);r.push({subPath:l,points:c,boundingBox:f,interiorPoint:e(c,f),absArea:Math.abs(h),winding:h<0?-1:1,container:null,exclude:!1,role:null})}r.sort((l,c)=>c.absArea-l.absArea);for(let l=0;l<r.length;l++){let c=r[l],h=0;for(let f=l-1;f>=0;f--){let u=r[f];if(u.boundingBox.containsBox(c.boundingBox)&&t(c.interiorPoint,u.points)){c.container=u.exclude?u.container:u,h=u.winding,c.winding+=h;break}}s(c.winding)===s(h)&&(c.exclude=!0)}for(let l of r)l.exclude||(l.role=l.container===null||l.container.role==="hole"?"outer":"hole");let a=[],o=new Map;for(let l of r){if(l.exclude||l.role!=="outer")continue;let c=new fl;c.curves=l.subPath.curves,a.push(c),o.set(l,c)}for(let l of r){if(l.exclude||l.role!=="hole")continue;let c=o.get(l.container);if(!c)continue;let h=new Zi;h.curves=l.subPath.curves,c.holes.push(h)}return a}};function cu(i,t,e,n){let s=c0(n);switch(e){case $h:return i*t;case jh:return i*t/s.components*s.byteLength;case Ol:return i*t/s.components*s.byteLength;case zs:return i*t*2/s.components*s.byteLength;case Bl:return i*t*2/s.components*s.byteLength;case Kh:return i*t*3/s.components*s.byteLength;case Oi:return i*t*4/s.components*s.byteLength;case zl:return i*t*4/s.components*s.byteLength;case Va:case Ga:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ha:case Wa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Vl:case Hl:return Math.max(i,16)*Math.max(t,8)/4;case kl:case Gl:return Math.max(i,8)*Math.max(t,8)/2;case Wl:case ql:case Yl:case Zl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Xl:case qa:case Jl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case $l:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Kl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case jl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ql:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case tc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ec:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case nc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ic:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case sc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case rc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ac:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case oc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case lc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case cc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case hc:case uc:case fc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case dc:case pc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Xa:case mc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function c0(i){switch(i){case ei:case Xh:return{byteLength:1,components:1};case zr:case Yh:case hi:return{byteLength:2,components:1};case Ul:case Fl:return{byteLength:2,components:4};case Fi:case Nl:case Mi:return{byteLength:4,components:1};case Zh:case Jh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ae("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Qd(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function u0(i){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,u=h.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,h,f),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let f=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,f);else{u.sort(s);let d=0;for(let p=1;p<u.length;p++){let _=u[d],g=u[p];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++d,u[d]=g)}u.length=d+1;for(let p=0,_=u.length;p<_;p++){let g=u[p];i.bufferSubData(h,g.start*f.BYTES_PER_ELEMENT,f,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var f0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,d0=`#ifdef USE_ALPHAHASH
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
#endif`,p0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,m0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,g0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,x0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_0=`#ifdef USE_AOMAP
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
#endif`,y0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,v0=`#ifdef USE_BATCHING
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
#endif`,M0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,S0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,b0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,T0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,E0=`#ifdef USE_IRIDESCENCE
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
#endif`,w0=`#ifdef USE_BUMPMAP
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
#endif`,A0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,R0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,C0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,P0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,I0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,L0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,D0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,N0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,U0=`#define PI 3.141592653589793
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
} // validated`,F0=`vec3 transformedNormal = objectNormal;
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
#endif`,O0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,B0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,z0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,k0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,V0="gl_FragColor = linearToOutputTexel( gl_FragColor );",G0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,H0=`#ifdef USE_ENVMAP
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
#endif`,W0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,q0=`#ifdef USE_ENVMAP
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
#endif`,X0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Y0=`#ifdef USE_ENVMAP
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
#endif`,Z0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,J0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,K0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,j0=`#ifdef USE_GRADIENTMAP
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
}`,Q0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,tg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,eg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ng=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,ig=`#ifdef USE_ANISOTROPY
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
#endif`,sg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,rg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ag=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,og=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lg=`PhysicalMaterial material;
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
#endif`,cg=`uniform sampler2D dfgLUT;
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
}`,hg=`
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
#endif`,ug=`#if defined( RE_IndirectDiffuse )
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
#endif`,fg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,dg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,pg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,mg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_g=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,yg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,vg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Mg=`#if defined( USE_POINTS_UV )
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
#endif`,Sg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,bg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Tg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Eg=`#if defined( USE_MORPHCOLORS )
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
#endif`,wg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ag=`#ifdef USE_MORPHTARGETS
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
#endif`,Rg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Pg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ig=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ng=`#ifdef USE_NORMALMAP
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
#endif`,Ug=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Fg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Og=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Bg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,zg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,kg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Vg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Gg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Hg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Wg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Xg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Yg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$g=`float getShadowMask() {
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
}`,Kg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,jg=`#ifdef USE_SKINNING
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
#endif`,Qg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,tx=`#ifdef USE_SKINNING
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
#endif`,ex=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,nx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ix=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,rx=`#ifdef USE_TRANSMISSION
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
#endif`,ax=`#ifdef USE_TRANSMISSION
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
#endif`,ox=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ux=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,fx=`uniform sampler2D t2D;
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
}`,dx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,px=`uniform float backgroundBlurriness;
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
}`,mx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xx=`#include <common>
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
}`,_x=`#if DEPTH_PACKING == 3200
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
}`,yx=`#define DISTANCE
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
}`,vx=`#define DISTANCE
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
}`,Mx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Sx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bx=`uniform float scale;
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
}`,Tx=`uniform vec3 diffuse;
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
}`,Ex=`#include <common>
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
}`,wx=`uniform vec3 diffuse;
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
}`,Ax=`#define LAMBERT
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
}`,Rx=`#define LAMBERT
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
}`,Cx=`#define MATCAP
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
}`,Px=`#define MATCAP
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
}`,Ix=`#define NORMAL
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
}`,Lx=`#define NORMAL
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
}`,Dx=`#define PHONG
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
}`,Nx=`#define PHONG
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
}`,Ux=`#define STANDARD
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
}`,Fx=`#define STANDARD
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
}`,Ox=`#define TOON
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
}`,Bx=`#define TOON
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
}`,zx=`uniform float size;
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
}`,kx=`uniform vec3 diffuse;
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
}`,Vx=`#include <common>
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
}`,Gx=`uniform vec3 color;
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
}`,Hx=`uniform float rotation;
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
}`,Wx=`uniform vec3 diffuse;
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
}`,Me={alphahash_fragment:f0,alphahash_pars_fragment:d0,alphamap_fragment:p0,alphamap_pars_fragment:m0,alphatest_fragment:g0,alphatest_pars_fragment:x0,aomap_fragment:_0,aomap_pars_fragment:y0,batching_pars_vertex:v0,batching_vertex:M0,begin_vertex:S0,beginnormal_vertex:b0,bsdfs:T0,iridescence_fragment:E0,bumpmap_pars_fragment:w0,clipping_planes_fragment:A0,clipping_planes_pars_fragment:R0,clipping_planes_pars_vertex:C0,clipping_planes_vertex:P0,color_fragment:I0,color_pars_fragment:L0,color_pars_vertex:D0,color_vertex:N0,common:U0,defaultnormal_vertex:F0,displacementmap_pars_vertex:O0,displacementmap_vertex:B0,emissivemap_fragment:z0,emissivemap_pars_fragment:k0,colorspace_fragment:V0,colorspace_pars_fragment:G0,envmap_fragment:H0,envmap_common_pars_fragment:W0,envmap_pars_fragment:q0,envmap_pars_vertex:X0,envmap_physical_pars_fragment:ig,envmap_vertex:Y0,fog_vertex:Z0,fog_pars_vertex:J0,fog_fragment:$0,fog_pars_fragment:K0,gradientmap_pars_fragment:j0,lightmap_pars_fragment:Q0,lights_lambert_fragment:tg,lights_lambert_pars_fragment:eg,lights_pars_begin:ng,lights_toon_fragment:sg,lights_toon_pars_fragment:rg,lights_phong_fragment:ag,lights_phong_pars_fragment:og,lights_physical_fragment:lg,lights_physical_pars_fragment:cg,lights_fragment_begin:hg,lights_fragment_maps:ug,lights_fragment_end:fg,lightprobes_pars_fragment:dg,logdepthbuf_fragment:pg,logdepthbuf_pars_fragment:mg,logdepthbuf_pars_vertex:gg,logdepthbuf_vertex:xg,map_fragment:_g,map_pars_fragment:yg,map_particle_fragment:vg,map_particle_pars_fragment:Mg,metalnessmap_fragment:Sg,metalnessmap_pars_fragment:bg,morphinstance_vertex:Tg,morphcolor_vertex:Eg,morphnormal_vertex:wg,morphtarget_pars_vertex:Ag,morphtarget_vertex:Rg,normal_fragment_begin:Cg,normal_fragment_maps:Pg,normal_pars_fragment:Ig,normal_pars_vertex:Lg,normal_vertex:Dg,normalmap_pars_fragment:Ng,clearcoat_normal_fragment_begin:Ug,clearcoat_normal_fragment_maps:Fg,clearcoat_pars_fragment:Og,iridescence_pars_fragment:Bg,opaque_fragment:zg,packing:kg,premultiplied_alpha_fragment:Vg,project_vertex:Gg,dithering_fragment:Hg,dithering_pars_fragment:Wg,roughnessmap_fragment:qg,roughnessmap_pars_fragment:Xg,shadowmap_pars_fragment:Yg,shadowmap_pars_vertex:Zg,shadowmap_vertex:Jg,shadowmask_pars_fragment:$g,skinbase_vertex:Kg,skinning_pars_vertex:jg,skinning_vertex:Qg,skinnormal_vertex:tx,specularmap_fragment:ex,specularmap_pars_fragment:nx,tonemapping_fragment:ix,tonemapping_pars_fragment:sx,transmission_fragment:rx,transmission_pars_fragment:ax,uv_pars_fragment:ox,uv_pars_vertex:lx,uv_vertex:cx,worldpos_vertex:hx,background_vert:ux,background_frag:fx,backgroundCube_vert:dx,backgroundCube_frag:px,cube_vert:mx,cube_frag:gx,depth_vert:xx,depth_frag:_x,distance_vert:yx,distance_frag:vx,equirect_vert:Mx,equirect_frag:Sx,linedashed_vert:bx,linedashed_frag:Tx,meshbasic_vert:Ex,meshbasic_frag:wx,meshlambert_vert:Ax,meshlambert_frag:Rx,meshmatcap_vert:Cx,meshmatcap_frag:Px,meshnormal_vert:Ix,meshnormal_frag:Lx,meshphong_vert:Dx,meshphong_frag:Nx,meshphysical_vert:Ux,meshphysical_frag:Fx,meshtoon_vert:Ox,meshtoon_frag:Bx,points_vert:zx,points_frag:kx,shadow_vert:Vx,shadow_frag:Gx,sprite_vert:Hx,sprite_frag:Wx},Ja=class extends Fn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new xa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Yi(5,5,5),r=new Je({name:"CubemapFromEquirect",uniforms:ir(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:$n,blending:tr});r.uniforms.tEquirect.value=e;let a=new Ze(s,r),o=e.minFilter;return e.minFilter===Ui&&(e.minFilter=Cn),new Fr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},vc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Fr(1,10,null),this._boxMesh=new Ze(new Yi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===ms||t.mapping===Bs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Dd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ld(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Dd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ld(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Mc(i,t,e){return new Ja(i,{minFilter:Ui,generateMipmaps:t,type:hi,colorSpace:la,depthBuffer:e})}function Wr(i,t,e){return new Je({name:i,uniforms:t,vertexShader:Me.cube_vert,fragmentShader:e,side:$n,blending:tr,depthTest:!1,depthWrite:!1})}function Ld(i){return Wr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Dd(i){return Wr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var qx=256,Nd=256,Xx=512,xu=class{constructor(t){this._cubeMapGenerator=new vc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(xc(6/r),16),qx),o=Math.min(2*a,Nd),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Mc(a,!1,!1),n.texture.minFilter=Cn);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Yx());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===ms||t.mapping===Bs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(xc(s),Nd),Xx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Mc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Yx(){return Wr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Gt={common:{diffuse:{value:new oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ee}},envmap:{envMap:{value:null},envMapRotation:{value:new ee},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ee},normalScale:{value:new Tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new oe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0},uvTransform:{value:new ee}},sprite:{diffuse:{value:new oe(16777215)},opacity:{value:1},center:{value:new Tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}}},ji={basic:{uniforms:Hn([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.fog]),vertexShader:Me.meshbasic_vert,fragmentShader:Me.meshbasic_frag},lambert:{uniforms:Hn([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,Gt.lights,{emissive:{value:new oe(0)},envMapIntensity:{value:1}}]),vertexShader:Me.meshlambert_vert,fragmentShader:Me.meshlambert_frag},phong:{uniforms:Hn([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,Gt.lights,{emissive:{value:new oe(0)},specular:{value:new oe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Me.meshphong_vert,fragmentShader:Me.meshphong_frag},standard:{uniforms:Hn([Gt.common,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.roughnessmap,Gt.metalnessmap,Gt.fog,Gt.lights,{emissive:{value:new oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Me.meshphysical_vert,fragmentShader:Me.meshphysical_frag},toon:{uniforms:Hn([Gt.common,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.gradientmap,Gt.fog,Gt.lights,{emissive:{value:new oe(0)}}]),vertexShader:Me.meshtoon_vert,fragmentShader:Me.meshtoon_frag},matcap:{uniforms:Hn([Gt.common,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,{matcap:{value:null}}]),vertexShader:Me.meshmatcap_vert,fragmentShader:Me.meshmatcap_frag},points:{uniforms:Hn([Gt.points,Gt.fog]),vertexShader:Me.points_vert,fragmentShader:Me.points_frag},dashed:{uniforms:Hn([Gt.common,Gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Me.linedashed_vert,fragmentShader:Me.linedashed_frag},depth:{uniforms:Hn([Gt.common,Gt.displacementmap]),vertexShader:Me.depth_vert,fragmentShader:Me.depth_frag},normal:{uniforms:Hn([Gt.common,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,{opacity:{value:1}}]),vertexShader:Me.meshnormal_vert,fragmentShader:Me.meshnormal_frag},sprite:{uniforms:Hn([Gt.sprite,Gt.fog]),vertexShader:Me.sprite_vert,fragmentShader:Me.sprite_frag},background:{uniforms:{uvTransform:{value:new ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Me.background_vert,fragmentShader:Me.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ee}},vertexShader:Me.backgroundCube_vert,fragmentShader:Me.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Me.cube_vert,fragmentShader:Me.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Me.equirect_vert,fragmentShader:Me.equirect_frag},distance:{uniforms:Hn([Gt.common,Gt.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Me.distance_vert,fragmentShader:Me.distance_frag},shadow:{uniforms:Hn([Gt.lights,Gt.fog,{color:{value:new oe(0)},opacity:{value:1}}]),vertexShader:Me.shadow_vert,fragmentShader:Me.shadow_frag}};ji.physical={uniforms:Hn([ji.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ee},clearcoatNormalScale:{value:new Tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ee},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ee},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ee},sheen:{value:0},sheenColor:{value:new oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ee},transmissionSamplerSize:{value:new Tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ee},attenuationDistance:{value:0},attenuationColor:{value:new oe(0)},specularColor:{value:new oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ee},anisotropyVector:{value:new Tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ee}}]),vertexShader:Me.meshphysical_vert,fragmentShader:Me.meshphysical_frag};var _c={r:0,b:0,g:0},Zx=new Ue,tp=new ee;tp.set(-1,0,0,0,1,0,0,0,1);function Jx(i,t,e,n,s,r){let a=new oe(0),o=s===!0?0:1,l,c,h=null,f=0,u=null,d=new WeakMap,p=null;function _(R){let T=R.isScene===!0?R.background:null;if(T&&T.isTexture){let x=T.mapping;(x===ms||x===Bs||x===za||x===ka)&&R.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=g(R):T=t.get(T)}return T}function g(R){let T=R.background,x=d.get(R);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(R,x));let S=R.backgroundBlurriness;if(x.texture!==T||x.version!==T.pmremVersion||x.blurriness!==S){let D=T.image;if(!(D&&(T.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;p===null&&(p=new xu(i)),x.renderTarget=p.fromTexture(T,S,x.renderTarget),x.texture!==T&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),T.addEventListener("dispose",x.onTextureDispose),x.texture=T),x.version=T.pmremVersion,x.blurriness=S}return x.renderTarget.texture}function m(R){let T=!1,x=_(R);x===null?E(a,o):x&&x.isColor&&(E(x,1),T=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||T)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function b(R,T){let x=_(T);x&&x.isCubeTexture?(c===void 0&&(c=new Ze(new Yi(1,1,1),new Je({name:"BackgroundCubeMaterial",uniforms:ir(ji.backgroundCube.uniforms),vertexShader:ji.backgroundCube.vertexShader,fragmentShader:ji.backgroundCube.fragmentShader,side:$n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,D,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Zx.makeRotationFromEuler(T.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(tp),c.material.toneMapped=Ae.getTransfer(x.colorSpace)!==Ne,(h!==x||f!==x.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,f=x.version,u=i.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Ze(new vi(2,2),new Je({name:"BackgroundMaterial",uniforms:ir(ji.background.uniforms),vertexShader:ji.background.vertexShader,fragmentShader:ji.background.fragmentShader,side:Os,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=Ae.getTransfer(x.colorSpace)!==Ne,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||f!==x.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,f=x.version,u=i.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null))}function E(R,T){R.getRGB(_c,au(i)),e.buffers.color.setClear(_c.r,_c.g,_c.b,T,r)}function v(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(R,T=1){a.set(R),o=T,E(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(R){o=R,E(a,o)},render:m,addToRenderList:b,dispose:v}}function $x(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(F,q,I,Y,W){let Q=!1,J=f(F,Y,I,q);r!==J&&(r=J,c(r.object)),Q=d(F,Y,I,W),Q&&p(F,Y,I,W),W!==null&&t.update(W,i.ELEMENT_ARRAY_BUFFER),(Q||a)&&(a=!1,v(F,q,I,Y),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function l(){return i.createVertexArray()}function c(F){return i.bindVertexArray(F)}function h(F){return i.deleteVertexArray(F)}function f(F,q,I,Y){let W=Y.wireframe===!0,Q=n[q.id];Q===void 0&&(Q={},n[q.id]=Q);let J=F.isInstancedMesh===!0?F.id:0,X=Q[J];X===void 0&&(X={},Q[J]=X);let O=X[I.id];O===void 0&&(O={},X[I.id]=O);let rt=O[W];return rt===void 0&&(rt=u(l()),O[W]=rt),rt}function u(F){let q=[],I=[],Y=[];for(let W=0;W<e;W++)q[W]=0,I[W]=0,Y[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:q,enabledAttributes:I,attributeDivisors:Y,object:F,attributes:{},index:null}}function d(F,q,I,Y){let W=r.attributes,Q=q.attributes,J=0,X=I.getAttributes();for(let O in X)if(X[O].location>=0){let yt=W[O],Lt=Q[O];if(Lt===void 0&&(O==="instanceMatrix"&&F.instanceMatrix&&(Lt=F.instanceMatrix),O==="instanceColor"&&F.instanceColor&&(Lt=F.instanceColor)),yt===void 0||yt.attribute!==Lt||Lt&&yt.data!==Lt.data)return!0;J++}return r.attributesNum!==J||r.index!==Y}function p(F,q,I,Y){let W={},Q=q.attributes,J=0,X=I.getAttributes();for(let O in X)if(X[O].location>=0){let yt=Q[O];yt===void 0&&(O==="instanceMatrix"&&F.instanceMatrix&&(yt=F.instanceMatrix),O==="instanceColor"&&F.instanceColor&&(yt=F.instanceColor));let Lt={};Lt.attribute=yt,yt&&yt.data&&(Lt.data=yt.data),W[O]=Lt,J++}r.attributes=W,r.attributesNum=J,r.index=Y}function _(){let F=r.newAttributes;for(let q=0,I=F.length;q<I;q++)F[q]=0}function g(F){m(F,0)}function m(F,q){let I=r.newAttributes,Y=r.enabledAttributes,W=r.attributeDivisors;I[F]=1,Y[F]===0&&(i.enableVertexAttribArray(F),Y[F]=1),W[F]!==q&&(i.vertexAttribDivisor(F,q),W[F]=q)}function b(){let F=r.newAttributes,q=r.enabledAttributes;for(let I=0,Y=q.length;I<Y;I++)q[I]!==F[I]&&(i.disableVertexAttribArray(I),q[I]=0)}function E(F,q,I,Y,W,Q,J){J===!0?i.vertexAttribIPointer(F,q,I,W,Q):i.vertexAttribPointer(F,q,I,Y,W,Q)}function v(F,q,I,Y){_();let W=Y.attributes,Q=I.getAttributes(),J=q.defaultAttributeValues;for(let X in Q){let O=Q[X];if(O.location>=0){let rt=W[X];if(rt===void 0&&(X==="instanceMatrix"&&F.instanceMatrix&&(rt=F.instanceMatrix),X==="instanceColor"&&F.instanceColor&&(rt=F.instanceColor)),rt!==void 0){let yt=rt.normalized,Lt=rt.itemSize,ne=t.get(rt);if(ne===void 0)continue;let ot=ne.buffer,Et=ne.type,Ht=ne.bytesPerElement,Zt=Et===i.INT||Et===i.UNSIGNED_INT||rt.gpuType===Nl;if(rt.isInterleavedBufferAttribute){let w=rt.data,U=w.isInterleavedBuffer===!0?w.stride:w.itemSize,L=rt.offset;if(w.isInstancedInterleavedBuffer||w.isInstancedBufferAttribute){for(let k=0;k<O.locationSize;k++)m(O.location+k,w.meshPerAttribute);F.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=w.meshPerAttribute*w.count)}else for(let k=0;k<O.locationSize;k++)g(O.location+k);i.bindBuffer(i.ARRAY_BUFFER,ot);for(let k=0;k<O.locationSize;k++)E(O.location+k,Lt/O.locationSize,Et,yt,U*Ht,(L+Lt/O.locationSize*k)*Ht,Zt)}else{if(rt.isInstancedBufferAttribute){for(let w=0;w<O.locationSize;w++)m(O.location+w,rt.meshPerAttribute);F.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let w=0;w<O.locationSize;w++)g(O.location+w);i.bindBuffer(i.ARRAY_BUFFER,ot);for(let w=0;w<O.locationSize;w++)E(O.location+w,Lt/O.locationSize,Et,yt,Lt*Ht,Lt/O.locationSize*w*Ht,Zt)}}else if(J!==void 0){let yt=J[X];if(yt!==void 0)switch(yt.length){case 2:i.vertexAttrib2fv(O.location,yt);break;case 3:i.vertexAttrib3fv(O.location,yt);break;case 4:i.vertexAttrib4fv(O.location,yt);break;default:i.vertexAttrib1fv(O.location,yt)}}}}b()}function R(){D();for(let F in n){let q=n[F];for(let I in q){let Y=q[I];for(let W in Y){let Q=Y[W];for(let J in Q)h(Q[J].object),delete Q[J];delete Y[W]}}delete n[F]}}function T(F){if(n[F.id]===void 0)return;let q=n[F.id];for(let I in q){let Y=q[I];for(let W in Y){let Q=Y[W];for(let J in Q)h(Q[J].object),delete Q[J];delete Y[W]}}delete n[F.id]}function x(F){for(let q in n){let I=n[q];for(let Y in I){let W=I[Y];if(W[F.id]===void 0)continue;let Q=W[F.id];for(let J in Q)h(Q[J].object),delete Q[J];delete W[F.id]}}}function S(F){for(let q in n){let I=n[q],Y=F.isInstancedMesh===!0?F.id:0,W=I[Y];if(W!==void 0){for(let Q in W){let J=W[Q];for(let X in J)h(J[X].object),delete J[X];delete W[Q]}delete I[Y],Object.keys(I).length===0&&delete n[q]}}}function D(){P(),a=!0,r!==s&&(r=s,c(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:P,dispose:R,releaseStatesOfGeometry:T,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:g,disableUnusedAttributes:b}}function Kx(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function jx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Oi&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let S=x===hi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==ei&&x!==Mi&&!S&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(ae("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&ae("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&ae("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:b,maxVaryings:E,maxFragmentUniforms:v,maxSamples:R,samples:T}}function Qx(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Ii,o=new ee,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let p=f.clippingPlanes,_=f.clipIntersection,g=f.clipShadows,m=i.get(f);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{let b=r?0:n,E=b*4,v=m.clippingState||null;l.value=v,v=h(p,u,E,d);for(let R=0;R!==E;++R)v[R]=e[R];m.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,d,p){let _=f!==null?f.length:0,g=null;if(_!==0){if(g=l.value,p!==!0||g===null){let m=d+_*4,b=u.matrixWorldInverse;o.getNormalMatrix(b),(g===null||g.length<m)&&(g=new Float32Array(m));for(let E=0,v=d;E!==_;++E,v+=4)a.copy(f[E]).applyMatrix4(b,o),a.normal.toArray(g,v),g[v+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}var Ud=256,t_=3,e_=20,ep=256,np=16,n_=3,i_=new G,s_=new oe,Hr=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new vc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=i_}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(s_));let g=new Fr(n,s,h);return g.position.copy(o),g.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=p,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Ud,xc(t))}_fromTexture(t,e){t.mapping===ms||t.mapping===Bs?this._setSize(t.image.length===0?Ud:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Mc(t,!1,!1),n=Math.log2(t)-t_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Mc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=r_(),this._integrationMaterial=a_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/np);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-n_)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(ep*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=o_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function r_(){return Wr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ep}u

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
	`)}function a_(){return Wr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:np}},`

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
	`)}function o_(){return Wr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${e_}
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
	`)}function l_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===za||d===ka)if(t.has(u)){let p=t.get(u).texture;return o(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let _=new Ja(p.height);return _.fromEquirectangularTexture(i,u),t.set(u,_),u.addEventListener("dispose",c),o(_.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,p=d===za||d===ka,_=d===ms||d===Bs;if(p||_){let g=e.get(u),m=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new Hr(i)),g=p?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{let b=u.image;return p&&b&&b.height>0||_&&b&&l(b)?(n===null&&(n=new Hr(i)),g=p?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function o(u,d){return d===za?u.mapping=ms:d===ka&&(u.mapping=Bs),u}function l(u){let d=0,p=6;for(let _=0;_<p;_++)u[_]!==void 0&&d++;return d===p}function c(u){let d=u.target;d.removeEventListener("dispose",c);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function c_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&yi("WebGLRenderer: "+n+" extension not supported."),s}}}function h_(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let _=r.get(p);_&&(t.remove(_),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function h(p){let _=p.attributes;for(let g in _)t.update(_[g],i.ARRAY_BUFFER)}function f(p){let _=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let b=_!==null?_.count:g.count-1,E=g.count>=65535?pa:da,v=new E(Math.ceil(b/3)*6,1),R=v.array;if(_!==null){let x=_.array;m=_.version;for(let S=0,D=0;S<b;S+=3){let P=x[S+0],F=x[S+1],q=x[S+2];R[D++]=P,R[D++]=F,R[D++]=F,R[D++]=q,R[D++]=q,R[D++]=P}}else{m=g.version;for(let x=0,S=0;x<b;x+=3){let D=x+0,P=x+1,F=x+2;R[S++]=D,R[S++]=P,R[S++]=P,R[S++]=F,R[S++]=F,R[S++]=D}}v.version=m;let T=r.get(p);T&&t.remove(T),r.set(p,v)}function u(p){let _=r.get(p);if(_){let g=p.index;g!==null&&_.version<g.version&&f(p)}else f(p);return r.get(p)}function d(){for(let p in s){let _=s[p].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function u_(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*a),e.update(u,n,1)}function c(f,u,d){d!==0&&(i.drawElementsInstanced(n,u,r,f*a,d),e.update(u,n,d))}function h(f,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,d);let _=0;for(let g=0;g<d;g++)_+=u[g];e.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function f_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:ce("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function d_(i,t,e){let n=new WeakMap,s=new Ye;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let D=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",D)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],E=0;d===!0&&(E=1),p===!0&&(E=2),_===!0&&(E=3);let v=o.attributes.position.count*E,R=1;v>t.maxTextureSize&&(R=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let T=new Float32Array(v*R*4*f),x=new ua(T,v,R,f);x.type=Mi,x.needsUpdate=!0;let S=E*4;for(let P=0;P<f;P++){let F=g[P],q=m[P],I=b[P],Y=v*R*4*P;for(let W=0;W<F.count;W++){let Q=W*S;d===!0&&(s.fromBufferAttribute(F,W),T[Y+Q+0]=s.x,T[Y+Q+1]=s.y,T[Y+Q+2]=s.z,T[Y+Q+3]=0),p===!0&&(s.fromBufferAttribute(q,W),T[Y+Q+4]=s.x,T[Y+Q+5]=s.y,T[Y+Q+6]=s.z,T[Y+Q+7]=0),_===!0&&(s.fromBufferAttribute(I,W),T[Y+Q+8]=s.x,T[Y+Q+9]=s.y,T[Y+Q+10]=s.z,T[Y+Q+11]=I.itemSize===4?s.w:1)}}u={count:f,texture:x,size:new Tt(v,R)},n.set(o,u),o.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function p_(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var m_={[Bh]:"LINEAR_TONE_MAPPING",[zh]:"REINHARD_TONE_MAPPING",[kh]:"CINEON_TONE_MAPPING",[Vh]:"ACES_FILMIC_TONE_MAPPING",[Hh]:"AGX_TONE_MAPPING",[Ba]:"NEUTRAL_TONE_MAPPING",[Gh]:"CUSTOM_TONE_MAPPING"};function g_(i,t,e,n,s,r){let a=new Fn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new sn;h.setAttribute("position",new De([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new De([0,2,0,0,2,0],2));let f=new dl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Ze(h,f),d=new Qs(-1,1,1,-1,0,1),p=null,_=null,g=!1,m,b=null,E=[],v=!1,R=performance.now();this.setSize=function(T,x){a.setSize(T,x),o!==null&&o.setSize(T,x),l!==null&&l.setSize(T,x);for(let S=0;S<E.length;S++){let D=E[S];D.setSize&&D.setSize(T,x)}},this.setEffects=function(T){E=T,v=E.length>0&&E[0].isRenderPass===!0;let x=a.width,S=a.height;E.length>0&&o===null&&(o=new Fn(x,S,{type:hi,depthBuffer:!1,stencilBuffer:!1}),l=new Fn(x,S,{type:hi,depthBuffer:!1,stencilBuffer:!1}));let D=s===!0&&E.some(P=>P.needsDepthTexture===!0);D!==(a.depthTexture!==null)&&(D===!0&&c===null&&(c=new fs(x,S),r===!0&&(c.format=$i,c.type=nr)),a.dispose(),a.depthTexture=D?c:null,a.resolveDepthBuffer=D,a.storeMultisampledDepthBuffer=D);for(let P=0;P<E.length;P++){let F=E[P];F.setSize&&F.setSize(x,S),D&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(c)}},this.begin=function(T,x){if(g||T.toneMapping===Ji&&E.length===0)return!1;if(b=x,x!==null){let S=x.width,D=x.height;(a.width!==S||a.height!==D)&&this.setSize(S,D)}return v===!1&&T.setRenderTarget(a),m=T.toneMapping,T.toneMapping=Ji,!0},this.hasRenderPass=function(){return v},this.end=function(T){T.toneMapping=m,g=!0;let x=performance.now(),S=(x-R)/1e3;R=x;let D=a,P=o;for(let F=0;F<E.length;F++){let q=E[F];q.enabled!==!1&&(q.render(T,P,D,S),q.needsSwap!==!1&&(D=P,P=P===o?l:o))}if(p!==T.outputColorSpace||_!==T.toneMapping){p=T.outputColorSpace,_=T.toneMapping,f.defines={},Ae.getTransfer(p)===Ne&&(f.defines.SRGB_TRANSFER="");let F=m_[_];F&&(f.defines[F]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=D.texture,T.setRenderTarget(b),T.render(u,d),b=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var ip=new Bn,sp=new fs(1,1),rp=new ya(1),ap=new ua,op=new nl,lp=new xa,Fd=[],Od=[],Bd=new Float32Array(16),zd=new Float32Array(9),kd=new Float32Array(4);function qr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Fd[s];if(r===void 0&&(r=new Float32Array(s),Fd[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Pn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function In(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function bc(i,t){let e=Od[t];e===void 0&&(e=new Int32Array(t),Od[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function x_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function __(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pn(e,t))return;i.uniform2fv(this.addr,t),In(e,t)}}function y_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Pn(e,t))return;i.uniform3fv(this.addr,t),In(e,t)}}function v_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pn(e,t))return;i.uniform4fv(this.addr,t),In(e,t)}}function M_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Pn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),In(e,t)}else{if(Pn(e,n))return;kd.set(n),i.uniformMatrix2fv(this.addr,!1,kd),In(e,n)}}function S_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Pn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),In(e,t)}else{if(Pn(e,n))return;zd.set(n),i.uniformMatrix3fv(this.addr,!1,zd),In(e,n)}}function b_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Pn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),In(e,t)}else{if(Pn(e,n))return;Bd.set(n),i.uniformMatrix4fv(this.addr,!1,Bd),In(e,n)}}function T_(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function E_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pn(e,t))return;i.uniform2iv(this.addr,t),In(e,t)}}function w_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pn(e,t))return;i.uniform3iv(this.addr,t),In(e,t)}}function A_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pn(e,t))return;i.uniform4iv(this.addr,t),In(e,t)}}function R_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function C_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pn(e,t))return;i.uniform2uiv(this.addr,t),In(e,t)}}function P_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pn(e,t))return;i.uniform3uiv(this.addr,t),In(e,t)}}function I_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pn(e,t))return;i.uniform4uiv(this.addr,t),In(e,t)}}function Tc(i){return i.version===0&&(i.compareFunction=eu,i.needsUpdate=!0),i}function L_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Tc(sp):r=ip,e.setTexture2D(t||r,s)}function D_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||op,s)}function N_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Tc(rp):r=lp,e.setTextureCube(t||r,s)}function U_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||ap,s)}function F_(i){switch(i){case 5126:return x_;case 35664:return __;case 35665:return y_;case 35666:return v_;case 35674:return M_;case 35675:return S_;case 35676:return b_;case 5124:case 35670:return T_;case 35667:case 35671:return E_;case 35668:case 35672:return w_;case 35669:case 35673:return A_;case 5125:return R_;case 36294:return C_;case 36295:return P_;case 36296:return I_;case 35678:case 36198:case 36298:case 36306:case 35682:return L_;case 35679:case 36299:case 36307:return D_;case 35680:case 36300:case 36308:case 36293:return N_;case 36289:case 36303:case 36311:case 36292:return U_}}function O_(i,t){i.uniform1fv(this.addr,t)}function B_(i,t){let e=qr(t,this.size,2);i.uniform2fv(this.addr,e)}function z_(i,t){let e=qr(t,this.size,3);i.uniform3fv(this.addr,e)}function k_(i,t){let e=qr(t,this.size,4);i.uniform4fv(this.addr,e)}function V_(i,t){let e=qr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function G_(i,t){let e=qr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function H_(i,t){let e=qr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function W_(i,t){i.uniform1iv(this.addr,t)}function q_(i,t){i.uniform2iv(this.addr,t)}function X_(i,t){i.uniform3iv(this.addr,t)}function Y_(i,t){i.uniform4iv(this.addr,t)}function Z_(i,t){i.uniform1uiv(this.addr,t)}function J_(i,t){i.uniform2uiv(this.addr,t)}function $_(i,t){i.uniform3uiv(this.addr,t)}function K_(i,t){i.uniform4uiv(this.addr,t)}function j_(i,t,e){let n=this.cache,s=t.length,r=bc(e,s);Pn(n,r)||(i.uniform1iv(this.addr,r),In(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Tc(sp):a=ip;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Q_(i,t,e){let n=this.cache,s=t.length,r=bc(e,s);Pn(n,r)||(i.uniform1iv(this.addr,r),In(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||op,r[a])}function ty(i,t,e){let n=this.cache,s=t.length,r=bc(e,s);Pn(n,r)||(i.uniform1iv(this.addr,r),In(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Tc(rp):a=lp;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function ey(i,t,e){let n=this.cache,s=t.length,r=bc(e,s);Pn(n,r)||(i.uniform1iv(this.addr,r),In(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||ap,r[a])}function ny(i){switch(i){case 5126:return O_;case 35664:return B_;case 35665:return z_;case 35666:return k_;case 35674:return V_;case 35675:return G_;case 35676:return H_;case 5124:case 35670:return W_;case 35667:case 35671:return q_;case 35668:case 35672:return X_;case 35669:case 35673:return Y_;case 5125:return Z_;case 36294:return J_;case 36295:return $_;case 36296:return K_;case 35678:case 36198:case 36298:case 36306:case 35682:return j_;case 35679:case 36299:case 36307:return Q_;case 35680:case 36300:case 36308:case 36293:return ty;case 36289:case 36303:case 36311:case 36292:return ey}}var _u=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=F_(e.type)}},yu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ny(e.type)}},vu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},mu=/(\w+)(\])?(\[|\.)?/g;function Vd(i,t){i.seq.push(t),i.map[t.id]=t}function iy(i,t,e){let n=i.name,s=n.length;for(mu.lastIndex=0;;){let r=mu.exec(n),a=mu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Vd(e,c===void 0?new _u(o,i,t):new yu(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new vu(o),Vd(e,f)),e=f}}}var Gr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);iy(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Gd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var sy=37297,ry=0;function ay(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Hd=new ee;function oy(i){Ae._getMatrix(Hd,Ae.workingColorSpace,i);let t=`mat3( ${Hd.elements.map(e=>e.toFixed(4))} )`;switch(Ae.getTransfer(i)){case ca:return[t,"LinearTransferOETF"];case Ne:return[t,"sRGBTransferOETF"];default:return ae("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Wd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+ay(i.getShaderSource(t),o)}else return r}function ly(i,t){let e=oy(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var cy={[Bh]:"Linear",[zh]:"Reinhard",[kh]:"Cineon",[Vh]:"ACESFilmic",[Hh]:"AgX",[Ba]:"Neutral",[Gh]:"Custom"};function hy(i,t){let e=cy[t];return e===void 0?(ae("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var yc=new G;function uy(){Ae.getLuminanceCoefficients(yc);let i=yc.x.toFixed(4),t=yc.y.toFixed(4),e=yc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function fy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Za).join(`
`)}function dy(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function py(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Za(i){return i!==""}function qd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Xd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var my=/^[ \t]*#include +<([\w\d./]+)>/gm;function Mu(i){return i.replace(my,gy)}function gy(i,t){let e=Me[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Mu(e)}var xy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yd(i){return i.replace(xy,_y)}function _y(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Zd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var yy={[Oa]:"SHADOWMAP_TYPE_PCF",[Or]:"SHADOWMAP_TYPE_VSM"};function vy(i){return yy[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var My={[Bs]:"ENVMAP_MODE_REFRACTION"};function Sy(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":My[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var by={[Oh]:"ENVMAP_BLENDING_MULTIPLY",[ld]:"ENVMAP_BLENDING_MIX",[cd]:"ENVMAP_BLENDING_ADD"};function Ty(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":by[i.combine]||"ENVMAP_BLENDING_NONE"}function Ey(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=vy(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Sy(e),f=Ty(e),u=fy(e),d=dy(r),p=s.createProgram(),_,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Za).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Za).join(`
`),g.length>0&&(g+=`
`)):(_=[Zd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Za).join(`
`),g=[Zd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ji?"#define TONE_MAPPING":"",e.toneMapping!==Ji?Me.tonemapping_pars_fragment:"",e.toneMapping!==Ji?hy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Me.colorspace_pars_fragment,ly("linearToOutputTexel",e.outputColorSpace),uy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Za).join(`
`)),a=Mu(a),a=qd(a,e),a=Xd(a,e),o=Mu(o),o=qd(o,e),o=Xd(o,e),a=Yd(a),o=Yd(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",e.glslVersion===nu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===nu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let b=m+_+a,E=m+g+o,v=Gd(s,s.VERTEX_SHADER,b),R=Gd(s,s.FRAGMENT_SHADER,E);s.attachShader(p,v),s.attachShader(p,R),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function T(P){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(p)||"",q=s.getShaderInfoLog(v)||"",I=s.getShaderInfoLog(R)||"",Y=F.trim(),W=q.trim(),Q=I.trim(),J=!0,X=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(J=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,v,R);else{let O=Wd(s,v,"vertex"),rt=Wd(s,R,"fragment");ce("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+Y+`
`+O+`
`+rt)}else Y!==""?ae("WebGLProgram: Program Info Log:",Y):(W===""||Q==="")&&(X=!1);X&&(P.diagnostics={runnable:J,programLog:Y,vertexShader:{log:W,prefix:_},fragmentShader:{log:Q,prefix:g}})}s.deleteShader(v),s.deleteShader(R),x=new Gr(s,p),S=py(s,p)}let x;this.getUniforms=function(){return x===void 0&&T(this),x};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let D=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(p,sy)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ry++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=v,this.fragmentShader=R,this}var wy=0,Su=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new bu(t),e.set(t,n)),n}},bu=class{constructor(t){this.id=wy++,this.code=t,this.usedTimes=0}};function Ay(i){return i===zs||i===qa||i===Xa}function Ry(i,t,e,n,s,r){let a=new Rr,o=new Su,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,S,D,P,F,q){let I=P.fog,Y=F.geometry,W=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?P.environment:null,Q=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,J=t.get(x.envMap||W,Q),X=u[x.type],O=n.precision;x.precision!==null&&(O=n.getMaxPrecision(x.precision),O!==x.precision&&ae("WebGLProgram.getParameters:",x.precision,"not supported, using",O,"instead."));let rt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,yt=rt!==void 0?rt.length:0,Lt=0;Y.morphAttributes.position!==void 0&&(Lt=1),Y.morphAttributes.normal!==void 0&&(Lt=2),Y.morphAttributes.color!==void 0&&(Lt=3);let ne,ot,Et,Ht;if(X){let Ot=ji[X];ne=Ot.vertexShader,ot=Ot.fragmentShader}else{ne=x.vertexShader,ot=x.fragmentShader;let Ot=o.getVertexShaderStage(x),ge=o.getFragmentShaderStage(x);o.update(x,Ot,ge),Et=Ot.id,Ht=ge.id}let Zt=i.getRenderTarget(),w=i.state.buffers.depth.getReversed(),U=F.isInstancedMesh===!0,L=F.isBatchedMesh===!0,k=!!x.map,gt=!!x.matcap,xt=!!J,j=xt&&J.isPMREMTexture===!0,et=!!x.aoMap,it=!!x.lightMap,ht=!!x.bumpMap&&x.wireframe===!1,ft=!!x.normalMap,_t=!!x.displacementMap,wt=!!x.emissiveMap,H=!!x.metalnessMap,V=!!x.roughnessMap,$=x.anisotropy>0,B=x.clearcoat>0,he=x.diffuseRoughness>0,Vt=x.dispersion>0,me=x.retroreflectivity>0,Mt=x.iridescence>0,we=x.sheen>0,Kt=x.transmission>0,se=$&&!!x.anisotropyMap,A=B&&!!x.clearcoatMap,y=B&&!!x.clearcoatNormalMap,Z=B&&!!x.clearcoatRoughnessMap,at=he&&!!x.diffuseRoughnessMap,dt=Mt&&!!x.iridescenceMap,Ct=Mt&&!!x.iridescenceThicknessMap,Rt=we&&!!x.sheenColorMap,ct=we&&!!x.sheenRoughnessMap,ut=!!x.specularMap,Pt=!!x.specularColorMap,Dt=!!x.specularIntensityMap,N=Kt&&!!x.transmissionMap,lt=Kt&&!!x.thicknessMap,bt=!!x.gradientMap,At=!!x.alphaMap,Nt=x.alphaTest>0,Bt=!!x.alphaHash,ie=!!x.extensions,pt=Ji;x.toneMapped&&(Zt===null||Zt.isXRRenderTarget===!0)&&(pt=i.toneMapping);let zt=j?J.isCompressedCubeTexture?J.image[0].mipmaps:J.mipmaps:null,$t={shaderID:X,shaderType:x.type,shaderName:x.name,vertexShader:ne,fragmentShader:ot,defines:x.defines,customVertexShaderID:Et,customFragmentShaderID:Ht,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:O,batching:L,batchingColor:L&&F._colorsTexture!==null,instancing:U,instancingColor:U&&F.instanceColor!==null,instancingMorph:U&&F.morphTexture!==null,outputColorSpace:Zt===null?i.outputColorSpace:Zt.isXRRenderTarget===!0?Zt.texture.colorSpace:Ae.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:k,matcap:gt,envMap:xt,envMapMode:xt&&J.mapping,envMapPMREM:j,envMapMaxLod:j?zt.length-1:null,envMapSize:j?zt[0].width:null,aoMap:et,lightMap:it,bumpMap:ht,normalMap:ft,displacementMap:_t,emissiveMap:wt,normalMapObjectSpace:ft&&x.normalMapType===fd,normalMapTangentSpace:ft&&x.normalMapType===gc,packedNormalMap:ft&&x.normalMapType===gc&&Ay(x.normalMap.format),metalnessMap:H,roughnessMap:V,anisotropy:$,anisotropyMap:se,clearcoat:B,clearcoatMap:A,clearcoatNormalMap:y,clearcoatRoughnessMap:Z,diffuseRoughness:he,diffuseRoughnessMap:at,dispersion:Vt,retroreflection:me,iridescence:Mt,iridescenceMap:dt,iridescenceThicknessMap:Ct,sheen:we,sheenColorMap:Rt,sheenRoughnessMap:ct,specularMap:ut,specularColorMap:Pt,specularIntensityMap:Dt,transmission:Kt,transmissionMap:N,thicknessMap:lt,gradientMap:bt,opaque:x.transparent===!1&&x.blending===Br&&x.alphaToCoverage===!1,alphaMap:At,alphaTest:Nt,alphaHash:Bt,combine:x.combine,mapUv:k&&d(x.map.channel),aoMapUv:et&&d(x.aoMap.channel),lightMapUv:it&&d(x.lightMap.channel),bumpMapUv:ht&&d(x.bumpMap.channel),normalMapUv:ft&&d(x.normalMap.channel),displacementMapUv:_t&&d(x.displacementMap.channel),emissiveMapUv:wt&&d(x.emissiveMap.channel),metalnessMapUv:H&&d(x.metalnessMap.channel),roughnessMapUv:V&&d(x.roughnessMap.channel),anisotropyMapUv:se&&d(x.anisotropyMap.channel),clearcoatMapUv:A&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:y&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:at&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:dt&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:Ct&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:Rt&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:ct&&d(x.sheenRoughnessMap.channel),specularMapUv:ut&&d(x.specularMap.channel),specularColorMapUv:Pt&&d(x.specularColorMap.channel),specularIntensityMapUv:Dt&&d(x.specularIntensityMap.channel),transmissionMapUv:N&&d(x.transmissionMap.channel),thicknessMapUv:lt&&d(x.thicknessMap.channel),alphaMapUv:At&&d(x.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(ft||$),vertexNormals:!!Y.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!Y.attributes.uv&&(k||At),fog:!!I,useFog:x.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||Y.attributes.normal===void 0&&ft===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:w,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:Y.attributes.position!==void 0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:yt,morphTextureStride:Lt,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:q.filter(Ot=>Ot.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:pt,decodeVideoTexture:k&&x.map.isVideoTexture===!0&&Ae.getTransfer(x.map.colorSpace)===Ne,decodeVideoTextureEmissive:wt&&x.emissiveMap.isVideoTexture===!0&&Ae.getTransfer(x.emissiveMap.colorSpace)===Ne,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Tn,flipSided:x.side===$n,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:ie&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ie&&x.extensions.multiDraw===!0||L)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return $t.vertexUv1s=l.has(1),$t.vertexUv2s=l.has(2),$t.vertexUv3s=l.has(3),l.clear(),$t}function _(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let D in x.defines)S.push(D),S.push(x.defines[D]);return x.isRawShaderMaterial===!1&&(g(S,x),m(S,x)),S.push(x.customProgramCacheKey),S.join()}function g(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function m(x,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function b(x){let S=u[x.type],D;if(S){let P=ji[S];D=Cd.clone(P.uniforms)}else D=x.uniforms;return D}function E(x,S){let D=h.get(S);return D!==void 0?++D.usedTimes:(D=new Ey(i,S,x,s),c.push(D),h.set(S,D)),D}function v(x){if(--x.usedTimes===0){let S=c.indexOf(x);c[S]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function R(x){o.remove(x)}function T(){o.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:b,acquireProgram:E,releaseProgram:v,releaseShaderCache:R,programs:c,dispose:T}}function Cy(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Py(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Jd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function $d(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,p,_,g,m){let b=i[t];return b===void 0?(b={id:u.id,object:u,geometry:d,material:p,materialVariant:a(u),groupOrder:_,renderOrder:u.renderOrder,z:g,group:m},i[t]=b):(b.id=u.id,b.object=u,b.geometry=d,b.material=p,b.materialVariant=a(u),b.groupOrder=_,b.renderOrder=u.renderOrder,b.z=g,b.group=m),t++,b}function l(u,d,p,_,g,m,b){b.reversedDepth===!0&&(g=-g);let E=o(u,d,p,_,g,m);p.transmission>0?n.push(E):p.transparent===!0?s.push(E):e.push(E)}function c(u,d,p,_,g,m){let b=o(u,d,p,_,g,m);p.transmission>0?n.unshift(b):p.transparent===!0?s.unshift(b):e.unshift(b)}function h(u,d){e.length>1&&e.sort(u||Py),n.length>1&&n.sort(d||Jd),s.length>1&&s.sort(d||Jd)}function f(){for(let u=t,d=i.length;u<d;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function Iy(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new $d,i.set(n,[a])):s>=r.length?(a=new $d,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Ly(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new G,color:new oe};break;case"SpotLight":e={position:new G,direction:new G,color:new oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new G,color:new oe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new G,skyColor:new oe,groundColor:new oe};break;case"RectAreaLight":e={color:new oe,position:new G,halfWidth:new G,halfHeight:new G};break}return i[t.id]=e,e}}}function Dy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Ny=0;function Uy(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Fy(i){let t=new Ly,e=Dy(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new G,r=new Ue,a=new Ue;function o(c){let h=0,f=0,u=0,d=0,p=0,_=0,g=0,m=0,b=0,E=0,v=0,R=0,T=0,x=0,S=0,D=0;c.sort(Uy);for(let F=0,q=c.length;F<q;F++){let I=c[F],Y=I.color,W=I.intensity,Q=I.distance,J=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===zs?J=I.shadow.map.texture:J=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=Y.r*W,f+=Y.g*W,u+=Y.b*W;else if(I.isSunLight){let X=t.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let O=I.shadow,rt=e.get(I);rt.shadowIntensity=O.intensity,rt.shadowBias=O.bias,rt.shadowNormalBias=O.normalBias,rt.shadowRadius=O.radius,rt.shadowMapSize.copy(O.mapSize).multiply(O.getFrameExtents()),n.sunShadow[p]=rt,n.sunShadowMap[p]=J;let yt=O.getViewportCount();for(let Lt=0;Lt<yt;Lt++)n.sunShadowMatrix[_+Lt]=O.getMatrix(Lt),n.sunShadowCascade[_+Lt]=O._cascadeData[Lt];_+=yt,p++}n.sun[d]=X,d++}else if(I.isDirectionalLight){let X=t.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let O=I.shadow,rt=e.get(I);rt.shadowIntensity=O.intensity,rt.shadowBias=O.bias,rt.shadowNormalBias=O.normalBias,rt.shadowRadius=O.radius,rt.shadowMapSize=O.mapSize,n.directionalShadow[g]=rt,n.directionalShadowMap[g]=J,n.directionalShadowMatrix[g]=I.shadow.matrix,R++}n.directional[g]=X,g++}else if(I.isSpotLight){let X=t.get(I);X.position.setFromMatrixPosition(I.matrixWorld),X.color.copy(Y).multiplyScalar(W),X.distance=Q,X.coneCos=Math.cos(I.angle),X.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),X.decay=I.decay,n.spot[b]=X;let O=I.shadow;if(I.map&&(n.spotLightMap[S]=I.map,S++,O.updateMatrices(I),I.castShadow&&D++),n.spotLightMatrix[b]=O.matrix,I.castShadow){let rt=e.get(I);rt.shadowIntensity=O.intensity,rt.shadowBias=O.bias,rt.shadowNormalBias=O.normalBias,rt.shadowRadius=O.radius,rt.shadowMapSize=O.mapSize,n.spotShadow[b]=rt,n.spotShadowMap[b]=J,x++}b++}else if(I.isRectAreaLight){let X=t.get(I);X.color.copy(Y).multiplyScalar(W),X.halfWidth.set(I.width*.5,0,0),X.halfHeight.set(0,I.height*.5,0),n.rectArea[E]=X,E++}else if(I.isPointLight){let X=t.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),X.distance=I.distance,X.decay=I.decay,I.castShadow){let O=I.shadow,rt=e.get(I);rt.shadowIntensity=O.intensity,rt.shadowBias=O.bias,rt.shadowNormalBias=O.normalBias,rt.shadowRadius=O.radius,rt.shadowMapSize=O.mapSize,rt.shadowCameraNear=O.camera.near,rt.shadowCameraFar=O.camera.far,n.pointShadow[m]=rt,n.pointShadowMap[m]=J,n.pointShadowMatrix[m]=I.shadow.matrix,T++}n.point[m]=X,m++}else if(I.isHemisphereLight){let X=t.get(I);X.skyColor.copy(I.color).multiplyScalar(W),X.groundColor.copy(I.groundColor).multiplyScalar(W),n.hemi[v]=X,v++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Gt.LTC_FLOAT_1,n.rectAreaLTC2=Gt.LTC_FLOAT_2):(n.rectAreaLTC1=Gt.LTC_HALF_1,n.rectAreaLTC2=Gt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let P=n.hash;(P.sunLength!==d||P.directionalLength!==g||P.pointLength!==m||P.spotLength!==b||P.rectAreaLength!==E||P.hemiLength!==v||P.numSunShadows!==p||P.numDirectionalShadows!==R||P.numPointShadows!==T||P.numSpotShadows!==x||P.numSpotMaps!==S)&&(n.sun.length=d,n.directional.length=g,n.spot.length=b,n.rectArea.length=E,n.point.length=m,n.hemi.length=v,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+S-D,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=D,P.sunLength=d,P.directionalLength=g,P.pointLength=m,P.spotLength=b,P.rectAreaLength=E,P.hemiLength=v,P.numSunShadows=p,P.numDirectionalShadows=R,P.numPointShadows=T,P.numSpotShadows=x,P.numSpotMaps=S,n.version=Ny++)}function l(c,h){let f=0,u=0,d=0,p=0,_=0,g=0,m=h.matrixWorldInverse;for(let b=0,E=c.length;b<E;b++){let v=c[b];if(v.isSunLight){let R=n.sun[f];R.direction.setFromMatrixPosition(v.matrixWorld),R.direction.transformDirection(m),f++}else if(v.isDirectionalLight){let R=n.directional[u];R.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(m),u++}else if(v.isSpotLight){let R=n.spot[p];R.position.setFromMatrixPosition(v.matrixWorld),R.position.applyMatrix4(m),R.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(m),p++}else if(v.isRectAreaLight){let R=n.rectArea[_];R.position.setFromMatrixPosition(v.matrixWorld),R.position.applyMatrix4(m),a.identity(),r.copy(v.matrixWorld),r.premultiply(m),a.extractRotation(r),R.halfWidth.set(v.width*.5,0,0),R.halfHeight.set(0,v.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),_++}else if(v.isPointLight){let R=n.point[d];R.position.setFromMatrixPosition(v.matrixWorld),R.position.applyMatrix4(m),d++}else if(v.isHemisphereLight){let R=n.hemi[g];R.direction.setFromMatrixPosition(v.matrixWorld),R.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function Kd(i){let t=new Fy(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){n.push(f)}function l(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Oy(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Kd(i),t.set(s,[o])):r>=a.length?(o=new Kd(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var By=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,zy=`uniform sampler2D shadow_pass;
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
}`,ky=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],Vy=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],jd=new Ue,Ya=new G,gu=new G;function Gy(i,t,e){let n=new Ds,s=new Tt,r=new Tt,a=new Ye,o=new ml,l=new gl,c={},h=e.maxTextureSize,f={[Os]:$n,[$n]:Os,[Tn]:Tn},u=new Je({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Tt},radius:{value:4}},vertexShader:By,fragmentShader:zy}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let p=new sn;p.setAttribute("position",new bn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ze(p,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Oa;let m=this.type;this.render=function(T,x,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;this.type===Xf&&(ae("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Oa);let D=i.getRenderTarget(),P=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),q=i.state;q.setBlending(tr),q.buffers.depth.getReversed()===!0?q.buffers.color.setClear(0,0,0,0):q.buffers.color.setClear(1,1,1,1),q.buffers.depth.setTest(!0),q.setScissorTest(!1);let I=m!==this.type;I&&x.traverse(function(Y){Y.material&&(Array.isArray(Y.material)?Y.material.forEach(W=>W.needsUpdate=!0):Y.material.needsUpdate=!0)});for(let Y=0,W=T.length;Y<W;Y++){let Q=T[Y],J=Q.shadow;if(J===void 0){ae("WebGLShadowMap:",Q,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;s.copy(J.mapSize);let X=J.getFrameExtents();s.multiply(X),r.copy(J.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/X.x),s.x=r.x*X.x,J.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/X.y),s.y=r.y*X.y,J.mapSize.y=r.y));let O=i.state.buffers.depth.getReversed();if(J.camera._reversedDepth=O,J.map===null||I===!0){if(J.map!==null&&(J.map.depthTexture!==null&&(J.map.depthTexture.dispose(),J.map.depthTexture=null),J.map.dispose()),this.type===Or){if(Q.isPointLight){ae("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}J.map=new Fn(s.x,s.y,{format:zs,type:hi,minFilter:Cn,magFilter:Cn,generateMipmaps:!1}),J.map.texture.name=Q.name+".shadowMap",J.map.depthTexture=new fs(s.x,s.y,Mi),J.map.depthTexture.name=Q.name+".shadowMapDepth",J.map.depthTexture.format=Hi,J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=hn,J.map.depthTexture.magFilter=hn}else Q.isPointLight?(J.map=new Ja(s.x),J.map.depthTexture=new ya(s.x,Fi)):(J.map=new Fn(s.x,s.y),J.map.depthTexture=new fs(s.x,s.y,Fi)),J.map.depthTexture.name=Q.name+".shadowMap",J.map.depthTexture.format=Hi,this.type===Oa?(J.map.depthTexture.compareFunction=O?tu:Qh,J.map.depthTexture.minFilter=Cn,J.map.depthTexture.magFilter=Cn):(J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=hn,J.map.depthTexture.magFilter=hn);J.camera.updateProjectionMatrix()}J.map.isWebGLCubeRenderTarget!==!0&&(J.map.width!==s.x||J.map.height!==s.y)&&J.map.setSize(s.x,s.y);let rt=J.map.isWebGLCubeRenderTarget?6:J.getViewportCount();Q.isPointLight!==!0&&J.updateMatrices(Q,S);let yt=(J.camera.layers.mask&4294967294)!==0?J.camera.layers:S.layers;for(let Lt=0;Lt<rt;Lt++){let ne=J.getCamera(Lt);if(Q.isPointLight){let ot=J.camera,Et=J.matrix,Ht=Q.distance||ot.far;Ht!==ot.far&&(ot.far=Ht,ot.updateProjectionMatrix()),Ya.setFromMatrixPosition(Q.matrixWorld),ot.position.copy(Ya),gu.copy(ot.position),gu.add(ky[Lt]),ot.up.copy(Vy[Lt]),ot.lookAt(gu),ot.updateMatrixWorld(),Et.makeTranslation(-Ya.x,-Ya.y,-Ya.z),jd.multiplyMatrices(ot.projectionMatrix,ot.matrixWorldInverse),J._frustum.setFromProjectionMatrix(jd,ot.coordinateSystem,ot.reversedDepth)}if(J.map.isWebGLCubeRenderTarget)i.setRenderTarget(J.map,Lt),i.clear();else{Lt===0&&(i.setRenderTarget(J.map),i.clear());let ot=J.getViewport(Lt);a.set(r.x*ot.x,r.y*ot.y,r.x*ot.z,r.y*ot.w),q.viewport(a)}n=J.getFrustum(Lt),v(x,S,ne,Q,yt,this.type)}J.isPointLightShadow!==!0&&this.type===Or&&b(J,S),J.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(D,P,F)};function b(T,x){let S=t.update(_);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null?T.mapPass=new Fn(s.x,s.y,{format:zs,type:hi}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(x,null,S,u,_,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(x,null,S,d,_,null)}function E(T,x,S,D){let P=null,F=S.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(F!==void 0)P=F;else if(P=S.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let q=P.uuid,I=x.uuid,Y=c[q];Y===void 0&&(Y={},c[q]=Y);let W=Y[I];W===void 0&&(W=P.clone(),Y[I]=W,x.addEventListener("dispose",R)),P=W}if(P.visible=x.visible,P.wireframe=x.wireframe,D===Or?P.side=x.shadowSide!==null?x.shadowSide:x.side:P.side=x.shadowSide!==null?x.shadowSide:f[x.side],P.alphaMap=x.alphaMap,P.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,P.map=x.map,P.clipShadows=x.clipShadows,P.clippingPlanes=x.clippingPlanes,P.clipIntersection=x.clipIntersection,P.displacementMap=x.displacementMap,P.displacementScale=x.displacementScale,P.displacementBias=x.displacementBias,P.wireframeLinewidth=x.wireframeLinewidth,P.linewidth=x.linewidth,S.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let q=i.properties.get(P);q.light=S}return P}function v(T,x,S,D,P,F){if(T.visible===!1)return;if(T.layers.test(P)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&F===Or)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,T.matrixWorld);let Y=t.update(T),W=T.material;if(Array.isArray(W)){let Q=Y.groups;for(let J=0,X=Q.length;J<X;J++){let O=Q[J],rt=W[O.materialIndex];if(rt&&rt.visible){let yt=E(T,rt,D,F);T.onBeforeShadow(i,T,x,S,Y,yt,O),i.renderBufferDirect(S,null,Y,yt,T,O),T.onAfterShadow(i,T,x,S,Y,yt,O)}}}else if(W.visible){let Q=E(T,W,D,F);T.onBeforeShadow(i,T,x,S,Y,Q,null),i.renderBufferDirect(S,null,Y,Q,T,null),T.onAfterShadow(i,T,x,S,Y,Q,null)}}let I=T.children;for(let Y=0,W=I.length;Y<W;Y++)v(I[Y],x,S,D,P,F)}function R(T){T.target.removeEventListener("dispose",R);for(let S in c){let D=c[S],P=T.target.uuid;P in D&&(D[P].dispose(),delete D[P])}}}function Hy(i,t){function e(){let N=!1,lt=new Ye,bt=null,At=new Ye(0,0,0,0);return{setMask:function(Nt){bt!==Nt&&!N&&(i.colorMask(Nt,Nt,Nt,Nt),bt=Nt)},setLocked:function(Nt){N=Nt},setClear:function(Nt,Bt,ie,pt,zt){zt===!0&&(Nt*=pt,Bt*=pt,ie*=pt),lt.set(Nt,Bt,ie,pt),At.equals(lt)===!1&&(i.clearColor(Nt,Bt,ie,pt),At.copy(lt))},reset:function(){N=!1,bt=null,At.set(-1,0,0,0)}}}function n(){let N=!1,lt=!1,bt=null,At=null,Nt=null;return{setReversed:function(Bt){if(lt!==Bt){let ie=t.get("EXT_clip_control");Bt?ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.ZERO_TO_ONE_EXT):ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.NEGATIVE_ONE_TO_ONE_EXT),lt=Bt;let pt=Nt;Nt=null,this.setClear(pt)}},getReversed:function(){return lt},setTest:function(Bt){Bt?w(i.DEPTH_TEST):U(i.DEPTH_TEST)},setMask:function(Bt){bt!==Bt&&!N&&(i.depthMask(Bt),bt=Bt)},setFunc:function(Bt){if(lt&&(Bt=bd[Bt]),At!==Bt){switch(Bt){case qo:i.depthFunc(i.NEVER);break;case Xo:i.depthFunc(i.ALWAYS);break;case Yo:i.depthFunc(i.LESS);break;case br:i.depthFunc(i.LEQUAL);break;case Zo:i.depthFunc(i.EQUAL);break;case Jo:i.depthFunc(i.GEQUAL);break;case $o:i.depthFunc(i.GREATER);break;case Ko:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}At=Bt}},setLocked:function(Bt){N=Bt},setClear:function(Bt){Nt!==Bt&&(Nt=Bt,lt&&(Bt=1-Bt),i.clearDepth(Bt))},reset:function(){N=!1,bt=null,At=null,Nt=null,lt=!1}}}function s(){let N=!1,lt=null,bt=null,At=null,Nt=null,Bt=null,ie=null,pt=null,zt=null;return{setTest:function($t){N||($t?w(i.STENCIL_TEST):U(i.STENCIL_TEST))},setMask:function($t){lt!==$t&&!N&&(i.stencilMask($t),lt=$t)},setFunc:function($t,Ot,ge){(bt!==$t||At!==Ot||Nt!==ge)&&(i.stencilFunc($t,Ot,ge),bt=$t,At=Ot,Nt=ge)},setOp:function($t,Ot,ge){(Bt!==$t||ie!==Ot||pt!==ge)&&(i.stencilOp($t,Ot,ge),Bt=$t,ie=Ot,pt=ge)},setLocked:function($t){N=$t},setClear:function($t){zt!==$t&&(i.clearStencil($t),zt=$t)},reset:function(){N=!1,lt=null,bt=null,At=null,Nt=null,Bt=null,ie=null,pt=null,zt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},f={},u={},d=new WeakMap,p=[],_=null,g=!1,m=null,b=null,E=null,v=null,R=null,T=null,x=null,S=new oe(0,0,0),D=0,P=!1,F=null,q=null,I=null,Y=null,W=null,Q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J=!1,X=0,O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(O)[1]),J=X>=1):O.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),J=X>=2);let rt=null,yt={},Lt=i.getParameter(i.SCISSOR_BOX),ne=i.getParameter(i.VIEWPORT),ot=new Ye().fromArray(Lt),Et=new Ye().fromArray(ne);function Ht(N,lt,bt,At){let Nt=new Uint8Array(4),Bt=i.createTexture();i.bindTexture(N,Bt),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ie=0;ie<bt;ie++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(lt,0,i.RGBA,1,1,At,0,i.RGBA,i.UNSIGNED_BYTE,Nt):i.texImage2D(lt+ie,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Nt);return Bt}let Zt={};Zt[i.TEXTURE_2D]=Ht(i.TEXTURE_2D,i.TEXTURE_2D,1),Zt[i.TEXTURE_CUBE_MAP]=Ht(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Zt[i.TEXTURE_2D_ARRAY]=Ht(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Zt[i.TEXTURE_3D]=Ht(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),w(i.DEPTH_TEST),a.setFunc(br),ft(!1),_t(Lh),w(i.CULL_FACE),it(tr);function w(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function U(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function L(N,lt){return N===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===lt&&u[i.READ_FRAMEBUFFER]===lt?!1:(i.bindFramebuffer(i.FRAMEBUFFER,lt),u[i.DRAW_FRAMEBUFFER]=lt,u[i.READ_FRAMEBUFFER]=lt,!0):u[N]===lt?!1:(i.bindFramebuffer(N,lt),u[N]=lt,!0)}function k(N){return N===i.FRAMEBUFFER&&(N=i.DRAW_FRAMEBUFFER),u[N]||null}function gt(N,lt){let bt=p,At=!1;if(N){bt=d.get(lt),bt===void 0&&(bt=[],d.set(lt,bt));let Nt=N.textures;if(bt.length!==Nt.length||bt[0]!==i.COLOR_ATTACHMENT0){for(let Bt=0,ie=Nt.length;Bt<ie;Bt++)bt[Bt]=i.COLOR_ATTACHMENT0+Bt;bt.length=Nt.length,At=!0}}else bt[0]!==i.BACK&&(bt[0]=i.BACK,At=!0);At&&i.drawBuffers(bt)}function xt(N){return _!==N?(i.useProgram(N),_=N,!0):!1}let j={[er]:i.FUNC_ADD,[Yf]:i.FUNC_SUBTRACT,[Zf]:i.FUNC_REVERSE_SUBTRACT};j[Jf]=i.MIN,j[$f]=i.MAX;let et={[Kf]:i.ZERO,[Il]:i.ONE,[jf]:i.SRC_COLOR,[Uh]:i.SRC_ALPHA,[id]:i.SRC_ALPHA_SATURATE,[ed]:i.DST_COLOR,[Qf]:i.DST_ALPHA,[Ll]:i.ONE_MINUS_SRC_COLOR,[Fh]:i.ONE_MINUS_SRC_ALPHA,[nd]:i.ONE_MINUS_DST_COLOR,[td]:i.ONE_MINUS_DST_ALPHA,[sd]:i.CONSTANT_COLOR,[rd]:i.ONE_MINUS_CONSTANT_COLOR,[ad]:i.CONSTANT_ALPHA,[od]:i.ONE_MINUS_CONSTANT_ALPHA};function it(N,lt,bt,At,Nt,Bt,ie,pt,zt,$t){if(N===tr){g===!0&&(U(i.BLEND),g=!1);return}if(g===!1&&(w(i.BLEND),g=!0),N!==Pl){if(N!==m||$t!==P){if((b!==er||R!==er)&&(i.blendEquation(i.FUNC_ADD),b=er,R=er),$t)switch(N){case Br:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ps:i.blendFunc(i.ONE,i.ONE);break;case Dh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Nh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ce("WebGLState: Invalid blending: ",N);break}else switch(N){case Br:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ps:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Dh:ce("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Nh:ce("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ce("WebGLState: Invalid blending: ",N);break}E=null,v=null,T=null,x=null,S.set(0,0,0),D=0,m=N,P=$t}return}Nt=Nt||lt,Bt=Bt||bt,ie=ie||At,(lt!==b||Nt!==R)&&(i.blendEquationSeparate(j[lt],j[Nt]),b=lt,R=Nt),(bt!==E||At!==v||Bt!==T||ie!==x)&&(i.blendFuncSeparate(et[bt],et[At],et[Bt],et[ie]),E=bt,v=At,T=Bt,x=ie),(pt.equals(S)===!1||zt!==D)&&(i.blendColor(pt.r,pt.g,pt.b,zt),S.copy(pt),D=zt),m=N,P=!1}function ht(N,lt){N.side===Tn?U(i.CULL_FACE):w(i.CULL_FACE);let bt=N.side===$n;lt&&(bt=!bt),ft(bt),N.blending===Br&&N.transparent===!1?it(tr):it(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let At=N.stencilWrite;o.setTest(At),At&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),H(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?w(i.SAMPLE_ALPHA_TO_COVERAGE):U(i.SAMPLE_ALPHA_TO_COVERAGE)}function ft(N){F!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),F=N)}function _t(N){N!==Wf?(w(i.CULL_FACE),N!==q&&(N===Lh?i.cullFace(i.BACK):N===qf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):U(i.CULL_FACE),q=N}function wt(N){N!==I&&(J&&i.lineWidth(N),I=N)}function H(N,lt,bt){N?(w(i.POLYGON_OFFSET_FILL),(Y!==lt||W!==bt)&&(Y=lt,W=bt,a.getReversed()&&(lt=-lt,bt=-bt),i.polygonOffset(lt,bt))):U(i.POLYGON_OFFSET_FILL)}function V(N){N?w(i.SCISSOR_TEST):U(i.SCISSOR_TEST)}function $(N){N===void 0&&(N=i.TEXTURE0+Q-1),rt!==N&&(i.activeTexture(N),rt=N)}function B(N,lt,bt){bt===void 0&&(rt===null?bt=i.TEXTURE0+Q-1:bt=rt);let At=yt[bt];At===void 0&&(At={type:void 0,texture:void 0},yt[bt]=At),(At.type!==N||At.texture!==lt)&&(rt!==bt&&(i.activeTexture(bt),rt=bt),i.bindTexture(N,lt||Zt[N]),At.type=N,At.texture=lt)}function he(){let N=yt[rt];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Vt(){try{i.compressedTexImage2D(...arguments)}catch(N){ce("WebGLState:",N)}}function me(){try{i.compressedTexImage3D(...arguments)}catch(N){ce("WebGLState:",N)}}function Mt(){try{i.texSubImage2D(...arguments)}catch(N){ce("WebGLState:",N)}}function we(){try{i.texSubImage3D(...arguments)}catch(N){ce("WebGLState:",N)}}function Kt(){try{i.compressedTexSubImage2D(...arguments)}catch(N){ce("WebGLState:",N)}}function se(){try{i.compressedTexSubImage3D(...arguments)}catch(N){ce("WebGLState:",N)}}function A(){try{i.texStorage2D(...arguments)}catch(N){ce("WebGLState:",N)}}function y(){try{i.texStorage3D(...arguments)}catch(N){ce("WebGLState:",N)}}function Z(){try{i.texImage2D(...arguments)}catch(N){ce("WebGLState:",N)}}function at(){try{i.texImage3D(...arguments)}catch(N){ce("WebGLState:",N)}}function dt(N){return f[N]!==void 0?f[N]:i.getParameter(N)}function Ct(N,lt){f[N]!==lt&&(i.pixelStorei(N,lt),f[N]=lt)}function Rt(N){ot.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),ot.copy(N))}function ct(N){Et.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),Et.copy(N))}function ut(N,lt){let bt=c.get(lt);bt===void 0&&(bt=new WeakMap,c.set(lt,bt));let At=bt.get(N);At===void 0&&(At=i.getUniformBlockIndex(lt,N.name),i.uniformBlockBinding(lt,At,At),bt.set(N,At))}function Pt(N,lt,bt){let Nt=c.get(lt).get(N);l[Nt]!==bt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Nt,bt),l[Nt]=bt)}function Dt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},rt=null,yt={},u={},l={},d=new WeakMap,p=[],_=null,g=!1,m=null,b=null,E=null,v=null,R=null,T=null,x=null,S=new oe(0,0,0),D=0,P=!1,F=null,q=null,I=null,Y=null,W=null,ot.set(0,0,i.canvas.width,i.canvas.height),Et.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:w,disable:U,bindFramebuffer:L,getBoundFramebuffer:k,drawBuffers:gt,useProgram:xt,setBlending:it,setMaterial:ht,setFlipSided:ft,setCullFace:_t,setLineWidth:wt,setPolygonOffset:H,setScissorTest:V,activeTexture:$,bindTexture:B,unbindTexture:he,compressedTexImage2D:Vt,compressedTexImage3D:me,texImage2D:Z,texImage3D:at,pixelStorei:Ct,getParameter:dt,updateUBOMapping:ut,uniformBlockBinding:Pt,texStorage2D:A,texStorage3D:y,texSubImage2D:Mt,texSubImage3D:we,compressedTexSubImage2D:Kt,compressedTexSubImage3D:se,scissor:Rt,viewport:ct,reset:Dt}}function Wy(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Tt,h=new WeakMap,f=new Set,u,d=new WeakMap,p=new Set,_=new FinalizationRegistry(A=>p.delete(A)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,y){return g?new OffscreenCanvas(A,y):ha("canvas")}function b(A,y,Z){let at=1,dt=se(A);if((dt.width>Z||dt.height>Z)&&(at=Z/Math.max(dt.width,dt.height)),at<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let Ct=Math.floor(at*dt.width),Rt=Math.floor(at*dt.height);u===void 0&&(u=m(Ct,Rt));let ct=y?m(Ct,Rt):u;return ct.width=Ct,ct.height=Rt,ct.getContext("2d").drawImage(A,0,0,Ct,Rt),ae("WebGLRenderer: Texture has been resized from ("+dt.width+"x"+dt.height+") to ("+Ct+"x"+Rt+")."),ct}else return"data"in A&&ae("WebGLRenderer: Image in DataTexture is too big ("+dt.width+"x"+dt.height+")."),A;return A}function E(A){return A.type===Mi&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function v(A){i.generateMipmap(A)}function R(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(A,y,Z,at,dt,Ct=!1){if(A!==null){if(i[A]!==void 0)return i[A];ae("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let Rt;at&&(Rt=t.get("EXT_texture_norm16"),Rt||ae("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ct=y;if(y===i.RED&&(Z===i.FLOAT&&(ct=i.R32F),Z===i.HALF_FLOAT&&(ct=i.R16F),Z===i.UNSIGNED_BYTE&&(ct=i.R8),Z===i.UNSIGNED_SHORT&&Rt&&(ct=Rt.R16_EXT),Z===i.SHORT&&Rt&&(ct=Rt.R16_SNORM_EXT)),y===i.RED_INTEGER&&(Z===i.UNSIGNED_BYTE&&(ct=i.R8UI),Z===i.UNSIGNED_SHORT&&(ct=i.R16UI),Z===i.UNSIGNED_INT&&(ct=i.R32UI),Z===i.BYTE&&(ct=i.R8I),Z===i.SHORT&&(ct=i.R16I),Z===i.INT&&(ct=i.R32I)),y===i.RG&&(Z===i.FLOAT&&(ct=i.RG32F),Z===i.HALF_FLOAT&&(ct=i.RG16F),Z===i.UNSIGNED_BYTE&&(ct=i.RG8),Z===i.UNSIGNED_SHORT&&Rt&&(ct=Rt.RG16_EXT),Z===i.SHORT&&Rt&&(ct=Rt.RG16_SNORM_EXT)),y===i.RG_INTEGER&&(Z===i.UNSIGNED_BYTE&&(ct=i.RG8UI),Z===i.UNSIGNED_SHORT&&(ct=i.RG16UI),Z===i.UNSIGNED_INT&&(ct=i.RG32UI),Z===i.BYTE&&(ct=i.RG8I),Z===i.SHORT&&(ct=i.RG16I),Z===i.INT&&(ct=i.RG32I)),y===i.RGB_INTEGER&&(Z===i.UNSIGNED_BYTE&&(ct=i.RGB8UI),Z===i.UNSIGNED_SHORT&&(ct=i.RGB16UI),Z===i.UNSIGNED_INT&&(ct=i.RGB32UI),Z===i.BYTE&&(ct=i.RGB8I),Z===i.SHORT&&(ct=i.RGB16I),Z===i.INT&&(ct=i.RGB32I)),y===i.RGBA_INTEGER&&(Z===i.UNSIGNED_BYTE&&(ct=i.RGBA8UI),Z===i.UNSIGNED_SHORT&&(ct=i.RGBA16UI),Z===i.UNSIGNED_INT&&(ct=i.RGBA32UI),Z===i.BYTE&&(ct=i.RGBA8I),Z===i.SHORT&&(ct=i.RGBA16I),Z===i.INT&&(ct=i.RGBA32I)),y===i.RGB&&(Z===i.UNSIGNED_SHORT&&Rt&&(ct=Rt.RGB16_EXT),Z===i.SHORT&&Rt&&(ct=Rt.RGB16_SNORM_EXT),Z===i.UNSIGNED_INT_5_9_9_9_REV&&(ct=i.RGB9_E5),Z===i.UNSIGNED_INT_10F_11F_11F_REV&&(ct=i.R11F_G11F_B10F)),y===i.RGBA){let ut=Ct?ca:Ae.getTransfer(dt);Z===i.FLOAT&&(ct=i.RGBA32F),Z===i.HALF_FLOAT&&(ct=i.RGBA16F),Z===i.UNSIGNED_BYTE&&(ct=ut===Ne?i.SRGB8_ALPHA8:i.RGBA8),Z===i.UNSIGNED_SHORT&&Rt&&(ct=Rt.RGBA16_EXT),Z===i.SHORT&&Rt&&(ct=Rt.RGBA16_SNORM_EXT),Z===i.UNSIGNED_SHORT_4_4_4_4&&(ct=i.RGBA4),Z===i.UNSIGNED_SHORT_5_5_5_1&&(ct=i.RGB5_A1)}return(ct===i.R16F||ct===i.R32F||ct===i.RG16F||ct===i.RG32F||ct===i.RGBA16F||ct===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ct}function x(A,y){let Z;return A?y===null||y===Fi||y===nr?Z=i.DEPTH24_STENCIL8:y===Mi?Z=i.DEPTH32F_STENCIL8:y===zr&&(Z=i.DEPTH24_STENCIL8,ae("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Fi||y===nr?Z=i.DEPTH_COMPONENT24:y===Mi?Z=i.DEPTH_COMPONENT32F:y===zr&&(Z=i.DEPTH_COMPONENT16),Z}function S(A,y){return E(A)===!0||A.isFramebufferTexture&&A.minFilter!==hn&&A.minFilter!==Cn?Math.log2(Math.max(y.width,y.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?y.mipmaps.length:1}function D(A){let y=new WeakRef(A);n.get(A).__ref=y,p.add(y),_.register(A,y,y)}function P(A){let y=n.get(A).__ref;y!==void 0&&(p.delete(y),_.unregister(y))}function F(A){I(A.target)}function q(A){Y(A.target)}function I(A){A.removeEventListener("dispose",F),P(A),Q(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&f.delete(A)}function Y(A){A.removeEventListener("dispose",q),P(A),X(A)}function W(){for(let A of p){let y=A.deref();y!==void 0&&(y.isRenderTarget===!0?Y(y):I(y))}p.clear(),f.clear()}function Q(A){let y=n.get(A);if(y.__webglInit===void 0)return;let Z=A.source,at=d.get(Z);if(at){let dt=at[y.__cacheKey];dt.usedTimes--,dt.usedTimes===0&&J(A),Object.keys(at).length===0&&d.delete(Z)}n.remove(A)}function J(A){let y=n.get(A);i.deleteTexture(y.__webglTexture);let Z=A.source,at=d.get(Z);delete at[y.__cacheKey],a.memory.textures--}function X(A){let y=n.get(A);y.__depthDisposeCallback&&y.__depthDisposeCallback();let Z=A.depthTexture;if(Z&&Z.renderTarget===A&&I(Z),A.isWebGLCubeRenderTarget)for(let dt=0;dt<6;dt++){if(Array.isArray(y.__webglFramebuffer[dt]))for(let Ct=0;Ct<y.__webglFramebuffer[dt].length;Ct++)i.deleteFramebuffer(y.__webglFramebuffer[dt][Ct]);else i.deleteFramebuffer(y.__webglFramebuffer[dt]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[dt])}else{if(Array.isArray(y.__webglFramebuffer))for(let dt=0;dt<y.__webglFramebuffer.length;dt++)i.deleteFramebuffer(y.__webglFramebuffer[dt]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let dt=0;dt<y.__webglColorRenderbuffer.length;dt++)y.__webglColorRenderbuffer[dt]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[dt]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let at=A.textures;for(let dt=0,Ct=at.length;dt<Ct;dt++){let Rt=n.get(at[dt]);Rt.__webglTexture&&(i.deleteTexture(Rt.__webglTexture),a.memory.textures--),n.remove(at[dt])}n.remove(A)}let O=0;function rt(){O=0}function yt(){return O}function Lt(A){O=A}function ne(){let A=O;return A>=s.maxTextures&&ae("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),O+=1,A}function ot(A){let y=[];return y.push(A.wrapS),y.push(A.wrapT),y.push(A.wrapR||0),y.push(A.magFilter),y.push(A.minFilter),y.push(A.anisotropy),y.push(A.internalFormat),y.push(A.format),y.push(A.type),y.push(A.generateMipmaps),y.push(A.mipmapsAutoUpdate),y.push(A.premultiplyAlpha),y.push(A.flipY),y.push(A.unpackAlignment),y.push(A.colorSpace),y.join()}function Et(A,y){let Z=n.get(A);if(A.isVideoTexture&&we(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&Z.__version!==A.version){let at=A.image;if(at===null)ae("WebGLRenderer: Texture marked for update but no image data found.");else if(at.complete===!1)ae("WebGLRenderer: Texture marked for update but image is incomplete");else{it(Z,A,y);return}}else A.isExternalTexture&&(Z.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,Z.__webglTexture,i.TEXTURE0+y)}function Ht(A,y){let Z=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&Z.__version!==A.version){it(Z,A,y);return}else A.isExternalTexture&&(Z.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,Z.__webglTexture,i.TEXTURE0+y)}function Zt(A,y){let Z=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&Z.__version!==A.version){it(Z,A,y);return}e.bindTexture(i.TEXTURE_3D,Z.__webglTexture,i.TEXTURE0+y)}function w(A,y){let Z=n.get(A);if(A.version>0&&Z.__version!==A.version){ht(Z,A,y);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+y)}let U={[Ps]:i.REPEAT,[xi]:i.CLAMP_TO_EDGE,[Tr]:i.MIRRORED_REPEAT},L={[hn]:i.NEAREST,[Dl]:i.NEAREST_MIPMAP_NEAREST,[qh]:i.NEAREST_MIPMAP_LINEAR,[Cn]:i.LINEAR,[hd]:i.LINEAR_MIPMAP_NEAREST,[Ui]:i.LINEAR_MIPMAP_LINEAR},k={[pd]:i.NEVER,[eu]:i.ALWAYS,[md]:i.LESS,[Qh]:i.LEQUAL,[gd]:i.EQUAL,[tu]:i.GEQUAL,[xd]:i.GREATER,[_d]:i.NOTEQUAL};function gt(A,y){let Z=y.magFilter,at=y.minFilter;if(y.type===Mi&&y.format!==Hi&&y.format!==$i&&t.has("OES_texture_float_linear")===!1&&((Z!==hn||at!==hn&&at!==Dl)&&yi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Z=hn,at=at!==hn&&at!==Cn&&y.mipmaps.length>0?Dl:hn),i.texParameteri(A,i.TEXTURE_WRAP_S,U[y.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,U[y.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,U[y.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,L[Z]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,L[at]),y.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,k[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===hn||y.minFilter!==qh&&y.minFilter!==Ui||y.type===Mi&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let dt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,dt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function xt(A,y){let Z=!1;A.__webglInit===void 0&&(A.__webglInit=!0,y.addEventListener("dispose",F),D(y));let at=y.source,dt=d.get(at);dt===void 0&&(dt={},d.set(at,dt));let Ct=ot(y);if(Ct!==A.__cacheKey){dt[Ct]===void 0&&(dt[Ct]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Z=!0),dt[Ct].usedTimes++;let Rt=dt[A.__cacheKey];Rt!==void 0&&(dt[A.__cacheKey].usedTimes--,Rt.usedTimes===0&&J(y)),A.__cacheKey=Ct,A.__webglTexture=dt[Ct].texture}return Z}function j(A,y,Z){return Math.floor(Math.floor(A/Z)/y)}function et(A,y,Z,at){let Ct=A.updateRanges;if(Ct.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,Z,at,y.data);else{Ct.sort((Dt,N)=>Dt.start-N.start);let Rt=0;for(let Dt=1;Dt<Ct.length;Dt++){let N=Ct[Rt],lt=Ct[Dt],bt=N.start+N.count,At=j(lt.start,y.width,4),Nt=j(N.start,y.width,4);lt.start<=bt+1&&At===Nt&&j(lt.start+lt.count-1,y.width,4)===At?N.count=Math.max(N.count,lt.start+lt.count-N.start):(++Rt,Ct[Rt]=lt)}Ct.length=Rt+1;let ct=e.getParameter(i.UNPACK_ROW_LENGTH),ut=e.getParameter(i.UNPACK_SKIP_PIXELS),Pt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let Dt=0,N=Ct.length;Dt<N;Dt++){let lt=Ct[Dt],bt=Math.floor(lt.start/4),At=Math.ceil(lt.count/4),Nt=bt%y.width,Bt=Math.floor(bt/y.width),ie=At,pt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Nt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Bt),e.texSubImage2D(i.TEXTURE_2D,0,Nt,Bt,ie,pt,Z,at,y.data)}A.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,ct),e.pixelStorei(i.UNPACK_SKIP_PIXELS,ut),e.pixelStorei(i.UNPACK_SKIP_ROWS,Pt)}}function it(A,y,Z){let at=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(at=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(at=i.TEXTURE_3D);let dt=xt(A,y),Ct=y.source;e.bindTexture(at,A.__webglTexture,i.TEXTURE0+Z);let Rt=n.get(Ct);if(Ct.version!==Rt.__version||dt===!0){if(e.activeTexture(i.TEXTURE0+Z),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let pt=Ae.getPrimaries(Ae.workingColorSpace),zt=y.colorSpace===gs?null:Ae.getPrimaries(y.colorSpace),$t=y.colorSpace===gs||pt===zt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$t)}e.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment);let ut=b(y.image,!1,s.maxTextureSize);ut=Kt(y,ut);let Pt=r.convert(y.format,y.colorSpace),Dt=r.convert(y.type),N=T(y.internalFormat,Pt,Dt,y.normalized,y.colorSpace,y.isVideoTexture);gt(at,y);let lt,bt=y.mipmaps,At=y.isVideoTexture!==!0,Nt=Rt.__version===void 0||dt===!0,Bt=Ct.dataReady,ie=S(y,ut);if(y.isDepthTexture)N=x(y.format===$i,y.type),Nt&&(At?e.texStorage2D(i.TEXTURE_2D,1,N,ut.width,ut.height):e.texImage2D(i.TEXTURE_2D,0,N,ut.width,ut.height,0,Pt,Dt,null));else if(y.isDataTexture)if(bt.length>0){At&&Nt&&e.texStorage2D(i.TEXTURE_2D,ie,N,bt[0].width,bt[0].height);for(let pt=0,zt=bt.length;pt<zt;pt++)lt=bt[pt],At?Bt&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,lt.width,lt.height,Pt,Dt,lt.data):e.texImage2D(i.TEXTURE_2D,pt,N,lt.width,lt.height,0,Pt,Dt,lt.data);y.generateMipmaps=!1}else At?(Nt&&e.texStorage2D(i.TEXTURE_2D,ie,N,ut.width,ut.height),Bt&&et(y,ut,Pt,Dt)):e.texImage2D(i.TEXTURE_2D,0,N,ut.width,ut.height,0,Pt,Dt,ut.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){At&&Nt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ie,N,bt[0].width,bt[0].height,ut.depth);for(let pt=0,zt=bt.length;pt<zt;pt++)if(lt=bt[pt],y.format!==Oi)if(Pt!==null)if(At){if(Bt)if(y.layerUpdates.size>0){let $t=cu(lt.width,lt.height,y.format,y.type);for(let Ot of y.layerUpdates){let ge=lt.data.subarray(Ot*$t/lt.data.BYTES_PER_ELEMENT,(Ot+1)*$t/lt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,Ot,lt.width,lt.height,1,Pt,ge)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,0,lt.width,lt.height,ut.depth,Pt,lt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,pt,N,lt.width,lt.height,ut.depth,0,lt.data,0,0);else ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else At?Bt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,0,lt.width,lt.height,ut.depth,Pt,Dt,lt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,pt,N,lt.width,lt.height,ut.depth,0,Pt,Dt,lt.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{At&&Nt&&e.texStorage2D(i.TEXTURE_2D,ie,N,bt[0].width,bt[0].height);for(let pt=0,zt=bt.length;pt<zt;pt++)lt=bt[pt],y.format!==Oi?Pt!==null?At?Bt&&e.compressedTexSubImage2D(i.TEXTURE_2D,pt,0,0,lt.width,lt.height,Pt,lt.data):e.compressedTexImage2D(i.TEXTURE_2D,pt,N,lt.width,lt.height,0,lt.data):ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):At?Bt&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,lt.width,lt.height,Pt,Dt,lt.data):e.texImage2D(i.TEXTURE_2D,pt,N,lt.width,lt.height,0,Pt,Dt,lt.data)}else if(y.isDataArrayTexture)if(At){if(Nt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ie,N,ut.width,ut.height,ut.depth),Bt)if(y.layerUpdates.size>0){let pt=cu(ut.width,ut.height,y.format,y.type);for(let zt of y.layerUpdates){let $t=ut.data.subarray(zt*pt/ut.data.BYTES_PER_ELEMENT,(zt+1)*pt/ut.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,zt,ut.width,ut.height,1,Pt,Dt,$t)}y.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ut.width,ut.height,ut.depth,Pt,Dt,ut.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,N,ut.width,ut.height,ut.depth,0,Pt,Dt,ut.data);else if(y.isData3DTexture)At?(Nt&&e.texStorage3D(i.TEXTURE_3D,ie,N,ut.width,ut.height,ut.depth),Bt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ut.width,ut.height,ut.depth,Pt,Dt,ut.data)):e.texImage3D(i.TEXTURE_3D,0,N,ut.width,ut.height,ut.depth,0,Pt,Dt,ut.data);else if(y.isFramebufferTexture){if(Nt)if(At)e.texStorage2D(i.TEXTURE_2D,ie,N,ut.width,ut.height);else{let pt=ut.width,zt=ut.height;for(let $t=0;$t<ie;$t++)e.texImage2D(i.TEXTURE_2D,$t,N,pt,zt,0,Pt,Dt,null),pt>>=1,zt>>=1}}else if(y.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let pt=i.canvas;if(pt.getAttribute("content")!=="drawable"&&pt.setAttribute("content","drawable"),ut.hasAttribute("drawable")||ut.setAttribute("drawable",""),ut.parentNode!==pt){pt.appendChild(ut),f.add(y),pt.onpaint=ge=>{let rn=ge.changedElements;for(let Wn of f)rn.includes(Wn.image)&&(Wn.needsUpdate=!0)},pt.requestPaint();return}let zt;try{zt=pt.getElementImageDefaultSize(ut)}catch(ge){if(ge.name!=="InvalidStateError")throw ge;pt.requestPaint();return}let $t=Math.ceil(zt.width),Ot=Math.ceil(zt.height);if($t===0||Ot===0)return;(Nt||A.__width!==$t||A.__height!==Ot)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,$t,Ot,0,i.RGBA,i.UNSIGNED_BYTE,null),A.__width=$t,A.__height=Ot),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ut,{width:$t,height:Ot}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(bt.length>0){if(At&&Nt){let pt=se(bt[0]);e.texStorage2D(i.TEXTURE_2D,ie,N,pt.width,pt.height)}for(let pt=0,zt=bt.length;pt<zt;pt++)lt=bt[pt],At?Bt&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,Pt,Dt,lt):e.texImage2D(i.TEXTURE_2D,pt,N,Pt,Dt,lt);y.generateMipmaps=!1}else if(At){if(Nt){let pt=se(ut);e.texStorage2D(i.TEXTURE_2D,ie,N,pt.width,pt.height)}Bt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Pt,Dt,ut)}else e.texImage2D(i.TEXTURE_2D,0,N,Pt,Dt,ut);E(y)&&y.mipmapsAutoUpdate===!0&&v(at),Rt.__version=Ct.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function ht(A,y,Z){if(y.image.length!==6)return;let at=xt(A,y),dt=y.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+Z);let Ct=n.get(dt);if(dt.version!==Ct.__version||at===!0){e.activeTexture(i.TEXTURE0+Z);let Rt=Ae.getPrimaries(Ae.workingColorSpace),ct=y.colorSpace===gs?null:Ae.getPrimaries(y.colorSpace),ut=y.colorSpace===gs||Rt===ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ut);let Pt=y.isCompressedTexture||y.image[0].isCompressedTexture,Dt=y.image[0]&&y.image[0].isDataTexture,N=[];for(let Ot=0;Ot<6;Ot++)!Pt&&!Dt?N[Ot]=b(y.image[Ot],!0,s.maxCubemapSize):N[Ot]=Dt?y.image[Ot].image:y.image[Ot],N[Ot]=Kt(y,N[Ot]);let lt=N[0],bt=r.convert(y.format,y.colorSpace),At=r.convert(y.type),Nt=T(y.internalFormat,bt,At,y.normalized,y.colorSpace),Bt=y.isVideoTexture!==!0,ie=Ct.__version===void 0||at===!0,pt=dt.dataReady,zt=S(y,lt);gt(i.TEXTURE_CUBE_MAP,y);let $t;if(y.isDepthTexture){if(Nt=x(y.format===$i,y.type),ie)if(Bt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Nt,lt.width,lt.height);else for(let Ot=0;Ot<6;Ot++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,Nt,lt.width,lt.height,0,bt,At,null)}else if(Pt){Bt&&ie&&e.texStorage2D(i.TEXTURE_CUBE_MAP,zt,Nt,lt.width,lt.height);for(let Ot=0;Ot<6;Ot++){$t=N[Ot].mipmaps;for(let ge=0;ge<$t.length;ge++){let rn=$t[ge];y.format!==Oi?bt!==null?Bt?pt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,ge,0,0,rn.width,rn.height,bt,rn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,ge,Nt,rn.width,rn.height,0,rn.data):ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Bt?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,ge,0,0,rn.width,rn.height,bt,At,rn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,ge,Nt,rn.width,rn.height,0,bt,At,rn.data)}}}else{if($t=y.mipmaps,Bt&&ie){$t.length>0&&zt++;let Ot=se(N[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,zt,Nt,Ot.width,Ot.height)}for(let Ot=0;Ot<6;Ot++)if(Dt){Bt?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,0,0,N[Ot].width,N[Ot].height,bt,At,N[Ot].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,Nt,N[Ot].width,N[Ot].height,0,bt,At,N[Ot].data);for(let ge=0;ge<$t.length;ge++){let Wn=$t[ge].image[Ot].image;Bt?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,ge+1,0,0,Wn.width,Wn.height,bt,At,Wn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,ge+1,Nt,Wn.width,Wn.height,0,bt,At,Wn.data)}}else{Bt?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,0,0,bt,At,N[Ot]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,Nt,bt,At,N[Ot]);for(let ge=0;ge<$t.length;ge++){let rn=$t[ge];Bt?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,ge+1,0,0,bt,At,rn.image[Ot]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,ge+1,Nt,bt,At,rn.image[Ot])}}}E(y)&&y.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),Ct.__version=dt.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function ft(A,y,Z,at,dt,Ct){let Rt=r.convert(Z.format,Z.colorSpace),ct=r.convert(Z.type),ut=T(Z.internalFormat,Rt,ct,Z.normalized,Z.colorSpace),Pt=n.get(y),Dt=n.get(Z);if(Dt.__renderTarget=y,!Pt.__hasExternalTextures){let N=Math.max(1,y.width>>Ct),lt=Math.max(1,y.height>>Ct);dt===i.TEXTURE_3D||dt===i.TEXTURE_2D_ARRAY?e.texImage3D(dt,Ct,ut,N,lt,y.depth,0,Rt,ct,null):e.texImage2D(dt,Ct,ut,N,lt,0,Rt,ct,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),Mt(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,at,dt,Dt.__webglTexture,0,me(y)):(dt===i.TEXTURE_2D||dt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&dt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,at,dt,Dt.__webglTexture,Ct),e.bindFramebuffer(i.FRAMEBUFFER,null)}function _t(A,y,Z){if(i.bindRenderbuffer(i.RENDERBUFFER,A),y.depthBuffer){let at=y.depthTexture,dt=at&&at.isDepthTexture?at.type:null,Ct=x(y.stencilBuffer,dt),Rt=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Mt(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,me(y),Ct,y.width,y.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,me(y),Ct,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,Ct,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Rt,i.RENDERBUFFER,A)}else{let at=y.textures;for(let dt=0;dt<at.length;dt++){let Ct=at[dt],Rt=r.convert(Ct.format,Ct.colorSpace),ct=r.convert(Ct.type),ut=T(Ct.internalFormat,Rt,ct,Ct.normalized,Ct.colorSpace);Mt(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,me(y),ut,y.width,y.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,me(y),ut,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,ut,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function wt(A,y,Z){let at=y.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let dt=n.get(y.depthTexture);dt.__renderTarget=y;let Ct=at?y.depthTexture.image[0]:y.depthTexture.image;(!dt.__webglTexture||Ct.width!==y.width||Ct.height!==y.height)&&(Ct.width=y.width,Ct.height=y.height,y.depthTexture.needsUpdate=!0),at?w(y.depthTexture,0):Et(y.depthTexture,0);let Rt=dt.__webglTexture,ct=me(y),ut=at?i.TEXTURE_CUBE_MAP_POSITIVE_X+Z:i.TEXTURE_2D,Pt=y.depthTexture.format===$i?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(y.depthTexture.format===Hi)Mt(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Pt,ut,Rt,0,ct):i.framebufferTexture2D(i.FRAMEBUFFER,Pt,ut,Rt,0);else if(y.depthTexture.format===$i)Mt(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Pt,ut,Rt,0,ct):i.framebufferTexture2D(i.FRAMEBUFFER,Pt,ut,Rt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function H(A){let y=n.get(A),Z=A.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==A.depthTexture){let at=A.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),at){let dt=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,at.removeEventListener("dispose",dt)};at.addEventListener("dispose",dt),y.__depthDisposeCallback=dt}y.__boundDepthTexture=at}if(A.depthTexture&&!y.__autoAllocateDepthBuffer)if(Z)for(let at=0;at<6;at++)wt(y.__webglFramebuffer[at],A,at);else A.texture.mipmaps.length>0?wt(y.__webglFramebuffer[0],A,0):wt(y.__webglFramebuffer,A,0);else if(Z){y.__webglDepthbuffer=[];for(let at=0;at<6;at++)if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[at]),y.__webglDepthbuffer[at]===void 0)y.__webglDepthbuffer[at]=i.createRenderbuffer(),_t(y.__webglDepthbuffer[at],A,!1);else{let dt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ct=y.__webglDepthbuffer[at];i.bindRenderbuffer(i.RENDERBUFFER,Ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,Ct)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),_t(y.__webglDepthbuffer,A,!1);else{let dt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ct=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,Ct)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function V(A,y,Z){let at=n.get(A);y!==void 0&&ft(at.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Z!==void 0&&H(A)}function $(A){let y=A.texture,Z=n.get(A),at=n.get(y);A.addEventListener("dispose",q),D(A);let dt=A.textures,Ct=A.isWebGLCubeRenderTarget===!0,Rt=dt.length>1;if(Rt||(at.__webglTexture===void 0&&(at.__webglTexture=i.createTexture()),at.__version=y.version,a.memory.textures++),Ct){Z.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(y.mipmaps.length>0){Z.__webglFramebuffer[ct]=[];for(let ut=0;ut<y.mipmaps.length;ut++)Z.__webglFramebuffer[ct][ut]=i.createFramebuffer()}else Z.__webglFramebuffer[ct]=i.createFramebuffer()}else{if(y.mipmaps.length>0){Z.__webglFramebuffer=[];for(let ct=0;ct<y.mipmaps.length;ct++)Z.__webglFramebuffer[ct]=i.createFramebuffer()}else Z.__webglFramebuffer=i.createFramebuffer();if(Rt)for(let ct=0,ut=dt.length;ct<ut;ct++){let Pt=n.get(dt[ct]);Pt.__webglTexture===void 0&&(Pt.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&Mt(A)===!1){Z.__webglMultisampledFramebuffer=i.createFramebuffer(),Z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let ct=0;ct<dt.length;ct++){let ut=dt[ct];Z.__webglColorRenderbuffer[ct]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Z.__webglColorRenderbuffer[ct]);let Pt=r.convert(ut.format,ut.colorSpace),Dt=r.convert(ut.type),N=T(ut.internalFormat,Pt,Dt,ut.normalized,ut.colorSpace,A.isXRRenderTarget===!0),lt=me(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,lt,N,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,Z.__webglColorRenderbuffer[ct])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(Z.__webglDepthRenderbuffer=i.createRenderbuffer(),_t(Z.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Ct){e.bindTexture(i.TEXTURE_CUBE_MAP,at.__webglTexture),gt(i.TEXTURE_CUBE_MAP,y);for(let ct=0;ct<6;ct++)if(y.mipmaps.length>0)for(let ut=0;ut<y.mipmaps.length;ut++)ft(Z.__webglFramebuffer[ct][ut],A,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,ut);else ft(Z.__webglFramebuffer[ct],A,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);E(y)?v(i.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}else if(Rt){for(let ct=0,ut=dt.length;ct<ut;ct++){let Pt=dt[ct],Dt=n.get(Pt),N=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(N=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(N,Dt.__webglTexture),gt(N,Pt),ft(Z.__webglFramebuffer,A,Pt,i.COLOR_ATTACHMENT0+ct,N,0),E(Pt)&&v(N)}e.unbindTexture()}else{let ct=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ct=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ct,at.__webglTexture),gt(ct,y),y.mipmaps.length>0)for(let ut=0;ut<y.mipmaps.length;ut++)ft(Z.__webglFramebuffer[ut],A,y,i.COLOR_ATTACHMENT0,ct,ut);else ft(Z.__webglFramebuffer,A,y,i.COLOR_ATTACHMENT0,ct,0);E(y)?v(ct):y.mipmaps.length>0&&i.texParameteri(ct,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&H(A)}function B(A){let y=A.textures;for(let Z=0,at=y.length;Z<at;Z++){let dt=y[Z];if(E(dt)&&dt.mipmapsAutoUpdate===!0){let Ct=R(A),Rt=n.get(dt).__webglTexture;e.bindTexture(Ct,Rt),v(Ct),e.unbindTexture()}}}let he=[];function Vt(A){if(A.samples>0){if(Mt(A)===!1){let y=A.textures,Z=A.width,at=A.height,dt=i.COLOR_BUFFER_BIT,Ct=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Rt=n.get(A),ct=y.length>1;if(ct)for(let Pt=0;Pt<y.length;Pt++)e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let Pt=0;Pt<y.length;Pt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(dt|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(dt|=i.STENCIL_BUFFER_BIT)),ct){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Rt.__webglColorRenderbuffer[Pt]);let Dt=n.get(y[Pt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Dt,0)}i.blitFramebuffer(0,0,Z,at,0,0,Z,at,dt,i.NEAREST),l===!0&&(he.length=0,he.push(i.COLOR_ATTACHMENT0+Pt),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&he.push(Ct),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,he))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ct)for(let Pt=0;Pt<y.length;Pt++){e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.RENDERBUFFER,Rt.__webglColorRenderbuffer[Pt]);let Dt=n.get(y[Pt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.TEXTURE_2D,Dt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let y=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function me(A){return Math.min(s.maxSamples,A.samples)}function Mt(A){let y=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function we(A){let y=a.render.frame;h.get(A)!==y&&(h.set(A,y),A.update())}function Kt(A,y){let Z=A.colorSpace,at=A.format,dt=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||Z!==la&&Z!==gs&&(Ae.getTransfer(Z)===Ne?(at!==Oi||dt!==ei)&&ae("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ce("WebGLTextures: Unsupported texture color space:",Z)),y}function se(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=ne,this.resetTextureUnits=rt,this.getTextureUnits=yt,this.setTextureUnits=Lt,this.setTexture2D=Et,this.setTexture2DArray=Ht,this.setTexture3D=Zt,this.setTextureCube=w,this.rebindTextures=V,this.setupRenderTarget=$,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=Vt,this.setupDepthRenderbuffer=H,this.setupFrameBufferTexture=ft,this.useMultisampledRTT=Mt,this.dispose=W}function qy(i,t){function e(n,s=gs){let r,a=Ae.getTransfer(s);if(n===ei)return i.UNSIGNED_BYTE;if(n===Ul)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Fl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Zh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Jh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Xh)return i.BYTE;if(n===Yh)return i.SHORT;if(n===zr)return i.UNSIGNED_SHORT;if(n===Nl)return i.INT;if(n===Fi)return i.UNSIGNED_INT;if(n===Mi)return i.FLOAT;if(n===hi)return i.HALF_FLOAT;if(n===$h)return i.ALPHA;if(n===Kh)return i.RGB;if(n===Oi)return i.RGBA;if(n===Hi)return i.DEPTH_COMPONENT;if(n===$i)return i.DEPTH_STENCIL;if(n===jh)return i.RED;if(n===Ol)return i.RED_INTEGER;if(n===zs)return i.RG;if(n===Bl)return i.RG_INTEGER;if(n===zl)return i.RGBA_INTEGER;if(n===Va||n===Ga||n===Ha||n===Wa)if(a===Ne)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Va)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Va)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ga)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ha)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Wa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===kl||n===Vl||n===Gl||n===Hl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===kl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Vl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Gl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Hl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Wl||n===ql||n===Xl||n===Yl||n===Zl||n===qa||n===Jl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Wl||n===ql)return a===Ne?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Xl)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Yl)return r.COMPRESSED_R11_EAC;if(n===Zl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===qa)return r.COMPRESSED_RG11_EAC;if(n===Jl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===$l||n===Kl||n===jl||n===Ql||n===tc||n===ec||n===nc||n===ic||n===sc||n===rc||n===ac||n===oc||n===lc||n===cc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===$l)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Kl)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===jl)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ql)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===tc)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ec)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===nc)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ic)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===sc)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===rc)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ac)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===oc)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===lc)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===cc)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===hc||n===uc||n===fc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===hc)return a===Ne?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===uc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===fc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===dc||n===pc||n===Xa||n===mc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===dc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===pc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Xa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===mc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===nr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Xy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Yy=`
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

}`,Tu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new va(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Je({vertexShader:Xy,fragmentShader:Yy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ze(new vi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Eu=class extends Wi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,p=null,_=typeof XRWebGLBinding<"u",g=new Tu,m={},b=e.getContextAttributes(),E=null,v=null,R=[],T=[],x=new Tt,S=null,D=null,P=new Zn;P.viewport=new Ye;let F=new Zn;F.viewport=new Ye;let q=[P,F],I=new Rl,Y=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ot){let Et=R[ot];return Et===void 0&&(Et=new Cr,R[ot]=Et),Et.getTargetRaySpace()},this.getControllerGrip=function(ot){let Et=R[ot];return Et===void 0&&(Et=new Cr,R[ot]=Et),Et.getGripSpace()},this.getHand=function(ot){let Et=R[ot];return Et===void 0&&(Et=new Cr,R[ot]=Et),Et.getHandSpace()};function Q(ot){let Et=T.indexOf(ot.inputSource);if(Et===-1)return;let Ht=R[Et];Ht!==void 0&&(Ht.update(ot.inputSource,ot.frame,c||a),Ht.dispatchEvent({type:ot.type,data:ot.inputSource}))}function J(){s.removeEventListener("select",Q),s.removeEventListener("selectstart",Q),s.removeEventListener("selectend",Q),s.removeEventListener("squeeze",Q),s.removeEventListener("squeezestart",Q),s.removeEventListener("squeezeend",Q),s.removeEventListener("end",J),s.removeEventListener("inputsourceschange",X);for(let ot=0;ot<R.length;ot++){let Et=T[ot];Et!==null&&(T[ot]=null,R[ot].disconnect(Et))}Y=null,W=null,g.reset();for(let ot in m)delete m[ot];if(t.setRenderTarget(E),d=null,u=null,f=null,s=null,v=null,ne.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(x.width,x.height,!1),D!==null){let ot=D.camera;ot.fov=D.fov,ot.zoom=D.zoom,ot.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ot){r=ot,n.isPresenting===!0&&ae("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ot){o=ot,n.isPresenting===!0&&ae("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ot){c=ot},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(ot){if(s=ot,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",Q),s.addEventListener("selectstart",Q),s.addEventListener("selectend",Q),s.addEventListener("squeeze",Q),s.addEventListener("squeezestart",Q),s.addEventListener("squeezeend",Q),s.addEventListener("end",J),s.addEventListener("inputsourceschange",X),b.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ht=null,Zt=null,w=null;b.depth&&(w=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Ht=b.stencil?$i:Hi,Zt=b.stencil?nr:Fi);let U={colorFormat:e.RGBA8,depthFormat:w,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(U),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),v=new Fn(u.textureWidth,u.textureHeight,{format:Oi,type:ei,depthTexture:new fs(u.textureWidth,u.textureHeight,Zt,void 0,void 0,void 0,void 0,void 0,void 0,Ht),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Ht={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Ht),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new Fn(d.framebufferWidth,d.framebufferHeight,{format:Oi,type:ei,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ne.setContext(s),ne.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function X(ot){for(let Et=0;Et<ot.removed.length;Et++){let Ht=ot.removed[Et],Zt=T.indexOf(Ht);Zt>=0&&(T[Zt]=null,R[Zt].disconnect(Ht))}for(let Et=0;Et<ot.added.length;Et++){let Ht=ot.added[Et],Zt=T.indexOf(Ht);if(Zt===-1){for(let U=0;U<R.length;U++)if(U>=T.length){T.push(Ht),Zt=U;break}else if(T[U]===null){T[U]=Ht,Zt=U;break}if(Zt===-1)break}let w=R[Zt];w&&w.connect(Ht)}}function O(ot,Et){Et===null?ot.matrixWorld.copy(ot.matrix):ot.matrixWorld.multiplyMatrices(Et.matrixWorld,ot.matrix),ot.matrixWorldInverse.copy(ot.matrixWorld).invert()}this.updateCamera=function(ot){if(s===null)return;let Et=ot.near,Ht=ot.far;g.texture!==null&&(g.depthNear>0&&(Et=g.depthNear),g.depthFar>0&&(Ht=g.depthFar)),I.near=F.near=P.near=Et,I.far=F.far=P.far=Ht,(Y!==I.near||W!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),Y=I.near,W=I.far),I.layers.mask=ot.layers.mask|6,P.layers.mask=I.layers.mask&-5,F.layers.mask=I.layers.mask&-3;let Zt=ot.parent,w=I.cameras;O(I,Zt);for(let U=0;U<w.length;U++)O(w[U],Zt);I.projectionMatrix.copy(P.projectionMatrix),I.projectionMatrixInverse.copy(P.projectionMatrixInverse),D===null&&ot.isPerspectiveCamera&&(D={camera:ot,fov:ot.fov,zoom:ot.zoom}),rt(ot,I,Zt)};function rt(ot,Et,Ht){Ht===null?ot.matrix.copy(Et.matrixWorld):(ot.matrix.copy(Ht.matrixWorld),ot.matrix.invert(),ot.matrix.multiply(Et.matrixWorld)),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.updateMatrixWorld(!0),ot.projectionMatrix.copy(Et.projectionMatrix),ot.projectionMatrixInverse.copy(Et.projectionMatrixInverse),ot.isPerspectiveCamera&&(ot.fov=Qo*2*Math.atan(1/ot.projectionMatrix.elements[5]),ot.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(ot){l=ot,u!==null&&(u.fixedFoveation=ot),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=ot)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(I)},this.getCameraTexture=function(ot){return m[ot]};let yt=null;function Lt(ot,Et){if(h=Et.getViewerPose(c||a),p=Et,h!==null){let Ht=h.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let Zt=!1;Ht.length!==I.cameras.length&&(I.cameras.length=0,Zt=!0);for(let k=0;k<Ht.length;k++){let gt=Ht[k],xt=null;if(d!==null)xt=d.getViewport(gt);else{let et=f.getViewSubImage(u,gt);xt=et.viewport,k===0&&(t.setRenderTargetTextures(v,et.colorTexture,et.depthStencilTexture),t.setRenderTarget(v))}let j=q[k];j===void 0&&(j=new Zn,j.layers.enable(k),j.viewport=new Ye,q[k]=j),j.matrix.fromArray(gt.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(gt.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(xt.x,xt.y,xt.width,xt.height),k===0&&(I.matrix.copy(j.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Zt===!0&&I.cameras.push(j)}let w=s.enabledFeatures;if(w&&w.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=n.getBinding();let k=f.getDepthInformation(Ht[0]);k&&k.isValid&&k.texture&&g.init(k,s.renderState)}if(w&&w.includes("camera-access")&&_){t.state.unbindTexture(),f=n.getBinding();for(let k=0;k<Ht.length;k++){let gt=Ht[k].camera;if(gt){let xt=m[gt];xt||(xt=new va,m[gt]=xt);let j=f.getCameraImage(gt);xt.sourceTexture=j}}}}for(let Ht=0;Ht<R.length;Ht++){let Zt=T[Ht],w=R[Ht];Zt!==null&&w!==void 0&&w.update(Zt,Et,c||a)}yt&&yt(ot,Et),Et.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Et}),p=null}let ne=new Qd;ne.setAnimationLoop(Lt),this.setAnimationLoop=function(ot){yt=ot},this.dispose=function(){}}},Zy=new Ue,cp=new ee;cp.set(-1,0,0,0,1,0,0,0,1);function Jy(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,au(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,b,E,v){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),f(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),u(g,m),m.isMeshPhysicalMaterial&&d(g,m,v)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),_(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,b,E):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===$n&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===$n&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let b=t.get(m),E=b.envMap,v=b.envMapRotation;E&&(g.envMap.value=E,g.envMapRotation.value.setFromMatrix4(Zy.makeRotationFromEuler(v)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(cp),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,b,E){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*b,g.scale.value=E*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function f(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,b){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===$n&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function _(g,m){let b=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function $y(i,t,e,n){let s={},r={};function a(b,E){let v=E.program;n.uniformBlockBinding(b,v,s[b.id])}function o(b,E){let v=s[b.id];v===void 0&&(p(b),v=l(b),s[b.id]=v,b.addEventListener("dispose",g));let R=E.program;n.updateUBOMapping(b,R);let T=t.render.frame;r[b.id]!==T&&(c(b),r[b.id]=T)}function l(b){let E=i.createBuffer(),v=b.__size,R=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,v,R),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function c(b){let E=s[b.id],v=b.uniforms,R=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let T=0,x=v.length;T<x;T++){let S=v[T];if(Array.isArray(S))for(let D=0,P=S.length;D<P;D++)h(S[D],T,D,R);else h(S,T,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(b,E,v,R){if(u(b,E,v,R)===!0){let T=b.__offset,x=b.value;if(Array.isArray(x)){let S=0;for(let D=0;D<x.length;D++){let P=x[D],F=_(P,!0);f(P,b.__data,S),S+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,b.__data)}}function f(b,E,v){typeof b=="number"||typeof b=="boolean"?E[v]=b:b.isMatrix3?(E[v]=b.elements[0],E[v+1]=b.elements[1],E[v+2]=b.elements[2],E[v+3]=0,E[v+4]=b.elements[3],E[v+5]=b.elements[4],E[v+6]=b.elements[5],E[v+7]=0,E[v+8]=b.elements[6],E[v+9]=b.elements[7],E[v+10]=b.elements[8],E[v+11]=0):ArrayBuffer.isView(b)?E.set(b.subarray(0,E.length-v),v):b.toArray(E,v)}function u(b,E,v,R){let T=b.value,x=E+"_"+v;if(Array.isArray(T)){R[x]===void 0&&(R[x]=[]);let S=R[x],D=!1;for(let P=0;P<T.length;P++)d(T[P],S,P)===!0&&(D=!0);return D}return d(T,R,x)}function d(b,E,v){if(E[v]===void 0)return typeof b=="number"||typeof b=="boolean"?E[v]=b:ArrayBuffer.isView(b)?E[v]=b.slice():E[v]=b.clone(),!0;{let R=E[v];if(typeof b=="number"||typeof b=="boolean"){if(R!==b)return E[v]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(R.equals(b)===!1)return R.copy(b),!0}}return!1}function p(b){let E=b.uniforms,v=0,R=16;for(let x=0,S=E.length;x<S;x++){let D=Array.isArray(E[x])?E[x]:[E[x]];for(let P=0,F=D.length;P<F;P++){let q=D[P],I=Array.isArray(q.value)?q.value:[q.value],Y=Array.isArray(E[x])||Array.isArray(q.value),W=v;for(let J=0,X=I.length;J<X;J++){let O=I[J],rt=_(O,Y),yt=v%R,Lt=yt%rt.boundary,ne=yt+Lt;v+=Lt,ne!==0&&R-ne<rt.storage&&(v+=R-ne),J===0&&(W=v),v+=rt.storage}let Q=q.type==="int"?Int32Array:q.type==="uint"?Uint32Array:Float32Array;q.__data=new Q((v-W)/Float32Array.BYTES_PER_ELEMENT),q.__offset=W}}let T=v%R;return T>0&&(v+=R-T),b.__size=v,b.__cache={},this}function _(b,E){let v={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(v.boundary=4,v.storage=4):b.isVector2?(v.boundary=8,v.storage=8):b.isVector3||b.isColor?(v.boundary=16,v.storage=12):b.isVector4?(v.boundary=16,v.storage=16):b.isMatrix3?(v.boundary=16,v.storage=48):b.isMatrix4?(v.boundary=16,v.storage=64):b.isTexture?ae("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(v.boundary=16,v.storage=b.byteLength):ae("WebGLRenderer: Unsupported uniform value type.",b),E===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function g(b){let E=b.target;E.removeEventListener("dispose",g),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function m(){for(let b in s)i.deleteBuffer(s[b]);s={},r={}}return{bind:a,update:o,dispose:m}}var Ky=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ki=null;function jy(){return Ki===null&&(Ki=new Pr(Ky,16,16,zs,hi),Ki.name="DFG_LUT",Ki.minFilter=Cn,Ki.magFilter=Cn,Ki.wrapS=xi,Ki.wrapT=xi,Ki.generateMipmaps=!1,Ki.needsUpdate=!0),Ki}var Sc=class{constructor(t={}){let{canvas:e=vd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=ei}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let _=d,g=new Set([zl,Bl,Ol]),m=new Set([ei,Fi,zr,nr,Ul,Fl]),b=new Uint32Array(4),E=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,T=null,x=[],S=[],D=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ji,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,F=!1,q=null,I=null,Y=null,W=null;this._outputColorSpace=Yn;let Q=0,J=0,X=null,O=-1,rt=null,yt=new Ye,Lt=new Ye,ne=null,ot=new oe(0),Et=0,Ht=e.width,Zt=e.height,w=1,U=null,L=null,k=new Ye(0,0,Ht,Zt),gt=new Ye(0,0,Ht,Zt),xt=!1,j=new Ds,et=new il,it=!1,ht=!1,ft=new Ue,_t=new G,wt=new Ye,H={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},V=!1;function $(){return X===null?w:1}let B=n;function he(M,z){return e.getContext(M,z)}let Vt,me,Mt,we,Kt,se,A,y,Z,at,dt,Ct,Rt,ct,ut,Pt,Dt,N,lt,bt,At,Nt,Bt;try{let M={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",zt,!1),e.addEventListener("webglcontextrestored",$t,!1),e.addEventListener("webglcontextcreationerror",Ot,!1),B===null){let z="webgl2";if(B=he(z,M),B===null)throw he(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ie()}catch(M){throw e.removeEventListener("webglcontextlost",zt,!1),e.removeEventListener("webglcontextrestored",$t,!1),e.removeEventListener("webglcontextcreationerror",Ot,!1),ce("WebGLRenderer: "+M.message),M}function ie(){Vt=new c_(B),Vt.init(),At=new qy(B,Vt),me=new jx(B,Vt,t,At),Mt=new Hy(B,Vt),me.reversedDepthBuffer&&u&&Mt.buffers.depth.setReversed(!0),I=B.createFramebuffer(),Y=B.createFramebuffer(),W=B.createFramebuffer(),we=new f_(B),Kt=new Cy,se=new Wy(B,Vt,Mt,Kt,me,At,we),A=new l_(P),y=new u0(B),Nt=new $x(B,y),Z=new h_(B,y,we,Nt),at=new p_(B,Z,y,Nt,we),N=new d_(B,me,se),ut=new Qx(Kt),dt=new Ry(P,A,Vt,me,Nt,ut),Ct=new Jy(P,Kt),Rt=new Iy,ct=new Oy(Vt),Dt=new Jx(P,A,Mt,at,p,l),Pt=new Gy(P,at,me),Bt=new $y(B,we,me,Mt),lt=new Kx(B,Vt,we),bt=new u_(B,Vt,we),we.programs=dt.programs,P.capabilities=me,P.extensions=Vt,P.properties=Kt,P.renderLists=Rt,P.shadowMap=Pt,P.state=Mt,P.info=we}_!==ei&&(D=new g_(_,e.width,e.height,o,s,r));let pt=new Eu(P,B);this.xr=pt,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let M=Vt.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=Vt.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return w},this.setPixelRatio=function(M){M===void 0||M===w||(w=M,this.setSize(Ht,Zt,!1))},this.getSize=function(M){return M.set(Ht,Zt)},this.setSize=function(M,z,st=!0){if(pt.isPresenting){ae("WebGLRenderer: Can't change size while VR device is presenting.");return}Ht=M,Zt=z,e.width=Math.floor(M*w),e.height=Math.floor(z*w),st===!0&&(e.style.width=M+"px",e.style.height=z+"px"),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,M,z)},this.getDrawingBufferSize=function(M){return M.set(Ht*w,Zt*w).floor()},this.setDrawingBufferSize=function(M,z,st){Ht=M,Zt=z,w=st,e.width=Math.floor(M*st),e.height=Math.floor(z*st),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,M,z)},this.setEffects=function(M){if(_===ei){ce("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let z=0;z<M.length;z++)if(M[z].isOutputPass===!0){ae("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(yt)},this.getViewport=function(M){return M.copy(k)},this.setViewport=function(M,z,st,K){M.isVector4?k.set(M.x,M.y,M.z,M.w):k.set(M,z,st,K),Mt.viewport(yt.copy(k).multiplyScalar($()).round())},this.getScissor=function(M){return M.copy(gt)},this.setScissor=function(M,z,st,K){M.isVector4?gt.set(M.x,M.y,M.z,M.w):gt.set(M,z,st,K),Mt.scissor(Lt.copy(gt).multiplyScalar($()).round())},this.getScissorTest=function(){return xt},this.setScissorTest=function(M){Mt.setScissorTest(xt=M)},this.setOpaqueSort=function(M){U=M},this.setTransparentSort=function(M){L=M},this.getClearColor=function(M){return M.copy(Dt.getClearColor())},this.setClearColor=function(){Dt.setClearColor(...arguments)},this.getClearAlpha=function(){return Dt.getClearAlpha()},this.setClearAlpha=function(){Dt.setClearAlpha(...arguments)},this.clear=function(M=!0,z=!0,st=!0){let K=0;if(M){let nt=!1;if(X!==null){let Ut=X.texture.format;nt=g.has(Ut)}if(nt){let Ut=X.texture.type,Jt=m.has(Ut),Ft=Dt.getClearColor(),kt=Dt.getClearAlpha(),te=Ft.r,le=Ft.g,be=Ft.b;Jt?(b[0]=te,b[1]=le,b[2]=be,b[3]=kt,B.clearBufferuiv(B.COLOR,0,b)):(E[0]=te,E[1]=le,E[2]=be,E[3]=kt,B.clearBufferiv(B.COLOR,0,E))}else K|=B.COLOR_BUFFER_BIT}z&&(K|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),st&&(K|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K!==0&&B.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),q=M},this.dispose=function(){e.removeEventListener("webglcontextlost",zt,!1),e.removeEventListener("webglcontextrestored",$t,!1),e.removeEventListener("webglcontextcreationerror",Ot,!1),D!==null&&D.dispose(),Dt.dispose(),Rt.dispose(),ct.dispose(),se.dispose(),Kt.dispose(),A.dispose(),at.dispose(),Z.dispose(),Nt.dispose(),Bt.dispose(),dt.dispose(),pt.dispose(),pt.removeEventListener("sessionstart",Yr),pt.removeEventListener("sessionend",ks),Ei.stop()};function zt(M){M.preventDefault(),iu("WebGLRenderer: Context Lost."),F=!0}function $t(){iu("WebGLRenderer: Context Restored."),F=!1;let M=we.autoReset,z=Pt.enabled,st=Pt.autoUpdate,K=Pt.needsUpdate,nt=Pt.type;ie(),we.autoReset=M,Pt.enabled=z,Pt.autoUpdate=st,Pt.needsUpdate=K,Pt.type=nt}function Ot(M){ce("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function ge(M){let z=M.target;z.removeEventListener("dispose",ge),rn(z)}function rn(M){Wn(M),Kt.remove(M)}function Wn(M){let z=Kt.get(M).programs;z!==void 0&&(z.forEach(function(st){dt.releaseProgram(st)}),(M.isShaderMaterial||M.isNodeMaterial)&&dt.releaseShaderCache(M))}this.renderBufferDirect=function(M,z,st,K,nt,Ut){z===null&&(z=H);let Jt=nt.isMesh&&nt.matrixWorld.determinantAffine()<0,Ft=pi(M,z,st,K,nt);Mt.setMaterial(K,Jt);let kt=st.index,te=1;if(K.wireframe===!0){if(kt=Z.getWireframeAttribute(st),kt===void 0)return;te=2}let le=st.drawRange,be=st.attributes.position,jt=le.start*te,_e=(le.start+le.count)*te;Ut!==null&&(jt=Math.max(jt,Ut.start*te),_e=Math.min(_e,(Ut.start+Ut.count)*te)),kt!==null?(jt=Math.max(jt,0),_e=Math.min(_e,kt.count)):be!=null&&(jt=Math.max(jt,0),_e=Math.min(_e,be.count));let tn=_e-jt;if(tn<0||tn===1/0)return;Nt.setup(nt,K,Ft,st,kt);let Oe,Be=lt;if(kt!==null&&(Oe=y.get(kt),Be=bt,Be.setIndex(Oe)),nt.isMesh)K.wireframe===!0?(Mt.setLineWidth(K.wireframeLinewidth*$()),Be.setMode(B.LINES)):Be.setMode(B.TRIANGLES);else if(nt.isLine){let yn=K.linewidth;yn===void 0&&(yn=1),Mt.setLineWidth(yn*$()),nt.isLineSegments?Be.setMode(B.LINES):nt.isLineLoop?Be.setMode(B.LINE_LOOP):Be.setMode(B.LINE_STRIP)}else nt.isPoints?Be.setMode(B.POINTS):nt.isSprite&&Be.setMode(B.TRIANGLES);if(nt.isBatchedMesh)if(Vt.get("WEBGL_multi_draw"))Be.renderMultiDraw(nt._multiDrawStarts,nt._multiDrawCounts,nt._multiDrawCount);else{let yn=nt._multiDrawStarts,Xt=nt._multiDrawCounts,vn=nt._multiDrawCount,Ie=kt?y.get(kt).bytesPerElement:1,ts=Kt.get(K).currentProgram.getUniforms();for(let pn=0;pn<vn;pn++)ts.setValue(B,"_gl_DrawID",pn),Be.render(yn[pn]/Ie,Xt[pn])}else if(nt.isInstancedMesh)Be.renderInstances(jt,tn,nt.count);else if(st.isInstancedBufferGeometry){let yn=st._maxInstanceCount!==void 0?st._maxInstanceCount:1/0,Xt=Math.min(st.instanceCount,yn);Be.renderInstances(jt,tn,Xt)}else Be.render(jt,tn)};function di(M,z,st,K){q!==null&&M.isNodeMaterial&&q.setObject(K,M),it===!0&&ut.setState(M,st,!1),M.transparent===!0&&M.side===Tn&&M.forceSinglePass===!1?(M.side=$n,M.needsUpdate=!0,qn(M,z,K),M.side=Os,M.needsUpdate=!0,qn(M,z,K),M.side=Tn):qn(M,z,K)}this.compile=function(M,z,st=null){st===null&&(st=M),q!==null&&q.renderStart(M,z,st),T=ct.get(st),T.init(z),S.push(T),st.traverseVisible(function(nt){nt.isLight&&nt.layers.test(z.layers)&&(T.pushLight(nt),nt.castShadow&&T.pushShadow(nt))}),M!==st&&M.traverseVisible(function(nt){nt.isLight&&nt.layers.test(z.layers)&&(T.pushLight(nt),nt.castShadow&&T.pushShadow(nt))}),T.setupLights(),q!==null&&q.updateLights(T.state.lightsArray),ht=this.localClippingEnabled,it=ut.init(this.clippingPlanes,ht),it===!0&&ut.setGlobalState(this.clippingPlanes,z),q!==null&&Pt.render(T.state.shadowsArray,st,z);let K=new Set;return M.traverse(function(nt){if(!(nt.isMesh||nt.isPoints||nt.isLine||nt.isSprite))return;let Ut=nt.material;if(Ut)if(Array.isArray(Ut))for(let Jt=0;Jt<Ut.length;Jt++){let Ft=Ut[Jt];di(Ft,st,z,nt),K.add(Ft)}else di(Ut,st,z,nt),K.add(Ut)}),T=S.pop(),q!==null&&q.renderEnd(),K},this.compileAsync=function(M,z,st=null){let K=this.compile(M,z,st);return new Promise(nt=>{function Ut(){if(K.forEach(function(Jt){let kt=Kt.get(Jt).currentProgram;(kt===void 0||kt.isReady())&&K.delete(Jt)}),K.size===0){nt(M);return}setTimeout(Ut,10)}Vt.get("KHR_parallel_shader_compile")!==null?Ut():setTimeout(Ut,10)})};let ar=null;function ro(M){ar&&ar(M)}function Yr(){Ei.stop()}function ks(){Ei.start()}let Ei=new Qd;Ei.setAnimationLoop(ro),typeof self<"u"&&Ei.setContext(self),this.setAnimationLoop=function(M){ar=M,pt.setAnimationLoop(M),M===null?Ei.stop():Ei.start()},pt.addEventListener("sessionstart",Yr),pt.addEventListener("sessionend",ks),this.render=function(M,z){if(z!==void 0&&z.isCamera!==!0){ce("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;q!==null&&q.renderStart(M,z);let st=pt.enabled===!0&&pt.isPresenting===!0,K=D!==null&&(X===null||st)&&D.begin(P,X);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),pt.enabled===!0&&pt.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(pt.cameraAutoUpdate===!0&&pt.updateCamera(z),z=pt.getCamera()),M.isScene===!0&&M.onBeforeRender(P,M,z,X),T=ct.get(M,S.length),T.init(z),T.state.textureUnits=se.getTextureUnits(),S.push(T),ft.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?et.setFromArrayCamera(z):j.setFromProjectionMatrix(ft,_i,z.reversedDepth),ht=this.localClippingEnabled,it=ut.init(this.clippingPlanes,ht),R=Rt.get(M,x.length),R.init(),x.push(R),this.info.render.frame++,pt.enabled===!0&&pt.isPresenting===!0){let Jt=P.xr.getDepthSensingMesh();Jt!==null&&kn(Jt,z,-1/0,P.sortObjects)}kn(M,z,0,P.sortObjects),R.finish(),q!==null&&q.updateLights(T.state.lightsArray),P.sortObjects===!0&&R.sort(U,L),V=pt.enabled===!1||pt.isPresenting===!1||pt.hasDepthSensing()===!1,V&&Dt.addToRenderList(R,M),this.info.autoReset===!0&&this.info.reset(),it===!0&&ut.beginShadows();let nt=T.state.shadowsArray;if(Pt.render(nt,M,z),it===!0&&ut.endShadows(),(K&&D.hasRenderPass())===!1){let Jt=R.opaque,Ft=R.transmissive;if(T.setupLights(),z.isArrayCamera){let kt=z.cameras;if(Ft.length>0)for(let te=0,le=kt.length;te<le;te++){let be=kt[te];an(Jt,Ft,M,be)}V&&Dt.render(M);for(let te=0,le=kt.length;te<le;te++){let be=kt[te];dn(R,M,be,be.viewport)}}else Ft.length>0&&an(Jt,Ft,M,z),V&&Dt.render(M),dn(R,M,z)}X!==null&&J===0&&(se.updateMultisampleRenderTarget(X),se.updateRenderTargetMipmap(X)),K&&D.end(P),M.isScene===!0&&M.onAfterRender(P,M,z),Nt.resetDefaultState(),O=-1,rt=null,S.pop(),S.length>0?(T=S[S.length-1],se.setTextureUnits(T.state.textureUnits),it===!0&&ut.setGlobalState(P.clippingPlanes,T.state.camera)):T=null,x.pop(),x.length>0?R=x[x.length-1]:R=null,q!==null&&q.renderEnd()};function kn(M,z,st,K){if(M.visible===!1)return;if(M.layers.test(z.layers)){if(M.isGroup)st=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(z);else if(M.isLight)T.pushLight(M),M.castShadow&&T.pushShadow(M);else if(M.isSprite){let Jt=z.isArrayCamera?et:j;if(!M.frustumCulled||M.intersectsFrustum(Jt)){K&&wt.setFromMatrixPosition(M.matrixWorld).applyMatrix4(ft);let Ft=at.update(M),kt=M.material;kt.visible&&R.push(M,Ft,kt,st,wt.z,null,z)}}else if(M.isMesh||M.isLine||M.isPoints){let Jt=z.isArrayCamera?et:j;if(!M.frustumCulled||M.intersectsFrustum(Jt)){let Ft=at.update(M),kt=M.material;if(K&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),wt.copy(M.boundingSphere.center)):(Ft.boundingSphere===null&&Ft.computeBoundingSphere(),wt.copy(Ft.boundingSphere.center)),wt.applyMatrix4(M.matrixWorld).applyMatrix4(ft)),Array.isArray(kt)){let te=Ft.groups;for(let le=0,be=te.length;le<be;le++){let jt=te[le],_e=kt[jt.materialIndex];_e&&_e.visible&&R.push(M,Ft,_e,st,wt.z,jt,z)}}else kt.visible&&R.push(M,Ft,kt,st,wt.z,null,z)}}}let Ut=M.children;for(let Jt=0,Ft=Ut.length;Jt<Ft;Jt++)kn(Ut[Jt],z,st,K)}function dn(M,z,st,K){let{opaque:nt,transmissive:Ut,transparent:Jt}=M;T.setupLightsView(st),it===!0&&ut.setGlobalState(P.clippingPlanes,st),K&&Mt.viewport(yt.copy(K)),nt.length>0&&Vs(nt,z,st),Ut.length>0&&Vs(Ut,z,st),Jt.length>0&&Vs(Jt,z,st),Mt.buffers.depth.setTest(!0),Mt.buffers.depth.setMask(!0),Mt.buffers.color.setMask(!0),Mt.setPolygonOffset(!1)}function an(M,z,st,K){if((st.isScene===!0?st.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[K.id]===void 0){let jt=Vt.has("EXT_color_buffer_half_float")||Vt.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[K.id]=new Fn(1,1,{generateMipmaps:!0,type:jt?hi:ei,minFilter:Ui,samples:Math.max(4,me.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ae.workingColorSpace})}let Ut=T.state.transmissionRenderTarget[K.id],Jt=K.viewport||yt;Ut.setSize(Jt.z*P.transmissionResolutionScale,Jt.w*P.transmissionResolutionScale);let Ft=P.getRenderTarget(),kt=P.getActiveCubeFace(),te=P.getActiveMipmapLevel();P.setRenderTarget(Ut),P.getClearColor(ot),Et=P.getClearAlpha(),Et<1&&P.setClearColor(16777215,.5),P.clear(),V&&Dt.render(st);let le=P.toneMapping;P.toneMapping=Ji;let be=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),T.setupLightsView(K),it===!0&&ut.setGlobalState(P.clippingPlanes,K),Vs(M,st,K),se.updateMultisampleRenderTarget(Ut),se.updateRenderTargetMipmap(Ut),Vt.has("WEBGL_multisampled_render_to_texture")===!1){let jt=!1;for(let _e=0,tn=z.length;_e<tn;_e++){let Oe=z[_e],{object:Be,geometry:yn,material:Xt,group:vn}=Oe;if(Xt.side===Tn&&Be.layers.test(K.layers)){let Ie=Xt.side;Xt.side=$n,Xt.needsUpdate=!0,Ss(Be,st,K,yn,Xt,vn),Xt.side=Ie,Xt.needsUpdate=!0,jt=!0}}jt===!0&&(se.updateMultisampleRenderTarget(Ut),se.updateRenderTargetMipmap(Ut))}P.setRenderTarget(Ft,kt,te),P.setClearColor(ot,Et),be!==void 0&&(K.viewport=be),P.toneMapping=le}function Vs(M,z,st){let K=z.isScene===!0?z.overrideMaterial:null;for(let nt=0,Ut=M.length;nt<Ut;nt++){let Jt=M[nt],{object:Ft,geometry:kt,group:te}=Jt,le=Jt.material;le.allowOverride===!0&&K!==null&&(le=K),Ft.layers.test(st.layers)&&Ss(Ft,z,st,kt,le,te)}}function Ss(M,z,st,K,nt,Ut){q!==null&&nt.isNodeMaterial&&q.setObject(M,nt),M.onBeforeRender(P,z,st,K,nt,Ut),M.modelViewMatrix.multiplyMatrices(st.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),nt.onBeforeRender(P,z,st,K,M,Ut),nt.transparent===!0&&nt.side===Tn&&nt.forceSinglePass===!1?(nt.side=$n,nt.needsUpdate=!0,P.renderBufferDirect(st,z,K,nt,M,Ut),nt.side=Os,nt.needsUpdate=!0,P.renderBufferDirect(st,z,K,nt,M,Ut),nt.side=Tn):P.renderBufferDirect(st,z,K,nt,M,Ut),M.onAfterRender(P,z,st,K,nt,Ut)}function Ln(M){let z=0;for(let st of M)st.texture!==null&&z++;return z}function qn(M,z,st){z.isScene!==!0&&(z=H);let K=Kt.get(M),nt=T.state.lights,Ut=T.state.shadowsArray,Jt=nt.state.version,Ft=dt.getParameters(M,nt.state,Ut,z,st,T.state.lightProbeGridArray),kt=dt.getProgramCacheKey(Ft),te=K.programs;K.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?z.environment:null,K.fog=z.fog;let le=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;K.envMap=A.get(M.envMap||K.environment,le),K.envMapRotation=K.environment!==null&&M.envMap===null?z.environmentRotation:M.envMapRotation,te===void 0&&(M.addEventListener("dispose",ge),te=new Map,K.programs=te,K.programVariants=new Map);let be=te.get(kt);if(be!==void 0){if(K.currentProgram===be&&K.lightsStateVersion===Jt)return Jr(M,Ft),be}else Ft.uniforms=dt.getUniforms(M),q!==null&&M.isNodeMaterial&&q.build(M,st,Ft),M.onBeforeCompile(Ft,P),be=dt.acquireProgram(Ft,kt),te.set(kt,be),K.uniforms=Ft.uniforms;let jt=K.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(jt.clippingPlanes=ut.uniform),Jr(M,Ft),K.needsLights=ao(M),K.lightsStateVersion=Jt,K.needsLights&&(jt.ambientLightColor.value=nt.state.ambient,jt.sunLights.value=nt.state.sun,jt.sunLightShadows.value=nt.state.sunShadow,jt.directionalLights.value=nt.state.directional,jt.directionalLightShadows.value=nt.state.directionalShadow,jt.spotLights.value=nt.state.spot,jt.spotLightShadows.value=nt.state.spotShadow,jt.rectAreaLights.value=nt.state.rectArea,jt.ltc_1.value=nt.state.rectAreaLTC1,jt.ltc_2.value=nt.state.rectAreaLTC2,jt.pointLights.value=nt.state.point,jt.pointLightShadows.value=nt.state.pointShadow,jt.hemisphereLights.value=nt.state.hemi,jt.sunShadowMatrix.value=nt.state.sunShadowMatrix,jt.sunShadowCascade.value=nt.state.sunShadowCascade,jt.directionalShadowMatrix.value=nt.state.directionalShadowMatrix,jt.spotLightMatrix.value=nt.state.spotLightMatrix,jt.spotLightMap.value=nt.state.spotLightMap,jt.pointShadowMatrix.value=nt.state.pointShadowMatrix),K.numLightProbeGrids=Ln(T.state.lightProbeGridArray),K.currentProgram=be,K.uniformsList=null,be}function Uc(M,z,st,K,nt){let Ut=Kt.get(M),Jt=Ut.currentProgram.id+","+K+","+nt,Ft=Ut.programVariants.get(Jt);return Ft===void 0?(Ft=qn(M,z,st),Ut.programVariants.set(Jt,Ft)):(Ut.currentProgram=Ft,Ut.uniformsList=null,Ut.outputColorSpace=K,Ut.toneMapping=nt),Ft}function Zr(M){if(M.uniformsList===null){let z=M.currentProgram.getUniforms();M.uniformsList=Gr.seqWithValue(z.seq,M.uniforms)}return M.uniformsList}function Jr(M,z){let st=Kt.get(M);st.outputColorSpace=z.outputColorSpace,st.batching=z.batching,st.batchingColor=z.batchingColor,st.instancing=z.instancing,st.instancingColor=z.instancingColor,st.instancingMorph=z.instancingMorph,st.skinning=z.skinning,st.morphTargets=z.morphTargets,st.morphNormals=z.morphNormals,st.morphColors=z.morphColors,st.morphTargetsCount=z.morphTargetsCount,st.numClippingPlanes=z.numClippingPlanes,st.numIntersection=z.numClipIntersection,st.vertexAlphas=z.vertexAlphas,st.vertexTangents=z.vertexTangents,st.toneMapping=z.toneMapping}function pi(M,z,st,K,nt){z.isScene!==!0&&(z=H),se.resetTextureUnits();let Ut=z.fog,Jt=K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial?z.environment:null,Ft=X===null?P.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:Ae.workingColorSpace,kt=K.isMeshStandardMaterial||K.isMeshLambertMaterial&&!K.envMap||K.isMeshPhongMaterial&&!K.envMap,te=A.get(K.envMap||Jt,kt),le=K.vertexColors===!0&&!!st.attributes.color&&st.attributes.color.itemSize===4,be=!!st.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),jt=!!st.morphAttributes.position,_e=!!st.morphAttributes.normal,tn=!!st.morphAttributes.color,Oe=Ji;K.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(Oe=P.toneMapping);let Be=st.morphAttributes.position||st.morphAttributes.normal||st.morphAttributes.color,yn=Be!==void 0?Be.length:0,Xt=Kt.get(K),vn=T.state.lights;if(it===!0&&(ht===!0||M!==rt)){let ze=M===rt&&K.id===O;ut.setState(K,M,ze)}let Ie=!1,ts=!1;K.version===Xt.__version?Xt.needsLights&&Xt.lightsStateVersion!==vn.state.version||nt.isBatchedMesh&&Xt.batching===!1||!nt.isBatchedMesh&&Xt.batching===!0||nt.isBatchedMesh&&Xt.batchingColor===!0&&nt._colorsTexture===null||nt.isBatchedMesh&&Xt.batchingColor===!1&&nt._colorsTexture!==null||nt.isInstancedMesh&&Xt.instancing===!1||!nt.isInstancedMesh&&Xt.instancing===!0||nt.isSkinnedMesh&&Xt.skinning===!1||!nt.isSkinnedMesh&&Xt.skinning===!0||nt.isInstancedMesh&&Xt.instancingColor===!0&&nt.instanceColor===null||nt.isInstancedMesh&&Xt.instancingColor===!1&&nt.instanceColor!==null||nt.isInstancedMesh&&Xt.instancingMorph===!0&&nt.morphTexture===null||nt.isInstancedMesh&&Xt.instancingMorph===!1&&nt.morphTexture!==null||Xt.envMap!==te||K.fog===!0&&Xt.fog!==Ut||Xt.numClippingPlanes!==void 0&&(Xt.numClippingPlanes!==ut.numPlanes||Xt.numIntersection!==ut.numIntersection)||Xt.vertexAlphas!==le||Xt.vertexTangents!==be||Xt.morphTargets!==jt||Xt.morphNormals!==_e||Xt.morphColors!==tn||Xt.morphTargetsCount!==yn||Xt.numLightProbeGrids!==Ln(T.state.lightProbeGridArray)?Ie=!0:(Xt.outputColorSpace!==Ft||Xt.toneMapping!==Oe)&&(ts=!0):(Ie=!0,Xt.__version=K.version);let pn=Xt.currentProgram;(Ie===!0||ts===!0)&&(pn=ts===!0?Uc(K,z,nt,Ft,Oe):qn(K,z,nt),q&&K.isNodeMaterial&&q.onUpdateProgram(K,pn,Xt));let bs=!1,zi=!1,es=!1,Re=pn.getUniforms(),En=Xt.uniforms;if(Mt.useProgram(pn.program)&&(bs=!0,zi=!0,es=!0),K.id!==O&&(O=K.id,zi=!0),bs||rt!==M){Mt.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),Re.setValue(B,"projectionMatrix",M.projectionMatrix),Re.setValue(B,"viewMatrix",M.matrixWorldInverse);let on=Re.map.cameraPosition;on!==void 0&&on.setValue(B,_t.setFromMatrixPosition(M.matrixWorld)),me.logarithmicDepthBuffer&&Re.setValue(B,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&Re.setValue(B,"isOrthographic",M.isOrthographicCamera===!0),rt!==M&&(rt=M,zi=!0,es=!0)}if(Xt.needsLights&&(vn.state.sunShadowMap.length>0&&Re.setValue(B,"sunShadowMap",vn.state.sunShadowMap,se),vn.state.directionalShadowMap.length>0&&Re.setValue(B,"directionalShadowMap",vn.state.directionalShadowMap,se),vn.state.spotShadowMap.length>0&&Re.setValue(B,"spotShadowMap",vn.state.spotShadowMap,se),vn.state.pointShadowMap.length>0&&Re.setValue(B,"pointShadowMap",vn.state.pointShadowMap,se)),nt.isSkinnedMesh){Re.setOptional(B,nt,"bindMatrix"),Re.setOptional(B,nt,"bindMatrixInverse");let ze=nt.skeleton;ze&&(ze.boneTexture===null&&ze.computeBoneTexture(),Re.setValue(B,"boneTexture",ze.boneTexture,se))}nt.isBatchedMesh&&(Re.setOptional(B,nt,"batchingTexture"),Re.setValue(B,"batchingTexture",nt._matricesTexture,se),Re.setOptional(B,nt,"batchingIdTexture"),Re.setValue(B,"batchingIdTexture",nt._indirectTexture,se),Re.setOptional(B,nt,"batchingColorTexture"),nt._colorsTexture!==null&&Re.setValue(B,"batchingColorTexture",nt._colorsTexture,se));let Kn=st.morphAttributes;if((Kn.position!==void 0||Kn.normal!==void 0||Kn.color!==void 0)&&N.update(nt,st,pn),(zi||Xt.receiveShadow!==nt.receiveShadow)&&(Xt.receiveShadow=nt.receiveShadow,Re.setValue(B,"receiveShadow",nt.receiveShadow)),(K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial)&&K.envMap===null&&z.environment!==null&&(En.envMapIntensity.value=z.environmentIntensity),En.dfgLUT!==void 0&&(En.dfgLUT.value=jy()),zi){if(Re.setValue(B,"toneMappingExposure",P.toneMappingExposure),Xt.needsLights&&Bi(En,es),Ut&&K.fog===!0&&Ct.refreshFogUniforms(En,Ut),Ct.refreshMaterialUniforms(En,K,w,Zt,T.state.transmissionRenderTarget[M.id]),Xt.needsLights&&Xt.numLightProbeGrids>0){let ze=v,on=0;for(let ye of T.state.lightProbeGridArray)ye.texture!==null&&(ze.textures[on]=ye.texture,ze.min[on]=ye.boundingBox.min,ze.max[on]=ye.boundingBox.max,ze.resolution[on]=ye.resolution,ze.intensity[on]=ye.intensity,on++);for(let ye in ze)ze[ye].length=on;En.probesSH.value=ze.textures,En.probesMin.value=ze.min,En.probesMax.value=ze.max,En.probesResolution.value=ze.resolution,En.probesIntensity.value=ze.intensity}Gr.upload(B,Zr(Xt),En,se)}if(K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(Gr.upload(B,Zr(Xt),En,se),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&Re.setValue(B,"center",nt.center),Re.setValue(B,"modelViewMatrix",nt.modelViewMatrix),Re.setValue(B,"normalMatrix",nt.normalMatrix),Re.setValue(B,"modelMatrix",nt.matrixWorld),K.uniformsGroups!==void 0){let ze=K.uniformsGroups;for(let on=0,ye=ze.length;on<ye;on++){let oo=ze[on];Bt.update(oo,pn),Bt.bind(oo,pn)}}return pn}function Bi(M,z){M.ambientLightColor.needsUpdate=z,M.sunLights.needsUpdate=z,M.sunLightShadows.needsUpdate=z,M.directionalLights.needsUpdate=z,M.directionalLightShadows.needsUpdate=z,M.pointLights.needsUpdate=z,M.pointLightShadows.needsUpdate=z,M.spotLights.needsUpdate=z,M.spotLightShadows.needsUpdate=z,M.rectAreaLights.needsUpdate=z,M.hemisphereLights.needsUpdate=z}function ao(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return Q},this.getActiveMipmapLevel=function(){return J},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(M,z,st){let K=Kt.get(M);K.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),Kt.get(M.texture).__webglTexture=z,Kt.get(M.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:st,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,z){let st=Kt.get(M);st.__webglFramebuffer=z,st.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(M,z=0,st=0){X=M,Q=z,J=st;let K=null,nt=!1,Ut=!1;if(M){let Ft=Kt.get(M);if(Ft.__useDefaultFramebuffer!==void 0){Mt.bindFramebuffer(B.FRAMEBUFFER,Ft.__webglFramebuffer),yt.copy(M.viewport),Lt.copy(M.scissor),ne=M.scissorTest,Mt.viewport(yt),Mt.scissor(Lt),Mt.setScissorTest(ne),O=-1;return}else if(Ft.__webglFramebuffer===void 0)se.setupRenderTarget(M);else if(Ft.__hasExternalTextures)se.rebindTextures(M,Kt.get(M.texture).__webglTexture,Kt.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let le=M.depthTexture;if(Ft.__boundDepthTexture!==le){if(le!==null&&Kt.has(le)&&(M.width!==le.image.width||M.height!==le.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");se.setupDepthRenderbuffer(M)}}let kt=M.texture;(kt.isData3DTexture||kt.isDataArrayTexture||kt.isCompressedArrayTexture)&&(Ut=!0);let te=Kt.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(te[z])?K=te[z][st]:K=te[z],nt=!0):M.samples>0&&se.useMultisampledRTT(M)===!1?K=Kt.get(M).__webglMultisampledFramebuffer:Array.isArray(te)?K=te[st]:K=te,yt.copy(M.viewport),Lt.copy(M.scissor),ne=M.scissorTest}else yt.copy(k).multiplyScalar(w).round(),Lt.copy(gt).multiplyScalar(w).round(),ne=xt;if(st!==0&&(K=I),Mt.bindFramebuffer(B.FRAMEBUFFER,K)&&Mt.drawBuffers(M,K),Mt.viewport(yt),Mt.scissor(Lt),Mt.setScissorTest(ne),nt){let Ft=Kt.get(M.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+z,Ft.__webglTexture,st)}else if(Ut){let Ft=z;for(let kt=0;kt<M.textures.length;kt++){let te=Kt.get(M.textures[kt]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+kt,te.__webglTexture,st,Ft)}}else if(M!==null&&st!==0){let Ft=Kt.get(M.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ft.__webglTexture,st)}O=-1};function Fc(M){let z=Kt.get(M);return(z.__readFormat!==M.format||z.__readType!==M.type)&&(z.__readFormat=M.format,z.__readType=M.type,z.__formatReadable=me.textureFormatReadable(M.format),z.__typeReadable=me.textureTypeReadable(M.type)),z}this.readRenderTargetPixels=function(M,z,st,K,nt,Ut,Jt,Ft=0){if(!(M&&M.isWebGLRenderTarget)){ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let kt=Kt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Jt!==void 0&&(kt=kt[Jt]),Array.isArray(kt)&&(kt=kt[0]),kt){let te=Mt.getBoundFramebuffer(B.READ_FRAMEBUFFER);Mt.bindFramebuffer(B.READ_FRAMEBUFFER,kt);try{let le=M.textures[Ft],be=le.format,jt=le.type;M.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Ft);let _e=Fc(le);if(_e.__formatReadable===!1){ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(_e.__typeReadable===!1){ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=M.width-K&&st>=0&&st<=M.height-nt&&B.readPixels(z,st,K,nt,At.convert(be),At.convert(jt),Ut)}finally{Mt.bindFramebuffer(B.READ_FRAMEBUFFER,te)}}},this.readRenderTargetPixelsAsync=async function(M,z,st,K,nt,Ut,Jt,Ft=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let kt=Kt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Jt!==void 0&&(kt=kt[Jt]),Array.isArray(kt)&&(kt=kt[0]),kt)if(z>=0&&z<=M.width-K&&st>=0&&st<=M.height-nt){let te=Mt.getBoundFramebuffer(B.READ_FRAMEBUFFER);Mt.bindFramebuffer(B.READ_FRAMEBUFFER,kt);let le=M.textures[Ft],be=le.format,jt=le.type;M.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Ft);let _e=Fc(le);if(_e.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(_e.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let tn=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,tn),B.bufferData(B.PIXEL_PACK_BUFFER,Ut.byteLength,B.STREAM_READ),B.readPixels(z,st,K,nt,At.convert(be),At.convert(jt),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),Mt.bindFramebuffer(B.READ_FRAMEBUFFER,te);let Oe=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Sd(B,Oe,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,tn),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Ut),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(tn),B.deleteSync(Oe),Ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,z=null,st=0){let K=Math.pow(2,-st),nt=Math.floor(M.image.width*K),Ut=Math.floor(M.image.height*K),Jt=z!==null?z.x:0,Ft=z!==null?z.y:0;se.setTexture2D(M,0),Mt.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,st,0,0,Jt,Ft,nt,Ut),Mt.unbindTexture()},this.copyTextureToTexture=function(M,z,st=null,K=null,nt=0,Ut=0){let Jt,Ft,kt,te,le,be,jt,_e,tn,Oe=M.isCompressedTexture?M.mipmaps[Ut]:M.image;if(st!==null)Jt=st.max.x-st.min.x,Ft=st.max.y-st.min.y,kt=st.isBox3?st.max.z-st.min.z:1,te=st.min.x,le=st.min.y,be=st.isBox3?st.min.z:0;else{let Re=Math.pow(2,-nt);Jt=Math.floor(M.width*Re),Ft=Math.floor(M.height*Re),M.isDataArrayTexture?kt=Oe.depth:M.isData3DTexture?kt=Math.floor(Oe.depth*Re):kt=1,te=0,le=0,be=0}K!==null?(jt=K.x,_e=K.y,tn=K.z):(jt=0,_e=0,tn=0);let Be=At.convert(z.format),yn=At.convert(z.type),Xt;z.isData3DTexture?(se.setTexture3D(z,0),Xt=B.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(se.setTexture2DArray(z,0),Xt=B.TEXTURE_2D_ARRAY):(se.setTexture2D(z,0),Xt=B.TEXTURE_2D),Mt.activeTexture(B.TEXTURE0),Mt.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,z.flipY),Mt.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),Mt.pixelStorei(B.UNPACK_ALIGNMENT,z.unpackAlignment);let vn=Mt.getParameter(B.UNPACK_ROW_LENGTH),Ie=Mt.getParameter(B.UNPACK_IMAGE_HEIGHT),ts=Mt.getParameter(B.UNPACK_SKIP_PIXELS),pn=Mt.getParameter(B.UNPACK_SKIP_ROWS),bs=Mt.getParameter(B.UNPACK_SKIP_IMAGES);Mt.pixelStorei(B.UNPACK_ROW_LENGTH,Oe.width),Mt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Oe.height),Mt.pixelStorei(B.UNPACK_SKIP_PIXELS,te),Mt.pixelStorei(B.UNPACK_SKIP_ROWS,le),Mt.pixelStorei(B.UNPACK_SKIP_IMAGES,be);let zi=M.isDataArrayTexture||M.isData3DTexture,es=z.isDataArrayTexture||z.isData3DTexture;if(M.isDepthTexture){let Re=Kt.get(M),En=Kt.get(z),Kn=Kt.get(Re.__renderTarget),ze=Kt.get(En.__renderTarget);Mt.bindFramebuffer(B.READ_FRAMEBUFFER,Kn.__webglFramebuffer),Mt.bindFramebuffer(B.DRAW_FRAMEBUFFER,ze.__webglFramebuffer);for(let on=0;on<kt;on++)zi&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Kt.get(M).__webglTexture,nt,be+on),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Kt.get(z).__webglTexture,Ut,tn+on)),B.blitFramebuffer(te,le,te+Jt,le+Ft,jt,_e,jt+Jt,_e+Ft,B.DEPTH_BUFFER_BIT,B.NEAREST);Mt.bindFramebuffer(B.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(nt!==0||M.isRenderTargetTexture||Kt.has(M)){let Re=Kt.get(M),En=Kt.get(z);Mt.bindFramebuffer(B.READ_FRAMEBUFFER,Y),Mt.bindFramebuffer(B.DRAW_FRAMEBUFFER,W);for(let Kn=0;Kn<kt;Kn++)zi?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Re.__webglTexture,nt,be+Kn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Re.__webglTexture,nt),es?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,En.__webglTexture,Ut,tn+Kn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,En.__webglTexture,Ut),nt!==0?B.blitFramebuffer(te,le,te+Jt,le+Ft,jt,_e,jt+Jt,_e+Ft,B.COLOR_BUFFER_BIT,B.NEAREST):es?B.copyTexSubImage3D(Xt,Ut,jt,_e,tn+Kn,te,le,Jt,Ft):B.copyTexSubImage2D(Xt,Ut,jt,_e,te,le,Jt,Ft);Mt.bindFramebuffer(B.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else es?M.isDataTexture||M.isData3DTexture?B.texSubImage3D(Xt,Ut,jt,_e,tn,Jt,Ft,kt,Be,yn,Oe.data):z.isCompressedArrayTexture?B.compressedTexSubImage3D(Xt,Ut,jt,_e,tn,Oe.width,Oe.height,kt,Be,Oe.data):B.texSubImage3D(Xt,Ut,jt,_e,tn,Jt,Ft,kt,Be,yn,Oe):M.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Ut,jt,_e,Jt,Ft,Be,yn,Oe.data):M.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Ut,jt,_e,Oe.width,Oe.height,Be,Oe.data):B.texSubImage2D(B.TEXTURE_2D,Ut,jt,_e,Jt,Ft,Be,yn,Oe);Mt.pixelStorei(B.UNPACK_ROW_LENGTH,vn),Mt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ie),Mt.pixelStorei(B.UNPACK_SKIP_PIXELS,ts),Mt.pixelStorei(B.UNPACK_SKIP_ROWS,pn),Mt.pixelStorei(B.UNPACK_SKIP_IMAGES,bs),Ut===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&B.generateMipmap(Xt),Mt.unbindTexture()},this.initRenderTarget=function(M){Kt.get(M).__webglFramebuffer===void 0&&se.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?se.setTextureCube(M,0):M.isData3DTexture?se.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?se.setTexture2DArray(M,0):se.setTexture2D(M,0),Mt.unbindTexture()},this.resetState=function(){Q=0,J=0,X=null,Mt.reset(),Nt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ae._getUnpackColorSpace()}};var $a=Yn,Ec=class i extends js{constructor(t){super(t),this.defaultDPI=90,this.defaultUnit="px"}load(t,e,n,s){let r=this,a=new La(r.manager);a.setPriority(r.priority),a.setCache(r.cache),a.setPath(r.path),a.setRequestHeader(r.requestHeader),a.setWithCredentials(r.withCredentials),a.load(t,function(o){try{e(r.parse(o))}catch(l){s?s(l):console.error(l),r.manager.itemError(t)}},n,s)}parse(t){let e=this;function n(w,U){if(w.nodeType!==1||(U=_(w,U),U.display==="none"))return;w.hasAttribute("filter")&&console.warn("THREE.SVGLoader: Filters are not supported.");let L=R(w),k=!1,gt=null;switch(w.nodeName){case"path":w.hasAttribute("d")&&(gt=s(w));break;case"rect":gt=l(w);break;case"polygon":gt=c(w);break;case"polyline":gt=h(w);break;case"circle":gt=f(w);break;case"ellipse":gt=u(w);break;case"line":gt=d(w);break;case"defs":case"clipPath":case"mask":case"pattern":case"marker":k=!0;break;case"use":let et=(w.getAttributeNS("http://www.w3.org/1999/xlink","href")||w.getAttribute("href")||"").substring(1),it=w.viewportElement.getElementById(et);it?n(it,U):console.warn("SVGLoader: 'use node' references non-existent node id: "+et);break;default:}if(gt){hp.test(U.fill)&&(U.fill=U.color),hp.test(U.stroke)&&(U.stroke=U.color),U.fill!==void 0&&U.fill!=="none"&&!U.fill.startsWith("url")&&gt.color.setStyle(U.fill,$a),S(gt,Et),W.push(gt);let j=Object.assign({},U);j.strokeWidth=U.strokeWidth*I(Et),gt.userData={node:w,style:j,transform:Et.clone(),gradients:J}}let xt=w.childNodes;for(let j=0;j<xt.length;j++){let et=xt[j];k||et.nodeName!=="symbol"&&n(et,U)}L&&(X.pop(),X.length>0?Et.copy(X[X.length-1]):Et.identity())}function s(w){let U=new Ni,L=new Tt,k=new Tt,gt=new Tt,xt=!1,j=w.getAttribute("d");if(j===""||j==="none")return null;let et=j.match(/[a-df-z][^a-df-z]*/ig);for(let it=0,ht=et.length;it<ht;it++){let ft=et[it],_t=ft.charAt(0),wt=ft.slice(1).trim();xt===!0&&(_t!=="M"&&_t!=="m"&&_t!=="Z"&&_t!=="z"&&U.moveTo(gt.x,gt.y),xt=!1);let H;switch(_t){case"M":H=m(wt);for(let V=0,$=H.length;V<$;V+=2)L.x=H[V+0],L.y=H[V+1],k.x=L.x,k.y=L.y,V===0?U.moveTo(L.x,L.y):U.lineTo(L.x,L.y),V===0&&gt.copy(L);break;case"H":H=m(wt);for(let V=0,$=H.length;V<$;V++)L.x=H[V],k.x=L.x,k.y=L.y,U.lineTo(L.x,L.y);break;case"V":H=m(wt);for(let V=0,$=H.length;V<$;V++)L.y=H[V],k.x=L.x,k.y=L.y,U.lineTo(L.x,L.y);break;case"L":H=m(wt);for(let V=0,$=H.length;V<$;V+=2)L.x=H[V+0],L.y=H[V+1],k.x=L.x,k.y=L.y,U.lineTo(L.x,L.y);break;case"C":H=m(wt);for(let V=0,$=H.length;V<$;V+=6)U.bezierCurveTo(H[V+0],H[V+1],H[V+2],H[V+3],H[V+4],H[V+5]),k.x=H[V+2],k.y=H[V+3],L.x=H[V+4],L.y=H[V+5];break;case"S":H=m(wt);for(let V=0,$=H.length;V<$;V+=4)U.bezierCurveTo(g(L.x,k.x),g(L.y,k.y),H[V+0],H[V+1],H[V+2],H[V+3]),k.x=H[V+0],k.y=H[V+1],L.x=H[V+2],L.y=H[V+3];break;case"Q":H=m(wt);for(let V=0,$=H.length;V<$;V+=4)U.quadraticCurveTo(H[V+0],H[V+1],H[V+2],H[V+3]),k.x=H[V+0],k.y=H[V+1],L.x=H[V+2],L.y=H[V+3];break;case"T":H=m(wt);for(let V=0,$=H.length;V<$;V+=2){let B=g(L.x,k.x),he=g(L.y,k.y);U.quadraticCurveTo(B,he,H[V+0],H[V+1]),k.x=B,k.y=he,L.x=H[V+0],L.y=H[V+1]}break;case"A":H=m(wt,[3,4],7);for(let V=0,$=H.length;V<$;V+=7){if(H[V+5]==L.x&&H[V+6]==L.y)continue;let B=L.clone();L.x=H[V+5],L.y=H[V+6],k.x=L.x,k.y=L.y,a(U,H[V],H[V+1],H[V+2],H[V+3],H[V+4],B,L)}break;case"m":H=m(wt);for(let V=0,$=H.length;V<$;V+=2)L.x+=H[V+0],L.y+=H[V+1],k.x=L.x,k.y=L.y,V===0?U.moveTo(L.x,L.y):U.lineTo(L.x,L.y),V===0&&gt.copy(L);break;case"h":H=m(wt);for(let V=0,$=H.length;V<$;V++)L.x+=H[V],k.x=L.x,k.y=L.y,U.lineTo(L.x,L.y);break;case"v":H=m(wt);for(let V=0,$=H.length;V<$;V++)L.y+=H[V],k.x=L.x,k.y=L.y,U.lineTo(L.x,L.y);break;case"l":H=m(wt);for(let V=0,$=H.length;V<$;V+=2)L.x+=H[V+0],L.y+=H[V+1],k.x=L.x,k.y=L.y,U.lineTo(L.x,L.y);break;case"c":H=m(wt);for(let V=0,$=H.length;V<$;V+=6)U.bezierCurveTo(L.x+H[V+0],L.y+H[V+1],L.x+H[V+2],L.y+H[V+3],L.x+H[V+4],L.y+H[V+5]),k.x=L.x+H[V+2],k.y=L.y+H[V+3],L.x+=H[V+4],L.y+=H[V+5];break;case"s":H=m(wt);for(let V=0,$=H.length;V<$;V+=4)U.bezierCurveTo(g(L.x,k.x),g(L.y,k.y),L.x+H[V+0],L.y+H[V+1],L.x+H[V+2],L.y+H[V+3]),k.x=L.x+H[V+0],k.y=L.y+H[V+1],L.x+=H[V+2],L.y+=H[V+3];break;case"q":H=m(wt);for(let V=0,$=H.length;V<$;V+=4)U.quadraticCurveTo(L.x+H[V+0],L.y+H[V+1],L.x+H[V+2],L.y+H[V+3]),k.x=L.x+H[V+0],k.y=L.y+H[V+1],L.x+=H[V+2],L.y+=H[V+3];break;case"t":H=m(wt);for(let V=0,$=H.length;V<$;V+=2){let B=g(L.x,k.x),he=g(L.y,k.y);U.quadraticCurveTo(B,he,L.x+H[V+0],L.y+H[V+1]),k.x=B,k.y=he,L.x=L.x+H[V+0],L.y=L.y+H[V+1]}break;case"a":H=m(wt,[3,4],7);for(let V=0,$=H.length;V<$;V+=7){if(H[V+5]==0&&H[V+6]==0)continue;let B=L.clone();L.x+=H[V+5],L.y+=H[V+6],k.x=L.x,k.y=L.y,a(U,H[V],H[V+1],H[V+2],H[V+3],H[V+4],B,L)}break;case"Z":case"z":U.currentPath.autoClose=!0,U.currentPath.curves.length>0&&(L.copy(gt),U.currentPath.currentPoint.copy(L),xt=!0);break;default:console.warn(ft)}}return U}function r(w){if(!(!w.sheet||!w.sheet.cssRules||!w.sheet.cssRules.length))for(let U=0;U<w.sheet.cssRules.length;U++){let L=w.sheet.cssRules[U];if(L.type!==1)continue;let k=L.selectorText.split(/,/gm).filter(Boolean).map(xt=>xt.trim()),gt={};for(let xt=0;xt<L.style.length;xt++){let j=L.style[xt];gt[j]=L.style.getPropertyValue(j)}for(let xt=0;xt<k.length;xt++)Q.set(k[xt],Object.assign(Q.get(k[xt])||{},gt))}}function a(w,U,L,k,gt,xt,j,et){if(U==0||L==0){w.lineTo(et.x,et.y);return}k=k*Math.PI/180,U=Math.abs(U),L=Math.abs(L);let it=(j.x-et.x)/2,ht=(j.y-et.y)/2,ft=Math.cos(k)*it+Math.sin(k)*ht,_t=-Math.sin(k)*it+Math.cos(k)*ht,wt=U*U,H=L*L,V=ft*ft,$=_t*_t,B=V/wt+$/H;if(B>1){let Z=Math.sqrt(B);U=Z*U,L=Z*L,wt=U*U,H=L*L}let he=wt*$+H*V,Vt=(wt*H-he)/he,me=Math.sqrt(Math.max(0,Vt));gt===xt&&(me=-me);let Mt=me*U*_t/L,we=-me*L*ft/U,Kt=Math.cos(k)*Mt-Math.sin(k)*we+(j.x+et.x)/2,se=Math.sin(k)*Mt+Math.cos(k)*we+(j.y+et.y)/2,A=o(1,0,(ft-Mt)/U,(_t-we)/L),y=o((ft-Mt)/U,(_t-we)/L,(-ft-Mt)/U,(-_t-we)/L)%(Math.PI*2);w.currentPath.absellipse(Kt,se,U,L,A,A+y,xt===0,k)}function o(w,U,L,k){let gt=w*L+U*k,xt=Math.sqrt(w*w+U*U)*Math.sqrt(L*L+k*k),j=Math.acos(Math.max(-1,Math.min(1,gt/xt)));return w*k-U*L<0&&(j=-j),j}function l(w){let U=v(w.getAttribute("x")||0),L=v(w.getAttribute("y")||0),k=v(w.getAttribute("width")),gt=v(w.getAttribute("height")),xt=Math.min(v(w.getAttribute("rx")||w.getAttribute("ry")||0),k/2),j=Math.min(v(w.getAttribute("ry")||w.getAttribute("rx")||0),gt/2);if(k<=0||gt<=0)return null;let et=1-.551915024494,it=new Ni;return it.moveTo(U+xt,L),it.lineTo(U+k-xt,L),(xt!==0||j!==0)&&it.bezierCurveTo(U+k-xt*et,L,U+k,L+j*et,U+k,L+j),it.lineTo(U+k,L+gt-j),(xt!==0||j!==0)&&it.bezierCurveTo(U+k,L+gt-j*et,U+k-xt*et,L+gt,U+k-xt,L+gt),it.lineTo(U+xt,L+gt),(xt!==0||j!==0)&&it.bezierCurveTo(U+xt*et,L+gt,U,L+gt-j*et,U,L+gt-j),it.lineTo(U,L+j),(xt!==0||j!==0)&&it.bezierCurveTo(U,L+j*et,U+xt*et,L,U+xt,L),it}function c(w){function U(xt,j,et){let it=v(j),ht=v(et);gt===0?k.moveTo(it,ht):k.lineTo(it,ht),gt++}let L=/([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)(?:\s*,\s*|\s+)([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)/g,k=new Ni,gt=0;return w.getAttribute("points").replace(L,U),k.currentPath.autoClose=!0,k}function h(w){function U(xt,j,et){let it=v(j),ht=v(et);gt===0?k.moveTo(it,ht):k.lineTo(it,ht),gt++}let L=/([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)(?:\s*,\s*|\s+)([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)/g,k=new Ni,gt=0;return w.getAttribute("points").replace(L,U),k.currentPath.autoClose=!1,k}function f(w){let U=v(w.getAttribute("cx")||0),L=v(w.getAttribute("cy")||0),k=v(w.getAttribute("r")||0);if(k===0)return null;let gt=new Zi;gt.absarc(U,L,k,0,Math.PI*2);let xt=new Ni;return xt.subPaths.push(gt),xt}function u(w){let U=v(w.getAttribute("cx")||0),L=v(w.getAttribute("cy")||0),k=v(w.getAttribute("rx")||0),gt=v(w.getAttribute("ry")||0);if(k===0||gt===0)return null;let xt=new Zi;xt.absellipse(U,L,k,gt,0,Math.PI*2);let j=new Ni;return j.subPaths.push(xt),j}function d(w){let U=v(w.getAttribute("x1")||0),L=v(w.getAttribute("y1")||0),k=v(w.getAttribute("x2")||0),gt=v(w.getAttribute("y2")||0),xt=new Ni;return xt.moveTo(U,L),xt.lineTo(k,gt),xt.currentPath.autoClose=!1,xt}function p(w){let U="http://www.w3.org/1999/xlink",L=w.querySelectorAll("linearGradient, radialGradient"),k=["x1","y1","x2","y2","cx","cy","r","fx","fy","gradientUnits","gradientTransform","spreadMethod"],gt=new Map;for(let j of L){let et=j.getAttribute("id");if(!et)continue;let it={type:j.nodeName==="radialGradient"?"radialGradient":"linearGradient",attrs:{},stops:null,href:null},ht=j.getAttributeNS(U,"href")||j.getAttribute("href")||"";ht.startsWith("#")&&(it.href=ht.substring(1));for(let _t of k)j.hasAttribute(_t)&&(it.attrs[_t]=j.getAttribute(_t));let ft=j.querySelectorAll("stop");if(ft.length>0){it.stops=[];for(let _t of ft){let wt=_t.getAttribute("stop-color");!wt&&_t.style&&(wt=_t.style["stop-color"]),wt||(wt="#000");let H=_t.getAttribute("stop-opacity");(H===null||H==="")&&_t.style&&(H=_t.style["stop-opacity"]),H=H===null||H===""||H===void 0?1:Math.max(0,Math.min(1,parseFloat(H)));let V=_t.getAttribute("offset")||"0",$=Math.max(0,Math.min(1,parseFloat(V)/(V.trim().endsWith("%")?100:1)));it.stops.push({offset:$,color:wt,opacity:H})}}gt.set(et,it)}function xt(j,et){let it=gt.get(j);if(!it||et.has(j))return it;if(et.add(j),it.href&&gt.has(it.href)){let ht=xt(it.href,et);if(ht){it.stops||(it.stops=ht.stops);for(let ft in ht.attrs)ft in it.attrs||(it.attrs[ft]=ht.attrs[ft])}}return it}for(let j of gt.keys())xt(j,new Set);for(let[j,et]of gt){let _t=function(wt){return typeof wt!="string"?0:wt.endsWith("%")?parseFloat(wt)/100:v(wt)},it=et.attrs,ht=it.gradientUnits==="userSpaceOnUse"?"userSpaceOnUse":"objectBoundingBox",ft={type:et.type,gradientUnits:ht,spreadMethod:it.spreadMethod==="reflect"||it.spreadMethod==="repeat"?it.spreadMethod:"pad",gradientTransform:null,stops:(et.stops||[]).slice().sort((wt,H)=>wt.offset-H.offset)};if(it.gradientTransform&&(ft.gradientTransform=new ee,x(it.gradientTransform,ft.gradientTransform)),et.type==="linearGradient")ft.x1=it.x1!==void 0?_t(it.x1):0,ft.y1=it.y1!==void 0?_t(it.y1):0,ft.x2=it.x2!==void 0?_t(it.x2):ht==="objectBoundingBox"?1:0,ft.y2=it.y2!==void 0?_t(it.y2):0;else{let wt=ht==="objectBoundingBox"?.5:0,H=ht==="objectBoundingBox"?.5:0;ft.cx=it.cx!==void 0?_t(it.cx):wt,ft.cy=it.cy!==void 0?_t(it.cy):wt,ft.r=it.r!==void 0?_t(it.r):H,ft.fx=it.fx!==void 0?_t(it.fx):ft.cx,ft.fy=it.fy!==void 0?_t(it.fy):ft.cy}J[j]=ft}}function _(w,U){U=Object.assign({},U);let L={};if(w.hasAttribute("class")){let j=w.getAttribute("class").split(/\s/).filter(Boolean).map(et=>et.trim());for(let et=0;et<j.length;et++)L=Object.assign(L,Q.get("."+j[et]))}w.hasAttribute("id")&&(L=Object.assign(L,Q.get("#"+w.getAttribute("id"))));function k(j,et,it){it===void 0&&(it=function(ft){return ft}),w.hasAttribute(j)&&(U[et]=it(w.getAttribute(j))),L[j]&&(U[et]=it(L[j])),w.style&&w.style[j]!==""&&(U[et]=it(w.style[j]))}function gt(j){return Math.max(0,Math.min(1,v(j)))}function xt(j){return Math.max(0,v(j))}return k("color","color"),k("fill","fill"),k("fill-opacity","fillOpacity",gt),k("fill-rule","fillRule"),k("opacity","opacity",gt),k("stroke","stroke"),k("stroke-opacity","strokeOpacity",gt),k("stroke-width","strokeWidth",xt),k("stroke-linejoin","strokeLineJoin"),k("stroke-linecap","strokeLineCap"),k("stroke-miterlimit","strokeMiterLimit",xt),k("visibility","visibility"),k("display","display"),U}function g(w,U){return w-(U-w)}function m(w,U,L){if(typeof w!="string")throw new TypeError("Invalid input: "+typeof w);let k={SEPARATOR:/[ \t\r\n\,.\-+]/,WHITESPACE:/[ \t\r\n]/,DIGIT:/[\d]/,SIGN:/[-+]/,POINT:/\./,COMMA:/,/,EXP:/e/i,FLAGS:/[01]/},gt=0,xt=1,j=2,et=3,it=gt,ht=!0,ft="",_t="",wt=[];function H(he,Vt,me){let Mt=new SyntaxError('Unexpected character "'+he+'" at index '+Vt+".");throw Mt.partial=me,Mt}function V(){ft!==""&&(_t===""?wt.push(Number(ft)):wt.push(Number(ft)*Math.pow(10,Number(_t)))),ft="",_t=""}let $,B=w.length;for(let he=0;he<B;he++){if($=w[he],Array.isArray(U)&&U.includes(wt.length%L)&&k.FLAGS.test($)){it=xt,ft=$,V();continue}if(it===gt){if(k.WHITESPACE.test($))continue;if(k.DIGIT.test($)||k.SIGN.test($)){it=xt,ft=$;continue}if(k.POINT.test($)){it=j,ft=$;continue}k.COMMA.test($)&&(ht&&H($,he,wt),ht=!0)}if(it===xt){if(k.DIGIT.test($)){ft+=$;continue}if(k.POINT.test($)){ft+=$,it=j;continue}if(k.EXP.test($)){it=et;continue}k.SIGN.test($)&&ft.length===1&&k.SIGN.test(ft[0])&&H($,he,wt)}if(it===j){if(k.DIGIT.test($)){ft+=$;continue}if(k.EXP.test($)){it=et;continue}k.POINT.test($)&&ft[ft.length-1]==="."&&H($,he,wt)}if(it===et){if(k.DIGIT.test($)){_t+=$;continue}if(k.SIGN.test($)){if(_t===""){_t+=$;continue}_t.length===1&&k.SIGN.test(_t)&&H($,he,wt)}}k.WHITESPACE.test($)?(V(),it=gt,ht=!1):k.COMMA.test($)?(V(),it=gt,ht=!0):k.SIGN.test($)?(V(),it=xt,ft=$):k.POINT.test($)?(V(),it=j,ft=$):H($,he,wt)}return V(),wt}let b=["mm","cm","in","pt","pc","px"],E={mm:{mm:1,cm:.1,in:1/25.4,pt:72/25.4,pc:6/25.4,px:-1},cm:{mm:10,cm:1,in:1/2.54,pt:72/2.54,pc:6/2.54,px:-1},in:{mm:25.4,cm:2.54,in:1,pt:72,pc:6,px:-1},pt:{mm:25.4/72,cm:2.54/72,in:1/72,pt:1,pc:6/72,px:-1},pc:{mm:25.4/6,cm:2.54/6,in:1/6,pt:72/6,pc:1,px:-1},px:{px:1}};function v(w){let U="px";if(typeof w=="string"||w instanceof String)for(let k=0,gt=b.length;k<gt;k++){let xt=b[k];if(w.endsWith(xt)){U=xt,w=w.substring(0,w.length-xt.length);break}}let L;return U==="px"&&e.defaultUnit!=="px"?L=E.in[e.defaultUnit]/e.defaultDPI:(L=E[U][e.defaultUnit],L<0&&(L=E[U].in*e.defaultDPI)),L*parseFloat(w)}function R(w){if(!(w.hasAttribute("transform")||w.nodeName==="use"&&(w.hasAttribute("x")||w.hasAttribute("y"))))return null;let U=T(w);return X.length>0&&U.premultiply(X[X.length-1]),Et.copy(U),X.push(U),U}function T(w){let U=new ee;if(w.nodeName==="use"&&(w.hasAttribute("x")||w.hasAttribute("y"))){let L=v(w.getAttribute("x")||0),k=v(w.getAttribute("y")||0);U.makeTranslation(L,k)}return w.hasAttribute("transform")&&x(w.getAttribute("transform"),U),U}function x(w,U){let L=O,k=w.split(")");for(let gt=k.length-1;gt>=0;gt--){let xt=k[gt].trim();if(xt==="")continue;let j=xt.indexOf("("),et=xt.length;if(j>0&&j<et){let it=xt.slice(gt>0&&xt[0]===","?1:0,j).trim(),ht=m(xt.slice(j+1));switch(L.identity(),it){case"translate":if(ht.length>=1){let ft=ht[0],_t=0;ht.length>=2&&(_t=ht[1]),L.makeTranslation(ft,_t)}break;case"rotate":if(ht.length>=1){let ft=0,_t=0,wt=0;ft=ht[0]*Math.PI/180,ht.length>=3&&(_t=ht[1],wt=ht[2]),rt.makeTranslation(-_t,-wt),yt.makeRotation(ft),Lt.multiplyMatrices(yt,rt),rt.makeTranslation(_t,wt),L.multiplyMatrices(rt,Lt)}break;case"scale":if(ht.length>=1){let ft=ht[0],_t=ft;ht.length>=2&&(_t=ht[1]),L.makeScale(ft,_t)}break;case"skewX":ht.length===1&&L.set(1,Math.tan(ht[0]*Math.PI/180),0,0,1,0,0,0,1);break;case"skewY":ht.length===1&&L.set(1,0,0,Math.tan(ht[0]*Math.PI/180),1,0,0,0,1);break;case"matrix":ht.length===6&&L.set(ht[0],ht[2],ht[4],ht[1],ht[3],ht[5],0,0,1);break}U.premultiply(L)}}return U}function S(w,U){function L(j){ot.set(j.x,j.y,1).applyMatrix3(U),j.set(ot.x,ot.y)}function k(j){let et=j.xRadius,it=j.yRadius,ht=Math.cos(j.aRotation),ft=Math.sin(j.aRotation),_t=new G(et*ht,et*ft,0),wt=new G(-it*ft,it*ht,0),H=_t.applyMatrix3(U),V=wt.applyMatrix3(U),$=O.set(H.x,V.x,0,H.y,V.y,0,0,0,1),B=rt.copy($).invert(),me=yt.copy(B).transpose().multiply(B).elements,Mt=Y(me[0],me[1],me[4]),we=Math.sqrt(Mt.rt1),Kt=Math.sqrt(Mt.rt2);if(j.xRadius=1/we,j.yRadius=1/Kt,j.aRotation=Math.atan2(Mt.sn,Mt.cs),!((j.aEndAngle-j.aStartAngle)%(2*Math.PI)<Number.EPSILON)){let A=rt.set(we,0,0,0,Kt,0,0,0,1),y=yt.set(Mt.cs,Mt.sn,0,-Mt.sn,Mt.cs,0,0,0,1),Z=A.multiply(y).multiply($),at=dt=>{let{x:Ct,y:Rt}=new G(Math.cos(dt),Math.sin(dt),0).applyMatrix3(Z);return Math.atan2(Rt,Ct)};j.aStartAngle=at(j.aStartAngle),j.aEndAngle=at(j.aEndAngle),D(U)&&(j.aClockwise=!j.aClockwise)}}function gt(j){let et=F(U),it=q(U);j.xRadius*=et,j.yRadius*=it;let ht=et>Number.EPSILON?Math.atan2(U.elements[1],U.elements[0]):Math.atan2(-U.elements[3],U.elements[4]);j.aRotation+=ht,D(U)&&(j.aStartAngle*=-1,j.aEndAngle*=-1,j.aClockwise=!j.aClockwise)}let xt=w.subPaths;for(let j=0,et=xt.length;j<et;j++){let ht=xt[j].curves;for(let ft=0;ft<ht.length;ft++){let _t=ht[ft];_t.isLineCurve?(L(_t.v1),L(_t.v2)):_t.isCubicBezierCurve?(L(_t.v0),L(_t.v1),L(_t.v2),L(_t.v3)):_t.isQuadraticBezierCurve?(L(_t.v0),L(_t.v1),L(_t.v2)):_t.isEllipseCurve&&(ne.set(_t.aX,_t.aY),L(ne),_t.aX=ne.x,_t.aY=ne.y,P(U)?k(_t):gt(_t))}}}function D(w){let U=w.elements;return U[0]*U[4]-U[1]*U[3]<0}function P(w){let U=w.elements,L=U[0]*U[3]+U[1]*U[4];if(L===0)return!1;let k=F(w),gt=q(w);return Math.abs(L/(k*gt))>Number.EPSILON}function F(w){let U=w.elements;return Math.sqrt(U[0]*U[0]+U[1]*U[1])}function q(w){let U=w.elements;return Math.sqrt(U[3]*U[3]+U[4]*U[4])}function I(w){let U=w.elements,L=U[0]*U[4]-U[1]*U[3];return Math.sqrt(Math.abs(L))}function Y(w,U,L){let k,gt,xt,j,et,it=w+L,ht=w-L,ft=Math.sqrt(ht*ht+4*U*U);return it>0?(k=.5*(it+ft),et=1/k,gt=w*et*L-U*et*U):it<0?gt=.5*(it-ft):(k=.5*ft,gt=-.5*ft),ht>0?xt=ht+ft:xt=ht-ft,Math.abs(xt)>2*Math.abs(U)?(et=-2*U/xt,j=1/Math.sqrt(1+et*et),xt=et*j):Math.abs(U)===0?(xt=1,j=0):(et=-.5*xt/U,xt=1/Math.sqrt(1+et*et),j=et*xt),ht>0&&(et=xt,xt=-j,j=et),{rt1:k,rt2:gt,cs:xt,sn:j}}let W=[],Q=new Map,J=Object.create(null),X=[],O=new ee,rt=new ee,yt=new ee,Lt=new ee,ne=new Tt,ot=new G,Et=new ee,Ht=new DOMParser().parseFromString(t,"image/svg+xml");return p(Ht),Ht.querySelectorAll("style").forEach(r),n(Ht.documentElement,{color:"#000",fill:"#000",fillOpacity:1,strokeOpacity:1,strokeWidth:1,strokeLineJoin:"miter",strokeLineCap:"butt",strokeMiterLimit:4}),{paths:W,gradients:J,xml:Ht.documentElement}}static createFillMaterial(t){let e=t.userData.style;if(e.fill===void 0||e.fill==="none")return null;let n=t.color,s=null,r=up.exec(e.fill);if(r){let o=t.userData.gradients&&t.userData.gradients[r[1]];s=Qy(o,t)}let a=new Di({opacity:e.fillOpacity*(e.opacity||1),transparent:!0,side:Tn,depthWrite:!1});return s!==null?a.map=s:a.color=n,a}static createStrokeMaterial(t){let e=t.userData.style;return e.stroke===void 0||e.stroke==="none"?null:(up.test(e.stroke)&&console.warn("THREE.SVGLoader: Gradient strokes are not supported."),new Di({color:new oe().setStyle(e.stroke,$a),opacity:e.strokeOpacity*(e.opacity||1),transparent:!0,side:Tn,depthWrite:!1}))}static createShapes(t){return console.warn("SVGLoader: createShapes() is deprecated. Use shapePath.toShapes() instead."),t.toShapes()}static getStrokeStyle(t,e,n,s,r){return t=t!==void 0?t:1,e=e!==void 0?e:"#000",n=n!==void 0?n:"miter",s=s!==void 0?s:"butt",r=r!==void 0?r:4,{strokeColor:e,strokeWidth:t,strokeLineJoin:n,strokeLineCap:s,strokeMiterLimit:r}}static pointsToStroke(t,e,n,s){let r=[],a=[],o=[];if(i.pointsToStrokeWithBuffers(t,e,n,s,r,a,o)===0)return null;let l=new sn;return l.setAttribute("position",new De(r,3)),l.setAttribute("normal",new De(a,3)),l.setAttribute("uv",new De(o,2)),l}static pointsToStrokeWithBuffers(t,e,n,s,r,a,o,l){let c=new Tt,h=new Tt,f=new Tt,u=new Tt,d=new Tt,p=new Tt,_=new Tt,g=new Tt,m=new Tt,b=new Tt,E=new Tt,v=new Tt,R=new Tt,T=new Tt,x=new Tt,S=new Tt,D=new Tt;n=n!==void 0?n:12,s=s!==void 0?s:.001,l=l!==void 0?l:0,t=j(t),(t.length===1||t.length===2&&t[0].distanceTo(t[1])<s)&&(e.strokeLineCap==="round"||e.strokeLineCap==="square")&&(t=[t[0],new Tt(t[0].x+s,t[0].y)]);let F=t.length;if(F<2)return 0;let q=t[0].equals(t[F-1]),I,Y=t[0],W,Q=e.strokeWidth/2,J=1/(F-1),X=0,O,rt,yt,Lt,ne=!1,ot=0,Et=l*3,Ht=l*2;Zt(t[0],t[1],c).multiplyScalar(Q),g.copy(t[0]).sub(c),m.copy(t[0]).add(c),b.copy(g),E.copy(m);for(let et=1;et<F;et++){I=t[et],et===F-1?q?W=t[1]:W=void 0:W=t[et+1];let it=c;if(Zt(Y,I,it),f.copy(it).multiplyScalar(Q),v.copy(I).sub(f),R.copy(I).add(f),O=X+J,rt=!1,W!==void 0){Zt(I,W,h),f.copy(h).multiplyScalar(Q),T.copy(I).sub(f),x.copy(I).add(f),yt=!0,f.subVectors(W,Y),it.dot(f)<0&&(yt=!1),et===1&&(ne=yt),f.subVectors(W,I),f.normalize();let ht=Math.abs(it.dot(f));if(ht>Number.EPSILON){let ft=Q/ht;f.multiplyScalar(-ft),u.subVectors(I,Y),d.copy(u).setLength(ft).add(f),S.copy(d).negate();let _t=d.length(),wt=u.length();u.divideScalar(wt),p.subVectors(W,I);let H=p.length();if(p.divideScalar(H),-u.dot(S)<wt&&p.dot(S)<H&&(rt=!0),D.copy(d).add(I),S.add(I),rt){let V=yt?m:g,$=(D.x-V.x)*(S.y-V.y)-(D.y-V.y)*(S.x-V.x);(yt&&$<0||!yt&&$>0)&&S.copy(V)}switch(Lt=!1,rt?yt?(x.copy(S),R.copy(S)):(T.copy(S),v.copy(S)):L(),e.strokeLineJoin){case"bevel":k(yt,rt,O);break;case"round":gt(yt,rt),yt?U(I,v,T,O,0):U(I,x,R,O,1);break;default:let V=Q*e.strokeMiterLimit/_t;if(V<1)if(e.strokeLineJoin!=="miter-clip"){k(yt,rt,O);break}else gt(yt,rt),yt?(p.subVectors(D,v).multiplyScalar(V).add(v),_.subVectors(D,T).multiplyScalar(V).add(T),w(v,O,0),w(p,O,0),w(I,O,.5),w(I,O,.5),w(p,O,0),w(_,O,0),w(I,O,.5),w(_,O,0),w(T,O,0)):(p.subVectors(D,R).multiplyScalar(V).add(R),_.subVectors(D,x).multiplyScalar(V).add(x),w(R,O,1),w(I,O,.5),w(p,O,1),w(I,O,.5),w(_,O,1),w(p,O,1),w(I,O,.5),w(x,O,1),w(_,O,1));else rt?(yt?(w(m,X,1),w(g,X,0),w(D,O,0),w(m,X,1),w(D,O,0),w(S,O,1)):(w(m,X,1),w(g,X,0),w(D,O,1),w(g,X,0),w(S,O,0),w(D,O,1)),yt?T.copy(D):x.copy(D)):yt?(w(v,O,0),w(D,O,0),w(I,O,.5),w(I,O,.5),w(D,O,0),w(T,O,0)):(w(R,O,1),w(I,O,.5),w(D,O,1),w(I,O,.5),w(x,O,1),w(D,O,1)),Lt=!0;break}}else L()}else L();!q&&et===F-1&&xt(t[0],b,E,yt,!0,X),X=O,Y=I,g.copy(T),m.copy(x)}if(!q)xt(I,v,R,yt,!1,O);else if(rt&&r){let et=D,it=S;ne!==yt&&(et=S,it=D),yt?(Lt||ne)&&(it.toArray(r,0),it.toArray(r,9),Lt&&et.toArray(r,3)):(Lt||!ne)&&(it.toArray(r,3),it.toArray(r,9),Lt&&et.toArray(r,0))}if(r){let et=[new Tt,new Tt,new Tt],it=l*3;for(let ht=it;ht<Et;ht+=9)et[0].set(r[ht],r[ht+1]),et[1].set(r[ht+3],r[ht+4]),et[2].set(r[ht+6],r[ht+7]),Ur.area(et)<0&&(r[ht+3]=et[0].x,r[ht+4]=et[0].y)}return ot;function Zt(et,it,ht){return ht.subVectors(it,et),ht.set(-ht.y,ht.x).normalize()}function w(et,it,ht){r&&(r[Et]=et.x,r[Et+1]=et.y,r[Et+2]=0,a&&(a[Et]=0,a[Et+1]=0,a[Et+2]=1),Et+=3,o&&(o[Ht]=it,o[Ht+1]=ht,Ht+=2)),ot+=3}function U(et,it,ht,ft,_t){c.copy(it).sub(et).normalize(),h.copy(ht).sub(et).normalize();let wt=Math.PI,H=c.dot(h);Math.abs(H)<1&&(wt=Math.abs(Math.acos(H))),wt/=n,f.copy(it);for(let V=0,$=n-1;V<$;V++)u.copy(f).rotateAround(et,wt),w(f,ft,_t),w(u,ft,_t),w(et,ft,.5),f.copy(u);w(f,ft,_t),w(ht,ft,_t),w(et,ft,.5)}function L(){w(m,X,1),w(g,X,0),w(v,O,0),w(m,X,1),w(v,O,0),w(R,O,1)}function k(et,it,ht){it?et?(w(m,X,1),w(g,X,0),w(v,O,0),w(m,X,1),w(v,O,0),w(S,O,1),w(v,ht,0),w(T,ht,0),w(S,ht,.5)):(w(m,X,1),w(g,X,0),w(R,O,1),w(g,X,0),w(S,O,0),w(R,O,1),w(R,ht,1),w(S,ht,0),w(x,ht,1)):et?(w(v,ht,0),w(T,ht,0),w(I,ht,.5)):(w(R,ht,1),w(I,ht,.5),w(x,ht,1))}function gt(et,it){it&&(et?(w(m,X,1),w(g,X,0),w(v,O,0),w(m,X,1),w(v,O,0),w(S,O,1),w(v,X,0),w(I,O,.5),w(S,O,1),w(I,O,.5),w(T,X,0),w(S,O,1)):(w(m,X,1),w(g,X,0),w(R,O,1),w(g,X,0),w(S,O,0),w(R,O,1),w(R,X,1),w(S,O,0),w(I,O,.5),w(I,O,.5),w(S,O,0),w(x,X,1)))}function xt(et,it,ht,ft,_t,wt){switch(e.strokeLineCap){case"round":_t?U(et,ht,it,wt,.5):U(et,it,ht,wt,.5);break;case"square":if(_t)c.subVectors(it,et),h.set(c.y,-c.x),f.addVectors(c,h).add(et),u.subVectors(h,c).add(et),ft?(f.toArray(r,3),u.toArray(r,0),u.toArray(r,9)):(f.toArray(r,3),o[7]===1?u.toArray(r,9):f.toArray(r,9),u.toArray(r,0));else{c.subVectors(ht,et),h.set(c.y,-c.x),f.addVectors(c,h).add(et),u.subVectors(h,c).add(et);let H=r.length;ft?(f.toArray(r,H-3),u.toArray(r,H-6),u.toArray(r,H-12)):(u.toArray(r,H-6),f.toArray(r,H-3),u.toArray(r,H-12))}break;default:break}}function j(et){let it=!1;for(let ft=1,_t=et.length-1;ft<_t;ft++)if(et[ft].distanceTo(et[ft+1])<s){it=!0;break}if(!it)return et;let ht=[];ht.push(et[0]);for(let ft=1,_t=et.length-1;ft<_t;ft++)et[ft].distanceTo(et[ft+1])>=s&&ht.push(et[ft]);return ht.push(et[et.length-1]),ht}}},hp=/^\s*currentcolor\s*$/i,up=/^\s*url\(\s*(?:["']\s*)?#([^)'"\s]+)(?:\s*["'])?\s*\)\s*$/;function Qy(i,t,e=256){if(!i||!Array.isArray(i.stops)||i.stops.length===0)return null;let n=t.userData.transform,s=i.gradientUnits==="objectBoundingBox",r=null;if(s&&(r=tv(t,n),r===null))return null;function a(f,u,d){d.set(f,u,1),i.gradientTransform&&d.applyMatrix3(i.gradientTransform),s&&d.set(r.minX+d.x*r.width,r.minY+d.y*r.height,1),n&&d.applyMatrix3(n)}let o=document.createElement("canvas"),l;if(i.type==="linearGradient"){o.width=e,o.height=1;let f=o.getContext("2d"),u=f.createLinearGradient(0,0,e,0);fp(u,i.stops),f.fillStyle=u,f.fillRect(0,0,e,1);let d=new G,p=new G;a(i.x1,i.y1,d),a(i.x2,i.y2,p);let _=p.x-d.x,g=p.y-d.y,m=_*_+g*g||1e-20,b=_/m,E=g/m,v=-(b*d.x+E*d.y);l=new ee().set(b,E,v,0,0,.5,0,0,1)}else{let{cx:f,cy:u,fx:d,fy:p,r:_}=i;if(_<=0)return null;o.width=e,o.height=e;let g=o.getContext("2d"),m=f-_,b=u-_,E=2*_,v=e/E;g.setTransform(v,0,0,v,-m*v,-b*v);let R=g.createRadialGradient(d,p,0,f,u,_);fp(R,i.stops),g.fillStyle=R,g.fillRect(m,b,E,E);let T=n?n.clone():new ee;if(s&&T.multiply(new ee().set(r.width,0,r.minX,0,r.height,r.minY,0,0,1)),i.gradientTransform&&T.multiply(i.gradientTransform),T.determinant()===0)return null;l=new ee().set(1/E,0,-m/E,0,1/E,-b/E,0,0,1).multiply(T.invert())}let c=new _a(o);c.colorSpace=$a,c.flipY=!1,c.matrixAutoUpdate=!1,c.matrix=l;let h=i.spreadMethod==="reflect"?Tr:i.spreadMethod==="repeat"?Ps:xi;return c.wrapS=h,c.wrapT=h,i.type!=="linearGradient"&&(c.generateMipmaps=!1,c.minFilter=Cn),c}function tv(i,t){let e=t?t.clone().invert():null,n=new Tt,s=new ds;for(let r of i.subPaths)for(let a of r.getPoints())n.copy(a),e&&n.applyMatrix3(e),s.expandByPoint(n);return s.isEmpty()?null:{minX:s.min.x,minY:s.min.y,width:s.max.x-s.min.x,height:s.max.y-s.min.y}}function fp(i,t){let e=new oe;for(let n of t){let s=n.color;if(n.opacity<1){e.setStyle(n.color,$a);let r=/rgb\(([^)]+)\)/.exec(e.getStyle($a));r&&(s=`rgba(${r[1]},${n.opacity})`)}i.addColorStop(Math.max(0,Math.min(1,n.offset)),s)}}var Ka=new G;function Si(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Ka.copy(t),Ka[n]=0,Ka.normalize();let c=.5*a/(a+o),h=1-Ka.angleTo(i)/l;return Math.sign(Ka[e])===1?h*c:o/(a+o)+c+c*(1-h)}var wc=class i extends Yi{constructor(t=1,e=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new G,c=new G,h=new G(t,e,n).divideScalar(2).subScalar(r),f=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,p=f.length/6,_=new G,g=.5/a;for(let m=0,b=0;m<f.length;m+=3,b+=2)switch(l.fromArray(f,m),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),f[m+0]=h.x*Math.sign(l.x)+c.x*r,f[m+1]=h.y*Math.sign(l.y)+c.y*r,f[m+2]=h.z*Math.sign(l.z)+c.z*r,u[m+0]=c.x,u[m+1]=c.y,u[m+2]=c.z,Math.floor(m/p)){case 0:_.set(1,0,0),d[b+0]=Si(_,c,"z","y",r,n),d[b+1]=1-Si(_,c,"y","z",r,e);break;case 1:_.set(-1,0,0),d[b+0]=1-Si(_,c,"z","y",r,n),d[b+1]=1-Si(_,c,"y","z",r,e);break;case 2:_.set(0,1,0),d[b+0]=1-Si(_,c,"x","z",r,t),d[b+1]=Si(_,c,"z","x",r,n);break;case 3:_.set(0,-1,0),d[b+0]=1-Si(_,c,"x","z",r,t),d[b+1]=1-Si(_,c,"z","x",r,n);break;case 4:_.set(0,0,1),d[b+0]=1-Si(_,c,"x","y",r,t),d[b+1]=1-Si(_,c,"y","x",r,e);break;case 5:_.set(0,0,-1),d[b+0]=Si(_,c,"x","y",r,t),d[b+1]=1-Si(_,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var dp=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="58 26 108 132">\r
  <title>J Soares - s\xEDmbolo</title>\r
  <path d="M133.82,41.77 L136.74,42.57 L139.12,43.49 L141.00,44.51 L142.43,45.61 L142.98,46.20 L143.53,46.96 L143.87,47.59 L144.18,48.40 L144.43,49.92 L144.34,51.86 L143.30,57.43 L141.99,63.32 L138.08,78.75 L131.12,107.25 L130.13,110.97 L128.58,115.69 L126.81,119.91 L125.86,121.80 L124.81,123.63 L123.67,125.39 L122.53,126.95 L120.32,129.51 L117.96,131.72 L115.38,133.68 L112.44,135.47 L109.30,136.97 L105.99,138.19 L102.38,139.18 L98.66,139.88 L94.68,140.35 L90.46,140.55 L86.20,140.51 L81.55,140.22 L76.72,139.68 L71.70,138.91 L66.69,137.94 L60.07,136.47 L60.00,136.66 L64.71,138.78 L70.06,140.84 L75.35,142.57 L80.40,143.91 L85.36,144.94 L90.04,145.60 L94.79,145.96 L99.21,145.96 L103.48,145.64 L107.55,144.99 L111.59,143.97 L115.37,142.64 L119.04,140.93 L122.38,138.98 L125.54,136.70 L128.48,134.13 L130.35,132.23 L132.10,130.22 L133.73,128.11 L135.34,125.75 L136.71,123.48 L138.03,120.97 L139.20,118.40 L140.23,115.79 L141.44,111.99 L142.36,108.17 L147.35,82.44 L150.75,63.31 L151.96,57.58 L153.25,52.39 L153.84,50.69 L154.55,49.11 L155.47,47.45 L156.61,45.68 L158.00,43.81 L159.43,42.07 L161.33,39.96 L163.23,38.00 Z" fill="none" stroke="#FF4F1A" stroke-width="1.6" stroke-linejoin="round"/>\r
  <rect x="154.51" y="124.51" width="10.53" height="10.53" fill="#FF4F1A"/>\r
</svg>\r
`;var xs={topoEsquerdo:{x:133.82,y:41.77},ponta:{x:60,y:136.66},topoDireito:{x:163.23,y:38},vinco:6.1,altura:4.7,inclinacao:0,cortes:[{x:145.7,y:66,graus:-114},{x:139.6,y:95,graus:-92},{x:113.5,y:139,graus:200}],cubo:null};var no=108,ys=1,_s=Tt,ja=i=>(i.layers.enable(ys),i),_p=new Ec().parse(dp),yp=_p.paths.find(i=>i.userData.node.nodeName==="rect"),vp=_p.paths.find(i=>i!==yp).subPaths[0].getPoints(24),Cu=new ds().setFromPoints(vp),pp=Cu.getCenter(new _s),eo=no/(Cu.max.y-Cu.min.y),Mp=-xs.inclinacao*Math.PI/180,Rc=(i,t)=>new _s((i-pp.x)*eo,(pp.y-t)*eo).rotateAround(new _s,Mp),Qa=vp.map(i=>Rc(i.x,i.y)).filter((i,t,e)=>i.distanceTo(e[(t+1)%e.length])>.001),Lu=i=>{let t=Rc(i.x,i.y),e=1e9,n=0;return Qa.forEach((s,r)=>{let a=s.distanceTo(t);a<e&&(e=a,n=r)}),n},Du=(i,t,e)=>{let n=[];for(let s=i;;s=(s+e+Qa.length)%Qa.length)if(n.push(Qa[s]),s===t)return n},Sp=Lu(xs.topoEsquerdo),Nu=Lu(xs.ponta),bp=Lu(xs.topoDireito),Tp=Du(Sp,Nu,1).includes(Qa[bp])?-1:1,Ep=i=>{let t=new $s(i.map(s=>new G(s.x,s.y,0)),!1,"centripetal").getPoints(i.length*12).map(s=>new _s(s.x,s.y)),e=[0];t.forEach((s,r)=>r&&e.push(e[r-1]+s.distanceTo(t[r-1])));let n=e[e.length-1];return s=>{let r=Math.min(Math.max(s,0),1)*n,a=1;for(;a<e.length-1&&e[a]<r;)a++;return t[a-1].clone().lerp(t[a],(r-e[a-1])/(e[a]-e[a-1]||1))}},mp=Ep(Du(Sp,Nu,Tp)),gp=Ep(Du(bp,Nu,-Tp)),zn=440,ui=[],Qi=[],wp=[];{let i=Array.from({length:601},(n,s)=>gp(s/600)),t=[],e=0;for(let n=0;n<=zn;n++){let s=n/zn,r=mp(s),a=1e9,o=e;for(let h=e;h<=Math.min(600,e+90);h++){let f=i[h].distanceTo(r);f<a&&(a=f,o=h)}e=o;let l=Math.min(1,s/.13),c=l*l*(3-2*l);t.push(n===zn?1:o/600*c+s*(1-c)*.6)}for(let n=0;n<6;n++){let s=t.slice();for(let r=1;r<zn;r++){let a=Math.min(9,r,zn-r),o=0;for(let l=-a;l<=a;l++)o+=s[r+l];t[r]=o/(2*a+1)}}for(let n=0;n<=zn;n++)ui.push(mp(n/zn)),Qi.push(gp(t[n])),wp.push(n/zn)}var nv=xs.vinco*eo,iv=xs.altura*eo,to=i=>{let t=ui[i].distanceTo(Qi[i]);return 1-Math.min(.6,nv/(t||1))},Uu=i=>Math.min(ui[i].distanceTo(Qi[i])/2,iv),XS=[...ui,...Qi.slice().reverse()],Pu=xs.cubo||(()=>{let i=new ds().setFromPoints(yp.subPaths[0].getPoints()),t=i.getCenter(new _s);return{x:t.x,y:t.y,lado:i.max.x-i.min.x}})(),io=Rc(Pu.x,Pu.y),Cc=Pu.lado*eo*.9,Xr=(i,t)=>{let e=i*zn,n=Math.min(zn-1,Math.floor(e)),s=e-n,r=ui[n].clone().lerp(ui[n+1],s),a=Qi[n].clone().lerp(Qi[n+1],s),o=to(n),l=Uu(n)*(t<o?t/o:(1-t)/(1-o));return[r.x+(a.x-r.x)*t,r.y+(a.y-r.y)*t,l,r.distanceTo(a)]},Au=i=>{let t=1e9,e=0;for(let n=0;n<=zn;n+=2){let s=Qi[n].x-ui[n].x,r=Qi[n].y-ui[n].y,a=Math.max(0,Math.min(1,((i.x-ui[n].x)*s+(i.y-ui[n].y)*r)/(s*s+r*r||1))),o=Math.hypot(i.x-ui[n].x-s*a,i.y-ui[n].y-r*a);if(o<t){t=o;let l=to(n);e=Uu(n)*(a<l?a/l:(1-a)/(1-l))}}return t<.6?e:-1},Iu=xs.cortes.map(i=>{let t=i.graus*Math.PI/180+Mp,e=Rc(i.x,i.y),n=new _s(Math.cos(t),Math.sin(t));return{o:e,n,f:s=>(s.x-e.x)*n.x+(s.y-e.y)*n.y}}),sv=i=>({o:i.o,n:i.n.clone().negate(),f:t=>-i.f(t)}),rv=[0,1,2,3].map(i=>[...Iu.slice(0,i).map(sv),...i<3?[Iu[i]]:[]]);function xp(i,t,e){let n=i.index?i.toNonIndexed():i,s=Object.keys(n.attributes),r=s.map(d=>n.attributes[d].itemSize),a=[],o=n.attributes.position.count,l=s.slice(0,s.indexOf("position")).reduce((d,p,_)=>d+r[_],0),c=d=>{let p=[];return s.forEach((_,g)=>{for(let m=0;m<r[g];m++)p.push(n.attributes[_].array[d*r[g]+m])}),p},h=(d,p)=>d.f({x:p[l],y:p[l+1]});for(let d=0;d<o;d+=3){let p=[c(d),c(d+1),c(d+2)];for(let _ of t){let g=[];if(p.forEach((m,b)=>{let E=p[(b+1)%p.length],v=h(_,m),R=h(_,E);if(v<=0&&g.push(m),v*R<0){let T=v/(v-R);g.push(m.map((x,S)=>x+(E[S]-x)*T))}}),p=g,p.length<3)break}for(let _=1;_<p.length-1;_++)a.push(p[0],p[_],p[_+1]);if(e)for(let _ of t){let g=p.filter(m=>Math.abs(h(_,m))<1e-4);g.length===2&&e(_,g.map(m=>new G(m[l],m[l+1],m[l+2])))}}let f=new sn,u=0;return s.forEach((d,p)=>{let _=new Float32Array(a.length*r[p]);a.forEach((g,m)=>{for(let b=0;b<r[p];b++)_[m*r[p]+b]=g[u+b]}),f.setAttribute(d,new bn(_,r[p])),u+=r[p]}),f}function av(){let i=[],t=[],e=[],n=[],s=[],r=[],a=(c,h)=>{let f=to(c),u=Uu(c),d=ui[c],p=Qi[c],_=[0,f,1,f][h];return new G(d.x+(p.x-d.x)*_,d.y+(p.y-d.y)*_,[0,u,0,-u][h])},o=c=>[0,to(c),1,to(c)];for(let c=0;c<4;c++){let h=(c+1)%4,f=[],u=[];for(let d=0;d<=zn;d++){let p=Math.max(0,d-1),_=Math.min(zn,d+1),g=a(_,c).add(a(_,h)).sub(a(p,c)).sub(a(p,h)),m=a(Math.min(d,zn-1),h).sub(a(Math.min(d,zn-1),c));u.push(g.clone().normalize()),f.push(m.cross(g).normalize().multiplyScalar(-1))}for(let d=0;d<zn;d++){let p=[[d,c,0],[d+1,c,0],[d,h,1],[d,h,1],[d+1,c,0],[d+1,h,1]];for(let[_,g,m]of p){let b=a(_,g);i.push(b.x,b.y,b.z),t.push(...f[_].toArray()),e.push(...u[_].toArray(),1),n.push((c+m)*1.5,wp[_]*3),s.push(c===3&&m?0:o(_)[g]),r.push(m)}}}let l=new sn;for(let[c,h,f]of[["position",i,3],["normal",t,3],["tangent",e,4],["uv",n,2],["borda",s,1],["lado",r,1]])l.setAttribute(c,new De(h,f));if(t[2]<0)for(let c=0;c<t.length;c++)l.attributes.normal.array[c]*=-1;return l}function ov(){let e=new Uint8Array(524288),n=9,s=()=>(n=n*16807%2147483647)/2147483647,r=Array.from({length:512},()=>s());for(let o=0;o<256;o++)for(let l=0;l<512;l++){s()<.02&&(r[l]=s());let c=(o*512+l)*4;e[c]=e[c+1]=e[c+2]=150+105*r[l],e[c+3]=255}let a=new Pr(e,512,256);return a.wrapS=a.wrapT=Ps,a.magFilter=Cn,a.minFilter=Ui,a.generateMipmaps=!0,a.anisotropy=16,a.repeat.set(.33,1.5),a.needsUpdate=!0,a}function Ap(i){let t=new us;t.background=new oe(.004,.004,.004);for(let[s,r,a,o,l,c,h="#fff3e4",f=.5]of[[7,2.2,-5,6,3,13],[1.2,12,-8,1,2.5,9],[.9,10,7,2,1,8],[3.2,9,-3.2,2,8,1.7,"#fff6ee",1],[2,8,3.5,0,8,.5,"#ffe9d6",1],[6,1.5,3,-6,4,2.2,"#ff8a55"]]){let u=new Ze(new vi(s,r),new Je({side:Tn,transparent:!0,depthWrite:!1,blending:ps,uniforms:{c:{value:new oe(h).multiplyScalar(c)},d:{value:f}},vertexShader:"varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;uniform vec3 c;uniform float d;void main(){vec2 e=smoothstep(1.,1.-d,abs(v));gl_FragColor=vec4(c*e.x*e.y,1.);}"}));u.position.set(a,o,l),u.lookAt(0,0,0),t.add(u)}let e=new Hr(i),n=e.fromScene(t,.008).texture;return e.dispose(),n}var Ru="gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);",Ac=`#include <colorspace_fragment>
`;function Rp(){let i=new oi,t=ov(),e={value:0},n={value:1},s={value:-1},r={value:0},a={value:0},o=av(),l=new $s(Qi.filter((x,S)=>S%8===0||S===zn).map(x=>new G(x.x,x.y,0))),c=220,h=new Ca(l,c,1,8),f=l.getSpacedPoints(c),u=h.attributes.position,d=new G;for(let x=0;x<=c;x++)for(let S=0;S<=8;S++){let D=x*9+S,P=x/c;d.fromBufferAttribute(u,D).sub(f[x]).multiplyScalar(.46*Math.min(1,P*14+.15)*Math.min(1,(1-P)*5+.12)).add(f[x]),u.setXYZ(D,d.x,d.y,d.z)}let p=rv.map((x,S)=>{let D=new oi,P={value:1},F={value:0},q=new Pa({color:7301991,metalness:1,roughness:.3,roughnessMap:t,anisotropy:.6,side:Tn});q.onBeforeCompile=Q=>{Object.assign(Q.uniforms,{uDis:a,uCalor:P,uForca:n,uTraco:e,uPulso:s}),Q.vertexShader=Q.vertexShader.replace("#include <common>",`#include <common>
attribute float borda;attribute float lado;varying float vB,vF,vT;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vB=borda;vF=lado;vT=uv.y/3.;`),Q.fragmentShader=Q.fragmentShader.replace("#include <common>",`#include <common>
varying float vB,vF,vT;uniform float uCalor,uForca,uTraco,uPulso,uDis;float ha(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}`).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
if(vT>uTraco*1.02)discard;float hd=0.;if(uDis>0.){hd=ha(floor(vec2(vT*230.,vB*13.+vF*41.)))*.96+.02;if(hd<uDis)discard;}`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
normal=normalize(normal+vec3((vF-.5)*.85,(vF-.5)*.25+sin(vT*7.5+.6)*.20,0.));`).replace("#include <emissivemap_fragment>","float qp=vT-uPulso,on=exp(-qp*qp*90.)*step(0.,uPulso);totalEmissiveRadiance+=uForca*uCalor*(1.+on*2.)*(vec3(1.,.078,.0103)*(exp(-(1.-vB)*9.)*.95+exp(-(1.-vB)*3.2)*.10*uCalor)*smoothstep(.0,.10,vT)+vec3(.9,.07,.01)*exp(-(1.-vB)*14.)*.6)+uForca*vec3(1.,.86,.74)*(exp(-vB*26.)*.42+exp(-vB*5.)*.05)*smoothstep(.55,.0,vT)+vec3(1.,.4,.12)*(uTraco<1.?smoothstep(.05,0.,uTraco-vT):0.)+vec3(1.,.22,.05)*(uDis>0.?smoothstep(.22,0.,hd-uDis)*1.6:0.);")};let I=new Map,Y=new Ze(xp(o,x,(Q,J)=>{I.has(Q)||I.set(Q,[]),I.get(Q).push(J)}),q);Y.userData.peca=S;let W=ja(new Ze(xp(h,x),new Je({uniforms:{uDis:a,uCalor:P,uForca:n,uTraco:e,uPulso:s},vertexShader:`varying vec2 v;varying vec3 n;void main(){v=uv;n=normalize(normalMatrix*normal);${Ru}}`,fragmentShader:`varying vec2 v;varying vec3 n;uniform float uCalor,uForca,uTraco,uPulso,uDis;void main(){if(v.x>uTraco*1.02||fract(sin(floor(v.x*240.)*12.9)*4375.5)*.96+.02<uDis)discard;float q=pow(abs(n.z),2.),m=smoothstep(.12,.45,v.x)*smoothstep(1.,.6,v.x),d=v.x-uPulso,on=exp(-d*d*120.)*step(0.,uPulso);gl_FragColor=vec4(mix(vec3(1.,.10,.015),vec3(1.,.62,.32),clamp(q*(.25+.6*m)+on*.8+max(uCalor-1.,0.)*.5,0.,1.))*uForca*min(uCalor,1.3),1.);
        ${Ac}}`})));D.add(Y,W);for(let Q of I.values()){let J=Q.reduce((Lt,[ne,ot])=>Lt.add(ne).add(ot),new G).divideScalar(Q.length*2),X=[],O=[];for(let[Lt,ne]of Q)X.push(...J.toArray(),...Lt.toArray(),...ne.toArray()),O.push(0,1,1);let rt=new sn;rt.setAttribute("position",new De(X,3)),rt.setAttribute("e",new De(O,1));let yt=ja(new Ze(rt,new Je({transparent:!0,side:Tn,uniforms:{uAberto:F,uCalor:P,uForca:n},vertexShader:`attribute float e;varying float v;void main(){v=e;${Ru}}`,fragmentShader:`varying float v;uniform float uAberto,uCalor,uForca;void main(){if(uAberto<.02)discard;gl_FragColor=vec4(mix(vec3(1.,.078,.0103),vec3(1.,.5,.22),smoothstep(.55,1.,v))*(.35+.65*smoothstep(.2,1.,v))*uForca*uCalor,uAberto);
        ${Ac}}`})));yt.renderOrder=1,D.add(yt)}return i.add(D),Y.geometry.computeBoundingBox(),{g:D,corpo:Y,metal:q,calor:P,aberto:F,centro:Y.geometry.boundingBox.getCenter(new G),quente:1}}),_=[],g=[],m=5,b=()=>(m=m*16807%2147483647)/2147483647-.5,E=(x,S,D)=>{_.push(x.x,x.y,Math.max(0,Au(x))+.35),g.push(S,D)},v=(x,S,D,P,F,q,I,Y)=>{let W=x.clone().addScaledVector(F,D),Q=S.clone().addScaledVector(F,P);for(let[J,X]of[[x,q],[S,I],[Q,I],[x,q],[Q,I],[W,q]])E(J,X,Y)};Iu.forEach((x,S)=>{let D=new _s(-x.n.y,x.n.x),P=[];for(let W=-30;W<30;W+=.1)Au(x.o.clone().addScaledVector(D,W))>=0&&P.push(W);if(!P.length)return;let F=P.filter(W=>W<=0).reduceRight((W,Q)=>W-Q<.3?Q:W,0),q=P.filter(W=>W>=0).reduce((W,Q)=>Q-W<.3?Q:W,0),I=14,Y=[];for(let W=0;W<=I;W++)Y.push(x.o.clone().addScaledVector(D,F+(q-F)*W/I).addScaledVector(x.n,W&&W<I?b()*2.2:0));for(let W=0;W<I;W++)v(Y[W],Y[W+1],.2+.5*Math.abs(b()),.2+.5*Math.abs(b()),x.n,W/I,(W+1)/I,S);for(let W=0;W<8;W++){let Q=1+Math.floor((b()+.5)*(I-2)),J=Y[Q].clone(),X=Math.atan2(x.n.y,x.n.x)+(W%2?Math.PI:0)+b()*1.4,O=Q/I*.5+.3;for(let rt=0;rt<7;rt++){let yt=J.clone().add(new _s(Math.cos(X),Math.sin(X)).multiplyScalar(1+1.8*Math.abs(b())));if(Au(yt)<0)break;let Lt=.26*(1-rt/7)+.04;v(J,yt,Lt,Lt*.8,new _s(-Math.sin(X),Math.cos(X)),O,O+.08,S),J=yt,O+=.08,X+=b()*1.5}}});let R=new sn;R.setAttribute("position",new De(_,3)),R.setAttribute("t",new De(g,2));let T=ja(new Ze(R,new Je({side:Tn,transparent:!0,depthWrite:!1,uniforms:{uT:r},vertexShader:`attribute vec2 t;varying vec2 v;void main(){v=t;${Ru}}`,fragmentShader:`varying vec2 v;uniform float uT;void main(){float g=clamp(uT*1.9-v.y*.3,0.,1.);if(v.x>g||uT<=0.)discard;gl_FragColor=vec4(mix(vec3(1.,.16,.03),vec3(1.,.72,.45),.3+.6*smoothstep(.15,0.,g-v.x))*1.5,1.);
      ${Ac}}`})));return T.renderOrder=2,i.add(T),{grupo:i,pecas:p,dis:a,traco:e,forca:n,pulso:s,trinca:r,rach:T}}function Cp(){let i=new oi,t={value:1},e=ja(new Ze(new wc(1,1,1,4,.05),new Je({uniforms:{uCheio:t},vertexShader:"varying vec3 n;varying vec3 w;varying vec3 o;void main(){n=normal;w=normalize(mat3(modelMatrix)*normal);o=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 n;varying vec3 w;varying vec3 o;uniform float uCheio;void main(){if(o.y>uCheio*1.04-.52)discard;vec3 q=abs(o)*2.;float e=max(max(min(q.x,q.z),min(q.y,q.z)),min(q.x,q.y)),b=smoothstep(.8,1.,e);
      vec3 c=vec3(1.,.078,.0103);float d=clamp(w.x*.5+.5,0.,1.);vec3 k=mix(c,c*.45,smoothstep(.35,.95,d));k=mix(k,vec3(1.,.32,.10),smoothstep(-.4,1.2,o.y*2.)*mix(.6,.35,d));k=mix(k,vec3(1.,.55,.28),smoothstep(.45,.75,w.y));gl_FragColor=vec4(mix(k,vec3(1.,.72,.46),b*.55),1.);
      ${Ac}}`}))),n=[],s=.03;i.add(e);for(let c of[-.5,.5])for(let h of[-.5,.5])n.push([1+s,s,s,0,c,h],[s,1+s,s,c,0,h],[s,s,1+s,c,h,0]);let r=n.flatMap(([c,h,f,u,d,p])=>{let _=new Yi(c,h,f).toNonIndexed();return _.translate(u,d,p),[..._.attributes.position.array]}),a=new sn;a.setAttribute("position",new De(r,3));let o=()=>ja(new Ze(a,new Di({color:"#FF4F1A",transparent:!0,toneMapped:!1}))),l=o();return i.add(l),{g:i,solido:e,linhas:l,cheio:t,vaga:o()}}var fn=Math.PI*2,Ms=(i,t,e)=>(e=Math.min(1,Math.max(0,(e-i)/(t-i))),e*e*(3-2*e)),fi=i=>()=>((i=Math.imul(i^i>>>15,2246822519)+2654435769|0)>>>0)/4294967296,bi=(i,t,e,n,s,r,a=0,o=0)=>{let l=Math.max(1,Math.round(Math.hypot(e[0]-t[0],e[1]-t[1],e[2]-t[2])/n));for(let c=0;c<=l;c++){let h=c/l;i.push([t[0]+(e[0]-t[0])*h,t[1]+(e[1]-t[1])*h,t[2]+(e[2]-t[2])*h,s,r,a,o])}},vs=(i,t,e,n,s,r,a,o,l=0,c=0)=>{for(let h=0;h<r;h++)i.push([t+s*Math.cos(h/r*fn),e,n+s*Math.sin(h/r*fn),a,o,l,c])},lv=(i,t,e,n,s,r,a,o,l=0,c=0)=>{for(let h=0;h<r;h++){let f=1-2*(h+.5)/r,u=Math.sqrt(Math.max(0,1-f*f)),d=h*2.399963;i.push([t+s*u*Math.cos(d),e+s*f,n+s*u*Math.sin(d),a,o,l,c])}};function cv(i,t,e){let n=.034*e,s=.062,r=.24,a=.52,o=.38,l=-.8,c=[-.74,-.247,.247,.74];for(let f of[r,-r])for(let u of c){for(let d=0;d<12;d++)for(let p=o-.03;p>l;p-=n){let _=s*(1+.12*(o-p)/(o-l));i.push([u+_*Math.cos(d/12*fn),p,f+_*Math.sin(d/12*fn),1.15,f>0?.85:.3,0,t])}for(let[d,p]of[[o-.01,1.45],[l,1.5]])vs(i,u,d,f,s*p,20,1.35,f>0?1:.35,0,t)}let h=(f,u,d,p)=>{bi(i,[-f,d,u],[f,d,u],n,1.3,p,0,t),bi(i,[-f,d,-u],[f,d,-u],n,1.1,p*.4,0,t);for(let _ of[-f,f])bi(i,[_,d,-u],[_,d,u],n,1.1,p*.6,0,t)};for(let f=0;f<4;f++)h(.92,r+.1,o+(a-o)*f/3,f%3?.5:1),h(.92+f*.035,r+.1+f*.035,l-.15*f/3-.01,f%3?.55:.95);for(let f of[r+.1,-r-.1])for(let u=0;u<4;u++){let d=1-u*.13,p=a+.03+u*.012,_=.34*d;bi(i,[-.96*d,p,f],[0,p+_,f],n,u?1.1:1.4,(f>0?1:.3)*(u?.45:1),0,t),bi(i,[0,p+_,f],[.96*d,p,f],n,u?1.1:1.4,(f>0?1:.3)*(u?.45:1),0,t)}bi(i,[0,a+.37,-r-.1],[0,a+.37,r+.1],n,1.2,.7,0,t)}var Pc=[];function hv(i,t,e){let n=[.42,.72,.62,1.12,1.62],s=.165,r=-.92,a=.062*Math.sqrt(e);Pc.length=0,n.forEach((o,l)=>{let c=(l-2)*.385,h=(l%2?-1:1)*.13,f=Math.round(o/a);for(let u=0;u<=f;u++){let d=u%4===0,p=Math.round(30/e);for(let _=0;_<p;_++)i.push([c+s*Math.cos((_+u*.5)/p*fn),r+u*a,h+s*Math.sin((_+u*.5)/p*fn),d?1.4:1.05,d?1:.5,0,t])}for(let u=.2;u<.95;u+=.19)vs(i,c,r+f*a,h,s*u,Math.round(30*u),1.2,.85,0,t);Pc.push([c,r+f*a,h,o])});for(let o=0;o<3;o++)for(let l of[1,-1])bi(i,[-1.02-o*.04,r-.05-o*.035,l*(.38+o*.05)],[1.02+o*.04,r-.05-o*.035,l*(.38+o*.05)],.036*e,1.2,l>0?.8:.3,0,t)}function uv(i){let t=[];cv(t,0,i),hv(t,1,i);let e=fi(5);for(let n=0;n<200/i;n++){let s=e()*2-1,r=e(),a=.3-Math.abs(s)*.17;t.push([s*.9,-1+r*(a+.02)*1.9,.02,1.3,0,0,2])}return t}var Ic=[];function Np(i,t=1){let e=[],n=fi(13),s=()=>(n()+n()+n()-1.5)/1.5,r=7200/i,a=[];for(let o=0;o<r;o++){let l=Math.pow(n(),.92),c=n(),h=c<.3?.97+n()*.05:c<.42?n()*.05:n(),f=Ms(.52,1,l)*t,[u,d,p]=Xr(Math.min(l,.995),h),_=f*9*s()+s()*.5,g=f*7*s()+s()*.5,m=n();e.push([u+g*.7,d+_+f*2,(n()<.8?p:-p)+f*8*s()+.5,.9+Math.pow(m,7)*1.9,.5+.5*n(),.55+.45*n(),0])}if(t){for(let o=0;o<150;o++){let l=.6+.4*Math.sqrt(n()),c=Ms(.55,1,l),[h,f,u]=Xr(Math.min(l,.99),n()),d=[h-c*5*n()+s()*5*c,f+c*11*s()+c*2,u+c*9*s()+.5];a.push(d),e.push([...d,1.8+n()*1.3,1,.7,0])}Ic.length||a.forEach((o,l)=>a.forEach((c,h)=>{h>l&&Math.hypot(o[0]-c[0],o[1]-c[1],o[2]-c[2])<7.4&&n()<.5&&Ic.push(...o,...c)}))}for(let o=0;o<700/i;o++){let l=n(),[c,h]=Xr(Math.min(l,.99),n()),f=4+16*n()*n(),u=n()*fn;e.push([c+Math.cos(u)*f,h+Math.sin(u)*f,s()*14,.9+n()*1.4,.25+.4*n(),.6+.4*n(),0])}return e}var Up=-.46,Fp=.7,Op=.55,Bp=(i,t,e)=>.13+.95*Math.pow(Math.max(0,i*Up+t*Fp+e*Op),1.25)+.38*Math.pow(1-Math.min(1,Math.abs(e)),3),zu=(i,t,e,n,s,r,a,o,l,c,h)=>{a<-.18||i.push([t,e,n,o,Math.min(1.15,Bp(s,r,a)*l),c,h])},Pp=(i,t,e,n,s,r,{zs:a=1,m:o=1,o:l=0,k:c=0,t:h=1.2,pontas:f=1}={})=>{let u=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],d=Math.hypot(...u)||1e-6;for(let b=0;b<3;b++)u[b]/=d;let p=Math.abs(u[2])<.8?[u[1],-u[0],0]:[0,u[2],-u[1]],_=Math.hypot(...p);p=p.map(b=>b/_);let g=[u[1]*p[2]-u[2]*p[1],u[2]*p[0]-u[0]*p[2],u[0]*p[1]-u[1]*p[0]],m=Math.round(fn*(n+s)/2*d*r*(1+a)/2);for(let b=0;b<m;b++){let E=(b+.5)/m,v=b*2.399963,R=n+(s-n)*E,T=Math.cos(v),x=Math.sin(v),S=p[0]*T+g[0]*x,D=p[1]*T+g[1]*x,P=p[2]*T+g[2]*x;zu(i,t[0]+u[0]*E*d+S*R,t[1]+u[1]*E*d+D*R,t[2]+u[2]*E*d+P*R*a,S,D,P,h,o,l,c)}if(f)for(let[b,E,v]of[[t,n,-1],[e,s,1]]){let R=Math.round(fn*E*E*r*(1+a)/2);for(let T=0;T<R*2;T++){let x=1-2*(T+.5)/(R*2),S=Math.sqrt(1-x*x),D=T*2.399963,P=S*Math.cos(D),F=x,q=S*Math.sin(D);(P*u[0]+F*u[1]+q*u[2])*v<0||zu(i,b[0]+P*E,b[1]+F*E,b[2]+q*E*a,P,F,q,h,o,l,c)}}},fv=(i,t,e,n,s,r,a={})=>{let{m:o=1,o:l=0,k:c=0,t:h=1.2}=a,f=Math.round(2*fn*Math.pow(e*n*s,2/3)*r);for(let u=0;u<f;u++){let d=1-2*(u+.5)/f,p=Math.sqrt(1-d*d),_=u*2.399963,g=p*Math.cos(_),m=p*Math.sin(_);zu(i,t[0]+g*e,t[1]+d*n,t[2]+m*s,g,d,m,h,o,l,c)}},Fu=(i,t,e,n,s,r,a,o=0,l=0,c=1)=>{let h=Math.hypot(...e),f=Math.hypot(...n),u=Math.max(1,Math.round(h/s)),d=Math.max(1,Math.round(f/s));for(let p=0;p<=u;p++)for(let _=0;_<=d;_++){let g=p/u,m=_/d,b=p===0||_===0||p===u||_===d;i.push([t[0]+e[0]*g+n[0]*m,t[1]+e[1]*g+n[1]*m,t[2]+e[2]*g+n[2]*m,b?r*1.2:r,b?Math.min(1,a*(1+c)):a,o,l])}},zp=(i,t,e=0)=>{let n=Math.cos(e),s=Math.sin(e),r=(a,o,l)=>[i+a*n+o*s,t+o*n-a*s,l];return[[r(-.012,.012,0),r(.006,.016,0),.049,.05],[r(.012,.012,0),r(.018,-.012,0),.043,.036],[r(.022,-.026,-.008),r(.022,-.026,.008),.026,.026],[r(.056,.002,0),r(.066,-.012,0),.006,.007],[r(-.014,.024,-.012),r(-.008,.026,.012),.046,.045],[r(-.004,-.006,.049),r(-.002,.006,.05),.009,.009],[r(-.004,-.006,-.049),r(-.002,.006,-.05),.009,.009]]},sr=(i,t,e,n,s=0)=>[[i,t,.038,.032],[t,e,.033,.026],[e,n,.019,.013],...s?[[e,[e[0]+s*.035,e[1]+.034,e[2]],.009,.008]]:[]],Lc=(i,t,e,n,s)=>[[i,t,.063,.046],[t,e,.045,.036],[n,s,.025,.02]],ku=(i={})=>{let t=i.f||1,e=.05,n=i.w||1;return[[[0,.55,-.042],[.012,.735,-.055],.06,.069],[[0,.55,.042],[.012,.735,.055],.06,.069],[[-.004,.475,-.045],[0,.6,-.04],.068,.059],[[-.004,.475,.045],[0,.6,.04],.068,.059],[[.008,.782,-.092],[.008,.782,.092],.04,.04],[[.008,.79,.06],[.014,.85,.014],.034,.03],[[.008,.79,-.06],[.014,.85,-.014],.034,.03],[[.014,.82,0],[.024,.895,0],.034,.032],...zp(.026,.93),...Lc([0,.49,e*t],[.078*n,.285,.052*t],[.118*n,.06,.05*t],[.1*n,.026,.05*t],[.185*n,.03,.056*t]),...Lc([0,.49,-e*t],[.012,.272,-.052*t],[-.125*n,.088,-.05*t],[-.15*n,.068,-.05*t],[-.078*n,.022,-.056*t]),...i.bd||sr([.008,.775,.118],[-.05*t,.62,.142],[-.03*t,.487,.142],[-.004*t,.418,.138]),...i.be||sr([.008,.775,-.118],[.045*t,.622,-.142],[.115*t,.505,-.136],[.158*t,.447,-.128])]},dv=(i,t)=>{let e=i,n=.05;return[[[-.004,0,-.042],[.078,.215,-.055],.064,.069],[[-.004,0,.042],[.078,.215,.055],.064,.069],[[-.02,-.012,-.045],[.04,-.006,-.05],.066,.064],[[-.02,-.012,.045],[.04,-.006,.05],.066,.064],[[.092,.262,-.092],[.092,.262,.092],.04,.04],[[.092,.268,.06],[.112,.325,.014],.034,.03],[[.092,.268,-.06],[.112,.325,-.014],.034,.03],[[.106,.295,0],[.14,.368,0],.034,.032],...zp(.158,.404,.16),...Lc([.02,-.012,n*e],[.245,-.004,.075*e],[.232,-.225,.072*e],[.215,-.258,.072*e],[.305,-.262,.085*e]),...Lc([.02,-.012,-n*e],[.24,-.006,-.07*e],[.165,-.222,-.07*e],[.145,-.254,-.07*e],[.235,-.262,-.078*e]),...t?sr([.095,.25,.12*e],[.135,.095,.165*e],[.262,.15,.125*e],[.338,.195,.1*e],.5):sr([.095,.25,.12*e],[.112,.085,.155*e],[.232,.055,.095*e],[.292,.052,.05*e]),...sr([.095,.25,-.12*e],[.115,.085,-.155*e],[.225,.055,-.08*e],[.29,.05,-.025*e])]};function Dc(i,t,e,n,s,r,a,o,{m:l=1,k:c=0,t:h=1.12,golas:f=0}={}){let u=fi(Math.round(t*97+e*31+r*53)+7),d=Math.cos(r),p=Math.sin(r),_=a.map(([x,S,D,P])=>{let F=[S[0]-x[0],S[1]-x[1],S[2]-x[2]];return{A:x,e:F,q:F[0]*F[0]+F[1]*F[1]+F[2]*F[2]||1e-9,ra:D,rb:P}}),g=(x,S,D)=>{let P=9;for(let F of _){let q=x-F.A[0],I=S-F.A[1],Y=D-F.A[2],W=Math.min(1,Math.max(0,(q*F.e[0]+I*F.e[1]+Y*F.e[2])/F.q)),Q=Math.hypot(q-F.e[0]*W,I-F.e[1]*W,Y-F.e[2]*W)-F.ra-(F.rb-F.ra)*W,J=Math.max(0,.02-Math.abs(P-Q))/.02;P=Math.min(P,Q)-J*J*.005}return P},m=[0,0,0],b=x=>{for(let S=0;S<2;S++){let D=g(x[0],x[1],x[2]),P=.002;m[0]=g(x[0]+P,x[1],x[2])-D,m[1]=g(x[0],x[1]+P,x[2])-D,m[2]=g(x[0],x[1],x[2]+P)-D;let F=Math.hypot(...m)||1;for(let q=0;q<3;q++)m[q]/=F,x[q]-=m[q]*D}},E=_.map(x=>(Math.sqrt(x.q)+1.6*Math.max(x.ra,x.rb))*(x.ra+x.rb)),v=E.reduce((x,S)=>x+S),R=0,T=(x,S)=>{let D=-m[0]*p+m[2]*d,P=m[0]*d+m[2]*p,F=Math.pow(1-Math.min(1,Math.abs(D)),1.5);if(D<-.05||!S&&u()>.3+1.1*F)return 0;let q=.16+.62*Math.pow(Math.max(0,P*Up+m[1]*Fp+D*Op),1.3)+.62*F;return i.push([t+(x[0]*d+x[2]*p)*s,e+x[1]*s,n+(-x[0]*p+x[2]*d)*s,h*(S?1.05:.92+.3*F),Math.min(1.1,(S||q)*l),0,c]),1};for(let x=0;x<o*9&&R<o;x++){let S=u()*v,D=0;for(;(S-=E[D])>0&&D<_.length-1;)D++;let P=_[D],F=Math.sqrt(P.q),q=1.6*P.ra/F,I=Math.min(1,Math.max(0,u()*(1+q)-q/2)),Y=P.ra+(P.rb-P.ra)*I,W=2*u()-1,Q=u()*fn,J=Math.sqrt(1-W*W),X=[P.A[0]+P.e[0]*I+Y*J*Math.cos(Q),P.A[1]+P.e[1]*I+Y*W,P.A[2]+P.e[2]*I+Y*J*Math.sin(Q)];g(X[0],X[1],X[2])<-.012||(b(X),R+=T(X))}for(let[x,S,D,P]of f||[])for(let F=0;F<=P;F++){let q=[0,1,2].map(I=>x[I]+(S[I]-x[I])*F/P);b(q),T(q,D)}}var pv=[.2,-.2].flatMap(i=>[[[.2,.29,i*.16],[.165,.1,i*.06],.95,20],[[.17,.315,i*.22],[.2,.29,i*.16],.95,7]]),Ip=[[[-.12,.845,-.05],[-.12,.845,.05],.95,12],[[-.12,.44,-.14],[-.12,.44,.14],.8,26],[[-.12,.44,0],[-.12,.53,0],.7,8]];function mv(i){let t=[],e=4300/i,n=fi(41),s=4700/i;for(let a of[-1,1]){let o=a*.8,l=1.6,c=a<0?-.24:Math.PI+.24,h=-a;Dc(t,o,-.5,0,l,c,dv(-a,a<0),s,{golas:pv});let f=.03*Math.sqrt(i),u=.29;Fu(t,[o-h*.15,-.61,-u],[h*.5,0,0],[0,0,u*2],f*1.25,1,.24),Fu(t,[o-h*.19,-.61,-u],[-h*.12,.72,0],[0,0,u*2],f*1.15,1.05,.3);for(let d of[u,-u]){Fu(t,[o-h*.17,-.61,d],[h*.47,0,0],[-h*.02,.22,0],f*1.3,1,d>0?.3:.12);for(let p of[0,.42])bi(t,[o-h*.13+h*p,-.63,d*.92],[o-h*.17+h*p*1.12,-.95,d],.015*i,1.35,d>0?.95:.4)}}for(let a=.02;a<=.235;a+=.019)vs(t,0,-.46,.06,a,Math.round(330*a/i)+4,1.1,a>.22?1:.34);vs(t,0,-.478,.06,.235,Math.round(90/i),1.2,.7),Pp(t,[0,-.49,.06],[0,-.93,.06],.016,.016,e*1.4);for(let a=.04;a<.16;a+=.024)vs(t,0,-.945,.06,a,Math.round(300*a/i),1.1,.55);for(let a of[-1,1])Pp(t,[a*.1,-.45,.1],[a*.1,-.395,.1],.026,.03,e*2,{pontas:0}),vs(t,a*.1,-.395,.1,.031,22,1.2,1);let r=(a,o,l,c,h,f)=>{let u=c*.55,d=E=>{let v=Math.cos(E),R=Math.sin(E),T=3.4;return[a+l*Math.sign(v)*Math.pow(Math.abs(v),2/T),o+c*Math.sign(R)*Math.pow(Math.abs(R),2/T)]},p=Math.round(330/i);for(let E=0;E<p;E++){let[v,R]=d(E/p*fn),T=E/p*fn;if(!(Math.abs(v-(a+h*.55))<.045&&R<o))for(let x=0;x<4;x++)t.push([v,R,-.05+x*.034,x===3?1.55:1.05,x===3?1:.42,f,0])}let _=a+h*.55,g=o-c,m=a+h*1.05,b=g-.12;for(let E of[-.045,.045])for(let v of[-.05,.052])bi(t,[_+E,g,v],[m,b,v],.014*i,1.4,v>0?1:.45,f);for(let E of[-.4,0,.4])fv(t,[a+l*E,o,.02],.028,.028,.028,e*2.6,{o:f?1:0,m:1.25})};r(-.3,.66,.25,.145,-.2,1),r(.34,.47,.19,.11,.17,0);for(let a=.1;a<1.5;a+=.075){let o=Math.round(150*a/i);for(let l=0;l<o;l++){let c=l/o*fn+a;t.push([a*Math.cos(c),-.955,a*.5*Math.sin(c),1,.3*Ms(1.5,.2,a),0,0])}}for(let a=0;a<420/i;a++){let o=n()*fn,l=.7+n()*.75;t.push([Math.cos(o)*l*1.1,.1+Math.sin(o)*l*.8,(n()-.5)*2,.8+n()*2,.12+n()*.3,n()<.2?1:0,0])}return t}var Lp=i=>sr([.008,.775,.118*i],[.06,.635,.15*i],[.19,.64,.1*i],[.275,.648,.04*i]);function gv(i){let t=[],e=.019*i,n=.62,s=.78,r=-.2,a=.2,o=u=>{let d=Math.abs(u);return d<=n?r+.09+(s-r-.09)*(d/n)**2:s+(r-s)*Math.pow((d-n)/(1.36-n),.82)},l=u=>u<0?0:1,c=5200/i;for(let u of[a,-a]){let d=u>0?1:.42;for(let p=-1.36;p<=1.36;p+=e*.62)for(let _ of[0,.012])t.push([p,o(p)+_,u,1.35,d*(_?1:.6),0,l(p)]);for(let p=-1.3;p<=1.3;p+=.052){let _=o(p);if(Math.abs(Math.abs(p)-n)>.04)for(let g=r;g<_;g+=e*1.15)t.push([p,g,u,.95,(.34+.3*(g-r))*d,0,l(p)])}for(let p of[-n,n]){let _=l(p),g=.042;for(let[m,b,E,v]of[[-g,0,-1,0],[g,0,1,0],[0,g,0,1]])for(let R=-.7;R<s+.06;R+=e*.72)for(let T=-1;T<=1;T+=.34){let x=1-.3*(R+.7)/1.5;t.push([p+(m||T*g)*x,R,u+(b||T*g)*x,1.2,d*Math.min(1,.16+Bp(E,.1,v)*.95),0,_])}}}for(let u of[-n,n])for(let d of[s+.02,.46,.14,r-.12,-.45])for(let p of[0,.02,.04])bi(t,[u,d+p,-a],[u,d+p,a],e*.8,1.25,p===.04?1:.45,0,l(u));for(let u=-1.42;u<=1.42;u+=e){for(let d=0;d<=8;d++){let p=d===0||d===8;t.push([u,r,(d/8-.5)*a*2.1,p?1.4:1,p?1:.26,0,l(u)])}for(let d of[.03,.06])t.push([u,r-d,a*1.05,1.1,d===.06?.8:.4,0,l(u)]);t.push([u,r+.055,a*1.05,1,.7,0,l(u)])}for(let u=-1.42;u<1.42;u+=.07)bi(t,[u,r-.06,a*1.05],[u+.07,r-.005,a*1.05],e,1,.5,0,l(u));for(let u of[-1,1])Dc(t,u*.128,r+.005,.06,.42,u<0?-.2:Math.PI+.2,ku({w:.6,f:-u,...u<0?{bd:Lp(1)}:{be:Lp(-1)}}),850/i,{k:u<0?0:1,m:1.3,t:1.02});let h=fi(9);for(let u=0;u<26;u++){let d=-.75+u*.062,p=-.72-.02*Math.sin(u);for(let _=0;_<88/i;_++){let g=(h()*2-1)*1.5,m=Math.sin(g*16+u*1.7)*.5+.5,b=Math.exp(-((g*1.6)**2));t.push([g,p+.012*m,d,.95+m*.5,(.08+.34*m*m+.34*b*m)*Ms(1.4,.7,Math.abs(g)),b*m>.55&&h()<.5?1:0,2])}}let f=(u,d,p,_)=>-.7+d*(.55+.45*Math.sin(u*p+_))*Ms(.35,1.4,Math.abs(u));for(let u=-1.55;u<1.55;u+=.012*i){let d=f(u,.52,2.6,.6);for(let p=d;p>-.7;p-=.034)t.push([u,p,-.95,p===d?1.2:.9,(p===d?.55:.15)*Ms(1.5,1,Math.abs(u)),0,2])}return t}function xv(i){let t=[],e=fi(3),n=Math.round(460/i),s=0;for(let a of[-1,1])for(let o=0;o<n;o++)for(let l of[0,.035])t.push([o/n,a*(1+l),0,1.45,l?.5:1,0,40]);for(let a=0;a<11;a++)for(let o=0;o<40/i;o++)for(let l of[-.02,0,.02])t.push([(a+o/(40/i)*.5)/11,l,0,1.5,.95,1,40]);for(let a=0;a<3e3/i;a++)t.push([e(),(e()*2-1)*.95,0,.95,.24,0,40]);for(let a=0;a<1700/i;a++){let o=e()<.5?-1:1;t.push([e(),o*(1.3+e()*e()*2.2),0,1,.16+e()*.2,0,40])}for(let a=0;a<13;a++)for(let o of[-1,1]){for(let l=0;l<11;l++)t.push([a/13,o*1.35,l/10*1.1,1.1,.5,0,40]);for(let l=0;l<5;l++)t.push([a/13,o*(1.35-l*.05),1.12,1.2,.8,l>2?1:0,40])}bi(t,[-1.45,.3,-.02],[1.45,.3,-.02],.015*i,1.1,.55,0,0);for(let a=0;a<1500/i;a++){let o=e()*Math.PI,l=.36*Math.sqrt(e()),c=l*Math.sin(o),h=Math.sqrt(Math.max(0,1-(l/.36)**2));t.push([0+l*Math.cos(o),.31+c,-.05,1.2,.3+.6*(1-h*.6)*(c/.36+.25),1,0])}for(let a=0;a<(i>1?2:8);a++){let o=.4+a*.055,l=Math.round(230*o/i);for(let c=0;c<=l;c++){let h=c/l*Math.PI;t.push([0+o*Math.cos(h),.31+o*Math.sin(h),-.05,1.15,.72*Math.pow(1-a/8,1.3),a<2?1:0,0])}}let r=(a,o,l,c)=>.31+o*Math.abs(Math.sin(a*l+c))*(.55+.45*Math.sin(a*3.1+c))*Ms(.42,.8,Math.abs(a));for(let[a,o,l,c]of[[.3,4.2,1,1],[.2,6.1,2.4,.6]])for(let h=-1.45;h<1.45;h+=.011*i){let f=r(h,a,o,l);if(f>.33)for(let u=f;u>.31;u-=.03)t.push([h,u,-.04,u===f?1.25:.9,(u===f?.85:.1+.25*(u-.31)/a)*c,0,0])}for(let a=t.length;a--;){let o=t[a];if(o[6]!==40){if(Math.abs(o[0])>.96){t.splice(a,1);continue}o[4]*=Ms(.96,.66,Math.abs(o[0]))}}return Dc(t,-.12,-.5,.1,.6,Math.PI/2-.12,ku({bd:sr([.008,.775,.118],[-.05,.715,.245],[-.062,.79,.36],[-.05,.808,.425])}),4300/i,{m:1.08,t:1.02,golas:Ip}),Dc(t,.12,-.5,.1,.575,Math.PI/2-.12,ku({f:-1}),4300/i,{m:1.08,t:1.02,golas:Ip}),t}function _v(i){let t=[],e=.0165*i,n=fi(7),s=(a,o,l,c=0)=>[l*a*1.12,-(o*.72-.13*Math.sin(a*Math.PI)+.1*a+c*.014),.34*Math.sin(a*Math.PI*.8)-.12*a-o*.2-c*.03],r=(a,o,l,c=0)=>t.push([...a,o,l,c,0]);for(let a of[-1,1]){for(let o=0;o<6;o++)for(let l=-1;l<=1;l+=e*1.25*(o?1.5:1))r(s(1+o*.012,l,a,o),o?1:1.5,o?.4:1);for(let o of[-1,1])for(let l=0;l<(o>0?6:1);l++)for(let c=0;c<=1;c+=e/1.12*(l?1.5:1))r(s(c,o,a,l),l?1:1.5,l?.4:1);for(let o=0;o<13;o++){let l=-.72+o*1.5/13,c=o===12;for(let f=.09;f<.93;f+=e)r(s(f,l,a),.95,c?.9:.28),c&&r(s(f,l+.04,a),1.2,1);let h=.28+n()*.2;if(!c){for(let f=.1;f<h;f+=e*.6)for(let u of[0,.022])r(s(f,l-.05-u,a),1.4,.75);for(let[f,u]of[[.7,.05+n()*.07],[.9,.04+n()*.07]])for(let d=f-u;d<f;d+=e*.6)for(let p of[0,.022])r(s(d,l-.05-p,a),1.5,1,a>0&&f===.9&&o%4===1?1:0)}}for(let o of[.54,.75])for(let l=-.86;l<.8;l+=e*1.2)r(s(o,l,a),1,.45)}for(let a=-1;a<=1;a+=e*.8)for(let o=0;o<3;o++)r(s(0,a,1,o*2),1.35,.9);return t}function yv(i){let t=[],e=Math.round(104/i),n=Math.round(26/i);for(let[h,f]of[[-.54,.5],[.54,-.5]])for(let u=0;u<e;u++)for(let d=0;d<n;d++){let p=u/e*fn,_=(d+u%2*.5)/n*fn,g=.32+.1*Math.cos(_);t.push([h+g*Math.cos(p),f+g*Math.sin(p),.15*Math.sin(_),1.25,.8,0,0])}let s=[.6,.95],r=[-.6,-.95],a=Math.hypot(1.2,1.9),o=1.9/a,l=-1.2/a,c=Math.round(a/.017/i);for(let h=0;h<=c;h++)for(let f=0;f<n;f++){let u=h/c,d=(f+h%2*.5)/n*fn,p=.085;t.push([s[0]+(r[0]-s[0])*u+o*p*Math.cos(d),s[1]+(r[1]-s[1])*u+l*p*Math.cos(d),p*1.5*Math.sin(d),1.25,.8,1,0])}return t}function vv(i){let t=[],r=Math.round(150/i),a=Math.round(17/i),o=.088*i,l=(h,f,u,d,p,_=0)=>t.push([h,f,u,d,p,_,0]);for(let h=0;h<r;h++)for(let f=0;f<a;f++){let u=h/r*fn,d=(f+h%2*.5)/a*fn,p=.64+.05*Math.cos(d);l(-.16+p*Math.cos(u),.16+p*Math.sin(u),.12+.075*Math.sin(d),1.35,.95)}let c=Math.SQRT1_2;for(let h=.64+.06;h<.64+.74;h+=.017*i)for(let f=0;f<a+4;f++){let u=f/(a+4)*fn,d=h<.64+.16?.05:.085;l(-.16+h*c+d*Math.cos(u)*c,.16-h*c+d*Math.cos(u)*c,.12+d*1.3*Math.sin(u),1.35,.95)}for(let h=-1.25;h<=1.25;h+=o)for(let f=-1;f<=1.02;f+=o)Math.hypot(h- -.16,f-.16)>.64+.09&&!(h- -.16>.3&&Math.abs(h- -.16+f-.16)<.16)&&l(h,f,-.12,1.05,.42*Ms(1.35,.75,Math.hypot(h,f)));for(let h=-4;h<=4;h++)for(let f=-4;f<=4;f++){let u=h*.15,d=f*.15,p=Math.hypot(u,d);if(!(p>.64-.1||Math.abs(h)<2&&Math.abs(f)<2))for(let _=0;_<16;_++){let g=.027*Math.sqrt((_+.5)/16)*(1.2-p*.5);l(-.16+u+g*Math.cos(_*2.4),.16+d+g*Math.sin(_*2.4),.02,1.3,.55)}}return t}var Ou=[[0,.74,0,.2],[-.6,.02,.16,.15],[.6,.02,-.16,.15],[-.92,-.7,-.1,.115],[-.3,-.7,.3,.115],[.3,-.7,-.3,.115],[.92,-.7,.1,.115]],Mv=[[0,1],[0,2],[1,3],[1,4],[2,5],[2,6]];function Sv(i){let t=[];Ou.forEach(([e,n,s,r],a)=>{let o=(a?a<3?620:420:0)/i;a&&lv(t,e,n+r*.62,s,r*.62,o*.6,1.25,.9);let l=r*1.12;if(a)for(let c=0;c<o*.8;c++){let h=(c+.5)/(o*.8),f=Math.sqrt(Math.max(0,1-h*h)),u=c*2.399963;t.push([e+l*f*Math.cos(u),n-r*.92+h*r*.86,s+l*.6*f*Math.sin(u),1.2,.78,0,0])}vs(t,e,n-r*1.02,s,r*1.5,Math.round(330*r/i),1,.45)}),vs(t,0,.74,0,.3,Math.round(120/i),1.2,.8),vs(t,0,.74,0,.36,Math.round(130/i),1,.4);for(let[e,n]of Mv){let s=Ou[e],r=Ou[n],a=s[1]-(e?s[3]*1.05:.24),o=r[1]+r[3]*1.35;for(let l=0;l<90/i;l++){let c=l/(90/i),h=c*c*(3-2*c);for(let f of[-.012,.012])t.push([s[0]+(r[0]-s[0])*h+f,a+(o-a)*c,s[2]+(r[2]-s[2])*h,1.25,.95,1,0])}}return t}function Dp(i,t,e){let n=Np(i*3.4,.35).map(r=>(r[4]*=.7,r)),s=fi(21);for(let r=0;r<t;r++)for(let a=0;a<6200/t/i;a++){let o=a%6;n.push([s(),o/6*fn+(s()-.5)*.5,e*(.55+.45*Math.sqrt(s())),1+s()*.5,.35+s()*.5,s()<.3?1:0,20+r])}return n}var bv=[uv,Np,mv,gv,xv,_v,yv,vv,Sv,i=>Dp(i,5,1),i=>Dp(i,4,1)],so=7,Bu=new Map;function Vu(i){if(!Bu.has(i)){let t=fi(31),e=Uint32Array.from({length:i},(n,s)=>s);for(let n=i-1;n>0;n--){let s=Math.floor(t()*(n+1)),r=e[n];e[n]=e[s],e[s]=r}Bu.set(i,e)}return Bu.get(i)}function kp(i,t,e){let n=fi(11),s=bv[i](e).map(o=>[o[0]*(i===1||i>8?1/no:1)+n()*.35,o]).sort((o,l)=>o[0]-l[0]).map(o=>o[1]),r=new Float32Array(t*so),a=Vu(t);for(let o=0;o<t;o++){let l=o*s.length/t,c=Math.floor(l),h=o&&c===Math.floor((o-1)*s.length/t),f=s[c],u=a[o]*so;r.set(f,u),h&&(r[u+4]=0)}return{o:r,n:s.length}}function Vp(i){let e=[],n=[];for(let h=0;h<=44;h++)if(e.push(h/44,-1,0,h/44,1,0),h<44){let f=h*2;n.push(f,f+1,f+2,f+1,f+3,f+2)}let s=new Ua;s.setAttribute("position",new De(e,3)),s.setIndex(n),s.instanceCount=i;let r={};for(let[h,f]of[["pa",3],["pb",3],["pc",3],["pd",3],["ex",3]])r[h]=new ma(new Float32Array(i*f),f).setUsage(kr),s.setAttribute(h,r[h]);let a={uTela:{value:new Tt(1,1)},uBrota:{value:0},uT:{value:0},uLarg:{value:1.15},uCor:{value:new oe("#FF4F1A")}},o=new Ze(s,new Je({uniforms:a,transparent:!0,depthWrite:!1,side:Tn,blending:ps,vertexShader:`attribute vec3 pa,pb,pc,pd,ex;uniform vec2 uTela;uniform float uLarg;varying float s,l,b,f;vec3 bz(float t){float i=1.-t;return i*i*i*pa+3.*i*i*t*pb+3.*i*t*t*pc+t*t*t*pd;}
      void main(){s=position.x;b=ex.x;f=ex.y;vec4 p=projectionMatrix*viewMatrix*vec4(bz(s),1.),q=projectionMatrix*viewMatrix*vec4(bz(min(s+.015,1.)),1.),r=projectionMatrix*viewMatrix*vec4(bz(max(s-.015,0.)),1.);vec2 d=(q.xy/q.w-r.xy/r.w)*uTela;d=normalize(d+1e-6);
        l=position.y*2.2;p.xy+=vec2(-d.y,d.x)*l*uLarg/uTela*2.*p.w;gl_Position=b<.01?vec4(2.,2.,2.,1.):p;}`,fragmentShader:`varying float s,l,b,f;uniform float uBrota,uT;uniform vec3 uCor;void main(){float tr=floor(f),fa=fract(f);float g=clamp(uBrota*1.5-tr*.5,0.,1.);if(s>g||b<.01)discard;float c=mod(uT*.42+fa*2.4,2.4)-tr;float k=s-c,pul=k<0.?exp(k*6.):exp(-k*50.);float larg=.42+pul*.7;float a=clamp(larg-abs(l)+.55,0.,1.)*(b*.55+pul*b);a*=smoothstep(0.,.04,s)*smoothstep(1.,.96,s)*.6+.4;gl_FragColor=vec4(mix(uCor,vec3(1.,.66,.42),pul*.6)*a,1.);
      #include <colorspace_fragment>
      }`}));o.frustumCulled=!1,o.renderOrder=5,o.layers.enable(ys);let l=0,c=(h,f,u)=>{let d=r[h].array;d[f*3]=u.x,d[f*3+1]=u.y,d[f*3+2]=u.z};return{m:o,U:a,zera(){l=0},poe(h,f,u,d,p,_){l>=i||(c("pa",l,h),c("pb",l,f),c("pc",l,u),c("pd",l,d),r.ex.array[l*3]=p,r.ex.array[l*3+1]=_,l++)},fecha(){for(let h=l;h<i;h++)r.ex.array[h*3]=0;for(let h in r)r[h].needsUpdate=!0}}}function Gp(i){let t={type:hi,depthBuffer:!1},e=new Fn(4,4,{...t,depthBuffer:!0}),n=new Fn(4,4,t),s=new Fn(4,4,t),r=new Fn(4,4,t),a=new Qs(-1,1,1,-1,0,1),o=new us,l=new Ze(new vi(2,2));l.frustumCulled=!1,o.add(l);let c="varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",h=new Je({uniforms:{t:{value:null},d:{value:new Tt}},vertexShader:c,depthTest:!1,depthWrite:!1,fragmentShader:"varying vec2 v;uniform sampler2D t;uniform vec2 d;void main(){vec3 c=texture2D(t,v).rgb*.227;c+=(texture2D(t,v+d*1.385).rgb+texture2D(t,v-d*1.385).rgb)*.316;c+=(texture2D(t,v+d*3.23).rgb+texture2D(t,v-d*3.23).rgb)*.0703;gl_FragColor=vec4(c,1.);}"}),f=new Je({uniforms:{a:{value:null},b:{value:null},f:{value:1}},vertexShader:c,depthTest:!1,depthWrite:!1,transparent:!0,blending:Pl,blendSrc:Il,blendDst:Ll,fragmentShader:"varying vec2 v;uniform sampler2D a,b;uniform float f;void main(){vec3 c=texture2D(a,v).rgb*.34+texture2D(b,v).rgb*.42;c*=f;gl_FragColor=vec4(c/(1.+c*.6),1.);}"}),u=(_,g)=>{l.material=_,i.setRenderTarget(g),i.render(o,a)},d=(_,g,m,b)=>{h.uniforms.t.value=_.texture,h.uniforms.d.value.set(g/_.width,m/_.height),u(h,b)},p=new oe(0);return{tamanho(_,g){e.setSize(_>>2,g>>2),n.setSize(_>>2,g>>2),s.setSize(_>>3,g>>3),r.setSize(_>>3,g>>3)},faz(_,g,m){i.setClearColor(p,1),g.layers.set(ys),i.setRenderTarget(e),i.clear(),i.render(_,g),g.layers.set(0),d(e,1,0,n),d(n,0,1,e),d(e,1.6,0,s),d(s,0,1.6,r),d(r,2.6,0,s),d(s,0,2.6,r),i.setRenderTarget(null),f.uniforms.a.value=e.texture,f.uniforms.b.value=r.texture,f.uniforms.f.value=m},soma(){let _=i.autoClear;i.autoClear=!1,u(f,null),i.autoClear=_}}}var Hp=`(()=>{var A=Math.PI*2,C=(r,n,a)=>(a=Math.min(1,Math.max(0,(a-r)/(n-r))),a*a*(3-2*a)),S=r=>()=>((r=Math.imul(r^r>>>15,2246822519)+2654435769|0)>>>0)/4294967296,I=(r,n,a,h,u,e,o=0,s=0)=>{let f=Math.max(1,Math.round(Math.hypot(a[0]-n[0],a[1]-n[1],a[2]-n[2])/h));for(let p=0;p<=f;p++){let M=p/f;r.push([n[0]+(a[0]-n[0])*M,n[1]+(a[1]-n[1])*M,n[2]+(a[2]-n[2])*M,u,e,o,s])}},O=(r,n,a,h,u,e,o,s,f=0,p=0)=>{for(let M=0;M<e;M++)r.push([n+u*Math.cos(M/e*A),a,h+u*Math.sin(M/e*A),o,s,f,p])},M0=(r,n,a,h,u,e,o,s,f=0,p=0)=>{for(let M=0;M<e;M++){let c=1-2*(M+.5)/e,t=Math.sqrt(Math.max(0,1-c*c)),l=M*2.399963;r.push([n+u*t*Math.cos(l),a+u*c,h+u*t*Math.sin(l),o,s,f,p])}};function l0(r,n,a){let h=.034*a,u=.062,e=.24,o=.52,s=.38,f=-.8,p=[-.74,-.247,.247,.74];for(let c of[e,-e])for(let t of p){for(let l=0;l<12;l++)for(let i=s-.03;i>f;i-=h){let b=u*(1+.12*(s-i)/(s-f));r.push([t+b*Math.cos(l/12*A),i,c+b*Math.sin(l/12*A),1.15,c>0?.85:.3,0,n])}for(let[l,i]of[[s-.01,1.45],[f,1.5]])O(r,t,l,c,u*i,20,1.35,c>0?1:.35,0,n)}let M=(c,t,l,i)=>{I(r,[-c,l,t],[c,l,t],h,1.3,i,0,n),I(r,[-c,l,-t],[c,l,-t],h,1.1,i*.4,0,n);for(let b of[-c,c])I(r,[b,l,-t],[b,l,t],h,1.1,i*.6,0,n)};for(let c=0;c<4;c++)M(.92,e+.1,s+(o-s)*c/3,c%3?.5:1),M(.92+c*.035,e+.1+c*.035,f-.15*c/3-.01,c%3?.55:.95);for(let c of[e+.1,-e-.1])for(let t=0;t<4;t++){let l=1-t*.13,i=o+.03+t*.012,b=.34*l;I(r,[-.96*l,i,c],[0,i+b,c],h,t?1.1:1.4,(c>0?1:.3)*(t?.45:1),0,n),I(r,[0,i+b,c],[.96*l,i,c],h,t?1.1:1.4,(c>0?1:.3)*(t?.45:1),0,n)}I(r,[0,o+.37,-e-.1],[0,o+.37,e+.1],h,1.2,.7,0,n)}var H=[];function u0(r,n,a){let h=[.42,.72,.62,1.12,1.62],u=.165,e=-.92,o=.062*Math.sqrt(a);H.length=0,h.forEach((s,f)=>{let p=(f-2)*.385,M=(f%2?-1:1)*.13,c=Math.round(s/o);for(let t=0;t<=c;t++){let l=t%4===0,i=Math.round(30/a);for(let b=0;b<i;b++)r.push([p+u*Math.cos((b+t*.5)/i*A),e+t*o,M+u*Math.sin((b+t*.5)/i*A),l?1.4:1.05,l?1:.5,0,n])}for(let t=.2;t<.95;t+=.19)O(r,p,e+c*o,M,u*t,Math.round(30*t),1.2,.85,0,n);H.push([p,e+c*o,M,s])});for(let s=0;s<3;s++)for(let f of[1,-1])I(r,[-1.02-s*.04,e-.05-s*.035,f*(.38+s*.05)],[1.02+s*.04,e-.05-s*.035,f*(.38+s*.05)],.036*a,1.2,f>0?.8:.3,0,n)}function i0(r){let n=[];l0(n,0,r),u0(n,1,r);let a=S(5);for(let h=0;h<200/r;h++){let u=a()*2-1,e=a(),o=.3-Math.abs(u)*.17;n.push([u*.9,-1+e*(o+.02)*1.9,.02,1.3,0,0,2])}return n}var N=[];function n0(r,n=1){let a=[],h=S(13),u=()=>(h()+h()+h()-1.5)/1.5,e=7200/r,o=[];for(let s=0;s<e;s++){let f=Math.pow(h(),.92),p=h(),M=p<.3?.97+h()*.05:p<.42?h()*.05:h(),c=C(.52,1,f)*n,[t,l,i]=null(Math.min(f,.995),M),b=c*9*u()+u()*.5,x=c*7*u()+u()*.5,g=h();a.push([t+x*.7,l+b+c*2,(h()<.8?i:-i)+c*8*u()+.5,.9+Math.pow(g,7)*1.9,.5+.5*h(),.55+.45*h(),0])}if(n){for(let s=0;s<150;s++){let f=.6+.4*Math.sqrt(h()),p=C(.55,1,f),[M,c,t]=null(Math.min(f,.99),h()),l=[M-p*5*h()+u()*5*p,c+p*11*u()+p*2,t+p*9*u()+.5];o.push(l),a.push([...l,1.8+h()*1.3,1,.7,0])}N.length||o.forEach((s,f)=>o.forEach((p,M)=>{M>f&&Math.hypot(s[0]-p[0],s[1]-p[1],s[2]-p[2])<7.4&&h()<.5&&N.push(...s,...p)}))}for(let s=0;s<700/r;s++){let f=h(),[p,M]=null(Math.min(f,.99),h()),c=4+16*h()*h(),t=h()*A;a.push([p+Math.cos(t)*c,M+Math.sin(t)*c,u()*14,.9+h()*1.4,.25+.4*h(),.6+.4*h(),0])}return a}var s0=-.46,a0=.7,r0=.55,h0=(r,n,a)=>.13+.95*Math.pow(Math.max(0,r*s0+n*a0+a*r0),1.25)+.38*Math.pow(1-Math.min(1,Math.abs(a)),3),W=(r,n,a,h,u,e,o,s,f,p,M)=>{o<-.18||r.push([n,a,h,s,Math.min(1.15,h0(u,e,o)*f),p,M])},U=(r,n,a,h,u,e,{zs:o=1,m:s=1,o:f=0,k:p=0,t:M=1.2,pontas:c=1}={})=>{let t=[a[0]-n[0],a[1]-n[1],a[2]-n[2]],l=Math.hypot(...t)||1e-6;for(let q=0;q<3;q++)t[q]/=l;let i=Math.abs(t[2])<.8?[t[1],-t[0],0]:[0,t[2],-t[1]],b=Math.hypot(...i);i=i.map(q=>q/b);let x=[t[1]*i[2]-t[2]*i[1],t[2]*i[0]-t[0]*i[2],t[0]*i[1]-t[1]*i[0]],g=Math.round(A*(h+u)/2*l*e*(1+o)/2);for(let q=0;q<g;q++){let v=(q+.5)/g,z=q*2.399963,E=h+(u-h)*v,L=Math.cos(z),m=Math.sin(z),R=i[0]*L+x[0]*m,P=i[1]*L+x[1]*m,w=i[2]*L+x[2]*m;W(r,n[0]+t[0]*v*l+R*E,n[1]+t[1]*v*l+P*E,n[2]+t[2]*v*l+w*E*o,R,P,w,M,s,f,p)}if(c)for(let[q,v,z]of[[n,h,-1],[a,u,1]]){let E=Math.round(A*v*v*e*(1+o)/2);for(let L=0;L<E*2;L++){let m=1-2*(L+.5)/(E*2),R=Math.sqrt(1-m*m),P=L*2.399963,w=R*Math.cos(P),y=m,j=R*Math.sin(P);(w*t[0]+y*t[1]+j*t[2])*z<0||W(r,q[0]+w*v,q[1]+y*v,q[2]+j*v*o,w,y,j,M,s,f,p)}}},p0=(r,n,a,h,u,e,o={})=>{let{m:s=1,o:f=0,k:p=0,t:M=1.2}=o,c=Math.round(2*A*Math.pow(a*h*u,2/3)*e);for(let t=0;t<c;t++){let l=1-2*(t+.5)/c,i=Math.sqrt(1-l*l),b=t*2.399963,x=i*Math.cos(b),g=i*Math.sin(b);W(r,n[0]+x*a,n[1]+l*h,n[2]+g*u,x,l,g,M,s,f,p)}},G=(r,n,a,h,u,e,o,s=0,f=0,p=1)=>{let M=Math.hypot(...a),c=Math.hypot(...h),t=Math.max(1,Math.round(M/u)),l=Math.max(1,Math.round(c/u));for(let i=0;i<=t;i++)for(let b=0;b<=l;b++){let x=i/t,g=b/l,q=i===0||b===0||i===t||b===l;r.push([n[0]+a[0]*x+h[0]*g,n[1]+a[1]*x+h[1]*g,n[2]+a[2]*x+h[2]*g,q?e*1.2:e,q?Math.min(1,o*(1+p)):o,s,f])}},f0=(r,n,a=0)=>{let h=Math.cos(a),u=Math.sin(a),e=(o,s,f)=>[r+o*h+s*u,n+s*h-o*u,f];return[[e(-.012,.012,0),e(.006,.016,0),.049,.05],[e(.012,.012,0),e(.018,-.012,0),.043,.036],[e(.022,-.026,-.008),e(.022,-.026,.008),.026,.026],[e(.056,.002,0),e(.066,-.012,0),.006,.007],[e(-.014,.024,-.012),e(-.008,.026,.012),.046,.045],[e(-.004,-.006,.049),e(-.002,.006,.05),.009,.009],[e(-.004,-.006,-.049),e(-.002,.006,-.05),.009,.009]]},F=(r,n,a,h,u=0)=>[[r,n,.038,.032],[n,a,.033,.026],[a,h,.019,.013],...u?[[a,[a[0]+u*.035,a[1]+.034,a[2]],.009,.008]]:[]],X=(r,n,a,h,u)=>[[r,n,.063,.046],[n,a,.045,.036],[h,u,.025,.02]],$=(r={})=>{let n=r.f||1,a=.05,h=r.w||1;return[[[0,.55,-.042],[.012,.735,-.055],.06,.069],[[0,.55,.042],[.012,.735,.055],.06,.069],[[-.004,.475,-.045],[0,.6,-.04],.068,.059],[[-.004,.475,.045],[0,.6,.04],.068,.059],[[.008,.782,-.092],[.008,.782,.092],.04,.04],[[.008,.79,.06],[.014,.85,.014],.034,.03],[[.008,.79,-.06],[.014,.85,-.014],.034,.03],[[.014,.82,0],[.024,.895,0],.034,.032],...f0(.026,.93),...X([0,.49,a*n],[.078*h,.285,.052*n],[.118*h,.06,.05*n],[.1*h,.026,.05*n],[.185*h,.03,.056*n]),...X([0,.49,-a*n],[.012,.272,-.052*n],[-.125*h,.088,-.05*n],[-.15*h,.068,-.05*n],[-.078*h,.022,-.056*n]),...r.bd||F([.008,.775,.118],[-.05*n,.62,.142],[-.03*n,.487,.142],[-.004*n,.418,.138]),...r.be||F([.008,.775,-.118],[.045*n,.622,-.142],[.115*n,.505,-.136],[.158*n,.447,-.128])]},m0=(r,n)=>{let a=r,h=.05;return[[[-.004,0,-.042],[.078,.215,-.055],.064,.069],[[-.004,0,.042],[.078,.215,.055],.064,.069],[[-.02,-.012,-.045],[.04,-.006,-.05],.066,.064],[[-.02,-.012,.045],[.04,-.006,.05],.066,.064],[[.092,.262,-.092],[.092,.262,.092],.04,.04],[[.092,.268,.06],[.112,.325,.014],.034,.03],[[.092,.268,-.06],[.112,.325,-.014],.034,.03],[[.106,.295,0],[.14,.368,0],.034,.032],...f0(.158,.404,.16),...X([.02,-.012,h*a],[.245,-.004,.075*a],[.232,-.225,.072*a],[.215,-.258,.072*a],[.305,-.262,.085*a]),...X([.02,-.012,-h*a],[.24,-.006,-.07*a],[.165,-.222,-.07*a],[.145,-.254,-.07*a],[.235,-.262,-.078*a]),...n?F([.095,.25,.12*a],[.135,.095,.165*a],[.262,.15,.125*a],[.338,.195,.1*a],.5):F([.095,.25,.12*a],[.112,.085,.155*a],[.232,.055,.095*a],[.292,.052,.05*a]),...F([.095,.25,-.12*a],[.115,.085,-.155*a],[.225,.055,-.08*a],[.29,.05,-.025*a])]};function Y(r,n,a,h,u,e,o,s,{m:f=1,k:p=0,t:M=1.12,golas:c=0}={}){let t=S(Math.round(n*97+a*31+e*53)+7),l=Math.cos(e),i=Math.sin(e),b=o.map(([m,R,P,w])=>{let y=[R[0]-m[0],R[1]-m[1],R[2]-m[2]];return{A:m,e:y,q:y[0]*y[0]+y[1]*y[1]+y[2]*y[2]||1e-9,ra:P,rb:w}}),x=(m,R,P)=>{let w=9;for(let y of b){let j=m-y.A[0],T=R-y.A[1],Z=P-y.A[2],D=Math.min(1,Math.max(0,(j*y.e[0]+T*y.e[1]+Z*y.e[2])/y.q)),Q=Math.hypot(j-y.e[0]*D,T-y.e[1]*D,Z-y.e[2]*D)-y.ra-(y.rb-y.ra)*D,_=Math.max(0,.02-Math.abs(w-Q))/.02;w=Math.min(w,Q)-_*_*.005}return w},g=[0,0,0],q=m=>{for(let R=0;R<2;R++){let P=x(m[0],m[1],m[2]),w=.002;g[0]=x(m[0]+w,m[1],m[2])-P,g[1]=x(m[0],m[1]+w,m[2])-P,g[2]=x(m[0],m[1],m[2]+w)-P;let y=Math.hypot(...g)||1;for(let j=0;j<3;j++)g[j]/=y,m[j]-=g[j]*P}},v=b.map(m=>(Math.sqrt(m.q)+1.6*Math.max(m.ra,m.rb))*(m.ra+m.rb)),z=v.reduce((m,R)=>m+R),E=0,L=(m,R)=>{let P=-g[0]*i+g[2]*l,w=g[0]*l+g[2]*i,y=Math.pow(1-Math.min(1,Math.abs(P)),1.5);if(P<-.05||!R&&t()>.3+1.1*y)return 0;let j=.16+.62*Math.pow(Math.max(0,w*s0+g[1]*a0+P*r0),1.3)+.62*y;return r.push([n+(m[0]*l+m[2]*i)*u,a+m[1]*u,h+(-m[0]*i+m[2]*l)*u,M*(R?1.05:.92+.3*y),Math.min(1.1,(R||j)*f),0,p]),1};for(let m=0;m<s*9&&E<s;m++){let R=t()*z,P=0;for(;(R-=v[P])>0&&P<b.length-1;)P++;let w=b[P],y=Math.sqrt(w.q),j=1.6*w.ra/y,T=Math.min(1,Math.max(0,t()*(1+j)-j/2)),Z=w.ra+(w.rb-w.ra)*T,D=2*t()-1,Q=t()*A,_=Math.sqrt(1-D*D),k=[w.A[0]+w.e[0]*T+Z*_*Math.cos(Q),w.A[1]+w.e[1]*T+Z*D,w.A[2]+w.e[2]*T+Z*_*Math.sin(Q)];x(k[0],k[1],k[2])<-.012||(q(k),E+=L(k))}for(let[m,R,P,w]of c||[])for(let y=0;y<=w;y++){let j=[0,1,2].map(T=>m[T]+(R[T]-m[T])*y/w);q(j),L(j,P)}}var b0=[.2,-.2].flatMap(r=>[[[.2,.29,r*.16],[.165,.1,r*.06],.95,20],[[.17,.315,r*.22],[.2,.29,r*.16],.95,7]]),V=[[[-.12,.845,-.05],[-.12,.845,.05],.95,12],[[-.12,.44,-.14],[-.12,.44,.14],.8,26],[[-.12,.44,0],[-.12,.53,0],.7,8]];function x0(r){let n=[],a=4300/r,h=S(41),u=4700/r;for(let o of[-1,1]){let s=o*.8,f=1.6,p=o<0?-.24:Math.PI+.24,M=-o;Y(n,s,-.5,0,f,p,m0(-o,o<0),u,{golas:b0});let c=.03*Math.sqrt(r),t=.29;G(n,[s-M*.15,-.61,-t],[M*.5,0,0],[0,0,t*2],c*1.25,1,.24),G(n,[s-M*.19,-.61,-t],[-M*.12,.72,0],[0,0,t*2],c*1.15,1.05,.3);for(let l of[t,-t]){G(n,[s-M*.17,-.61,l],[M*.47,0,0],[-M*.02,.22,0],c*1.3,1,l>0?.3:.12);for(let i of[0,.42])I(n,[s-M*.13+M*i,-.63,l*.92],[s-M*.17+M*i*1.12,-.95,l],.015*r,1.35,l>0?.95:.4)}}for(let o=.02;o<=.235;o+=.019)O(n,0,-.46,.06,o,Math.round(330*o/r)+4,1.1,o>.22?1:.34);O(n,0,-.478,.06,.235,Math.round(90/r),1.2,.7),U(n,[0,-.49,.06],[0,-.93,.06],.016,.016,a*1.4);for(let o=.04;o<.16;o+=.024)O(n,0,-.945,.06,o,Math.round(300*o/r),1.1,.55);for(let o of[-1,1])U(n,[o*.1,-.45,.1],[o*.1,-.395,.1],.026,.03,a*2,{pontas:0}),O(n,o*.1,-.395,.1,.031,22,1.2,1);let e=(o,s,f,p,M,c)=>{let t=p*.55,l=v=>{let z=Math.cos(v),E=Math.sin(v),L=3.4;return[o+f*Math.sign(z)*Math.pow(Math.abs(z),2/L),s+p*Math.sign(E)*Math.pow(Math.abs(E),2/L)]},i=Math.round(330/r);for(let v=0;v<i;v++){let[z,E]=l(v/i*A),L=v/i*A;if(!(Math.abs(z-(o+M*.55))<.045&&E<s))for(let m=0;m<4;m++)n.push([z,E,-.05+m*.034,m===3?1.55:1.05,m===3?1:.42,c,0])}let b=o+M*.55,x=s-p,g=o+M*1.05,q=x-.12;for(let v of[-.045,.045])for(let z of[-.05,.052])I(n,[b+v,x,z],[g,q,z],.014*r,1.4,z>0?1:.45,c);for(let v of[-.4,0,.4])p0(n,[o+f*v,s,.02],.028,.028,.028,a*2.6,{o:c?1:0,m:1.25})};e(-.3,.66,.25,.145,-.2,1),e(.34,.47,.19,.11,.17,0);for(let o=.1;o<1.5;o+=.075){let s=Math.round(150*o/r);for(let f=0;f<s;f++){let p=f/s*A+o;n.push([o*Math.cos(p),-.955,o*.5*Math.sin(p),1,.3*C(1.5,.2,o),0,0])}}for(let o=0;o<420/r;o++){let s=h()*A,f=.7+h()*.75;n.push([Math.cos(s)*f*1.1,.1+Math.sin(s)*f*.8,(h()-.5)*2,.8+h()*2,.12+h()*.3,h()<.2?1:0,0])}return n}var d=r=>F([.008,.775,.118*r],[.06,.635,.15*r],[.19,.64,.1*r],[.275,.648,.04*r]);function y0(r){let n=[],a=.019*r,h=.62,u=.78,e=-.2,o=.2,s=t=>{let l=Math.abs(t);return l<=h?e+.09+(u-e-.09)*(l/h)**2:u+(e-u)*Math.pow((l-h)/(1.36-h),.82)},f=t=>t<0?0:1,p=5200/r;for(let t of[o,-o]){let l=t>0?1:.42;for(let i=-1.36;i<=1.36;i+=a*.62)for(let b of[0,.012])n.push([i,s(i)+b,t,1.35,l*(b?1:.6),0,f(i)]);for(let i=-1.3;i<=1.3;i+=.052){let b=s(i);if(Math.abs(Math.abs(i)-h)>.04)for(let x=e;x<b;x+=a*1.15)n.push([i,x,t,.95,(.34+.3*(x-e))*l,0,f(i)])}for(let i of[-h,h]){let b=f(i),x=.042;for(let[g,q,v,z]of[[-x,0,-1,0],[x,0,1,0],[0,x,0,1]])for(let E=-.7;E<u+.06;E+=a*.72)for(let L=-1;L<=1;L+=.34){let m=1-.3*(E+.7)/1.5;n.push([i+(g||L*x)*m,E,t+(q||L*x)*m,1.2,l*Math.min(1,.16+h0(v,.1,z)*.95),0,b])}}}for(let t of[-h,h])for(let l of[u+.02,.46,.14,e-.12,-.45])for(let i of[0,.02,.04])I(n,[t,l+i,-o],[t,l+i,o],a*.8,1.25,i===.04?1:.45,0,f(t));for(let t=-1.42;t<=1.42;t+=a){for(let l=0;l<=8;l++){let i=l===0||l===8;n.push([t,e,(l/8-.5)*o*2.1,i?1.4:1,i?1:.26,0,f(t)])}for(let l of[.03,.06])n.push([t,e-l,o*1.05,1.1,l===.06?.8:.4,0,f(t)]);n.push([t,e+.055,o*1.05,1,.7,0,f(t)])}for(let t=-1.42;t<1.42;t+=.07)I(n,[t,e-.06,o*1.05],[t+.07,e-.005,o*1.05],a,1,.5,0,f(t));for(let t of[-1,1])Y(n,t*.128,e+.005,.06,.42,t<0?-.2:Math.PI+.2,$({w:.6,f:-t,...t<0?{bd:d(1)}:{be:d(-1)}}),850/r,{k:t<0?0:1,m:1.3,t:1.02});let M=S(9);for(let t=0;t<26;t++){let l=-.75+t*.062,i=-.72-.02*Math.sin(t);for(let b=0;b<88/r;b++){let x=(M()*2-1)*1.5,g=Math.sin(x*16+t*1.7)*.5+.5,q=Math.exp(-((x*1.6)**2));n.push([x,i+.012*g,l,.95+g*.5,(.08+.34*g*g+.34*q*g)*C(1.4,.7,Math.abs(x)),q*g>.55&&M()<.5?1:0,2])}}let c=(t,l,i,b)=>-.7+l*(.55+.45*Math.sin(t*i+b))*C(.35,1.4,Math.abs(t));for(let t=-1.55;t<1.55;t+=.012*r){let l=c(t,.52,2.6,.6);for(let i=l;i>-.7;i-=.034)n.push([t,i,-.95,i===l?1.2:.9,(i===l?.55:.15)*C(1.5,1,Math.abs(t)),0,2])}return n}function g0(r){let n=[],a=S(3),h=Math.round(460/r),u=0;for(let o of[-1,1])for(let s=0;s<h;s++)for(let f of[0,.035])n.push([s/h,o*(1+f),0,1.45,f?.5:1,0,40]);for(let o=0;o<11;o++)for(let s=0;s<40/r;s++)for(let f of[-.02,0,.02])n.push([(o+s/(40/r)*.5)/11,f,0,1.5,.95,1,40]);for(let o=0;o<3e3/r;o++)n.push([a(),(a()*2-1)*.95,0,.95,.24,0,40]);for(let o=0;o<1700/r;o++){let s=a()<.5?-1:1;n.push([a(),s*(1.3+a()*a()*2.2),0,1,.16+a()*.2,0,40])}for(let o=0;o<13;o++)for(let s of[-1,1]){for(let f=0;f<11;f++)n.push([o/13,s*1.35,f/10*1.1,1.1,.5,0,40]);for(let f=0;f<5;f++)n.push([o/13,s*(1.35-f*.05),1.12,1.2,.8,f>2?1:0,40])}I(n,[-1.45,.3,-.02],[1.45,.3,-.02],.015*r,1.1,.55,0,0);for(let o=0;o<1500/r;o++){let s=a()*Math.PI,f=.36*Math.sqrt(a()),p=f*Math.sin(s),M=Math.sqrt(Math.max(0,1-(f/.36)**2));n.push([0+f*Math.cos(s),.31+p,-.05,1.2,.3+.6*(1-M*.6)*(p/.36+.25),1,0])}for(let o=0;o<(r>1?2:8);o++){let s=.4+o*.055,f=Math.round(230*s/r);for(let p=0;p<=f;p++){let M=p/f*Math.PI;n.push([0+s*Math.cos(M),.31+s*Math.sin(M),-.05,1.15,.72*Math.pow(1-o/8,1.3),o<2?1:0,0])}}let e=(o,s,f,p)=>.31+s*Math.abs(Math.sin(o*f+p))*(.55+.45*Math.sin(o*3.1+p))*C(.42,.8,Math.abs(o));for(let[o,s,f,p]of[[.3,4.2,1,1],[.2,6.1,2.4,.6]])for(let M=-1.45;M<1.45;M+=.011*r){let c=e(M,o,s,f);if(c>.33)for(let t=c;t>.31;t-=.03)n.push([M,t,-.04,t===c?1.25:.9,(t===c?.85:.1+.25*(t-.31)/o)*p,0,0])}for(let o=n.length;o--;){let s=n[o];if(s[6]!==40){if(Math.abs(s[0])>.96){n.splice(o,1);continue}s[4]*=C(.96,.66,Math.abs(s[0]))}}return Y(n,-.12,-.5,.1,.6,Math.PI/2-.12,$({bd:F([.008,.775,.118],[-.05,.715,.245],[-.062,.79,.36],[-.05,.808,.425])}),4300/r,{m:1.08,t:1.02,golas:V}),Y(n,.12,-.5,.1,.575,Math.PI/2-.12,$({f:-1}),4300/r,{m:1.08,t:1.02,golas:V}),n}function w0(r){let n=[],a=.0165*r,h=S(7),u=(o,s,f,p=0)=>[f*o*1.12,-(s*.72-.13*Math.sin(o*Math.PI)+.1*o+p*.014),.34*Math.sin(o*Math.PI*.8)-.12*o-s*.2-p*.03],e=(o,s,f,p=0)=>n.push([...o,s,f,p,0]);for(let o of[-1,1]){for(let s=0;s<6;s++)for(let f=-1;f<=1;f+=a*1.25*(s?1.5:1))e(u(1+s*.012,f,o,s),s?1:1.5,s?.4:1);for(let s of[-1,1])for(let f=0;f<(s>0?6:1);f++)for(let p=0;p<=1;p+=a/1.12*(f?1.5:1))e(u(p,s,o,f),f?1:1.5,f?.4:1);for(let s=0;s<13;s++){let f=-.72+s*1.5/13,p=s===12;for(let c=.09;c<.93;c+=a)e(u(c,f,o),.95,p?.9:.28),p&&e(u(c,f+.04,o),1.2,1);let M=.28+h()*.2;if(!p){for(let c=.1;c<M;c+=a*.6)for(let t of[0,.022])e(u(c,f-.05-t,o),1.4,.75);for(let[c,t]of[[.7,.05+h()*.07],[.9,.04+h()*.07]])for(let l=c-t;l<c;l+=a*.6)for(let i of[0,.022])e(u(l,f-.05-i,o),1.5,1,o>0&&c===.9&&s%4===1?1:0)}}for(let s of[.54,.75])for(let f=-.86;f<.8;f+=a*1.2)e(u(s,f,o),1,.45)}for(let o=-1;o<=1;o+=a*.8)for(let s=0;s<3;s++)e(u(0,o,1,s*2),1.35,.9);return n}function q0(r){let n=[],a=Math.round(104/r),h=Math.round(26/r);for(let[M,c]of[[-.54,.5],[.54,-.5]])for(let t=0;t<a;t++)for(let l=0;l<h;l++){let i=t/a*A,b=(l+t%2*.5)/h*A,x=.32+.1*Math.cos(b);n.push([M+x*Math.cos(i),c+x*Math.sin(i),.15*Math.sin(b),1.25,.8,0,0])}let u=[.6,.95],e=[-.6,-.95],o=Math.hypot(1.2,1.9),s=1.9/o,f=-1.2/o,p=Math.round(o/.017/r);for(let M=0;M<=p;M++)for(let c=0;c<h;c++){let t=M/p,l=(c+M%2*.5)/h*A,i=.085;n.push([u[0]+(e[0]-u[0])*t+s*i*Math.cos(l),u[1]+(e[1]-u[1])*t+f*i*Math.cos(l),i*1.5*Math.sin(l),1.25,.8,1,0])}return n}function v0(r){let n=[],e=Math.round(150/r),o=Math.round(17/r),s=.088*r,f=(M,c,t,l,i,b=0)=>n.push([M,c,t,l,i,b,0]);for(let M=0;M<e;M++)for(let c=0;c<o;c++){let t=M/e*A,l=(c+M%2*.5)/o*A,i=.64+.05*Math.cos(l);f(-.16+i*Math.cos(t),.16+i*Math.sin(t),.12+.075*Math.sin(l),1.35,.95)}let p=Math.SQRT1_2;for(let M=.64+.06;M<.64+.74;M+=.017*r)for(let c=0;c<o+4;c++){let t=c/(o+4)*A,l=M<.64+.16?.05:.085;f(-.16+M*p+l*Math.cos(t)*p,.16-M*p+l*Math.cos(t)*p,.12+l*1.3*Math.sin(t),1.35,.95)}for(let M=-1.25;M<=1.25;M+=s)for(let c=-1;c<=1.02;c+=s)Math.hypot(M- -.16,c-.16)>.64+.09&&!(M- -.16>.3&&Math.abs(M- -.16+c-.16)<.16)&&f(M,c,-.12,1.05,.42*C(1.35,.75,Math.hypot(M,c)));for(let M=-4;M<=4;M++)for(let c=-4;c<=4;c++){let t=M*.15,l=c*.15,i=Math.hypot(t,l);if(!(i>.64-.1||Math.abs(M)<2&&Math.abs(c)<2))for(let b=0;b<16;b++){let x=.027*Math.sqrt((b+.5)/16)*(1.2-i*.5);f(-.16+t+x*Math.cos(b*2.4),.16+l+x*Math.sin(b*2.4),.02,1.3,.55)}}return n}var J=[[0,.74,0,.2],[-.6,.02,.16,.15],[.6,.02,-.16,.15],[-.92,-.7,-.1,.115],[-.3,-.7,.3,.115],[.3,-.7,-.3,.115],[.92,-.7,.1,.115]],P0=[[0,1],[0,2],[1,3],[1,4],[2,5],[2,6]];function R0(r){let n=[];J.forEach(([a,h,u,e],o)=>{let s=(o?o<3?620:420:0)/r;o&&M0(n,a,h+e*.62,u,e*.62,s*.6,1.25,.9);let f=e*1.12;if(o)for(let p=0;p<s*.8;p++){let M=(p+.5)/(s*.8),c=Math.sqrt(Math.max(0,1-M*M)),t=p*2.399963;n.push([a+f*c*Math.cos(t),h-e*.92+M*e*.86,u+f*.6*c*Math.sin(t),1.2,.78,0,0])}O(n,a,h-e*1.02,u,e*1.5,Math.round(330*e/r),1,.45)}),O(n,0,.74,0,.3,Math.round(120/r),1.2,.8),O(n,0,.74,0,.36,Math.round(130/r),1,.4);for(let[a,h]of P0){let u=J[a],e=J[h],o=u[1]-(a?u[3]*1.05:.24),s=e[1]+e[3]*1.35;for(let f=0;f<90/r;f++){let p=f/(90/r),M=p*p*(3-2*p);for(let c of[-.012,.012])n.push([u[0]+(e[0]-u[0])*M+c,o+(s-o)*p,u[2]+(e[2]-u[2])*M,1.25,.95,1,0])}}return n}function t0(r,n,a){let h=n0(r*3.4,.35).map(e=>(e[4]*=.7,e)),u=S(21);for(let e=0;e<n;e++)for(let o=0;o<6200/n/r;o++){let s=o%6;h.push([u(),s/6*A+(u()-.5)*.5,a*(.55+.45*Math.sqrt(u())),1+u()*.5,.35+u()*.5,u()<.3?1:0,20+e])}return h}var A0=[i0,n0,x0,y0,g0,w0,q0,v0,R0,r=>t0(r,5,1),r=>t0(r,4,1)],o0=7,K=new Map;function E0(r){if(!K.has(r)){let n=S(31),a=Uint32Array.from({length:r},(h,u)=>u);for(let h=r-1;h>0;h--){let u=Math.floor(n()*(h+1)),e=a[h];a[h]=a[u],a[u]=e}K.set(r,a)}return K.get(r)}function c0(r,n,a){let h=S(11),u=A0[r](a).map(s=>[s[0]*(r===1||r>8?1/1:1)+h()*.35,s]).sort((s,f)=>s[0]-f[0]).map(s=>s[1]),e=new Float32Array(n*o0),o=E0(n);for(let s=0;s<n;s++){let f=s*u.length/n,p=Math.floor(f),M=s&&p===Math.floor((s-1)*u.length/n),c=u[p],t=o[s]*o0;e.set(c,t),M&&(e[t+4]=0)}return{o:e,n:u.length}}onmessage=({data:[r,n,a]})=>{for(let h of r){let{o:u}=c0(h,n,a);postMessage([h,u],[u.buffer])}};})();
`;var Ti=document.documentElement,He=i=>document.querySelector(i),rr=i=>[...document.querySelectorAll(i)],Fe=G,Qe=matchMedia("(prefers-reduced-motion:reduce)").matches;Qe&&Ti.classList.add("parado");var pe=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),Ee=(i,t,e)=>i+(t-i)*e,We=i=>(i=pe(i),i*i*(3-2*i));addEventListener("scroll",()=>Ti.classList.toggle("rolou",scrollY>(innerWidth>860?40:16)),{passive:!0});Ti.classList.toggle("rolou",scrollY>(innerWidth>860?40:16));rr(".btn").forEach(i=>{let t=e=>{let n=i.getBoundingClientRect();i.style.setProperty("--mx",e.clientX-n.left+"px"),i.style.setProperty("--my",e.clientY-n.top+"px"),i.style.setProperty("--r",Math.hypot(n.width,n.height)*2.1+"px")};i.addEventListener("pointerenter",t),i.addEventListener("pointerleave",t)});var Hu=rr(".area"),Wp=rr(".linha-tempo li"),Nc=rr(".quem span"),ni={areaMouse:-1,pub:-1},Xp=(i,t)=>i.forEach((e,n)=>{e.addEventListener("pointerenter",s=>s.pointerType==="mouse"&&t(n)),e.addEventListener("pointerleave",s=>s.pointerType==="mouse"&&t(-1)),e.addEventListener("pointerdown",s=>s.pointerType!=="mouse"&&t(n))});Xp(Hu,i=>ni.areaMouse=i);Xp(Nc,i=>ni.pub=i);addEventListener("scroll",()=>{matchMedia("(hover:none)").matches&&(ni.areaMouse=ni.pub=-1)},{passive:!0});var qp=(i,t,e)=>i.forEach((n,s)=>n.classList.toggle(e,s===t)),Gu=()=>new Promise(i=>setTimeout(i));async function Ev(){let i=He("#palco"),t=new Sc({canvas:i,antialias:!0,alpha:!1,powerPreference:"high-performance"}),e=new oe("#141414");t.toneMapping=Ba,t.toneMappingExposure=1.02,t.info.autoReset=!1;let n=new us,s=150,r=new Zn(30,1,20,1100);r.position.z=s/2/Math.tan(Math.PI/12),n.environment=Ap(t),await Gu();let a=Rp(),o=a.grupo,l=Cp(),c=Vp(72),h=Gp(t);n.add(o,l.g,c.m),n.add(l.vaga);let f=new Di({colorWrite:!1,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:2});a.pecas.forEach(C=>{let tt=new Ze(C.corpo.geometry,f);tt.layers.set(ys),C.g.add(tt)});let u=new Na(16773600,1.5);u.position.set(-50,100,110),u.layers.enable(ys),n.add(u);let d=new Ze(new vi(1,1),new Je({depthWrite:!1,depthTest:!1,uniforms:{f:{value:1},a:{value:0}},vertexShader:"varying vec2 v;void main(){v=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;uniform float f,a;float r(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}void main(){float d=length(v*vec2(1.,1.15))*2.;float l=pow(max(0.,1.-d),2.4)*.15;float h=pow(max(0.,1.-length((v-vec2(.035,-.03))*vec2(1.9,1.75))*2.),1.7)*.25*a*f;l*=f;l+=(r(gl_FragCoord.xy)-.5)*.013*step(.003,l);gl_FragColor=vec4(mix(vec3(20./255.),vec3(.95,.89,.82),l)+vec3(1.,.3,.07)*h*(1.+(r(gl_FragCoord.yx)-.5)*.1),1.);}"}));d.renderOrder=-20,d.position.z=-110,n.add(d);let p=1324/1024,_=13,g=He(".foto img"),m={t:{value:null},s:{value:0},o:{value:1},uB:{value:0},uJ:{value:Array.from({length:_},()=>new Tt(9,9))},uT:{value:0},uA:{value:100},uE:{value:1},uC:{value:new Fe},uBr:{value:0},uV:{value:1}},b="varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",E="uniform float s,o,uB;float ha(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}float borda(vec2 p,float h){float y=-.462+.42*p.x*p.x+(h-.5)*.05;return uB*smoothstep(y+.03,y-.03,p.y);}",v=`varying vec2 v;uniform sampler2D t;${E}float som(vec2 p){vec2 g=p*vec2(280.),c=floor(g);float h=ha(c),d=borda(p,h);float r=.82-d*(.55+h*.9);return smoothstep(.1,-.1,length(g-c-.5)-r)*step(d,.995);}`,R=new vi(1,1),T=new oi,x=new Ze(R,new Je({uniforms:m,transparent:!0,depthWrite:!1,vertexShader:b,fragmentShader:v+`uniform vec2 uJ[${_}];uniform float uBr;float dj(vec2 p){float d=9.;for(int i=0;i<${_-1};i++){vec2 a=uJ[i],b=uJ[i+1]-a,q=p-a;d=min(d,length(q-b*clamp(dot(q,b)/dot(b,b),0.,1.)));}return d;}
    void main(){vec4 c=texture2D(t,v);vec2 p=(v-.5)*vec2(${p.toFixed(5)},1.);if(c.a<.004)discard;float m=smoothstep(.335,.27,v.y),lu=dot(c.rgb,vec3(.3,.59,.11)),claro=smoothstep(.3,.55,lu),pano=smoothstep(.0,.08,c.b-c.r)*(1.-claro),camisa=claro*smoothstep(.16,.05,c.r-c.b);
    m*=max(pano,camisa*.6);if(m>0.){float d=dj(p),e=dj(p+vec2(-.012,.04));c.rgb*=1.-.62*m*uBr*smoothstep(.115,.015,e);float l=dot(c.rgb,vec3(.3,.59,.11));c.rgb+=vec3(1.,.27,.07)*(.05+l*.75)*m*mix(1.,.1,claro)*uBr*(.9*exp(-d*d*150.)+.5*exp(-d*9.));}
    float bo=max(0.,c.a-texture2D(t,v+vec2(.003,.007)).a)*smoothstep(.36,.3,v.y)*smoothstep(.56,.66,v.x);c.rgb+=vec3(1.,.36,.12)*bo*.6*uBr*pano;gl_FragColor=vec4(c.rgb,c.a*som(p)*o);}`})),S=new Ze(R,new Je({uniforms:m,colorWrite:!1,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:4,vertexShader:b,fragmentShader:v+`void main(){vec2 p=(v-.5)*vec2(${p.toFixed(5)},1.);if(texture2D(t,v).a*som(p)<.6)discard;gl_FragColor=vec4(0.);}`}));x.renderOrder=3,S.renderOrder=-10,S.layers.enable(ys),T.add(x,S),T.visible=!1,n.add(T);let D=null,P=C=>{let vt=document.createElement("canvas");vt.width=331,vt.height=256;let St=vt.getContext("2d",{willReadFrequently:!0});St.drawImage(C,0,0,331,256);let qt=St.getImageData(0,0,331,256).data,Wt=fi(19),ve=innerWidth<=860?6e3:12e3,xe=new Float32Array(ve*3),Qt=new Float32Array(ve*3),qe=new Float32Array(ve*4),Ge=new Float32Array(ve*2),ue=0,$e=0,un=(en,mn)=>en<0||en>=331||mn<0?0:qt[(Math.min(255,mn)*331+en)*4+3];for(;ue<ve&&$e++<3e6;){let en=Math.floor(Wt()*331),mn=Math.floor(Wt()*256),ii=(mn*331+en)*4;if(qt[ii+3]<200)continue;let Ce=0,wn=0;for(let Xe=0;Xe<8;Xe++){let ns=Math.cos(Xe*.7854),Es=Math.sin(Xe*.7854);un(Math.round(en+ns*8),Math.round(mn+Es*8))<90&&(Ce+=ns,wn-=Es)}let si=Ce||wn;if(!si&&!(mn>256*.74&&Wt()<.16))continue;let An=Math.hypot(Ce,wn)||1;Ge[ue*2]=Ce/An,Ge[ue*2+1]=si?wn/An:.4,xe[ue*3]=((en+Wt())/331-.5)*p,xe[ue*3+1]=.5-(mn+Wt())/256;for(let Xe=0;Xe<3;Xe++)Qt[ue*3+Xe]=Math.min(1,qt[ii+Xe]/255*1.5+.1);for(let Xe=0;Xe<4;Xe++)qe[ue*4+Xe]=Wt();ue++}let Ve=new sn;Ve.setAttribute("position",new bn(xe,3)),Ve.setAttribute("cor",new bn(Qt,3)),Ve.setAttribute("r",new bn(qe,4)),Ve.setAttribute("sai",new bn(Ge,2)),D=new Lr(Ve,new Je({uniforms:m,transparent:!0,depthWrite:!1,depthTest:!1,vertexShader:`attribute vec3 cor;attribute vec4 r;attribute vec2 sai;varying vec4 k;varying float z;uniform float uT,uA,uE,uV;uniform vec3 uC;${E}
      void main(){vec2 p=position.xy;float l=clamp((s*1.12-r.x*.3-.01)/(.42+.4*r.w),0.,1.),a=smoothstep(0.,.06,l)*pow(1.-l,1.2);float e=1.-(1.-l)*(1.-l);vec3 q=vec3(p,.02);
      q.xy+=sai*e*(.05+.34*r.y*r.y+.1*r.z);q.x+=e*uV*(.3*r.y)+.05*e*sin(p.y*9.+uT*.7+r.z*4.);q.y+=l*(.06+.42*r.z)+.05*e*sin(p.x*11.-uT*.6+r.y*5.);q.z+=e*(.04+.4*r.w);
      float bd=uB*step(s,.02+.2*r.w)*smoothstep(.02,-.05,p.y-(-.462+.42*p.x*p.x)-.02);if(bd>0.&&l<=0.){float t=fract(uT*(.05+.05*r.y)+r.x);q=vec3(p.x+.02*sin(uT+r.z*30.),max(p.y,-.462+.42*p.x*p.x-.03)-t*.13*(.4+r.w),.03);a=max(a,bd*pow(1.-t,1.6)*smoothstep(0.,.1,t)*.9);}
      vec4 m=modelViewMatrix*vec4(uC+q*uA,1.);z=max((.7+1.1*r.z)*(1.+l*.6)*uE*${(75/Math.tan(Math.PI/12)).toFixed(3)}/-m.z,.6)+.6;k=vec4(mix(cor,vec3(1.,.5,.26),step(.72,r.w)*.75*smoothstep(0.,.2,l)),a);gl_PointSize=z;gl_Position=a<.01?vec4(2.,2.,2.,1.):projectionMatrix*m;}`,fragmentShader:"varying vec4 k;varying float z;void main(){float d=length(gl_PointCoord-.5)*z;gl_FragColor=vec4(k.rgb,k.a*clamp(z*.5-d+.2,0.,1.));}"})),D.frustumCulled=!1,D.renderOrder=5,n.add(D)},F=innerWidth<=860,q=F?11e3:26e3,I=F?420:900,Y=q-I,W=F?1.4:1,Q=fi(77),J=[],X=new Float32Array(q*3),O=new Float32Array(q*3),rt=new Float32Array(q*3),yt=new Float32Array(Y),Lt=new Float32Array(q),ne=new Float32Array(q),ot=new Float32Array(q),Et=new Float32Array(I*3),Ht=0,Zt=null;try{Zt=new Worker(URL.createObjectURL(new Blob([Hp],{type:"text/javascript"}))),Zt.onmessage=({data:[C,tt]})=>{J[C]||(J[C]=tt),++Ht===7&&(Zt.terminate(),Zt=null)},Zt.onerror=()=>{Zt=null},Zt.postMessage([[2,3,4,5,6,7,8],Y,W])}catch{Zt=null}let w=C=>J[C]||(J[C]=kp(C,Y,W).o);for(let C of[0,1,9])w(C),await Gu();{let C=J[1];for(let tt=0;tt<Y;tt++){let mt=tt*so,vt=1e9;a.pecas.forEach((St,qt)=>{let Wt=Math.hypot(C[mt]-St.centro.x,C[mt+1]-St.centro.y);Wt<vt&&(vt=Wt,C[mt+6]=qt)})}}{let C=Vu(Y);for(let tt=0;tt<Y;tt++)yt[C[tt]]=tt}for(let C=0;C<q;C++)Lt[C]=Q(),ne[C]=Q();for(let C=0;C<I;C++)Et[C*3]=Q()*2-1,Et[C*3+1]=Q(),Et[C*3+2]=Q();let U=new sn,L=new bn(X,3).setUsage(kr),k=new bn(rt,3).setUsage(kr);U.setAttribute("position",L),U.setAttribute("vis",k);let gt={uE:{value:1},uZ:{value:r.position.z}},xt=new Lr(U,new Je({uniforms:gt,transparent:!0,depthWrite:!1,vertexShader:"attribute vec3 vis;uniform float uE,uZ;varying float a,o,z;void main(){vec4 m=modelViewMatrix*vec4(position,1.);z=max(vis.x*uE*uZ/-m.z,.1)+.6;a=vis.y;o=vis.z;gl_PointSize=z;gl_Position=a<.012?vec4(2.,2.,2.,1.):projectionMatrix*m;}",fragmentShader:"varying float a,o,z;void main(){float d=length(gl_PointCoord-.5)*z,k=clamp(z*.5-d+.2,0.,1.)*min(a,1.);gl_FragColor=vec4(mix(vec3(.949,.933,.902),vec3(1.,.36,.13),o),k);}"}));xt.frustumCulled=!1,xt.renderOrder=4,n.add(xt);let j=new sn;j.setAttribute("position",new De(Ic,3));let et=new ga(j,new Ir({color:"#FF7A45",transparent:!0,opacity:0,blending:ps,depthWrite:!1,toneMapped:!1}));et.layers.enable(ys),et.frustumCulled=!1,o.add(et);let it=0,ht=1,ft=Y,_t=innerHeight,wt=1,H=1,V=1,$=!1,B=1,he=[],Vt=0,me=0,Mt=0,we=0,Kt=0,se=0,A=0,y=0,Z=0,at=0,dt=0,Ct=!0,Rt=0,ct="",ut=0,Pt={},Dt=0,N=0,lt=-9,bt=-1,At=1,Nt=0,Bt=0,ie=-1,pt={pontos:0,traco:0,luz:Qe?1:0,cai:Qe?1:0},zt={hero:He(".hero"),como:He("#como"),h2c:He("#como h2"),passos:rr(".passo"),areas:He("#areas"),trilho:He(".trilho"),tc:He(".trilho-como"),tt:He(".trilho-tempo"),pp:He(".passos"),ha:He("#areas h2"),la:He(".areas"),ul:He(".linha-tempo"),quem:He(".quem"),cab:He("header .wrap"),bt:He("header .btn"),sobre:He("#sobre"),par:He("#parceiro"),acoes:He(".parceiro .acoes"),h2p:He(".parceiro h2"),wp:He(".parceiro .wrap"),pp5:He(".parceiro p")},$t=0,Ot=0,ge=0,rn=.5,Wn=10.8,di=0,ar=-1,ro=-1,Yr=[0,0,0,0,0],ks=[0,0,0,0,0],Ei=document.createElement("div");Ei.style.cssText="position:absolute;top:0;width:0;height:100svh;visibility:hidden",document.body.append(Ei);let kn=(C,tt,mt=0)=>new Fe((C-wt/2)*V,(H/2-tt)*V,mt),dn=()=>wt*V,an=C=>C.getBoundingClientRect(),Vs=0,Ss=(C,tt,mt,vt,St=.94)=>{let qt=an(C).bottom,Wt=an(tt).top,ve=Math.max(60,Wt-qt)*V;return{y:kn(0,(qt+Wt)/2).y,s:Math.min(dn()*.5*St/mt,ve*.5*.92/vt),h:ve}},Ln={conversa:()=>$?{x:0,...Ss(zt.h2c,zt.pp,1.2,1),ry:.3,rx:.12}:{x:dn()*.215,y:0,s:45,ry:.34,rx:.13},ponte:()=>$?{x:0,...Ss(zt.h2c,zt.pp,1.44,1),ry:.38,rx:.13}:{x:dn()*.225,y:-1,s:41,ry:.42,rx:.14},estrada:()=>$?(C=>({x:0,...C,y:C.y-C.s*.1,ry:0,rx:0}))(Ss(zt.h2c,zt.pp,.84,.76)):{x:dn()*.23,y:1,s:55,ry:0,rx:0},area:()=>{if(!$)return{x:dn()*.165,y:5,s:35,ry:.12,rx:.06};let C=Ss(zt.ha,zt.la,[1.2,1.08,.98,1.12][Dt],[1,1.1,1,1.05][Dt],.9);return{x:[0,0,-2,0][Dt],...C,ry:.1,rx:.06}}},qn=new Fe,Uc=new Li,Zr=!1,Jr=null,pi=(C,tt=0,mt=0,vt=0,St=0)=>{let qt=C.fixo?0:Math.sin(at*.45)*.09+we*.22;return new Ue().makeRotationFromEuler(Uc.set(C.rx-Kt*.08,C.ry+qt+St,vt)).scale(qn.set(C.s,C.s*(C.sy||1),C.s)).setPosition(C.x+tt*C.s,C.y+mt*C.s,C.z||0)},Bi=(C,tt,mt,vt=0)=>new Fe(tt,mt,vt).applyMatrix4(pi(C)),ao=(C,tt,mt=0)=>{let vt=1/(1+7*C),St=(vt-.125)/.875;return[0,.3-.9*St+mt*vt,tt*(.66*St+.008)]},Fc=(C,tt,mt,vt=0)=>{let[St,qt,Wt]=ao(tt,mt,vt);return new Fe(C.x+(St+Wt)*C.s,C.y+qt*C.s,0)},M={x:0,y:0,z:0,h:100,rx:0,ry:0,rz:0,ex:0,volta:0,luz:1,fio:1,tr:0,ceu:0},z=()=>(o.updateMatrixWorld(!0),{p:new Fe(io.x,io.y,0).applyMatrix4(a.pecas[1].g.matrixWorld),l:Cc*o.scale.x,cheio:1,casa:1}),st=()=>{let C=an(g),tt=C.height*V,mt=C.top+scrollY;return{a:tt,c:kn(C.left+C.width/2,mt+C.height/2-scrollY*($?1:0))}},K=(C,tt,mt)=>{let vt=1-mt/r.position.z;return{x:C*vt,y:tt*vt,z:mt,e:vt}},nt={fig:1},Ut=()=>{let tt=kn(wt-Vs-28.2,39);return{x:tt.x,y:tt.y,h:60*V,ry:-.1,rx:-.02,volta:1,luz:1.7}},Jt=()=>{let C=Ss(zt.ha,zt.la,1,1);return{y:C.y,h:Math.min(C.h*.76,s*_t/H*.36)}},Ft=()=>({x:0,y:Ln.conversa().y,h:40,ry:.4}),kt=(C,tt,mt="")=>({j:()=>$?Ft():Ut(),fig:C,cubo:()=>$?tt():z(),fios:mt}),te=[{j(){let{a:C,c:tt}=st(),mt=K(tt.x+C*.034,tt.y+C*($?.012:.04),C*.17);return{x:mt.x,y:mt.y,z:mt.z,h:C*($?.985:.945)*mt.e,rx:-.03,ry:.2,ceu:1}},fig:0,cubo(){let C=z();return C.p.z+=9,C},fios:"abre"},kt(2,()=>{let C=Ln.conversa();return{p:Bi(C,0,-.2,.06),l:C.s*.11,giro:at*.5}}),kt(2,()=>{let C=Ln.conversa();return{p:Bi(C,0,-.2,.06),l:C.s*.11,giro:at*.5}}),kt(3,()=>{let C=Ln.ponte();return{p:Bi(C,Ee(-1.15,0,Nt),-.02,.1),l:C.s*.1,giro:C.ry}},"ponte"),kt(4,()=>{let C=Ln.estrada();return{p:new Fe(C.x,C.y+.165*C.s,6),l:C.s*.06,giro:.5+Math.sin(at*.8)*.12}}),{j:()=>{if($){let tt=Jt();return{x:-2,y:tt.y,h:tt.h,ry:.24,rx:-.04,tr:Pt.tr,ceu:.7}}let C=We(pe((_t*1.3-an(be).top)/(_t*.32),0,1));return{x:dn()*.215*C,y:-4,z:10,h:124-22*C,ry:.26,rx:-.04,tr:Pt.tr,ceu:.8}},fig:1,cubo(){return{p:new Fe($?-20:15,16,17).applyMatrix4(o.matrixWorld),l:$?5.5:13,giro:.8+Pt.tr*1.2}},fios:""},{j:()=>{if($){let C=Jt();return{x:-2,y:C.y,h:C.h*.9,ry:.08,rx:0,ex:1.1,tr:1,ceu:.5}}return{x:50,y:-1,z:0,h:84,ry:.05,rx:0,ex:1.5,tr:1,ceu:.6}},fig:1,cubo:()=>({p:$?new Fe(-20,14,24).applyMatrix4(o.matrixWorld):new Fe(14,8,34),l:$?6.5:14,giro:1.6+at*.5}),fios:""},...[0,1,2,3].map(C=>({j:()=>$?{x:0,y:Ln.area().y,h:58,ry:.06,rx:0,ex:1.1}:{x:dn()*.27,y:-5,h:96,ry:.1,rx:0,ex:1},fig:5+C,area:1,cubo:Be,fios:"area"})),...[0,1,2,3,4].map(C=>({j:()=>$?jt():{x:-dn()*.03,y:-5-Math.max(0,Math.min(_t,an(le).top-Math.min(_t*.24,220)))*V,h:82,ry:.2,rx:-.04,ex:1},fig:1,cubo(){if(C===4||Qe)return z();let tt=o.scale.x;return{p:new Fe(-15,-4,12).applyMatrix4(o.matrixWorld).add(new Fe(0,Math.sin(at)*.8,0)),l:Cc*tt*.9,giro:at*.3}},fios:""})),{j(){if($){let tt=an(zt.acoes).top,mt=tt-an(zt.quem).bottom;return{x:-2,y:kn(0,tt-mt*.47).y,h:Math.min(dn()*.84,mt*V*.84),ry:.16,rx:-.04,ceu:.9}}let C=kn(0,an(zt.wp).bottom-H/2).y;return{x:dn()*.25,y:-4+C,h:78,ry:.2,rx:-.04,ceu:.9}},fig:1,cubo:tn,fios:""}],le=He(".conta"),be=He("#areas .mono-rot");function jt(){let C=an(zt.ul).top+72,tt=an(zt.ul.firstElementChild).top-14,mt=Math.max(80,tt-C)*V;return{x:-3,y:kn(0,(C+tt)/2-2).y,h:Math.min(mt*.8,dn()*.86/.9,62),ry:.18,rx:-.03,ex:.95,ceu:.5}}let _e=.56;function tn(){let C=z();if(di>=5)return C;let tt=$?20:26,mt=Nc.map(an),vt=Math.min(4,Math.floor(di)),St=di-vt,qt=mt[0].right-tt*.62,Wt=$?wt-11:Math.max(an(zt.pp5).right,mt[0].right)+30,ve=wn=>wn<0?{x:Wt,y:Math.min(_t*($?.42:.5),mt[0].top-($?20:34))}:{x:qt,y:mt[wn].bottom-tt*.6},xe=ve(vt-1),Qt=pe(St/(vt<4?_e:.72)),qe=pe((St-(vt<4?_e:.72))/.26),Ge=Math.sin(qe*Math.PI),ue=tt*V,$e=10,un=vt<4?(vt+We(Qt))*-Math.PI/2:0,Ve=(wn,si)=>{let An=kn(wn,si),Xe=K(An.x,An.y,$e);return{p:new Fe(Xe.x,Xe.y,$e),l:ue*Xe.e}};if(vt<4){let wn=ve(vt),si=vt?Math.sin(Math.PI*Math.pow(Qt,.62))*tt*1.16:0,An=Ve(Ee(xe.x,wn.x,We(Qt))+si,xe.y+(wn.y-xe.y)*Qt*Qt-Ge*($?8:9));return vt===0&&St===0?(An.p.y+=Math.sin(at*1.6)*.5,$&&(An.l*=.72)):vt===0&&$&&(An.l*=Ee(.72,1,Qt)),{...An,giro:.35,rz:un}}let en=Ve(xe.x,xe.y),mn=We(Qt),ii=en.p.clone();ii.x=Ee(en.p.x,C.p.x,mn)+($?Math.sin(Math.PI*Math.pow(Qt,.62))*tt*V*.9*(1-Qt):0),ii.y=en.p.y+(C.p.y-en.p.y)*Qt*Qt+($?0:Math.sin(Qt*Math.PI)*17)+Ge*C.l*.3,ii.z=Ee(en.p.z,C.p.z,mn)+Math.sin(Qt*Math.PI)*($?6:16);let Ce=We(pe((Qt-.5)/.5));return{p:ii,l:Ee(en.l,C.l,We(pe((Qt-.25)/.75))),giro:.35,casa:Ce*.999}}let Oe=[[.88,-.5,.16,.15],[-.54,.5,0,.3],[-.16,.16,.12,.28],[0,.74,0,.28]];function Be(){let C=Ln.area(),tt=Oe[Dt];return{p:Bi(C,tt[0],tt[1],tt[2]),l:C.s*tt[3]*($?.8:1),giro:Dt===0?.3:at*.5,vivo:1}}function yn(){wt=Ti.clientWidth,H=i.clientHeight,$=innerWidth<=860,V=s/H,t.setPixelRatio(B=Math.min(devicePixelRatio||1,$?1.8:1.5)*ht),t.setSize(wt,H,!1),r.aspect=wt/H,r.updateProjectionMatrix(),h.tamanho(Math.round(wt*B),Math.round(H*B)),gt.uE.value=B*($?.95:Math.max(.9,H/900))*1.3,c.U.uTela.value.set(wt*B,H*B),c.U.uLarg.value=B,_t=$&&Ei.offsetHeight||innerHeight;let C=_t,tt=ue=>an(ue).top+scrollY,mt=ue=>an(ue).height,vt=ue=>tt(ue)+mt(ue)/2-C/2,St=tt(zt.trilho),qt=mt(zt.trilho)-C,Wt=tt(zt.tc),ve=mt(zt.tc)-C,xe=tt(zt.tt),Qt=mt(zt.tt)-C;Vs=parseFloat(getComputedStyle(zt.cab).paddingRight);{let ue=an(zt.wp).top,$e=mn=>an(mn).top-ue,un=an(He(".parceiro .btn-laranja")).bottom-ue,Ve=$?84:0;Ot=($?[Ve-$e(zt.h2p),Ve-2-$e(zt.pp5),Ve+6-$e(zt.quem)]:[Math.min(0,C-mt(zt.wp))]).find(mn=>mn+un<=C-14)??C-14-un,zt.wp.style.top=Ot+"px"}let qe=Qt/5.1;it=Wt,$t=tt(zt.par)-Ot,ge=mt(zt.par)-mt(zt.wp);let Ge=[[-1,C*.03],[Wt-C*.24,Wt-C*.08],[Wt-C*.03,Wt+ve*.28],[Wt+ve*.38,Wt+ve*.64],[Wt+ve*.75,Wt+ve],...$?[[St-C*.06,St+C*.12],[St+C*.22,St+C*.27]]:[[St-C*1.08,St-C*.74],[St-C*.5,St-C*.42]],...[0,1,2,3].map(ue=>{let $e=$?St+C*.4:St,un=$?qt-C*.4:qt;return[$e+un*ue/4+(ue?un*.03:0),$e+un*(ue+1)/4-un*.03]}),...Wp.map((ue,$e)=>[xe+qe*(.95*$e+1),xe+qe*(.95*$e+1.3)]),[$t-C*($?.12:.22),1e9]];for(let ue=1;ue<Ge.length;ue++)Ge[ue][0]=Math.max(Ge[ue][0],Ge[ue-1][1]+C*.05),Ge[ue][1]=Math.max(Ge[ue][1],Ge[ue][0]);he=Ge,rn=pe(Xt(tt(le)-C*.42)-10,.15,.95),Wn=Xt(xe+qe*.3)}let Xt=C=>{for(let tt=0;tt<he.length;tt++)if(C<=he[tt][1])return C>=he[tt][0]?tt:tt-1+pe((C-he[tt-1][1])/(he[tt][0]-he[tt-1][1]));return he.length-1},vn=C=>pe((scrollY-he[C][0])/(he[C][1]-he[C][0])),Ie=[[4,15,6],[8,4,-4],[5,-9,5],[-13,-12,0]],ts=[[.16,.3],[-.1,-.3],[.1,.25],[-.12,.3]],pn=[0,0,0,0],bs=[0,0,0,0],zi=[],es=(C,tt,mt,vt=0)=>[C,new Fe(Ee(C.x,tt.x,mt),C.y,C.z+vt),new Fe(Ee(tt.x,C.x,mt),tt.y,tt.z+vt),tt],Re=C=>a.pecas[C].centro.clone().applyMatrix4(a.pecas[C].g.matrixWorld),En=(C,tt,mt,vt)=>{let St=tt/mt*6.283,qt=new Fe(0,Math.cos(St)*vt,Math.sin(St)*vt);return[C[0],C[1].clone().add(qt),C[2].clone().add(qt),C[3]]},Kn={abre(C){let tt=C[0],mt=C[1],vt=$?12:24,St=a.pecas;for(let qt=0;qt<vt;qt++){let Wt=(qt+.5)/vt,ve=[-.74,-.247,.247,.74][qt%4],xe=new Fe(ve,Ee(.3,-.7,Wt),.3).applyMatrix4(tt),Qt=new Fe(Ee(34,14,Wt),Ee(32,-26,Wt),-2).applyMatrix4(o.matrixWorld),qe=(r.position.z+7)/(r.position.z-Qt.z),Ge=Pc[qt%5],ue=new Fe(Ge[0],Ge[1]-Ge[3]*(qt*.37%.8),Ge[2]).applyMatrix4(mt),$e=(qt%5?.34:.8)*(1-pe(m.s.value*5));Qt.set(Qt.x*qe,Qt.y*qe,-7),c.poe(xe,new Fe(Ee(xe.x,Qt.x,.5),xe.y,xe.z),new Fe(Ee(Qt.x,xe.x,.45),Qt.y,Qt.z),Qt,$e,qt*.618%1),c.poe(Qt,new Fe(Ee(Qt.x,ue.x,.45),Qt.y,Qt.z),new Fe(Ee(ue.x,Qt.x,.5),ue.y,ue.z),ue,$e,1+qt*.618%1)}},conversa(){let C=Ln.conversa();for(let tt=0;tt<9;tt++){let mt=(tt-4)/4,vt=Bi(C,-.7,.02+mt*.05),St=new Fe(16-tt*1.6,26-tt*7,0).applyMatrix4(o.matrixWorld),qt=C.s*(.34+mt*.26);c.poe(vt,vt.clone().add(new Fe(C.s*.3,qt,0)),St.clone().add(new Fe(-C.s*.35,qt*.7,0)),St,tt%3===1?.9:.4,tt*.618%1)}},ponte(C,tt){let mt=Ln.ponte();for(let vt=0;vt<7;vt++){let St=(vt/6-.5)*.26,qt=Bi(mt,-1.36,-.18,St),Wt=Bi(mt,1.36,-.18,St);c.poe(qt,qt.clone().lerp(Wt,.33),qt.clone().lerp(Wt,.66),Wt,(vt%3?.35:.9)*(1-At),vt*.618%1)}},area(){if($)return;let C=Ln.area(),tt=an(Hu[Dt]),mt=kn(tt.right,tt.bottom-.5),vt=Oe[Dt],St=Bi(C,vt[0],vt[1],vt[2]),qt=Re(Dt);for(let Wt=0;Wt<9;Wt++){let ve=(Wt-4)/4,xe=Dt===3?46:0,Qt=St.clone().add(new Fe(0,ve*C.s*vt[3]*.4,0));c.poe(...es(mt,Qt,.55),Wt%4?.34:.95,Wt*.618%1),Wt<5&&c.poe(Qt,new Fe(Ee(Qt.x,qt.x,.5)+xe,Qt.y,Qt.z+12),new Fe(Ee(qt.x,Qt.x,.4)+xe,qt.y+ve*8,qt.z),qt.clone().add(new Fe(0,ve*6,0)),Wt%4?.28:.8,1+Wt*.618%1)}}};Kn[""]=()=>{};function ze(C,tt){if(C===0){let{a:mt,c:vt}=st(),St=$?dn()*.128:dn()*.074,qt=vt.y-mt*.235+St*.85+($?0:scrollY*V);return[pi({x:$?-dn()*.365:vt.x-mt*.52,y:qt,z:-20,s:St,ry:.42,rx:.1}),pi({x:$?dn()*.4:dn()*.428,y:qt+St*($?.3:.18),z:-20,s:St*($?.78:.6),sy:1.5,ry:-.4,rx:.16}),pi({x:vt.x,y:vt.y,z:1,s:mt/2,ry:0,rx:0,fixo:1})]}if(C===1)return a.pecas.map(mt=>mt.g.matrixWorld);if(C>8)return[o.matrixWorld];if(C===2)return[pi(Ln.conversa())];if(C===4)return[pi({...Ln.estrada(),fixo:1})];if(C===3){let mt=Ln.ponte(),vt=At*.3;return[pi(mt,-vt,-vt*.1,vt*.42),pi(mt,vt,-vt*.1,-vt*.42),pi(mt)]}return[pi(Ln.area(),0,0,0,C===6?.25:C===8?at*0:0)]}let on=0,ye=new Float32Array(8),oo=[...document.querySelectorAll(".fala>.mono-rot,.fala h1,.fala .lead,.fala .btn,.legenda,#como .mono-rot,#como h2,.passo h3,.passo p,#areas .mono-rot,#areas h2,.area h3,.area p,.conta>*,.linha-tempo li,#parceiro .mono-rot,#parceiro h2,#parceiro p,.quem span,.acoes .btn")].map(C=>{let tt=document.createRange();return tt.selectNodeContents(C),{e:C,g:tt}}),Gs=[];function Yp(){Gs=[];for(let{e:C,g:tt}of oo){let mt=tt.getBoundingClientRect();if(mt.bottom<0||mt.top>H||!mt.width||$&&C.parentNode.classList.contains("area")&&!C.parentNode.classList.contains("acesa"))continue;let vt=kn(mt.left,mt.top),St=kn(mt.right,mt.bottom);Gs.push(vt.x,St.x,St.y,vt.y)}}let Zp=(C,tt,mt)=>{let vt=r.position.z/(r.position.z-mt);C*=vt,tt*=vt;let St=1;for(let qt=0;qt<Gs.length;qt+=4){let Wt=Math.max(Gs[qt]-C,C-Gs[qt+1],0),ve=Math.max(Gs[qt+2]-tt,tt-Gs[qt+3],0),xe=Math.hypot(Wt,ve)-2;if(xe<=0)return 0;xe<9*St&&(St=xe/9)}return St*St*(3-2*St)};function Jp(C,tt,mt,vt,St){pt.pontos>0&&(vt=St=nt);let qt=vt.fig!==St.fig,Wt=vt.area&&St.area,ve=Wt?5+N:vt.fig,xe=Wt||St.area?5+Dt:St.fig,Qt=vt.area&&!Wt?5+Dt:ve,qe=w(Qt),Ge=w(xe),ue=ze(Qt,vt).map(Pe=>Pe.elements),$e=ze(xe,St).map(Pe=>Pe.elements),un=at-lt,Ve=Ln.estrada(),en=Ve.s,mn=o.position.x,ii=o.position.y,Ce=dn(),wn=$?15:17,si=ni.puxa||0,An=ie>=0?at-ie:9,Xe=An<1.1?An*95:-1,ns=(Pe,re,gn,Rn,xn,Mn)=>{let _n=!1,is=0,On,Dn,Qn,ti,It,Yt,nn=xn*so,ln=Pe[nn+6],fe=Pe[nn],Le=Pe[nn+1],ke=Pe[nn+2];if(ti=Pe[nn+3],It=Pe[nn+4],Yt=Pe[nn+5],ln===40){let de=((fe-at*.028)%1+1)%1;de>ot[Rn]+.5&&(_n=!0),ot[Rn]=de;let Te=ao(de,Le,ke*.2);On=Ve.x+(Te[0]+Te[2])*en,Dn=Ve.y+Te[1]*en,Qn=0;{let Ke=(On-Ve.x)/en,Nn=(Dn-Ve.y)/en;Nn>-.53&&Nn<.1&&Math.abs(Ke)<(Nn>-.03?.162:.235)&&(It=0),It*=pe((.94-Math.abs(Ke))*4)}It*=Math.min(1,de*14)*(1-de*.45),ti*=1.25-de*.6}else if(ln>=20){let de=ln-20,Te=zi[de];if(!Te)It=0,On=mn,Dn=ii,Qn=0;else{let Ke=(fe+at*(.1+.05*Mn))%1;Ke<ot[Rn]-.5&&(_n=!0),ot[Rn]=Ke;let Nn=1-Ke,wi=Nn*Nn*Nn,Xn=3*Nn*Nn*Ke,Un=3*Nn*Ke*Ke,mi=Ke*Ke*Ke,ki=Math.sin(Ke*Math.PI),Hs=Te.on,jr=ke*(Hs?5.4:3)*Math.pow(ki,.7)*Te.la,tf=Le+Ke*7+at*.5;On=wi*Te[0].x+Xn*Te[1].x+Un*Te[2].x+mi*Te[3].x,Dn=wi*Te[0].y+Xn*Te[1].y+Un*Te[2].y+mi*Te[3].y+Math.cos(tf)*jr,Qn=wi*Te[0].z+Xn*Te[1].z+Un*Te[2].z+mi*Te[3].z+Math.sin(tf)*jr,It*=Math.min(1,ki*3)*Te.br,is=160}}else{let de=re[ln]||re[0];if(On=de[0]*fe+de[4]*Le+de[8]*ke+de[12],Dn=de[1]*fe+de[5]*Le+de[9]*ke+de[13],Qn=de[2]*fe+de[6]*Le+de[10]*ke+de[14],gn>=5&&gn<9&&(It*=.5+.5*pe(Qn/30*.5+.75)),gn===1||gn>8){let Te=Math.sin(fe*.09+Le*.07-at*1.5);It*=.55+.45*Te}}ye[0]=On,ye[1]=Dn,ye[2]=Qn,ye[3]=ti,ye[4]=It,ye[5]=Yt,ye[6]=is,ye[7]=_n?1:0};(qt||tt===15)&&Yp();let Es=vt.fig===4&&Math.abs(Ve.y-on)<60?Ve.y-on:0;on=Ve.y;let lr=vt.fig>1&&vt.fig<5&&St.fig>1&&St.fig<5&&qt,jn=Ve.x;for(let Pe=0;Pe<I+ft;Pe++){let re=Pe*3,gn=Lt[Pe],Rn=ne[Pe],xn,Mn,_n,is,On,Dn,Qn=!1,ti=34+58*Rn;if(Pe<I){let fe=Et[re+2],Le=-90+fe*150;xn=Et[re]*Ce*(.62-fe*.1)+Math.sin(at*.13+gn*30)*5,Mn=(Et[re+1]*200+scrollY*V*(.12+fe*.3)+at*(.5+gn))%200-100,_n=T.visible?Math.min(Le,-8):Le;let ke=Math.sin(at*(.4+Rn)+gn*40)*.5+.5;X[re]=xn,X[re+1]=Mn,X[re+2]=_n;let de=fe>.95&&!$&&xn>Ce*.1;rt[re]=de?3+gn*3:$?.75+fe*.5:.9+fe*.8,rt[re+1]=(de?.06:.07+.28*ke*fe)*pt.luz*($?.5:xn<0?.4:1),rt[re+2]=gn<.14?1:0;continue}let It=Pe-I,Yt;if(!qt&&!Wt?Yt=2:lr?Yt=3:Wt?Yt=un>gn*.22?2:0:tt===10?Yt=mt<.2+.5*gn?0:2:Yt=mt<.14+.26*gn?0:mt<.52+.3*gn?1:2,Yt===1){let fe=(yt[It]/Y+at*.035+1)%1,Le=fe*2-1,ke=yt[It]%9/8-.5;xn=Le*Ce*.62;let de=9+5*Math.sin(fe*9+at*.5),Te=fe*8.5+at*.8,Ke=Math.exp(-(((xn-mn)/46)**2));Mn=Ee(Math.sin(fe*6.2+at*.45)*21+Math.sin(fe*13-at*.3)*5,ii,Ke*.8)+ke*de*2*Math.cos(Te),_n=(T.visible?-34:14)+ke*de*2.6*Math.sin(Te)+Ke*16,is=1.15+Rn*.4,On=(.35+.5*Math.abs(Math.cos(Te*.5)))*($?.5:.9),Dn=yt[It]%9===4?1:0,fe<ot[Pe]-.5&&(Qn=!0),ot[Pe]=fe,ti*=.55}else if(Yt===3){ns(qe,ue,Qt,Pe,It,Rn);let fe=ye[0],Le=ye[1],ke=ye[2],de=ye[3],Te=ye[4],Ke=ye[5],Nn=ye[7];ns(Ge,$e,xe,Pe,It,Rn);let wi=pe((mt*1.36-.02-pe((fe-jn)/(Ve.s*2.2)+.5)*.9-gn*.1)/.34),Xn=wi*wi*(3-2*wi),Un=Math.sin(Xn*Math.PI),mi=Un*(.42+.3*Rn);xn=Ee(fe,ye[0],Xn),Mn=Ee(Le,ye[1],Xn)+Un*($?3+4*Rn:5+6*Rn)*(Mn>0?1:.7),_n=Ee(ke,ye[2],Xn);let ki=xn-jn,Hs=Math.cos(mi),jr=Math.sin(mi);xn=jn+ki*Hs+_n*jr,_n=-ki*jr*.8+_n*Hs+Un*(10+14*gn),is=Ee(de,ye[3],Xn)*(1+Un*.25),On=Ee(Te,ye[4],Xn)*(1+Un*.15)+Un*.12,Dn=Ee(Ke,ye[5],Xn)+Un*.25*(Rn>.8),ti=120,Qn=!!(Nn||ye[7])&&Un<.02}else ns(Yt?Ge:qe,Yt?$e:ue,Yt?xe:Qt,Pe,It,Rn),xn=ye[0],Mn=ye[1],_n=ye[2],is=ye[3],On=ye[4],Dn=ye[5],ye[6]&&(ti=ye[6]),Qn=!!ye[7];if(wn&&y>.01){let fe=xn-se,Le=Mn-A,ke=Math.hypot(fe,Le);if(ke<wn){let de=(1-ke/wn)**2*11*y*(1-si*1.9);xn+=(fe-Le*si*.9)/(ke||1)*de,Mn+=(Le+fe*si*.9)/(ke||1)*de,_n+=Math.abs(de),On*=1+.5*y*(1-ke/wn)}}if(Xe>0){let fe=xn-mn,Le=Mn-ii,ke=Math.hypot(fe,Le),de=Math.exp(-(((ke-Xe)/9)**2))*(1.1-An);xn+=fe/(ke||1)*de*(Vt>14?2.6:9),Mn+=Le/(ke||1)*de*(Vt>14?2.6:9),On+=de*.8}if(xn+=Math.sin(at*.8+gn*50)*.16,Mn+=Math.cos(at*.7+Rn*60)*.16,Qn||Qe)X[re]=xn,X[re+1]=Mn,X[re+2]=_n,O[re]=O[re+1]=O[re+2]=0,Qn&&(rt[re+1]=0);else{let fe=xn-X[re],Le=Mn-X[re+1],ke=_n-X[re+2],de=Math.hypot(fe,Le),Te=(gn-.5)*1.9*pe((de-6)/55),Ke=Math.cos(Te),Nn=Math.sin(Te),wi=fe*Ke-Le*Nn,Xn=fe*Nn+Le*Ke,Un=1.86*Math.sqrt(ti);O[re]+=(wi*ti-O[re]*Un)*C,O[re+1]+=(Xn*ti-O[re+1]*Un)*C,O[re+2]+=(ke*ti-O[re+2]*Un)*C,X[re]+=O[re]*C,X[re+1]+=O[re+1]*C,X[re+2]+=O[re+2]*C}Es&&(X[re+1]+=Es);let nn=qt&&!lr||tt===15;nn&&(On*=Zp(X[re],X[re+1],X[re+2]));let ln=Qe?1:1-Math.exp(-C*(nn?26:7));rt[re]+=(is-rt[re])*ln,rt[re+1]+=(On*Math.max(pt.luz,pt.pontos)-rt[re+1])*ln,rt[re+2]+=(Dn-rt[re+2])*ln}L.needsUpdate=k.needsUpdate=!0}let $p=Array.from({length:_},(C,tt)=>Xr(Math.min(.995,.3+.7*tt/(_-1)),.5)),$r=C=>{Qe||Kr(a.pulso,"value",0,1,C,0,()=>a.pulso.value=-1)},Ts=[];function Kr(C,tt,mt,vt,St,qt=0,Wt,ve=We){for(let xe=Ts.length;xe--;)Ts[xe].o===C&&Ts[xe].p===tt&&Ts.splice(xe,1);Ts.push({o:C,p:tt,de:mt,para:vt,dur:St,t:-qt,fim:Wt,c:ve})}let Kp=[[".trilho-como .wrap","#areas .trilho"],[".trilho .wrap",".conta"],[".linha-tempo",".parceiro h2"]].map(C=>C.map(tt=>He(tt))),Wu=[1,1,1];function jp(){let C=_t;Kp.forEach(([tt,mt],vt)=>{let St=Math.round((1-We(pe((C*.5-an(mt).top)/(C*.36))))*50)/50;St!==Wu[vt]&&(Wu[vt]=St,tt.style.opacity=St)})}let qu=-2,Xu=null,Oc=!1,or=null,lo=1,wv=0,Yu=-1;function co(C){t.info.reset(),at+=C;let tt=(It,Yt,nn)=>Qe?Yt:It+(Yt-It)*(1-Math.exp(-C*nn));for(let It=Ts.length;It--;){let Yt=Ts[It];Yt.t+=C;let nn=pe(Yt.t/Yt.dur);Yt.t>0&&(Yt.o[Yt.p]=Yt.de+(Yt.para-Yt.de)*Yt.c(nn)),nn>=1&&Yt.t>0&&(Ts.splice(It,1),Yt.fim?.())}{let It=$&&!Qe&&scrollY<it;It!==Jr&&(Jr=It,i.style.position=It?"absolute":"",It||(i.style.transform="")),It&&(i.style.transform=`translate3d(0,${scrollY}px,0)`)}let mt=Xt(scrollY);Vt=Qe?Math.round(mt):tt(Vt,mt,7.5),we=tt(we,me,4.5),Kt=tt(Kt,Mt,4.5);let vt=kn((me+1)/2*wt,(1-Mt)/2*H);se=tt(se,vt.x,18),A=tt(A,vt.y,18),y=tt(y,Z,6);let St=Math.min(Math.floor(Vt+1e-4),he.length-1),qt=Math.max(0,Vt-St),Wt=St===10?pe(qt/rn):St===14?pe((qt-.1)/.84):qt,ve=We(Wt),xe=St+Wt,Qt=te[St],qe=Wt>0?te[Math.min(St+1,te.length-1)]:Qt;Qe||jp(),Pt.tr=We(vn(5)*1.15),At=tt(At,1-We(vn(3)*2.1),5),Nt=tt(Nt,We((vn(3)-.42)/.55),4),Bt=tt(Bt,vn(4),4);let Ge=Vt>6.4&&xe<10.6,ue=ni.areaMouse>=0?ni.areaMouse:Math.round(pe(Vt-7,0,3));ue!==Dt&&(N=Dt,Dt=ue,lt=at);let $e=Ge||$&&Vt>10&&Vt<11.4?Dt:-1;$e!==Yu&&(Yu=$e,qp(Hu,$e,"acesa"),He(".areas").classList.toggle("escolhendo",$e>=0));for(let It=0;It<5;It++){let Yt=Qe?1:pe(It?(Vt-10-It-.1)/.84:(Vt-Wn)/(10.96-Wn));Yr[It]=Yt,Yt>.995&&!ks[It]?(ks[It]=1,!Qe&&Vt<15.5&&(It<4?a.pecas[It].quente=3:(ie=at,$r(1.1)))):Yt<.9&&(ks[It]=0)}let un=0;for(;un<5&&ks[un];)un++;un!==ar&&(ar=un,Wp.forEach((It,Yt)=>{It.classList.toggle("aberta",Yt<un),It.classList.toggle("aqui",Yt===un-1)})),bt=Vt>10.5&&Vt<15.5?un-1:-1;let Ve=Vt>.8&&Vt<4.7?Math.round(pe(Vt-2,0,2)):-1;Ve!==qu&&(qu=Ve,qp(zt.passos,Ve,"acesa"),zt.pp.classList.toggle("escolhendo",Ve>=0));let en=!$&&Vt>.82&&Vt<4.16;en!==Xu&&(Xu=en,Ti.classList.toggle("j-canto",en));let mn={...M,...Qt.j()},ii=qe===Qt?mn:{...M,...qe.j()},Ce={},wn=$?St===0?Wt>.8?1:0:St===4?1:St===10||St===15?Wt>.42?1:0:ve:St===0?1-(1-Wt)**3.6:ve;for(let It in M)Ce[It]=Ee(mn[It],ii[It],It==="volta"?ve:St===0&&!$&&It==="y"?We(pe((Wt-.16)/.84)):wn);let si=Ce.h/no;o.position.set(Ce.x,Ce.y,Ce.z),o.rotation.set(Ce.rx-Kt*.06,Ce.ry+We(Ce.volta)*6.2832+we*.13+Math.sin(at*.5)*.025,Ce.rz),o.scale.setScalar(si);let An=pt.luz*Ce.luz;n.environmentRotation.set(Kt*.12,(Ce.ry-.2)*.7-we*.3,0),n.environmentIntensity=An*.95,u.intensity=.25*An,a.forca.value=Ce.fio,a.trinca.value=Ce.tr*(1-pe((Ce.ex-.1)*4)),a.rach.visible=a.trinca.value>.001;let Xe=$?St===10?We((Wt-.48)/.5):Vt<1?1-We($?Vt*2.5-.22:Vt*2.7):Vt<4.3?0:Vt<5?We((Vt-4.4)/.55):Vt<6.05?1:Vt<7?1-We((Vt-6.05)/.5):Vt<10?0:Vt<15.02?1:Vt<15.4?1-We((Vt-15.02)/.3):We((Vt-15.6)/.36):1;a.traco.value=pt.traco,a.dis.value=1-Xe,o.visible=Xe>.002,a.rach.visible=a.rach.visible&&Xe>.95,a.pecas.forEach((It,Yt)=>{let nn=Yr[Yt],ln=1-nn*nn*(3-2*nn);bs[Yt]=Ce.ex*ln;let fe=We(bs[Yt]*.8)*1.25,Le=Ge&&Yt===Dt?1:0,ke=xe>10.4?ln:0;pn[Yt]=tt(pn[Yt],Le,Le?9:5);let de=Ce.tr*(1-pe(Ce.ex))*.35,Te=Ge?Le?1.45:.3:xe>=10.5&&Vt<15.5?bt===Yt?1.3:ke>.5?.5:.95:Vt>15.5&&ni.pub>=0?ni.pub===Yt?1.5:.45:1;It.quente=tt(It.quente,Te,Te>1?13:6),It.calor.value=It.quente,It.aberto.value=pe(fe*3)*pe(Xe*3-2),It.metal.envMapIntensity=Ee(.2,1.1,pe(It.quente))+pn[Yt]*.7;let[Ke,Nn,wi]=Ie[Yt];if(Yt===1&&xe>10.4){let Hs=We((xe-10.4)/.5)*(Vt<15.5?1:0);Ke=Ee(8,9.5,Hs),Nn=Ee(4,-3.5,Hs)}let[Xn,Un]=ts[Yt],mi=pn[Yt],ki=It.centro;It.g.rotation.set(Xn*fe+de*.1*(Yt%2?1:-1),Un*fe+mi*(.16+Math.sin(at*.6)*.16),0),It.g.scale.setScalar(1+mi*.16),qn.copy(ki).multiplyScalar(1+mi*.16).applyEuler(It.g.rotation),It.g.position.set(ki.x+Ke*fe*($?.55:1)-qn.x-mi*4,ki.y+Nn*fe-qn.y+(Yt-1.5)*-de+ke*Math.sin(at*.8+Yt)*1.2,ki.z+wi*fe-qn.z+mi*20)}),o.updateMatrixWorld(!0);let ns=Vt>15.6,Es=Qe?5:Math.min(5,Math.floor(pe((scrollY-$t+_t*.04)/(ge*.86))*5+.4));if(Qe)di=5;else{let It=Es-di,Yt=Math.max(1.75,Math.abs(It)*1.5)*C;di=Math.abs(It)<=Yt?Es:di+Math.sign(It)*Yt}let lr=Nc.filter((It,Yt)=>di>=Yt+_e).length;lr!==ro&&(ro=lr,Nc.forEach((It,Yt)=>It.classList.toggle("acesa",Yt<lr))),ut=ns?pe((di-4.6)/.4):0,ut>.97&&!Oc&&(Oc=!0,Qe||(ie=at,$r(1.3))),ut<.5&&(Oc=!1);let jn=Qt.cubo(),Pe=qe===Qt?jn:qe.cubo(),re=jn.p.clone().lerp(Pe.p,ve),gn=qe===Qt||!$&&St>0&&St<4||$&&St===15?0:Math.sin(ve*Math.PI);if(re.z+=gn*22,re.y+=gn*(St===0?5:9),$&&(St===4||St===10)&&(re.x=Ee(re.x,dn()*.5-11*V,We(pe(Math.sin(ve*Math.PI)*1.7)))),St===15&&$){let It=We(Wt*2.4);re.x=Ee(jn.p.x,Pe.p.x,It)}let Rn=Ee(jn.l,Pe.l,St===15?We(Wt*2.4):ve),xn=jn.vivo&&Pe.vivo;if(!or||Qe||!xn){if(or&&!Qe){let It=1-Math.exp(-C*26);or.lerp(re,jn.casa===1&&Pe.casa===1||St===16?1:It)}else or=re.clone();lo=Rn}else{let It=1-Math.exp(-C*7);or.lerp(re,It),lo+=(Rn-lo)*It}let Mn=Ee(jn.casa||0,Pe.casa||0,ve),_n=l.g;_n.position.copy(or),_n.position.y+=(1-pt.cai)*46+0,_n.scale.setScalar(Math.max(.001,lo*pe(pt.cai*5)*($&&qe!==Qt&&(St<2||St===4||St===10)?Math.max(St<2?0:.5,1-1.5*Math.pow(Math.sin(ve*Math.PI),.7)):1)));let is=Ee(jn.giro||0,Pe.giro||0,ve)*(1-Mn);_n.rotation.set(Ee(.42,.5-Kt*.1,Mn),Ee(.3+is,-.62+we*.3,Mn),0);{let It=Ee(jn.rz||0,Pe.rz||0,ve);It&&_n.rotateZ(It)}l.vaga.position.set(io.x,io.y,0).applyMatrix4(a.pecas[1].g.matrixWorld),l.vaga.scale.setScalar(Cc*si),l.vaga.rotation.set(.5-Kt*.1,-.62+we*.3,0),l.cheio.value=Ee(jn.cheio??1,Pe.cheio??1,We(Wt*1.4-.4)),l.solido.visible=l.cheio.value>.01,l.linhas.material.opacity=1-pe(l.cheio.value*1.3-.3),l.linhas.visible=l.linhas.material.opacity>.01;let On=(1-pe(Mn*3))*(1-pe(Ce.ex*6))*pt.luz*.5*(Vt>.3?1:0)*(Xe>.9?1:0);l.vaga.visible=On>.01&&!(xe>10.4&&Vt<14.2&&!bs.every(It=>It<.05)),l.vaga.material.opacity=On*(ns?1.5+.5*Math.sin(at*2.4):.7),d.position.set(Ce.x*1.3,Ce.y*.5+14,-110),d.scale.set($?260:400,$?300:330,1),d.material.uniforms.f.value=An,d.material.uniforms.a.value=Ce.ceu,gt.uZ.value=r.position.z*($&&Vt>10.4?pe(Ce.h/62,.55,1):1);let Dn=pe(scrollY/(_t*($?.6:.5)));if(T.visible=!!m.t.value&&Dn<1,D&&(D.visible=T.visible),T.visible){let{a:It,c:Yt}=st(),nn=1.5,ln=(r.position.z-nn)/r.position.z;T.position.set(Yt.x*ln,Yt.y*ln,nn),T.scale.set(It*p*ln,It*ln,1),m.s.value=Qe?Dn>.1?1:0:Dn,m.o.value=1-We($?(Dn-.16)/.6:Dn/.36),x.visible=m.o.value>.003,S.visible=m.o.value>.4,m.uC.value.set(Yt.x*ln,Yt.y*ln,nn),m.uA.value=It*ln,m.uT.value=at,m.uE.value=gt.uE.value*.8,m.uB.value=$?1:0,m.uV.value=$?.25:.55,m.uBr.value=pt.luz*(1-pe(Dn*3));let fe=r.position.z-nn;for(let Le=0;Le<_;Le++){let[ke,de]=$p[Le];qn.set(ke,de,0).applyMatrix4(o.matrixWorld);let Te=fe/(r.position.z-qn.z);m.uJ.value[Le].set((qn.x*Te-Yt.x*ln)/(It*ln),(qn.y*Te-Yt.y*ln)/(It*ln))}}let Qn=pt.pontos>0?pt.pontos:(Qt.fig===1?1-pe(Wt*3.4):0)+(qe.fig===1&&qe!==Qt?pe((Wt-.66)*3):0);et.material.opacity=tt(et.material.opacity,Qn*.13*(1-pe(Ce.ex*4)),5),et.visible=et.material.opacity>.005,Jp(C,St,Wt,Qt,qe);let ti=Wt<.28?Qt.fios:Wt>.72?qe.fios:Qt.fios===qe.fios?Qt.fios:"";ti!==ct?(Rt=Math.max(0,Rt-C*5),(Rt===0||Qe)&&(ct=ti)):Rt=Qe?1:Math.min(1,Rt+C*(ct==="area"?2.2:1.1)),ct==="area"&&at-lt<.05&&(Rt=0),c.zera(),Kn[ct](ct==="abre"?ze(0):null),c.fecha(),c.U.uBrota.value=1-(1-Rt)**3,c.U.uT.value=at,h.faz(n,r,.9*An),t.setClearColor(e,1),t.render(n,r),h.soma()}let Bc=0,zc=0,Zu=C=>{if(!Ct||location.hash==="#gravar")return;requestAnimationFrame(Zu);let tt=(C-dt)/1e3;dt=C,!(document.hidden||tt<=0)&&(tt<.2&&at>3.2&&(Bc+=tt,++zc===90&&(Bc/zc>1/44&&(ft>Y*.66?(ft=Math.round(ft*.8),U.setDrawRange(0,I+ft)):ht>.62&&(ht*=.84,yn())),zc=Bc=0)),co(Math.min(tt,1/28)))},Ju=()=>{yn(),Zr&&Ct&&location.hash!=="#gravar"&&co(1e-4)},$u=innerWidth;addEventListener("resize",()=>{innerWidth<=860&&innerWidth===$u||($u=innerWidth,Ju())}),new ResizeObserver(Ju).observe(document.body);let Ku=new Fa,Qp=new Tt,tm=a.pecas.map(C=>C.corpo),kc=!1;addEventListener("pointermove",C=>{if(C.pointerType==="mouse"&&(me=C.clientX/wt*2-1,Mt=1-C.clientY/H*2,Z=1,Vt>6.6&&Vt<10.4&&!C.target.closest(".area,a"))){Ku.setFromCamera(Qp.set(me,Mt),r);let tt=Ku.intersectObjects(tm,!1)[0];tt?(kc=!0,ni.areaMouse=tt.object.userData.peca):kc&&(kc=!1,ni.areaMouse=-1)}},{passive:!0});let Vc=0,ju=C=>{let tt=C.touches[0];if(tt){if(scrollY<_t*.7){Z&&Gc();return}if(me=tt.clientX/wt*2-1,Mt=1-tt.clientY/H*2,!Z){let mt=kn(tt.clientX,tt.clientY);se=mt.x,A=mt.y}Z=1,ni.puxa=0,clearTimeout(Vc),Vc=setTimeout(()=>ni.puxa=1,260)}},Gc=()=>{Z=0,ni.puxa=0,clearTimeout(Vc),me=Mt=0};addEventListener("touchstart",ju,{passive:!0}),addEventListener("touchmove",ju,{passive:!0}),addEventListener("touchend",Gc,{passive:!0}),addEventListener("touchcancel",Gc,{passive:!0});let Qu=C=>scrollTo({top:(Math.max(0,he[C][0])+he[C][1])/2,behavior:Qe?"instant":"smooth"});if(zt.passos.forEach((C,tt)=>C.addEventListener("click",()=>Qu(2+tt))),addEventListener("click",C=>{!$||!(Vt>6.6&&Vt<10.4)||C.target.closest("a")||($r(.9),Qu(7+(Dt+1)%4))}),typeof DeviceOrientationEvent<"u"&&!DeviceOrientationEvent.requestPermission&&!Qe){let C=null,tt=0;addEventListener("deviceorientation",mt=>{mt.gamma==null||Z||(C===null&&(C=mt.beta,tt=mt.gamma),C+=(mt.beta-C)*.01,tt+=(mt.gamma-tt)*.01,me=pe((mt.gamma-tt)/22,-1,1),Mt=pe((C-mt.beta)/26,-1,1))},{passive:!0})}rr('a[href="#parceiro"]').forEach(C=>C.addEventListener("click",tt=>{$&&(tt.preventDefault(),scrollTo({top:scrollY+an(zt.acoes).bottom-_t+20,behavior:Qe?"instant":"smooth"}))})),Ti.addEventListener("pointerleave",()=>Z=0),rr(".btn").forEach(C=>C.addEventListener("pointerenter",()=>$r(1.1))),i.addEventListener("webglcontextlost",C=>{C.preventDefault(),Ct=!1,Ti.classList.remove("tem-3d","no-ar"),Ti.classList.add("sem-3d")});let ho=new Image;ho.src=g.currentSrc||g.src,await ho.decode().then(async()=>{let C=new Bn(ho);C.generateMipmaps=!0,C.minFilter=Ui,C.anisotropy=4,C.needsUpdate=!0,m.t.value=C,P(ho),await Gu(),Ti.classList.add("tem-3d"),yn(),Vt=Xt(scrollY);let tt=scrollY>innerHeight*.4||Qe;tt&&(pt.traco=pt.luz=pt.cai=1);{let mt=st();for(let vt=0;vt<q;vt++){let St=Lt[vt]*6.283,qt=20+ne[vt]*70;X[vt*3]=mt.c.x+Math.cos(St)*qt,X[vt*3+1]=Math.sin(St)*qt,X[vt*3+2]=-30*ne[vt]}}tt||(pt.pontos=1,Kr(pt,"pontos",1,0,.5,1.35),Kr(pt,"traco",0,1,1.2,.8),Kr(pt,"luz",0,1,1,.8),Kr(pt,"cai",0,1,.8,1.7,()=>$r(1.2),mt=>(mt-=1,1+(1.4+1)*mt*mt*mt+1.4*mt*mt))),await Promise.race([t.compileAsync(n,r).catch(()=>0),new Promise(mt=>setTimeout(mt,2500))]),Zr=!0,co(1/60),await new Promise(mt=>{let vt=setTimeout(mt,400);requestAnimationFrame(()=>requestAnimationFrame(()=>{clearTimeout(vt),mt()}))}),Ti.classList.add("no-ar"),dt=performance.now(),requestAnimationFrame(Zu);{let mt=window.requestIdleCallback||(St=>setTimeout(St,60)),vt=()=>{if(Zt)return setTimeout(vt,500);let St=Array.from({length:11},(qt,Wt)=>Wt).find(qt=>!J[qt]);St!==void 0&&(w(St),setTimeout(()=>mt(vt,{timeout:400}),120))};setTimeout(vt,scrollY>40?0:3e3)}window.__J={quadro:co,get enc(){return ut},get u(){return Vt},get chaves(){return he},get q(){return ht},info:t.info}})}Ev().catch(i=>{console.error(i),Ti.classList.remove("tem-3d","no-ar"),Ti.classList.add("sem-3d")});})();
